const {test,before,after}=require('node:test');
const assert=require('node:assert/strict');
const path=require('node:path');
const fs=require('node:fs');
const {chromium}=require('playwright');
const {spawn}=require('node:child_process');
let origin, demoServer, browser;
const output=path.resolve(__dirname,'../_revision_local/tareas-volumen');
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
const LONG_TITLE='Migrar autenticación a Supabase Auth con políticas RLS por rol y auditoría de accesos para todos los módulos';
const LONG_NAME='María Fernanda González Rodríguez de la Fuente';
async function demo(t,viewport={width:1440,height:1000}){
 const context=await browser.newContext({viewport,serviceWorkers:'block'});t.after(()=>context.close());
 await context.route('**/*',route=>new URL(route.request().url()).origin===origin?route.continue():route.fulfill({contentType:'application/javascript',body:''}));
 const page=await context.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto(origin);
 await page.waitForFunction(()=>currentUser.systemRole==='admin'&&projects.length===1&&tasks.length===2);
 await page.evaluate(({LONG_TITLE,LONG_NAME})=>{
  const mk=(id,title,priority,status,assignedTo,due,project='demo-project')=>({id,title,priority,status,completed:status==='completed',assignedTo,due,project});
  team.push({id:'m3',name:LONG_NAME,systemRole:'dev'},{id:'m4',name:'Luis Pérez',systemRole:'dev'});
  tasks.push(
   mk('t1',LONG_TITLE,'high','in_progress',LONG_NAME,'2026-10-15'),mk('t2','Corregir bug login','high','pending','Luis Pérez','2026-11-04'),
   mk('t3','Revisar contrato Apigee','high','blocked','Ana Demo',''),mk('t4','Preparar demo cliente','high','completed','Administrador Demo','2026-10-30'),
   mk('t5','Optimizar consultas SQL','high','pending','','2026-11-25',''),mk('t6','Documentar endpoints','medium','in_progress','Ana Demo','2026-11-12'),
   mk('t7','Diseñar reportes','medium','pending','Luis Pérez','2026-11-18'),mk('t8','QA capacitación','medium','completed','Ana Demo','2026-10-20'),
   mk('t9','Actualizar dependencias','medium','blocked',LONG_NAME,'2026-10-01'),mk('t10','Reunión kickoff','medium','completed','Administrador Demo',''),
   mk('t11','Limpiar logs','low','pending','Luis Pérez',''),mk('t12','Refactor CSS','low','completed','Ana Demo','2026-09-30'));
  // Evita que el auto-refresco de 30 s reemplace los datos de prueba.
  window.sbGetTasks=async()=>tasks;
  renderAllTasks();renderPendingTasks();updateDashboardStats();showSection('tasks');
 },{LONG_TITLE,LONG_NAME});
 return {page,errors};
}
const titles=(page,selector)=>page.locator(selector).evaluateAll(nodes=>nodes.map(n=>n.textContent));

test('Muchas tareas: activas por vencimiento, completadas plegadas y el estado abierto sobrevive al re-render',async t=>{
 const {page,errors}=await demo(t);
 assert.deepEqual(await titles(page,'#tasksHigh > .portal-task-card .portal-task-title'),[LONG_TITLE,'Corregir bug login','Revisar materiales de Java','Optimizar consultas SQL','Revisar contrato Apigee']);
 assert.equal(await page.locator('#tasksBoard > div:nth-child(1) .portal-task-count').textContent(),'6');
 const group=page.locator('#tasksHigh .portal-task-done');
 assert.equal(await group.evaluate(n=>n.open),false);
 assert.equal(await group.locator('summary').textContent(),'Completadas (1)');
 assert.equal(await group.locator('.portal-task-card').isVisible(),false);
 // Más reciente primero dentro de las completadas.
 assert.deepEqual(await titles(page,'#tasksMedium .portal-task-done .portal-task-title'),['Preparar informe de avance','QA capacitación','Reunión kickoff']);
 await group.locator('summary').click();
 assert.equal(await group.locator('.portal-task-card').isVisible(),true);
 await page.evaluate(()=>renderAllTasks());
 assert.equal(await page.locator('#tasksHigh .portal-task-done').evaluate(n=>n.open),true);
 assert.equal(await page.locator('#tasksMedium .portal-task-done').evaluate(n=>n.open),false);
 // Una columna solo con completadas avisa que no hay activas.
 await page.evaluate(()=>{tasks.find(t=>t.id==='t11').status='completed';tasks.find(t=>t.id==='t11').completed=true;renderAllTasks();});
 assert.equal(await page.locator('#tasksLow .portal-tasks-empty').textContent(),'Sin tareas activas.');
 assert.deepEqual(errors,[]);
});

