const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const {execFileSync} = require('node:child_process');
const {ESLint} = require('eslint');
const {studyVersion} = require('../tools/study-version.cjs');
const {copyLfText} = require('../tools/build-assets.cjs');
const {buildIcons} = require('../tools/build-icons.cjs');
const {buildStudyStyles} = require('../tools/build-study-styles.cjs');
const {buildStudyVendors} = require('../tools/build-study-vendors.cjs');
const {buildQuestionBank, extractArrays} = require('../tools/build-question-bank.cjs');

const repoRoot = path.resolve(__dirname, '..');

function makeTempDir(prefix) {
  return fs.mkdtempSync(path.join(os.tmpdir(), prefix));
}

function copyTreeWithEol(srcDir, dstDir, eol) {
  fs.mkdirSync(dstDir, {recursive: true});
  for (const entry of fs.readdirSync(srcDir, {withFileTypes: true})) {
    const srcPath = path.join(srcDir, entry.name);
    const dstPath = path.join(dstDir, entry.name);
    if (entry.isDirectory()) {
      copyTreeWithEol(srcPath, dstPath, eol);
    } else if (/\.(?:html|js|cjs|css|txt|json)$/i.test(entry.name)) {
      const text = fs.readFileSync(srcPath, 'utf8').replace(/\r\n/g, '\n');
      fs.writeFileSync(dstPath, eol === 'crlf' ? text.replace(/\n/g, '\r\n') : text, 'utf8');
    } else {
      fs.copyFileSync(srcPath, dstPath);
    }
  }
}

test('study cache version is stable across Windows and Linux line endings', () => {
  const source = 'const lecture = {\n  title: "Study",\n  slides: [1, 2]\n};\n';
  assert.equal(studyVersion(source), studyVersion(source.replace(/\n/g, '\r\n')));
});

test('study cache version changes when the source content changes', () => {
  assert.notEqual(studyVersion('const slides = [1];\n'), studyVersion('const slides = [1, 2];\n'));
});

test('buildStudyVendors is idempotent and emits LF-only text with exact binary fonts', () => {
  const tmpRoot = makeTempDir('portal-vendors-');
  try {
    buildStudyVendors(tmpRoot);
    const textFiles = [
      'js/vendor/mermaid/mermaid.min.js',
      'css/vendor/fontawesome/css/all.min.css',
      'css/vendor/fontawesome/LICENSE'
    ];
    const first = new Map(textFiles.map(file => [file, fs.readFileSync(path.join(tmpRoot, file))]));
    for (const [file, buf] of first) {
      assert.equal(buf.includes('\r\n'), false, `${file} must not contain CRLF`);
    }

    buildStudyVendors(tmpRoot);
    for (const file of textFiles) {
      const second = fs.readFileSync(path.join(tmpRoot, file));
      assert.equal(Buffer.compare(first.get(file), second), 0, `${file} must be byte-identical across consecutive builds`);
    }

    const fontDir = path.join(tmpRoot, 'css/vendor/fontawesome/webfonts');
    const fonts = fs.readdirSync(fontDir).filter(name => /\.(?:woff2|ttf)$/.test(name));
    assert.ok(fonts.length > 0, 'fontawesome webfonts must be copied');
    const woff2 = fonts.find(name => name.endsWith('.woff2'));
    assert.ok(woff2, 'woff2 font must exist');
    assert.equal(fs.readFileSync(path.join(fontDir, woff2)).subarray(0, 4).toString('ascii'), 'wOF2');
  } finally {
    fs.rmSync(tmpRoot, {recursive: true, force: true});
  }
});

test('buildIcons produces byte-identical LF output across LF and CRLF inputs and repeated runs', () => {
  const lfRoot = makeTempDir('portal-icons-lf-');
  const crlfRoot = makeTempDir('portal-icons-crlf-');
  try {
    const html = '<!doctype html><html><body><i data-lucide="book-open"></i><i data-lucide="arrow-right"></i></body></html>\n';
    const js = 'const iconName = "check-circle";\n';
    for (const [root, eol] of [[lfRoot, '\n'], [crlfRoot, '\r\n']]) {
      fs.mkdirSync(path.join(root, 'js'), {recursive: true});
      fs.writeFileSync(path.join(root, 'index.html'), html.replace(/\n/g, eol));
      fs.writeFileSync(path.join(root, 'subject.html'), html.replace(/\n/g, eol));
      fs.writeFileSync(path.join(root, 'js/app.js'), js.replace(/\n/g, eol));
    }
    buildIcons(lfRoot);
    const lfBytes = fs.readFileSync(path.join(lfRoot, 'js/vendor/lucide.min.js'));
    buildIcons(lfRoot);
    const lfBytes2 = fs.readFileSync(path.join(lfRoot, 'js/vendor/lucide.min.js'));
    buildIcons(crlfRoot);
    const crlfBytes = fs.readFileSync(path.join(crlfRoot, 'js/vendor/lucide.min.js'));

    assert.equal(lfBytes.includes('\r\n'), false, 'lucide.min.js must not contain CRLF');
    assert.equal(Buffer.compare(lfBytes, lfBytes2), 0, 'consecutive buildIcons runs must be byte-identical');
    assert.equal(Buffer.compare(lfBytes, crlfBytes), 0, 'buildIcons output must be identical for LF and CRLF inputs');
  } finally {
    fs.rmSync(lfRoot, {recursive: true, force: true});
    fs.rmSync(crlfRoot, {recursive: true, force: true});
  }
});

