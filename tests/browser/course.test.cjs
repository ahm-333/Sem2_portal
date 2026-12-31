const assert = require('node:assert/strict');
const {assertSoundPage, scenario} = require('../support/browser.cjs');

// What js/data/course-settings.js chose for each course, and what the course has when every tab is turned on.
const TABS = {
  'computer-architecture': ['files', 'interactive', 'videos', 'summaries', 'problems', 'quizzes'],
  'computer-graphics': ['files', 'interactive', 'videos', 'summaries', 'quizzes'],
  'data-structure': ['files', 'interactive', 'videos', 'quizzes'],
  'database-systems': ['files'],
  'operating-system': ['files'],
  'report-writing': ['files', 'interactive', 'quizzes']
};
const EVERY_TAB = {
  'computer-architecture': ['files', 'interactive', 'videos', 'summaries', 'quizzes', 'lab'],
  'computer-graphics': ['files', 'interactive', 'videos', 'summaries', 'quizzes', 'lab'],
  'data-structure': ['files', 'interactive', 'videos', 'summaries', 'quizzes', 'lab'],
  'database-systems': ['files', 'interactive', 'videos', 'summaries', 'lab'],
  'operating-system': ['files', 'interactive', 'videos', 'summaries', 'lab'],
  'report-writing': ['files', 'interactive', 'videos', 'summaries', 'quizzes']
};
const SCREENS = [
  ...Object.entries(TABS).flatMap(([id, tabs]) => tabs.map(tab => `id=${id}&tab=${tab}`)),
  'id=computer-graphics&tab=interactive&mode=slides',
  'id=computer-graphics&tab=interactive&mode=problems',
  'id=computer-graphics&tab=quizzes&view=exams',
  'id=data-structure&tab=interactive&mode=codes',
  'id=data-structure&tab=quizzes&view=quizzes'
];
const HIDDEN_SCREENS = Object.entries(EVERY_TAB).flatMap(([id, tabs]) => tabs.filter(tab => !TABS[id].includes(tab)).map(tab => `id=${id}&tab=${tab}`));

const cards = page => page.locator('.kn-entry:not([hidden])');
const card = (page, number) => cards(page).nth(number);
const openTab = page => page.locator('[data-kn-tab][aria-current="page"]').getAttribute('data-kn-tab');
const percent = page => page.locator('.kn-progress-label bdi').innerText();
const isFocused = locator => locator.evaluate(element => element === document.activeElement);

for (const everyTab of [false, true]) {
  scenario(`each course opens on its section chooser, with ${everyTab ? 'every tab that it has something for' : 'the tabs that were chosen for it'}`, async ({page, open}) => {
    for (const [id, tabs] of Object.entries(everyTab ? EVERY_TAB : TABS)) {
      await open(`subject.html?id=${id}`);
      assert.deepEqual(await page.locator('[data-kn-tab]').evaluateAll(list => list.map(tab => tab.dataset.knTab)), tabs, id);
      await page.locator('.section-choice[data-kn-tab="files"]').click();
      const lectures = await page.evaluate(course => window.COURSES_DATA
        .find(item => item.id === course).lectures.filter(({chapter}) => chapter !== 'Textbook').map(({title}) => title), id);
      assert.deepEqual(await page.locator('.entry-fold').evaluateAll(list => list.map(button => button.title)), lectures, id);
    }
  }, {everyTab});
}

async function assertScreensFit(screens, {page, open}) {
  for (const screen of screens) {
    await open(`subject.html?${screen}`);
    if (await page.locator('.quiz-route-grid,.quiz-routes,#coa-workbook').count()) {
      if (await page.locator('#coa-workbook').count()) await page.locator('.cw-case').first().waitFor();
      for (const width of [390,1440]) {
        await page.setViewportSize({width,height:900});
        await assertSoundPage(page,screen);
      }
      continue;
    }
    assert.ok(await cards(page).count() > 0 || await page.locator('#nothing').isVisible(), screen);
    for (const width of [390, 1440]) {
      await page.setViewportSize({width, height: 900});
      for (const arrangement of ['list', 'grid']) {
        await page.locator(`[data-arrange="${arrangement}"]`).click();
        await assertSoundPage(page, `${screen} as a ${arrangement} at ${width}px`);
      }
    }
  }
}
scenario('every tab fits a phone and a computer, as a list and as a grid', tools => assertScreensFit(SCREENS, tools));
scenario('the tabs that are turned off would fit too', tools => assertScreensFit(HIDDEN_SCREENS, tools), {everyTab: true});

