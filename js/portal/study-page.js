/* The study page: one course at a time, chosen from the row of courses, with everything that it offers. */
(function () {
  'use strict';

  const portal = window.KernalPortal;
  const {one, all, escape, icon, fact, courses, content, view} = portal;

  function chooser() {
    return `<div class="switcher" role="group" aria-label="اختار المادة">
      ${courses.list.map(course => `<button type="button" data-focus-course="${course.id}" class="subject-key tinted" style="${courses.colours(course)}" aria-pressed="${view.focusedCourse === course.id}" aria-controls="active-course">
        ${courses.picture(course)}<span class="key-name" lang="en" dir="ltr">${escape(courses.name(course))}</span>
      </button>`).join('')}
    </div>`;
  }

  const star = (x, y, size) => `<g transform="translate(${x} ${y}) scale(${size})">
    <path d="M0-1.55Q.1-.08 1.1 0Q.08.08 0 1.55Q-.08.08-1.1 0Q-.1-.08 0-1.55" fill="currentColor"/>
    <circle cx="0" cy="0" r=".15" fill="white"/>
  </g>`;

  // Circles, orbits and stars behind the picture of the course.
  const BACKDROP = `<svg class="stand" viewBox="0 0 520 380" aria-hidden="true" fill="none" stroke="currentColor">
    <g opacity=".18" stroke-width="1.1">
      <circle cx="260" cy="182" r="157" stroke-dasharray="1 7" stroke-linecap="round"/>
      <circle cx="260" cy="182" r="132" opacity=".65"/>
      <ellipse cx="260" cy="182" rx="224" ry="94" transform="rotate(-18 260 182)"/>
      <ellipse cx="260" cy="182" rx="218" ry="110" transform="rotate(27 260 182)" opacity=".54"/>
    </g>
    <g fill="currentColor" stroke="none" opacity=".62">
      <circle cx="159" cy="62" r="3.2"/><circle cx="403" cy="115" r="3.1"/><circle cx="366" cy="298" r="3.8"/>
      <circle cx="106" cy="214" r="2.7"/>
      ${star(77, 100, 9)}${star(446, 254, 8)}
    </g>
    <g class="spinner-path" fill="currentColor" stroke="none" transform-origin="260 182">
      <circle cx="260" cy="25" r="3.1"/><circle cx="260" cy="339" r="2"/>
    </g>
  </svg>`;

  function progressLine(course) {
    const {percent, completed, started} = portal.progress.ofCourse(course);
    if (!completed && !started) return '';
    return `<span class="mini-progress">
      <span class="track" role="progressbar" aria-label="تقدّمك في المحتوى المنشور" aria-valuenow="${percent}" aria-valuemin="0" aria-valuemax="100"><span style="width:${percent}%"></span></span>
      <bdi>${percent}%</bdi>
    </span>`;
  }

  function coursePanel(course) {
    const {doctor, lectureTime} = window.StudentProfile.getCourseStaff(course.id);
    const lists = content.listsOf(course);
    const name = escape(courses.name(course));
    const position = String(courses.list.indexOf(course) + 1).padStart(2, '0');
    const count = String(courses.list.length).padStart(2, '0');
    return `<div class="spotlight tinted" style="${courses.colours(course)}" data-active-id="${course.id}">
      <div class="spot-copy">
        <div class="subject-meta"><bdi>${course.code}</bdi><span></span>الترم الأول</div>
        <h2 lang="en" dir="ltr"><a href="${courses.address(course)}">${name}</a></h2>
        <div class="prof-line">${fact('user-round', doctor)}${fact('calendar-days', lectureTime)}</div>
        <div class="compact-links">
          ${content.tabsOf(course).map(tab => `<a href="${courses.address(course, tab)}" data-open-tab="${tab}">
            ${icon(content.TABS[tab].icon)}<span>${content.TABS[tab].cardName}</span><bdi>${lists[tab].length || ''}</bdi>${icon('chevron-left')}
          </a>`).join('')}
        </div>
        <div class="subject-end">
          <a href="${courses.address(course)}" class="enter-subject btn">افتح المادة ${icon('arrow-left')}</a>
          ${progressLine(course)}
        </div>
      </div>
      <div class="spot-art">
        <div class="spot-object">${BACKDROP}<a href="${courses.address(course)}" class="focus-graphic" aria-label="فتح ${name}">${courses.picture(course)}</a></div>
        <div class="spot-pager" dir="ltr">
          <button type="button" data-cycle="1" aria-label="المادة التالية">${icon('chevron-left')}</button>
          <span><b>${position}</b> / ${count}</span>
          <button type="button" data-cycle="-1" aria-label="المادة السابقة">${icon('chevron-right')}</button>
        </div>
      </div>
    </div>`;
  }

  // On a phone the row of courses scrolls sideways, and keeps the chosen course in the middle.
  function centreChoice(behavior) {
    const row = one('.switcher');
    const choice = one('[data-focus-course][aria-pressed="true"]');
    if (!choice || row.scrollWidth <= row.clientWidth) return;
    const distance = choice.getBoundingClientRect().x - row.getBoundingClientRect().x;
    row.scrollBy({left: distance + (choice.offsetWidth - row.offsetWidth) / 2, behavior});
  }

  function focusOn(course) {
    view.focusedCourse = course.id;
    for (const button of all('[data-focus-course]')) button.setAttribute('aria-pressed', String(button.dataset.focusCourse === course.id));
    one('#active-course').innerHTML = coursePanel(course);
    one('.studio-hub').style.cssText = courses.colours(course);
    centreChoice(portal.scrolling());
  }

  function step(distance) {
    const {list} = courses;
    const position = list.findIndex(({id}) => id === view.focusedCourse);
    focusOn(list[(position + distance + list.length) % list.length]);
  }

  portal.onClick('[data-focus-course]', ({dataset}) => focusOn(courses.byId(dataset.focusCourse)));
  portal.onClick('[data-cycle]', ({dataset}) => {
    step(Number(dataset.cycle));
    one(`[data-cycle="${dataset.cycle}"]`).focus({preventScroll: true});
  });

  // Arrow keys and a swipe over the picture also change the course.
  document.addEventListener('keydown', event => {
    const isPlain = !event.altKey && !event.ctrlKey && !event.metaKey;
    const isFree = view.scene === 'study' && !portal.router.isCovered() && !event.target.matches('input, textarea, select');
    if (!isFree || !isPlain || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    step(event.key === 'ArrowLeft' ? 1 : -1);
    one('[data-focus-course][aria-pressed="true"]').focus({preventScroll: true});
  });

  let touchStart = null;
  document.addEventListener('touchstart', ({target, touches}) => {
    touchStart = target.closest('.spot-art') && touches.length === 1 ? touches[0] : null;
  }, {passive: true});
  document.addEventListener('touchend', ({changedTouches}) => {
    if (!touchStart || view.scene !== 'study') return;
    const across = changedTouches[0].clientX - touchStart.clientX;
    const down = changedTouches[0].clientY - touchStart.clientY;
    touchStart = null;
    if (Math.abs(across) > 55 && Math.abs(across) > Math.abs(down) * 1.6) step(across < 0 ? -1 : 1);
  }, {passive: true});

  const focusedCourse = () => courses.byId(view.focusedCourse);

  portal.studyPage = {
    title: () => 'كيرنال | مساحة المذاكرة',
    draw() {
      const course = focusedCourse() || courses.byCode(portal.schedulePage.nextClass()?.item.code) || courses.list[0];
      view.focusedCourse = course.id;
      const today = portal.schedulePage.today().toLocaleDateString('ar-EG-u-nu-latn', {weekday: 'long', day: 'numeric', month: 'long'});
      return `<div class="studio-hub tinted" style="${courses.colours(course)}">
        <div class="hub-opening">
          <div class="hub-heading"><h1>مواد الترم</h1><span>${today}</span></div>
          ${portal.schedulePage.nextClassLink()}
        </div>
        ${portal.schedulePage.unconfirmedNotice()}
        <div class="selector-dock">${chooser()}</div>
        <section id="active-course" aria-label="المادة المختارة" aria-live="polite">${coursePanel(course)}</section>
      </div>`;
    },
    afterDraw: () => centreChoice('instant'),
    refreshProgress: () => focusOn(focusedCourse()),
    refreshClock() {
      const link = one('.upcoming');
      if (link !== document.activeElement) link.outerHTML = portal.schedulePage.nextClassLink();
    }
  };
})();
