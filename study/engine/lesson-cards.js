/* One explained slide: its picture beside the explanation, notebook, exam note and question. */
(function () {
  'use strict';

  const esc = window.PortalUI.escapeHtml;
  const {examNotes, leadLine} = window.KernalStudy;
  const {toLines, pad2} = window.KernalStudy.text;

  const CELL_TONES = {copper: 'is-hl', hl: 'is-hl', sage: 'is-sage', amber: 'is-amber', danger: 'is-danger'};

  function createSlideCards({lesson, notebook, format, labels, arrange}) {
    const total = lesson.slides.length;
    const sectionOf = slide => (lesson.sections || []).find(section => slide.num >= section.from && slide.num <= section.to);

    function overviewHtml(slide) {
      return `
        <div class="cg-overview-box">
          <div class="cg-overview-label">
            <i data-lucide="book-open" aria-hidden="true"></i>
            <span>${esc(labels.overview(slide))}</span>
          </div>
          <div class="cg-exp-paragraphs">
            ${toLines(slide.explanation).map((line, index) => `<p class="cg-exp-main${index ? '' : ' is-lead'}">${format(line)}</p>`).join('')}
          </div>
        </div>
      `;
    }

    function easyGuideHtml(guide) {
      if (!guide) return '';
      const steps = (guide.steps || []).filter(Boolean);
      return `
        <section class="cg-easy-box" aria-label="${esc(labels.easyGuide)}">
          <div class="cg-easy-head">
            <i data-lucide="lightbulb" aria-hidden="true"></i>
            <span>${esc(guide.title || 'ببساطة شديدة — افهمها من غير تعقيد')}</span>
          </div>
          ${guide.analogy || guide.text ? `<p class="cg-easy-analogy">${format(guide.analogy || guide.text)}</p>` : ''}
          ${steps.length ? `
            <ol class="cg-easy-steps">
              ${steps.map((step, index) => `
                <li>
                  <span class="cg-easy-num" lang="en">${index + 1}</span>
                  <span class="cg-easy-txt">${format(step)}</span>
                </li>
              `).join('')}
            </ol>
          ` : ''}
          ${guide.shortcut ? `
            <div class="cg-easy-shortcut">
              <strong>الخلاصة في 3 ثواني:</strong>
              <span>${format(guide.shortcut)}</span>
            </div>
          ` : ''}
        </section>
      `;
    }

    function matrixPartHtml(part) {
      if (part.type === 'op') return `<span class="cg-mat-op" lang="en">${esc(part.text)}</span>`;
      const cells = (part.cells || []).map(cell => {
        const isMarked = cell && typeof cell === 'object';
        const tone = isMarked && cell.hl ? ` ${CELL_TONES[cell.hl] || 'is-hl'}` : '';
        return `<span class="cg-mat-cell${tone}" lang="en">${esc(isMarked ? cell.t : cell)}</span>`;
      });
      return `
        <div class="cg-mat-block">
          ${part.caption ? `<div class="cg-mat-caption" lang="en">${esc(part.caption)}</div>` : ''}
          <div class="cg-mat-bracket" style="--mat-cols:${Number(part.cols) || 3}" dir="ltr">${cells.join('')}</div>
        </div>
      `;
    }

    const matricesHtml = matrices => [matrices || []].flat().map(block => `
      <section class="cg-slide-mat-card" aria-label="${esc(labels.matrices)}">
        ${block.label ? `
          <div class="cg-slide-mat-head">
            <i data-lucide="grid-3x3" aria-hidden="true"></i>
            <span>${esc(block.label)}</span>
          </div>
        ` : ''}
        <div class="cg-mat-eq" dir="ltr">${(block.parts || []).map(matrixPartHtml).join('')}</div>
        ${block.note ? `<p class="cg-slide-mat-note">${format(block.note)}</p>` : ''}
      </section>
    `).join('');

    function pointBodyHtml(value) {
      const lines = toLines(value);
      if (lines.length < 2) return `<p class="cg-point-desc">${format(lines[0] || '')}</p>`;
      const asksFirst = /[؟?:]\s*$/.test(lines[0]) && lines[0].length <= 110;
      return `<ul class="cg-point-steps">${lines.map((line, index) => `<li class="${index === 0 && asksFirst ? 'is-lead-q' : ''}">${format(line)}</li>`).join('')}</ul>`;
    }

    function pointsHtml(slide) {
      if (!slide.points?.length) return '';
      return `
        <section class="cg-lines-section" id="cg-sec-lines-${slide.num}" aria-label="تفصيل سطور السلايد">
          <div class="cg-lines-head">
            <i data-lucide="list" aria-hidden="true"></i>
            <span>${esc(labels.points(slide))}</span>
          </div>
          <ul class="cg-points-list">
            ${slide.points.map((point, index) => `
              <li class="cg-point-item">
                ${point.term ? `
                  <div class="cg-point-en-row">
                    <span class="cg-point-index" lang="en">${pad2(index + 1)}</span>
                    <span class="cg-point-term" lang="en" dir="ltr">${leadLine(point.term)}</span>
                  </div>
                ` : ''}
                <div class="cg-point-body">${pointBodyHtml(point.desc)}</div>
              </li>
            `).join('')}
          </ul>
        </section>
      `;
    }

    function depthHtml(depth, isOpen) {
      if (!depth) return '';
      const paragraphs = (depth.paragraphs || [depth.text]).filter(Boolean);
      return `
        <details class="cg-depth-drawer" ${isOpen ? 'open' : ''}>
          <summary>
            <span class="cg-depth-summary-left">
              <i data-lucide="layers" aria-hidden="true"></i>
              <span>${labels.depth}${depth.title ? ` — ${esc(depth.title)}` : ''}</span>
            </span>
            <span class="cg-depth-chevron">${labels.depthHint}</span>
          </summary>
          <div class="cg-depth-content">
            ${paragraphs.map(line => `<p>${format(line)}</p>`).join('')}
            ${depth.formula ? `<div class="cg-formula-box" lang="en">${esc(depth.formula)}</div>` : ''}
          </div>
        </details>
      `;
    }

    function examHtml(slide) {
      const notes = examNotes(slide);
      if (!notes.length) return '';
      const {tag} = slide.examSpot;
      return `
        <section class="cg-exam-card" id="cg-sec-exam-${slide.num}" aria-label="موضع سؤال في الامتحان">
          <div class="cg-drawer-head">
            <i data-lucide="flame" aria-hidden="true"></i>
            <span>${esc(labels.exam(slide))}</span>
            ${tag ? `<span class="cg-exam-tag" lang="en">${esc(tag)}</span>` : ''}
          </div>
          <ul class="cg-exam-list">
            ${notes.map(({en, ar}) => `
              <li class="cg-exam-item">
                ${en ? `<div class="cg-exam-en" lang="en">${esc(en)}</div>` : ''}
                ${ar ? `<div class="cg-exam-ar">${format(ar)}</div>` : ''}
              </li>
            `).join('')}
          </ul>
        </section>
      `;
    }

    // answer is the chosen option, or undefined while the question is open.
    function questionHtml(slide, answer, isRevealed) {
      const question = slide.quiz;
      if (!question) return '';
      // Lessons name the position of the right option "correct" or "answer".
      const {correct = question.answer} = question;
      const isAnswered = answer !== undefined;
      const isRight = !isAnswered || answer === correct;
      const showsAnswer = isAnswered || isRevealed;
      const optionClass = index => {
        if (!showsAnswer) return 'cg-quiz-opt';
        if (index === correct) return 'cg-quiz-opt is-correct';
        return index === answer ? 'cg-quiz-opt is-wrong' : 'cg-quiz-opt';
      };
      const verdict = !isAnswered ? 'الإجابة الصحيحة والشرح:' : isRight ? 'إجابة صحيحة — ممتاز!' : 'إجابة غير دقيقة — راجع التفسير:';
      return `
        <section class="cg-quiz-card" id="cg-sec-quiz-${slide.num}" aria-label="سؤال سريع على السلايد">
          <div class="cg-drawer-head">
            <span style="display:inline-flex;align-items:center;gap:7px">
              <i data-lucide="help-circle" aria-hidden="true"></i>
              <span>اختبر فهمك على السلايد</span>
            </span>
            ${question.source ? `<span class="cg-exam-tag" lang="en" dir="ltr">${esc(question.source)}</span>` : ''}
          </div>
          <p class="cg-quiz-q" lang="en">${esc(question.question)}</p>
          <div class="cg-quiz-opts">
            ${question.options.map((option, index) => `<button type="button" class="${optionClass(index)}" data-quiz-slide="${slide.num}" data-quiz-opt="${index}" ${showsAnswer ? 'disabled' : ''}>${esc(option)}</button>`).join('')}
          </div>
          ${showsAnswer ? `
            <div class="cg-quiz-feedback ${isRight ? 'is-correct' : 'is-wrong'}" role="status">
              <strong>${verdict}</strong>
              <div>${format(question.explanation)}</div>
            </div>
          ` : ''}
        </section>
      `;
    }

    const dimButtonHtml = isDimmed => `
      <i data-lucide="${isDimmed ? 'sun' : 'moon'}" aria-hidden="true"></i>
      <span>${isDimmed ? 'سطوع عادي' : 'تهدئة'}</span>
    `;

    // Previous, next and shortcuts to the parts of the open slide.
    function dockHtml(slide, parts) {
      const jumps = [
        parts.points && `<a class="cg-dock-pill" href="#cg-sec-lines-${slide.num}">السطور</a>`,
        parts.notebook && `<a class="cg-dock-pill is-nb" href="#cg-sec-nb-${slide.num}">الكشكول</a>`,
        parts.exam && `<a class="cg-dock-pill is-exam" href="#cg-sec-exam-${slide.num}">الامتحان</a>`,
        parts.question && `<a class="cg-dock-pill is-quiz" href="#cg-sec-quiz-${slide.num}">اختبر فهمك</a>`
      ].filter(Boolean).join('');
      return `
        <div class="cg-plate-dock" aria-label="التنقل السريع داخل الشريحة">
          <div class="cg-plate-dock-nav">
            <button type="button" class="cg-dock-step" data-step-dir="prev" ${slide.num <= 1 ? 'disabled' : ''}>
              <i data-lucide="chevron-right" aria-hidden="true"></i>
              <span>السابقة</span>
            </button>
            <span class="cg-dock-pos" lang="en">${pad2(slide.num)} / ${pad2(total)}</span>
            <button type="button" class="cg-dock-step is-primary" data-step-dir="next" ${slide.num >= total ? 'disabled' : ''}>
              <span>التالية</span>
              <i data-lucide="chevron-left" aria-hidden="true"></i>
            </button>
          </div>
          ${jumps ? `<div class="cg-plate-dock-jumps">${jumps}</div>` : ''}
        </div>
      `;
    }

    function plateHtml(slide, {isDimmed, isEager}) {
      const image = `../../${lesson.slideBasePath}/slide_${slide.num}.webp`;
      const zoom = `data-zoom-src="${esc(image)}" data-zoom-caption="سلايد ${slide.num} — ${esc(slide.title)}"`;
      const section = sectionOf(slide);
      return `
        <div class="cg-slide-plate${isDimmed ? ' is-dimmed' : ''}">
          <div class="cg-slide-plate-head">
            <span class="cg-plate-code" lang="en">SLIDE ${pad2(slide.num)} / ${pad2(total)}</span>
            ${section ? `<span class="cg-plate-section">${esc(section.title)}</span>` : ''}
            <div class="cg-plate-head-btns">
              <button type="button" class="cg-zoom-btn" data-toggle-dim-slide aria-pressed="${isDimmed}" title="تهدئة سطوع السلايد لراحة العين ليلاً">${dimButtonHtml(isDimmed)}</button>
              <button type="button" class="cg-zoom-btn" ${zoom}>
                <i data-lucide="maximize-2" aria-hidden="true"></i>
                <span>تكبير</span>
              </button>
            </div>
          </div>
          <button type="button" class="cg-slide-img-wrap" ${zoom} aria-label="تكبير صورة سلايد ${slide.num}">
            <img src="${esc(image)}" alt="الشريحة رقم ${slide.num}: ${esc(slide.title)}" loading="${isEager ? 'eager' : 'lazy'}" decoding="async">
          </button>
          <div class="cg-slide-plate-foot">
            <span>اضغط على الصورة للتكبير بملء الشاشة</span>
            <span lang="en" dir="ltr">${esc(lesson.sourceFile)} · p.${slide.num}</span>
          </div>
        </div>
      `;
    }

    function slideHtml(slide, {paper, answer, isDimmed, isEager = false, isOpen = false, isRevealed = false, withDock = false}) {
      const parts = {
        overview: overviewHtml(slide),
        easyGuide: easyGuideHtml(slide.easyGuide),
        matrices: matricesHtml(slide.matrices),
        points: pointsHtml(slide),
        notebook: notebook.slideHtml(slide, paper),
        depth: depthHtml(slide.depth, isOpen),
        exam: examHtml(slide),
        question: questionHtml(slide, answer, isRevealed)
      };
      return `
        <article class="cg-slide-bench" id="slide-bench-${slide.num}" data-slide-num="${slide.num}">
          <div class="cg-slide-plate-col">
            ${plateHtml(slide, {isDimmed, isEager})}
            ${withDock ? dockHtml(slide, parts) : ''}
          </div>
          <div class="cg-slide-explain-col">
            <header class="cg-exp-head">
              <div class="cg-exp-badges">
                <span class="cg-badge-num">سلايد ${slide.num}</span>
                ${slide.examSpot ? '<span class="cg-badge-exam">موضع امتحان</span>' : ''}
              </div>
              <h3 class="cg-exp-title">${esc(slide.title)}</h3>
              ${slide.enTitle ? `<p class="cg-exp-en" lang="en">${esc(slide.enTitle)}</p>` : ''}
            </header>
            ${arrange(parts, slide, lesson)}
          </div>
        </article>
      `;
    }

    return {slideHtml, dimButtonHtml};
  }

  window.KernalStudy = {...window.KernalStudy, createSlideCards};
})();
