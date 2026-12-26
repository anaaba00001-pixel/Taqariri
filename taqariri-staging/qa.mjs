import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';

const root = path.resolve('taqariri-staging');
const publicDir = path.join(root, 'public');
const read = file => fs.readFileSync(path.join(publicDir, file), 'utf8');
const exists = file => fs.existsSync(path.join(publicDir, file));
const skipLink = value => !value || value.startsWith('#') || /^(?:https?:|mailto:|tel:|javascript:|data:|blob:)/i.test(value);

function toPublicFile(value, currentFile) {
  const clean = value.split('#')[0].split('?')[0];
  if (!clean || clean.startsWith('/api/')) return null;
  if (clean === '/') return 'index.html';
  if (clean === '/saas') return 'saas.html';
  if (clean.startsWith('/')) return clean.slice(1);
  return path.posix.normalize(path.posix.join(path.posix.dirname(currentFile), clean));
}

function assertHtml(file) {
  const html = read(file);
  assert.match(html, /<meta[^>]+name=["']viewport["']/i, `${file}: viewport meta is required`);
  assert.match(html, /<title>[^<]+<\/title>/i, `${file}: title is required`);
  const ids = [...html.matchAll(/\bid=["']([^"']+)["']/gi)].map(match => match[1]);
  assert.equal(new Set(ids).size, ids.length, `${file}: duplicate HTML id detected`);
  for (const match of html.matchAll(/\b(?:href|src)=["']([^"']+)["']/gi)) {
    const link = match[1];
    if (skipLink(link)) continue;
    const target = toPublicFile(link, file);
    if (!target || target.startsWith('../') || target.includes('..\\')) continue;
    assert.ok(exists(target), `${file}: missing local asset ${link} -> ${target}`);
  }
  for (const match of html.matchAll(/<button\b([^>]*)>/gi)) {
    const attrs = match[1];
    assert.ok(/\bid=|\bonclick=|\btype=/i.test(attrs), `${file}: button has no type, id, or handler`);
  }
  return html;
}

const htmlFiles = fs.readdirSync(publicDir).filter(file => file.endsWith('.html')).sort();
for (const file of htmlFiles) assertHtml(file);

const index = read('index.html');
const saas = read('saas.html');
const saasJs = read('saas.js');
const editorCss = read('editor.css');
const saasCss = read('saas.css');
const worker = fs.readFileSync(path.join(root, 'worker.mjs'), 'utf8');

for (const view of ['home', 'login', 'signup', 'forgot', 'complete', 'reset', 'pricing', 'checkout', 'account', 'dashboard', 'admin', 'receipt']) {
  assert.match(saasJs, new RegExp(`"${view}"`), `saas.js: missing view ${view}`);
}
for (const expected of ['/api/admin/', '/api/checkout', '/api/admin/support', '/api/account/export', '/api/account/delete']) {
  assert.ok(saasJs.includes(expected), `saas.js: missing user flow ${expected}`);
}
for (const marker of ['apiLimit', 'Cross-Origin-Opener-Policy', 'PBKDF2-SHA256', 'REPORT_BUCKET', 'exportAccount', 'deleteAccount', 'safeId']) {
  assert.ok(worker.includes(marker), `worker.mjs: missing security control ${marker}`);
}
for (const stylesheet of [editorCss, saasCss]) {
  assert.match(stylesheet, /@media\s*\(/, 'responsive media rules are required');
  assert.match(stylesheet, /max-width|min-width/, 'responsive width rules are required');
}
assert.match(index, /<main\b/i, 'editor main content is required');
assert.match(index, /onclick=/i, 'editor action handlers are required');
assert.match(saas, /id=["']authForm["']/i, 'account form is required');
assert.match(saas, /id=["']testPay["']/i, 'sandbox payment control is required');
assert.doesNotMatch(saasJs, /\beval\s*\(|new\s+Function\s*\(|document\.write\s*\(/, 'unsafe dynamic code in SaaS UI');

console.log(`PASS: static QA (${htmlFiles.length} HTML pages, local assets, IDs, buttons and links)`);
console.log('PASS: route/view coverage, customer/admin flow markers and security controls');
console.log('PASS: responsive desktop/tablet/mobile CSS and safe frontend patterns');
