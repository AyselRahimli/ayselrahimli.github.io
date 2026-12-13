// Checks every link in dist/: internal paths and #anchors against built files; external URLs with GET.
// Usage: npm run build && node scripts/check-links.mjs [--internal-only]
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';

const DIST = 'dist';
const internalOnly = process.argv.includes('--internal-only');
const files = [];
(function walk(d) { for (const f of readdirSync(d)) { const p = join(d, f); if (statSync(p).isDirectory()) walk(p); else if (p.endsWith('.html')) files.push(p); } })(DIST);

const idsByFile = new Map();
const pageOf = (file) => '/' + relative(DIST, file).split('\\').join('/').replace(/index\.html$/, '');
for (const f of files) idsByFile.set(pageOf(f), new Set([...readFileSync(f, 'utf8').matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));

const internal = [], external = new Map();
for (const f of files) {
  const html = readFileSync(f, 'utf8');
  for (const [, href] of html.matchAll(/<a\s[^>]*href="([^"]+)"/g)) {
    if (href.startsWith('mailto:')) continue;
    if (/^https?:\/\//.test(href)) { if (!external.has(href)) external.set(href, pageOf(f)); continue; }
    internal.push({ from: pageOf(f), href });
  }
}

let bad = 0;
for (const { from, href } of internal) {
  const [path, hash] = href.split('#');
  const target = path === '' ? from : path.endsWith('/') ? path : path;
  const fsPath = join(DIST, target.replace(/^\//, ''));
  const exists = existsSync(fsPath) && statSync(fsPath).isFile() || existsSync(join(fsPath, 'index.html'));
  if (!exists) { bad++; console.log(`✗ internal ${href} (on ${from})`); continue; }
  if (hash && !(idsByFile.get(target.endsWith('/') || target.endsWith('.html') ? target : target + '/')?.has(hash))) { bad++; console.log(`✗ anchor ${href} (on ${from})`); }
}
console.log(`internal: ${internal.length} links checked`);

if (!internalOnly) {
  const BLOCKS_BOTS = [999, 429, 403];
  for (const [url, from] of external) {
    try {
      const r = await fetch(url, { method: 'GET', redirect: 'follow', headers: { 'User-Agent': 'portfolio-link-checker' }, signal: AbortSignal.timeout(20000) });
      if (r.ok) console.log(`✓ ${r.status} ${url}`);
      else if (BLOCKS_BOTS.includes(r.status)) console.log(`~ ${r.status} ${url} (site refuses automated requests; check manually)`);
      else { bad++; console.log(`✗ ${r.status} ${url} (on ${from})`); }
    } catch (e) { bad++; console.log(`✗ ERR ${url} ${e.message} (on ${from})`); }
  }
}
console.log(bad ? `\n${bad} broken link(s)` : '\nNo broken links');
process.exit(bad ? 1 : 0);
