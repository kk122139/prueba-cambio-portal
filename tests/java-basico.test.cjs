// Pruebas locales con Chrome/Chromium: ningún recurso externo ni Supabase es accesible.
// Ejecutar: node --test tests/java-basico.test.cjs
const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const { chromium } = require('playwright');

const root = path.resolve(__dirname, '..');
const originales = path.join(root, '_revision_local/2026-10-21-java-basico');
const baseline = process.env.GESSOF_BASELINE === '1';
const watchedKey = 'java_basico_videos_vistos';
const favoriteKey = 'java_basico_favoritos';
let server, browser, origin;

before(async () => {
    server = http.createServer((req, res) => {
        const relative = decodeURIComponent(new URL(req.url, 'http://localhost').pathname).replace(/^\/+/, '') || 'index.html';
        const filename = path.resolve(root, relative);
        if (!filename.startsWith(root + path.sep) || relative.startsWith('.')) {
            res.writeHead(403).end();
            return;
        }
        // Reemplazar el único punto de acceso a Supabase, incluso para el código original.
        if (relative.endsWith('js/supabase-config.js')) {
            res.writeHead(200, { 'Content-Type': 'application/javascript' });
            res.end('export async function getSupabase() { window.__dbCalls = (window.__dbCalls || 0) + 1; throw new Error("Supabase deshabilitado en pruebas"); }');
            return;
        }
        const snapshot = path.join(originales, relative);
        const source = baseline && fs.existsSync(snapshot) ? snapshot : filename;
        try {
            const content = fs.readFileSync(source);
            const mime = { '.html': 'text/html', '.js': 'application/javascript', '.css': 'text/css', '.png': 'image/png', '.svg': 'image/svg+xml' };
            res.writeHead(200, { 'Content-Type': (mime[path.extname(source)] || 'application/octet-stream') + '; charset=utf-8' });
            res.end(content);
        } catch {
            res.writeHead(404).end();
        }
    });
    await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
    origin = `http://127.0.0.1:${server.address().port}`;
    const chrome = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
    browser = await chromium.launch({ headless: true, ...(fs.existsSync(chrome) ? { executablePath: chrome } : {}) });
});

after(async () => {
    if (browser) await browser.close();
    if (server) await new Promise(resolve => server.close(resolve));
});

async function pagina(t, url = '/portales/java-basico/index.html') {
    const context = await browser.newContext({ viewport: { width: 1280, height: 900 }, serviceWorkers: 'block' });
    t.after(() => context.close());
    await context.route('**/*', route => {
        if (new URL(route.request().url()).origin === origin) return route.continue();
        return route.fulfill({ status: 200, contentType: 'text/plain', body: '' });
    });
    const page = await context.newPage();
    page.setDefaultTimeout(3000);
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    page.on('dialog', dialog => dialog.dismiss());
    await page.goto(origin + url);
    return { page, errors };
}

async function clases(page) {
    await page.evaluate(() => Navbar.switchTab(null, 'section-clases'));
}

test('El curso conserva 12 secciones, 39 videos y los títulos asociados a cada sección', async t => {
    const { page, errors } = await pagina(t);
    assert.equal(await page.locator('.seccion-curso').count(), 12);
    assert.equal(await page.locator('.video-card').count(), 39);
    const mismatch = await page.evaluate(() => CONFIG.SECCIONES.filter(s => {
        const title = document.querySelector(`#seccion-${s.id} h2`).textContent;
        return title !== `Sección ${s.id}: ${s.nombre}`;
    }).map(s => s.id));
    assert.deepEqual(mismatch, []);
    assert.deepEqual(errors, []);
});

test('Los botones del carrusel desplazan los videos en ambas direcciones', async t => {
    const { page } = await pagina(t);
    await clases(page);
    await page.locator('#seccion-2 .carousel-btn.next').click();
    await page.waitForFunction(() => document.getElementById('carousel-2').scrollLeft >= 300);
    await page.locator('#seccion-2 .carousel-btn.prev').click();
    await page.waitForFunction(() => document.getElementById('carousel-2').scrollLeft < 10);
});

