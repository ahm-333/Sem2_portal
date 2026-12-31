/* Lecture 1 · Only mount the chosen reading surface. All content comes from the original data pack. */
(function () {
  'use strict';

  const esc = window.PortalUI.escapeHtml;
  const {page} = window.KernalStudy;
  const el = id => document.getElementById(id);
  const number = n => String(n).padStart(2, '0');
  const arabic = n => String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[Number(d)]);
  const normalize = value => value.toLowerCase().normalize('NFKD').replace(/[\u0640\u064b-\u065f\u0670]/g, '').replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي');

  const drawings = {
    full: `<g transform="rotate(-7 98 58)">
      <rect x="55" y="23" width="70" height="79" rx="6" class="rv-accent"/>
      <rect x="63" y="15" width="70" height="79" rx="6" class="rv-leaf"/>
      <path d="M76 30h19m-19 10h43m-43 8h31M76 73h42M76 81h27"/>
      <rect x="76" y="55" width="37" height="9" rx="2" class="rv-accent"/>
      <path d="M108 15h12v17l-6-4-6 4Z" class="rv-ink"/></g>
      <g transform="rotate(35 140 67)"><rect x="135" y="34" width="11" height="53" rx="2" class="rv-leaf"/>
      <path d="M135 44h11v33h-11Z" class="rv-accent"/><path d="M135 87l5.5 12 5.5-12Z" class="rv-ink"/></g>`,
    quick: `<path d="M38 48h23M25 59h28M42 70h15M49 82h17"/>
      <g transform="rotate(6 105 58)"><rect x="72" y="18" width="73" height="83" rx="7" class="rv-accent"/></g>
      <g transform="rotate(-8 100 58)"><rect x="66" y="14" width="73" height="84" rx="7" class="rv-leaf"/>
      <path class="rv-accent" d="M106 25 84 61h15l-5 24 27-40h-16l6-20Z"/>
      <path d="M77 27h10m-10 6h7m31 47h12M120 86h7"/></g>
      <circle cx="150" cy="81" r="18" class="rv-leaf"/><path d="M150 69v13l7 4M145 59h10"/>`,
    terms: `<path d="M29 32q32-8 66 6 30-14 65-6v65c-24-3-45-3-65 6-25-9-47-9-66-6Z" class="rv-accent"/>
      <path d="M36 22q31-7 59 9 27-16 58-9v65q-27-7-58 8-31-15-59-8Z" class="rv-leaf"/>
      <path d="M95 31v64M48 37h26M48 48h34M48 58h29M48 68h34M108 39h31M108 49h25"/>
      <path class="rv-ink" d="M69 19v22l6-4 6 4V23Z"/>
      <path d="M148 80l20 20" stroke-width="8"/><circle cx="135" cy="67" r="21" class="rv-leaf"/>
      <path d="M125 74l8-15h4l8 15m-16-6h12" stroke-width="3"/>`
  };
  function art(id) {
    return `<svg viewBox="0 0 192 116" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">
      <ellipse cx="96" cy="65" rx="77" ry="35" class="rv-orbit" transform="rotate(-13 96 65)"/>
      <path d="M29 21v10m-5-5h10M161 17v8m-4-4h8M169 49v6m-3-3h6"/>
      <circle cx="42" cy="94" r="2" class="rv-ink"/>${drawings[id]}</svg>`;
  }

  function renderReview({sectionsHtml, summaries, examStatus, storagePrefix}) {
    const requested = new URLSearchParams(window.location.search).get('lecture');
    const lecture = Object.hasOwn(summaries, requested) ? requested : '1';
    const data = summaries[lecture];
    const third = lecture !== '1';
    const chapter = [1,3,4,5,7,14,20,10][Number(lecture)-1];
    const scope = window.ARCH_SLIDE_LESSONS[lecture].scope || 'Sections 1.1–1.8';
    const chapterTitle = `Chapter ${chapter} · ${data.title}`;
    const footer = document.querySelector('.rv-footer');
    footer.querySelector('a').href = data.lessonUrl;
    footer.querySelectorAll('a')[1].href = data.masteryUrl;
    if (chapter === 10) footer.querySelectorAll('a')[1].textContent = 'أسئلة الدكتور الخمسة';
    const modes = [
      {id: 'full', label: 'الملخّص الكامل', tab: 'الملخّص الكامل', title: 'Full Summary',
        text: chapter === 10 ? 'راجع التعريفات والحالات وإجابات الدكتور من تعليق 7 نوفمبر.' : 'راجع التعريفات والمقارنات وخطوات الحل، وبعدها إجابات شيت الدكتور.',
        meta: `${arabic(data.concepts.length)} موضوع · ${arabic(data.examQA.length)} ${chapter === 10 ? 'أسئلة من تعليق الدكتور' : 'أسئلة من الشيت'}`},
      {id: 'quick', label: 'مراجعة سريعة', tab: 'مراجعة سريعة', title: 'Quick Revision',
        text: 'افتكر أهم النقط بالإنجليزي وجرّب تسمّعها لنفسك قبل الامتحان.',
        meta: `${arabic(data.quick.length)} نقطة · ورقة واحدة للطباعة`},
      {id: 'terms', label: third ? 'مصطلحات الفصل' : 'مصطلحات الكتاب', tab: 'المصطلحات', title: third ? 'Chapter Glossary' : 'Textbook Glossary',
        text: 'دوّر على المصطلح بالعربي أو الإنجليزي وارجع لشرحه في المحاضرة.',
        meta: `${arabic(data.glossary.length)} مصطلح · ${third ? scope : 'صفحة ٤٢'}`}
    ];
    const filters = [['all','الكل'], ['concepts','التعريفات'], ['comparisons','المقارنات'],
      ['formulas','خطوات الحل'], ['traps','خد بالك'], ['exam', chapter === 10 ? 'تعليق 7 نوفمبر' : 'شيت الدكتور']];
    const root = el('cg-summary-main');
    const landing = el('rv-choose');
    const reader = el('rv-reader');
    const panel = el('rv-panel');
    const controls = el('rv-controls');
    const output = el('cg-summary-mount');
    const recall = el('cg-sum-recall-btn');
    const state = {view: 'choose', section: 'all', query: '', recalling: false};
    const fmt = window.KernalStudy.text.createFormatter({
      term: word => `<bdi lang="en" dir="ltr">${word}</bdi>`,
      formula: word => `<bdi lang="en" dir="ltr">${word}</bdi>`,
      bold: word => `<mark>${word}</mark>`
    });
    const chevron = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12H4m7-7-7 7 7 7"/></svg>';

    landing.innerHTML = `
      <header class="rv-welcome">
        <div class="rv-course" lang="en" dir="ltr">CS221 <span></span> CHAPTER ${number(chapter)}${third ? ` · ${esc(scope)}` : ""}</div>
        <h2 id="rv-title" tabindex="-1">تحب تراجع إزاي؟</h2>
        <p lang="en" dir="ltr">${esc(data.title)}</p>
      </header>
      <div class="rv-options">${modes.map(mode => `
        <button type="button" class="rv-card" data-view="${mode.id}">
          <span class="rv-art">${art(mode.id)}</span>
          <span class="rv-info"><strong>${mode.label}</strong><bdi lang="en" dir="ltr">${mode.title}</bdi>
            <span class="rv-desc">${mode.text}</span></span>
          <span class="rv-card-end"><span>${mode.meta}</span><span class="rv-go">${chevron}</span></span>
        </button>`).join('')}</div>`;
    el('rv-switch').innerHTML = modes.map(mode => `<button type="button" id="rv-tab-${mode.id}" data-view="${mode.id}"
      role="tab" aria-controls="rv-panel" aria-selected="false" tabindex="-1">${mode.tab}</button>`).join('');

    function updateProgress() {
      const distance = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      el('cg-sum-progress').style.width = `${Math.min(100, Math.round(window.scrollY * 100 / distance))}%`;
    }
    function applyRecall() {
      const active = state.recalling;
      recall.setAttribute('aria-pressed', String(active));
      recall.querySelector('span').textContent = active ? 'اظهر الإجابات' : 'اختبر حفظك';
      el('rv-recall-note').hidden = !active;
      for (const answer of output.querySelectorAll('[data-recall-target]')) {
        const cover = answer.previousElementSibling;
        if (cover?.matches('[data-uncover]')) cover.remove();
        answer.hidden = active;
        if (active) {
          answer.insertAdjacentHTML('beforebegin', '<button type="button" class="rv-uncover" data-uncover aria-expanded="false">اضغط عشان تشوف الإجابة</button>');
        }
      }
    }

    function showTerms() {
      const words = normalize(state.query.trim()).split(/\s+/);
      const rows = data.glossary.filter(([term, , en, ar]) => {
        const line = normalize(`${term} ${en} ${ar}`);
        return words.every(word => line.includes(word));
      });
      controls.querySelector('output').textContent = `${rows.length} / ${data.glossary.length}`;
      output.innerHTML = `<div class="arch-term-list">${rows.map(([term, slide, en, ar]) => `
        <article class="rv-term">
          <h3 dir="ltr" lang="en">${esc(term)}</h3>
          <div data-recall-target><p dir="ltr" lang="en">${esc(en)}</p><p class="rv-ar" dir="rtl" lang="ar">${fmt(ar)}</p></div>
          <a href="lesson.html?lecture=${lecture}&amp;focus=${slide}&amp;detail=1">افهم الفكرة ${chevron}</a>
        </article>`).join('') || '<p class="rv-empty">مفيش نتيجة. جرّب تكتب جزء من المصطلح.</p>'}</div>`;
      applyRecall();
    }

    function showNotes() {
      if (state.view === 'terms') {
        controls.innerHTML = `<label class="arch-find"><i data-lucide="search" aria-hidden="true"></i>
          <input type="search" aria-label="ابحث بالعربي أو الإنجليزي" dir="auto" autocomplete="off" placeholder="دوّر على مصطلح بالعربي أو الإنجليزي…">
          <output aria-live="polite" dir="ltr"></output></label>`;
        controls.querySelector('input').value = state.query;
        showTerms();
      } else if (state.view === 'quick') {
        controls.replaceChildren();
        output.innerHTML = `<ol class="arch-quick-list" dir="ltr" lang="en">${data.quick.map(([cue, answer], index) => `
          <li><h3><span>${number(index + 1)}</span>${esc(cue)}</h3><div data-recall-target>${esc(answer)}</div></li>`).join('')}</ol>`;
        applyRecall();
      } else {
        controls.innerHTML = `<div class="rv-filters" role="group" aria-label="أقسام الملخص الكامل">${filters.map(([id,label]) =>
          `<button type="button" class="cg-sum-filter-btn" data-sum-filter="${id}" aria-pressed="${id === state.section}">${label}</button>`).join('')}</div>`;
        output.innerHTML = sectionsHtml(data, state.section, examStatus);
        for (const table of output.querySelectorAll('.cg-hw-table-wrap')) {
          table.dir = 'ltr';
          table.lang = 'en';
          table.tabIndex = 0;
          table.dataset.recallTarget = '';
        }
        for (const trap of output.querySelectorAll('.cg-hw-trap-note')) {
          const body = document.createElement('div');
          body.dataset.recallTarget = '';
          body.append(...trap.querySelectorAll('p'));
          trap.append(body);
        }
        applyRecall();
      }
      page.icons(controls);
    }

    function readAddress() {
      const value = new URL(window.location.href).searchParams.get('section');
      if (filters.some(([id]) => id === value)) return {view: 'full', section: value};
      return {view: modes.some(m => m.id === value) ? value : 'choose', section: 'all'};
    }

    function render(view, section = 'all', {push = false, focus = false} = {}) {
      const choice = modes.find(m => m.id === view);
      if (push) {
        const url = new URL(window.location.href);
        if (view === 'choose') url.searchParams.delete('section');
        else url.searchParams.set('section', view === 'full' && section !== 'all' ? section : view);
        if (url.href !== window.location.href) window.history.pushState({}, '', url);
      }
      if (state.view !== view) state.recalling = false;
      state.view = view;
      state.section = section;
      document.body.dataset.review = view;
      landing.hidden = Boolean(choice);
      reader.hidden = !choice;
      page.showTitle(chapterTitle, `${choice?.title || 'Review'} · ${chapterTitle} | Kernal`);
      if (choice) {
        for (const tab of el('rv-switch').children) {
          const selected = tab.dataset.view === view;
          tab.tabIndex = selected ? 0 : -1;
          tab.setAttribute('aria-selected', String(selected));
        }
        panel.setAttribute('aria-labelledby', `rv-tab-${view}`);
        el('rv-heading').innerHTML = `<div dir="ltr" lang="en"><span>CHAPTER ${number(chapter)}</span><h2>${choice.title}</h2></div>
          <div class="rv-meta">${choice.meta}</div>`;
        showNotes();
        if (focus) el(`rv-tab-${view}`).focus({preventScroll: true});
      } else {
        controls.replaceChildren();
        output.replaceChildren();
        el('rv-heading').replaceChildren();
        if (focus) el('rv-title').focus({preventScroll: true});
      }
      window.scrollTo({top: 0, behavior: 'instant'});
      updateProgress();
    }

    function restore() {
      const {view, section} = readAddress();
      render(view, section);
    }
    root.addEventListener('click', event => {
      const button = event.target.closest('button');
      if (!button) return;
      if (button.dataset.view) render(button.dataset.view, 'all', {push: true, focus: true});
      if (button.dataset.sumFilter) {
        const id = button.dataset.sumFilter;
        render('full', id, {push: true});
        controls.querySelector(`[data-sum-filter="${id}"]`).focus({preventScroll: true});
      }
      if (button.hasAttribute('data-uncover')) {
        const body = button.nextElementSibling;
        body.hidden = !body.hidden;
        button.setAttribute('aria-expanded', String(!body.hidden));
        button.textContent = body.hidden ? 'اضغط عشان تشوف الإجابة' : 'غطّي الإجابة تاني';
        updateProgress();
      }
    });
    el('rv-switch').addEventListener('keydown', event => {
      const idx = modes.findIndex(mode => mode.id === state.view);
      const keys = {ArrowLeft: idx + 1, ArrowRight: idx - 1, Home: 0, End: modes.length - 1};
      if (!Object.hasOwn(keys, event.key)) return;
      event.preventDefault();
      render(modes[(keys[event.key] + modes.length) % modes.length].id, 'all', {push: true, focus: true});
    });
    controls.addEventListener('input', event => {
      if (event.target.type !== 'search') return;
      state.query = event.target.value;
      showTerms();
      updateProgress();
    });
    recall.addEventListener('click', () => {
      state.recalling = !state.recalling;
      applyRecall();
      updateProgress();
    });
    el('cg-sum-print-btn').addEventListener('click', () => window.print());
    page.initFontSize({key: `${storagePrefix}_slide_font_scale`, min: 0.88, max: 1.24, step: 0.06});
    const bar = document.querySelector('.cg-topbar');
    const size = () => document.body.style.setProperty('--rv-bar', `${bar.offsetHeight}px`);
    new ResizeObserver(size).observe(bar);
    window.addEventListener('scroll', updateProgress, {passive: true});
    window.addEventListener('popstate', restore);
    page.icons(document);
    restore();
  }

  window.KernalStudy.startSummary({
    courseId: 'computer-architecture', storagePrefix: 'sem2_arch', order: ['1','2','3','4','5','8','6','7'],
    summaries: window.ARCH_SUMMARIES, examStatus: window.ARCH_SUMMARY_EXAM_STATUS, renderReview
  });
})();
