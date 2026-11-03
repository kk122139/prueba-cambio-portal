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

const courses = [
    ['java_basico', '/portales/java-basico/index.html'], ['springboot', '/portales/java-springboot/index.html'],
    ['apigee', '/portales/apigee/index.html'], ['angular', '/Portal Angular/index.html'], ['github', '/portales/Github/index.html'],
    ['powerbi', '/portales/power-bi-portal-gessof/powerbi_academy_con_sync200000000.html'], ['powerapps', '/PowerApps/index.html'],
    ['powerautomate', '/Portal Power Automate/index.html'], ['n8n', '/portales/N8N/dist/index.html']
];
async function openCourse(page, id) {
    if (id === 'powerbi') await page.locator('.main-nav-tab[onclick*="section-cursos"]').click();
    else await page.getByRole('button', { name: 'Curso', exact: true }).click();
    if (id === 'apigee') await page.locator('.etapa-card--videos').click();
    await page.locator('.gessof-completion:visible').waitFor();
}
function unmarkFirst() {
    const lesson = GessofCourseProgress.getLessons()[0];
    const control = lesson.element.querySelector('.video-checkbox, .pa-video-thumb, button[title="Desmarcar como vista"]');
    if (!control) throw new Error('Falta el control individual');
    control.click();
}

for (const [id, url] of courses) {
    test(`${id}: completar todo, cancelar, persistir y desmarcar individualmente`, async t => {
        const { page, dialogs, errors } = await pageFor(t, url);
        await page.waitForFunction(() => !!window.GessofCourseProgress);
        assert.equal(await page.locator('.gessof-completion:visible').count(), 0, 'El control pertenece a Curso, no a Inicio');
        await openCourse(page, id);
        const button = page.locator('[data-complete-course]');
        await button.waitFor({ state: 'visible' });
        assert.equal(await button.isEnabled(), true);
        assert.match(await page.locator('.gessof-completion').evaluate(node => node.previousElementSibling.textContent), /Contenido del Curso|Programa de Estudios|Videos del Curso/);
        for (const original of await page.locator('[data-gessof-completion-original]').all()) {
            assert.equal(await original.isVisible(), false, 'No debe verse el control global anterior');
        }
        assert.equal(await page.getByRole('button', { name: /Marcar todo|Marcar curso completo/i }).count(), 0);
        if (id === 'powerautomate') assert.equal(await page.locator('.course-watched-container').isVisible(), false);
        assert.equal(await button.count(), 1);
        await button.click();
        await page.waitForFunction(() => GessofCourseProgress.getLessons().length > 0);
        assert.equal(await page.evaluate(() => GessofCourseProgress.getLessons().filter(lesson => lesson.completed).length), 0);
        dialogs.accept = true;
        await button.click();
        await page.waitForFunction(() => GessofCourseProgress.getLessons().every(lesson => lesson.completed));
        await page.waitForFunction(() => document.querySelector('[data-complete-course]').textContent === 'Curso completado');
        assert.equal(await button.textContent(), 'Curso completado');
        if (id !== 'n8n') await page.waitForFunction(() => document.getElementById('progressText').textContent === '100%');
        await page.waitForFunction(() => [...document.querySelectorAll('.gessof-section-progress')].every(indicator => indicator.classList.contains('is-complete')));
        await page.reload();
        await openCourse(page, id);
        assert.equal(await button.isDisabled(), true);
        await page.evaluate(unmarkFirst);
        await page.waitForFunction(() => !document.querySelector('[data-complete-course]').disabled);
        assert.equal(await button.textContent(), 'Completar todo');
        assert.equal(await page.evaluate(() => GessofCourseProgress.getLessons()[0].completed), false);
        await page.setViewportSize({ width: 390, height: 844 });
        const box = await page.locator('.gessof-completion').boundingBox();
        assert.ok(box.width <= 390 && box.x >= 0 && box.x + box.width <= 391, JSON.stringify(box));
        await page.locator('.gessof-completion').screenshot({ path: path.join(output, `completar-${id}.png`) });
        assert.deepEqual(errors, []);
    });
}

test('Completar rechaza progreso ilegible y fallos de escritura sin marcar tarjetas', async t => {
    const { page, dialogs, errors } = await pageFor(t, courses[0][1]);
    dialogs.accept = true;
    await openCourse(page, 'java_basico');
    await page.evaluate(() => localStorage.setItem('java_basico_videos_vistos', '{invalido'));
    await page.locator('[data-complete-course]').click();
    assert.equal(await page.evaluate(() => localStorage.getItem('java_basico_videos_vistos')), '{invalido');
    assert.match(await page.locator('.gessof-completion-status').textContent(), /No se pudo completar/);
    assert.equal(await page.locator('.video-card.watched').count(), 0);
    await page.evaluate(() => {
        localStorage.setItem('java_basico_videos_vistos', '[]');
        Object.getPrototypeOf(localStorage).setItem = () => { throw new DOMException('Sin espacio', 'QuotaExceededError'); };
    });
    await page.locator('[data-complete-course]').click();
    assert.equal(await page.locator('.video-card.watched').count(), 0);
    assert.equal(await page.evaluate(() => localStorage.getItem('java_basico_videos_vistos')), '[]');
    assert.deepEqual(errors, []);
});

