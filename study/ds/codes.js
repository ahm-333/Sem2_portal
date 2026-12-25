/* ============================================================================
   Data Structures (CS213) — Sequential Chapter Theory & C++ Code Guide Engine
   Zero interactive simulator clutter! Presents every chapter (1..9) cleanly
   in strict sequential curriculum sections:
     - Structured Theory & Conceptual Blocks (definitions, analogies, matrices,
       complexity, exam traps, summary rules)
     - Every Idea Directly Paired with Its C++ Code (idea first -> static SVG
       diagram when helpful -> full syntax-highlighted C++ -> line-by-line
       Arabic walkthrough -> static trace & output)
   ============================================================================ */
(function () {
  'use strict';

  const VALID_LECTURES = ['1', '2', '3', '4', '5', '6', '7', '8', '9'];
  const LECTURE_META = {
    '1': { short: 'المصفوفات والقوالب', full: 'الشابتر 1: مقدمة هياكل البيانات والمصفوفات (1D/2D/3D) و C++ Templates' },
    '2': { short: 'القوائم المتصلة', full: 'الشابتر 2: القوائم المتصلة (Linked Lists) وعملياتها الكاملة' },
    '3': { short: 'الاستدعاء الذاتي', full: 'الشابتر 3: الاستدعاء الذاتي (Recursion)، Call Stack، و Backtracking' },
    '4': { short: 'المكدس Stacks', full: 'الشابتر 4: المكدس (Stack ADT) وتنفيذه بالمصفوفة والقائمة المتصلة' },
    '5': { short: 'الطوابير و STL', full: 'الشابتر 5: الطوابير (Simple / Circular / Priority Queue) ومكتبة STL و Vector' },
    '6': { short: 'الأشجار و BST', full: 'الشابتر 6: الأشجار الثنائية، خوارزميات التجول، وأشجار البحث الثنائية (BST)' },
    '7': { short: 'الرسوم Graphs', full: 'الشابتر 7: الرسوم البيانية (Graphs)، المصطلحات، و Adjacency Matrix / List' },
    '8': { short: 'البحث Search', full: 'الشابتر 8: خوارزميات البحث (Linear, Binary, BST, Interpolation, Jump)' },
    '9': { short: 'الترتيب Sorting', full: 'الشابتر 9: خوارزميات الترتيب (Insertion, Selection, Bubble, Merge, Quick, ...)' }
  };

  const params = new URLSearchParams(window.location.search);
  const rawLec = String(params.get('lecture') || '1').trim();
  const lecId = VALID_LECTURES.includes(rawLec) ? rawLec : '1';

  const storage = (window.PortalStorage && typeof window.PortalStorage.getItem === 'function')
    ? window.PortalStorage
    : {
        getItem(k) { try { return localStorage.getItem(k); } catch (_) { return null; } },
        setItem(k, v) { try { localStorage.setItem(k, String(v)); } catch (_) {} }
      };

  const FONT_KEY = 'sem2_ds_codes_font_scale';
  let fontScale = Number(storage.getItem(FONT_KEY)) || 1;

  function applyFontScale() {
    document.documentElement.style.setProperty('--cg-font-scale', String(fontScale));
    storage.setItem(FONT_KEY, String(fontScale));
  }

  function esc(value) {
    return String(value ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function pad2(n) {
    return String(n).padStart(2, '0');
  }

  function formatRichText(text) {
    const raw = String(text ?? '');
    if (!raw) return '';
    const formatSeg = (seg) => {
      const codeParts = seg.split(/`([^`]+)`/);
      return codeParts.map((part, idx) => {
        if (idx % 2 === 1) {
          return `<code class="ds-inline-code" lang="en" dir="ltr">${esc(part)}</code>`;
        }
        return esc(part);
      }).join('');
    };
    const boldParts = raw.split(/\*\*((?:(?!\*\*).)+)\*\*/);
    return boldParts.map((part, idx) => {
      const rendered = formatSeg(part);
      return idx % 2 === 1 ? `<strong>${rendered}</strong>` : rendered;
    }).join('');
  }

  function highlightCppLine(raw) {
    const tokenRe = /(\/\/.*$|#[^\n]*|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b(?:void|int|double|float|char|bool|short|long|string|struct|class|public|private|protected|return|if|else|for|while|do|switch|case|break|continue|new|delete|const|static|template|typename|using|namespace|true|false|NULL|nullptr|endl|cout|cin|printf|Node|LinkedList|Queue|CircularQueue|PriorityQueue|Stack|Box|Pair|Task|vector|deque|stack|queue|priority_queue|forward_list|greater|sizeof)\b|\b\d+(?:\.\d+)?\b)/g;
    let out = '';
    let last = 0;
    let m;
    while ((m = tokenRe.exec(raw)) !== null) {
      out += esc(raw.slice(last, m.index));
      const tok = m[0];
      let cls = 'tok-kw';
      if (tok.startsWith('//')) cls = 'tok-cm';
      else if (tok.startsWith('#')) cls = 'tok-pp';
      else if (tok.startsWith('"') || tok.startsWith("'")) cls = 'tok-str';
      else if (/^\d/.test(tok)) cls = 'tok-num';
      else if (/^(void|int|double|float|char|bool|short|long|string|struct|class|template|typename|Node|LinkedList|Queue|CircularQueue|PriorityQueue|Stack|Box|Pair|Task|vector|deque|stack|queue|priority_queue|forward_list|greater)$/.test(tok)) cls = 'tok-ty';
      else if (/^(NULL|nullptr|true|false)$/.test(tok)) cls = 'tok-lit';
      else if (/^(cout|cin|endl|printf)$/.test(tok)) cls = 'tok-io';
      out += `<span class="${cls}">${esc(tok)}</span>`;
      last = m.index + tok.length;
    }
    out += esc(raw.slice(last));
    return out || '&nbsp;';
  }

  function isMetaFiller(txt) {
    return /^(?:الكود الحرفي من السلايد|ده كود تعريف|السلايد دي في ملف الـ PDF عبارة عن صورة|صورة كود|سلايد فاصل|عنوان القسم)/.test(String(txt || '').trim());
  }

  function renderComplexity(cx) {
    if (!cx) return '';
    const chips = [];
    if (cx.time) chips.push(`<span class="ds-idea-cx-chip"><span>الوقت:</span><code dir="ltr">${esc(cx.time)}</code></span>`);
    if (cx.space) chips.push(`<span class="ds-idea-cx-chip"><span>الذاكرة:</span><code dir="ltr">${esc(cx.space)}</code></span>`);
    if (Array.isArray(cx.rows)) {
      cx.rows.slice(0, 6).forEach((r) => {
        if (r.op && r.time) {
          chips.push(`<span class="ds-idea-cx-chip"><span>${esc(r.op)}:</span><code dir="ltr">${esc(r.time)}</code></span>`);
        }
      });
    }
    return chips.length ? `<div class="ds-idea-complexity">${chips.join('')}</div>` : '';
  }

  function renderExamSpot(examSpot) {
    if (!examSpot || !Array.isArray(examSpot.items) || !examSpot.items.length) return '';
    const items = examSpot.items
      .map((it) => it.ar || it.en || '')
      .filter(Boolean)
      .slice(0, 2);
    if (!items.length) return '';
    return `
      <div class="ds-idea-exam">
        <span class="ds-idea-exam-tag">تنبيه امتحان (${esc(examSpot.tag || 'مهم')}):</span>
        <span>${items.map((m) => formatRichText(m)).join(' — ')}</span>
      </div>
    `;
  }

  function renderEasyGuide(guide) {
    if (!guide) return '';
    const title = guide.title || 'فكرة مبسطة لتثبيت المفهوم';
    const lead = guide.analogy || guide.text || '';
    const steps = Array.isArray(guide.steps) ? guide.steps : [];
    if (!lead && !steps.length) return '';
    return `
      <div class="ds-theory-guide">
        <div class="ds-theory-guide-head">
          <i data-lucide="sparkles" aria-hidden="true"></i>
          <span>${esc(title)}</span>
        </div>
        ${lead ? `<p>${formatRichText(lead)}</p>` : ''}
        ${steps.length ? `
          <ol class="ds-idea-steps">
            ${steps.map((st) => `<li>${formatRichText(typeof st === 'string' ? st : (st.ar || st.desc || st.title || ''))}</li>`).join('')}
          </ol>
        ` : ''}
      </div>
    `;
  }

  function renderMatrices(matrices) {
    if (!Array.isArray(matrices) || !matrices.length) return '';
    return matrices.map((mat) => {
      const parts = Array.isArray(mat.parts) ? mat.parts : [];
      if (!parts.length) return '';
      const gridsHtml = parts.map((part) => {
        const cols = Number(part.cols) || 2;
        const cells = Array.isArray(part.cells) ? part.cells : [];
        return `
          <div class="ds-theory-mat-part" dir="ltr">
            ${part.caption ? `<div class="ds-theory-mat-cap">${esc(part.caption)}</div>` : ''}
            <div class="ds-theory-mat-grid" style="grid-template-columns: repeat(${cols}, minmax(0, 1fr));">
              ${cells.map((c) => {
                const text = typeof c === 'object' ? (c.t || '') : String(c ?? '');
                const hl = typeof c === 'object' && c.hl ? ' is-hl' : '';
                return `<span class="ds-theory-mat-cell${hl}">${esc(text)}</span>`;
              }).join('')}
            </div>
          </div>
        `;
      }).join('');
      return `
        <div class="ds-theory-matrix">
          ${mat.label ? `<div class="ds-theory-mat-label">${esc(mat.label)}</div>` : ''}
          <div class="ds-theory-mat-row">${gridsHtml}</div>
          ${mat.note ? `<p class="ds-theory-mat-note">${formatRichText(mat.note)}</p>` : ''}
        </div>
      `;
    }).join('');
  }

  function renderStaticTraceTable(trace) {
    if (!trace || !Array.isArray(trace.cols) || !Array.isArray(trace.rows) || !trace.rows.length) return '';
    return `
      <div class="ds-codes-trace">
        <div class="ds-codes-trace-head">
          <span>${esc(trace.title || 'جدول التتبع خطوة بخطوة (Dry-Run Trace)')}</span>
        </div>
        <div class="ds-codes-trace-table-wrap">
          <table class="ds-codes-trace-table">
            <thead>
              <tr>${trace.cols.map((c) => `<th>${esc(c)}</th>`).join('')}</tr>
            </thead>
            <tbody>
              ${trace.rows.map((row) => `
                <tr>${row.map((cell) => `<td>${formatRichText(String(cell ?? ''))}</td>`).join('')}</tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  /* --------------------------------------------------------------------------
     Render a Pure Theory / Concept Block
     -------------------------------------------------------------------------- */
  function renderTheoryBlock(slide, secIdx) {
    const cleanExpl = (Array.isArray(slide.explanation) ? slide.explanation : []).filter((p) => !isMetaFiller(p));
    const points = Array.isArray(slide.points) ? slide.points : [];
    const notebook = Array.isArray(slide.notebook) ? slide.notebook : [];

    // Skip slides that literally have no substantive theory text
    if (!cleanExpl.length && !points.length && !slide.easyGuide && !slide.matrices) return '';

    const searchBlob = [
      slide.title, slide.enTitle,
      ...cleanExpl,
      ...points.map((p) => `${p.term || ''} ${p.desc || ''}`)
    ].join(' ').toLowerCase();

    return `
      <article class="ds-theory-card" id="ds-theory-${lecId}-${slide.num}" data-item-kind="theory" data-sec-idx="${secIdx}" data-search="${esc(searchBlob)}">
        <header class="ds-theory-head">
          <div class="ds-theory-head-right">
            <div class="ds-code-entry-badges">
              <span class="ds-code-badge is-theory">فكرة نظرية</span>
              <span class="ds-code-badge is-slide" lang="en">SLIDE ${pad2(slide.num)}</span>
            </div>
            <h4>${esc(slide.title || slide.enTitle || '')}</h4>
          </div>
          <a href="lesson.html?lecture=${lecId}&amp;slide=${slide.num}" class="ds-code-slide-link">
            <i data-lucide="presentation" aria-hidden="true"></i>
            <span>السلايد</span>
          </a>
        </header>

        <div class="ds-theory-body">
          ${cleanExpl.length ? `
            <div class="ds-theory-prose">
              ${cleanExpl.map((p) => `<p>${formatRichText(p)}</p>`).join('')}
            </div>
          ` : ''}

          ${points.length ? `
            <ul class="ds-theory-points">
              ${points.map((pt) => `
                <li>
                  <span class="ds-theory-pt-term">${esc(pt.term || '')}</span>
                  <span class="ds-theory-pt-desc">${formatRichText(pt.desc || '')}</span>
                </li>
              `).join('')}
            </ul>
          ` : ''}

          ${renderEasyGuide(slide.easyGuide)}
          ${renderMatrices(slide.matrices)}
          ${renderComplexity(slide.complexity)}
          ${renderExamSpot(slide.examSpot)}

          ${notebook.length && !cleanExpl.length ? `
            <div class="ds-theory-takeaway">
              <strong>الخلاصة:</strong>
              ${notebook.map((n) => formatRichText(n)).join(' · ')}
            </div>
          ` : ''}
        </div>
      </article>
    `;
  }

  /* --------------------------------------------------------------------------
     Render a Code Application Block (Paired Directly Under Its Idea)
     -------------------------------------------------------------------------- */
  function renderCodeBlock(slide, blk, blockIdx, codeSeqNum, secIdx) {
    const codeStr = typeof blk === 'string' ? blk : String(blk.code || '');
    if (!codeStr.trim()) return '';
    const lang = (typeof blk === 'object' && blk.lang) ? blk.lang : 'C++';
    const label = (typeof blk === 'object' && blk.label) ? blk.label : slide.title;
    const note = (typeof blk === 'object' && blk.note) ? blk.note : '';
    const output = (typeof blk === 'object' && blk.output) ? String(blk.output) : '';
    const trace = (typeof blk === 'object' && blk.trace && Array.isArray(blk.trace.rows)) ? blk.trace : null;
    const explainedLines = (typeof blk === 'object' && Array.isArray(blk.lines) && blk.lines.length) ? blk.lines : [];
    const uid = `ds-code-${lecId}-${slide.num}-${blockIdx}`;

    const deepIdea = (window.DS_CODE_DIAGRAMS && typeof window.DS_CODE_DIAGRAMS.ideaForSlide === 'function')
      ? window.DS_CODE_DIAGRAMS.ideaForSlide(lecId, slide.num)
      : null;
    const diagramHtml = (window.DS_CODE_DIAGRAMS && typeof window.DS_CODE_DIAGRAMS.diagramForSlide === 'function')
      ? window.DS_CODE_DIAGRAMS.diagramForSlide(lecId, slide.num, blockIdx)
      : '';

    const cleanSlideExpl = (Array.isArray(slide.explanation) ? slide.explanation : []).filter((p) => !isMetaFiller(p));
    const points = Array.isArray(slide.points) ? slide.points : [];
    const ideaParts = [];

    if (deepIdea && deepIdea.summary) {
      ideaParts.push(`<p class="ds-idea-lead">${formatRichText(deepIdea.summary)}</p>`);
    }
    if (cleanSlideExpl.length) {
      const toShow = deepIdea ? cleanSlideExpl.slice(0, 2) : cleanSlideExpl;
      ideaParts.push(toShow.map((p) => `<p>${formatRichText(p)}</p>`).join(''));
    }
    if (!ideaParts.length) {
      ideaParts.push(`<p class="ds-idea-lead">التطبيق العملي بـ C++ على فكرة: <strong>${esc(slide.title || label)}</strong>.</p>`);
    }

    if (deepIdea && Array.isArray(deepIdea.steps) && deepIdea.steps.length) {
      ideaParts.push(`
        <div class="ds-idea-steps-wrap">
          <div class="ds-idea-subhead">خطوات الفكرة قبل كتابة الكود:</div>
          <ol class="ds-idea-steps">
            ${deepIdea.steps.map((st) => `<li>${formatRichText(st)}</li>`).join('')}
          </ol>
        </div>
      `);
    } else if (points.length) {
      ideaParts.push(`
        <div class="ds-idea-steps-wrap">
          <div class="ds-idea-subhead">نقاط مهمة في هذا التطبيق:</div>
          <ul class="ds-idea-points">
            ${points.slice(0, 4).map((pt) => `<li><strong>${esc(pt.term || '')}:</strong> ${formatRichText(pt.desc || '')}</li>`).join('')}
          </ul>
        </div>
      `);
    } else if (slide.easyGuide && Array.isArray(slide.easyGuide.steps) && slide.easyGuide.steps.length) {
      ideaParts.push(`
        <div class="ds-idea-steps-wrap">
          <div class="ds-idea-subhead">${esc(slide.easyGuide.title || 'خطوات الفكرة:')}</div>
          <ol class="ds-idea-steps">
            ${slide.easyGuide.steps.map((st) => `<li>${formatRichText(typeof st === 'string' ? st : (st.ar || st.desc || st.title || ''))}</li>`).join('')}
          </ol>
        </div>
      `);
    }

    const rawLines = codeStr.split('\n');
    const codeLinesHtml = rawLines.map((ln, rIdx) => `<span class="ds-cl is-static"><span class="ds-cl-num" aria-hidden="true">${rIdx + 1}</span><span class="ds-cl-txt">${highlightCppLine(ln)}</span></span>`).join('');

    const explainedListHtml = explainedLines.length
      ? explainedLines.map((ln, eIdx) => `
          <li class="ds-lbl-item is-static">
            <span class="ds-lbl-idx" aria-hidden="true">${pad2(eIdx + 1)}</span>
            <div class="ds-lbl-content">
              <code class="ds-lbl-code" lang="en" dir="ltr">${highlightCppLine(String(ln.code || ''))}</code>
              <p class="ds-lbl-desc">${formatRichText(ln.desc || '')}</p>
            </div>
          </li>
        `).join('')
      : `<li class="ds-lbl-item is-static"><span class="ds-lbl-idx">01</span><div class="ds-lbl-content"><p class="ds-lbl-desc">راجع شرح الفكرة أعلاه لفهم خطوات الكود.</p></div></li>`;

    const searchBlob = `${label} ${slide.title || ''} ${slide.enTitle || ''} ${codeStr}`.toLowerCase();

    return `
      <article class="ds-code-entry" id="${uid}" data-item-kind="code" data-sec-idx="${secIdx}" data-search="${esc(searchBlob)}">
        <header class="ds-code-entry-head">
          <div class="ds-code-entry-head-right">
            <span class="ds-code-entry-num" aria-hidden="true">${pad2(codeSeqNum)}</span>
            <div class="ds-code-entry-titles">
              <div class="ds-code-entry-badges">
                <span class="ds-code-badge is-code-tag">كود تطبيقي</span>
                <span class="ds-code-badge is-slide" lang="en">SLIDE ${pad2(slide.num)}</span>
                <span class="ds-code-badge" lang="en">${esc(lang)}</span>
              </div>
              <h4>${esc(label)}</h4>
              ${slide.title && slide.title !== label ? `<p class="ds-code-entry-sub">${esc(slide.title)}</p>` : ''}
            </div>
          </div>
          <div class="ds-code-entry-actions">
            <a href="lesson.html?lecture=${lecId}&amp;slide=${slide.num}" class="ds-code-slide-link">
              <i data-lucide="presentation" aria-hidden="true"></i>
              <span>السلايد</span>
            </a>
          </div>
        </header>

        <div class="ds-code-entry-body">
          <!-- 1. Idea Before Code -->
          <section class="ds-stage" aria-label="فكرة الكود">
            <div class="ds-stage-head">
              <div class="ds-stage-label">
                <span class="ds-stage-step-pill" aria-hidden="true">1</span>
                <i data-lucide="lightbulb" aria-hidden="true"></i>
                <span>فكرة الكود قبل السطور</span>
              </div>
            </div>
            <div class="ds-idea-box">
              ${ideaParts.join('')}
              ${note ? `<div class="ds-idea-note"><strong>ملاحظة مهمة:</strong> ${formatRichText(note)}</div>` : ''}
              ${renderExamSpot(slide.examSpot)}
              ${renderComplexity(slide.complexity)}
            </div>
          </section>

          <!-- Static Diagram (Trees / Graphs / BST) -->
          ${diagramHtml ? `<section class="ds-stage" aria-label="الرسم التوضيحي">${diagramHtml}</section>` : ''}

          <!-- 2. Full C++ Code + Clean Line-by-Line Walkthrough -->
          <section class="ds-stage" aria-label="الكود والشرح سطر بسطر">
            <div class="ds-stage-head">
              <div class="ds-stage-label">
                <span class="ds-stage-step-pill" aria-hidden="true">2</span>
                <i data-lucide="code-2" aria-hidden="true"></i>
                <span>الكود الكامل والشرح سطر بسطر</span>
              </div>
            </div>

            <div class="ds-code-card ds-codes-ide">
              <div class="ds-code-head">
                <div class="ds-code-head-right">
                  <span class="ds-ide-dots" aria-hidden="true"><i></i><i></i><i></i></span>
                  <span class="ds-code-lang" lang="en">${esc(lang)}</span>
                  <span class="ds-ide-title">${esc(label)}</span>
                </div>
                <button type="button" class="ds-copy-code-btn" data-copy-code="${uid}">
                  <i data-lucide="copy" aria-hidden="true"></i>
                  <span>نسخ الكود</span>
                </button>
              </div>
              <pre class="ds-code-pre" id="pre-${uid}" lang="en" dir="ltr"><code>${codeLinesHtml}</code></pre>
            </div>

            <div class="ds-lbl-box">
              <div class="ds-lbl-head">
                <span>شرح الكود سطر بسطر (${explainedLines.length} ${explainedLines.length <= 10 ? 'أسطر' : 'سطر'})</span>
              </div>
              <ol class="ds-lbl-list">
                ${explainedListHtml}
              </ol>
            </div>

            ${renderStaticTraceTable(trace)}

            ${output ? `
              <div class="ds-codes-output">
                <div class="ds-codes-output-head">
                  <i data-lucide="terminal" aria-hidden="true"></i>
                  <span>مخرجات التنفيذ (Output)</span>
                </div>
                <pre lang="en" dir="ltr">${esc(output)}</pre>
              </div>
            ` : ''}
          </section>
        </div>
      </article>
    `;
  }

  function setupTopbarControls() {
    applyFontScale();
    const decBtn = document.getElementById('ds-codes-font-dec');
    const incBtn = document.getElementById('ds-codes-font-inc');
    if (decBtn) decBtn.addEventListener('click', () => { fontScale = Math.max(0.84, +(fontScale - 0.08).toFixed(2)); applyFontScale(); });
    if (incBtn) incBtn.addEventListener('click', () => { fontScale = Math.min(1.36, +(fontScale + 0.08).toFixed(2)); applyFontScale(); });

    const printBtn = document.getElementById('ds-codes-print');
    if (printBtn) printBtn.addEventListener('click', () => window.print());

    function syncThemeButtons() {
      const active = document.documentElement.getAttribute('data-theme') || 'dark';
      document.querySelectorAll('[data-theme-btn]').forEach((btn) => {
        btn.classList.toggle('is-active', btn.dataset.themeBtn === active);
      });
    }
    syncThemeButtons();
    document.querySelectorAll('[data-theme-btn]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const next = btn.dataset.themeBtn;
        if (window.PortalTheme && typeof window.PortalTheme.setTheme === 'function') window.PortalTheme.setTheme(next);
        else if (window.PortalTheme && typeof window.PortalTheme.set === 'function') window.PortalTheme.set(next);
        else {
          document.documentElement.setAttribute('data-theme', next);
          document.documentElement.classList.toggle('dark', next === 'dark');
          storage.setItem('theme', next);
        }
        syncThemeButtons();
      });
    });

    window.addEventListener('scroll', () => {
      const doc = document.documentElement;
      const max = Math.max(1, doc.scrollHeight - window.innerHeight);
      const pct = Math.min(100, Math.max(0, Math.round((window.scrollY / max) * 100)));
      const bar = document.getElementById('ds-codes-progress');
      if (bar) bar.style.width = pct + '%';
    }, { passive: true });
  }

  function startChapterGuide() {
    const registry = window.DS_SLIDE_LESSONS || {};
    const lesson = registry[lecId];
    const meta = LECTURE_META[lecId] || { short: `شابتر ${lecId}`, full: `الشابتر ${lecId}` };

    if (!lesson || !Array.isArray(lesson.slides)) {
      const mount = document.getElementById('ds-codes-mount');
      if (mount) {
        mount.innerHTML = '<div class="ds-codes-empty"><h3>تعذّر تحميل محتوى الشابتر</h3><p>ارجع لصفحة المادة وجرّب مرة أخرى.</p></div>';
      }
      return;
    }

    document.title = `شرح وأكواد ${meta.short} | Data Structures — Kernal`;
    const pill = document.getElementById('ds-codes-pill');
    if (pill) pill.textContent = `CS213 · CH ${pad2(lecId)} · GUIDE`;
    const topTitle = document.getElementById('ds-codes-topbar-title');
    if (topTitle) topTitle.textContent = meta.full;

    // 1. Chapter switcher tabs
    const tabsEl = document.getElementById('ds-codes-lec-tabs');
    if (tabsEl) {
      tabsEl.innerHTML = VALID_LECTURES.map((id) => `
        <a href="codes.html?lecture=${id}" class="ds-codes-lec-tab${id === lecId ? ' is-active' : ''}" ${id === lecId ? 'aria-current="page"' : ''}>
          <span class="ds-codes-lec-tab-code" lang="en">CH${id}</span>
          <span>${esc(LECTURE_META[id].short)}</span>
        </a>
      `).join('');
    }

    // 2. Build sequential chapter sections from CHAPTER_SECTIONS + lesson.slides
    const rawSections = (window.DS_CODE_DIAGRAMS && typeof window.DS_CODE_DIAGRAMS.sectionsForLecture === 'function')
      ? window.DS_CODE_DIAGRAMS.sectionsForLecture(lecId)
      : [];
    const sectionsSpec = rawSections.length
      ? rawSections
      : [{ title: meta.full, intro: '', start: 1, end: lesson.slides.length }];

    const shouldSkip = (num) => Boolean(
      window.DS_CODE_DIAGRAMS && typeof window.DS_CODE_DIAGRAMS.shouldSkipSlide === 'function'
      && window.DS_CODE_DIAGRAMS.shouldSkipSlide(lecId, num)
    );

    const slideByNum = new Map();
    lesson.slides.forEach((s) => slideByNum.set(Number(s.num), s));

    let totalTheoryCount = 0;
    let totalCodeCount = 0;

    const builtSections = sectionsSpec.map((spec, secIdx) => {
      const blocksHtml = [];
      let secTheory = 0;
      let secCodes = 0;

      for (let num = spec.start; num <= spec.end; num += 1) {
        const slide = slideByNum.get(num);
        if (!slide || shouldSkip(num)) continue;

        if (slide.code) {
          const blocks = Array.isArray(slide.code) ? slide.code : [slide.code];
          blocks.forEach((blk, bIdx) => {
            totalCodeCount += 1;
            secCodes += 1;
            const html = renderCodeBlock(slide, blk, bIdx, totalCodeCount, secIdx);
            if (html) blocksHtml.push(html);
          });
        } else {
          const html = renderTheoryBlock(slide, secIdx);
          if (html) {
            totalTheoryCount += 1;
            secTheory += 1;
            blocksHtml.push(html);
          }
        }
      }

      return {
        id: `ds-sec-${lecId}-${secIdx + 1}`,
        idx: secIdx,
        title: spec.title,
        intro: spec.intro,
        secTheory,
        secCodes,
        blocksHtml
      };
    }).filter((s) => s.blocksHtml.length > 0);

    // 3. Hero Card
    const heroEl = document.getElementById('ds-codes-hero');
    if (heroEl) {
      heroEl.innerHTML = `
        <section class="ds-codes-hero">
          <div class="ds-codes-hero-top">
            <div>
              <span class="ds-codes-kicker">
                <i data-lucide="book-open" aria-hidden="true"></i>
                <span>الشرح التسلسلي الكامل للشابتر ${lecId} · النظري ← الأفكار ← الكود سطر بسطر</span>
              </span>
              <h2>${esc(meta.full)}</h2>
              <p class="ds-codes-hero-sub">
                شرح كامل ومرتب لكل الشابتر بالتسلسل بدون أي تشتيت: بنبدأ بتقسيم النظري وشرح المفاهيم والرسومات، وكل فكرة عملية بعدها مباشرةً كودها الكامل بـ C++ مشروحاً سطر بسطر.
              </p>
            </div>
          </div>
          <div class="ds-codes-stats">
            <div class="ds-codes-stat"><strong>${builtSections.length}</strong><span>أقسام تسلسلية مرتبة</span></div>
            <div class="ds-codes-stat"><strong>${totalTheoryCount}</strong><span>فكرة وشرح نظري</span></div>
            <div class="ds-codes-stat"><strong>${totalCodeCount}</strong><span>كود C++ مشروح سطر بسطر</span></div>
          </div>
          <div class="ds-codes-hero-actions">
            <a href="lesson.html?lecture=${lecId}" class="ds-codes-hero-link is-primary">
              <i data-lucide="columns-2" aria-hidden="true"></i>
              <span>افتح عرض السلايدات (سلايد بسلايد)</span>
            </a>
            <a href="quiz.html?chapter=${lecId}" class="ds-codes-hero-link">
              <i data-lucide="check-circle-2" aria-hidden="true"></i>
              <span>حل كويز الشابتر ${lecId}</span>
            </a>
          </div>
        </section>
      `;
    }

    // 4. Search & Simple Content-Type Filter Toolbar (All / Theory / Codes)
    const toolbarEl = document.getElementById('ds-codes-toolbar');
    if (toolbarEl) {
      toolbarEl.innerHTML = `
        <div class="ds-codes-toolbar">
          <div class="ds-codes-search-wrap">
            <i data-lucide="search" aria-hidden="true"></i>
            <input type="search" id="ds-codes-search-input" class="ds-codes-search" placeholder="ابحث عن أي فكرة نظرية أو مصطلح أو دالة (مثل: ADT, Node, push, Binary Search)..." aria-label="بحث في الشابتر">
          </div>
          <div class="ds-codes-filters" role="group" aria-label="تصفية العرض">
            <button type="button" class="ds-codes-filter-btn is-active" data-guide-filter="all">
              <span>الشابتر كامل (${totalTheoryCount + totalCodeCount})</span>
            </button>
            <button type="button" class="ds-codes-filter-btn" data-guide-filter="theory">
              <i data-lucide="book-open" aria-hidden="true"></i>
              <span>النظري والأفكار (${totalTheoryCount})</span>
            </button>
            <button type="button" class="ds-codes-filter-btn" data-guide-filter="code">
              <i data-lucide="code-2" aria-hidden="true"></i>
              <span>الأكواد فقط (${totalCodeCount})</span>
            </button>
          </div>
        </div>
      `;
    }

    // 5. Sequential Section Roadmap (TOC)
    const tocEl = document.getElementById('ds-codes-toc');
    if (tocEl && builtSections.length > 1) {
      tocEl.innerHTML = `
        <nav class="ds-codes-toc" aria-label="خريطة أقسام الشابتر بالترتيب">
          <div class="ds-codes-toc-title">
            <span>خريطة الشابتر بالترتيب (${builtSections.length} أقسام)</span>
            <span class="ds-lbl-head-hint">اضغط على أي قسم للانتقال المباشر إليه</span>
          </div>
          <div class="ds-chap-toc-list">
            ${builtSections.map((sec, i) => `
              <a href="#${sec.id}" class="ds-chap-toc-row">
                <span class="ds-chap-toc-num">${pad2(i + 1)}</span>
                <span class="ds-chap-toc-name">${esc(sec.title)}</span>
                <span class="ds-chap-toc-meta">
                  ${sec.secTheory ? `<span class="ds-toc-chip is-theory">${sec.secTheory} نظري</span>` : ''}
                  ${sec.secCodes ? `<span class="ds-toc-chip is-code">${sec.secCodes} كود</span>` : ''}
                </span>
              </a>
            `).join('')}
          </div>
        </nav>
      `;
    }

    // 6. Render All Sequential Sections
    const mountEl = document.getElementById('ds-codes-mount');
    if (mountEl) {
      mountEl.innerHTML = builtSections.map((sec, i) => `
        <section class="ds-chap-section" id="${sec.id}" data-sec-wrap="${i}">
          <header class="ds-chap-sec-head">
            <div class="ds-chap-sec-head-top">
              <span class="ds-chap-sec-num">القسم ${pad2(i + 1)}</span>
              <div class="ds-chap-sec-counts">
                ${sec.secTheory ? `<span class="ds-toc-chip is-theory">${sec.secTheory} فكرة نظرية</span>` : ''}
                ${sec.secCodes ? `<span class="ds-toc-chip is-code">${sec.secCodes} كود تطبيقي</span>` : ''}
              </div>
            </div>
            <h3>${esc(sec.title)}</h3>
            ${sec.intro ? `<p class="ds-chap-sec-intro">${formatRichText(sec.intro)}</p>` : ''}
          </header>
          <div class="ds-chap-sec-flow">
            ${sec.blocksHtml.join('')}
          </div>
        </section>
      `).join('');
    }

    // 7. Prev / Next Chapter Footer
    const footerEl = document.getElementById('ds-codes-footer-nav');
    const idx = VALID_LECTURES.indexOf(lecId);
    const prevId = idx > 0 ? VALID_LECTURES[idx - 1] : null;
    const nextId = idx < VALID_LECTURES.length - 1 ? VALID_LECTURES[idx + 1] : null;
    if (footerEl) {
      footerEl.hidden = false;
      footerEl.innerHTML = `
        ${prevId ? `<a href="codes.html?lecture=${prevId}" class="ds-codes-hero-link"><i data-lucide="chevron-right" aria-hidden="true"></i><span>السابق: شابتر ${prevId} (${esc(LECTURE_META[prevId].short)})</span></a>` : '<span></span>'}
        ${nextId ? `<a href="codes.html?lecture=${nextId}" class="ds-codes-hero-link is-primary"><span>التالي: شابتر ${nextId} (${esc(LECTURE_META[nextId].short)})</span><i data-lucide="chevron-left" aria-hidden="true"></i></a>` : '<span></span>'}
      `;
    }

    // 8. Copy Code button only (zero interactive walkthrough/trace steppers!)
    if (mountEl) {
      mountEl.addEventListener('click', (e) => {
        const copyBtn = e.target.closest('[data-copy-code]');
        if (!copyBtn) return;
        const uid = copyBtn.dataset.copyCode;
        const pre = document.getElementById(`pre-${uid}`);
        if (!pre) return;
        const rawText = Array.from(pre.querySelectorAll('.ds-cl-txt')).map((el) => el.textContent || '').join('\n');
        navigator.clipboard?.writeText(rawText).then(() => {
          const span = copyBtn.querySelector('span');
          if (span) {
            const prev = span.textContent;
            span.textContent = 'تم النسخ ✓';
            setTimeout(() => { span.textContent = prev; }, 1200);
          }
        }).catch(() => {});
      });
    }

    // 9. Clean Search & View Filter
    let activeFilter = 'all';
    function applyFilterAndSearch() {
      if (!mountEl) return;
      const input = document.getElementById('ds-codes-search-input');
      const query = String(input?.value || '').trim().toLowerCase();
      let visibleTotal = 0;

      mountEl.querySelectorAll('.ds-chap-section').forEach((secEl) => {
        let secVisible = 0;
        secEl.querySelectorAll('[data-item-kind]').forEach((card) => {
          const matchKind = activeFilter === 'all' || card.dataset.itemKind === activeFilter;
          const matchQuery = !query || (card.dataset.search || '').includes(query);
          const show = matchKind && matchQuery;
          card.hidden = !show;
          if (show) {
            secVisible += 1;
            visibleTotal += 1;
          }
        });
        secEl.hidden = secVisible === 0;
      });

      let emptyEl = document.getElementById('ds-codes-no-match');
      if (visibleTotal === 0) {
        if (!emptyEl) {
          emptyEl = document.createElement('div');
          emptyEl.id = 'ds-codes-no-match';
          emptyEl.className = 'ds-codes-empty';
          emptyEl.innerHTML = '<h3>لا توجد نتائج مطابقة للبحث</h3><p>جرّب كلمة بحث أخرى أو اختر «الشابتر كامل».</p>';
          mountEl.appendChild(emptyEl);
        }
      } else if (emptyEl) {
        emptyEl.remove();
      }
    }

    const searchInput = document.getElementById('ds-codes-search-input');
    if (searchInput) searchInput.addEventListener('input', applyFilterAndSearch);

    document.querySelectorAll('[data-guide-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeFilter = btn.dataset.guideFilter || 'all';
        document.querySelectorAll('[data-guide-filter]').forEach((b) => {
          b.classList.toggle('is-active', b === btn);
        });
        applyFilterAndSearch();
      });
    });

    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  }

  function loadLectureScript(id) {
    return new Promise((resolve, reject) => {
      if (window.DS_SLIDE_LESSONS && window.DS_SLIDE_LESSONS[id]) {
        resolve();
        return;
      }
      const script = document.createElement('script');
      script.src = `data/lec-${id}.js`;
      script.onload = resolve;
      script.onerror = reject;
      document.body.appendChild(script);
    });
  }

  setupTopbarControls();
  loadLectureScript(lecId)
    .then(startChapterGuide)
    .catch(() => {
      const mount = document.getElementById('ds-codes-mount');
      if (mount) {
        mount.innerHTML = '<div class="ds-codes-empty"><h3>تعذّر تحميل ملف الشابتر</h3><p>تحقق من الاتصال وأعد المحاولة.</p></div>';
      }
    });
})();
