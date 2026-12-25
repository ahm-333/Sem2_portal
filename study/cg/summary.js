/* ============================================================================
   Kernal Unified Ruled 3-Ink Student Notebook Summaries (CS222)
   - Single clean Ruled Notebook view (no duplicate modes, no cluttered top grid)
   - Left English lead-in terms before ":" highlighted automatically
   - Every single English bullet paired 1-to-1 with its Egyptian-Arabic note right underneath
   - Larger, super-comfortable typography with Red, Blue, and Black ink + Highlighter
   ============================================================================ */
(function () {
  'use strict';

  const registry = window.CG_SUMMARIES || {};
  const order = Array.isArray(window.CG_SUMMARY_ORDER)
    ? window.CG_SUMMARY_ORDER
    : Object.keys(registry);

  const FONT_KEY = 'sem2_cg_slide_font_scale';
  const PAPER_KEY = 'sem2_cg_hw_paper_tone';
  const storage = (window.PortalStorage && typeof window.PortalStorage.getItem === 'function')
    ? window.PortalStorage
    : {
        getItem(k) { try { return localStorage.getItem(k); } catch (_) { return null; } },
        setItem(k, v) { try { localStorage.setItem(k, String(v)); } catch (_) {} }
      };

  const params = new URLSearchParams(window.location.search);
  const reqLec = String(params.get('lecture') || order[0] || '1');

  function defaultPaperTone() {
    const saved = storage.getItem(PAPER_KEY);
    if (saved === 'warm-paper' || saved === 'dark-paper') return saved;
    const theme = document.documentElement.getAttribute('data-theme') || 'dark';
    return theme === 'dark' ? 'dark-paper' : 'warm-paper';
  }

  const state = {
    lecId: registry[reqLec] ? reqLec : (order[0] || '1'),
    paperTone: defaultPaperTone(),
    section: 'all',
    recallMode: false,
    fontScale: Number(storage.getItem(FONT_KEY)) || 1
  };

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
      const isMath = /[=+^²³≤≥<>·/]|_[0-9a-zA-Z]|\([^)]*,[^)]*\)/.test(token);
      const cls = isMath ? 'cg-sum-math-tok' : 'cg-sum-en-tok';
      out += `<span class="${cls}" lang="en" dir="ltr">${esc(token)}</span>${esc(suffix)}`;
      last = start + match[0].length;
    }

    out += esc(plain.slice(last));
    return out;
  }

  function formatCodeAndLatin(segment) {
    const parts = segment.split(/`([^`]+)`/);
    return parts.map((part, idx) => {
      if (idx % 2 === 1) {
        return `<span class="cg-sum-math-tok" lang="en" dir="ltr">${esc(part)}</span>`;
      }
      return isolateLatinSegment(part);
    }).join('');
  }

  function formatRichText(value) {
    const str = String(value ?? '');
    if (!str) return '';
    const boldParts = str.split(/\*\*([^*]+)\*\*/);
    return boldParts.map((part, idx) => {
      if (idx % 2 === 1) return `<mark class="cg-sum-hl">${formatCodeAndLatin(part)}</mark>`;
      return formatCodeAndLatin(part);
    }).join('');
  }

  /* Highlight left-hand lead-in label before ":" on English lines (e.g. "Stroke Text (Vector / PostScript):") */
  function formatEnLeadLine(line) {
    const str = String(line ?? '').trim();
    const colonIdx = str.indexOf(':');
    if (colonIdx > 1 && colonIdx <= 64) {
      const lead = str.slice(0, colonIdx + 1);
      const rest = str.slice(colonIdx + 1);
      return `<mark class="cg-hw-lead-hl">${esc(lead)}</mark>${esc(rest)}`;
    }
    return esc(str);
  }

  function toLines(val) {
    if (Array.isArray(val)) return val.filter(Boolean);
    return String(val ?? '').split(/\n+/).map(s => s.trim()).filter(Boolean);
  }

  function renderCell(cell) {
    if (Array.isArray(cell)) {
      return `<div class="cg-sum-cell-stack">${cell.map(line => `<div>${formatRichText(line)}</div>`).join('')}</div>`;
    }
    return formatRichText(cell);
  }

  function refreshIcons() {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  }

  function applyFontScale() {
    const clamped = Math.max(0.88, Math.min(1.24, Number(state.fontScale) || 1));
    state.fontScale = clamped;
    const main = document.getElementById('cg-summary-main');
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
    state.paperTone = theme === 'dark' ? 'dark-paper' : 'warm-paper';
    storage.setItem(PAPER_KEY, state.paperTone);
    syncThemeButtons();
    render();
  }

  function updateScrollProgress() {
    const fill = document.getElementById('cg-sum-progress');
    if (!fill) return;
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const pct = Math.max(0, Math.min(100, Math.round((window.scrollY / max) * 100)));
    fill.style.width = `${pct}%`;
  }

  /* ---- Compact Clean Section Filters Only (Zero Cluttered Chapter Grid!) ---- */
  function renderFilterStrip(sum) {
    const hasComps = Array.isArray(sum.comparisons) && sum.comparisons.length > 0;
    const filters = [
      { id: 'all', label: 'الكل', icon: 'layers' },
      { id: 'concepts', label: 'التعريفات والنقط', icon: 'book-open' },
      ...(hasComps ? [{ id: 'comparisons', label: 'المقارنات', icon: 'columns-2' }] : []),
      { id: 'formulas', label: 'القوانين', icon: 'calculator' },
      { id: 'traps', label: 'الأفخاخ', icon: 'alert-triangle' },
      { id: 'exam', label: 'أسئلة الامتحان', icon: 'check-circle-2' }
    ];
    const isDarkPaper = state.paperTone === 'dark-paper';

    return `
      <div class="cg-hw-top-strip">
        <div class="cg-sum-filter-bar" role="tablist" aria-label="تصفية أقسام الملخص">
          ${filters.map(f => `
            <button type="button" role="tab" class="cg-sum-filter-btn ${state.section === f.id ? 'is-active' : ''}" data-sum-filter="${f.id}" aria-selected="${state.section === f.id}">
              <i data-lucide="${f.icon}" aria-hidden="true"></i>
              <span>${f.label}</span>
            </button>
          `).join('')}
        </div>
        <button type="button" class="cg-hw-paper-toggle" id="cg-hw-paper-btn" aria-pressed="${isDarkPaper}">
          <i data-lucide="${isDarkPaper ? 'sun' : 'moon'}" aria-hidden="true"></i>
          <span>${isDarkPaper ? 'ورقة كشكول فاتحة' : 'ورقة ليلية مريحة'}</span>
        </button>
      </div>
    `;
  }

  function renderPairedLines(enList, arList) {
    const count = Math.max(enList.length, arList.length);
    const rows = [];
    for (let i = 0; i < count; i++) {
      const en = enList[i] || '';
      const ar = arList[i] || '';
      rows.push(`
        <div class="cg-hw-pair">
          ${en ? `<p class="cg-hw-ink-black" lang="en" dir="ltr"><span class="cg-hw-bullet">•</span> ${formatEnLeadLine(en)}</p>` : ''}
          ${ar ? `<p class="cg-hw-ink-blue" dir="rtl"><span class="cg-hw-arrow">←</span> ${formatRichText(ar)}</p>` : ''}
        </div>
      `);
    }
    return rows.join('');
  }

  const EXAM_STATUS_MAP = {
    '1. Computer Graphics vs Image Processing': { hit: false, label: 'أساسي للفهم (لم يأتِ نصاً)' },
    '2. The 4 Application Areas of Computer Graphics': { hit: true, label: '✓ جاءت في امتحان · ميدتيرم 2025 AI (Q17)' },
    '3. Design Problems: Overdetermined vs Underdetermined': { hit: true, label: '✓ جاءت في امتحان · فاينل 2023 و 2024' },
    '4. WIMP Model & The 5 Types of GUI Icons': { hit: true, label: '✓ جاءت في امتحان · ميدتيرم 2021 و 2023' },
    '5. Graphics System Elements (CPU, GPU & Frame Buffer)': { hit: true, label: '✓ جاءت في 12/12 امتحان · فاينل 2026 وميدتيرم 2025' },
    '6. Output Devices (CRT) & Input Devices': { hit: true, label: '✓ جاءت في امتحان · ميدتيرم 2025 العام (Q17)' },
    '7. Image Formation, Light & Visible Spectrum': { hit: true, label: '✓ جاءت في امتحان · فاينل 2026 (Q1.16) وفاينل 2024' },
    '8. Pinhole Camera & The 4 Camera Specifications': { hit: true, label: '✓ جاءت في امتحان · فاينل 2023' },
    '9. Human Visual System (Rods vs Cones)': { hit: true, label: '✓ جاءت في امتحان · فاينل 2023 و 2024' },
    '10. Synthetic Camera Model & 3D Graphics API': { hit: true, label: '✓ جاءت في امتحان · ميدتيرم 2025 AI (Q10)' },
    '1. Graphics System as a Black Box': { hit: false, label: 'أساسي للفهم (لم يأتِ نصاً)' },
    '2. The 7 Groups of Graphics Functions': { hit: true, label: '✓ جاءت في 12/12 امتحان · فاينل 2026 وميدتيرم 2025' },
    '3. Geometric Primitives vs Raster Primitives': { hit: true, label: '✓ جاءت في امتحان · فاينل 2026 (Q2.1) وميدتيرم 2025' },
    '4. Polygons: Display Modes & Validity Rules': { hit: true, label: '✓ جاءت في 11/12 امتحان · فاينل 2026 وميدتيرم 2025' },
    '5. Triangulation & Recursive Triangulation': { hit: true, label: '✓ جاءت في امتحان · فاينل 2026 (Q1.1) وفاينل 2024' },
    '6. Text Representations: Stroke vs Raster Text': { hit: true, label: '✓ جاءت في امتحان · ميدتيرم 2025 العام (Q18)' },
    '7. Curved Objects & Attributes': { hit: true, label: '✓ جاءت في امتحان · فاينل 2026 (Q2.10)' },
    '8. Additive Color (RGB) vs Subtractive Color (CMY / CMYK)': { hit: true, label: '✓ جاءت في 10/12 امتحان · فاينل 2026 وميدتيرم 2025' },
    '9. Alpha Channel (Opacity vs Transparency)': { hit: true, label: '✓ جاءت في امتحان · ميدتيرم 2025 العام (Q6)' },
    '1. Output Primitives & Scan Conversion': { hit: true, label: '✓ جاءت في امتحان · ميدتيرم 2025 AI (Q1) وفاينل 2026' },
    '2. Stair-Step Effect (Jaggies) & Antialiasing': { hit: true, label: '✓ جاءت في امتحان · ميدتيرم 2025 العام (Q15)' },
    '3. Why Bresenham Is Superior to DDA': { hit: true, label: '✓ جاءت في امتحان · فاينل 2026 (Q1.8) وميدتيرم 2025' },
    '4. Decision Parameter Derivation (d1, d2 & p_k)': { hit: true, label: '✓ جاءت في امتحان · فاينل 2026 (Q1.5 & Q3.2)' },
    '5. Steep Slope Case (|m| > 1) & Swapped Endpoints': { hit: true, label: '✓ جاءت في امتحان · ميدتيرم 2025 AI (Q8)' },
    '1. Circle Equations (Cartesian & Polar) & Their Drawbacks': { hit: true, label: '✓ جاءت في امتحان · ميدتيرم 2025 AI (Q13)' },
    '2. Eight-Way (Octant) Symmetry': { hit: true, label: '✓ جاءت في 11/12 امتحان · فاينل 2026 وميدتيرم 2025' },
    '3. Circle Decision Function f_circle(x, y)': { hit: true, label: '✓ جاءت في امتحان · ميدتيرم 2025 AI (مسألة r=10)' },
    '4. Incremental 2x & 2y Columns + Shifted Center': { hit: true, label: '✓ جاءت في امتحان · ميدتيرم 2024 و 2025' },
    '1. Homogeneous Coordinates (لماذا 3×3 في 2D؟)': { hit: true, label: '✓ جاءت في امتحان · فاينل 2026 (Q1.3, Q1.11, Q2.6)' },
    '2. Rigid-Body Transformations': { hit: true, label: '✓ جاءت في امتحان · فاينل 2026 (Q2.7)' },
    '1. Matrix Order & Non-Commutativity': { hit: true, label: '✓ جاءت في امتحان · فاينل 2026 (Q1.7 & Q2.2)' },
    '2. Pivot-Point Rotation & Directional Scaling': { hit: true, label: '✓ جاءت في امتحان · فاينل 2026 (Q2.4) وفاينل 2024' },
    '1. Diagonal Reflection y = x & Warning': { hit: true, label: '✓ جاءت في امتحان · فاينل 2023 و 2024' },
    '2. Corrected Formula for y = ax + b': { hit: true, label: '✓ جاءت في امتحان · فاينل 2026 (Q4.3 · 7 درجات!)' },
    '1. Right-Hand Coordinate System & Positive Rotation': { hit: true, label: '✓ جاءت في امتحان · فاينل 2020 و 2021' },
    '2. Pitch (X), Yaw (Y), Roll (Z) & The Y-Axis Sign Flip': { hit: true, label: '✓ جاءت في امتحان · فاينل 2020 و 2021 · محاضرة 9' }
  };

  /* ============================================================================
     UNIFIED RULED 3-INK STUDENT NOTEBOOK (الملخصات)
     ============================================================================ */
  function renderNotebook(sum) {
    const show = (sec) => state.section === 'all' || state.section === sec;
    const hasComps = Array.isArray(sum.comparisons) && sum.comparisons.length > 0;
    const isDarkPaper = state.paperTone === 'dark-paper';

    const conceptsHtml = show('concepts') ? `
      <section class="cg-hw-sec" data-sum-sec="concepts">
        <h3 class="cg-hw-sec-title">★ أولاً: أهم الأفكار والتعريفات</h3>
        ${sum.concepts.map((c, idx) => {
          const enList = toLines(c.enPoints || c.en);
          const arList = toLines(c.arPoints || c.ar);
          const exInfo = EXAM_STATUS_MAP[c.term];
          const examBadgeHtml = exInfo
            ? `<span class="cg-hw-exam-pill ${exInfo.hit ? 'is-hit' : 'is-base'}">${esc(exInfo.label)}</span>`
            : (c.tag ? `<span class="cg-hw-margin-note">${esc(c.tag)}</span>` : '');
          return `
            <article class="cg-hw-topic">
              <div class="cg-hw-topic-head">
                <div class="cg-hw-topic-title-wrap" dir="ltr" lang="en">
                  <span class="cg-hw-topic-num">${idx + 1}.</span>
                  <h4 class="cg-hw-topic-title">${esc(c.term.replace(/^\d+\.\s*/, ''))}</h4>
                </div>
                <div class="cg-hw-topic-pills">
                  ${examBadgeHtml}
                </div>
              </div>
              <div class="cg-hw-topic-body" data-recall-target>
                ${renderPairedLines(enList, arList)}
              </div>
            </article>
          `;
        }).join('')}
      </section>
    ` : '';

    const compsHtml = (hasComps && show('comparisons')) ? `
      <section class="cg-hw-sec" data-sum-sec="comparisons">
        <h3 class="cg-hw-sec-title">★ ثانياً: مقارنات سريعة للامتحان</h3>
        ${sum.comparisons.map(comp => `
          <div class="cg-hw-table-block">
            <h4 class="cg-hw-sub-title">${formatRichText(comp.title)}</h4>
            <div class="cg-hw-table-wrap">
              <table class="cg-hw-table">
                <thead>
                  <tr>${comp.headers.map(h => `<th>${formatRichText(h)}</th>`).join('')}</tr>
                </thead>
                <tbody>
                  ${comp.rows.map(row => `<tr>${row.map(cell => `<td>${renderCell(cell)}</td>`).join('')}</tr>`).join('')}
                </tbody>
              </table>
            </div>
          </div>
        `).join('')}
      </section>
    ` : '';

    const formulasHtml = show('formulas') ? `
      <section class="cg-hw-sec" data-sum-sec="formulas">
        <h3 class="cg-hw-sec-title">★ ثالثاً: القوانين والخطوات</h3>
        ${sum.formulas.map(f => {
          const eqLines = toLines(f.lines || f.formula);
          const steps = toLines(f.steps || f.note);
          return `
            <article class="cg-hw-topic">
              <h4 class="cg-hw-sub-title">${formatRichText(f.title)}</h4>
              <div class="cg-hw-topic-body" data-recall-target>
                <div class="cg-hw-formula-box" lang="en" dir="ltr">
                  ${eqLines.map(line => `<div class="cg-hw-formula-line">${formatEnLeadLine(line)}</div>`).join('')}
                </div>
                ${steps.map(line => `<p class="cg-hw-ink-blue"><span class="cg-hw-arrow">←</span> ${formatRichText(line)}</p>`).join('')}
              </div>
            </article>
          `;
        }).join('')}
        ${sum.miniTrace ? `
          <div class="cg-hw-table-block">
            <h4 class="cg-hw-sub-title">${formatRichText(sum.miniTrace.title)}</h4>
            <div class="cg-hw-table-wrap">
              <table class="cg-hw-table is-mono">
                <thead>
                  <tr>${sum.miniTrace.headers.map(h => `<th lang="en">${esc(h)}</th>`).join('')}</tr>
                </thead>
                <tbody>
                  ${sum.miniTrace.rows.map(row => `<tr>${row.map(cell => `<td lang="en" dir="ltr">${esc(cell)}</td>`).join('')}</tr>`).join('')}
                </tbody>
              </table>
            </div>
          </div>
        ` : ''}
      </section>
    ` : '';

    const trapsHtml = show('traps') ? `
      <section class="cg-hw-sec" data-sum-sec="traps">
        <h3 class="cg-hw-sec-title">⚠ رابعاً: خد بالك — أفخاخ الامتحان!</h3>
        ${sum.traps.map(t => `
          <article class="cg-hw-trap-note">
            <div class="cg-hw-trap-head">
              <span class="cg-hw-ink-red-bold">★ ${formatRichText(t.title)}</span>
              ${t.badge ? `<span class="cg-hw-margin-note is-red">${esc(t.badge)}</span>` : ''}
            </div>
            ${toLines(t.points || t.body).map(line => `<p class="cg-hw-ink-blue"><span class="cg-hw-arrow">←</span> ${formatRichText(line)}</p>`).join('')}
          </article>
        `).join('')}
      </section>
    ` : '';

    const examHtml = show('exam') ? `
      <section class="cg-hw-sec" data-sum-sec="exam">
        <h3 class="cg-hw-sec-title">★ خامساً: ${window.KernalStudyCourse?.id==='data-structure'?'أسئلة ومراجعة تطبيقية':'أسئلة امتحانات مضمونة'}</h3>
        ${sum.examQA.map((q, idx) => `
          <article class="cg-hw-qa">
            <div class="cg-hw-qa-meta">${esc(q.source || `سؤال ${idx + 1}`)}</div>
            <p class="cg-hw-ink-black is-q" lang="en" dir="ltr"><mark class="cg-hw-lead-hl">Q${idx + 1}:</mark> ${esc(q.q)}</p>
            <div class="cg-hw-qa-ans" data-recall-target>
              <p class="cg-hw-ans-line" lang="en" dir="ltr"><span class="cg-hw-ans-hl">Ans: ${esc(q.answer)}</span></p>
              ${toLines(q.whyPoints || q.why).map(line => `<p class="cg-hw-ink-blue"><span class="cg-hw-arrow">←</span> ${formatRichText(line)}</p>`).join('')}
            </div>
          </article>
        `).join('')}
      </section>
    ` : '';

    return `
      <article class="cg-hw-sheet ${isDarkPaper ? 'is-dark-paper' : 'is-warm-paper'}" aria-label="ملخص الكشكول المسطّر">
        <div class="cg-hw-holes" aria-hidden="true">
          <span></span><span></span><span></span><span></span><span></span><span></span>
        </div>

        <header class="cg-hw-header">
          <div class="cg-hw-header-top">
            <span class="cg-hw-date-stamp" lang="en">${esc(sum.badgeCode)}</span>
            <span class="cg-hw-slides-stamp">${esc(sum.slidesCount)} · ${esc(sum.readTime)}</span>
          </div>
          <h2 class="cg-hw-main-title">${esc(sum.title)}</h2>
        </header>

        <div class="cg-hw-body">
          ${conceptsHtml}
          ${compsHtml}
          ${formulasHtml}
          ${trapsHtml}
          ${examHtml}
        </div>
      </article>
    `;
  }

  function renderFooter(sum) {
    const idx = order.indexOf(state.lecId);
    const prevId = idx > 0 ? order[idx - 1] : null;
    const nextId = idx >= 0 && idx < order.length - 1 ? order[idx + 1] : null;
    const prevSum = prevId ? registry[prevId] : null;
    const nextSum = nextId ? registry[nextId] : null;

    return `
      <footer class="cg-sum-footer" aria-label="روابط المتابعة والتنقل">
        <div class="cg-sum-companions">
          <a href="${esc(sum.lessonUrl)}" class="cg-sum-comp-link">
            <i data-lucide="columns-2" aria-hidden="true"></i>
            <span>افتح شرح السلايدات</span>
          </a>
          ${sum.masteryUrl ? `
            <a href="${esc(sum.masteryUrl)}" class="cg-sum-comp-link is-sage">
              <i data-lucide="calculator" aria-hidden="true"></i>
              <span>${esc(sum.masteryLabel || 'افتح دليل المسائل')}</span>
            </a>
          ` : ''}
        </div>
        <div class="cg-sum-nav-row">
          ${prevSum
            ? `<button type="button" class="cg-step-btn" data-sum-lec="${esc(prevId)}"><i data-lucide="chevron-right" aria-hidden="true"></i><span>السابق: ${esc(prevSum.shortTab)}</span></button>`
            : '<span></span>'}
          ${nextSum
            ? `<button type="button" class="cg-step-btn is-primary" data-sum-lec="${esc(nextId)}"><span>التالي: ${esc(nextSum.shortTab)}</span><i data-lucide="chevron-left" aria-hidden="true"></i></button>`
            : '<a href="../../subject.html?id=' + encodeURIComponent(window.KernalStudyCourse?.id || 'computer-graphics') + '&amp;tab=summaries" class="cg-step-btn is-primary"><span>العودة للملخصات</span><i data-lucide="check-circle-2" aria-hidden="true"></i></a>'}
        </div>
      </footer>
    `;
  }

  function render() {
    const sum = registry[state.lecId];
    const mount = document.getElementById('cg-summary-mount');
    if (!mount || !sum) return;

    document.title = `${sum.shortTitle} | الملخصات — Kernal`;
    const badge = document.getElementById('cg-sum-badge');
    const topTitle = document.getElementById('cg-sum-topbar-title');
    if (badge) badge.textContent = sum.badgeCode;
    if (topTitle) topTitle.textContent = sum.shortTitle;

    const recallBtn = document.getElementById('cg-sum-recall-btn');
    if (recallBtn) {
      recallBtn.classList.toggle('is-active', state.recallMode);
      recallBtn.setAttribute('aria-pressed', String(state.recallMode));
    }

    const recallBanner = state.recallMode ? `
      <div class="cg-sum-recall-banner" role="status">
        <span><i data-lucide="eye-off" aria-hidden="true"></i>وضع اختبار الحفظ مفعّل — اضغط على أي جزء مخفي لكشفه!</span>
        <button type="button" class="cg-step-btn" id="cg-sum-reveal-all">إظهار الكل</button>
      </div>
    ` : '';

    mount.className = state.recallMode ? 'is-recall-mode' : '';
    mount.innerHTML = `
      ${renderFilterStrip(sum)}
      ${recallBanner}
      ${renderNotebook(sum)}
      ${renderFooter(sum)}
    `;

    refreshIcons();
    updateScrollProgress();
  }

  function switchLecture(nextId) {
    if (!registry[nextId]) return;
    state.lecId = nextId;
    state.section = 'all';
    const nextUrl = new URL(window.location.href);
    nextUrl.searchParams.set('lecture', nextId);
    window.history.replaceState({}, '', nextUrl.toString());
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function init() {
    applyFontScale();
    syncThemeButtons();
    render();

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

    document.getElementById('cg-sum-recall-btn')?.addEventListener('click', () => {
      state.recallMode = !state.recallMode;
      render();
    });

    document.getElementById('cg-sum-print-btn')?.addEventListener('click', () => {
      const prevSection = state.section;
      const prevRecall = state.recall;
      const changed = state.section !== 'all' || state.recall !== false;
      if (changed) {
        state.section = 'all';
        state.recall = false;
        render();
      }
      const restore = () => {
        if (changed) {
          state.section = prevSection;
          state.recall = prevRecall;
          render();
        }
      };
      window.addEventListener('afterprint', restore, { once: true });
      window.setTimeout(() => window.print(), 80);
    });

    document.getElementById('cg-summary-mount')?.addEventListener('click', (event) => {
      const lecBtn = event.target.closest('[data-sum-lec]');
      if (lecBtn) {
        switchLecture(lecBtn.dataset.sumLec);
        return;
      }

      const filterBtn = event.target.closest('[data-sum-filter]');
      if (filterBtn) {
        state.section = filterBtn.dataset.sumFilter;
        render();
        return;
      }

      if (event.target.closest('#cg-hw-paper-btn')) {
        state.paperTone = state.paperTone === 'dark-paper' ? 'warm-paper' : 'dark-paper';
        storage.setItem(PAPER_KEY, state.paperTone);
        render();
        return;
      }

      if (event.target.closest('#cg-sum-reveal-all')) {
        state.recallMode = false;
        render();
        return;
      }

      if (state.recallMode) {
        const masked = event.target.closest('[data-recall-target]');
        if (masked) {
          masked.classList.toggle('is-revealed');
        }
      }
    });

    window.addEventListener('scroll', updateScrollProgress, { passive: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
