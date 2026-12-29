const assert = require('node:assert/strict');
const {assertSoundPage, scenario, useMode} = require('../support/browser.cjs');

const passes = page => page.locator('.study-pass');
const profileButton = page => page.locator('#topbar [data-action="profile"]');
const currentLink = page => page.locator('#topbar [aria-current="page"]').innerText();
const profile = async page => (await profileButton(page).getAttribute('aria-label')).split(' — ')[0];
const isFocused = locator => locator.evaluate(element => element === document.activeElement);

scenario('each course has a pass that names its lectures and opens it', async ({page, open}) => {
  await open('index.html');
  assert.equal(await passes(page).count(), 6);
  for (const pass of await passes(page).all()) {
    const id = await pass.getAttribute('data-index-subject');
    assert.equal(await pass.getAttribute('href'), `subject.html?id=${id}&tab=files`);
    const lectures = await page.evaluate(course => window.COURSES_DATA
      .find(item => item.id === course).lectures.filter(({chapter}) => chapter !== 'Textbook').length, id);
    assert.match(await pass.locator('.pass-info').innerText(), new RegExp(`^${lectures} محاضر`), id);
  }
});

scenario('the back button returns to the pass that was opened', async ({page, open}) => {
  await open('index.html');
  await page.locator('#topbar [data-nav="courses"]').click();
  const place = await page.evaluate(() => window.scrollY);
  assert.ok(place > 100);
  await page.locator('[data-index-subject="computer-graphics"]').click();
  assert.equal(await page.locator('h1').innerText(), 'Computer Graphics');
  assert.match(page.url(), /\/subject\.html\?id=computer-graphics&tab=files$/);
  await page.goBack();
  assert.equal(await passes(page).count(), 6);
  assert.ok(Math.abs(await page.evaluate(() => window.scrollY) - place) < 2);
});

scenario('the links of the bar move through the page, and the bar marks where the student is', async ({page, open}) => {
  await open('index.html');
  assert.equal(await currentLink(page), 'الرئيسية');
  await page.locator('.go-courses').click();
  await page.waitForFunction(() => document.querySelector('#topbar [aria-current="page"]').dataset.nav === 'courses');
  await page.locator('#topbar [data-nav="schedule"]').click();
  assert.equal(await currentLink(page), 'الجدول');
  assert.equal(await page.locator('h1').innerText(), 'مواعيد الأسبوع');
  await page.locator('#topbar [data-nav="home"]').click();
  assert.equal(await currentLink(page), 'الرئيسية');
  assert.equal(await page.evaluate(() => window.scrollY), 0);
});

scenario('the picks show the first entries of a tab, and lead to the whole tab', async ({page, open, site}) => {
  await open('index.html');
  const choices = page.locator('[data-pick]');
  assert.equal(await choices.count(), 3);
  for (const [index, tab] of ['files', 'interactive', 'quizzes'].entries()) {
    await choices.nth(index).click();
    assert.equal(await choices.nth(index).getAttribute('aria-pressed'), 'true');
    assert.equal(await page.locator('[data-pick][aria-pressed="true"]').count(), 1);
    assert.equal(await isFocused(choices.nth(index)), true);
    const links = await page.locator('#pick-list .pick-link').evaluateAll(list => list.map(link => link.href));
    assert.equal(links.length, 3, tab);
    for (const href of links.filter(address => address.startsWith(site))) {
      assert.equal((await page.request.get(href)).status(), 200, href);
    }
    assert.match(await page.locator('.pick-source a').getAttribute('href'), new RegExp(`&tab=${tab}$`));
  }
  await page.locator('.pick-source a').click();
  assert.equal(await page.locator('[data-kn-tab][aria-current="page"]').getAttribute('data-kn-tab'), 'quizzes');
});

