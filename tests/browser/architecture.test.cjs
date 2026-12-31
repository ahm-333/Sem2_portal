const assert = require('node:assert/strict');
const {assertSoundPage, scenario} = require('../support/browser.cjs');
const chapter = 'study/arch/lesson.html?lecture=1';
const quiz = 'study/arch/quiz.html?chapter=1';
const course = 'subject.html?id=computer-architecture&tab=';

scenario('CS221 keeps the lecture PDFs, exposes all eight assigned chapters, and splits past papers from quizzes', async ({page, open}) => {
  for (const [tab, count] of Object.entries({interactive: 8, videos: 25, summaries: 8, files: 8})) {
    await open(course + tab);
    const entries = page.locator('.kn-entry:not([hidden])');
    assert.equal(await entries.count(), count, tab);
    assert.equal(await page.locator('.course-tabs a[aria-current="page"]').getAttribute('data-kn-tab'), tab);
    if (tab === 'files') {
      for (let i = 0; i < count; i++) {
        const card = entries.nth(i);
        await card.locator('.entry-fold').click();
        assert.equal(await card.locator('.kn-linked:visible').count(), 1);
      }
    }
    await assertSoundPage(page, tab);
  }
  await page.locator('.course-tabs [data-kn-tab="quizzes"]').click();
  assert.equal(await page.locator('.quiz-route').count(), 3);
  assert.equal(await page.locator('.kn-entry').count(), 0);
  await page.locator('.quiz-route[href*="view=exams"]').click();
  assert.equal(await page.locator('.kn-entry:visible').count(), 11);
  await page.locator('[data-exam-kind="final"]').click();
  assert.equal(await page.locator('.kn-entry:visible').count(), 7);
  await page.locator('.quiz-shelf-head a').click();
  await page.locator('.quiz-route').first().click();
  assert.equal(await page.locator('.kn-entry:visible').count(), 8);
});

scenario('CS221 teaches the topics directly, with exam answers and an in-page recap', async ({page, open}) => {
  await open(chapter);
  await page.locator('#design').waitFor();
  assert.equal(await page.locator('.arch-unit').count(), 10);
  assert.equal(await page.locator('[data-view-mode], .cg-slide-bench, .arch-lab').count(), 0);
  assert.doesNotMatch(await page.locator('.arch-body').innerText(), /كاشير|باركود|فاتورة/);
  await page.locator('#design-questions [data-show-model]').click();
  assert.match(await page.locator('.arch-short-answer:visible').first().innerText(), /programmer-visible/i);
  await page.locator('[data-english]').click();
  assert.equal(await page.locator('.arch-intro:visible').count(), 0);
  assert.ok(await page.locator('.arch-def:visible').count() > 15);
  await page.locator('[data-english]').click();
  await page.locator('#arch-recap-link').click();
  await page.waitForFunction(() => location.hash === '#recap' && document.querySelector('#recap').getBoundingClientRect().top < window.innerHeight);
  assert.equal(await page.locator('#recap .arch-revision-item > dt').count(), 9);
  assert.equal(await page.locator('#recap [data-deck]').count(), 0);
  assert.equal(await page.locator('.arch-unit [data-deck]').count(), 9);
  assert.equal(await page.locator('.arch-body > :last-child').getAttribute('id'), 'chapter-quiz');
  assert.equal(await page.locator('#chapter-quiz [data-deck]').count(), 9);
  assert.equal(await page.locator('#chapter-quiz [data-deck]:visible').count(), 1);
  assert.equal(await page.locator('#chapter-quiz .rr-quiz-jump option[data-origin="archive"]').count(), 26);
  assert.ok(await page.locator('#chapter-quiz .rr-quiz-jump option[data-origin="practice"]').count() >= 28);
  for (const title of await page.locator('.arch-unit h2').allTextContents()) {
    assert.match(title, /[A-Za-z]/);
    assert.match(title, /\p{Script=Arabic}/u);
  }
  await assertSoundPage(page);
}, {phone: true, theme: 'dark'});

