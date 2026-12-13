// Renders public/og/default.png (1200×630) from an HTML card. Re-run after changing name/tagline.
import { chromium } from 'playwright';
import { readFileSync } from 'node:fs';
const font = (p) => readFileSync(p).toString('base64');
const serif = font('node_modules/@fontsource-variable/newsreader/files/newsreader-latin-wght-normal.woff2');
const serifI = font('node_modules/@fontsource-variable/newsreader/files/newsreader-latin-wght-italic.woff2');
const photo = font('src/assets/photos/hero-girls-in-ict.jpg');
const sans = font('node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2');
const html = `<html><head><style>
@font-face{font-family:S;src:url(data:font/woff2;base64,${serif})}
@font-face{font-family:S;font-style:italic;src:url(data:font/woff2;base64,${serifI})}
@font-face{font-family:I;src:url(data:font/woff2;base64,${sans})}
body{margin:0;width:1200px;height:630px;background:#f7fafd;color:#102033;font-family:I}
.c{position:absolute;top:0;bottom:0;left:0;right:430px;padding:84px 60px 84px 96px;display:flex;flex-direction:column;justify-content:space-between;border-left:14px solid #1c5fae}
.e{font-size:22px;letter-spacing:.16em;text-transform:uppercase;color:#1c5fae;font-weight:600}
h1{font-family:S;font-weight:450;font-size:92px;margin:18px 0 0;letter-spacing:-.02em}
p{font-family:S;font-style:italic;font-size:40px;color:#44546a;margin:20px 0 0;max-width:640px;line-height:1.2}
.f{font-size:22px;color:#5a6a80;border-top:1.5px solid #102033;padding-top:22px}
.ph{position:absolute;top:40px;right:40px;bottom:40px;width:370px;border-radius:28px;background:url(data:image/jpeg;base64,${photo}) 50% 60%/cover}</style></head><body><div class="ph"></div><div class="c"><div><div class="e">AI Researcher &amp; Engineer</div><h1>Aysel Rahimli</h1>
<p>Building intelligent systems we can understand, trust, and rely on.</p></div>
<div class="f">Trustworthy AI · Multi-agent systems · Geometric &amp; quantum machine learning</div></div></body></html>`;
const b = await chromium.launch();
const pg = await b.newPage({ viewport: { width: 1200, height: 630 } });
await pg.setContent(html, { waitUntil: 'load' });
await pg.evaluate(() => document.fonts.ready);
await pg.screenshot({ path: 'public/og/default.png' });
await b.close();
console.log('wrote public/og/default.png');
