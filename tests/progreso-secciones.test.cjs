// Pruebas locales con Chrome/Chromium: ningún recurso externo ni Supabase es accesible.
// Ejecutar: node --test tests/progreso-secciones.test.cjs
const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const { chromium } = require('playwright');

const root = path.resolve(__dirname, '..');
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
        const source = filename;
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
        return route.fulfill({ status: 200, contentType: 'application/javascript', body: route.request().url().includes('tailwindcss.com') ? 'window.tailwind = { config: {} };' : '' });
    });
    const page = await context.newPage();
    page.setDefaultTimeout(7000);
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    page.on('dialog', dialog => dialog.dismiss());
    await page.goto(origin + url);
    return { page, errors };
}

const courses = [
    { name: 'Java Básico', path: '/portales/java-basico/index.html', section: '.seccion-curso', card: '.video-card[data-video]' },
    { name: 'Spring Boot', path: '/portales/java-springboot/index.html', section: '.course-section', card: '.video-card[data-video-id]:not(.video-card--pending)' },
    { name: 'Apigee', path: '/portales/apigee/index.html', section: '.seccion-curso', card: '.video-card[data-video]' },
    { name: 'Angular', path: '/Portal Angular/index.html', section: '.course-section', card: '.video-card[data-video-id]:not(.material-card)' },
    { name: 'GitHub', path: '/portales/Github/index.html', section: '.course-section', card: '.video-card[data-video-id]:not(.material-card)' },
    { name: 'Power BI', path: '/portales/power-bi-portal-gessof/powerbi_academy_con_sync200000000.html', section: '.course-section', card: '.video-card[data-id]:not([data-optional="true"])' },
    { name: 'Power Apps', path: '/PowerApps/index.html', section: '.pa-section', card: '.pa-video-card' },
    { name: 'Power Automate', path: '/Portal Power Automate/index.html', section: '.course-section', card: '.video-card[data-video-id]:not(.material-card)' },
    { name: 'N8N', path: '/portales/N8N/dist/index.html' }
];

async function openCourse(page, course) {
    if (course.name === 'Power BI') await page.locator('.main-nav-tab[onclick*="section-cursos"]').click();
    else await page.getByRole('button', { name: 'Curso', exact: true }).click();
    if (course.name === 'Apigee') await page.locator('.etapa-card--videos').click();
    await page.locator('.gessof-section-progress:visible').first().waitFor();
}

function firstSection(page, course) {
    if (course.name === 'N8N') return page.getByRole('heading', { name: /^Sección 1:/ }).locator('..').locator('..').locator('..');
    return page.locator(course.section + ':visible').filter({ has: page.locator('.gessof-section-progress') }).first();
}

for (const course of courses) {
    test(`${course.name}: barra por sección, marcar/desmarcar y recargar`, async t => {
        const { page, errors } = await pagina(t, course.path);
        await openCourse(page, course);
        let section = firstSection(page, course);
        let indicator = section.locator('.gessof-section-progress');
        const total = Number(await indicator.getAttribute('data-total'));
        const control = () => course.name === 'N8N'
            ? section.locator('button[title$="como vista"]').first()
            : course.name === 'Power Apps'
                ? section.locator('.pa-video-thumb').first()
                : section.locator(course.card).first().locator('.video-checkbox');
        assert.ok(total > 0);
        assert.equal(Number(await indicator.getAttribute('data-completed')), 0);
        assert.equal(total, await (course.name === 'N8N' ? section.locator('button[title$="como vista"]') : section.locator(course.card)).count());
        const countBefore = await page.locator('.gessof-section-progress').count();
        // N8N obtiene las dimensiones de sus botones desde el CDN de Tailwind, bloqueado aquí.
        const toggle = () => course.name === 'N8N' ? control().dispatchEvent('click') : control().click();
        await toggle();
        await page.waitForFunction(() => document.querySelector('.gessof-section-progress[data-completed="1"]'));
        assert.equal(await indicator.locator('[role="progressbar"]').getAttribute('aria-valuenow'), String(Math.round(100 / total)));
        // La segunda sección debe permanecer sin avance.
        assert.equal(await page.locator('.gessof-section-progress').nth(1).getAttribute('data-completed'), '0');
        await page.reload();
        await openCourse(page, course);
        section = firstSection(page, course);
        indicator = section.locator('.gessof-section-progress');
        await page.waitForFunction(() => document.querySelector('.gessof-section-progress[data-completed="1"]'));
        assert.equal(await indicator.getAttribute('data-completed'), '1');
        await toggle();
        await page.waitForFunction(() => !document.querySelector('.gessof-section-progress[data-completed="1"]'));
        assert.equal(await indicator.locator('[role="progressbar"]').getAttribute('aria-valuenow'), '0');
        assert.equal(await page.locator('.gessof-section-progress').count(), countBefore);
        assert.deepEqual(errors, []);
        t.diagnostic(`${countBefore} secciones con seguimiento; primera sección: ${total} videos.`);

        // Evidencia visual local y comprobación de que la barra se adapta al encabezado.
        const screenshotDir = path.join(root, '_revision_local/2026-10-22-progreso-secciones/capturas');
        fs.mkdirSync(screenshotDir, { recursive: true });
        if (course.name === 'Java Básico') {
            await control().click();
            await page.waitForFunction(() => document.querySelector('.gessof-section-progress[data-completed="1"]'));
            await page.waitForTimeout(300);
            await page.screenshot({ path: path.join(screenshotDir, 'java-basico.png') });
            await section.locator('.seccion-header').screenshot({ path: path.join(screenshotDir, 'ejemplo-progreso.png') });
        }
        await page.setViewportSize({ width: 390, height: 844 });
        await section.scrollIntoViewIfNeeded();
        const bounds = await indicator.boundingBox();
        assert.ok(bounds.width <= 390, 'La barra debe caber en una pantalla móvil');
        assert.ok(bounds.x >= 0 && bounds.x + bounds.width <= 391, 'La barra no debe quedar fuera de la pantalla');
        await indicator.screenshot({ path: path.join(screenshotDir, `${course.name.replace(/ /g, '-')}-movil.png`) });
    });
}

test('Completar una sección actualiza a 100%, y al desmarcar vuelve a cero sin duplicar barras', async t => {
    const { page } = await pagina(t, '/PowerApps/index.html');
    await openCourse(page, courses[6]);
    const section = firstSection(page, courses[6]);
    await section.locator('.pa-mark-section').click();
    await page.waitForSelector('.gessof-section-progress.is-complete');
    assert.equal(await section.locator('[role="progressbar"]').getAttribute('aria-valuenow'), '100');
    await section.locator('.pa-mark-section').click();
    await page.waitForFunction(() => !document.querySelector('.gessof-section-progress.is-complete'));
    assert.equal(await section.locator('[role="progressbar"]').getAttribute('aria-valuenow'), '0');
    assert.equal(await section.locator('.gessof-section-progress').count(), 1);
});