scenario('CS221 links the professor’s questions to concepts and keeps the printed set separate', async ({page, open, savedValue}) => {
  await page.addInitScript(() => {
    window.print = () => {
      window.printed = [document.querySelectorAll('.cg-qz-card').length, document.querySelectorAll('.cg-qz-essay-solution,.cg-qz-feedback').length];
      window.dispatchEvent(new Event('afterprint'));
    };
  });
  await open(quiz + '&set=doctor&q=dr-7');
  await page.locator('[data-essay-draft]').fill('Embedded system');
  assert.match(await page.locator('.cg-qz-prompt').innerText(), /Embedded/);
  await page.locator('[data-save-question]').click();
  assert.deepEqual(await savedValue('sem2_arch_question_bank_bookmarks'), ['dr-7']);
  await page.locator('[data-qz-reveal]').click();
  await page.locator('[data-essay-grade="correct"]').click();
  await page.locator('.cg-print-btn').click();
  await page.locator('[data-print="blank"]').click();
  await page.waitForFunction(() => window.printed);
  assert.deepEqual(await page.evaluate(() => window.printed), [10, 0]);
  await page.locator('[data-qz-filter="mid"]').click();
  assert.equal(await page.locator('.cg-qz-dot').count(), 4);
  await page.locator('[data-qz-opt="0"]').click();
  assert.match(await page.locator('.cg-qz-correct-strip').innerText(), /instruction set/i);
  await page.locator('[data-qz-filter="wrong"]').first().click();
  assert.equal(await page.locator('.cg-qz-dot').count(), 1);
  assert.equal(await page.locator('[data-qz-filter="problem"]').count(), 0);
  await page.locator('[data-qz-filter="review"]').click();
  await page.locator('#cg-qz-toggle-sheet').click();
  await page.locator('#cg-qz-toggle-answers').click();
  assert.equal(await page.locator('.cg-qz-essay-solution').count(), 9);
  await assertSoundPage(page);
});

scenario('the CS221 summary is usable on a narrow phone and its terms lead back to the lecture', async ({page, open}) => {
  await open('study/arch/summary.html?lecture=1&section=terms');
  await page.locator('.arch-find input').waitFor();
  assert.equal(await page.locator('.arch-term-list article').count(), 43);
  await page.locator('.arch-find input').fill('MMU');
  await assertSoundPage(page);
  await page.locator('.arch-term-list article').filter({hasText: /management unit/i}).first().locator('a').click();
  await page.locator('[data-source-note="52"]:visible').waitFor();
  await assertSoundPage(page);
}, {viewport: {width: 320, height: 800}, theme: 'reading'});

