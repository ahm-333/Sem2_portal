/* ============================================================================
   Computer Graphics (CS222) — Organized Expected Questions & Model-Exam Dashboard
   3 Clean Classified Sections:
     1) Verbatim Lecture & Exam Problems (100% Expected) — WITH Full Exam Tables,
        Model Matrix Derivations & Mathematically Accurate Inline SVG Plots!
     2) Classified High-Frequency Theory/MCQ/Complete/T-F Questions
     3) 12-Exam Topic Frequency & Probability Map (533 in-syllabus Qs — zero Ellipse)
   ============================================================================ */
(function (root) {
  'use strict';

  function esc(val) {
    return String(val ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /* ---- Real CSS-Bracketed Mathematical Matrix Equation Renderer ---- */
  function renderMatrixEq(parts) {
    if (!Array.isArray(parts) || !parts.length) return '';
    return `<div class="cg-mat-eq" dir="ltr">${parts.map((part) => {
      if (part.op) return `<span class="cg-mat-op">${esc(part.op)}</span>`;
      const rows = Array.isArray(part.rows) ? part.rows : [];
      const cols = rows[0] ? rows[0].length : 3;
      const hlSet = new Set(Array.isArray(part.hl) ? part.hl : []);
      const cells = [];
      rows.forEach((row, rIdx) => {
        row.forEach((cell, cIdx) => {
          const isHl = hlSet.has(`${rIdx},${cIdx}`);
          cells.push(`<span class="cg-mat-cell${isHl ? ' is-hl' : ''}">${esc(cell)}</span>`);
        });
      });
      return `
        <div class="cg-mat-block">
          ${part.label ? `<span class="cg-mat-caption">${esc(part.label)}</span>` : ''}
          <div class="cg-mat-bracket" style="--mat-cols:${cols}">${cells.join('')}</div>
        </div>
      `;
    }).join('')}</div>`;
  }

  /* ---- Programmatic SVG Plot Generators (always direction:ltr & theme-aware) ---- */
  function buildLineGridSvg(xMin, xMax, yMin, yMax, pts, title) {
    const cols = xMax - xMin + 1;
    const rows = yMax - yMin + 1;
    const padL = 38;
    const padT = 26;
    const padB = 26;
    const cw = Math.min(28, Math.floor(310 / cols));
    const ch = Math.min(24, Math.floor(200 / rows));
    const W = padL + cols * cw + 18;
    const H = padT + rows * ch + padB;
    const set = new Set(pts.map((p) => `${p[0]},${p[1]}`));
    const cells = [];
    for (let x = xMin; x <= xMax; x++) {
      for (let y = yMin; y <= yMax; y++) {
        const sx = padL + (x - xMin) * cw;
        const sy = padT + (yMax - y) * ch;
        const hit = set.has(`${x},${y}`);
        cells.push(`<rect x="${sx}" y="${sy}" width="${cw - 3}" height="${ch - 3}" rx="3" fill="${hit ? 'var(--accent)' : 'var(--paper)'}" stroke="var(--line-strong)"/>`);
      }
      const lx = padL + (x - xMin) * cw + (cw - 3) / 2;
      cells.push(`<text x="${lx}" y="${padT + rows * ch + 14}" text-anchor="middle" fill="var(--dim)" font-size="9">${x}</text>`);
    }
    for (let y = yMin; y <= yMax; y++) {
      const ly = padT + (yMax - y) * ch + (ch - 3) / 2 + 3;
      cells.push(`<text x="${padL - 8}" y="${ly}" text-anchor="end" fill="var(--dim)" font-size="9">${y}</text>`);
    }
    const pStart = pts[0];
    const pEnd = pts[pts.length - 1];
    const x1 = padL + (pStart[0] - xMin) * cw + (cw - 3) / 2;
    const y1 = padT + (yMax - pStart[1]) * ch + (ch - 3) / 2;
    const x2 = padL + (pEnd[0] - xMin) * cw + (cw - 3) / 2;
    const y2 = padT + (yMax - pEnd[1]) * ch + (ch - 3) / 2;
    return `
      <svg class="cg-exp-plot-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(title)}">
        <text x="${W / 2}" y="15" text-anchor="middle" fill="var(--muted)" font-size="10.5" font-weight="700">${esc(title)}</text>
        ${cells.join('')}
        <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="var(--accent-2, #86b3a1)" stroke-width="2.2" stroke-dasharray="5 3"/>
      </svg>
    `;
  }

  function buildCirclePlotSvg(r, octPts, centerLabel, title) {
    const cx = 165;
    const cy = 128;
    const sc = Math.min(9.5, 92 / r);
    const symDots = [];
    for (const [x, y] of octPts) {
      const all8 = [[x, y], [-x, y], [x, -y], [-x, -y], [y, x], [-y, x], [y, -x], [-y, -x]];
      all8.forEach(([px, py], i) => {
        symDots.push(`<circle cx="${cx + px * sc}" cy="${cy - py * sc}" r="${i === 0 ? 4.2 : 2.6}" fill="${i === 0 ? 'var(--accent)' : 'var(--accent-2, #86b3a1)'}"/>`);
      });
    }
    return `
      <svg class="cg-exp-plot-svg" viewBox="0 0 330 245" role="img" aria-label="${esc(title)}">
        <text x="165" y="16" text-anchor="middle" fill="var(--muted)" font-size="10.5" font-weight="700">${esc(title)}</text>
        <circle cx="${cx}" cy="${cy}" r="${r * sc}" fill="none" stroke="var(--line-strong)" stroke-width="1.3"/>
        <line x1="48" y1="${cy}" x2="282" y2="${cy}" stroke="var(--line)" stroke-dasharray="4 3"/>
        <line x1="${cx}" y1="26" x2="${cx}" y2="230" stroke="var(--line)" stroke-dasharray="4 3"/>
        <line x1="${cx - 72}" y1="${cy - 72}" x2="${cx + 72}" y2="${cy + 72}" stroke="var(--line)" stroke-dasharray="3 3"/>
        <line x1="${cx - 72}" y1="${cy + 72}" x2="${cx + 72}" y2="${cy - 72}" stroke="var(--line)" stroke-dasharray="3 3"/>
        ${symDots.join('')}
        <circle cx="${cx}" cy="${cy}" r="3.5" fill="var(--ink)"/>
        <text x="${cx + 7}" y="${cy + 13}" fill="var(--muted)" font-size="9.5" font-weight="700">${esc(centerLabel)}</text>
        <text x="${cx + 42}" y="${cy - r * sc - 4}" fill="var(--accent)" font-size="9.5" font-weight="800">Octant 1 (Computed)</text>
      </svg>
    `;
  }

  const PLOTS = {
    'lp-1': buildLineGridSvg(20, 30, 10, 18, [[20, 10], [21, 11], [22, 12], [23, 12], [24, 13], [25, 14], [26, 15], [27, 16], [28, 16], [29, 17], [30, 18]], 'Bresenham Plot: (20,10) → (30,18)'),
    'lp-2': buildLineGridSvg(2, 10, 3, 6, [[2, 3], [3, 3], [4, 4], [5, 4], [6, 4], [7, 5], [8, 5], [9, 6], [10, 6]], 'Final 2026 Plot: P1(2,3) → P2(10,6)'),
    'lp-3': buildCirclePlotSvg(10, [[0, 10], [1, 10], [2, 10], [3, 10], [4, 9], [5, 9], [6, 8], [7, 7]], '(0, 0)', 'Midpoint Circle r = 10 (Octant 1 + 8-Way)'),
    'lp-4': buildCirclePlotSvg(8, [[0, 8], [1, 8], [2, 8], [3, 7], [4, 7], [5, 6], [6, 5]], '(50, 40)', 'Shifted Circle r = 8 at Center (50, 40)'),
    'lp-5': `
      <svg class="cg-exp-plot-svg" viewBox="0 0 330 230" role="img" aria-label="تدوير النقطة (2,3) بزاوية 45 درجة مع عقارب الساعة">
        <text x="165" y="16" text-anchor="middle" fill="var(--muted)" font-size="10.5" font-weight="700">Rotation of P(2,3) by −45° (CW) → P'(3.54, 0.71)</text>
        <line x1="36" y1="186" x2="296" y2="186" stroke="var(--line-strong)" stroke-width="1.4"/>
        <line x1="76" y1="30" x2="76" y2="210" stroke="var(--line-strong)" stroke-width="1.4"/>
        <circle cx="76" cy="186" r="144" fill="none" stroke="var(--line)" stroke-dasharray="4 4"/>
        <line x1="76" y1="186" x2="156" y2="66" stroke="var(--accent)" stroke-width="2" stroke-dasharray="4 3"/>
        <line x1="76" y1="186" x2="218" y2="158" stroke="var(--accent-2, #86b3a1)" stroke-width="2.2"/>
        <path d="M 122 117 A 82 82 0 0 1 154 170" fill="none" stroke="#e5b769" stroke-width="2"/>
        <text x="150" y="138" fill="#e5b769" font-size="10.5" font-weight="800">−45° CW</text>
        <circle cx="156" cy="66" r="5.5" fill="var(--accent)"/>
        <text x="165" y="64" fill="var(--accent)" font-size="11" font-weight="800">P(2, 3)</text>
        <circle cx="218" cy="158" r="5.5" fill="var(--accent-2, #86b3a1)"/>
        <text x="210" y="176" fill="var(--accent-2, #86b3a1)" font-size="11" font-weight="800">P'(3.54, 0.71)</text>
        <text x="64" y="198" fill="var(--dim)" font-size="9.5">(0,0)</text>
      </svg>
    `,
    'lp-6': `
      <svg class="cg-exp-plot-svg" viewBox="0 0 330 230" role="img" aria-label="دوران النقطة P(2,2) حول Pivot (1,1) بزاوية +45 درجة">
        <text x="165" y="16" text-anchor="middle" fill="var(--muted)" font-size="10.5" font-weight="700">Pivot Rotation about (1,1) by +45° CCW</text>
        <line x1="40" y1="196" x2="296" y2="196" stroke="var(--line-strong)"/>
        <line x1="80" y1="28" x2="80" y2="212" stroke="var(--line-strong)"/>
        <circle cx="136" cy="146" r="5.5" fill="#e5b769"/>
        <text x="145" y="154" fill="#e5b769" font-size="10.5" font-weight="800">Pivot (1,1)</text>
        <line x1="136" y1="146" x2="192" y2="96" stroke="var(--accent)" stroke-width="1.8" stroke-dasharray="4 3"/>
        <line x1="136" y1="146" x2="136" y2="75" stroke="var(--accent-2, #86b3a1)" stroke-width="2.2"/>
        <circle cx="192" cy="96" r="5.5" fill="var(--accent)"/>
        <text x="200" y="96" fill="var(--accent)" font-size="11" font-weight="800">P(2, 2)</text>
        <circle cx="136" cy="75" r="5.5" fill="var(--accent-2, #86b3a1)"/>
        <text x="145" y="72" fill="var(--accent-2, #86b3a1)" font-size="11" font-weight="800">P'(1, 2.414)</text>
      </svg>
    `,
    'lp-7': `
      <svg class="cg-exp-plot-svg" viewBox="0 0 340 245" role="img" aria-label="انعكاس المثلث ABC حول الخط y = x + 1">
        <text x="170" y="16" text-anchor="middle" fill="var(--muted)" font-size="10.5" font-weight="700">Final 2026 Q4.3: Reflect △ABC about y = x + 1</text>
        <line x1="36" y1="210" x2="310" y2="210" stroke="var(--line-strong)"/>
        <line x1="86" y1="26" x2="86" y2="228" stroke="var(--line-strong)"/>
        <!-- Mirror Line y = x + 1: from (-1,0) to (4,5) -->
        <line x1="46" y1="210" x2="246" y2="30" stroke="#e5b769" stroke-width="2.2" stroke-dasharray="6 4"/>
        <text x="252" y="42" fill="#e5b769" font-size="10.5" font-weight="800">y = x + 1</text>
        <!-- Original Triangle A(1,1) B(3,1) C(2,4): map x -> 86 + 40x, y -> 210 - 36y -->
        <polygon points="126,174 206,174 166,66" fill="rgba(196,149,116,0.22)" stroke="var(--accent)" stroke-width="2"/>
        <text x="128" y="190" fill="var(--accent)" font-size="10" font-weight="800">A(1,1)</text>
        <text x="208" y="190" fill="var(--accent)" font-size="10" font-weight="800">B(3,1)</text>
        <text x="171" y="62" fill="var(--accent)" font-size="10" font-weight="800">C(2,4)</text>
        <!-- Reflected Triangle A'(0,2) B'(0,4) C'(3,3) -->
        <polygon points="86,138 86,66 206,102" fill="rgba(134,179,161,0.22)" stroke="var(--accent-2, #86b3a1)" stroke-width="2"/>
        <text x="42" y="140" fill="var(--accent-2, #86b3a1)" font-size="10" font-weight="800">A'(0,2)</text>
        <text x="42" y="68" fill="var(--accent-2, #86b3a1)" font-size="10" font-weight="800">B'(0,4)</text>
        <text x="212" y="106" fill="var(--accent-2, #86b3a1)" font-size="10" font-weight="800">C'(3,3)</text>
      </svg>
    `,
    'lp-8': `
      <svg class="cg-exp-plot-svg" viewBox="0 0 330 220" role="img" aria-label="نظام المحاور ثلاثي الأبعاد ودوران R3_x بزاوية 90 درجة">
        <text x="165" y="16" text-anchor="middle" fill="var(--muted)" font-size="10.5" font-weight="700">Right-Hand 3D Axes · R3_x(90°): (2,3,4) → (2,-4,3)</text>
        <g transform="translate(155,126)">
          <line x1="0" y1="0" x2="115" y2="0" stroke="var(--accent)" stroke-width="2.2"/>
          <line x1="0" y1="0" x2="0" y2="-76" stroke="var(--accent-2, #86b3a1)" stroke-width="2.2"/>
          <line x1="0" y1="0" x2="-68" y2="48" stroke="#e5b769" stroke-width="2.2"/>
          <circle cx="0" cy="0" r="3.5" fill="var(--ink)"/>
          <text x="120" y="4" fill="var(--accent)" font-size="10.5" font-weight="800">+X (Pitch · Fixed)</text>
          <text x="7" y="-68" fill="var(--accent-2, #86b3a1)" font-size="10.5" font-weight="800">+Y (Yaw)</text>
          <text x="-118" y="54" fill="#e5b769" font-size="10.5" font-weight="800">+Z (Roll)</text>
        </g>
      </svg>
    `,
    'lp-9': `
      <svg class="cg-exp-plot-svg" viewBox="0 0 330 195" role="img" aria-label="القص ثلاثي الأبعاد في اتجاه X مع زاوية القص ثيتا">
        <text x="165" y="16" text-anchor="middle" fill="var(--muted)" font-size="10.5" font-weight="700">3D x-Shear H_x(θ): x' = x + y·cot θ (y, z Fixed)</text>
        <rect x="44" y="58" width="76" height="84" fill="none" stroke="var(--line-strong)" stroke-width="1.8" stroke-dasharray="4 3"/>
        <text x="82" y="160" text-anchor="middle" fill="var(--dim)" font-size="9.5">Original Cube</text>
        <path d="M134 100 L172 100" stroke="var(--accent)" stroke-width="2" marker-end="none"/>
        <polygon points="168,95 178,100 168,105" fill="var(--accent)"/>
        <polygon points="222,58 298,58 266,142 190,142" fill="rgba(217,119,6,0.14)" stroke="var(--accent)" stroke-width="2.2"/>
        <line x1="190" y1="142" x2="310" y2="142" stroke="var(--muted)" stroke-width="1.4"/>
        <text x="234" y="136" fill="var(--accent)" font-size="10" font-weight="800">θ (cot θ)</text>
        <text x="245" y="160" text-anchor="middle" fill="var(--accent)" font-size="9.5" font-weight="700">Sheared Cube (+x top)</text>
      </svg>
    `,
    'lp-10': `
      <svg class="cg-exp-plot-svg" viewBox="0 0 330 195" role="img" aria-label="الخطوات الثلاث للدوران حول نقطة ثابتة">
        <text x="165" y="16" text-anchor="middle" fill="var(--muted)" font-size="10.5" font-weight="700">Fixed-Point Sandwich: M = T(+p_f) · R3(θ) · T(−p_f)</text>
        <rect x="18" y="54" width="84" height="66" rx="10" fill="var(--paper)" stroke="var(--accent)" stroke-width="1.8"/>
        <text x="60" y="79" text-anchor="middle" fill="var(--accent)" font-size="10" font-weight="800">1) T(−p_f)</text>
        <text x="60" y="98" text-anchor="middle" fill="var(--muted)" font-size="9">انقل للأصل</text>
        <line x1="104" y1="87" x2="122" y2="87" stroke="var(--muted)" stroke-width="1.8"/>
        <rect x="123" y="54" width="84" height="66" rx="10" fill="var(--paper)" stroke="#e5b769" stroke-width="1.8"/>
        <text x="165" y="79" text-anchor="middle" fill="#e5b769" font-size="10" font-weight="800">2) R3(θ) / S</text>
        <text x="165" y="98" text-anchor="middle" fill="var(--muted)" font-size="9">نفّذ التحويل</text>
        <line x1="209" y1="87" x2="227" y2="87" stroke="var(--muted)" stroke-width="1.8"/>
        <rect x="228" y="54" width="84" height="66" rx="10" fill="var(--paper)" stroke="var(--accent-2, #86b3a1)" stroke-width="1.8"/>
        <text x="270" y="79" text-anchor="middle" fill="var(--accent-2, #86b3a1)" font-size="10" font-weight="800">3) T(+p_f)</text>
        <text x="270" y="98" text-anchor="middle" fill="var(--muted)" font-size="9">ارجع لـ p_f</text>
        <text x="165" y="156" text-anchor="middle" fill="var(--ink)" font-size="10" font-weight="700">الضرب من اليمين لليسار: q = C · B · A · p</text>
      </svg>
    `,
    'lp-12': `
      <svg class="cg-exp-plot-svg" viewBox="0 0 330 220" role="img" aria-label="مد مربع الوحدة على قطر 45 درجة بالتحجيم الاتجاهي">
        <text x="165" y="16" text-anchor="middle" fill="var(--muted)" font-size="10.5" font-weight="700">Directional Scaling: R(−45°)·S(1,2)·R(45°) on Unit Square</text>
        <line x1="56" y1="192" x2="296" y2="192" stroke="var(--line-strong)"/>
        <line x1="76" y1="28" x2="76" y2="206" stroke="var(--line-strong)"/>
        <line x1="76" y1="192" x2="246" y2="36" stroke="#e5b769" stroke-width="1.6" stroke-dasharray="5 4"/>
        <text x="250" y="42" fill="#e5b769" font-size="9.5" font-weight="800">θ = 45° axis</text>
        <!-- Unit square (0,0)-(1,0)-(1,1)-(0,1): scale 72px per unit -->
        <polygon points="76,192 148,192 148,120 76,120" fill="rgba(196,149,116,0.18)" stroke="var(--accent)" stroke-width="2" stroke-dasharray="4 3"/>
        <text x="150" y="116" fill="var(--accent)" font-size="9.5" font-weight="800">(1,1)</text>
        <!-- Stretched diamond (0,0)-(1.5,0.5)-(2,2)-(0.5,1.5) -->
        <polygon points="76,192 184,156 220,48 112,84" fill="rgba(134,179,161,0.22)" stroke="var(--accent-2, #86b3a1)" stroke-width="2.2"/>
        <text x="188" y="160" fill="var(--accent-2, #86b3a1)" font-size="9.5" font-weight="800">(1.5,0.5)</text>
        <text x="224" y="54" fill="var(--accent-2, #86b3a1)" font-size="10" font-weight="800">(2,2)</text>
        <text x="78" y="79" fill="var(--accent-2, #86b3a1)" font-size="9.5" font-weight="800">(0.5,1.5)</text>
      </svg>
    `,
    'lp-13': `
      <svg class="cg-exp-plot-svg" viewBox="0 0 330 220" role="img" aria-label="انعكاس المضلع حول النقطة العامة (3, 2)">
        <text x="165" y="16" text-anchor="middle" fill="var(--muted)" font-size="10.5" font-weight="700">Point Reflection about (3, 2): (x', y') = (6 − x, 4 − y)</text>
        <line x1="36" y1="176" x2="306" y2="176" stroke="var(--line-strong)"/>
        <line x1="94" y1="28" x2="94" y2="204" stroke="var(--line-strong)"/>
        <!-- Map x -> 94 + 26x, y -> 176 - 28y; Center (3,2) -> (172, 120) -->
        <polygon points="224,148 276,120 276,92 250,92 224,64" fill="rgba(196,149,116,0.20)" stroke="var(--accent)" stroke-width="2"/>
        <text x="228" y="59" fill="var(--accent)" font-size="9.5" font-weight="800">Original V1..V5</text>
        <polygon points="120,92 68,120 68,148 94,148 120,176" fill="rgba(134,179,161,0.22)" stroke="var(--accent-2, #86b3a1)" stroke-width="2"/>
        <text x="42" y="88" fill="var(--accent-2, #86b3a1)" font-size="9.5" font-weight="800">Reflected V1'..V5'</text>
        <line x1="224" y1="148" x2="120" y2="92" stroke="#e5b769" stroke-width="1.4" stroke-dasharray="4 3"/>
        <circle cx="172" cy="120" r="5" fill="#e5b769"/>
        <text x="179" y="116" fill="#e5b769" font-size="10" font-weight="800">Center (3,2)</text>
      </svg>
    `
  };

  /* 1. VERBATIM LECTURE & EXAM PROBLEMS WITH FULL MODEL TABLES, MATRICES & PLOTS */
  const PINNED_PROBLEMS = [
    {
      id: 'lp-1',
      category: 'line',
      chapterLabel: 'الفصل 3 · محاضرة 3 + ميدتيرم 2026',
      sourceBadge: 'مثال المحاضرة (CG_03 · ص 27–30) + Midterm Nov 2026 Q2 (4 Marks)',
      statusBadge: 'جاءت بالنص في ميدتيرم 2026 · 100%',
      title: 'تتبع خوارزمية Bresenham للخط المستقيم (20, 10) → (30, 18)',
      verbatim: 'Digitize the line with endpoints (20, 10) and (30, 18) and draw the digited points. (Midterm Nov 18, 2026 · Q2 · 4 Marks)',
      whyExpected: 'المثال الرسمي المحلول في سلايدات محاضرة 3 وجاء بالنص الحرفي في ميدتيرم نوفمبر 2026 (Q2 بـ 4 درجات) — نفس الجدول والخطوات مضمونة في الفاينل!',
      given: 'P₁ = (20, 10),  P₂ = (30, 18)  ⇒  Δx = 10,  Δy = 8  ⇒  m = 0.8 (< 1)',
      formula: 'p₀ = 2Δy − Δx = 16 − 10 = 6   |   2Δy = +16   |   2Δy − 2Δx = −4',
      modelTable: {
        title: 'الجدول النموذجي للحل في ورقة الإجابة (k = 0 … 9)',
        headers: ['k', 'p_k', 'Decision', '(x_(k+1), y_(k+1))', 'Next p_(k+1)'],
        rows: [
          ['Init', 'p₀ = 6', 'Start Point', '(20, 10)', '—'],
          ['0', '6', 'p ≥ 0 (y+1, −4)', '(21, 11)', '2'],
          ['1', '2', 'p ≥ 0 (y+1, −4)', '(22, 12)', '−2'],
          ['2', '−2', 'p < 0 (same y, +16)', '(23, 12)', '14'],
          ['3', '14', 'p ≥ 0 (y+1, −4)', '(24, 13)', '10'],
          ['4', '10', 'p ≥ 0 (y+1, −4)', '(25, 14)', '6'],
          ['5', '6', 'p ≥ 0 (y+1, −4)', '(26, 15)', '2'],
          ['6', '2', 'p ≥ 0 (y+1, −4)', '(27, 16)', '−2'],
          ['7', '−2', 'p < 0 (same y, +16)', '(28, 16)', '14'],
          ['8', '14', 'p ≥ 0 (y+1, −4)', '(29, 17)', '10'],
          ['9', '10', 'p ≥ 0 (y+1, −4)', '(30, 18)', '6 (Done!)']
        ]
      },
      plotKey: 'lp-1',
      finalAnswer: 'النقاط الـ 11 كاملة تنتهي بالضبط عند P₂(30, 18) ✓',
      trap: 'تذكّر تصحيح سلايد 22: الميل m = Δy / Δx وليس Δx / Δy، والزيادة عند p < 0 هي +2Δy فقط.',
      labUrl: 'study/cg/line-mastery.html',
      labLabel: 'افتح ورشة الخط والحاسبة'
    },
    {
      id: 'lp-2',
      category: 'line',
      chapterLabel: 'الفصل 3 · فاينل 2026 + ميدتيرم 2023',
      sourceBadge: 'Final 2026 Q3.2 (8 Marks) & Mid 2023',
      statusBadge: 'جاءت بالنص في الفاينل',
      title: 'مسألة الفاينل الرسمية لـ Bresenham Line (حالتا الميل m < 1 و m > 1)',
      verbatim: 'Use Bresenham\'s line algorithm to rasterize the line from P1(2, 3) to P2(10, 6). (a) Calculate Δx, Δy and initial decision parameter p0 [3 Marks]. (b) Generate all pixel positions for the line [4 Marks]. (c) Plot the pixels [1 Mark].',
      whyExpected: 'سؤال مقالي مضمون بـ 8 درجات في فاينل 2026 (Q3.2)، والنسخة ذات الميل الحاد (2,3)→(5,8) جاءت بالنص في ميدتيرم 2023.',
      given: '(a) Δx = 10 − 2 = 8,   Δy = 6 − 3 = 3   ⇒   m = 3/8 < 1',
      formula: 'p₀ = 2(3) − 8 = −2   |   p < 0 ⇒ +2Δy (+6)   |   p ≥ 0 ⇒ +2Δy − 2Δx (−10)',
      modelTable: {
        title: '(b) الجدول النموذجي لمسألة فاينل 2026: (2, 3) → (10, 6)',
        headers: ['k', 'p_k', 'Decision', '(x_(k+1), y_(k+1))', 'Next p_(k+1)'],
        rows: [
          ['Init', 'p₀ = −2', 'Start Point', '(2, 3)', '—'],
          ['0', '−2', 'p < 0 (+6)', '(3, 3)', '4'],
          ['1', '4', 'p ≥ 0 (−10)', '(4, 4)', '−6'],
          ['2', '−6', 'p < 0 (+6)', '(5, 4)', '0'],
          ['3', '0', 'p ≥ 0 (−10)', '(6, 5)', '−10'],
          ['4', '−10', 'p < 0 (+6)', '(7, 5)', '−4'],
          ['5', '−4', 'p < 0 (+6)', '(8, 5)', '2'],
          ['6', '2', 'p ≥ 0 (−10)', '(9, 6)', '−8'],
          ['7', '−8', 'p < 0 (+6)', '(10, 6)', '−2 (Done!)']
        ]
      },
      plotKey: 'lp-2',
      finalAnswer: 'الـ 9 بكسلات كاملة تنتهي عند P₂(10, 6) ✓ · ولحالة الميل الحاد (2,3)→(5,8) نبدّل x,y فينتج: (2,3), (3,4), (3,5), (4,6), (4,7), (5,8).',
      trap: 'انتبه عند k = 3: قيمة p₃ = 0 تحقق الشرط p_k ≥ 0 ← لذلك نرفع y إلى 5 ونطرح 10!',
      labUrl: 'study/cg/line-mastery.html',
      labLabel: 'افتح ورشة الخط والحاسبة'
    },
    {
      id: 'lp-3',
      category: 'circle',
      chapterLabel: 'الفصل 3 · محاضرة 4 + ميدتيرم 2026',
      sourceBadge: 'مثال المحاضرة (CG_04 · ص 24–27) + Mid 2025 AI + Mid Nov 2026 Q3 (5 Marks)',
      statusBadge: 'جاءت بالنص في ميدتيرم 2026 · 100%',
      title: 'خوارزمية Midpoint Circle لنصف قطر r = 10 والتماثل الثماني (8-Point Symmetry)',
      verbatim: 'Use 8-point symmetry in drawing the digited points on the circumference of the circle with radius 10. (Midterm Nov 18, 2026 · Q3 · 5 Marks)',
      whyExpected: 'المثال الرسمي في محاضرة 4 وتكرر بالنص الحرفي (r = 10) في ميدتيرم 2025 AI وعاد مرة أخرى بالنص في ميدتيرم نوفمبر 2026 (Q3 بـ 5 درجات)!',
      given: 'r = 10,   Center = (0, 0)   ⇒   Start = (0, 10)   |   Stop when x ≥ y',
      formula: 'p₀ = 1 − r = −9   |   p < 0 ⇒ +2x_(k+1) + 1   |   p ≥ 0 ⇒ +2x_(k+1) + 1 − 2y_(k+1)',
      modelTable: {
        title: 'الجدول النموذجي للثُمن الأول (r = 10 · أعمدة السلايد ص 24–27)',
        headers: ['k', 'p_k', '(x_(k+1), y_(k+1))', '2x_(k+1)', '2y_(k+1)', 'Next p_(k+1)'],
        rows: [
          ['Init', 'p₀ = −9', '(0, 10)', '0', '20', '—'],
          ['0', '−9', '(1, 10)', '2', '20', '−9 + 2 + 1 = −6'],
          ['1', '−6', '(2, 10)', '4', '20', '−6 + 4 + 1 = −1'],
          ['2', '−1', '(3, 10)', '6', '20', '−1 + 6 + 1 = +6'],
          ['3', '+6', '(4, 9)', '8', '18', '6 + 8 + 1 − 18 = −3'],
          ['4', '−3', '(5, 9)', '10', '18', '−3 + 10 + 1 = +8'],
          ['5', '+8', '(6, 8)', '12', '16', '8 + 12 + 1 − 16 = +5'],
          ['6', '+5', '(7, 7)', '14', '14', 'Stop (x = y)!']
        ]
      },
      plotKey: 'lp-3',
      finalAnswer: 'نقاط الثُمن الأول الـ 8 كاملة: (0,10), (1,10), (2,10), (3,10), (4,9), (5,9), (6,8), (7,7).',
      trap: 'أهم تنبيه: عوّض بقيم 2x و 2y الجديدة (بعد التحديث) مش القديمة، وبداية الأعداد الصحيحة p₀ = 1 − r.',
      labUrl: 'study/cg/circle-mastery.html',
      labLabel: 'افتح ورشة الدائرة والحاسبة'
    },
    {
      id: 'lp-4',
      category: 'circle',
      chapterLabel: 'الفصل 3 · محاضرة 4 + ميدتيرم 2024',
      sourceBadge: 'CG_04 · ص 19 + Mid 2024 (r=8) & Mid 2025 (r=5)',
      statusBadge: 'فخ المركز المزاح · متوقعة جداً',
      title: 'دائرة بمركز مزاح (xc, yc) = (50, 40) ونصف قطر r = 8 + استنتاج الـ 8 نقاط',
      verbatim: 'Given a circle with radius r = 8 and shifted center (xc, yc) = (50, 40), find the pixels in the first octant and show the 8 symmetric points for a computed point (x, y).',
      whyExpected: 'مسألة ثابتة لاختبار التماثل الثماني وإزاحة المركز (وموضع تصحيح خطأ سلايد 19).',
      given: 'r = 8,   Center = (50, 40)   ⇒   p₀ = 1 − 8 = −7   |   Solve at (0,0) first!',
      formula: '8 Symmetric Points = (50 ± x, 40 ± y)   and   (50 ± y, 40 ± x)',
      modelTable: {
        title: 'الجدول النموذجي لـ r = 8 مع إزاحة المركز (50, 40)',
        headers: ['k', 'p_k', 'At Origin (x, y)', 'Shifted (x+50, y+40)', 'Next p'],
        rows: [
          ['Init', '−7', '(0, 8)', '(50, 48)', '—'],
          ['0', '−7', '(1, 8)', '(51, 48)', '−4'],
          ['1', '−4', '(2, 8)', '(52, 48)', '+1'],
          ['2', '+1', '(3, 7)', '(53, 47)', '−6'],
          ['3', '−6', '(4, 7)', '(54, 47)', '+3'],
          ['4', '+3', '(5, 6)', '(55, 46)', '+2'],
          ['5', '+2', '(6, 5)', '(56, 45)', 'Stop (x > y)!']
        ]
      },
      plotKey: 'lp-4',
      finalAnswer: 'النقاط الثمانية المتماثلة لـ (3, 7) حول (50, 40): (53,47), (47,47), (53,33), (47,33), (57,43), (43,43), (57,37), (43,37).',
      trap: 'أوعى تضيف (50, 40) قبل التماثل! اعمل التماثل الثماني عند (0,0) وبعدين اجمع xc على X و yc على Y.',
      labUrl: 'study/cg/circle-mastery.html',
      labLabel: 'افتح ورشة الدائرة والحاسبة'
    },
    {
      id: 'lp-5',
      category: '2d',
      chapterLabel: 'الفصل 4 · محاضرة 6 و 7 + فاينل 2026',
      sourceBadge: 'CG_06–07 + Final 2026 Q4.1 & Q4.2 (8 Marks)',
      statusBadge: 'جاءت بالنص في فاينل 2026',
      title: 'إثبات تجميعية الدوران + اشتقاق المصفوفة وتدوير (2, 3) بـ 45° مع عقارب الساعة',
      verbatim: '1) Proof That Successive Rotations are Additive. [3 points]   2) Derive the rotation matrix and calculate the new coordinates of a point (2, 3) after a rotation of 45° about the origin in the clockwise direction. [5 points]',
      whyExpected: 'سؤال مقالي كامل بـ 8 درجات في فاينل 2026 (Q4.1 و Q4.2) ومأخوذ حرفياً من سلايدات CG_06 (ص 15–16) و CG_07 (ص 12).',
      given: 'P = (2, 3),  θ = −45° (Clockwise!)  ⇒  cos(−45°) = 0.7071,  sin(−45°) = −0.7071',
      formula: 'R(θ₂) · R(θ₁) = R(θ₁ + θ₂)   |   [x\', y\', 1]ᵀ = R(−45°) · [2, 3, 1]ᵀ',
      modelMatrices: [
        {
          title: 'Part 1 · Proof R(θ₂) · R(θ₁) = R(θ₁ + θ₂)',
          eq: [
            { label: 'R(θ₂)', rows: [['cosθ₂', '−sinθ₂', '0'], ['sinθ₂', 'cosθ₂', '0'], ['0', '0', '1']], hl: ['0,0', '0,1', '1,0', '1,1'] },
            { op: '×' },
            { label: 'R(θ₁)', rows: [['cosθ₁', '−sinθ₁', '0'], ['sinθ₁', 'cosθ₁', '0'], ['0', '0', '1']], hl: ['0,0', '0,1', '1,0', '1,1'] },
            { op: '=' },
            { label: 'R(θ₁ + θ₂)', rows: [['cos(θ₁+θ₂)', '−sin(θ₁+θ₂)', '0'], ['sin(θ₁+θ₂)', 'cos(θ₁+θ₂)', '0'], ['0', '0', '1']], hl: ['0,0', '0,1', '1,0', '1,1'] }
          ]
        },
        {
          title: 'Part 2 · Apply R(−45°) on P(2, 3)',
          eq: [
            { label: 'R(−45°)', rows: [['0.7071', '+0.7071', '0'], ['−0.7071', '0.7071', '0'], ['0', '0', '1']], hl: ['0,1', '1,0'] },
            { op: '×' },
            { label: 'P', rows: [['2'], ['3'], ['1']] },
            { op: '=' },
            { label: 'P\'', rows: [['3.54'], ['0.71'], ['1']], hl: ['0,0', '1,0'] }
          ]
        }
      ],
      plotKey: 'lp-5',
      finalAnswer: 'النقطة الجديدة: P\' = (3.54, 0.71)  (تحقق بالمسافة من الأصل: √(2²+3²) = √13 = √(3.54²+0.71²) ✓).',
      trap: 'كلمة "clockwise" تعني زاوية سالبة θ = −45°! (فيصبح −sin(−45°) = +0.7071 في الصف الأول عمود 2).',
      labUrl: 'study/cg/transform-2d-mastery.html',
      labLabel: 'افتح ورشة التحويلات 2D'
    },
    {
      id: 'lp-6',
      category: '2d',
      chapterLabel: 'الفصل 4 · محاضرة 7',
      sourceBadge: 'مثال المحاضرة الرسمي (CG_07 · ص 13–15)',
      statusBadge: 'مسألة محاضرة · متوقعة 100%',
      title: 'ساندوتش الدوران حول نقطة محورية Pivot Point (1, 1) بزاوية +45°',
      verbatim: 'Derive the composite transformation matrix for General Pivot-Point Rotation about an arbitrary pivot point (xc, yc) by angle θ, and apply it to rotate P(2, 2) by +45° CCW about pivot (1, 1).',
      whyExpected: 'العمود الفقري للتحويلات المركّبة في محاضرة 7، وجاء كسؤال أكمل في فاينل 2026 Q2.4.',
      given: 'Pivot (x_c, y_c) = (1, 1),   θ = +45° (CCW),   P = (2, 2)',
      formula: 'M = T(1, 1) · R(+45°) · T(−1, −1)   (Right → Left!)',
      modelTable: {
        title: 'جدول خطوات الساندوتش الـ 3 خطوة بخطوة',
        headers: ['Step', 'Operation', 'Calculation', 'Resulting Point'],
        rows: [
          ['1 (Right)', 'Translate Pivot to Origin T(−1, −1)', '(2 − 1, 2 − 1)', '(1, 1)'],
          ['2 (Middle)', 'Rotate by +45° CCW: R(+45°)', 'x = 1(0.707)−1(0.707) = 0,  y = 1(0.707)+1(0.707) = 1.414', '(0, 1.414)'],
          ['3 (Left)', 'Translate Pivot Back T(+1, +1)', '(0 + 1, 1.414 + 1)', '(1, 2.414)']
        ]
      },
      plotKey: 'lp-6',
      finalAnswer: 'الناتج النهائي بعد خطوات الساندوتش الثلاث: P\' = (1, 2.414).',
      trap: 'ابدأ دائماً من المصفوفة اليمين T(−xc, −yc) — عكس الترتيب يغيّر الناتج تماماً!',
      labUrl: 'study/cg/transform-2d-mastery.html',
      labLabel: 'افتح ورشة التحويلات 2D'
    },
    {
      id: 'lp-7',
      category: '2d',
      chapterLabel: 'الفصل 4 · محاضرة 8 + فاينل 2026',
      sourceBadge: 'Final 2026 Q4.3 (7 Marks) & CG_08 Exercise (p.28)',
      statusBadge: 'ملك مسائل الفاينل · متوقعة 100%',
      title: 'انعكاس المثلث A(1,1), B(3,1), C(2,4) حول الخط المائل y = x + 1',
      verbatim: 'Reflect the triangle with vertices A(1, 1), B(3, 1), C(2, 4) about an arbitrary line whose equation is y = x + 1. Note: You should first write down your steps before the solution. [7 points]',
      whyExpected: 'أعلى مسألة درجات في الفاينل (7 درجات في فاينل 2026 Q4.3) وتمثل محاضرة 8 بالكامل!',
      given: 'y = x + 1  ⇒  a = 1, b = 1, θ = tan⁻¹(1) = 45°  |  Vertices: A(1,1), B(3,1), C(2,4)',
      formula: 'M = T(0, +1) · R(+45°) · Ref(x) · R(−45°) · T(0, −1)   ⇒   (x\', y\') = (y − 1, x + 1)',
      modelMatrices: [
        {
          title: 'الخطوات الـ 5 المطلوبة أولاً ثم ضرب المصفوفة المركّبة M في رؤوس المثلث',
          stepsStrip: ['1) T(0, −1)', '2) R(−45°)', '3) Ref(x)', '4) R(+45°)', '5) T(0, +1)'],
          eq: [
            { label: 'M', rows: [['0', '1', '−1'], ['1', '0', '+1'], ['0', '0', '1']], hl: ['0,1', '0,2', '1,0', '1,2'] },
            { op: '×' },
            { label: '[A  B  C]', rows: [['1', '3', '2'], ['1', '1', '4'], ['1', '1', '1']] },
            { op: '=' },
            { label: '[A\'  B\'  C\']', rows: [['0', '0', '3'], ['2', '4', '3'], ['1', '1', '1']], hl: ['0,0', '0,1', '0,2', '1,0', '1,1', '1,2'] }
          ]
        }
      ],
      modelTable: {
        title: 'جدول الرؤوس النهائية والتحقق بالمنتصف (Midpoint Check)',
        headers: ['Vertex', 'Original (x, y)', 'Reflected (x\', y\')', 'Midpoint Check on y = x + 1'],
        rows: [
          ['A', '(1, 1)', '(0, 2)', 'Mid(0.5, 1.5) → 1.5 = 0.5 + 1 ✓'],
          ['B', '(3, 1)', '(0, 4)', 'Mid(1.5, 2.5) → 2.5 = 1.5 + 1 ✓'],
          ['C', '(2, 4)', '(3, 3)', 'Mid(2.5, 3.5) → 3.5 = 2.5 + 1 ✓']
        ]
      },
      plotKey: 'lp-7',
      finalAnswer: 'المثلث المعكوس: A\'(0, 2), B\'(0, 4), C\'(3, 3) · وكل منتصفات الأضلاع تقع على y = x + 1 ✓.',
      trap: 'تحذير سلايدات 24–27 من CG_08: أول إزاحة على اليمين لازم T(0, −1) بالسالب مش +1!',
      labUrl: 'study/cg/transform-2d-mastery.html',
      labLabel: 'افتح ورشة التحويلات 2D'
    },
    {
      id: 'lp-12',
      category: '2d',
      chapterLabel: 'الفصل 4 · محاضرة 12 (#4)',
      sourceBadge: 'مثال المحاضرة (Ch4 #4 · ص 22–28) + Final 2024',
      statusBadge: 'فكرة مميزة · متوقعة جداً',
      title: 'التحجيم الاتجاهي (General Scaling Directions): مدّ مربع الوحدة على القطر 45° بـ s1=1, s2=2',
      verbatim: 'Find the composite transformation matrix for General Scaling Directions with s1 = 1, s2 = 2 along axes rotated by θ = 45°, and apply it to the unit square (0,0), (1,0), (1,1), (0,1).',
      whyExpected: 'المثال الرئيسي المحلول في محاضرة الفصل الرابع (#4 · ص 22–28) وجاءت فكرته في فاينل 2024 ومارس 2021 — مصفوفة متماثلة [[3/2, 1/2], [1/2, 3/2]] تحوّل المربع إلى معين!',
      given: 's₁ = 1,  s₂ = 2,  θ = 45°  ⇒  cos45° = sin45° = 1/√2,  cos²45° = sin²45° = 1/2',
      formula: 'M = R(−θ) · S(s₁, s₂) · R(θ)  =  [[s₁c²+s₂s², (s₂−s₁)cs, 0], [(s₂−s₁)cs, s₁s²+s₂c², 0], [0, 0, 1]]',
      modelMatrices: [
        {
          title: 'ضرب R(−45°) · S(1, 2) · R(45°) وتطبيقه على رؤوس مربع الوحدة',
          stepsStrip: ['1) R(+45°)', '2) S(1, 2)', '3) R(−45°)'],
          eq: [
            { label: 'M', rows: [['3/2', '1/2', '0'], ['1/2', '3/2', '0'], ['0', '0', '1']], hl: ['0,0', '0,1', '1,0', '1,1'] },
            { op: '×' },
            { label: 'Unit Sq', rows: [['0', '1', '1', '0'], ['0', '0', '1', '1'], ['1', '1', '1', '1']] },
            { op: '=' },
            { label: 'Stretched', rows: [['0', '1.5', '2', '0.5'], ['0', '0.5', '2', '1.5'], ['1', '1', '1', '1']], hl: ['0,1', '0,2', '1,2', '1,3'] }
          ]
        }
      ],
      plotKey: 'lp-12',
      finalAnswer: 'المربع (0,0),(1,0),(1,1),(0,1) يتحول إلى معين ممدود على القطر: (0,0), (1.5, 0.5), (2, 2), (0.5, 1.5) ✓.',
      trap: 'تصحيح سلايد 24 في Ch4 #4: العنصر (2,2) الصحيح هو s₁ sin²θ + s₂ cos²θ (السلايد عكست sin و cos فطلع نفس الناتج عند 45° فقط، لكن انتبه لباقي الزوايا!).',
      labUrl: 'study/cg/transform-2d-mastery.html',
      labLabel: 'افتح ورشة التحويلات 2D'
    },
    {
      id: 'lp-13',
      category: '2d',
      chapterLabel: 'الفصل 4 · محاضرة 13 (#5)',
      sourceBadge: 'اشتقاق المحاضرة (Ch4 #5 · ص 2–10)',
      statusBadge: 'اشتقاق مهم · تصحيح سلايدات 5/7/9',
      title: 'التركيب الثلاثي حول مركز الثقل: Scale(xc,yc) ← Rotate(xc,yc) ← Translate(tx,ty)',
      verbatim: 'Derive the composite 3×3 matrix M to (1) scale an object by (sx, sy) about centroid (xc, yc), (2) rotate it by θ about (xc, yc), and (3) translate it by (tx, ty).',
      whyExpected: 'المثال الكامل في أول 10 سلايدات من محاضرة الفصل 4 (#5) لاختبار ترتيب ضرب 3 مصفوفات مركّبة — ومعاه تصحيح 3 أخطاء مطبعية في سلايدات 5 و 7 و 9!',
      given: 'Order (Right → Left): M = T(tx, ty) · R(xc, yc, θ) · S(xc, yc, sx, sy)',
      formula: 'M = [[sx·c, −sy·s, xc(1−sx)c − yc(1−sy)s + xc(1−c) + yc·s + tx], [sx·s, sy·c, xc(1−sx)s + yc(1−sy)c + yc(1−c) − xc·s + ty], [0, 0, 1]]',
      modelMatrices: [
        {
          title: 'سلسلة المصفوفات الثلاث المصحّحة (نتيجة الضرب مطابقة لسلايد 10)',
          stepsStrip: ['1) S(xc,yc,sx,sy)', '2) R(xc,yc,θ)', '3) T(tx,ty)'],
          eq: [
            { label: 'T', rows: [['1', '0', 'tx'], ['0', '1', 'ty'], ['0', '0', '1']], hl: ['0,2', '1,2'] },
            { op: '×' },
            { label: 'R(xc,yc)', rows: [['c', '−s', 'xc(1−c)+yc·s'], ['s', 'c', 'yc(1−c)−xc·s'], ['0', '0', '1']], hl: ['0,2', '1,2'] },
            { op: '×' },
            { label: 'S(xc,yc)', rows: [['sx', '0', 'xc(1−sx)'], ['0', 'sy', 'yc(1−sy)'], ['0', '0', '1']], hl: ['0,2', '1,2'] }
          ]
        }
      ],
      plotKey: 'lp-10',
      finalAnswer: 'النقطة المرجعية (xc, yc) تبقى ثابتة أثناء التكبير والدوران ثم تُزاح أخيراً إلى (xc + tx, yc + ty) ✓.',
      trap: 'أخطاء سلايدات Ch4 #5: سلايد 5 كتبت xc(1−sy) بدل xc(1−sx)، وسلايد 7 و 9 كتبت +xc sinθ و −yc sinθ بدل الصحيح +yc sinθ و −xc sinθ (المؤكّد في سلايد 10)!',
      labUrl: 'study/cg/transform-2d-mastery.html',
      labLabel: 'افتح ورشة التحويلات 2D'
    },
    {
      id: 'lp-14',
      category: '2d',
      chapterLabel: 'الفصل 4 · محاضرة 13 (#5 · ص 25)',
      sourceBadge: 'تمرين المحاضرة (Ch4 #5 · سلايد 25)',
      statusBadge: 'تمرين محاضرة · فكرة جديدة',
      title: 'الانعكاس حول الأصل Ref(0,0) وحل تمرين الانعكاس حول نقطة عامة (3, 2)',
      verbatim: 'Exercise (Slide 25): Find the composite 3×3 matrix to reflect the 5-vertex polygon V1(5,1), V2(7,2), V3(7,3), V4(6,3), V5(5,4) about the arbitrary point (3, 2) and calculate the reflected vertices.',
      whyExpected: 'تمرين صريح في آخر سلايد من محاضرة الفصل 4 (#5) يختبر دمج ساندوتش النقطة مع الانعكاس حول الأصل (المكافئ لدوران 180° حول (3, 2))!',
      given: 'Center (xp, yp) = (3, 2)  |  Ref(0,0) = Ref(x)·Ref(y) = Ref(y)·Ref(x) = diag(−1, −1, 1)',
      formula: 'M = T(3, 2) · Ref(0, 0) · T(−3, −2) = [[−1, 0, 6], [0, −1, 4], [0, 0, 1]]  ⇒  (x\', y\') = (6 − x, 4 − y)',
      modelMatrices: [
        {
          title: 'ساندوتش الانعكاس حول النقطة (3, 2) وتطبيقه على الرؤوس الخمسة',
          stepsStrip: ['1) T(−3, −2)', '2) Ref(0, 0)', '3) T(+3, +2)'],
          eq: [
            { label: 'M', rows: [['−1', '0', '6'], ['0', '−1', '4'], ['0', '0', '1']], hl: ['0,0', '0,2', '1,1', '1,2'] },
            { op: '×' },
            { label: 'V1..V5', rows: [['5', '7', '7', '6', '5'], ['1', '2', '3', '3', '4'], ['1', '1', '1', '1', '1']] },
            { op: '=' },
            { label: 'V1\'..V5\'', rows: [['1', '−1', '−1', '0', '1'], ['3', '2', '1', '1', '0'], ['1', '1', '1', '1', '1']], hl: ['0,0', '0,4', '1,0', '1,4'] }
          ]
        }
      ],
      modelTable: {
        title: 'جدول الرؤوس الخمسة والتحقق بالمنتصف (Midpoint = (3, 2))',
        headers: ['Vertex', 'Original (x, y)', 'Reflected (6−x, 4−y)', 'Midpoint Check'],
        rows: [
          ['V1', '(5, 1)', '(1, 3)', '((5+1)/2, (1+3)/2) = (3, 2) ✓'],
          ['V2', '(7, 2)', '(−1, 2)', '((7−1)/2, (2+2)/2) = (3, 2) ✓'],
          ['V3', '(7, 3)', '(−1, 1)', '((7−1)/2, (3+1)/2) = (3, 2) ✓'],
          ['V4', '(6, 3)', '(0, 1)', '((6+0)/2, (3+1)/2) = (3, 2) ✓'],
          ['V5', '(5, 4)', '(1, 0)', '((5+1)/2, (4+0)/2) = (3, 2) ✓']
        ]
      },
      plotKey: 'lp-13',
      finalAnswer: 'المصفوفة [[−1, 0, 6], [0, −1, 4], [0, 0, 1]] والصور: V1\'(1,3), V2\'(−1,2), V3\'(−1,1), V4\'(0,1), V5\'(1,0) ✓.',
      trap: 'العمود الثالث هو [2xp, 2yp, 1]ᵀ = [6, 4, 1]ᵀ وليس [3, 2, 1]ᵀ (لأن −(−3)+3 = 6 و −(−2)+2 = 4)!',
      labUrl: 'study/cg/transform-2d-mastery.html',
      labLabel: 'افتح ورشة التحويلات 2D'
    },
    {
      id: 'lp-8',
      category: '3d',
      chapterLabel: 'الفصل 5 · محاضرة 9',
      sourceBadge: 'مثال المحاضرة (CG_09 · ص 5–24)',
      statusBadge: 'مسألة محاضرة 3D · متوقعة',
      title: 'تطبيق مصفوفات 4×4: الإزاحة، التحجيم، والدوران حول محور X (R3_x)',
      verbatim: 'Using 4×4 homogeneous matrices in a right-hand 3D coordinate system: (1) Translate P(2, 3, 4) by T(5, -2, 3) and find T⁻¹. (2) Scale P(3, 2, 4) by S(2, 3, 2) about fixed point (1, 1, 1). (3) Rotate P(2, 3, 4) by 90° CCW about the X-axis using R3_x(90°).',
      whyExpected: 'محاضرة 9 بتركّز على تحويلات 4×4 الثلاثة (Translation, Scaling, R3_x) ومعكوس كل مصفوفة.',
      given: 'P = [x, y, z, 1]ᵀ · R3_x(90°): cos90° = 0, sin90° = 1 (X stays fixed!)',
      formula: 'R3_x(θ): x\' = x,  y\' = y cosθ − z sinθ,  z\' = y sinθ + z cosθ',
      modelMatrices: [
        {
          title: 'Part 3 · 4×4 Rotation about X-axis: R3_x(90°) × P(2, 3, 4)',
          eq: [
            { label: 'R3_x(90°)', rows: [['1', '0', '0', '0'], ['0', '0', '−1', '0'], ['0', '1', '0', '0'], ['0', '0', '0', '1']], hl: ['0,0', '1,2', '2,1'] },
            { op: '×' },
            { label: 'P', rows: [['2'], ['3'], ['4'], ['1']] },
            { op: '=' },
            { label: 'P\'', rows: [['2'], ['−4'], ['3'], ['1']], hl: ['0,0', '1,0', '2,0'] }
          ]
        }
      ],
      modelTable: {
        title: 'ملخص نتائج المسائل الثلاث (4×4)',
        headers: ['Part', 'Transform & Inverse', 'Resulting Point'],
        rows: [
          ['1', 'T(5, −2, 3) · Inv: T(−5, +2, −3)', 'P\'(7, 1, 7)'],
          ['2', 'T(1,1,1)·S(2,3,2)·T(−1,−1,−1) · Inv: S(1/2,1/3,1/2)', 'P\'(5, 4, 7)'],
          ['3', 'R3_x(90°) · Inv: R3_x(−90°) = R3_xᵀ(90°)', 'P\'(2, −4, 3)']
        ]
      },
      plotKey: 'lp-8',
      finalAnswer: '(1) (7, 1, 7) · (2) (5, 4, 7) · (3) (2, −4, 3) · Pitch(X), Yaw(Y), Roll(Z).',
      trap: 'تنبيه سلايد 15: السلايد وصفت Scaling إنه rigid-body، لكن رياضياً فقط Translation و Rotation هما Rigid-Body!',
      labUrl: 'study/cg/transform-3d-mastery.html',
      labLabel: 'افتح ورشة التحويلات 3D'
    },
    {
      id: 'lp-9',
      category: '3d',
      chapterLabel: 'الفصل 5 · محاضرة 10',
      sourceBadge: 'أمثلة المحاضرة (CG_10 · ص 2–15)',
      statusBadge: 'محاضرة 10 · متوقعة جداً',
      title: 'الدوران 3D حول Y و Z (R3_y, R3_z) + القص ثلاثي الأبعاد 3D x-Shear بمعامل cot θ',
      verbatim: 'Using 4×4 homogeneous matrices from Chapter 5 Lecture #2: (1) Rotate P(1, 2, 3) by 90° CCW about the y-axis (R3_y) and write its inverse. (2) Rotate P(2, 3, 4) by 90° CCW about the z-axis (R3_z). (3) Apply 3D x-shear H_x(45°) (cot 45° = 1) to P(2, 3, 5) and prove H_x⁻¹(θ) = H_x(-θ).',
      whyExpected: 'المحاضرة العاشرة تغطي دوران Y (فخ الإشارة!) ودوران Z والقص ثلاثي الأبعاد 3D x-Shear بمعامل cot θ — من أهم التطبيقات الرقمية الجديدة.',
      given: 'R3_y(90°): cos=0, sin=1 (row1 +1, row3 −1) · H_x(45°): cot45° = 1 at (Row 1, Col 2)',
      formula: 'R3_y: x\'=x c+z s, y\'=y, z\'=−x s+z c   |   H_x(θ): x\'=x+y cotθ, y\'=y, z\'=z',
      modelMatrices: [
        {
          title: 'Part 1 · 4×4 Y-Axis Rotation (فخ +sin في صف 1 و −sin في صف 3): R3_y(90°) × P(1,2,3)',
          eq: [
            { label: 'R3_y(90°)', rows: [['0', '0', '+1', '0'], ['0', '1', '0', '0'], ['−1', '0', '0', '0'], ['0', '0', '0', '1']], hl: ['0,2', '1,1', '2,0'] },
            { op: '×' },
            { label: 'P', rows: [['1'], ['2'], ['3'], ['1']] },
            { op: '=' },
            { label: 'P\'', rows: [['3'], ['2'], ['−1'], ['1']], hl: ['0,0', '1,0', '2,0'] }
          ]
        },
        {
          title: 'Part 3 · 4×4 3D x-Shear Matrix: H_x(45°) × P(2, 3, 5) = (5, 3, 5)',
          eq: [
            { label: 'H_x(45°)', rows: [['1', '1', '0', '0'], ['0', '1', '0', '0'], ['0', '0', '1', '0'], ['0', '0', '0', '1']], hl: ['0,1'] },
            { op: '×' },
            { label: 'P', rows: [['2'], ['3'], ['5'], ['1']] },
            { op: '=' },
            { label: 'P\'', rows: [['5'], ['3'], ['5'], ['1']], hl: ['0,0'] }
          ]
        }
      ],
      modelTable: {
        title: 'ملخص المصفوفات الثلاث ومعكوساتها (CG_10 · ص 2–15)',
        headers: ['Part', 'Matrix & Inverse', 'Result'],
        rows: [
          ['1', 'R3_y(90°) · Inv: R3_y(−90°) = R3_yᵀ', 'P\'(3, 2, −1) (y ثابتة)'],
          ['2', 'R3_z(90°) · Inv: R3_z(−90°) = R3_zᵀ', 'P\'(−3, 2, 4) (z ثابتة)'],
          ['3', 'H_x(45°) · Inv: H_x(−45°) (−cot θ)', 'P\'(5, 3, 5) (y, z ثابتتان)']
        ]
      },
      plotKey: 'lp-9',
      finalAnswer: '(1) (3, 2, −1) · (2) (−3, 2, 4) · (3) (5, 3, 5) · وقص x ثم z يعطي قصاً في مستوى x-z.',
      trap: 'في H_x(θ) المعامل هو cot θ في (صف 1، عمود 2) وليس tan θ، ومعكوسه H_x(−θ) لأن cot(−θ) = −cot θ!',
      labUrl: 'study/cg/transform-3d-mastery.html',
      labLabel: 'افتح ورشة التحويلات 3D'
    },
    {
      id: 'lp-10',
      category: '3d',
      chapterLabel: 'الفصل 5 · محاضرة 10',
      sourceBadge: 'اشتقاق المحاضرة (CG_10 · ص 20 و 26 و 27)',
      statusBadge: 'اشتقاق محاضرة 10 · مضمون',
      title: 'تركيب التحويلات 3D: التحجيم غير المنتظم والدوران حول Z عند نقطة عامة (Slides 26–27)',
      verbatim: 'Derive the composite 4×4 matrices for: (a) 3D non-uniform scaling S(sx, sy, sz) w.r.t. general point (xg, yg, zg). (b) 3D rotation about the z-axis with general rotation point (tx, ty, tz), then rotate P(3, 1, 5) by 90° CCW about (1, 1, 2).',
      whyExpected: 'سلايدات 26 و 27 في محاضرة 10 تعرض الضرب التفصيلي على خطوتين (T·Transform ثم × T(−)) — وهو سؤال اشتقاق رئيسي ومباشر في الامتحان.',
      given: 'Order (Right-to-Left): M = T(+p_f) · [S or R3_z(θ)] · T(−p_f)',
      formula: 'Scale Col 4: [−xg·sx+xg, −yg·sy+yg, −zg·sz+zg, 1]ᵀ  |  Rz Col 4: [−tx·c+ty·s+tx, −tx·s−ty·c+ty, 0, 1]ᵀ',
      modelMatrices: [
        {
          title: '(a) المصفوفة المركّبة للتحجيم غير المنتظم 3D حول (xg, yg, zg) — Slide 26',
          stepsStrip: ['1) T(−xg,−yg,−zg)', '2) S(sx,sy,sz)', '3) T(+xg,+yg,+zg)'],
          eq: [
            { label: 'M_scale', rows: [['sx', '0', '0', '−xg·sx+xg'], ['0', 'sy', '0', '−yg·sy+yg'], ['0', '0', 'sz', '−zg·sz+zg'], ['0', '0', '0', '1']], hl: ['0,0', '1,1', '2,2', '0,3', '1,3', '2,3'] }
          ]
        },
        {
          title: '(b) المصفوفة المركّبة الصحيحة لدوران Z حول (tx, ty, tz) — Slide 27 (مصحّحة عن سلايد 24!)',
          stepsStrip: ['1) T(−tx,−ty,−tz)', '2) R3_z(θ)', '3) T(+tx,+ty,+tz)'],
          eq: [
            { label: 'M_z', rows: [['cosθ', '−sinθ', '0', '−tx·c+ty·s+tx'], ['sinθ', 'cosθ', '0', '−tx·s−ty·c+ty'], ['0', '0', '1', '0'], ['0', '0', '0', '1']], hl: ['0,3', '1,3', '2,2', '2,3'] }
          ]
        }
      ],
      modelTable: {
        title: 'تطبيق رقمي على M_z: دوران P(3, 1, 5) بزاوية 90° حول (1, 1, 2)',
        headers: ['Step', 'Computation', 'Value'],
        rows: [
          ['Col 4 (θ=90°)', 'r1: 0+1(1)+1=2 | r2: −1(1)−0+1=0 | r3: 0', '[2, 0, 0, 1]ᵀ'],
          ['Apply to P(3,1,5)', 'x\' = −1 + 2 = 1 · y\' = 3 + 0 = 3 · z\' = 5', 'P\'(1, 3, 5)'],
          ['Fixed Point Check', 'Apply M_z to (1,1,2) → (−1+2, 1, 2) = (1,1,2)', 'لم تتحرك ✓']
        ]
      },
      plotKey: 'lp-10',
      finalAnswer: 'الناتج P\'(1, 3, 5) مع بقاء النقطة الثابتة (1, 1, 2) ثابتة تماماً، والصف 3 هو [0, 0, 1, 0].',
      trap: 'تنبيه سلايد 24: فيها خطآن مطبعيان (كتبت xf بدل yf في صف 2 و [0,1,0,0] في صف 3) — التزم بالاشتقاق الصحيح في سلايد 27!',
      labUrl: 'study/cg/transform-3d-mastery.html',
      labLabel: 'افتح ورشة التحويلات 3D'
    },
    {
      id: 'lp-11',
      category: '3d',
      chapterLabel: 'الفصل 5 · محاضرة 10 (تمرين ص 25)',
      sourceBadge: 'تمرين المحاضرة (CG_10 · ص 25 + تصحيح ص 28–29)',
      statusBadge: 'تمرين المحاضرة · سؤال اشتقاق فاينل',
      title: 'حل تمرين سلايد 25: اشتقاق دوران X و Y حول نقطة عامة (a, b, c) + كشف تبديل سلايد 28 و 29',
      verbatim: 'Exercise (Slide 25): Derive the composite matrix for 3D rotation about x-axis and y-axis with general rotation point (a, b, c).',
      whyExpected: 'تمرين صريح ومخصص في سلايد 25 من محاضرة 10 واشتقاقه موجود في سلايد 28 و 29 — مع خطأ تبديل العنوانين في الـ PDF مما يجعله سؤال تمييز ذهبي في الفاينل!',
      given: 'M_x = T(a,b,c)·R3_x(θ)·T(−a,−b,−c)   |   M_y = T(a,b,c)·R3_y(θ)·T(−a,−b,−c)',
      formula: 'X-Axis: Row1=[1,0,0,0] (Slide 28)   |   Y-Axis: Row2=[0,1,0,0] (Slide 29)',
      modelMatrices: [
        {
          title: '1) دوران محور X حول (a, b, c) — المصفوفة المشتقة فعلياً في سلايد 28 (Row 1 ثابتة!)',
          eq: [
            { label: 'M_x', rows: [['1', '0', '0', '0'], ['0', 'cosθ', '−sinθ', '−b·c+c·s+b'], ['0', 'sinθ', 'cosθ', '−b·s−c·c+c'], ['0', '0', '0', '1']], hl: ['0,0', '0,3', '1,3', '2,3'] }
          ]
        },
        {
          title: '2) دوران محور Y حول (a, b, c) — المصفوفة المشتقة فعلياً في سلايد 29 (Row 2 ثابتة!)',
          eq: [
            { label: 'M_y', rows: [['cosθ', '0', '+sinθ', '−a·c−c·s+a'], ['0', '1', '0', '0'], ['−sinθ', '0', 'cosθ', '+a·s−c·c+c'], ['0', '0', '0', '1']], hl: ['1,1', '1,3', '0,3', '2,3'] }
          ]
        }
      ],
      modelTable: {
        title: 'دليل الإنقاذ السريع لمقارنة سلايدات 27 و 28 و 29 في محاضرة 10',
        headers: ['Slide', 'PDF Title', 'Actual Axis Derived', 'Fixed Row (Col 4 = 0)'],
        rows: [
          ['Slide 27', 'z-axis rotation', 'Z-Axis (صحيح ✓)', 'Row 3 = [0, 0, 1, 0]'],
          ['Slide 28', 'y-axis (عنوان مبدّل!)', 'X-Axis (R3_x)', 'Row 1 = [1, 0, 0, 0]'],
          ['Slide 29', 'x-axis (عنوان مبدّل!)', 'Y-Axis (R3_y)', 'Row 2 = [0, 1, 0, 0]']
        ]
      },
      plotKey: 'lp-10',
      finalAnswer: 'العمود 4 لدوران X: [0, −b cosθ+c sinθ+b, −b sinθ−c cosθ+c, 1]ᵀ · ولـ Y: [−a cosθ−c sinθ+a, 0, +a sinθ−c cosθ+c, 1]ᵀ.',
      trap: 'تحذير قاتل: في الـ PDF تبدّل عنوان سلايد 28 مع 29! اعتمد دائماً مكان الـ 1 الثابت: الصف 1 هو محور X والصف 2 هو محور Y!',
      labUrl: 'study/cg/transform-3d-mastery.html',
      labLabel: 'افتح ورشة التحويلات 3D'
    }
  ];

  /* 2. CLASSIFIED VERBATIM HIGH-FREQUENCY THEORY / MCQ / T-F / COMPLETE QUESTIONS
        Heavy Focus on 2025 & 2026 Exams + Exact Lecture Slides (Zero Ellipse!) */
  const EXPECTED_QUESTIONS = [
    /* ================= CHAPTER 1 (5 Questions) ================= */
    {
      id: 'eq-1',
      chapter: 'ch1',
      chapterLabel: 'الفصل 1',
      qType: 'complete',
      qTypeLabel: 'أكمل (Complete)',
      prob: 98,
      recent: true,
      recencyTag: 'فاينل 2026 · ميدتيرم 2025',
      sources: 'Final 2026 Q2.5 · Mid 2025 AI Q15 · CG_01 p.29',
      whyExpected: 'جاء في فاينل 2026 بالنص (Q2.5) وميدتيرم 2025 AI (Q15) وظهر في 12/12 امتحان — أهم تعريف في الفصل الأول وموجود بالنص في سلايد 29.',
      verbatim: 'In scan conversion, the main memory area that stores pixel color values before being sent to the screen is called the ______.',
      answer: 'Frame Buffer (or Refresh Buffer)',
      steps: [
        'الـ Frame Buffer هو منطقة الذاكرة المخصصة لتخزين مصفوفة ألوان وقيم البكسلات قبل عرضها على الشاشة.',
        'أصغر وحدة عنونة داخل الـ Frame Buffer والشاشة هي الـ Pixel (أو Pel).',
        'عدد البتّات المخصصة لكل بكسل يُسمّى Depth (أو Precision) وعند 24-bit يعطي Full-Color.'
      ]
    },
    {
      id: 'eq-2',
      chapter: 'ch1',
      chapterLabel: 'الفصل 1',
      qType: 'mcq',
      qTypeLabel: 'اختياري (MCQ)',
      prob: 96,
      recent: true,
      recencyTag: 'فاينل 2026 · ميدتيرم نوفمبر 2026',
      sources: 'Mid Nov 2026 Q5 · Final 2026 Q1.16 · Final 2024 · CG_01 p.44',
      whyExpected: 'جاء حرفياً في ميدتيرم نوفمبر 2026 (Q5) وفاينل 2026 (Q1.16) وتكرر في 7 امتحانات سابقة لأنه رقم صريح ومباشر في سلايد 44 من المحاضرة الأولى.',
      verbatim: 'The visible spectrum ranges approximately from ______.',
      options: ['A) 100–200 nm', 'B) 350–780 nm', 'C) 200–400 nm', 'D) 450–900 nm'],
      answer: 'B) 350–780 nm',
      steps: [
        'الطيف الكهرومغناطيسي المرئي للعين البشرية يمتد من 350 نانومتر (البنفسجي) إلى 780 نانومتر (الأحمر).',
        'بدون مصدر ضوء في هذا النطاق تكون الصورة مظلمة تماماً (Nothing visible).'
      ]
    },
    {
      id: 'eq-3',
      chapter: 'ch1',
      chapterLabel: 'الفصل 1',
      qType: 'mcq',
      qTypeLabel: 'اختياري (MCQ)',
      prob: 95,
      recent: true,
      recencyTag: 'فاينل 2026 بالنص',
      sources: 'Final 2026 Q1.15 · CG_01 p.29',
      whyExpected: 'جاء بالنص الحرفي في فاينل 2026 (Q1.15) وهو أول تعريف أساسي في سلايد 29 بمحاضرة 1.',
      verbatim: 'The smallest addressable unit on a display screen is called a ______.',
      options: ['A) Byte', 'B) Line', 'C) Resolution', 'D) Pixel'],
      answer: 'D) Pixel',
      steps: [
        'الـ Pixel (اختصار Picture Element أو Pel) هو أصغر عنصر صورة يمكن عنونته والتحكم في لونه على الشاشة.',
        'لا تخلط مع Resolution (وهي عدد البكسلات الكلي أفقياً × رأسياً مثل 1280 × 1024).'
      ]
    },
    {
      id: 'eq-4',
      chapter: 'ch1',
      chapterLabel: 'الفصل 1',
      qType: 'mcq',
      qTypeLabel: 'اختياري (MCQ)',
      prob: 93,
      recent: true,
      recencyTag: 'ميدتيرم 2025 بالنص',
      sources: 'Mid 2025 AI Q6 · CG_01 p.29–30',
      whyExpected: 'جاء بالنص الحرفي من سلايد 29 في ميدتيرم 2025 AI (Q6) ويتكرر دائماً بجانب سؤال عدد البتات لكل قناة في نظام 24-bit.',
      verbatim: '______, of the frame buffer, defined as the number of bits that are used for each pixel.',
      options: ['A) The view', 'B) The GPU', 'C) The memory', 'D) The depth'],
      answer: 'D) The depth',
      steps: [
        'عمق مخزن الإطار (The depth / precision) = عدد البتات المخصصة لكل بكسل واحد.',
        'إذا كان العمق n بت، فإن عدد الألوان الممكنة هو 2^n (عند 24-bit يكون 2^24 ≈ 16.7 مليون لون).'
      ]
    },
    {
      id: 'eq-5',
      chapter: 'ch1',
      chapterLabel: 'الفصل 1',
      qType: 'tf',
      qTypeLabel: 'صح وغلط (T/F)',
      prob: 90,
      recent: true,
      recencyTag: 'ميدتيرم 2025 بالنص',
      sources: 'Mid 2025 General Q17 · CG_01 p.34–35',
      whyExpected: 'جاء بالنص في صح وغلط ميدتيرم 2025 العام (Q17) وهو مأخوذ مباشرة من رسمة وشرح الـ CRT في سلايدات 34–35.',
      verbatim: 'CRT monitors use electron beams for display.',
      options: ['True', 'False'],
      answer: 'True',
      steps: [
        'شاشات CRT (Cathode-Ray Tube) تعتمد على مدفع إلكتروني (Electron Gun) يطلق حزمة إلكترونات تُوجَّه بملفات انحراف X و Y.',
        'عندما تصطدم حزمة الإلكترونات بطبقة الفوسفور (Phosphor Coating) تضيء الشاشة.'
      ]
    },

    /* ================= CHAPTER 2 (9 Questions) ================= */
    {
      id: 'eq-6',
      chapter: 'ch2',
      chapterLabel: 'الفصل 2',
      qType: 'mcq',
      qTypeLabel: 'اختياري (MCQ)',
      prob: 98,
      recent: true,
      recencyTag: 'ميدتيرم نوفمبر 2026 · 13/13 امتحان',
      sources: 'Mid Nov 2026 Q11 · Mid 2025 AI Q9 · Final 2024 Q67 · CG_02 p.10',
      whyExpected: 'أشهر سؤال اختياري في المادة كلها — عاد بالنص الحرفي في ميدتيرم نوفمبر 2026 (Q11) وتكرر في ميدتيرم 2025 AI وفاينل 2024 و 2023!',
      verbatim: 'The ______ functions enable us to communicate with the window system, to initialize our programs, and to deal with any errors that take place during the execution of our programs.',
      options: ['A) Attribute', 'B) Control', 'C) Viewing', 'D) Input'],
      answer: 'B) Control',
      steps: [
        'دوال التحكم (Control functions) مسؤولة عن: التواصل مع نظام النوافذ + تهيئة البرنامج + معالجة أخطاء التشغيل.',
        'ميّزها عن: Primitive (ماذا نرسم WHAT)، Attribute (كيف يُعرض HOW)، Viewing (زاوية الكاميرا).'
      ]
    },
    {
      id: 'eq-7',
      chapter: 'ch2',
      chapterLabel: 'الفصل 2',
      qType: 'mcq',
      qTypeLabel: 'اختياري (MCQ)',
      prob: 96,
      recent: true,
      recencyTag: 'فاينل 2026 بالنص',
      sources: 'Final 2026 Q1.12 · CG_02 p.9',
      whyExpected: 'جاء حرفياً في فاينل 2026 (Q1.12) بنص سلايد 9 من محاضرة 2 ضمن مجموعة الدوال السبعة المضمونة في كل امتحان.',
      verbatim: '______ functions allow us to specify various views.',
      options: ['A) Transformation', 'B) Primitive', 'C) Attribute', 'D) Viewing'],
      answer: 'D) Viewing',
      steps: [
        'دوال الرؤية (Viewing functions) تحدد موضع واتجاه الكاميرا وزاوية المشاهدة (Specify various views).',
        'أما Transformation functions فمخصصة للتحويلات الهندسية مثل Rotation و Translation و Scaling.'
      ]
    },
    {
      id: 'eq-8',
      chapter: 'ch2',
      chapterLabel: 'الفصل 2',
      qType: 'mcq',
      qTypeLabel: 'اختياري (MCQ)',
      prob: 95,
      recent: true,
      recencyTag: 'ميدتيرم نوفمبر 2026 · فاينل 2026',
      sources: 'Mid Nov 2026 Q9 · Mid 2025 General Q5 · Final 2026 Q2.10 · CG_02 p.7 & 30',
      whyExpected: 'جاء بالنص في ميدتيرم نوفمبر 2026 (Q9) وميدتيرم 2025 العام (Q5) وكأكمل في فاينل 2026 (Q2.10) بنفس الجملة من سلايدات 7 و 30!',
      verbatim: 'Attribute functions determine:',
      options: ['A) The input from mouse', 'B) The view of the camera', 'C) How objects are displayed', 'D) The order of rendering'],
      answer: 'C) How objects are displayed',
      steps: [
        'القاعدة الذهبية في محاضرة 2: Primitive تحدد (WHAT يُرسم) و Attribute تحدد (HOW يُعرض الكائن: اللون، السمك، النمط).',
        'إدخال الماوس يتبع Input functions، ورؤية الكاميرا تتبع Viewing functions.'
      ]
    },
    {
      id: 'eq-9',
      chapter: 'ch2',
      chapterLabel: 'الفصل 2',
      qType: 'mcq',
      qTypeLabel: 'اختياري (MCQ)',
      prob: 95,
      recent: true,
      recencyTag: 'فاينل 2026 · ميدتيرم 2025',
      sources: 'Final 2026 Q1.10 · Mid 2025 General Q9 & Q10 · CG_02 p.35–37',
      whyExpected: 'تكرر في فاينل 2026 (Q1.10) وفي ميدتيرم 2025 العام والذكاء الاصطناعي (Q9–Q12) — ثوابت مقارنة RGB مقابل CMYK.',
      verbatim: 'The color model used for printing purposes is ______.',
      options: ['A) HSV', 'B) RGB', 'C) CMYK', 'D) HSL'],
      answer: 'C) CMYK',
      steps: [
        'نظام CMY / CMYK هو النظام الطرحي (Subtractive) المخصص للطباعة بالأحبار؛ وتقاطع ألوانه الأساسية ينتج الأسود (Black).',
        'أما RGB فهو النظام الجمعي (Additive) المخصص لشاشات الحاسوب (Computer Display) وتقاطعه ينتج الأبيض (White).'
      ]
    },
    {
      id: 'eq-10',
      chapter: 'ch2',
      chapterLabel: 'الفصل 2',
      qType: 'mcq',
      qTypeLabel: 'اختياري (MCQ)',
      prob: 93,
      recent: true,
      recencyTag: 'ميدتيرم 2025 بالنص',
      sources: 'Mid 2025 General Q4 & Q6 · CG_02 p.40–41',
      whyExpected: 'سؤال حسابي مباشر من سلايد 40 جاء في ميدتيرم 2025 العام (Q4) بجانب سؤال A = 0.0 للشفافية (Q6).',
      verbatim: 'How many bits does each RGB component have in a 24-bit system?',
      options: ['A) 2', 'B) 4', 'C) 8', 'D) 16'],
      answer: 'C) 8',
      steps: [
        'نظام الألوان الكامل 24-bit (True Color) يقسم الـ 24 بت بالتساوي على 3 قنوات (R, G, B) ← 24 ÷ 3 = 8 bits لكل قناة.',
        'كل قناة تعطي 2^8 = 256 درجة، وإجمالي الألوان = 2^24 ≈ 16.7 مليون لون.'
      ],
      trap: 'في نفس امتحان ميدتيرم 2025 سأل أيضاً: What does A = 0.0 represent? والإجابة: Fully transparent (بينما A = 1.0 معتم تماماً Opaque)!'
    },
    {
      id: 'eq-11',
      chapter: 'ch2',
      chapterLabel: 'الفصل 2',
      qType: 'mcq',
      qTypeLabel: 'اختياري (MCQ)',
      prob: 92,
      recent: true,
      recencyTag: 'فاينل 2026 بالنص',
      sources: 'Final 2026 Q1.1 · CG_02 p.16–23',
      whyExpected: 'أول سؤال اختياري في فاينل 2026 (Q1.1) مأخوذ مباشرة من سلايد تقريب الكرة بالمضلعات في محاضرة 2.',
      verbatim: 'Sphere approximation with quadrilateral means representing a sphere surface using many small ______ patches.',
      options: ['A) Quads', 'B) Triangles', 'C) Circles', 'D) Lines'],
      answer: 'A) Quads',
      steps: [
        'كلمة Quadrilateral تعني مضلع رباعي الأضلاع (4-sided polygon) واختصارها في الرسوميات هو Quads.',
        'وعند تقسيم المضلعات لمثلثات (Triangulation) نضمن دائماً 3 خصائص: Simple و Flat و Convex.'
      ]
    },
    {
      id: 'eq-12',
      chapter: 'ch2',
      chapterLabel: 'الفصل 2',
      qType: 'complete',
      qTypeLabel: 'أكمل (Complete)',
      prob: 95,
      recent: true,
      recencyTag: 'فاينل 2026 · ميدتيرم 2025',
      sources: 'Final 2026 Q2.3 · Mid 2025 General Q3 · CG_02 p.16',
      whyExpected: 'جملة سلايد 16 بالنص الحرفي — جاءت أكمل في فاينل 2026 (Q2.3) واختياري في ميدتيرم 2025 العام (Q3).',
      verbatim: '______ play a special role in computer graphics because we can display them rapidly and use them to approximate arbitrary surfaces.',
      answer: 'Polygons',
      steps: [
        'المضلعات (Polygons) سريعة الرسم على الهاردوير وتستخدم لتقريب أي سطح منحني.',
        'تُعرض بـ 3 طرق: حواف فقط (Edges only)، ممتلئة بلون/نمط (Filled)، أو ممتلئة مع/بدون إظهار الحواف.'
      ]
    },
    {
      id: 'eq-13',
      chapter: 'ch2',
      chapterLabel: 'الفصل 2',
      qType: 'tf',
      qTypeLabel: 'صح وغلط (T/F)',
      prob: 94,
      recent: true,
      recencyTag: 'ميدتيرم 2025 بالنص',
      sources: 'Mid 2025 General Q19 · CG_02 p.35–36',
      whyExpected: 'سؤال صح وغلط فخ مباشر جاء في ميدتيرم 2025 العام (Q19) لاختبار التفرقة بين Additive و Subtractive.',
      verbatim: 'RGB is a subtractive color system.',
      options: ['True', 'False'],
      answer: 'False',
      steps: [
        'العبارة خطأ (False): نظام RGB هو نظام جمعي (Additive) يجمع أضواء الشاشة لينتج اللون الأبيض.',
        'النظام الطرحي (Subtractive) هو CMY / CMYK المستخدم في الطباعة بالأحبار.'
      ]
    },
    {
      id: 'eq-14',
      chapter: 'ch2',
      chapterLabel: 'الفصل 2',
      qType: 'tf',
      qTypeLabel: 'صح وغلط (T/F)',
      prob: 92,
      recent: true,
      recencyTag: 'ميدتيرم 2025 بالنص',
      sources: 'Mid 2025 General Q18 & Q20 · CG_02 p.10 & 27',
      whyExpected: 'جاء حرفياً في صح وغلط ميدتيرم 2025 العام (Q18) بنص سلايد 27 من محاضرة 2 (و Q20 عن Control functions).',
      verbatim: 'Raster characters are stored as bit blocks.',
      options: ['True', 'False'],
      answer: 'True',
      steps: [
        'العبارة صحيحة (True): في Raster Text يُخزّن كل حرف كمستطيل بتات (Bit Block) ويُنقل بسرعة عبر BitBlt.',
        'عيبه الوحيد أنه يبكسل عند التكبير (Blocky when scaled)، عكس Stroke Text المبني هندسياً بالخطوط والمنحنيات.'
      ]
    },

    /* ================= CHAPTER 3 (8 Questions) ================= */
    {
      id: 'eq-15',
      chapter: 'ch3',
      chapterLabel: 'الفصل 3',
      qType: 'mcq',
      qTypeLabel: 'اختياري (MCQ)',
      prob: 98,
      recent: true,
      recencyTag: 'فاينل 2026 بالنص',
      sources: 'Final 2026 Q1.8 · CG_03 p.14',
      whyExpected: 'جاء حرفياً في فاينل 2026 (Q1.8) وبصيغة صح وغلط في ميدتيرم 2025 العام (Q13) — جوهر خوارزمية Bresenham.',
      verbatim: 'Bresenham\'s line algorithm uses only ______.',
      options: ['A) Floating-point multiplication', 'B) Trigonometric functions', 'C) Integer addition', 'D) Division operations'],
      answer: 'C) Integer addition',
      steps: [
        'السبب الرئيسي لسرعة خوارزمية Bresenham هو اعتمادها حصراً على عمليات الأعداد الصحيحة التزايدية (Integer addition / subtraction).',
        'تتجنب تماماً الكسور العشرية (Floating-point) والقسمة والدوال المثلثية البطيئة.'
      ]
    },
    {
      id: 'eq-16',
      chapter: 'ch3',
      chapterLabel: 'الفصل 3',
      qType: 'mcq',
      qTypeLabel: 'اختياري (MCQ)',
      prob: 97,
      recent: true,
      recencyTag: 'فاينل 2026 · ميدتيرم 2025',
      sources: 'Final 2026 Q1.5 · Mid 2025 AI Q14 · CG_03 p.25',
      whyExpected: 'معادلات معامل القرار في Bresenham جاءت في فاينل 2026 (Q1.5) وميدتيرم 2025 AI (Q14) مباشرة من سلايد 25!',
      verbatim: 'If the decision parameter in Bresenham\'s line algorithm p_k >= 0, the next parameter p_{k+1} is ______.',
      options: ['A) p_k + 2Δy − 2Δx', 'B) p_k + 2Δx', 'C) p_k + 2Δy', 'D) p_k + 2Δy + 2Δx'],
      answer: 'A) p_k + 2Δy − 2Δx',
      steps: [
        'للميل القياسي 0 < m < 1: البداية p₀ = 2Δy − Δx.',
        'إذا كان p_k ≥ 0 نختار (x_k+1, y_k+1) ويكون التحديث p_{k+1} = p_k + 2Δy − 2Δx.',
        'أما إذا كان p_k < 0 فنثبت y ويكون التحديث p_{k+1} = p_k + 2Δy فقط.'
      ]
    },
    {
      id: 'eq-17',
      chapter: 'ch3',
      chapterLabel: 'الفصل 3',
      qType: 'mcq',
      qTypeLabel: 'اختياري (MCQ)',
      prob: 97,
      recent: true,
      recencyTag: 'فاينل 2026 · ميدتيرم 2025',
      sources: 'Final 2026 Q1.2 & Q1.6 · Mid 2025 AI Q7 & Q19 · CG_04 p.12–15',
      whyExpected: 'تكرر مرتين في فاينل 2026 (Q1.2 و Q1.6) ومرتين في ميدتيرم 2025 AI (Q7 و Q19) — مضمون تقريباً في كل ورقة!',
      verbatim: 'The midpoint circle algorithm reduces computation by drawing only ______.',
      options: ['A) One quadrant', 'B) One octant', 'C) One semicircle', 'D) Full circle directly'],
      answer: 'B) One octant',
      steps: [
        'الدائرة تتمتع بـ 8-Way Symmetry، لذلك نحسب ثُمن واحد فقط (One octant = 1/8 من الدائرة) مما يقلل الحسابات 8 أضعاف.',
        'نبدأ من (0, r) بمعامل قرار p₀ = 1 − r ونتوقف فور وصول x ≥ y.'
      ]
    },
    {
      id: 'eq-18',
      chapter: 'ch3',
      chapterLabel: 'الفصل 3',
      qType: 'mcq',
      qTypeLabel: 'اختياري (MCQ)',
      prob: 92,
      recent: true,
      recencyTag: 'ميدتيرم 2025 بالنص',
      sources: 'Mid 2025 AI Q8 & Q13 · CG_03 p.25–26',
      whyExpected: 'مسألة اختياري سريعة لحالة الميل الحاد (m > 1) جاءت بالنص في ميدتيرم 2025 AI (Q8) لتختبر تبديل x و y.',
      verbatim: 'If a line is to be drawn from (2, 3) to (5, 8) using Bresenham\'s line drawing algorithm, the third point to be plotted is ______.',
      options: ['A) (3, 5)', 'B) (3, 6)', 'C) (4, 7)', 'D) (4, 8)'],
      answer: 'A) (3, 5)',
      steps: [
        'نحسب Δx = 3 و Δy = 5 ← الميل m = 5/3 > 1؛ إذن نبدّل دور x و y (تزيد y بمقدار 1 كل خطوة، و p₀ = 2Δx − Δy = 6 − 5 = 1).',
        'النقطة 1: (2, 3) ← p₀ = 1 ≥ 0 ← النقطة 2: (3, 4) و p₁ = 1 + 6 − 10 = −3.',
        'بما أن p₁ = −3 < 0 نثبّت x = 3 ونرفع y = 5 ← النقطة الثالثة هي (3, 5) ✓.'
      ]
    },
    {
      id: 'eq-19',
      chapter: 'ch3',
      chapterLabel: 'الفصل 3',
      qType: 'tf',
      qTypeLabel: 'صح وغلط (T/F)',
      prob: 95,
      recent: true,
      recencyTag: 'ميدتيرم 2025 بالنص',
      sources: 'Mid 2025 General Q13 · CG_03 p.14',
      whyExpected: 'سؤال صح وغلط ثابت جاء بالنص في ميدتيرم 2025 العام (Q13) ويختبر أهم ميزة لـ Bresenham.',
      verbatim: 'Bresenham\'s algorithm uses floating-point arithmetic.',
      options: ['True', 'False'],
      answer: 'False',
      steps: [
        'العبارة خطأ (False): خوارزمية Bresenham صُممت خصيصاً لإلغاء الكسور (Floating-point) والاعتماد على الأعداد الصحيحة فقط (Integer arithmetic).'
      ]
    },
    {
      id: 'eq-20',
      chapter: 'ch3',
      chapterLabel: 'الفصل 3',
      qType: 'tf',
      qTypeLabel: 'صح وغلط (T/F)',
      prob: 94,
      recent: true,
      recencyTag: 'ميدتيرم 2025 بالنص',
      sources: 'Mid 2025 General Q14 · CG_04 p.12–15',
      whyExpected: 'أشهر فخ صح وغلط في الفصل الثالث — جاء بالنص في ميدتيرم 2025 العام (Q14) يبدّل Octant بـ Quadrant!',
      verbatim: 'Only the first quadrant needs to be computed in Bresenham\'s circle algorithm.',
      options: ['True', 'False'],
      answer: 'False',
      steps: [
        'العبارة خطأ (False): في الدائرة نحسب الثُمن الأول فقط (First Octant: من 0° إلى 45° أي x = 0 حتى x = y) وليس الربع الأول (Quadrant)!'
      ]
    },
    {
      id: 'eq-21',
      chapter: 'ch3',
      chapterLabel: 'الفصل 3',
      qType: 'tf',
      qTypeLabel: 'صح وغلط (T/F)',
      prob: 92,
      recent: true,
      recencyTag: 'ميدتيرم 2025 بالنص',
      sources: 'Mid 2025 General Q11 & Q16 · CG_04 p.13–14',
      whyExpected: 'جاء حرفياً في ميدتيرم 2025 العام (Q11) — يختبر فهم إن النقطة الواحدة بتولّد 7 نقاط غيرها (المجموع 8).',
      verbatim: 'In circle, the point (x, y) maps to 7 other points using symmetry.',
      options: ['True', 'False'],
      answer: 'True',
      steps: [
        'العبارة صحيحة (True): بفضل التماثل الثماني (8-Way Symmetry)، كل نقطة (x, y) محسوبة في الثُمن الأول تنتج 7 نقاط متماثلة أخرى ليصبح المجموع 8 نقاط: (±x, ±y) و (±y, ±x).'
      ]
    },
    {
      id: 'eq-22',
      chapter: 'ch3',
      chapterLabel: 'الفصل 3',
      qType: 'tf',
      qTypeLabel: 'صح وغلط (T/F)',
      prob: 89,
      recent: true,
      recencyTag: 'ميدتيرم 2025 بالنص',
      sources: 'Mid 2025 General Q15 · CG_03 p.8–9',
      whyExpected: 'جاء في صح وغلط ميدتيرم 2025 العام (Q15) وهو فخ عكس الكلمة من سلايدات 8–9 بمحاضرة 3.',
      verbatim: 'Jaggies are more visible at high resolution.',
      options: ['True', 'False'],
      answer: 'False',
      steps: [
        'العبارة خطأ (False): التدرج المشرشر (Jaggies / Stair-step effect) يكون أقل وضوحاً (Less visible) في الدقة العالية لأن البكسلات أصغر، ويظهر بوضوح في الدقة المنخفضة.'
      ]
    },

    /* ================= CHAPTER 4 (7 Questions) ================= */
    {
      id: 'eq-23',
      chapter: 'ch4',
      chapterLabel: 'الفصل 4',
      qType: 'mcq',
      qTypeLabel: 'اختياري (MCQ)',
      prob: 98,
      recent: true,
      recencyTag: 'فاينل 2026 بالنص',
      sources: 'Final 2026 Q1.7 · CG_07 p.10–15',
      whyExpected: 'جاء بالنص في فاينل 2026 (Q1.7) وتكرر في 10/12 امتحان — القاعدة الذهبية لترتيب ضرب المصفوفات من اليمين لليسار!',
      verbatim: 'Composite transformation T · R means ______.',
      options: ['A) Scale then rotate', 'B) Translate then rotate', 'C) Rotate then translate', 'D) Rotate then scale'],
      answer: 'C) Rotate then translate',
      steps: [
        'مع متجهات الأعمدة P\' = T · R · P = T · (R · P)، المصفوفة الأقرب للنقطة (على اليمين) تتنفذ أولاً.',
        'إذن ننفذ الدوران R أولاً ثم الإزاحة T ← Rotate then translate.'
      ]
    },
    {
      id: 'eq-24',
      chapter: 'ch4',
      chapterLabel: 'الفصل 4',
      qType: 'mcq',
      qTypeLabel: 'اختياري (MCQ)',
      prob: 96,
      recent: true,
      recencyTag: 'فاينل 2026 بالنص',
      sources: 'Final 2026 Q1.11 & Q2.6 · CG_06 p.19',
      whyExpected: 'ظهر مرتين في فاينل 2026 (Q1.11 اختياري و Q2.6 أكمل) — جوهر الإحداثيات المتجانسة 3×3 في محاضرة 6.',
      verbatim: 'Expressing positions in homogeneous coordinates allows us to represent all geometric transformation equations as matrix ______.',
      options: ['A) subtraction', 'B) addition', 'C) multiplications', 'D) division'],
      answer: 'C) multiplications',
      steps: [
        'إضافة الإحداثي الثالث 1 → [x, y, 1]ᵀ يحول الإزاحة (اللي كانت جمع) لضرب مصفوفة 3×3 مثل الدوران والتكبير.',
        'وبالتالي كل التحويلات الهندسية تتوحد كعمليات ضرب مصفوفات (Matrix multiplications) فقط.'
      ]
    },
    {
      id: 'eq-25',
      chapter: 'ch4',
      chapterLabel: 'الفصل 4',
      qType: 'mcq',
      qTypeLabel: 'اختياري (MCQ)',
      prob: 95,
      recent: true,
      recencyTag: 'فاينل 2026 بالنص',
      sources: 'Final 2026 Q1.4, Q1.19 & Q1.20 · CG_07 p.3–6',
      whyExpected: 'التحجيم Scaling جاء في 3 أسئلة اختياري بفاينل 2026 (Q1.4 و Q1.19 و Q1.20) بين التعريف والتطبيق المباشر!',
      verbatim: 'Which transformation changes the size of an object?',
      options: ['A) Rotation', 'B) Translation', 'C) Reflection', 'D) Scaling'],
      answer: 'D) Scaling',
      steps: [
        'التحويل الوحيد الذي يغيّر حجم الجسم (تكبير s > 1 أو تصغير s < 1) هو Scaling.',
        'تطبيق فاينل 2026: Scaling by (2, 4) على (3, 3) يعطي (6, 12) · و Uniform scaling بمعامل 3 على (2, −1) يعطي (6, −3).'
      ]
    },
    {
      id: 'eq-26',
      chapter: 'ch4',
      chapterLabel: 'الفصل 4',
      qType: 'mcq',
      qTypeLabel: 'اختياري (MCQ)',
      prob: 95,
      recent: true,
      recencyTag: 'فاينل 2026 بالنص',
      sources: 'Final 2026 Q1.9, Q1.13, Q1.14, Q1.17 · CG_06–07',
      whyExpected: 'جاء في 5 أسئلة اختياري رقمية سريعة في فاينل 2026 (انعكاس Y، إزاحة، دوران 180°، وإشارة الزاوية السالبة)!',
      verbatim: 'Reflection about the y-axis maps (3, 4) to ______.',
      options: ['A) (-3, 4)', 'B) (3, -4)', 'C) (-3, -4)', 'D) (4, 3)'],
      answer: 'A) (-3, 4)',
      steps: [
        'الانعكاس حول محور Y يقلب إشارة X فقط: (x, y) → (−x, y) ← (3, 4) تصبح (−3, 4).',
        'تذكّر باقي ثوابت فاينل 2026: دوران 180° يعكس الإشارتين (5, −3) → (−5, 3) · والزاوية السالبة تعني Clockwise.'
      ]
    },
    {
      id: 'eq-27',
      chapter: 'ch4',
      chapterLabel: 'الفصل 4',
      qType: 'mcq',
      qTypeLabel: 'اختياري (MCQ)',
      prob: 93,
      recent: true,
      recencyTag: 'فاينل 2026 · فاينل 2024',
      sources: 'Final 2024 Q15 · Final 2026 Q4.1 · CG_07 p.12',
      whyExpected: 'جاء كاختياري في فاينل 2024 (Q15) وكإثبات مقالي في فاينل 2026 (Q4.1) ومأخوذ بالنص من سلايد 12 بمحاضرة 7!',
      verbatim: 'Two consecutive rotation transformations R(θ₁) and R(θ₂) are ______.',
      options: ['A) Additive', 'B) Multiplicative', 'C) Subtractive', 'D) None of the above'],
      answer: 'A) Additive',
      steps: [
        'دورانان متتاليان يُجمعان في الزاوية: R(θ₂) · R(θ₁) = R(θ₁ + θ₂) ← إذن الدوران Additive (وكذلك الإزاحة Translation).',
        'أما التحجيم Scaling فهو ضربي (Multiplicative): S(s_x2, s_y2) · S(s_x1, s_y1) = S(s_x1·s_x2, s_y1·s_y2).'
      ]
    },
    {
      id: 'eq-28',
      chapter: 'ch4',
      chapterLabel: 'الفصل 4',
      qType: 'complete',
      qTypeLabel: 'أكمل (Complete)',
      prob: 96,
      recent: true,
      recencyTag: 'فاينل 2026 بالنص',
      sources: 'Final 2026 Q2.2, Q2.7 & Q2.8 · CG_07 p.10–14',
      whyExpected: 'جاءت كـ 3 أسئلة أكمل متتالية في فاينل 2026 (Q2.2 و Q2.7 و Q2.8) — أهم 3 كلمات حفظ في الفصل الرابع.',
      verbatim: 'The order of composite transformations is important because matrix multiplication is not ______, and rotating an object by θ then by −θ yields the ______ matrix.',
      answer: 'Commutative  ·  Identity (I)',
      steps: [
        'ضرب المصفوفات غير إبدالي (Not commutative): يعني T · R ≠ R · T.',
        'R(θ) · R(−θ) = R(0) = I (مصفوفة الوحدة Identity Matrix).',
        'الإزاحة Translation هي Rigid-body transformation تحرك الجسم بدون تشويه (Q2.7).'
      ]
    },
    {
      id: 'eq-29',
      chapter: 'ch4',
      chapterLabel: 'الفصل 4',
      qType: 'complete',
      qTypeLabel: 'أكمل (Complete)',
      prob: 94,
      recent: true,
      recencyTag: 'فاينل 2026 بالنص',
      sources: 'Final 2026 Q2.4 · CG_07 p.13–15',
      whyExpected: 'سؤال أكمل نصي مباشر في فاينل 2026 (Q2.4) يلخص خطوات ساندوتش الدوران حول Pivot Point.',
      verbatim: 'To rotate a point around an arbitrary pivot (not the origin), you must first ______ the point, then rotate, then ______ back.',
      answer: 'translate (to the origin)  ·  translate (back to the pivot)',
      steps: [
        'الترتيب من اليمين لليسار: M = T(x_c, y_c) · R(θ) · T(−x_c, −y_c).',
        'الخطوة 1: انقل نقطة الارتكاز للأصل (translate) → الخطوة 2: دوّر بزاوية θ → الخطوة 3: رجّعها تاني (translate back).'
      ]
    },

    /* ================= CHAPTER 5 (3 Questions) ================= */
    {
      id: 'eq-30',
      chapter: 'ch5',
      chapterLabel: 'الفصل 5',
      qType: 'mcq',
      qTypeLabel: 'اختياري (MCQ)',
      prob: 90,
      recent: false,
      recencyTag: 'محاضرة 9 بالنص',
      sources: 'CG_09 Slide 20 · Final 2020 & 2021',
      whyExpected: 'أشهر سؤال نظري مباشر في محاضرة 9 (رسمة الطيارة سلايد 20) للربط بين محاور 3D ومسميات الدوران.',
      verbatim: 'In 3D transformations, rotations about the X, Y, and Z axes are named respectively ______.',
      options: ['A) Roll, Pitch, Yaw', 'B) Pitch, Yaw, Roll', 'C) Yaw, Roll, Pitch', 'D) Pitch, Roll, Yaw'],
      answer: 'B) Pitch, Yaw, Roll',
      steps: [
        'مسميات الدوران الثلاثي في سلايد 20 (رسمة الطيارة): Pitch حول محور X، و Yaw حول محور Y، و Roll حول محور Z.',
        'معكوس أي مصفوفة دوران 3D يُحسب بعكس إشارة الزاوية R3_x(−θ) أو بأخذ مدوّرها R3_xᵀ(θ).'
      ]
    },
    {
      id: 'eq-31',
      chapter: 'ch5',
      chapterLabel: 'الفصل 5',
      qType: 'tf',
      qTypeLabel: 'صح وغلط (T/F)',
      prob: 88,
      recent: false,
      recencyTag: 'محاضرة 9 بالنص',
      sources: 'CG_09 Slides 5–18 & Slide 15 Note',
      whyExpected: 'يجمع قاعدتين أساسيتين من محاضرة 9: معكوس Scaling 4×4 وتصحيح وصف Rigid-Body في سلايد 15.',
      verbatim: 'In 3D homogeneous coordinates (4×4), the inverse of scaling S(sx, sy, sz) is S(1/sx, 1/sy, 1/sz) with sx, sy, sz > 0, and strictly speaking only Translation and Rotation are rigid-body transformations.',
      options: ['True', 'False'],
      answer: 'True',
      steps: [
        'العبارة صحيحة (True): معكوس التحجيم هو المقلوب S(1/sx, 1/sy, 1/sz) بشرط s > 0 (عكس الإزاحة التي تقلب الإشارة −t).',
        'تنبيه سلايد 15: السلايد وصفت Scaling إنه rigid-body، لكن رياضياً فقط Translation و Rotation هما Rigid-body.'
      ]
    },
    {
      id: 'eq-32',
      chapter: 'ch5',
      chapterLabel: 'الفصل 5',
      qType: 'tf',
      qTypeLabel: 'صح وغلط (T/F)',
      prob: 87,
      recent: false,
      recencyTag: 'محاضرة 9 بالنص',
      sources: 'CG_09 Slides 21–24',
      whyExpected: 'سؤال مباشر على المصفوفة الوحيدة للدوران المقررة في سلايدات محاضرة 9 وهي الدوران حول محور X (R3_x).',
      verbatim: 'In 3D rotation about the X-axis R3_x(θ), the x-coordinate of any point remains unchanged (x\' = x) while y and z rotate in the YZ-plane.',
      options: ['True', 'False'],
      answer: 'True',
      steps: [
        'العبارة صحيحة (True): في مصفوفة R3_x(θ) الصف الأول والعمود الأول هما [1, 0, 0, 0]، وبالتالي x\' = x دائماً ثابت.',
        'المعادلات: x\' = x · y\' = y cosθ − z sinθ · z\' = y sinθ + z cosθ.'
      ]
    },
    {
      id: 'eq-33',
      chapter: 'ch5',
      chapterLabel: 'الفصل 5',
      qType: 'mcq',
      qTypeLabel: 'اختياري (MCQ)',
      prob: 91,
      recent: true,
      recencyTag: 'محاضرة 10 بالنص',
      sources: 'CG_10 Slides 10–15',
      whyExpected: 'القص ثلاثي الأبعاد (3D x-Shear) موضوع مستقل وجديد تماماً في محاضرة 10 بمعامل cot θ ومعكوس H_x(-θ).',
      verbatim: 'For 3D x-shear H_x(θ) where neither y nor z changes, the transformed x-coordinate and inverse matrix are ______.',
      options: [
        'A) x\' = x + y tan θ ; H_x(1/θ)',
        'B) x\' = x + y cot θ ; H_x(−θ)',
        'C) x\' = x + z cot θ ; −H_x(θ)',
        'D) x\' = x − y sin θ ; H_xᵀ(θ)'
      ],
      answer: 'B) x\' = x + y cot θ ; H_x(−θ)',
      steps: [
        'في سلايد 14 (محاضرة 10): x\' = x + y cot θ، وتوضع cot θ في (صف 1، عمود 2) من مصفوفة الوحدة 4×4.',
        'في سلايد 15: المعكوس هو القص في الاتجاه المعاكس H_x⁻¹(θ) = H_x(−θ) لأن cot(−θ) = −cot θ.'
      ]
    },
    {
      id: 'eq-34',
      chapter: 'ch5',
      chapterLabel: 'الفصل 5',
      qType: 'mcq',
      qTypeLabel: 'اختياري (MCQ)',
      prob: 93,
      recent: true,
      recencyTag: 'محاضرة 10 بالنص',
      sources: 'CG_10 Slides 18, 20 & 25–29',
      whyExpected: 'ساندوتش الدوران والتحجيم حول نقطة عامة (p_f) وترتيب التركيب q = C·B·A·p أهم محور في محاضرة 10.',
      verbatim: 'To rotate a 3D object about the z-axis passing through an arbitrary fixed point p_f, the single 4×4 composite matrix is ______.',
      options: [
        'A) M = T(−p_f) · R3_z(θ) · T(p_f)',
        'B) M = T(p_f) · R3_z(θ) · T(−p_f)',
        'C) M = R3_z(θ) · T(p_f) · T(−p_f)',
        'D) M = T(p_f) · T(−p_f) · R3_z(θ)'
      ],
      answer: 'B) M = T(p_f) · R3_z(θ) · T(−p_f)',
      steps: [
        'الترتيب من اليمين لليسار (سلايد 18 و 20): أولاً T(−p_f) للأصل، ثم R3_z(θ) للدوران، ثم T(p_f) للعودة.',
        'تنبيه ذهبي: في سلايد 28 و 29 تبدّل العنوانان خطأً — سلايد 28 فيها مصفوفة X-axis وسلايد 29 فيها مصفوفة Y-axis!'
      ]
    },
    /* ================= MIDTERM NOV 2026 (AI & DS) & EXTRA LECTURE 10 QUESTIONS ================= */
    {
      id: 'eq-35',
      chapter: 'ch1',
      chapterLabel: 'الفصل 1',
      qType: 'mcq',
      qTypeLabel: 'اختياري (MCQ)',
      prob: 95,
      recent: true,
      recencyTag: 'ميدتيرم نوفمبر 2026 بالنص',
      sources: 'Midterm Nov 2026 Q1 · CG_01 p.4–5',
      whyExpected: 'أول سؤال اختياري في ميدتيرم نوفمبر 2026 (Q1) مأخوذ حرفياً من سلايدات مقدمة تطبيقات الرسوم بالحاسوب.',
      verbatim: 'The applications of computer graphics are many and varied; we can, however, divide them into ______ major areas.',
      options: ['A) Three', 'B) Four', 'C) Five', 'D) Six'],
      answer: 'B) Four',
      steps: [
        'المجالات الأربعة الرئيسية لتطبيقات Computer Graphics: (1) Display of information، (2) Design، (3) Simulation and animation، (4) User interfaces.'
      ]
    },
    {
      id: 'eq-36',
      chapter: 'ch1',
      chapterLabel: 'الفصل 1',
      qType: 'mcq',
      qTypeLabel: 'اختياري (MCQ)',
      prob: 94,
      recent: true,
      recencyTag: 'ميدتيرم نوفمبر 2026 بالنص',
      sources: 'Midterm Nov 2026 Q2 · CG_01 p.6',
      whyExpected: 'جاء حرفياً في ميدتيرم نوفمبر 2026 (Q2) من سلايد عرض المعلومات والتصور العلمي في محاضرة 1.',
      verbatim: 'The field of ______ provides graphical tools that help researchers to interpret the vast quantity of data that they generate.',
      options: ['A) Medicine', 'B) Biology', 'C) Scientific Visualization', 'D) Design'],
      answer: 'C) Scientific Visualization',
      steps: [
        'التصور العلمي (Scientific Visualization) يحوّل الكميات الضخمة من بيانات الأبحاث إلى رسومات واضحة يسهل تفسيرها.'
      ]
    },
    {
      id: 'eq-37',
      chapter: 'ch1',
      chapterLabel: 'الفصل 1',
      qType: 'mcq',
      qTypeLabel: 'اختياري (MCQ)',
      prob: 92,
      recent: true,
      recencyTag: 'ميدتيرم نوفمبر 2026 بالنص',
      sources: 'Midterm Nov 2026 Q3 · CG_01 p.7',
      whyExpected: 'جاء حرفياً في ميدتيرم نوفمبر 2026 (Q3) من سلايد مجال التصميم الهندسي والمعماري في محاضرة 1.',
      verbatim: 'Based on Computer Graphics, and starting with a set of specifications, engineers and architects seek a ______ solution that satisfies the specifications.',
      options: ['A) Cost-effective', 'B) Noisy', 'C) New', 'D) Modern'],
      answer: 'A) Cost-effective',
      steps: [
        'التصميم بمساعدة الحاسوب (CAD / Design) يهدف للوصول إلى حل فعّال من حيث التكلفة (Cost-effective) يحقق المواصفات المطلوبة.'
      ]
    },
    {
      id: 'eq-38',
      chapter: 'ch1',
      chapterLabel: 'الفصل 1',
      qType: 'mcq',
      qTypeLabel: 'اختياري (MCQ)',
      prob: 94,
      recent: true,
      recencyTag: 'ميدتيرم نوفمبر 2026 بالنص',
      sources: 'Midterm Nov 2026 Q4 · CG_01 p.39',
      whyExpected: 'جاء بالنص الحرفي في ميدتيرم نوفمبر 2026 (Q4) من سلايد عناصر تكوين الصورة (الإضاءة والمشاهد والأجسام).',
      verbatim: 'If there is no light source, the objects would be ______, and there would be nothing visible in our image.',
      options: ['A) Bright', 'B) Dark', 'C) Gray', 'D) Red'],
      answer: 'B) Dark',
      steps: [
        'الضوء عنصر أساسي في تكوين الصورة؛ بدون مصدر إضاءة (Light source) تصبح الأجسام مظلمة (Dark) ولا يظهر شيء.'
      ]
    },
    {
      id: 'eq-39',
      chapter: 'ch1',
      chapterLabel: 'الفصل 1',
      qType: 'mcq',
      qTypeLabel: 'اختياري (MCQ)',
      prob: 97,
      recent: true,
      recencyTag: 'ميدتيرم نوفمبر 2026 بالنص',
      sources: 'Midterm Nov 2026 Q6 · Final 2024 Q84 · Final 2023 Q38 · CG_01 p.53',
      whyExpected: 'تعريف الـ API الحرفي جاء في ميدتيرم نوفمبر 2026 (Q6) وتكرر في فاينل 2024 و 2023 وميدتيرم 2025 AI!',
      verbatim: 'The interface between an application program and a graphics system can be specified through a set of functions that resides in a graphics library. These specifications are called the ______.',
      options: ['A) GUI', 'B) CAD', 'C) API', 'D) VSLI'],
      answer: 'C) API',
      steps: [
        'واجهة برمجة التطبيقات الرسومية (API = Application Programmer\'s Interface) تفصل كود التطبيق عن تفاصيل الهاردوير.'
      ]
    },
    {
      id: 'eq-40',
      chapter: 'ch2',
      chapterLabel: 'الفصل 2',
      qType: 'mcq',
      qTypeLabel: 'اختياري (MCQ)',
      prob: 96,
      recent: true,
      recencyTag: 'ميدتيرم نوفمبر 2026 بالنص',
      sources: 'Midterm Nov 2026 Q7 · CG_02 p.4–5',
      whyExpected: 'جاء بالنص في ميدتيرم نوفمبر 2026 (Q7) وهو المدخل المباشر لمجموعات دوال الرسوميات السبع في الفصل الثاني.',
      verbatim: 'The graphic functions are divided into ______ major groups.',
      options: ['A) Four', 'B) Five', 'C) Six', 'D) Seven'],
      answer: 'D) Seven',
      steps: [
        'المجموعات السبع (Seven): Primitive, Attribute, Viewing, Transformation, Input, Control, Query.'
      ]
    },
    {
      id: 'eq-41',
      chapter: 'ch2',
      chapterLabel: 'الفصل 2',
      qType: 'mcq',
      qTypeLabel: 'اختياري (MCQ)',
      prob: 97,
      recent: true,
      recencyTag: 'ميدتيرم نوفمبر 2026 بالنص',
      sources: 'Midterm Nov 2026 Q8 · Mid 2025 Gen Q1 · Final 2024 Q46 · CG_02 p.6',
      whyExpected: 'جاء بالنص الحرفي في ميدتيرم نوفمبر 2026 (Q8) وميدتيرم 2025 العام (Q1) وفاينل 2024 و 2023!',
      verbatim: 'The ______ functions define the low-level objects, or atomic entities that our system can display.',
      options: ['A) Primitive', 'B) Viewing', 'C) Transformation', 'D) Attribute'],
      answer: 'A) Primitive',
      steps: [
        'دوال البدائيات (Primitive functions) تُعرّف الكيانات الذرية منخفضة المستوى (نقاط، خطوط، مضلعات) — أي «ماذا» نرسم.'
      ]
    },
    {
      id: 'eq-42',
      chapter: 'ch2',
      chapterLabel: 'الفصل 2',
      qType: 'mcq',
      qTypeLabel: 'اختياري (MCQ)',
      prob: 95,
      recent: true,
      recencyTag: 'ميدتيرم نوفمبر 2026 بالنص',
      sources: 'Midterm Nov 2026 Q10 · Final 2023 Q61 · CG_02 p.10',
      whyExpected: 'جاء بالنص الحرفي في ميدتيرم نوفمبر 2026 (Q10) وتكرر سابقاً في فاينل 2023 (Q61).',
      verbatim: 'One of the characteristics of a good API is that it provides the user with a set of ______ functions that allows her to carry out rotation, translation, and scaling.',
      options: ['A) Control', 'B) Attribute', 'C) Transformation', 'D) Viewing'],
      answer: 'C) Transformation',
      steps: [
        'عمليات الدوران (Rotation) والإزاحة (Translation) والتحجيم (Scaling) تتبع مجموعة Transformation functions.'
      ]
    },
    {
      id: 'eq-43',
      chapter: 'ch2',
      chapterLabel: 'الفصل 2',
      qType: 'mcq',
      qTypeLabel: 'اختياري (MCQ)',
      prob: 93,
      recent: true,
      recencyTag: 'ميدتيرم نوفمبر 2026 بالنص',
      sources: 'Midterm Nov 2026 Q12 · CG_02 p.15',
      whyExpected: 'جاء بالنص الحرفي في ميدتيرم نوفمبر 2026 (Q12) من سلايد بدائيات الإخراج الأساسية في الفصل الثاني.',
      verbatim: 'A ______ can be displayed as a single pixel or a small group of pixels.',
      options: ['A) Point', 'B) Circle', 'C) Straight Line', 'D) Polygon'],
      answer: 'A) Point',
      steps: [
        'النقطة (Point) هي أبسط بدائية رسومية وتُعرض كبكسل واحد أو مجموعة صغيرة من البكسلات.'
      ]
    },
    {
      id: 'eq-44',
      chapter: 'ch5',
      chapterLabel: 'الفصل 5',
      qType: 'mcq',
      qTypeLabel: 'اختياري (MCQ)',
      prob: 94,
      recent: true,
      recencyTag: 'محاضرة 10 بالنص',
      sources: 'CG_10 Slides 17–18',
      whyExpected: 'القاعدة الأساسية لتركيب التحويلات 3D في سلايد 18 من محاضرة 10 (ضرب المصفوفات من اليمين لليسار).',
      verbatim: 'When three successive 3D transformations A, then B, then C are applied to a column-vector point p, the resulting point q is ______.',
      options: ['A) q = A B C p', 'B) q = C B A p', 'C) q = B A C p', 'D) q = (A + B + C) p'],
      answer: 'B) q = C B A p',
      steps: [
        'في متجهات الأعمدة يلامس أول تحويل (A) النقطة p مباشرة من اليمين: q = (C(B(Ap))) = C B A p.',
        'خاصية التجميع (Associativity) تسمح بضرب M = C·B·A مرة واحدة وتطبيقها على كل نقاط المجسم.'
      ]
    },
    {
      id: 'eq-45',
      chapter: 'ch5',
      chapterLabel: 'الفصل 5',
      qType: 'mcq',
      qTypeLabel: 'اختياري (MCQ)',
      prob: 92,
      recent: true,
      recencyTag: 'محاضرة 10 · تنبيه 28/29',
      sources: 'CG_10 Slides 28–29 (Swap Fix)',
      whyExpected: 'سؤال يكشف مدى انتباه الطالب لتبديل العنوان بين سلايد 28 (X-axis) وسلايد 29 (Y-axis) في محاضرة 10!',
      verbatim: 'In the composite 4×4 matrix for 3D rotation about the Y-axis through general point (xg, yg, zg), which row is [0, 1, 0, 0] and what is Row 1 Column 4?',
      options: [
        'A) Row 1 = [0, 1, 0, 0] ; Row 1 Col 4 = 0',
        'B) Row 2 = [0, 1, 0, 0] ; Row 1 Col 4 = −xg cos θ − zg sin θ + xg',
        'C) Row 2 = [0, 1, 0, 0] ; Row 1 Col 4 = −xg cos θ + zg sin θ + xg',
        'D) Row 3 = [0, 1, 0, 0] ; Row 1 Col 4 = −tx cos θ + ty sin θ + tx'
      ],
      answer: 'B) Row 2 = [0, 1, 0, 0] ; Row 1 Col 4 = −xg cos θ − zg sin θ + xg',
      steps: [
        'في دوران محور Y يكون إحداثي y ثابتاً ← الصف الثاني [0, 1, 0, 0].',
        'ولأن الصف الأول في R3_y هو [cosθ, 0, +sinθ]، فبضربه في [−xg, −yg, −zg, 1]ᵀ وإضافة xg ينتج −xg cosθ − zg sinθ + xg.'
      ]
    },
    {
      id: 'eq-46',
      chapter: 'ch4',
      chapterLabel: 'الفصل 4',
      qType: 'mcq',
      qTypeLabel: 'اختياري (MCQ)',
      prob: 94,
      recent: true,
      recencyTag: 'محاضرة Ch4 #4 بالنص',
      sources: 'Ch4 #4 Slides 22–28 · Final 2024',
      whyExpected: 'المثال الرسمي للـ General Scaling Directions في محاضرة الفصل 4 (#4) وتكرر في فاينل 2024!',
      verbatim: 'Applying directional scaling M = R(−45°) · S(1, 2) · R(45°) to the unit square produces composite matrix ______ and stretches corner (1, 1) to ______.',
      options: [
        'A) [[1, 0, 0], [0, 2, 0], [0, 0, 1]] ; (1, 2)',
        'B) [[3/2, 1/2, 0], [1/2, 3/2, 0], [0, 0, 1]] ; (2, 2)',
        'C) [[3/2, −1/2, 0], [−1/2, 3/2, 0], [0, 0, 1]] ; (1, 1)',
        'D) [[2, 1, 0], [1, 2, 0], [0, 0, 1]] ; (3, 3)'
      ],
      answer: 'B) [[3/2, 1/2, 0], [1/2, 3/2, 0], [0, 0, 1]] ; (2, 2)',
      steps: [
        'مصفوفة التحجيم الاتجاهي المتماثلة تعطي 1·cos²45° + 2·sin²45° = 3/2 على القطر الرئيسي و (2−1)cos45°sin45° = 1/2 في القطر الفرعي.',
        'بضربها في (1, 1): x\' = 1.5 + 0.5 = 2 و y\' = 0.5 + 1.5 = 2 ← (2, 2).'
      ]
    },
    {
      id: 'eq-47',
      chapter: 'ch4',
      chapterLabel: 'الفصل 4',
      qType: 'mcq',
      qTypeLabel: 'اختياري (MCQ)',
      prob: 93,
      recent: true,
      recencyTag: 'محاضرة Ch4 #5 · تمرين ص 25',
      sources: 'Ch4 #5 Slides 14–25',
      whyExpected: 'فكرة جديدة ومميزة في تمرين آخر سلايد من محاضرة الفصل 4 (#5): الانعكاس حول نقطة عامة (xp, yp) بعمود ثالث [2xp, 2yp, 1]ᵀ!',
      verbatim: 'What is the composite 3×3 matrix for reflecting an object about the arbitrary point (3, 2), and where does point (5, 1) map?',
      options: [
        'A) [[−1, 0, 3], [0, −1, 2], [0, 0, 1]] ; (−2, 1)',
        'B) [[−1, 0, 6], [0, −1, 4], [0, 0, 1]] ; (1, 3)',
        'C) [[1, 0, −6], [0, 1, −4], [0, 0, 1]] ; (−1, −3)',
        'D) [[−1, 0, −6], [0, −1, −4], [0, 0, 1]] ; (−11, −5)'
      ],
      answer: 'B) [[−1, 0, 6], [0, −1, 4], [0, 0, 1]] ; (1, 3)',
      steps: [
        'نطبّق الساندوتش: T(3,2) · Ref(0,0) · T(−3,−2) = [[−1, 0, 2(3)], [0, −1, 2(2)], [0, 0, 1]] = [[−1, 0, 6], [0, −1, 4], [0, 0, 1]].',
        'نعوّض بـ (5, 1): x\' = 6 − 5 = 1 و y\' = 4 − 1 = 3 ← (1, 3)، ومنتصفهما (3, 2) ✓.'
      ]
    },
    {
      id: 'eq-48',
      chapter: 'ch4',
      chapterLabel: 'الفصل 4',
      qType: 'mcq',
      qTypeLabel: 'اختياري (MCQ)',
      prob: 92,
      recent: true,
      recencyTag: 'محاضرة Ch4 #5 بالنص',
      sources: 'Ch4 #5 Slides 2–10 & 14–16',
      whyExpected: 'يجمع بين ترتيب التركيب الثلاثي T·R·S وإبدالية الانعكاس حول الأصل من محاضرة الفصل 4 (#5).',
      verbatim: 'To scale about centroid (xc, yc), then rotate about (xc, yc), then translate by (tx, ty) in column-vector form, the composite matrix is ______, and origin reflection satisfies ______.',
      options: [
        'A) S · R · T  ;  Ref(x)·Ref(y) ≠ Ref(y)·Ref(x)',
        'B) T · R · S  ;  Ref(x)·Ref(y) = Ref(y)·Ref(x) = R(180°)',
        'C) R · T · S  ;  Ref(0, 0) = R(90°)',
        'D) T · S · R  ;  Ref(0, 0) = Ref(y = x)'
      ],
      answer: 'B) T · R · S  ;  Ref(x)·Ref(y) = Ref(y)·Ref(x) = R(180°)',
      steps: [
        'في متجهات الأعمدة يبدأ التنفيذ من اليمين لليسار: S (يمين) ثم R (وسط) ثم T (يسار) ← M = T · R · S.',
        'الانعكاسان حول X و Y إبداليان وحاصل ضربهما diag(−1, −1, 1) = R(180°).'
      ]
    }
  ];

  /* 3. REAL 13-EXAM TOPIC FREQUENCY ANALYTICS */
  const EXPECTED_TOPICS = [
    { id: 't-fb', title: 'Frame Buffer, Pixel, Resolution, Visible Spectrum & API', chapter: 'الفصل 1', kind: 'theory', exams: 13, totalExams: 13, pct: 100, hits: 157, focus: 'تعريف الـ Frame Buffer، الطيف 350–780 nm، الـ API، ومجالات الرسوم الـ 4 (ميدتيرم نوفمبر 2026).', quizUrl: 'study/cg/quiz.html?chapter=1' },
    { id: 't-funcs', title: '7 Groups of Graphics Functions (Control / Primitive / Attribute / Transformation)', chapter: 'الفصل 2', kind: 'theory', exams: 13, totalExams: 13, pct: 100, hits: 42, focus: 'جاءت 6 أسئلة كاملة منها في ميدتيرم نوفمبر 2026 (Q7–Q12): Seven Groups, Primitive, Attribute, Transformation, Control, Point.', quizUrl: 'study/cg/quiz.html?chapter=2' },
    { id: 't-poly', title: 'Polygons, Triangulation (Simple, Flat, Convex) & 3 Render Modes', chapter: 'الفصل 2', kind: 'theory', exams: 11, totalExams: 13, pct: 85, hits: 56, focus: 'أهمية المضلعات في تقريب الأسطح وشروط المثلثات الـ 3 والوضع الافتراضي Filled.', quizUrl: 'study/cg/quiz.html?chapter=2' },
    { id: 't-circle', title: 'Midpoint Circle Algorithm & 8-Way Octant Symmetry (r = 10)', chapter: 'الفصل 3', kind: 'problem', exams: 12, totalExams: 13, pct: 92, hits: 30, focus: 'جاءت بالنص في ميدتيرم نوفمبر 2026 (Q3 · 5 درجات) وميدتيرم 2025 AI: ثُمن واحد من (0,10) حتى (7,7) والتماثل الثماني.', quizUrl: 'study/cg/quiz.html?chapter=4', labUrl: 'study/cg/circle-mastery.html' },
    { id: 't-2d-basic', title: '2D Homogeneous 3×3 (Translation / Rotation / Scaling)', chapter: 'الفصل 4', kind: 'problem', exams: 10, totalExams: 13, pct: 77, hits: 80, focus: 'توحيد التحويلات بـ 3×3، دوران CW (−θ) مقابل CCW (+θ)، ومعكوس كل مصفوفة.', quizUrl: 'study/cg/quiz.html?chapter=6', labUrl: 'study/cg/transform-2d-mastery.html' },
    { id: 't-composite', title: 'Composite Transformations (Not Commutative, Additive, Pivot Sandwich)', chapter: 'الفصل 4', kind: 'problem', exams: 10, totalExams: 13, pct: 77, hits: 23, focus: 'الترتيب من اليمين لليسار (T·R = Rotate ثم Translate) وإثبات تجميعية الدوران.', quizUrl: 'study/cg/quiz.html?chapter=6', labUrl: 'study/cg/transform-2d-mastery.html' },
    { id: 't-colors', title: 'Color Models: Additive RGB vs Subtractive CMYK & Alpha', chapter: 'الفصل 2', kind: 'theory', exams: 10, totalExams: 13, pct: 77, hits: 35, focus: 'RGB للشاشات، CMYK للطباعة، و Alpha = 1 معتم مقابل 0 شفاف.', quizUrl: 'study/cg/quiz.html?chapter=2' },
    { id: 't-reflect', title: '2D Reflection (Axes, y = x, and General Line y = ax + b)', chapter: 'الفصل 4', kind: 'problem', exams: 9, totalExams: 13, pct: 69, hits: 43, focus: 'سؤال الـ 7 درجات: الخطوات الـ 5 من اليمين لليسار مع تصحيح −b في سلايدات 24–27.', quizUrl: 'study/cg/quiz.html?chapter=6', labUrl: 'study/cg/transform-2d-mastery.html' },
    { id: 't-line', title: "Bresenham's Line Algorithm (20,10)→(30,18) & (2,3)→(10,6)", chapter: 'الفصل 3', kind: 'problem', exams: 9, totalExams: 13, pct: 69, hits: 17, focus: 'جاءت بالنص في ميدتيرم نوفمبر 2026 (Q2 · 4 درجات) وفاينل 2026 (Q3.2 · 8 درجات): p₀ = 2Δy − Δx بالجمع والطرح الصحيح فقط.', quizUrl: 'study/cg/quiz.html?chapter=3', labUrl: 'study/cg/line-mastery.html' },
    { id: 't-3d', title: '3D Transformations (4×4, R3_x/y/z, 3D Shear & Fixed-Point Composite)', chapter: 'الفصل 5', kind: 'problem', exams: 5, totalExams: 13, pct: 38, hits: 12, focus: 'دوران X/Y/Z، قص x-Shear بـ cot θ، التركيب T(pf)·R·T(-pf)، تمرين سلايد 25 وتصحيح سلايد 28/29.', quizUrl: 'study/cg/quiz.html?chapter=7', labUrl: 'study/cg/transform-3d-mastery.html' }
  ];

  function renderExpectedDashboard(mountEl) {
    if (!mountEl) return;

    const state = {
      activeTab: 'problems',
      probFilter: 'all',
      qChapterFilter: 'all',
      qTypeFilter: 'all',
      qFocusFilter: 'all',
      topicFilter: 'all',
      openProblems: new Set(['lp-1', 'lp-7']),
      openQuestions: new Set(['eq-1', 'eq-6'])
    };

    function renderProblemsSection() {
      const list = PINNED_PROBLEMS.filter((p) => state.probFilter === 'all' || p.category === state.probFilter);
      const cardsHtml = list.map((p, idx) => {
        const isOpen = state.openProblems.has(p.id);
        const tableHtml = p.modelTable ? `
          <div class="cg-exp-model-table-wrap">
            <div class="cg-exp-sol-label">${esc(p.modelTable.title)}</div>
            <div class="cg-exp-table-scroll">
              <table class="cg-exp-model-table">
                <thead><tr>${p.modelTable.headers.map((h) => `<th lang="en">${esc(h)}</th>`).join('')}</tr></thead>
                <tbody>
                  ${p.modelTable.rows.map((r) => `<tr>${r.map((c) => `<td dir="ltr">${esc(c)}</td>`).join('')}</tr>`).join('')}
                </tbody>
              </table>
            </div>
          </div>
        ` : '';

        const matricesHtml = (Array.isArray(p.modelMatrices) && p.modelMatrices.length) ? `
          <div class="cg-exp-matrices-stack">
            ${p.modelMatrices.map((m) => `
              <div class="cg-exp-matrix-box">
                <div class="cg-exp-sol-label">${esc(m.title)}</div>
                ${Array.isArray(m.stepsStrip) && m.stepsStrip.length ? `
                  <div class="cg-exp-steps-strip">
                    ${m.stepsStrip.map((st, sIdx) => `<span class="cg-exp-step-chip${sIdx === 0 ? ' is-hl' : ''}">${esc(st)}</span>`).join('')}
                  </div>
                ` : ''}
                ${Array.isArray(m.eq) ? renderMatrixEq(m.eq) : `<pre class="cg-exp-matrix-pre" dir="ltr">${esc(m.body || '')}</pre>`}
              </div>
            `).join('')}
          </div>
        ` : '';

        const plotSvg = p.plotKey && PLOTS[p.plotKey] ? `
          <div class="cg-exp-plot-card">
            <div class="cg-exp-sol-label">الرسمة التوضيحية للحل (Plot)</div>
            ${PLOTS[p.plotKey]}
          </div>
        ` : '';

        return `
          <article class="cg-exp-v-card ${isOpen ? 'is-open' : ''}">
            <div class="cg-exp-v-top">
              <div class="cg-exp-v-badges">
                <span class="cg-exp-prob-num" lang="en">P${String(idx + 1).padStart(2, '0')}</span>
                <span class="cg-exp-ch-pill">${esc(p.chapterLabel)}</span>
                <span class="cg-exp-prob-badge">${esc(p.sourceBadge)}</span>
                <span class="cg-exp-prob-tag">${esc(p.statusBadge)}</span>
              </div>
              <h4 class="cg-exp-v-title">${esc(p.title)}</h4>
            </div>

            <div class="cg-exp-verbatim" lang="en" dir="ltr">
              <span class="cg-exp-verbatim-tag">Exact Lecture / Exam Question</span>
              <p>${esc(p.verbatim)}</p>
            </div>

            <div class="cg-exp-why-expected">
              <i data-lucide="sparkles" aria-hidden="true"></i>
              <div><strong>ليه السؤال ده متوقع؟</strong> <span>${esc(p.whyExpected)}</span></div>
            </div>

            <div class="cg-exp-prob-actions">
              <button type="button" class="cg-exp-toggle-btn ${isOpen ? 'is-active' : ''}" data-toggle-prob="${esc(p.id)}" aria-expanded="${isOpen}">
                <i data-lucide="${isOpen ? 'chevron-up' : 'chevron-down'}" aria-hidden="true"></i>
                <span>${isOpen ? 'إخفاء الحل النموذجي' : 'اعرض الحل النموذجي (الجدول + الرسمة)'}</span>
              </button>
              <a href="${esc(p.labUrl)}" class="cg-exp-lab-btn">
                <i data-lucide="calculator" aria-hidden="true"></i>
                <span>${esc(p.labLabel)}</span>
              </a>
            </div>

            ${isOpen ? `
              <div class="cg-exp-sol-stack">
                <div class="cg-exp-sol-block is-given">
                  <span class="cg-exp-sol-label">1) المعطيات والقانون (Given &amp; Formula)</span>
                  <div class="cg-exp-sol-math" dir="ltr">${esc(p.given)}</div>
                  <div class="cg-exp-sol-math is-accent" dir="ltr">${esc(p.formula)}</div>
                </div>

                <div class="cg-exp-model-split">
                  <div class="cg-exp-model-left">
                    ${matricesHtml}
                    ${tableHtml}
                  </div>
                  ${plotSvg}
                </div>

                <div class="cg-exp-sol-block is-final">
                  <span class="cg-exp-sol-label">الناتج النهائي والتحقق (Final Answer)</span>
                  <p>${esc(p.finalAnswer)}</p>
                </div>

                ${p.trap ? `
                  <div class="cg-exp-sol-block is-trap">
                    <span class="cg-exp-sol-label">فخ الامتحان (انتبه!)</span>
                    <p>${esc(p.trap)}</p>
                  </div>
                ` : ''}
              </div>
            ` : ''}
          </article>
        `;
      }).join('');

      return `
        <section class="cg-exp-section">
          <div class="cg-exp-sec-head">
            <div>
              <span class="cg-exp-sec-kicker">MODEL EXAM SOLUTIONS · TABLES + PLOTS · 100% EXPECTED</span>
              <h3>مسائل المحاضرات والامتحانات بالحل النموذجي (الجدول + الرسمة)</h3>
              <p>كل مسألة بنصها الإنجليزي الأصلي وحلها الكامل زي ورقة الإجابة النموذجية: المعطيات، الجدول، المصفوفات، والرسمة التوضيحية.</p>
            </div>
            <div class="kernal-qe-filters" role="group" aria-label="تصفية المسائل حسب الفصل">
              <button type="button" class="kernal-qe-filter-btn ${state.probFilter === 'all' ? 'is-active' : ''}" data-prob-filter="all">الكل (${PINNED_PROBLEMS.length})</button>
              <button type="button" class="kernal-qe-filter-btn ${state.probFilter === 'line' ? 'is-active' : ''}" data-prob-filter="line">الخط (${PINNED_PROBLEMS.filter((p) => p.category === 'line').length})</button>
              <button type="button" class="kernal-qe-filter-btn ${state.probFilter === 'circle' ? 'is-active' : ''}" data-prob-filter="circle">الدائرة (${PINNED_PROBLEMS.filter((p) => p.category === 'circle').length})</button>
              <button type="button" class="kernal-qe-filter-btn ${state.probFilter === '2d' ? 'is-active' : ''}" data-prob-filter="2d">التحويلات 2D (${PINNED_PROBLEMS.filter((p) => p.category === '2d').length})</button>
              <button type="button" class="kernal-qe-filter-btn ${state.probFilter === '3d' ? 'is-active' : ''}" data-prob-filter="3d">التحويلات 3D (${PINNED_PROBLEMS.filter((p) => p.category === '3d').length})</button>
            </div>
          </div>
          <div class="cg-exp-v-list">${cardsHtml}</div>
        </section>
      `;
    }

    function renderTheorySection() {
      const countByType = {
        mcq: EXPECTED_QUESTIONS.filter((q) => q.qType === 'mcq').length,
        tf: EXPECTED_QUESTIONS.filter((q) => q.qType === 'tf').length,
        complete: EXPECTED_QUESTIONS.filter((q) => q.qType === 'complete').length
      };
      const countByCh = {
        ch1: EXPECTED_QUESTIONS.filter((q) => q.chapter === 'ch1').length,
        ch2: EXPECTED_QUESTIONS.filter((q) => q.chapter === 'ch2').length,
        ch3: EXPECTED_QUESTIONS.filter((q) => q.chapter === 'ch3').length,
        ch4: EXPECTED_QUESTIONS.filter((q) => q.chapter === 'ch4').length,
        ch5: EXPECTED_QUESTIONS.filter((q) => q.chapter === 'ch5').length
      };
      const recentCount = EXPECTED_QUESTIONS.filter((q) => q.recent).length;
      const must95Count = EXPECTED_QUESTIONS.filter((q) => Number(q.prob) >= 95).length;

      const list = EXPECTED_QUESTIONS.filter((item) => {
        const chOk = state.qChapterFilter === 'all' || item.chapter === state.qChapterFilter;
        const typeOk = state.qTypeFilter === 'all' || item.qType === state.qTypeFilter;
        const focusOk = state.qFocusFilter === 'all'
          || (state.qFocusFilter === 'recent2526' && item.recent)
          || (state.qFocusFilter === 'must95' && Number(item.prob) >= 95);
        return chOk && typeOk && focusOk;
      });

      const cardsHtml = list.length ? list.map((item, idx) => {
        const isOpen = state.openQuestions.has(item.id);
        const probVal = Number(item.prob) || 90;
        const probClass = probVal >= 95 ? 'is-must' : probVal >= 90 ? 'is-high' : 'is-med';
        return `
          <article class="cg-exp-v-card ${isOpen ? 'is-open' : ''}">
            <div class="cg-exp-v-top">
              <div class="cg-exp-v-badges">
                <span class="cg-exp-prob-num" lang="en">Q${String(idx + 1).padStart(2, '0')}</span>
                <span class="cg-exp-prob-pct ${probClass}">احتمالية الظهور: ${probVal}%</span>
                <span class="cg-exp-ch-pill">${esc(item.chapterLabel)}</span>
                <span class="cg-exp-type-pill is-${esc(item.qType)}">${esc(item.qTypeLabel)}</span>
                ${item.recencyTag ? `<span class="cg-exp-recency-pill">${esc(item.recencyTag)}</span>` : ''}
                <span class="cg-exp-prob-badge" lang="en" dir="ltr">${esc(item.sources)}</span>
              </div>
            </div>

            <div class="cg-exp-verbatim" lang="en" dir="ltr">
              <span class="cg-exp-verbatim-tag">Exact Lecture / Exam Question</span>
              <p>${esc(item.verbatim)}</p>
              ${Array.isArray(item.options) ? `
                <div class="cg-exp-inline-opts">
                  ${item.options.map((o) => `<span>${esc(o)}</span>`).join('')}
                </div>
              ` : ''}
            </div>

            <div class="cg-exp-why-expected">
              <i data-lucide="sparkles" aria-hidden="true"></i>
              <div><strong>ليه السؤال ده متوقع؟</strong> <span>${esc(item.whyExpected)}</span></div>
            </div>

            <div class="cg-exp-prob-actions">
              <button type="button" class="cg-exp-toggle-btn ${isOpen ? 'is-active' : ''}" data-toggle-theory="${esc(item.id)}" aria-expanded="${isOpen}">
                <i data-lucide="${isOpen ? 'eye-off' : 'eye'}" aria-hidden="true"></i>
                <span>${isOpen ? 'إخفاء الإجابة والشرح' : 'اعرض الإجابة والشرح المنظم'}</span>
              </button>
            </div>

            ${isOpen ? `
              <div class="cg-exp-sol-stack">
                <div class="cg-exp-sol-block is-final">
                  <span class="cg-exp-sol-label">الإجابة الصحيحة (Correct Answer)</span>
                  <p lang="en" dir="ltr" style="font-weight:800">${esc(item.answer)}</p>
                </div>
                <div class="cg-exp-sol-block is-steps">
                  <span class="cg-exp-sol-label">الشرح المنظم خطوة بخطوة</span>
                  <ol class="cg-exp-step-cards">
                    ${item.steps.map((s, sIdx) => `
                      <li>
                        <span class="cg-exp-step-idx" lang="en">${String(sIdx + 1).padStart(2, '0')}</span>
                        <span class="cg-exp-step-txt">${esc(s)}</span>
                      </li>
                    `).join('')}
                  </ol>
                </div>
                ${item.trap ? `
                  <div class="cg-exp-sol-block is-trap">
                    <span class="cg-exp-sol-label">تنبيه مهم للامتحان</span>
                    <p>${esc(item.trap)}</p>
                  </div>
                ` : ''}
              </div>
            ` : ''}
          </article>
        `;
      }).join('') : '<div class="cg-exp-empty">لا توجد أسئلة مطابقة لهذا التصنيف — جرّب اختيار "الكل".</div>';

      return `
        <section class="cg-exp-section">
          <div class="cg-exp-sec-head">
            <div>
              <span class="cg-exp-sec-kicker">VERBATIM RECURRING QUESTIONS · 2025–2026 &amp; LECTURES FOCUS</span>
              <h3>أسئلة الاختياري والصح والغلط والأكمل المتوقعة بالنص الحرفي</h3>
              <p>تركيز مباشر على امتحانات 2025 و 2026 ونصوص المحاضرات الحرفية مع نسبة احتمالية ظهور كل سؤال وسبب توقعه.</p>
            </div>
          </div>
          <div class="cg-exp-filter-bars">
            <div class="kernal-qe-filters" role="group" aria-label="تصفية بنوع السؤال">
              <button type="button" class="kernal-qe-filter-btn ${state.qTypeFilter === 'all' ? 'is-active' : ''}" data-q-type="all">كل الأنواع (${EXPECTED_QUESTIONS.length})</button>
              <button type="button" class="kernal-qe-filter-btn ${state.qTypeFilter === 'mcq' ? 'is-active' : ''}" data-q-type="mcq">اختياري MCQ (${countByType.mcq})</button>
              <button type="button" class="kernal-qe-filter-btn ${state.qTypeFilter === 'tf' ? 'is-active' : ''}" data-q-type="tf">صح وغلط T/F (${countByType.tf})</button>
              <button type="button" class="kernal-qe-filter-btn ${state.qTypeFilter === 'complete' ? 'is-active' : ''}" data-q-type="complete">أكمل Complete (${countByType.complete})</button>
            </div>
            <div class="kernal-qe-filters" role="group" aria-label="تصفية بالأولوية والسنين القريبة">
              <button type="button" class="kernal-qe-filter-btn ${state.qFocusFilter === 'all' ? 'is-active' : ''}" data-q-focus="all">كل الأولويات</button>
              <button type="button" class="kernal-qe-filter-btn ${state.qFocusFilter === 'recent2526' ? 'is-active' : ''}" data-q-focus="recent2526">امتحانات 2025 و 2026 (${recentCount})</button>
              <button type="button" class="kernal-qe-filter-btn ${state.qFocusFilter === 'must95' ? 'is-active' : ''}" data-q-focus="must95">احتمالية 95%+ (${must95Count})</button>
            </div>
            <div class="kernal-qe-filters" role="group" aria-label="تصفية بالفصل">
              <button type="button" class="kernal-qe-filter-btn ${state.qChapterFilter === 'all' ? 'is-active' : ''}" data-q-ch="all">كل الفصول</button>
              <button type="button" class="kernal-qe-filter-btn ${state.qChapterFilter === 'ch1' ? 'is-active' : ''}" data-q-ch="ch1">الفصل 1 (${countByCh.ch1})</button>
              <button type="button" class="kernal-qe-filter-btn ${state.qChapterFilter === 'ch2' ? 'is-active' : ''}" data-q-ch="ch2">الفصل 2 (${countByCh.ch2})</button>
              <button type="button" class="kernal-qe-filter-btn ${state.qChapterFilter === 'ch3' ? 'is-active' : ''}" data-q-ch="ch3">الفصل 3 (${countByCh.ch3})</button>
              <button type="button" class="kernal-qe-filter-btn ${state.qChapterFilter === 'ch4' ? 'is-active' : ''}" data-q-ch="ch4">الفصل 4 (${countByCh.ch4})</button>
              <button type="button" class="kernal-qe-filter-btn ${state.qChapterFilter === 'ch5' ? 'is-active' : ''}" data-q-ch="ch5">الفصل 5 (${countByCh.ch5})</button>
            </div>
          </div>
          <div class="cg-exp-v-list">${cardsHtml}</div>
        </section>
      `;
    }

    function renderAnalyticsSection() {
      const list = EXPECTED_TOPICS.filter((t) => {
        if (state.topicFilter === 'all') return true;
        if (state.topicFilter === 'must') return t.pct >= 90;
        return t.kind === state.topicFilter;
      });
      const rowsHtml = list.map((t) => {
        const tierClass = t.pct >= 90 ? 'is-must' : t.pct >= 70 ? 'is-high' : 'is-med';
        const tierLabel = t.pct >= 90 ? 'مضمون جداً' : t.pct >= 70 ? 'متكرر بقوة' : 'متوقع';
        return `
          <article class="cg-exp-topic-row">
            <div class="cg-exp-topic-top">
              <div class="cg-exp-topic-title-wrap">
                <span class="cg-exp-ch-pill">${esc(t.chapter)}</span>
                <span class="cg-exp-tier-pill ${tierClass}">${tierLabel}</span>
                <h4>${esc(t.title)}</h4>
              </div>
              <div class="cg-exp-topic-stat" lang="en" dir="ltr">
                <strong>${t.pct}%</strong>
                <span>${t.exams}/${t.totalExams} exams · ${t.hits} Qs</span>
              </div>
            </div>
            <div class="cg-exp-bar-track" aria-hidden="true">
              <div class="cg-exp-bar-fill ${tierClass}" style="width:${t.pct}%"></div>
            </div>
            <div class="cg-exp-topic-foot">
              <p>${esc(t.focus)}</p>
              <div class="cg-exp-topic-links">
                ${t.labUrl ? `<a href="${esc(t.labUrl)}" class="cg-exp-mini-link"><i data-lucide="calculator" aria-hidden="true"></i><span>ورشة المسائل</span></a>` : ''}
                <a href="${esc(t.quizUrl)}" class="cg-exp-mini-link is-accent"><i data-lucide="check-circle-2" aria-hidden="true"></i><span>تدرّب الآن</span></a>
              </div>
            </div>
          </article>
        `;
      }).join('');

      return `
        <section class="cg-exp-section">
          <div class="cg-exp-sec-head">
            <div>
              <span class="cg-exp-sec-kicker">13-EXAM FREQUENCY ANALYTICS (2020–2026)</span>
              <h3>خريطة احتمالية ظهور كل موضوع في الامتحان</h3>
              <p>مبنية على 547 سؤالاً داخل المنهج عبر 7 ميدتيرم (شامل نوفمبر 2026) + 6 فاينل (بعد استبعاد 46 سؤالاً محذوفاً).</p>
            </div>
            <div class="kernal-qe-filters" role="group" aria-label="تصفية الموضوعات">
              <button type="button" class="kernal-qe-filter-btn ${state.topicFilter === 'all' ? 'is-active' : ''}" data-topic-filter="all">الكل (10)</button>
              <button type="button" class="kernal-qe-filter-btn ${state.topicFilter === 'must' ? 'is-active' : ''}" data-topic-filter="must">مضمون 90%+</button>
              <button type="button" class="kernal-qe-filter-btn ${state.topicFilter === 'problem' ? 'is-active' : ''}" data-topic-filter="problem">مسائل وخوارزميات</button>
              <button type="button" class="kernal-qe-filter-btn ${state.topicFilter === 'theory' ? 'is-active' : ''}" data-topic-filter="theory">نظري ومصطلحات</button>
            </div>
          </div>
          <div class="cg-exp-topics-list">${rowsHtml}</div>
        </section>
      `;
    }

    function render() {
      const bodyHtml = state.activeTab === 'problems'
        ? renderProblemsSection()
        : state.activeTab === 'theory'
          ? renderTheorySection()
          : renderAnalyticsSection();

      mountEl.innerHTML = `
        <div class="cg-exp-dash">
          <section class="cg-exp-kpi-grid" aria-label="ملخص تحليل الامتحانات السابقة">
            <div class="cg-exp-kpi-card">
              <span class="cg-exp-kpi-label">الامتحانات المحلّلة</span>
              <strong class="cg-exp-kpi-val" lang="en">13</strong>
              <span class="cg-exp-kpi-sub">7 ميدتيرم (شامل 2026) + 6 فاينل</span>
            </div>
            <div class="cg-exp-kpi-card">
              <span class="cg-exp-kpi-label">أسئلة داخل المنهج</span>
              <strong class="cg-exp-kpi-val" lang="en">547</strong>
              <span class="cg-exp-kpi-sub">استبعاد 46 سؤالاً محذوفاً تلقائياً</span>
            </div>
            <div class="cg-exp-kpi-card is-accent">
              <span class="cg-exp-kpi-label">مسائل بالحل النموذجي</span>
              <strong class="cg-exp-kpi-val" lang="en">${PINNED_PROBLEMS.length}</strong>
              <span class="cg-exp-kpi-sub">جدول + مصفوفات + رسمة كاملة</span>
            </div>
            <div class="cg-exp-kpi-card is-sage">
              <span class="cg-exp-kpi-label">أسئلة اختياري وصح وغلط وأكمل</span>
              <strong class="cg-exp-kpi-val" lang="en">${EXPECTED_QUESTIONS.length}</strong>
              <span class="cg-exp-kpi-sub">تركيز 2025 و 2026 + المحاضرات بالنص</span>
            </div>
          </section>

          <div class="cg-exp-print-row">
            <nav class="cg-exp-section-tabs" role="tablist" aria-label="أقسام داشبورد الأسئلة المتوقعة">
              <button type="button" role="tab" class="cg-exp-tab-btn ${state.activeTab === 'problems' ? 'is-active' : ''}" data-exp-tab="problems" aria-selected="${state.activeTab === 'problems'}">
                <i data-lucide="calculator" aria-hidden="true"></i>
                <span>مسائل المحاضرات والامتحانات (${PINNED_PROBLEMS.length})</span>
              </button>
              <button type="button" role="tab" class="cg-exp-tab-btn ${state.activeTab === 'theory' ? 'is-active' : ''}" data-exp-tab="theory" aria-selected="${state.activeTab === 'theory'}">
                <i data-lucide="check-circle-2" aria-hidden="true"></i>
                <span>الاختياري والصح والغلط (${EXPECTED_QUESTIONS.length})</span>
              </button>
              <button type="button" role="tab" class="cg-exp-tab-btn ${state.activeTab === 'analytics' ? 'is-active' : ''}" data-exp-tab="analytics" aria-selected="${state.activeTab === 'analytics'}">
                <i data-lucide="sparkles" aria-hidden="true"></i>
                <span>خريطة تكرار الموضوعات (10)</span>
              </button>
            </nav>
            <button type="button" class="kernal-print-btn" id="cg-exp-print-btn" title="طباعة الداشبورد بالألوان أو حفظه PDF">
              <i data-lucide="printer" aria-hidden="true"></i>
              <span>طباعة بالألوان (PDF)</span>
            </button>
          </div>

          ${bodyHtml}
        </div>
      `;

      mountEl.querySelector('#cg-exp-print-btn')?.addEventListener('click', () => {
        const prevTab = state.activeTab;
        const prevProbFilter = state.probFilter;
        const prevCh = state.qChapterFilter;
        const prevType = state.qTypeFilter;
        const prevFocus = state.qFocusFilter;
        const prevTopic = state.topicFilter;
        const prevOpenProbs = new Set(state.openProblems);
        const prevOpenQs = new Set(state.openQuestions);

        // Render ALL 3 sections completely (all 8 solved problems expanded + all 32 solved Qs expanded + all 10 topic bars)
        state.probFilter = 'all';
        state.qChapterFilter = 'all';
        state.qTypeFilter = 'all';
        state.qFocusFilter = 'all';
        state.topicFilter = 'all';
        PINNED_PROBLEMS.forEach((p) => state.openProblems.add(p.id));
        EXPECTED_QUESTIONS.forEach((q) => state.openQuestions.add(q.id));

        const booklet = document.createElement('div');
        booklet.id = 'cg-exp-print-booklet';
        booklet.className = 'kernal-print-booklet cg-exp-dash';
        booklet.innerHTML = `
          <header class="kernal-print-cover">
            <div class="kernal-print-cover-meta" lang="en">KERNAL · CS222 COMPUTER GRAPHICS · EXPECTED EXAM GUIDE</div>
            <h1>الملف الشامل للأسئلة المتوقعة ومسائل المحاضرات المحلولة</h1>
            <p>تحليل 13 امتحان سابق (2020–2026 · شامل ميدتيرم نوفمبر 2026) · ${PINNED_PROBLEMS.length} مسألة محلولة بالجدول والمصفوفات والرسمة · ${EXPECTED_QUESTIONS.length} سؤال اختياري وصح وغلط وأكمل محلول ومشروح · خريطة تكرار الموضوعات.</p>
          </header>
          <section class="cg-exp-kpi-grid">
            <div class="cg-exp-kpi-card"><span class="cg-exp-kpi-label">الامتحانات المحلّلة</span><strong class="cg-exp-kpi-val" lang="en">13</strong></div>
            <div class="cg-exp-kpi-card"><span class="cg-exp-kpi-label">أسئلة داخل المنهج</span><strong class="cg-exp-kpi-val" lang="en">547</strong></div>
            <div class="cg-exp-kpi-card is-accent"><span class="cg-exp-kpi-label">مسائل محلولة</span><strong class="cg-exp-kpi-val" lang="en">${PINNED_PROBLEMS.length}</strong></div>
            <div class="cg-exp-kpi-card is-sage"><span class="cg-exp-kpi-label">أسئلة متوقعة محلولة</span><strong class="cg-exp-kpi-val" lang="en">${EXPECTED_QUESTIONS.length}</strong></div>
          </section>
          <div class="kernal-print-part">
            <h2 class="kernal-print-part-title">القسم الأول: جميع مسائل المحاضرات والامتحانات بالحل النموذجي (${PINNED_PROBLEMS.length})</h2>
            ${renderProblemsSection()}
          </div>
          <div class="kernal-print-part is-two-col">
            <h2 class="kernal-print-part-title">القسم الثاني: جميع أسئلة الاختياري والصح والغلط وأكمل محلولة ومشروحة (${EXPECTED_QUESTIONS.length})</h2>
            ${renderTheorySection()}
          </div>
          <div class="kernal-print-part">
            <h2 class="kernal-print-part-title">القسم الثالث: خريطة تكرار الموضوعات في الامتحانات</h2>
            ${renderAnalyticsSection()}
          </div>
        `;

        // Restore in-memory filters immediately, keep booklet mounted only during print
        state.activeTab = prevTab;
        state.probFilter = prevProbFilter;
        state.qChapterFilter = prevCh;
        state.qTypeFilter = prevType;
        state.qFocusFilter = prevFocus;
        state.topicFilter = prevTopic;
        state.openProblems.clear();
        prevOpenProbs.forEach((id) => state.openProblems.add(id));
        state.openQuestions.clear();
        prevOpenQs.forEach((id) => state.openQuestions.add(id));

        document.getElementById('cg-exp-print-booklet')?.remove();
        document.body.appendChild(booklet);
        document.body.classList.add('kernal-printing-booklet');
        if (window.PortalUI?.icons) window.PortalUI.icons(booklet);

        const cleanup = () => {
          document.body.classList.remove('kernal-printing-booklet');
          booklet.remove();
        };
        window.addEventListener('afterprint', cleanup, { once: true });
        window.setTimeout(() => window.print(), 100);
      });
      mountEl.querySelectorAll('[data-exp-tab]').forEach((b) => {
        b.addEventListener('click', () => { state.activeTab = b.dataset.expTab; render(); });
      });
      mountEl.querySelectorAll('[data-prob-filter]').forEach((b) => {
        b.addEventListener('click', () => { state.probFilter = b.dataset.probFilter || 'all'; render(); });
      });
      mountEl.querySelectorAll('[data-q-ch]').forEach((b) => {
        b.addEventListener('click', () => { state.qChapterFilter = b.dataset.qCh || 'all'; render(); });
      });
      mountEl.querySelectorAll('[data-q-type]').forEach((b) => {
        b.addEventListener('click', () => { state.qTypeFilter = b.dataset.qType || 'all'; render(); });
      });
      mountEl.querySelectorAll('[data-q-focus]').forEach((b) => {
        b.addEventListener('click', () => { state.qFocusFilter = b.dataset.qFocus || 'all'; render(); });
      });
      mountEl.querySelectorAll('[data-topic-filter]').forEach((b) => {
        b.addEventListener('click', () => { state.topicFilter = b.dataset.topicFilter || 'all'; render(); });
      });
      mountEl.querySelectorAll('[data-toggle-prob]').forEach((b) => {
        b.addEventListener('click', () => {
          const id = b.dataset.toggleProb;
          if (state.openProblems.has(id)) state.openProblems.delete(id);
          else state.openProblems.add(id);
          render();
        });
      });
      mountEl.querySelectorAll('[data-toggle-theory]').forEach((b) => {
        b.addEventListener('click', () => {
          const id = b.dataset.toggleTheory;
          if (state.openQuestions.has(id)) state.openQuestions.delete(id);
          else state.openQuestions.add(id);
          render();
        });
      });

      if (window.PortalUI && typeof window.PortalUI.icons === 'function') {
        window.PortalUI.icons(mountEl);
      } else if (window.lucide && typeof window.lucide.createIcons === 'function') {
        window.lucide.createIcons();
      }
    }

    render();
  }

  root.CGExpectedDashboard = {
    render: renderExpectedDashboard,
    stats: {
      examsCount: 13,
      pinnedProblemsCount: PINNED_PROBLEMS.length,
      topicsCount: EXPECTED_TOPICS.length,
      theoryCount: EXPECTED_QUESTIONS.length
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
