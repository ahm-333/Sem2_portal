const assert = require('node:assert/strict');
const {auditActionContrast} = require('../support/contrast.cjs');
const {assertSoundPage, scenario} = require('../support/browser.cjs');

const START = new Date('2026-12-28T10:00:00+02:00');
const MINUTE = 60_000;
const SAVED_EXAM = 'sem2_active_exam_v1:data-structure';
const BANK = '**/js/data/generated/question-bank.js*';
const options = page => page.locator('[data-midterm-opt] > span:first-child').allTextContents();
const time = page => page.locator('#midterm-timer-display').innerText();
const isPressed = async locator => (await locator.getAttribute('aria-pressed')) === 'true';

async function openTool(page) {
  await page.locator('[data-action="switch-course"]').click();
  await page.locator('#modal [data-action="course-tools"]').click();
  await page.locator('#modal [data-action="midterm"]').click();
}
async function openSetup(page, open, courseId = 'data-structure') {
  await open(`subject.html?id=${courseId}&tab=quizzes`, page);
  await openTool(page);
}
async function startExam(page, open) {
  await openSetup(page, open);
  await page.locator('#start-midterm-btn').click();
}
async function returnToExam(page) {
  await page.reload();
  await openTool(page);
}
async function submit(page) {
  await page.locator('#midterm-submit-btn').click();
  await page.locator('#midterm-confirm-submit').click();
  await page.locator('#midterm-result-banner').waitFor();
}

for (const [courseId, minimum] of [['computer-graphics', 160], ['data-structure', 140], ['report-writing', 240]]) {
  scenario(`the practice midterm of ${courseId} is a complete marked exam`, async ({page, open, savedValue}) => {
    await openSetup(page, open, courseId);
    const panel = page.locator('#power-panel-midterm');
    await panel.locator('#start-midterm-btn').click();
    const bank = await page.evaluate(id => window.COURSE_QUESTION_BANK[id], courseId);
    assert.ok(bank.length >= minimum);

    const jumps = panel.locator('[data-midterm-jump]');
    const {questions} = await savedValue(`sem2_active_exam_v1:${courseId}`);
    assert.equal(await jumps.count(), 10);
    for (const [index, {id, correct, options}] of questions.entries()) {
      await jumps.nth(index).click();
      const source = bank.find(question => question.id === id);
      assert.ok(source.options[source.correct].endsWith(options[correct]), `${id}: the right answer must stay the right answer`);
      assert.equal(await panel.locator('[data-midterm-opt]').count(), options.length);
      // Nine right answers, and one mistake at the end.
      await panel.locator('[data-midterm-opt]').nth(index < 9 ? correct : (correct + 1) % options.length).click();
      if (index === 4) {
        // An unfinished exam survives leaving the page.
        await returnToExam(page);
        assert.equal(await panel.locator('.is-answered, .is-current').count(), 5);
      }
    }
    await panel.locator('#midterm-submit-btn').click();
    assert.match(await panel.locator('#midterm-result-banner').innerText(), /9 من 10 \(90%\)/);
    assert.equal(await panel.locator('.is-wrong-pill').count(), 1);
    const reasons = panel.locator('.midterm-explanation-box p');
    const lines = await reasons.evaluate(element => element.innerText.split('\n').length);
    assert.equal(lines, questions.at(-1).explanation.split('\n').length);
    await assertSoundPage(page);
  });
}

scenario('the practice midterm warns about unanswered questions, and ends with its time', async ({page, open}) => {
  await page.clock.install({time: START});
  await openSetup(page, open);
  const panel = page.locator('#power-panel-midterm');
  await panel.locator('#midterm-count-select').selectOption('5');
  await panel.locator('#midterm-timer-select').selectOption('10');
  await panel.locator('#start-midterm-btn').click();
  await panel.locator('[data-midterm-opt]').first().click();
  await panel.locator('#midterm-submit-btn').click();
  assert.match(await panel.locator('#midterm-confirm-title').innerText(), /باقي 4 سؤال بدون إجابة/);
  await panel.locator('#midterm-cancel-submit').click();
  await page.clock.runFor(10 * 60_000 + 1_000);
  await panel.locator('#midterm-result-banner').waitFor();
});