for (const width of [350, 1350]) {
  scenario(`lecture one · bilingual flow, inline exam feedback and recall at ${width}px`, async ({page, open}) => {
    await open(chapter + '#execution');
    await page.locator('#execution').waitFor();
    assert.match(await page.locator('#execution .arch-intro').innerText(), /Instruction/);
    assert.equal(await page.locator('.arch-bridge').count(), 8);
    const links = await page.locator('.arch-bridge a').evaluateAll(nodes => nodes.map(a => a.hash));
    assert.deepEqual(links, ['#design','#jobs','#inside','#execution','#evolution','#speed','#embedded','#arm']);
    assert.equal(await page.locator('.arch-walk-prompt mark').count(), 9);
    assert.equal(await page.locator('.arch-recall').count(), 9);
    assert.equal(await page.locator('.arch-memory-tabs button').count(), 26);
    assert.equal(await page.locator('.arch-opcodes tbody tr').count(), 21);
    const rows = await page.locator('#jobs .arch-term-card').evaluateAll(cards => cards.map(card => {
      const ar = card.querySelector('.rd-meaning');
      const en = card.querySelector('.arch-def');
      return [getComputedStyle(ar).direction, getComputedStyle(en).direction, en.getBoundingClientRect().top > ar.getBoundingClientRect().bottom];
    }));
    assert.deepEqual(rows, Array.from({length: 4}, () => ['rtl', 'ltr', true]));
    const box = page.locator('#execution-recall');
    await box.locator('[data-term="1"]').click();
    const card = box.locator('[data-recall-card="1"]');
    assert.equal(await box.locator('[role="tabpanel"]:visible').count(), 1);
    assert.equal(await box.locator('[role="tab"][aria-selected="true"]').getAttribute('aria-controls'), await card.getAttribute('id'));
    const field = card.locator('textarea');
    await card.locator('[data-memory="cover"]').click();
    assert.equal(await card.locator('.arch-memory-solution').isVisible(), false);
    assert.equal(await card.locator('.arch-memory-hints').isVisible(), false);
    await field.fill('MAR: current address');
    await box.locator('[data-term="1"]').press('ArrowLeft');
    assert.equal(await card.isVisible(), false);
    await box.locator('[data-term="0"]').press('ArrowRight');
    assert.equal(await field.inputValue(), 'MAR: current address');
    await card.locator('[data-memory="hint"]').click();
    assert.equal(await card.locator('.arch-memory-hints').isVisible(), true);
    assert.equal(await card.locator('.arch-memory-solution').isVisible(), false);
    await card.locator('[data-memory="compare"]').click();
    assert.match(await card.locator('.arch-memory-solution').innerText(), /next instruction/);
    assert.equal(await field.inputValue(), 'MAR: current address');
    await assertSoundPage(page);
    const deck = page.locator('#design-questions .rr-quiz');
    assert.equal(await deck.locator('.rr-quiz-paper').count(), 1);
    await deck.locator('[data-turn="1"]').click();
    const question = deck.locator('[data-item="mid-1"]');
    await question.locator('[data-pick="0"]').click();
    assert.match(await question.locator('.arch-verdict').innerText(), /Incorrect/);
    await question.locator('[data-retry]').click();
    await question.locator('[data-pick="1"]').click();
    assert.match(await question.locator('.arch-verdict').innerText(), /Correct/);
    await page.locator('#rr-end-picker').selectOption('arm');
    await page.locator('#arm-questions .arch-assess-title a').click();
    await page.locator('.arch-topic-filter').waitFor();
    assert.equal(await page.locator('.arch-topic-filter').inputValue(), 'topic-arm');
    assert.equal(await page.locator('.cg-qz-dot').count(), 8);
    await page.locator('.arch-topic-filter').selectOption('topic-execution');
    assert.equal(await page.locator('.cg-qz-dot').count(), 15);
    await assertSoundPage(page);
  }, {viewport: {width, height: 860}, theme: width < 400 ? 'reading' : 'light'});
}

scenario('CS221 shows a choice first, never a surprise page of notes', async ({page, open}) => {
  await open('study/arch/summary.html?lecture=1');
  assert.equal(await page.locator('.rv-card:visible').count(), 3);
  assert.equal(await page.locator('#rv-reader').isVisible(), false);
  assert.equal(await page.locator('#cg-summary-mount').innerText(), '');
  assert.equal(await page.locator('#cg-sum-print-btn').isVisible(), false);
  await page.locator('[data-view="full"].rv-card').click();
  assert.equal(await page.locator('.cg-hw-topic-title').count(), 16);
  assert.equal(await page.locator('.cg-hw-sheet, .cg-hw-holes').count(), 0);
  await page.locator('[data-sum-filter="exam"]').click();
  assert.equal(await page.locator('.cg-hw-qa').count(), 10);
  await page.locator('#cg-sum-recall-btn').click();
  assert.equal(await page.locator('.cg-hw-qa-ans:visible').count(), 0);
  await page.locator('[data-uncover]').first().click();
  assert.equal(await page.locator('.cg-hw-qa-ans:visible').count(), 1);
  await page.locator('#rv-tab-quick').click();
  assert.equal(await page.locator('.arch-quick-list li').count(), 12);
  assert.equal(await page.locator('.cg-hw-qa').count(), 0);
  await page.keyboard.press('ArrowLeft');
  assert.equal(await page.locator('.arch-term-list article').count(), 43);
  await page.locator('.arch-find input').fill('registers');
  assert.equal(await page.locator('.arch-term-list article').count(), 1);
  await page.goBack();
  await page.locator('.arch-quick-list').waitFor();
  await page.locator('.rv-overview').click();
  assert.equal(await page.locator('.rv-card:visible').count(), 3);
  assert.equal(await page.locator('#cg-summary-mount').innerText(), '');
  await assertSoundPage(page);
}, {theme: 'light'});

