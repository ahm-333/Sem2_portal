/* ============================================================================
   Kernal Calm Exam & Quiz Bench Studio Controller (Computer Graphics)
   Supports BOTH:
   1. Chapter Quizzes (?chapter=1..5)
   2. Full Official Past Exams (?exam=mid-2025-general | final-2024 | ...)
      including MCQ, True/False, Written/Essay problems, Instant Answer Reveal,
      Study Sheet Mode (all questions on one page), and "Where It Came From" origin.
   ============================================================================ */
(function () {
  'use strict';

  const chapterRegistry = window.CG_CHAPTER_QUIZZES || {};
  const chapterOrder = Array.isArray(window.CG_QUIZ_ORDER)
    ? window.CG_QUIZ_ORDER
    : Object.keys(chapterRegistry);

  const examRegistry = window.CG_PAST_EXAMS || {};
  const defaultExamOrder = [
    'mid-2026-ai',
    'mid-2025-general',
    'mid-2025-ai',
    'mid-2024',
    'mid-2022-a',
    'mid-2022-b',
    'mid-2021-ai',
    'final-2026',
    'final-2024',
    'final-2023',
    'final-2021-june',
    'final-2021-march',
    'final-2020'
  ];
  const examOrder = (Array.isArray(window.CG_EXAM_ORDER) ? window.CG_EXAM_ORDER : defaultExamOrder)
    .filter(id => Boolean(examRegistry[id]));
  Object.keys(examRegistry).forEach(id => {
    if (!examOrder.includes(id)) examOrder.push(id);
  });

  const course = window.KernalStudyCourse || {id:'computer-graphics', label:'الرسم بالحاسوب', key:'cg'};
  const subjectQuiz = '../../subject.html?id=' + encodeURIComponent(course.id) + '&tab=quizzes';
  const FONT_KEY = 'sem2_cg_slide_font_scale';
  const PROG_CHAPTER_PREFIX = 'sem2_' + course.key + '_chapter_quiz_v2_';
  const PROG_EXAM_PREFIX = 'sem2_' + course.key + '_past_exam_v1_';
  const SHUFFLE_SEED_PREFIX = 'sem2_' + course.key + '_quiz_shuffle_seed_v1_';

  const storage = (window.PortalStorage && typeof window.PortalStorage.getItem === 'function')
    ? window.PortalStorage
    : {
        getItem(k) { try { return localStorage.getItem(k); } catch (_) { return null; } },
        setItem(k, v) { try { localStorage.setItem(k, String(v)); } catch (_) {} }
      };

  function getSessionItem(key) {
    try { return window.sessionStorage.getItem(key); } catch (_) { return null; }
  }

  function setSessionItem(key, val) {
    try { window.sessionStorage.setItem(key, String(val)); } catch (_) {}
  }

  const params = new URLSearchParams(window.location.search);
  const reqExam = params.get('exam');
  const isExamMode = Boolean(reqExam && examRegistry[reqExam]);
  const reqCh = String(params.get('chapter') || chapterOrder[0] || '1');

  const state = {
    mode: isExamMode ? 'exam' : 'chapter',
    activeId: isExamMode
      ? reqExam
      : (chapterRegistry[reqCh] ? reqCh : (chapterOrder[0] || '1')),
    filter: 'all',          // chapter: all|final|midterm|wrong ; exam: all|mcq|tf|essay|wrong
    pos: 0,
    answers: {},            // origIdx -> chosen original opt index (mcq/tf) OR 'correct'|'wrong' (essay)
    revealed: {},           // origIdx -> true when "عرض الإجابة" clicked per question
    essayDrafts: {},        // origIdx -> student's typed practice draft
    showAllAnswers: false,  // global Study Mode toggle: reveal every answer & explanation
    sheetView: false,       // false = one question at a time ; true = all filtered questions on one scrollable sheet
    optionOrders: {},       // cache: `${mode}:${activeId}` -> array of display->orig index maps per question
    fontScale: Number(storage.getItem(FONT_KEY)) || 1
  };

  /* Deterministic PRNG (Mulberry32) seeded per pack session so options stay
     randomized across A/B/C/D without jumping on re-render, and re-roll on Reset. */
  function createRng(seedNum) {
    let a = (Number(seedNum) >>> 0) || 1337;
    return function () {
      a |= 0;
      a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function getPackSeed(packKey, forceNew) {
    const storeKey = SHUFFLE_SEED_PREFIX + packKey;
    if (!forceNew) {
      const existing = Number(getSessionItem(storeKey));
      if (Number.isFinite(existing) && existing > 0) return existing;
    }
    let hash = Date.now() ^ Math.floor(Math.random() * 0x7fffffff);
    for (let i = 0; i < packKey.length; i += 1) {
      hash = ((hash << 5) - hash + packKey.charCodeAt(i)) | 0;
    }
    const fresh = (Math.abs(hash) % 2147483640) + 17;
    setSessionItem(storeKey, fresh);
    return fresh;
  }

  function isPinnedLastOption(text) {
    const s = String(text || '').trim();
    return /^(all|none)\s+(of\s+)?(the\s+)?(above|these|them|mentioned|answers|choices)/i.test(s)
      || /كل ما سبق|جميع ما سبق|لا شيء مما سبق/i.test(s);
  }

  function hasPositionalOptionRef(options) {
    return options.some(opt => {
      const s = String(opt || '');
      return /\b(both\s+\(?[a-d]\)?|(?:\(?[a-d]\)?\s+(?:and|or|&)\s+\(?[a-d]\)?)|answers?\s+[a-d]|choices?\s+[a-d])\b/i.test(s);
    });
  }

  function getOptionOrderMap(pack, forceReshuffle) {
    const packKey = `${state.mode}:${state.activeId}`;
    if (!forceReshuffle && state.optionOrders[packKey]) {
      return state.optionOrders[packKey];
    }
    const seed = getPackSeed(packKey, Boolean(forceReshuffle));
    const rand = createRng(seed);
    const orders = [];
    let prevCorrectSlot = -1;
    let sameSlotStreak = 0;

    (pack.questions || []).forEach((q) => {
      const qType = getQuestionType(q);
      const opts = Array.isArray(q.options) ? q.options : [];
      const identity = opts.map((_, idx) => idx);

      if (qType !== 'mcq' || opts.length < 3 || hasPositionalOptionRef(opts)) {
        orders.push(identity);
        return;
      }

      // Separate any "All/None of the above" options so they stay at the bottom
      const pinned = [];
      const movable = [];
      opts.forEach((opt, idx) => {
        if (isPinnedLastOption(opt)) pinned.push(idx);
        else movable.push(idx);
      });

      if (movable.length < 2) {
        orders.push(identity);
        return;
      }

      let bestOrder = null;
      for (let attempt = 0; attempt < 8; attempt += 1) {
        const copy = movable.slice();
        for (let i = copy.length - 1; i > 0; i -= 1) {
          const j = Math.floor(rand() * (i + 1));
          const tmp = copy[i];
          copy[i] = copy[j];
          copy[j] = tmp;
        }
        const candidate = copy.concat(pinned);
        const correctSlot = candidate.indexOf(q.correct);
        bestOrder = candidate;
        // Avoid repeating the exact same answer letter consecutively or 2+ times
        if (correctSlot !== prevCorrectSlot || (sameSlotStreak === 0 && attempt >= 4)) {
          break;
        }
      }

      const finalSlot = bestOrder.indexOf(q.correct);
      if (finalSlot === prevCorrectSlot) {
        sameSlotStreak += 1;
      } else {
        prevCorrectSlot = finalSlot;
        sameSlotStreak = 0;
      }
      orders.push(bestOrder);
    });

    state.optionOrders[packKey] = orders;
    return orders;
  }

  function getQuestionOptionOrder(pack, origIdx) {
    const all = getOptionOrderMap(pack, false);
    const q = pack.questions[origIdx];
    const optsLen = Array.isArray(q && q.options) ? q.options.length : 0;
    const entry = all[origIdx];
    if (Array.isArray(entry) && entry.length === optsLen) return entry;
    return Array.from({ length: optsLen }, (_, i) => i);
  }

  function getRegistry() {
    return state.mode === 'exam' ? examRegistry : chapterRegistry;
  }

  function getOrder() {
    return state.mode === 'exam' ? examOrder : chapterOrder;
  }

  function getStoragePrefix() {
    return state.mode === 'exam' ? PROG_EXAM_PREFIX : PROG_CHAPTER_PREFIX;
  }

  function getActivePack() {
    return getRegistry()[state.activeId] || null;
  }

  function getQuestionType(q) {
    if (q.type === 'essay') return 'essay';
    if (q.type === 'tf') return 'tf';
    if (Array.isArray(q.options) && q.options.length === 2) {
      const a = String(q.options[0] || '').toLowerCase();
      const b = String(q.options[1] || '').toLowerCase();
      if ((a.includes('true') && b.includes('false')) || (a.includes('صح') && b.includes('غلط'))) {
        return 'tf';
      }
    }
    return 'mcq';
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
    const tokenRe = /(?:\([A-Za-z0-9_±+\-.,\s/*^²³·=<>≤≥]+\)|(?:[0-9]+(?:-)?[A-Za-z]|[A-Za-z])[A-Za-z0-9_²³]*(?:[\s\-/&+*=<>≤≥·^²³():,.]+[A-Za-z0-9_²³()]+)*)/g;
    let out = '';
    let last = 0;
    let match;

    while ((match = tokenRe.exec(plain)) !== null) {
      let token = match[0];
      const start = match.index;
      if (token.startsWith('(') && !/[A-Za-z]/.test(token)) continue;

      let suffix = '';
      while (token.length > 1 && /[.,;:!?]$/.test(token)) {
        suffix = token.slice(-1) + suffix;
        token = token.slice(0, -1);
      }
      const openCount = (token.match(/\(/g) || []).length;
      const closeCount = (token.match(/\)/g) || []).length;
      if (closeCount > openCount && token.endsWith(')')) {
        suffix = ')' + suffix;
        token = token.slice(0, -1);
      }

      out += esc(plain.slice(last, start));
      const isMath = /[=+^²³≤≥<>·/√Δ±]|_[0-9a-zA-Z]|\([^)]*,[^)]*\)/.test(token);
      const cls = isMath ? 'cg-math-pill' : 'cg-en-chip';
      out += `<span class="${cls}" lang="en">${esc(token)}</span>${esc(suffix)}`;
      last = start + match[0].length;
    }

    out += esc(plain.slice(last));
    return out;
  }

  function formatRichText(value) {
    const str = String(value ?? '');
    if (!str) return '';
    const boldParts = str.split(/\*\*([^*]+)\*\*/);
    return boldParts.map((part, idx) => {
      const codeParts = part.split(/`([^`]+)`/);
      const inner = codeParts.map((seg, sIdx) => {
        if (sIdx % 2 === 1) {
          const isMath = /[=+^²³≤≥<>·/√Δ±]|_[0-9a-zA-Z]|\([^)]*,[^)]*\)/.test(seg);
          const cls = isMath ? 'cg-math-pill' : 'cg-en-chip';
          return `<span class="${cls}" lang="en">${esc(seg)}</span>`;
        }
        return isolateLatinSegment(seg);
      }).join('');
      return idx % 2 === 1 ? `<strong>${inner}</strong>` : inner;
    }).join('');
  }

  function loadAnswers(id) {
    try {
      const raw = storage.getItem(getStoragePrefix() + id);
      const parsed = raw ? JSON.parse(raw) : {};
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch (_) {
      return {};
    }
  }

  function restoreDrafts(){
    try{const value=JSON.parse(window.sessionStorage.getItem(getStoragePrefix()+state.activeId+':drafts')||'{}');return value && typeof value === 'object' ? value : {};}catch(_){return {};}
  }
  function storeDrafts(){try{window.sessionStorage.setItem(getStoragePrefix()+state.activeId+':drafts',JSON.stringify(state.essayDrafts));}catch(_){}}
  function saveAnswers() {
    try {
      storage.setItem(getStoragePrefix() + state.activeId, JSON.stringify(state.answers));
    } catch (_) {}
  }

  function isQuestionCorrect(q, ans) {
    if (getQuestionType(q) === 'essay') return ans === 'correct';
    return ans === q.correct;
  }

  function refreshIcons() {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  }

  function applyFontScale() {
    const clamped = Math.max(0.88, Math.min(1.24, Number(state.fontScale) || 1));
    state.fontScale = clamped;
    const main = document.getElementById('cg-quiz-main');
    if (main) main.style.fontSize = `${Math.round(clamped * 100)}%`;
    storage.setItem(FONT_KEY, clamped.toFixed(2));
  }

  function syncThemeButtons() {
    const active = document.documentElement.getAttribute('data-theme') || 'dark';
    document.querySelectorAll('[data-theme-btn]').forEach(btn => {
      const isCurrent = btn.dataset.themeBtn === active;
      btn.classList.toggle('is-active', isCurrent);
      btn.setAttribute('aria-pressed', String(isCurrent));
    });
  }

  function setTheme(theme) {
    if (window.PortalTheme && typeof window.PortalTheme.applyTheme === 'function') {
      window.PortalTheme.applyTheme(theme);
    } else {
      document.documentElement.setAttribute('data-theme', theme);
      document.documentElement.classList.toggle('dark', theme === 'dark');
    }
    syncThemeButtons();
  }

  function getFilteredIndices(pack) {
    const indices = [];
    pack.questions.forEach((q, idx) => {
      const qType = getQuestionType(q);
      if (state.mode === 'exam') {
        if (state.filter === 'included' && q.notIncluded) return;
        if (state.filter === 'excluded' && !q.notIncluded) return;
        if (state.filter === 'mcq' && qType !== 'mcq') return;
        if (state.filter === 'tf' && qType !== 'tf') return;
        if (state.filter === 'essay' && qType !== 'essay') return;
      } else {
        if (state.filter === 'final' && q.examKind !== 'final') return;
        if (state.filter === 'midterm' && q.examKind !== 'midterm') return;
      }
      if (state.filter === 'wrong') {
        const hasAns = Object.prototype.hasOwnProperty.call(state.answers, idx);
        if (!hasAns || isQuestionCorrect(q, state.answers[idx])) return;
      }
      indices.push(idx);
    });
    return indices;
  }

  function renderSwitcher() {
    const reg = getRegistry();
    const ord = getOrder();
    const pills = ord.map((id, idx) => {
      const item = reg[id];
      if (!item) return '';
      const active = id === state.activeId;
      return `
        <button type="button" class="cg-sum-lec-pill ${active ? 'is-active' : ''}" data-qz-ch="${esc(id)}" aria-current="${active ? 'page' : 'false'}">
          <span class="cg-sum-lec-num" lang="en">${String(idx + 1).padStart(2, '0')}</span>
          <span>${esc(item.shortTab || item.shortTitle)}</span>
        </button>
      `;
    }).join('');

    const navLabel = state.mode === 'exam'
      ? 'التنقل بين الامتحانات السابقة'
      : 'التنقل بين كويزات الفصول الخمسة';

    return `
      <nav class="cg-sum-switcher" aria-label="${navLabel}">
        ${pills}
      </nav>
    `;
  }

  function renderEssayTable(table) {
    if (!table || !Array.isArray(table.headers) || !Array.isArray(table.rows)) return '';
    return `
      <div class="cg-qz-table-wrap" dir="ltr">
        <table class="cg-qz-table">
          <thead>
            <tr>${table.headers.map(h => `<th>${esc(h)}</th>`).join('')}</tr>
          </thead>
          <tbody>
            ${table.rows.map(row => `<tr>${row.map(cell => `<td>${esc(cell)}</td>`).join('')}</tr>`).join('')}
          </tbody>
        </table>
      </div>
    `;
  }

  function renderQuestionCard(pack, origIdx, filteredPos, filteredLen, isSheetMode) {
    const total = pack.questions.length;
    const q = pack.questions[origIdx];
    const qType = getQuestionType(q);
    const hasAnswer = Object.prototype.hasOwnProperty.call(state.answers, origIdx);
    const chosen = state.answers[origIdx];
    const isRevealed = Boolean(state.showAllAnswers || state.revealed[origIdx] || hasAnswer);
    const isCorrect = hasAnswer && isQuestionCorrect(q, chosen);

    const qNumLabel = q.num ? (String(q.num).startsWith('Q') || /written|essay/i.test(String(q.num)) ? String(q.num) : `Q${q.num}`) : `Q${origIdx + 1}`;
    const badgeText = state.mode === 'exam'
      ? (q.section || (qType === 'essay' ? 'سؤال مقالي / مسألة' : qType === 'tf' ? 'صح أم خطأ' : 'اختيار من متعدد'))
      : (q.source || '');

    const kindClass = qType === 'essay'
      ? 'is-essay'
      : state.mode === 'exam'
        ? (pack.kind === 'final' ? 'is-final' : 'is-midterm')
        : (q.examKind === 'final' ? 'is-final' : q.examKind === 'midterm' ? 'is-midterm' : 'is-practice');
    const kindIcon = qType === 'essay'
      ? 'pen-tool'
      : (kindClass === 'is-final' ? 'award' : kindClass === 'is-midterm' ? 'check-circle-2' : 'book-open');

    const contextHtml = q.context ? `
      <div class="cg-qz-context" lang="en" dir="ltr">
        <span class="cg-qz-context-label">Problem Statement / Context</span>
        <p>${esc(q.context)}</p>
      </div>
    ` : '';

    const originHtml = q.origin ? `
      <div class="cg-qz-origin">
        <i data-lucide="book-open" aria-hidden="true"></i>
        <span><strong>جات منين في المنهج:</strong> ${formatRichText(q.origin)}</span>
      </div>
    ` : '';

    function splitExplainLines(question) {
      if (Array.isArray(question.whyPoints) && question.whyPoints.length) {
        return question.whyPoints.filter(Boolean);
      }
      const raw = String(question.why || '').trim();
      if (!raw) return [];
      const byBreak = raw.split(/\n+|؛\s+/).map(s => s.trim()).filter(Boolean);
      if (byBreak.length > 1) return byBreak;
      if (raw.length > 140) {
        const bySentence = raw.split(/(?<=[.!؟])\s+(?=[\u0600-\u06FF])/).map(s => s.trim()).filter(Boolean);
        if (bySentence.length > 1) return bySentence;
      }
      return [raw];
    }

    const whyLines = splitExplainLines(q);
    const whyListHtml = whyLines.length ? `
      <div class="cg-qz-explain-box">
        <div class="cg-qz-explain-label">
          <i data-lucide="sparkles" aria-hidden="true"></i>
          <span>شرح الإجابة خطوة بخطوة</span>
        </div>
        <ol class="cg-qz-explain-steps">
          ${whyLines.map((line, idx) => `
            <li>
              <span class="cg-qz-step-num" lang="en">${String(idx + 1).padStart(2, '0')}</span>
              <span class="cg-qz-step-body">${formatRichText(line)}</span>
            </li>
          `).join('')}
        </ol>
      </div>
    ` : '';

    let interactiveBodyHtml = '';

    if (qType === 'essay') {
      const draft = state.essayDrafts[origIdx] || '';
      const modelLines = Array.isArray(q.modelAnswerEn)
        ? q.modelAnswerEn.filter(Boolean)
        : [q.modelAnswerEn].filter(Boolean);

      interactiveBodyHtml = `
        ${q.promptAr ? `<p class="cg-qz-essay-ar">${formatRichText(q.promptAr)}</p>` : ''}
        <div class="cg-qz-essay-pad">
          <label class="cg-qz-essay-label" for="cg-essay-input-${origIdx}">مسودة حلك للتدريب (اختياري قبل كشف الإجابة):</label>
          <textarea id="cg-essay-input-${origIdx}" class="cg-qz-essay-input" data-essay-draft="${origIdx}" rows="3" placeholder="اكتب خطواتك أو القانون أو الإجابة هنا...">${esc(draft)}</textarea>
        </div>

        ${!isRevealed ? `
          <div class="cg-qz-reveal-row">
            <button type="button" class="cg-step-btn is-primary" data-qz-reveal="${origIdx}">
              <i data-lucide="eye" aria-hidden="true"></i>
              <span>عرض الإجابة النموذجية والشرح بالتفصيل</span>
            </button>
          </div>
        ` : `
          <div class="cg-qz-essay-solution">
            <div class="cg-qz-feedback-head">
              <i data-lucide="check-circle-2" aria-hidden="true"></i>
              <span>الإجابة النموذجية الكاملة (للامتحان)</span>
            </div>
            ${modelLines.length ? `
              <ol class="cg-qz-model-lines" lang="en" dir="ltr">
                ${modelLines.map(line => `<li>${esc(line)}</li>`).join('')}
              </ol>
            ` : ''}
            ${renderEssayTable(q.modelAnswerTable)}
            ${originHtml}
            ${whyListHtml}
            <div class="cg-qz-selfgrade" role="group" aria-label="قيّم حلك للسؤال المقالي">
              <span class="cg-qz-selfgrade-label">قيّم إجابتك:</span>
              <button type="button" class="cg-qz-grade-btn is-ok ${chosen === 'correct' ? 'is-selected' : ''}" data-essay-grade="correct" data-orig-idx="${origIdx}">
                <i data-lucide="check" aria-hidden="true"></i>
                <span>حليتها صح</span>
              </button>
              <button type="button" class="cg-qz-grade-btn is-bad ${chosen === 'wrong' ? 'is-selected' : ''}" data-essay-grade="wrong" data-orig-idx="${origIdx}">
                <i data-lucide="x" aria-hidden="true"></i>
                <span>محتاج أراجعها</span>
              </button>
            </div>
          </div>
        `}
      `;
    } else {
      const keys = ['A', 'B', 'C', 'D', 'E'];
      const isTF = qType === 'tf';
      const optOrder = getQuestionOptionOrder(pack, origIdx);
      const optsHtml = optOrder.map((origOptIdx, dispIdx) => {
        const opt = (q.options || [])[origOptIdx];
        let cls = 'cg-qz-opt';
        let statusPill = '';
        if (isRevealed) {
          if (origOptIdx === q.correct) {
            cls += ' is-correct';
            statusPill = '<span class="cg-qz-opt-status is-ok">✓ الإجابة الصح</span>';
          } else if (hasAnswer && origOptIdx === chosen) {
            cls += ' is-wrong';
            statusPill = '<span class="cg-qz-opt-status is-bad">✗ اختيارك</span>';
          } else {
            cls += ' is-dimmed';
          }
        }
        return `
          <button type="button" class="${cls}" data-qz-opt="${origOptIdx}" data-orig-idx="${origIdx}" ${hasAnswer ? 'disabled' : ''}>
            <span class="cg-qz-opt-main">
              <span class="cg-qz-opt-key">${keys[dispIdx] || dispIdx + 1}</span>
              <span>${esc(opt)}</span>
            </span>
            ${statusPill}
          </button>
        `;
      }).join('');

      const revealBtnHtml = !isRevealed ? `
        <div class="cg-qz-reveal-row">
          <button type="button" class="cg-qz-reveal-btn" data-qz-reveal="${origIdx}">
            <i data-lucide="eye" aria-hidden="true"></i>
            <span>عرض الإجابة وشرح جات منين</span>
          </button>
        </div>
      ` : '';

      const feedbackTitle = hasAnswer
        ? (isCorrect ? 'إجابة صحيحة وممتازة!' : 'إجابة غير دقيقة — راجع الشرح بالتفصيل:')
        : 'الإجابة الصحيحة والشرح بالتفصيل:';
      const feedbackWrongClass = hasAnswer && !isCorrect ? 'is-wrong' : '';

      const correctOptText = Array.isArray(q.options) && typeof q.correct === 'number'
        ? q.options[q.correct]
        : '';
      const correctBannerHtml = correctOptText ? `
        <div class="cg-qz-correct-strip">
          <span class="cg-qz-correct-tag">الإجابة الصحيحة</span>
          <strong lang="en" dir="ltr">${esc(correctOptText)}</strong>
        </div>
      ` : '';

      const feedbackHtml = isRevealed ? `
        <div class="cg-qz-feedback ${feedbackWrongClass}" role="status">
          <div class="cg-qz-feedback-head">
            <i data-lucide="${hasAnswer && !isCorrect ? 'alert-triangle' : 'check-circle-2'}" aria-hidden="true"></i>
            <span>${feedbackTitle}</span>
          </div>
          ${correctBannerHtml}
          ${originHtml}
          ${whyListHtml}
        </div>
      ` : '';

      interactiveBodyHtml = `
        <div class="cg-qz-opts ${isTF ? 'is-tf' : ''}">${optsHtml}</div>
        ${revealBtnHtml}
        ${feedbackHtml}
      `;
    }

    let navHtml = '';
    if (!isSheetMode) {
      const ord = getOrder();
      const reg = getRegistry();
      const curPos = ord.indexOf(state.activeId);
      const nextId = curPos >= 0 && curPos < ord.length - 1 ? ord[curPos + 1] : null;
      const nextPack = nextId ? reg[nextId] : null;
      const backHref = state.mode === 'exam'
        ? subjectQuiz + '&view=exams'
        : subjectQuiz + '&view=quizzes';
      const backText = state.mode === 'exam' ? 'العودة لقائمة الامتحانات' : 'العودة لقائمة الكويزات';

      navHtml = `
        <div class="cg-qz-nav">
          <button type="button" class="cg-step-btn" data-qz-delta="-1" ${filteredPos === 0 ? 'disabled' : ''}>
            <i data-lucide="chevron-right" aria-hidden="true"></i>
            <span>السؤال السابق</span>
          </button>

          <span class="cg-qz-kbd-tip" aria-hidden="true">
            اختصارات: <span class="cg-qz-kbd">1-4</span> للاختيار · <span class="cg-qz-kbd">←</span> للتالي
          </span>

          ${filteredPos < filteredLen - 1
            ? `<button type="button" class="cg-step-btn is-primary" data-qz-delta="1">
                 <span>السؤال التالي</span>
                 <i data-lucide="chevron-left" aria-hidden="true"></i>
               </button>`
            : nextPack && state.filter === 'all'
              ? `<button type="button" class="cg-step-btn is-primary" data-qz-ch="${esc(nextId)}">
                   <span>${state.mode === 'exam' ? 'الامتحان التالي' : 'الكويز التالي'}: ${esc(nextPack.shortTab)}</span>
                   <i data-lucide="chevron-left" aria-hidden="true"></i>
                 </button>`
              : `<a href="${backHref}" class="cg-step-btn is-primary">
                   <span>${backText}</span>
                   <i data-lucide="check-circle-2" aria-hidden="true"></i>
                 </a>`}
        </div>
      `;
    }

    const excludedBannerHtml = q.notIncluded ? `
      <div class="cg-qz-excluded-banner" role="note">
        <i data-lucide="alert-circle" aria-hidden="true"></i>
        <span><strong>مش معانا في المنهج:</strong> ${esc(q.notIncludedReason || 'موضوع غير مقرر في المنهج الحالي — موجود للاطلاع فقط')}</span>
      </div>
    ` : '';

    return `
      <article class="cg-qz-card ${isSheetMode ? 'is-sheet-card' : ''} ${q.notIncluded ? 'is-excluded-card' : ''}" id="cg-q-${origIdx + 1}">
        <div class="cg-qz-card-meta">
          <span class="cg-qz-qnum" lang="en">${esc(qNumLabel)} · ${origIdx + 1} / ${total}</span>
          <div class="cg-qz-meta-badges">
            ${q.notIncluded ? `
              <span class="cg-qz-src-badge is-excluded">
                <i data-lucide="slash" aria-hidden="true"></i>
                <span>مش معانا في المنهج</span>
              </span>
            ` : ''}
            ${badgeText ? `
              <span class="cg-qz-src-badge ${kindClass}">
                <i data-lucide="${kindIcon}" aria-hidden="true"></i>
                <span>${esc(badgeText)}</span>
              </span>
            ` : ''}
          </div>
        </div>

        ${excludedBannerHtml}
        ${contextHtml}
        <p class="cg-qz-prompt" lang="en" dir="ltr">${esc(q.q)}</p>
        ${interactiveBodyHtml}
        ${navHtml}
      </article>
    `;
  }

  function render() {
    const pack = getActivePack();
    const mount = document.getElementById('cg-quiz-mount');
    if (!mount || !pack || !Array.isArray(pack.questions) || !pack.questions.length) {
      if (mount) {
        mount.innerHTML = '<div class="cg-qz-empty"><h3>تعذّر تحميل بيانات الاختبار</h3><p>ارجع لصفحة المادة وجرّب تفتح الامتحان أو الكويز مرة تانية.</p></div>';
      }
      return;
    }

    // Update topbar back link & labels based on mode
    const backLink = document.getElementById('cg-quiz-back-link');
    const backLabel = document.getElementById('cg-quiz-back-label');
    if (backLink) {
      backLink.href = state.mode === 'exam'
        ? subjectQuiz + '&view=exams'
        : subjectQuiz + '&view=quizzes';
    }
    if (backLabel) {
      backLabel.textContent = state.mode === 'exam' ? 'العودة للامتحانات' : 'العودة للكويزات';
    }

    const total = pack.questions.length;
    let answeredCount = 0;
    let correctCount = 0;
    let wrongCount = 0;
    let finalCount = 0;
    let midtermCount = 0;
    let mcqCount = 0;
    let tfCount = 0;
    let essayCount = 0;
    let excludedCount = 0;

    pack.questions.forEach((item, i) => {
      const qType = getQuestionType(item);
      if (qType === 'mcq') mcqCount += 1;
      else if (qType === 'tf') tfCount += 1;
      else if (qType === 'essay') essayCount += 1;
      if (item.notIncluded) excludedCount += 1;
      if (item.examKind === 'final') finalCount += 1;
      if (item.examKind === 'midterm') midtermCount += 1;

      if (Object.prototype.hasOwnProperty.call(state.answers, i)) {
        answeredCount += 1;
        if (isQuestionCorrect(item, state.answers[i])) correctCount += 1;
        else wrongCount += 1;
      }
    });

    const pct = Math.round((answeredCount / total) * 100);
    const accuracy = answeredCount ? Math.round((correctCount / answeredCount) * 100) : 0;
    const fill = document.getElementById('cg-quiz-progress');
    if (fill) fill.style.width = `${pct}%`;

    document.title = `${pack.title} | ${state.mode === 'exam' ? 'امتحانات' : 'كويزات'} ${course.label} — Kernal`;
    const badge = document.getElementById('cg-quiz-badge');
    const topTitle = document.getElementById('cg-quiz-topbar-title');
    if (badge) badge.textContent = pack.badgeCode;
    if (topTitle) topTitle.textContent = pack.shortTitle || pack.title;

    const filtered = getFilteredIndices(pack);
    state.pos = filtered.length ? Math.max(0, Math.min(filtered.length - 1, state.pos)) : 0;

    const filterBtns = state.mode === 'exam'
      ? [
          { id: 'all', label: 'الكل', count: total },
          { id: 'included', label: 'المقرر فقط', count: excludedCount > 0 ? total - excludedCount : 0 },
          { id: 'excluded', label: 'مش معانا', count: excludedCount },
          { id: 'mcq', label: 'اختياري', count: mcqCount },
          { id: 'tf', label: 'صح / غلط', count: tfCount },
          { id: 'essay', label: course.key==='ds'?'تدريب بإجابة مفتوحة':'مقالي ومسائل', count: essayCount },
          { id: 'wrong', label: 'أخطائي', count: wrongCount }
        ].filter(f => f.id === 'all' || f.id === 'wrong' || f.count > 0)
      : [
          { id: 'all', label: 'الكل', count: total },
          { id: 'final', label: 'فاينل فقط', count: finalCount },
          { id: 'midterm', label: 'ميدتيرم فقط', count: midtermCount },
          { id: 'wrong', label: 'أخطائي', count: wrongCount }
        ].filter(f => f.id === 'all' || f.id === 'wrong' || f.count > 0);

    const filterHtml = filterBtns.map(f => `
      <button type="button" class="cg-qz-filter-chip ${state.filter === f.id ? 'is-active' : ''}" data-qz-filter="${f.id}">
        <span>${f.label}</span>
        <span class="cg-qz-chip-count">${f.count}</span>
      </button>
    `).join('');

    const dotsHtml = filtered.map((origIdx, pos) => {
      const item = pack.questions[origIdx];
      let cls = '';
      if (!state.sheetView && pos === state.pos) cls = 'is-current';
      else if (Object.prototype.hasOwnProperty.call(state.answers, origIdx)) {
        cls = isQuestionCorrect(item, state.answers[origIdx]) ? 'is-correct' : 'is-wrong';
      }
      if (getQuestionType(item) === 'essay') cls += ' is-essay-dot';
      if (item.notIncluded) cls += ' is-excluded-dot';
      const titleAttr = item.notIncluded ? ' title="مش معانا في المنهج"' : '';
      return `<button type="button" class="cg-qz-dot ${cls}" data-qz-pos="${pos}" data-qz-jump="${origIdx + 1}" aria-label="السؤال ${origIdx + 1}${item.notIncluded ? ' — مش معانا في المنهج' : ''}"${titleAttr}>${origIdx + 1}</button>`;
    }).join('');

    let bodyHtml = '';
    if (!filtered.length) {
      bodyHtml = `
        <section class="cg-qz-empty">
          <h3>مفيش أخطاء في الامتحان ده لحد دلوقتي!</h3>
          <p>ممتاز! كل الأسئلة اللي حليتها صح — ارجع لفلتر "الكل" وكمّل باقي الأسئلة.</p>
          <button type="button" class="cg-step-btn is-primary" data-qz-filter="all">عرض كل الأسئلة</button>
        </section>
      `;
    } else if (state.sheetView) {
      bodyHtml = `<div class="cg-qz-sheet-list">${filtered.map((origIdx, pos) => renderQuestionCard(pack, origIdx, pos, filtered.length, true)).join('')}</div>`;
    } else {
      bodyHtml = renderQuestionCard(pack, filtered[state.pos], state.pos, filtered.length, false);
    }

    const allDone = answeredCount === total;
    const scorePct = Math.round((correctCount / total) * 100);
    const resultHtml = allDone ? `
      <section class="cg-qz-result-card" aria-label="نتيجة الاختبار">
        <h3>نتيجتك النهائية: ${correctCount} من ${total} (${scorePct}%)</h3>
        <p>${scorePct >= 85 ? 'ممتاز جداً! مستواك جاهز تماماً للامتحان.' : 'مجهود رائع! تقدر تضغط على فلتر "أخطائي" فوق لمراجعة الأسئلة اللي غلطت فيها فقط.'}</p>
        <div class="cg-qz-result-actions">
          <button type="button" class="cg-step-btn is-primary" id="cg-qz-reset-done">
            <i data-lucide="rotate-ccw" aria-hidden="true"></i>
            <span>أعد الاختبار من الأول</span>
          </button>
          ${wrongCount > 0 ? `<button type="button" class="cg-step-btn" data-qz-filter="wrong">راجع أخطائي (${wrongCount})</button>` : ''}
        </div>
      </section>
    ` : '';

    const footerHtml = state.mode === 'chapter' && pack.summaryUrl ? `
      <footer class="cg-sum-footer" aria-label="روابط المراجعة المرتبطة">
        <div class="cg-sum-companions">
          <a href="${esc(pack.summaryUrl)}" class="cg-sum-comp-link">
            <i data-lucide="book-marked" aria-hidden="true"></i>
            <span>افتح ملخص هذا الفصل</span>
          </a>
          <a href="${esc(pack.lessonUrl)}" class="cg-sum-comp-link is-sage">
            <i data-lucide="columns-2" aria-hidden="true"></i>
            <span>افتح الشرح التفاعلي سلايد بسلايد</span>
          </a>
          ${pack.masteryUrl ? `
            <a href="${esc(pack.masteryUrl)}" class="cg-sum-comp-link is-sage">
              <i data-lucide="calculator" aria-hidden="true"></i>
              <span>${esc(pack.masteryLabel || 'افتح دليل المسائل')}</span>
            </a>
          ` : ''}
        </div>
      </footer>
    ` : `
      <footer class="cg-sum-footer" aria-label="روابط المراجعة المرتبطة">
        <div class="cg-sum-companions">
          <a href="${esc(subjectQuiz)}&amp;view=exams" class="cg-sum-comp-link">
            <i data-lucide="award" aria-hidden="true"></i>
            <span>كل الامتحانات السابقة</span>
          </a>
          <a href="${esc(subjectQuiz)}&amp;view=quizzes" class="cg-sum-comp-link is-sage">
            <i data-lucide="check-circle-2" aria-hidden="true"></i>
            <span>كويزات المحاضرات والفصول</span>
          </a>
          <a href="summary.html?lecture=1" class="cg-sum-comp-link is-sage">
            <i data-lucide="book-marked" aria-hidden="true"></i>
            <span>ملخصات الفصول</span>
          </a>
        </div>
      </footer>
    `;

    mount.innerHTML = `
      ${renderSwitcher()}

      <header class="cg-qz-slim-head" aria-label="عنوان الاختبار">
        <div class="cg-qz-slim-title-wrap">
          <span class="cg-qz-dash-kicker">${esc(pack.kicker || '')}</span>
          <h2 class="cg-qz-dash-title">${esc(pack.title)}</h2>
        </div>
        <div class="cg-qz-slim-actions">
          <button type="button" class="cg-qz-mode-toggle ${state.showAllAnswers ? 'is-active' : ''}" id="cg-qz-toggle-answers" aria-pressed="${String(state.showAllAnswers)}">
            <i data-lucide="${state.showAllAnswers ? 'eye-off' : 'eye'}" aria-hidden="true"></i>
            <span>${state.showAllAnswers ? 'إخفاء الإجابات' : 'عرض كل الإجابات'}</span>
          </button>
          <button type="button" class="cg-qz-mode-toggle ${state.sheetView ? 'is-active' : ''}" id="cg-qz-toggle-sheet" aria-pressed="${String(state.sheetView)}">
            <i data-lucide="${state.sheetView ? 'square' : 'rows-3'}" aria-hidden="true"></i>
            <span>${state.sheetView ? 'سؤال بسؤال' : 'عرض صفحة واحدة'}</span>
          </button>
        </div>
      </header>

      <div class="cg-qz-workbench">
        <div class="cg-qz-stage">
          ${bodyHtml}
          ${resultHtml}
          ${footerHtml}
        </div>

        <aside class="cg-qz-sidebar" aria-label="لوحة اختيار الأسئلة والمتابعة">
          <div class="cg-qz-side-head">
            <div class="cg-qz-side-title">
              <i data-lucide="layout-grid" aria-hidden="true"></i>
              <span>اختر السؤال</span>
            </div>
            <button type="button" class="cg-qz-reset-mini" id="cg-qz-reset" title="تصفير الإجابات وخلط الاختيارات">
              <i data-lucide="rotate-ccw" aria-hidden="true"></i>
              <span>تصفير</span>
            </button>
          </div>

          <div class="cg-qz-side-stats">
            <div class="cg-qz-stat-box">
              <span>تم حله</span>
              <strong>${answeredCount}/${total}</strong>
            </div>
            <div class="cg-qz-stat-box is-sage">
              <span>صحيح</span>
              <strong>${correctCount}${answeredCount ? ` (${accuracy}%)` : ''}</strong>
            </div>
          </div>

          <div class="cg-qz-side-bar" aria-hidden="true">
            <div class="cg-qz-side-bar-fill" style="width:${pct}%"></div>
          </div>

          <div class="cg-qz-filters" role="group" aria-label="تصفية الأسئلة">${filterHtml}</div>

          ${dotsHtml ? `
            <div class="cg-qz-side-grid-wrap">
              <div class="cg-qz-dots" aria-label="أرقام الأسئلة">${dotsHtml}</div>
            </div>
          ` : ''}

          <div class="cg-qz-side-legend" aria-hidden="true">
            <span><i class="is-cur"></i> الحالي</span>
            <span><i class="is-ok"></i> صح</span>
            <span><i class="is-bad"></i> غلط</span>
            ${essayCount > 0 ? '<span><i class="is-es"></i> مقالي</span>' : ''}
            ${excludedCount > 0 ? '<span><i class="is-ex"></i> مش معانا</span>' : ''}
          </div>
        </aside>
      </div>
    `;

    refreshIcons();
  }

  function switchPack(nextId) {
    if (!getRegistry()[nextId]) return;
    state.activeId = nextId;
    state.filter = 'all';
    state.pos = 0;
    state.answers = loadAnswers(nextId);
    state.revealed = {};
    state.essayDrafts = restoreDrafts();
    const nextUrl = new URL(window.location.href);
    if (state.mode === 'exam') {
      nextUrl.searchParams.delete('chapter');
      nextUrl.searchParams.set('exam', nextId);
    } else {
      nextUrl.searchParams.delete('exam');
      nextUrl.searchParams.set('chapter', nextId);
    }
    window.history.replaceState({}, '', nextUrl.toString());
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleKeydown(event) {
    if (state.sheetView) return;
    const tag = (event.target && event.target.tagName) || '';
    if (/INPUT|TEXTAREA|SELECT/.test(tag)) return;

    const pack = getActivePack();
    if (!pack) return;
    const filtered = getFilteredIndices(pack);
    if (!filtered.length) return;

    const origIdx = filtered[state.pos];
    const q = pack.questions[origIdx];
    const qType = getQuestionType(q);
    const hasAnswer = Object.prototype.hasOwnProperty.call(state.answers, origIdx);

    if (qType !== 'essay' && !hasAnswer) {
      const keyMap = { '1': 0, '2': 1, '3': 2, '4': 3, a: 0, b: 1, c: 2, d: 3 };
      const pickedDisp = keyMap[String(event.key || '').toLowerCase()];
      const optOrder = getQuestionOptionOrder(pack, origIdx);
      if (pickedDisp !== undefined && pickedDisp < optOrder.length) {
        state.answers[origIdx] = optOrder[pickedDisp];
        saveAnswers();
        render();
        return;
      }
    }

    if (event.key === 'ArrowLeft' || (event.key === 'Enter' && hasAnswer)) {
      if (state.pos < filtered.length - 1) {
        state.pos += 1;
        render();
      }
    } else if (event.key === 'ArrowRight') {
      if (state.pos > 0) {
        state.pos -= 1;
        render();
      }
    }
  }

  function init() {
    state.answers = loadAnswers(state.activeId);
    state.essayDrafts = restoreDrafts();
    applyFontScale();
    syncThemeButtons();
    render();

    // Smart Full-Color Print Menu (Full Exam with Answers vs Blank Practice Sheet)
    const qzPrintToggle = document.getElementById('cg-quiz-print-toggle');
    const qzPrintMenu = document.getElementById('cg-quiz-print-menu');
    const closeQzPrintMenu = () => {
      if (qzPrintMenu) qzPrintMenu.hidden = true;
      if (qzPrintToggle) qzPrintToggle.setAttribute('aria-expanded', 'false');
    };
    if (qzPrintToggle && qzPrintMenu) {
      qzPrintToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        const nextOpen = qzPrintMenu.hidden;
        qzPrintMenu.hidden = !nextOpen;
        qzPrintToggle.setAttribute('aria-expanded', String(nextOpen));
      });
      qzPrintMenu.querySelectorAll('[data-qz-print]').forEach(btn => {
        btn.addEventListener('click', () => {
          const kind = btn.dataset.qzPrint;
          closeQzPrintMenu();
          const prevSheet = state.sheetView;
          const prevReveal = state.showAllAnswers;
          const prevFilter = state.filter;
          state.filter = 'all';
          state.sheetView = true;
          state.showAllAnswers = (kind === 'answers');
          render();
          const restore = () => {
            state.sheetView = prevSheet;
            state.showAllAnswers = prevReveal;
            state.filter = prevFilter;
            render();
          };
          window.addEventListener('afterprint', restore, { once: true });
          window.setTimeout(() => window.print(), 120);
        });
      });
      document.addEventListener('click', (e) => {
        if (!e.target.closest('.cg-print-wrap')) closeQzPrintMenu();
      });
    }

    document.getElementById('cg-font-dec')?.addEventListener('click', () => {
      state.fontScale -= 0.06;
      applyFontScale();
    });
    document.getElementById('cg-font-inc')?.addEventListener('click', () => {
      state.fontScale += 0.06;
      applyFontScale();
    });

    document.querySelectorAll('[data-theme-btn]').forEach(btn => {
      btn.addEventListener('click', () => setTheme(btn.dataset.themeBtn));
    });

    const mount = document.getElementById('cg-quiz-mount');
    mount?.addEventListener('input', (event) => {
      const ta = event.target.closest('[data-essay-draft]');
      if (ta) {
        state.essayDrafts[Number(ta.dataset.essayDraft)] = ta.value;
        storeDrafts();
      }
    });

    mount?.addEventListener('click', (event) => {
      const chBtn = event.target.closest('[data-qz-ch]');
      if (chBtn) {
        switchPack(chBtn.dataset.qzCh);
        return;
      }

      const filterBtn = event.target.closest('[data-qz-filter]');
      if (filterBtn) {
        state.filter = filterBtn.dataset.qzFilter;
        state.pos = 0;
        render();
        return;
      }

      const posBtn = event.target.closest('[data-qz-pos]');
      if (posBtn) {
        if (state.sheetView) {
          const jumpEl = document.getElementById(`cg-q-${posBtn.dataset.qzJump}`);
          if (jumpEl) jumpEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
          state.pos = Number(posBtn.dataset.qzPos);
          render();
        }
        return;
      }

      const deltaBtn = event.target.closest('[data-qz-delta]');
      if (deltaBtn) {
        state.pos += Number(deltaBtn.dataset.qzDelta);
        render();
        return;
      }

      const optBtn = event.target.closest('[data-qz-opt]');
      if (optBtn && !optBtn.disabled) {
        const origIdx = Number(optBtn.dataset.origIdx);
        state.answers[origIdx] = Number(optBtn.dataset.qzOpt);
        saveAnswers();
        render();
        return;
      }

      const revealBtn = event.target.closest('[data-qz-reveal]');
      if (revealBtn) {
        state.revealed[Number(revealBtn.dataset.qzReveal)] = true;
        render();
        return;
      }

      const essayGradeBtn = event.target.closest('[data-essay-grade]');
      if (essayGradeBtn) {
        const origIdx = Number(essayGradeBtn.dataset.origIdx);
        state.answers[origIdx] = essayGradeBtn.dataset.essayGrade;
        state.revealed[origIdx] = true;
        saveAnswers();
        render();
        return;
      }

      if (event.target.closest('#cg-qz-toggle-answers')) {
        state.showAllAnswers = !state.showAllAnswers;
        render();
        return;
      }

      if (event.target.closest('#cg-qz-toggle-sheet')) {
        state.sheetView = !state.sheetView;
        render();
        return;
      }

      if (event.target.closest('#cg-qz-reset') || event.target.closest('#cg-qz-reset-done')) {
        state.answers = {};
        state.revealed = {};
        state.essayDrafts = {};storeDrafts();
        state.filter = 'all';
        state.pos = 0;
        const activePack = getActivePack();
        if (activePack) getOptionOrderMap(activePack, true);
        saveAnswers();
        render();
      }
    });

    document.addEventListener('keydown', handleKeydown);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
