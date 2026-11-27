const assert = require('node:assert/strict');

async function prepare(page) {
  await page.addInitScript(() => {
    localStorage.setItem('sem2_first_visit_configured','true');
    sessionStorage.setItem('sem2-studio-rift-intro-v3','seen');
  });
}

async function register({scenario}) {
  for (const width of [1440,390]) {
    await scenario('course-refinements-information-keeps-hero-compact-' + width, async ({page,go}) => {
      await prepare(page);
      await go('subject.html?id=data-structure');
      const hero = page.locator('.course-atlas');
      const height = (await hero.boundingBox()).height;
      const group = page.locator('.a1-course-context');
      await group.locator('summary').focus();
      await page.keyboard.press('Enter');
      assert(await group.getAttribute('open') !== null,'group/timetable information is disclosed by keyboard');
      assert(await group.locator('#subject-doctor-info').isVisible(),'real course staff is retained');
      assert(await group.locator('#lecture-time-banner').isVisible(),'lecture timetable is retained');
      const expanded = (await hero.boundingBox()).height;
      assert(Math.abs(expanded - height) <= 1,'opening course information keeps the hero compact (' + height + ' -> ' + expanded + ')');
      if (width === 1440) {
        const panel = await group.boundingBox();
        const lecture = await group.locator('#lecture-time-banner').boundingBox();
        const section = await group.locator('#section-time-banner').boundingBox();
        assert(panel.height <= 360 && Math.abs(lecture.x - section.x) > 200,'expanded staff/timetables use the available desktop width without a tall empty panel (' + panel.height + 'px)');
      }
      await page.locator('.a1-course-overview summary').click();
      assert(await page.locator('#subject-desc').isVisible(),'About course remains available');
      assert.equal(await group.getAttribute('open'),null,'only the requested information is expanded');
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),true,'expanded information fits the viewport');
    },{viewport:{width,height:900}});
  }
  await scenario('course-refinements-picker-shows-names-codes-and-keyboard-navigation', async ({page,go}) => {
    await prepare(page);
    await go('subject.html?id=database-systems&track=section&kind=sections');
    const trigger = page.locator('#atlas-course-picker-trigger');
    assert.equal(await trigger.count(),1,'course picker has a visible labelled trigger');
    await trigger.focus();
    await page.keyboard.press('Enter');
    const menu = page.locator('#atlas-course-menu');
    assert(await menu.isVisible(),'student can inspect the actual course menu');
    assert.equal(await menu.locator('[role="menuitem"]').count(),6);
    assert((await menu.innerText()).includes('أنظمة قواعد البيانات'));
    assert((await menu.innerText()).includes('Database Systems'));
    assert((await menu.innerText()).includes('IS211'));
    assert((await menu.innerText()).includes('CS213'));
    assert(await menu.locator('[aria-current="page"]').evaluate(el => el === document.activeElement),'opening focuses the current course');
    await page.keyboard.press('ArrowDown');
    assert(await menu.locator('a[href*="id=data-structure"]').evaluate(el => el === document.activeElement),'arrow keys move to the following course');
    await page.keyboard.press('End');
    assert(await menu.locator('[role="menuitem"]').last().evaluate(el => el === document.activeElement),'End reaches the last course');
    await page.keyboard.press('Home');
    assert(await menu.locator('[role="menuitem"]').first().evaluate(el => el === document.activeElement),'Home reaches the first course');
    await page.keyboard.press('Escape');
    assert.equal(await menu.isVisible(),false);
    assert(await trigger.evaluate(el => el === document.activeElement),'Escape restores focus to the picker');
    await trigger.click();
    await page.locator('#subject-title-en').click();
    assert.equal(await menu.isVisible(),false,'outside click dismisses the course menu');
    await trigger.click();
    await menu.locator('a[href*="id=data-structure"]').click();
    await page.waitForURL(/id=data-structure/);
    assert.equal(new URL(page.url()).searchParams.get('kind'),'sections');
    assert.equal(new URL(page.url()).searchParams.get('track'),'section');
  });
  await scenario('course-refinements-numbered-source-rows-have-no-moving-connector', async ({page,go}) => {
    await prepare(page);
    await go('subject.html?id=data-structure');
    for (const kind of ['lectures','sections','videos','assignments','resources']) {
      await page.locator('button[data-resource-kind="' + kind + '"]').click();
      const markers = page.locator('.a1-family-panel:not([hidden]) .atlas-source-marker');
      assert(await markers.count() > 0,kind + ': numbered source rows are retained');
      const lines = await markers.evaluateAll(elements => elements.filter(el => {
        const style = getComputedStyle(el,'::after');
        return !['none','normal'].includes(style.content) && style.display !== 'none' && Number.parseFloat(style.borderLeftWidth) > 0 && Number.parseFloat(style.height) > 0;
      }).length);
      assert.equal(lines,0,kind + ': no grey/dashed connector is painted below any source number');
      const marker = markers.first();
      await marker.locator('..').hover();
      await page.waitForTimeout(450);
      assert.equal(await marker.evaluate(el => getComputedStyle(el).transform),'none',kind + ': row numbers remain steady on hover');
    }
  });
  await scenario('course-refinements-mobile-menu-and-disclosures-have-readable-controls', async ({page,go}) => {
    const {auditActionContrast} = require('./control-contrast.cjs');
    await prepare(page);
    await go('subject.html?id=report-writing');
    for (const theme of ['light','dark','reading']) {
      await page.evaluate(value => window.PortalTheme.setTheme(value),theme);
      await page.locator('#atlas-course-picker-trigger').click();
      const menu = page.locator('#atlas-course-menu');
      const box = await menu.boundingBox();
      assert(box.x >= 0 && box.x + box.width <= 360 && box.y >= 0 && box.y + box.height <= 900,'actual course menu fits a narrow phone');
      assert.deepEqual(await page.evaluate(auditActionContrast,'#atlas-course-menu'),[],theme + ': readable bilingual names and course codes');
      await page.keyboard.press('Escape');
      await page.locator('.a1-course-context summary').click();
      assert.deepEqual(await page.evaluate(auditActionContrast,'.atlas-info'),[],theme + ': readable information and profile actions');
      await page.locator('.a1-course-context summary').click();
    }
  },{viewport:{width:360,height:900}});

  await scenario('course-refinements-explanation-site-deep-link-reveals-all-courses', async ({page,go}) => {
    await prepare(page);
    const courseIds = ['computer-architecture', 'computer-graphics', 'database-systems', 'data-structure', 'operating-system', 'report-writing'];
    for (const cid of courseIds) {
      const key = JSON.stringify([cid, 'explanation-site', 'site']);
      await go(`subject.html?id=${cid}&item=${encodeURIComponent(key)}`);
      const res = await page.evaluate(async (k) => {
        const card = document.querySelector('.hero-explanation-card');
        const attrKey = card ? card.getAttribute('data-content-key') : null;
        const revealed = await window.PortalContentNavigation.reveal(k);
        return { attrKey, found: Boolean(revealed && revealed.found) };
      }, key);
      assert.equal(res.attrKey, key, `${cid}: hero-explanation-card must carry data-content-key`);
      assert.equal(res.found, true, `${cid}: PortalContentNavigation.reveal must find explanation-site`);
    }
  });

  await scenario('course-refinements-xss-inertness-and-noopener-links', async ({page,go}) => {
    await prepare(page);
    await page.addInitScript(() => {
      window.__xssFired = 0;
      let rawCourses;
      Object.defineProperty(window, 'COURSES_DATA', {
        configurable: true,
        get() { return rawCourses; },
        set(val) {
          rawCourses = val;
          if (Array.isArray(val)) {
            const ds = val.find(c => c.id === 'data-structure');
            if (ds) {
              ds.explanationSite.features = ['<img src=x onerror="window.__xssFired=1">Feature'];
              ds.videoExplanations = [{
                id: 901,
                title: '<img src=x onerror="window.__xssFired=2">Video Title',
                subtitle: '"><img src=x onerror="window.__xssFired=3">',
                author: '<script>window.__xssFired=4</script>Author',
                url: 'javascript:window.__xssFired=5'
              }];
              ds.resources = [{
                id: 902,
                type: '<b>PDF</b>',
                year: '2026',
                ta: '<img src=x onerror="window.__xssFired=6">م. تقى مصطفى',
                title: '<img src=x onerror="window.__xssFired=7">Note',
                notes: '<img src=x onerror="window.__xssFired=8">Memo',
                fileUrl: 'javascript:window.__xssFired=9'
              }];
              ds.practicalResources = [{
                id: 903,
                type: 'Tool',
                title: '<img src=x onerror="window.__xssFired=10">Lab',
                notes: '<img src=x onerror="window.__xssFired=11">',
                folderUrl: 'https://drive.google.com/drive/folders/example',
                fileUrl: 'https://drive.google.com/file/d/example/view'
              }, {
                id: 904,
                type: 'Bad',
                title: 'Unsafe Practical',
                folderUrl: 'javascript:window.__xssFired=12',
                fileUrl: 'javascript:window.__xssFired=13'
              }];
            }
          }
        }
      });
    });
    await go('subject.html?id=data-structure&track=lecture&kind=resources');
    const allTheory = page.locator('.btn-toggle-all-theory');
    if (await allTheory.count()) await allTheory.click();
    await page.waitForTimeout(150);

    // Also test TA filter notice XSS escaping in content-navigation.js
    const taKey = JSON.stringify(['data-structure', 'theory-resource', '902']);
    await page.evaluate(async (k) => {
      window.StudentProfile.set('B1', 1);
      // Force re-filter so row 902 is hidden by TA filter, then reveal it
      window.PortalSubjectContent.current.resetFilters();
      await window.PortalContentNavigation.reveal(k);
    }, taKey);
    await page.waitForTimeout(100);

    const audit = await page.evaluate(() => {
      const injectedImgs = document.querySelectorAll('img[onerror]').length;
      const jsLinks = [...document.querySelectorAll('a[href]')].filter(a => /^\s*javascript:/i.test(a.getAttribute('href') || '')).length;
      const jsPlayBtns = [...document.querySelectorAll('[data-play-url]')].filter(b => /^\s*javascript:/i.test(b.getAttribute('data-play-url') || '')).length;
      const practicalBlankMissingRel = [...document.querySelectorAll('#practical-resources-list a[target="_blank"]')].filter(a => {
        const rel = (a.getAttribute('rel') || '').split(/\s+/);
        return !rel.includes('noopener') || !rel.includes('noreferrer');
      }).length;
      const noticeHtml = document.querySelector('.portal-nav-notice')?.innerHTML || '';
      return {
        xssFired: window.__xssFired,
        injectedImgs,
        jsLinks,
        jsPlayBtns,
        practicalBlankMissingRel,
        noticeHasRawImg: /<img\b/i.test(noticeHtml)
      };
    });

    assert.equal(audit.xssFired, 0, 'XSS payload must never execute');
    assert.equal(audit.injectedImgs, 0, 'No raw <img onerror> element may be injected into DOM');
    assert.equal(audit.jsLinks, 0, 'No anchor may retain a javascript: href');
    assert.equal(audit.jsPlayBtns, 0, 'No video button may retain a javascript: data-play-url');
    assert.equal(audit.practicalBlankMissingRel, 0, 'All practical resource target=_blank links must have rel=noopener noreferrer');
    assert.equal(audit.noticeHasRawImg, false, 'TA filter notice must escape entry.ta');
  });

  await scenario('course-refinements-keyed-presenter-duplicate-titles-id0-and-svg-preservation', async ({page,go}) => {
    await prepare(page);
    await page.addInitScript(() => {
      let rawCourses;
      Object.defineProperty(window, 'COURSES_DATA', {
        configurable: true,
        get() { return rawCourses; },
        set(val) {
          rawCourses = val;
          if (Array.isArray(val)) {
            const ds = val.find(c => c.id === 'data-structure');
            if (ds && Array.isArray(ds.lectures)) {
              const dupTitle = ds.lectures[0].title;
              ds.lectures.push({
                id: 99,
                week: 99,
                title: dupTitle,
                arabicTitle: 'محاضرة مكررة العنوان بمعرف مختلف',
                fileType: 'pptx',
                drivePreviewUrl: 'https://drive.google.com/file/d/dup99/preview',
                driveViewUrl: 'https://drive.google.com/file/d/dup99/view',
                driveDownloadUrl: 'https://drive.google.com/uc?id=dup99'
              });
            }
          }
        }
      });
    });
    await go('subject.html?id=data-structure&track=lecture&kind=lectures');
    const result = await page.evaluate(() => {
      const k0 = JSON.stringify(['data-structure', 'lecture', '0']);
      const k1 = JSON.stringify(['data-structure', 'lecture', '1']);
      const k99 = JSON.stringify(['data-structure', 'lecture', '99']);
      const row0 = document.querySelector(`[data-content-key='${k0}']`);
      const row1 = document.querySelector(`[data-content-key='${k1}']`);
      const row99 = document.querySelector(`[data-content-key='${k99}']`);
      return {
        row0Exists: Boolean(row0),
        row99Exists: Boolean(row99),
        row0Meta: row0?.querySelector('.a1-source-meta')?.textContent || '',
        row99Meta: row99?.querySelector('.a1-source-meta')?.textContent || '',
        row0Subtitle: row0?.querySelector('.a1-source-copy p:not(.a1-source-meta)')?.textContent || '',
        row99Subtitle: row99?.querySelector('.a1-source-copy p:not(.a1-source-meta)')?.textContent || '',
        row1StudySvgCount: row1?.querySelectorAll('[data-standalone-study-link] svg').length || 0,
        row0UnavailableSvgCount: row0?.querySelectorAll('[data-study-unavailable] svg').length || 0
      };
    });
    assert.equal(result.row0Exists, true, 'Lecture with numeric id 0 must render with canonical key');
    assert.equal(result.row99Exists, true, 'Duplicate-title lecture 99 must render with its own key');
    assert.ok(result.row99Meta.includes('PPTX'), 'Duplicate-title lecture 99 must use its own item metadata (PPTX), not lecture 0 metadata');
    assert.notEqual(result.row0Subtitle, result.row99Subtitle, 'Duplicate-title rows must preserve their own subtitles');
    assert.ok(result.row1StudySvgCount >= 1, 'Compacting study action must preserve Lucide SVG icon');
    assert.ok(result.row0UnavailableSvgCount >= 1, 'Compacting unavailable study action must preserve Lucide SVG icon');
  });

  await scenario('course-refinements-profile-modal-keyboard-focus-and-explicit-profile-sync', async ({page,go}) => {
    await prepare(page);
    await go('index.html');

    // Verify explicitProfile support in StudentProfile.getCourseStaff without mutating saved profile
    const explicitCheck = await page.evaluate(() => {
      window.StudentProfile.set('B1', 1);
      const b1Staff = window.StudentProfile.getCourseStaff('database-systems');
      const b3Staff = window.StudentProfile.getCourseStaff('database-systems', { group: 'B3', section: 10 });
      const afterStored = window.StudentProfile.get();
      return { b1Group: b1Staff.group, b1Sec: b1Staff.section, b3Group: b3Staff.group, b3Sec: b3Staff.section, b1Ta: b1Staff.ta, b3Ta: b3Staff.ta, afterStored };
    });
    assert.equal(explicitCheck.b1Group, 'B1');
    assert.equal(explicitCheck.b3Group, 'B3');
    assert.equal(explicitCheck.b3Sec, 10);
    assert.notEqual(explicitCheck.b1Ta, explicitCheck.b3Ta);
    assert.deepEqual(explicitCheck.afterStored, { group: 'B1', section: 1 });

    // Open profile modal and verify keyboard focus visibility + fieldset grouping
    await page.locator('[data-open-profile-modal]').first().click();
    await page.locator('#student-profile-modal').waitFor({state: 'visible'});
    assert.equal(await page.locator('#profile-selection-form fieldset').count(), 2, 'Group and section options must be grouped in fieldsets');
    await page.locator('#close-profile-modal').focus();
    await page.keyboard.press('Tab');
    const focusInfo = await page.evaluate(() => {
      const active = document.activeElement;
      const card = active?.nextElementSibling;
      const style = card ? getComputedStyle(card) : null;
      return {
        tag: active?.tagName,
        type: active?.type,
        name: active?.name,
        hasRingClass: card ? card.classList.contains('ring-2') : false,
        outlineWidth: style ? parseFloat(style.outlineWidth) : 0,
        outlineStyle: style ? style.outlineStyle : 'none',
        boxShadow: style ? style.boxShadow : 'none'
      };
    });
    assert.equal(focusInfo.tag, 'INPUT');
    assert.equal(focusInfo.type, 'radio');
    const hasVisibleFocus = (focusInfo.outlineStyle !== 'none' && focusInfo.outlineWidth > 0) || (focusInfo.boxShadow && focusInfo.boxShadow !== 'none');
    assert.equal(hasVisibleFocus, true, 'Focused sr-only radio must display a visible focus indicator on its card');
    await page.keyboard.press('Escape');

    // Cross-tab storage reconciliation updates nav badge automatically
    await page.evaluate(() => {
      localStorage.setItem('sem2_student_profile', JSON.stringify({ group: 'B2', section: 6 }));
      window.dispatchEvent(new window.StorageEvent('storage', { key: 'sem2_student_profile', newValue: JSON.stringify({ group: 'B2', section: 6 }) }));
    });
    assert.match(await page.locator('.student-profile-badge').first().innerText(), /B2/);
    assert.match(await page.locator('.student-profile-badge').first().innerText(), /6/);
  });

  await scenario('course-refinements-subject-cold-layout-count-budget', async ({page,context,go}) => {
    await prepare(page);
    const cdp = await context.newCDPSession(page);
    await cdp.send('Performance.enable');
    await go('subject.html?id=database-systems');
    await page.waitForTimeout(250);
    const { metrics } = await cdp.send('Performance.getMetrics');
    const map = Object.fromEntries(metrics.map(m => [m.name, m.value]));
    assert(map.LayoutCount <= 16, `Expected cold subject.html LayoutCount <= 16 (baseline was 29), got ${map.LayoutCount}`);
  });
}

module.exports = {register};