scenario('CS221 all three review modes fit a narrow screen', async ({page, open}) => {
  await open('study/arch/summary.html?lecture=1');
  await assertSoundPage(page);
  await page.locator('.rv-card[data-view="full"]').click();
  await assertSoundPage(page);
  await page.locator('#rv-tab-terms').click();
  await page.locator('#cg-sum-recall-btn').click();
  await assertSoundPage(page);
  await page.locator('#rv-tab-quick').click();
  await page.locator('#cg-sum-recall-btn').click();
  assert.equal(await page.locator('[data-uncover]').count(), 12);
  await page.locator('[data-uncover]').first().click();
  assert.equal(await page.locator('[data-recall-target]:visible').count(), 1);
  await assertSoundPage(page);
}, {theme: 'dark', viewport: {width: 320, height: 790}});

scenario('each topic quiz pages independently, shares its recorded answers and retains written drafts', async ({page, open, savedValue}) => {
  await open(chapter + '#design-questions');
  const deck = page.locator('#design-questions [data-deck]');
  const other = page.locator('#jobs-questions [data-deck]');
  const pageId = scope => scope.locator('.rr-quiz-paper').getAttribute('data-item');
  assert.equal(await pageId(deck), 'dr-1');
  assert.equal(await deck.locator('[data-turn="-1"]').isDisabled(), true);
  const draft = 'Programmer-visible attributes and the hardware units that implement them.';
  await deck.locator('[data-inline-draft]').fill(draft);
  await deck.locator('[data-show-model]').click();
  await deck.locator('[data-self-grade="correct"]').click();
  await deck.locator('[data-turn="1"]').click();
  assert.equal(await pageId(deck), 'mid-1');
  assert.equal(await pageId(other), 'dr-2');
  await deck.locator('[data-pick="0"]').click();
  assert.match(await deck.locator('.rr-score').innerText(), /2.*1/);
  await deck.locator('[data-turn="-1"]').click();
  assert.equal(await deck.locator('[data-inline-draft]').inputValue(), draft);
  assert.equal(await deck.locator('[data-self-grade="correct"]').getAttribute('aria-pressed'), 'true');
  const lastQuestion = await deck.locator('.rr-quiz-jump option').last().getAttribute('value');
  await deck.locator('.rr-quiz-jump select').selectOption(lastQuestion);
  assert.equal(await deck.locator('[data-turn="1"]').isDisabled(), true);
  await deck.locator('.rr-quiz-jump select').selectOption('1');
  assert.match(await deck.locator('.arch-verdict').innerText(), /Incorrect/);
  await page.locator('#rr-end-picker').selectOption('jobs');
  assert.ok(await other.isVisible());
  await page.locator('#rr-end-picker').selectOption('design');
  assert.equal(await pageId(deck),'mid-1');
  await deck.locator('[data-retry]').click();
  await deck.locator('[data-pick="1"]').click();
  assert.match(await deck.locator('.arch-verdict').innerText(), /Correct/);
  const saved = await savedValue('sem2_arch_chapter_quiz_v3_1');
  assert.equal(saved['0'], 'correct');
  assert.equal(saved['10'], 1);
  await open(quiz + '&set=mid&q=mid-1');
  assert.match(await page.locator('.cg-qz-correct-strip').innerText(), /instruction set/i);
  await open(chapter + '#design-questions');
  assert.equal(await deck.locator('[data-inline-draft]').inputValue(), draft);
  await deck.locator('[data-turn="1"]').click();
  assert.match(await deck.locator('.arch-verdict').innerText(), /Correct/);
  await assertSoundPage(page);
});

scenario('Chapter 3 connects a sheet question to its worked example and offers its own review modes', async ({page, open}) => {
  await open('study/arch/quiz.html?chapter=3&set=doctor&q=c3-dr-8');
  await page.locator('.arch-question-tools a[href$="#sheet-38"]').click();
  const trace = page.locator('article#sheet-38');
  await trace.locator('.rr-case-result').waitFor();
  assert.equal(await trace.locator('.cw-steps > li').count(), 6);
  assert.match(await trace.locator('.rr-case-result tbody tr').last().innerText(), /218.*4401.*101A/s);
  assert.equal(await page.locator('.rr-case').count(), 5);
  await assertSoundPage(page);
  await open('study/arch/summary.html?lecture=2');
  assert.equal(await page.locator('.rv-card').count(), 3);
  await page.locator('.rv-card[data-view="quick"]').click();
  assert.match(await page.locator('.arch-quick-list').innerText(), /Q3.9/);
  await page.locator('.rv-tabs [data-view="terms"]').click();
  await page.locator('.arch-find input').fill('MBR');
  const term = page.locator('.rv-term').first();
  assert.match(await term.innerText(), /Memory Buffer Register/);
  assert.match(await term.locator('a').getAttribute('href'), /lecture=2/);
}, {phone: true, theme: 'reading'});