scenario('every chosen lecture has a part in the exam, and choosing works with the keyboard', async ({page, open}) => {
  await openSetup(page, open);
  const lectures = page.locator('[data-midterm-lecture]');
  await lectures.first().focus();
  await page.keyboard.press('Enter');
  assert.equal(await isPressed(lectures.first()), false);
  assert.equal(await lectures.first().evaluate(button => button === document.activeElement), true);
  await page.keyboard.press('Enter');

  const chosen = await page.locator('[data-midterm-lecture][aria-pressed="true"]').allTextContents();
  await page.locator('#midterm-count-select').selectOption('10');
  await page.locator('#start-midterm-btn').click();
  const labels = new Set();
  for (const jump of await page.locator('[data-midterm-jump]').all()) {
    await jump.click();
    labels.add(await page.locator('.midterm-question-card .smart-card-tag').innerText());
  }
  for (const lecture of chosen) assert.ok([...labels].some(label => lecture.includes(label)), lecture);
});

scenario('the time runs while the window is closed, stops while paused, and ends the exam', async ({page, open}) => {
  await page.clock.install({time: START});
  await startExam(page, open);
  const start = await time(page);
  await page.locator('[data-midterm-opt]').first().click();
  await page.locator('#midterm-flag-btn').click();
  await page.keyboard.press('Escape');
  await page.clock.runFor(MINUTE);
  await openTool(page);
  assert.notEqual(await time(page), start);

  await page.locator('#midterm-pause-btn').click();
  const paused = await time(page);
  await page.clock.runFor(20 * MINUTE);
  await returnToExam(page);
  assert.equal(await time(page), paused);
  assert.equal(await isPressed(page.locator('[data-midterm-opt]').first()), true);
  assert.match(await page.locator('#midterm-flag-btn').innerText(), /إزالة/);

  await page.locator('#midterm-pause-btn').click();
  await page.keyboard.press('Escape');
  await page.clock.runFor(30 * MINUTE);
  await returnToExam(page);
  await page.locator('#midterm-result-banner').waitFor();
});

scenario('a new exam mixes its options again, and a reload keeps them', async ({page, open}) => {
  const seen = [];
  await openSetup(page, open);
  for (const chance of [0.125, 0.875]) {
    await page.evaluate(value => {
      Math.random = () => value;
    }, chance);
    // One lecture with all its questions, so that both exams ask the same.
    const chosen = await page.locator('[data-midterm-lecture][aria-pressed="true"]').evaluateAll(list => list.map(button => button.dataset.midtermLecture));
    for (const lecture of chosen.filter(id => id !== '7')) await page.locator(`[data-midterm-lecture="${lecture}"]`).click();
    await page.locator('#midterm-count-select').selectOption('all');
    await page.locator('#start-midterm-btn').click();
    const layouts = {};
    for (const jump of await page.locator('[data-midterm-jump]').all()) {
      await jump.click();
      layouts[await page.locator('.midterm-q-prompt').innerText()] = await options(page);
    }
    const last = await options(page);
    await returnToExam(page);
    assert.deepEqual(await options(page), last);
    seen.push(layouts);
    await submit(page);
    await page.locator('#midterm-new-exam-btn').click();
  }
  assert.deepEqual(Object.keys(seen[0]).sort(), Object.keys(seen[1]).sort());
  assert.notDeepEqual(seen[0], seen[1]);
});

scenario('two tabs show the same exam, up to its result', async ({page, open, newPage}) => {
  await startExam(page, open);
  const other = await newPage();
  await openSetup(other, open);
  await other.locator('[data-midterm-opt="0"]').click();
  await page.waitForFunction(() => document.querySelector('[data-midterm-opt="0"]').getAttribute('aria-pressed') === 'true');
  await submit(other);
  await page.locator('#midterm-result-banner').waitFor();
});

