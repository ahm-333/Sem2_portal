const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const {after, before, test} = require('node:test');
const vm = require('node:vm');
const {buildAssets} = require('../../tools/build-assets.cjs');
const {buildQuestionBank, extractArrays} = require('../../tools/build-question-bank.cjs');
const {studyVersion} = require('../../tools/study-version.cjs');
const {root} = require('../support/portal.cjs');

const SOURCES = ['index.html', 'subject.html', 'tailwind.config.cjs', 'css', 'js', 'study', 'education-preview/os'];
const isGenerated = file => /^(?:css\/(?:tailwind\.css|TAILWIND-LICENSE|study\/)|js\/(?:vendor|data\/generated)\/)/.test(file);
const BANK = 'js/data/generated/question-bank.js';
const copy = fs.mkdtempSync(path.join(os.tmpdir(), 'portal-build-'));

function filesIn(source) {
  if (fs.statSync(path.join(root, source)).isFile()) return [source];
  return fs.readdirSync(path.join(root, source), {recursive: true, withFileTypes: true})
    .filter(entry => entry.isFile())
    .map(entry => path.relative(root, path.join(entry.parentPath, entry.name)).replaceAll('\\', '/'));
}

function readBank(folder) {
  const window = {};
  vm.runInNewContext(fs.readFileSync(path.join(folder, BANK), 'utf8'), {window});
  return JSON.parse(JSON.stringify(window.COURSE_QUESTION_BANK));
}

// The sources as Windows checks them out, without anything that the build makes.
before(() => {
  for (const file of SOURCES.flatMap(filesIn).filter(name => !isGenerated(name))) {
    const target = path.join(copy, file);
    const isText = /\.(?:html|js|cjs|css)$/.test(file);
    fs.mkdirSync(path.dirname(target), {recursive: true});
    if (isText) fs.writeFileSync(target, fs.readFileSync(path.join(root, file), 'utf8').replace(/\r?\n/g, '\r\n'));
    else fs.copyFileSync(path.join(root, file), target);
  }
  buildAssets(copy);
});
after(() => fs.rmSync(copy, {recursive: true, force: true}));

test('the generated files in the repository are up to date (npm run build changes nothing)', () => {
  const generated = SOURCES.flatMap(filesIn).filter(isGenerated);
  assert.ok(generated.length >= 9);
  for (const file of generated) {
    const isSame = fs.readFileSync(path.join(root, file)).equals(fs.readFileSync(path.join(copy, file)));
    assert.ok(isSame, `${file} is out of date: run npm run build`);
  }
});

test('the practice exam has questions of every course, each with one right answer and its reason', () => {
  const bank = readBank(root);
  assert.deepEqual(Object.keys(bank).sort(), [
    'computer-architecture', 'computer-graphics', 'data-structure', 'database-systems', 'operating-system', 'report-writing'
  ]);
  for (const [courseId, questions] of Object.entries(bank)) {
    assert.equal(new Set(questions.map(question => question.id)).size, questions.length, `${courseId} repeats an id`);
    assert.equal(new Set(questions.map(({question}) => question.toLowerCase().replace(/\s+/g, ' '))).size, questions.length, `${courseId} repeats a question`);
    for (const {id, question, options, correct, explanation, sourceUrl} of questions) {
      assert.ok(question && explanation && sourceUrl, id);
      assert.ok(options.length > 1 && options[correct], id);
    }
  }
  assert.ok(bank['computer-graphics'].length >= 160);
  assert.ok(bank['data-structure'].length >= 140);
});

test('a question without a valid answer stops the build', () => {
  const file = path.join(copy, 'study/cg/data/quizzes.js');
  const original = fs.readFileSync(file, 'utf8');
  fs.writeFileSync(file, original.replace(/("?correct"?:\s*)\d+/, '$1' + 44));
  assert.throws(() => buildQuestionBank(copy), /without a usable text, answer or explanation/);
  fs.writeFileSync(file, original);
  assert.equal(JSON.stringify(buildQuestionBank(copy)), JSON.stringify(readBank(root)));
});

test('only the question lists of a page are read, never its other scripts', () => {
  const page = `
    <script src="other.js"></script>
    <script>
      const quizQuestions = [{id: 'q1', question: \`Line 1
Line 2\`, options: ['A', 'B'], correct: 0}];
      throw new Error('the page itself must not run');
    </script>`;
  const read = html => JSON.parse(JSON.stringify(extractArrays(html, ['quizQuestions'])));
  assert.deepEqual(read(page), [{id: 'q1', question: 'Line 1\nLine 2', options: ['A', 'B'], correct: 0}]);
  assert.deepEqual(read(page.replaceAll('\n', '\r\n')), read(page));
});

test('the version of the study data follows its content, not its line endings', () => {
  const source = 'const lecture = {\n  slides: [1, 2]\n};\n';
  assert.equal(studyVersion(source), studyVersion(source.replaceAll('\n', '\r\n')));
  assert.notEqual(studyVersion(source), studyVersion(source.replace('2', '3')));
});
