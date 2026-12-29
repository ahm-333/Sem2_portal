const assert = require('node:assert/strict');
const path = require('node:path');
const {assertSoundPage, scenario} = require('../support/browser.cjs');
const {root} = require('../support/portal.cjs');

const folder = path.join(root, 'education-preview/os');
const {units} = require(path.join(folder, 'course-catalog.js'));
const lessonOf = unit => require(path.join(folder, unit.file));

// The answers of the first unit, solved from the lecture and not copied from the question file.
const FIRST_UNIT_ANSWERS = {
  'roles-report': 'app',
  'users-machines': 'true',
  'allocation-conflict': 'os',
  'control-guarantee': 'false',
  'view-response': 'user-view',
  'historical-kernel': 'resources',
  'bundle-kernel': 'system-program',
  'four-components-adapted': 'four-roles'
};

async function openUnit({page, open}, id = 'os-01') {
  await open(`education-preview/os/index.html?unit=${id}`);
  await page.locator('#glossary-content article').last().waitFor();
}
const answer = async (box, option) => {
  await box.locator(`input[value="${option}"]`).check();
  await box.getByRole('button', {name: 'راجع الإجابة'}).click();
};
const startAgain = page => page.getByRole('button', {name: 'ابدأ المحاولة من جديد'}).click();

for (const chapter of [1, 2, 3]) {
  scenario(`every unit of chapter ${chapter} shows its whole lesson on a phone`, async ({page, open}) => {
    for (const unit of units.filter(item => item.chapter === chapter)) {
      const lesson = lessonOf(unit);
      await openUnit({page, open}, unit.id);
      await assertSoundPage(page, unit.id);
      assert.equal(await page.locator('.lesson-paper h2[id$="-title"]').first().innerText(), lesson.concepts[0].title);
      assert.equal(await page.locator('.source-slide').count(), unit.pages.length, unit.id);
      assert.equal(await page.locator('.question').count(), lesson.questions.length, unit.id);
      assert.equal(await page.locator('#glossary-content article').count(), lesson.glossary.length, unit.id);
      assert.equal(await page.locator('#course-index a').count(), units.length);
      assert.equal(await page.locator('#original-source-link').getAttribute('href'), lesson.sources[0].url);
      assert.equal(await page.locator('.intro .primary').getAttribute('href'), `#${lesson.concepts[0].id}`);
      assert.match(await page.locator('#review-status').innerText(), unit.reviewed ? /وكيل ذكاء اصطناعي مستقل/ : /قيد المراجعة/);

      const {repeatedIds, cutLabels} = await page.evaluate(() => {
        const ids = [...document.querySelectorAll('[id]')].map(element => element.id);
        const isOutside = (inner, outer) => inner.width && (inner.left < outer.left - 3 || inner.right > outer.right + 3 || inner.top < outer.top - 3 || inner.bottom > outer.bottom + 3);
        return {
          repeatedIds: ids.filter((id, index) => ids.indexOf(id) !== index),
          cutLabels: [...document.querySelectorAll('.teaching-visual svg')].flatMap(svg => {
            const frame = svg.getBoundingClientRect();
            return [...svg.querySelectorAll('text')].filter(text => isOutside(text.getBoundingClientRect(), frame)).map(text => text.textContent);
          })
        };
      });
      assert.deepEqual(repeatedIds, [], unit.id);
      assert.deepEqual(cutLabels, [], unit.id);
    }
  }, {phone: true});
}

scenario('every drawing moves one step at a time with the keyboard, and lists its steps', async ({page, open}) => {
  for (const unit of units) {
    const {visualizations = []} = lessonOf(unit);
    if (!visualizations.length) continue;
    await openUnit({page, open}, unit.id);
    for (const visual of visualizations) {
      const drawing = page.locator(`#${visual.id}`);
      assert.equal(await drawing.getAttribute('data-step'), '0');
      assert.ok(await drawing.locator('svg').evaluate(svg => svg.getBoundingClientRect().width >= 680), `${visual.id}: labels stay readable, only the drawing scrolls`);
      assert.equal(await drawing.getByRole('button', {name: 'شغّل الخطوات'}).isDisabled(), true, 'nothing moves alone for whoever asked for less motion');
      await drawing.getByRole('button', {name: 'الخطوة اللي بعدها'}).focus();
      await page.keyboard.press('Enter');
      assert.equal(await drawing.getAttribute('data-step'), '1');
      assert.ok((await drawing.getByRole('status').innerText()).includes(visual.steps[1].title), visual.id);
      await drawing.locator('summary').click();
      assert.equal(await drawing.locator('.visual-static ol').isVisible(), true);
    }
  }
}, {phone: true});

