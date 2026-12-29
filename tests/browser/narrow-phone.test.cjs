const {assertSoundPage, scenario} = require('../support/browser.cjs');
const {portal} = require('../support/portal.cjs');

const {window, load} = portal();
load('js/data/study-modules.js');

const ADDRESSES = [
  ...['home', 'study', 'schedule'].map(section => `index.html#${section}`),
  ...window.COURSES_DATA.map(course => `subject.html?id=${course.id}`),
  ...['interactive', 'quizzes', 'summaries', 'videos', 'lab'].map(tab => `subject.html?id=computer-graphics&tab=${tab}`),
  ...window.PortalStudyModules.map(lesson => lesson.url),
  ...['arch', 'cg', 'db', 'ds'].map(course => `study/${course}/index.html`),
  ...['line', 'circle', 'transform-2d', 'transform-3d'].map(guide => `study/cg/${guide}-mastery.html`),
  ...['chapter-1', 'chapter-2', 'chapter-3'].map(page => `study/cg/${page}.html`),
  ...['lecture-1', 'lecture-2', 'lecture-3', 'lecture-4', 'lecture-7', 'question-bank'].map(page => `study/ds/${page}.html`),
  ...['rules', 'cards', 'questions'].map(tab => `study/rw/lesson.html?lecture=2&tab=${tab}`), 'study/rw/lesson.html?lecture=exam',
  'study/rw/lesson.html?lecture=doctor', 'subject.html?id=report-writing&tab=quizzes',
  'study/cg/quiz.html?chapter=1', 'study/ds/quiz.html?exam=final-2025', 'study/cg/summary.html?lecture=2', 'study/ds/codes.html?lecture=3'
];

scenario('every page of the site fits the narrowest phone', async ({page, open}) => {
  for (const address of ADDRESSES) {
    await open(address);
    await page.waitForTimeout(120);
    await assertSoundPage(page, address);
  }
}, {phone: true, viewport: {width: 320, height: 640}});

scenario('the windows of the portal fit the narrowest phone', async ({page, open}) => {
  await open('subject.html?id=computer-graphics&tab=quizzes');
  for (const action of ['switch-course', 'course-tools', 'staff', 'guide', 'expected', 'midterm', 'finder', 'profile', 'notifications', 'timer']) {
    await page.evaluate(name => {
      // The windows open each other; here each one opens by itself.
      const button = document.createElement('button');
      button.dataset.action = name;
      document.body.append(button);
      button.click();
      button.remove();
    }, action);
    await page.locator('#modal').waitFor({state: 'visible'});
    await assertSoundPage(page, action);
    const inside = await page.locator('#modal').evaluate(element => element.scrollWidth <= element.clientWidth + 1);
    if (!inside) throw new Error(`the window "${action}" scrolls sideways`);
    await page.keyboard.press('Escape');
  }
}, {phone: true, viewport: {width: 320, height: 640}});