test('Tarjeta y modal marcan/desmarcan, actualizan la barra y conservan el avance al recargar', async t => {
    const { page, errors } = await pagina(t);
    await clases(page);
    await page.locator('[data-video-id="1-1"]').check();
    assert.match(await page.locator('[data-video="1-1"]').getAttribute('class'), /watched/);
    assert.equal(await page.locator('#progressText').textContent(), '3%');
    await page.reload();
    await clases(page);
    assert.equal(await page.locator('[data-video-id="1-1"]').isChecked(), true);
    await page.locator('[data-video="1-1"] .video-title').click();
    await page.locator('#btn-visto-1-1').click();
    assert.equal(await page.locator('[data-video-id="1-1"]').isChecked(), false);
    assert.doesNotMatch(await page.locator('[data-video="1-1"]').getAttribute('class'), /watched/);
    assert.equal(await page.locator('#progressText').textContent(), '0%');
    assert.equal(await page.evaluate(key => localStorage.getItem(key), watchedKey), '[]');
    await page.locator('#btn-visto-1-1').click();
    assert.equal(await page.locator('[data-video-id="1-1"]').isChecked(), true);
    assert.deepEqual(errors, []);
});

test('Los favoritos siguen funcionando después de una recarga', async t => {
    const { page } = await pagina(t);
    await clases(page);
    await page.locator('[data-video="1-1"] .video-important-btn').click();
    await page.reload();
    await clases(page);
    assert.match(await page.locator('[data-video="1-1"] .video-important-btn').getAttribute('class'), /active/);
    await page.locator('[data-video="1-1"] .video-important-btn').click();
    assert.equal(await page.evaluate(key => localStorage.getItem(key), favoriteKey), '[]');
});

test('Datos inválidos no bloquean el curso ni se sobrescriben al marcar videos o favoritos', async t => {
    const { page, errors } = await pagina(t);
    for (const raw of ['{incompleto', 'null', '{}', '[1, null]']) {
        await page.evaluate(({ raw, watchedKey, favoriteKey }) => {
            localStorage.setItem(watchedKey, raw);
            localStorage.setItem(favoriteKey, raw);
        }, { raw, watchedKey, favoriteKey });
        await page.reload();
        assert.equal(await page.locator('.video-card').count(), 39);
        await clases(page);
        await page.locator('[data-video-id="1-1"]').click();
        await page.locator('[data-video="1-1"] .video-important-btn').click();
        assert.equal(await page.evaluate(key => localStorage.getItem(key), watchedKey), raw);
        assert.equal(await page.evaluate(key => localStorage.getItem(key), favoriteKey), raw);
        assert.equal(await page.locator('[data-video-id="1-1"]').isChecked(), false);
    }
    assert.deepEqual(errors, []);
});

test('Un fallo de escritura conserva el dato anterior y no deja una casilla engañosa', async t => {
    const { page, errors } = await pagina(t);
    await clases(page);
    await page.evaluate(() => {
        localStorage.setItem('java_basico_videos_vistos', '[]');
        Object.getPrototypeOf(localStorage).setItem = () => { throw new DOMException('Sin espacio', 'QuotaExceededError'); };
    });
    await page.locator('[data-video-id="1-1"]').click();
    assert.equal(await page.locator('[data-video-id="1-1"]').isChecked(), false);
    assert.equal(await page.locator('#progressText').textContent(), '0%');
    assert.equal(await page.evaluate(key => localStorage.getItem(key), watchedKey), '[]');
    assert.deepEqual(errors, []);
});

test('La búsqueda sin resultados muestra literalmente HTML introducido por el usuario', async t => {
    const { page } = await pagina(t);
    const query = '<img src=x onerror="window.__injected=true">';
    await page.evaluate(query => Glosario.buscar(query), query);
    assert.equal(await page.locator('#glosario-container img').count(), 0);
    assert.match(await page.locator('#glosario-container p').textContent(), /<img src=x/);
    assert.equal(await page.evaluate(() => window.__injected === true), false);
});

test('La animación baja gradualmente y termina en el porcentaje esperado', async t => {
    const { page } = await pagina(t);
    const values = await page.evaluate(async () => {
        const values = [];
        const originalInterval = window.setInterval;
        const originalClear = window.clearInterval;
        let tick, finished = false;
        window.setInterval = fn => { tick = fn; return 123; };
        window.clearInterval = () => { finished = true; };
        ProgressBar.animar(100, 0);
        finished = false;
        for (let i = 0; i < 25 && !finished; i++) {
            tick();
            values.push(document.getElementById('progressText').textContent);
        }
        window.setInterval = originalInterval;
        window.clearInterval = originalClear;
        return values;
    });
    assert.equal(values[0], '95%');
    assert.equal(values.length, 20);
    assert.equal(values.at(-1), '0%');
});