scenario('a drawing plays its steps, pauses, stops at the last one and starts over', async ({page, open}) => {
  await openUnit({page, open}, 'os-02');
  await page.clock.install();
  const drawing = page.locator('.teaching-visual').first();
  const play = drawing.getByRole('button', {name: 'شغّل الخطوات'});
  const pause = drawing.getByRole('button', {name: 'وقّف الخطوات'});
  const step = () => drawing.getAttribute('data-step');
  const {steps} = lessonOf(units[1]).visualizations[0];

  await play.click();
  await page.clock.runFor(2250);
  assert.equal(await step(), '1');
  await pause.click();
  await page.clock.runFor(6000);
  assert.equal(await step(), '1');

  await play.click();
  for (let index = 1; index < steps.length; index++) await page.clock.runFor(2250);
  assert.equal(await step(), String(steps.length - 1));
  await play.click();
  assert.equal(await step(), '0');

  await page.emulateMedia({reducedMotion: 'reduce'});
  assert.equal(await play.isDisabled(), true);
  await page.clock.runFor(5000);
  assert.equal(await step(), '0');
}, {reducedMotion: 'no-preference'});

scenario('a question waits for a choice, then locks and explains the answer', async ({page, open}) => {
  await openUnit({page, open});
  const box = page.locator('[data-question="roles-report"]');
  await box.getByRole('button', {name: 'راجع الإجابة'}).click();
  assert.match(await box.getByRole('alert').innerText(), /اختار إجابة الأول/);
  assert.equal(await page.locator('input:disabled').count(), 0);

  await answer(box, 'os');
  const feedback = await box.getByRole('status').innerText();
  assert.match(feedback, /إجابة محتاجة تصحيح/);
  assert.match(feedback, /Application program/);
  assert.equal(await box.locator('input:disabled').count(), 4);

  await answer(page.locator('[data-question="allocation-conflict"]'), 'os');
  assert.match(await page.locator('#session-score').innerText(), /1.*2/);
  await startAgain(page);
  assert.equal(await page.locator('input:checked, input:disabled, .feedback:not([hidden])').count(), 0);
  assert.match(await page.locator('#session-score').innerText(), /0.*0/);
  await answer(box, 'app');
  await page.reload();
  await box.waitFor();
  assert.equal(await page.locator('input:checked').count(), 0, 'an attempt belongs to the open page');
});

scenario('each option of the first unit gets the right verdict', async ({page, open}) => {
  await openUnit({page, open});
  for (const [question, right] of Object.entries(FIRST_UNIT_ANSWERS)) {
    const box = page.locator(`[data-question="${question}"]`);
    for (const option of await box.locator('input').evaluateAll(inputs => inputs.map(input => input.value))) {
      await startAgain(page);
      await answer(box, option);
      const feedback = await box.getByRole('status').innerText();
      assert.match(feedback, option === right ? /إجابة صحيحة/ : /إجابة محتاجة تصحيح/, `${question}: ${option}`);
      assert.ok(feedback.length > 60, `${question}: ${option}`);
    }
  }
  await assertSoundPage(page, 'after answering');
});