test('buildStudyStyles produces byte-identical LF CSS across LF and CRLF HTML inputs', () => {
  const lfRoot = makeTempDir('portal-styles-lf-');
  const crlfRoot = makeTempDir('portal-styles-crlf-');
  try {
    const html = [
      '<!doctype html><html><head>',
      '<link rel="stylesheet" href="../../css/study/ds-lecture-1.css">',
      '<script type="application/json" data-study-tailwind>{}</script>',
      '</head><body class="bg-slate-950 text-white p-4">Hello</body></html>',
      ''
    ].join('\n');
    for (const [root, eol] of [[lfRoot, '\n'], [crlfRoot, '\r\n']]) {
      for (const folder of ['arch', 'db', 'ds']) {
        fs.mkdirSync(path.join(root, 'study', folder), {recursive: true});
      }
      fs.writeFileSync(path.join(root, 'study/ds/lecture-1.html'), html.replace(/\n/g, eol));
    }
    buildStudyStyles(lfRoot);
    const lfCss = fs.readFileSync(path.join(lfRoot, 'css/study/ds-lecture-1.css'));
    buildStudyStyles(lfRoot);
    const lfCss2 = fs.readFileSync(path.join(lfRoot, 'css/study/ds-lecture-1.css'));
    buildStudyStyles(crlfRoot);
    const crlfCss = fs.readFileSync(path.join(crlfRoot, 'css/study/ds-lecture-1.css'));

    assert.equal(lfCss.includes('\r\n'), false, 'generated study CSS must not contain CRLF');
    assert.equal(Buffer.compare(lfCss, lfCss2), 0, 'consecutive buildStudyStyles runs must be byte-identical');
    assert.equal(Buffer.compare(lfCss, crlfCss), 0, 'buildStudyStyles must be identical for LF and CRLF inputs');
  } finally {
    fs.rmSync(lfRoot, {recursive: true, force: true});
    fs.rmSync(crlfRoot, {recursive: true, force: true});
  }
});

test('copyLfText normalizes CRLF license/text inputs to deterministic LF bytes', () => {
  const tmpRoot = makeTempDir('portal-copylf-');
  try {
    const src = path.join(tmpRoot, 'LICENSE.crlf');
    const dst = path.join(tmpRoot, 'out/LICENSE');
    fs.writeFileSync(src, 'MIT License\r\nCopyright (c) Test\r\n', 'utf8');
    copyLfText(src, dst);
    const out = fs.readFileSync(dst);
    assert.equal(out.includes('\r\n'), false, 'copied text must not contain CRLF');
    assert.equal(out.toString('utf8'), 'MIT License\nCopyright (c) Test\n');
  } finally {
    fs.rmSync(tmpRoot, {recursive: true, force: true});
  }
});

test('buildQuestionBank and extractArrays produce byte-identical LF output across LF and CRLF sources', () => {
  const lfHtml = '<script>\nconst quizQuestions = [{id:"q1",question:`Line 1\nLine 2`,options:["A","B"],correct:0,explanation:`Why\nHere`}];\n</script>\n';
  const crlfHtml = lfHtml.replace(/\n/g, '\r\n');
  assert.deepEqual(
    JSON.parse(JSON.stringify(extractArrays(crlfHtml, ['quizQuestions']))),
    JSON.parse(JSON.stringify(extractArrays(lfHtml, ['quizQuestions'])))
  );

  const lfRoot = makeTempDir('portal-qbank-lf-');
  const crlfRoot = makeTempDir('portal-qbank-crlf-');
  try {
    const sourceDirs = [
      'study/ds',
      'study/arch',
      'study/db',
      'education-preview/os/units'
    ];
    const sourceFiles = [
      'study/ds/lecture-1.html',
      'study/ds/lecture-3.html',
      'study/arch/chapter-7.html',
      'study/db/chapter-1.html',
      'study/db/chapter-2.html',
      'js/lecture-explanations-data.js',
      'js/course-power-data.js',
      'education-preview/os/course-catalog.js',
      'education-preview/os/lesson-data.js'
    ];
    for (const [root, eol] of [[lfRoot, 'lf'], [crlfRoot, 'crlf']]) {
      for (const dir of sourceDirs) fs.mkdirSync(path.join(root, dir), {recursive: true});
      fs.mkdirSync(path.join(root, 'js'), {recursive: true});
      copyTreeWithEol(path.join(repoRoot, 'education-preview/os/units'), path.join(root, 'education-preview/os/units'), eol);
      for (const rel of sourceFiles) {
        const text = fs.readFileSync(path.join(repoRoot, rel), 'utf8').replace(/\r\n/g, '\n');
        fs.writeFileSync(path.join(root, rel), eol === 'crlf' ? text.replace(/\n/g, '\r\n') : text, 'utf8');
      }
    }
    buildQuestionBank(lfRoot);
    const lfBank = fs.readFileSync(path.join(lfRoot, 'js/course-question-bank.js'));
    buildQuestionBank(lfRoot);
    const lfBank2 = fs.readFileSync(path.join(lfRoot, 'js/course-question-bank.js'));
    buildQuestionBank(crlfRoot);
    const crlfBank = fs.readFileSync(path.join(crlfRoot, 'js/course-question-bank.js'));
    const checkedInBank = fs.readFileSync(path.join(repoRoot, 'js/course-question-bank.js'));

    assert.equal(lfBank.includes('\r\n'), false, 'course-question-bank.js must not contain CRLF');
    assert.equal(Buffer.compare(lfBank, lfBank2), 0, 'consecutive buildQuestionBank runs must be byte-identical');
    assert.equal(Buffer.compare(lfBank, crlfBank), 0, 'buildQuestionBank must be identical across LF and CRLF sources');
    assert.equal(Buffer.compare(lfBank, checkedInBank), 0, 'buildQuestionBank output must match checked-in js/course-question-bank.js');
  } finally {
    fs.rmSync(lfRoot, {recursive: true, force: true});
    fs.rmSync(crlfRoot, {recursive: true, force: true});
  }
});

