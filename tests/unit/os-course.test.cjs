const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const {test} = require('node:test');
const {root} = require('../support/portal.cjs');

const folder = path.join(root, 'education-preview/os');
const {units} = require(path.join(folder, 'course-catalog.js'));
const reviews = new Map(require(path.join(folder, 'review-record.json')).units.map(review => [review.id, review]));
const lessons = units.map(unit => ({unit, lesson: require(path.join(folder, unit.file))}));

const slidePicture = (unit, page) => path.join(folder, unit.sourceDirectory, `slide-${String(page).padStart(2, '0')}.png`);
const assertUniqueIds = (items, label) => assert.equal(new Set(items.map(item => item.id)).size, items.length, `${label}: repeated id`);

// Everything that teaches or asks something says where the lecture says it.
function assertSources(item, {unit, lesson}) {
  assert.ok(item.sourceRefs?.length, `${unit.id}/${item.id}: no source`);
  for (const reference of item.sourceRefs) {
    assert.ok(lesson.sources.some(source => source.id === reference.sourceId), `${unit.id}/${item.id}: ${reference.sourceId}`);
    if (reference.sourceId !== `current-ch${unit.chapter}`) continue;
    for (const page of reference.slides) assert.ok(unit.pages.includes(page), `${unit.id}/${item.id}: slide ${page} belongs to another unit`);
  }
}

test('the nineteen units cover every slide of the three chapters once', () => {
  assert.equal(units.length, 19);
  assertUniqueIds(units, 'units');
  for (const [chapter, lastSlide] of [[1, 30], [2, 23], [3, 30]]) {
    // The first three slides of a chapter are its cover and outline.
    const expected = Array.from({length: lastSlide - 3}, (_, index) => index + 4);
    assert.deepEqual(units.filter(unit => unit.chapter === chapter).flatMap(unit => unit.pages), expected, `chapter ${chapter}`);
  }
  for (const unit of units) {
    for (const page of unit.pages) assert.ok(fs.existsSync(slidePicture(unit, page)), slidePicture(unit, page));
  }
});

test('a unit is shown as reviewed only while its text is the reviewed text', () => {
  for (const unit of units.filter(({reviewed}) => reviewed)) {
    const text = fs.readFileSync(path.join(folder, unit.file), 'utf8').replaceAll('\r\n', '\n');
    assert.equal(crypto.createHash('sha256').update(text).digest('hex'), reviews.get(unit.id)?.normalizedSha256, unit.id);
  }
});

test('every unit explains all its slides', () => {
  assertUniqueIds(lessons.flatMap(({lesson}) => lesson.concepts), 'concepts');
  for (const entry of lessons) {
    const {unit, lesson} = entry;
    assert.equal(lesson.id, unit.id);
    assert.equal(lesson.courseId, 'operating-system');
    assert.equal(lesson.lectureId, String(unit.chapter));
    assertUniqueIds(lesson.sources, unit.id);
    for (const source of lesson.sources) {
      assert.match(source.url, /^https:\/\/drive\.google\.com\/file\/d\//);
      assert.match(source.sha256, /^[a-f0-9]{64}$/);
    }
    for (const concept of lesson.concepts) {
      assertSources(concept, entry);
      assert.ok(concept.title && concept.summary && concept.paragraphs.length, `${unit.id}/${concept.id}`);
    }
    const explained = lesson.concepts.flatMap(concept => concept.sourceRefs)
      .filter(reference => reference.sourceId === `current-ch${unit.chapter}`)
      .flatMap(reference => reference.slides);
    assert.deepEqual([...new Set(explained)].sort((a, b) => a - b), unit.pages, unit.id);
  }
});

test('every question has one right answer and a reason for each option', () => {
  assertUniqueIds(lessons.flatMap(({lesson}) => lesson.questions), 'questions');
  for (const entry of lessons) {
    const {unit, lesson} = entry;
    for (const type of ['mcq', 'true-false']) assert.ok(lesson.questions.some(question => question.type === type), `${unit.id}: no ${type}`);
    for (const question of lesson.questions) {
      const label = `${unit.id}/${question.id}`;
      const {options, feedback, provenance} = question;
      assertSources(question, entry);
      assertUniqueIds(options, label);
      assert.ok(question.prompt && question.objective, label);
      assert.ok(question.type === 'true-false' ? options.length === 2 : question.type === 'mcq' && options.length >= 2, label);
      assert.equal(options.filter(option => option.id === question.correctOptionId).length, 1, label);
      for (const option of options) assert.ok(feedback[option.id]?.length > 10, `${label}: ${option.id}`);
      for (const id of question.prerequisites) assert.ok(lesson.concepts.some(concept => concept.id === id), `${label}: ${id}`);
      assert.ok(['new', 'original', 'adapted'].includes(provenance.kind), label);
      if (provenance.kind !== 'new') assert.ok(lesson.historicalItems.some(item => item.id === provenance.originalId && item.originalPrompt), label);
    }
  }
});

test('every term and model answer is complete', () => {
  for (const entry of lessons) {
    const {unit, lesson} = entry;
    assert.ok(lesson.glossary.length, unit.id);
    assertUniqueIds(lesson.glossary, unit.id);
    for (const term of lesson.glossary) {
      assertSources(term, entry);
      assert.ok(term.term && term.translation && term.definition && term.explanation, `${unit.id}/${term.id}`);
    }
    for (const item of lesson.historicalItems) assertSources(item, entry);
    for (const essay of lesson.essayReferences) {
      assertSources(essay, entry);
      assert.ok(essay.answer.length > 60, `${unit.id}/${essay.id}`);
    }
  }
});

test('every drawing is self-contained, and its steps point at parts of it', () => {
  const [{lesson: first}, ...others] = lessons;
  assert.equal(first.diagram.actors.length, 4);
  for (const entry of others) {
    const {unit, lesson} = entry;
    assert.ok(lesson.visualizations.length, unit.id);
    for (const visual of lesson.visualizations) {
      const label = `${unit.id}/${visual.id}`;
      assertSources(visual, entry);
      assert.ok(lesson.concepts.some(concept => concept.id === visual.conceptId), label);
      assert.ok(visual.legend && visual.description && visual.steps.length > 1, label);
      assert.match(visual.svg, /<svg\b[^>]*viewBox=/, label);
      assert.doesNotMatch(visual.svg.replaceAll(/\sxmlns(?::[\w-]+)?=["'][^"']+["']/g, ''), /<script|foreignObject|\son\w+=|https?:\/\//i, label);
      const parts = [...visual.svg.matchAll(/data-node=["']([^"']+)["']/g)].map(match => match[1]);
      assert.equal(new Set(parts).size, parts.length, label);
      for (const step of visual.steps) {
        assert.ok(step.id && step.title && step.detail, label);
        for (const part of step.focus || []) assert.ok(parts.includes(part), `${label}: ${part}`);
      }
    }
  }
});