scenario('the role map answers to touch and keyboard', async ({page, open, engineName}) => {
  await openUnit({page, open});
  const map = page.locator('#role-map');
  assert.equal(await map.getByRole('button').count(), 4);
  const hardware = map.getByRole('button', {name: 'Hardware', exact: true});
  await (engineName === 'firefox' ? hardware.click() : hardware.tap());
  assert.equal(await hardware.getAttribute('aria-pressed'), 'true');
  assert.match(await page.locator('#role-detail').innerText(), /CPU/);
  assert.ok((await hardware.boundingBox()).height >= 44);

  const system = map.getByRole('button', {name: 'Operating system (OS)'});
  await system.focus();
  await page.keyboard.press('Enter');
  assert.equal(await system.getAttribute('aria-pressed'), 'true');
  assert.match(await page.locator('#role-detail').innerText(), /Kernel/);
}, {phone: true});

scenario('a link to a slide opens its picture, every time', async ({page, open}) => {
  for (const id of ['os-01', 'os-12']) {
    const unit = units.find(item => item.id === id);
    await openUnit({page, open}, id);
    const link = page.locator('.source-anchors a[href^="#source-"]').first();
    const slide = page.locator(await link.getAttribute('href'));
    await link.click();
    assert.equal(await slide.evaluate(details => details.open), true);
    await slide.locator('summary').click();
    await link.focus();
    await page.keyboard.press('Enter');
    assert.equal(await slide.evaluate(details => details.open), true, 'also when the address already names the slide');
    for (const number of unit.pages) {
      await page.locator(`#source-${number}`).evaluate(details => {
        details.open = true;
      });
      const picture = page.locator(`#source-${number} img`);
      await picture.scrollIntoViewIfNeeded();
      await picture.evaluate(image => image.decode());
      assert.ok(await picture.evaluate(image => image.naturalWidth >= 1200), `${id}: slide ${number}`);
    }
  }
});

scenario('English and Arabic parts say which language they are', async ({page, open}) => {
  await openUnit({page, open});
  const languages = await page.locator('.question label span').evaluateAll(options => options.map(option => option.closest('[lang]').lang));
  assert.equal(languages.length, 28);
  assert.deepEqual([...new Set(languages)], ['en']);
  const arabic = await page.locator('[data-question="users-machines"] label [lang="ar"]').allTextContents();
  assert.deepEqual(arabic.sort(), ['صح', 'غلط'].sort());

  const term = page.locator('#glossary').getByRole('article', {name: 'Hardware', exact: true});
  for (const part of ['.term-definition[lang="en"][dir="ltr"]', '.term-translation[lang="ar"]', '.term-explanation[lang="ar"]']) {
    assert.ok(await term.locator(part).innerText(), part);
  }
  assert.deepEqual(await term.locator('.term-explanation bdi[lang="en"][dir="ltr"]').allTextContents(), ['CPU', 'RAM']);
  assert.equal(await page.locator('.lesson-paper > section').last().getAttribute('id'), 'glossary');
});

scenario('the lesson still fits a phone when its text is twice as large', async ({page, open}) => {
  await openUnit({page, open});
  await page.evaluate(() => {
    const sizes = [...document.querySelectorAll('.lesson-paper, .lesson-paper *')].map(element => [element, Number.parseFloat(getComputedStyle(element).fontSize)]);
    for (const [element, size] of sizes) element.style.fontSize = `${size * 2}px`;
  });
  await assertSoundPage(page, 'text at 200%');
  assert.deepEqual(await page.locator('.lesson-paper button').evaluateAll(buttons => buttons.filter(button => button.scrollWidth > button.clientWidth + 1).map(button => button.textContent)), []);
}, {phone: true});

scenario('an unknown unit leads back to the first one', async ({page, open}) => {
  await open('education-preview/os/index.html?unit=not-a-unit');
  await page.getByRole('alert').waitFor();
  await page.locator('#lesson-load-error a').click();
  await page.locator('#role-map').waitFor();
});

scenario('without scripts the page still leads to the slides', async ({page, open, context}) => {
  await open('education-preview/os/index.html');
  const notice = page.locator('noscript .notice');
  assert.match(await notice.innerText(), /JavaScript/);
  for (const address of await notice.locator('a').evaluateAll(links => links.map(link => link.href))) {
    if (address.includes('/sources/')) assert.equal((await context.request.get(address)).status(), 200, address);
    else assert.match(address, /^https:\/\/drive\.google\.com\//);
  }
}, {javaScriptEnabled: false});