scenario('a button that shows an earlier question never changes another one', async ({page, open, savedValue}) => {
  await startExam(page, open);
  const moveTo = index => page.evaluate(([key, value]) => {
    const exam = JSON.parse(localStorage.getItem(key));
    localStorage.setItem(key, JSON.stringify({...exam, currentIndex: value}));
  }, [SAVED_EXAM, index]);

  await moveTo(1);
  await page.locator('[data-midterm-opt="0"]').click();
  assert.equal(await page.locator('[data-midterm-jump="1"]').getAttribute('aria-current'), 'step');
  assert.deepEqual((await savedValue(SAVED_EXAM)).answers, {});

  await moveTo(2);
  await page.locator('#midterm-flag-btn').click();
  assert.equal(await page.locator('[data-midterm-jump="2"]').getAttribute('aria-current'), 'step');
  assert.deepEqual((await savedValue(SAVED_EXAM)).flags, []);
});

scenario('the home page leaves an unfinished exam alone', async ({page, open, savedValue}) => {
  await startExam(page, open);
  await page.evaluate(key => {
    const exam = JSON.parse(localStorage.getItem(key));
    localStorage.setItem(key, JSON.stringify({...exam, deadline: Date.now() - 5_000}));
  }, SAVED_EXAM);
  await open('index.html');
  await page.waitForTimeout(1_200);
  assert.equal((await savedValue(SAVED_EXAM)).submitted, false);
});

scenario('questions that did not load can be asked for again', async ({page, open, context}) => {
  await context.route(BANK, route => route.abort());
  await openSetup(page, open, 'computer-graphics');
  await page.locator('#midterm-retry-bank').waitFor();
  assert.equal(await page.locator('#start-midterm-btn').isEnabled(), false);

  await context.unroute(BANK);
  await context.route(BANK, route => route.fulfill({
    contentType: 'text/javascript',
    body: 'window.COURSE_QUESTION_BANK = {"computer-graphics": [{"question": "Half a file'
  }));
  await page.locator('#midterm-retry-bank').click();
  await page.waitForTimeout(300);
  assert.equal(await page.locator('#start-midterm-btn').isEnabled(), false, 'half a file is no better than none');

  await context.unroute(BANK);
  await page.locator('#midterm-retry-bank').click();
  await page.locator('#start-midterm-btn:enabled').waitFor();
  assert.equal(await page.locator('#midterm-retry-bank').count(), 0);
}, {allowErrors: true});

scenario('an exam that cannot be saved warns, and the next one starts clean', async ({page, open}) => {
  await openSetup(page, open);
  await page.locator('#start-midterm-btn:enabled').waitFor();
  await page.evaluate(() => {
    window.Storage.prototype.setItem = () => {
      throw new Error('Quota');
    };
  });
  await page.locator('#start-midterm-btn').click();
  await page.locator('#modal [data-save-problem]').waitFor();
  await submit(page);
  await page.locator('#midterm-new-exam-btn').click();
  await page.evaluate(() => window.dispatchEvent(new Event('focus')));
  await page.locator('#start-midterm-btn').click();
  assert.equal(await page.locator('#midterm-result-banner').count(), 0);
  assert.equal(await page.locator('[data-midterm-opt="0"]').isEnabled(), true);
});

for (const theme of ['dark', 'light', 'reading']) {
  scenario(`the exam is readable, and easy to touch on a phone, in the ${theme} mode`, async ({page, open}) => {
    const assertReadable = async label => {
      assert.deepEqual(await page.evaluate(auditActionContrast, '#power-panel-midterm'), [], label);
      const small = await page.locator('#power-panel-midterm button:visible').evaluateAll(buttons => buttons
        .filter(button => button.getBoundingClientRect().height < 40)
        .map(button => `${button.id || button.textContent.trim()}: ${button.getBoundingClientRect().height}px`));
      assert.deepEqual(small, [], label);
      await assertSoundPage(page, label);
    };
    await openSetup(page, open);
    const start = page.locator('#start-midterm-btn');
    await assertReadable('setup');
    await start.scrollIntoViewIfNeeded();
    const {y, height} = await start.boundingBox();
    assert.ok(y >= 0 && y + height <= 800, 'the window scrolls to the start button');

    await start.click();
    await page.locator('[data-midterm-opt="0"]').click();
    await page.locator('#midterm-flag-btn').click();
    await page.locator('[data-midterm-jump="1"]').click();
    assert.match(await page.locator('[data-midterm-jump="0"]').getAttribute('aria-label'), /للمراجعة/);
    await assertReadable('exam');
    await submit(page);
    await assertReadable('result');
  }, {theme, phone: true, viewport: {width: 360, height: 800}});
}
