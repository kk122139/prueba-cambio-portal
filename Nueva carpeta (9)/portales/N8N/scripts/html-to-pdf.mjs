import puppeteer from 'puppeteer';
import { fileURLToPath } from 'url';
import path from 'path';
import fs from 'fs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const materialDir = path.join(__dirname, '..', 'public', 'material');

const classes = [3, 4, 5, 6, 7, 8, 9, 10];

const browser = await puppeteer.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
});

for (const n of classes) {
    const folder = path.join(materialDir, `clase_${n}`);
    const htmlFile = path.join(folder, `clase${n}.html`);
    const pdfFile  = path.join(folder, `clase${n}.pdf`);

    if (!fs.existsSync(htmlFile)) {
        console.log(`Skipping clase_${n}: HTML not found`);
        continue;
    }

    const page = await browser.newPage();
    await page.goto(`file:///${htmlFile.replace(/\\/g, '/')}`, { waitUntil: 'networkidle0' });
    await page.pdf({ path: pdfFile, format: 'A4', printBackground: true, margin: { top: '20mm', bottom: '20mm', left: '15mm', right: '15mm' } });
    await page.close();
    console.log(`✓ clase${n}.pdf generado`);
}

await browser.close();
console.log('Conversión completa.');
