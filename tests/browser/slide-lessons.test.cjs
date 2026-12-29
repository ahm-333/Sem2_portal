const assert = require('node:assert/strict');
const {assertSoundPage, scenario} = require('../support/browser.cjs');

const LESSONS = {
  cg: ['1', '2', '3', '4', '6', '7', '8', '9', '10', '11', '12', '13'],
  ds: ['1', '2', '3', '4', '5', '6', '7', '8', '9']
};
const lesson = (folder, id, extra = '') => `study/${folder}/lesson.html?lecture=${id}${extra}`;
const counter = page => page.locator('#cg-slide-counter').innerText();

for (const [folder, lectures] of Object.entries(LESSONS)) {
  scenario(`every ${folder.toUpperCase()} lesson shows all its slides, notebook and labs`, async ({page, open}) => {
    for (const id of lectures) {
      await open(lesson(folder, id, '&mode=all'));
      const slides = page.locator('.cg-slide-bench');
      await slides.first().waitFor();
      const data = await page.evaluate(([name, lecture]) => window[name][lecture].slides.map(slide => slide.title), [`${folder.toUpperCase()}_SLIDE_LESSONS`, id]);
      assert.equal(await slides.count(), data.length, `lecture ${id}`);
      assert.equal(await page.locator('#cg-slide-select option').count(), data.length, `lecture ${id}`);
      await assertSoundPage(page, `lecture ${id}`);
      await page.locator('[data-view-mode="notebook"]').click();
      assert.ok(await page.locator('.cg-notebook-card').count() > 0, `lecture ${id} has no notebook`);
    }
  });
}

scenario('the student moves with buttons, arrow keys and the list, and comes back to the same slide', async ({page, open}) => {
  await open(lesson('cg', 10));
  assert.match(await counter(page), /^01 /);
  await page.locator('#cg-next-slide').click();
  await page.keyboard.press('ArrowLeft');
  assert.match(await counter(page), /^03 /);
  await page.keyboard.press('ArrowRight');
  assert.match(await counter(page), /^02 /);
  await page.locator('#cg-slide-select').selectOption('7');
  assert.match(await counter(page), /^08 /);
  await page.reload();
  assert.match(await counter(page), /^08 /);
  await open(lesson('cg', 10, '&slide=5'));
  assert.match(await counter(page), /^05 /, 'an address with a slide wins over the saved place');
  await open(lesson('cg', 10, '&slide=999'));
  assert.match(await counter(page), /^05 /);
});

const finishedLectures = async (page, open, courseId) => {
  await open(`subject.html?id=${courseId}`);
  return page.locator('.kn-entry.complete').evaluateAll(list => list.map(card => JSON.parse(card.dataset.contentKey)[2]));
};

scenario('seeing every slide completes the lecture, and it opens again at the last slide', async ({page, open}) => {
  assert.deepEqual(await finishedLectures(page, open, 'computer-graphics'), []);
  await open(lesson('cg', 8));
  const total = Number((await counter(page)).split('/')[1]);
  for (let slide = 1; slide < total; slide++) await page.keyboard.press('ArrowLeft');
  assert.equal(await page.locator('#cg-next-slide').isDisabled(), true);

  assert.equal((await finishedLectures(page, open, 'computer-graphics')).length, 1);
  await open(lesson('cg', 8));
  assert.match(await counter(page), new RegExp(`^0?${total} `));
});

scenario('reading down the whole lecture completes it too', async ({page, open, savedValue}) => {
  await open(lesson('cg', 8, '&mode=all'));
  const slides = page.locator('.cg-slide-bench');
  for (const slide of await slides.all()) {
    await slide.evaluate(element => element.scrollIntoView({block: 'center', behavior: 'instant'}));
    await page.waitForTimeout(120);
  }
  assert.equal((await savedValue('sem2_cg_slides_seen_v1_8')).length, await slides.count());
  assert.equal((await finishedLectures(page, open, 'computer-graphics')).length, 1);
});

scenario('every slide question accepts its right answer', async ({page, open}) => {
  for (const [folder, lectures] of Object.entries(LESSONS)) {
    for (const id of lectures) {
      await open(lesson(folder, id));
      const questions = await page.evaluate(([name, lecture]) => window[name][lecture].slides
        .filter(slide => slide.quiz)
        .map(({num, quiz}) => ({num, right: quiz.correct ?? quiz.answer})), [`${folder.toUpperCase()}_SLIDE_LESSONS`, id]);
      for (const {num, right} of questions) {
        await page.locator('#cg-slide-select').selectOption(String(num - 1));
        await page.locator(`[data-quiz-slide="${num}"][data-quiz-opt="${right}"]`).click();
        const label = `${folder} ${id}, slide ${num}`;
        assert.match(await page.locator('.cg-quiz-feedback').innerText(), /إجابة صحيحة/, label);
        assert.equal(await page.locator('.cg-quiz-opt.is-correct').count(), 1, label);
      }
    }
  }
});

scenario('a wrong answer shows the right one with its reason', async ({page, open}) => {
  await open(lesson('ds', 2, '&slide=4'));
  await page.locator('[data-quiz-opt="0"]').click();
  assert.match(await page.locator('.cg-quiz-feedback').innerText(), /إجابة غير دقيقة/);
  assert.equal(await page.locator('.cg-quiz-opt.is-wrong').getAttribute('data-quiz-opt'), '0');
  assert.equal(await page.locator('.cg-quiz-opt.is-correct').getAttribute('data-quiz-opt'), '1');
});

