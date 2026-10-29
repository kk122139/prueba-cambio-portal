// Pruebas locales con navegador temporal y servicios externos bloqueados.
const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const { chromium } = require('playwright');
const root = path.resolve(__dirname, '..');
const output = path.join(root, '_revision_local/2026-10-28-completar-ajustes-tareas');
let browser, server, origin;
before(async () => {
    fs.mkdirSync(output, { recursive: true });
    server = http.createServer((req, res) => {
        const relative = decodeURIComponent(new URL(req.url, 'http://localhost').pathname).replace(/^\/+/, '') || 'index.html';
        const filename = path.resolve(root, relative);
        if (!filename.startsWith(root + path.sep) || relative.startsWith('.')) return res.writeHead(403).end();
        if (relative.endsWith('js/supabase-config.js')) {
            res.writeHead(200, { 'Content-Type': 'application/javascript' });
            return res.end('export async function getSupabase() { throw new Error("Supabase bloqueado en pruebas"); }');
        }
        try {
            const data = fs.readFileSync(filename);
            const mime = { '.html': 'text/html', '.js': 'application/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.json': 'application/json' };
            res.writeHead(200, { 'Content-Type': (mime[path.extname(filename)] || 'application/octet-stream') + '; charset=utf-8' });
            res.end(data);
        } catch { res.writeHead(404).end(); }
    });
    await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
    origin = `http://127.0.0.1:${server.address().port}`;
    const chrome = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
    browser = await chromium.launch({ headless: true, ...(fs.existsSync(chrome) ? { executablePath: chrome } : {}) });
});
after(async () => { await browser?.close(); if (server) await new Promise(resolve => server.close(resolve)); });