scenario('the group and the section are chosen in a window, and every open tab follows', async ({page, open, newPage}) => {
  await open('index.html');
  assert.equal(await profile(page), 'مجموعة B1، سكشن 1');
  const otherTab = await newPage();
  await open('index.html#schedule', otherTab);

  await profileButton(page).click();
  const dialog = page.locator('#modal');
  await dialog.locator('label', {hasText: 'B3'}).click();
  assert.equal(await dialog.locator('[name="section"]').count(), 4);
  await dialog.locator('.sections label', {hasText: '10'}).click();
  await dialog.locator('button[type="submit"]').click();
  await dialog.waitFor({state: 'hidden'});
  assert.equal(await profile(page), 'مجموعة B3، سكشن 10');
  assert.match(await otherTab.locator('.week-label p').innerText(), /B3 · سكشن 10$/);

  await page.reload();
  assert.equal(await profile(page), 'مجموعة B3، سكشن 10');
});

scenario('a window holds the keyboard until it closes, then gives it back', async ({page, open}) => {
  await open('index.html');
  const dialog = page.locator('#modal');
  await profileButton(page).press('Enter');
  await dialog.waitFor({state: 'visible'});
  for (const key of ['Shift+Tab', 'Tab', 'Tab', 'Tab']) {
    await page.keyboard.press(key);
    const isBehind = await page.evaluate(() => document.activeElement !== document.body && !document.querySelector('#modal').contains(document.activeElement));
    assert.equal(isBehind, false, `${key} reached the page behind the window`);
  }
  await page.keyboard.press('Escape');
  await dialog.waitFor({state: 'hidden'});
  assert.equal(await isFocused(profileButton(page)), true);
});

scenario('one button steps through the display modes, and the choice is remembered', async ({page, open}) => {
  await open('index.html');
  const shown = () => page.evaluate(() => document.documentElement.dataset.theme);
  const button = page.locator('#topbar [data-next-mode]');
  assert.equal(await shown(), 'light');
  for (const mode of ['dark', 'reading']) {
    await button.click();
    assert.equal(await shown(), mode);
    assert.match(await page.locator('.notebook-art img').getAttribute('src'), new RegExp(`notebook-${mode}\\.svg$`));
  }
  await open('subject.html?id=data-structure');
  assert.equal(await shown(), 'reading');
});

scenario('everything still works when the browser refuses to save', async ({page, open, context}) => {
  await context.addInitScript(() => {
    window.Storage.prototype.setItem = () => {
      throw new Error('Quota');
    };
  });
  await assertUsableWithoutSaving({page, open});
});

scenario('everything still works when the browser has no storage at all', async ({page, open, context}) => {
  await context.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', {
      get() {
        throw new DOMException('Blocked', 'SecurityError');
      }
    });
  });
  await assertUsableWithoutSaving({page, open});
});

async function assertUsableWithoutSaving({page, open}) {
  await open('index.html');
  await useMode(page, 'dark');
  await profileButton(page).click();
  await page.locator('#modal label', {hasText: 'B2'}).click();
  await page.locator('#modal button[type="submit"]').click();
  assert.equal(await profile(page), 'مجموعة B2، سكشن 5');
  assert.match(await page.locator('#snack').innerText(), /مساحة التخزين غير متاحة/);
  await page.locator('[data-index-subject="operating-system"]').click();
  assert.equal(await page.locator('.kn-entry').count(), 5);
}

for (const theme of ['light', 'dark', 'reading']) {
  for (const phone of [false, true]) {
    scenario(`the pages of the portal fit a ${phone ? 'phone' : 'computer'} in the ${theme} mode`, async ({page, open}) => {
      for (const section of ['home', 'study', 'schedule']) {
        await open(`index.html#${section}`);
        await assertSoundPage(page, section);
        // The home page keeps the whole screen; the other pages have a bar at the bottom of a phone.
        assert.equal(await page.locator('#dock').isVisible(), phone && section !== 'home', section);
      }
    }, {theme, phone});
  }
}
