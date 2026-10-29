const {test,before,after}=require('node:test');
const assert=require('node:assert/strict');
const path=require('node:path');
const fs=require('node:fs');
const {chromium}=require('playwright');
const {spawn}=require('node:child_process');
let origin, demoServer;
const output=path.resolve(__dirname,'../_revision_local/sidebar-demo');
let browser;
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
async function demo(t){
 const context=await browser.newContext({viewport:{width:1440,height:1000},serviceWorkers:'block'});t.after(()=>context.close());
 const remote=[];
 await context.route('**/*',route=>{
  if(new URL(route.request().url()).origin===origin)return route.continue();
  remote.push(route.request().url());
  return route.fulfill({contentType:'application/javascript',body:''});
 });
 const page=await context.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto(origin);
 try { await page.waitForFunction(()=>currentUser.systemRole==='admin'&&projects.length===1); }
 catch(error) { throw new Error(`${error.message}: ${JSON.stringify(await page.evaluate(()=>({user:currentUser,projects,session:typeof window.sbSession})))}, errores: ${errors.join('; ')}`); }
 return {page,errors,remote};
}
const settle=page=>page.evaluate(()=>Promise.all(document.getAnimations().filter(a=>a.effect.getTiming().iterations!==Infinity).map(a=>a.finished.catch(()=>{}))));
test('Barra contraída oculta títulos, conserva tooltips y recupera texto al expandir',async t=>{
 const {page,errors}=await demo(t);
 await page.locator('#sidebarToggle').click();await settle(page);
 assert.equal(await page.locator('.sidebar').evaluate(n=>n.getBoundingClientRect().width),80);
 for(const title of await page.locator('.nav-section-title').all())assert.equal(await title.evaluate(n=>getComputedStyle(n).fontSize),'0px');
 const training=page.locator('.sidebar [data-section="training"]');
 assert.equal(await training.getAttribute('title'),'Capacitación');
 assert.equal(await training.getAttribute('aria-label'),'Capacitación');
 assert.equal(await page.locator('.sidebar').evaluate(n=>n.scrollWidth<=n.clientWidth),true);
 await page.locator('.sidebar').screenshot({path:path.join(output,'sidebar-contraida.png')});
 await training.click();assert.equal(await page.locator('#section-training').evaluate(n=>n.classList.contains('active')),true);
 await page.locator('#sidebarToggle').click();await settle(page);
 assert.notEqual(await page.locator('.nav-section-title').first().evaluate(n=>getComputedStyle(n).fontSize),'0px');
 await page.setViewportSize({width:390,height:844});await settle(page);
 await page.locator('#sidebarToggle').click();await settle(page);
 assert.equal(await page.locator('.sidebar').evaluate(n=>n.classList.contains('mobile-open')),true);
 assert.equal(await page.locator('.nav-section-title').first().evaluate(n=>getComputedStyle(n).fontSize==='0px'),false);
 assert.deepEqual(errors,[]);
});
test('Demo administrador: foto y borrado guardan en memoria y recargar reinicia datos',async t=>{
 const {page,errors,remote}=await demo(t);
 assert.equal(await page.locator('[data-admin-demo]').count(),1);
 await page.evaluate(()=>showSection('settings'));
 await page.locator('#settingName').fill('Administrador de Prueba');
 await page.locator('#settingAvatar').setInputFiles({name:'foto.png',mimeType:'image/png',buffer:Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+a6i0AAAAASUVORK5CYII=','base64')});
 await page.evaluate(()=>saveSettings());
 assert.equal(await page.evaluate(()=>currentUser.name),'Administrador de Prueba');
 assert.match(await page.locator('.user-avatar').getAttribute('src'),/^data:image\/png;base64,/);
 await page.locator('[data-avatar-editor="settings"] [data-avatar-remove]').click();
 await page.evaluate(()=>saveSettings());
 assert.equal(await page.evaluate(()=>currentUser.avatar),null);
 await page.reload();await page.waitForFunction(()=>currentUser.name==='Administrador Demo');
 assert.equal(remote.some(url=>new URL(url).hostname.endsWith('.supabase.co')),false);
 assert.deepEqual(errors,[]);
});
test('Demo genera informes y bloquea conexiones a servicios externos mediante CSP',async t=>{
 const {page,remote}=await demo(t);
 await page.evaluate(()=>showSection('reports'));
 await page.locator('#reportAuthor').fill('Administrador Demo');await page.locator('#reportPeriod').fill('Octubre 2026');
 await page.locator('#rp-demo-project').check();await page.locator('#btnGenerateReport').click();
 assert.equal(await page.locator('#actualReportContent section').count(),5);
 const blocked=await page.evaluate(async()=>{try{await fetch('https://servicio-externo.example.test/no-escribir');return false;}catch{return true;}});
 assert.equal(blocked,true);assert.equal(remote.some(url=>url.includes('servicio-externo.example.test')),false);
 const response=await page.request.get(origin+'/js/supabase-client.js');
 assert.match(response.headers()['content-security-policy'],/connect-src 'self' data: blob:/);
 const config=await page.request.get(origin+'/js/supabase-config.js');assert.match(await config.text(),/deshabilitados/);
});