scenario('exam notes and simple explanations written as one sentence are shown too', async ({page, open}) => {
  await open(lesson('ds', 2, '&mode=all'));
  const written = await page.evaluate(() => {
    const {slides} = window.DS_SLIDE_LESSONS[2];
    return {notes: slides.filter(slide => slide.examSpot).length, guides: slides.filter(slide => slide.easyGuide).length};
  });
  assert.equal(await page.locator('.cg-exam-card').count(), written.notes);
  assert.equal(await page.locator('.cg-easy-box').count(), written.guides);
  for (const selector of ['.cg-exam-list', '.cg-easy-box']) {
    for (const text of await page.locator(selector).allInnerTexts()) assert.ok(text.trim().length > 25, text);
  }
});

scenario('the picture of a slide opens large and closes with Escape', async ({page, open}) => {
  await open(lesson('cg', 3));
  await page.locator('.cg-slide-img-wrap').click();
  const box = page.locator('#cg-lightbox');
  assert.equal(await box.isVisible(), true);
  assert.match(await page.locator('#cg-lightbox-img').getAttribute('src'), /cg-lec3\/slide_1\.webp$/);
  await page.keyboard.press('Escape');
  assert.equal(await box.isVisible(), false);
  assert.equal(await page.locator('.cg-slide-img-wrap').evaluate(button => button === document.activeElement), true);
});

scenario('the reading tools change the page and are remembered', async ({page, open}) => {
  await open(lesson('cg', 1));
  const dim = page.locator('[data-toggle-dim-slide]').first();
  assert.equal(await dim.getAttribute('aria-pressed'), 'true');
  await dim.click();
  await page.reload();
  assert.equal(await dim.getAttribute('aria-pressed'), 'false');

  await page.locator('[data-view-mode="notebook"]').click();
  const arabic = page.locator('.cg-nb-ar-text').first();
  const isReadable = () => arabic.evaluate(line => window.getComputedStyle(line).filter === 'none' && window.getComputedStyle(line).visibility === 'visible' && Number(window.getComputedStyle(line).opacity) > 0.5);
  assert.equal(await isReadable(), true);
  await page.locator('#cg-nb-recall-toggle').click();
  assert.equal(await page.locator('#cg-nb-recall-toggle').getAttribute('aria-pressed'), 'true');
});

scenario('printing the lecture includes every slide with its answers, then puts the page back', async ({page, open}) => {
  await page.addInitScript(() => {
    window.print = () => {
      window.printed = {
        slides: document.querySelectorAll('#cg-all-mount .cg-slide-bench').length,
        answers: document.querySelectorAll('#cg-all-mount .cg-quiz-opt.is-correct').length,
        questions: document.querySelectorAll('#cg-all-mount .cg-quiz-card').length,
        closed: document.querySelectorAll('#cg-all-mount .cg-depth-drawer:not([open])').length
      };
      window.dispatchEvent(new Event('afterprint'));
    };
  });
  await open(lesson('ds', 3, '&slide=5'));
  await page.locator('.cg-print-btn').click();
  await page.locator('.cg-print-opt').first().click();
  await page.waitForFunction(() => window.printed);
  const printed = await page.evaluate(() => window.printed);
  assert.equal(printed.slides, 41);
  assert.ok(printed.questions > 0);
  assert.equal(printed.answers, printed.questions);
  assert.equal(printed.closed, 0);
  assert.match(await counter(page), /^05 /);
  assert.equal(await page.locator('.cg-slide-bench:visible').count(), 1);
});

scenario('the code of a slide can be run step by step and copied', async ({page, open, context, engineName}) => {
  if (engineName !== 'webkit' && engineName !== 'firefox') await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await open(lesson('ds', 3, '&mode=all'));
  await page.locator('[data-code-tab="trace"]').first().click();
  const next = page.locator('[data-trace-action="next"]').first();
  const card = next.locator('xpath=ancestor::*[contains(@class,"ds-code-card") or contains(@class,"ds-code")][1]');
  const before = await card.innerText();
  await next.click();
  assert.notEqual(await card.innerText(), before);
  await page.locator('[data-copy-code]').first().click();
  if (engineName === 'chromium') assert.match(await page.evaluate(() => navigator.clipboard.readText()), /[;{]/);
});

for (const theme of ['dark', 'light', 'reading']) {
  scenario(`a lesson fits a phone in the ${theme} mode`, async ({page, open}) => {
    for (const address of [lesson('cg', 10), lesson('ds', 2, '&slide=20'), lesson('cg', 1, '&mode=notebook'), lesson('cg', 10, '&mode=problems')]) {
      await open(address);
      await assertSoundPage(page, address);
    }
  }, {theme, phone: true});
}

scenario('the top bar follows the reading mode', async ({page, open}) => {
  const lightness = async folder => {
    await open(lesson(folder, 1));
    return page.locator('.cg-topbar, .cg-study-topbar, header').first().evaluate(bar => {
      const [red, green, blue] = window.getComputedStyle(bar).backgroundColor.match(/[\d.]+/g).map(Number);
      return (red + green + blue) / 3;
    });
  };
  assert.ok(await lightness('ds') > 180);
  assert.ok(await lightness('cg') > 180);
}, {theme: 'reading'});
