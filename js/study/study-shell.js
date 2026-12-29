/* The bar above the study pages that have a design of their own: home, the course, print and the display mode.
 * It also gives those pages the class names that they know the modes by, and makes their contents drawer work with a keyboard. */
(function () {
  'use strict';

  const root = document.documentElement;
  const COURSES = {
    arch: ['computer-architecture', 'Computer Architecture'],
    cg: ['computer-graphics', 'Computer Graphics'],
    db: ['database-systems', 'Database Systems'],
    ds: ['data-structure', 'Data Structures'],
    os: ['operating-system', 'Operating Systems']
  };
  const [, folder, file] = window.location.pathname.match(/\/(arch|cg|db|ds|os)\/([^/]*)$/);
  const [courseId, courseName] = COURSES[folder];

  const MODE_CLASSES = {light: ['theme-white', 'theme-light'], dark: ['theme-dark'], reading: ['theme-sepia']};

  // Drawn here because these pages do not load the site's icons.
  const icon = path => `<svg class="paper-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${path}"/></svg>`;
  const HOUSE = 'M3 10l9-7.4 9 7.4v10a1 1 0 0 1-1 1h-5.4v-7.7H9.4V21H4a1 1 0 0 1-1-1Z';
  const ARROW = 'M4 12h16m-7-7 7 7-7 7';
  const PRINTER = 'M6 9V3h12v6M6 17H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-2M6 14h12v7H6zM18 11.5h.1';

  function addBar() {
    const tab = document.body.dataset.page === 'bank' ? 'quizzes' : 'interactive';
    const bar = document.createElement('header');
    bar.className = 'study-portal-bar';
    bar.innerHTML = `
      <a class="study-shell-brand" href="../../index.html" title="الرئيسية" aria-label="Kernal — الصفحة الرئيسية">${icon(HOUSE)}</a>
      <nav aria-label="التنقل في المقرر">
        <a href="../../subject.html?id=${courseId}&tab=${tab}" title="العودة إلى ${courseName}" aria-label="العودة إلى ${courseName}">
          ${icon(ARROW)}<img class="paper-subject-art" src="../../images/courses/${courseId}.svg" alt=""><bdi class="paper-subject-title" lang="en" dir="ltr">${courseName}</bdi>
        </a>
      </nav>
      <div class="study-shell-controls">
        <button type="button" class="study-print-btn" id="study-shell-print-btn" title="طباعة الدرس بالألوان أو حفظه PDF" aria-label="طباعة الدرس">${icon(PRINTER)}</button>
        ${window.PortalModeButton.markup()}
      </div>
    `;
    document.body.prepend(bar);
    bar.querySelector('#study-shell-print-btn').addEventListener('click', () => window.print());
  }

  function addSkipLink() {
    const main = document.querySelector('main');
    if (!main) return;
    main.id ||= 'study-main';
    main.tabIndex = -1;
    const link = document.createElement('a');
    link.className = 'study-shell-skip';
    link.href = `#${main.id}`;
    link.textContent = 'تخطّى إلى الشرح';
    document.body.prepend(link);
  }

  // These pages were written with class names of their own for the three modes.
  function showMode() {
    document.body.classList.remove(...Object.values(MODE_CLASSES).flat());
    document.body.classList.add(...MODE_CLASSES[window.PortalTheme.getTheme()]);
  }

  function nameControls() {
    document.querySelectorAll('body > header:not(.study-portal-bar)').forEach(header => header.classList.add('study-native-header'));
    for (const control of document.querySelectorAll('button[title], a[title]')) {
      if (!control.textContent.trim() && !control.getAttribute('aria-label')) control.setAttribute('aria-label', control.title);
    }
  }

  // The page opens and closes its drawer with a class; everything a dialog needs beyond that is added here.
  function connectDrawer(drawer, opener, backdrop) {
    let isOpen = false;
    let previousFocus = null;
    let previousOverflow = '';
    const inertBefore = new Map();
    const controls = () => [...drawer.querySelectorAll('button, a[href], input, select, [tabindex="0"]')]
      .filter(control => !control.disabled && control.getClientRects().length);
    const focusFirst = () => controls()[0]?.focus({preventScroll: true});
    const keepFocusInside = () => {
      if (isOpen && !drawer.contains(document.activeElement)) focusFirst();
    };

    drawer.setAttribute('role', 'dialog');
    drawer.setAttribute('aria-modal', 'true');
    drawer.setAttribute('aria-label', 'فهرس المحاضرة');
    opener.setAttribute('aria-controls', drawer.id);

    function afterOpening() {
      previousFocus = document.activeElement;
      previousOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      for (const element of document.body.children) {
        if (element === drawer || element === backdrop || element.tagName === 'SCRIPT') continue;
        inertBefore.set(element, element.inert);
        element.inert = true;
      }
      focusFirst();
      // The drawer only becomes focusable once it is drawn.
      requestAnimationFrame(() => requestAnimationFrame(keepFocusInside));
    }

    function afterClosing() {
      for (const [element, wasInert] of inertBefore) element.inert = wasInert;
      inertBefore.clear();
      document.body.style.overflow = previousOverflow;
      if (previousFocus?.isConnected) previousFocus.focus();
    }

    function follow() {
      const isNowOpen = drawer.classList.contains('open');
      drawer.inert = !isNowOpen;
      drawer.setAttribute('aria-hidden', String(!isNowOpen));
      opener.setAttribute('aria-expanded', String(isNowOpen));
      if (isNowOpen === isOpen) return;
      isOpen = isNowOpen;
      if (isOpen) afterOpening();
      else afterClosing();
    }

    function close() {
      drawer.classList.remove('open');
      backdrop.classList.remove('open');
      follow();
    }

    new MutationObserver(follow).observe(drawer, {attributes: true, attributeFilter: ['class']});
    opener.addEventListener('click', follow);
    backdrop.addEventListener('click', close);
    document.getElementById('btn-close-toc')?.addEventListener('click', close);
    drawer.addEventListener('transitionend', event => {
      if (event.target === drawer) keepFocusInside();
    });
    drawer.addEventListener('click', event => {
      const link = event.target.closest('a[href^="#"]');
      if (!link) return;
      close();
      const target = document.getElementById(link.hash.slice(1));
      if (!target) return;
      target.tabIndex = -1;
      target.focus({preventScroll: true});
    });
    document.addEventListener('keydown', event => {
      if (!isOpen) return;
      if (event.key === 'Escape') {
        event.preventDefault();
        close();
      } else if (event.key === 'Tab') {
        const items = controls();
        const [edge, other] = event.shiftKey ? [items[0], items.at(-1)] : [items.at(-1), items[0]];
        if (document.activeElement !== edge) return;
        event.preventDefault();
        other.focus();
      }
    });
    // Tells the page's own script to leave the closing keys to this one.
    drawer.dataset.shellManaged = 'true';
    follow();
  }

  function init() {
    root.setAttribute('data-study-course', courseId);
    // The list of lessons of a course; study-shell.css gives it the look of the portal.
    if (file === 'index.html' && folder !== 'os') root.setAttribute('data-study-index', folder === 'cg' ? 'cg' : '');
    addBar();
    addSkipLink();
    showMode();
    window.addEventListener('portal:theme-changed', showMode);
    nameControls();
    const [drawer, opener, backdrop] = ['sidebar-toc', 'btn-open-toc', 'toc-backdrop'].map(id => document.getElementById(id));
    if (drawer && opener && backdrop) connectDrawer(drawer, opener, backdrop);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
