/* C++ code cards of the slide lessons: numbered code, dry-run trace, output and complexity. */
(function () {
  'use strict';

  const esc = window.PortalUI.escapeHtml;
  const {createHighlighter, page, text} = window.KernalStudy;
  const format = text.createFormatter({
    ...text.lessonStyle,
    isCodeFormula: value => /[=+^²³≤≥<>·/√Δ±→]|_[0-9a-zA-Z]|\([^)]*,[^)]*\)|->|::|\[[^\]]*\]/.test(value)
  });
  const highlight = createHighlighter();
  const blocksOf = slide => [slide.code || []].flat().map(block => (typeof block === 'string' ? {code: block} : block));

  // A line's explanation sits beside the line; notes that match no line are listed under the code.
  function matchNotes(code, notes) {
    const free = [...notes];
    const lines = code.split('\n').map(line => {
      const index = free.findIndex(note => String(note.code || '').trim() === line.trim());
      return {line, note: index < 0 ? '' : String(free.splice(index, 1)[0].desc || '').trim()};
    });
    return {lines, free};
  }

  function codePanelHtml(block) {
    const {lines, free} = matchNotes(block.code, block.lines || []);
    return `
      <div class="ds-code-panel" data-code-panel="code">
        <pre class="ds-code-pre has-linenums" lang="en" dir="ltr"><code>${lines.map(({line, note}, index) =>
    `<span class="ds-cl${note ? ' has-cm' : ''}"><span class="ds-cl-num" aria-hidden="true">${index + 1}</span><span class="ds-cl-txt">${highlight(line)}</span>${note ? `<span class="ds-cl-cm" lang="ar" dir="rtl"><span class="ds-cl-cm-slash" dir="ltr">//</span> ${esc(note)}</span>` : ''}</span>`).join('')}</code></pre>
        ${free.length ? `
          <div class="ds-code-lines-wrap" aria-label="توضيح إضافي">
            <ul class="ds-code-lines-list">
              ${free.map(note => `
                <li class="ds-code-line-row">
                  <code class="ds-code-line-code" lang="en" dir="ltr">${highlight(String(note.code || ''))}</code>
                  <p class="ds-code-line-desc">${format(note.desc)}</p>
                </li>
              `).join('')}
            </ul>
          </div>
        ` : ''}
      </div>
    `;
  }

  const tracePanelHtml = trace => `
    <div class="ds-trace-wrap ds-code-panel" data-code-panel="trace" aria-label="تتبع الكود خطوة بخطوة">
      <div class="ds-trace-head">
        <div class="ds-trace-head-left">
          <i data-lucide="table-2" aria-hidden="true"></i>
          <span>${esc(trace.title || 'تتبع التنفيذ (Dry-Run / Trace)')}</span>
        </div>
        <div class="ds-trace-stepper" data-trace-step="-1">
          <button type="button" class="ds-trace-btn" data-trace-action="prev" disabled>السابق</button>
          <span class="ds-trace-pos" data-trace-pos>الكل</span>
          <button type="button" class="ds-trace-btn is-primary" data-trace-action="next">خطوة بخطوة</button>
          <button type="button" class="ds-trace-btn" data-trace-action="reset" title="عرض كل الصفوف">إظهار الكل</button>
        </div>
      </div>
      <div class="ds-trace-scroll">
        <table class="ds-trace-table">
          <thead><tr>${trace.cols.map(column => `<th lang="en">${esc(column)}</th>`).join('')}</tr></thead>
          <tbody>${trace.rows.map(row => `<tr>${row.map(cell => `<td lang="en">${esc(cell)}</td>`).join('')}</tr>`).join('')}</tbody>
        </table>
      </div>
    </div>
  `;

  const outputPanelHtml = output => `
    <div class="ds-output-box ds-code-panel" data-code-panel="output" aria-label="ناتج تشغيل الكود">
      <div class="ds-output-label">
        <i data-lucide="terminal" aria-hidden="true"></i>
        <span>الناتج (Output)</span>
      </div>
      <pre class="ds-output-pre" lang="en" dir="ltr">${esc(output)}</pre>
    </div>
  `;

  function tabsHtml(tabs) {
    if (tabs.length < 2) return '';
    return `
      <div class="ds-code-tabs" role="tablist" aria-label="عرض أجزاء الكود">
        ${tabs.map(([id, icon, label], index) => `
          <button type="button" class="ds-code-tab${index ? '' : ' is-active'}" role="tab" aria-selected="${index === 0}" data-code-tab="${id}">
            <i data-lucide="${icon}" aria-hidden="true"></i>
            <span>${label}</span>
          </button>
        `).join('')}
      </div>
    `;
  }

  function codeHtml(slide) {
    return blocksOf(slide).map((block, index) => {
      if (!block.code?.trim()) return '';
      const {trace, output} = block;
      const label = esc(block.label || 'الكود البرمجي في السلايد');
      const tabs = tabsHtml([
        ['code', 'code-2', 'الكود'],
        ...(trace ? [['trace', 'table-2', `تتبع Trace (${trace.rows.length})`]] : []),
        ...(output ? [['output', 'terminal', 'الناتج Output']] : [])
      ]);
      return `
        <section class="ds-code-card${tabs ? ' has-tabs' : ''}" id="ds-cc-${slide.num}-${index}" data-active-tab="code" aria-label="${label}">
          <div class="ds-code-head">
            <div class="ds-code-head-right">
              <span class="ds-ide-dots" aria-hidden="true"><i></i><i></i><i></i></span>
              <span class="ds-ide-title">${label}</span>
              <span class="ds-code-lang" lang="en">${esc(block.lang || 'C++')}</span>
            </div>
            <button type="button" class="cg-nb-action-btn" data-copy-code="${slide.num}:${index}" title="نسخ الكود">
              <span>نسخ الكود</span>
            </button>
          </div>
          ${tabs}
          ${codePanelHtml(block)}
          ${trace ? tracePanelHtml(trace) : ''}
          ${output ? outputPanelHtml(output) : ''}
          ${block.note ? `<p class="ds-code-note">${format(block.note)}</p>` : ''}
        </section>
      `;
    }).join('');
  }

  function complexityHtml(complexity) {
    if (!complexity) return '';
    const items = [complexity.items || complexity].flat();
    return `
      <section class="ds-complexity-card" aria-label="تحليل التعقيد الزمني والمكاني">
        <div class="ds-complexity-head">
          <i data-lucide="gauge" aria-hidden="true"></i>
          <span>التعقيد الزمني والمكاني (Time &amp; Space Complexity)</span>
        </div>
        <div class="ds-complexity-grid">
          ${items.map(item => `
            <div class="ds-complexity-item">
              ${item.op ? `<span class="ds-complexity-op">${format(item.op)}</span>` : ''}
              <div class="ds-complexity-vals">
                ${item.time ? `<span class="ds-complexity-pill" lang="en">Time: ${esc(item.time)}</span>` : ''}
                ${item.space ? `<span class="ds-complexity-pill is-space" lang="en">Space: ${esc(item.space)}</span>` : ''}
              </div>
            </div>
          `).join('')}
        </div>
        ${complexity.note ? `<p class="ds-complexity-note">${format(complexity.note)}</p>` : ''}
      </section>
    `;
  }

  function showTab(button) {
    const card = button.closest('.ds-code-card');
    card.dataset.activeTab = button.dataset.codeTab;
    card.querySelectorAll('[data-code-tab]').forEach(tab => {
      tab.classList.toggle('is-active', tab === button);
      tab.setAttribute('aria-selected', String(tab === button));
    });
  }

  // Highlights one row of the dry run; -1 shows the whole table.
  function stepTrace(button) {
    const stepper = button.closest('.ds-trace-stepper');
    const rows = [...button.closest('.ds-trace-wrap').querySelectorAll('tbody tr')];
    const current = Number(stepper.dataset.traceStep);
    const step = {
      reset: -1,
      next: Math.min(current + 1, rows.length - 1),
      prev: Math.max(current - 1, -1)
    }[button.dataset.traceAction];
    stepper.dataset.traceStep = String(step);
    rows.forEach((row, index) => {
      row.classList.toggle('is-trace-active', step >= 0 && index === step);
      row.classList.toggle('is-trace-done', step >= 0 && index < step);
      row.classList.toggle('is-trace-dim', step >= 0 && index > step);
    });
    stepper.querySelector('[data-trace-pos]').textContent = step < 0 ? 'الكل' : `خطوة ${step + 1} / ${rows.length}`;
    stepper.querySelector('[data-trace-action="prev"]').disabled = step < 0;
    const next = stepper.querySelector('[data-trace-action="next"]');
    next.disabled = step >= rows.length - 1;
    next.textContent = step < 0 ? 'خطوة بخطوة' : 'التالي';
  }

  function handleClick(event, lesson) {
    const tab = event.target.closest('[data-code-tab]');
    const traceButton = event.target.closest('[data-trace-action]');
    const copyButton = event.target.closest('[data-copy-code]');
    if (tab) showTab(tab);
    else if (traceButton) stepTrace(traceButton);
    else if (copyButton) {
      const [slide, block] = copyButton.dataset.copyCode.split(':').map(Number);
      page.copyText(blocksOf(lesson.slides[slide - 1])[block].code, copyButton);
    }
  }

  window.KernalStudy = {...window.KernalStudy, codeCards: {codeHtml, complexityHtml, handleClick}};
})();
