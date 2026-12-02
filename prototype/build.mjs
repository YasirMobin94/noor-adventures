// Reproducible build: inlines the three scripts into one HTML file. No dependencies, no timestamps.
// Usage: node build.mjs   ->   dist/index.html   (same inputs always give the same bytes)
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { createRequire } from 'node:module';

const src = name => readFileSync(new URL('./src/' + name, import.meta.url), 'utf8');
const require = createRequire(import.meta.url);
const C = require('./src/core.js');
const { pack, withdrawn } = require('./src/content.js');

// Build gate: report exactly what a child-facing build is allowed to show.
const release = C.releasePack(pack, withdrawn);
console.log(`content: ${pack.length} records, ${release.length} approved for children`);
for (const i of pack) if (i.status === 'approved' && !C.isApproved(i)) throw new Error(`"${i.id}" is marked approved but its record is incomplete`);

let html = src('index.template.html');
for (const [mark, file] of [['/*__CORE__*/', 'core.js'], ['/*__CONTENT__*/', 'content.js'], ['/*__GAME__*/', 'game.js']]) {
  const code = src(file);
  if (code.includes('</script')) throw new Error(file + ' contains a closing script tag');
  if (!html.includes(mark)) throw new Error('missing marker ' + mark);
  html = html.replace(mark, () => '\n' + code);
}
mkdirSync(new URL('./dist/', import.meta.url), { recursive: true });
writeFileSync(new URL('./dist/index.html', import.meta.url), html);
console.log(`dist/index.html ${Buffer.byteLength(html)} bytes sha256 ${createHash('sha256').update(html).digest('hex').slice(0, 16)}`);
