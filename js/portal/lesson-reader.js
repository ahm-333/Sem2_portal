/* The reader inside the portal: the slides of a database lecture, their explanation, and the lecture's quiz.
 *
 * It shows the same lesson as study/db/lesson.html, and both continue from the same saved place.
 */
(function () {
  'use strict';

  const portal = window.KernalPortal;
  const {one, all, escape, icon, view} = portal;
  const state = window.PortalStudyState;

  // Shared with the lesson page, and needed only here.
  const PARTS = [
    'js/lesson/explanations-loader.js',
    'js/lesson/lesson-slide-view.js',
    'js/lesson/quiz-attempt.js',
    'js/lesson/study-quiz.js'
  ];

  // The names that the saved place uses.
  const MODES = {
    explanation: 'الشرح',
    original: 'السلايد الأصلي',
    quiz: 'الكويز'
  };
  const TEXT_SIZES = ['', 'study-font-lg', 'study-font-xl'];

  const element = document.createElement('dialog');
  element.id = 'lecture-study-modal';
  element.className = 'a1-reader-workspace';
  element.setAttribute('aria-labelledby', 'study-modal-title');
  document.body.append(element);

  const headButton = (name, iconName, label) => `<button type="button" data-reader="${name}" title="${label}" aria-label="${label}">${iconName ? icon(iconName) : name === 'larger' ? 'A+' : 'A-'}</button>`;

  function frame() {
    return `<div id="study-modal-container">
      <header class="a1-reader-header">
        <div>
          <div class="truncate">
            <div><span>المذاكرة والشرح الذكي</span><span id="study-modal-progress-badge"></span></div>
            <h3 id="study-modal-title" dir="auto">شرح المحاضرة</h3>
          </div>
        </div>
        <div>
          <div class="a1-reader-zoom">${headButton('smaller', '', 'تصغير حجم الخط')}${headButton('larger', '', 'تكبير حجم الخط')}</div>
          ${headButton('fullscreen', 'maximize-2', 'وضع ملء الشاشة')}
          ${headButton('close', 'x', 'إغلاق')}
        </div>
      </header>
      <div class="a1-reader-toolbar">
        <div class="a1-reader-modes" role="group" aria-label="طريقة العرض">
          ${Object.entries(MODES).map(([mode, name]) => `<button type="button" class="study-nav-tab" data-reader-mode="${mode}">
            ${mode === 'quiz' ? icon('circle-check') : ''}<span>${name}</span>${mode === 'quiz' ? '<span id="study-full-quiz-badge"></span>' : ''}
          </button>`).join('')}
        </div>
      </div>
      <div id="study-slides-view">
        <div><div id="study-progress-bar"></div></div>
        <div class="a1-reader-layout">
          <aside class="a1-reader-outline" aria-label="السلايدات"><div id="study-jump-bar"></div></aside>
          <div class="a1-reader-body">
            <div id="study-slides-feed"></div>
            <div class="a1-reader-pagination">
              <button type="button" data-reader-step="-1">السابق</button>
              <span data-reader-position role="status"></span>
              <button type="button" data-reader-step="1">التالي</button>
            </div>
          </div>
        </div>
      </div>
      <div id="study-full-quiz-view" hidden></div>
    </div>`;
  }

  /* What is open: {entry, lesson, slide: <index>, mode, isQuizReady} */

  let open = null;
  let textSize = 0;

  function savePlace() {
    const {entry, lesson, slide, mode} = open;
    const updatedAt = new Date().toISOString();
    state.updateItem(entry.key, {
      startedAt: state.getItem(entry.key)?.startedAt || updatedAt,
      reader: {slideId: lesson.slides[slide].num, tab: mode, updatedAt}
    });
  }

  function showSlide(index, {focus = false} = {}) {
    const {slides} = open.lesson;
    open.slide = Math.max(0, Math.min(slides.length - 1, index));
    const {num} = slides[open.slide];
    for (const card of all('.slide-study-card', element)) card.hidden = Number(card.dataset.slideNum) !== num;
    for (const button of all('[data-reader-slide]', element)) {
      const isCurrent = Number(button.dataset.readerSlide) === open.slide;
      button.classList.toggle('a1-current-slide', isCurrent);
      if (isCurrent) button.setAttribute('aria-current', 'step');
      else button.removeAttribute('aria-current');
    }
    one('#study-jump-bar [aria-current]', element).scrollIntoView({block: 'nearest', inline: 'nearest', behavior: 'instant'});
    one('[data-reader-position]', element).textContent = `سلايد ${open.slide + 1} من ${slides.length}`;
    one('[data-reader-step="-1"]', element).disabled = open.slide === 0;
    one('[data-reader-step="1"]', element).disabled = open.slide === slides.length - 1;
    one('#study-progress-bar', element).style.width = `${(open.slide + 1) / slides.length * 100}%`;
    one('#study-slides-feed', element).scrollTop = 0;
    if (focus) one(`#slide-card-${num}`, element).focus({preventScroll: true});
  }

  function showMode(mode) {
    const {entry, lesson} = open;
    open.mode = mode;
    const isQuiz = mode === 'quiz';
    if (isQuiz && !open.isQuizReady) {
      open.isQuizReady = true;
      window.PortalStudyQuiz.create(one('#study-full-quiz-view', element)).render(lesson, {key: entry.key});
    }
    one('#study-slides-view', element).hidden = isQuiz;
    one('#study-full-quiz-view', element).hidden = !isQuiz;
    for (const part of all('[data-reader-part]', element)) part.hidden = part.dataset.readerPart !== mode;
    for (const button of all('[data-reader-mode]', element)) {
      button.classList.toggle('active', button.dataset.readerMode === mode);
      button.setAttribute('aria-pressed', String(button.dataset.readerMode === mode));
    }
    one('#study-slides-feed', element).scrollTop = 0;
  }

  /* The slide at its full size */

  function zoom(src, title) {
    const picture = document.createElement('dialog');
    picture.className = 'slide-zoom';
    picture.setAttribute('aria-label', 'تكبير صورة السلايد');
    picture.innerHTML = `<button type="button" class="btn quiet">إغلاق تكبير الصورة</button>
      <img src="${escape(src)}" alt="${escape(title || 'صورة السلايد بالحجم الكامل')}">`;
    picture.addEventListener('close', () => picture.remove());
    picture.addEventListener('click', ({target}) => {
      if (!target.matches('img')) picture.close();
    });
    document.body.append(picture);
    picture.showModal();
  }

  /* Loading a lesson */

  function draw() {
    const {lesson} = open;
    one('#study-modal-title', element).textContent = `${lesson.lectureTitle} • ${lesson.lectureArabicTitle || ''}`;
    one('#study-modal-progress-badge', element).textContent = `${lesson.totalSlides} شريحة`;
    one('#study-full-quiz-badge', element).textContent = `${lesson.fullQuiz.length} سؤال`;
    one('#study-jump-bar', element).innerHTML = lesson.slides.map(({num, title}, index) => (
      `<button type="button" class="study-jump-pill" data-reader-slide="${index}" title="${escape(title)}"><span>#${escape(num)}</span></button>`
    )).join('');

    const feed = one('#study-slides-feed', element);
    feed.innerHTML = window.PortalSlideView.renderSlideCards(lesson.slides, {totalSlides: lesson.totalSlides});
    window.PortalSlideView.bindSlideInteractions(feed, {onImageZoom: zoom, skipIcons: true});
    for (const card of all('.slide-study-card', feed)) {
      card.tabIndex = -1;
      card.lastElementChild.dataset.readerPart = 'explanation';
      const picture = one('img', card);
      if (picture) picture.parentElement.dataset.readerPart = 'original';
    }
    window.PortalUI.icons(element);
  }

  async function load(entry) {
    for (const part of PARTS) await portal.loadScript(part);
    PARTS.length = 0;
    const lesson = (await window.PortalStudyLoader.load())[view.course.id]?.[entry.item.id];
    if (!lesson?.slides?.length) throw new Error(`No lesson for ${entry.key}`);
    return lesson;
  }

  // place is what a link asks for: {slide, tab}. Without it the reader returns to the saved place.
  async function show(entry, place = {}) {
    const opening = {entry, lesson: null, slide: 0, mode: 'explanation', isQuizReady: false};
    open = opening;
    element.innerHTML = frame();
    one('#study-slides-feed', element).innerHTML = '<p role="status" class="reader-message">جارٍ تحميل شرح المحاضرة…</p>';
    for (const button of all('[data-reader-mode], [data-reader-step]', element)) button.disabled = true;
    element.setAttribute('aria-busy', 'true');
    if (!element.open) element.showModal();

    try {
      opening.lesson = await load(entry);
    } catch {
      if (open === opening) {
        one('#study-slides-feed', element).innerHTML = `<div role="status" class="reader-message">
          <p>تعذر تحميل الشرح. تحقق من الاتصال وحاول مرة أخرى.</p>
          <button type="button" class="btn primary" data-reader="retry">إعادة المحاولة</button>
        </div>`;
      }
      return;
    } finally {
      if (open === opening) element.removeAttribute('aria-busy');
    }
    if (open !== opening) return;

    draw();
    for (const button of all('[data-reader-mode]', element)) button.disabled = false;
    const saved = state.getItem(entry.key)?.reader;
    const wantedSlide = Number(place.slide || saved?.slideId);
    const wantedMode = place.tab || saved?.tab;
    showSlide(opening.lesson.slides.findIndex(({num}) => Number(num) === wantedSlide));
    showMode(MODES[wantedMode] ? wantedMode : 'explanation');
    savePlace();
    state.setLastUsed({key: entry.key, actionId: 'internal-study'});
  }

  /* Buttons */

  const ACTIONS = {
    close: () => element.close(),
    retry: () => show(open.entry),
    smaller: () => resizeText(-1),
    larger: () => resizeText(1),
    fullscreen(button) {
      const isFull = element.classList.toggle('is-fullscreen');
      button.innerHTML = icon(isFull ? 'minimize-2' : 'maximize-2');
    }
  };

  function resizeText(change) {
    textSize = Math.max(0, Math.min(TEXT_SIZES.length - 1, textSize + change));
    one('#study-slides-feed', element).className = TEXT_SIZES[textSize];
  }

  element.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button || !element.contains(button)) return;
    const {reader, readerMode, readerSlide, readerStep} = button.dataset;
    if (reader) ACTIONS[reader](button);
    else if (readerMode) {
      showMode(readerMode);
      savePlace();
    } else if (readerSlide || readerStep) {
      showSlide(readerSlide ? Number(readerSlide) : open.slide + Number(readerStep), {focus: true});
      savePlace();
    }
  });
  element.addEventListener('close', () => {
    open = null;
    textSize = 0;
    element.classList.remove('is-fullscreen');
    element.replaceChildren();
  });

  portal.lessonReader = {
    // The lectures whose slides are written in js/data/lecture-explanations-data.js.
    has: ({key}) => Boolean(window.PortalCatalog.get(key)?.study),
    open: show
  };
})();
