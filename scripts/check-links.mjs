// Checks every internal link, image, script and stylesheet in dist/ points to a file that exists.
import { readdir, readFile, stat } from 'node:fs/promises';
import { join, dirname } from 'node:path';

const dist = new URL('../dist/', import.meta.url).pathname;
const base = (process.env.BASE_PATH || '').replace(/\/$/, '');
const bad = [];
let files = 0, links = 0;

async function walk(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) await walk(p);
    else if (e.name.endsWith('.html')) await check(p);
  }
}
const exists = async (p) => { try { return (await stat(p)).isFile(); } catch { return false; } };

async function resolves(urlPath) {
  let p = urlPath.split('#')[0].split('?')[0];
  if (base && p.startsWith(base)) p = p.slice(base.length) || '/';
  p = decodeURIComponent(p);
  const full = join(dist, p);
  return (await exists(full)) || (await exists(join(full, 'index.html'))) || (p.endsWith('/') && (await exists(join(dist, p, 'index.html'))));
}

async function check(file) {
  files++;
  const html = await readFile(file, 'utf8');
  const re = /(?:href|src)="([^"]+)"/g;
  let m;
  while ((m = re.exec(html))) {
    const u = m[1];
    if (/^(https?:|mailto:|tel:|sms:|data:|javascript:|#|\/\/)/.test(u) || u.includes('<?php')) continue;
    links++;
    const target = u.startsWith('/') ? u : join(dirname(file.replace(dist, '/')), u);
    if (!(await resolves(target))) bad.push(`${file.replace(dist, '')}: ${u}`);
  }
}

await walk(dist);
console.log(`Checked ${links} internal references in ${files} pages.`);
if (bad.length) {
  console.error(`Broken references (${bad.length}):\n` + [...new Set(bad)].join('\n'));
  process.exit(1);
}
