const assert = require('node:assert/strict');
const {assertSoundPage, scenario} = require('../support/browser.cjs');

const GUIDES = ['line-mastery', 'circle-mastery', 'transform-2d-mastery', 'transform-3d-mastery'];
const SUMMARIES = ['1', '2', '3', '4', '6', '7', '11', '12', '13', '8', '9', '10'];
const tab = (page, position) => page.locator('.cg-lab-tab-btn').nth(position);

for (const name of GUIDES) {
  scenario(`the guide "${name}" goes through its laws, solved questions, calculator and quiz`, async ({page, open}) => {
    await open(`study/cg/${name}.html`);
    const progress = () => page.locator('#cg-guide-mount').evaluate(mount => mount.textContent.match(/(\d+) ?\/ ?\d+/)[1]);
    const before = Number(await progress());
    for (let position = 0; position < await page.locator('.cg-lab-tab-btn').count(); position++) {
      await tab(page, position).click();
      assert.ok((await page.locator('#cg-guide-mount').innerText()).length > 300);
      await assertSoundPage(page, `tab ${position + 1}`);
    }

    await tab(page, 0).click();
    await page.locator('.cg-calm-footer .is-primary').click();
    const after = await progress();
    assert.ok(Number(after) > before);
    await page.reload();
    assert.equal(await progress(), after, 'finished steps are remembered');
  });
}

// The worked examples of the textbook: every decision value and pixel in order.
const TEXTBOOK = {
  'line-mastery': {
    inputs: {x1: 20, y1: 10, x2: 30, y2: 18},
    decisions: [6, 2, -2, 14, 10, 6, 2, -2, 14, 10],
    pixels: ['21, 11', '22, 12', '23, 12', '24, 13', '25, 14', '26, 15', '27, 16', '28, 16', '29, 17', '30, 18']
  },
  'circle-mastery': {
    inputs: {r: 10, xc: 0, yc: 0},
    decisions: [-9, -6, -1, 6, -3, 8, 5],
    pixels: ['1, 10', '2, 10', '3, 10', '4, 9', '5, 9', '6, 8', '7, 7']
  }
};
for (const [name, {inputs, decisions, pixels}] of Object.entries(TEXTBOOK)) {
  scenario(`the calculator of "${name}" gives the textbook's table`, async ({page, open}) => {
    await open(`study/cg/${name}.html`);
    await tab(page, 2).click();
    for (const [field, value] of Object.entries(inputs)) await page.locator(`.cg-solver-inputs [name="${field}"]`).fill(String(value));
    await page.locator('.cg-solver-inputs button[type="submit"]').click();
    const rows = (await page.locator('#cg-guide-mount table').first().locator('tbody tr').allInnerTexts()).map(row => row.replace(/\s+/g, ' ').replaceAll('−', '-'));
    const steps = rows.filter(row => pixels.some(pixel => row.includes(`(${pixel})`)));
    assert.equal(steps.length >= pixels.length, true, rows.join('\n'));
    decisions.forEach((decision, index) => {
      const row = rows.find(text => new RegExp(`^${index}\\b`).test(text));
      assert.ok(row?.includes(`(${pixels[index]})`), `step ${index}: ${row}`);
      assert.match(row, new RegExp(`(?:^|[^\\d-])${decision}(?!\\d)`), `step ${index}`);
    });
  });
}

scenario('every summary opens with its sections, and covers itself for revision', async ({page, open}) => {
  for (const id of SUMMARIES) {
    await open(`study/cg/summary.html?lecture=${id}`);
    const summary = await page.evaluate(key => {
      const {title, concepts, formulas, traps, examQA} = window.CG_SUMMARIES[key];
      return {title, concepts: concepts.length, formulas: formulas.length, traps: traps.length, questions: examQA.length};
    }, id);
    assert.equal(await page.locator('.cg-hw-main-title').innerText(), summary.title);
    assert.ok(await page.locator('[data-sum-sec="concepts"] article').count() >= summary.concepts, id);
    assert.equal(await page.locator('[data-sum-sec="exam"] .cg-hw-qa').count(), summary.questions, id);
    await assertSoundPage(page, id);
  }
  await page.locator('#cg-sum-recall-btn').click();
  const covered = page.locator('[data-recall-target]').first();
  await covered.click();
  assert.match(await covered.getAttribute('class'), /is-revealed/);
  await page.locator('[data-sum-reveal]').click();
  assert.equal(await page.locator('#cg-sum-recall-btn').getAttribute('aria-pressed'), 'false');
});

