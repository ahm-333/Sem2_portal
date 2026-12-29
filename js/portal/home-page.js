/* The home page: the introduction, one card for each course, and the quick desk under them. */
(function () {
  'use strict';

  const portal = window.KernalPortal;
  const {one, all, escape, icon, courses, content, view} = portal;

  /* Introduction */

  const notebook = () => `images/notebook-${window.PortalTheme.getTheme()}.svg`;

  function introduction() {
    return `<section id="home" class="notebook-intro" aria-labelledby="welcome-heading" tabindex="-1">
      <div class="wrap welcome-body">
        <div class="welcome-text">
          <div class="faculty-line">${icon('graduation-cap')}جامعة الزقازيق <span></span> حاسبات وذكاء اصطناعي</div>
          <h1 id="welcome-heading">من المحاضرة<br><em>للامتحان<svg aria-hidden="true" viewBox="0 0 210 18" preserveAspectRatio="none"><path d="M5 13Q91 -1 205 8" fill="none" stroke="currentColor" stroke-width="5.4" stroke-linecap="round"/></svg></em></h1>
          <p>افتح سلايدات الدكتور، وراجع الشرح والكويزات وامتحانات السنين اللي فاتت.</p>
          <div class="welcome-buttons">
            <a class="go-courses" href="#courses">تصفّح المواد ${icon('arrow-down')}</a>
            <a class="go-week" href="#schedule">${icon('calendar-days')} جدولك الأسبوعي</a>
          </div>
        </div>
        <div class="notebook-art" aria-hidden="true">
          <img alt="" draggable="false" width="680" height="590" src="${notebook()}">
        </div>
      </div>
    </section>`;
  }
  window.addEventListener('portal:theme-changed', () => {
    const picture = one('.notebook-art img');
    if (picture) picture.src = notebook();
  });

  /* The courses, each one as a pass: its name and picture above, and a stub with the number of lectures below */

  function passNote(course) {
    const {completed, percent, total} = portal.progress.ofCourse(course);
    return completed ? `${percent}% مكتمل` : portal.lectureCount(total);
  }

  function coursePass(course) {
    const words = courses.name(course).split(' ').map(word => `<span class="pass-word">${escape(word)}</span>`);
    return `<a href="${courses.address(course)}" class="study-pass" data-index-subject="${escape(course.id)}" dir="ltr">
      <span class="pass-paper">
        <span class="pass-copy">
          <bdi class="pass-code" dir="ltr" lang="en">${escape(course.code)}</bdi>
          <span class="pass-name" lang="en">${words.join(' ')}</span>
        </span>
        <span class="pass-illustration" aria-hidden="true">
          <svg class="pass-print" viewBox="0 0 200 188">${courses.settings(course).drawing}</svg>
          ${courses.picture(course)}
        </span>
        <span class="pass-stub">
          <span class="pass-bars" aria-hidden="true"></span>
          <span class="pass-info" dir="rtl">${passNote(course)}</span>
          <span class="pass-go" aria-hidden="true">${icon('arrow-up-left')}</span>
        </span>
      </span>
    </a>`;
  }

  function courseShelf() {
    return `<section id="courses" class="collection wrap" tabindex="-1" aria-labelledby="courses-heading">
      <div class="shelf-heading">
        <h2 id="courses-heading">مواد الترم الأول</h2>
        <a href="#study" class="go-studio">${icon('book-open')}مساحة المذاكرة${icon('arrow-left')}</a>
      </div>
      <nav class="book-shelf" aria-label="المواد الدراسية">${courses.list.map(coursePass).join('')}</nav>
    </section>`;
  }

  /* The quick desk: the first entries of three tabs, and the next class */

  const PICKS = [
    {course: 'computer-graphics', tab: 'files', name: 'ملفات الدكتور', action: 'كل الملفات', icon: 'file-text'},
    {course: 'data-structure', tab: 'interactive', name: 'الشرح', action: 'كل الشروحات', icon: 'square-code'},
    {course: 'computer-graphics', tab: 'quizzes', name: 'كويزات', action: 'كل الكويزات', icon: 'list-checks'}
  ];
  let shownPick = 0;

  // The list already says what its entries are, so "Lecture 3:" and "Chapter 3 quiz:" are left out.
  const pickTitle = ({title}) => title
    .replace(/^المحاضرة\s*\d+\s*:\s*/, '')
    .replace(/^كويز الفصل\s*\d+(?:\s*\(\d+\))?\s*:\s*/, '');

  function pickLength(tab, entry) {
    if (tab === 'files') return entry.item.pages ? `${entry.item.pages} صفحة` : '';
    return (tab === 'quizzes' ? entry.item.tag : content.captionOf(entry).split('·')[0]).trim();
  }

  function pickRow(entry, {tab, icon: iconName}) {
    const length = pickLength(tab, entry);
    return `<a class="pick-link" href="${escape(entry.links.open)}" target="_blank" rel="noopener noreferrer" title="${escape(entry.item.title)}">
      <span class="pick-sign">${icon(iconName)}</span>
      <bdi class="pick-name">${escape(pickTitle(entry.item))}</bdi>
      ${length ? `<span class="pick-length"><bdi>${escape(length)}</bdi></span>` : ''}${icon('arrow-up-left')}
    </a>`;
  }

  function pickList() {
    const pick = PICKS[shownPick];
    const course = courses.byId(pick.course);
    const entries = content.listsOf(course)[pick.tab].filter(({links}) => links.open).slice(0, 3);
    return `<div class="pick-course tinted" style="${courses.colours(course)}">
      <div class="pick-source">
        ${courses.picture(course)}<bdi dir="ltr" lang="en">${escape(courses.name(course))}</bdi>
        <a href="${courses.address(course, pick.tab)}">${pick.action}${icon('arrow-left')}</a>
      </div>
      <div class="pick-rows">${entries.map(entry => pickRow(entry, pick)).join('') || '<p>مفيش مصادر متاحة في القسم ده حاليًا.</p>'}</div>
    </div>`;
  }

  function quickDesk() {
    return `<section id="about" class="wrap quick-desk" aria-label="مختارات الترم والمواعيد">
      <section class="picks" aria-labelledby="picks-title">
        <div class="quick-cap">
          <h2 id="picks-title">مختارات الترم</h2>
          <div class="pick-choice" role="group" aria-label="نوع المصدر">
            ${PICKS.map(({name}, index) => `<button type="button" data-pick="${index}" aria-controls="pick-list" aria-pressed="${index === shownPick}">${name}</button>`).join('')}
          </div>
        </div>
        <div id="pick-list" aria-live="polite">${pickList()}</div>
      </section>
      <aside class="brief" aria-labelledby="brief-title">
        <div class="quick-cap"><h2 id="brief-title">موعدك الجاي</h2>${portal.header.profileButton()}</div>
        <div id="next-class">${portal.schedulePage.nextClassBrief()}</div>
        ${portal.schedulePage.unconfirmedNotice()}
        <a class="brief-full" href="#schedule" data-next-day="${portal.schedulePage.nextClass()?.day.key || ''}">جدول الأسبوع ${icon('arrow-left')}</a>
      </aside>
    </section>`;
  }
  portal.onClick('.pick-link', () => { view.focusedCourse = PICKS[shownPick].course; });
  portal.onClick('[data-pick]', ({dataset}) => {
    shownPick = Number(dataset.pick);
    one('#pick-list').innerHTML = pickList();
    for (const button of all('[data-pick]')) button.setAttribute('aria-pressed', String(button.dataset.pick === dataset.pick));
  });

  /* The bar marks "courses" once their cards reach the middle of the screen */

  let shelfTop = 0;
  let waiting = false;

  function measure() {
    if (view.scene !== 'home') return;
    shelfTop = Math.round(one('#courses').getBoundingClientRect().top + window.scrollY - window.innerHeight * 0.48);
    followScroll();
  }

  function followScroll() {
    if (view.scene !== 'home' || waiting) return;
    waiting = true;
    requestAnimationFrame(() => {
      waiting = false;
      if (view.scene !== 'home') return;
      const section = window.scrollY >= shelfTop ? 'courses' : 'home';
      if (one('#topbar [aria-current="page"]')?.dataset.nav !== section) portal.header.markCurrentLink(section);
      one('#topbar').classList.toggle('past-start', window.scrollY > 8);
    });
  }
  window.addEventListener('scroll', followScroll, {passive: true});
  window.addEventListener('resize', measure, {passive: true});
  document.fonts?.ready.then(measure);

  portal.homePage = {
    title: () => 'كيرنال | من المحاضرة للامتحان',
    draw: () => introduction() + courseShelf() + quickDesk(),
    afterDraw: measure,
    refreshClock() {
      const {nextClass, nextClassBrief} = portal.schedulePage;
      const card = one('#next-class');
      if (!card.contains(document.activeElement)) card.innerHTML = nextClassBrief();
      one('.brief-full').dataset.nextDay = nextClass()?.day.key || '';
    },
    refreshProgress() {
      for (const pass of all('.study-pass')) {
        one('.pass-info', pass).textContent = passNote(courses.byId(pass.dataset.indexSubject));
      }
    }
  };
})();