test('.gitattributes enforces LF text checkouts for generated assets and binary for media/fonts', () => {
  const generatedTextFiles = [
    'css/TAILWIND-LICENSE',
    'css/study/arch-chapter-7.css',
    'css/study/arch-index.css',
    'css/study/db-chapter-1.css',
    'css/study/db-chapter-2.css',
    'css/study/db-index.css',
    'css/study/db-lesson.css',
    'css/study/ds-index.css',
    'css/study/ds-lecture-1.css',
    'css/study/ds-lecture-2.css',
    'css/study/ds-lecture-3.css',
    'css/vendor/fontawesome/LICENSE',
    'css/vendor/fontawesome/css/all.min.css',
    'js/course-question-bank.js',
    'js/study-catalog.js',
    'js/vendor/LUCIDE-LICENSE',
    'js/vendor/lucide.min.js',
    'js/vendor/three/LICENSE'
  ];

  const attrOut = execFileSync('git', ['check-attr', 'text', 'eol', '--', ...generatedTextFiles], {
    cwd: repoRoot,
    encoding: 'utf8'
  });
  for (const file of generatedTextFiles) {
    assert.match(attrOut, new RegExp(`${file.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}: eol: lf`), `${file} must have eol=lf in .gitattributes`);
    const diskBytes = fs.readFileSync(path.join(repoRoot, file));
    assert.equal(diskBytes.includes('\r\n'), false, `checked-in ${file} must have LF endings on disk`);
  }

  const binaryFiles = [
    'favicon.ico',
    'apple-touch-icon.png',
    'css/vendor/fontawesome/webfonts/fa-solid-900.woff2',
    'css/vendor/fontawesome/webfonts/fa-solid-900.ttf',
    'materials/ds/Lecture 1.pdf',
    'materials/os/Lecture 1.pptx'
  ].filter(file => fs.existsSync(path.join(repoRoot, file)));
  assert.ok(binaryFiles.length >= 4, 'expected tracked binary sample files to exist');

  const binAttrOut = execFileSync('git', ['check-attr', 'binary', 'text', '--', ...binaryFiles], {
    cwd: repoRoot,
    encoding: 'utf8'
  });
  for (const file of binaryFiles) {
    assert.match(binAttrOut, new RegExp(`${file.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}: text: unset`), `${file} must keep text unset (binary)`);
  }
});

test('ESLint configuration covers tools, study scripts, and preview scripts with zero errors or warnings', async () => {
  const eslint = new ESLint({cwd: repoRoot});
  const targets = [
    'eslint.config.cjs',
    'tools/build-assets.cjs',
    'tools/add_material_from_webhook.js',
    'tools/package-site.cjs',
    'tools/performance-probe.cjs',
    'tools/study-page-probe.cjs',
    'study/cg/chapter-1.js',
    'study/ds/question-bank.js',
    'education-preview/os/visuals.js',
    'education-preview/os/verify-course.cjs',
    'education-preview/os/verify-layout.cjs',
    'tests/build.test.cjs'
  ];
  for (const file of targets) {
    assert.equal(await eslint.isPathIgnored(path.join(repoRoot, file)), false, `${file} must not be ignored by eslint.config.cjs`);
  }
  const results = await eslint.lintFiles(['.']);
  const problems = results.flatMap(r => r.messages.map(m => `${path.relative(repoRoot, r.filePath)}:${m.line}:${m.column} ${m.ruleId}: ${m.message}`));
  assert.deepEqual(problems, [], 'ESLint across repository must report zero errors/warnings');
});
