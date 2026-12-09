// Renders scripts/resume/resume.html to public/muskan-jindal-resume.pdf (and a PNG preview).
// Run: node scripts/resume/build.cjs
const path = require('path');
const { chromium } = require('playwright');

(async () => {
  const html = 'file://' + path.join(__dirname, 'resume.html');
  const out = path.join(__dirname, '..', '..', 'public', 'muskan-jindal-resume.pdf');
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto(html, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.pdf({ path: out, format: 'A4', printBackground: true, preferCSSPageSize: true });
  await page.setViewportSize({ width: 794, height: 1123 });
  await page.screenshot({ path: path.join(__dirname, 'preview.png'), fullPage: false });
  const overflow = await page.evaluate(() => {
    const page = document.querySelector('.page').getBoundingClientRect();
    const last = [...document.querySelectorAll('main > *, aside > *')].map((e) => e.getBoundingClientRect().bottom);
    return Math.round(Math.max(...last) - page.bottom);
  });
  console.log('wrote', out, 'overflow px:', overflow);
  await browser.close();
})();
