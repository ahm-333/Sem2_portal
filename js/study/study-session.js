/* Connects a lesson page with a design of its own to the saved study history:
 * the open section, the finished sections and "continue from last time". */
(function () {
  'use strict';

  const address = new URL(window.location.href);
  const page = address.pathname.endsWith('/') ? `${address.pathname}index.html` : address.pathname;

  // One page can show several lessons, told apart by the unit or lecture in its address.
  function isThisPage(candidate) {
    const {pathname, searchParams} = new URL(candidate, 'https://portal.local/');
    const agrees = (name, usual) => !searchParams.has(name) || (address.searchParams.get(name) || usual) === searchParams.get(name);
    return page.endsWith(pathname) && agrees('unit', 'os-01') && agrees('lecture');
  }

  const lesson = window.PortalStudyModules.find(({url, aliases = []}) => [url, ...aliases].some(isThisPage));
  if (!lesson) return;

  const {key} = lesson;
  const state = window.PortalStudyState;
  const isDatabase = lesson.courseId === 'database-systems';
  // The open section, as it is kept beside the study history.
  let bridge = {version: 1, anchor: '', updatedAt: '', checks: []};
  let isBridgeDamaged = false;

  /* Telling the student about a saving problem */

  const MESSAGES = {
    damaged: 'بيانات متابعة الدرس المحفوظة مش سليمة. متابعتك الحالية للجلسة دي فقط، والبيانات القديمة محفوظة بدون تغيير.',
    session: 'الحفظ الدائم مش متاح دلوقتي. متابعتك الحالية للجلسة دي فقط، وممكن تختفي بعد قفل الصفحة.'
  };

  function warn(problem) {
    let notice = document.getElementById('study-session-warning');
    if (!notice) {
      notice = document.createElement('p');
      notice.id = 'study-session-warning';
      notice.setAttribute('role', 'status');
      notice.style.cssText = 'padding:12px;margin:12px;background:#fff3cd;color:#513c06;border:1px solid #8c6d1f;border-radius:8px';
      document.body.prepend(notice);
    }
    notice.textContent = MESSAGES[problem];
  }

  const isDamaged = status => status === 'corrupt' || status === 'unsupported-version';

  function report({saved, reason}) {
    if (!saved) warn(isDamaged(reason) ? 'damaged' : 'session');
  }

  /* The open section */

  function readBridge() {
    if (isBridgeDamaged) return;
    const {status, bridge: saved} = state.getStandaloneBridgeState(key);
    isBridgeDamaged = isDamaged(status);
    if (isBridgeDamaged) warn('damaged');
    else bridge = {version: 1, anchor: '', updatedAt: '', checks: [], ...saved};
  }

  // The places that links on the page lead to, then its other sections.
  function sections() {
    const linked = [...document.querySelectorAll('a[href^="#"]')].map(link => link.getAttribute('href').slice(1));
    const others = [...document.querySelectorAll('section[id]')].map(section => section.id);
    return [...new Set([...linked.filter(id => id && document.getElementById(id)), ...others])];
  }

  function recordSection(id) {
    const place = sections().indexOf(id);
    if (place < 0 && !document.getElementById(id)) return;
    const updatedAt = new Date().toISOString();
    // In a database lecture the number belongs to the slide that the lesson page left open.
    const slideId = isDatabase ? state.getItem(key)?.reader?.slideId ?? 0 : place + 1;
    report(state.updateItem(key, {reader: {slideId, tab: 'explanation', updatedAt}}));
    readBridge();
    bridge = {...bridge, anchor: id, updatedAt};
    if (isBridgeDamaged) warn('damaged');
    else report(state.setStandaloneBridge(key, bridge));
    report(state.setLastUsed({key, actionId: 'standalone-study', updatedAt}));
  }

  function recordVisibleSection() {
    const [visible] = sections()
      .map(id => ({id, box: document.getElementById(id).getBoundingClientRect()}))
      .filter(({box}) => box.height > 0 && box.top < window.innerHeight * 0.6 && box.bottom > 120)
      .sort((a, b) => b.box.top - a.box.top);
    if (visible && visible.id !== bridge.anchor) recordSection(visible.id);
  }

  // Opens the section named in the address, or else the one that was open last time.
  function openSavedSection() {
    const number = Number(address.searchParams.get('section'));
    const id = address.hash.slice(1) || (Number.isSafeInteger(number) && number > 0 ? sections()[number - 1] : bridge.anchor);
    // The database lesson page calls the section "block-3" of the earlier page "topic-block-3".
    const target = id && (document.getElementById(id) || (isDatabase && document.getElementById(id.replace(/^topic-/, ''))));
    if (!target) return false;
    if (target.id.startsWith('section-')) {
      const name = target.id.slice('section-'.length);
      const tab = document.getElementById(`tab-${name}`)
        || [...document.querySelectorAll('.chapter-pill[data-target]')].find(pill => pill.dataset.target === name);
      const isOpen = target.getClientRects().length > 0 && tab?.classList.contains('active');
      if (tab && !isOpen) tab.click();
    }
    target.scrollIntoView({block: 'start', behavior: 'instant'});
    recordSection(target.id);
    return true;
  }

  /* Finished sections: the page draws the marks itself, so a saved mark is put back by pressing the page's button */

  function connectMark(button) {
    const id = button.dataset.check;
    let isMarked = false;
    let isPuttingBack = false;
    // Damaged marks are left as they are, and nothing is saved over them.
    let isFrozen = isBridgeDamaged;

    function savedMark() {
      const {status, check} = state.getStandaloneCheckState(key, id);
      if (isDamaged(status)) {
        isFrozen = true;
        warn('damaged');
      }
      return check ? check.checked : bridge.checks.includes(id);
    }

    function show(shouldBeMarked) {
      if (shouldBeMarked === isMarked) return;
      isPuttingBack = true;
      button.click();
      isPuttingBack = false;
    }

    button.setAttribute('aria-pressed', 'false');
    button.addEventListener('click', () => {
      isMarked = !isMarked;
      button.setAttribute('aria-pressed', String(isMarked));
      if (!isPuttingBack && !isFrozen) report(state.setStandaloneCheck(key, id, isMarked));
    });
    show(savedMark());
    // Another tab may finish a section too.
    state.subscribe(() => {
      if (isFrozen) return;
      const saved = savedMark();
      if (!isFrozen) show(saved);
    });
  }

  function start() {
    if (!state.getItem(key)?.startedAt) report(state.updateItem(key, {startedAt: new Date().toISOString()}));
    report(state.setLastUsed({key, actionId: 'standalone-study'}));
    readBridge();
    state.subscribe(readBridge);
    document.querySelectorAll('.check-sec-btn[data-check]').forEach(connectMark);

    document.addEventListener('click', event => {
      const link = event.target.closest('a[href^="#"]');
      if (link) recordSection(link.getAttribute('href').slice(1));
      const tab = event.target.closest('.nav-tab[id^="tab-"], .chapter-pill[data-target]');
      if (tab) recordSection(`section-${tab.dataset.target || tab.id.slice('tab-'.length)}`);
    });
    window.addEventListener('hashchange', () => recordSection(window.location.hash.slice(1)));

    let scrollTimer;
    window.addEventListener('scroll', () => {
      clearTimeout(scrollTimer);
      scrollTimer = setTimeout(recordVisibleSection, 160);
    }, {passive: true});

    // The operating-systems page adds its lesson after it has loaded, so the section may only appear later.
    const observer = new MutationObserver(() => {
      if (address.hash || address.searchParams.has('section') || bridge.anchor) restore();
    });
    let isRestored = false;
    function restore() {
      if (isRestored) return;
      isRestored = openSavedSection();
      if (isRestored) observer.disconnect();
    }
    observer.observe(document.body, {childList: true, subtree: true});
    requestAnimationFrame(() => requestAnimationFrame(restore));
    window.addEventListener('pagehide', () => {
      clearTimeout(scrollTimer);
      observer.disconnect();
    }, {once: true});
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
