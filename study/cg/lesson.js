/* Unified Slide-by-Slide Interactive Study Engine for Computer Graphics */
(function () {
  'use strict';

  const params = new URLSearchParams(window.location.search);
  const lecId = String(params.get('lecture') || '1');
  const registry = window.CG_SLIDE_LESSONS || {};
  const lesson = registry[lecId] || registry['1'];

  if (!lesson || !Array.isArray(lesson.slides) || !lesson.slides.length) {
    const main = document.getElementById('cg-lesson-main');
    if (main) {
      main.innerHTML = '<div style="padding:40px;text-align:center"><h2>تعذّر تحميل بيانات المحاضرة</h2><p>ارجع لصفحة المادة وجرّب مرة أخرى.</p></div>';
    }
    return;
  }

  const STORAGE_KEY = (lesson.storagePrefix || 'sem2_cg_slide_lesson_v1_') + lesson.id;
  const FONT_KEY = 'sem2_cg_slide_font_scale';

  const storage = (window.PortalStorage && typeof window.PortalStorage.getItem === 'function')
    ? window.PortalStorage
    : {
        getItem(k) { try { return localStorage.getItem(k); } catch (_) { return null; } },
        setItem(k, v) { try { localStorage.setItem(k, String(v)); } catch (_) {} }
      };

  const problemLab = (window.CG_PROBLEM_LABS && window.CG_PROBLEM_LABS[lesson.id]) || null;

  const requestedMode = params.get('mode');
  const initialMode = requestedMode === 'all'
    ? 'all'
    : requestedMode === 'notebook'
      ? 'notebook'
      : (requestedMode === 'problems' && problemLab)
        ? 'problems'
        : 'single';

  const state = {
    mode: initialMode,
    index: 0,
    examOnly: false,
    expandDepth: false,
    notebookRecall: false,
    paperOverride: null,
    dimSlide: storage.getItem('sem2_cg_dim_slide') !== '0',
    fontScale: Number(storage.getItem(FONT_KEY)) || 1,
    answers: {},
    problemsMounted: false
  };

  // Restore last slide position (or ?slide=N)
  const requestedSlide = parseInt(params.get('slide'), 10);
  if (requestedSlide >= 1 && requestedSlide <= lesson.slides.length) {
    state.index = requestedSlide - 1;
  } else {
    const savedSlide = parseInt(storage.getItem(STORAGE_KEY), 10);
    if (savedSlide >= 1 && savedSlide <= lesson.slides.length) {
      state.index = savedSlide - 1;
    }
  }

  function esc(value) {
    return String(value ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function isolateLatinSegment(plain) {
    // Isolate math formulas / English technical terms (including 2D, 3D, 8-Way, 24-bit) so LTR/RTL never tangles.
    const tokenRe = /(?:\([A-Za-z0-9_±+\-.,\s/*^²³·=<>≤≥]+\)|(?:[0-9]+(?:-)?[A-Za-z]|[A-Za-z])[A-Za-z0-9_²³]*(?:[\s\-/&+*=<>≤≥·^²³():,.]+[A-Za-z0-9_²³()]+)*)/g;
    let out = '';
    let last = 0;
    let match;

    while ((match = tokenRe.exec(plain)) !== null) {
      let token = match[0];
      const start = match.index;
      // Only isolate parenthesized expressions if they actually contain Latin letters (keep Arabic "(1)" as plain text)
      if (token.startsWith('(') && !/[A-Za-z]/.test(token)) {
        continue;
      }

      // Strip trailing punctuation like "." or "," or ":" so punctuation stays cleanly in Arabic flow
      let suffix = '';
      while (token.length > 1 && /[.,;:!?]$/.test(token)) {
        suffix = token.slice(-1) + suffix;
        token = token.slice(0, -1);
      }
      // Strip unbalanced trailing ")"
      const openCount = (token.match(/\(/g) || []).length;
      const closeCount = (token.match(/\)/g) || []).length;
      if (closeCount > openCount && token.endsWith(')')) {
        suffix = ')' + suffix;
        token = token.slice(0, -1);
      }

      out += esc(plain.slice(last, start));
      const isMath = /[=+^²³≤≥<>·/]|_[0-9a-zA-Z]|\([^)]*,[^)]*\)/.test(token);
      const cls = isMath ? 'cg-math-pill' : 'cg-en-chip';
      out += `<span class="${cls}" lang="en">${esc(token)}</span>${esc(suffix)}`;
      last = start + match[0].length;
    }

    out += esc(plain.slice(last));
    return out;
  }

  function formatCodeAndLatin(segment) {
    // Explicit `backtick` spans render as math pills for formulas/equations, or calm inline English chips for plain terms
    const parts = segment.split(/`([^`]+)`/);
    return parts.map((part, idx) => {
      if (idx % 2 === 1) {
        const isMath = /[=+^²³≤≥<>·/√Δ±]|_[0-9a-zA-Z]|\([^)]*,[^)]*\)/.test(part);
        const cls = isMath ? 'cg-math-pill' : 'cg-en-chip';
        return `<span class="${cls}" lang="en">${esc(part)}</span>`;
      }
      return isolateLatinSegment(part);
    }).join('');
  }

  function formatRichText(value) {
    const str = String(value ?? '');
    if (!str) return '';
    // Support **bold** emphasis around prose/pills while preserving `backtick` math pills & Latin isolation
    const boldParts = str.split(/\*\*([^*]+)\*\*/);
    return boldParts.map((part, idx) => {
      if (idx % 2 === 1) {
        return `<strong>${formatCodeAndLatin(part)}</strong>`;
      }
      return formatCodeAndLatin(part);
    }).join('');
  }

  function renderPointBody(desc) {
    const lines = Array.isArray(desc)
      ? desc.filter(Boolean)
      : String(desc ?? '').split(/\n+/).map(s => s.trim()).filter(Boolean);

    if (lines.length > 1) {
      return `<ul class="cg-point-steps">${lines.map((line, idx) => {
        const isLeadQuestion = idx === 0 && /[؟?:]\s*$/.test(line) && line.length <= 110;
        return `<li class="${isLeadQuestion ? 'is-lead-q' : ''}">${formatRichText(line)}</li>`;
      }).join('')}</ul>`;
    }
    return `<p class="cg-point-desc">${formatRichText(lines[0] || '')}</p>`;
  }

  function renderExplanationParagraphs(explanation) {
    const paras = Array.isArray(explanation)
      ? explanation.filter(Boolean)
      : String(explanation ?? '').split(/\n+/).map(s => s.trim()).filter(Boolean);
    return `<div class="cg-exp-paragraphs">${paras.map((p, idx) => `<p class="cg-exp-main${idx === 0 ? ' is-lead' : ''}">${formatRichText(p)}</p>`).join('')}</div>`;
  }

  function renderVisualBox(visualKey) {
    if (!visualKey || !window.CG_VISUALS || !window.CG_VISUALS[visualKey]) return '';
    const v = window.CG_VISUALS[visualKey];
    const svgMarkup = typeof v.svg === 'function' ? v.svg() : String(v.svg || '');
    if (!svgMarkup) return '';
    return `
      <section class="cg-visual-box" aria-label="توضيح بصري للفكرة">
        <div class="cg-visual-head">
          <span class="cg-visual-head-left">
            <i data-lucide="layers" aria-hidden="true"></i>
            <span>${esc(v.title || 'تخيّل الفكرة بصرياً')}</span>
          </span>
        </div>
        <div class="cg-visual-svg-wrap">${svgMarkup}</div>
        ${v.caption ? `<p class="cg-visual-caption">${formatRichText(v.caption)}</p>` : ''}
      </section>
    `;
  }

  function renderEasyGuide(guide) {
    if (!guide) return '';
    const steps = Array.isArray(guide.steps) ? guide.steps.filter(Boolean) : [];
    return `
      <section class="cg-easy-box" aria-label="تبسيط الفكرة بالأرقام">
        <div class="cg-easy-head">
          <i data-lucide="lightbulb" aria-hidden="true"></i>
          <span>${esc(guide.title || 'ببساطة شديدة — افهمها من غير تعقيد')}</span>
        </div>
        ${guide.analogy ? `<p class="cg-easy-analogy">${formatRichText(guide.analogy)}</p>` : ''}
        ${steps.length ? `
          <ol class="cg-easy-steps">
            ${steps.map((st, idx) => `
              <li>
                <span class="cg-easy-num" lang="en">${idx + 1}</span>
                <span class="cg-easy-txt">${formatRichText(st)}</span>
              </li>
            `).join('')}
          </ol>
        ` : ''}
        ${guide.shortcut ? `
          <div class="cg-easy-shortcut">
            <strong>الخلاصة في 3 ثواني:</strong>
            <span>${formatRichText(guide.shortcut)}</span>
          </div>
        ` : ''}
      </section>
    `;
  }

  function renderSlideMatrices(matrices) {
    const blocks = Array.isArray(matrices) ? matrices : (matrices ? [matrices] : []);
    if (!blocks.length) return '';
    const hlMap = { copper: ' is-hl', hl: ' is-hl', sage: ' is-sage', amber: ' is-amber', danger: ' is-danger' };
    return blocks.map((blk) => {
      const partsHtml = (blk.parts || []).map((part) => {
        if (part.type === 'op') {
          return `<span class="cg-mat-op" lang="en">${esc(part.text)}</span>`;
        }
        const cols = Number(part.cols) || 3;
        const cellsHtml = (part.cells || []).map((cell) => {
          const isObj = cell && typeof cell === 'object';
          const text = isObj ? cell.t : cell;
          const hl = isObj && cell.hl ? (hlMap[cell.hl] || ' is-hl') : '';
          return `<span class="cg-mat-cell${hl}" lang="en">${esc(text)}</span>`;
        }).join('');
        return `
          <div class="cg-mat-block">
            ${part.caption ? `<div class="cg-mat-caption" lang="en">${esc(part.caption)}</div>` : ''}
            <div class="cg-mat-bracket" style="--mat-cols:${cols}" dir="ltr">${cellsHtml}</div>
          </div>
        `;
      }).join('');

      return `
        <section class="cg-slide-mat-card" aria-label="عرض المصفوفات بشكل منظم">
          ${blk.label ? `
            <div class="cg-slide-mat-head">
              <i data-lucide="grid-3x3" aria-hidden="true"></i>
              <span>${esc(blk.label)}</span>
            </div>
          ` : ''}
          <div class="cg-mat-eq" dir="ltr">${partsHtml}</div>
          ${blk.note ? `<p class="cg-slide-mat-note">${formatRichText(blk.note)}</p>` : ''}
        </section>
      `;
    }).join('');
  }

  function pad2(n) {
    return String(n).padStart(2, '0');
  }

  function refreshIcons(scope) {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      try {
        window.lucide.createIcons(scope ? { root: scope } : {});
      } catch (_) {
        window.lucide.createIcons();
      }
    }
  }

  function getSectionForSlide(slideNum) {
    return (lesson.sections || []).find(s => slideNum >= s.from && slideNum <= s.to) || null;
  }

  function applyFontScale() {
    state.fontScale = Math.max(0.85, Math.min(1.3, Number(state.fontScale.toFixed(2))));
    document.documentElement.style.setProperty('--cg-font-scale', String(state.fontScale));
    storage.setItem(FONT_KEY, state.fontScale);
  }

  function formatEnLeadLine(line) {
    const str = String(line || '').trim();
    const colonIdx = str.indexOf(':');
    if (colonIdx > 0 && colonIdx <= 60) {
      const lead = str.slice(0, colonIdx + 1);
      const rest = str.slice(colonIdx + 1);
      return `<mark class="cg-hw-lead-hl">${esc(lead)}</mark>${esc(rest)}`;
    }
    const dashMatch = str.match(/^([^—–-]{2,48}?)(\s+[—–-]\s+)(.+)$/);
    if (dashMatch) {
      return `<mark class="cg-hw-lead-hl">${esc(dashMatch[1])}</mark>${esc(dashMatch[2] + dashMatch[3])}`;
    }
    const parenMatch = str.match(/^([A-Za-z0-9\s/&-]{2,32}?)(\s+\(.+)$/);
    if (parenMatch) {
      return `<mark class="cg-hw-lead-hl">${esc(parenMatch[1])}</mark>${esc(parenMatch[2])}`;
    }
    return esc(str);
  }

  function getNotebookPaperClass() {
    if (state.paperOverride === 'warm') return 'is-warm-paper';
    if (state.paperOverride === 'dark') return 'is-dark-paper';
    const curTheme = document.documentElement.getAttribute('data-theme') || 'dark';
    return curTheme === 'dark' ? 'is-dark-paper' : 'is-warm-paper';
  }

  function renderNotebookArBody(arValue) {
    if (!arValue) return '';
    const lines = Array.isArray(arValue)
      ? arValue.map(s => String(s ?? '').trim()).filter(Boolean)
      : String(arValue).split(/\n+/).map(s => s.trim()).filter(Boolean);
    if (!lines.length) return '';
    const bodyText = (lines.length > 1 && /[:：]\s*$/.test(lines[0]))
      ? lines.slice(1).join(' ')
      : lines[0];
    return `<p class="cg-nb-ar-text"><span class="cg-hw-arrow">←</span> ${formatRichText(bodyText)}</p>`;
  }

  function renderNotebookLines(nbLines) {
    if (!Array.isArray(nbLines) || !nbLines.length) return '';
    let inGroup = false;
    let regularIdx = 0;

    return nbLines.map((item) => {
      const isObj = item && typeof item === 'object';
      const enRaw = isObj ? String(item.en ?? '').trim() : String(item ?? '').trim();

      if (isObj && item.isGroup) {
        inGroup = true;
        const arGroup = String(item.ar ?? '').trim();
        return `
          <li class="cg-nb-group">
            <span class="cg-nb-group-en" lang="en" dir="ltr">${esc(enRaw)}</span>
            ${arGroup ? `<span class="cg-nb-group-ar" dir="rtl">${esc(arGroup)}</span>` : ''}
          </li>
        `;
      }

      if (isObj && item.endGroup) {
        inGroup = false;
      }

      const arHtml = isObj ? renderNotebookArBody(item.ar) : '';
      const prefixMatch = enRaw.match(/^(\d+[.)]|\d+[a-z]\.|(?:Step|Steps|Case|Rule|Part|Check)\s+\d+(?:-\d+)?\s*:?)\s+(.*)$/i);
      let marker;
      let displayEn;

      if (prefixMatch) {
        marker = prefixMatch[1];
        displayEn = prefixMatch[2];
      } else if (inGroup) {
        marker = '•';
        displayEn = enRaw;
      } else {
        regularIdx += 1;
        marker = `${regularIdx}.`;
        displayEn = enRaw;
      }

      const subCls = inGroup ? ' is-sub' : '';
      return `
        <li class="cg-nb-entry${subCls}">
          <div class="cg-nb-en-block" lang="en" dir="ltr">
            <div class="cg-nb-en-line">
              <span class="cg-nb-num">${esc(marker)}</span>
              <span class="cg-nb-en-text">${formatEnLeadLine(displayEn)}</span>
            </div>
          </div>
          ${arHtml ? `<div class="cg-nb-ar-block" dir="rtl">${arHtml}</div>` : ''}
        </li>
      `;
    }).join('');
  }

  function getNotebookCopyText(slide) {
    if (!slide || !slide.notebook) return '';
    const nbTitle = !Array.isArray(slide.notebook) && slide.notebook.title ? slide.notebook.title : (slide.enTitle || slide.title);
    const nbLines = Array.isArray(slide.notebook) ? slide.notebook : (slide.notebook.lines || []);
    const header = `Slide ${slide.num} — ${nbTitle}`;
    let inGroup = false;
    let regularIdx = 0;
    const body = nbLines.map((item) => {
      const isObj = item && typeof item === 'object';
      const enRaw = isObj ? String(item.en ?? '').trim() : String(item ?? '').trim();
      if (isObj && item.isGroup) {
        inGroup = true;
        return `\n${enRaw}`;
      }
      if (isObj && item.endGroup) inGroup = false;
      const hasPrefix = /^(\d+[.)]|\d+[a-z]\.|(?:Step|Steps|Case|Rule|Part|Check)\s+\d+)/i.test(enRaw);
      if (inGroup) return `  ${hasPrefix ? enRaw : `- ${enRaw}`}`;
      if (hasPrefix) return enRaw;
      regularIdx += 1;
      return `${regularIdx}. ${enRaw}`;
    }).join('\n');
    return `${header}\n${body}`;
  }

  function renderSlideCard(slide, options) {
    const opts = options || {};
    const sec = getSectionForSlide(slide.num);
    const total = lesson.slides.length;
    const imgSrc = `../../${lesson.slideBasePath}/slide_${slide.num}.webp`;
    const isAnswered = Object.prototype.hasOwnProperty.call(state.answers, slide.num);
    const chosenIdx = state.answers[slide.num];

    const pointsHtml = Array.isArray(slide.points) && slide.points.length
      ? `<section class="cg-lines-section" id="cg-sec-lines-${slide.num}" aria-label="تفصيل سطور السلايد">
          <div class="cg-lines-head">
            <i data-lucide="list" aria-hidden="true"></i>
            <span>تفصيل سطور سلايد ${slide.num} خطوة بخطوة</span>
          </div>
          <ul class="cg-points-list">${slide.points.map((pt, idx) => `
            <li class="cg-point-item">
              ${pt.term ? `
                <div class="cg-point-en-row">
                  <span class="cg-point-index" lang="en">${pad2(idx + 1)}</span>
                  <span class="cg-point-term" lang="en" dir="ltr">${formatEnLeadLine(pt.term)}</span>
                </div>
              ` : ''}
              <div class="cg-point-body">${renderPointBody(pt.desc)}</div>
            </li>
          `).join('')}</ul>
        </section>`
      : '';

    const visualHtml = renderVisualBox(slide.visual);
    const easyGuideHtml = renderEasyGuide(slide.easyGuide);
    const matricesHtml = renderSlideMatrices(slide.matrices);

    const nbTitle = slide.notebook && !Array.isArray(slide.notebook) ? slide.notebook.title : '';
    const nbLines = Array.isArray(slide.notebook)
      ? slide.notebook
      : (slide.notebook && Array.isArray(slide.notebook.lines) ? slide.notebook.lines : []);

    const paperCls = getNotebookPaperClass();
    const isWarmPaper = paperCls === 'is-warm-paper';
    const notebookHtml = nbLines.length
      ? `<section class="cg-notebook-card cg-hw-sheet ${paperCls}" id="cg-sec-nb-${slide.num}" aria-label="ملخص الكشكول">
          <div class="cg-nb-head">
            <div class="cg-nb-head-right">
              <span class="cg-hw-stamp" lang="en">NOTEBOOK · SLIDE ${pad2(slide.num)}</span>
              <h4 class="cg-nb-head-title">ملخص الكشكول</h4>
            </div>
            <div class="cg-nb-head-actions">
              <button type="button" class="cg-nb-action-btn" data-toggle-nb-paper title="تبديل لون ورقة الكشكول">
                <i data-lucide="${isWarmPaper ? 'moon' : 'sun'}" aria-hidden="true"></i>
                <span>${isWarmPaper ? 'ورقة داكنة' : 'ورقة فاتحة'}</span>
              </button>
              <button type="button" class="cg-nb-action-btn" data-toggle-card-ar aria-pressed="false" title="إخفاء أو إظهار الشرح العربي للمراجعة السريعة">
                <span>إخفاء الشرح</span>
              </button>
              <button type="button" class="cg-nb-action-btn" data-copy-notebook="${slide.num}" title="نسخ ملخص الكشكول بالإنجليزي">
                <span>نسخ</span>
              </button>
            </div>
          </div>
          <div class="cg-notebook-body">
            ${nbTitle ? `<p class="cg-notebook-heading" lang="en" dir="ltr">${esc(nbTitle)}</p>` : ''}
            <ol class="cg-notebook-list">
              ${renderNotebookLines(nbLines)}
            </ol>
          </div>
        </section>`
      : '';

    const depthHtml = slide.depth
      ? `<details class="cg-depth-drawer" ${opts.openDepth ? 'open' : ''}>
          <summary>
            <span class="cg-depth-summary-left">
              <i data-lucide="layers" aria-hidden="true"></i>
              <span>عمق في الشرح${slide.depth.title ? ' — ' + esc(slide.depth.title) : ''}</span>
            </span>
            <span class="cg-depth-chevron">اضغط للتفاصيل</span>
          </summary>
          <div class="cg-depth-content">
            ${(Array.isArray(slide.depth.paragraphs) ? slide.depth.paragraphs : [slide.depth.text]).filter(Boolean).map(p => `<p>${formatRichText(p)}</p>`).join('')}
            ${slide.depth.formula ? `<div class="cg-formula-box" lang="en">${esc(slide.depth.formula)}</div>` : ''}
          </div>
        </details>`
      : '';

    let examHtml = '';
    if (slide.examSpot) {
      const rawItems = Array.isArray(slide.examSpot.items) && slide.examSpot.items.length
        ? slide.examSpot.items
        : [{ ar: slide.examSpot.text }];
      examHtml = `<section class="cg-exam-card" id="cg-sec-exam-${slide.num}" aria-label="موضع سؤال في الامتحان">
          <div class="cg-drawer-head">
            <i data-lucide="flame" aria-hidden="true"></i>
            <span>${esc(slide.examSpot.heading || 'موضع سؤال في الامتحان')} — سلايد ${slide.num}</span>
            ${slide.examSpot.tag ? `<span class="cg-exam-tag" lang="en">${esc(slide.examSpot.tag)}</span>` : ''}
          </div>
          <ul class="cg-exam-list">
            ${rawItems.map(item => `
              <li class="cg-exam-item">
                ${item.en ? `<div class="cg-exam-en" lang="en">${esc(item.en)}</div>` : ''}
                ${item.ar ? `<div class="cg-exam-ar">${formatRichText(item.ar)}</div>` : ''}
              </li>
            `).join('')}
          </ul>
        </section>`;
    }

    let quizHtml = '';
    if (slide.quiz) {
      const q = slide.quiz;
      const revealQuiz = Boolean(isAnswered || opts.revealQuiz);
      const optButtons = q.options.map((opt, idx) => {
        let cls = 'cg-quiz-opt';
        if (revealQuiz) {
          if (idx === q.correct) cls += ' is-correct';
          else if (isAnswered && idx === chosenIdx) cls += ' is-wrong';
        }
        return `<button type="button" class="${cls}" data-quiz-slide="${slide.num}" data-quiz-opt="${idx}" ${revealQuiz ? 'disabled' : ''}>${esc(opt)}</button>`;
      }).join('');

      const feedback = revealQuiz
        ? `<div class="cg-quiz-feedback ${(!isAnswered || chosenIdx === q.correct) ? 'is-correct' : 'is-wrong'}" role="status">
            <strong>${isAnswered ? (chosenIdx === q.correct ? 'إجابة صحيحة — ممتاز!' : 'إجابة غير دقيقة — راجع التفسير:') : 'الإجابة الصحيحة والشرح:'}</strong>
            <div>${formatRichText(q.explanation || q.why || '')}</div>
          </div>`
        : '';

      quizHtml = `
        <section class="cg-quiz-card" id="cg-sec-quiz-${slide.num}" aria-label="سؤال سريع على السلايد">
          <div class="cg-drawer-head">
            <span style="display:inline-flex;align-items:center;gap:7px">
              <i data-lucide="help-circle" aria-hidden="true"></i>
              <span>اختبر فهمك على السلايد</span>
            </span>
            ${q.source ? `<span class="cg-exam-tag" lang="en" dir="ltr">${esc(q.source)}</span>` : ''}
          </div>
          <p class="cg-quiz-q" lang="en">${esc(q.question)}</p>
          <div class="cg-quiz-opts">${optButtons}</div>
          ${feedback}
        </section>
      `;
    }

    const dimCls = state.dimSlide ? ' is-dimmed' : '';
    const dockJumpPills = [
      pointsHtml ? `<a class="cg-dock-pill" href="#cg-sec-lines-${slide.num}">السطور</a>` : '',
      notebookHtml ? `<a class="cg-dock-pill is-nb" href="#cg-sec-nb-${slide.num}">الكشكول</a>` : '',
      examHtml ? `<a class="cg-dock-pill is-exam" href="#cg-sec-exam-${slide.num}">الامتحان</a>` : '',
      quizHtml ? `<a class="cg-dock-pill is-quiz" href="#cg-sec-quiz-${slide.num}">اختبر فهمك</a>` : ''
    ].filter(Boolean).join('');

    const plateDockHtml = state.mode === 'single'
      ? `<div class="cg-plate-dock" aria-label="التنقل السريع داخل الشريحة">
          <div class="cg-plate-dock-nav">
            <button type="button" class="cg-dock-step" data-step-dir="prev" ${state.index <= 0 ? 'disabled' : ''}>
              <i data-lucide="chevron-right" aria-hidden="true"></i>
              <span>السابقة</span>
            </button>
            <span class="cg-dock-pos" lang="en">${pad2(slide.num)} / ${pad2(total)}</span>
            <button type="button" class="cg-dock-step is-primary" data-step-dir="next" ${state.index >= total - 1 ? 'disabled' : ''}>
              <span>التالية</span>
              <i data-lucide="chevron-left" aria-hidden="true"></i>
            </button>
          </div>
          ${dockJumpPills ? `<div class="cg-plate-dock-jumps">${dockJumpPills}</div>` : ''}
        </div>`
      : '';

    return `
      <article class="cg-slide-bench" id="slide-bench-${slide.num}" data-slide-num="${slide.num}">
        <div class="cg-slide-plate-col">
          <div class="cg-slide-plate${dimCls}">
            <div class="cg-slide-plate-head">
              <span class="cg-plate-code" lang="en">SLIDE ${pad2(slide.num)} / ${pad2(total)}</span>
              ${sec ? `<span class="cg-plate-section">${esc(sec.title)}</span>` : ''}
              <div class="cg-plate-head-btns">
                <button type="button" class="cg-zoom-btn" data-toggle-dim-slide aria-pressed="${String(state.dimSlide)}" title="تهدئة سطوع السلايد لراحة العين ليلاً">
                  <i data-lucide="${state.dimSlide ? 'sun' : 'moon'}" aria-hidden="true"></i>
                  <span>${state.dimSlide ? 'سطوع عادي' : 'تهدئة'}</span>
                </button>
                <button type="button" class="cg-zoom-btn" data-zoom-src="${esc(imgSrc)}" data-zoom-caption="سلايد ${slide.num} — ${esc(slide.title)}">
                  <i data-lucide="maximize-2" aria-hidden="true"></i>
                  <span>تكبير</span>
                </button>
              </div>
            </div>
            <button type="button" class="cg-slide-img-wrap" data-zoom-src="${esc(imgSrc)}" data-zoom-caption="سلايد ${slide.num} — ${esc(slide.title)}" aria-label="تكبير صورة سلايد ${slide.num}">
              <img src="${esc(imgSrc)}" alt="الشريحة رقم ${slide.num}: ${esc(slide.title)}" loading="${opts.eager ? 'eager' : 'lazy'}" decoding="async">
            </button>
            <div class="cg-slide-plate-foot">
              <span>اضغط على الصورة للتكبير بملء الشاشة</span>
              ${lesson.sourceHref ? `<a href="${esc(lesson.sourceHref)}#page=${slide.num}" target="_blank" rel="noopener" aria-label="افتح صفحة ${slide.num} في ملف PDF الأصلي"><span dir="ltr" lang="en">PDF · p.${slide.num}</span></a>` : `<span lang="en" dir="ltr">${esc(lesson.sourceFile)} · p.${slide.num}</span>`}
            </div>
          </div>
          ${plateDockHtml}
        </div>

        <div class="cg-slide-explain-col">
          <header class="cg-exp-head">
            <div class="cg-exp-badges">
              <span class="cg-badge-num">سلايد ${slide.num}</span>
              ${slide.examSpot ? `<span class="cg-badge-exam">موضع امتحان</span>` : ''}
            </div>
            <h3 class="cg-exp-title">${esc(slide.title)}</h3>
            ${slide.enTitle ? `<p class="cg-exp-en" lang="en">${esc(slide.enTitle)}</p>` : ''}
          </header>

          <div class="cg-overview-box">
            <div class="cg-overview-label">
              <i data-lucide="book-open" aria-hidden="true"></i>
              <span>الفكرة الأساسية — سلايد ${slide.num}</span>
            </div>
            ${renderExplanationParagraphs(slide.explanation)}
          </div>
          ${easyGuideHtml}
          ${matricesHtml}
          ${visualHtml}
          ${pointsHtml}
          ${notebookHtml}
          ${depthHtml}
          ${examHtml}
          ${quizHtml}
        </div>
      </article>
    `;
  }

  function updateHeaderAndProgress() {
    const currentSlide = lesson.slides[state.index];
    const total = lesson.slides.length;
    const pct = Math.round(((state.index + 1) / total) * 100);

    const fill = document.getElementById('cg-progress-fill');
    if (fill) fill.style.width = (state.mode === 'single' ? pct : 100) + '%';

    const counter = document.getElementById('cg-slide-counter');
    if (counter) counter.textContent = `${pad2(currentSlide.num)} / ${pad2(total)}`;

    const select = document.getElementById('cg-slide-select');
    if (select) select.value = String(state.index);

    const prevBtns = [document.getElementById('cg-prev-slide'), ...document.querySelectorAll('[data-step-dir="prev"]')];
    const nextBtns = [document.getElementById('cg-next-slide'), ...document.querySelectorAll('[data-step-dir="next"]')];
    prevBtns.forEach(btn => { if (btn) btn.disabled = state.index <= 0; });
    nextBtns.forEach(btn => { if (btn) btn.disabled = state.index >= total - 1; });

    storage.setItem(STORAGE_KEY, currentSlide.num);
  }

  function renderSingleMode(extraOpts) {
    const mount = document.getElementById('cg-single-mount');
    if (!mount) return;
    const slide = lesson.slides[state.index];
    mount.innerHTML = renderSlideCard(slide, Object.assign({ eager: true, openDepth: false, revealQuiz: false }, extraOpts || {}));
    updateHeaderAndProgress();
    refreshIcons(mount);
  }

  function renderAllMode(extraOpts) {
    const mount = document.getElementById('cg-all-mount');
    const countEl = document.getElementById('cg-all-count');
    if (!mount) return;
    const opts = extraOpts || {};
    const list = (!opts.ignoreFilter && state.examOnly)
      ? lesson.slides.filter(s => Boolean(s.examSpot))
      : lesson.slides;

    if (countEl) {
      countEl.textContent = (!opts.ignoreFilter && state.examOnly)
        ? `${list.length} سلايد بها مواضع امتحان من أصل ${lesson.slides.length}`
        : `عرض جميع السلايدات (${list.length} سلايد)`;
    }

    const headerBanner = opts.printBanner
      ? `<header class="cg-print-cover">
          <div class="cg-print-cover-meta" lang="en">KERNAL · ${esc(lesson.courseLabel || 'COMPUTER GRAPHICS')} · ${esc(lesson.code || 'CS222')}</div>
          <h1>${esc(lesson.title)}</h1>
          <p>${list.length} شريحة مشروحة بالكامل مع ملخص الكشكول المسطّر ومواضع وأسئلة الامتحان المحلولة.</p>
        </header>`
      : '';

    mount.innerHTML = headerBanner + list.map((s, idx) => renderSlideCard(s, {
      eager: opts.eagerAll ? true : idx < 2,
      openDepth: opts.openDepth !== undefined ? opts.openDepth : state.expandDepth,
      revealQuiz: Boolean(opts.revealQuiz)
    })).join('');
    updateHeaderAndProgress();
    refreshIcons(mount);
  }

  function renderNotebookMode() {
    const mount = document.getElementById('cg-notebook-mount');
    if (!mount) return;

    const allNbSlides = lesson.slides.filter(s => {
      const lines = Array.isArray(s.notebook) ? s.notebook : (s.notebook?.lines || []);
      return lines.length > 0;
    });
    const totalPoints = allNbSlides.reduce((sum, s) => {
      const lines = Array.isArray(s.notebook) ? s.notebook : (s.notebook?.lines || []);
      return sum + lines.length;
    }, 0);

    const activeSections = (lesson.sections || []).map(sec => {
      const secSlides = lesson.slides.filter(s => {
        const lines = Array.isArray(s.notebook) ? s.notebook : (s.notebook?.lines || []);
        return s.num >= sec.from && s.num <= sec.to && lines.length;
      });
      return { sec, secSlides };
    }).filter(entry => entry.secSlides.length > 0);

    const jumpPillsHtml = activeSections.length > 1
      ? `<nav class="cg-nb-sec-nav" aria-label="الانتقال السريع بين أقسام الكشكول">
          ${activeSections.map(({ sec }) => `
            <a class="cg-nb-sec-pill" href="#cg-nb-sec-${esc(sec.id)}">${esc(sec.title)}</a>
          `).join('')}
        </nav>`
      : '';

    const toolbarHtml = `
      <div class="cg-nb-toolbar">
        <div class="cg-nb-toolbar-top">
          <div class="cg-nb-toolbar-copy">
            <h2 class="cg-nb-toolbar-title">كشكول المذاكرة والمراجعة المفصّل</h2>
            <p class="cg-nb-toolbar-sub">${allNbSlides.length} شريحة مغطّاة · ${totalPoints} نقطة مفصّلة (الإنجليزي للامتحان أولاً وتحته الشرح العربي خطوة بخطوة)</p>
          </div>
          <div class="cg-nb-toolbar-actions">
            <button type="button" class="cg-chip-toggle" id="cg-nb-recall-toggle" aria-pressed="${String(state.notebookRecall)}">
              <i data-lucide="${state.notebookRecall ? 'eye' : 'eye-off'}" aria-hidden="true"></i>
              <span>${state.notebookRecall ? 'إظهار الشرح العربي' : 'وضع المراجعة السريعة (إنجليزي فقط)'}</span>
            </button>
          </div>
        </div>
        ${jumpPillsHtml}
      </div>
    `;

    const sectionsHtml = activeSections.map(({ sec, secSlides }) => `
      <section class="cg-nb-section" id="cg-nb-sec-${esc(sec.id)}">
        <div class="cg-nb-section-head">
          <div>
            <h3>${esc(sec.title)}</h3>
            <span class="cg-nb-sec-meta">${secSlides.length} شريحة في هذا القسم</span>
          </div>
          <span class="cg-sec-range" lang="en" dir="ltr">Slides ${sec.from}–${sec.to}</span>
        </div>
        <div class="cg-nb-items">
          ${secSlides.map(s => {
            const nbLines = Array.isArray(s.notebook) ? s.notebook : (s.notebook?.lines || []);
            const nbHeading = !Array.isArray(s.notebook) && s.notebook?.title ? s.notebook.title : '';
            const examList = s.examSpot
              ? (Array.isArray(s.examSpot.items) && s.examSpot.items.length
                  ? s.examSpot.items
                  : [{ ar: s.examSpot.text }])
              : [];
            return `
            <article class="cg-nb-card cg-hw-sheet ${getNotebookPaperClass()}">
              <div class="cg-nb-card-top">
                <div class="cg-nb-card-top-right">
                  <button type="button" class="cg-nb-jump" data-jump-slide="${s.num - 1}">
                    <i data-lucide="arrow-up-left" aria-hidden="true"></i>
                    <span>شريحة ${s.num}</span>
                  </button>
                  <span class="cg-nb-card-ar-title">${esc(s.title)}</span>
                </div>
                <div class="cg-nb-card-top-left">
                  ${s.examSpot ? `<span class="cg-badge-exam">موضع امتحان</span>` : ''}
                  <button type="button" class="cg-nb-action-btn" data-copy-notebook="${s.num}" title="نسخ النص الإنجليزي">
                    <i data-lucide="copy" aria-hidden="true"></i>
                    <span>نسخ</span>
                  </button>
                </div>
              </div>
              ${nbHeading ? `<h4 class="cg-notebook-heading" lang="en" dir="ltr">${esc(nbHeading)}</h4>` : ''}
              <ol class="cg-notebook-list">
                ${renderNotebookLines(nbLines)}
              </ol>
              ${examList.length ? `
                <div class="cg-nb-exam-note">
                  <div class="cg-nb-exam-note-head">
                    <i data-lucide="flame" aria-hidden="true"></i>
                    <span>تركيز الامتحان في شريحة ${s.num}</span>
                  </div>
                  ${examList.map(ex => `
                    <div class="cg-nb-exam-row">
                      ${ex.en ? `<div class="cg-nb-exam-en" lang="en" dir="ltr">${esc(ex.en)}</div>` : ''}
                      ${ex.ar ? `<div class="cg-nb-exam-ar">${formatRichText(ex.ar)}</div>` : ''}
                    </div>
                  `).join('')}
                </div>
              ` : ''}
            </article>
          `;
          }).join('')}
        </div>
      </section>
    `).join('');

    mount.innerHTML = `<div class="cg-nb-shell${state.notebookRecall ? ' is-recall' : ''}">${toolbarHtml}<div class="cg-nb-grid">${sectionsHtml}</div></div>`;
    updateHeaderAndProgress();
    refreshIcons(mount);
  }

  function renderProblemsMode() {
    const mount = document.getElementById('cg-problems-mount');
    if (!mount || !problemLab || typeof problemLab.mount !== 'function') return;
    if (!state.problemsMounted) {
      problemLab.mount(mount, { refreshIcons });
      state.problemsMounted = true;
    }
    updateHeaderAndProgress();
  }

  function setMode(nextMode) {
    const safeMode = (nextMode === 'problems' && !problemLab) ? 'single' : nextMode;
    state.mode = safeMode;
    document.querySelectorAll('[data-view-mode]').forEach(btn => {
      const active = btn.dataset.viewMode === safeMode;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    const singleStage = document.getElementById('cg-single-stage');
    const allStage = document.getElementById('cg-all-stage');
    const nbStage = document.getElementById('cg-notebook-stage');
    const probStage = document.getElementById('cg-problems-stage');

    if (singleStage) singleStage.hidden = safeMode !== 'single';
    if (allStage) allStage.hidden = safeMode !== 'all';
    if (nbStage) nbStage.hidden = safeMode !== 'notebook';
    if (probStage) probStage.hidden = safeMode !== 'problems';

    if (safeMode === 'single') renderSingleMode();
    else if (safeMode === 'all') renderAllMode();
    else if (safeMode === 'notebook') renderNotebookMode();
    else renderProblemsMode();
  }

  function goToSlide(index, scrollTop) {
    const clamped = Math.max(0, Math.min(lesson.slides.length - 1, index));
    state.index = clamped;
    if (state.mode !== 'single') {
      setMode('single');
    } else {
      renderSingleMode();
    }
    if (scrollTop) {
      const stage = document.getElementById('cg-single-stage');
      if (stage) stage.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  let lastLightboxTrigger = null;

  function openLightbox(src, caption, triggerEl) {
    const box = document.getElementById('cg-lightbox');
    const img = document.getElementById('cg-lightbox-img');
    const cap = document.getElementById('cg-lightbox-caption');
    if (!box || !img) return;
    lastLightboxTrigger = triggerEl || document.activeElement;
    img.src = src;
    img.alt = caption || '';
    if (cap) cap.textContent = caption || '';
    box.hidden = false;
    document.body.style.overflow = 'hidden';
    document.getElementById('cg-lightbox-close')?.focus();
  }

  function closeLightbox() {
    const box = document.getElementById('cg-lightbox');
    if (!box || box.hidden) return;
    box.hidden = true;
    document.body.style.overflow = '';
    if (lastLightboxTrigger && lastLightboxTrigger.isConnected) {
      lastLightboxTrigger.focus({ preventScroll: true });
    }
    lastLightboxTrigger = null;
  }

  function init() {
    document.title = `${lesson.title} | ${lesson.courseLabel || 'Computer Graphics'} — Kernal`;
    const codeEl = document.getElementById('cg-course-code');
    const topTitle = document.getElementById('cg-topbar-title');

    if (codeEl) codeEl.textContent = lesson.badgeCode;
    if (topTitle) topTitle.textContent = lesson.title;

    // Slide jump dropdown grouped neatly by lecture section
    const select = document.getElementById('cg-slide-select');
    if (select) {
      const sections = Array.isArray(lesson.sections) && lesson.sections.length ? lesson.sections : null;
      if (sections) {
        select.innerHTML = sections.map(sec => {
          const opts = lesson.slides
            .filter(s => s.num >= sec.from && s.num <= sec.to)
            .map(s => `<option value="${s.num - 1}">${pad2(s.num)} — ${esc(s.title)}</option>`)
            .join('');
          return `<optgroup label="${esc(sec.title)} (${sec.from}–${sec.to})">${opts}</optgroup>`;
        }).join('');
      } else {
        select.innerHTML = lesson.slides.map((s, idx) =>
          `<option value="${idx}">${pad2(s.num)} — ${esc(s.title)}</option>`
        ).join('');
      }
      select.addEventListener('change', () => goToSlide(parseInt(select.value, 10), false));
    }

    // Reveal Problems Lab tab only for lectures that register one
    const probBtn = document.getElementById('cg-mode-problems-btn');
    if (probBtn) {
      probBtn.hidden = !problemLab;
    }

    // Reveal companion Mastery Guide shortcut link for algorithmic lectures
    const masteryLink = document.getElementById('cg-mastery-link');
    const masteryLabel = document.getElementById('cg-mastery-link-label');
    if (masteryLink && lesson.masteryUrl) {
      masteryLink.href = lesson.masteryUrl;
      if (masteryLabel) {
        masteryLabel.textContent = 'روح شوف هتحل المسألة إزاي';
      }
      masteryLink.hidden = false;
    }

    // Mode buttons
    document.querySelectorAll('[data-view-mode]').forEach(btn => {
      btn.addEventListener('click', () => setMode(btn.dataset.viewMode));
    });

    // Stepper buttons
    document.getElementById('cg-prev-slide')?.addEventListener('click', () => goToSlide(state.index - 1, false));
    document.getElementById('cg-next-slide')?.addEventListener('click', () => goToSlide(state.index + 1, false));
    document.querySelectorAll('[data-step-dir]').forEach(btn => {
      btn.addEventListener('click', () => {
        const delta = btn.dataset.stepDir === 'next' ? 1 : -1;
        goToSlide(state.index + delta, true);
      });
    });

    // All mode filters
    const examToggle = document.getElementById('cg-filter-exam-only');
    if (examToggle) {
      examToggle.addEventListener('click', () => {
        state.examOnly = !state.examOnly;
        examToggle.setAttribute('aria-pressed', String(state.examOnly));
        renderAllMode();
      });
    }
    const depthToggle = document.getElementById('cg-expand-all-depth');
    if (depthToggle) {
      depthToggle.addEventListener('click', () => {
        state.expandDepth = !state.expandDepth;
        depthToggle.setAttribute('aria-pressed', String(state.expandDepth));
        renderAllMode();
      });
    }

    // Smart Full-Color Print Menu (Current View vs Full Lecture All Slides)
    const printToggle = document.getElementById('cg-lesson-print-toggle');
    const printMenu = document.getElementById('cg-lesson-print-menu');
    const closePrintMenu = () => {
      if (printMenu) printMenu.hidden = true;
      if (printToggle) printToggle.setAttribute('aria-expanded', 'false');
    };
    if (printToggle && printMenu) {
      printToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        const nextOpen = printMenu.hidden;
        printMenu.hidden = !nextOpen;
        printToggle.setAttribute('aria-expanded', String(nextOpen));
      });
      printMenu.querySelectorAll('[data-cg-print]').forEach(btn => {
        btn.addEventListener('click', () => {
          const kind = btn.dataset.cgPrint;
          closePrintMenu();
          const prevMode = state.mode;
          const prevRecall = state.notebookRecall;
          const restore = () => {
            state.notebookRecall = prevRecall;
            setMode(prevMode);
          };
          window.addEventListener('afterprint', restore, { once: true });

          if (kind === 'all') {
            setMode('all');
            renderAllMode({ eagerAll: true, openDepth: true, revealQuiz: true, ignoreFilter: true, printBanner: true });
            window.setTimeout(() => window.print(), 350);
          } else if (kind === 'notebook') {
            state.notebookRecall = false;
            setMode('notebook');
            window.setTimeout(() => window.print(), 140);
          } else {
            if (state.mode === 'single') {
              renderSingleMode({ eager: true, openDepth: true, revealQuiz: true });
            } else if (state.mode === 'all') {
              renderAllMode({ eagerAll: true, openDepth: true, revealQuiz: true });
            } else if (state.mode === 'notebook') {
              state.notebookRecall = false;
              renderNotebookMode();
            }
            window.setTimeout(() => window.print(), 140);
          }
        });
      });
      document.addEventListener('click', (e) => {
        if (!e.target.closest('.cg-print-wrap')) closePrintMenu();
      });
    }

    // Font size controls
    applyFontScale();
    document.getElementById('cg-font-dec')?.addEventListener('click', () => {
      state.fontScale -= 0.08;
      applyFontScale();
    });
    document.getElementById('cg-font-inc')?.addEventListener('click', () => {
      state.fontScale += 0.08;
      applyFontScale();
    });

    // Delegated clicks: zoom, quiz answer, notebook copy/recall/jump, lightbox close
    document.addEventListener('click', event => {
      const recallBtn = event.target.closest('#cg-nb-recall-toggle');
      if (recallBtn) {
        state.notebookRecall = !state.notebookRecall;
        renderNotebookMode();
        return;
      }

      const dimToggle = event.target.closest('[data-toggle-dim-slide]');
      if (dimToggle) {
        state.dimSlide = !state.dimSlide;
        storage.setItem('sem2_cg_dim_slide', state.dimSlide ? '1' : '0');
        document.querySelectorAll('.cg-slide-plate').forEach(plate => {
          plate.classList.toggle('is-dimmed', state.dimSlide);
        });
        document.querySelectorAll('[data-toggle-dim-slide]').forEach(btn => {
          btn.setAttribute('aria-pressed', String(state.dimSlide));
          btn.innerHTML = `<i data-lucide="${state.dimSlide ? 'sun' : 'moon'}" aria-hidden="true"></i><span>${state.dimSlide ? 'سطوع عادي' : 'تهدئة'}</span>`;
          refreshIcons(btn);
        });
        return;
      }

      const dockStep = event.target.closest('.cg-plate-dock [data-step-dir]');
      if (dockStep) {
        const delta = dockStep.dataset.stepDir === 'next' ? 1 : -1;
        goToSlide(state.index + delta, true);
        return;
      }

      const paperToggle = event.target.closest('[data-toggle-nb-paper]');
      if (paperToggle) {
        const curCls = getNotebookPaperClass();
        state.paperOverride = curCls === 'is-warm-paper' ? 'dark' : 'warm';
        const nextCls = getNotebookPaperClass();
        const isWarm = nextCls === 'is-warm-paper';
        document.querySelectorAll('.cg-hw-sheet').forEach(sheet => {
          sheet.classList.toggle('is-warm-paper', isWarm);
          sheet.classList.toggle('is-dark-paper', !isWarm);
        });
        document.querySelectorAll('[data-toggle-nb-paper]').forEach(btn => {
          btn.innerHTML = `<i data-lucide="${isWarm ? 'moon' : 'sun'}" aria-hidden="true"></i><span>${isWarm ? 'ورقة داكنة' : 'ورقة فاتحة'}</span>`;
          refreshIcons(btn);
        });
        return;
      }

      const cardArToggle = event.target.closest('[data-toggle-card-ar]');
      if (cardArToggle) {
        const card = cardArToggle.closest('.cg-notebook-card');
        if (card) {
          const isHidden = card.classList.toggle('is-recall');
          cardArToggle.setAttribute('aria-pressed', String(isHidden));
          const span = cardArToggle.querySelector('span');
          if (span) span.textContent = isHidden ? 'إظهار الشرح' : 'إخفاء الشرح';
        }
        return;
      }

      const copyBtn = event.target.closest('[data-copy-notebook]');
      if (copyBtn) {
        const slideNum = parseInt(copyBtn.dataset.copyNotebook, 10);
        const targetSlide = lesson.slides.find(s => s.num === slideNum);
        const text = getNotebookCopyText(targetSlide);
        if (text && navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
          navigator.clipboard.writeText(text).then(() => {
            const label = copyBtn.querySelector('span');
            if (label) {
              const prev = label.textContent;
              label.textContent = 'تم النسخ ✓';
              copyBtn.classList.add('is-copied');
              setTimeout(() => {
                label.textContent = prev;
                copyBtn.classList.remove('is-copied');
              }, 1600);
            }
          }).catch(() => {});
        }
        return;
      }

      const nbJump = event.target.closest('[data-jump-slide]');
      if (nbJump) {
        goToSlide(parseInt(nbJump.dataset.jumpSlide, 10), true);
        return;
      }

      const zoomBtn = event.target.closest('[data-zoom-src]');
      if (zoomBtn) {
        openLightbox(zoomBtn.dataset.zoomSrc, zoomBtn.dataset.zoomCaption, zoomBtn);
        return;
      }

      if (event.target.closest('[data-close-lightbox]')) {
        closeLightbox();
        return;
      }

      const quizBtn = event.target.closest('[data-quiz-slide]');
      if (quizBtn) {
        const sNum = parseInt(quizBtn.dataset.quizSlide, 10);
        const optIdx = parseInt(quizBtn.dataset.quizOpt, 10);
        if (!Object.prototype.hasOwnProperty.call(state.answers, sNum)) {
          state.answers[sNum] = optIdx;
          if (state.mode === 'single') renderSingleMode();
          else if (state.mode === 'all') renderAllMode();
        }
      }
    });

    // Keyboard navigation (RTL: ArrowLeft = Next, ArrowRight = Prev, Escape = Close Lightbox)
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') {
        closeLightbox();
        return;
      }
      if (state.mode !== 'single') return;
      if (event.target && /^(INPUT|TEXTAREA|SELECT)$/.test(event.target.tagName)) return;
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        goToSlide(state.index + 1, false);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        goToSlide(state.index - 1, false);
      }
    });

    setMode(state.mode);
    refreshIcons(document.body);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