scenario('a summary shows one section, turns to the next chapter, and always prints complete', async ({page, open}) => {
  await page.addInitScript(() => {
    window.print = () => {
      window.printed = {sections: document.querySelectorAll('[data-sum-sec]').length, isCovered: Boolean(document.querySelector('.is-recall-mode'))};
      window.dispatchEvent(new Event('afterprint'));
    };
  });
  await open('study/cg/summary.html?lecture=1');
  const all = await page.locator('[data-sum-sec]').count();
  await page.locator('[data-sum-filter="traps"]').click();
  await page.locator('#cg-sum-recall-btn').click();
  assert.equal(await page.locator('[data-sum-sec]').count(), 1);
  await page.locator('#cg-sum-print-btn').click();
  await page.waitForFunction(() => window.printed);
  assert.deepEqual(await page.evaluate(() => window.printed), {sections: all, isCovered: false});
  assert.equal(await page.locator('[data-sum-sec]').count(), 1);

  await page.locator('.cg-sum-nav-row [data-sum-lec="2"]').click();
  assert.equal(new URL(page.url()).searchParams.get('lecture'), '2');
  assert.equal(await page.locator('[data-sum-sec]').count() > 1, true);
});

scenario('every code chapter explains its ideas and programs, and can be searched', async ({page, open}) => {
  for (let chapter = 1; chapter <= 9; chapter++) {
    await open(`study/ds/codes.html?lecture=${chapter}`);
    assert.ok(await page.locator('#ds-codes-mount article').count() > 5, `chapter ${chapter}`);
    await assertSoundPage(page, `chapter ${chapter}`);
  }
  await open('study/ds/codes.html?lecture=4');
  const search = page.locator('#ds-codes-search-input');
  const count = () => page.locator('#ds-codes-mount article:visible').count();
  const all = await count();
  await search.fill('push');
  const found = await count();
  assert.ok(found > 0 && found < all);
  await search.fill('zzzz');
  assert.equal(await count(), 0);
  await search.fill('');
  assert.equal(await count(), all);

  await page.locator('[data-guide-filter="code"]').click();
  const programs = await count();
  assert.ok(programs > 0 && programs < all);
  assert.equal(await page.locator('.ds-theory-card:visible').count(), 0);
});

scenario('the contents of a code chapter open above it and lead to a section, and the menu changes the chapter', async ({page, open}) => {
  await open('study/ds/codes.html?lecture=5');
  const contents = page.locator('#ds-codes-toc');
  const toggle = page.locator('#ds-codes-toc-toggle');
  assert.equal(await contents.isVisible(), false);
  await toggle.click();
  assert.equal(await toggle.getAttribute('aria-expanded'), 'true');
  const sections = contents.locator('a');
  assert.equal(await sections.count(), await page.locator('.ds-chap-section').count());
  const target = (await sections.nth(2).getAttribute('href')).slice(1);
  await sections.nth(2).click();
  await contents.waitFor({state: 'hidden'});
  await page.waitForFunction(id => {
    const {top} = document.getElementById(id).getBoundingClientRect();
    return top >= 0 && top < 160;
  }, target);

  await page.locator('[data-menu="chapter"]').selectOption('8');
  await page.waitForURL('**/study/ds/codes.html?lecture=8');
  assert.match(await page.locator('h1').innerText(), /الشابتر 8/);
});

for (const theme of ['dark', 'light', 'reading']) {
  scenario(`guides, summaries and codes fit a phone in the ${theme} mode`, async ({page, open}) => {
    for (const address of [...GUIDES.map(name => `study/cg/${name}.html`), 'study/cg/summary.html?lecture=3', 'study/ds/codes.html?lecture=5']) {
      await open(address);
      await assertSoundPage(page, address);
    }
  }, {theme, phone: true});
}
