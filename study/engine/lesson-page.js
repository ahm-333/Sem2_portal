/* The slide lesson page: one slide at a time, every slide, the notebook, and a problems lab when the lecture has one.
 *
 * A course starts it from its lesson-config.js:
 *   courseId, courseName   the course in the portal's data, and its name in the page title
 *   path                   this page's address inside the site
 *   storagePrefix          prefix of the student's saved position and preferences
 *   lectures               lesson numbers in teaching order; the first one opens by default
 *   dataFor(id)            script files that register the lesson and its extras
 *   lessonFor(id)          the registered lesson
 *   renderLesson           optional course-specific renderer for a topic-led lecture
 *   labels, arrange        wording and order of the parts beside each slide
 *   isCodeFormula          optional test for `code` spans that should look like formulas
 *   problemLabFor(id)      optional problems lab
 *   lectureTitles          optional titles for the previous/next lecture links
 *   onClick(event, lesson) optional handler for the course's own controls
 */
(function () {
  'use strict';

  const esc = window.PortalUI.escapeHtml;
  const {page, text, createNotebook, createSlideCards} = window.KernalStudy;
  const {icons, storage} = page;
  const {pad2} = text;
  const byId = id => document.getElementById(id);

  // Remembers which slides were on screen, and reports once all of them were.
  function createSeenSlides(key, total, onAllSeen) {
    const seen = new Set(page.readJson(key, []));
    return {
      add(number) {
        if (seen.has(number)) return;
        seen.add(number);
        page.writeJson(key, [...seen]);
        if (seen.size >= total) onAllSeen();
      }
    };
  }

  function createLightbox() {
    const box = byId('cg-lightbox');
    const image = byId('cg-lightbox-img');
    let opener = null;

    function close() {
      if (box.hidden) return;
      box.hidden = true;
      document.body.style.overflow = '';
      if (opener?.isConnected) opener.focus({preventScroll: true});
    }

    function open(button) {
      const {zoomSrc, zoomCaption} = button.dataset;
      opener = button;
      image.src = zoomSrc;
      image.alt = zoomCaption;
      byId('cg-lightbox-caption').textContent = zoomCaption;
      box.hidden = false;
      document.body.style.overflow = 'hidden';
      byId('cg-lightbox-close').focus();
    }

    return {open, close};
  }

  function run(config, lesson, requested) {
    const {slides} = lesson;
    const key = name => `${config.storagePrefix}_${name}`;
    const positionKey = key(`slide_lesson_v1_${lesson.id}`);
    const dimKey = key('dim_slide');
    const problemLab = config.problemLabFor?.(lesson.id) || null;
    const format = text.createFormatter({...text.lessonStyle, isCodeFormula: config.isCodeFormula});
    const notebook = createNotebook({lesson, format, examLabel: config.labels.examFocus});
    const cards = createSlideCards({lesson, notebook, format, labels: config.labels, arrange: config.arrange});
    const lightbox = createLightbox();
    const recorder = window.PortalStudyRecorder.forPage(config.courseId, `${config.path}?lecture=${lesson.id}`);
    const seen = createSeenSlides(key(`slides_seen_v1_${lesson.id}`), slides.length, () => recorder?.complete());

    const stages = {
      single: byId('cg-single-stage'),
      all: byId('cg-all-stage'),
      notebook: byId('cg-notebook-stage'),
      ...(problemLab ? {problems: byId('cg-problems-stage')} : {})
    };
    const isSlide = number => number >= 1 && number <= slides.length;
    const wanted = Number.parseInt(requested.get('slide'), 10);
    const saved = Number.parseInt(storage.getItem(positionKey), 10);
    const state = {
      mode: Object.hasOwn(stages, requested.get('mode')) ? requested.get('mode') : 'single',
      index: (isSlide(wanted) ? wanted : isSlide(saved) ? saved : 1) - 1,
      isDimmed: storage.getItem(dimKey) !== '0',
      isRecall: false,
      isOpen: false,
      examOnly: false,
      paper: null,
      answers: {}
    };

    const visibleSlides = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) seen.add(Number(entry.target.dataset.slideNum));
      }
    }, {rootMargin: '-45% 0px -45% 0px'});

    // The notebook paper follows the theme until the student picks one.
    const paperClass = () => state.paper || (document.documentElement.dataset.theme === 'dark' ? 'is-dark-paper' : 'is-warm-paper');

    const slideHtml = (slide, options) => cards.slideHtml(slide, {
      paper: paperClass(),
      answer: state.answers[slide.num],
      isDimmed: state.isDimmed,
      ...options
    });

    function showPosition() {
      const {num} = slides[state.index];
      byId('cg-progress-fill').style.width = `${state.mode === 'single' ? Math.round((num / slides.length) * 100) : 100}%`;
      byId('cg-slide-counter').textContent = `${pad2(num)} / ${pad2(slides.length)}`;
      byId('cg-slide-select').value = String(state.index);
      document.querySelectorAll('#cg-prev-slide,[data-step-dir="prev"]').forEach(button => { button.disabled = num <= 1; });
      document.querySelectorAll('#cg-next-slide,[data-step-dir="next"]').forEach(button => { button.disabled = num >= slides.length; });
      storage.setItem(positionKey, num);
    }

    function renderSingle(options = {}) {
      const mount = byId('cg-single-mount');
      mount.innerHTML = slideHtml(slides[state.index], {isEager: true, withDock: true, ...options});
      seen.add(slides[state.index].num);
      icons(mount);
    }

    function renderAll({isPrinting = false, wholeLecture = false} = {}) {
      const mount = byId('cg-all-mount');
      const isFiltered = state.examOnly && !wholeLecture;
      const list = isFiltered ? slides.filter(slide => slide.examSpot) : slides;
      byId('cg-all-count').textContent = isFiltered
        ? `${list.length} سلايد بها مواضع امتحان من أصل ${slides.length}`
        : `عرض جميع السلايدات (${list.length} سلايد)`;
      const cover = wholeLecture ? `
        <header class="cg-print-cover">
          <div class="cg-print-cover-meta" lang="en">${esc(config.printLabel(lesson))}</div>
          <h1>${esc(lesson.title)}</h1>
          <p>${list.length} شريحة مشروحة بالكامل مع ملخص الكشكول المسطّر ومواضع وأسئلة الامتحان المحلولة.</p>
        </header>
      ` : '';
      mount.innerHTML = cover + list.map((slide, index) => slideHtml(slide, {
        isEager: isPrinting || index < 2,
        isOpen: isPrinting || state.isOpen,
        isRevealed: isPrinting
      })).join('');
      visibleSlides.disconnect();
      mount.querySelectorAll('[data-slide-num]').forEach(bench => visibleSlides.observe(bench));
      icons(mount);
    }

    function renderNotebook() {
      const mount = byId('cg-notebook-mount');
      mount.innerHTML = notebook.lectureHtml({paper: paperClass(), isRecall: state.isRecall});
      icons(mount);
    }

    function renderProblems() {
      const mount = byId('cg-problems-mount');
      if (!mount.childElementCount) problemLab.mount(mount, {refreshIcons: icons});
    }

    const renderers = {single: renderSingle, all: renderAll, notebook: renderNotebook, problems: renderProblems};

    function render(options) {
      renderers[state.mode](options);
      showPosition();
    }

    function setMode(mode, options) {
      state.mode = mode;
      document.querySelectorAll('[data-view-mode]').forEach(button => {
        const isActive = button.dataset.viewMode === mode;
        button.classList.toggle('is-active', isActive);
        button.setAttribute('aria-selected', String(isActive));
      });
      for (const [name, stage] of Object.entries(stages)) stage.hidden = name !== mode;
      render(options);
    }

    function goTo(index, {scroll = false} = {}) {
      state.index = Math.max(0, Math.min(slides.length - 1, index));
      setMode('single');
      if (scroll) stages.single.scrollIntoView({behavior: 'smooth', block: 'start'});
    }

    function print(kind) {
      const {mode, isRecall} = state;
      const restore = () => {
        state.isRecall = isRecall;
        setMode(mode);
      };
      state.isRecall = false;
      if (kind === 'all') setMode('all', {isPrinting: true, wholeLecture: true});
      else if (kind === 'notebook') setMode('notebook');
      else render(mode === 'single' ? {isOpen: true, isRevealed: true} : {isPrinting: true});
      page.printPage(restore, kind === 'all' ? 350 : 140);
    }

    function toggleDim() {
      state.isDimmed = !state.isDimmed;
      storage.setItem(dimKey, state.isDimmed ? '1' : '0');
      document.querySelectorAll('.cg-slide-plate').forEach(plate => plate.classList.toggle('is-dimmed', state.isDimmed));
      document.querySelectorAll('[data-toggle-dim-slide]').forEach(button => {
        button.setAttribute('aria-pressed', String(state.isDimmed));
        button.innerHTML = cards.dimButtonHtml(state.isDimmed);
        icons(button);
      });
    }

    function togglePaper() {
      const isWarm = paperClass() !== 'is-warm-paper';
      state.paper = isWarm ? 'is-warm-paper' : 'is-dark-paper';
      document.querySelectorAll('.cg-hw-sheet').forEach(sheet => {
        sheet.classList.toggle('is-warm-paper', isWarm);
        sheet.classList.toggle('is-dark-paper', !isWarm);
      });
      document.querySelectorAll('[data-toggle-nb-paper]').forEach(button => {
        button.innerHTML = notebook.paperButtonHtml(isWarm);
        icons(button);
      });
    }

    function toggleArabicNotes(button) {
      const isHidden = button.closest('.cg-notebook-card').classList.toggle('is-recall');
      button.setAttribute('aria-pressed', String(isHidden));
      button.querySelector('span').textContent = isHidden ? 'إظهار الشرح' : 'إخفاء الشرح';
    }

    function answer(button) {
      state.answers[button.dataset.quizSlide] = Number(button.dataset.quizOpt);
      render();
    }

    const step = button => (button.dataset.stepDir === 'next' ? 1 : -1);
    const clicks = [
      ['[data-view-mode]', button => setMode(button.dataset.viewMode)],
      ['#cg-prev-slide', () => goTo(state.index - 1)],
      ['#cg-next-slide', () => goTo(state.index + 1)],
      ['[data-step-dir]', button => goTo(state.index + step(button), {scroll: true})],
      ['[data-jump-slide]', button => goTo(Number(button.dataset.jumpSlide), {scroll: true})],
      ['[data-quiz-slide]', answer],
      ['[data-copy-notebook]', button => page.copyText(notebook.copyText(slides[Number(button.dataset.copyNotebook) - 1]), button)],
      ['[data-toggle-dim-slide]', toggleDim],
      ['[data-toggle-nb-paper]', togglePaper],
      ['[data-toggle-card-ar]', toggleArabicNotes],
      ['[data-zoom-src]', lightbox.open],
      ['[data-close-lightbox]', lightbox.close],
      ['#cg-nb-recall-toggle', () => {
        state.isRecall = !state.isRecall;
        render();
      }],
      ['#cg-filter-exam-only', button => {
        state.examOnly = !state.examOnly;
        button.setAttribute('aria-pressed', String(state.examOnly));
        render();
      }],
      ['#cg-expand-all-depth', button => {
        state.isOpen = !state.isOpen;
        button.setAttribute('aria-pressed', String(state.isOpen));
        render();
      }]
    ];

    function onKeydown(event) {
      if (event.key === 'Escape') lightbox.close();
      if (state.mode !== 'single' || event.target.closest('input,textarea,select')) return;
      const direction = {ArrowLeft: 1, ArrowRight: -1}[event.key];
      if (!direction) return;
      event.preventDefault();
      goTo(state.index + direction);
    }

    function fillHeader() {
      page.showTitle(lesson.title, `${lesson.title} | ${config.courseName} — Kernal`);
      byId('cg-slide-select').innerHTML = lesson.sections.map(section => `
        <optgroup label="${esc(section.title)} (${section.from}–${section.to})">
          ${slides.filter(slide => slide.num >= section.from && slide.num <= section.to)
    .map(slide => `<option value="${slide.num - 1}">${pad2(slide.num)} — ${esc(slide.title)}</option>`).join('')}
        </optgroup>
      `).join('');
      if (problemLab) byId('cg-mode-problems-btn').hidden = false;
      if (lesson.masteryUrl) {
        const guide = byId('cg-mastery-link');
        guide.href = lesson.masteryUrl;
        guide.hidden = false;
      }
    }

    function fillFooter() {
      const nav = byId('cg-lecture-nav');
      if (!nav) return;
      const position = config.lectures.indexOf(lesson.id);
      const link = (id, label, before, after) => (id
        ? `<a class="ds-lec-footer-link" href="lesson.html?lecture=${id}">${before}<span>${label}: ${esc(config.lectureTitles[id])}</span>${after}</a>`
        : '<span></span>');
      nav.innerHTML =
        link(config.lectures[position - 1], 'السابقة', '<i data-lucide="chevron-right" aria-hidden="true"></i>', '') +
        link(config.lectures[position + 1], 'التالية', '', '<i data-lucide="chevron-left" aria-hidden="true"></i>');
      nav.hidden = false;
      icons(nav);
    }

    fillHeader();
    fillFooter();
    page.initFontSize({key: key('slide_font_scale')});
    page.initPrintMenu(print);
    byId('cg-slide-select').addEventListener('change', event => goTo(Number(event.target.value)));
    document.addEventListener('click', event => {
      for (const [selector, act] of clicks) {
        const target = event.target.closest(selector);
        if (target) return void act(target);
      }
      config.onClick?.(event, lesson);
    });
    document.addEventListener('keydown', onKeydown);
    setMode(state.mode);
    recorder?.open('standalone-study');
  }

  async function startLesson(config) {
    const requested = new URLSearchParams(window.location.search);
    const id = config.lectures.includes(requested.get('lecture')) ? requested.get('lecture') : config.lectures[0];
    await page.loadScripts(config.dataFor(id));
    const lesson = config.lessonFor(id);
    if (lesson) (config.renderLesson || run)(config, lesson, requested);
    else byId('cg-lesson-main').innerHTML = '<div style="padding:40px;text-align:center"><h2>تعذّر تحميل بيانات المحاضرة</h2><p>ارجع لصفحة المادة وجرّب مرة أخرى.</p></div>';
  }

  window.KernalStudy = {...window.KernalStudy, startLesson};
})();
