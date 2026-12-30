/* The site as it is published: the pages of npm run package, under the headers that Vercel adds. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const {after} = require('node:test');
const {packageSite} = require('../../tools/package-site.cjs');
const {assertSoundPage, scenario, serveFolder} = require('../support/browser.cjs');

const output = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'portal-site-')), 'dist');
packageSite({outputDir: output});
serveFolder(output);
after(() => fs.rmSync(path.dirname(output), {recursive: true, force: true}));

const PAGES = fs.readdirSync(output, {recursive: true}).map(file => file.replaceAll('\\', '/')).filter(file => file.endsWith('.html'));
const {headers: rules} = require('../../vercel.json');
const publishedHeaders = pathname => Object.fromEntries(rules
  .filter(({source}) => new RegExp(`^${source}$`).test(pathname))
  .flatMap(({headers}) => headers.map(({key, value}) => [key.toLowerCase(), value])));

async function assertTabIcons(page, folder = '') {
  const paths = await page.locator('head link[rel~="icon"]').evaluateAll(links => links.map(link => new URL(link.href).pathname));
  for (const name of ['favicon.svg', 'favicon.ico']) {
    assert.ok(paths.includes(`/${folder}${name}`), `${page.url()} should use /${folder}${name}`);
  }
}

// GitHub Pages serves the site from a folder, Vercel from the top of its address.
for (const folder of ['', 'Sem2_portal/']) {
  scenario(`home, courses and lessons open from "/${folder}"`, async ({page, open}) => {
    await open(`${folder}index.html`);
    await assertTabIcons(page, folder);
    assert.equal(await page.locator('script[src*="assets/portal."]').count(), 1, 'the scripts of the portal are one file');
    await page.locator('[data-index-subject="data-structure"]').click();
    await page.waitForURL(`**/${folder}subject.html?id=data-structure&tab=files`);
    await page.locator('[data-kn-tab="interactive"]').click();
    await assertSoundPage(page, 'course');
    await page.reload();
    await assertSoundPage(page, 'course, opened by its address');

    await open(`${folder}study/db/lesson.html?lecture=3&slide=4`);
    await page.waitForFunction(() => document.querySelector('.slide-study-card:not([hidden]) img')?.naturalWidth > 0);
    await page.locator('#view-btn-practice').click();
    await page.locator('.topic-practice-card').first().waitFor();

    await open(`${folder}study/cg/lesson.html?lecture=2`);
    await assertSoundPage(page, 'lesson');
    await page.locator('.cg-back-btn').click();
    await page.waitForURL(`**/${folder}subject.html?id=computer-graphics&tab=interactive`);
    await page.locator('.kn-return').click();
    await page.waitForURL(`**/${folder}index.html*`);

    await open(`${folder}study/rw/lesson.html?lecture=2`);
    await page.locator('.rw-part').first().waitFor();
    await assertTabIcons(page, folder);
    await assertSoundPage(page, 'report writing');
  });
}

scenario('every published page opens with its heading and icons', async ({page, open}) => {
  assert.ok(PAGES.length > 25);
  for (const address of PAGES) {
    await open(address);
    await page.locator('h1').first().waitFor();
    await assertTabIcons(page);
    await assertSoundPage(page, address);
  }
});

scenario('the pages work under the security rules of the published site', async ({page, open, context, site}) => {
  await context.route(url => url.origin === site && url.pathname.endsWith('.html'), async route => {
    const response = await route.fetch();
    await route.fulfill({response, headers: {...response.headers(), ...publishedHeaders(new URL(route.request().url()).pathname)}});
  });
  await context.addInitScript(() => {
    window.blockedBySecurityRules = [];
    document.addEventListener('securitypolicyviolation', event => {
      window.blockedBySecurityRules.push(`${event.effectiveDirective}: ${event.blockedURI} ${event.sample}`);
    });
  });
  const assertNothingBlocked = async label => assert.deepEqual(await page.evaluate(() => window.blockedBySecurityRules), [], label);

  for (const address of PAGES) {
    await open(address);
    await page.waitForTimeout(80);
    await assertNothingBlocked(address);
  }

  await open('subject.html?id=computer-graphics&tab=quizzes');
  await page.locator('[data-action="switch-course"]').click();
  await page.locator('#modal [data-action="course-tools"]').click();
  await page.locator('#modal [data-action="midterm"]').click();
  await page.locator('#start-midterm-btn').click();
  await page.locator('[data-midterm-opt]').first().click();
  await assertNothingBlocked('practice midterm');

  await open('study/cg/quiz.html?chapter=2');
  await page.locator('[data-qz-opt]').first().click();
  await assertNothingBlocked('quiz');

  await open('study/ds/lesson.html?lecture=5');
  await page.keyboard.press('ArrowLeft');
  await page.locator('[data-toggle-dim-slide]:visible, #cg-font-inc').first().click();
  await assertNothingBlocked('lesson');

  await open('study/db/lesson.html?lecture=2&view=practice');
  await page.locator('.topic-opt-btn').first().click();
  await assertNothingBlocked('database lesson');

  await open('education-preview/os/index.html?unit=os-05');
  await page.locator('.teaching-visual').first().getByRole('button', {name: 'الخطوة اللي بعدها'}).click();
  await assertNothingBlocked('operating systems');
});
