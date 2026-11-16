// Administrador con datos sembrados en el almacén local (localStorage). Sin base de datos ni servicios externos.
const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const fs = require('node:fs');
const http = require('node:http');
const { chromium } = require('playwright');
const root = path.resolve(__dirname, '..');
const output = path.join(root, '_revision_local/sidebar-admin');
// CDN de librerías y fuentes, más el servicio de avatares de ejemplo que ya usaba el portal.
const CDN_HOSTS = ['cdn.jsdelivr.net', 'cdnjs.cloudflare.com', 'fonts.googleapis.com', 'fonts.gstatic.com', 'i.pravatar.cc'];
let browser, server, origin;

const SEED = {
    version: 1,
    users: [],
    profiles: [
        { id: 'demo-admin', name: 'Administrador Demo', email: 'admin@example.test', role: 'Administrador', system_role: 'admin', avatar: null, skills: ['Java', 'Gestión'] },
        { id: 'demo-member', name: 'Ana Demo', email: 'ana@example.test', role: 'Desarrolladora', system_role: 'dev', avatar: null, skills: ['Java'] }
    ],
    projects: [{ id: 'demo-project', name: 'Portal de capacitación', client: 'Empresa de ejemplo', status: 'active', progress: 50, manager: 'Administrador Demo', teamMembers: ['Administrador Demo', 'Ana Demo'], start: '2026-10-01', end: '2026-11-30', logs: [] }],
    tasks: [
        { id: 1, title: 'Revisar materiales de Java', project: 'demo-project', assignedTo: 'Ana Demo', priority: 'high', status: 'pending', completed: false, due: '2026-11-10' },
        { id: 2, title: 'Preparar informe de avance', project: 'demo-project', assignedTo: 'Administrador Demo', priority: 'medium', status: 'completed', completed: true, due: '2026-10-28' }
    ],
    progress: []
};

before(async () => {
    fs.mkdirSync(output, { recursive: true });
    server = http.createServer((req, res) => {
        const relative = decodeURIComponent(new URL(req.url, 'http://localhost').pathname).replace(/^\/+/, '') || 'index.html';
        const filename = path.resolve(root, relative);
        if (!filename.startsWith(root + path.sep) || relative.startsWith('.')) return res.writeHead(403).end();
        try {
            const content = fs.readFileSync(filename);
            const mime = { '.html': 'text/html', '.js': 'application/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png' };
            res.writeHead(200, { 'Content-Type': (mime[path.extname(filename)] || 'application/octet-stream') + '; charset=utf-8' });
            res.end(content);
        } catch { res.writeHead(404).end(); }
    });
    await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
    origin = `http://127.0.0.1:${server.address().port}`;
    const chrome = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
    browser = await chromium.launch({ headless: true, ...(fs.existsSync(chrome) ? { executablePath: chrome } : {}) });
});
after(async () => { await browser?.close(); if (server) await new Promise(resolve => server.close(resolve)); });

async function admin(t) {
    const context = await browser.newContext({ viewport: { width: 1440, height: 1000 }, serviceWorkers: 'block' });
    t.after(() => context.close());
    // Siembra solo si el almacén está vacío, para poder comprobar la persistencia al recargar.
    await context.addInitScript(seed => {
        if (!localStorage.getItem('academy_store_v1')) {
            localStorage.setItem('academy_store_v1', JSON.stringify(seed));
            localStorage.setItem('academy_session_v1', 'demo-admin');
        }
    }, SEED);
    const remote = [];
    await context.route('**/*', route => {
        if (new URL(route.request().url()).origin === origin) return route.continue();
        remote.push(route.request().url());
        return route.fulfill({ contentType: 'application/javascript', body: '' });
    });
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    await page.goto(origin);
    try { await page.waitForFunction(() => currentUser.systemRole === 'admin' && projects.length === 1); }
    catch (error) { throw new Error(`${error.message}: ${JSON.stringify(await page.evaluate(() => ({ user: currentUser, projects, session: typeof window.storeSession })))}, errores: ${errors.join('; ')}`); }
    return { page, errors, remote };
}
const settle = page => page.evaluate(() => Promise.all(document.getAnimations().filter(a => a.effect.getTiming().iterations !== Infinity).map(a => a.finished.catch(() => {}))));

test('Barra contraída oculta títulos, conserva tooltips y recupera texto al expandir', async t => {
    const { page, errors } = await admin(t);
    await page.locator('#sidebarToggle').click(); await settle(page);
    assert.equal(await page.locator('.sidebar').evaluate(n => n.getBoundingClientRect().width), 80);
    for (const title of await page.locator('.nav-section-title').all()) assert.equal(await title.evaluate(n => getComputedStyle(n).fontSize), '0px');
    const training = page.locator('.sidebar [data-section="training"]');
    assert.equal(await training.getAttribute('title'), 'Capacitación');
    assert.equal(await training.getAttribute('aria-label'), 'Capacitación');
    assert.equal(await page.locator('.sidebar').evaluate(n => n.scrollWidth <= n.clientWidth), true);
    await page.locator('.sidebar').screenshot({ path: path.join(output, 'sidebar-contraida.png') });
    await training.click(); assert.equal(await page.locator('#section-training').evaluate(n => n.classList.contains('active')), true);
    await page.locator('#sidebarToggle').click(); await settle(page);
    assert.notEqual(await page.locator('.nav-section-title').first().evaluate(n => getComputedStyle(n).fontSize), '0px');
    await page.setViewportSize({ width: 390, height: 844 }); await settle(page);
    await page.locator('#sidebarToggle').click(); await settle(page);
    assert.equal(await page.locator('.sidebar').evaluate(n => n.classList.contains('mobile-open')), true);
    assert.equal(await page.locator('.nav-section-title').first().evaluate(n => getComputedStyle(n).fontSize === '0px'), false);
    assert.deepEqual(errors, []);
});

test('Administrador: foto y borrado se guardan en el almacén local y persisten al recargar', async t => {
    const { page, errors } = await admin(t);
    await page.evaluate(() => showSection('settings'));
    await page.locator('#settingName').fill('Administrador de Prueba');
    await page.locator('#settingAvatar').setInputFiles({ name: 'foto.png', mimeType: 'image/png', buffer: Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+a6i0AAAAASUVORK5CYII=', 'base64') });
    await page.evaluate(() => saveSettings());
    assert.equal(await page.evaluate(() => currentUser.name), 'Administrador de Prueba');
    assert.match(await page.locator('.user-avatar').getAttribute('src'), /^data:image\/png;base64,/);
    await page.locator('[data-avatar-editor="settings"] [data-avatar-remove]').click();
    await page.evaluate(() => saveSettings());
    assert.equal(await page.evaluate(() => currentUser.avatar), null);
    await page.reload(); await page.waitForFunction(() => currentUser.name === 'Administrador de Prueba');
    assert.equal(await page.evaluate(() => currentUser.avatar), null);
    assert.deepEqual(errors, []);
});

test('Genera informes y no contacta servicios fuera de los CDN de estilos y librerías', async t => {
    const { page, remote } = await admin(t);
    await page.evaluate(() => showSection('reports'));
    await page.locator('#reportAuthor').fill('Administrador Demo'); await page.locator('#reportPeriod').fill('Octubre 2026');
    await page.locator('#rp-demo-project').check(); await page.locator('#btnGenerateReport').click();
    assert.equal(await page.locator('#actualReportContent section').count(), 5);
    const outside = remote.filter(url => !CDN_HOSTS.includes(new URL(url).hostname));
    assert.deepEqual(outside, []);
});