test('Una actualización real cancela cualquier animación anterior', async t => {
    const { page } = await pagina(t);
    await page.evaluate(() => {
        ProgressBar.animar(0, 100);
        Storage.marcarVideoVisto('1-1');
    });
    await page.waitForTimeout(750);
    assert.equal(await page.locator('#progressText').textContent(), '3%');
});

test('La función de limpieza no llega a solicitar un cliente de base de datos', async t => {
    const { page } = await pagina(t);
    const result = await page.evaluate(async () => {
        const client = await import('/js/supabase-client.js');
        window.__dbCalls = 0;
        const deleted = await client.deleteObsoleteCourseProgress();
        return { deleted, calls: window.__dbCalls };
    });
    assert.deepEqual(result, { deleted: false, calls: 0 });
});

test('El iframe notifica una vez por cambio y el portal actualiza el indicador, incluso al volver a cero', async t => {
    const { page, errors } = await pagina(t, '/index.html');
    await page.evaluate(() => {
        document.getElementById('loginOverlay').style.display = 'none';
        window.__changes = [];
        window.addEventListener('message', e => {
            if (e.data?.type === 'VIDEO_WATCHED') window.__changes.push(e.data);
        });
        viewCourse('portales/java-basico/index.html', 'Java Básico');
    });
    const frame = await (await page.waitForSelector('#courseFrame')).contentFrame();
    await frame.waitForSelector('.video-card', { state: 'attached' });
    await frame.evaluate(() => Curso.toggleVideo('1-1', 1, 1));
    await page.waitForFunction(() => document.getElementById('prog-java-basico-text').textContent === '3%');
    // Ejercitar también el mismo controlador usado por el modal, sin abrir el reproductor remoto.
    await frame.evaluate(() => Modal.toggleVideoVisto('1-1', 1, 1));
    await page.waitForFunction(() => document.getElementById('prog-java-basico-text').textContent === '0%');
    assert.deepEqual(await page.evaluate(() => window.__changes.map(m => [m.courseId, m.videoId, m.watched])), [
        ['java_basico', '1-1', true], ['java_basico', '1-1', false]
    ]);
    assert.deepEqual(errors, []);
});

test('El portal ignora mensajes ajenos al iframe y acepta OPEN_VIDEO del curso', async t => {
    const { page, errors } = await pagina(t, '/index.html');
    await page.evaluate(() => {
        window.__opened = [];
        openGlobalModal = (...args) => window.__opened.push(args);
        viewCourse('portales/java-basico/index.html', 'Java Básico');
    });
    const frame = await (await page.waitForSelector('#courseFrame')).contentFrame();
    await frame.waitForSelector('.video-card', { state: 'attached' });
    await page.evaluate(() => {
        const frameWindow = document.getElementById('courseFrame').contentWindow;
        const data = { type: 'OPEN_VIDEO', url: 'https://drive.google.com/file/d/test/preview', title: 'Prueba' };
        window.dispatchEvent(new MessageEvent('message', { data, origin: location.origin, source: window }));
        window.dispatchEvent(new MessageEvent('message', { data, origin: 'https://otro.example', source: frameWindow }));
        window.dispatchEvent(new MessageEvent('message', { data: { type: 'OPEN_VIDEO', url: 42 }, origin: location.origin, source: frameWindow }));
    });
    assert.deepEqual(await page.evaluate(() => window.__opened), []);
    await frame.evaluate(() => Modal.abrirVideo(1, 1));
    await page.waitForFunction(() => window.__opened.length === 1);
    assert.equal(await page.evaluate(() => window.__opened[0][1]), 'Intro Java');
    assert.deepEqual(errors, []);
});

test('La evaluación conserva 15 preguntas, 30 puntos y una alternativa correcta por pregunta', async t => {
    const { page } = await pagina(t);
    const result = await page.evaluate(() => ({
        count: EVALUACION_DATA.preguntas.length,
        points: EVALUACION_DATA.preguntas.reduce((sum, q) => sum + q.puntos, 0),
        pass: EVALUACION_DATA.puntajeAprobacion,
        correct: EVALUACION_DATA.preguntas.map(q => q.opciones.filter(o => o.esCorrecta).length)
    }));
    assert.deepEqual(result, { count: 15, points: 30, pass: 24, correct: Array(15).fill(1) });
});
