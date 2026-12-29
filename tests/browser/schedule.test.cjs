const assert = require('node:assert/strict');
const {assertSoundPage, scenario} = require('../support/browser.cjs');

const at = (day, time) => new Date(`2026-12-${day}T${time}:00+02:00`);

// What a student of group B1, section 1 has next, seen at some moments of one week.
const NEXT_CLASSES = [
  [at(28, '08:45'), {when: 'سكشن عملي · دلوقتي', course: 'Computer Architecture', day: 'الاثنين', date: '28', time: '8:30 – 10:00'}],
  [at(28, '10:30'), {when: 'سكشن عملي · النهارده', course: 'Data Structures', day: 'الاثنين', date: '28', time: '12:00 – 1:30'}],
  [at(28, '14:00'), {when: 'محاضرة نظري · بكرة', course: 'Database Systems', day: 'الثلاثاء', date: '29', time: '8:30 – 10:00'}],
  [at(29, '16:00'), {when: 'محاضرة نظري', course: 'Data Structures', day: 'الخميس', date: '31', time: '8:30 – 10:00'}],
  [at(31, '13:00'), {when: 'سكشن عملي', course: 'Database Systems', day: 'السبت', date: '2', time: '8:30 – 10:00'}]
];

scenario('the next class follows the clock of the faculty, on every page that shows it', async ({page, open}) => {
  await page.clock.install({time: NEXT_CLASSES[0][0]});
  for (const [moment, {when, course, day, date, time}] of NEXT_CLASSES) {
    await page.clock.setFixedTime(moment);
    await open('index.html');
    assert.equal(await page.locator('.brief-kicker').innerText(), when);
    assert.equal(await page.locator('.brief-subject').innerText(), course);
    assert.equal(await page.locator('.brief-calendar b').innerText(), day);
    assert.equal(await page.locator('.brief-calendar strong').innerText(), date);
    assert.equal(await page.locator('.brief-location bdi').first().innerText(), time);

    await page.locator('.brief-full').click();
    assert.equal(await page.locator('[data-day][aria-pressed="true"]').innerText(), day, 'the timetable opens on the same day');
    assert.equal(await page.locator('.next h3').innerText(), course);
    assert.equal(await page.locator('.next h2').innerText(), when.includes('دلوقتي') ? 'دلوقتي في جدولك' : 'موعدك الجاي');

    await open('index.html#study');
    assert.match(await page.locator('.upcoming').innerText(), new RegExp(`${course}[\\s\\S]*${time}`));
  }
});

scenario('the next class changes by itself when a class ends', async ({page, open}) => {
  await page.clock.install({time: at(28, '09:59')});
  await open('index.html#schedule');
  assert.equal(await page.locator('.next h3').innerText(), 'Computer Architecture');
  await page.clock.runFor(2 * 60_000);
  assert.equal(await page.locator('.next h3').innerText(), 'Data Structures');
});

scenario('each day lists its classes in order, and paper gets the whole week', async ({page, open}) => {
  await open('index.html#schedule');
  const week = await page.evaluate(() => window.StudentProfile.getWeeklySchedule()
    .filter(({items}) => items.length)
    .map(({name, items}) => ({name, places: items.map(({place}) => place)})));
  assert.deepEqual(await page.locator('[data-day]').allInnerTexts(), week.map(({name}) => name));
  for (const {name, places} of week) {
    const day = page.locator('[data-day]', {hasText: name});
    await day.click();
    assert.equal(await day.getAttribute('aria-pressed'), 'true');
    const rows = page.locator('.schedule-list .schedule-item');
    assert.equal(await rows.count(), places.length, name);
    for (const [index, place] of places.entries()) assert.ok((await rows.nth(index).innerText()).includes(place), place);
  }
  await page.emulateMedia({media: 'print'});
  assert.deepEqual(await page.locator('.print-day h3').allInnerTexts(), week.map(({name}) => name));
  assert.equal(await page.locator('.print-day .schedule-item').count(), week.flatMap(({places}) => places).length);
  assert.equal(await page.locator('.schedule-list').isVisible(), false);
  assert.equal(await page.locator('#topbar').isVisible(), false);
});

scenario('a class that the faculty has not confirmed is announced', async ({page, open}) => {
  await open('index.html#schedule');
  await page.evaluate(() => {
    window.SCHEDULE_CONFIG.tasBySection[1]['computer-graphics-2'] = {ta: 'م. فلان', slot: 'الأحد • 3:30 - 5:00', room: 'م9'};
    window.StudentProfile.set('B1', 1);
  });
  assert.match(await page.locator('.sessions .notice').innerText(), /قيد التأكيد/);
  await page.locator('[data-day="sun"]').click();
  assert.match(await page.locator('.schedule-list').innerText(), /م9/);
  await assertSoundPage(page);
});