scenario('timetable preferences stay usable and credits are English, stacked and outside the modal', async ({page, open}) => {
  await open('index.html');
  await page.locator('[data-action="profile"]:visible').first().click();
  const form = page.locator('#student');
  assert.doesNotMatch(await form.innerText(), /Ahmed Amir|Eyad Ahmed/);
  await form.locator('input[name="group"][value="B2"] + span').click();
  await form.locator('.sections label').first().click();
  await form.locator('button[type="submit"]').click();
  for (const address of ['index.html', course + 'files']) {
    await open(address);
    const signature = page.locator('#credit .maker-signature');
    assert.equal(await signature.getAttribute('lang'), 'en');
    assert.deepEqual(await signature.locator('li').allTextContents(), ['Eng. Ahmed Amir', 'Eng. Eyad Ahmed']);
    const boxes = await signature.locator('li').evaluateAll(items => items.map(el => el.getBoundingClientRect().top));
    assert.ok(boxes[1] > boxes[0]);
  }
});

scenario('COA original exams explain the alternatives, flag out-of-scope questions and deep-link to the matching worked example', async ({page, open}) => {
  await open('study/arch/quiz.html?exam=mid-2026');
  await page.locator('[data-qz-opt="0"]').first().click();
  assert.equal(await page.locator('.cg-qz-explain-steps li').count(),4);
  await open('study/arch/quiz.html?exam=final-dec-2025&q=final-dec-2025-q3-a-2');
  await page.locator('[data-qz-reveal]').click();
  assert.match(await page.locator('.cg-qz-essay-solution').innerText(),/000C/);
  await page.locator('[data-qz-filter="excluded"]').first().click();
  assert.equal(await page.locator('.cg-qz-dot').count(),9);
  assert.ok(await page.locator('.cg-qz-excluded-banner').isVisible());
  await open('study/arch/lesson.html?lecture=3');
  await page.locator('.rr-front-problems').click();
  await page.locator('#worked-index').waitFor();
  assert.equal(await page.locator('#worked-index .ws-family').count(), 2);
  await page.locator('article#cache-final .cw-result').waitFor();
  assert.ok(await page.locator('#cache-final .rr-case-body').isVisible());
  await assertSoundPage(page);
}, {phone:true});

scenario('COA figure zoom, intact counts and weighted mock score', async ({page, open}) => {
  await open('study/arch/lesson.html?lecture=2#components');
  await page.locator('#components .rr-figure-button').first().click();
  const modal=page.locator('dialog.rr-figure-dialog');
  assert.match(await modal.innerText(), /Figure 3.1/);
  await modal.locator('[data-full-figure]').click();
  assert.equal(await modal.locator('[data-full-figure]').getAttribute('aria-pressed'),'true');
  await page.keyboard.press('Escape');
  await open('subject.html?id=computer-architecture');
  assert.doesNotMatch(await page.locator('.choice-grid').innerText(), /<\/?bdi/);
  await open('study/arch/quiz.html?exam=practice-40');
  await page.locator('[data-qz-opt="1"]').first().click();
  assert.match(await page.locator('.arch-filter-caption').innerText(), /2\/60/);
  assert.equal(await page.locator('.cg-qz-dot').count(),30);
  await assertSoundPage(page);
});

