/* The problem guide: the rules one step at a time, solved exam questions, a calculator and a short test.
 *
 * A guide starts it with:
 *   id                       the student's progress is saved in sem2_cg_<id>_mastery_v1
 *   laws, questions, exam    its content; every rule and question renders itself
 *   labels                   its wording
 *   solver                   the calculator: values, presets, html(values, parts)
 *   walkLength               optional number of steps of the example that plays by itself
 */
(function () {
  'use strict';

  const esc = window.PortalUI.escapeHtml;
  const {page} = window.KernalStudy;
  const WALK_INTERVAL = 1600;

  const clamp = (value, last) => Math.max(0, Math.min(last, value));
  const button = (attributes, label, {isNext = false, isDisabled = false} = {}) => `
    <button type="button" class="cg-step-btn${isNext ? ' is-primary' : ''}" ${attributes} ${isDisabled ? 'disabled' : ''}>
      ${isNext ? '' : '<i data-lucide="chevron-right" aria-hidden="true"></i>'}
      <span>${esc(label)}</span>
      ${isNext ? '<i data-lucide="chevron-left" aria-hidden="true"></i>' : ''}
    </button>
  `;

  function questionBanner(question, tag, kind) {
    return `
      <div class="cg-question-banner">
        <div class="cg-question-banner-top">
          <span class="cg-question-banner-tag">${esc(tag)}</span>
          <span class="cg-lab-pill" lang="en">${kind}</span>
        </div>
        <p class="cg-exam-prompt-en" lang="en">${esc(question.examEn)}</p>
        <p class="cg-exam-prompt-ar">${esc(question.examAr)}</p>
        <div class="cg-given-strip">
          ${(question.given || []).map(value => `<span class="cg-given-chip">معطى: <strong>${esc(value)}</strong></span>`).join('')}
          ${question.find ? `<span class="cg-given-chip is-find">المطلوب: <span lang="en" dir="ltr">${esc(question.find)}</span></span>` : ''}
        </div>
      </div>
    `;
  }

  function lawBody(law, walk) {
    return `
      <header class="cg-calm-head">
        <span class="cg-calm-kicker">${esc(law.kicker)}</span>
        <h2 class="cg-calm-title">${esc(law.title)}</h2>
        <p class="cg-calm-lead">${esc(law.lead)}</p>
      </header>
      ${law.render(walk)}
      <div class="cg-zaitona-box">
        <span class="cg-zaitona-head">خلاصة الخطوة:</span>
        <p>${esc(law.zaitona)}</p>
      </div>
    `;
  }

  function startGuide({id, laws, questions, exam, labels, solver, walkLength = 0}) {
    const mount = document.getElementById('cg-guide-mount');
    const progressKey = `sem2_cg_${id}_mastery_v1`;
    const progress = {laws: [0], questions: [], ...page.readJson(progressKey, {})};
    const walk = {step: 0, isPlaying: false};
    const state = {tab: 'laws', law: 0, question: 0, exam: 0, answers: {}};
    let timer = 0;

    function visit(kind, index) {
      if (progress[kind].includes(index)) return;
      progress[kind].push(index);
      page.writeJson(progressKey, progress);
    }

    const subtabsHtml = (list, kind, current, attribute, prefix) => list.map((item, index) => {
      const isVisited = progress[kind].includes(index);
      const isCurrent = index === current;
      return `
        <button type="button" class="cg-subtab-pill ${isCurrent ? 'is-active' : ''} ${isVisited ? 'is-visited' : ''}" ${attribute}="${index}">
          <span class="cg-subtab-num">${isVisited && !isCurrent ? '✓' : `${prefix}${index + 1}`}</span>
          <span>${esc(item.short)}</span>
        </button>
      `;
    }).join('');

    const subbarHtml = (hint, tabs) => `
      <div class="cg-mastery-subbar">
        <span class="cg-mastery-subbar-label">${esc(hint)}</span>
        <div class="cg-mastery-subtabs">${tabs}</div>
      </div>
    `;

    function lawsHtml() {
      const index = state.law;
      const next = laws[index + 1];
      visit('laws', index);
      return `
        ${subbarHtml(labels.lawsHint, subtabsHtml(laws, 'laws', index, 'data-law', ''))}
        <article class="cg-calm-sheet">
          ${lawBody(laws[index], walk)}
          <footer class="cg-calm-footer">
            ${button('data-law-step="-1"', 'الخطوة السابقة', {isDisabled: index === 0})}
            ${next ? button('data-law-step="1"', labels.nextLaw(next, index + 2), {isNext: true}) : button('data-tab="questions"', labels.afterLaws, {isNext: true})}
          </footer>
        </article>
      `;
    }

    function questionsHtml() {
      const index = state.question;
      const question = questions[index];
      const next = questions[index + 1];
      visit('questions', index);
      return `
        ${subbarHtml(labels.questionsHint, subtabsHtml(questions, 'questions', index, 'data-question', 'س'))}
        <article class="cg-calm-sheet">
          ${questionBanner(question, question.tag, labels.questionKind)}
          ${question.render(walk)}
          <footer class="cg-calm-footer">
            ${button('data-question-step="-1"', 'السؤال السابق', {isDisabled: index === 0})}
            ${next ? button('data-question-step="1"', labels.nextQuestion(next, index + 2), {isNext: true}) : button('data-tab="solver"', labels.afterQuestions, {isNext: true})}
          </footer>
        </article>
      `;
    }

    const solverHtml = () => solver.html(solver.values, {
      presetsHtml: solver.presets.map((preset, index) => `<button type="button" class="cg-preset-btn" data-preset="${index}">${esc(preset.label)}</button>`).join(''),
      submitHtml: `
        <button type="submit" class="cg-step-btn is-primary" style="min-height:42px;justify-content:center">
          <i data-lucide="calculator" aria-hidden="true"></i>
          <span>${esc(solver.submitLabel)}</span>
        </button>
      `
    });

    function examHtml() {
      const index = state.exam;
      const question = exam[index];
      const answer = state.answers[index];
      const isAnswered = answer !== undefined;
      const isRight = answer === question.ans;
      const score = exam.filter((item, position) => state.answers[position] === item.ans).length;
      const dot = (item, position) => {
        const status = position === index ? 'is-active' : state.answers[position] === item.ans ? 'is-done' : '';
        return `<button type="button" class="cg-walk-dot ${status}" data-exam="${position}">${position + 1}</button>`;
      };
      const optionClass = option => {
        if (!isAnswered) return '';
        return option === question.ans ? 'is-correct' : option === answer ? 'is-wrong' : '';
      };
      return `
        <div class="cg-mastery-subbar">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap">
            <span class="cg-mastery-subbar-label">سؤال ${index + 1} من ${exam.length} — درجتك الحالية: ${score} / ${exam.length}</span>
            <button type="button" class="cg-preset-btn" data-exam-reset>إعادة الاختبار</button>
          </div>
          <div class="cg-walk-dots">${exam.map(dot).join('')}</div>
        </div>
        <article class="cg-calm-sheet">
          <div class="cg-quiz-card" style="background:var(--surface-2)">
            <p class="cg-quiz-q" lang="en">${esc(question.q)}</p>
            <div class="cg-quiz-opts">
              ${question.opts.map((option, position) => `<button type="button" class="cg-quiz-opt ${optionClass(position)}" data-exam-option="${position}" ${isAnswered ? 'disabled' : ''}>${esc(option)}</button>`).join('')}
            </div>
            ${isAnswered ? `
              <div class="cg-quiz-feedback ${isRight ? 'is-correct' : 'is-wrong'}" role="status">
                <strong>${isRight ? 'إجابة صحيحة — عاش!' : labels.wrongAnswer}</strong>
                <div>${esc(question.exp)}</div>
              </div>
            ` : ''}
          </div>
          <footer class="cg-calm-footer">
            ${button('data-exam-step="-1"', 'السؤال السابق', {isDisabled: index === 0})}
            ${button('data-exam-step="1"', 'السؤال التالي', {isNext: true, isDisabled: index === exam.length - 1})}
          </footer>
        </article>
      `;
    }

    const TABS = [
      ['laws', 'book-open', lawsHtml],
      ['questions', 'list', questionsHtml],
      ['solver', 'calculator', solverHtml],
      ['exam', 'help-circle', examHtml]
    ];

    function render() {
      const body = TABS.find(([tab]) => tab === state.tab)[2]();
      const total = laws.length + questions.length;
      const done = progress.laws.length + progress.questions.length;
      const percent = Math.min(100, Math.round((done / total) * 100));
      mount.innerHTML = `
        <div class="cg-mastery-wrap">
          <div class="cg-mastery-progress" role="status" aria-live="polite">
            <span class="cg-mastery-prog-text">
              <i data-lucide="check" aria-hidden="true"></i>
              <span>تقدمك في إتقان ${labels.topic} (${done} / ${total} ${labels.unit})</span>
            </span>
            <div class="cg-mastery-prog-bar" aria-hidden="true"><div class="cg-mastery-prog-fill" style="width:${percent}%"></div></div>
            <span class="cg-mastery-prog-pct" lang="en">${percent}%</span>
          </div>
          <nav class="cg-mastery-nav" role="tablist" aria-label="الأقسام الرئيسية لدليل ${labels.topic}">
            ${TABS.map(([tab, icon], index) => `
              <button type="button" role="tab" class="cg-lab-tab-btn ${state.tab === tab ? 'is-active' : ''}" data-tab="${tab}" aria-selected="${state.tab === tab}">
                <i data-lucide="${icon}" aria-hidden="true"></i>
                <span>${esc(labels.tabs[index])}</span>
              </button>
            `).join('')}
          </nav>
          ${body}
        </div>
      `;
      page.icons(mount);
    }

    function stopWalk() {
      window.clearInterval(timer);
      walk.isPlaying = false;
    }

    function show(changes, {scroll = false, keepWalking = false} = {}) {
      if (!keepWalking) stopWalk();
      Object.assign(state, changes);
      render();
      if (scroll) window.scrollTo({top: 0, behavior: 'smooth'});
    }

    function walkTo(step) {
      walk.step = clamp(step, walkLength);
      show({});
    }

    function toggleWalk() {
      if (walk.isPlaying) {
        show({});
        return;
      }
      if (walk.step >= walkLength) walk.step = 0;
      walk.isPlaying = true;
      timer = window.setInterval(() => {
        if (walk.step < walkLength) walk.step += 1;
        else stopWalk();
        render();
      }, WALK_INTERVAL);
      render();
    }

    // Pointing at a step or its table row marks the pair.
    function markPair(split, step) {
      split.querySelectorAll('.is-sync-active').forEach(element => element.classList.remove('is-sync-active'));
      if (step === undefined) return;
      split.querySelector(`[data-sync-k="${step}"]`)?.classList.add('is-sync-active');
      split.querySelector(`[data-sync-row-k="${step}"]`)?.classList.add('is-sync-active');
    }

    function showStepOf(row) {
      const split = row.closest('.cg-table-split');
      markPair(split, row.dataset.syncRowK);
      split.querySelector(`[data-sync-k="${row.dataset.syncRowK}"]`)?.scrollIntoView({behavior: 'smooth', block: 'center'});
    }

    function submitSolver(form) {
      for (const [name, value] of new FormData(form)) {
        const isNumber = typeof solver.values[name] === 'number';
        if (value.trim() && (!isNumber || Number.isFinite(Number(value)))) solver.values[name] = isNumber ? Number(value) : value;
      }
      render();
    }

    function bookletHtml() {
      return `
        <header class="cg-print-cover">
          <div class="cg-print-cover-meta" lang="en">KERNAL · CS222 COMPUTER GRAPHICS · MASTERY GUIDE</div>
          <h1>${esc(labels.booklet)}</h1>
          <p>${laws.length} ${labels.lawsUnit} · ${questions.length} ${labels.questionsUnit} · ${exam.length} سؤال محلول ومشروح بالكامل.</p>
        </header>
        <section class="cg-print-section">
          <h2 class="cg-print-section-title">القسم الأول: ${labels.lawsSection} (${laws.length})</h2>
          ${laws.map(law => `<article class="cg-calm-sheet cg-print-item">${lawBody(law, walk)}</article>`).join('')}
        </section>
        <section class="cg-print-section">
          <h2 class="cg-print-section-title">القسم الثاني: جميع مسائل الامتحان المحلولة (${questions.length})</h2>
          ${questions.map((question, index) => `
            <article class="cg-calm-sheet cg-print-item">
              ${questionBanner(question, `مسألة ${index + 1} · ${question.tag}`, labels.questionKind)}
              ${question.render(walk)}
            </article>
          `).join('')}
        </section>
        <section class="cg-print-section">
          <h2 class="cg-print-section-title">القسم الثالث: بنك الأسئلة محلول ومشروح بالكامل (${exam.length})</h2>
          <div class="cg-print-exam-grid">
            ${exam.map((question, index) => `
              <article class="cg-quiz-card cg-print-exam-card">
                <div class="cg-print-q-num" lang="en">Q${index + 1} / ${exam.length}</div>
                <p class="cg-quiz-q" lang="en">${esc(question.q)}</p>
                <div class="cg-quiz-opts">
                  ${question.opts.map((option, position) => `<div class="cg-quiz-opt ${position === question.ans ? 'is-correct' : ''}">${position === question.ans ? '✓ ' : ''}${esc(option)}</div>`).join('')}
                </div>
                <div class="cg-quiz-feedback is-correct">
                  <strong>الإجابة الصحيحة والشرح:</strong>
                  <div>${esc(question.exp)}</div>
                </div>
              </article>
            `).join('')}
          </div>
        </section>
      `;
    }

    // The whole guide goes to paper: every rule, every solved question and the answered test.
    function print() {
      const booklet = document.createElement('div');
      booklet.id = 'cg-print-booklet';
      booklet.className = 'cg-print-booklet';
      booklet.innerHTML = bookletHtml();
      document.body.append(booklet);
      document.body.classList.add('cg-printing-booklet');
      page.printPage(() => {
        document.body.classList.remove('cg-printing-booklet');
        booklet.remove();
      });
    }

    const clicks = [
      ['[data-sync-row-k]', showStepOf],
      ['[data-tab]', target => show({tab: target.dataset.tab}, {scroll: true})],
      ['[data-law]', target => show({law: Number(target.dataset.law)})],
      ['[data-law-step]', target => show({law: clamp(state.law + Number(target.dataset.lawStep), laws.length - 1)}, {scroll: true})],
      ['[data-question]', target => show({question: Number(target.dataset.question)})],
      ['[data-question-step]', target => show({question: clamp(state.question + Number(target.dataset.questionStep), questions.length - 1)}, {scroll: true})],
      ['[data-walk-step]', target => walkTo(Number(target.dataset.walkStep))],
      ['[data-walk-move]', target => walkTo(walk.step + Number(target.dataset.walkMove))],
      ['[data-walk-play]', toggleWalk],
      ['[data-preset]', target => {
        Object.assign(solver.values, solver.presets[Number(target.dataset.preset)].values);
        render();
      }],
      ['[data-solver-toggle]', target => {
        solver.values[target.dataset.solverToggle] = !solver.values[target.dataset.solverToggle];
        render();
      }],
      ['[data-exam]', target => show({exam: Number(target.dataset.exam)})],
      ['[data-exam-step]', target => show({exam: clamp(state.exam + Number(target.dataset.examStep), exam.length - 1)})],
      ['[data-exam-option]', target => show({answers: {...state.answers, [state.exam]: Number(target.dataset.examOption)}})],
      ['[data-exam-reset]', () => show({exam: 0, answers: {}})]
    ];

    page.initFontSize({key: 'sem2_cg_slide_font_scale'});
    document.getElementById('cg-mastery-print-btn').addEventListener('click', print);
    mount.addEventListener('click', event => {
      for (const [selector, act] of clicks) {
        const target = event.target.closest(selector);
        if (target) return void act(target);
      }
    });
    mount.addEventListener('submit', event => {
      event.preventDefault();
      submitSolver(event.target);
    });
    // The calculator's fields depend on the chosen operation.
    mount.addEventListener('change', event => {
      if (event.target.matches('form select')) submitSolver(event.target.form);
    });
    mount.addEventListener('pointerover', event => {
      const pair = event.target.closest('[data-sync-k],[data-sync-row-k]');
      if (pair) markPair(pair.closest('.cg-table-split'), pair.dataset.syncK ?? pair.dataset.syncRowK);
    });
    mount.addEventListener('pointerout', event => {
      const split = event.target.closest('.cg-table-split');
      if (split && !split.contains(event.relatedTarget)) markPair(split);
    });
    render();
  }

  window.KernalStudy = {...window.KernalStudy, startGuide};
})();
