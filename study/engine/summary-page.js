/* The summary page: one lecture's ruled notebook sheet, with filters, a memory test and printing.
 *
 * A course starts it from its summary-config.js:
 *   courseId, storagePrefix   the course in the portal's data, and the prefix of the student's preferences
 *   order, summaries          lecture ids in reading order, and their summaries
 *   examStatus                topic title -> {hit, label}: whether and where the topic came in an exam
 */
(function () {
  'use strict';

  const esc = window.PortalUI.escapeHtml;
  const {page, text} = window.KernalStudy;
  const {toLines} = text;
  const byId = id => document.getElementById(id);

  const format = text.createFormatter({
    term: html => `<span class="cg-sum-en-tok" lang="en" dir="ltr">${html}</span>`,
    formula: html => `<span class="cg-sum-math-tok" lang="en" dir="ltr">${html}</span>`,
    bold: html => `<mark class="cg-sum-hl">${html}</mark>`,
    isCodeFormula: () => true
  });

  // "Term: explanation" shows its term highlighted.
  function leadLine(value) {
    const line = String(value).trim();
    const colon = line.indexOf(':');
    if (colon < 2 || colon > 64) return esc(line);
    return `<mark class="cg-hw-lead-hl">${esc(line.slice(0, colon + 1))}</mark>${esc(line.slice(colon + 1))}`;
  }

  const arabicLine = line => `<p class="cg-hw-ink-blue"><span class="cg-hw-arrow">←</span> ${format(line)}</p>`;

  const SECTIONS = [
    {id: 'all', icon: 'layers', label: 'الكل'},
    {id: 'concepts', icon: 'book-open', label: 'التعريفات والنقط'},
    {id: 'comparisons', icon: 'columns-2', label: 'المقارنات'},
    {id: 'formulas', icon: 'calculator', label: 'القوانين'},
    {id: 'traps', icon: 'alert-triangle', label: 'الأفخاخ'},
    {id: 'exam', icon: 'check-circle-2', label: 'أسئلة الامتحان'}
  ];

  // Each English line with its Arabic note right underneath.
  function pairedLinesHtml(english, arabic) {
    return Array.from({length: Math.max(english.length, arabic.length)}, (_, index) => `
      <div class="cg-hw-pair">
        ${english[index] ? `<p class="cg-hw-ink-black" lang="en" dir="ltr"><span class="cg-hw-bullet">•</span> ${leadLine(english[index])}</p>` : ''}
        ${arabic[index] ? `<p class="cg-hw-ink-blue" dir="rtl"><span class="cg-hw-arrow">←</span> ${format(arabic[index])}</p>` : ''}
      </div>
    `).join('');
  }

  function tableHtml({title, headers, rows}, {className = '', header, cell}) {
    return `
      <div class="cg-hw-table-block">
        <h4 class="cg-hw-sub-title">${format(title)}</h4>
        <div class="cg-hw-table-wrap">
          <table class="cg-hw-table ${className}">
            <thead><tr>${headers.map(header).join('')}</tr></thead>
            <tbody>${rows.map(row => `<tr>${row.map(cell).join('')}</tr>`).join('')}</tbody>
          </table>
        </div>
      </div>
    `;
  }

  const comparisonHtml = comparison => tableHtml(comparison, {
    header: value => `<th>${format(value)}</th>`,
    cell: value => (Array.isArray(value)
      ? `<td><div class="cg-sum-cell-stack">${value.map(line => `<div>${format(line)}</div>`).join('')}</div></td>`
      : `<td>${format(value)}</td>`)
  });

  const traceHtml = trace => tableHtml(trace, {
    className: 'is-mono',
    header: value => `<th lang="en">${esc(value)}</th>`,
    cell: value => `<td lang="en" dir="ltr">${esc(value)}</td>`
  });

  function conceptHtml(concept, index, status) {
    const badge = status
      ? `<span class="cg-hw-exam-pill ${status.hit ? 'is-hit' : 'is-base'}">${esc(status.label)}</span>`
      : concept.tag ? `<span class="cg-hw-margin-note">${esc(concept.tag)}</span>` : '';
    return `
      <article class="cg-hw-topic">
        <div class="cg-hw-topic-head">
          <div class="cg-hw-topic-title-wrap" dir="ltr" lang="en">
            <span class="cg-hw-topic-num">${index + 1}.</span>
            <h4 class="cg-hw-topic-title">${esc(concept.term.replace(/^\d+\.\s*/, ''))}</h4>
          </div>
          <div class="cg-hw-topic-pills">${badge}</div>
        </div>
        <div class="cg-hw-topic-body" data-recall-target>${pairedLinesHtml(toLines(concept.enPoints || concept.en), toLines(concept.arPoints || concept.ar))}</div>
      </article>
    `;
  }

  const formulaHtml = formula => `
    <article class="cg-hw-topic">
      <h4 class="cg-hw-sub-title">${format(formula.title)}</h4>
      <div class="cg-hw-topic-body" data-recall-target>
        <div class="cg-hw-formula-box" lang="en" dir="ltr">
          ${toLines(formula.lines || formula.formula).map(line => `<div class="cg-hw-formula-line">${leadLine(line)}</div>`).join('')}
        </div>
        ${toLines(formula.steps || formula.note).map(arabicLine).join('')}
      </div>
    </article>
  `;

  const trapHtml = trap => `
    <article class="cg-hw-trap-note">
      <div class="cg-hw-trap-head">
        <span class="cg-hw-ink-red-bold">★ ${format(trap.title)}</span>
        ${trap.badge ? `<span class="cg-hw-margin-note is-red">${esc(trap.badge)}</span>` : ''}
      </div>
      ${trap.english ? `<p class="cg-hw-ink-black" lang="en" dir="ltr">${esc(trap.english)}</p>` : ''}
      ${toLines(trap.points || trap.body).map(arabicLine).join('')}
    </article>
  `;

  const questionHtml = (question, index) => `
    <article class="cg-hw-qa">
      <div class="cg-hw-qa-meta">${esc(question.source || `سؤال ${index + 1}`)}</div>
      <p class="cg-hw-ink-black is-q" lang="en" dir="ltr"><mark class="cg-hw-lead-hl">Q${index + 1}:</mark> ${esc(question.q)}</p>
      <div class="cg-hw-qa-ans" data-recall-target>
        <p class="cg-hw-ans-line" lang="en" dir="ltr"><span class="cg-hw-ans-hl">Ans: ${esc(question.answer)}</span></p>
        ${toLines(question.whyPoints || question.why).map(arabicLine).join('')}
      </div>
    </article>
  `;

  function sectionsHtml(summary, wanted, examStatus) {
    const parts = {
      concepts: ['★ أولاً: أهم الأفكار والتعريفات', () => summary.concepts.map((concept, index) => conceptHtml(concept, index, examStatus[concept.term])).join('')],
      comparisons: ['★ ثانياً: مقارنات سريعة للامتحان', () => summary.comparisons.map(comparisonHtml).join('')],
      formulas: ['★ ثالثاً: القوانين والخطوات', () => summary.formulas.map(formulaHtml).join('') + (summary.miniTrace ? traceHtml(summary.miniTrace) : '')],
      traps: ['⚠ رابعاً: خد بالك — أفخاخ الامتحان!', () => summary.traps.map(trapHtml).join('')],
      exam: [summary.questionHeading || '★ خامساً: أسئلة امتحانات مضمونة', () => summary.examQA.map(questionHtml).join('')]
    };
    return Object.entries(parts)
      .filter(([id]) => (wanted === 'all' || wanted === id) && (id !== 'comparisons' || summary.comparisons?.length))
      .map(([id, [title, body]]) => `
        <section class="cg-hw-sec" data-sum-sec="${id}">
          <h3 class="cg-hw-sec-title" ${summary.sectionHeadings ? 'dir="ltr" lang="en"' : ''}>${esc(summary.sectionHeadings?.[id] || title)}</h3>
          ${body()}
        </section>
      `).join('');
  }

  function startSummary({courseId, storagePrefix, order, summaries, examStatus, renderReview}) {
    // Custom readers can choose when and how to show the same sections, without duplicating the notes.
    if (renderReview) return renderReview({sectionsHtml, summaries, examStatus, storagePrefix});
    const paperKey = `${storagePrefix}_hw_paper_tone`;
    const mount = byId('cg-summary-mount');
    const paperForTheme = () => (document.documentElement.dataset.theme === 'dark' ? 'dark-paper' : 'warm-paper');
    const requested = new URLSearchParams(window.location.search).get('lecture');
    const savedPaper = page.storage.getItem(paperKey);
    const state = {
      id: summaries[requested] ? requested : order[0],
      section: 'all',
      isRecall: false,
      paper: ['warm-paper', 'dark-paper'].includes(savedPaper) ? savedPaper : paperForTheme()
    };

    function filtersHtml(summary) {
      const isDark = state.paper === 'dark-paper';
      const sections = SECTIONS.filter(({id}) => id !== 'comparisons' || summary.comparisons?.length);
      return `
        <div class="cg-hw-top-strip">
          <div class="cg-sum-filter-bar" role="tablist" aria-label="تصفية أقسام الملخص">
            ${sections.map(({id, icon, label}) => `
              <button type="button" role="tab" class="cg-sum-filter-btn ${state.section === id ? 'is-active' : ''}" data-sum-filter="${id}" aria-selected="${state.section === id}">
                <i data-lucide="${icon}" aria-hidden="true"></i>
                <span>${esc(summary.sectionLabels?.[id] || label)}</span>
              </button>
            `).join('')}
          </div>
          <button type="button" class="cg-hw-paper-toggle" data-sum-paper aria-pressed="${isDark}">
            <i data-lucide="${isDark ? 'sun' : 'moon'}" aria-hidden="true"></i>
            <span>${isDark ? 'ورقة كشكول فاتحة' : 'ورقة ليلية مريحة'}</span>
          </button>
        </div>
      `;
    }

    const recallBanner = () => (state.isRecall ? `
      <div class="cg-sum-recall-banner" role="status">
        <span><i data-lucide="eye-off" aria-hidden="true"></i>وضع اختبار الحفظ مفعّل — اضغط على أي جزء مخفي لكشفه!</span>
        <button type="button" class="cg-step-btn" data-sum-reveal>إظهار الكل</button>
      </div>
    ` : '');

    const sheetHtml = summary => `
      <article class="cg-hw-sheet is-${state.paper}" aria-label="ملخص الكشكول المسطّر">
        <div class="cg-hw-holes" aria-hidden="true"><span></span><span></span><span></span><span></span><span></span><span></span></div>
        <header class="cg-hw-header">
          <div class="cg-hw-header-top">
            <span class="cg-hw-date-stamp" lang="en">${esc(summary.badgeCode)}</span>
            <span class="cg-hw-slides-stamp">${esc(summary.slidesCount)} · ${esc(summary.readTime)}</span>
          </div>
          <h2 class="cg-hw-main-title">${esc(summary.title)}</h2>
        </header>
        <div class="cg-hw-body">${sectionsHtml(summary, state.section, examStatus)}</div>
      </article>
    `;

    function footerHtml(summary) {
      const position = order.indexOf(state.id);
      const previous = order[position - 1];
      const next = order[position + 1];
      return `
        <footer class="cg-sum-footer" aria-label="روابط المتابعة والتنقل">
          <div class="cg-sum-companions">
            <a href="${esc(summary.lessonUrl)}" class="cg-sum-comp-link">
              <i data-lucide="columns-2" aria-hidden="true"></i>
              <span>${esc(summary.lessonLabel || 'افتح شرح السلايدات')}</span>
            </a>
            ${summary.masteryUrl ? `
              <a href="${esc(summary.masteryUrl)}" class="cg-sum-comp-link is-sage">
                <i data-lucide="calculator" aria-hidden="true"></i>
                <span>${esc(summary.masteryLabel)}</span>
              </a>
            ` : ''}
          </div>
          <div class="cg-sum-nav-row">
            ${previous
    ? `<button type="button" class="cg-step-btn" data-sum-lec="${previous}"><i data-lucide="chevron-right" aria-hidden="true"></i><span>السابق: ${esc(summaries[previous].shortTab)}</span></button>`
    : '<span></span>'}
            ${next
    ? `<button type="button" class="cg-step-btn is-primary" data-sum-lec="${next}"><span>التالي: ${esc(summaries[next].shortTab)}</span><i data-lucide="chevron-left" aria-hidden="true"></i></button>`
    : `<a href="../../subject.html?id=${courseId}&amp;tab=summaries" class="cg-step-btn is-primary"><span>العودة للملخصات</span><i data-lucide="check-circle-2" aria-hidden="true"></i></a>`}
          </div>
        </footer>
      `;
    }

    function showProgress() {
      const distance = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      byId('cg-sum-progress').style.width = `${Math.min(100, Math.round((window.scrollY / distance) * 100))}%`;
    }

    function render() {
      const summary = summaries[state.id];
      const recallButton = byId('cg-sum-recall-btn');
      page.showTitle(summary.shortTitle, `${summary.shortTitle} | الملخصات — Kernal`);
      byId('cg-sum-badge').textContent = summary.badgeCode;
      recallButton.classList.toggle('is-active', state.isRecall);
      recallButton.setAttribute('aria-pressed', String(state.isRecall));
      mount.className = state.isRecall ? 'is-recall-mode' : '';
      mount.innerHTML = filtersHtml(summary) + recallBanner() + sheetHtml(summary) + footerHtml(summary);
      page.icons(mount);
      showProgress();
    }

    function change(values) {
      Object.assign(state, values);
      render();
    }

    function setPaper(paper) {
      page.storage.setItem(paperKey, paper);
      change({paper});
    }

    function openLecture(id) {
      const url = new URL(window.location.href);
      url.searchParams.set('lecture', id);
      window.history.replaceState({}, '', url);
      change({id, section: 'all'});
      window.scrollTo({top: 0, behavior: 'smooth'});
    }

    // Some courses print the active revision sheet; other courses keep the full uncovered summary.
    function print() {
      const {section, isRecall} = state;
      change({section: summaries[state.id].printSelection ? section : 'all', isRecall: false});
      page.printPage(() => change({section, isRecall}));
    }

    const clicks = [
      ['[data-sum-lec]', button => openLecture(button.dataset.sumLec)],
      ['[data-sum-filter]', button => change({section: button.dataset.sumFilter})],
      ['[data-sum-paper]', () => setPaper(state.paper === 'dark-paper' ? 'warm-paper' : 'dark-paper')],
      ['[data-sum-reveal]', () => change({isRecall: false})],
      ['.is-recall-mode [data-recall-target]', block => block.classList.toggle('is-revealed')]
    ];

    page.initFontSize({key: `${storagePrefix}_slide_font_scale`, min: 0.88, max: 1.24, step: 0.06});
    page.onThemeChange(() => setPaper(paperForTheme()));
    render();
    byId('cg-sum-recall-btn').addEventListener('click', () => change({isRecall: !state.isRecall}));
    byId('cg-sum-print-btn').addEventListener('click', print);
    mount.addEventListener('click', event => {
      for (const [selector, act] of clicks) {
        const target = event.target.closest(selector);
        if (target) return void act(target);
      }
    });
    window.addEventListener('scroll', showProgress, {passive: true});
  }

  window.KernalStudy = {...window.KernalStudy, startSummary};
})();
