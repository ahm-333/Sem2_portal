const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {test} = require('node:test');
const {RECORD, compareContent, dataFingerprint, pageFingerprint, readContent} = require('../../tools/content-record.cjs');
const {root} = require('../support/portal.cjs');

test('no explanation, question or slide picture changed since it was accepted', () => {
  const recorded = JSON.parse(fs.readFileSync(path.join(root, RECORD), 'utf8'));
  assert.ok(Object.keys(recorded).length > 80);
  assert.deepEqual(compareContent(recorded, readContent(root)), [], 'if the change was intended, run "npm run content:accept" and commit it');
});

test('every word, answer and script of an explanation page counts, its spaces and links do not', () => {
  const page = `<head><link rel="stylesheet" href="a.css"><style>p {color: red}</style><script src="a.js"></script></head>
    <body><p>الكتلة <b>الأولى</b></p><script>const quiz = [{correct: 1}];</script></body>`;
  const same = page.replace('a.css', 'b.css').replace('a.js', 'shared/a.js').replace('red', 'blue').replaceAll('\n    ', '\r\n').replace('<body>', '<body><!-- note -->');
  assert.equal(pageFingerprint(same), pageFingerprint(page));
  for (const [from, to] of [['الأولى', 'الثانية'], ['correct: 1', 'correct: 2'], ['<b>', '<b class="new">']]) {
    assert.notEqual(pageFingerprint(page.replace(from, to)), pageFingerprint(page), from);
  }
  assert.equal(dataFingerprint('a\r\nb'), dataFingerprint('a\nb'));
  assert.notEqual(dataFingerprint('answer: 1'), dataFingerprint('answer: 2'));
});

test('missing, changed and new content is named', () => {
  assert.deepEqual(compareContent({a: '1', b: '2', c: '3'}, {b: '2', c: '4', d: '5'}), ['a is missing', 'c has changed', 'd is new']);
});
