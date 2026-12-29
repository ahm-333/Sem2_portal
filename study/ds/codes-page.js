/* The chapter guide: every idea of a chapter in order, with its C++ code explained line by line.
 *
 * The text comes from the slide lessons (data/lec-N.js); codes-diagrams.js adds the chapter's sections,
 * the longer idea behind a program, and its drawing.
 */
(function () {
  'use strict';

  const esc = window.PortalUI.escapeHtml;
  const {createHighlighter, page, text} = window.KernalStudy;
  const {pad2} = text;
  const byId = id => document.getElementById(id);

  const CHAPTERS = {
    1: {short: 'المصفوفات والقوالب', full: 'الشابتر 1: مقدمة هياكل البيانات والمصفوفات (1D/2D/3D) و C++ Templates'},
    2: {short: 'القوائم المتصلة', full: 'الشابتر 2: القوائم المتصلة (Linked Lists) وعملياتها الكاملة'},
    3: {short: 'الاستدعاء الذاتي', full: 'الشابتر 3: الاستدعاء الذاتي (Recursion)، Call Stack، و Backtracking'},
    4: {short: 'المكدس Stacks', full: 'الشابتر 4: المكدس (Stack ADT) وتنفيذه بالمصفوفة والقائمة المتصلة'},
    5: {short: 'الطوابير Queues', full: 'الشابتر 5: الطوابير (Simple / Circular / Priority Queue)'},
    6: {short: 'الأشجار و BST', full: 'الشابتر 6: الأشجار الثنائية، خوارزميات التجول، وأشجار البحث الثنائية (BST)'},
    7: {short: 'الرسوم Graphs', full: 'الشابتر 7: الرسوم البيانية (Graphs)، المصطلحات، و Adjacency Matrix / List'},
    8: {short: 'البحث Search', full: 'الشابتر 8: خوارزميات البحث (Linear, Binary, BST, Interpolation, Jump)'},
    9: {short: 'الترتيب Sorting', full: 'الشابتر 9: خوارزميات الترتيب (Insertion, Selection, Bubble, Merge, Quick, ...)'}
  };
  const chapterIds = Object.keys(CHAPTERS);
  const requested = new URLSearchParams(window.location.search).get('lecture');
  const chapterId = CHAPTERS[requested] ? requested : '1';
  const chapter = CHAPTERS[chapterId];

  const highlight = createHighlighter({
    types: [
      'short', 'long', 'Queue', 'CircularQueue', 'PriorityQueue', 'Stack', 'Box', 'Pair', 'Task', 'vector', 'deque',
      'stack', 'queue', 'priority_queue', 'forward_list', 'greater'
    ],
    streams: ['printf'],
    keywords: ['sizeof']
  });

  function format(value) {
    const withCode = part => part.split(/`([^`]+)`/)
      .map((piece, index) => (index % 2 ? `<code class="ds-inline-code" lang="en" dir="ltr">${esc(piece)}</code>` : esc(piece)))
      .join('');
    return String(value ?? '').split(/\*\*((?:(?!\*\*).)+)\*\*/)
      .map((part, index) => (index % 2 ? `<strong>${withCode(part)}</strong>` : withCode(part)))
      .join('');
  }

  // Sentences that only describe the slide's picture add nothing to a guide without slides.
  const DESCRIBES_SLIDE = /^(?:الكود الحرفي من السلايد|ده كود تعريف|السلايد دي في ملف الـ PDF عبارة عن صورة|صورة كود|سلايد فاصل|عنوان القسم)/;
  const explanationOf = slide => slide.explanation.filter(line => !DESCRIBES_SLIDE.test(line.trim()));
  const paragraphs = lines => lines.map(line => `<p>${format(line)}</p>`).join('');
  const orderedSteps = steps => `<ol class="ds-idea-steps">${steps.map(step => `<li>${format(step)}</li>`).join('')}</ol>`;

  const slideLink = slide => `
    <a href="lesson.html?lecture=${chapterId}&amp;slide=${slide.num}" class="ds-code-slide-link">
      <i data-lucide="presentation" aria-hidden="true"></i>
      <span>السلايد</span>
    </a>
  `;

  function examNoteHtml({examSpot}) {
    const notes = (examSpot?.items || []).map(({en, ar}) => ar || en).filter(Boolean).slice(0, 2);
    if (!notes.length) return '';
    return `
      <div class="ds-idea-exam">
        <span class="ds-idea-exam-tag">تنبيه امتحان (${esc(examSpot.tag || 'مهم')}):</span>
        <span>${notes.map(format).join(' — ')}</span>
      </div>
    `;
  }

  function easyGuideHtml({easyGuide: guide}) {
    if (!guide) return '';
    const lead = guide.analogy || guide.text;
    return `
      <div class="ds-theory-guide">
        <div class="ds-theory-guide-head">
          <i data-lucide="sparkles" aria-hidden="true"></i>
          <span>${esc(guide.title)}</span>
        </div>
        ${lead ? `<p>${format(lead)}</p>` : ''}
        ${guide.steps?.length ? orderedSteps(guide.steps) : ''}
      </div>
    `;
  }

  const matricesHtml = ({matrices = []}) => matrices.map(matrix => `
    <div class="ds-theory-matrix">
      ${matrix.label ? `<div class="ds-theory-mat-label">${esc(matrix.label)}</div>` : ''}
      <div class="ds-theory-mat-row">
        ${matrix.parts.map(part => `
          <div class="ds-theory-mat-part" dir="ltr">
            ${part.caption ? `<div class="ds-theory-mat-cap">${esc(part.caption)}</div>` : ''}
            <div class="ds-theory-mat-grid" style="grid-template-columns: repeat(${Number(part.cols) || 2}, minmax(0, 1fr));">
              ${(part.cells || []).map(cell => `<span class="ds-theory-mat-cell${cell.hl ? ' is-hl' : ''}">${esc(cell.t ?? cell)}</span>`).join('')}
            </div>
          </div>
        `).join('')}
      </div>
      ${matrix.note ? `<p class="ds-theory-mat-note">${format(matrix.note)}</p>` : ''}
    </div>
  `).join('');

  function theoryHtml(slide, id) {
    const explanation = explanationOf(slide);
    return `
      <article class="ds-theory-card" id="${id}">
        <header class="ds-theory-head">
          <div class="ds-theory-head-right">
            <div class="ds-code-entry-badges">
              <span class="ds-code-badge is-theory">فكرة نظرية</span>
              <span class="ds-code-badge is-slide" lang="en">SLIDE ${pad2(slide.num)}</span>
            </div>
            <h4>${esc(slide.title)}</h4>
          </div>
          ${slideLink(slide)}
        </header>
        <div class="ds-theory-body">
          ${explanation.length ? `<div class="ds-theory-prose">${paragraphs(explanation)}</div>` : ''}
          ${slide.points?.length ? `
            <ul class="ds-theory-points">
              ${slide.points.map(point => `
                <li>
                  <span class="ds-theory-pt-term">${esc(point.term)}</span>
                  <span class="ds-theory-pt-desc">${format(point.desc)}</span>
                </li>
              `).join('')}
            </ul>
          ` : ''}
          ${easyGuideHtml(slide)}
          ${matricesHtml(slide)}
          ${examNoteHtml(slide)}
        </div>
      </article>
    `;
  }

  // The idea comes before the code: its longer explanation when one is written, else the slide's own text.
  function ideaHtml(slide, label) {
    const idea = window.DS_CODE_DIAGRAMS.ideaForSlide(chapterId, slide.num);
    const explanation = explanationOf(slide);
    const steps = (title, body) => `
      <div class="ds-idea-steps-wrap">
        <div class="ds-idea-subhead">${title}</div>
        ${body}
      </div>
    `;
    const lead = (idea?.summary ? `<p class="ds-idea-lead">${format(idea.summary)}</p>` : '') +
      paragraphs(idea ? explanation.slice(0, 2) : explanation) ||
      `<p class="ds-idea-lead">التطبيق العملي بـ C++ على فكرة: <strong>${esc(slide.title || label)}</strong>.</p>`;

    if (idea?.steps?.length) return lead + steps('خطوات الفكرة قبل كتابة الكود:', orderedSteps(idea.steps));
    if (slide.points?.length) {
      const points = slide.points.slice(0, 4).map(point => `<li><strong>${esc(point.term)}:</strong> ${format(point.desc)}</li>`);
      return lead + steps('نقاط مهمة في هذا التطبيق:', `<ul class="ds-idea-points">${points.join('')}</ul>`);
    }
    if (slide.easyGuide?.steps?.length) return lead + steps(esc(slide.easyGuide.title), orderedSteps(slide.easyGuide.steps));
    return lead;
  }

  const lineNotesHtml = notes => `
    <div class="ds-lbl-box">
      <div class="ds-lbl-head">
        <span>شرح الكود سطر بسطر (${notes.length} ${notes.length <= 10 ? 'أسطر' : 'سطر'})</span>
      </div>
      <ol class="ds-lbl-list">
        ${notes.map((note, index) => `
          <li class="ds-lbl-item is-static">
            <span class="ds-lbl-idx" aria-hidden="true">${pad2(index + 1)}</span>
            <div class="ds-lbl-content">
              <code class="ds-lbl-code" lang="en" dir="ltr">${highlight(String(note.code || ''))}</code>
              <p class="ds-lbl-desc">${format(note.desc)}</p>
            </div>
          </li>
        `).join('')}
      </ol>
    </div>
  `;

  const traceHtml = trace => `
    <div class="ds-codes-trace">
      <div class="ds-codes-trace-head">
        <span>${esc(trace.title || 'جدول التتبع خطوة بخطوة (Dry-Run Trace)')}</span>
      </div>
      <div class="ds-codes-trace-table-wrap">
        <table class="ds-codes-trace-table">
          <thead><tr>${trace.cols.map(column => `<th>${esc(column)}</th>`).join('')}</tr></thead>
          <tbody>${trace.rows.map(row => `<tr>${row.map(cell => `<td>${format(cell)}</td>`).join('')}</tr>`).join('')}</tbody>
        </table>
      </div>
    </div>
  `;

  const outputHtml = output => `
    <div class="ds-codes-output">
      <div class="ds-codes-output-head">
        <i data-lucide="terminal" aria-hidden="true"></i>
        <span>مخرجات التنفيذ (Output)</span>
      </div>
      <pre lang="en" dir="ltr">${esc(output)}</pre>
    </div>
  `;

  const stageHead = (number, icon, label) => `
    <div class="ds-stage-head">
      <div class="ds-stage-label">
        <span class="ds-stage-step-pill" aria-hidden="true">${number}</span>
        <i data-lucide="${icon}" aria-hidden="true"></i>
        <span>${label}</span>
      </div>
    </div>
  `;

  function codeHtml(slide, block, blockIndex, id, number) {
    const diagram = window.DS_CODE_DIAGRAMS.diagramForSlide(chapterId, slide.num, blockIndex);
    const label = esc(block.label);
    const language = esc(block.lang);
    return `
      <article class="ds-code-entry" id="${id}">
        <header class="ds-code-entry-head">
          <div class="ds-code-entry-head-right">
            <span class="ds-code-entry-num" aria-hidden="true">${pad2(number)}</span>
            <div class="ds-code-entry-titles">
              <div class="ds-code-entry-badges">
                <span class="ds-code-badge is-code-tag">كود تطبيقي</span>
                <span class="ds-code-badge is-slide" lang="en">SLIDE ${pad2(slide.num)}</span>
                <span class="ds-code-badge" lang="en">${language}</span>
              </div>
              <h4>${label}</h4>
              ${slide.title === block.label ? '' : `<p class="ds-code-entry-sub">${esc(slide.title)}</p>`}
            </div>
          </div>
          <div class="ds-code-entry-actions">${slideLink(slide)}</div>
        </header>
        <div class="ds-code-entry-body">
          <section class="ds-stage" aria-label="فكرة الكود">
            ${stageHead(1, 'lightbulb', 'فكرة الكود قبل السطور')}
            <div class="ds-idea-box">
              ${ideaHtml(slide, block.label)}
              ${block.note ? `<div class="ds-idea-note"><strong>ملاحظة مهمة:</strong> ${format(block.note)}</div>` : ''}
              ${examNoteHtml(slide)}
            </div>
          </section>
          ${diagram ? `<section class="ds-stage" aria-label="الرسم التوضيحي">${diagram}</section>` : ''}
          <section class="ds-stage" aria-label="الكود والشرح سطر بسطر">
            ${stageHead(2, 'code-2', 'الكود الكامل والشرح سطر بسطر')}
            <div class="ds-code-card ds-codes-ide">
              <div class="ds-code-head">
                <div class="ds-code-head-right">
                  <span class="ds-ide-dots" aria-hidden="true"><i></i><i></i><i></i></span>
                  <span class="ds-code-lang" lang="en">${language}</span>
                  <span class="ds-ide-title">${label}</span>
                </div>
                <button type="button" class="ds-copy-code-btn" data-copy-code>
                  <i data-lucide="copy" aria-hidden="true"></i>
                  <span>نسخ الكود</span>
                </button>
              </div>
              <pre class="ds-code-pre" lang="en" dir="ltr"><code>${block.code.split('\n').map((line, index) =>
    `<span class="ds-cl is-static"><span class="ds-cl-num" aria-hidden="true">${index + 1}</span><span class="ds-cl-txt">${highlight(line)}</span></span>`).join('')}</code></pre>
            </div>
            ${lineNotesHtml(block.lines)}
            ${block.trace ? traceHtml(block.trace) : ''}
            ${block.output ? outputHtml(block.output) : ''}
          </section>
        </div>
      </article>
    `;
  }

  /* Builds the chapter as sections of items: {id, kind, slide, block, searchText, html}. */
  function buildSections(lesson) {
    let codeNumber = 0;
    const searchable = values => values.filter(Boolean).join(' ').toLowerCase();

    function itemsOf(slide) {
      const blocks = [slide.code || []].flat();
      if (!blocks.length) {
        const id = `ds-theory-${chapterId}-${slide.num}`;
        const points = (slide.points || []).flatMap(point => [point.term, point.desc]);
        return [{id, kind: 'theory', searchText: searchable([slide.title, slide.enTitle, ...explanationOf(slide), ...points]), html: theoryHtml(slide, id)}];
      }
      return blocks.map((block, index) => {
        const id = `ds-code-${chapterId}-${slide.num}-${index}`;
        codeNumber += 1;
        return {id, kind: 'code', searchText: searchable([block.label, slide.title, slide.enTitle, block.code]), html: codeHtml(slide, block, index, id, codeNumber)};
      });
    }

    return window.DS_CODE_DIAGRAMS.sectionsForLecture(chapterId).map(({title, intro, start, end}, index) => {
      const slides = lesson.slides.filter(slide => slide.num >= start && slide.num <= end && !window.DS_CODE_DIAGRAMS.shouldSkipSlide(chapterId, slide.num));
      const items = slides.flatMap(itemsOf);
      const count = kind => items.filter(item => item.kind === kind).length;
      return {id: `ds-sec-${chapterId}-${index + 1}`, title, intro, items, theory: count('theory'), codes: count('code')};
    }).filter(section => section.items.length);
  }

  const heroHtml = ({sections, theory, codes}) => `
    <section class="ds-codes-hero">
      <div class="ds-codes-hero-top">
        <div>
          <h2>${esc(chapter.full)}</h2>
          <details class="reader-summary">
            <summary>عن المحاضرة</summary>
            <p class="ds-codes-hero-sub">
              شرح كامل ومرتب لكل الشابتر بالتسلسل بدون أي تشتيت: بنبدأ بتقسيم النظري وشرح المفاهيم والرسومات، وكل فكرة عملية بعدها مباشرةً كودها الكامل بـ C++ مشروحاً سطر بسطر.
            </p>
          </details>
        </div>
      </div>
      <div class="ds-codes-stats">
        <div class="ds-codes-stat"><strong>${sections.length}</strong><span>أقسام تسلسلية مرتبة</span></div>
        <div class="ds-codes-stat"><strong>${theory}</strong><span>فكرة وشرح نظري</span></div>
        <div class="ds-codes-stat"><strong>${codes}</strong><span>كود C++ مشروح سطر بسطر</span></div>
      </div>
      <div class="ds-codes-hero-actions">
        <a href="lesson.html?lecture=${chapterId}" class="ds-codes-hero-link is-primary">
          <i data-lucide="columns-2" aria-hidden="true"></i>
          <span>افتح عرض السلايدات (سلايد بسلايد)</span>
        </a>
        <a href="quiz.html?chapter=${chapterId}" class="ds-codes-hero-link">
          <i data-lucide="check-circle-2" aria-hidden="true"></i>
          <span>حل كويز الشابتر ${chapterId}</span>
        </a>
      </div>
    </section>
  `;

  const toolbarHtml = ({theory, codes}) => `
    <div class="ds-codes-toolbar">
      <div class="ds-codes-search-wrap">
        <i data-lucide="search" aria-hidden="true"></i>
        <input type="search" id="ds-codes-search-input" class="ds-codes-search" placeholder="ابحث عن أي فكرة نظرية أو مصطلح أو دالة (مثل: ADT, Node, push, Binary Search)..." aria-label="بحث في الشابتر">
      </div>
      <div class="ds-codes-filters" role="group" aria-label="تصفية العرض">
        <button type="button" class="ds-codes-filter-btn is-active" data-guide-filter="all">
          <span>الشابتر كامل (${theory + codes})</span>
        </button>
        <button type="button" class="ds-codes-filter-btn" data-guide-filter="theory">
          <i data-lucide="book-open" aria-hidden="true"></i>
          <span>النظري والأفكار (${theory})</span>
        </button>
        <button type="button" class="ds-codes-filter-btn" data-guide-filter="code">
          <i data-lucide="code-2" aria-hidden="true"></i>
          <span>الأكواد فقط (${codes})</span>
        </button>
      </div>
    </div>
  `;

  const countChips = ({theory, codes}, theoryLabel, codeLabel) =>
    (theory ? `<span class="ds-toc-chip is-theory">${theory} ${theoryLabel}</span>` : '') +
    (codes ? `<span class="ds-toc-chip is-code">${codes} ${codeLabel}</span>` : '');

  const contentsHtml = ({sections}) => (sections.length > 1 ? `
    <nav class="ds-codes-toc" aria-label="خريطة أقسام الشابتر بالترتيب">
      <div class="ds-codes-toc-title">
        <span>خريطة الشابتر بالترتيب (${sections.length} أقسام)</span>
        <span class="ds-lbl-head-hint">اضغط على أي قسم للانتقال المباشر إليه</span>
      </div>
      <div class="ds-chap-toc-list">
        ${sections.map((section, index) => `
          <a href="#${section.id}" class="ds-chap-toc-row">
            <span class="ds-chap-toc-num">${pad2(index + 1)}</span>
            <span class="ds-chap-toc-name">${esc(section.title)}</span>
            <span class="ds-chap-toc-meta">${countChips(section, 'نظري', 'كود')}</span>
          </a>
        `).join('')}
      </div>
    </nav>
  ` : '');

  const sectionHtml = (section, index) => `
    <section class="ds-chap-section" id="${section.id}">
      <header class="ds-chap-sec-head">
        <div class="ds-chap-sec-head-top">
          <span class="ds-chap-sec-num">القسم ${pad2(index + 1)}</span>
          <div class="ds-chap-sec-counts">${countChips(section, 'فكرة نظرية', 'كود تطبيقي')}</div>
        </div>
        <h3>${esc(section.title)}</h3>
        ${section.intro ? `<p class="ds-chap-sec-intro">${format(section.intro)}</p>` : ''}
      </header>
      <div class="ds-chap-sec-flow">${section.items.map(item => item.html).join('')}</div>
    </section>
  `;

  function footerHtml() {
    const position = chapterIds.indexOf(chapterId);
    const [previous, next] = [chapterIds[position - 1], chapterIds[position + 1]];
    return (previous
      ? `<a href="codes.html?lecture=${previous}" class="ds-codes-hero-link"><i data-lucide="chevron-right" aria-hidden="true"></i><span>السابق: شابتر ${previous} (${esc(CHAPTERS[previous].short)})</span></a>`
      : '<span></span>') + (next
      ? `<a href="codes.html?lecture=${next}" class="ds-codes-hero-link is-primary"><span>التالي: شابتر ${next} (${esc(CHAPTERS[next].short)})</span><i data-lucide="chevron-left" aria-hidden="true"></i></a>`
      : '<span></span>');
  }

  // Another chapter, and the list of this chapter's sections.
  const toolsHtml = ({sections}) => page.menuHtml({
    name: 'chapter',
    icon: 'file-text',
    label: 'تغيير المحاضرة',
    options: chapterIds.map(id => ({value: id, text: `CH${id} ${CHAPTERS[id].short}`, isSelected: id === chapterId}))
  }) + (sections.length > 1 ? `
    <button type="button" class="paper-section-toggle" id="ds-codes-toc-toggle" title="فهرس الأكواد" aria-expanded="false" aria-controls="ds-codes-toc">
      <i data-lucide="layout-grid" class="paper-icon" aria-hidden="true"></i>
      <span>فهرس الأكواد</span>
    </button>
  ` : '');

  function bindTools() {
    const contents = byId('ds-codes-toc');
    const toggle = byId('ds-codes-toc-toggle');
    function showContents(isShown) {
      contents.hidden = !isShown;
      toggle.setAttribute('aria-expanded', String(isShown));
      if (isShown) contents.scrollIntoView({block: 'nearest'});
    }

    byId('ds-codes-tools').addEventListener('change', event => {
      window.location.assign(`codes.html?lecture=${event.target.value}`);
    });
    toggle?.addEventListener('click', () => showContents(contents.hidden));
    // Closing the list moves the page, so the section is found again afterwards.
    contents.addEventListener('click', event => {
      const link = event.target.closest('a');
      if (!link) return;
      requestAnimationFrame(() => {
        showContents(false);
        byId(link.hash.slice(1)).scrollIntoView({block: 'start', behavior: 'instant'});
      });
    });
  }

  // Search and the theory/code filter hide cards in place, and a section with nothing left.
  function bindFilters(sections) {
    const input = byId('ds-codes-search-input');
    const buttons = [...document.querySelectorAll('[data-guide-filter]')];
    const nothing = byId('ds-codes-no-match');
    let wanted = 'all';

    function apply() {
      const query = input.value.trim().toLowerCase();
      let isEmpty = true;
      for (const section of sections) {
        const visible = section.items.filter(item => (wanted === 'all' || item.kind === wanted) && item.searchText.includes(query));
        for (const item of section.items) byId(item.id).hidden = !visible.includes(item);
        byId(section.id).hidden = !visible.length;
        if (visible.length) isEmpty = false;
      }
      nothing.hidden = !isEmpty;
    }

    input.addEventListener('input', apply);
    buttons.forEach(button => button.addEventListener('click', () => {
      wanted = button.dataset.guideFilter;
      buttons.forEach(other => other.classList.toggle('is-active', other === button));
      apply();
    }));
  }

  function showProgress() {
    const distance = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    byId('ds-codes-progress').style.width = `${Math.min(100, Math.round((window.scrollY / distance) * 100))}%`;
  }

  async function start() {
    page.initFontSize({key: 'sem2_ds_codes_font_scale', min: 0.84, max: 1.36});
    byId('ds-codes-print').addEventListener('click', () => window.print());
    window.addEventListener('scroll', showProgress, {passive: true});

    await page.loadScripts([`data/lec-${chapterId}.js`]);
    const lesson = window.DS_SLIDE_LESSONS?.[chapterId];
    const mount = byId('ds-codes-mount');
    if (!lesson) {
      mount.innerHTML = '<div class="ds-codes-empty"><h3>تعذّر تحميل ملف الشابتر</h3><p>تحقق من الاتصال وأعد المحاولة.</p></div>';
      return;
    }

    const sections = buildSections(lesson);
    const total = name => sections.reduce((sum, section) => sum + section[name], 0);
    const guide = {sections, theory: total('theory'), codes: total('codes')};
    page.showTitle(chapter.full, `شرح وأكواد ${chapter.short} | Data Structures — Kernal`);
    byId('ds-codes-pill').textContent = `CS213 · CH ${pad2(chapterId)} · GUIDE`;
    byId('ds-codes-tools').innerHTML = toolsHtml(guide);
    byId('ds-codes-hero').innerHTML = heroHtml(guide);
    byId('ds-codes-toolbar').innerHTML = toolbarHtml(guide);
    byId('ds-codes-toc').innerHTML = contentsHtml(guide);
    mount.innerHTML = `
      ${sections.map(sectionHtml).join('')}
      <div id="ds-codes-no-match" class="ds-codes-empty" hidden><h3>لا توجد نتائج مطابقة للبحث</h3><p>جرّب كلمة بحث أخرى أو اختر «الشابتر كامل».</p></div>
    `;
    byId('ds-codes-footer-nav').innerHTML = footerHtml();
    byId('ds-codes-footer-nav').hidden = false;
    page.icons(byId('ds-codes-main'));

    bindTools();
    bindFilters(sections);
    mount.addEventListener('click', event => {
      const button = event.target.closest('[data-copy-code]');
      if (!button) return;
      const lines = [...button.closest('.ds-code-card').querySelectorAll('.ds-cl-txt')];
      page.copyText(lines.map(line => line.textContent.replace(/^\u00a0$/, '')).join('\n'), button);
    });
    window.PortalStudyRecorder.forPage('data-structure', `study/ds/codes.html?lecture=${chapterId}`).open('code-guide');
  }

  start();
})();