async function pageFor(t, url = '/index.html') {
    const context = await browser.newContext({ viewport: { width: 1440, height: 1000 }, timezoneId: 'America/Santiago', serviceWorkers: 'block' });
    t.after(() => context.close());
    await context.route('**/*', route => {
        if (new URL(route.request().url()).origin === origin) return route.continue();
        if (route.request().resourceType() === 'image') return route.fulfill({ contentType: 'image/png', body: Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+a6i0AAAAASUVORK5CYII=', 'base64') });
        return route.fulfill({ contentType: 'application/javascript', body: route.request().url().includes('tailwindcss.com') ? 'window.tailwind = { config: {} };' : '' });
    });
    const page = await context.newPage();
    page.setDefaultTimeout(7000);
    const dialogs = { accept: false };
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    page.on('dialog', dialog => dialogs.accept ? dialog.accept() : dialog.dismiss());
    await page.goto(origin + url);
    if (url === '/index.html') await page.evaluate(() => document.getElementById('loginOverlay').style.display = 'none');
    return { page, dialogs, errors };
}

async function admin(page) {
    await page.evaluate(() => {
        currentUser = { id:'admin', name:'Ana Pérez', systemRole:'admin', email:'ana@example.test', skills:[], avatar:'https://example.test/ana.png' };
        team = []; projects = []; tasks = [];
        updateUserUI(); checkPermissions();
    });
}

test('Informe estructurado: métricas de proyectos seleccionados, texto seguro e impresión', async t => {
    const { page, errors } = await pageFor(t);
    await admin(page);
    await page.evaluate(() => {
        projects = [{id:'p1',name:'Portal <img src=x onerror="window.xss=1">',client:'GESSOF & equipo',status:'active',progress:50,manager:'Ana'}, {id:'p2',name:'Otro',progress:90}];
        tasks = [{project:'p1',status:'completed'}, {project:'p1',status:'blocked'}, {project:'p2',status:'completed'}];
        renderReportProjectSelect(); showSection('reports');
    });
    await page.locator('#reportAuthor').fill('Ana Pérez');
    await page.locator('#reportPeriod').fill('Octubre 2026');
    await page.locator('#rp-p1').check();
    await page.locator('#reportActivities').fill('Primera actividad\nSegunda actividad');
    await page.locator('#reportBlockers').fill('<script>window.xss=1</script>');
    await page.locator('#reportNext').fill('Validar entrega');
    await page.locator('#btnGenerateReport').click();
    const report = page.locator('#actualReportContent');
    assert.equal(await report.locator('section').count(), 5);
    assert.equal(await report.locator('tbody tr').count(), 1);
    assert.match(await report.innerText(), /50%/);
    assert.match(await report.innerText(), /1\/2/);
    assert.equal(await report.locator('img,script').count(), 0);
    assert.equal(await page.evaluate(() => window.xss), undefined);
    await page.evaluate(() => { window.__printCalls=0; window.open=()=>({document:{write:html=>window.__printedHtml=html,close(){}},addEventListener:(name,cb)=>cb(),print:()=>window.__printCalls++}); });
    await page.locator('#btnPrintReport').click();
    assert.equal(await page.evaluate(() => __printCalls), 1);
    assert.match(await page.evaluate(() => __printedHtml), /admin-tools.css/);
    await page.evaluate(() => { projects[0].name = 'Portal de capacitación'; document.getElementById('reportBlockers').value='Pendiente validar los materiales del curso.'; renderReportProjectSelect(); document.querySelector('#rp-p1').checked=true; generateReport(); });
    for (const mode of ['dark','light']) {
        await page.evaluate(mode => changeTheme(mode), mode);
        await page.evaluate(() => Promise.all(document.getAnimations().filter(a => a.effect.getTiming().iterations !== Infinity).map(a => a.finished.catch(()=>{}))));
        await page.screenshot({path:path.join(output, `informe-${mode}.png`)});
    }
    await page.setViewportSize({width:390,height:844});
    await page.evaluate(() => Promise.all(document.getAnimations().filter(a => a.effect.getTiming().iterations !== Infinity).map(a => a.finished.catch(()=>{}))));
    await page.screenshot({path:path.join(output,'informe-movil-vista.png')});
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, await page.evaluate(()=>JSON.stringify([...document.querySelectorAll('#section-reports *')].filter(n=>n.getBoundingClientRect().right>innerWidth).map(n=>[n.tagName,n.id,n.className,n.getBoundingClientRect().width]).slice(0,12))));
    await report.screenshot({path:path.join(output,'informe-movil.png'),style:'.main-header,.toast-container{visibility:hidden !important}'});
    assert.deepEqual(errors, []);
});

test('Informe requiere colaborador, período y proyectos; popup bloqueado muestra aviso', async t => {
    const { page } = await pageFor(t);
    await admin(page);
    await page.evaluate(() => { generateReport(); printReport(); });
    assert.equal(await page.locator('#actualReportContent').count(), 0);
    assert.match(await page.locator('#toastContainer').innerText(), /Completa colaborador|Primero genera/);
    await page.evaluate(() => { const report=document.createElement('article');report.id='actualReportContent';document.getElementById('reportPreview').append(report);window.open=()=>null;printReport(); });
    assert.match(await page.locator('#toastContainer').innerText(), /ventanas emergentes/);
});

test('Foto: vista previa, borrar pendiente, guardar null y marcador local', async t => {
    const { page, errors } = await pageFor(t);
    await admin(page);
    await page.evaluate(() => { showSection('settings'); window.__updates=[]; window.sbUpdateProfileAndAuth=async u=>{__updates.push(u);return {...currentUser,...u};}; });
    const editor = page.locator('[data-avatar-editor="settings"]');
    await editor.getByRole('button',{name:'Borrar foto'}).click();
    assert.equal(await page.evaluate(() => currentUser.avatar), 'https://example.test/ana.png');
    assert.match(await editor.innerText(), /eliminada al guardar/);
    await page.evaluate(() => saveSettings());
    assert.equal(await page.evaluate(() => __updates[0].avatar), null);
    assert.equal(await page.evaluate(() => currentUser.avatar), null);
    assert.match(await page.locator('.user-avatar').getAttribute('src'), /^data:image\/svg/);
    assert.match(await editor.innerText(), /Sin foto/);
    await editor.screenshot({path:path.join(output,'foto-placeholder.png')});
    assert.deepEqual(errors, []);
});

test('Foto: fallo de guardado conserva foto y eliminación pendiente para reintentar', async t => {
    const {page}=await pageFor(t); await admin(page);
    await page.evaluate(() => { sbUpdateProfileAndAuth=async()=>{throw new Error('Prueba sin conexión');}; });
    await page.locator('[data-avatar-editor="settings"] [data-avatar-remove]').dispatchEvent('click');
    await page.evaluate(()=>saveSettings());
    assert.equal(await page.evaluate(()=>currentUser.avatar),'https://example.test/ana.png');
    assert.equal(await page.evaluate(()=>GessofAdmin.avatarState('settings').removed),true);
});

test('Foto de miembro: cancelar descarta eliminación y guardar conserva ID y null', async t => {
    const {page}=await pageFor(t); await admin(page);
    await page.evaluate(()=>{team=[{id:'persona-uuid',name:'Luis Soto',role:'Dev',systemRole:'dev',skills:[],avatar:'https://example.test/luis.png'}]; window.sbSaveTeamMember=async m=>window.__member=m; editMember('persona-uuid');});
    const editor=page.locator('[data-avatar-editor="member"]');
    await editor.getByRole('button',{name:'Borrar foto'}).click();
    await page.evaluate(()=>closeModal('newMemberModal'));
    assert.equal(await page.evaluate(()=>team[0].avatar),'https://example.test/luis.png');
    await page.evaluate(()=>editMember('persona-uuid'));
    assert.equal(await page.evaluate(()=>GessofAdmin.avatarState('member').removed),false);
    await editor.getByRole('button',{name:'Borrar foto'}).click();
    await page.evaluate(()=>saveMember());
    assert.equal(await page.evaluate(()=>__member.avatar),null);
    assert.equal(await page.evaluate(()=>__member.id),'persona-uuid');
    assert.equal(await page.evaluate(()=>team[0].avatar),null);
});

test('Foto: archivo inválido se rechaza, preview nueva y permisos restringidos', async t=>{
    const {page}=await pageFor(t); await admin(page);
    await page.locator('#settingAvatar').setInputFiles({name:'archivo.txt',mimeType:'text/plain',buffer:Buffer.from('texto')});
    assert.equal(await page.locator('#settingAvatar').evaluate(n=>n.files.length),0);
    await page.locator('#settingAvatar').setInputFiles({name:'foto.png',mimeType:'image/png',buffer:Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+a6i0AAAAASUVORK5CYII=','base64')});
    assert.match(await page.locator('[data-avatar-editor="settings"] img').getAttribute('src'),/^blob:/);
    await page.evaluate(()=>{window.sbUploadAvatar=async(file,id)=>{window.__upload={name:file.name,id};return 'https://example.test/nueva.png';};window.sbUpdateProfileAndAuth=async u=>({...currentUser,...u});});
    await page.evaluate(()=>saveSettings());
    assert.deepEqual(await page.evaluate(()=>__upload),{name:'foto.png',id:'admin'});
    assert.equal(await page.evaluate(()=>currentUser.avatar),'https://example.test/nueva.png');
    await page.evaluate(()=>{currentUser.systemRole='viewer';checkPermissions();});
    assert.equal(await page.locator('#settingAvatar').isVisible(),false);
    assert.equal(await page.locator('#newMemberPhoto').isVisible(),false);
    assert.equal(await page.evaluate(()=>GessofAdmin.validPhotoUrl('javascript:alert(1)')),false);
});
