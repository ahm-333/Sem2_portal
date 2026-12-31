/* The top bar, the bar at the bottom of a phone, and the footer. */
(function () {
  'use strict';

  const portal = window.KernalPortal;
  const {one, all, escape, icon, iconButton, view} = portal;
  const profile = window.StudentProfile;

  const LOGO = `<a href="#home" class="wordmark" aria-label="كيرنال، الرئيسية" dir="ltr">
    <span class="mark" aria-hidden="true"><svg viewBox="0 0 40 40" fill="none">
      <rect width="40" height="40" rx="12" fill="#354ce8"/>
      <path d="M12 10V30M27 10L16 20L27 30" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="23.4" y="17.2" width="5.7" height="5.7" rx="1.3" transform="rotate(45 26.2 20)" fill="#ffda65"/>
    </svg></span>Kernal
  </a>`;

  const LINKS = [
    {target: 'home', name: 'الرئيسية', icon: 'house'},
    {target: 'courses', name: 'المواد', icon: 'layers'},
    {target: 'schedule', name: 'الجدول', icon: 'calendar-days'}
  ];

  /* The student's group and section */

  function profileText() {
    const {group, section} = profile.get();
    return `<bdi dir="ltr">${escape(group)}</bdi> <span aria-hidden="true">·</span> سكشن ${section}`;
  }

  function profileButton() {
    const {group, section} = profile.get();
    const label = `مجموعة ${group}، سكشن ${section} — تغيير المجموعة أو السكشن`;
    return `<button type="button" class="section-chip" data-action="profile" aria-haspopup="dialog"
      title="تغيير المجموعة أو السكشن" aria-label="${escape(label)}">
      <bdi dir="ltr" class="section-group">${escape(group)}</bdi>
      <span class="section-divider" aria-hidden="true"></span>
      <span class="section-caption">سكشن <bdi dir="ltr">${escape(section)}</bdi></span>
      ${icon('chevron-down')}
    </button>`;
  }

  /* The bars around the page. The course page has its own heading, and keeps only a short footer. */

  function homeTools() {
    return `<a href="#schedule" class="term-schedule compact-week" aria-label="الجدول">${icon('calendar-days')}</a>`;
  }

  function studyTools() {
    return `${iconButton('finder', 'search', 'بحث في كل المواد', 'data-top-search')}
      <button type="button" class="round timer-icon" data-action="timer" title="مؤقت التركيز" aria-label="مؤقت التركيز">
        ${icon('timer')}<span class="mini-timer" data-study-timer-readout hidden></span>
      </button>`;
  }

  function topBar() {
    return `<div class="wrap bar">
      ${LOGO}<nav class="navgroup" aria-label="التنقل الرئيسي">
        ${LINKS.map(({target, name}) => `<a class="nav-item" data-nav="${target}" href="#${target}">${name}</a>`).join('')}
      </nav><div class="bar-tools">${view.scene === 'home' ? homeTools() : studyTools()}${window.PortalModeButton.markup()}${profileButton()}</div>
    </div>`;
  }

  function phoneBar() {
    return LINKS.map(link => `<a href="#${link.target}" class="nav-item" data-nav="${link.target}">${icon(link.icon)}${link.name}</a>`).join('');
  }

  function makerSignature() {
    return `<div class="maker-signature" dir="ltr" lang="en" aria-label="Site developers">
      <span class="maker-label">Designed &amp; developed by</span>
      <ul><li><span>Eng.</span> Ahmed Amir</li><li><span>Eng.</span> Eyad Ahmed</li></ul>
    </div>`;
  }

  function footer() {
    return `<div class="wrap end-line">
      <div class="credit-lockup">${LOGO}<span>حاسبات الزقازيق</span></div>
      <nav class="desk-shortcuts" aria-label="أدوات المذاكرة">
        <button type="button" data-action="notifications">${icon('bell')}آخر الإضافات</button>
        <button type="button" data-action="timer">${icon('timer')}مؤقّت التركيز</button>
        <button type="button" data-action="backup">${icon('save')}نسخة احتياطية</button>
      </nav>
      ${makerSignature()}
    </div>`;
  }

  function courseFooter() {
    return `<div class="wrap course-credit">
      <span>جامعة الزقازيق · كلية الحاسبات والذكاء الاصطناعي</span>
      ${makerSignature()}
    </div>`;
  }

  // Redrawn only when the page or the student changes, so a focused button stays focused.
  let drawn = '';
  function show() {
    document.body.dataset.scene = view.scene;
    const {group, section} = profile.get();
    const wanted = [view.scene, group, section].join();
    if (wanted !== drawn) {
      drawn = wanted;
      const isCourse = view.scene === 'course';
      const hasPhoneBar = !isCourse && view.scene !== 'home';
      one('#topbar').hidden = isCourse;
      one('#topbar').innerHTML = isCourse ? '' : topBar();
      one('#dock').hidden = !hasPhoneBar;
      one('#dock').innerHTML = hasPhoneBar ? phoneBar() : '';
      one('#credit').innerHTML = isCourse ? courseFooter() : footer();
    }
    markCurrentLink();
  }

  // The home page moves the mark itself while the student scrolls.
  function markCurrentLink(target = {home: 'home', schedule: 'schedule'}[view.scene] || 'courses') {
    for (const link of all('[data-nav]')) {
      if (link.dataset.nav === target) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    }
  }

  portal.header = {show, markCurrentLink, profileButton, profileText};
})();
