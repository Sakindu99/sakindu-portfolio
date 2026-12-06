import assert from 'node:assert/strict';
import { readFile, readdir, stat } from 'node:fs/promises';
import { dirname, extname, join, resolve, sep } from 'node:path';

const root = resolve('out');
const references = new Set();
let pages = 0;

async function visit(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const file = join(directory, entry.name);
    if (entry.isDirectory()) {
      await visit(file);
      continue;
    }
    if (!['.html', '.css'].includes(extname(file))) continue;
    const content = await readFile(file, 'utf8');
    if (extname(file) === '.html') pages++;
    const urls = extname(file) === '.html'
      ? [...content.matchAll(/\b(?:src|href)="([^"#][^"]*)"/g)].map(match => match[1])
      : [...content.matchAll(/url\(\s*["']?([^"')]+)["']?\s*\)/g)].map(match => match[1]);
    for (const reference of urls) {
      if (/^(?:[a-z][a-z0-9+.-]*:|\/\/|#)/i.test(reference)) continue;
      const pathname = decodeURIComponent(reference.split(/[?#]/)[0].replaceAll('&amp;', '&'));
      if (!pathname) continue;
      const asset = pathname.startsWith('/') ? resolve(root, `.${pathname}`) : resolve(dirname(file), pathname);
      assert.ok(asset === root || asset.startsWith(root + sep), 'An asset reference leaves the exported site.');
      references.add(asset);
    }
  }
}

await visit(root);
for (const file of references) {
  const info = await stat(file).catch(() => null);
  if (info?.isDirectory()) {
    assert.ok(await stat(join(file, 'index.html')).catch(() => null), `Missing route index: ${file}`);
  } else {
    assert.ok(info?.isFile() || await stat(`${file}.html`).catch(() => null), `Missing asset or route: ${file}`);
  }
}
console.log(`Asset checks passed: ${references.size} local references across ${pages} exported HTML pages and their stylesheets.`);
