/* One question of a quiz or past exam: options or a written answer, then the explained solution. */
(function () {
  'use strict';

  const esc = window.PortalUI.escapeHtml;
  const {pad2} = window.KernalStudy.text;
  const {kindOf} = window.KernalStudy.quizOptions;
  const LETTERS = ['A', 'B', 'C', 'D', 'E'];

  function tableHtml(table) {
    if (!table) return '';
    return `
      <div class="cg-qz-table-wrap" dir="ltr">
        <table class="cg-qz-table">
          <thead><tr>${table.headers.map(cell => `<th>${esc(cell)}</th>`).join('')}</tr></thead>
          <tbody>${table.rows.map(row => `<tr>${row.map(cell => `<td>${esc(cell)}</td>`).join('')}</tr>`).join('')}</tbody>
        </table>
      </div>
    `;
  }

  /* config supplies the course's own markup: promptHtml(question, isRevealed), optionHtml(text),
   * solutionHtml(question, tableHtml, isRevealed) and the hint of the written-answer box. */
  function createQuestionCards({config, format}) {
    const isRight = (question, answer) => (kindOf(question) === 'essay' ? answer === 'correct' : answer === question.correct);

    const originHtml = question => (question.origin ? `
      <div class="cg-qz-origin">
        <i data-lucide="book-open" aria-hidden="true"></i>
        <span><strong>جات منين في المنهج:</strong> ${format(question.origin)}</span>
      </div>
    ` : '');

    const explanationHtml = question => (question.whyPoints.length ? `
      <div class="cg-qz-explain-box">
        <div class="cg-qz-explain-label">
          <i data-lucide="sparkles" aria-hidden="true"></i>
          <span>شرح الإجابة خطوة بخطوة</span>
        </div>
        <ol class="cg-qz-explain-steps">
          ${question.whyPoints.map((line, index) => `
            <li>
              <span class="cg-qz-step-num" lang="en">${pad2(index + 1)}</span>
              <span class="cg-qz-step-body">${format(line)}</span>
            </li>
          `).join('')}
        </ol>
      </div>
    ` : '');

    const revealButton = (index, className, label) => `
      <div class="cg-qz-reveal-row">
        <button type="button" class="${className}" data-qz-reveal="${index}">
          <i data-lucide="eye" aria-hidden="true"></i>
          <span>${label}</span>
        </button>
      </div>
    `;

    function gradeButton(index, value, answer, tone, icon, label) {
      return `
        <button type="button" class="cg-qz-grade-btn ${tone} ${answer === value ? 'is-selected' : ''}" data-essay-grade="${value}" data-question="${index}">
          <i data-lucide="${icon}" aria-hidden="true"></i>
          <span>${label}</span>
        </button>
      `;
    }

    function essayHtml({question, index, answer, draft, isRevealed}) {
      return `
        ${question.promptAr ? `<p class="cg-qz-essay-ar">${format(question.promptAr)}</p>` : ''}
        <div class="cg-qz-essay-pad">
          <label class="cg-qz-essay-label" for="cg-essay-input-${index}">مسودة حلك للتدريب (اختياري قبل كشف الإجابة):</label>
          <textarea id="cg-essay-input-${index}" class="cg-qz-essay-input" data-essay-draft="${index}" rows="3" placeholder="${esc(config.labels.essayHint)}">${esc(draft || '')}</textarea>
        </div>
        ${isRevealed ? `
          <div class="cg-qz-essay-solution">
            <div class="cg-qz-feedback-head">
              <i data-lucide="check-circle-2" aria-hidden="true"></i>
              <span>الإجابة النموذجية الكاملة (للامتحان)</span>
            </div>
            ${config.solutionHtml(question, tableHtml(question.modelAnswerTable), isRevealed)}
            ${originHtml(question)}
            ${explanationHtml(question)}
            <div class="cg-qz-selfgrade" role="group" aria-label="قيّم حلك للسؤال المقالي">
              <span class="cg-qz-selfgrade-label">قيّم إجابتك:</span>
              ${gradeButton(index, 'correct', answer, 'is-ok', 'check', 'حليتها صح')}
              ${gradeButton(index, 'wrong', answer, 'is-bad', 'x', 'محتاج أراجعها')}
            </div>
          </div>
        ` : revealButton(index, 'cg-step-btn is-primary', 'عرض الإجابة النموذجية والشرح بالتفصيل')}
      `;
    }

    function optionHtml({question, index, answer, isRevealed}, option, position) {
      let state = '';
      let status = '';
      if (isRevealed) {
        state = ' is-dimmed';
        if (option === question.correct) {
          state = ' is-correct';
          status = '<span class="cg-qz-opt-status is-ok">✓ الإجابة الصح</span>';
        } else if (option === answer) {
          state = ' is-wrong';
          status = '<span class="cg-qz-opt-status is-bad">✗ اختيارك</span>';
        }
      }
      return `
        <button type="button" class="cg-qz-opt${state}" data-qz-opt="${option}" data-question="${index}" ${answer === undefined ? '' : 'disabled'}>
          <span class="cg-qz-opt-main">
            <span class="cg-qz-opt-key">${LETTERS[position]}</span>
            <span>${config.optionHtml(question.options[option])}</span>
          </span>
          ${status}
        </button>
      `;
    }

    function choicesHtml(item) {
      const {question, index, answer, isRevealed, order} = item;
      const isWrong = answer !== undefined && !isRight(question, answer);
      const verdict = answer === undefined
        ? 'الإجابة الصحيحة والشرح بالتفصيل:'
        : isWrong ? 'إجابة غير دقيقة — راجع الشرح بالتفصيل:' : 'إجابة صحيحة وممتازة!';
      return `
        <div class="cg-qz-opts ${kindOf(question) === 'tf' ? 'is-tf' : ''}">${order.map((option, position) => optionHtml(item, option, position)).join('')}</div>
        ${isRevealed ? `
          <div class="cg-qz-feedback ${isWrong ? 'is-wrong' : ''}" role="status">
            <div class="cg-qz-feedback-head">
              <i data-lucide="${isWrong ? 'alert-triangle' : 'check-circle-2'}" aria-hidden="true"></i>
              <span>${verdict}</span>
            </div>
            <div class="cg-qz-correct-strip">
              <span class="cg-qz-correct-tag">الإجابة الصحيحة</span>
              <strong lang="en" dir="ltr">${config.optionHtml(question.options[question.correct])}</strong>
            </div>
            ${originHtml(question)}
            ${explanationHtml(question)}
          </div>
        ` : revealButton(index, 'cg-qz-reveal-btn', 'عرض الإجابة وشرح جات منين')}
      `;
    }

    function numberLabel({num}, index) {
      if (!num) return `Q${index + 1}`;
      return /^Q|written|essay/i.test(num) ? String(num) : `Q${num}`;
    }

    // An exam shows the paper's own section; a chapter quiz shows the exam each question came from.
    function sourceBadge(question, examKind) {
      const isEssay = kindOf(question) === 'essay';
      const kind = examKind || question.examKind;
      const tone = isEssay ? 'is-essay' : kind === 'final' ? 'is-final' : kind === 'midterm' ? 'is-midterm' : 'is-practice';
      const icon = {'is-essay': 'pen-tool', 'is-final': 'award', 'is-midterm': 'check-circle-2', 'is-practice': 'book-open'}[tone];
      return `
        <span class="cg-qz-src-badge ${tone}">
          <i data-lucide="${icon}" aria-hidden="true"></i>
          <span>${esc(examKind ? question.section : question.source)}</span>
        </span>
      `;
    }

    const EXCLUDED_BADGE = `
      <span class="cg-qz-src-badge is-excluded">
        <i data-lucide="slash" aria-hidden="true"></i>
        <span>مش معانا في المنهج</span>
      </span>
    `;

    /* item: question, index, answer, draft, isRevealed, order
     * place: total, examKind (past exams only), isSheet, navHtml */
    function cardHtml(item, {total, examKind, isSheet, navHtml = ''}) {
      const {question, index} = item;
      const isExcluded = Boolean(question.notIncluded);
      return `
        <article class="cg-qz-card ${isSheet ? 'is-sheet-card' : ''} ${isExcluded ? 'is-excluded-card' : ''}" id="cg-q-${index + 1}">
          <div class="cg-qz-card-meta">
            <span class="cg-qz-qnum" lang="en">${esc(numberLabel(question, index))} · ${index + 1} / ${total}</span>
            <div class="cg-qz-meta-badges">
              ${isExcluded ? EXCLUDED_BADGE : ''}
              ${sourceBadge(question, examKind)}
            </div>
          </div>
          ${isExcluded ? `
            <div class="cg-qz-excluded-banner" role="note">
              <i data-lucide="alert-circle" aria-hidden="true"></i>
              <span><strong>مش معانا في المنهج:</strong> ${esc(question.notIncludedReason)}</span>
            </div>
          ` : ''}
          ${question.context ? `
            <div class="cg-qz-context" lang="en" dir="ltr">
              <span class="cg-qz-context-label">Problem Statement / Context</span>
              <p>${esc(question.context)}</p>
            </div>
          ` : ''}
          ${config.promptHtml(question, item.isRevealed)}
          ${kindOf(question) === 'essay' ? essayHtml(item) : choicesHtml(item)}
          ${navHtml}
        </article>
      `;
    }

    return {cardHtml, isRight};
  }

  window.KernalStudy = {...window.KernalStudy, createQuestionCards};
})();
