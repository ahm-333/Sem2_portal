/* ============================================================================
   Kernal Calm Exam & Quiz Bench Studio Controller (Data Structures — CS213)
   Supports BOTH:
   1. Lecture Quizzes (?chapter=1..9)
   2. Official Past Exams (?exam=mid-2026-ai | mid-2026-ahlya | final-2025 | ...)
      with Official Exam Masthead, Section Dividers, Syntax-Highlighted C++
      Code Windows (in Prompts & Model Answers), Structured Sub-Questions,
      Comparison/Trace Tables, and Theme-Aware SVG Diagrams.
   ============================================================================ */
(function () {
  'use strict';

  const chapterRegistry = window.DS_CHAPTER_QUIZZES || {};
  const chapterOrder = Array.isArray(window.DS_QUIZ_ORDER)
    ? window.DS_QUIZ_ORDER
    : Object.keys(chapterRegistry);

  const examRegistry = window.DS_PAST_EXAMS || {};
  const defaultExamOrder = [
    'mid-2026-ai',
    'mid-2026-gen',
    'mid-2026-ahlya',
    'mid-2025',
    'mid-2024',
    'final-2025',
    'final-2023',
    'final-2022',
    'expected-2026'
  ];
  const examOrder = (Array.isArray(window.DS_EXAM_ORDER) ? window.DS_EXAM_ORDER : defaultExamOrder)
    .filter(id => Boolean(examRegistry[id]));
  Object.keys(examRegistry).forEach(id => {
    if (!examOrder.includes(id)) examOrder.push(id);
  });

  const FONT_KEY = 'sem2_ds_slide_font_scale';
  const PROG_CHAPTER_PREFIX = 'sem2_ds_chapter_quiz_v1_';
  const PROG_EXAM_PREFIX = 'sem2_ds_past_exam_v1_';
  const SHUFFLE_SEED_PREFIX = 'sem2_ds_quiz_shuffle_seed_v1_';
  const SOLUTION_ONLY_DIAGRAMS = new Set(['fib4-tree', 'fact4-tree']);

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
    filter: 'all',
    pos: 0,
    answers: {},
    revealed: {},
    essayDrafts: {},
    showAllAnswers: false,
    sheetView: false,
    optionOrders: {},
    fontScale: Number(storage.getItem(FONT_KEY)) || 1
  };

  const copyPayloadStore = new Map();
  let copyPayloadCounter = 0;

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
      return /\b(both\s+\(?[a-d]\)?|(?:\(?[a-d]\)?\s+(?:and|or|&)\s+\(?[a-d]\)?)|answers?\s+[a-d]|choices?\s+[a-d]|a,\s*b,\s*and\s*c)\b/i.test(s);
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

  /* --------------------------------------------------------------------------
     C++ Syntax Highlighter & Code Window Renderer
     -------------------------------------------------------------------------- */
  const CPP_KEYWORDS = new Set([
    'if', 'else', 'for', 'while', 'do', 'switch', 'case', 'default', 'break', 'continue',
    'return', 'class', 'struct', 'public', 'private', 'protected', 'template', 'typename',
    'new', 'delete', 'nullptr', 'NULL', 'true', 'false', 'const', 'static', 'using',
    'namespace', 'std', 'cout', 'cin', 'endl', 'sizeof', 'this', 'virtual', 'override'
  ]);
  const CPP_TYPES = new Set([
    'int', 'void', 'bool', 'char', 'double', 'float', 'long', 'short', 'unsigned',
    'string', 'size_t', 'T', 'T1', 'T2', 'Node', 'Stack', 'Queue', 'LinkedQueue',
    'PriorityQueue', 'AdvancedNode', 'Box', 'Pair', 'vector', 'priority_queue', 'queue', 'stack'
  ]);

  function highlightCppLine(rawLine) {
    const line = String(rawLine ?? '');
    if (!line.trim()) return '&nbsp;';

    // Handle preprocessor directives like #include <iostream>
    if (/^\s*#\s*[a-zA-Z]+/.test(line)) {
      return `<span class="tok-kw">${esc(line)}</span>`;
    }

    // Split off single-line comment // ... outside strings
    let codePart = line;
    let commentPart = '';
    let inStr = '';
    for (let i = 0; i < line.length; i += 1) {
      const ch = line[i];
      if (inStr) {
        if (ch === '\\') { i += 1; continue; }
        if (ch === inStr) inStr = '';
      } else if (ch === '"' || ch === "'") {
        inStr = ch;
      } else if (ch === '/' && line[i + 1] === '/') {
        codePart = line.slice(0, i);
        commentPart = line.slice(i);
        break;
      }
    }

    const tokenRe = /"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b[0-9]+(?:\.[0-9]+)?\b|\b[A-Za-z_][A-Za-z0-9_]*\b/g;
    let out = '';
    let last = 0;
    let match;

    while ((match = tokenRe.exec(codePart)) !== null) {
      const tok = match[0];
      const start = match.index;
      out += esc(codePart.slice(last, start));

      if (tok[0] === '"' || tok[0] === "'") {
        out += `<span class="tok-str">${esc(tok)}</span>`;
      } else if (/^[0-9]/.test(tok)) {
        out += `<span class="tok-num">${esc(tok)}</span>`;
      } else if (CPP_KEYWORDS.has(tok)) {
        out += `<span class="tok-kw">${esc(tok)}</span>`;
      } else if (CPP_TYPES.has(tok)) {
        out += `<span class="tok-type">${esc(tok)}</span>`;
      } else if (codePart[start + tok.length] === '(') {
        out += `<span class="tok-fn">${esc(tok)}</span>`;
      } else {
        out += esc(tok);
      }

      last = start + tok.length;
    }

    out += esc(codePart.slice(last));
    if (commentPart) {
      out += `<span class="tok-cm">${esc(commentPart)}</span>`;
    }
    return out;
  }

  function renderCodeWindow(codeText, label) {
    const clean = String(codeText || '').replace(/\r/g, '').replace(/^\n+|\n+$/g, '');
    if (!clean) return '';
    const copyId = `cp_${++copyPayloadCounter}`;
    copyPayloadStore.set(copyId, clean);
    const lines = clean.split('\n');
    const linesHtml = lines.map((ln, idx) => `<span class="ds-qz-code-line"><span class="ds-qz-code-ln">${idx + 1}</span><span class="ds-qz-code-src">${highlightCppLine(ln)}</span></span>`).join('');

    return `<div class="ds-qz-code-window" dir="ltr"><div class="ds-qz-code-bar"><span class="ds-qz-code-bar-left"><span class="ds-qz-code-dots" aria-hidden="true"><i></i><i></i><i></i></span><span>${esc(label || 'C++ Code')}</span></span><button type="button" class="ds-qz-copy-btn" data-copy-code="${copyId}" dir="rtl"><i data-lucide="copy" aria-hidden="true"></i><span>نسخ الكود</span></button></div><pre class="ds-qz-code-pre"><code>${linesHtml}</code></pre></div>`;
  }

  /* --------------------------------------------------------------------------
     Rich Text Formatters (English Question Prompts & Arabic Explanations)
     -------------------------------------------------------------------------- */
  function formatEnglishInline(text) {
    const raw = String(text ?? '');
    if (!raw) return '';
    const formatSegment = (str) => {
      const codeSplit = str.split(/`([^`]+)`/);
      return codeSplit.map((seg, sIdx) => {
        if (sIdx % 2 === 1) {
          return `<code class="ds-qz-inline-code">${esc(seg)}</code>`;
        }
        let html = esc(seg);
        // Style single-asterisk italics like *(Notice ...)*
        html = html.replace(/\*([^*]+)\*/g, '<em>$1</em>');
        // Style fill-in-the-blanks (4+ dots or 4+ underscores)
        html = html.replace(/(?:\.{4,}|_{4,})/g, '<span class="ds-qz-blank" aria-label="blank">______</span>');
        // Style mark badges like (2 Marks), (1.5 Marks), (1 Mark)
        html = html.replace(/\((\d+(?:\.\d+)?\s*Marks?)\)/gi, '<span class="ds-qz-mark-badge">$1</span>');
        return html;
      }).join('');
    };
    const boldSplit = raw.split(/\*\*([^*]+)\*\*/);
    return boldSplit.map((part, bIdx) => {
      const rendered = formatSegment(part);
      return bIdx % 2 === 1 ? `<strong>${rendered}</strong>` : rendered;
    }).join('');
  }

  function isLikelyCppCodeLine(line) {
    const t = String(line || '').trim();
    if (!t) return false;
    if (/^(#include|using\s+namespace|template\s*<|class\s+\w+|struct\s+\w+|public:|private:|protected:|void\s+\w+|int\s+\w+|bool\s+\w+|double\s+\w+|char\s+\w+|string\s+\w+|Node\s*\*|if\s*\(|else\b|for\s*\(|while\s*\(|return\b|cout\s*<<|cin\s*>>|delete\b|\/\/)/.test(t)) {
      return true;
    }
    if (/^[{}]+;?$/.test(t)) return true;
    if (/[{};]$/.test(t) && !/^(Note|Answer|Result|Step|Pass|Before|After|Part|Question)\b/i.test(t) && !/^\([a-z0-9]+\)/i.test(t)) {
      return true;
    }
    return false;
  }

  function renderRichQuestionPrompt(q) {
    const raw = String(q.q || '').replace(/\r/g, '').trim();
    if (!raw) return '';

    // 1. Split out fenced ```cpp ... ``` code blocks first
    const segments = [];
    const fenceRe = /```(?:cpp|c\+\+|c)?\s*\n?([\s\S]*?)```/gi;
    let last = 0;
    let m;
    while ((m = fenceRe.exec(raw)) !== null) {
      if (m.index > last) segments.push({ kind: 'text', body: raw.slice(last, m.index) });
      segments.push({ kind: 'code', body: m[1] });
      last = m.index + m[0].length;
    }
    if (last < raw.length) segments.push({ kind: 'text', body: raw.slice(last) });

    const blocksHtml = [];

    segments.forEach(seg => {
      if (seg.kind === 'code') {
        blocksHtml.push(renderCodeWindow(seg.body, 'C++ · Given Code'));
        return;
      }

      const lines = seg.body.split('\n');
      let codeBuf = [];
      let subqBuf = [];

      const flushCode = () => {
        if (!codeBuf.length) return;
        blocksHtml.push(renderCodeWindow(codeBuf.join('\n'), 'C++ · Given Code'));
        codeBuf = [];
      };
      const flushSubq = () => {
        if (!subqBuf.length) return;
        blocksHtml.push(`
          <ul class="ds-qz-subq-list">
            ${subqBuf.map(item => `
              <li class="ds-qz-subq-item">
                <span class="ds-qz-subq-key">${esc(item.key)}</span>
                <span class="ds-qz-subq-text">${formatEnglishInline(item.text)}</span>
              </li>
            `).join('')}
          </ul>
        `);
        subqBuf = [];
      };

      lines.forEach(rawLine => {
        const trimmed = rawLine.trim();
        if (!trimmed) {
          if (codeBuf.length) codeBuf.push('');
          return;
        }

        // Detect multi-line C++ code embedded directly without fences (e.g. mid2026_ai Q1/Q3, mid2026_gen Q1)
        const inCodeContinuation = codeBuf.length > 0 && (
          isLikelyCppCodeLine(trimmed)
          || /^\s{2,}/.test(rawLine)
          || /->|<<|>>|==|!=|<=|>=/.test(trimmed)
        ) && !/^\(?[a-e]\)|^[a-e]\.\s|^\d+\.\s/.test(trimmed);

        if (isLikelyCppCodeLine(trimmed) || inCodeContinuation) {
          flushSubq();
          codeBuf.push(rawLine);
          return;
        }

        flushCode();

        // Detect sub-question items: "(a) ...", "a) ...", "a. ...", "1. ...", "2. ...", "- ..."
        const subMatch = trimmed.match(/^(?:\(([a-e]|[1-9]|i{1,3}|iv)\)|([a-e])\)|([a-e])\.|([1-9])\.)\s+(.+)$/i);
        if (subMatch) {
          const keyRaw = subMatch[1] || subMatch[2] || subMatch[3] || subMatch[4];
          const text = subMatch[5];
          subqBuf.push({ key: keyRaw.toUpperCase(), text });
          return;
        }

        const bulletMatch = trimmed.match(/^[-•]\s+(.+)$/);
        if (bulletMatch && subqBuf.length > 0) {
          subqBuf.push({ key: '•', text: bulletMatch[1] });
          return;
        }

        flushSubq();
        blocksHtml.push(`<p class="ds-qz-prompt-lead">${formatEnglishInline(trimmed)}</p>`);
      });

      flushCode();
      flushSubq();
    });

    return `<div class="ds-qz-prompt-wrap" lang="en" dir="ltr">${blocksHtml.join('')}</div>`;
  }

  function renderModelAnswer(q, isRevealed) {
    const rawLines = Array.isArray(q.modelAnswerEn)
      ? q.modelAnswerEn
      : (q.modelAnswerEn ? String(q.modelAnswerEn).split('\n') : []);
    const rawJoined = rawLines.join('\n').replace(/\r/g, '');
    const blocks = [];

    // First split explicit fenced code blocks (```cpp ... ```) inside modelAnswerEn
    const segments = [];
    const fenceRe = /```(?:cpp|c\+\+|c|text)?\s*\n?([\s\S]*?)```/gi;
    let last = 0;
    let m;
    while ((m = fenceRe.exec(rawJoined)) !== null) {
      if (m.index > last) segments.push({ kind: 'mixed', body: rawJoined.slice(last, m.index) });
      segments.push({ kind: 'code', body: m[1] });
      last = m.index + m[0].length;
    }
    if (last < rawJoined.length) segments.push({ kind: 'mixed', body: rawJoined.slice(last) });

    const isAsciiTrace = (ln) => /[├└│┌┐─]|^(\s{2,})(fact|fib|sum)\(/.test(ln);

    segments.forEach(seg => {
      if (seg.kind === 'code') {
        blocks.push(renderCodeWindow(seg.body, 'C++ · Model Solution'));
        return;
      }

      const lines = seg.body
        .split('\n')
        .filter(l => !/^\s*```/.test(l))
        .filter(l => !/^\s*-{3,}\s*$/.test(l))
        .filter(l => !(q.modelAnswerTable && /^\s*\|.*\|\s*$/.test(l)))
        .filter(l => !(q.modelAnswerTable && /^\s*\*{0,2}Step-by-Step Execution Table:?\*{0,2}\s*$/i.test(l)));
      const codeLines = [];
      const traceLines = [];
      const noteLines = [];

      const flushCode = () => {
        if (!codeLines.length) return;
        blocks.push(renderCodeWindow(codeLines.join('\n'), 'C++ · Model Solution'));
        codeLines.length = 0;
      };
      const flushTrace = () => {
        if (!traceLines.length) return;
        blocks.push(`<pre class="ds-qz-trace-box">${esc(traceLines.join('\n'))}</pre>`);
        traceLines.length = 0;
      };
      const flushNotes = () => {
        if (!noteLines.length) return;
        const itemsHtml = noteLines.map(ln => {
          const t = ln.trim();
          const cleanT = t.replace(/^\*\*|\*\*$/g, '').trim();
          if ((/^(?:\([a-e]\)|[a-e]\)|Part\s+\d+|Algorithm|Comparison|Step\s+\d+:|Question)/i.test(cleanT) || /^\*\*[^*]+:\*\*$/.test(t)) && cleanT.endsWith(':')) {
            return `<div class="ds-qz-model-heading">${formatEnglishInline(cleanT)}</div>`;
          }
          return `<div class="ds-qz-model-point">${formatEnglishInline(t.replace(/^[-•]\s+/, ''))}</div>`;
        }).join('');
        blocks.push(`<div class="ds-qz-model-notes">${itemsHtml}</div>`);
        noteLines.length = 0;
      };

      const nonEmpty = lines.filter(l => String(l || '').trim());
      const cppHits = nonEmpty.filter(isLikelyCppCodeLine).length;
      const isWholeCodeBlock = nonEmpty.length >= 3 && (cppHits / nonEmpty.length) >= 0.45 && !nonEmpty.some(isAsciiTrace);

      if (isWholeCodeBlock) {
        blocks.push(renderCodeWindow(lines.join('\n'), 'C++ · Model Solution'));
      } else {
        lines.forEach(rawLine => {
          const t = String(rawLine ?? '').trim();
          if (!t) {
            if (codeLines.length) codeLines.push('');
            else if (traceLines.length) traceLines.push('');
            return;
          }
          if (isAsciiTrace(rawLine) || (traceLines.length > 0 && /^(fact|fib|sum)\(/.test(t))) {
            flushCode();
            flushNotes();
            traceLines.push(rawLine);
            return;
          }
          if (isLikelyCppCodeLine(t) || (codeLines.length > 0 && /^\s{2,}/.test(rawLine))) {
            flushTrace();
            flushNotes();
            codeLines.push(rawLine);
            return;
          }
          flushCode();
          flushTrace();
          noteLines.push(rawLine);
        });
        flushCode();
        flushTrace();
        flushNotes();
      }
    });

    // Render solution-only SVG diagram (e.g. fib(4) / fact(4) recursion tree) inside model solution
    if (q.diagramId && SOLUTION_ONLY_DIAGRAMS.has(q.diagramId) && window.DS_QUIZ_DIAGRAMS) {
      const diagHtml = window.DS_QUIZ_DIAGRAMS.render(q.diagramId, isRevealed);
      if (diagHtml) blocks.push(diagHtml);
    }

    return blocks.join('');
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
      : 'التنقل بين كويزات المحاضرات التسع';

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

    // Problem SVG diagram shown right under the question stem
    const problemDiagramHtml = (q.diagramId && !SOLUTION_ONLY_DIAGRAMS.has(q.diagramId) && window.DS_QUIZ_DIAGRAMS)
      ? window.DS_QUIZ_DIAGRAMS.render(q.diagramId, isRevealed)
      : '';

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

      interactiveBodyHtml = `
        ${q.promptAr ? `<p class="cg-qz-essay-ar">${formatRichText(q.promptAr)}</p>` : ''}
        <div class="cg-qz-essay-pad">
          <label class="cg-qz-essay-label" for="cg-essay-input-${origIdx}">مسودة حلك للتدريب (اختياري قبل كشف الإجابة):</label>
          <textarea id="cg-essay-input-${origIdx}" class="cg-qz-essay-input" data-essay-draft="${origIdx}" rows="3" placeholder="اكتب خطواتك أو الكود أو الإجابة هنا...">${esc(draft)}</textarea>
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
            ${renderEssayTable(q.modelAnswerTable)}
            ${renderModelAnswer(q, isRevealed)}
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
              <span>${formatEnglishInline(opt)}</span>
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
          <strong lang="en" dir="ltr">${formatEnglishInline(correctOptText)}</strong>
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
        ? '../../subject.html?id=data-structure&tab=quizzes&view=exams'
        : '../../subject.html?id=data-structure&tab=quizzes&view=quizzes';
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
        ${renderRichQuestionPrompt(q)}
        ${problemDiagramHtml}
        ${interactiveBodyHtml}
        ${navHtml}
      </article>
    `;
  }

  function renderSheetWithSections(pack, filtered) {
    if (state.mode !== 'exam') {
      return `<div class="cg-qz-sheet-list">${filtered.map((origIdx, pos) => renderQuestionCard(pack, origIdx, pos, filtered.length, true)).join('')}</div>`;
    }

    // Count items per section for clean paper dividers
    const secCounts = new Map();
    filtered.forEach(origIdx => {
      const sec = pack.questions[origIdx].section || '';
      if (sec) secCounts.set(sec, (secCounts.get(sec) || 0) + 1);
    });

    let lastSec = null;
    const chunks = [];
    filtered.forEach((origIdx, pos) => {
      const sec = pack.questions[origIdx].section || '';
      if (sec && sec !== lastSec) {
        lastSec = sec;
        const cnt = secCounts.get(sec) || 1;
        chunks.push(`
          <div class="ds-qz-sec-divider" role="heading" aria-level="3">
            <span class="ds-qz-sec-divider-title">
              <i data-lucide="bookmark" aria-hidden="true"></i>
              <span>${esc(sec)}</span>
            </span>
            <span class="ds-qz-sec-divider-count">${cnt} ${cnt === 1 ? 'Question' : 'Questions'}</span>
          </div>
        `);
      }
      chunks.push(renderQuestionCard(pack, origIdx, pos, filtered.length, true));
    });

    return `<div class="cg-qz-sheet-list">${chunks.join('')}</div>`;
  }

  function render() {
    copyPayloadStore.clear();
    copyPayloadCounter = 0;

    const pack = getActivePack();
    const mount = document.getElementById('cg-quiz-mount');
    if (!mount || !pack || !Array.isArray(pack.questions) || !pack.questions.length) {
      if (mount) {
        mount.innerHTML = '<div class="cg-qz-empty"><h3>تعذّر تحميل بيانات الاختبار</h3><p>ارجع لصفحة المادة وجرّب تفتح الامتحان أو الكويز مرة تانية.</p></div>';
      }
      return;
    }

    const backLink = document.getElementById('cg-quiz-back-link');
    const backLabel = document.getElementById('cg-quiz-back-label');
    if (backLink) {
      backLink.href = state.mode === 'exam'
        ? '../../subject.html?id=data-structure&tab=quizzes&view=exams'
        : '../../subject.html?id=data-structure&tab=quizzes&view=quizzes';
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

    document.title = `${pack.title} | ${state.mode === 'exam' ? 'امتحانات' : 'كويزات'} هياكل البيانات — Kernal`;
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
          { id: 'essay', label: 'مقالي وكود', count: essayCount },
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
          <h3>مفيش أخطاء في الاختبار ده لحد دلوقتي!</h3>
          <p>ممتاز! كل الأسئلة اللي حليتها صح — ارجع لفلتر "الكل" وكمّل باقي الأسئلة.</p>
          <button type="button" class="cg-step-btn is-primary" data-qz-filter="all">عرض كل الأسئلة</button>
        </section>
      `;
    } else if (state.sheetView) {
      bodyHtml = renderSheetWithSections(pack, filtered);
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

    const footerHtml = state.mode === 'chapter' ? `
      <footer class="cg-sum-footer" aria-label="روابط المراجعة المرتبطة">
        <div class="cg-sum-companions">
          ${pack.lessonUrl ? `
            <a href="${esc(pack.lessonUrl)}" class="cg-sum-comp-link">
              <i data-lucide="columns-2" aria-hidden="true"></i>
              <span>شرح المحاضرة سلايد بسلايد</span>
            </a>
          ` : ''}
          ${pack.codesUrl ? `
            <a href="${esc(pack.codesUrl)}" class="cg-sum-comp-link is-sage">
              <i data-lucide="code-2" aria-hidden="true"></i>
              <span>أكواد المحاضرة سطر بسطر</span>
            </a>
          ` : ''}
          <a href="../../subject.html?id=data-structure&amp;tab=quizzes&amp;view=exams" class="cg-sum-comp-link is-sage">
            <i data-lucide="award" aria-hidden="true"></i>
            <span>الامتحانات السابقة الكاملة</span>
          </a>
        </div>
      </footer>
    ` : `
      <footer class="cg-sum-footer" aria-label="روابط المراجعة المرتبطة">
        <div class="cg-sum-companions">
          <a href="../../subject.html?id=data-structure&amp;tab=quizzes&amp;view=exams" class="cg-sum-comp-link">
            <i data-lucide="award" aria-hidden="true"></i>
            <span>كل الامتحانات السابقة</span>
          </a>
          <a href="../../subject.html?id=data-structure&amp;tab=quizzes&amp;view=quizzes" class="cg-sum-comp-link is-sage">
            <i data-lucide="check-circle-2" aria-hidden="true"></i>
            <span>كويزات المحاضرات التسع</span>
          </a>
          <a href="codes.html?lecture=1" class="cg-sum-comp-link is-sage">
            <i data-lucide="code-2" aria-hidden="true"></i>
            <span>أكواد المحاضرات C++</span>
          </a>
        </div>
      </footer>
    `;

    // Official Exam Paper Masthead vs Chapter Quiz Header
    const headerHtml = state.mode === 'exam' ? `
      <header class="ds-exam-masthead" aria-label="ترويسة ورقة الامتحان الرسمية">
        <div class="ds-exam-masthead-top">
          <div class="ds-exam-masthead-copy">
            ${pack.university ? `
              <span class="ds-exam-univ">
                <i data-lucide="graduation-cap" aria-hidden="true"></i>
                <span>${esc(pack.university)}</span>
              </span>
            ` : ''}
            <h2 class="cg-qz-dash-title">${esc(pack.title)}</h2>
            <span class="cg-qz-dash-kicker">${esc(pack.kicker || '')}</span>
          </div>
          <div class="cg-qz-slim-actions">
            <button type="button" class="cg-qz-mode-toggle ${state.showAllAnswers ? 'is-active' : ''}" id="cg-qz-toggle-answers" aria-pressed="${String(state.showAllAnswers)}">
              <i data-lucide="${state.showAllAnswers ? 'eye-off' : 'eye'}" aria-hidden="true"></i>
              <span>${state.showAllAnswers ? 'إخفاء الإجابات' : 'عرض كل الإجابات'}</span>
            </button>
            <button type="button" class="cg-qz-mode-toggle ${state.sheetView ? 'is-active' : ''}" id="cg-qz-toggle-sheet" aria-pressed="${String(state.sheetView)}">
              <i data-lucide="${state.sheetView ? 'square' : 'file-text'}" aria-hidden="true"></i>
              <span>${state.sheetView ? 'سؤال بسؤال' : 'عرض ورقة الامتحان كاملة'}</span>
            </button>
          </div>
        </div>
        <div class="ds-exam-meta-pills">
          <span class="ds-exam-pill">
            <i data-lucide="list-checks" aria-hidden="true"></i>
            <span>${total} سؤال مرتب حسب الورقة</span>
          </span>
          ${pack.fullMarks ? `
            <span class="ds-exam-pill is-sage">
              <i data-lucide="award" aria-hidden="true"></i>
              <span>الدرجة: ${esc(pack.fullMarks)}</span>
            </span>
          ` : ''}
          ${pack.duration ? `
            <span class="ds-exam-pill">
              <i data-lucide="clock" aria-hidden="true"></i>
              <span>الزمن: ${esc(pack.duration)}</span>
            </span>
          ` : ''}
          ${mcqCount > 0 ? `<span class="ds-exam-pill"><i data-lucide="check-circle-2" aria-hidden="true"></i><span>${mcqCount} اختياري (MCQ)</span></span>` : ''}
          ${essayCount > 0 ? `<span class="ds-exam-pill is-amber"><i data-lucide="code-2" aria-hidden="true"></i><span>${essayCount} مقالي / كود</span></span>` : ''}
        </div>
      </header>
    ` : `
      <header class="cg-qz-slim-head" aria-label="عنوان الكويز">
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
    `;

    mount.innerHTML = `
      ${renderSwitcher()}
      ${headerHtml}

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
            ${essayCount > 0 ? '<span><i class="is-es"></i> مقالي/كود</span>' : ''}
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
    state.essayDrafts = {};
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
    applyFontScale();
    syncThemeButtons();
    render();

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
      }
    });

    mount?.addEventListener('click', (event) => {
      const copyBtn = event.target.closest('[data-copy-code]');
      if (copyBtn) {
        const text = copyPayloadStore.get(copyBtn.dataset.copyCode) || '';
        if (text && navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).catch(() => {});
        }
        copyBtn.classList.add('is-copied');
        const span = copyBtn.querySelector('span');
        if (span) span.textContent = 'تم النسخ ✓';
        window.setTimeout(() => {
          copyBtn.classList.remove('is-copied');
          if (span) span.textContent = 'نسخ الكود';
        }, 1600);
        return;
      }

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
        state.essayDrafts = {};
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
