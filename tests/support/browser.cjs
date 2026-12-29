/* Opens the site in a real browser. Every scenario is a new visitor, and fails on a script error or a missing file.
 *
 *   scenario('a card opens its course', async ({page, open}) => {
 *     await open('index.html');
 *     ...
 *   }, {theme: 'light', phone: true});
 *
 * Options: theme, saved (what the browser already remembers), phone (a small touch screen), allowErrors,
 * everyTab (each course shows all its tabs, also those that js/data/course-settings.js leaves out),
 * and any option of Playwright's newContext().
 * PORTAL_TEST_ENGINE is chromium (default), firefox or webkit; PORTAL_TEST_CHANNEL is an installed browser, such as msedge.
 * WebKit does not focus a button that is clicked: a test about focus opens its window with press('Enter').
 */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {after, before, test} = require('node:test');
const playwright = require('playwright');
const {createSiteServer} = require('../../tools/serve.cjs');
const {root} = require('./portal.cjs');

const engine = process.env.PORTAL_TEST_ENGINE || 'chromium';
const channel = process.env.PORTAL_TEST_CHANNEL;
const DESKTOP = {viewport: {width: 1440, height: 900}};
// Firefox has no mobile mode, so it only gets the size and the touch screen.
const PHONE = {viewport: {width: 390, height: 844}, hasTouch: true, ...(engine === 'firefox' ? {} : {isMobile: true})};
const TABS = ['files', 'interactive', 'videos', 'summaries', 'quizzes', 'lab'];
const FAILURES = path.join(root, 'test-results/browser');

let browser;
let server;
let site;

// Tests that need another folder than the sources, such as the packaged site, name it before the first scenario.
let served = root;
const serveFolder = folder => { served = folder; };

before(async () => {
  // Node starts this hook while the test file is still being read, before it had the chance to name its folder.
  await new Promise(setImmediate);
  server = createSiteServer(served);
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  site = `http://127.0.0.1:${server.address().port}`;
  browser = await playwright[engine].launch(channel ? {channel} : {});
});
after(async () => {
  await browser?.close();
  server?.closeAllConnections();
  await new Promise(resolve => (server ? server.close(resolve) : resolve()));
});

function watch(page, errors) {
  page.on('pageerror', error => errors.push(error.message));
  page.on('response', response => {
    if (response.url().startsWith(site) && response.status() >= 400) errors.push(`${response.status()} ${response.url().slice(site.length)}`);
  });
}

async function showEveryTab(context) {
  await context.route('**/js/data/course-settings.js*', async route => {
    const response = await route.fetch();
    const body = `${await response.text()}\nfor (const settings of Object.values(window.COURSE_SETTINGS)) settings.tabs = ${JSON.stringify(TABS)};`;
    await route.fulfill({response, body});
  });
}

function scenario(name, run, {theme, saved = {}, phone = false, allowErrors = false, everyTab = false, ...contextOptions} = {}) {
  test(name, {timeout: 120_000}, async () => {
    const remembered = {...(theme ? {sem2_portal_theme: theme} : {}), ...saved};
    const context = await browser.newContext({
      ...(phone ? PHONE : DESKTOP),
      locale: 'ar-EG',
      timezoneId: 'Africa/Cairo',
      reducedMotion: 'reduce',
      storageState: {
        cookies: [],
        origins: [{
          origin: site,
          localStorage: Object.entries(remembered)
            .map(([key, value]) => ({name: key, value: typeof value === 'string' ? value : JSON.stringify(value)}))
        }]
      },
      ...contextOptions
    });
    context.setDefaultTimeout(10_000);
    // Drive, YouTube and other sites are never contacted.
    await context.route(url => url.origin !== site && url.protocol.startsWith('http'), route => route.abort());
    if (everyTab) await showEveryTab(context);

    const errors = [];
    const newPage = async () => {
      const page = await context.newPage();
      watch(page, errors);
      return page;
    };
    const page = await newPage();
    const open = (address, target = page) => target.goto(`${site}/${address}`, {waitUntil: 'load'});
    const savedValue = key => page.evaluate(name => JSON.parse(localStorage.getItem(name)), key);
    try {
      await run({page, open, context, errors, newPage, savedValue, site, engineName: engine});
      if (!allowErrors) assert.deepEqual(errors, []);
    } catch (error) {
      fs.mkdirSync(FAILURES, {recursive: true});
      const file = path.join(FAILURES, `${name.replace(/[^\p{L}\p{N}]+/gu, '-').slice(0, 80)}.png`);
      await page.screenshot({path: file}).catch(() => {});
      error.message += `\nScreenshot: ${file}${errors.length ? `\nPage errors: ${errors.join(' | ')}` : ''}`;
      throw error;
    } finally {
      await context.close();
    }
  });
}

// What no page may break: sideways scrolling, icons left as empty tags, and pictures that did not load.
async function assertSoundPage(page, label) {
  const problems = await page.evaluate(() => {
    const isVisible = element => element.getClientRects().length > 0;
    const found = [];
    const {scrollWidth, clientWidth} = document.documentElement;
    if (scrollWidth > clientWidth + 1) found.push(`the page is ${scrollWidth - clientWidth}px too wide`);
    for (const icon of document.querySelectorAll('i[data-lucide]')) found.push(`icon not drawn: ${icon.dataset.lucide}`);
    for (const image of document.images) {
      if (isVisible(image) && image.complete && !image.naturalWidth) found.push(`picture not loaded: ${image.getAttribute('src')}`);
    }
    return found;
  });
  assert.deepEqual(problems, [], label);
}

// Every page has one button that steps through the display modes.
async function useMode(page, wanted) {
  const shown = () => page.locator('html').getAttribute('data-theme');
  for (let step = 0; step < 3 && await shown() !== wanted; step += 1) await page.locator('[data-next-mode]:visible').first().click();
  assert.equal(await shown(), wanted);
}

module.exports = {scenario, assertSoundPage, serveFolder, useMode};
