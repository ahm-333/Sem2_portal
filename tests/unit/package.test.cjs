const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const {after, before, test} = require('node:test');
const {readSiteData} = require('../../tools/check-data.cjs');
const {validateData} = require('../../tools/data-validation.cjs');
const {packageSite, isRuntime} = require('../../tools/package-site.cjs');
const {root} = require('../support/portal.cjs');

const output = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'portal-package-')), 'dist');
const inPackage = file => fs.existsSync(path.join(output, file));
const readPage = page => fs.readFileSync(path.join(output, page), 'utf8');
let pages;

before(() => {
  packageSite({outputDir: output});
  pages = fs.readdirSync(output, {recursive: true}).map(file => file.replaceAll('\\', '/')).filter(file => file.endsWith('.html'));
});
after(() => fs.rmSync(path.dirname(output), {recursive: true, force: true}));

test('every course file, picture and page that the site opens is in the package', () => {
  assert.deepEqual(validateData(readSiteData(root), inPackage), []);
});

test('every file that a page or stylesheet names is in the package', () => {
  const missing = [];
  const check = (from, target) => {
    if (/^(?:[a-z][\w+.-]*:|#|\/|$)/i.test(target) || target.includes('${')) return;
    const file = path.posix.normalize(path.posix.join(path.posix.dirname(from), decodeURIComponent(target.replace(/[?#].*/, ''))));
    if (!inPackage(file)) missing.push(`${from}: ${target}`);
  };
  for (const page of pages) {
    for (const [, target] of readPage(page).matchAll(/\b(?:href|src)=["']([^"']*)["']/g)) check(page, target);
  }
  const styles = fs.readdirSync(output, {recursive: true}).map(file => file.replaceAll('\\', '/')).filter(file => file.endsWith('.css'));
  for (const style of styles) {
    for (const [, target] of readPage(style).matchAll(/url\(["']?([^"')]+)["']?\)/g)) check(style, target);
  }
  assert.deepEqual(missing, []);
});

test('shortening the scripts keeps every course, lesson, question and answer', () => {
  const content = folder => JSON.stringify(readSiteData(folder));
  assert.equal(content(output), content(root));
  const {units} = require(path.join(output, 'education-preview/os/course-catalog.js'));
  assert.equal(units.length, 19);
  for (const {file} of units) {
    assert.deepEqual(
      require(path.join(output, 'education-preview/os', file)),
      require(path.join(root, 'education-preview/os', file))
    );
  }
});

test('the busiest pages load one script file and one stylesheet', () => {
  const bundled = {
    'index.html': 'portal',
    'subject.html': 'portal',
    'study/rw/lesson.html': 'rw-lesson',
    'study/db/lesson.html': 'db-lesson',
    'study/cg/lesson.html': 'cg-lesson',
    'study/ds/quiz.html': 'ds-quiz'
  };
  for (const [page, name] of Object.entries(bundled)) {
    const html = readPage(page);
    const assets = path.posix.relative(path.posix.dirname(page), 'assets') || 'assets';
    const named = kind => new RegExp(`^${assets.replaceAll('.', '\\.')}/${name}\\.[0-9a-f]{12}\\.${kind}$`);
    const scripts = [...html.matchAll(/<script defer src="([^"]+)">/g)].map(match => match[1]);
    const styles = [...html.matchAll(/<link rel="stylesheet" href="([^"]+)">/g)].map(match => match[1]).filter(href => !href.includes('/fonts/'));
    assert.equal(scripts.length, 1, page);
    assert.equal(styles.length, 1, page);
    assert.match(scripts[0], named('js'));
    assert.match(styles[0], named('css'));
  }
});

test('tools, tests, documents and private files stay out of the package', () => {
  for (const file of [
    '.env', 'package.json', 'README.md', 'automation/README.md', 'docs/ARCHITECTURE.md', 'tests/unit/package.test.cjs',
    'tools/package-site.cjs', 'education-preview/os/review-record.json', 'css/tailwind-input.css'
  ]) {
    assert.equal(inPackage(file), false, file);
  }
  for (const file of ['study/private.txt', 'js/debug.log', 'materials/notes.docx']) assert.equal(isRuntime(file), false, file);
});

test('a folder that this tool did not create is never replaced', () => {
  const folder = fs.mkdtempSync(path.join(os.tmpdir(), 'portal-owned-'));
  try {
    fs.writeFileSync(path.join(folder, 'mine.txt'), 'keep');
    assert.throws(() => packageSite({outputDir: folder}), /unowned/);
    assert.equal(fs.readFileSync(path.join(folder, 'mine.txt'), 'utf8'), 'keep');
  } finally {
    fs.rmSync(folder, {recursive: true, force: true});
  }
});

function headersFor(route) {
  const headers = {};
  for (const {source, headers: list} of require('../../vercel.json').headers) {
    if (new RegExp(`^${source}$`).test(route)) for (const {key, value} of list) headers[key.toLowerCase()] = value;
  }
  return headers;
}
const directive = (policy, name) => policy.split('; ').find(part => part.startsWith(`${name} `));

test('the security headers allow each page to run its own scripts, and nothing else', () => {
  for (const page of pages) {
    const headers = headersFor(`/${page}`);
    assert.equal(headers['x-content-type-options'], 'nosniff', page);
    assert.equal(headers['x-frame-options'], 'SAMEORIGIN', page);
    assert.equal(headers['cache-control'], 'public, max-age=0, must-revalidate', page);

    const html = readPage(page);
    const allowed = directive(headers['content-security-policy'], 'script-src');
    const inline = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)]
      .filter(([, attributes]) => !/\bsrc=|application\/json/.test(attributes))
      .map(([, , code]) => `'sha256-${crypto.createHash('sha256').update(code).digest('base64')}'`);
    // Only the older explanation pages, written with scripts inside the page, may run them.
    const isOlder = /^study\/(?:arch\/|db\/chapter-|ds\/lecture-|cg\/chapter-)/.test(page);
    assert.equal(allowed.includes("'unsafe-inline'"), isOlder, page);
    if (!isOlder) {
      for (const hash of inline) assert.ok(allowed.includes(hash), `${page} has an inline script that Vercel would block: ${hash}`);
      assert.doesNotMatch(html, /\son(?:click|load|error|change|submit)="/, page);
    }
  }
  assert.ok(directive(headersFor('/subject.html')['content-security-policy'], 'frame-src').includes('https://drive.google.com'));
  assert.equal(headersFor('/assets/portal.abcdef123456.js')['cache-control'], 'public, max-age=31536000, immutable');
});
