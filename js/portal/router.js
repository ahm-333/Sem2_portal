/* Addresses and pages. The portal is one document: links change what it shows, and the back button returns to the same place.
 *
 *   index.html#home, #courses, #about, #study, #schedule
 *   subject.html?id=<course>                 section cards for the course
 *   subject.html?id=<course>&tab=<tab>       files, interactive, videos, summaries, quizzes or lab
 *     &mode=slides|problems|codes|story      narrows the interactive tab
 *     &view=quizzes|exams|expected           narrows the quizzes tab, or opens the expected questions
 *     &item=<key>&action=<action>            shows one item, and opens what the action names
 */
(function () {
  'use strict';

  const portal = window.KernalPortal;
  const {one, all, courses, content, dialog, header, view} = portal;

  const SECTIONS = ['home', 'courses', 'about', 'study', 'schedule'];
  const CATEGORIES = {
    interactive: {slides: 'lesson', problems: 'problem', codes: 'code', story: 'story'},
    quizzes: {quizzes: 'quiz', exams: 'exam', professor: 'professor'}
  };
  const TAB_BY_TYPE = {
    lecture: 'files',
    video: 'videos',
    'theory-resource': 'summaries',
    section: 'lab',
    assignment: 'lab',
    'practical-resource': 'lab'
  };
  // Names from earlier versions of the site, which shared links still use.
  const EARLIER_SECTIONS = {top: 'home', 'courses-section': 'courses', 'schedule-section': 'schedule', 'studio-continue': 'study'};
  const EARLIER_TABS = {lectures: 'files', sections: 'lab', assignments: 'lab', resources: 'summaries'};

  const pages = {home: portal.homePage, study: portal.studyPage, schedule: portal.schedulePage, course: portal.coursePage};
  const page = () => pages[view.scene];

  // A dialog in front of the page has the keyboard.
  const isCovered = () => Boolean(one('dialog[open]'));

  /* What the address asks for */

  function readAddress() {
    const {searchParams, hash, pathname} = new URL(location.href);
    const name = hash.slice(1);
    const section = EARLIER_SECTIONS[name] || name;
    if (SECTIONS.includes(section)) return {section};
    const id = searchParams.get('id');
    if (id === null && !pathname.endsWith('/subject.html')) return {section: 'home'};
    const course = id === null ? courses.list[0] : courses.byId(id);
    if (!course) return {section: 'courses', isUnknownCourse: true};
    return {course, searchParams, item: window.PortalContentLinks.readItemLink(location.href)};
  }

  function tabFor({course, searchParams, item}) {
    // An explicit tab or item is still a deep link; the course itself opens the chooser.
    if (!item && !['tab', 'kind', 'track', 'mode', 'view'].some(key => searchParams.has(key))) return '';
    const asked = item?.entry
      ? TAB_BY_TYPE[item.entry.type]
      : searchParams.get('tab') || searchParams.get('kind') || (searchParams.get('track') === 'section' ? 'lab' : 'files');
    const tab = EARLIER_TABS[asked] || asked;
    return content.tabsOf(course).includes(tab) ? tab : 'files';
  }

  function chooseCourse(target, saved) {
    const {course, searchParams, item} = target;
    const tab = tabFor(target);
    const category = CATEGORIES[tab]?.[searchParams.get(tab === 'quizzes' ? 'view' : 'mode')] || 'all';
    // The item may belong to the section of another assistant.
    const isElsewhere = tab === 'lab' && item?.entry && !content.listsOf(course).lab.some(({key}) => key === item.entry.key);
    Object.assign(view, {
      course, tab, category, examKind: 'all', search: '', allSections: Boolean(isElsewhere), focusedCourse: course.id
    }, saved?.course);
  }

  /* Showing it */

  function draw() {
    header.show();
    document.title = page().title();
    one('#content').innerHTML = page().draw();
    page().afterDraw?.();
    portal.tools.showTime();
  }

  // saved is the place that the back button returns to.
  function show({saved = null, isFirst = false} = {}) {
    const target = readAddress();
    const wasHome = view.scene === 'home';
    const {course: courseBefore, tab: previousTab} = view;
    dialog.close();
    view.scene = target.course ? 'course' : {study: 'study', schedule: 'schedule'}[target.section] || 'home';
    view.course = null;
    if (target.course) chooseCourse(target, saved);
    if (saved?.day) view.day = saved.day;

    // The home page is long: links inside it only scroll.
    const staysHome = wasHome && view.scene === 'home';
    const staysInCourse = view.course !== null && view.course === courseBefore;
    if (staysHome) {
      header.show();
      page().afterDraw();
    } else draw();

    if (staysInCourse) {
      const destination = view.tab ? one('[data-section-home]') : one(`.section-choice[data-kn-tab="${previousTab}"]`);
      (destination || one('#content')).focus({preventScroll: true});
    } else if (target.section === 'courses' && !isFirst) one('#courses').focus({preventScroll: true});
    else if (!staysHome && !isFirst) one('#content').focus({preventScroll: true});

    if (saved) window.scrollTo({top: saved.top, behavior: 'instant'});
    else if (view.scene === 'home') scrollHome(target.section, staysHome ? portal.scrolling() : 'instant');
    else if (!staysInCourse || window.scrollY > 45) window.scrollTo({top: 0, behavior: 'instant'});

    if (target.isUnknownCourse) dialog.say('المادة غير متاحة. اختار مادة من الموجودين.');
    if (target.item && !saved) showItem(target.item);
    if (view.course?.id === 'computer-graphics' && target.searchParams.get('view') === 'expected') portal.expectedQuestions.open();
  }

  function scrollHome(section, behavior) {
    const area = ['courses', 'about'].includes(section) ? one(`#${section}`) : null;
    const top = area ? area.getBoundingClientRect().top + window.scrollY - one('#topbar').offsetHeight : 0;
    window.scrollTo({top: Math.max(0, Math.round(top)), behavior});
  }

  // A link to one item shows its card, and opens what the link names.
  function showItem({entry, actionId, slide, tab}) {
    if (!entry) return dialog.say('المصدر السابق لم يعد متاحًا.');
    const isLesson = ['internal-study', 'standalone-study', 'studyManualUrl'].includes(actionId);
    if (isLesson && !content.shows(view.course, 'interactive')) return;
    if (entry.module && actionId === 'standalone-study') {
      return location.assign(window.PortalContentLinks.studyPage(entry.key, {slide, tab}));
    }
    const card = all('#resources [data-content-key]').find(({dataset}) => dataset.contentKey === entry.key);
    if (!card) return dialog.say('المصدر مش متاح ضمن الملفات المعروضة.');
    if (view.allSections) dialog.say('المصدر ده تابع لسكشن مختلف.');
    if (actionId) portal.entries.setOpen(card, true);
    if (actionId === 'internal-study' && entry.study) return portal.lessonReader.open(portal.entries.entryOf(card), {slide, tab});
    card.scrollIntoView({block: 'center', behavior: 'instant'});
    one('[data-reveal]', card).focus({preventScroll: true});
    if (actionId === 'drivePreviewUrl') one('.kn-primary', card).click();
  }

  /* Moving between pages */

  function rememberPlace() {
    const {search, category, allSections, examKind, day} = view;
    const place = {top: window.scrollY, day, course: view.course && {search, category, allSections, examKind},
      sectionParent: history.state?.sectionParent};
    try {
      history.replaceState(place, '');
    } catch {
      // Some browsers keep no history for a page that was opened from a folder.
    }
  }

  // Opening a card adds one level. The return link reuses that entry, without piling up history.
  function go(address, link) {
    const toChooser = link.hasAttribute('data-section-home');
    if (toChooser && history.state?.sectionParent === view.course?.id) {
      history.back();
      return;
    }
    if (address === location.href) {
      if (view.scene === 'home') scrollHome(readAddress().section, portal.scrolling());
      else window.scrollTo({top: 0, behavior: portal.scrolling()});
      return;
    }
    if (!toChooser) rememberPlace();
    const target = link.matches('.section-choice[data-kn-tab]') ? {sectionParent: view.course.id} : null;
    try {
      history[toChooser ? 'replaceState' : 'pushState'](target, '', address);
    } catch {
      location.assign(address);
      return;
    }
    show();
  }

  // Links between the portal's own pages do not load the document again.
  const isPortalPage = url => new URL('.', url).href === new URL('.', document.baseURI).href && /\/(?:index|subject)\.html$/.test(url.pathname);

  function follow(event, link) {
    const address = link.getAttribute('href');
    const isPlainClick = event.button === 0 && !event.ctrlKey && !event.metaKey && !event.altKey && !event.shiftKey;
    if (!address || !isPlainClick || link.target === '_blank' || link.hasAttribute('download')) return;
    if (address.startsWith('#') && link.closest('#coa-workbook')) {
      const target = document.getElementById(address.slice(1));
      if (!target) return;
      event.preventDefault();
      try { history.replaceState(history.state, '', address); } catch { /* Local-file reading still scrolls. */ }
      target.scrollIntoView({block:'start', behavior:'instant'});
      return;
    }
    const url = new URL(address.startsWith('#') ? `index.html${address}` : address, document.baseURI);
    if (!isPortalPage(url)) return;
    event.preventDefault();
    if (address === '#content') one('#content').focus();
    else go(url.href, link);
  }

  // The same page again, for another section or group, at the same place.
  function redraw() {
    const top = window.scrollY;
    draw();
    window.scrollTo({top, behavior: 'instant'});
  }
  window.addEventListener('studentProfileChanged', () => {
    Object.assign(view, {day: '', allSections: false, category: view.tab === 'quizzes' ? view.category : 'all'});
    redraw();
  });

  function start() {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    window.addEventListener('popstate', ({state}) => show({saved: state}));
    show({isFirst: true});
  }

  portal.router = {start, page, follow, redraw, isCovered};
})();
