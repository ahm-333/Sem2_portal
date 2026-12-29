/* Expected questions of Computer Graphics: solved problems, short questions, and how often each topic is asked. */
(function () {
  'use strict';

  const portal = window.KernalPortal;
  const {one, escape, icon, dialog} = portal;
  const two = number => String(number).padStart(2, '0');

  let data = null;
  let loading = null;
  // What the student left open stays open until the page closes.
  const state = {
    tab: 'problems',
    problemKind: 'all',
    questionType: 'all',
    questionPriority: 'all',
    questionChapter: 'all',
    topicKind: 'all',
    open: new Set(['lp-1', 'lp-7', 'eq-1', 'eq-6'])
  };

  /* Drawings. They read from left to right, and take their colours from the page. */

  function lineOnGrid({x: [xMin, xMax], y: [yMin, yMax], points, title}) {
    const columns = xMax - xMin + 1;
    const rows = yMax - yMin + 1;
    const left = 38;
    const top = 26;
    const cellWidth = Math.min(28, Math.floor(310 / columns));
    const cellHeight = Math.min(24, Math.floor(200 / rows));
    const width = left + columns * cellWidth + 18;
    const height = top + rows * cellHeight + 26;
    const cornerOf = (x, y) => [left + (x - xMin) * cellWidth, top + (yMax - y) * cellHeight];
    const centreOf = (x, y) => {
      const [cornerX, cornerY] = cornerOf(x, y);
      return [cornerX + (cellWidth - 3) / 2, cornerY + (cellHeight - 3) / 2];
    };
    const drawn = new Set(points.map(String));
    const parts = [];
    for (let x = xMin; x <= xMax; x += 1) {
      for (let y = yMin; y <= yMax; y += 1) {
        const [cornerX, cornerY] = cornerOf(x, y);
        parts.push(`<rect x="${cornerX}" y="${cornerY}" width="${cellWidth - 3}" height="${cellHeight - 3}" rx="3" fill="${drawn.has(`${x},${y}`) ? 'var(--accent)' : 'var(--paper)'}" stroke="var(--line-strong)"/>`);
      }
      parts.push(`<text x="${centreOf(x, yMin)[0]}" y="${top + rows * cellHeight + 14}" text-anchor="middle" fill="var(--dim)" font-size="9">${x}</text>`);
    }
    for (let y = yMin; y <= yMax; y += 1) {
      parts.push(`<text x="${left - 8}" y="${centreOf(xMin, y)[1] + 3}" text-anchor="end" fill="var(--dim)" font-size="9">${y}</text>`);
    }
    const [x1, y1] = centreOf(...points[0]);
    const [x2, y2] = centreOf(...points.at(-1));
    return `<svg class="cg-exp-plot-svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="${escape(title)}">
      <text x="${width / 2}" y="15" text-anchor="middle" fill="var(--muted)" font-size="10.5" font-weight="700">${escape(title)}</text>
      ${parts.join('')}
      <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="var(--accent-2, #86b3a1)" stroke-width="2.2" stroke-dasharray="5 3"/>
    </svg>`;
  }

  // Each computed point is repeated in the other seven parts of the circle.
  function circleInOctants({radius, points, centre, title}) {
    const x0 = 165;
    const y0 = 128;
    const scale = Math.min(9.5, 92 / radius);
    const dots = points.flatMap(([x, y]) => (
      [[x, y], [-x, y], [x, -y], [-x, -y], [y, x], [-y, x], [y, -x], [-y, -x]].map(([dotX, dotY], index) => (
        `<circle cx="${x0 + dotX * scale}" cy="${y0 - dotY * scale}" r="${index ? 2.6 : 4.2}" fill="${index ? 'var(--accent-2, #86b3a1)' : 'var(--accent)'}"/>`
      ))
    ));
    return `<svg class="cg-exp-plot-svg" viewBox="0 0 330 245" role="img" aria-label="${escape(title)}">
      <text x="165" y="16" text-anchor="middle" fill="var(--muted)" font-size="10.5" font-weight="700">${escape(title)}</text>
      <circle cx="${x0}" cy="${y0}" r="${radius * scale}" fill="none" stroke="var(--line-strong)" stroke-width="1.3"/>
      <line x1="48" y1="${y0}" x2="282" y2="${y0}" stroke="var(--line)" stroke-dasharray="4 3"/>
      <line x1="${x0}" y1="26" x2="${x0}" y2="230" stroke="var(--line)" stroke-dasharray="4 3"/>
      <line x1="${x0 - 72}" y1="${y0 - 72}" x2="${x0 + 72}" y2="${y0 + 72}" stroke="var(--line)" stroke-dasharray="3 3"/>
      <line x1="${x0 - 72}" y1="${y0 + 72}" x2="${x0 + 72}" y2="${y0 - 72}" stroke="var(--line)" stroke-dasharray="3 3"/>
      ${dots.join('')}
      <circle cx="${x0}" cy="${y0}" r="3.5" fill="var(--ink)"/>
      <text x="${x0 + 7}" y="${y0 + 13}" fill="var(--muted)" font-size="9.5" font-weight="700">${escape(centre)}</text>
      <text x="${x0 + 42}" y="${y0 - radius * scale - 4}" fill="var(--accent)" font-size="9.5" font-weight="800">Octant 1 (Computed)</text>
    </svg>`;
  }

  function drawing(name) {
    const plot = data.plots[name];
    if (typeof plot === 'string') return plot;
    return plot.radius ? circleInOctants(plot) : lineOnGrid(plot);
  }

  /* Parts that several cards use */

  // hl lists the highlighted cells as "row,column".
  function matrixEquation(parts) {
    return `<div class="cg-mat-eq" dir="ltr">${parts.map(({op, rows, hl = [], label}) => {
      if (op) return `<span class="cg-mat-op">${escape(op)}</span>`;
      const cells = rows.flatMap((row, rowIndex) => row.map((cell, columnIndex) => (
        `<span class="cg-mat-cell${hl.includes(`${rowIndex},${columnIndex}`) ? ' is-hl' : ''}">${escape(cell)}</span>`
      )));
      return `<div class="cg-mat-block">
        ${label ? `<span class="cg-mat-caption">${escape(label)}</span>` : ''}
        <div class="cg-mat-bracket" style="--mat-cols:${rows[0].length}">${cells.join('')}</div>
      </div>`;
    }).join('')}</div>`;
  }

  // Buttons that narrow a list down: {value: name}.
  function filterButtons(field, label, options) {
    return `<div class="cg-exp-filters" role="group" aria-label="${label}">
      ${Object.entries(options).map(([value, name]) => `<button type="button" data-expected-filter="${field}" data-value="${value}" aria-pressed="${state[field] === value}">${name}</button>`).join('')}
    </div>`;
  }

  function openButton(id, isOpen, [showIcon, showText], [hideIcon, hideText]) {
    return `<button type="button" class="cg-exp-toggle-btn ${isOpen ? 'is-active' : ''}" data-expected-open="${id}" aria-expanded="${isOpen}">
      ${icon(isOpen ? hideIcon : showIcon)}
      <span>${isOpen ? hideText : showText}</span>
    </button>`;
  }

  function verbatim(text, options = []) {
    return `<div class="cg-exp-verbatim" lang="en" dir="ltr">
      <span class="cg-exp-verbatim-tag">Exact Lecture / Exam Question</span>
      <p>${escape(text)}</p>
      ${options.length ? `<div class="cg-exp-inline-opts">${options.map(option => `<span>${escape(option)}</span>`).join('')}</div>` : ''}
    </div>`;
  }

  const reason = text => `<div class="cg-exp-why-expected">
    ${icon('sparkles')}
    <div><strong>ليه السؤال ده متوقع؟</strong> <span>${escape(text)}</span></div>
  </div>`;

  function section({kicker, title, text, filters = '', rest = ''}) {
    return `<section class="cg-exp-section">
      <div class="cg-exp-sec-head">
        <div><span class="cg-exp-sec-kicker" lang="en" dir="ltr">${kicker}</span><h3>${title}</h3><p>${text}</p></div>
        ${filters}
      </div>
      ${rest}
    </section>`;
  }

  /* Solved problems */

  const PROBLEM_KINDS = {line: 'الخط', circle: 'الدائرة', '2d': 'التحويلات 2D', '3d': 'التحويلات 3D'};

  function modelSolution({modelMatrices = [], modelTable, plotKey}) {
    return `<div class="cg-exp-model-split">
      <div class="cg-exp-model-left">
        ${modelMatrices.length ? `<div class="cg-exp-matrices-stack">${modelMatrices.map(({title, stepsStrip = [], eq, body}) => `<div class="cg-exp-matrix-box">
          <div class="cg-exp-sol-label">${escape(title)}</div>
          ${stepsStrip.length ? `<div class="cg-exp-steps-strip">${stepsStrip.map((step, index) => `<span class="cg-exp-step-chip${index ? '' : ' is-hl'}">${escape(step)}</span>`).join('')}</div>` : ''}
          ${eq ? matrixEquation(eq) : `<pre class="cg-exp-matrix-pre" dir="ltr">${escape(body)}</pre>`}
        </div>`).join('')}</div>` : ''}
        ${modelTable ? `<div class="cg-exp-model-table-wrap">
          <div class="cg-exp-sol-label">${escape(modelTable.title)}</div>
          <div class="cg-exp-table-scroll"><table class="cg-exp-model-table">
            <thead><tr>${modelTable.headers.map(header => `<th lang="en">${escape(header)}</th>`).join('')}</tr></thead>
            <tbody>${modelTable.rows.map(row => `<tr>${row.map(cell => `<td dir="ltr">${escape(cell)}</td>`).join('')}</tr>`).join('')}</tbody>
          </table></div>
        </div>` : ''}
      </div>
      ${plotKey ? `<div class="cg-exp-plot-card"><div class="cg-exp-sol-label">الرسمة التوضيحية للحل (Plot)</div>${drawing(plotKey)}</div>` : ''}
    </div>`;
  }

  function problemCard(problem, index, isOpen) {
    return `<article class="cg-exp-v-card ${isOpen ? 'is-open' : ''}">
      <div class="cg-exp-v-top">
        <div class="cg-exp-v-badges">
          <span class="cg-exp-prob-num" lang="en">P${two(index + 1)}</span>
          <span class="cg-exp-ch-pill">${escape(problem.chapterLabel)}</span>
          <span class="cg-exp-prob-badge">${escape(problem.sourceBadge)}</span>
          <span class="cg-exp-prob-tag">${escape(problem.statusBadge)}</span>
        </div>
        <h4 class="cg-exp-v-title">${escape(problem.title)}</h4>
      </div>
      ${verbatim(problem.verbatim)}
      ${reason(problem.whyExpected)}
      <div class="cg-exp-prob-actions">
        ${openButton(problem.id, isOpen, ['chevron-down', 'اعرض الحل النموذجي (الجدول + الرسمة)'], ['chevron-up', 'إخفاء الحل النموذجي'])}
        <a href="${escape(problem.labUrl)}" class="cg-exp-lab-btn">${icon('calculator')}<span>${escape(problem.labLabel)}</span></a>
      </div>
      ${isOpen ? `<div class="cg-exp-sol-stack">
        <div class="cg-exp-sol-block is-given">
          <span class="cg-exp-sol-label">1) المعطيات والقانون (Given &amp; Formula)</span>
          <div class="cg-exp-sol-math" dir="ltr">${escape(problem.given)}</div>
          <div class="cg-exp-sol-math is-accent" dir="ltr">${escape(problem.formula)}</div>
        </div>
        ${modelSolution(problem)}
        <div class="cg-exp-sol-block is-final">
          <span class="cg-exp-sol-label">الناتج النهائي والتحقق (Final Answer)</span>
          <p>${escape(problem.finalAnswer)}</p>
        </div>
        ${problem.trap ? `<div class="cg-exp-sol-block is-trap"><span class="cg-exp-sol-label">فخ الامتحان (انتبه!)</span><p>${escape(problem.trap)}</p></div>` : ''}
      </div>` : ''}
    </article>`;
  }

  function problemsTab({kind = state.problemKind, isOpen = id => state.open.has(id)} = {}) {
    const {problems} = data;
    const names = Object.entries(PROBLEM_KINDS).map(([key, name]) => [key, `${name} (${problems.filter(({category}) => category === key).length})`]);
    return section({
      kicker: 'MODEL EXAM SOLUTIONS · TABLES + PLOTS · 100% EXPECTED',
      title: 'مسائل المحاضرات والامتحانات بالحل النموذجي (الجدول + الرسمة)',
      text: 'كل مسألة بنصها الإنجليزي الأصلي وحلها الكامل زي ورقة الإجابة النموذجية: المعطيات، الجدول، المصفوفات، والرسمة التوضيحية.',
      // Numbers such as "2d" would move to the front of an object, so the order is written out.
      filters: filterButtons('problemKind', 'تصفية المسائل حسب الفصل', Object.fromEntries([['all', `الكل (${problems.length})`], ...names])),
      rest: `<div class="cg-exp-v-list">
        ${problems.filter(({category}) => kind === 'all' || category === kind).map((problem, index) => problemCard(problem, index, isOpen(problem.id))).join('')}
      </div>`
    });
  }

  /* Short questions */

  const PRIORITIES = {
    all: () => true,
    recent: ({recent}) => Boolean(recent),
    must: ({prob}) => prob >= 95
  };

  function questionCard(question, index, isOpen) {
    const {prob} = question;
    const level = prob >= 95 ? 'is-must' : prob >= 90 ? 'is-high' : 'is-med';
    return `<article class="cg-exp-v-card ${isOpen ? 'is-open' : ''}">
      <div class="cg-exp-v-top">
        <div class="cg-exp-v-badges">
          <span class="cg-exp-prob-num" lang="en">Q${two(index + 1)}</span>
          <span class="cg-exp-prob-pct ${level}">احتمالية الظهور: ${prob}%</span>
          <span class="cg-exp-ch-pill">${escape(question.chapterLabel)}</span>
          <span class="cg-exp-type-pill is-${question.qType}">${escape(question.qTypeLabel)}</span>
          ${question.recencyTag ? `<span class="cg-exp-recency-pill">${escape(question.recencyTag)}</span>` : ''}
          <span class="cg-exp-prob-badge" lang="en" dir="ltr">${escape(question.sources)}</span>
        </div>
      </div>
      ${verbatim(question.verbatim, question.options)}
      ${reason(question.whyExpected)}
      <div class="cg-exp-prob-actions">
        ${openButton(question.id, isOpen, ['eye', 'اعرض الإجابة والشرح المنظم'], ['eye-off', 'إخفاء الإجابة والشرح'])}
      </div>
      ${isOpen ? `<div class="cg-exp-sol-stack">
        <div class="cg-exp-sol-block is-final">
          <span class="cg-exp-sol-label">الإجابة الصحيحة (Correct Answer)</span>
          <p class="cg-exp-answer" lang="en" dir="ltr">${escape(question.answer)}</p>
        </div>
        <div class="cg-exp-sol-block is-steps">
          <span class="cg-exp-sol-label">الشرح المنظم خطوة بخطوة</span>
          <ol class="cg-exp-step-cards">
            ${question.steps.map((step, stepIndex) => `<li><span class="cg-exp-step-idx" lang="en">${two(stepIndex + 1)}</span><span class="cg-exp-step-txt">${escape(step)}</span></li>`).join('')}
          </ol>
        </div>
        ${question.trap ? `<div class="cg-exp-sol-block is-trap"><span class="cg-exp-sol-label">تنبيه مهم للامتحان</span><p>${escape(question.trap)}</p></div>` : ''}
      </div>` : ''}
    </article>`;
  }

  function questionsTab({filters = state, isOpen = id => state.open.has(id)} = {}) {
    const {questions} = data;
    const count = test => questions.filter(test).length;
    const ofType = type => count(({qType}) => qType === type);
    const chapters = [1, 2, 3, 4, 5].map(number => [`ch${number}`, `الفصل ${number} (${count(({chapter}) => chapter === `ch${number}`)})`]);
    const shown = questions.filter(question => (
      ['all', question.chapter].includes(filters.questionChapter)
      && ['all', question.qType].includes(filters.questionType)
      && PRIORITIES[filters.questionPriority](question)
    ));
    return section({
      kicker: 'VERBATIM RECURRING QUESTIONS · 2025–2026 &amp; LECTURES FOCUS',
      title: 'أسئلة الاختياري والصح والغلط والأكمل المتوقعة بالنص الحرفي',
      text: 'تركيز مباشر على امتحانات 2025 و 2026 ونصوص المحاضرات الحرفية مع نسبة احتمالية ظهور كل سؤال وسبب توقعه.',
      rest: `<div class="cg-exp-filter-bars">
        ${filterButtons('questionType', 'تصفية بنوع السؤال', {
          all: `كل الأنواع (${questions.length})`,
          mcq: `اختياري MCQ (${ofType('mcq')})`,
          tf: `صح وغلط T/F (${ofType('tf')})`,
          complete: `أكمل Complete (${ofType('complete')})`
        })}
        ${filterButtons('questionPriority', 'تصفية بالأولوية والسنين القريبة', {
          all: 'كل الأولويات',
          recent: `امتحانات 2025 و 2026 (${count(PRIORITIES.recent)})`,
          must: `احتمالية 95%+ (${count(PRIORITIES.must)})`
        })}
        ${filterButtons('questionChapter', 'تصفية بالفصل', {all: 'كل الفصول', ...Object.fromEntries(chapters)})}
      </div>
      <div class="cg-exp-v-list">
        ${shown.map((question, index) => questionCard(question, index, isOpen(question.id))).join('') || '<div class="cg-exp-empty">لا توجد أسئلة مطابقة لهذا التصنيف — جرّب اختيار "الكل".</div>'}
      </div>`
    });
  }

  /* Topics */

  function topicRow({title, chapter, pct, exams, totalExams, hits, focus, quizUrl, labUrl}) {
    const [level, levelName] = pct >= 90 ? ['is-must', 'مضمون جداً'] : pct >= 70 ? ['is-high', 'متكرر بقوة'] : ['is-med', 'متوقع'];
    return `<article class="cg-exp-topic-row">
      <div class="cg-exp-topic-top">
        <div class="cg-exp-topic-title-wrap">
          <span class="cg-exp-ch-pill">${escape(chapter)}</span>
          <span class="cg-exp-tier-pill ${level}">${levelName}</span>
          <h4 dir="auto">${escape(title)}</h4>
        </div>
        <div class="cg-exp-topic-stat" lang="en" dir="ltr">
          <strong>${pct}%</strong>
          <span>${exams}/${totalExams} exams · ${hits} Qs</span>
        </div>
      </div>
      <div class="cg-exp-bar-track" aria-hidden="true"><div class="cg-exp-bar-fill ${level}" style="width:${pct}%"></div></div>
      <div class="cg-exp-topic-foot">
        <p>${escape(focus)}</p>
        <div class="cg-exp-topic-links">
          ${labUrl ? `<a href="${escape(labUrl)}" class="cg-exp-mini-link">${icon('calculator')}<span>ورشة المسائل</span></a>` : ''}
          <a href="${escape(quizUrl)}" class="cg-exp-mini-link is-accent">${icon('circle-check')}<span>تدرّب الآن</span></a>
        </div>
      </div>
    </article>`;
  }

  function topicsTab({kind = state.topicKind} = {}) {
    const isShown = topic => kind === 'all' || (kind === 'must' ? topic.pct >= 90 : topic.kind === kind);
    return section({
      kicker: '13-EXAM FREQUENCY ANALYTICS (2020–2026)',
      title: 'خريطة احتمالية ظهور كل موضوع في الامتحان',
      text: 'مبنية على 547 سؤالاً داخل المنهج عبر 7 ميدتيرم (شامل نوفمبر 2026) + 6 فاينل (بعد استبعاد 46 سؤالاً محذوفاً).',
      filters: filterButtons('topicKind', 'تصفية الموضوعات', {
        all: `الكل (${data.topics.length})`,
        must: 'مضمون 90%+',
        problem: 'مسائل وخوارزميات',
        theory: 'نظري ومصطلحات'
      }),
      rest: `<div class="cg-exp-topics-list">${data.topics.filter(isShown).map(topicRow).join('')}</div>`
    });
  }

  /* The panel */

  const TABS = {
    problems: {icon: 'calculator', name: () => `مسائل المحاضرات والامتحانات (${data.problems.length})`, draw: problemsTab},
    questions: {icon: 'circle-check', name: () => `الاختياري والصح والغلط (${data.questions.length})`, draw: questionsTab},
    topics: {icon: 'sparkles', name: () => `خريطة تكرار الموضوعات (${data.topics.length})`, draw: topicsTab}
  };

  function numberCards(cards) {
    return `<section class="cg-exp-kpi-grid" aria-label="ملخص تحليل الامتحانات السابقة">
      ${cards.map(([name, value, note = '', className = '']) => `<div class="cg-exp-kpi-card ${className}">
        <span class="cg-exp-kpi-label">${name}</span>
        <strong class="cg-exp-kpi-val" lang="en">${value}</strong>
        ${note ? `<span class="cg-exp-kpi-sub">${note}</span>` : ''}
      </div>`).join('')}
    </section>`;
  }

  function draw() {
    one('#cg-expected-dashboard-mount').innerHTML = `<div class="cg-exp-dash">
      ${numberCards([
        ['الامتحانات المحلّلة', 13, '7 ميدتيرم (شامل 2026) + 6 فاينل'],
        ['أسئلة داخل المنهج', 547, 'استبعاد 46 سؤالاً محذوفاً تلقائياً'],
        ['مسائل بالحل النموذجي', data.problems.length, 'جدول + مصفوفات + رسمة كاملة', 'is-accent'],
        ['أسئلة اختياري وصح وغلط وأكمل', data.questions.length, 'تركيز 2025 و 2026 + المحاضرات بالنص', 'is-sage']
      ])}
      <div class="cg-exp-print-row">
        <nav class="cg-exp-section-tabs" role="tablist" aria-label="أقسام داشبورد الأسئلة المتوقعة">
          ${Object.entries(TABS).map(([tab, {icon: iconName, name}]) => `<button type="button" role="tab" class="cg-exp-tab-btn ${state.tab === tab ? 'is-active' : ''}" data-expected-tab="${tab}" aria-selected="${state.tab === tab}">
            ${icon(iconName)}<span>${name()}</span>
          </button>`).join('')}
        </nav>
        <button type="button" class="btn quiet" id="cg-exp-print-btn" title="طباعة الداشبورد بالألوان أو حفظه PDF">
          ${icon('printer')}<span>طباعة بالألوان (PDF)</span>
        </button>
      </div>
      ${TABS[state.tab].draw()}
    </div>`;
  }

  // Redrawn in place, so the pressed button keeps the focus.
  function redraw(selector) {
    draw();
    one(selector, dialog.element)?.focus({preventScroll: true});
  }
  portal.onClick('[data-expected-tab]', ({dataset}) => {
    state.tab = dataset.expectedTab;
    redraw(`[data-expected-tab="${state.tab}"]`);
  });
  portal.onClick('[data-expected-filter]', ({dataset}) => {
    state[dataset.expectedFilter] = dataset.value;
    redraw(`[data-expected-filter="${dataset.expectedFilter}"][data-value="${dataset.value}"]`);
  });
  portal.onClick('[data-expected-open]', ({dataset}) => {
    const id = dataset.expectedOpen;
    if (!state.open.delete(id)) state.open.add(id);
    redraw(`[data-expected-open="${id}"]`);
  });

  /* Printing: everything solved, whatever is open on the screen */

  function print() {
    const everything = {isOpen: () => true};
    const noFilters = {questionType: 'all', questionPriority: 'all', questionChapter: 'all'};
    const {problems, questions} = data;
    const part = (title, content, className = '') => `<div class="kernal-print-part ${className}"><h2 class="kernal-print-part-title">${title}</h2>${content}</div>`;
    const booklet = document.createElement('div');
    booklet.id = 'cg-exp-print-booklet';
    booklet.className = 'kernal-print-booklet cg-exp-dash';
    booklet.innerHTML = `
      <header class="kernal-print-cover">
        <div class="kernal-print-cover-meta" lang="en">KERNAL · CS222 COMPUTER GRAPHICS · EXPECTED EXAM GUIDE</div>
        <h1>الملف الشامل للأسئلة المتوقعة ومسائل المحاضرات المحلولة</h1>
        <p>تحليل 13 امتحان سابق (2020–2026 · شامل ميدتيرم نوفمبر 2026) · ${problems.length} مسألة محلولة بالجدول والمصفوفات والرسمة · ${questions.length} سؤال اختياري وصح وغلط وأكمل محلول ومشروح · خريطة تكرار الموضوعات.</p>
      </header>
      ${numberCards([
        ['الامتحانات المحلّلة', 13],
        ['أسئلة داخل المنهج', 547],
        ['مسائل محلولة', problems.length, '', 'is-accent'],
        ['أسئلة متوقعة محلولة', questions.length, '', 'is-sage']
      ])}
      ${part(`القسم الأول: جميع مسائل المحاضرات والامتحانات بالحل النموذجي (${problems.length})`, problemsTab({kind: 'all', ...everything}))}
      ${part(`القسم الثاني: جميع أسئلة الاختياري والصح والغلط وأكمل محلولة ومشروحة (${questions.length})`, questionsTab({filters: noFilters, ...everything}), 'is-two-col')}
      ${part('القسم الثالث: خريطة تكرار الموضوعات في الامتحانات', topicsTab({kind: 'all'}))}`;
    document.body.append(booklet);
    document.body.classList.add('kernal-printing-booklet');
    window.addEventListener('afterprint', () => {
      document.body.classList.remove('kernal-printing-booklet');
      booklet.remove();
    }, {once: true});
    // The browser lays the booklet out before the print window measures it.
    window.setTimeout(() => window.print(), 100);
  }
  portal.onClick('#cg-exp-print-btn', print);

  // The questions are loaded when they are first opened.
  async function open() {
    dialog.open('expected', 'الأسئلة المتوقعة والمسائل المحلولة', '<div id="cg-expected-dashboard-mount" class="notes-addon" role="region" aria-label="الأسئلة المتوقعة">جارٍ تحميل الأسئلة…</div>');
    try {
      loading ||= portal.loadScript('study/cg/data/expected-questions.js');
      await loading;
      data = window.CG_EXPECTED_QUESTIONS;
      if (dialog.isOpen('expected')) draw();
    } catch {
      loading = null;
      if (dialog.isOpen('expected')) one('#cg-expected-dashboard-mount').textContent = 'تعذّر تحميل الأسئلة. جرّب تفتح القسم مرة تانية.';
    }
  }
  portal.onClick('[data-action="expected"]', open);

  portal.expectedQuestions = {open};
})();
