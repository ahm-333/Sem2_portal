/* The page of one course: its heading, its tabs, and the entries of the open tab with search and filters. */
(function () {
  'use strict';

  const portal = window.KernalPortal;
  const {one, all, escape, icon, courses, content, entries, view} = portal;
  const {TABS} = content;
  const ARRANGEMENT_KEY = 'kernal.notes.layout.v1';

  /* Heading */

  function progressButton(course) {
    const {percent, completed, total} = portal.progress.ofCourse(course);
    const text = `${completed} من ${total} مكتمل`;
    return `<button type="button" class="kn-progress" data-kn-progress aria-label="تفاصيل التقدم، ${text}" title="إنجاز المحاضرات المنشورة">
      <span class="kn-progress-label"><span>تقدّمك</span><bdi>${percent}%</bdi></span>
      <span class="kn-progress-track"><span style="width:${percent}%"></span></span>
      <span class="kn-done-text">${text}</span>
    </button>`;
  }

  function heading(course) {
    const {doctor, lectureTime} = window.StudentProfile.getCourseStaff(course.id);
    const day = lectureTime.split('•')[0].trim();
    const isKnown = lectureTime.includes('•');
    return `<div class="kn-heading" style="${courses.colours(course)}">
      <a class="kn-return" href="#home" title="الرجوع للرئيسية" aria-label="الرجوع للرئيسية">
        <svg class="ico home-outline" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">
          <path d="M3.25 10.6a2.7 2.7 0 0 1 .99-2.09l6.24-5.03a2.42 2.42 0 0 1 3.04 0l6.24 5.03a2.7 2.7 0 0 1 .99 2.09v8.04a2.2 2.2 0 0 1-2.2 2.2h-3.6v-6.19a1.3 1.3 0 0 0-1.3-1.3h-3.3a1.3 1.3 0 0 0-1.3 1.3v6.19h-3.6a2.2 2.2 0 0 1-2.2-2.2Z"/>
        </svg>
      </a>
      <div class="kn-stamp">${courses.picture(course)}</div>
      <div class="kn-title-group">
        <div class="kn-title-line">
          <h1 lang="en" dir="ltr" id="course-heading">${escape(courses.name(course))}</h1>
          <span class="kn-switch-here">${icon('chevron-down')}<button type="button" aria-label="تغيير المادة" title="تغيير المادة وأدوات المذاكرة" aria-haspopup="dialog" data-action="switch-course"></button></span>
          <bdi class="kn-code">${escape(course.code)}</bdi>
        </div>
        <div class="kn-byline">
          <span class="kn-teacher" title="${escape(doctor)}">${icon('user-round')}<span>${escape(doctor)}</span></span>
          <button type="button" data-kn-staff title="مواعيد المادة">${icon('calendar-days')}<span>${isKnown ? `محاضرة ${escape(day)}` : 'المواعيد'}</span>${icon('chevron-down')}</button>
        </div>
      </div>
      ${progressButton(course)}
    </div>`;
  }

  /* Tabs */

  // A course with one tab shows it as a heading, with the number of its entries.
  function tabStrip(course) {
    const tabs = content.tabsOf(course);
    const count = tabs.length === 1 ? `<small>${content.listsOf(course)[tabs[0]].length}</small>` : '';
    return `<nav class="kn-nav reading-strip" aria-label="أقسام المادة"><div class="kn-tabs reading-tablist">
      ${tabs.map(tab => `<a data-kn-tab="${tab}" href="${courses.address(course, tab)}" ${tab === view.tab ? 'aria-current="page"' : ''}>
        ${icon(TABS[tab].icon)}<span class="kn-full-label">${TABS[tab].name}</span><span class="kn-short-label">${TABS[tab].shortName}</span>${count}</a>`).join('')}
    </div></nav>`;
  }

  // On a phone the strip scrolls sideways, and shows the open tab in the middle.
  function centreTab() {
    const strip = one('.reading-tablist');
    const tab = one('[aria-current="page"]', strip);
    if (strip.scrollWidth <= strip.clientWidth) return;
    const distance = tab.getBoundingClientRect().left - strip.getBoundingClientRect().left;
    strip.scrollLeft += distance + (tab.offsetWidth - strip.offsetWidth) / 2;
  }

  /* Search, filters and arrangement */

  // The kinds that a tab can be narrowed down to, when it has more than one of them.
  const CATEGORIES = {
    interactive: {lesson: 'الشرح', code: 'الأكواد', story: 'القراءة', problem: 'ورش المسائل'},
    quizzes: {quiz: 'كويزات الفصول', exam: 'الامتحانات'},
    lab: {section: 'السكاشن', assignment: 'التكليفات', practical: 'مصادر العملي'}
  };
  const EXAM_KINDS = {all: 'الكل', midterm: 'ميدتيرم', final: 'فاينال'};

  const categoryOf = ({kind, item}) => (kind === 'lesson' && item.isCompanion ? 'problem' : kind);

  function categoryButtons() {
    const present = new Set(entries.shown().map(categoryOf));
    const options = Object.entries(CATEGORIES[view.tab] || {}).filter(([category]) => present.has(category));
    if (options.length < 2) return '';
    return `<div class="content-categories" role="group" aria-label="نوع المصدر">
      ${[['all', 'الكل'], ...options].map(([category, name]) => `<button type="button" data-category="${category}" aria-pressed="${category === view.category}">${name}</button>`).join('')}
    </div>`;
  }

  function arrangement() {
    try {
      return window.sessionStorage.getItem(ARRANGEMENT_KEY) === 'grid' ? 'grid' : 'list';
    } catch {
      return 'list';
    }
  }

  function arrangementButton(name, iconName, label) {
    return `<button type="button" data-arrange="${name}" title="${label}" aria-label="${label}" aria-pressed="${name === arrangement()}">${icon(iconName)}</button>`;
  }

  function toolbar(course) {
    const {searchHint} = TABS[view.tab];
    const folder = view.tab === 'files' && window.PortalMedia.safeURL(course.driveFolderUrl);
    return `<div class="kn-toolbar">
      <div class="kn-find">
        ${icon('search')}
        <input type="search" autocomplete="off" spellcheck="false" id="library-query" placeholder="${searchHint}" aria-label="${searchHint}" value="${escape(view.search)}">
        <button type="button" data-kn-clear aria-label="مسح البحث" hidden>${icon('x')}</button>
      </div>
      <div class="kn-inline-filter">${categoryButtons()}</div>
      ${view.tab === 'lab' ? `<button type="button" data-action="all-sections" class="kn-secondary kn-lab-switch">${icon('graduation-cap')}${view.allSections ? 'سكشني فقط' : 'كل السكاشن'}</button>` : ''}
      ${folder ? `<a class="kn-drive" href="${escape(folder)}" target="_blank" rel="noopener noreferrer" title="مجلد المادة" aria-label="مجلد المادة">${icon('folder-open')}<span>مجلد المادة</span></a>` : ''}
      <div class="kn-choice" role="group" aria-label="طريقة عرض المصادر">
        ${arrangementButton('list', 'list', 'عرض قائمة')}${arrangementButton('grid', 'layout-grid', 'عرض شبكة')}
      </div>
      <span id="resource-count" class="kn-sr" role="status"></span>
    </div>`;
  }

  // Study tools of Computer Graphics, and the kind of exam once only exams are listed.
  function extraTools(course) {
    const isGraphics = course.id === 'computer-graphics';
    const tools = [
      view.tab === 'quizzes' && isGraphics && `<button type="button" data-action="expected">${icon('list-checks')}الأسئلة المتوقعة</button>`,
      view.tab === 'quizzes' && view.category === 'exam' && `<div class="exam-filter" role="group" aria-label="نوع الامتحانات">
        ${Object.entries(EXAM_KINDS).map(([kind, name]) => `<button type="button" data-exam-kind="${kind}" aria-pressed="${view.examKind === kind}">${name}</button>`).join('')}
      </div>`,
      view.tab === 'interactive' && isGraphics && `<button type="button" data-action="guide">${icon('book-open-text')}دليل المذاكرة</button>`
    ].filter(Boolean);
    return tools.length ? `<div class="section-extras">${tools.join('')}</div>` : '';
  }

  function matches(entry, words) {
    const {kind, item} = entry;
    if (view.category !== 'all' && categoryOf(entry) !== view.category) return false;
    if (kind === 'exam' && view.examKind !== 'all' && item.kind !== view.examKind) return false;
    const text = portal.searchable([
      item.title, content.captionOf(entry), item.tag, item.code, item.ta, item.date, item.type,
      item.chapter, item.author, item.badge, item.typeArabic, item.group
    ].join(' '));
    return words.every(word => text.includes(word));
  }

  // Cards are drawn once; searching only hides and shows them.
  function filter() {
    entries.closeTools();
    const words = portal.wordsOf(view.search);
    const cards = all('#materials .kn-entry');
    for (const card of cards) card.hidden = !matches(entries.entryOf(card), words);
    const count = cards.filter(card => !card.hidden).length;
    one('#resource-count').textContent = `عدد النتائج: ${count}`;
    one('#nothing').hidden = count > 0;
    one('[data-kn-clear]').hidden = !view.search;
  }

  function searchFor(text) {
    view.search = text;
    one('#library-query').value = text;
    filter();
  }

  function chooseCategory(category) {
    view.category = category;
    view.examKind = 'all';
    for (const button of all('[data-category]')) button.setAttribute('aria-pressed', String(button.dataset.category === category));
    one('.section-extras')?.remove();
    one('.kn-toolbar').insertAdjacentHTML('afterend', extraTools(view.course));
    filter();
  }

  document.addEventListener('input', ({target}) => {
    if (target.id === 'library-query') searchFor(target.value);
  });
  document.addEventListener('keydown', ({key, target}) => {
    if (key === 'Escape' && target.id === 'library-query' && !portal.router.isCovered()) searchFor('');
  });
  portal.onClick('[data-kn-clear]', () => {
    searchFor('');
    one('#library-query').focus({preventScroll: true});
  });
  portal.onClick('[data-action="reset-library"]', () => {
    chooseCategory('all');
    searchFor('');
    one('#library-query').focus({preventScroll: true});
  });
  portal.onClick('[data-category]', ({dataset}) => chooseCategory(dataset.category));
  portal.onClick('[data-exam-kind]', ({dataset}) => {
    view.examKind = dataset.examKind;
    for (const button of all('[data-exam-kind]')) button.setAttribute('aria-pressed', String(button.dataset.examKind === view.examKind));
    filter();
  });
  portal.onClick('[data-arrange]', ({dataset}) => {
    one('#materials').dataset.arrangement = dataset.arrange;
    entries.movePlacedTools();
    for (const button of all('[data-arrange]')) button.setAttribute('aria-pressed', String(button.dataset.arrange === dataset.arrange));
    try {
      window.sessionStorage.setItem(ARRANGEMENT_KEY, dataset.arrange);
    } catch {
      // The choice then lasts until the page is left.
    }
  });
  portal.onClick('[data-action="all-sections"]', () => {
    Object.assign(view, {allSections: !view.allSections, category: 'all', search: ''});
    portal.router.redraw();
    one('.kn-lab-switch').focus({preventScroll: true});
  });

  /* The page */

  // A file that the doctor handed out stands in a place of its own, above the quizzes.
  function rows() {
    const cards = entries.shown().map((entry, index) => ({isApart: entry.kind === 'doctor', html: entries.card(entry, index)}));
    const htmlOf = isApart => cards.filter(card => card.isApart === isApart).map(({html}) => html).join('');
    const apart = htmlOf(true);
    return `${apart ? `<div class="kn-rows kn-apart">${apart}</div>` : ''}<div id="resources" class="kn-rows">${htmlOf(false)}</div>`;
  }

  function nothingFound() {
    const isEmptyLab = view.tab === 'lab' && !entries.shown().length;
    return `<div class="kn-no-hit" id="nothing" hidden>${icon('scan-search')}
      <p>${isEmptyLab ? 'مفيش ملفات منشورة لسكشنك حاليًا.' : 'مفيش نتائج مطابقة.'}</p>
      <button type="button" data-action="${isEmptyLab ? 'all-sections' : 'reset-library'}">${isEmptyLab ? 'عرض كل السكاشن' : 'عرض الكل'}</button></div>`;
  }

  portal.coursePage = {
    title: () => `${courses.name(view.course)} | كيرنال`,
    draw() {
      const {course, tab} = view;
      return `<div class="kn-color course-desk tinted" style="${courses.colours(course)}">
        <header class="reading-header">${heading(course)}</header>
        ${tabStrip(course)}${tab === 'lab' ? portal.schedulePage.unconfirmedNotice() : ''}
        <div id="materials" class="kn-catalog" data-view="${tab}" data-arrangement="${arrangement()}">
          ${toolbar(course)}${extraTools(course)}${rows()}
          ${nothingFound()}
        </div>
      </div>`;
    },
    afterDraw() {
      filter();
      centreTab();
    },
    refreshProgress() {
      one('.kn-progress').outerHTML = progressButton(view.course);
      entries.refreshMarks();
    }
  };
})();
