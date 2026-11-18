// Navegador temporal y solicitudes externas bloqueadas.
const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const { chromium } = require('playwright');

const root = path.resolve(__dirname, '..');
const screenshots = path.join(root, '_revision_local/2026-10-25-reproductor-tema');
const toggleSelector = '.theme-toggle-header, .pa-theme-btn, button[onclick="toggleTheme()"], button[title="Modo claro"], button[title="Modo oscuro"]';
let browser, server, origin;

before(async () => {
    fs.mkdirSync(screenshots, { recursive: true });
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

after(async () => {
    await browser?.close();
    if (server) await new Promise(resolve => server.close(resolve));
});

async function portal(t, initial = {}) {
    const context = await browser.newContext({ viewport: { width: 1280, height: 900 }, serviceWorkers: 'block' });
    t.after(() => context.close());
    await context.route('**/*', route => {
        if (new URL(route.request().url()).origin === origin) return route.continue();
        if (route.request().resourceType() === 'document') {
            return route.fulfill({ status: 200, contentType: 'text/html', body: '<html><body style="background:#000"></body></html>' });
        }
        return route.fulfill({ status: 200, contentType: 'application/javascript', body: route.request().url().includes('tailwindcss.com') ? 'window.tailwind = { config: {} };' : '' });
    });
    const page = await context.newPage();
    page.setDefaultTimeout(7000);
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    page.on('dialog', dialog => dialog.dismiss());
    await page.goto(origin + '/index.html');
    await page.evaluate(values => {
        Object.entries(values).forEach(([key, value]) => localStorage.setItem(key, value));
    }, initial);
    await page.reload();
    await page.evaluate(() => document.getElementById('loginOverlay').style.display = 'none');
    return { page, errors };
}

const courses = [
    ['Java Básico', 'portales/java-basico/index.html', 'java_basico_tema'],
    ['Spring Boot', 'portales/java-springboot/index.html', 'javaspring_theme_v1'],
    ['Apigee', 'portales/apigee/index.html', 'apigee_tema'],
    ['Angular', 'Portal Angular/index.html', 'angular_theme_v1'],
    ['GitHub', 'portales/Github/index.html', 'github_theme_v1'],
    ['Power BI', 'portales/power-bi/powerbi_academy_con_sync200000000.html', 'powerbi_theme_v3'],
    ['Power Apps', 'PowerApps/index.html', 'academy-theme'],
    ['Power Automate', 'Portal Power Automate/index.html', 'powerautomate_theme_v1'],
    ['N8N', 'portales/N8N/dist/index.html', 'academy_dark']
];

async function openCourse(page, url, title) {
    await page.evaluate(({ url, title }) => viewCourse(url, title), { url, title });
    const frame = await (await page.waitForSelector('#courseFrame')).contentFrame();
    await frame.locator(toggleSelector).first().waitFor({ state: 'attached' });
    return frame;
}

async function assertTheme(page, frame, dark) {
    await page.waitForFunction(dark => document.body.classList.contains('light-mode') !== dark, dark);
    await frame.waitForFunction(dark => document.body.classList.contains('dark') === dark, dark);
    // Dejar pasar efectos y observadores: el tema no debe rebotar al anterior.
    await page.waitForTimeout(100);
    // Comparar la paleta final, después de las transiciones CSS del fondo del curso.
    await frame.evaluate(async () => {
        getComputedStyle(document.body).backgroundColor;
        const transitions = document.getAnimations().filter(animation =>
            animation.effect?.target === document.body && animation.effect.getTiming().iterations !== Infinity);
        await Promise.all(transitions.map(animation => animation.finished.catch(() => {})));
    });
    assert.equal(await frame.evaluate(() => document.body.classList.contains('dark')), dark);
    assert.equal(await page.evaluate(() => localStorage.getItem('theme')), dark ? 'dark' : 'light');
    const icon = frame.locator(toggleSelector).first().locator('i');
    assert.equal(await icon.evaluate((node, dark) => node.classList.contains('fa-moon') === dark && node.classList.contains('fa-sun') !== dark, dark), true, 'El icono del curso debe representar el mismo tema actual que el portal');
    assert.equal(await frame.locator(toggleSelector).first().getAttribute('aria-label'), dark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro');
    assert.equal(await page.locator('#themeToggle i').evaluate((node, dark) => node.classList.contains('fa-moon') === dark, dark), true);
}

for (const [title, url, themeKey] of courses) {
    test(`${title}: hereda el tema, ambos controles funcionan y se conserva al recargar`, async t => {
        const { page, errors } = await portal(t, { theme: 'light', [themeKey]: themeKey === 'academy_dark' ? 'true' : 'dark' });
        let frame = await openCourse(page, url, title);
        await assertTheme(page, frame, false);
        const initialBackground = await frame.evaluate(() => getComputedStyle(document.body).backgroundColor);
        await page.locator('#themeToggle').click();
        await assertTheme(page, frame, true);
        assert.notEqual(await frame.evaluate(() => getComputedStyle(document.body).backgroundColor), initialBackground);
        if (title === 'Power Automate') {
            await frame.getByRole('button', { name: 'Curso', exact: true }).click();
            await frame.locator('.academy-completion:visible').waitFor();
            await page.screenshot({ path: path.join(screenshots, 'powerautomate-ubicacion-dark.png') });
        }
        // Evento DOM para N8N: su tamaño depende del CDN de Tailwind, bloqueado en estas pruebas.
        await frame.locator(toggleSelector).first().dispatchEvent('click');
        await assertTheme(page, frame, false);
        if (title === 'Power Automate') await page.screenshot({ path: path.join(screenshots, 'powerautomate-ubicacion-light.png') });
        await frame.locator(toggleSelector).first().dispatchEvent('click');
        await assertTheme(page, frame, true);
        await page.reload();
        await page.evaluate(() => document.getElementById('loginOverlay').style.display = 'none');
        frame = await openCourse(page, url, title);
        await assertTheme(page, frame, true);
        assert.deepEqual(errors, []);
    });
}

function contrast(a, b) {
    const luminance = rgb => {
        const channels = rgb.match(/[\d.]+/g).slice(0, 3).map(Number).map(c => {
            c /= 255;
            return c <= .04045 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4;
        });
        return channels[0] * .2126 + channels[1] * .7152 + channels[2] * .0722;
    };
    const first = luminance(a), second = luminance(b);
    return (Math.max(first, second) + .05) / (Math.min(first, second) + .05);
}

test('El reproductor y resumen real de Spring Boot tienen contraste en ambos temas y caben en móvil', async t => {
    const { page, errors } = await portal(t, { theme: 'dark' });
    const frame = await openCourse(page, courses[1][1], 'Spring Boot');
    await frame.waitForFunction(() => DataLoader.getSection(1)?.videos?.length > 0);
    await frame.evaluate(() => VideoPlayer.openVideo('1iyx9e1xhWXWj_5rYn6Afudh5QOTG-wa9', 1, 0));
    await page.locator('#globalVideoModal').waitFor({ state: 'visible' });
    await page.locator('#globalModalSummary .key-points').waitFor();
    assert.match(await page.locator('#globalModalSummary').textContent(), /PaymentChain|financiero/);
    assert.equal(await page.locator('#globalModalTitle').textContent(), 'presentación caso uso global curso');
    for (const theme of ['dark', 'light']) {
        await page.evaluate(theme => changeTheme(theme), theme);
        for (const width of [1280, 390]) {
            await page.setViewportSize({ width, height: width === 390 ? 844 : 900 });
            const result = await page.evaluate(() => {
                const header = document.querySelector('.portal-video-header');
                const title = document.getElementById('globalModalTitle');
                const summary = document.getElementById('globalModalSummary');
                const button = document.querySelector('.portal-video-close');
                const bounds = element => { const r = element.getBoundingClientRect(); return { x: r.x, y: r.y, right: r.right, bottom: r.bottom }; };
                return { header: bounds(header), title: bounds(title), button: bounds(button),
                    titleColor: getComputedStyle(title).color, headerColor: getComputedStyle(header).backgroundColor,
                    closeColor: getComputedStyle(button.querySelector('span')).color, closeBackground: getComputedStyle(button).backgroundColor,
                    summaryColor: getComputedStyle(summary).color, summaryBackground: getComputedStyle(summary).backgroundColor };
            });
            assert.ok(contrast(result.titleColor, result.headerColor) >= 4.5, 'El título necesita contraste suficiente');
            assert.ok(contrast(result.summaryColor, result.summaryBackground) >= 4.5, 'El resumen necesita contraste suficiente');
            assert.ok(contrast(result.closeColor, result.closeBackground) >= 4.5, 'La cruz de cierre necesita contraste en ambos temas');
            assert.ok(result.title.right <= result.button.x && result.title.bottom <= result.header.bottom);
            assert.ok(result.button.right <= width && result.header.x >= 0);
            await page.locator('.portal-video-dialog').screenshot({ path: path.join(screenshots, `${theme}-${width}.png`) });
        }
    }
    await page.locator('.portal-video-close').click();
    await page.locator('#globalVideoModal').waitFor({ state: 'hidden' });
    assert.equal(await page.locator('#globalVideoFrame').getAttribute('src'), '');
    assert.equal(await page.evaluate(() => document.body.style.overflow), '');
    assert.deepEqual(errors, []);
});

test('Títulos muy largos se ajustan, y Escape o el fondo siguen cerrando el video', async t => {
    const { page } = await portal(t);
    await openCourse(page, courses[0][1], 'Java Básico');
    await page.setViewportSize({ width: 390, height: 650 });
    await page.evaluate(() => openGlobalModal('about:blank', 'TítuloLargoSinEspacios'.repeat(25)));
    const bounds = await page.locator('.portal-video-dialog').boundingBox();
    await page.screenshot({ path: path.join(screenshots, 'titulo-largo.png') });
    assert.ok(bounds.x >= 0 && bounds.x + bounds.width <= 391 && bounds.y >= 0 && bounds.y + bounds.height <= 651, JSON.stringify(bounds));
    assert.equal(await page.locator('#globalModalSummary').textContent(), 'Resumen no disponible para este video.');
    await page.keyboard.press('Escape');
    await page.locator('#globalVideoModal').waitFor({ state: 'hidden' });
    await page.evaluate(() => openGlobalModal('about:blank', 'Otro video'));
    await page.locator('#globalVideoModal').click({ position: { x: 1, y: 1 } });
    await page.locator('#globalVideoModal').waitFor({ state: 'hidden' });
});

test('El reproductor sigue visible dentro de la pantalla completa del curso', async t => {
    const { page, errors } = await portal(t, { theme: 'light' });
    await openCourse(page, courses[0][1], 'Java Básico');
    await page.locator('button[onclick="toggleFullScreen()"]').first().click();
    await page.waitForFunction(() => document.fullscreenElement?.id === 'section-course-viewer');
    await page.evaluate(() => openGlobalModal('about:blank', 'Video en pantalla completa', '<p>Resumen del video</p>'));
    await page.locator('.portal-video-close').click();
    assert.equal(await page.evaluate(() => document.fullscreenElement.id), 'section-course-viewer');
    assert.equal(await page.locator('#globalVideoFrame').getAttribute('src'), '');
    await page.evaluate(() => document.exitFullscreen());
    assert.deepEqual(errors, []);
});

test('Cambiar entre cursos y recibir el tema de otra pestaña conserva una única preferencia', async t => {
    const { page, errors } = await portal(t, { theme: 'light' });
    const first = await openCourse(page, courses[0][1], courses[0][0]);
    await assertTheme(page, first, false);
    await page.evaluate(() => changeTheme('dark'));
    await assertTheme(page, first, true);
    const second = await openCourse(page, courses[1][1], courses[1][0]);
    await assertTheme(page, second, true);
    const otherTab = await page.context().newPage();
    await otherTab.goto(origin + '/portales/java-basico/index.html');
    await otherTab.evaluate(() => localStorage.setItem('theme', 'light'));
    await assertTheme(page, second, false);
    await page.evaluate(() => closeCourseViewer());
    const reopened = await openCourse(page, courses[0][1], courses[0][0]);
    await assertTheme(page, reopened, false);
    assert.deepEqual(errors, []);
});
