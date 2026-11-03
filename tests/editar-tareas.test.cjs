const {test,before,after}=require('node:test');
const assert=require('node:assert/strict');
const path=require('node:path');
const {chromium}=require('playwright');
const {spawn}=require('node:child_process');
let origin, demoServer, browser;
before(async()=>{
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
 await context.route('**/*',route=>new URL(route.request().url()).origin===origin?route.continue():route.fulfill({contentType:'application/javascript',body:''}));
 const page=await context.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
 page.on('dialog',dialog=>dialog.accept());
 await page.goto(origin);
 await page.waitForFunction(()=>currentUser.systemRole==='admin'&&projects.length===1&&tasks.length===2);
 await page.evaluate(()=>showSection('tasks'));
 return {page,errors};
}
const card=(page,title)=>page.locator('.portal-task-card',{has:page.locator('.portal-task-title',{hasText:title})});
const modal=page=>page.locator('#newTaskModal');

test('Editar una tarea completada: precarga datos, guarda en el mismo registro y la mueve de columna',async t=>{
 const {page,errors}=await demo(t);
 const done=card(page,'Preparar informe de avance');
 assert.equal(await done.getAttribute('data-status'),'completed');
 // Las completadas están plegadas al final de la columna.
 await page.locator('#tasksMedium .portal-task-done summary').click();
 await done.hover();
 await done.locator('.portal-task-edit').click();
 assert.equal(await modal(page).evaluate(n=>n.classList.contains('active')),true);
 assert.equal(await page.locator('#taskModalTitle').textContent(),'Editar tarea');
 assert.equal(await page.locator('#taskModalSubmit').textContent(),'Guardar cambios');
 assert.equal(await page.locator('#newTaskTitle').inputValue(),'Preparar informe de avance');
 assert.equal(await page.locator('#newTaskStatus').inputValue(),'completed');
 assert.equal(await page.locator('#newTaskPriority').inputValue(),'medium');
 assert.equal(await page.locator('#newTaskDue').inputValue(),'2026-10-28');
 assert.equal(await page.locator('#newTaskAssignee').inputValue(),'Administrador Demo');
 assert.equal(await page.locator('#newTaskProject').inputValue(),'demo-project');
 await page.locator('#newTaskTitle').fill('Informe de avance corregido');
 await page.locator('#newTaskPriority').selectOption('high');
 await page.locator('#newTaskStatus').selectOption('in_progress');
 await page.locator('#newTaskAssignee').selectOption('Ana Demo');
 await page.locator('#taskModalSubmit').click();
 await page.waitForFunction(()=>!document.getElementById('newTaskModal').classList.contains('active'));
 const task=await page.evaluate(()=>tasks.find(t=>t.id==='demo-task-2'));
 assert.equal(await page.evaluate(()=>tasks.length),2);
 assert.deepEqual({title:task.title,priority:task.priority,status:task.status,completed:task.completed,assignedTo:task.assignedTo,project:task.project},{title:'Informe de avance corregido',priority:'high',status:'in_progress',completed:false,assignedTo:'Ana Demo',project:'demo-project'});
 assert.equal(await page.locator('#tasksHigh .portal-task-title',{hasText:'Informe de avance corregido'}).count(),1);
 assert.equal(await page.locator('#tasksMedium .portal-task-card').count(),0);
 assert.match(await page.locator('#toastContainer').textContent(),/Tarea actualizada/);
 // Los demás indicadores se recalculan: ya no hay completadas y el proyecto baja a 0%.
 assert.equal(await page.evaluate(()=>projects[0].progress),0);
 assert.equal(await page.locator('#statTareasPendientes').getAttribute('data-count'),'2');
 assert.equal(await page.locator('#pendingTasks .dash-task').count(),2);
 assert.deepEqual(errors,[]);
});

test('Editar con id UUID usa update por id y no duplica la tarea',async t=>{
 const {page,errors}=await demo(t);
 await page.evaluate(()=>{
  tasks.push({id:'7d4f0c2e-1b9a-4c55-9a1e-3f2b8c6d0e11',title:'Tarea UUID',project:'demo-project',priority:'low',status:'completed',completed:true,assignedTo:'Ana Demo',due:''});
  // La tarea solo existe en el navegador; el stub simula una BD que sí la tiene.
  window.__updates=[];window.sbUpdateTask=async(id,changes)=>{__updates.push([id,changes.title]);return {id,...changes};};
  window.sbSaveTask=async()=>{throw new Error('No debe crear al editar');};
  renderAllTasks();
 });
 await page.locator('#tasksLow .portal-task-done summary').click();
 await card(page,'Tarea UUID').hover();
 await card(page,'Tarea UUID').locator('.portal-task-edit').click();
 await page.locator('#newTaskTitle').fill('Tarea UUID editada');
 await page.locator('#taskModalSubmit').click();
 await page.waitForFunction(()=>tasks.some(t=>t.title==='Tarea UUID editada'));
 assert.deepEqual(await page.evaluate(()=>__updates),[['7d4f0c2e-1b9a-4c55-9a1e-3f2b8c6d0e11','Tarea UUID editada']]);
 assert.equal(await page.evaluate(()=>tasks.length),3);
 assert.deepEqual(errors,[]);
});

test('Si la BD falla, el modal sigue abierto y la tarea no cambia; luego "Nueva tarea" abre en modo crear',async t=>{
 const {page,errors}=await demo(t);
 await page.evaluate(()=>{window.sbUpdateTask=async()=>{throw new Error('red caída');};});
 await card(page,'Revisar materiales de Java').hover();
 await card(page,'Revisar materiales de Java').locator('.portal-task-edit').click();
 await page.locator('#newTaskTitle').fill('No debería guardarse');
 await page.locator('#taskModalSubmit').click();
 await page.waitForFunction(()=>/No se pudo guardar/.test(document.getElementById('toastContainer').textContent));
 assert.equal(await modal(page).evaluate(n=>n.classList.contains('active')),true);
 assert.equal(await page.evaluate(()=>tasks.find(t=>t.id==='demo-task-1').title),'Revisar materiales de Java');
 assert.equal(await page.locator('#taskModalSubmit').isDisabled(),false);
 // Título vacío no se guarda.
 await page.locator('#newTaskTitle').fill('   ');
 await page.locator('#taskModalSubmit').click();
 assert.equal(await page.evaluate(()=>tasks.find(t=>t.id==='demo-task-1').title),'Revisar materiales de Java');
 await page.locator('#newTaskModal .modal-close').click();
 await page.locator('#section-tasks .btn-primary-custom',{hasText:'Nueva Tarea'}).click();
 assert.equal(await page.locator('#taskModalTitle').textContent(),'Nueva Tarea');
 assert.equal(await page.locator('#newTaskTitle').inputValue(),'');
 await page.locator('#newTaskTitle').fill('Tarea nueva tras editar');
 await page.locator('#taskModalSubmit').click();
 await page.waitForFunction(()=>tasks.some(t=>t.title==='Tarea nueva tras editar'));
 assert.equal(await page.evaluate(()=>tasks.find(t=>t.id==='demo-task-1').title),'Revisar materiales de Java');
 assert.equal(await page.evaluate(()=>tasks.length),3);
 assert.deepEqual(errors,[]);
});

test('Roles dev y viewer no ven ni pueden abrir la edición',async t=>{
 const {page,errors}=await demo(t);
 for(const role of ['dev','viewer']){
  await page.evaluate(role=>{currentUser={...currentUser,name:'Ana Demo',systemRole:role};renderAllTasks();},role);
  assert.equal(await page.locator('.portal-task-edit').count(),0);
  await page.evaluate(()=>openEditTaskModal('demo-task-1'));
  assert.equal(await modal(page).evaluate(n=>n.classList.contains('active')),false);
 }
 assert.deepEqual(errors,[]);
});
