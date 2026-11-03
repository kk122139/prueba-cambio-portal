const {test,before,after}=require('node:test');
const assert=require('node:assert/strict');
const path=require('node:path');
const fs=require('node:fs');
const {chromium}=require('playwright');
const {spawn}=require('node:child_process');
let origin, demoServer, browser;
const output=path.resolve(__dirname,'../_revision_local/dashboard');
before(async()=>{
 fs.mkdirSync(output,{recursive:true});
 demoServer=spawn('python',[path.resolve(__dirname,'../servidor_demo_admin.py'),'--port','0'],{windowsHide:true});
 demoServer.stderr.on('data',()=>{});
 origin=await new Promise((resolve,reject)=>{
  const timer=setTimeout(()=>{demoServer.kill();reject(new Error('No arrancó la demo'));},10000);
  demoServer.once('error',error=>{clearTimeout(timer);reject(error);});
  demoServer.stdout.on('data',data=>{const url=data.toString().match(/http:\/\/127\.0\.0\.1:\d+/);if(url){clearTimeout(timer);resolve(url[0]);}});
 });
 browser=await chromium.launch({headless:true,executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe'});
});
after(async()=>{await browser?.close();demoServer?.kill();});
async function demo(t,viewport={width:1440,height:1000}){
 const context=await browser.newContext({viewport,serviceWorkers:'block'});t.after(()=>context.close());
 await context.route('**/*',route=>new URL(route.request().url()).origin===origin?route.continue():route.fulfill({contentType:'application/javascript',body:''}));
 const page=await context.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
 page.on('dialog',dialog=>dialog.accept());
 await page.goto(origin);
 await page.waitForFunction(()=>currentUser.systemRole==='admin'&&projects.length===1);
 return {page,errors};
}
const settle=page=>page.evaluate(()=>Promise.all(document.getAnimations().filter(a=>a.effect.getTiming().iterations!==Infinity).map(a=>a.finished.catch(()=>{}))));
function contrast(first,second){
 const luminance=rgb=>{const c=rgb.match(/[\d.]+/g).slice(0,3).map(Number).map(x=>{x/=255;return x<=.04045?x/12.92:((x+.055)/1.055)**2.4;});return c[0]*.2126+c[1]*.7152+c[2]*.0722;};
 const a=luminance(first),b=luminance(second);return (Math.max(a,b)+.05)/(Math.min(a,b)+.05);
}

test('Dashboard: tareas pendientes aparecen en la carga inicial y los indicadores tienen contexto',async t=>{
 const {page,errors}=await demo(t);
 // Antes solo aparecían tras el auto-refresco de 30 s.
 assert.equal(await page.locator('#pendingTasks .dash-task').count(),1);
 assert.equal(await page.locator('#pendingTasks .dash-task-title').textContent(),'Revisar materiales de Java');
 assert.equal(await page.locator('#statProyectosHint').textContent(),'de 1 proyecto en total');
 assert.equal(await page.locator('#statCompletadasHint').textContent(),'50% de 2 tareas');
 assert.equal(await page.locator('#statPendientesHint').textContent(),'Ninguna vencida');
 const hour=await page.evaluate(()=>new Date().getHours());
 assert.equal(await page.locator('#welcomeGreeting').textContent(),hour<12?'Buenos días':hour<20?'Buenas tardes':'Buenas noches');
 // La fila muestra el cliente y la fecha local de entrega, no el ID interno.
 const row=page.locator('#recentProjectsTable tr').first();
 assert.match(await row.textContent(),/Empresa de ejemplo/);
 assert.doesNotMatch(await row.textContent(),/demo-project/);
 assert.match(await row.locator('.dash-project-date').textContent(),/30/);
 assert.equal(await row.locator('[role="progressbar"]').getAttribute('aria-valuenow'),'50');
 await page.locator('.dash-stat',{hasText:'Tareas pendientes'}).click();
 assert.equal(await page.locator('#section-tasks').evaluate(n=>n.classList.contains('active')),true);
 assert.deepEqual(errors,[]);
});

test('Dashboard: cambiar estado y eliminar funcionan con IDs UUID y el texto se escapa',async t=>{
 const {page,errors}=await demo(t);
 await page.evaluate(()=>{
  tasks.push({id:'5f1c2a9e-uuid',title:'<img src=x onerror="window.__xss=true">',priority:'high',status:'pending',completed:false,assignedTo:'Ana Demo',project:'demo-project',due:'2020-01-01'});
  renderPendingTasks();updateDashboardStats();
 });
 assert.equal(await page.evaluate(()=>window.__xss),undefined);
 // Ordenadas por vencimiento: la vencida queda primero.
 const first=page.locator('#pendingTasks .dash-task').first();
 assert.equal(await first.locator('.dash-task-title').textContent(),'<img src=x onerror="window.__xss=true">');
 assert.equal(await first.locator('.dash-task-due.is-overdue').count(),1);
 assert.equal(await page.locator('#statPendientesHint').textContent(),'1 vencida');
 assert.equal(await page.locator('#statPendientesHint').getAttribute('data-tone'),'danger');
 await first.locator('.dash-task-check').click();
 await page.waitForFunction(()=>tasks.find(t=>t.id==='5f1c2a9e-uuid').status==='in_progress');
 assert.equal(await page.locator('#pendingTasks .dash-task').first().locator('.dash-task-status').textContent(),'En curso');
 await page.locator('#pendingTasks .dash-task').first().hover();
 await page.locator('#pendingTasks .dash-task').first().locator('.dash-task-delete').click();
 await page.waitForFunction(()=>!tasks.some(t=>t.id==='5f1c2a9e-uuid'));
 assert.equal(await page.locator('#pendingTasks .dash-task').count(),1);
 assert.deepEqual(errors,[]);
});

test('Dashboard: sin pendientes muestra estado vacío y dev no ve acciones de creación ni borrado',async t=>{
 const {page,errors}=await demo(t);
 await page.evaluate(()=>{tasks.forEach(t=>{t.status='completed';t.completed=true;});renderPendingTasks();});
 assert.match(await page.locator('#pendingTasks .dash-empty').textContent(),/No tienes tareas pendientes/);
 await page.evaluate(()=>{tasks[0].status='pending';tasks[0].completed=false;tasks[0].assignedTo='Dev Demo';currentUser={...currentUser,name:'Dev Demo',systemRole:'dev'};renderPendingTasks();checkPermissions();});
 assert.equal(await page.locator('#pendingTasks .dash-task').count(),1);
 assert.equal(await page.locator('#pendingTasks .dash-task-delete').count(),0);
 for(const action of await page.locator('#section-dashboard .restricted-create').all())assert.equal(await action.isVisible(),false);
 assert.equal(await page.locator('.dash-action',{hasText:'Generar informe'}).isVisible(),true);
 assert.deepEqual(errors,[]);
});

test('Dashboard: contraste de textos en ambos temas y sin desborde horizontal en móvil',async t=>{
 const {page}=await demo(t);
 for(const theme of ['dark','light']){
  await page.evaluate(theme=>changeTheme(theme),theme);
  for(const width of [1440,390]){
   await page.setViewportSize({width,height:1000});await settle(page);
   const values=await page.evaluate(()=>{
    const pairs=[];
    const background=node=>{for(let n=node;n;n=n.parentElement){const c=getComputedStyle(n).backgroundColor;if(c!=='rgba(0, 0, 0, 0)'&&c!=='transparent')return c;}return 'rgb(255, 255, 255)';};
    for(const selector of ['.dash-stat-label','.dash-stat-hint','.dash-stat .stat-value','.dash-block-title','.dash-action-title','.dash-action-desc','.dash-project-name','.dash-project-client','.dash-project-date','.dash-progress-value','.dash-task-title','.dash-task-due','.dash-link'])
     for(const node of document.querySelectorAll('#section-dashboard '+selector))pairs.push({selector,foreground:getComputedStyle(node).color,background:background(node)});
    return pairs;
   });
   assert.ok(values.length>=13);
   for(const value of values)assert.ok(contrast(value.foreground,value.background)>=4.5,`${theme} ${width}: ${JSON.stringify(value)}`);
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   await page.locator('#section-dashboard').screenshot({path:path.join(output,`dashboard-${theme}-${width}.png`)});
  }
 }
});