test('Muchas tareas: textos largos se recortan sin desbordar y sin asignar muestra ícono',async t=>{
 const {page,errors}=await demo(t);
 const longCard=page.locator('#tasksHigh .portal-task-card').first();
 const title=await longCard.locator('.portal-task-title-text').evaluate(n=>({lines:Math.round(n.clientHeight/parseFloat(getComputedStyle(n).lineHeight)),clipped:n.scrollHeight>n.clientHeight}));
 assert.deepEqual(title,{lines:2,clipped:true});
 assert.equal(await longCard.locator('.portal-task-title').getAttribute('title'),LONG_TITLE);
 const name=await longCard.locator('.portal-task-assignee-name').evaluate(n=>({ellipsis:n.scrollWidth>n.clientWidth,title:n.title}));
 assert.deepEqual(name,{ellipsis:true,title:LONG_NAME});
 for(const card of await page.locator('.portal-task-card').all())assert.ok(await card.evaluate(n=>n.scrollWidth<=n.clientWidth+1));
 const unassigned=page.locator('.portal-task-card',{hasText:'Optimizar consultas SQL'}).locator('.portal-task-initials');
 assert.equal(await unassigned.evaluate(n=>n.classList.contains('is-empty')),true);
 assert.equal((await unassigned.textContent()).trim(),'');
 assert.deepEqual(errors,[]);
});

test('Muchas tareas: en escritorio cada columna hace scroll; en móvil no hay desborde y el botón no se parte',async t=>{
 const {page,errors}=await demo(t);
 const high=page.locator('#tasksHigh');
 assert.ok(await high.evaluate(n=>getComputedStyle(n).overflowY==='auto'&&n.scrollHeight>n.clientHeight));
 assert.ok(await page.evaluate(()=>document.documentElement.scrollHeight<=innerHeight*1.15));
 await page.screenshot({path:path.join(output,'tareas-escritorio.png')});
 await page.setViewportSize({width:390,height:844});
 await page.evaluate(()=>document.getAnimations().filter(a=>a.effect.getTiming().iterations!==Infinity).forEach(a=>a.finish()));
 assert.equal(await high.evaluate(n=>getComputedStyle(n).maxHeight),'none');
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 const button=page.locator('#section-tasks .btn-primary-custom',{hasText:'Nueva Tarea'});
 assert.ok(await button.evaluate(n=>n.getBoundingClientRect().height<60));
 await page.screenshot({path:path.join(output,'tareas-movil.png'),fullPage:true});
 assert.deepEqual(errors,[]);
});

test('Dashboard con muchas tareas: muestra 5 pendientes y enlaza al resto',async t=>{
 const {page,errors}=await demo(t);
 await page.evaluate(()=>showSection('dashboard'));
 assert.equal(await page.locator('#pendingTasks .dash-task').count(),5);
 const more=page.locator('#pendingTasks .dash-more');
 assert.equal(await more.textContent(),'Ver 4 pendientes más');
 // Depende de la fecha real: se compara contra el cálculo del propio portal.
 const overdue=await page.evaluate(()=>tasks.filter(t=>!t.completed&&isTaskOverdue(t)).length);
 assert.ok(overdue>=2);
 assert.equal(await page.locator('#statPendientesHint').textContent(),`${overdue} vencidas`);
 const title=page.locator('#pendingTasks .dash-task-title',{hasText:'Migrar autenticación'});
 assert.ok(await title.evaluate(n=>n.scrollHeight>n.clientHeight));
 await more.click();
 assert.equal(await page.locator('#section-tasks').evaluate(n=>n.classList.contains('active')),true);
 assert.deepEqual(errors,[]);
});
