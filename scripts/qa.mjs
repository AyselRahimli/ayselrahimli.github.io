// Browser QA: screenshots, overflow, broken images, console errors, axe accessibility.
// Usage: npm run build && npm run preview (in another shell) && node scripts/qa.mjs [baseUrl]
import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import { mkdirSync, writeFileSync } from 'node:fs';

const BASE = (process.argv[2] ?? 'http://localhost:4321').replace(/\/$/, '');
const OUT = 'docs/screenshots';
const PAGES = [
  '/', '/research/', '/projects/multi-agent-orchestration/', '/projects/geometric-qml/',
  '/projects/llm-from-scratch/', '/projects/navetra/', '/projects/accesspath/', '/projects/liver-segmentation/',
  '/publications/', '/talks/', '/impact/', '/about/', '/cv/', '/does-not-exist/',
];
const VIEWPORTS = [
  { name: 'mobile', width: 390, height: 844 },
  { name: 'tablet', width: 820, height: 1180 },
  { name: 'desktop', width: 1440, height: 900 },
];
const SHOT_PAGES = new Set(['/', '/research/', '/projects/geometric-qml/', '/projects/navetra/', '/publications/', '/talks/', '/impact/', '/cv/']);

mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch();
const report = { base: BASE, date: new Date().toISOString(), results: [] };

for (const vp of VIEWPORTS) {
  const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height } });
  for (const path of PAGES) {
    const page = await ctx.newPage();
    const errors = [];
    page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
    page.on('pageerror', (e) => errors.push(String(e)));
    const res = await page.goto(BASE + path, { waitUntil: 'networkidle' });
    // Force lazy images to load before checking them.
    await page.evaluate(async () => {
      document.querySelectorAll('img[loading="lazy"]').forEach((i) => (i.loading = 'eager'));
      await Promise.all([...document.images].map((i) => (i.complete ? null : new Promise((r) => (i.onload = i.onerror = r)))));
    });
    const checks = await page.evaluate(() => {
      const docW = document.documentElement.scrollWidth;
      const vw = window.innerWidth;
      const broken = [...document.images].filter((i) => !i.naturalWidth).map((i) => i.src);
      const h1 = document.querySelectorAll('h1').length;
      // Elements that stick out of the viewport (ignoring intentionally scrollable diagram frames).
      const overflowing = [...document.querySelectorAll('body *')]
        .filter((el) => !el.closest('.overflow-x-auto') && el.getBoundingClientRect().right > vw + 1)
        .slice(0, 5)
        .map((el) => el.tagName + '.' + String(el.className).slice(0, 60));
      return { hOverflow: docW > vw, docW, vw, broken, h1, overflowing };
    });
    let axe = [];
    if (vp.name !== 'tablet') {
      const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
      axe = r.violations.map((v) => ({ id: v.id, impact: v.impact, nodes: v.nodes.length, sample: v.nodes[0]?.target }));
    }
    if (SHOT_PAGES.has(path)) {
      const name = (path === '/' ? 'home' : path.replace(/^\/|\/$/g, '').replace(/\//g, '_')) + `-${vp.name}.png`;
      await page.screenshot({ path: `${OUT}/${name}`, fullPage: true });
    }
    report.results.push({ viewport: vp.name, path, status: res?.status(), errors, axe, ...checks });
    await page.close();
  }
  await ctx.close();
}
await browser.close();

writeFileSync('docs/qa-results.json', JSON.stringify(report, null, 2));
let problems = 0;
for (const r of report.results) {
  const issues = [];
  if (r.path !== '/does-not-exist/' && r.status !== 200) issues.push(`HTTP ${r.status}`);
  if (r.hOverflow) issues.push(`horizontal overflow ${r.docW}>${r.vw} ${r.overflowing.join(', ')}`);
  if (r.broken.length) issues.push(`broken images: ${r.broken.join(', ')}`);
  if (r.h1 !== 1) issues.push(`h1 count ${r.h1}`);
  if (r.errors.length && r.path !== '/does-not-exist/') issues.push(`console: ${r.errors.join(' | ')}`);
  if (r.axe.length) issues.push(`axe: ${r.axe.map((a) => `${a.id}(${a.impact},${a.nodes}) ${JSON.stringify(a.sample)}`).join('; ')}`);
  if (issues.length) { problems++; console.log(`✗ [${r.viewport}] ${r.path}\n   ${issues.join('\n   ')}`); }
}
console.log(problems ? `\n${problems} page/viewport combinations with issues` : `\nAll ${report.results.length} page/viewport checks passed`);
process.exit(problems ? 1 : 0);