async function assertLinksOpen(screens, {page, open, site}) {
  const links = new Map();
  for (const screen of screens) {
    await open(`subject.html?${screen}`);
    const allSections = page.locator('[data-action="all-sections"]').first();
    if (await allSections.count()) await allSections.click();
    for (const href of await page.locator('a[href]').evaluateAll(list => list.map(link => link.href))) links.set(href, screen);
  }
  const local = [...links.keys()].filter(href => href.startsWith(site)).map(href => href.replace(/#.*/, ''));
  for (const href of new Set(local)) {
    const response = await page.request.get(href);
    assert.equal(response.status(), 200, `${href} on ${links.get(href)}`);
  }
  assert.ok(local.length > 50);
  for (const href of links.keys()) assert.match(href, /^https?:/, links.get(href));
}
scenario('every link of every tab opens a page of the site or a provider', tools => assertLinksOpen(SCREENS, tools));
scenario('every link of the tabs that are turned off opens too', tools => assertLinksOpen(HIDDEN_SCREENS, tools), {everyTab: true});

scenario('one card is open at a time, beside its own row, and Escape closes it', async ({page, open}) => {
  await open('subject.html?id=computer-graphics&tab=interactive');
  for (const arrangement of ['list', 'grid']) {
    await page.locator(`[data-arrange="${arrangement}"]`).click();
    for (const number of [0, 1, 4]) {
      const fold = card(page, number).locator('.entry-fold');
      await fold.press('Enter');
      const tools = page.locator('.entry-more:visible');
      assert.equal(await tools.count(), 1);
      assert.equal(await tools.getAttribute('id'), await fold.getAttribute('aria-controls'));
      const [cardBox, toolsBox] = [await card(page, number).boundingBox(), await tools.boundingBox()];
      assert.ok(toolsBox.y >= cardBox.y && toolsBox.y < cardBox.y + cardBox.height + 60, `${arrangement}, card ${number}`);
    }
    await page.keyboard.press('Escape');
    assert.equal(await page.locator('.entry-more:visible').count(), 0);
    assert.equal(await isFocused(card(page, 4).locator('.entry-fold')), true);
  }
  await page.reload();
  assert.equal(await page.locator('#materials').getAttribute('data-arrangement'), 'grid', 'the arrangement is remembered');
});

scenario('search and the kinds of a tab narrow the cards, and "show all" brings them back', async ({page, open}) => {
  await open('subject.html?id=computer-graphics&tab=quizzes');
  assert.equal(await page.locator('.quiz-route').count(),2);
  await page.locator('.quiz-route').last().click();
  const exams = await cards(page).count();
  assert.ok(exams >= 13);
  await page.locator('[data-exam-kind="final"]').click();
  const finals = await cards(page).count();
  assert.ok(finals > 0 && finals < exams);
  await page.locator('#library-query').fill('2024');
  assert.equal(await cards(page).count(), 1);
  assert.match(await card(page, 0).innerText(), /2024/);
  await page.locator('#library-query').fill('مفيش كده');
  assert.equal(await cards(page).count(), 0);
  await page.locator('#nothing a').click();
  assert.equal(await page.locator('.quiz-route').count(), 2);
  await page.locator('.quiz-route').last().click();
  assert.equal(await cards(page).count(), exams);
  assert.equal(await page.locator('#library-query').inputValue(), '');
  assert.match(await page.locator('#resource-count').textContent(), new RegExp(`${exams}$`));
});

scenario('marking every lecture reaches 100%, and a mark can be removed', async ({page, open}) => {
  await open('subject.html?id=report-writing');
  const total = await cards(page).count();
  for (let number = 0; number < total; number += 1) {
    await card(page, number).locator('.entry-fold').click();
    await page.locator('[data-complete]:visible').press('Enter');
    const marked = page.locator('[data-complete][aria-pressed="true"]:visible');
    await marked.waitFor();
    assert.equal(await isFocused(marked), true);
  }
  assert.equal(await percent(page), '100%');
  await open('index.html');
  assert.equal(await page.locator('[data-index-subject="report-writing"] .pass-info').innerText(), '100% مكتمل');

  await open('subject.html?id=report-writing');
  assert.equal(await page.locator('.kn-entry.complete').count(), total);
  await card(page, 0).locator('.entry-fold').click();
  await page.locator('[data-complete]:visible').click();
  await page.locator('[data-complete][aria-pressed="false"]:visible').waitFor();
  assert.equal(await percent(page), `${Math.round(((total - 1) / total) * 100)}%`);
});

scenario('a mark made in another tab appears here too', async ({page, open, newPage}) => {
  await open('subject.html?id=report-writing');
  const otherTab = await newPage();
  await open('subject.html?id=report-writing', otherTab);
  await card(otherTab, 2).locator('.entry-fold').click();
  await otherTab.locator('[data-complete]:visible').click();
  await page.locator('.kn-entry.complete[data-entry="2"]').waitFor();
  assert.notEqual(await percent(page), '0%');
});

scenario('a course that does not exist explains itself and leads back', async ({page, open}) => {
  await open('subject.html?id=not-a-course');
  assert.match(await page.locator('#snack').innerText(), /المادة غير متاحة/);
  assert.equal(await page.locator('.study-pass').count(), 6);
  assert.equal(await page.locator('[data-kn-tab]').count(), 0);
});

scenario('the first pages of a lecture open in a window that the arrow keys turn', async ({page, open}) => {
  await open('subject.html?id=computer-architecture');
  const button = card(page, 0).locator('.kn-primary');
  await button.press('Enter');
  const picture = page.locator('.lightbox-photo img');
  await picture.waitFor();
  assert.match(await picture.getAttribute('src'), /Arch_Ch01_Book\/page-1\.webp$/);
  await page.keyboard.press('ArrowLeft');
  await page.keyboard.press('ArrowLeft');
  assert.match(await picture.getAttribute('src'), /page-3\.webp$/);
  assert.equal(await page.locator('[data-turn-page="1"]').isDisabled(), true);
  await page.locator('[data-turn-page="-1"]').click();
  assert.match(await page.locator('.lightbox-paging span').innerText(), /^صفحة 2 من \d+$/);
  assert.match(await page.locator('.lightbox-tools a').getAttribute('href'), /\/materials\/arch\/Arch_Ch01_Book\.pdf$/);
  await assertSoundPage(page);
  await page.keyboard.press('Escape');
  await page.locator('#modal').waitFor({state: 'hidden'});
  assert.equal(await isFocused(button), true);
});

scenario('a section file opens in the viewer of its provider, and stops when the window closes', async ({page, open}) => {
  await open('subject.html?id=computer-graphics&tab=lab');
  const button = page.locator('.kn-entry[data-kind="section"] .kn-primary[data-open="file"]').first();
  await button.press('Enter');
  const viewer = page.locator('#preview-window');
  await viewer.waitFor({state: 'visible'});
  assert.match(await viewer.locator('iframe').getAttribute('src'), /^https:\/\/drive\.google\.com\/file\/d\/[\w-]+\/preview/);
  assert.match(await viewer.locator('.is-download').getAttribute('href'), /^https:\/\/drive\.google\.com\//);
  await page.keyboard.press('Escape');
  await viewer.locator('iframe').waitFor({state: 'detached'});
  assert.equal(await isFocused(button), true);
}, {everyTab: true});

scenario('a video opens in the player of its provider', async ({page, open}) => {
  await open('subject.html?id=computer-graphics&tab=videos');
  await card(page, 0).locator('.kn-primary').click();
  const player = page.locator('#preview-window');
  await player.waitFor({state: 'visible'});
  assert.match(await player.locator('iframe').getAttribute('src'), /^https:\/\/(?:www\.youtube(?:-nocookie)?\.com\/embed|drive\.google\.com\/file)\//);
  await player.locator('[data-close-preview]').click();
  assert.equal(await player.isVisible(), false);
});

scenario('a phone opens a file or a video itself instead of a small window', async ({page, open}) => {
  await page.addInitScript(() => {
    window.open = address => { window.opened = address; };
  });
  await open('subject.html?id=computer-graphics&tab=lab');
  await page.locator('.kn-primary[data-open="file"]').first().click();
  assert.match(await page.evaluate(() => window.opened), /^https:\/\/drive\.google\.com\//);
  assert.equal(await page.locator('#preview-window').isVisible(), false);
}, {everyTab: true, phone: true, userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Version/18.0 Mobile/15E148 Safari/604.1'});

scenario('the details of a lecture lead to its file, its explanation and its mark', async ({page, open}) => {
  await open('subject.html?id=computer-graphics');
  await card(page, 0).locator('.entry-fold').click();
  await page.locator('.more-info:visible').click();
  const details = page.locator('.resource-detail');
  assert.match(await details.locator('.btn.primary').getAttribute('href'), /\.pdf$/);
  assert.match(await details.locator('a', {hasText: 'الشرح التفاعلي'}).getAttribute('href'), /study\/cg\/lesson\.html\?lecture=1$/);
  await details.locator('[data-complete]').click();
  assert.equal(await details.locator('[data-complete]').getAttribute('aria-pressed'), 'true');
  await page.keyboard.press('Escape');
  assert.equal(await page.locator('.kn-entry.complete').count(), 1);
});

scenario('what belongs to a lecture is one click away from it', async ({page, open}) => {
  await open('subject.html?id=data-structure');
  await page.locator('.entry-fold[title*="Linked"]').first().click();
  const linked = page.locator('.kn-linked:visible');
  assert.match(await linked.locator('.kn-lesson').getAttribute('href'), /study\/ds\/lesson\.html\?lecture=2$/);
  assert.match(await linked.locator('.kn-quiz').getAttribute('href'), /study\/ds\/quiz\.html\?chapter=2$/);
  await linked.locator('button.kn-video').click();
  assert.ok(await page.locator('#modal .related-choice').count() > 1);
});

scenario('another section shows its own files, and all sections show every file', async ({page, open}) => {
  await open('subject.html?id=computer-graphics&tab=lab');
  const own = await cards(page).count();
  await page.locator('.kn-lab-switch').click();
  const all = await cards(page).count();
  assert.ok(all > own);
  assert.equal(await isFocused(page.locator('.kn-lab-switch')), true);
  await page.locator('.kn-lab-switch').click();
  assert.equal(await cards(page).count(), own);
}, {everyTab: true});

scenario('the course is changed from its own name, and its window has the times and the progress', async ({page, open}) => {
  await open('subject.html?id=database-systems');
  await page.locator('[data-kn-staff]').click();
  assert.match(await page.locator('#modal').innerText(), /8:30 - 10:00[\s\S]*سكشن 1/);
  await page.keyboard.press('Escape');
  await page.locator('[data-kn-progress]').click();
  assert.match(await page.locator('#modal').innerText(), /المحاضرات المكتملة: 0 من \d+/);
  await page.keyboard.press('Escape');
  await page.locator('[data-action="switch-course"]').click();
  await page.locator('[data-choose="operating-system"]').click();
  assert.equal(await page.locator('h1').innerText(), 'Operating Systems');
  assert.equal(await page.locator('#modal').isVisible(), false);
});

scenario('the open tab stays in the address, and does not fill the history', async ({page, open}) => {
  await open('index.html');
  await page.locator('[data-index-subject="data-structure"]').click();
  await page.locator('[data-kn-tab="interactive"]').click();
  assert.equal(new URL(page.url()).searchParams.get('tab'), 'interactive');
  await page.reload();
  assert.equal(await openTab(page), 'interactive');
  await page.locator('[data-kn-tab="quizzes"]').click();
  await page.goBack();
  assert.match(page.url(), /\/index\.html$/);
  assert.equal(await page.locator('.study-pass').count(), 6);
});

const itemLink = (id, type, number, extra) => `subject.html?${new URLSearchParams({id, item: JSON.stringify([id, type, number]), ...extra})}`;

scenario('links shared before the present design still open the right place', async ({page, open}) => {
  for (const [address, tab] of [['track=lecture&kind=videos', 'videos'], ['tab=lectures', 'files'], ['tab=resources', 'summaries'], ['tab=unknown', 'files']]) {
    await open(`subject.html?id=computer-graphics&${address}`);
    assert.equal(await openTab(page), tab, address);
  }
  await open('index.html#schedule-section');
  assert.equal(await page.locator('h1').innerText(), 'مواعيد الأسبوع');

  await open(itemLink('data-structure', 'lecture', '7', {action: 'standalone-study'}));
  await page.waitForURL('**/study/ds/lesson.html?lecture=6');
  await open(itemLink('data-structure', 'lecture', '3', {action: 'driveViewUrl'}));
  assert.equal(await page.locator('.kn-entry.expanded').getAttribute('data-content-key'), '["data-structure","lecture","3"]');
  await open(itemLink('data-structure', 'lecture', '404', {}));
  assert.match(await page.locator('#snack').innerText(), /لم يعد متاح/);
});

scenario('links to the sections and to the lessons of every course open them once their tabs are on', async ({page, open}) => {
  await open('subject.html?id=computer-graphics&tab=sections');
  assert.equal(await openTab(page), 'lab');
  await open(itemLink('data-structure', 'section', '6', {}));
  assert.equal(await isFocused(page.locator(`[data-content-key='["data-structure","section","6"]'] .entry-fold`)), true);
  await open(itemLink('database-systems', 'lecture', '2', {action: 'standalone-study', slide: '4', tab: 'original'}));
  await page.waitForURL('**/study/db/lesson.html?lecture=2&slide=4&tab=original');
}, {everyTab: true});

scenario('a link to something that the course does not show opens its lectures', async ({page, open}) => {
  for (const address of [
    'subject.html?id=computer-graphics&tab=sections',
    'subject.html?id=operating-system&tab=interactive',
    itemLink('database-systems', 'lecture', '2', {action: 'standalone-study'}),
    itemLink('database-systems', 'lecture', '2', {action: 'internal-study'})
  ]) {
    await open(address);
    assert.equal(await openTab(page), 'files', address);
    assert.match(page.url(), /\/subject\.html\?/);
    assert.equal(await page.locator('dialog[open]').count(), 0, address);
  }
});

scenario('a course without lessons offers only its lectures, and the student marks them', async ({page, open}) => {
  await open('subject.html?id=database-systems');
  // The full quiz of this lecture would complete it, but the course does not show its lessons.
  const lecture = page.locator(`[data-content-key='["database-systems","lecture","2"]']`);
  await lecture.locator('.entry-fold').click();
  assert.equal(await lecture.locator('.kn-linked').count(), 0);
  await lecture.locator('[data-complete]').click();
  await page.locator('.kn-entry.complete').waitFor();
  assert.notEqual(await percent(page), '0%');
  await lecture.locator('.more-info').click();
  assert.equal(await page.locator('.resource-detail a', {hasText: 'الشرح'}).count(), 0);
  assert.equal(await page.locator('[data-inner-reader]').count(), 0);
  await page.keyboard.press('Escape');

  await page.locator('[data-action="switch-course"]').click();
  await page.locator('#modal [data-action="course-tools"]').click();
  assert.equal(await page.locator('#modal [data-action="midterm"]').count(), 0);
  await open('subject.html?id=data-structure');
  await page.locator('[data-action="switch-course"]').click();
  await page.locator('#modal [data-action="course-tools"]').click();
  assert.equal(await page.locator('#modal [data-action="midterm"]').count(), 1);
});

scenario('the study guide leads to the tab that each step names', async ({page, open}) => {
  await open('subject.html?id=computer-graphics&tab=interactive');
  const guide = page.locator('#modal');
  for (const way of [0, 1, 2]) {
    await page.locator('[data-action="guide"]').click();
    const choice = guide.locator('[data-guide-choice]').nth(way);
    if (!await choice.count()) break;
    await choice.click();
    for (const href of await guide.locator('ol a').evaluateAll(list => list.map(link => link.getAttribute('href')))) {
      const wanted = new URLSearchParams(href.split('?')[1]).get('tab');
      assert.ok(TABS['computer-graphics'].includes(wanted), href);
    }
    await page.keyboard.press('Escape');
  }
  await page.locator('[data-action="guide"]').click();
  await guide.locator('ol a').first().click();
  assert.equal(await guide.isVisible(), false);
  assert.ok(await cards(page).count() > 0);
});

scenario('a tab prints as a clean list of its files', async ({page, open}) => {
  await open('subject.html?id=data-structure');
  await page.emulateMedia({media: 'print'});
  assert.equal(await cards(page).count(), await page.evaluate(() => window.COURSES_DATA.find(({id}) => id === 'data-structure').lectures.length));
  assert.equal(await page.locator('h1').isVisible(), true);
  for (const selector of ['.kn-toolbar', '.reading-strip', '.kn-switch-here']) assert.equal(await page.locator(selector).isVisible(), false, selector);
});
