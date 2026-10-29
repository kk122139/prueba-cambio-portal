// Verificación local: sin autenticación real, base de datos ni solicitudes externas.
const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const { chromium } = require('playwright');
const root = path.resolve(__dirname, '..');
const captures = path.join(root, '_revision_local/2026-10-26-rutas-continuar');
const guestKey = 'gessof_learning_resume_v1:guest';
let browser, server, origin;

before(async () => {
    fs.mkdirSync(captures, { recursive: true });
    server = http.createServer((req, res) => {
        const relative = decodeURIComponent(new URL(req.url, 'http://localhost').pathname).replace(/^\/+/, '') || 'index.html';
        const filename = path.resolve(root, relative);
        if (!filename.startsWith(root + path.sep) || relative.startsWith('.')) return res.writeHead(403).end();
        if (relative.endsWith('js/supabase-config.js')) {
            res.writeHead(200, { 'Content-Type': 'application/javascript' });
            return res.end('export async function getSupabase() { throw new Error("Supabase deshabilitado en pruebas"); }');
        }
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

async function portal(t) {
    const context = await browser.newContext({ viewport: { width: 1440, height: 1100 }, serviceWorkers: 'block' });
    t.after(() => context.close());
    await context.route('**/*', route => {
        if (new URL(route.request().url()).origin === origin) return route.continue();
        if (route.request().resourceType() === 'image') {
            return route.fulfill({ contentType: 'image/png', body: Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+a6i0AAAAASUVORK5CYII=', 'base64') });
        }
        if (route.request().resourceType() === 'document') return route.fulfill({ contentType: 'text/html', body: '<html><body style="background:#000"></body></html>' });
        return route.fulfill({ contentType: 'application/javascript', body: route.request().url().includes('tailwindcss.com') ? 'window.tailwind = { config: {} };' : '' });
    });
    const page = await context.newPage();
    page.setDefaultTimeout(8000);
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    page.on('dialog', dialog => dialog.dismiss());
    await page.goto(origin + '/index.html');
    await page.evaluate(() => document.getElementById('loginOverlay').style.display = 'none');
    return { page, errors };
}

async function resume(page, id) {
    await page.evaluate(id => GessofLearning.resume(id), id);
    const frame = await (await page.waitForSelector('#courseFrame')).contentFrame();
    await frame.waitForFunction(() => window.GessofCourseProgress?.getLessons().length > 0);
    await page.waitForFunction(() => !document.getElementById('learningStatus').textContent.includes('Buscando'));
    // Algunos reproductores, como Power BI, trasladan el foco al abrir su modal.
    await frame.waitForFunction(() => GessofCourseProgress.getLessons().some(item => item.element.getAttribute('tabindex') === '-1'));
    return frame;
}

test('La ruta conserva el orden indicado, el bloque intermedio libre y el catálogo completo', async t => {
    const { page, errors } = await portal(t);
    await page.evaluate(() => showSection('training'));
    // El roadmap se muestra abierto por defecto; el resumen permite ocultarlo y volver a abrirlo.
    assert.equal(await page.locator('#learningPath details').evaluate(node => node.open), true);
    await page.locator('#learningPath summary').click();
    assert.equal(await page.locator('#learningPath details').evaluate(node => node.open), false);
    await page.locator('#learningPath summary').click();
    assert.ok(await page.locator('.learning-stage').first().isVisible());
    const stages = await page.locator('.learning-stage').evaluateAll(nodes => nodes.map(node => ({
        list: node.querySelector('ol,ul').tagName,
        ids: [...node.querySelectorAll('[data-course-id]')].map(button => button.dataset.courseId)
    })));
    assert.deepEqual(stages, [
        { list: 'OL', ids: ['java_basico', 'springboot', 'apigee'] },
        { list: 'UL', ids: ['angular', 'github', 'powerbi'] },
        { list: 'OL', ids: ['n8n', 'powerapps', 'powerautomate'] }
    ]);
    assert.equal(await page.locator('.learning-course.is-recommended').getAttribute('data-course-id'), 'java_basico');
    assert.equal(await page.locator('#courseCardsRow > div').count(), 9);
    assert.equal(await page.locator('#courseFrame').getAttribute('src'), '');
    for (const theme of ['dark', 'light']) {
        await page.evaluate(theme => changeTheme(theme), theme);
        await page.evaluate(() => Promise.all(document.getAnimations().filter(animation => animation.effect.getTiming().iterations !== Infinity).map(animation => animation.finished.catch(() => {}))));
        await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
        const bounds = await page.locator('.learning-layout').boundingBox();
        await page.screenshot({ path: path.join(captures, `ruta-${theme}.png`), fullPage: true, clip: bounds });
    }
    await page.setViewportSize({ width: 390, height: 844 });
    await page.waitForFunction(() => document.querySelector('.main-wrapper').getBoundingClientRect().x < 1);
    for (const panel of await page.locator('.learning-layout .learning-panel').all()) {
        const box = await panel.boundingBox();
        assert.ok(box.x >= 0 && box.x + box.width <= 391 && box.width >= 300, JSON.stringify(box));
    }
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    const routeBounds = await page.locator('#learningPath').boundingBox();
    await page.screenshot({ path: path.join(captures, 'ruta-movil.png'), fullPage: true, clip: routeBounds });
    assert.deepEqual(errors, []);
});

test('La recomendación avanza por las etapas y prioriza los iniciados del bloque sin orden', async t => {
    const { page } = await portal(t);
    await page.evaluate(() => {
        for (const id of ['java_basico', 'springboot', 'apigee']) {
            const course = COURSE_PROGRESS_CONFIG.find(item => item.courseId === id);
            localStorage.setItem(course.storageKey, JSON.stringify(Array.from({ length: course.totalVideos }, (_, i) => `fixture-${i}`)));
        }
        localStorage.setItem('powerbi_progress_v3', '["primera-clase"]');
        GessofLearning.refresh();
    });
    assert.equal(await page.locator('.learning-course.is-recommended').getAttribute('data-course-id'), 'powerbi');
    await page.evaluate(() => {
        for (const id of ['angular', 'github', 'powerbi']) {
            const course = COURSE_PROGRESS_CONFIG.find(item => item.courseId === id);
            localStorage.setItem(course.storageKey, JSON.stringify(Array.from({ length: course.totalVideos }, (_, i) => `fixture-${i}`)));
        }
        GessofLearning.refresh();
    });
    assert.equal(await page.locator('.learning-course.is-recommended').getAttribute('data-course-id'), 'n8n');
    await page.evaluate(() => {
        for (const id of ['n8n', 'powerapps', 'powerautomate']) {
            const course = COURSE_PROGRESS_CONFIG.find(item => item.courseId === id);
            localStorage.setItem(course.storageKey, JSON.stringify(Array.from({ length: course.totalVideos }, (_, i) => `fixture-${i}`)));
        }
        GessofLearning.refresh();
    });
    assert.equal(await page.locator('.learning-course.is-recommended').count(), 0);
    assert.match(await page.locator('[data-learning-resume]').first().textContent(), /Ruta completada/);
});

for (const id of ['java_basico', 'springboot', 'apigee', 'angular', 'github', 'powerbi', 'powerapps', 'powerautomate', 'n8n']) {
    test(`${id}: continuar abre Curso, salta el video completado y no marca el siguiente`, async t => {
        const { page, errors } = await portal(t);
        let frame = await resume(page, id);
        t.diagnostic(`${id}: ${await frame.evaluate(() => GessofCourseProgress.getLessons().length)} videos elegibles para continuar.`);
        assert.equal(await frame.evaluate(() => GessofCourseProgress.getLessons().filter(item => item.completed).length), 0);
        const second = await frame.evaluate(() => {
            const items = GessofCourseProgress.getLessons();
            if (items.some(item => item.element.matches('.material-card, .video-card--pending'))) throw new Error('El catálogo contiene materiales o videos pendientes');
            const first = items[0];
            const check = first.element.querySelector('input.video-checkbox, button[title="Marcar como vista"], .pa-video-thumb');
            if (!check) throw new Error('No se encontró el control de visto');
            check.click();
            return { id: items[1].id, title: items[1].title };
        });
        await frame.waitForFunction(() => GessofCourseProgress.getLessons()[0].completed);
        await page.waitForFunction(({ key, title }) => JSON.parse(localStorage.getItem(key))?.nextTitle === title, { key: guestKey, title: second.title });
        await page.evaluate(() => { closeGlobalModal(); closeCourseViewer(); });
        await page.locator('#section-training [data-learning-resume] .learning-primary').click();
        frame = await (await page.waitForSelector('#courseFrame')).contentFrame();
        await frame.waitForFunction(id => window.GessofCourseProgress?.getLessons().find(item => item.id === id)?.element.getAttribute('tabindex') === '-1', second.id);
        assert.equal(await frame.evaluate(() => GessofCourseProgress.getLessons().filter(item => item.completed).length), 1);
        if (id !== 'n8n') {
            assert.equal(await page.evaluate(key => JSON.parse(localStorage.getItem(key)).lastLessonId, guestKey), second.id);
        }
        assert.deepEqual(errors, []);
    });
}

test('Retoma la última clase abierta aunque haya huecos anteriores y conserva el punto al recargar', async t => {
    const { page } = await portal(t);
    let frame = await resume(page, 'java_basico');
    await page.evaluate(() => closeGlobalModal());
    const selected = await frame.evaluate(() => {
        const lesson = GessofCourseProgress.getLessons()[8];
        lesson.openElement.click();
        return lesson.id;
    });
    await page.waitForFunction(({ key, id }) => JSON.parse(localStorage.getItem(key))?.lastLessonId === id, { key: guestKey, id: selected });
    await page.reload();
    await page.evaluate(() => document.getElementById('loginOverlay').style.display = 'none');
    await page.locator('#section-dashboard [data-learning-resume] .learning-primary').click();
    frame = await (await page.waitForSelector('#courseFrame')).contentFrame();
    await frame.waitForFunction(id => window.GessofCourseProgress?.getLessons().find(item => item.id === id)?.element === document.activeElement, selected);
    assert.equal(await frame.evaluate(() => GessofCourseProgress.getLessons().filter(item => item.completed).length), 0);
});

test('Separar el punto de retorno por usuario no migra ni escribe el progreso o Supabase', async t => {
    const { page, errors } = await portal(t);
    await page.evaluate(() => {
        currentUser = { id: 'usuario-A', name: 'Prueba A', skills: [] };
        updateUserUI();
        window.__remoteWrites = 0;
        window.sbSaveCourseProgress = async () => { window.__remoteWrites++; };
    });
    await resume(page, 'java_basico');
    assert.ok(await page.evaluate(() => localStorage.getItem('gessof_learning_resume_v1:usuario-A')));
    await page.evaluate(() => {
        closeGlobalModal();
        currentUser = { id: 'usuario-B', name: 'Prueba B', skills: [] };
        updateUserUI();
    });
    assert.doesNotMatch(await page.locator('[data-learning-resume]').first().textContent(), /Intro Java/);
    assert.equal(await page.evaluate(() => localStorage.getItem('gessof_learning_resume_v1:usuario-B')), null);
    assert.equal(await page.evaluate(() => window.__remoteWrites), 0);
    assert.equal(await page.evaluate(() => localStorage.getItem('java_basico_videos_vistos')), null);
    assert.deepEqual(errors, []);
});

test('Datos inválidos y duplicados no rompen la ruta ni se sobrescriben al consultarlos', async t => {
    const { page, errors } = await portal(t);
    await page.evaluate(() => {
        localStorage.setItem('java_basico_videos_vistos', '["1-1","1-1",null,7]');
        localStorage.setItem('apigee_videos_vistos', '{incorrecto');
        localStorage.setItem('gessof_learning_resume_v1:guest', '{incorrecto');
        GessofLearning.refresh();
    });
    assert.match(await page.locator('[data-course-id="java_basico"]').textContent(), /3%/);
    assert.equal(await page.evaluate(() => localStorage.getItem('apigee_videos_vistos')), '{incorrecto');
    assert.equal(await page.evaluate(key => localStorage.getItem(key), guestKey), '{incorrecto');
    await page.locator('[data-learning-resume]').first().locator('.learning-primary').click();
    await page.locator('#globalVideoModal').waitFor({ state: 'visible' });
    assert.deepEqual(errors, []);
});

test('No guarda HTML como contenido activo y tolera el bloqueo de almacenamiento del historial', async t => {
    const { page, errors } = await portal(t);
    const text = '<img src=x onerror="window.__injected=true">';
    await page.evaluate(({ key, text }) => localStorage.setItem(key, JSON.stringify({ courseId: 'java_basico', nextTitle: text })), { key: guestKey, text });
    await page.reload();
    await page.evaluate(() => document.getElementById('loginOverlay').style.display = 'none');
    assert.ok((await page.locator('[data-learning-resume]').first().textContent()).includes(text));
    assert.equal(await page.evaluate(() => window.__injected), undefined);
    await resume(page, 'java_basico');
    await page.evaluate(() => closeGlobalModal());
    await page.evaluate(() => {
        Object.getPrototypeOf(localStorage).setItem = () => { throw new DOMException('Bloqueado', 'QuotaExceededError'); };
    });
    const frame = await (await page.waitForSelector('#courseFrame')).contentFrame();
    await frame.evaluate(() => GessofCourseProgress.getLessons()[3].openElement.click());
    await page.waitForFunction(() => document.getElementById('learningStatus').textContent.includes('no permite guardar'));
    assert.deepEqual(errors, []);
});

test('Cambiar de curso durante la carga no abre ni atribuye lecciones del iframe anterior', async t => {
    const { page, errors } = await portal(t);
    await resume(page, 'java_basico');
    await page.evaluate(() => {
        closeGlobalModal();
        window.__previousClicks = 0;
        document.getElementById('courseFrame').contentDocument.addEventListener('click', event => {
            if (event.target.closest('.video-card')) window.__previousClicks++;
        }, true);
    });
    await page.route('**/portales/java-springboot/index.html', async route => {
        await new Promise(resolve => setTimeout(resolve, 250));
        await route.continue();
    });
    await resume(page, 'springboot');
    assert.equal(await page.evaluate(() => window.__previousClicks), 0);
    const pointer = await page.evaluate(key => JSON.parse(localStorage.getItem(key)), guestKey);
    assert.equal(pointer.courseId, 'springboot');
    assert.notEqual(pointer.lastLessonId, '1-1');
    assert.deepEqual(errors, []);
});