test('Angular y Power Automate conservan desmarcar todo y Java conserva favoritos al completar', async t => {
    const { page, dialogs } = await pageFor(t, courses[3][1]);
    dialogs.accept = true;
    await openCourse(page, 'angular');
    await page.locator('[data-complete-course]').click();
    await page.locator('.gessof-completion-reset:visible').click();
    await page.waitForFunction(() => GessofCourseProgress.getLessons().every(lesson => !lesson.completed));
    assert.equal(await page.locator('[data-complete-course]').isEnabled(), true);
    await page.goto(origin + courses[7][1]);
    await openCourse(page, 'powerautomate');
    await page.locator('[data-complete-course]').click();
    await page.locator('.gessof-completion-reset:visible').click();
    await page.waitForFunction(() => GessofCourseProgress.getLessons().every(lesson => !lesson.completed));
    assert.equal(await page.locator('[data-complete-course]').isEnabled(), true);
    await page.goto(origin + courses[0][1]);
    await openCourse(page, 'java_basico');
    await page.locator('.video-important-btn').first().click();
    const favorites = await page.evaluate(() => localStorage.getItem('java_basico_favoritos'));
    await page.locator('[data-complete-course]').click();
    assert.equal(await page.evaluate(() => localStorage.getItem('java_basico_favoritos')), favorites);
    assert.match(await page.locator('.video-important-btn').first().getAttribute('class'), /active/);
});

test('Completar dentro del portal notifica una vez y actualiza el curso y la ruta', async t => {
    const { page, dialogs } = await pageFor(t);
    dialogs.accept = true;
    await page.evaluate(() => {
        window.__completedMessages = [];
        addEventListener('message', event => { if (event.data?.type === 'VIDEO_WATCHED') __completedMessages.push(event.data); });
        viewCourse('portales/java-basico/index.html', 'Java Básico');
    });
    const frame = await (await page.waitForSelector('#courseFrame')).contentFrame();
    await frame.getByRole('button', { name: 'Curso', exact: true }).click();
    await frame.locator('[data-complete-course]').click();
    await page.waitForFunction(() => document.getElementById('prog-java-basico-text').textContent === '100%');
    assert.equal(await page.evaluate(() => __completedMessages.length), 1);
    assert.equal(await page.locator('[data-course-id="java_basico"] .learning-course-state').textContent(), 'Completado');
});

test('Ajustes y cambio de contraseña muestran acentos correctos, incluida la validación', async t => {
    const { page, errors } = await pageFor(t);
    await page.evaluate(() => showSection('settings'));
    await page.locator('#btnOpenChangePassword').click();
    const modal = page.locator('#changePasswordModal');
    await modal.waitFor({ state: 'visible' });
    assert.doesNotMatch(await modal.innerText(), /Ã|Â|�/);
    for (const theme of ['dark', 'light']) {
        await page.evaluate(theme => changeTheme(theme), theme);
        const colors = await modal.locator('.modal-header').evaluate(header => ({
            background: getComputedStyle(header).backgroundColor,
            expected: getComputedStyle(document.body).getPropertyValue('--bg-primary').trim()
        }));
        assert.equal(colors.background, theme === 'dark' ? 'rgb(15, 20, 25)' : 'rgb(241, 245, 249)');
        assert.equal(await modal.locator('h3').textContent(), 'Cambiar Contraseña');
    }
    await page.evaluate(() => changeTheme('dark'));
    assert.equal(await page.locator('#cpNewPassword').getAttribute('placeholder'), 'Mínimo 6 caracteres');
    await page.locator('#cpNewPassword').fill('a');
    assert.equal(await page.locator('#cpErrorText').textContent(), 'La contraseña debe tener al menos 6 caracteres.');
    assert.equal(await page.locator('#cpStrengthLabel').textContent(), 'Muy débil');
    await page.locator('#cpNewPassword').fill('ClaveDePrueba123!');
    await page.locator('#cpConfirmPassword').fill('OtraClave');
    assert.equal(await page.locator('#cpErrorText').textContent(), 'Las contraseñas no coinciden.');
    await modal.locator('.modal-box').screenshot({ path: path.join(output, 'ajustes-contrasena.png') });
    assert.deepEqual(errors, []);
});

