const assert = require('node:assert/strict');

async function register({scenario}) {
  await scenario('processor-intro-removed-and-dark-default', async ({page, go}) => {
    await page.addInitScript(() => localStorage.setItem('sem2_first_visit_configured', 'true'));
    await go('index.html');
    assert.equal(await page.locator('.processor-intro').count(), 0);
    assert.equal(await page.locator('link[href*="processor.css"]').count(), 0);
    assert.equal(await page.evaluate(() => window.PortalIntro.isActive()), false);
    assert.equal(await page.evaluate(() => performance.getEntriesByType('resource').filter(x => /ScrollTrigger|Draggable|InertiaPlugin|processor-intro\.js/.test(x.name)).length), 0);
    assert.equal(await page.locator('html').getAttribute('data-theme'), 'dark');
    assert(await page.locator('body>header').isVisible());
    assert.equal(await page.locator('body>header').evaluate(el => el.inert), false);
    assert.equal(await page.locator('main').evaluate(el => el.inert), false);
  });

  await scenario('processor-intro-query-param-does-not-mount', async ({page, go}) => {
    await page.addInitScript(() => localStorage.setItem('sem2_first_visit_configured', 'true'));
    await go('index.html?intro=processor');
    assert.equal(await page.locator('.processor-intro').count(), 0);
    assert.equal(await page.evaluate(() => window.PortalIntro.isActive()), false);
    assert(await page.locator('body>header').isVisible());
  });

  await scenario('first-visit-onboarding-opens-directly-without-intro', async ({page, go}) => {
    await go('index.html');
    assert.equal(await page.locator('.processor-intro').count(), 0);
    await page.locator('#student-profile-modal').waitFor({state: 'visible'});
    await page.keyboard.press('Escape');
    assert(await page.locator('body>header').isVisible());
  });
}

module.exports = {register};
