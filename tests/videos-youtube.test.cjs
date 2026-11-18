// Videos de YouTube: cobertura de todas las lecciones y reproductor embebido en cada curso.
// Las solicitudes externas se bloquean; se valida la URL y la política de referer del iframe.
const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const vm = require('node:vm');
const { chromium } = require('playwright');
const root = path.resolve(__dirname, '..');
const EMBED = /^https:\/\/www\.youtube-nocookie\.com\/embed\/[\w-]{11}\?rel=0/;
let browser, server, origin;

function loadVideos() {
    const sandbox = { window: {} };
    vm.runInNewContext(fs.readFileSync(path.join(root, 'assets/js/youtube-videos.js'), 'utf8'), sandbox);
    return sandbox.window.YouTubeVideos;
}

function videoKeysFromTable(file, nameCol, idCol) {
    return fs.readFileSync(path.join(root, file), 'utf8').replace(/^\uFEFF/, '').split(/\r?\n/)
        .map(line => line.split(';'))
        .filter(cols => /^\d+$/.test(cols[0]) && (/video/i.test(cols[cols.length - 1]) || /\.mp4$/i.test(cols[nameCol])))
        .map(cols => cols[idCol].trim());
}

test('Cada lección en video de los 7 cursos tiene un ID de YouTube válido', () => {
    const videos = loadVideos();
    const js = file => fs.readFileSync(path.join(root, file), 'utf8');
    const sources = {
        'angular': videoKeysFromTable('Portal Angular/Dirve.txt', 2, 3),
        'github': videoKeysFromTable('portales/Github/Dirve.txt', 2, 3),
        'powerautomate': videoKeysFromTable('Portal Power Automate/Drive.txt', 1, 2),
        'springboot': videoKeysFromTable('portales/java-springboot/Drive.csv', 2, 3),
        'apigee': [...js('portales/apigee/assets/js/data/driveData.js').matchAll(/titulo:\s*"[^"]+",\s*archivo:\s*"[^"]+",\s*idDrive:\s*"([^"]+)"/g)].map(m => m[1]),
        'java-basico': [...js('portales/java-basico/assets/js/data/driveData.js').matchAll(/titulo:\s*"[^"]+",\s*driveId:\s*"([^"]+)"/g)].map(m => m[1]),
        'powerapps': [...js('PowerApps/index.html').matchAll(/title:"[^"]+",driveId:"([^"]+)"/g)].map(m => m[1])
    };
    const expected = { angular: 279, github: 72, powerautomate: 86, springboot: 126, apigee: 51, 'java-basico': 39, powerapps: 106 };
    for (const [course, keys] of Object.entries(sources)) {
        const unique = [...new Set(keys)];
        assert.equal(unique.length, expected[course], `${course}: cantidad de lecciones leídas`);
        const missing = unique.filter(key => !videos.getId(course, key));
        assert.deepEqual(missing, [], `${course}: lecciones sin video`);
        assert.match(videos.embedUrl(course, unique[0]), EMBED);
    }
    assert.equal(videos.getId('angular', 'no-existe'), null);
    assert.equal(videos.embedUrl('angular', 'no-existe'), 'about:blank');
});

test('Las 9 clases de N8N apuntan a un video público de YouTube', () => {
    const constants = fs.readFileSync(path.join(root, 'portales/N8N/constants.ts'), 'utf8');
    const urls = [...constants.matchAll(/id: 'n8n-\d+',[^\n]*?icon: '[^']*', url: '([^']*)'/g)].map(m => m[1]);
    assert.equal(urls.length, 9);
    for (const url of urls) assert.match(url, /^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/);
});

before(async () => {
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

async function portal(t) {
    const context = await browser.newContext({ viewport: { width: 1440, height: 1000 }, serviceWorkers: 'block' });
    t.after(() => context.close());
    const requested = [];
    await context.route('**/*', route => {
        const url = route.request().url();
        if (new URL(url).origin === origin) return route.continue();
        requested.push(url);
        if (route.request().resourceType() === 'document') return route.fulfill({ contentType: 'text/html', body: '<html><body></body></html>' });
        return route.fulfill({ contentType: 'application/javascript', body: url.includes('tailwindcss.com') ? 'window.tailwind = { config: {} };' : '' });
    });
    const page = await context.newPage();
    page.setDefaultTimeout(10000);
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto(origin + '/index.html');
    await page.evaluate(() => document.getElementById('loginOverlay').style.display = 'none');
    return { page, errors, requested };
}

/** Busca el iframe visible de YouTube en el curso o en el modal global del portal. */
async function youtubeFrame(page, frame) {
    for (let i = 0; i < 40; i++) {
        for (const scope of [frame, page]) {
            const found = await scope.evaluate(() => [...document.querySelectorAll('iframe')]
                .map(node => ({ src: node.src, policy: node.referrerPolicy, visible: node.getBoundingClientRect().width > 200 }))
                .find(item => item.src.includes('youtube') && item.visible));
            if (found) return found;
        }
        await page.waitForTimeout(250);
    }
    return null;
}

for (const id of ['java_basico', 'springboot', 'apigee', 'angular', 'github', 'powerapps', 'powerautomate', 'n8n']) {
    test(`${id}: la primera clase se reproduce embebida desde YouTube`, async t => {
        const { page, errors } = await portal(t);
        await page.evaluate(id => PortalLearning.resume(id), id);
        const frame = await (await page.waitForSelector('#courseFrame')).contentFrame();
        await frame.waitForFunction(() => window.PortalCourseProgress?.getLessons().length > 0);
        await frame.evaluate(() => PortalCourseProgress.getLessons()[0].openElement.click());
        const player = await youtubeFrame(page, frame);
        assert.ok(player, 'No apareció un iframe de YouTube');
        assert.match(player.src, id === 'n8n' ? /^https:\/\/www\.youtube-nocookie\.com\/embed\/[\w-]{11}\?rel=0&autoplay=1$/ : EMBED);
        assert.equal(player.policy, 'strict-origin-when-cross-origin');
        assert.equal(player.visible, true);
        assert.deepEqual(errors, []);
    });
}


test('Spring Boot: dos aperturas solapadas conservan solo el video más reciente', async t => {
    const { page, errors } = await portal(t);
    await page.evaluate(() => {
        window.__videoMessages = [];
        addEventListener('message', event => {
            if (event.data?.type === 'OPEN_VIDEO') __videoMessages.push(event.data.url);
        });
        viewCourse('portales/java-springboot/index.html', 'Spring Boot');
    });
    const frame = await (await page.locator('#courseFrame').elementHandle()).contentFrame();
    await frame.waitForFunction(() => typeof DataLoader !== 'undefined' && DataLoader.getSection(1)?.videos.length > 0);
    await frame.evaluate(async () => {
        const original = DataLoader.loadSummary;
        const releases = [];
        DataLoader.loadSummary = () => new Promise(resolve => releases.push(resolve));
        try {
            const video = DataLoader.getSection(1).videos[0];
            const first = VideoPlayer.openVideo(video.idVideo, 1, 0);
            const second = VideoPlayer.openVideo(video.idVideo, 1, 0);
            releases[1](null);
            await second;
            releases[0](null);
            await first;
        } finally { DataLoader.loadSummary = original; }
    });
    const player = await youtubeFrame(page, frame);
    assert.ok(player, 'La apertura solapada no debe limpiar el reproductor activo');
    assert.match(player.src, EMBED);
    const messages = await page.evaluate(() => __videoMessages);
    assert.equal(messages.length, 1, 'La solicitud anterior no debe reemplazar el video actual');
    assert.match(messages[0], EMBED);
    assert.deepEqual(errors, []);
});