async function prepareTasks(page) {
    await page.evaluate(() => {
        currentUser = { id: 'admin', name: 'Ana', systemRole: 'admin', skills: [] };
        team = [{ id: 'ana', name: 'Ana', avatar: '' }];
        projects = [{ id: 'p1', name: 'Portal de capacitación', teamMembers: [] }];
        tasks = [
            { id: 'tarea-uuid-1', title: 'Revisar el progreso individual y documentar los cambios del portal', priority: 'high', status: 'pending', assignedTo: 'Ana', project: 'p1', due: '2020-01-01' },
            { id: 2, title: '<img src=x onerror="window.__xss=true">', priority: 'high', status: 'blocked', assignedTo: 'Luis', due: '' },
            { id: 3, title: 'Actualizar los materiales de capacitación', priority: 'medium', status: 'in_progress', assignedTo: 'Ana', due: '2099-12-31' },
            { id: 4, title: 'Validar el modo claro y oscuro', priority: 'low', status: 'completed', completed: true, assignedTo: 'Ana', due: '' }
        ];
        window.__taskWrites = [];
        window.sbUpdateTaskStatus = async (...args) => __taskWrites.push(args);
        window.sbSaveProject = async () => {};
        window.sbDeleteTask = async id => { window.__deletedTask = id; };
        showSection('tasks');
        renderAllTasks();
    });
}

test('Tareas: tarjetas con texto seguro, fechas locales y controles que conservan sus IDs', async t => {
    const { page, dialogs, errors } = await pageFor(t);
    await prepareTasks(page);
    assert.equal(await page.locator('.portal-task-card').count(), 4);
    assert.equal(await page.locator('.portal-task-overdue').count(), 1);
    assert.match(await page.locator('.portal-task-due time').first().textContent(), /2020/);
    assert.equal(await page.locator('.portal-task-due time').first().getAttribute('datetime'), '2020-01-01');
    assert.equal(await page.evaluate(() => window.__xss), undefined);
    await page.locator('.portal-task-cycle').first().click();
    await page.waitForFunction(() => tasks[0].status === 'in_progress');
    assert.deepEqual(await page.evaluate(() => __taskWrites), [['tarea-uuid-1', 'in_progress', false]]);
    await page.locator('.portal-task-title').first().focus();
    await page.keyboard.press('Enter');
    await page.waitForFunction(() => tasks[0].status === 'completed');
    // Al completarse pasa al grupo plegado "Completadas" al final de su columna.
    const doneGroup = page.locator('#tasksHigh .portal-task-done');
    assert.equal(await doneGroup.evaluate(node => node.open), false);
    assert.equal(await doneGroup.locator('.portal-task-card').count(), 1);
    await doneGroup.locator('summary').click();
    dialogs.accept = true;
    await doneGroup.locator('.portal-task-delete').click();
    await page.waitForFunction(() => tasks.length === 3);
    assert.equal(await page.evaluate(() => __deletedTask), 'tarea-uuid-1');
    await page.locator('.portal-task-delete').first().click();
    await page.waitForFunction(() => tasks.length === 2);
    assert.equal(await page.evaluate(() => __deletedTask), 2);
    assert.deepEqual(errors, []);
});

test('Tareas: viewer solo ve sus asignaciones y no obtiene el botón de eliminar', async t => {
    const { page, errors } = await pageFor(t);
    await prepareTasks(page);
    await page.evaluate(() => { currentUser.systemRole = 'viewer'; renderAllTasks(); });
    assert.equal(await page.locator('.portal-task-card').count(), 3);
    assert.equal(await page.locator('.portal-task-delete').count(), 0);
    assert.equal(await page.locator('#tasksHigh .portal-task-count').count(), 0);
    assert.deepEqual(errors, []);
});

function contrast(first, second) {
    function luminance(rgb) {
        const c = rgb.match(/[\d.]+/g).slice(0, 3).map(Number).map(x => { x /= 255; return x <= .04045 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4; });
        return c[0] * .2126 + c[1] * .7152 + c[2] * .0722;
    }
    const a = luminance(first), b = luminance(second);
    return (Math.max(a, b) + .05) / (Math.min(a, b) + .05);
}

test('Tareas: contraste de textos y estados en ambos temas, escritorio y móvil', async t => {
    const { page } = await pageFor(t);
    await prepareTasks(page);
    await page.evaluate(() => { tasks[1].title = 'Revisar los permisos de acceso del equipo'; renderAllTasks(); });
    for (const theme of ['dark', 'light']) {
        await page.evaluate(theme => changeTheme(theme), theme);
        for (const width of [1440, 390]) {
            await page.setViewportSize({ width, height: 1000 });
            // finish() es síncrono: no depende de que headless Chrome siga generando frames.
            await page.evaluate(() => document.getAnimations().filter(animation => animation.effect.getTiming().iterations !== Infinity).forEach(animation => animation.finish()));
            const values = await page.locator('.portal-task-card').evaluateAll(cards => cards.flatMap(card => [...card.querySelectorAll('.portal-task-title, .portal-task-status, .portal-task-meta-label, .portal-task-assignee')].map(text => ({ foreground: getComputedStyle(text).color, background: getComputedStyle(card).backgroundColor }))));
            for (const value of values) assert.ok(contrast(value.foreground, value.background) >= 4.5, JSON.stringify(value));
            const box = await page.locator('#tasksBoard').boundingBox();
            assert.ok(box.x >= 0 && box.x + box.width <= width + 1);
            await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
            const bounds = await page.locator('#tasksBoard').boundingBox();
            await page.screenshot({ path: path.join(output, `tareas-${theme}-${width}.png`), fullPage: true, clip: bounds });
        }
    }
});
