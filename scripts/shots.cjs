// Screenshot the built site at desktop / tablet / mobile. Usage: node scripts/shots.cjs [outDir] [full]
const { chromium } = require('playwright');
const { spawn } = require('node:child_process');
(async () => {
const out = process.argv[2] ?? 'shots';
require('node:fs').mkdirSync(out, { recursive: true });
const full = process.argv[3] === 'full';
const srv = spawn('npx', ['astro', 'preview', '--port', '4329'], { stdio: 'ignore' });
await new Promise((r) => setTimeout(r, 5000));
const b = await chromium.launch();
for (const [n, w, h] of [['desktop', 1440, 900], ['tablet', 820, 1180], ['mobile', 390, 844]]) {
  const p = await b.newPage({ viewport: { width: w, height: h } });
  const errs = [];
  p.on('console', (m) => m.type() === 'error' && errs.push(m.text()));
  p.on('pageerror', (e) => errs.push(String(e)));
  await p.goto('http://localhost:4329/muskan-portfolio/', { waitUntil: 'networkidle' });
  await p.waitForTimeout(2200);
  if (full) {
    // trigger reveals
    await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 400) { scrollTo({ top: y, behavior: 'instant' }); await new Promise(r => setTimeout(r, 60)); } scrollTo({ top: 0, behavior: 'instant' }); });
    await p.waitForTimeout(1200);
  }
  await p.screenshot({ path: `${out}/${n}.png`, fullPage: full });
  console.log(n, errs.length ? errs : 'no console errors');
}
await b.close();
srv.kill();
})();
