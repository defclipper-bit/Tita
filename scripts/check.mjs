// Repo sanity checks. Run with: npm run check  (Node 18+)
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative, extname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const EXT = join(ROOT, 'extension');
let failures = 0;
const fail = (msg) => { failures++; console.error(`FAIL ${msg}`); };
const ok = (msg) => console.log(`ok   ${msg}`);

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    if (name === '.git' || name === 'node_modules') continue;
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p, out); else out.push(p);
  }
  return out;
}

// 1. Manifest is valid and every referenced file exists.
const manifest = JSON.parse(readFileSync(join(EXT, 'manifest.json'), 'utf8'));
if (manifest.manifest_version !== 3) fail('manifest_version must be 3');
if (manifest.name !== 'ApexTerra') fail('manifest name must be ApexTerra');
const refs = [
  manifest.background?.service_worker,
  manifest.side_panel?.default_path?.split('?')[0],
  ...Object.values(manifest.icons || {}),
  ...Object.values(manifest.action?.default_icon || {}),
  ...(manifest.content_scripts || []).flatMap((c) => c.js || []),
].filter(Boolean);
for (const r of refs) if (!existsSync(join(EXT, r))) fail(`manifest references missing file: ${r}`);
ok(`manifest (${refs.length} file refs)`);

// 2. No inline scripts or inline handlers in extension HTML pages.
for (const f of walk(EXT).filter((p) => extname(p) === '.html')) {
  const html = readFileSync(f, 'utf8');
  if (/<script(?![^>]*\bsrc=)[^>]*>/i.test(html)) fail(`inline <script> in ${relative(ROOT, f)}`);
  if (/\son[a-z]+\s*=\s*["']/i.test(html)) fail(`inline event handler in ${relative(ROOT, f)}`);
}
ok('no inline scripts in extension pages');

// 3. Forbidden strings anywhere in the repo (legacy brand, legacy prefixes, license servers).
const TEXT_EXT = new Set(['.js', '.mjs', '.json', '.html', '.css', '.md', '.svg', '.py', '.txt', '.yml', '.yaml']);
const SELF = fileURLToPath(import.meta.url);
const forbidden = [
  /tuyul/i,
  /tuyulkonten/i,
  /workers\.dev/i,
  /\bdata-tk/i,
  /\btk(Text|Audio|Refs|Raw)\b/,
  /\btk2_/,
  /\btkf_/,
  /\bsugih\b/i,
];
for (const f of walk(ROOT)) {
  if (f === SELF || !TEXT_EXT.has(extname(f))) continue;
  const text = readFileSync(f, 'utf8');
  for (const re of forbidden) if (re.test(text)) fail(`forbidden pattern ${re} in ${relative(ROOT, f)}`);
}
ok('no forbidden strings');

// 4. Pure lib modules import in Node without DOM globals.
const PURE = ['style-presets.js'];
for (const name of PURE) {
  try {
    const mod = await import(pathToFileURL(join(EXT, 'lib', name)).href);
    if (!Object.keys(mod).length) fail(`lib/${name} has no exports`);
  } catch (err) {
    fail(`lib/${name} failed to import in Node: ${err.message}`);
  }
}
const { NICHE_PRESETS } = await import(pathToFileURL(join(EXT, 'lib', 'style-presets.js')).href);
const ids = NICHE_PRESETS.map((p) => p.id).sort().join(',');
if (ids !== 'finance,history,horror,kids,motivation,true-crime') fail(`unexpected preset ids: ${ids}`);
ok(`pure lib modules (${PURE.length})`);

if (failures) { console.error(`\n${failures} check(s) failed`); process.exit(1); }
console.log('\nAll checks passed.');
