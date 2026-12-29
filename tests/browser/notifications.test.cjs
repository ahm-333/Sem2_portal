const assert = require('node:assert/strict');
const {assertSoundPage, scenario} = require('../support/browser.cjs');

const openNews = page => page.locator('#credit [data-action="notifications"]').click();
const news = page => page.locator('#power-panel-notifications [data-notif-id]');
const unread = page => news(page).locator('.is-new');

// The number of unread additions is written beside their button in the student's own window.
async function unreadCount(page) {
  await page.locator('[data-action="profile"]').first().click();
  const count = await page.locator('#modal [data-notif-unread-badge]').textContent();
  await page.keyboard.press('Escape');
  return Number(count);
}

scenario('the additions count what the student has not read, and each one opens', async ({page, open, site}) => {
  await open('index.html');
  const total = await unreadCount(page);
  assert.ok(total > 0);
  await openNews(page);
  assert.equal(await news(page).count(), total);
  for (const href of await news(page).locator('a').evaluateAll(list => list.map(link => link.href))) {
    assert.ok(href.startsWith(site), href);
    assert.equal((await page.request.get(href)).status(), 200, href);
  }
  await assertSoundPage(page);

  await news(page).first().locator('a').click();
  await open('index.html');
  assert.equal(await unreadCount(page), total - 1);
  await openNews(page);
  assert.equal(await unread(page).count(), total - 1);
  await page.locator('#mark-all-notifs-read').click();
  assert.equal(await unread(page).count(), 0);
  await page.keyboard.press('Escape');
  assert.equal(await unreadCount(page), 0);
});

scenario('a course shows its own additions, or those of all courses', async ({page, open}) => {
  await open('subject.html?id=report-writing');
  await page.locator('[data-action="switch-course"]').click();
  await page.locator('#modal [data-action="profile"]').click();
  await page.locator('#modal [data-action="notifications"]').click();
  const total = await news(page).count();
  await page.locator('[data-notif-scope="course"]').click();
  const own = await news(page).count();
  assert.ok(own > 0 && own < total);
  await page.locator('[data-notif-scope="all"]').click();
  assert.equal(await news(page).count(), total);
});

scenario('additions read in one tab are read in the others', async ({page, open, newPage}) => {
  await open('index.html');
  const other = await newPage();
  await open('index.html', other);
  await openNews(other);
  await openNews(page);
  assert.ok(await unread(other).count() > 0);
  await page.locator('#mark-all-notifs-read').click();
  await other.waitForFunction(() => !document.querySelector('[data-notif-id] .is-new'));
});

scenario('an archived addition is neither shown nor counted', async ({page, open}) => {
  await open('index.html');
  const wanted = await page.evaluate(() => window.PORTAL_NOTIFICATIONS.filter(({isArchived}) => !isArchived).map(({id}) => id));
  assert.ok(wanted.length < await page.evaluate(() => window.PORTAL_NOTIFICATIONS.length));
  assert.equal(await unreadCount(page), wanted.length);
  await openNews(page);
  assert.deepEqual(await news(page).evaluateAll(list => list.map(({dataset}) => dataset.notifId)), wanted);
});

scenario('an addition with an unsafe address shows its text and no link', async ({page, open, context}) => {
  const addresses = ['javascript:alert(1)', 'data:text/html,<script>alert(1)</script>', 'vbscript:msgbox(1)', '#'];
  const unsafe = addresses.map((url, index) => ({
    id: `unsafe-${index}`, dateLabel: 'اليوم', courseName: 'مادة', typeLabel: 'خبر', title: '<img src=x onerror=alert(1)>', desc: '', url
  }));
  await context.route('**/js/data/notifications.js', route => route.fulfill({
    contentType: 'text/javascript',
    body: `window.PORTAL_NOTIFICATIONS = ${JSON.stringify(unsafe)};`
  }));
  await open('index.html');
  await openNews(page);
  assert.equal(await news(page).count(), addresses.length);
  assert.equal(await news(page).locator('a[href], img').count(), 0);
  assert.match(await news(page).first().innerText(), /<img src=x onerror=alert\(1\)>/);
});
