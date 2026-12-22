/* Computer Graphics — Chapter 4 (Lectures 6, 7, 8) 2D Transformations Math Engine & Interactive Lesson Labs */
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

  /* ==========================================================================
     1. Exact 3x3 Homogeneous Matrix Math Engine
     ========================================================================== */
  function cleanZero(v) {
    const n = Number(v);
    if (!Number.isFinite(n) || Math.abs(n) < 1e-10) return 0;
    return n;
  }

  function fmtNum(v) {
    const n = cleanZero(v);
    if (n === 0) return '0';
    const rounded = Math.round(n * 1000) / 1000;
    if (Math.abs(rounded) < 1e-9) return '0';
    if (Math.abs(rounded - Math.round(rounded)) < 1e-9) {
      return String(Math.round(rounded));
    }
    const str = rounded.toFixed(3).replace(/\.?0+$/, '');
    return str === '-0' ? '0' : str;
  }

  function matMul3(A, B) {
    const out = [
      [0, 0, 0],
      [0, 0, 0],
      [0, 0, 0]
    ];
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        let sum = 0;
        for (let k = 0; k < 3; k++) {
          sum += A[r][k] * B[k][c];
        }
        out[r][c] = cleanZero(sum);
      }
    }
    return out;
  }

  function matMulChain(matrices) {
    let acc = [
      [1, 0, 0],
      [0, 1, 0],
      [0, 0, 1]
    ];
    for (let i = 0; i < matrices.length; i++) {
      acc = matMul3(acc, matrices[i]);
    }
    return acc;
  }

  function matVec3(M, vec) {
    const x = Number(vec[0]) || 0;
    const y = Number(vec[1]) || 0;
    const w = vec.length > 2 ? (Number(vec[2]) || 1) : 1;
    return [
      cleanZero(M[0][0] * x + M[0][1] * y + M[0][2] * w),
      cleanZero(M[1][0] * x + M[1][1] * y + M[1][2] * w),
      cleanZero(M[2][0] * x + M[2][1] * y + M[2][2] * w)
    ];
  }

  function T(tx, ty) {
    return [
      [1, 0, cleanZero(tx)],
      [0, 1, cleanZero(ty)],
      [0, 0, 1]
    ];
  }

  function R(deg) {
    const rad = (Number(deg) || 0) * (Math.PI / 180);
    const c = cleanZero(Math.cos(rad));
    const s = cleanZero(Math.sin(rad));
    return [
      [c, cleanZero(-s), 0],
      [s, c, 0],
      [0, 0, 1]
    ];
  }

  function S(sx, sy) {
    return [
      [cleanZero(sx), 0, 0],
      [0, cleanZero(sy), 0],
      [0, 0, 1]
    ];
  }

  function pivotRotate(xr, yr, deg) {
    return matMulChain([T(xr, yr), R(deg), T(-xr, -yr)]);
  }

  function fixedScale(xf, yf, sx, sy) {
    return matMulChain([T(xf, yf), S(sx, sy), T(-xf, -yf)]);
  }

  function reflectX() {
    return [
      [1, 0, 0],
      [0, -1, 0],
      [0, 0, 1]
    ];
  }

  function reflectY() {
    return [
      [-1, 0, 0],
      [0, 1, 0],
      [0, 0, 1]
    ];
  }

  function reflectOrigin() {
    return [
      [-1, 0, 0],
      [0, -1, 0],
      [0, 0, 1]
    ];
  }

  function reflectPoint(xp, yp) {
    return matMulChain([T(xp, yp), reflectOrigin(), T(-xp, -yp)]);
  }

  function reflectYX() {
    return [
      [0, 1, 0],
      [1, 0, 0],
      [0, 0, 1]
    ];
  }

  function reflectYNegX() {
    return [
      [0, -1, 0],
      [-1, 0, 0],
      [0, 0, 1]
    ];
  }

  function reflectLine(m, b) {
    const slope = Number(m) || 0;
    const intercept = Number(b) || 0;
    const thetaDeg = (Math.atan(slope) * 180) / Math.PI;
    return matMulChain([T(0, intercept), R(thetaDeg), reflectX(), R(-thetaDeg), T(0, -intercept)]);
  }

  function directionalScale(s1, s2, deg) {
    return matMulChain([R(-deg), S(s1, s2), R(deg)]);
  }

  /* ==========================================================================
     2. Algebraic Equation Formatter & Matrix HTML Renderer
     ========================================================================== */
  function formatLinearExpr(a, b, c) {
    const terms = [];
    const pushTerm = (coeff, varName) => {
      const val = cleanZero(coeff);
      if (val === 0) return;
      const sign = val < 0 ? '-' : '+';
      const absVal = Math.abs(val);
      const absStr = fmtNum(absVal);
      const body = varName
        ? (absStr === '1' ? varName : `${absStr}·${varName}`)
        : absStr;
      if (terms.length === 0) {
        terms.push(val < 0 ? `-${body}` : body);
      } else {
        terms.push(`${sign} ${body}`);
      }
    };
    pushTerm(a, 'x');
    pushTerm(b, 'y');
    pushTerm(c, '');
    return terms.length ? terms.join(' ') : '0';
  }

  function formatMatrixEquations(M) {
    const eqX = `x' = ${formatLinearExpr(M[0][0], M[0][1], M[0][2])}`;
    const eqY = `y' = ${formatLinearExpr(M[1][0], M[1][1], M[1][2])}`;
    return { eqX, eqY };
  }

  function renderMatrixHtml(M, title) {
    const cells = M.map((row, rIdx) => (
      row.map((val, cIdx) => {
        const isShift = rIdx < 2 && cIdx === 2 && cleanZero(val) !== 0;
        const isMain = rIdx < 2 && cIdx < 2 && cleanZero(val) !== 0;
        const cls = isShift ? ' is-hl' : (isMain ? ' is-sage' : '');
        return `<span class="cg-mat-cell${cls}">${esc(fmtNum(val))}</span>`;
      }).join('')
    )).join('');

    return `
      <div class="cg-mat-eq" style="justify-content:center;width:fit-content;max-width:100%">
        <div class="cg-mat-block">
          ${title ? `<span class="cg-mat-caption" lang="en">${esc(title)}</span>` : ''}
          <div class="cg-mat-bracket" style="--mat-cols:3" lang="en" dir="ltr" aria-label="${esc(title || '3x3 Homogeneous Matrix')}">
            ${cells}
          </div>
        </div>
      </div>
    `;
  }

  /* ==========================================================================
     3. Interactive 2D Coordinate Grid SVG Plotter
     ========================================================================== */
  function normalizePoints(points) {
    const defaultLabels = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
    const list = Array.isArray(points) && points.length ? points : [{ label: 'P', x: 2, y: 3 }];
    return list.map((pt, idx) => {
      if (Array.isArray(pt)) {
        return {
          label: list.length === 1 ? 'P' : (defaultLabels[idx] || `P${idx + 1}`),
          x: cleanZero(pt[0]),
          y: cleanZero(pt[1])
        };
      }
      return {
        label: pt.label || (list.length === 1 ? 'P' : (defaultLabels[idx] || `P${idx + 1}`)),
        x: cleanZero(pt.x),
        y: cleanZero(pt.y)
      };
    });
  }

  function render2DPlotSvg(origPtsIn, newPtsIn, options) {
    const opts = options || {};
    const origPts = normalizePoints(origPtsIn);
    const newPts = normalizePoints(newPtsIn);

    const allX = [0];
    const allY = [0];
    origPts.forEach(p => { allX.push(p.x); allY.push(p.y); });
    newPts.forEach(p => { allX.push(p.x); allY.push(p.y); });
    if (opts.pivot) {
      allX.push(Number(opts.pivot.x) || 0);
      allY.push(Number(opts.pivot.y) || 0);
    }

    let minX = Math.min.apply(null, allX);
    let maxX = Math.max.apply(null, allX);
    let minY = Math.min.apply(null, allY);
    let maxY = Math.max.apply(null, allY);

    const spanX = Math.max(4, maxX - minX);
    const spanY = Math.max(4, maxY - minY);
    const padUnits = Math.max(1.5, Math.ceil(Math.max(spanX, spanY) * 0.22));
    minX = Math.floor(minX - padUnits);
    maxX = Math.ceil(maxX + padUnits);
    minY = Math.floor(minY - padUnits);
    maxY = Math.ceil(maxY + padUnits);

    // Keep aspect ratio balanced so shapes/angles (like 45° and perpendicular reflections) look geometrically true!
    const w = 520;
    const h = 380;
    const padL = 44;
    const padR = 26;
    const padT = 26;
    const padB = 38;
    const plotW = w - padL - padR;
    const plotH = h - padT - padB;

    const rangeX = Math.max(1, maxX - minX);
    const rangeY = Math.max(1, maxY - minY);
    const scale = Math.min(plotW / rangeX, plotH / rangeY);

    const midX = (minX + maxX) / 2;
    const midY = (minY + maxY) / 2;
    const cx0 = padL + plotW / 2;
    const cy0 = padT + plotH / 2;

    const toX = x => cx0 + (x - midX) * scale;
    const toY = y => cy0 - (y - midY) * scale;

    const visMinX = midX - (plotW / 2) / scale;
    const visMaxX = midX + (plotW / 2) / scale;
    const visMinY = midY - (plotH / 2) / scale;
    const visMaxY = midY + (plotH / 2) / scale;

    const rawStep = Math.max(visMaxX - visMinX, visMaxY - visMinY) / 10;
    let tickStep = 1;
    if (rawStep > 10) tickStep = 10;
    else if (rawStep > 5) tickStep = 5;
    else if (rawStep > 2) tickStep = 2;

    let grid = '';
    const startGX = Math.ceil(visMinX / tickStep) * tickStep;
    for (let gx = startGX; gx <= visMaxX; gx += tickStep) {
      const px = toX(gx);
      const isAxis = Math.abs(gx) < 1e-9;
      grid += `<line x1="${px.toFixed(1)}" y1="${padT}" x2="${px.toFixed(1)}" y2="${h - padB}" stroke="${isAxis ? 'var(--line-strong)' : 'var(--line)'}" stroke-width="${isAxis ? '1.8' : '0.9'}"/>`;
      if (!isAxis) {
        grid += `<text x="${px.toFixed(1)}" y="${h - padB + 16}" text-anchor="middle" fill="var(--muted)" font-size="10.5" font-family="JetBrains Mono, monospace">${fmtNum(gx)}</text>`;
      }
    }

    const startGY = Math.ceil(visMinY / tickStep) * tickStep;
    for (let gy = startGY; gy <= visMaxY; gy += tickStep) {
      const py = toY(gy);
      const isAxis = Math.abs(gy) < 1e-9;
      grid += `<line x1="${padL}" y1="${py.toFixed(1)}" x2="${w - padR}" y2="${py.toFixed(1)}" stroke="${isAxis ? 'var(--line-strong)' : 'var(--line)'}" stroke-width="${isAxis ? '1.8' : '0.9'}"/>`;
      if (!isAxis) {
        grid += `<text x="${padL - 8}" y="${(py + 3.5).toFixed(1)}" text-anchor="end" fill="var(--muted)" font-size="10.5" font-family="JetBrains Mono, monospace">${fmtNum(gy)}</text>`;
      }
    }

    // Origin label & Axis titles
    const axX = Math.max(padL + 10, Math.min(w - padR - 10, toX(0)));
    const axY = Math.max(padT + 10, Math.min(h - padB - 10, toY(0)));
    grid += `<text x="${w - padR - 4}" y="${(axY - 6).toFixed(1)}" text-anchor="end" fill="var(--dim)" font-size="11.5" font-weight="800" font-family="JetBrains Mono, monospace">+X</text>`;
    grid += `<text x="${(axX + 8).toFixed(1)}" y="${padT + 12}" fill="var(--dim)" font-size="11.5" font-weight="800" font-family="JetBrains Mono, monospace">+Y</text>`;

    // Optional Reflection Line (y = mx + b, or vertical x = 0)
    let auxSvg = '';
    if (opts.line) {
      let lx1;
      let ly1;
      let lx2;
      let ly2;
      let lineLabel = opts.line.label || '';
      if (opts.line.vertical) {
        const xv = Number(opts.line.x) || 0;
        lx1 = xv;
        ly1 = visMinY;
        lx2 = xv;
        ly2 = visMaxY;
        lineLabel = lineLabel || `x = ${fmtNum(xv)}`;
      } else {
        const m = Number(opts.line.m) || 0;
        const b = Number(opts.line.b) || 0;
        lx1 = visMinX;
        ly1 = m * lx1 + b;
        lx2 = visMaxX;
        ly2 = m * lx2 + b;
        lineLabel = lineLabel || `y = ${m === 1 ? '' : (m === -1 ? '-' : fmtNum(m))}x${b > 0 ? ' + ' + fmtNum(b) : (b < 0 ? ' - ' + fmtNum(Math.abs(b)) : '')}`;
      }
      auxSvg += `
        <line x1="${toX(lx1).toFixed(1)}" y1="${toY(ly1).toFixed(1)}" x2="${toX(lx2).toFixed(1)}" y2="${toY(ly2).toFixed(1)}"
              stroke="var(--amber)" stroke-width="2.2" stroke-dasharray="7 5" clip-path="url(#cg-plot-clip)"/>
        <rect x="${padL + 8}" y="${padT + 6}" width="136" height="22" rx="6" fill="var(--paper)" stroke="var(--amber-border)"/>
        <text x="${padL + 16}" y="${padT + 20}" fill="var(--amber)" font-size="11" font-weight="800" font-family="JetBrains Mono, monospace">${esc(lineLabel)}</text>
      `;
    }

    // Optional Pivot / Fixed Point Crosshair
    if (opts.pivot) {
      const px = toX(opts.pivot.x);
      const py = toY(opts.pivot.y);
      const pLabel = opts.pivot.label || `Pivot (${fmtNum(opts.pivot.x)}, ${fmtNum(opts.pivot.y)})`;
      auxSvg += `
        <line x1="${(px - 8).toFixed(1)}" y1="${py.toFixed(1)}" x2="${(px + 8).toFixed(1)}" y2="${py.toFixed(1)}" stroke="var(--amber)" stroke-width="2"/>
        <line x1="${px.toFixed(1)}" y1="${(py - 8).toFixed(1)}" x2="${px.toFixed(1)}" y2="${(py + 8).toFixed(1)}" stroke="var(--amber)" stroke-width="2"/>
        <circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="5" fill="var(--amber)" stroke="var(--paper)" stroke-width="1.6"/>
        <text x="${(px + 9).toFixed(1)}" y="${(py + 14).toFixed(1)}" fill="var(--amber)" font-size="11" font-weight="800" font-family="JetBrains Mono, monospace">${esc(pLabel)}</text>
      `;
    }

    // Helper to draw polygon / segment / single point vector
    let shapesSvg = '';
    if (origPts.length >= 3) {
      const origPoly = origPts.map(p => `${toX(p.x).toFixed(1)},${toY(p.y).toFixed(1)}`).join(' ');
      const newPoly = newPts.map(p => `${toX(p.x).toFixed(1)},${toY(p.y).toFixed(1)}`).join(' ');
      shapesSvg += `<polygon points="${origPoly}" fill="var(--accent)" fill-opacity="0.12" stroke="var(--accent)" stroke-width="2.4" stroke-dasharray="6 4"/>`;
      shapesSvg += `<polygon points="${newPoly}" fill="var(--sage)" fill-opacity="0.18" stroke="var(--sage)" stroke-width="2.6"/>`;
    } else if (origPts.length === 2) {
      shapesSvg += `<line x1="${toX(origPts[0].x).toFixed(1)}" y1="${toY(origPts[0].y).toFixed(1)}" x2="${toX(origPts[1].x).toFixed(1)}" y2="${toY(origPts[1].y).toFixed(1)}" stroke="var(--accent)" stroke-width="2.5" stroke-dasharray="6 4"/>`;
      shapesSvg += `<line x1="${toX(newPts[0].x).toFixed(1)}" y1="${toY(newPts[0].y).toFixed(1)}" x2="${toX(newPts[1].x).toFixed(1)}" y2="${toY(newPts[1].y).toFixed(1)}" stroke="var(--sage)" stroke-width="2.8"/>`;
    } else if (origPts.length === 1) {
      const refX = opts.pivot ? opts.pivot.x : 0;
      const refY = opts.pivot ? opts.pivot.y : 0;
      shapesSvg += `<line x1="${toX(refX).toFixed(1)}" y1="${toY(refY).toFixed(1)}" x2="${toX(origPts[0].x).toFixed(1)}" y2="${toY(origPts[0].y).toFixed(1)}" stroke="var(--accent)" stroke-width="2" stroke-dasharray="5 4"/>`;
      shapesSvg += `<line x1="${toX(refX).toFixed(1)}" y1="${toY(refY).toFixed(1)}" x2="${toX(newPts[0].x).toFixed(1)}" y2="${toY(newPts[0].y).toFixed(1)}" stroke="var(--sage)" stroke-width="2.2"/>`;
      shapesSvg += `<line x1="${toX(origPts[0].x).toFixed(1)}" y1="${toY(origPts[0].y).toFixed(1)}" x2="${toX(newPts[0].x).toFixed(1)}" y2="${toY(newPts[0].y).toFixed(1)}" stroke="var(--amber)" stroke-width="1.4" stroke-dasharray="3 3"/>`;
    }

    // Vertex dots + labels
    let dotsSvg = '';
    origPts.forEach(p => {
      const px = toX(p.x);
      const py = toY(p.y);
      dotsSvg += `
        <circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="5" fill="var(--accent)" stroke="var(--paper)" stroke-width="1.5"/>
        <text x="${(px + 8).toFixed(1)}" y="${(py - 8).toFixed(1)}" fill="var(--accent-strong)" font-size="11.5" font-weight="800" font-family="JetBrains Mono, monospace">${esc(p.label)}(${fmtNum(p.x)},${fmtNum(p.y)})</text>
      `;
    });

    newPts.forEach(p => {
      const px = toX(p.x);
      const py = toY(p.y);
      const lbl = p.label.endsWith("'") ? p.label : `${p.label}'`;
      dotsSvg += `
        <circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="5.5" fill="var(--sage)" stroke="var(--paper)" stroke-width="1.5"/>
        <text x="${(px + 8).toFixed(1)}" y="${(py + 15).toFixed(1)}" fill="var(--sage)" font-size="11.5" font-weight="800" font-family="JetBrains Mono, monospace">${esc(lbl)}(${fmtNum(p.x)},${fmtNum(p.y)})</text>
      `;
    });

    return `
      <svg viewBox="0 0 ${w} ${h}" direction="ltr" role="img" aria-label="${esc(opts.ariaLabel || 'مخطط التحويل الهندسي ثنائي الأبعاد')}">
        <defs>
          <clipPath id="cg-plot-clip">
            <rect x="${padL}" y="${padT}" width="${plotW}" height="${plotH}"/>
          </clipPath>
        </defs>
        <rect x="${padL}" y="${padT}" width="${plotW}" height="${plotH}" fill="var(--surface-2)" fill-opacity="0.35" stroke="var(--line)" stroke-width="1"/>
        ${grid}
        ${auxSvg}
        <g clip-path="url(#cg-plot-clip)">${shapesSvg}</g>
        ${dotsSvg}
      </svg>
    `;
  }

  /* ==========================================================================
     4. Unified 2D Transformation Solver (Steps + Composite Matrix + Coordinates)
     ========================================================================== */
  function solveOperation(op, paramsIn, pointsIn) {
    const p = paramsIn || {};
    const origPoints = normalizePoints(pointsIn);
    let title = '';
    let formula = '';
    let steps = [];
    let composite = T(0, 0);
    let plotOptions = {};

    if (op === 'translate') {
      const tx = Number(p.tx) || 0;
      const ty = Number(p.ty) || 0;
      const M = T(tx, ty);
      title = `الإزاحة (Translation) بمقدار (${fmtNum(tx)}, ${fmtNum(ty)})`;
      formula = `M = T(${fmtNum(tx)}, ${fmtNum(ty)})`;
      steps = [
        {
          label: `T(${fmtNum(tx)}, ${fmtNum(ty)})`,
          matrix: M,
          desc: `نضيف tx = ${fmtNum(tx)} إلى x، و ty = ${fmtNum(ty)} إلى y عبر العمود الثالث في المصفوفة المتجانسة 3×3.`
        }
      ];
      composite = M;
    } else if (op === 'rotate') {
      const deg = Number(p.deg) || 0;
      const dirLabel = deg >= 0 ? 'عكس عقارب الساعة (CCW)' : 'مع عقارب الساعة (CW)';
      const M = R(deg);
      title = `الدوران حول نقطة الأصل بزاوية ${fmtNum(deg)}° (${dirLabel})`;
      formula = `M = R(${fmtNum(deg)}°)`;
      steps = [
        {
          label: `R(${fmtNum(deg)}°)`,
          matrix: M,
          desc: `cos(${fmtNum(deg)}°) = ${fmtNum(M[0][0])} ، sin(${fmtNum(deg)}°) = ${fmtNum(M[1][0])}. لاحظ أن الدوران مع عقارب الساعة (CW) يأخذ زاوية سالبة!`
        }
      ];
      composite = M;
      plotOptions = { pivot: { x: 0, y: 0, label: 'Origin (0, 0)' } };
    } else if (op === 'scale') {
      const sx = p.sx !== undefined && p.sx !== '' ? Number(p.sx) : 1;
      const sy = p.sy !== undefined && p.sy !== '' ? Number(p.sy) : 1;
      const M = S(sx, sy);
      title = `التحجيم حول الأصل (Scaling) بمعاملات sx = ${fmtNum(sx)}, sy = ${fmtNum(sy)}`;
      formula = `M = S(${fmtNum(sx)}, ${fmtNum(sy)})`;
      steps = [
        {
          label: `S(${fmtNum(sx)}, ${fmtNum(sy)})`,
          matrix: M,
          desc: `نضرب كل x في sx = ${fmtNum(sx)} وكل y في sy = ${fmtNum(sy)} (${sx === sy ? 'تحجيم منتظم Uniform' : 'تحجيم غير منتظم Differential'}).`
        }
      ];
      composite = M;
      plotOptions = { pivot: { x: 0, y: 0, label: 'Origin (0, 0)' } };
    } else if (op === 'pivotRotate') {
      const xr = Number(p.xr) || 0;
      const yr = Number(p.yr) || 0;
      const deg = Number(p.deg) || 0;
      const m1 = T(-xr, -yr);
      const m2 = R(deg);
      const m3 = T(xr, yr);
      title = `الدوران حول نقطة محورية Pivot (${fmtNum(xr)}, ${fmtNum(yr)}) بزاوية ${fmtNum(deg)}°`;
      formula = `M = T(${fmtNum(xr)}, ${fmtNum(yr)}) · R(${fmtNum(deg)}°) · T(${fmtNum(-xr)}, ${fmtNum(-yr)})`;
      steps = [
        {
          label: `1) T(${fmtNum(-xr)}, ${fmtNum(-yr)})`,
          matrix: m1,
          desc: `الخطوة الأولى (أقصى اليمين): نُزيح النقطة المحورية (${fmtNum(xr)}, ${fmtNum(yr)}) لتنطبق على نقطة الأصل (0, 0).`
        },
        {
          label: `2) R(${fmtNum(deg)}°)`,
          matrix: m2,
          desc: `الخطوة الثانية (في المنتصف): نُدوّر الشكل حول نقطة الأصل بزاوية ${fmtNum(deg)}°.`
        },
        {
          label: `3) T(${fmtNum(xr)}, ${fmtNum(yr)})`,
          matrix: m3,
          desc: `الخطوة الثالثة (أقصى اليسار): نُعيد النقطة المحورية إلى موقعها الأصلي (${fmtNum(xr)}, ${fmtNum(yr)}).`
        }
      ];
      composite = pivotRotate(xr, yr, deg);
      plotOptions = { pivot: { x: xr, y: yr, label: `Pivot (${fmtNum(xr)}, ${fmtNum(yr)})` } };
    } else if (op === 'fixedScale') {
      const xf = Number(p.xf) || 0;
      const yf = Number(p.yf) || 0;
      const sx = p.sx !== undefined && p.sx !== '' ? Number(p.sx) : 1;
      const sy = p.sy !== undefined && p.sy !== '' ? Number(p.sy) : 1;
      const m1 = T(-xf, -yf);
      const m2 = S(sx, sy);
      const m3 = T(xf, yf);
      title = `التحجيم حول نقطة ثابتة Fixed Point (${fmtNum(xf)}, ${fmtNum(yf)}) بمعاملات (${fmtNum(sx)}, ${fmtNum(sy)})`;
      formula = `M = T(${fmtNum(xf)}, ${fmtNum(yf)}) · S(${fmtNum(sx)}, ${fmtNum(sy)}) · T(${fmtNum(-xf)}, ${fmtNum(-yf)})`;
      steps = [
        {
          label: `1) T(${fmtNum(-xf)}, ${fmtNum(-yf)})`,
          matrix: m1,
          desc: `الخطوة الأولى (أقصى اليمين): ننقل النقطة الثابتة (${fmtNum(xf)}, ${fmtNum(yf)}) إلى نقطة الأصل.`
        },
        {
          label: `2) S(${fmtNum(sx)}, ${fmtNum(sy)})`,
          matrix: m2,
          desc: `الخطوة الثانية: نطبّق التحجيم القياسي حول الأصل بمعاملات sx = ${fmtNum(sx)} و sy = ${fmtNum(sy)}.`
        },
        {
          label: `3) T(${fmtNum(xf)}, ${fmtNum(yf)})`,
          matrix: m3,
          desc: `الخطوة الثالثة (أقصى اليسار): نُرجع النقطة الثابتة لمكانها الأصلي (${fmtNum(xf)}, ${fmtNum(yf)}) فتظل ثابتة لا تتحرك.`
        }
      ];
      composite = fixedScale(xf, yf, sx, sy);
      plotOptions = { pivot: { x: xf, y: yf, label: `Fixed (${fmtNum(xf)}, ${fmtNum(yf)})` } };
    } else if (op === 'reflectX') {
      composite = reflectX();
      title = 'الانعكاس حول محور X (Reflection about X-Axis)';
      formula = 'M = Ref_x = [[1, 0, 0], [0, -1, 0], [0, 0, 1]]';
      steps = [{ label: 'Ref_x', matrix: composite, desc: 'تثبت قيمة x وتُعكس إشارة y إلى -y.' }];
      plotOptions = { line: { m: 0, b: 0, label: 'X-Axis (y = 0)' } };
    } else if (op === 'reflectY') {
      composite = reflectY();
      title = 'الانعكاس حول محور Y (Reflection about Y-Axis)';
      formula = 'M = Ref_y = [[-1, 0, 0], [0, 1, 0], [0, 0, 1]]';
      steps = [{ label: 'Ref_y', matrix: composite, desc: 'تُعكس إشارة x إلى -x وتثبت قيمة y.' }];
      plotOptions = { line: { vertical: true, x: 0, label: 'Y-Axis (x = 0)' } };
    } else if (op === 'reflectOrigin') {
      composite = reflectOrigin();
      title = 'الانعكاس حول نقطة الأصل (Reflection about Origin)';
      formula = 'M = Ref_origin = Ref(x) · Ref(y) = R(180°) = [[-1, 0, 0], [0, -1, 0], [0, 0, 1]]';
      steps = [{ label: 'Ref_origin', matrix: composite, desc: 'تُعكس إشارة x و y معاً — وتكافئ Ref(x)·Ref(y) = Ref(y)·Ref(x) = R(180°)!' }];
      plotOptions = { pivot: { x: 0, y: 0, label: 'Origin (0, 0)' } };
    } else if (op === 'reflectPoint') {
      const xp = Number(p.xp !== undefined ? p.xp : p.xr) || 0;
      const yp = Number(p.yp !== undefined ? p.yp : p.yr) || 0;
      const m1 = T(-xp, -yp);
      const m2 = reflectOrigin();
      const m3 = T(xp, yp);
      title = `الانعكاس حول نقطة عامة (${fmtNum(xp)}, ${fmtNum(yp)}) — Reflection about Arbitrary Point`;
      formula = `M = T(${fmtNum(xp)}, ${fmtNum(yp)}) · Ref(0,0) · T(${fmtNum(-xp)}, ${fmtNum(-yp)}) = [[-1, 0, ${fmtNum(2 * xp)}], [0, -1, ${fmtNum(2 * yp)}], [0, 0, 1]]`;
      steps = [
        {
          label: `1) T(${fmtNum(-xp)}, ${fmtNum(-yp)})`,
          matrix: m1,
          desc: `الخطوة الأولى (أقصى اليمين): ننقل مركز الانعكاس (${fmtNum(xp)}, ${fmtNum(yp)}) إلى نقطة الأصل (0, 0).`
        },
        {
          label: '2) Ref(0, 0)',
          matrix: m2,
          desc: 'الخطوة الثانية: نطبّق الانعكاس القياسي حول نقطة الأصل diag(-1, -1, 1).'
        },
        {
          label: `3) T(${fmtNum(xp)}, ${fmtNum(yp)})`,
          matrix: m3,
          desc: `الخطوة الثالثة (أقصى اليسار): نعيد النقطة إلى موقعها (${fmtNum(xp)}, ${fmtNum(yp)}) فتصبح المعادلة x' = ${fmtNum(2 * xp)} - x و y' = ${fmtNum(2 * yp)} - y.`
        }
      ];
      composite = reflectPoint(xp, yp);
      plotOptions = { pivot: { x: xp, y: yp, label: `Center (${fmtNum(xp)}, ${fmtNum(yp)})` } };
    } else if (op === 'reflectYX') {
      composite = reflectYX();
      title = 'الانعكاس حول المستقيم y = x';
      formula = 'M = Ref_{y=x} = [[0, 1, 0], [1, 0, 0], [0, 0, 1]]';
      steps = [{ label: 'Ref_{y=x}', matrix: composite, desc: 'يُبدّل الإحداثيان مكان بعضهما: x\' = y و y\' = x.' }];
      plotOptions = { line: { m: 1, b: 0, label: 'y = x' } };
    } else if (op === 'reflectYNegX') {
      composite = reflectYNegX();
      title = 'الانعكاس حول المستقيم y = -x';
      formula = 'M = Ref_{y=-x} = [[0, -1, 0], [-1, 0, 0], [0, 0, 1]]';
      steps = [{ label: 'Ref_{y=-x}', matrix: composite, desc: 'يُبدّل الإحداثيان مع عكس الإشارة: x\' = -y و y\' = -x.' }];
      plotOptions = { line: { m: -1, b: 0, label: 'y = -x' } };
    } else if (op === 'reflectLine') {
      const m = Number(p.m);
      const slope = Number.isFinite(m) ? m : 1;
      const b = Number(p.b) || 0;
      const theta = (Math.atan(slope) * 180) / Math.PI;
      const m1 = T(0, -b);
      const m2 = R(-theta);
      const m3 = reflectX();
      const m4 = R(theta);
      const m5 = T(0, b);
      const bStr = b === 0 ? '' : (b > 0 ? ` + ${fmtNum(b)}` : ` - ${fmtNum(Math.abs(b))}`);
      const mStr = slope === 1 ? 'x' : (slope === -1 ? '-x' : `${fmtNum(slope)}x`);
      const lineStr = `y = ${mStr}${bStr}`;
      title = `الانعكاس حول المستقيم العام ${lineStr} (زاوية θ = ${fmtNum(theta)}°)`;
      formula = `M = T(0, ${fmtNum(b)}) · R(${fmtNum(theta)}°) · Ref_x · R(${fmtNum(-theta)}°) · T(0, ${fmtNum(-b)})`;
      steps = [
        {
          label: `1) T(0, ${fmtNum(-b)})`,
          matrix: m1,
          desc: `إزاحة المستقيم رأسياً بمقدار -b = ${fmtNum(-b)} حتى يمر بنقطة الأصل (0, 0).`
        },
        {
          label: `2) R(${fmtNum(-theta)}°)`,
          matrix: m2,
          desc: `تدوير مع عقارب الساعة بزاوية -θ = ${fmtNum(-theta)}° (حيث θ = atan(${fmtNum(slope)})) لينطبق المستقيم على محور X.`
        },
        {
          label: '3) Ref_x',
          matrix: m3,
          desc: 'تطبيق الانعكاس القياسي حول محور X.'
        },
        {
          label: `4) R(${fmtNum(theta)}°)`,
          matrix: m4,
          desc: `تدوير عكس عقارب الساعة بزاوية +θ = ${fmtNum(theta)}° لإرجاع المستقيم لميله الأصلي.`
        },
        {
          label: `5) T(0, ${fmtNum(b)})`,
          matrix: m5,
          desc: `إزاحة راجعة بمقدار +b = ${fmtNum(b)} لإرجاع المستقيم لموقعه الأصلي ${lineStr}.`
        }
      ];
      composite = reflectLine(slope, b);
      plotOptions = { line: { m: slope, b, label: lineStr } };
    } else if (op === 'directionalScale') {
      const s1 = p.s1 !== undefined && p.s1 !== '' ? Number(p.s1) : 1;
      const s2 = p.s2 !== undefined && p.s2 !== '' ? Number(p.s2) : 2;
      const deg = Number(p.deg) || 45;
      const m1 = R(deg);
      const m2 = S(s1, s2);
      const m3 = R(-deg);
      title = `التحجيم الاتجاهي (Directional Scaling): s1 = ${fmtNum(s1)}, s2 = ${fmtNum(s2)}, θ = ${fmtNum(deg)}°`;
      formula = `M = R(${fmtNum(-deg)}°) · S(${fmtNum(s1)}, ${fmtNum(s2)}) · R(${fmtNum(deg)}°)`;
      steps = [
        {
          label: `1) R(${fmtNum(deg)}°)`,
          matrix: m1,
          desc: `تدوير بزاوية +${fmtNum(deg)}° لمحاذاة محوري التحجيم (s1, s2) مع محوري X و Y.`
        },
        {
          label: `2) S(${fmtNum(s1)}, ${fmtNum(s2)})`,
          matrix: m2,
          desc: `تطبيق التحجيم القياسي بمعاملي s1 = ${fmtNum(s1)} و s2 = ${fmtNum(s2)}.`
        },
        {
          label: `3) R(${fmtNum(-deg)}°)`,
          matrix: m3,
          desc: `تدوير راجع بزاوية -${fmtNum(deg)}° لإعادة الشكل لاتجاهه الأصلي.`
        }
      ];
      composite = directionalScale(s1, s2, deg);
      plotOptions = { pivot: { x: 0, y: 0, label: 'Origin (0, 0)' } };
    }

    const transformed = origPoints.map(pt => {
      const res = matVec3(composite, [pt.x, pt.y, 1]);
      return {
        label: `${pt.label}'`,
        x: res[0],
        y: res[1]
      };
    });

    const equations = formatMatrixEquations(composite);

    return {
      op,
      title,
      formula,
      equations,
      steps,
      composite,
      origPoints,
      transformed,
      plotOptions
    };
  }

  /* ==========================================================================
     5. Reusable Rich Solution Renderer (Matrices + Table + Live SVG Plot)
     ========================================================================== */
  function renderSolutionOutput(sol, opts) {
    const o = opts || {};
    const stepCards = sol.steps.map((st, idx) => `
      <div class="cg-step-card ${idx % 2 === 1 ? 'is-sage' : ''}">
        <div class="cg-step-card-top">
          <span class="cg-step-card-head" lang="en">${esc(st.label)}</span>
          <span class="cg-step-outcome" lang="en">Step ${idx + 1} / ${sol.steps.length}</span>
        </div>
        <p style="margin:0;color:var(--muted);font-size:0.93em">${esc(st.desc)}</p>
        ${renderMatrixHtml(st.matrix, st.label)}
      </div>
    `).join('');

    const coordRows = sol.origPoints.map((pt, idx) => {
      const tr = sol.transformed[idx];
      return `
        <tr>
          <td class="is-pixel">${esc(pt.label)}</td>
          <td>(${esc(fmtNum(pt.x))}, ${esc(fmtNum(pt.y))})</td>
          <td class="is-neg">${esc(tr.label)}(${esc(fmtNum(tr.x))}, ${esc(fmtNum(tr.y))})</td>
        </tr>
      `;
    }).join('');

    return `
      <div class="cg-calm-block is-copper">
        <h3>القانون المركّب للتحويل (الترتيب من اليمين إلى اليسار):</h3>
        <div class="cg-formula-box" lang="en">${esc(sol.formula)}</div>
      </div>

      <div class="cg-table-split">
        <div class="cg-split-steps">
          ${stepCards}
          <div class="cg-step-card is-amber">
            <div class="cg-step-card-top">
              <span class="cg-step-card-head">المصفوفة المركّبة النهائية (Composite Matrix M)</span>
              <span class="cg-step-outcome" lang="en">Final 3×3 M</span>
            </div>
            ${renderMatrixHtml(sol.composite, 'M (Composite)')}
            <div class="cg-formula-box" lang="en">${esc(sol.equations.eqX)} &nbsp;&nbsp;|&nbsp;&nbsp; ${esc(sol.equations.eqY)}</div>
          </div>
        </div>

        <aside class="cg-split-table-sticky">
          <div class="cg-split-table-card is-sage">
            <div class="cg-split-table-head">
              <h4>جدول الإحداثيات قبل وبعد التحويل</h4>
              <span class="cg-lab-pill is-sage" lang="en">${sol.origPoints.length} pt(s)</span>
            </div>
            <div class="cg-trace-table-wrap">
              <table class="cg-trace-table">
                <thead>
                  <tr><th>النقطة</th><th>الأصل (x, y)</th><th>الجديد (x', y')</th></tr>
                </thead>
                <tbody>${coordRows}</tbody>
              </table>
            </div>
          </div>

          ${o.hidePlot ? '' : `
            <div class="cg-plot-card">
              <div class="cg-lab-card-head">
                <h4 class="cg-lab-card-title">الرسم البياني التفاعلي (2D Plot)</h4>
                <div class="cg-plot-legend">
                  <span><span class="cg-legend-dot" style="background:var(--accent)"></span>الأصل (متقطع)</span>
                  <span><span class="cg-legend-dot" style="background:var(--sage)"></span>بعد التحويل (صلب)</span>
                </div>
              </div>
              <div class="cg-svg-stage">${render2DPlotSvg(sol.origPoints, sol.transformed, sol.plotOptions)}</div>
            </div>
          `}
        </aside>
      </div>
    `;
  }

  /* ==========================================================================
     6. Export Global Engine & Mount Lesson Problem Labs for Lectures 6, 7, 8
     ========================================================================== */
  const ENGINE = {
    fmtNum,
    matMul3,
    matMulChain,
    matVec3,
    T,
    R,
    S,
    pivotRotate,
    fixedScale,
    reflectX,
    reflectY,
    reflectOrigin,
    reflectPoint,
    reflectYX,
    reflectYNegX,
    reflectLine,
    directionalScale,
    formatMatrixEquations,
    renderMatrixHtml,
    render2DPlotSvg,
    solveOperation,
    renderSolutionOutput
  };

  root.CG_TRANSFORM_2D_ENGINE = ENGINE;
  root.CG_PROBLEM_LABS = root.CG_PROBLEM_LABS || {};

  function createLessonLabConfig(lectureNum) {
    if (lectureNum === '6') {
      return {
        pill: 'CH4 · LEC 6 LAB',
        title: 'ورشة مسائل المحاضرة 6 — التحويلات الأساسية والإحداثيات المتجانسة',
        sub: 'احسب الإزاحة والدوران (CCW / CW) والتحجيم بمصفوفات 3×3 لحظياً + راجع قوانين المحاضرة السادسة، أو افتح الدليل الشامل لكل الفصل الرابع.',
        defaultOp: 'rotate',
        defaultParams: { deg: -45, tx: 3, ty: 2, sx: 2, sy: 2, xr: 1, yr: 1, xf: 2, yf: 2, m: 1, b: 1, s1: 1, s2: 2 },
        defaultPoints: [{ label: 'P', x: 2, y: 3 }],
        cheatTitle: 'خلاصة قوانين المحاضرة 6 (Basic 2D Transformations)',
        cheatRules: [
          ['الإحداثيات المتجانسة (Homogeneous 3×3)', 'نكتب كل نقطة (x, y) كمتجه عمودي [x, y, 1]^T عشان تتحول الإزاحة من جمع إلى ضرب مصفوفات مثل الدوران والتحجيم.'],
          ['الإزاحة T(tx, ty)', 'x\' = x + tx و y\' = y + ty — العمود الثالث في المصفوفة هو [tx, ty, 1]^T وهي Rigid-body Transformation.'],
          ['الدوران R(θ) عكس ومع عقارب الساعة', 'عكس عقارب الساعة (+θ): x\' = x cosθ - y sinθ و y\' = x sinθ + y cosθ. مع عقارب الساعة (-θ): نعكس إشارة sinθ فقط!'],
          ['التحجيم S(sx, sy)', 'x\' = sx·x و y\' = sy·y — القطر الرئيسي [sx, sy, 1]. لو sx = sy فهو Uniform، ولو أقل من 1 يصغّر الشكل.']
        ]
      };
    }
    if (lectureNum === '7') {
      return {
        pill: 'CH4 · LEC 7 LAB',
        title: 'ورشة مسائل المحاضرة 7 — التحويلات المركّبة والدوران المحوري والتحجيم الاتجاهي',
        sub: 'طبّق الدوران حول Pivot Point والتحجيم حول Fixed Point والتحجيم الاتجاهي (Directional Scaling) مع إظهار كل المصفوفات الوسيطة خطوة بخطوة.',
        defaultOp: 'pivotRotate',
        defaultParams: { deg: 45, tx: 2, ty: 3, sx: 2, sy: 3, xr: 1, yr: 1, xf: 2, yf: 2, m: 1, b: 1, s1: 1, s2: 2 },
        defaultPoints: [{ label: 'P', x: 2, y: 2 }],
        cheatTitle: 'خلاصة قوانين المحاضرة 7 (Composite Transformations)',
        cheatRules: [
          ['ترتيب الضرب من اليمين لليسار', 'تطبيق M1 أولاً ثم M2 يُكتب M = M2 · M1 لأن ضرب المصفوفات غير إبدالي (Not Commutative: T·R ≠ R·T).'],
          ['تجميع التحويلات المتتالية', 'الإزاحة والدوران جمعيّان: T(tx2,ty2)·T(tx1,ty1) = T(tx1+tx2, ty1+ty2) و R(θ2)·R(θ1) = R(θ1+θ2). أما التحجيم فضربي: S(sx2,sy2)·S(sx1,sy1) = S(sx1·sx2, sy1·sy2).'],
          ['الدوران حول Pivot Point (xr, yr)', 'M = T(xr, yr) · R(θ) · T(-xr, -yr) — انقل للأصل، دوّر، ثم أعد النقطة لمكانها.'],
          ['التحجيم الاتجاهي Directional Scaling', 'M = R(-θ) · S(s1, s2) · R(θ) — حاذِ المحاور، حجّم بـ s1 و s2، ثم أرجع الدوران.']
        ]
      };
    }
    if (lectureNum === '11') {
      return {
        pill: 'CH4 · LEC 11 LAB',
        title: 'ورشة مسائل الفصل 4 (#3) — أمثلة رقمية وتمارين الإزاحة والتحجيم ودوران -45°',
        sub: 'طبّق أمثلة المحاضرة الثلاثة (إزاحة المثلث، تحجيم المثلث، دوران البيت 45° CW) وتمارين المعين الثلاثة لحظياً مع كل مصفوفة ورسم بياني.',
        defaultOp: 'rotate',
        defaultParams: { deg: -45, tx: 4, ty: 3, sx: 2, sy: 1.5, xr: 5, yr: 3, xf: 2, yf: 2, xp: 3, yp: 2, m: 1, b: 1, s1: 1, s2: 2 },
        defaultPoints: [
          { label: 'V1', x: 5, y: 1 },
          { label: 'V2', x: 7, y: 2 },
          { label: 'V3', x: 7, y: 3 },
          { label: 'V4', x: 6, y: 3 },
          { label: 'V5', x: 5, y: 4 }
        ],
        cheatTitle: 'خلاصة مسائل الفصل 4 (#3 — Numerical Examples)',
        cheatRules: [
          ['مثال 1 — إزاحة مثلث T(4, 3)', 'نجمع tx=4 و ty=3 على كل رأس: (2,1)→(6,4)، (6,2)→(10,5)، (4,5)→(8,8).'],
          ['مثال 2 — تحجيم غير منتظم S(2, 1.5)', 'نضرب x في 2 و y في 1.5: (2,2)→(4,3)، (4,2)→(8,3)، (3,4)→(6,6) (يكبر ويبتعد عن الأصل).'],
          ['مثال 3 — دوران البيت 45° مع عقارب الساعة', 'CW يعني θ = -45° ← cos(-45°)=0.707 و sin(-45°)=-0.707 ← x\' = 0.707(x+y) و y\' = 0.707(-x+y).'],
          ['تمارين المعين الثلاثة (Slide 24)', 'المعين (5,1),(7,2),(5,3),(3,2): (1) إزاحة T(7,2) | (2) تحجيم S(3,2) | (3) دوران CCW بزاوية +30°!']
        ]
      };
    }
    if (lectureNum === '12') {
      return {
        pill: 'CH4 · LEC 12 LAB',
        title: 'ورشة مسائل الفصل 4 (#4) — Pivot Rotation و Fixed Scaling و General Scaling Directions',
        sub: 'جرّب دوران المعين حول (5,3) بزاوية 45°، التحجيم حول نقطة ثابتة، ومثال مدّ مربع الوحدة على القطر المائل بزاوية 45° (R(-θ)·S·R(θ)).',
        defaultOp: 'directionalScale',
        defaultParams: { deg: 45, tx: 2, ty: 3, sx: 1, sy: 2, xr: 5, yr: 3, xf: 2, yf: 2, xp: 3, yp: 2, m: 1, b: 1, s1: 1, s2: 2 },
        defaultPoints: [
          { label: 'A', x: 0, y: 0 },
          { label: 'B', x: 1, y: 0 },
          { label: 'C', x: 1, y: 1 },
          { label: 'D', x: 0, y: 1 }
        ],
        cheatTitle: 'خلاصة قوانين الفصل 4 (#4 — General Pivot, Fixed & Directional Scaling)',
        cheatRules: [
          ['الدوران حول Pivot Point (xr, yr)', 'M = T(xr, yr)·R(θ)·T(-xr, -yr) — العمود 3: [xr(1-cosθ)+yr sinθ, yr(1-cosθ)-xr sinθ, 1]^T.'],
          ['التحجيم حول Fixed Point (xf, yf)', 'M = T(xf, yf)·S(sx, sy)·T(-xf, -yf) — العمود 3: [xf(1-sx), yf(1-sy), 1]^T.'],
          ['التحجيم الاتجاهي General Scaling Directions', 'M = R(-θ)·S(s1, s2)·R(θ) — في مثال المحاضرة (s1=1, s2=2, θ=45°) تنتج المصفوفة [[3/2, 1/2, 0], [1/2, 3/2, 0], [0, 0, 1]].'],
          ['تحويل مربع الوحدة على قطر 45°', '(0,0)→(0,0) | (1,0)→(1.5,0.5) | (1,1)→(2,2) | (0,1)→(0.5,1.5) (معين ممدود على القطر!).']
        ]
      };
    }
    if (lectureNum === '13') {
      return {
        pill: 'CH4 · LEC 13 LAB',
        title: 'ورشة مسائل الفصل 4 (#5) — التركيب المتسلسل T·R·S والانعكاس حول الأصل والنقطة (3, 2)',
        sub: 'طبّق الانعكاس حول الأصل (-x, -y) وتمرين سلايد 25 للانعكاس حول النقطة العامة (3, 2) مع تصحيح أخطاء سلايدات 5 و 7 و 9 في التركيب المركّب!',
        defaultOp: 'reflectPoint',
        defaultParams: { deg: 45, tx: 2, ty: 3, sx: 2, sy: 2, xr: 3, yr: 2, xf: 3, yf: 2, xp: 3, yp: 2, m: 1, b: 1, s1: 1, s2: 2 },
        defaultPoints: [
          { label: 'V1', x: 5, y: 1 },
          { label: 'V2', x: 7, y: 2 },
          { label: 'V3', x: 7, y: 3 },
          { label: 'V4', x: 6, y: 3 },
          { label: 'V5', x: 5, y: 4 }
        ],
        cheatTitle: 'خلاصة قوانين الفصل 4 (#5 — Combined T·R·S & Point Reflection)',
        cheatRules: [
          ['التركيب الثلاثي حول مركز الثقل (xc, yc)', 'M = T(tx, ty) · R(xc, yc, θ) · S(xc, yc, sx, sy) — التكبير أولاً (يمين) ← الدوران ← الإزاحة أخيراً (يسار).'],
          ['تصحيح أخطاء سلايدات 5 و 7 و 9 (مؤكّد بسلايد 10)', 'في سلايد 5: العمود 3 صف 1 هو xc(1-sx) وليس sy. وفي سلايد 7 و 9: صف 1 فيها +yc sinθ وصف 2 فيها -xc sinθ!'],
          ['الانعكاس حول الأصل (Case 1)', 'Ref(0,0) = Ref(x)·Ref(y) = Ref(y)·Ref(x) = R(180°) = diag(-1, -1, 1) — إبدالي ويعكس إشارتي x و y!'],
          ['تمرين سلايد 25 — الانعكاس حول نقطة عامة (xp, yp)', 'M = T(xp, yp)·Ref(0,0)·T(-xp, -yp) = [[-1, 0, 2xp], [0, -1, 2yp], [0, 0, 1]] — لنقطة (3, 2): x\'=6-x و y\'=4-y!']
        ]
      };
    }
    return {
      pill: 'CH4 · LEC 8 LAB',
      title: 'ورشة مسائل المحاضرة 8 — الانعكاس حول المحاور والمستقيم العام y = mx + b',
      sub: 'جرّب مسألة الفاينل 2026 (انعكاس المثلث حول y = x + 1) أو أي مستقيم عام بخطواته الخمس الكاملة مع المصفوفات والرسم البياني.',
      defaultOp: 'reflectLine',
      defaultParams: { deg: 45, tx: 2, ty: 3, sx: 2, sy: 3, xr: 1, yr: 1, xf: 2, yf: 2, m: 1, b: 1, s1: 1, s2: 2 },
      defaultPoints: [
        { label: 'A', x: 1, y: 1 },
        { label: 'B', x: 3, y: 1 },
        { label: 'C', x: 2, y: 4 }
      ],
      cheatTitle: 'خلاصة قوانين المحاضرة 8 (2D Reflection)',
      cheatRules: [
        ['الانعكاسات القياسية (5 حالات)', 'حول X: (x,-y) | حول Y: (-x,y) | حول الأصل: (-x,-y) = R(180°) | حول y=x: (y,x) | حول y=-x: (-y,-x).'],
        ['الانعكاس حول مستقيم عام y = mx + b (الـ 5 خطوات)', 'M = T(0, b) · R(θ) · Ref_x · R(-θ) · T(0, -b) حيث θ = arctan(m).'],
        ['الحالة السريعة لما m = 1 (مستقيم y = x + b)', 'تتبسّط المصفوفة فوراً إلى [[0, 1, -b], [1, 0, b], [0, 0, 1]] يعني x\' = y - b و y\' = x + b!'],
        ['اختبار التحقق السريع في الامتحان', 'نقطة المنتصف بين أي رأس P وصورته P\' يجب أن تحقق معادلة المستقيم y = mx + b بالظبط!']
      ]
    };
  }

  function mountTransformLessonLab(lectureNum) {
    const cfg = createLessonLabConfig(lectureNum);
    return {
      mount: function (container, helpers) {
        const refreshIcons = (helpers && helpers.refreshIcons) || function () {};
        const state = {
          op: cfg.defaultOp,
          params: Object.assign({}, cfg.defaultParams),
          points: cfg.defaultPoints.map(pt => Object.assign({}, pt))
        };

        function getParamFieldsHtml() {
          const p = state.params;
          if (state.op === 'translate') {
            return `
              <div class="cg-field"><label for="cg-ql-tx">الإزاحة tx</label><input id="cg-ql-tx" name="tx" type="number" step="any" value="${p.tx}"></div>
              <div class="cg-field"><label for="cg-ql-ty">الإزاحة ty</label><input id="cg-ql-ty" name="ty" type="number" step="any" value="${p.ty}"></div>
            `;
          }
          if (state.op === 'rotate') {
            return `
              <div class="cg-field"><label for="cg-ql-deg">الزاوية θ° (+ CCW / - CW)</label><input id="cg-ql-deg" name="deg" type="number" step="any" value="${p.deg}"></div>
            `;
          }
          if (state.op === 'scale') {
            return `
              <div class="cg-field"><label for="cg-ql-sx">معامل sx</label><input id="cg-ql-sx" name="sx" type="number" step="any" value="${p.sx}"></div>
              <div class="cg-field"><label for="cg-ql-sy">معامل sy</label><input id="cg-ql-sy" name="sy" type="number" step="any" value="${p.sy}"></div>
            `;
          }
          if (state.op === 'pivotRotate') {
            return `
              <div class="cg-field"><label for="cg-ql-xr">Pivot xr</label><input id="cg-ql-xr" name="xr" type="number" step="any" value="${p.xr}"></div>
              <div class="cg-field"><label for="cg-ql-yr">Pivot yr</label><input id="cg-ql-yr" name="yr" type="number" step="any" value="${p.yr}"></div>
              <div class="cg-field"><label for="cg-ql-deg">الزاوية θ°</label><input id="cg-ql-deg" name="deg" type="number" step="any" value="${p.deg}"></div>
            `;
          }
          if (state.op === 'fixedScale') {
            return `
              <div class="cg-field"><label for="cg-ql-xf">Fixed xf</label><input id="cg-ql-xf" name="xf" type="number" step="any" value="${p.xf}"></div>
              <div class="cg-field"><label for="cg-ql-yf">Fixed yf</label><input id="cg-ql-yf" name="yf" type="number" step="any" value="${p.yf}"></div>
              <div class="cg-field"><label for="cg-ql-sx">sx</label><input id="cg-ql-sx" name="sx" type="number" step="any" value="${p.sx}"></div>
              <div class="cg-field"><label for="cg-ql-sy">sy</label><input id="cg-ql-sy" name="sy" type="number" step="any" value="${p.sy}"></div>
            `;
          }
          if (state.op === 'reflectPoint') {
            return `
              <div class="cg-field"><label for="cg-ql-xp">مركز الانعكاس xp</label><input id="cg-ql-xp" name="xp" type="number" step="any" value="${p.xp !== undefined ? p.xp : 3}"></div>
              <div class="cg-field"><label for="cg-ql-yp">مركز الانعكاس yp</label><input id="cg-ql-yp" name="yp" type="number" step="any" value="${p.yp !== undefined ? p.yp : 2}"></div>
            `;
          }
          if (state.op === 'reflectLine') {
            return `
              <div class="cg-field"><label for="cg-ql-m">الميل m</label><input id="cg-ql-m" name="m" type="number" step="any" value="${p.m}"></div>
              <div class="cg-field"><label for="cg-ql-b">الجزء المقطوع b</label><input id="cg-ql-b" name="b" type="number" step="any" value="${p.b}"></div>
            `;
          }
          if (state.op === 'directionalScale') {
            return `
              <div class="cg-field"><label for="cg-ql-s1">معامل s1</label><input id="cg-ql-s1" name="s1" type="number" step="any" value="${p.s1}"></div>
              <div class="cg-field"><label for="cg-ql-s2">معامل s2</label><input id="cg-ql-s2" name="s2" type="number" step="any" value="${p.s2}"></div>
              <div class="cg-field"><label for="cg-ql-deg">الزاوية θ°</label><input id="cg-ql-deg" name="deg" type="number" step="any" value="${p.deg}"></div>
            `;
          }
          return '<div class="cg-field"><label>معاملات إضافية</label><input type="text" value="لا يحتاج معاملات" disabled></div>';
        }

        function formatPointsInput(pts) {
          return pts.map(pt => `${fmtNum(pt.x)},${fmtNum(pt.y)}`).join(' ; ');
        }

        function parsePointsInput(raw) {
          const labels = ['A', 'B', 'C', 'D', 'E', 'F'];
          const parts = String(raw || '').split(/[;|]/).map(s => s.trim()).filter(Boolean);
          const parsed = [];
          parts.forEach((seg, idx) => {
            const nums = seg.replace(/[()]/g, '').split(',').map(v => Number(v.trim()));
            if (nums.length >= 2 && Number.isFinite(nums[0]) && Number.isFinite(nums[1])) {
              parsed.push({
                label: parts.length === 1 ? 'P' : (labels[idx] || `P${idx + 1}`),
                x: nums[0],
                y: nums[1]
              });
            }
          });
          return parsed.length ? parsed : [{ label: 'P', x: 2, y: 3 }];
        }

        function render() {
          const sol = solveOperation(state.op, state.params, state.points);
          const cheatItems = cfg.cheatRules.map(([head, body]) => `
            <li>
              <span class="cg-lab-rule-title">${esc(head)}:</span>
              <div>${esc(body)}</div>
            </li>
          `).join('');

          container.innerHTML = `
            <header class="cg-lab-header">
              <div class="cg-lab-header-top">
                <div>
                  <h2 class="cg-lab-title">${esc(cfg.title)}</h2>
                  <p class="cg-lab-sub">${esc(cfg.sub)}</p>
                </div>
                <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
                  <span class="cg-lab-pill" lang="en">${esc(cfg.pill)}</span>
                  <a href="transform-2d-mastery.html" class="cg-step-btn is-primary">
                    <i data-lucide="compass" aria-hidden="true"></i>
                    <span>افتح الدليل الشامل للتحويلات 2D (9 مسائل + 20 سؤال فاينل)</span>
                  </a>
                </div>
              </div>
            </header>

            <div class="cg-lab-section">
              <article class="cg-lab-card is-copper">
                <div class="cg-lab-card-head">
                  <h3 class="cg-lab-card-title">${esc(cfg.cheatTitle)}</h3>
                  <span class="cg-lab-pill is-sage" lang="en">Formula Cheat Card</span>
                </div>
                <ul class="cg-lab-rule-list">${cheatItems}</ul>
              </article>

              <div class="cg-solver-controls">
                <div class="cg-lab-card-head" style="padding-bottom:8px">
                  <h3 class="cg-lab-card-title">حاسبة التحويلات السريعة (3×3 Homogeneous Matrices + رسم بياني)</h3>
                  <span class="cg-lab-pill" lang="en">Live 2D Matrix Engine</span>
                </div>

                <form id="cg-t2d-quick-form" style="display:flex;flex-direction:column;gap:12px">
                  <div class="cg-solver-inputs">
                    <div class="cg-field">
                      <label for="cg-ql-op">نوع التحويل</label>
                      <select id="cg-ql-op" name="op" class="cg-jump-select" style="min-height:42px;width:100%">
                        <option value="translate" ${state.op === 'translate' ? 'selected' : ''}>Translation — إزاحة</option>
                        <option value="rotate" ${state.op === 'rotate' ? 'selected' : ''}>Rotation — دوران حول الأصل</option>
                        <option value="scale" ${state.op === 'scale' ? 'selected' : ''}>Scaling — تحجيم حول الأصل</option>
                        <option value="pivotRotate" ${state.op === 'pivotRotate' ? 'selected' : ''}>Pivot Rotation — دوران حول نقطة محورية</option>
                        <option value="fixedScale" ${state.op === 'fixedScale' ? 'selected' : ''}>Fixed-Point Scaling — تحجيم حول نقطة ثابتة</option>
                        <option value="reflectLine" ${state.op === 'reflectLine' ? 'selected' : ''}>Reflect y = mx + b — انعكاس حول مستقيم</option>
                        <option value="reflectX" ${state.op === 'reflectX' ? 'selected' : ''}>Reflect X-Axis — انعكاس حول X</option>
                        <option value="reflectY" ${state.op === 'reflectY' ? 'selected' : ''}>Reflect Y-Axis — انعكاس حول Y</option>
                        <option value="reflectOrigin" ${state.op === 'reflectOrigin' ? 'selected' : ''}>Reflect Origin — انعكاس حول الأصل</option>
                        <option value="reflectPoint" ${state.op === 'reflectPoint' ? 'selected' : ''}>Reflect Arbitrary Point (xp, yp) — انعكاس حول نقطة</option>
                        <option value="reflectYX" ${state.op === 'reflectYX' ? 'selected' : ''}>Reflect y = x — انعكاس حول y=x</option>
                        <option value="reflectYNegX" ${state.op === 'reflectYNegX' ? 'selected' : ''}>Reflect y = -x — انعكاس حول y=-x</option>
                        <option value="directionalScale" ${state.op === 'directionalScale' ? 'selected' : ''}>Directional Scaling — تحجيم اتجاهي</option>
                      </select>
                    </div>
                    ${getParamFieldsHtml()}
                    <button type="submit" class="cg-step-btn is-primary" style="min-height:42px;justify-content:center">
                      <i data-lucide="calculator" aria-hidden="true"></i>
                      <span>احسب وارسم</span>
                    </button>
                  </div>

                  <div class="cg-field">
                    <label for="cg-ql-pts">النقاط (افصل بين كل نقطة والأخرى بـ <span lang="en">;</span> مثال: <span lang="en">1,1 ; 3,1 ; 2,4</span>)</label>
                    <input id="cg-ql-pts" name="pts" type="text" value="${esc(formatPointsInput(state.points))}">
                  </div>
                </form>

                <div class="cg-preset-bar">
                  <span class="cg-preset-label">مسائل فاينل جاهزة:</span>
                  <button type="button" class="cg-preset-btn" data-ql-preset="f26-tri">فاينل 2026: مثلث حول y=x+1</button>
                  <button type="button" class="cg-preset-btn" data-ql-preset="f26-cw45">فاينل 2026: دوران (2,3) CW 45°</button>
                  <button type="button" class="cg-preset-btn" data-ql-preset="pivot-11">Pivot (1,1) بزاوية 45°</button>
                  <button type="button" class="cg-preset-btn" data-ql-preset="dir-scale">Directional s1=1, s2=2, 45°</button>
                </div>
              </div>

              <article class="cg-exam-paper">
                <div class="cg-exam-paper-head">
                  <h3>${esc(sol.title)}</h3>
                  <span class="cg-lab-pill is-sage" lang="en">${sol.steps.length} step(s)</span>
                </div>
                <div class="cg-exam-paper-body">
                  ${renderSolutionOutput(sol)}
                </div>
              </article>
            </div>
          `;

          refreshIcons(container);
        }

        if (!container.dataset.t2dLabBound) {
          container.dataset.t2dLabBound = '1';

          container.addEventListener('change', event => {
            if (event.target && event.target.id === 'cg-ql-op') {
              state.op = event.target.value;
              render();
            }
          });

          container.addEventListener('click', event => {
            const presetBtn = event.target.closest('[data-ql-preset]');
            if (!presetBtn) return;
            const key = presetBtn.dataset.qlPreset;
            if (key === 'f26-tri') {
              state.op = 'reflectLine';
              state.params.m = 1;
              state.params.b = 1;
              state.points = [
                { label: 'A', x: 1, y: 1 },
                { label: 'B', x: 3, y: 1 },
                { label: 'C', x: 2, y: 4 }
              ];
            } else if (key === 'f26-cw45') {
              state.op = 'rotate';
              state.params.deg = -45;
              state.points = [{ label: 'P', x: 2, y: 3 }];
            } else if (key === 'pivot-11') {
              state.op = 'pivotRotate';
              state.params.xr = 1;
              state.params.yr = 1;
              state.params.deg = 45;
              state.points = [{ label: 'P', x: 2, y: 2 }];
            } else if (key === 'dir-scale') {
              state.op = 'directionalScale';
              state.params.s1 = 1;
              state.params.s2 = 2;
              state.params.deg = 45;
              state.points = [
                { label: 'V1', x: 2, y: 10 },
                { label: 'V2', x: 6, y: 4 },
                { label: 'V3', x: 10, y: 5 }
              ];
            }
            render();
          });

          container.addEventListener('submit', event => {
            if (event.target && event.target.id === 'cg-t2d-quick-form') {
              event.preventDefault();
              const form = event.target;
              const fd = new window.FormData(form);
              state.op = String(fd.get('op') || state.op);
              ['tx', 'ty', 'deg', 'sx', 'sy', 'xr', 'yr', 'xf', 'yf', 'xp', 'yp', 'm', 'b', 's1', 's2'].forEach(k => {
                if (fd.has(k)) {
                  const val = Number(fd.get(k));
                  if (Number.isFinite(val)) state.params[k] = val;
                }
              });
              state.points = parsePointsInput(fd.get('pts'));
              render();
            }
          });
        }

        render();
      }
    };
  }

  root.CG_PROBLEM_LABS['6'] = mountTransformLessonLab('6');
  root.CG_PROBLEM_LABS['7'] = mountTransformLessonLab('7');
  root.CG_PROBLEM_LABS['8'] = mountTransformLessonLab('8');
  root.CG_PROBLEM_LABS['11'] = mountTransformLessonLab('11');
  root.CG_PROBLEM_LABS['12'] = mountTransformLessonLab('12');
  root.CG_PROBLEM_LABS['13'] = mountTransformLessonLab('13');
})(typeof window !== 'undefined' ? window : globalThis);
