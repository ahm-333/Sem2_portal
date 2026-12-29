const assert = require('node:assert/strict');
const {scenario} = require('../support/browser.cjs');

const START = new Date('2026-12-28T10:00:00+02:00');
const MINUTE = 60_000;
const digits = page => page.locator('#clock-time').innerText();
const finished = page => page.locator('#timer-completed-sessions').innerText();
const startOrPause = page => page.locator('#study-timer-toggle-btn');
const preset = (page, minutes) => page.locator(`[data-timer-preset="${minutes}"]`);
const inTheBar = page => page.locator('#topbar [data-study-timer-readout]');

async function openTimer(page, open) {
  await open('index.html#study', page);
  await page.locator('#topbar [data-action="timer"]').click();
}

scenario('the study timer keeps counting on other pages, and remembers finished sessions', async ({page, open}) => {
  await page.clock.install({time: START});
  await openTimer(page, open);
  await preset(page, 5).click();
  await startOrPause(page).click();
  assert.equal(await preset(page, 25).isDisabled(), true, 'the length does not change while the timer runs');
  await page.clock.runFor(MINUTE);
  assert.equal(await digits(page), '04:00');
  await page.keyboard.press('Escape');
  await page.clock.runFor(1_000);
  assert.match(await inTheBar(page).innerText(), /^03:5\d$/);

  await open('subject.html?id=data-structure');
  await page.locator('[data-action="switch-course"]').click();
  await page.locator('#modal [data-action="timer"]').click();
  assert.match(await digits(page), /^03:5\d$/);
  await startOrPause(page).click();
  const paused = await digits(page);
  await page.clock.runFor(MINUTE / 2);
  assert.equal(await digits(page), paused);

  await startOrPause(page).click();
  await page.clock.runFor(5 * MINUTE);
  assert.equal(await digits(page), '00:00');
  assert.equal(await finished(page), '1');
  await page.locator('#study-timer-reset-btn').click();
  assert.equal(await digits(page), '05:00');
});

scenario('a session that two tabs show is counted once', async ({page, open, newPage}) => {
  await page.clock.install({time: START});
  await openTimer(page, open);
  await preset(page, 5).click();
  await startOrPause(page).click();
  const other = await newPage();
  await openTimer(other, open);
  await page.clock.runFor(5 * MINUTE + 1_000);
  await openTimer(page, open);
  assert.equal(await finished(page), '1');

  await startOrPause(page).click();
  await page.clock.runFor(5 * MINUTE + 1_000);
  assert.equal(await finished(page), '2');
});

scenario('pausing or starting over in one tab holds in the other', async ({page, open, newPage}) => {
  await page.clock.install({time: START});
  await openTimer(page, open);
  await preset(page, 5).click();
  await startOrPause(page).click();
  const other = await newPage();
  await openTimer(other, open);

  await startOrPause(page).click();
  const paused = await digits(page);
  await other.clock.runFor(6 * MINUTE);
  await openTimer(page, open);
  assert.equal(await digits(page), paused);
  assert.equal(await finished(page), '0');

  await preset(page, 45).click();
  await startOrPause(page).click();
  await other.clock.runFor(6 * MINUTE);
  await openTimer(page, open);
  assert.match(await digits(page), /^(?:38:5\d|39:00)$/);
  assert.equal(await finished(page), '0');
});

scenario('a damaged saved timer starts from the beginning', async ({page, open}) => {
  await openTimer(page, open);
  assert.equal(await digits(page), '25:00');
  assert.match(await startOrPause(page).innerText(), /ابدأ/);
}, {saved: {sem2_study_timer_active_v1: {presetMin: 25, totalSec: 1500, remainingSec: 900, running: true, deadline: Number.MAX_VALUE, sessionId: 'x'}}});

scenario('a timer that cannot be saved says so, and still runs', async ({page, open}) => {
  await page.clock.install({time: START});
  await openTimer(page, open);
  await page.evaluate(() => {
    window.Storage.prototype.setItem = () => {
      throw new Error('Quota');
    };
  });
  await startOrPause(page).click();
  assert.match(await page.locator('#modal [data-save-problem]').innerText(), /مساحة التخزين غير متاحة/);
  await page.clock.runFor(MINUTE);
  assert.equal(await digits(page), '24:00');
});

scenario('the start button is in sight as soon as the timer opens on a phone', async ({page, open}) => {
  await open('index.html');
  await page.locator('#credit [data-action="timer"]').click();
  const {y, height} = await startOrPause(page).boundingBox();
  assert.ok(y + height < 780);
}, {phone: true, viewport: {width: 360, height: 800}});
