/**
 * Computer Graphics Chapter 3: Output Primitives & Bresenham's Algorithm
 * Interactive Lesson Logic:
 * 1. Screen Coordinate Grid (#screenCoordSvg) with click + keyboard accessibility
 * 2. Static Vector Diagrams (#jaggiesSvg, #d1d2Svg) with WCAG AA theme-aware colors
 * 3. Solved Example Stepper & Plotter (#exampleTableBody, #examplePlotSvg, #btnExPrev, #btnExNext, #btnExAll)
 * 4. Custom Bresenham Solver (#customSolverTableBody, #customSolverSvg, #solverSummaryCards) with all slope & boundary cases
 * 5. Quiz Engine (34 questions across #quiz-sec1..#quiz-sec6 and #quiz-all) with PortalStorage persistence
 * 6. Shared Reading Controls, TOC Drawer, Section Navigation, and Breadcrumb Sync
 */

(function () {
  'use strict';

  const STORAGE_KEY_QUIZ = 'sem2_cg_chapter3_answers_v1';
  const STORAGE_KEY_FONT = 'sem2_cg_font_scale';
  const STORAGE_KEY_SPACING = 'sem2_cg_line_spacing';

  const rawStorage = window.PortalStorage || null;
  const storage = {
    getString: function (k, d) {
      try {
        const val = rawStorage && typeof rawStorage.getItem === 'function' ? rawStorage.getItem(k) : localStorage.getItem(k);
        return val !== null && val !== undefined ? val : d;
      } catch (_e) {
        return d;
      }
    },
    setString: function (k, v) {
      try {
        if (rawStorage && typeof rawStorage.setItem === 'function') {
          rawStorage.setItem(k, String(v));
        } else {
          localStorage.setItem(k, String(v));
        }
      } catch (_e) {
        /* ignore */
      }
    },
    getJSON: function (k, d) {
      try {
        const r = this.getString(k, null);
        return r ? JSON.parse(r) : d;
      } catch (_e) {
        return d;
      }
    },
    setJSON: function (k, v) {
      try {
        this.setString(k, JSON.stringify(v));
      } catch (_e) {
        /* ignore */
      }
    }
  };

  let userAnswers = storage.getJSON(STORAGE_KEY_QUIZ, {});

  function escapeHtml(value) {
    if (window.PortalUI && typeof window.PortalUI.escapeHtml === 'function') {
      return window.PortalUI.escapeHtml(value);
    }
    return String(value ?? '').replace(/[&<>"']/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
  }

  function getQuestions() {
    if (Array.isArray(window.quizQuestions)) {
      return window.quizQuestions;
    }
    if (Array.isArray(window.QUIZ_QUESTIONS)) {
      return window.QUIZ_QUESTIONS;
    }
    return [];
  }

  /* =========================================================================
   * 1. INTERACTIVE SCREEN COORDINATE DIAGRAM (#screenCoordSvg)
   * ========================================================================= */
  const activePixelCoord = { x: 2, y: 1 };

  function renderScreenCoordSvg(activeX, activeY) {
    if (typeof activeX === 'number') activePixelCoord.x = activeX;
    if (typeof activeY === 'number') activePixelCoord.y = activeY;

    const svg = document.getElementById('screenCoordSvg');
    if (!svg) return;

    const cols = 6;
    const rows = 4;
    const cellW = 48;
    const cellH = 44;
    const startX = 76;
    const startY = 28;
    let html = '';

    html += '<text x="' + (startX + (cols * cellW) / 2) + '" y="18" text-anchor="middle" font-size="11" font-weight="bold" fill="var(--study-ink)">Pixel Columns X (0 → Left to Right)</text>';
    html += '<text x="20" y="' + (startY + (rows * cellH) / 2) + '" text-anchor="middle" font-size="11" font-weight="bold" fill="var(--study-ink)" transform="rotate(-90, 20, ' + (startY + (rows * cellH) / 2) + ')">Scan Lines Y (0 at Bottom)</text>';

    for (let r = 0; r < rows; r++) {
      const scanY = rows - 1 - r;
      const py = startY + r * cellH;
      html += '<text x="' + (startX - 10) + '" y="' + (py + cellH / 2 + 4) + '" text-anchor="end" font-size="12" font-family="monospace" font-weight="bold" fill="var(--study-ink)">Y=' + scanY + '</text>';

      for (let c = 0; c < cols; c++) {
        const px = startX + c * cellW;
        const isSel = c === activePixelCoord.x && scanY === activePixelCoord.y;
        const fill = isSel ? 'var(--study-accent)' : 'var(--study-soft)';
        const textCol = isSel ? 'var(--study-on-accent)' : 'var(--study-ink)';
        const strokeCol = isSel ? 'var(--study-ink)' : 'var(--study-line)';
        const strokeW = isSel ? '2' : '1';
        const pressedAttr = isSel ? 'true' : 'false';

        html += '<g class="coord-pixel-cell" role="button" tabindex="0" data-col="' + c + '" data-scan="' + scanY + '" aria-pressed="' + pressedAttr + '" aria-label="Pixel Column X = ' + c + ', Scan Line Y = ' + scanY + '" style="cursor:pointer">';
        html += '<rect x="' + (px + 2) + '" y="' + (py + 2) + '" width="' + (cellW - 4) + '" height="' + (cellH - 4) + '" rx="6" fill="' + fill + '" stroke="' + strokeCol + '" stroke-width="' + strokeW + '"/>';
        html += '<text x="' + (px + cellW / 2) + '" y="' + (py + cellH / 2 + 4) + '" text-anchor="middle" font-size="11" font-family="monospace" font-weight="bold" fill="' + textCol + '">(' + c + ',' + scanY + ')</text>';
        html += '</g>';
      }
    }

    for (let col = 0; col < cols; col++) {
      const cx = startX + col * cellW + cellW / 2;
      html += '<text x="' + cx + '" y="' + (startY + rows * cellH + 22) + '" text-anchor="middle" font-size="12" font-family="monospace" font-weight="bold" fill="var(--study-ink)">X=' + col + '</text>';
    }

    const bottomY = startY + rows * cellH + 46;
    html += '<line x1="' + startX + '" y1="' + bottomY + '" x2="' + (startX + 120) + '" y2="' + bottomY + '" stroke="var(--cg-svg-emerald)" stroke-width="2.5"/>';
    html += '<text x="' + (startX + 128) + '" y="' + (bottomY + 4) + '" font-size="11" font-weight="bold" fill="var(--cg-svg-emerald)">Origin (0,0) at Bottom-Left</text>';

    svg.innerHTML = html;

    const readout = document.getElementById('coordReadout');
    if (readout) {
      readout.textContent = 'Pixel: (Col X = ' + activePixelCoord.x + ', Scan Line Y = ' + activePixelCoord.y + ')';
    }

    const cells = svg.querySelectorAll('.coord-pixel-cell');
    cells.forEach(function (cell) {
      const selectCell = function (shouldRefocus) {
        const nextX = Number(cell.getAttribute('data-col'));
        const nextY = Number(cell.getAttribute('data-scan'));
        renderScreenCoordSvg(nextX, nextY);
        if (shouldRefocus) {
          const updated = svg.querySelector('.coord-pixel-cell[data-col="' + nextX + '"][data-scan="' + nextY + '"]');
          if (updated) updated.focus();
        }
      };

      cell.addEventListener('click', function () {
        selectCell(false);
      });

      cell.addEventListener('keydown', function (ev) {
        if (ev.key === 'Enter' || ev.key === ' ') {
          ev.preventDefault();
          selectCell(true);
        }
      });
    });
  }

  window.renderScreenCoordSvg = renderScreenCoordSvg;

  /* =========================================================================
   * 2. JAGGIES SVG (#jaggiesSvg) & d1/d2 SVG (#d1d2Svg)
   * ========================================================================= */
  function renderJaggiesSvg() {
    const svg = document.getElementById('jaggiesSvg');
    if (!svg) return;

    const cols = 8;
    const rows = 4;
    const size = 38;
    const ox = 50;
    const oy = 18;
    const plotted = [
      [0, 0],
      [1, 0],
      [2, 1],
      [3, 1],
      [4, 2],
      [5, 2],
      [6, 3],
      [7, 3]
    ];
    let html = '';

    for (let r = 0; r < rows; r++) {
      const sy = rows - 1 - r;
      for (let c = 0; c < cols; c++) {
        const isOn = plotted.some(function (p) {
          return p[0] === c && p[1] === sy;
        });
        const px = ox + c * size;
        const py = oy + r * size;
        html += '<rect x="' + px + '" y="' + py + '" width="' + size + '" height="' + size + '" fill="' + (isOn ? 'var(--cg-svg-soft-blue)' : 'transparent') + '" stroke="var(--study-line)" stroke-width="1"/>';
        if (isOn) {
          html += '<circle cx="' + (px + size / 2) + '" cy="' + (py + size / 2) + '" r="6" fill="var(--study-accent)"/>';
        }
      }
    }

    const xStart = ox + size / 2;
    const yStart = oy + (rows - 1) * size + size / 2;
    const xEnd = ox + (cols - 1) * size + size / 2;
    const yEnd = oy + size / 2;

    html += '<line x1="' + xStart + '" y1="' + yStart + '" x2="' + xEnd + '" y2="' + yEnd + '" stroke="var(--cg-svg-danger)" stroke-width="2.5" stroke-dasharray="6,4"/>';

    const pts = plotted
      .map(function (p) {
        const cx = ox + p[0] * size + size / 2;
        const cy = oy + (rows - 1 - p[1]) * size + size / 2;
        return cx + ',' + cy;
      })
      .join(' ');

    html += '<polyline points="' + pts + '" fill="none" stroke="var(--study-accent)" stroke-width="2.5"/>';
    html += '<text x="50" y="194" font-size="11" font-weight="bold" fill="var(--cg-svg-danger)">--- Ideal Smooth Line</text>';
    html += '<text x="220" y="194" font-size="11" font-weight="bold" fill="var(--study-accent)">● Plotted Stair-Step Pixels (The Jaggies)</text>';

    svg.innerHTML = html;
  }

  function renderD1D2Svg() {
    const svg = document.getElementById('d1d2Svg');
    if (!svg) return;

    const xk = 95;
    const xk1 = 265;
    const yk1 = 75;
    const yk = 215;
    const yTrue = 160;
    let html = '';

    html += '<line x1="45" y1="' + yk1 + '" x2="395" y2="' + yk1 + '" stroke="var(--study-line)" stroke-width="1.5" stroke-dasharray="5,5"/>';
    html += '<line x1="45" y1="' + yk + '" x2="395" y2="' + yk + '" stroke="var(--study-line)" stroke-width="1.5" stroke-dasharray="5,5"/>';
    html += '<line x1="' + xk + '" y1="35" x2="' + xk + '" y2="255" stroke="var(--study-line)" stroke-width="1.5" stroke-dasharray="5,5"/>';
    html += '<line x1="' + xk1 + '" y1="35" x2="' + xk1 + '" y2="255" stroke="var(--study-line)" stroke-width="1.5" stroke-dasharray="5,5"/>';

    html += '<text x="40" y="' + (yk1 + 4) + '" text-anchor="end" font-size="12" font-family="monospace" font-weight="bold" fill="var(--study-ink)">y_k+1</text>';
    html += '<text x="40" y="' + (yk + 4) + '" text-anchor="end" font-size="12" font-family="monospace" font-weight="bold" fill="var(--study-ink)">y_k</text>';
    html += '<text x="' + xk + '" y="275" text-anchor="middle" font-size="12" font-family="monospace" font-weight="bold" fill="var(--study-ink)">x_k</text>';
    html += '<text x="' + xk1 + '" y="275" text-anchor="middle" font-size="12" font-family="monospace" font-weight="bold" fill="var(--study-ink)">x_k + 1</text>';

    html += '<line x1="55" y1="230" x2="375" y2="120" stroke="var(--cg-svg-emerald)" stroke-width="3"/>';
    html += '<text x="372" y="106" text-anchor="end" font-size="11" font-weight="bold" fill="var(--cg-svg-emerald)">True Line Path (y)</text>';

    html += '<circle cx="' + xk + '" cy="' + yk + '" r="8" fill="var(--study-accent)"/>';
    html += '<text x="' + xk + '" y="' + (yk + 22) + '" text-anchor="middle" font-size="11" font-weight="bold" fill="var(--study-accent)">Current (x_k, y_k)</text>';

    html += '<circle cx="' + xk1 + '" cy="' + yk1 + '" r="8" fill="var(--cg-svg-purple)"/>';
    html += '<text x="' + (xk1 - 12) + '" y="' + (yk1 - 12) + '" text-anchor="end" font-size="11" font-weight="bold" fill="var(--cg-svg-purple)">Upper Pixel (x_k+1, y_k+1)</text>';

    html += '<circle cx="' + xk1 + '" cy="' + yk + '" r="8" fill="var(--cg-svg-amber)"/>';
    html += '<text x="' + (xk1 - 12) + '" y="' + (yk + 22) + '" text-anchor="end" font-size="11" font-weight="bold" fill="var(--cg-svg-amber)">Lower Pixel (x_k+1, y_k)</text>';

    html += '<circle cx="' + xk1 + '" cy="' + yTrue + '" r="5" fill="var(--cg-svg-emerald)"/>';

    html += '<line x1="' + (xk1 + 22) + '" y1="' + yTrue + '" x2="' + (xk1 + 22) + '" y2="' + yk + '" stroke="var(--cg-svg-amber)" stroke-width="2.5"/>';
    html += '<text x="' + (xk1 + 30) + '" y="' + ((yTrue + yk) / 2 + 4) + '" font-size="12" font-family="monospace" font-weight="bold" fill="var(--cg-svg-amber)">d1 = y - y_k</text>';

    html += '<line x1="' + (xk1 + 22) + '" y1="' + yk1 + '" x2="' + (xk1 + 22) + '" y2="' + yTrue + '" stroke="var(--cg-svg-purple)" stroke-width="2.5"/>';
    html += '<text x="' + (xk1 + 30) + '" y="' + ((yk1 + yTrue) / 2 + 4) + '" font-size="12" font-family="monospace" font-weight="bold" fill="var(--cg-svg-purple)">d2 = (y_k+1) - y</text>';

    svg.innerHTML = html;
  }

  /* =========================================================================
   * 3. SOLVED EXAMPLE TABLE & STEPPER (SLIDES 27-30: (20,10) -> (30,18))
   * ========================================================================= */
  const EX_STEPS = [
    { k: 0, pk: 6, sign: 'موجب (≥ 0) ⟹ زود y', pt: [21, 11], nextCalc: 'p1 = 6 - 4 = 2' },
    { k: 1, pk: 2, sign: 'موجب (≥ 0) ⟹ زود y', pt: [22, 12], nextCalc: 'p2 = 2 - 4 = -2' },
    { k: 2, pk: -2, sign: 'سالب (< 0) ⟹ ثبت y', pt: [23, 12], nextCalc: 'p3 = -2 + 16 = 14' },
    { k: 3, pk: 14, sign: 'موجب (≥ 0) ⟹ زود y', pt: [24, 13], nextCalc: 'p4 = 14 - 4 = 10' },
    { k: 4, pk: 10, sign: 'موجب (≥ 0) ⟹ زود y', pt: [25, 14], nextCalc: 'p5 = 10 - 4 = 6' },
    { k: 5, pk: 6, sign: 'موجب (≥ 0) ⟹ زود y', pt: [26, 15], nextCalc: 'p6 = 6 - 4 = 2' },
    { k: 6, pk: 2, sign: 'موجب (≥ 0) ⟹ زود y', pt: [27, 16], nextCalc: 'p7 = 2 - 4 = -2' },
    { k: 7, pk: -2, sign: 'سالب (< 0) ⟹ ثبت y', pt: [28, 16], nextCalc: 'p8 = -2 + 16 = 14' },
    { k: 8, pk: 14, sign: 'موجب (≥ 0) ⟹ زود y', pt: [29, 17], nextCalc: 'p9 = 14 - 4 = 10' },
    { k: 9, pk: 10, sign: 'موجب (≥ 0) ⟹ زود y', pt: [30, 18], nextCalc: 'وصلنا لنقطة النهاية!' }
  ];
  let currentExStep = 10;

  function renderSolvedExample() {
    const tbody = document.getElementById('exampleTableBody');
    const badge = document.getElementById('exStepBadge');
    if (!tbody || !badge) return;

    badge.textContent = currentExStep === 10 ? 'كل الخطوات (10/10)' : 'الخطوة k = ' + (currentExStep - 1) + ' (' + currentExStep + '/10)';

    tbody.innerHTML = EX_STEPS.slice(0, currentExStep)
      .map(function (s, idx) {
        const isCurrent = idx === currentExStep - 1 && currentExStep < 10;
        const rowCls = isCurrent ? 'ex-step-row active-step-row font-bold' : 'ex-step-row';
        const signCls = s.pk >= 0 ? 'cg-text-emerald' : 'cg-text-amber';
        return (
          '<tr class="' + rowCls + '" tabindex="0" data-step="' + (idx + 1) + '" aria-label="الخطوة k = ' + s.k + '، البكسل (' + s.pt[0] + ', ' + s.pt[1] + ')">' +
          '<td class="p-2.5 font-mono font-bold" dir="ltr">' + s.k + '</td>' +
          '<td class="p-2.5 font-mono font-bold" dir="ltr">' + s.pk + '</td>' +
          '<td class="p-2.5 font-bold ' + signCls + '">' + s.sign + '</td>' +
          '<td class="p-2.5 font-mono font-bold cg-text-blue" dir="ltr">(' + s.pt[0] + ', ' + s.pt[1] + ')</td>' +
          '<td class="p-2.5 font-mono text-xs" dir="ltr">' + s.nextCalc + '</td>' +
          '</tr>'
        );
      })
      .join('');

    const rows = tbody.querySelectorAll('.ex-step-row');
    rows.forEach(function (row) {
      const stepNum = Number(row.getAttribute('data-step'));
      row.addEventListener('click', function () {
        setExStep(stepNum);
      });
      row.addEventListener('keydown', function (ev) {
        if (ev.key === 'Enter' || ev.key === ' ') {
          ev.preventDefault();
          setExStep(stepNum);
        }
      });
    });

    renderExamplePlotSvg();
  }

  function setExStep(step) {
    currentExStep = Math.max(1, Math.min(10, Number(step) || 10));
    renderSolvedExample();
  }

  window.setExStep = setExStep;

  function renderExamplePlotSvg() {
    const svg = document.getElementById('examplePlotSvg');
    if (!svg) return;

    const allPts = [[20, 10]].concat(
      EX_STEPS.slice(0, currentExStep).map(function (s) {
        return s.pt;
      })
    );
    const minX = 20;
    const maxX = 30;
    const minY = 10;
    const maxY = 18;
    const cell = 28;
    const ox = 56;
    const oy = 24;
    const cols = maxX - minX + 1;
    const rows = maxY - minY + 1;
    let html = '';

    for (let r = 0; r < rows; r++) {
      const yVal = maxY - r;
      const py = oy + r * cell;
      html += '<text x="' + (ox - 10) + '" y="' + (py + cell / 2 + 4) + '" text-anchor="end" font-size="11" font-family="monospace" font-weight="bold" fill="var(--study-ink)">' + yVal + '</text>';

      for (let c = 0; c < cols; c++) {
        const xVal = minX + c;
        const px = ox + c * cell;
        const isPlotted = allPts.some(function (p) {
          return p[0] === xVal && p[1] === yVal;
        });
        const isRepeat = (xVal === 23 && yVal === 12) || (xVal === 28 && yVal === 16);
        const fill = isPlotted ? (isRepeat ? 'var(--cg-svg-amber)' : 'var(--study-accent)') : 'transparent';
        html += '<rect x="' + px + '" y="' + py + '" width="' + cell + '" height="' + cell + '" fill="' + fill + '" fill-opacity="' + (isPlotted ? '0.24' : '1') + '" stroke="var(--study-line)" stroke-width="1"/>';
        if (isPlotted) {
          html += '<circle cx="' + (px + cell / 2) + '" cy="' + (py + cell / 2) + '" r="6" fill="' + fill + '"/>';
        }
      }
    }

    for (let col = 0; col < cols; col++) {
      const xLabel = minX + col;
      const cx = ox + col * cell + cell / 2;
      html += '<text x="' + cx + '" y="' + (oy + rows * cell + 18) + '" text-anchor="middle" font-size="11" font-family="monospace" font-weight="bold" fill="var(--study-ink)">' + xLabel + '</text>';
    }

    const x1 = ox + cell / 2;
    const y1 = oy + (rows - 1) * cell + cell / 2;
    const x2 = ox + (cols - 1) * cell + cell / 2;
    const y2 = oy + cell / 2;
    html += '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="var(--cg-svg-emerald)" stroke-width="2" stroke-dasharray="4,4"/>';
    html += '<text x="56" y="318" font-size="11" font-weight="bold" fill="var(--study-accent)">● Plotted Pixels</text>';
    html += '<text x="190" y="318" font-size="11" font-weight="bold" fill="var(--cg-svg-amber)">● Flat Y Steps (k=2 &amp; k=7)</text>';

    svg.innerHTML = html;
  }

  /* =========================================================================
   * 4. INTERACTIVE CUSTOM BRESENHAM SOLVER (SECTION 6)
   * ========================================================================= */
  function syncPresetButtons(x0, y0, x1, y1) {
    const key = [x0, y0, x1, y1].join(',');
    const btns = document.querySelectorAll('.preset-line-btn');
    btns.forEach(function (btn) {
      const isMatch = btn.getAttribute('data-preset-line') === key;
      btn.setAttribute('aria-pressed', isMatch ? 'true' : 'false');
    });
  }

  const MAX_SOLVER_ABS_COORD = 1e6;
  const MAX_SOLVER_DELTA = 30;

  function parseSolverCoord(val) {
    const num = Number(val);
    if (!Number.isFinite(num)) return 0;
    return Math.trunc(num);
  }

  function solveCustomBresenham(x0, y0, x1, y1) {
    const summaryEl = document.getElementById('solverSummaryCards');
    const tbody = document.getElementById('customSolverTableBody');
    const svg = document.getElementById('customSolverSvg');
    if (!summaryEl || !tbody || !svg) return;

    x0 = parseSolverCoord(x0);
    y0 = parseSolverCoord(y0);
    x1 = parseSolverCoord(x1);
    y1 = parseSolverCoord(y1);

    const rawDx = x1 - x0;
    const rawDy = y1 - y0;
    const dx = Math.abs(rawDx);
    const dy = Math.abs(rawDy);

    syncPresetButtons(x0, y0, x1, y1);

    if (
      Math.abs(x0) > MAX_SOLVER_ABS_COORD ||
      Math.abs(y0) > MAX_SOLVER_ABS_COORD ||
      Math.abs(x1) > MAX_SOLVER_ABS_COORD ||
      Math.abs(y1) > MAX_SOLVER_ABS_COORD ||
      dx > MAX_SOLVER_DELTA ||
      dy > MAX_SOLVER_DELTA
    ) {
      summaryEl.innerHTML =
        '<div class="card-surface p-2.5 rounded-lg"><div class="text-xs" style="color:var(--study-muted)">Δx , Δy</div><div class="font-mono font-bold text-sm" dir="ltr">Δx=' + dx + ', Δy=' + dy + '</div></div>' +
        '<div class="card-surface p-2.5 rounded-lg"><div class="text-xs" style="color:var(--study-muted)">الحالة (Case)</div><div class="font-bold text-xs">نطاق غير مدعوم — الحد الأقصى للمدى ±' + MAX_SOLVER_DELTA + '</div></div>' +
        '<div class="card-surface p-2.5 rounded-lg"><div class="text-xs" style="color:var(--study-muted)">حد الإحداثيات</div><div class="font-mono font-bold text-xs" dir="ltr">±1,000,000</div></div>' +
        '<div class="card-surface p-2.5 rounded-lg"><div class="text-xs" style="color:var(--study-muted)">التنبيه</div><div class="font-bold text-xs cg-text-amber">المدى المسموح ±' + MAX_SOLVER_DELTA + ' بكسل</div></div>';

      tbody.innerHTML =
        '<tr>' +
        '<td class="p-2 font-mono font-bold" dir="ltr">—</td>' +
        '<td class="p-2 font-mono font-bold" dir="ltr">—</td>' +
        '<td class="p-2 text-xs font-bold cg-text-amber" colspan="3">المدى المطلوب يتجاوز الحد المسموح للعرض التفاعلي (الحد الأقصى للفرق ±' + MAX_SOLVER_DELTA + ' بكسل ولكل إحداثي ±1,000,000). أدخل نقطتين أقرب للمتابعة.</td>' +
        '</tr>';

      svg.innerHTML =
        '<text x="200" y="120" text-anchor="middle" font-size="13" font-family="inherit" font-weight="bold" fill="var(--study-muted)">المدى يتجاوز ±' + MAX_SOLVER_DELTA + ' — أدخل نقطتين بفرق لا يتجاوز ' + MAX_SOLVER_DELTA + ' بكسل</text>';
      return;
    }

    const sx = x0 < x1 ? 1 : x0 > x1 ? -1 : 0;
    const sy = y0 < y1 ? 1 : y0 > y1 ? -1 : 0;

    // Boundary Case 0: Identical endpoints (dx = 0, dy = 0)
    if (dx === 0 && dy === 0) {
      summaryEl.innerHTML =
        '<div class="card-surface p-2.5 rounded-lg"><div class="text-xs" style="color:var(--study-muted)">Δx , Δy</div><div class="font-mono font-bold text-sm" dir="ltr">Δx=0, Δy=0</div></div>' +
        '<div class="card-surface p-2.5 rounded-lg"><div class="text-xs" style="color:var(--study-muted)">الحالة (Case)</div><div class="font-bold text-xs">نقطة واحدة (Single Point)</div></div>' +
        '<div class="card-surface p-2.5 rounded-lg"><div class="text-xs" style="color:var(--study-muted)">الثوابت</div><div class="font-mono font-bold text-xs" dir="ltr">0 , 0</div></div>' +
        '<div class="card-surface p-2.5 rounded-lg"><div class="text-xs" style="color:var(--study-muted)">معامل البداية p_0</div><div class="font-mono font-bold text-sm cg-text-blue" dir="ltr">p0 = 0</div></div>';

      tbody.innerHTML =
        '<tr>' +
        '<td class="p-2 font-mono font-bold" dir="ltr">0</td>' +
        '<td class="p-2 font-mono font-bold" dir="ltr">0</td>' +
        '<td class="p-2 text-xs font-bold cg-text-emerald">نقطتا البداية والنهاية متطابقتان ⟹ بكسل واحد فقط</td>' +
        '<td class="p-2 font-mono font-bold cg-text-blue" dir="ltr">(' + x0 + ', ' + y0 + ')</td>' +
        '<td class="p-2 font-mono text-xs" dir="ltr">End (Single Pixel)</td>' +
        '</tr>';

      renderCustomPlotSvg([[x0, y0]]);
      return;
    }

    const steep = dy > dx;
    const fastDelta = steep ? dy : dx;
    const slowDelta = steep ? dx : dy;
    const c1 = 2 * slowDelta;
    const c2 = 2 * slowDelta - 2 * fastDelta;
    const p0 = 2 * slowDelta - fastDelta;

    let caseLabel;
    if (dx === 0) {
      caseLabel = 'خط رأسي مباشر (Δx = 0, m = ∞)';
    } else if (dy === 0) {
      caseLabel = 'خط أفقي مباشر (Δy = 0, m = 0)';
    } else if (steep) {
      caseLabel = 'ميل حاد |m| > 1 (المحور السريع Y)';
    } else if (rawDx * rawDy < 0) {
      caseLabel = 'ميل سالب خفيف (-1 ≤ m < 0)';
    } else {
      caseLabel = 'قياسية 0 < m ≤ 1 (المحور السريع X)';
    }

    summaryEl.innerHTML =
      '<div class="card-surface p-2.5 rounded-lg"><div class="text-xs" style="color:var(--study-muted)">Δx , Δy</div><div class="font-mono font-bold text-sm" dir="ltr">Δx=' + dx + ', Δy=' + dy + '</div></div>' +
      '<div class="card-surface p-2.5 rounded-lg"><div class="text-xs" style="color:var(--study-muted)">الحالة (Case)</div><div class="font-bold text-xs">' + escapeHtml(caseLabel) + '</div></div>' +
      '<div class="card-surface p-2.5 rounded-lg"><div class="text-xs" style="color:var(--study-muted)">الثوابت</div><div class="font-mono font-bold text-xs" dir="ltr">' + c1 + ' , ' + c2 + '</div></div>' +
      '<div class="card-surface p-2.5 rounded-lg"><div class="text-xs" style="color:var(--study-muted)">معامل البداية p_0</div><div class="font-mono font-bold text-sm cg-text-blue" dir="ltr">p0 = ' + p0 + '</div></div>';

    let pk = p0;
    let cx = x0;
    let cy = y0;
    const steps = [];
    const points = [[cx, cy]];

    for (let k = 0; k < fastDelta; k++) {
      const prevPk = pk;
      let decisionText = '';
      let calcText = '';

      if (!steep) {
        cx += sx;
        if (prevPk < 0) {
          pk = prevPk + c1;
          decisionText = 'سالب (<0) ⟹ ثبت y';
          calcText = prevPk + ' + ' + c1 + ' = ' + pk;
        } else {
          cy += sy;
          pk = prevPk + c2;
          const yVerb = sy < 0 ? 'نقص y بـ 1' : 'زود y بـ 1';
          decisionText = 'موجب/صفر (≥0) ⟹ ' + yVerb;
          calcText = prevPk + ' + (' + c2 + ') = ' + pk;
        }
      } else {
        cy += sy;
        if (prevPk < 0) {
          pk = prevPk + c1;
          decisionText = 'سالب (<0) ⟹ ثبت x';
          calcText = prevPk + ' + ' + c1 + ' = ' + pk;
        } else {
          cx += sx;
          pk = prevPk + c2;
          const xVerb = sx < 0 ? 'نقص x بـ 1' : 'زود x بـ 1';
          decisionText = 'موجب/صفر (≥0) ⟹ ' + xVerb;
          calcText = prevPk + ' + (' + c2 + ') = ' + pk;
        }
      }

      points.push([cx, cy]);
      steps.push({
        k: k,
        pk: prevPk,
        decisionText: decisionText,
        pt: [cx, cy],
        calcText: k === fastDelta - 1 ? 'وصلنا للنهاية' : calcText
      });
    }

    tbody.innerHTML = steps
      .map(function (s) {
        return (
          '<tr>' +
          '<td class="p-2 font-mono font-bold" dir="ltr">' + s.k + '</td>' +
          '<td class="p-2 font-mono font-bold" dir="ltr">' + s.pk + '</td>' +
          '<td class="p-2 text-xs font-bold ' + (s.pk >= 0 ? 'cg-text-emerald' : 'cg-text-amber') + '">' + s.decisionText + '</td>' +
          '<td class="p-2 font-mono font-bold cg-text-blue" dir="ltr">(' + s.pt[0] + ', ' + s.pt[1] + ')</td>' +
          '<td class="p-2 font-mono text-xs" dir="ltr">' + s.calcText + '</td>' +
          '</tr>'
        );
      })
      .join('');

    renderCustomPlotSvg(points);
  }

  function renderCustomPlotSvg(points) {
    const svg = document.getElementById('customSolverSvg');
    if (!svg || !points.length) return;

    const xs = points.map(function (p) {
      return p[0];
    });
    const ys = points.map(function (p) {
      return p[1];
    });
    const minX = Math.min.apply(null, xs);
    const maxX = Math.max.apply(null, xs);
    const minY = Math.min.apply(null, ys);
    const maxY = Math.max.apply(null, ys);

    const cols = Math.min(MAX_SOLVER_DELTA + 2, Math.max(2, maxX - minX + 1));
    const rows = Math.min(MAX_SOLVER_DELTA + 2, Math.max(2, maxY - minY + 1));
    const cell = Math.max(8, Math.min(34, Math.floor(310 / Math.max(cols, rows))));
    const ox = 56;
    const oy = 22;
    const pointSet = new Set(points.map(function (p) { return p[0] + ',' + p[1]; }));
    let html = '';

    for (let r = 0; r < rows; r++) {
      const yVal = maxY - r;
      const py = oy + r * cell;
      html += '<text x="' + (ox - 8) + '" y="' + (py + cell / 2 + 4) + '" text-anchor="end" font-size="10" font-family="monospace" font-weight="bold" fill="var(--study-ink)">' + yVal + '</text>';

      for (let c = 0; c < cols; c++) {
        const xVal = minX + c;
        const px = ox + c * cell;
        const isOn = pointSet.has(xVal + ',' + yVal);
        html += '<rect x="' + px + '" y="' + py + '" width="' + cell + '" height="' + cell + '" fill="' + (isOn ? 'var(--cg-svg-soft-blue)' : 'transparent') + '" stroke="var(--study-line)" stroke-width="1"/>';
        if (isOn) {
          html += '<circle cx="' + (px + cell / 2) + '" cy="' + (py + cell / 2) + '" r="' + Math.max(3, cell * 0.22) + '" fill="var(--study-accent)"/>';
        }
      }
    }

    for (let col = 0; col < cols; col++) {
      const xLabel = minX + col;
      const cx = ox + col * cell + cell / 2;
      html += '<text x="' + cx + '" y="' + (oy + rows * cell + 16) + '" text-anchor="middle" font-size="10" font-family="monospace" font-weight="bold" fill="var(--study-ink)">' + xLabel + '</text>';
    }

    svg.innerHTML = html;
  }

  function loadPresetLine(x0, y0, x1, y1) {
    const inpX0 = document.getElementById('inpX0');
    const inpY0 = document.getElementById('inpY0');
    const inpX1 = document.getElementById('inpX1');
    const inpY1 = document.getElementById('inpY1');
    if (inpX0) inpX0.value = String(x0);
    if (inpY0) inpY0.value = String(y0);
    if (inpX1) inpX1.value = String(x1);
    if (inpY1) inpY1.value = String(y1);
    solveCustomBresenham(x0, y0, x1, y1);
  }

  window.loadPresetLine = loadPresetLine;
  window.solveCustomBresenham = solveCustomBresenham;

  /* =========================================================================
   * 5. QUIZ ENGINE (34 QUESTIONS ACROSS #sec1..#sec6 AND #sec7)
   * ========================================================================= */
  let quizFocusTarget = null;

  function renderQuizCard(q, idx, prefix) {
    const chosen = userAnswers[q.id];
    const isAnswered = chosen !== undefined;
    const isCorrect = chosen === q.correct;
    const safeId = escapeHtml(q.id);
    const safePrefix = escapeHtml(prefix);
    const cardId = safePrefix + '-' + safeId;
    const promptText = escapeHtml(q.qEn || q.question || '');
    const explanationText = escapeHtml(q.ammiya || q.explanation || '');

    const optionsHtml = (Array.isArray(q.options) ? q.options : [])
      .map(function (opt, oIdx) {
        let stateClass = '';
        let iconHtml = '';
        const isSelected = isAnswered && oIdx === chosen;
        if (isAnswered) {
          if (oIdx === q.correct) {
            stateClass = 'correct-choice';
            iconHtml = '<span class="cg-text-emerald font-bold" aria-hidden="true">✓</span>';
          } else if (oIdx === chosen) {
            stateClass = 'incorrect-choice';
            iconHtml = '<span class="cg-text-danger font-bold" aria-hidden="true">✗</span>';
          } else {
            stateClass = 'opacity-75';
          }
        }
        return (
          '<button type="button" data-q-id="' + safeId + '" data-opt-idx="' + oIdx + '" data-prefix="' + safePrefix + '" aria-pressed="' + (isSelected ? 'true' : 'false') + '" class="quiz-opt-btn w-full text-left p-3 rounded-xl font-medium text-sm flex items-center justify-between gap-2 ' + stateClass + '" dir="ltr">' +
          '<span>' + escapeHtml(opt) + '</span>' +
          iconHtml +
          '</button>'
        );
      })
      .join('');

    let feedbackHtml = '';
    if (isAnswered) {
      const borderCls = isCorrect ? 'border-emerald-600' : 'border-amber-600';
      const titleCls = isCorrect ? 'cg-text-emerald' : 'cg-text-danger';
      const titleText = isCorrect
        ? '✅ إجابة صحيحة! عاش يا بطل (Explanation بالعامية):'
        : '❌ إجابة غير صحيحة — ولا يهمك، افهم الفكرة بالعامية المصرية:';
      feedbackHtml =
        '<div class="mt-3 p-4 rounded-xl border-r-4 ' + borderCls + ' subtle-surface ar-block space-y-1 text-sm">' +
        '<div class="font-extrabold ' + titleCls + '">' + titleText + '</div>' +
        '<p class="leading-relaxed">' + explanationText + '</p>' +
        '</div>';
    }

    const badgeText = q.type === 'MCQ' ? 'Multiple Choice' : 'True / False';
    const badgeTone = q.type === 'MCQ' ? 'cg-text-blue' : 'cg-text-purple';

    return (
      '<article id="' + cardId + '" class="card-surface rounded-xl p-5 space-y-3" data-qid="' + safeId + '" data-question-id="' + safeId + '">' +
      '<div class="flex items-center justify-between gap-2">' +
      '<span class="px-2.5 py-0.5 rounded-full text-xs font-bold subtle-surface ' + badgeTone + '" dir="ltr">' + badgeText + '</span>' +
      '<span class="text-xs font-mono" style="color:var(--study-muted)" dir="ltr">#' + (idx + 1) + '</span>' +
      '</div>' +
      '<div class="font-bold text-base en-block" dir="ltr">' + promptText + '</div>' +
      '<div class="grid grid-cols-1 ' + (q.type === 'TF' ? 'sm:grid-cols-2' : '') + ' gap-2 pt-1">' +
      optionsHtml +
      '</div>' +
      feedbackHtml +
      '</article>'
    );
  }

  function renderAllQuizzes() {
    const questions = getQuestions();
    ['sec1', 'sec2', 'sec3', 'sec4', 'sec5', 'sec6'].forEach(function (sec) {
      const container = document.getElementById('quiz-' + sec);
      if (!container) return;
      const secQuestions = questions.filter(function (q) {
        return q.section === sec;
      });
      container.innerHTML = secQuestions
        .map(function (q, i) {
          return renderQuizCard(q, i, sec);
        })
        .join('');
    });

    const allContainer = document.getElementById('quiz-all');
    if (allContainer) {
      allContainer.innerHTML = questions
        .map(function (q, i) {
          return renderQuizCard(q, i, 'all');
        })
        .join('');
    }

    updateScoreUI();
  }

  function handleQuizAnswer(qId, selectedIndex, prefix) {
    userAnswers[qId] = selectedIndex;
    storage.setJSON(STORAGE_KEY_QUIZ, userAnswers);
    quizFocusTarget = { qId: qId, selectedIndex: selectedIndex, prefix: prefix || 'sec1' };
    renderAllQuizzes();

    const questions = getQuestions();
    const q = questions.find(function (item) {
      return item.id === qId;
    });
    const statusEl = document.getElementById('quiz-answer-status');
    if (statusEl && q) {
      const isCorrect = selectedIndex === q.correct;
      statusEl.textContent = (isCorrect ? 'إجابة صحيحة: ' : 'إجابة غير صحيحة: ') + (q.ammiya || '');
    }

    if (quizFocusTarget) {
      const selector =
        'button[data-q-id="' +
        quizFocusTarget.qId +
        '"][data-opt-idx="' +
        quizFocusTarget.selectedIndex +
        '"][data-prefix="' +
        quizFocusTarget.prefix +
        '"]';
      let targetBtn = document.querySelector(selector);
      if (!targetBtn) {
        targetBtn = document.querySelector(
          'button[data-q-id="' + quizFocusTarget.qId + '"][data-opt-idx="' + quizFocusTarget.selectedIndex + '"]'
        );
      }
      if (targetBtn) {
        targetBtn.focus();
      }
      quizFocusTarget = null;
    }
  }

  window.handleQuizAnswer = handleQuizAnswer;

  function updateScoreUI() {
    const questions = getQuestions();
    const total = questions.length;
    let correctCount = 0;
    let answeredCount = 0;

    questions.forEach(function (q) {
      if (userAnswers[q.id] !== undefined) {
        answeredCount++;
        if (userAnswers[q.id] === q.correct) correctCount++;
      }
    });

    const scoreBadge = document.getElementById('scoreBadge');
    if (scoreBadge) {
      scoreBadge.textContent = correctCount + ' / ' + total;
    }

    const progress = document.getElementById('globalQuizProgress');
    if (progress) {
      const pct = total > 0 ? Math.round((answeredCount / total) * 100) : 0;
      progress.style.width = pct + '%';
      progress.setAttribute('aria-valuenow', String(pct));
    }
  }

  /* =========================================================================
   * 6. SECTION NAVIGATION, READING CONTROLS, TOC DRAWER, BREADCRUMB
   * ========================================================================= */
  function setActiveSectionTab(secId) {
    document.querySelectorAll('.tab-btn').forEach(function (btn) {
      const target = btn.getAttribute('data-section') || btn.getAttribute('data-target');
      const isActive = target === secId;
      btn.classList.toggle('active', isActive);
      if (isActive) {
        btn.setAttribute('aria-current', 'true');
      } else {
        btn.removeAttribute('aria-current');
      }
    });
  }

  function switchSection(secId, options) {
    const opts = options || {};
    const targetEl = document.getElementById(secId);
    if (!targetEl) return;

    setActiveSectionTab(secId);

    if (opts.scroll !== false) {
      const prefersReducedMotion =
        window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      targetEl.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start'
      });
    }
  }

  window.switchSection = switchSection;

  function syncToolbarOffset() {
    const header = document.getElementById('mainReadingHeader');
    if (!header) return;
    const height = Math.ceil(header.getBoundingClientRect().height);
    if (height > 0) {
      document.documentElement.style.setProperty('--cg-toolbar-height', height + 'px');
    }
  }

  function revealTargetFromHash() {
    const rawHash = decodeURIComponent(window.location.hash || '').replace(/^#/, '');
    if (!rawHash) return;

    const target = document.getElementById(rawHash);
    if (!target) return;

    const section = target.classList.contains('study-section')
      ? target
      : target.closest('.study-section');

    if (section && section.id) {
      setActiveSectionTab(section.id);
    }

    syncToolbarOffset();
    requestAnimationFrame(function () {
      target.scrollIntoView({ behavior: 'auto', block: 'start' });
    });
  }

  let fontScale = parseFloat(storage.getString(STORAGE_KEY_FONT, '1')) || 1;
  const lineHeights = [
    { val: '1.9', label: 'تباعد: عادي' },
    { val: '2.25', label: 'تباعد: مريح جداً' },
    { val: '2.55', label: 'تباعد: واسع للتركيز' }
  ];
  let currentSpacingIdx = parseInt(storage.getString(STORAGE_KEY_SPACING, '1'), 10);
  if (isNaN(currentSpacingIdx) || currentSpacingIdx < 0 || currentSpacingIdx >= lineHeights.length) {
    currentSpacingIdx = 1;
  }

  function applyReadingPrefs() {
    document.documentElement.style.setProperty('--font-scale', String(fontScale));
    const sp = lineHeights[currentSpacingIdx] || lineHeights[1];
    document.documentElement.style.setProperty('--reading-line-height', sp.val);
    const label = document.getElementById('fontSizeLabel');
    if (label) label.textContent = Math.round(fontScale * 100) + '%';
    const spBtn = document.getElementById('btnLineSpacing');
    if (spBtn) spBtn.textContent = sp.label;
  }

  /* =========================================================================
   * 7. INITIALIZATION
   * ========================================================================= */
  document.addEventListener('DOMContentLoaded', function () {
    syncToolbarOffset();
    window.addEventListener('resize', syncToolbarOffset);

    applyReadingPrefs();

    renderScreenCoordSvg(2, 1);
    renderJaggiesSvg();
    renderD1D2Svg();
    renderSolvedExample();
    solveCustomBresenham(2, 3, 7, 6);
    renderAllQuizzes();

    // Delegated quiz option click handler (avoids inline onclick handlers)
    ['quiz-sec1', 'quiz-sec2', 'quiz-sec3', 'quiz-sec4', 'quiz-sec5', 'quiz-sec6', 'quiz-all'].forEach(function (cid) {
      const container = document.getElementById(cid);
      if (!container) return;
      container.addEventListener('click', function (ev) {
        const btn = ev.target.closest('.quiz-opt-btn[data-q-id]');
        if (!btn || !container.contains(btn)) return;
        const qId = btn.getAttribute('data-q-id');
        const optIdx = Number(btn.getAttribute('data-opt-idx'));
        const prefix = btn.getAttribute('data-prefix') || 'sec1';
        if (qId && Number.isInteger(optIdx)) {
          handleQuizAnswer(qId, optIdx, prefix);
        }
      });
    });

    // Font size controls
    const btnFontInc = document.getElementById('btnFontInc');
    const btnFontDec = document.getElementById('btnFontDec');
    if (btnFontInc) {
      btnFontInc.addEventListener('click', function () {
        fontScale = Math.min(1.35, +(fontScale + 0.08).toFixed(2));
        storage.setString(STORAGE_KEY_FONT, String(fontScale));
        applyReadingPrefs();
      });
    }
    if (btnFontDec) {
      btnFontDec.addEventListener('click', function () {
        fontScale = Math.max(0.85, +(fontScale - 0.08).toFixed(2));
        storage.setString(STORAGE_KEY_FONT, String(fontScale));
        applyReadingPrefs();
      });
    }

    // Line spacing control
    const btnLineSpacing = document.getElementById('btnLineSpacing');
    if (btnLineSpacing) {
      btnLineSpacing.addEventListener('click', function () {
        currentSpacingIdx = (currentSpacingIdx + 1) % lineHeights.length;
        storage.setString(STORAGE_KEY_SPACING, String(currentSpacingIdx));
        applyReadingPrefs();
      });
    }

    // Top Navigation Pills
    document.querySelectorAll('.tab-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const secId = btn.getAttribute('data-section') || btn.getAttribute('data-target');
        if (secId) switchSection(secId);
      });
    });

    // Solved Example Stepper Controls
    const btnExPrev = document.getElementById('btnExPrev');
    const btnExNext = document.getElementById('btnExNext');
    const btnExAll = document.getElementById('btnExAll');
    if (btnExPrev) {
      btnExPrev.addEventListener('click', function () {
        setExStep(currentExStep - 1);
      });
    }
    if (btnExNext) {
      btnExNext.addEventListener('click', function () {
        setExStep(currentExStep < 10 ? currentExStep + 1 : 1);
      });
    }
    if (btnExAll) {
      btnExAll.addEventListener('click', function () {
        setExStep(10);
      });
    }

    // Custom Solver Button
    const btnSolveCustom = document.getElementById('btnSolveCustom');
    if (btnSolveCustom) {
      btnSolveCustom.addEventListener('click', function () {
        const x0 = parseInt(document.getElementById('inpX0').value, 10) || 0;
        const y0 = parseInt(document.getElementById('inpY0').value, 10) || 0;
        const x1 = parseInt(document.getElementById('inpX1').value, 10) || 0;
        const y1 = parseInt(document.getElementById('inpY1').value, 10) || 0;
        solveCustomBresenham(x0, y0, x1, y1);
      });
    }

    // Reset All Quizzes Button
    const btnResetAllQuizzes = document.getElementById('btnResetAllQuizzes');
    if (btnResetAllQuizzes) {
      btnResetAllQuizzes.addEventListener('click', function () {
        userAnswers = {};
        storage.setJSON(STORAGE_KEY_QUIZ, userAnswers);
        renderAllQuizzes();
        const statusEl = document.getElementById('quiz-answer-status');
        if (statusEl) statusEl.textContent = 'تم تصفير جميع إجابات الكويزات.';
      });
    }

    // TOC Drawer Controls (defer close/backdrop/Escape handling to study-shell.js when active)
    const tocDrawer = document.getElementById('sidebar-toc');
    const tocBackdrop = document.getElementById('toc-backdrop');
    const btnOpenToc = document.getElementById('btn-open-toc');
    const btnCloseToc = document.getElementById('btn-close-toc');
    const shellManagesToc = Boolean(tocDrawer && tocDrawer.dataset && tocDrawer.dataset.shellManaged === 'true');

    const toggleToc = function (open, shouldReturnFocus) {
      if (!tocDrawer || !tocBackdrop) return;
      tocDrawer.classList.toggle('open', open);
      tocBackdrop.classList.toggle('open', open);
      if (btnOpenToc) btnOpenToc.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (!shellManagesToc) {
        if (open) {
          if (btnCloseToc) btnCloseToc.focus();
        } else if (shouldReturnFocus && btnOpenToc) {
          btnOpenToc.focus();
        }
      }
    };

    if (btnOpenToc) {
      btnOpenToc.addEventListener('click', function () {
        const isOpen = tocDrawer && tocDrawer.classList.contains('open');
        toggleToc(!isOpen, false);
      });
    }
    if (tocDrawer) {
      tocDrawer.querySelectorAll('a').forEach(function (a) {
        a.addEventListener('click', function () {
          const href = a.getAttribute('href') || '';
          if (href.startsWith('#sec')) {
            setActiveSectionTab(href.slice(1));
          }
          if (!shellManagesToc) {
            toggleToc(false, false);
          }
        });
      });
    }
    if (!shellManagesToc) {
      if (btnCloseToc) {
        btnCloseToc.addEventListener('click', function () {
          toggleToc(false, true);
        });
      }
      if (tocBackdrop) {
        tocBackdrop.addEventListener('click', function () {
          toggleToc(false, true);
        });
      }
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && tocDrawer && tocDrawer.classList.contains('open')) {
          e.preventDefault();
          toggleToc(false, true);
        }
      });
    }

    revealTargetFromHash();
    window.addEventListener('hashchange', revealTargetFromHash);
  });
})();
