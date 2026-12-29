/* Search in the content of all courses. */
(function () {
  'use strict';

  const portal = window.KernalPortal;
  const {one, all, escape, icon, courses, content, dialog, searchable, view} = portal;
  const {TABS, KINDS} = content;

  // Only what some course shows can be asked for.
  const FILTERS = Object.entries({
    all: 'الكل', files: 'محاضرات', interactive: 'شرح', quizzes: 'كويزات', lab: 'سكاشن', videos: 'فيديوهات', summaries: 'مراجع'
  }).filter(([tab]) => tab === 'all' || courses.list.some(course => content.shows(course, tab)));
  let filter = 'all';
  let query = '';

  const namesOf = course => [course.arabicName, courses.settings(course).shortName, courses.name(course), course.code];

  function textOf(course, tab, entry) {
    const {kind, item} = entry;
    const isFile = kind === 'lecture' || kind === 'section';
    return searchable([
      ...namesOf(course), item.title, content.captionOf(entry), item.date, item.ta, item.tag, item.code, item.badge, item.author,
      TABS[tab].name, KINDS[kind].name, ...(isFile ? [item.id, item.chapter] : [])
    ].join(' '));
  }

  // Courses first, then entries, those with more of the words in their title before the others.
  function find() {
    const words = portal.wordsOf(query);
    const foundCourses = [];
    const found = [];
    for (const course of courses.list) {
      const names = searchable(namesOf(course).join(' '));
      if (filter === 'all' && words.every(word => names.includes(word))) foundCourses.push({course});
      if (filter === 'all' && !words.length) continue;
      for (const [tab, entries] of Object.entries(content.listsOf(course))) {
        if (filter !== 'all' && filter !== tab) continue;
        for (const entry of entries) {
          const text = textOf(course, tab, entry);
          if (!words.every(word => text.includes(word))) continue;
          const title = searchable(entry.item.title);
          found.push({course, tab, entry, score: words.filter(word => title.includes(word)).length});
        }
      }
    }
    return [...foundCourses, ...found.sort((a, b) => b.score - a.score)];
  }

  function result({course, tab, entry}) {
    const name = courses.name(course);
    const [title, subtitle] = entry ? [entry.item.title, `${name} · ${TABS[tab].name}`] : [name, course.code];
    return `<a href="${escape(entry ? entry.links.open : courses.address(course))}" class="match-row tinted" style="${courses.colours(course)}"
      data-match="${course.id}" ${entry ? 'target="_blank" rel="noopener noreferrer"' : ''}>
      <span class="match-art">${entry ? icon(KINDS[entry.kind].icon) : courses.picture(course)}</span>
      <span class="match-copy"><strong><bdi>${escape(title)}</bdi></strong><small><bdi>${escape(subtitle)}</bdi></small></span>
      ${icon(entry ? 'arrow-up-left' : 'arrow-left')}
    </a>`;
  }

  function showResults() {
    const results = find();
    const list = one('#finder-results');
    one('#match-count').textContent = filter === 'all' && !query.trim() ? 'المواد الدراسية' : `عدد النتائج: ${results.length}`;
    list.innerHTML = results.map(result).join('')
      || `<div class="empty">${icon('scan-search')}<h3>مفيش نتائج</h3><p>جرّب اسم الموضوع أو كود المادة.</p></div>`;
    list.scrollTop = 0;
    one('#clear-global').hidden = !query;
  }

  function searchFor(text) {
    query = text;
    one('#global-query').value = text;
    showResults();
  }

  function open() {
    filter = 'all';
    dialog.open('finder', 'بحث في كل المواد', `
      <form id="global-form" class="big-search">
        ${icon('search')}
        <input type="search" id="global-query" placeholder="اسم المادة أو موضوع المحاضرة" autocomplete="off" aria-label="ابحث عن مصدر" spellcheck="false">
        <button type="button" id="clear-global" data-action="clear-global" aria-label="امسح البحث">${icon('x')}</button>
      </form>
      <div class="finding-tabs" role="group" aria-label="تصفية نتائج البحث">
        ${FILTERS.map(([key, name]) => `<button type="button" data-find-kind="${key}" aria-pressed="${key === filter}">${name}</button>`).join('')}
      </div>
      <p id="match-count" role="status"></p>
      <div id="finder-results"></div>`);
    searchFor('');
    one('#global-query').focus();
  }

  portal.onClick('[data-action="finder"]', open);
  portal.onClick('[data-action="clear-global"]', () => {
    searchFor('');
    one('#global-query').focus();
  });
  portal.onClick('[data-find-kind]', ({dataset}) => {
    filter = dataset.findKind;
    for (const button of all('[data-find-kind]')) button.setAttribute('aria-pressed', String(button.dataset.findKind === filter));
    showResults();
  });
  portal.onClick('[data-match]', ({dataset}) => {
    view.focusedCourse = dataset.match;
    dialog.close();
  });

  dialog.element.addEventListener('input', ({target}) => {
    if (target.id === 'global-query') searchFor(target.value);
  });
  dialog.element.addEventListener('submit', event => {
    if (event.target.id !== 'global-form') return;
    event.preventDefault();
    one('#finder-results a')?.click();
  });
  dialog.element.addEventListener('keydown', event => {
    if (event.target.id !== 'global-query') return;
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      one('#finder-results a')?.focus();
    } else if (event.key === 'Escape') {
      // Some browsers only empty a search field with this key.
      event.preventDefault();
      dialog.close();
    }
  });

  // "/" and Ctrl+K open the search, except on the home page and while writing.
  document.addEventListener('keydown', event => {
    if (view.scene === 'home' || portal.router.isCovered()) return;
    const isWriting = event.target.matches('input, textarea, select');
    const isShortcut = (event.key === '/' && !isWriting) || ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k');
    if (!isShortcut) return;
    event.preventDefault();
    open();
  });
})();
