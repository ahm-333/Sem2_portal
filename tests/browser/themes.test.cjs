const assert = require('node:assert/strict');
const {auditActionContrast} = require('../support/contrast.cjs');
const {scenario, useMode} = require('../support/browser.cjs');

const shown = page => page.evaluate(() => document.documentElement.dataset.theme);
const waitForTheme = (page, theme) => page.waitForFunction(value => document.documentElement.dataset.theme === value, theme);

scenario('changing the mode changes every open tab, without losing the answer in it', async ({page, open, newPage}) => {
  await open('education-preview/os/index.html');
  const answer = page.locator('.question input[type="radio"]').first();
  await answer.check();

  const home = await newPage();
  await open('index.html', home);
  await useMode(home, 'dark');
  await waitForTheme(page, 'dark');
  assert.equal(await answer.isChecked(), true);

  await useMode(page, 'reading');
  await waitForTheme(home, 'reading');
});

scenario('a change that is not a known mode is ignored, and following another tab never writes back', async ({page, open}) => {
  await open('education-preview/os/index.html');
  const receive = (key, value) => page.evaluate(([name, text]) => {
    if (text === null) localStorage.removeItem(name);
    else localStorage.setItem(name, text);
    let writes = 0;
    const {setItem} = window.PortalStorage;
    window.PortalStorage.setItem = (...parts) => {
      writes++;
      return setItem(...parts);
    };
    window.dispatchEvent(new window.StorageEvent('storage', {key: name, newValue: text}));
    window.PortalStorage.setItem = setItem;
    return writes;
  }, [key, value]);

  for (const [key, value, theme] of [
    ['another_key', 'dark', 'light'],
    ['sem2_portal_theme', 'neon', 'light'],
    ['sem2_portal_theme', 'dark', 'dark'],
    ['sem2_portal_theme', null, 'light']
  ]) {
    assert.equal(await receive(key, value), 0);
    assert.equal(await shown(page), theme, `${key}=${value}`);
  }
});

scenario('going back to a page shows the mode chosen meanwhile', async ({page, open}) => {
  await open('study/ds/index.html');
  await open('study/cg/lesson.html?lecture=1');
  await useMode(page, 'reading');
  await page.goBack();
  await waitForTheme(page, 'reading');
  assert.match(await page.locator('[data-next-mode]').getAttribute('aria-label'), /^المظهر الحالي: القراءة/);
});

const STUDY_PAGES = [
  'education-preview/os/index.html', 'study/arch/index.html', 'study/arch/chapter-7.html', 'study/ds/index.html', 'study/ds/question-bank.html',
  'study/db/index.html', 'study/db/lesson.html?lecture=2', 'study/db/chapter-1.html', 'study/db/chapter-2.html', 'study/ds/lecture-1.html', 'study/ds/lecture-2.html',
  'study/cg/lesson.html?lecture=3', 'study/cg/quiz.html?chapter=1', 'study/cg/summary.html?lecture=1', 'study/cg/line-mastery.html', 'study/ds/codes.html?lecture=2',
  'study/rw/lesson.html?lecture=5', 'study/rw/lesson.html?lecture=5&tab=questions'
];

const PORTAL_PAGES = [
  'index.html', 'index.html#study', 'index.html#schedule',
  'subject.html?id=computer-graphics&tab=quizzes', 'subject.html?id=data-structure&tab=lab', 'subject.html?id=report-writing&tab=interactive'
];
// The audit reads plain backgrounds. The passes of the courses are drawn, and the logo and the icons over pictures are ornaments.
const isMeasured = ({kind, classes}) => kind === 'text' && classes !== 'study-pass';

for (const theme of ['light', 'dark', 'reading']) {
  scenario(`buttons and links are readable in the ${theme} mode`, async ({page, open}) => {
    for (const address of STUDY_PAGES) {
      await open(address);
      await page.waitForTimeout(300);
      assert.deepEqual(await page.evaluate(auditActionContrast), [], address);
    }
    for (const address of PORTAL_PAGES) {
      await open(address);
      assert.deepEqual((await page.evaluate(auditActionContrast)).filter(isMeasured), [], address);
    }
  }, {theme, phone: true, everyTab: true});
}