scenario('COA worked problems are a real tab with every step and final answer already open', async ({page, open}) => {
  await open('subject.html?id=computer-architecture');
  await page.locator('.choice-grid [data-kn-tab="problems"]').click();
  await page.locator('#coa-workbook .cw-case').first().waitFor();
  assert.equal(await page.locator('#coa-workbook .cw-section').count(),7);
  assert.equal(await page.locator('#coa-workbook .cw-case').count(),36);
  assert.equal(await page.locator('#coa-workbook .cw-steps details, #coa-workbook [data-cover-steps]').count(),0);
  assert.equal(await page.locator('#coa-workbook .cw-case .cw-result:visible').count(),36);
  assert.equal(await page.locator('#coa-workbook [data-chapter="1"]').count(),0);
  await page.locator('#ws-problem-jump').selectOption('p-jan25-cache');
  assert.match(await page.locator('#p-jan25-cache .cw-answer').innerText(),/inconsistent/i);
  assert.equal(await page.locator('#p-sheet-38 .cw-steps > li').count(),6);
  assert.equal(await page.locator('#p-sheet-39 .cw-time').count(),2);
  const active = page.locator('.course-tabs [aria-current="page"]');
  assert.equal(await active.getAttribute('data-kn-tab'),'problems');
  await assertSoundPage(page);
}, {phone:true,theme:'reading'});

scenario('COA Figure 14.3 appears inside the register comparison with a real explanation and source', async ({page,open}) => {
  await open('study/arch/lesson.html?lecture=6#processor-registers');
  const fig=page.locator('#processor-registers .arch-term-card [data-figure-number="14.3"]').first();
  await fig.waitFor();
  assert.match(await fig.locator('.coa-figure-reading').innerText(),/8086/);
  assert.match(await fig.locator('.coa-figure-reading').innerText(),/DL/);
  await fig.locator('[data-view-figure]').first().click();
  assert.match(await page.locator('.coa-figure-dialog[open]').innerText(),/MC68000/);
  await page.keyboard.press('Escape');
  assert.equal(await page.locator('.arch-body > :last-child').getAttribute('id'),'chapter-quiz');
  await open('study/arch/quiz.html?chapter=5&set=doctor&q=c5-dr-8');
  assert.ok(await page.locator('[data-figure-number="5.3"]').isVisible());
  await assertSoundPage(page);
});

scenario('comparison definitions stack independently and floating-point cases explain the rules before the solution', async ({page,open}) => {
  await open('study/arch/lesson.html?lecture=3#memory-basics');
  const rows = page.locator('#memory-basics .rd-compare-item');
  await rows.first().waitFor();
  const positions = await rows.evaluateAll(nodes => nodes.slice(0,3).map(n => ({title:n.querySelector('h5').textContent,y:n.getBoundingClientRect().top})));
  assert.match(positions[0].title,/Sequential access/);
  assert.match(positions[1].title,/Direct access/);
  assert.match(positions[2].title,/Random access/);
  assert.ok(positions[0].y < positions[1].y && positions[1].y < positions[2].y);
  await open('study/arch/lesson.html?lecture=8#fp-ieee');
  await page.locator('#fp-ieee .rd-term').first().waitFor();
  assert.equal(await page.locator('.arch-body > :last-child').getAttribute('id'),'chapter-quiz');
  await open('subject.html?id=computer-architecture&tab=problems#p-fp-decode-finals');
  const problem = page.locator('#p-fp-decode-finals');
  await problem.locator('.ws-result').waitFor();
  assert.equal(await problem.locator('.ws-method li').count(),2);
  assert.equal(await problem.locator('.ws-run[data-case-number]').count(),2);
  assert.ok(await problem.locator('.ws-question').evaluate(section => section.nextElementSibling.classList.contains('ws-method')));
  await assertSoundPage(page);
}, {phone:true,theme:'reading'});

scenario('the professor-only shelf uses the original wording and pairs every concept with its English answer', async ({page,open})=>{
  await open('subject.html?id=computer-architecture&tab=quizzes');
  await page.locator('.quiz-route[href*="view=professor"]').click();
  await page.locator('#dr-1-4 .ds-concept').first().waitFor();
  assert.equal(await page.locator('.ds-question').count(),61);
  assert.equal(await page.locator('#dr-1-4 .ds-concept').count(),4);
  assert.equal(await page.locator('#dr-10-8 .ds-concept').count(),4);
  assert.match(await page.locator('#dr-3-8 .ws-original').innerText(), /Consider a hypothetical machine/);
  assert.match(await page.locator('#dr-Comment-Q1 .cw-answer').innerText(),/10000010/);
  await assertSoundPage(page);
},{phone:true});
