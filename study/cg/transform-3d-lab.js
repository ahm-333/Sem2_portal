/* Computer Graphics — Lecture 9 (Chapter 5: 3D Transformations) 4x4 Matrix Engine, Visuals & Problems Lab */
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
     1. Verified 4x4 Homogeneous Matrix Math Engine (Column-Vector P' = M · P)
     ========================================================================== */
  function cleanNum(v) {
    const num = Number(v);
    if (!Number.isFinite(num) || Math.abs(num) < 1e-10) return 0;
    return Math.round(num * 10000) / 10000;
  }

  function fmtNum(v) {
    const c = cleanNum(v);
    if (Object.is(c, -0) || c === 0) return '0';
    if (Number.isInteger(c)) return String(c);
    return Number(c.toFixed(3)).toString();
  }

  function deg2rad(deg) {
    return (Number(deg) * Math.PI) / 180;
  }

  function safeFactor(v, fallback) {
    const n = Number(v);
    if (!Number.isFinite(n) || Math.abs(n) < 1e-9) return fallback;
    return n;
  }

  function identity4() {
    return [
      [1, 0, 0, 0],
      [0, 1, 0, 0],
      [0, 0, 1, 0],
      [0, 0, 0, 1]
    ];
  }

  function matMul4(A, B) {
    const out = [
      [0, 0, 0, 0],
      [0, 0, 0, 0],
      [0, 0, 0, 0],
      [0, 0, 0, 0]
    ];
    for (let r = 0; r < 4; r += 1) {
      for (let c = 0; c < 4; c += 1) {
        let sum = 0;
        for (let k = 0; k < 4; k += 1) {
          sum += A[r][k] * B[k][c];
        }
        out[r][c] = cleanNum(sum);
      }
    }
    return out;
  }

  function matVec4(M, vec) {
    const v = [
      Number(vec[0]) || 0,
      Number(vec[1]) || 0,
      Number(vec[2]) || 0,
      vec.length > 3 ? Number(vec[3]) : 1
    ];
    const out = [0, 0, 0, 0];
    for (let r = 0; r < 4; r += 1) {
      let sum = 0;
      for (let c = 0; c < 4; c += 1) {
        sum += M[r][c] * v[c];
      }
      out[r] = cleanNum(sum);
    }
    return out;
  }

  function transpose4(M) {
    return [
      [cleanNum(M[0][0]), cleanNum(M[1][0]), cleanNum(M[2][0]), cleanNum(M[3][0])],
      [cleanNum(M[0][1]), cleanNum(M[1][1]), cleanNum(M[2][1]), cleanNum(M[3][1])],
      [cleanNum(M[0][2]), cleanNum(M[1][2]), cleanNum(M[2][2]), cleanNum(M[3][2])],
      [cleanNum(M[0][3]), cleanNum(M[1][3]), cleanNum(M[2][3]), cleanNum(M[3][3])]
    ];
  }

  // Exact 4x4 Builders matching Dr. Yasmeen's Lecture 9 (Column Vector [x, y, z, 1]^T)
  function T3(tx, ty, tz) {
    return [
      [1, 0, 0, cleanNum(tx)],
      [0, 1, 0, cleanNum(ty)],
      [0, 0, 1, cleanNum(tz)],
      [0, 0, 0, 1]
    ];
  }

  function invT3(tx, ty, tz) {
    return T3(-cleanNum(tx), -cleanNum(ty), -cleanNum(tz));
  }

  function S3(sx, sy, sz) {
    return [
      [cleanNum(sx), 0, 0, 0],
      [0, cleanNum(sy), 0, 0],
      [0, 0, cleanNum(sz), 0],
      [0, 0, 0, 1]
    ];
  }

  function invS3(sx, sy, sz) {
    return S3(1 / safeFactor(sx, 1), 1 / safeFactor(sy, 1), 1 / safeFactor(sz, 1));
  }

  function fixedScale3(xf, yf, zf, sx, sy, sz) {
    // M = T(xf, yf, zf) · S(sx, sy, sz) · T(-xf, -yf, -zf)
    return matMul4(T3(xf, yf, zf), matMul4(S3(sx, sy, sz), T3(-xf, -yf, -zf)));
  }

  function invFixedScale3(xf, yf, zf, sx, sy, sz) {
    return matMul4(T3(xf, yf, zf), matMul4(invS3(sx, sy, sz), T3(-xf, -yf, -zf)));
  }

  // CCW rotation about Z-axis (Roll): X -> Y, Z invariant
  function Rz(deg) {
    const r = deg2rad(deg);
    const c = cleanNum(Math.cos(r));
    const s = cleanNum(Math.sin(r));
    return [
      [c, cleanNum(-s), 0, 0],
      [s, c, 0, 0],
      [0, 0, 1, 0],
      [0, 0, 0, 1]
    ];
  }

  // CCW rotation about X-axis (Pitch): Y -> Z, X invariant (Lecture 9 Slides 21-24)
  function Rx(deg) {
    const r = deg2rad(deg);
    const c = cleanNum(Math.cos(r));
    const s = cleanNum(Math.sin(r));
    return [
      [1, 0, 0, 0],
      [0, c, cleanNum(-s), 0],
      [0, s, c, 0],
      [0, 0, 0, 1]
    ];
  }

  // CCW rotation about Y-axis (Yaw): Z -> X, Y invariant
  // Row 1 = [cos, 0, +sin, 0], Row 3 = [-sin, 0, cos, 0]
  function Ry(deg) {
    const r = deg2rad(deg);
    const c = cleanNum(Math.cos(r));
    const s = cleanNum(Math.sin(r));
    return [
      [c, 0, s, 0],
      [0, 1, 0, 0],
      [cleanNum(-s), 0, c, 0],
      [0, 0, 0, 1]
    ];
  }

  function invRz(deg) { return Rz(-Number(deg)); }
  function invRx(deg) { return Rx(-Number(deg)); }
  function invRy(deg) { return Ry(-Number(deg)); }

  // 3D x-Shear Hx(θ): x' = x + y·cot(θ), y' = y, z' = z (Lecture 10 Slides 10-15)
  function Hx(deg) {
    const r = deg2rad(deg);
    const s = Math.sin(r);
    const cot = Math.abs(s) < 1e-9 ? 0 : cleanNum(Math.cos(r) / s);
    return [
      [1, cot, 0, 0],
      [0, 1, 0, 0],
      [0, 0, 1, 0],
      [0, 0, 0, 1]
    ];
  }

  function invHx(deg) { return Hx(-Number(deg)); }

  // Fixed-Point 3D Rotation: M = T(xf, yf, zf) · R3_axis(θ) · T(-xf, -yf, -zf) (Lecture 10 Slides 19-29)
  function fixedRot3(axis, xf, yf, zf, deg) {
    const rot = axis === 'x' ? Rx(deg) : axis === 'y' ? Ry(deg) : Rz(deg);
    return matMul4(T3(xf, yf, zf), matMul4(rot, T3(-xf, -yf, -zf)));
  }

  function invFixedRot3(axis, xf, yf, zf, deg) {
    return fixedRot3(axis, xf, yf, zf, -Number(deg));
  }

  // Composite sequence: steps applied in order steps[0], steps[1], ..., steps[n-1]
  // Pre-multiplication for column vectors: M = M_{n-1} · ... · M_1 · M_0
  function compose3D(steps, pt) {
    const list = Array.isArray(steps) ? steps : [];
    let M = identity4();
    let MInv = identity4();
    const trace = [];
    let curPt = pt ? [cleanNum(pt[0]), cleanNum(pt[1]), cleanNum(pt[2]), 1] : null;

    list.forEach(step => {
      let stepM = identity4();
      let stepInv = identity4();
      let label = '';

      if (step.type === 'translate') {
        const tx = cleanNum(step.tx);
        const ty = cleanNum(step.ty);
        const tz = cleanNum(step.tz);
        stepM = T3(tx, ty, tz);
        stepInv = invT3(tx, ty, tz);
        label = `T(${fmtNum(tx)}, ${fmtNum(ty)}, ${fmtNum(tz)})`;
      } else if (step.type === 'scale') {
        const sx = safeFactor(step.sx, 1);
        const sy = safeFactor(step.sy, 1);
        const sz = safeFactor(step.sz, 1);
        stepM = S3(sx, sy, sz);
        stepInv = invS3(sx, sy, sz);
        label = `S(${fmtNum(sx)}, ${fmtNum(sy)}, ${fmtNum(sz)})`;
      } else if (step.type === 'fixedScale') {
        const xf = cleanNum(step.xf);
        const yf = cleanNum(step.yf);
        const zf = cleanNum(step.zf);
        const sx = safeFactor(step.sx, 1);
        const sy = safeFactor(step.sy, 1);
        const sz = safeFactor(step.sz, 1);
        stepM = fixedScale3(xf, yf, zf, sx, sy, sz);
        stepInv = invFixedScale3(xf, yf, zf, sx, sy, sz);
        label = `FixedScale((${fmtNum(xf)},${fmtNum(yf)},${fmtNum(zf)}), (${fmtNum(sx)},${fmtNum(sy)},${fmtNum(sz)}))`;
      } else if (step.type === 'rx') {
        const a = cleanNum(step.deg);
        stepM = Rx(a);
        stepInv = invRx(a);
        label = `R3x(${fmtNum(a)}°)`;
      } else if (step.type === 'ry') {
        const a = cleanNum(step.deg);
        stepM = Ry(a);
        stepInv = invRy(a);
        label = `R3y(${fmtNum(a)}°)`;
      } else if (step.type === 'rz') {
        const a = cleanNum(step.deg);
        stepM = Rz(a);
        stepInv = invRz(a);
        label = `R3z(${fmtNum(a)}°)`;
      }

      M = matMul4(stepM, M);
      MInv = matMul4(MInv, stepInv);
      if (curPt) curPt = matVec4(stepM, curPt);

      trace.push({
        label,
        matrix: stepM,
        inverse: stepInv,
        pointAfter: curPt ? curPt.slice() : null
      });
    });

    const pIn = pt ? [cleanNum(pt[0]), cleanNum(pt[1]), cleanNum(pt[2]), 1] : [0, 0, 0, 1];
    const pOut = matVec4(M, pIn);
    const pBack = matVec4(MInv, pOut);

    return {
      matrix: M,
      inverse: MInv,
      pointIn: pIn,
      pointOut: pOut,
      pointBack: pBack,
      trace
    };
  }

  function buildDotProductRows(M, vec, labels) {
    const names = labels || ["x'", "y'", "z'", '1'];
    const vars = [fmtNum(vec[0]), fmtNum(vec[1]), fmtNum(vec[2]), fmtNum(vec[3] ?? 1)];
    const out = matVec4(M, vec);
    return [0, 1, 2, 3].map(r => {
      const terms = [0, 1, 2, 3].map(c => `(${fmtNum(M[r][c])})(${vars[c]})`).join(' + ');
      const products = [0, 1, 2, 3].map(c => fmtNum(M[r][c] * Number(vec[c]))).join(' + ');
      return {
        row: r,
        name: names[r],
        expr: `${names[r]} = ${terms}`,
        simplified: `${products} = ${fmtNum(out[r])}`,
        value: out[r]
      };
    });
  }

  function solveOperation(op, params, pt) {
    const p = params || {};
    const vIn = [cleanNum(pt[0]), cleanNum(pt[1]), cleanNum(pt[2]), 1];
    let M = identity4();
    let MInv = identity4();
    let title = '';
    let invTitle = '';
    let formula = '';
    let axisHighlight = null;
    let note = '';

    if (op === 'translate') {
      const tx = cleanNum(p.tx);
      const ty = cleanNum(p.ty);
      const tz = cleanNum(p.tz);
      M = T3(tx, ty, tz);
      MInv = invT3(tx, ty, tz);
      title = `T(${fmtNum(tx)}, ${fmtNum(ty)}, ${fmtNum(tz)})`;
      invTitle = `T⁻¹ = T(${fmtNum(-tx)}, ${fmtNum(-ty)}, ${fmtNum(-tz)})`;
      formula = `x' = x + ${fmtNum(tx)},  y' = y + ${fmtNum(ty)},  z' = z + ${fmtNum(tz)}`;
      note = 'في الإزاحة 3D نضع (tx, ty, tz) في العمود الرابع، والمصفوفة العكسية تعكس إشاراتهم فقط!';
    } else if (op === 'scale') {
      const sx = safeFactor(p.sx, 1);
      const sy = safeFactor(p.sy, 1);
      const sz = safeFactor(p.sz, 1);
      M = S3(sx, sy, sz);
      MInv = invS3(sx, sy, sz);
      title = `S(${fmtNum(sx)}, ${fmtNum(sy)}, ${fmtNum(sz)})`;
      invTitle = `S⁻¹ = S(${fmtNum(1 / sx)}, ${fmtNum(1 / sy)}, ${fmtNum(1 / sz)})`;
      formula = `x' = ${fmtNum(sx)}·x,  y' = ${fmtNum(sy)}·y,  z' = ${fmtNum(sz)}·z`;
      const isUniform = cleanNum(sx) === cleanNum(sy) && cleanNum(sy) === cleanNum(sz);
      note = isUniform
        ? 'تحجيم منتظم (Uniform Scaling): جميع المعاملات متساوية فالشكل يحافظ على نسبه!'
        : 'تحجيم تفاضلي (Differential Scaling): المعاملات غير متساوية فالنسب بين الأبعاد تتغير.';
    } else if (op === 'fixedScale') {
      const xf = cleanNum(p.xf);
      const yf = cleanNum(p.yf);
      const zf = cleanNum(p.zf);
      const sx = safeFactor(p.sx, 1);
      const sy = safeFactor(p.sy, 1);
      const sz = safeFactor(p.sz, 1);
      M = fixedScale3(xf, yf, zf, sx, sy, sz);
      MInv = invFixedScale3(xf, yf, zf, sx, sy, sz);
      title = `T(${fmtNum(xf)},${fmtNum(yf)},${fmtNum(zf)}) · S(${fmtNum(sx)},${fmtNum(sy)},${fmtNum(sz)}) · T(${fmtNum(-xf)},${fmtNum(-yf)},${fmtNum(-zf)})`;
      invTitle = `M⁻¹ = T(xf,yf,zf) · S(1/sx,1/sy,1/sz) · T(-xf,-yf,-zf)`;
      formula = `x' = ${fmtNum(sx)}·x + ${fmtNum(xf * (1 - sx))},  y' = ${fmtNum(sy)}·y + ${fmtNum(yf * (1 - sy))},  z' = ${fmtNum(sz)}·z + ${fmtNum(zf * (1 - sz))}`;
      note = `النقطة الثابتة (${fmtNum(xf)}, ${fmtNum(yf)}, ${fmtNum(zf)}) تظل في مكانها تماماً دون إزاحة!`;
    } else if (op === 'rx') {
      const deg = cleanNum(p.deg);
      M = Rx(deg);
      MInv = invRx(deg);
      title = `R3x(${fmtNum(deg)}°) — Pitch`;
      invTitle = `R3x⁻¹(${fmtNum(deg)}°) = R3x(${fmtNum(-deg)}°) = R3xᵀ`;
      formula = `x' = x,  y' = y·cos(${fmtNum(deg)}°) - z·sin(${fmtNum(deg)}°),  z' = y·sin(${fmtNum(deg)}°) + z·cos(${fmtNum(deg)}°)`;
      axisHighlight = 'x';
      note = 'الدوران حول محور X (Pitch): إحداثي x يظل ثابتاً تماماً والصف/العمود الأول = [1, 0, 0, 0].';
    } else if (op === 'ry') {
      const deg = cleanNum(p.deg);
      M = Ry(deg);
      MInv = invRy(deg);
      title = `R3y(${fmtNum(deg)}°) — Yaw`;
      invTitle = `R3y⁻¹(${fmtNum(deg)}°) = R3y(${fmtNum(-deg)}°) = R3yᵀ`;
      formula = `x' = x·cos(${fmtNum(deg)}°) + z·sin(${fmtNum(deg)}°),  y' = y,  z' = -x·sin(${fmtNum(deg)}°) + z·cos(${fmtNum(deg)}°)`;
      axisHighlight = 'y';
      note = 'انتبه لإشارة sin θ في Ry! الترتيب الدوري (Z → X) يجعل الصف الأول +sin θ والصف الثالث -sin θ، وإحداثي y ثابت.';
    } else if (op === 'rz') {
      const deg = cleanNum(p.deg);
      M = Rz(deg);
      MInv = invRz(deg);
      title = `R3z(${fmtNum(deg)}°) — Roll`;
      invTitle = `R3z⁻¹(${fmtNum(deg)}°) = R3z(${fmtNum(-deg)}°) = R3zᵀ`;
      formula = `x' = x·cos(${fmtNum(deg)}°) - y·sin(${fmtNum(deg)}°),  y' = x·sin(${fmtNum(deg)}°) + y·cos(${fmtNum(deg)}°),  z' = z`;
      axisHighlight = 'z';
      note = 'الدوران حول محور Z (Roll): يشبه الدوران 2D تماماً في مستوى X-Y مع بقاء إحداثي z ثابتاً.';
    } else if (op === 'shearX') {
      const deg = cleanNum(p.deg);
      M = Hx(deg);
      MInv = invHx(deg);
      const cotVal = M[0][1];
      title = `Hx(${fmtNum(deg)}°)  [cot = ${fmtNum(cotVal)}]`;
      invTitle = `Hx⁻¹(${fmtNum(deg)}°) = Hx(${fmtNum(-deg)}°)`;
      formula = `x' = x + y·cot(${fmtNum(deg)}°) = x + (${fmtNum(cotVal)})·y,  y' = y,  z' = z`;
      axisHighlight = 'x';
      note = 'القص 3D في اتجاه X (محاضرة 10 · سلايدات 10–15): لا يتغير y ولا z، ومعكوسه هو Hx(-θ) لأن cot(-θ) = -cot(θ)!';
    } else if (op === 'fixedRotZ' || op === 'fixedRotX' || op === 'fixedRotY') {
      const axis = op === 'fixedRotX' ? 'x' : op === 'fixedRotY' ? 'y' : 'z';
      const xf = cleanNum(p.xf);
      const yf = cleanNum(p.yf);
      const zf = cleanNum(p.zf);
      const deg = cleanNum(p.deg);
      M = fixedRot3(axis, xf, yf, zf, deg);
      MInv = invFixedRot3(axis, xf, yf, zf, deg);
      const rName = axis === 'x' ? 'R3x' : axis === 'y' ? 'R3y' : 'R3z';
      title = `T(${fmtNum(xf)},${fmtNum(yf)},${fmtNum(zf)}) · ${rName}(${fmtNum(deg)}°) · T(${fmtNum(-xf)},${fmtNum(-yf)},${fmtNum(-zf)})`;
      invTitle = `M⁻¹ = T(pf) · ${rName}(${fmtNum(-deg)}°) · T(-pf)`;
      formula = `M = T(pf) · ${rName}(${fmtNum(deg)}°) · T(-pf)  —  الدوران حول محور ${axis.toUpperCase()} عند (${fmtNum(xf)}, ${fmtNum(yf)}, ${fmtNum(zf)})`;
      axisHighlight = axis;
      note = `الدوران حول نقطة ثابتة pf(${fmtNum(xf)}, ${fmtNum(yf)}, ${fmtNum(zf)}): نُزيح للأصل بـ T(-pf)، ندور بـ ${rName}(θ)، ثم نعود بـ T(pf) فتبقى pf ثابتة تماماً!`;
    } else if (op === 'composite') {
      const tx = cleanNum(p.tx);
      const ty = cleanNum(p.ty);
      const tz = cleanNum(p.tz);
      const deg = cleanNum(p.deg);
      const sx = safeFactor(p.sx, 1);
      const sy = safeFactor(p.sy, 1);
      const sz = safeFactor(p.sz, 1);
      const comp = compose3D([
        { type: 'translate', tx, ty, tz },
        { type: 'rz', deg },
        { type: 'scale', sx, sy, sz }
      ], vIn);
      M = comp.matrix;
      MInv = comp.inverse;
      title = `S(${fmtNum(sx)},${fmtNum(sy)},${fmtNum(sz)}) · R3z(${fmtNum(deg)}°) · T(${fmtNum(tx)},${fmtNum(ty)},${fmtNum(tz)})`;
      invTitle = `M⁻¹ = T⁻¹ · R3z(-${fmtNum(deg)}°) · S⁻¹`;
      formula = 'M = S · R3z · T  (الضرب من اليمين لليسار: نُزيح أولاً ثم نُدير حول Z ثم نُحجّم)';
      axisHighlight = 'z';
      note = 'في التركيب نضرب المصفوفات من اليمين لليسار، وعند إيجاد المعكوس نعكس ترتيب المصفوفات أيضاً: (S·R·T)⁻¹ = T⁻¹·R⁻¹·S⁻¹.';
    }

    const vOut = matVec4(M, vIn);
    const vBack = matVec4(MInv, vOut);

    return {
      op,
      title,
      invTitle,
      formula,
      note,
      axisHighlight,
      matrix: M,
      inverse: MInv,
      pointIn: vIn,
      pointOut: vOut,
      pointBack: vBack,
      dotRows: buildDotProductRows(M, vIn, ["x'", "y'", "z'", '1']),
      invDotRows: buildDotProductRows(MInv, vOut, ['x', 'y', 'z', '1'])
    };
  }

  /* ==========================================================================
     2. Crisp LTR 4x4 Matrix & Equation Renderers
     ========================================================================== */
  function renderMatrix4Html(M, title, options) {
    const opts = options || {};
    const accent = opts.variant === 'sage' ? 'var(--sage)' : opts.variant === 'amber' ? 'var(--amber)' : 'var(--accent-strong)';
    const cells = M.map((row, rIdx) => (
      row.map((val, cIdx) => {
        const isDiag = rIdx === cIdx;
        const isTrans = cIdx === 3 && rIdx < 3 && cleanNum(val) !== 0;
        const isNonZero = cleanNum(val) !== 0;
        let cls = '';
        if (isTrans) cls = ' is-hl';
        else if (isDiag && isNonZero && rIdx < 3) cls = ' is-sage';
        else if (isNonZero && rIdx < 3 && cIdx < 3) cls = ' is-amber';
        return `<span class="cg-mat-cell${cls}">${esc(fmtNum(val))}</span>`;
      }).join('')
    )).join('');

    return `
      <div class="cg-mat-eq" style="justify-content:center;width:fit-content;max-width:100%">
        <div class="cg-mat-block">
          ${title ? `<span class="cg-mat-caption" lang="en" style="color:${accent}">${esc(title)}</span>` : ''}
          <div class="cg-mat-bracket" style="--mat-cols:4" lang="en" dir="ltr" aria-label="${esc(title || '4x4 Matrix')}">
            ${cells}
          </div>
        </div>
      </div>
    `;
  }

  function renderSymbolicMatrix4Html(rows, title, options) {
    const opts = options || {};
    const accent = opts.variant === 'sage' ? 'var(--sage)' : opts.variant === 'amber' ? 'var(--amber)' : 'var(--accent-strong)';
    const cells = rows.map(row => row.map(cell => {
      const isHighlight = cell !== '0' && cell !== '1';
      return `<span class="cg-mat-cell${isHighlight ? ' is-hl' : ''}">${esc(cell)}</span>`;
    }).join('')).join('');

    return `
      <div class="cg-mat-eq" style="justify-content:center;width:fit-content;max-width:100%">
        <div class="cg-mat-block">
          ${title ? `<span class="cg-mat-caption" lang="en" style="color:${accent}">${esc(title)}</span>` : ''}
          <div class="cg-mat-bracket" style="--mat-cols:4" lang="en" dir="ltr" aria-label="${esc(title || 'Symbolic 4x4 Matrix')}">
            ${cells}
          </div>
        </div>
      </div>
    `;
  }

  function renderEquation4Html(M, ptIn, ptOut, title, options) {
    const opts = options || {};
    const outLabel = opts.outLabel || "P'";
    const inLabel = opts.inLabel || 'P';
    const accent = opts.variant === 'sage' ? 'var(--sage)' : 'var(--accent-strong)';
    const outCells = [0, 1, 2, 3].map(r => `<span class="cg-mat-cell${r < 3 ? ' is-sage' : ''}">${esc(fmtNum(ptOut[r]))}</span>`).join('');
    const matCells = [0, 1, 2, 3].map(r => [0, 1, 2, 3].map(c => {
      const val = cleanNum(M[r][c]);
      const isTrans = r < 3 && c === 3 && val !== 0;
      const isDiag = r === c && r < 3 && val !== 1;
      const isOff = r < 3 && c < 3 && r !== c && val !== 0;
      const cls = isTrans ? ' is-hl' : (isOff || isDiag ? ' is-amber' : '');
      return `<span class="cg-mat-cell${cls}">${esc(fmtNum(M[r][c]))}</span>`;
    }).join('')).join('');
    const inCells = [0, 1, 2, 3].map(r => `<span class="cg-mat-cell${r < 3 ? ' is-hl' : ''}">${esc(fmtNum(ptIn[r] ?? 1))}</span>`).join('');

    return `
      <div class="cg-mat-eq" style="flex-direction:column;align-items:stretch;gap:10px" aria-label="${esc(title || 'Matrix Vector Equation')}">
        ${title ? `
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;padding-bottom:6px;border-bottom:1px solid var(--line)">
            <span lang="en" dir="ltr" style="font-family:'JetBrains Mono',Consolas,monospace;font-size:12px;font-weight:800;color:${accent}">${esc(title)}</span>
            <span lang="en" dir="ltr" style="font-family:'JetBrains Mono',Consolas,monospace;font-size:11px;color:var(--muted)">${esc(outLabel)} = M · ${esc(inLabel)}</span>
          </div>
        ` : ''}
        <div style="display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:14px" dir="ltr" lang="en">
          <div class="cg-mat-block">
            <span class="cg-mat-caption" style="color:${accent}">${esc(outLabel)}</span>
            <div class="cg-mat-bracket" style="--mat-cols:1">${outCells}</div>
          </div>
          <span class="cg-mat-op">=</span>
          <div class="cg-mat-block">
            <span class="cg-mat-caption">M (4×4)</span>
            <div class="cg-mat-bracket" style="--mat-cols:4">${matCells}</div>
          </div>
          <span class="cg-mat-op">×</span>
          <div class="cg-mat-block">
            <span class="cg-mat-caption">${esc(inLabel)}</span>
            <div class="cg-mat-bracket" style="--mat-cols:1">${inCells}</div>
          </div>
        </div>
      </div>
    `;
  }

  /* ==========================================================================
     3. Isometric 3D Right-Hand Coordinate Projection SVG
     Matches Dr. Yasmeen's Slide 4: +Y up, +X down-right, +Z down-left (out)
     ========================================================================== */
  function render3DProjectionSvg(origPt, newPt, axisHighlight) {
    const p1 = [cleanNum(origPt[0]), cleanNum(origPt[1]), cleanNum(origPt[2])];
    const p2 = [cleanNum(newPt[0]), cleanNum(newPt[1]), cleanNum(newPt[2])];
    const hl = axisHighlight ? String(axisHighlight).toLowerCase() : '';

    const w = 520;
    const h = 340;
    const ox = 260;
    const oy = 182;

    // Right-Handed Isometric basis (Slide 4 convention)
    // +X = down-right, +Y = straight up, +Z = down-left (coming toward viewer)
    const ex = { x: 0.866, y: 0.42 };
    const ey = { x: 0, y: -1.0 };
    const ez = { x: -0.866, y: 0.42 };

    const maxAbs = Math.max(
      4,
      Math.abs(p1[0]), Math.abs(p1[1]), Math.abs(p1[2]),
      Math.abs(p2[0]), Math.abs(p2[1]), Math.abs(p2[2])
    );
    const axisLen = Math.ceil(maxAbs * 1.15);

    const rawProj = (x, y, z) => ({
      px: x * ex.x + y * ey.x + z * ez.x,
      py: x * ex.y + y * ey.y + z * ez.y
    });

    const probes = [
      rawProj(axisLen, 0, 0),
      rawProj(-axisLen * 0.45, 0, 0),
      rawProj(0, axisLen, 0),
      rawProj(0, -axisLen * 0.45, 0),
      rawProj(0, 0, axisLen),
      rawProj(0, 0, -axisLen * 0.45),
      rawProj(p1[0], p1[1], p1[2]),
      rawProj(p2[0], p2[1], p2[2])
    ];

    const maxDx = Math.max(1, ...probes.map(pr => Math.abs(pr.px)));
    const maxDyUp = Math.max(1, ...probes.map(pr => (pr.py < 0 ? Math.abs(pr.py) : 0)));
    const maxDyDown = Math.max(1, ...probes.map(pr => (pr.py > 0 ? pr.py : 0)));

    const scale = Math.min(205 / maxDx, 138 / maxDyUp, 118 / maxDyDown);

    const project = (x, y, z) => {
      const r = rawProj(x, y, z);
      return {
        x: Number((ox + r.px * scale).toFixed(1)),
        y: Number((oy + r.py * scale).toFixed(1))
      };
    };

    const O = project(0, 0, 0);
    const xPos = project(axisLen, 0, 0);
    const xNeg = project(-axisLen * 0.45, 0, 0);
    const yPos = project(0, axisLen, 0);
    const yNeg = project(0, -axisLen * 0.45, 0);
    const zPos = project(0, 0, axisLen);
    const zNeg = project(0, 0, -axisLen * 0.45);

    const pt1 = project(p1[0], p1[1], p1[2]);
    const pt2 = project(p2[0], p2[1], p2[2]);

    // Ground-plane (y=0) projection guides for 3D depth perception
    const pt1Floor = project(p1[0], 0, p1[2]);
    const pt2Floor = project(p2[0], 0, p2[2]);

    // Subtle XZ reference grid
    const gridStep = Math.max(1, Math.ceil(axisLen / 4));
    let floorGrid = '';
    for (let g = gridStep; g <= axisLen; g += gridStep) {
      const a1 = project(g, 0, 0);
      const a2 = project(g, 0, axisLen * 0.75);
      const b1 = project(0, 0, g);
      const b2 = project(axisLen * 0.75, 0, g);
      floorGrid += `<line x1="${a1.x}" y1="${a1.y}" x2="${a2.x}" y2="${a2.y}" stroke="var(--line)" stroke-width="0.9" stroke-opacity="0.6"/>`;
      floorGrid += `<line x1="${b1.x}" y1="${b1.y}" x2="${b2.x}" y2="${b2.y}" stroke="var(--line)" stroke-width="0.9" stroke-opacity="0.6"/>`;
    }

    const xColor = hl === 'x' ? 'var(--amber)' : 'var(--line-strong)';
    const yColor = hl === 'y' ? 'var(--amber)' : 'var(--line-strong)';
    const zColor = hl === 'z' ? 'var(--amber)' : 'var(--line-strong)';

    // Curved CCW rotation indicator around highlighted axis
    let rotArc = '';
    if (hl === 'x') {
      const c = project(axisLen * 0.58, 0, 0);
      rotArc = `
        <path d="M ${c.x - 10} ${c.y - 24} A 18 24 0 1 1 ${c.x + 12} ${c.y + 18}" fill="none" stroke="var(--amber)" stroke-width="2.2" marker-end="url(#cg3d-arrow-amber)"/>
        <text x="${c.x + 16}" y="${c.y - 20}" fill="var(--amber)" font-size="11" font-weight="800" font-family="JetBrains Mono, monospace">Rx (Pitch)</text>
      `;
    } else if (hl === 'y') {
      const c = project(0, axisLen * 0.65, 0);
      rotArc = `
        <path d="M ${c.x - 24} ${c.y - 4} A 26 11 0 1 0 ${c.x + 22} ${c.y - 8}" fill="none" stroke="var(--amber)" stroke-width="2.2" marker-end="url(#cg3d-arrow-amber)"/>
        <text x="${c.x + 30}" y="${c.y + 4}" fill="var(--amber)" font-size="11" font-weight="800" font-family="JetBrains Mono, monospace">Ry (Yaw)</text>
      `;
    } else if (hl === 'z') {
      const c = project(0, 0, axisLen * 0.58);
      rotArc = `
        <path d="M ${c.x + 16} ${c.y - 20} A 20 22 0 1 0 ${c.x - 16} ${c.y + 16}" fill="none" stroke="var(--amber)" stroke-width="2.2" marker-end="url(#cg3d-arrow-amber)"/>
        <text x="${c.x - 18}" y="${c.y - 24}" text-anchor="end" fill="var(--amber)" font-size="11" font-weight="800" font-family="JetBrains Mono, monospace">Rz (Roll)</text>
      `;
    }

    const movedDist = Math.hypot(pt2.x - pt1.x, pt2.y - pt1.y);
    const motionArrow = movedDist > 4
      ? `<line x1="${pt1.x}" y1="${pt1.y}" x2="${pt2.x}" y2="${pt2.y}" stroke="var(--amber)" stroke-width="2.4" stroke-dasharray="6 4" marker-end="url(#cg3d-arrow-amber)"/>`
      : '';

    const p1Label = `P(${fmtNum(p1[0])}, ${fmtNum(p1[1])}, ${fmtNum(p1[2])})`;
    const p2Label = `P'(${fmtNum(p2[0])}, ${fmtNum(p2[1])}, ${fmtNum(p2[2])})`;
    const p1Anchor = pt1.x > ox ? 'start' : 'end';
    const p1Dx = pt1.x > ox ? 10 : -10;
    const p2Anchor = pt2.x >= ox ? 'start' : 'end';
    const p2Dx = pt2.x >= ox ? 10 : -10;
    const p2Dy = Math.abs(pt2.y - pt1.y) < 18 && Math.abs(pt2.x - pt1.x) < 70 ? 18 : -10;

    return `
      <svg viewBox="0 0 ${w} ${h}" direction="ltr" role="img" aria-label="تمثيل ثلاثي الأبعاد بنظام اليد اليمنى للنقطة الأصلية ${esc(p1Label)} والمحوّلة ${esc(p2Label)}">
        <defs>
          <marker id="cg3d-arrow-axis" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--line-strong)"/>
          </marker>
          <marker id="cg3d-arrow-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--amber)"/>
          </marker>
        </defs>

        <!-- XZ floor reference grid -->
        ${floorGrid}

        <!-- Faint negative axes -->
        <line x1="${O.x}" y1="${O.y}" x2="${xNeg.x}" y2="${xNeg.y}" stroke="var(--line)" stroke-width="1.2" stroke-dasharray="4 4"/>
        <line x1="${O.x}" y1="${O.y}" x2="${yNeg.x}" y2="${yNeg.y}" stroke="var(--line)" stroke-width="1.2" stroke-dasharray="4 4"/>
        <line x1="${O.x}" y1="${O.y}" x2="${zNeg.x}" y2="${zNeg.y}" stroke="var(--line)" stroke-width="1.2" stroke-dasharray="4 4"/>

        <!-- Positive X, Y, Z Right-Hand Axes -->
        <line x1="${O.x}" y1="${O.y}" x2="${xPos.x}" y2="${xPos.y}" stroke="${xColor}" stroke-width="${hl === 'x' ? '3' : '2'}" marker-end="url(#${hl === 'x' ? 'cg3d-arrow-amber' : 'cg3d-arrow-axis'})"/>
        <line x1="${O.x}" y1="${O.y}" x2="${yPos.x}" y2="${yPos.y}" stroke="${yColor}" stroke-width="${hl === 'y' ? '3' : '2'}" marker-end="url(#${hl === 'y' ? 'cg3d-arrow-amber' : 'cg3d-arrow-axis'})"/>
        <line x1="${O.x}" y1="${O.y}" x2="${zPos.x}" y2="${zPos.y}" stroke="${zColor}" stroke-width="${hl === 'z' ? '3' : '2'}" marker-end="url(#${hl === 'z' ? 'cg3d-arrow-amber' : 'cg3d-arrow-axis'})"/>

        <text x="${xPos.x + 8}" y="${xPos.y + 6}" fill="${hl === 'x' ? 'var(--amber)' : 'var(--ink)'}" font-size="12.5" font-weight="800" font-family="JetBrains Mono, monospace">+X</text>
        <text x="${yPos.x + 8}" y="${yPos.y + 4}" fill="${hl === 'y' ? 'var(--amber)' : 'var(--ink)'}" font-size="12.5" font-weight="800" font-family="JetBrains Mono, monospace">+Y</text>
        <text x="${zPos.x - 10}" y="${zPos.y + 8}" text-anchor="end" fill="${hl === 'z' ? 'var(--amber)' : 'var(--ink)'}" font-size="12.5" font-weight="800" font-family="JetBrains Mono, monospace">+Z</text>

        <!-- Rotation axis arc (if rotating) -->
        ${rotArc}

        <!-- Depth drop lines for P and P' -->
        <line x1="${pt1.x}" y1="${pt1.y}" x2="${pt1Floor.x}" y2="${pt1Floor.y}" stroke="var(--accent)" stroke-width="1.2" stroke-opacity="0.55" stroke-dasharray="3 3"/>
        <line x1="${O.x}" y1="${O.y}" x2="${pt1Floor.x}" y2="${pt1Floor.y}" stroke="var(--accent)" stroke-width="1" stroke-opacity="0.35" stroke-dasharray="3 3"/>
        <line x1="${pt2.x}" y1="${pt2.y}" x2="${pt2Floor.x}" y2="${pt2Floor.y}" stroke="var(--sage)" stroke-width="1.2" stroke-opacity="0.55" stroke-dasharray="3 3"/>
        <line x1="${O.x}" y1="${O.y}" x2="${pt2Floor.x}" y2="${pt2Floor.y}" stroke="var(--sage)" stroke-width="1" stroke-opacity="0.35" stroke-dasharray="3 3"/>

        <!-- Origin -->
        <circle cx="${O.x}" cy="${O.y}" r="3.6" fill="var(--muted)"/>
        <text x="${O.x + 7}" y="${O.y - 6}" fill="var(--muted)" font-size="10.5" font-family="JetBrains Mono, monospace">O(0,0,0)</text>

        <!-- Motion vector P -> P' -->
        ${motionArrow}

        <!-- Original Point P (Copper) -->
        <circle cx="${pt1.x}" cy="${pt1.y}" r="6.5" fill="var(--accent)" stroke="var(--paper)" stroke-width="2"/>
        <text x="${pt1.x + p1Dx}" y="${pt1.y - 9}" text-anchor="${p1Anchor}" fill="var(--accent-strong)" font-size="12" font-weight="800" font-family="JetBrains Mono, monospace">${esc(p1Label)}</text>

        <!-- Transformed Point P' (Sage) -->
        <circle cx="${pt2.x}" cy="${pt2.y}" r="7" fill="var(--sage)" stroke="var(--paper)" stroke-width="2"/>
        <text x="${pt2.x + p2Dx}" y="${pt2.y + p2Dy}" text-anchor="${p2Anchor}" fill="var(--sage)" font-size="12" font-weight="800" font-family="JetBrains Mono, monospace">${esc(p2Label)}</text>

        <!-- Right-Hand Rule Corner Legend -->
        <rect x="12" y="12" width="186" height="26" rx="8" fill="var(--paper)" stroke="var(--line-strong)"/>
        <text x="105" y="29" text-anchor="middle" fill="var(--muted)" font-size="10.5" font-weight="700" font-family="JetBrains Mono, monospace">Right-Hand System (X→Y→Z)</text>
      </svg>
    `;
  }

  /* ==========================================================================
     4. Inline Visual Intuition SVG Registry (Reusable in Slides & Mastery)
     ========================================================================== */
  root.CG_VISUALS = root.CG_VISUALS || {};

  root.CG_VISUALS['transform3d-cyclic'] = {
    title: 'سر الترتيب الدوري لقاعدة اليد اليمنى (X → Y → Z → X)',
    caption: 'الترتيب الدوري بيشرح ليه إشارة sin θ بتتعكس في Ry بس: لأن الزوج بعد Y هو (Z ثم X) مش (X ثم Z)!',
    svg: function () {
      return `
        <svg viewBox="0 0 480 230" direction="ltr" role="img" aria-label="دائرة الترتيب الدوري لمحاور 3D">
          <defs>
            <marker id="cg3d-cyc-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent-strong)"/>
            </marker>
          </defs>
          <circle cx="240" cy="118" r="76" fill="none" stroke="var(--line-strong)" stroke-width="2" stroke-dasharray="5 4"/>
          <path d="M 272 52 A 76 76 0 0 1 308 148" fill="none" stroke="var(--accent-strong)" stroke-width="3" marker-end="url(#cg3d-cyc-arr)"/>
          <path d="M 278 184 A 76 76 0 0 1 182 172" fill="none" stroke="var(--sage)" stroke-width="3" marker-end="url(#cg3d-cyc-arr)"/>
          <path d="M 166 126 A 76 76 0 0 1 206 50" fill="none" stroke="var(--amber)" stroke-width="3" marker-end="url(#cg3d-cyc-arr)"/>

          <circle cx="240" cy="42" r="22" fill="var(--paper)" stroke="var(--accent-strong)" stroke-width="2.5"/>
          <text x="240" y="47" text-anchor="middle" fill="var(--accent-strong)" font-size="16" font-weight="800" font-family="JetBrains Mono, monospace">X</text>

          <circle cx="306" cy="162" r="22" fill="var(--paper)" stroke="var(--sage)" stroke-width="2.5"/>
          <text x="306" y="167" text-anchor="middle" fill="var(--sage)" font-size="16" font-weight="800" font-family="JetBrains Mono, monospace">Y</text>

          <circle cx="174" cy="162" r="22" fill="var(--paper)" stroke="var(--amber)" stroke-width="2.5"/>
          <text x="174" y="167" text-anchor="middle" fill="var(--amber)" font-size="16" font-weight="800" font-family="JetBrains Mono, monospace">Z</text>

          <text x="392" y="70" text-anchor="middle" fill="var(--accent-strong)" font-size="11.5" font-weight="700" font-family="JetBrains Mono, monospace">Rz (Roll): X → Y</text>
          <text x="392" y="118" text-anchor="middle" fill="var(--sage)" font-size="11.5" font-weight="700" font-family="JetBrains Mono, monospace">Rx (Pitch): Y → Z</text>
          <text x="88" y="96" text-anchor="middle" fill="var(--amber)" font-size="11.5" font-weight="800" font-family="JetBrains Mono, monospace">Ry (Yaw): Z → X</text>
          <text x="88" y="114" text-anchor="middle" fill="var(--muted)" font-size="10.5" font-family="JetBrains Mono, monospace">(+sin in Row 1!)</text>
        </svg>
      `;
    }
  };

  /* ==========================================================================
     5. Reusable Solver Output Renderer (Used in Both Lesson Lab & Mastery Tab)
     ========================================================================== */
  function renderSolverResultHtml(res, showInverse) {
    const dotCards = res.dotRows.map((d, i) => `
      <li>
        <span class="cg-micro-tag">${i + 1}</span>
        <div class="cg-micro-body">
          <span class="cg-math-pill" lang="en">${esc(d.expr)}</span>
          &nbsp;=&nbsp;
          <span class="cg-math-pill" lang="en">${esc(d.simplified)}</span>
        </div>
      </li>
    `).join('');

    const invSection = showInverse
      ? `
        <div class="cg-calm-block is-sage">
          <h3>التحقق بالمصفوفة العكسية (<span lang="en" dir="ltr">${esc(res.invTitle)}</span>)</h3>
          <p>لما نضرب النقطة الجديدة <span class="cg-math-pill" lang="en">P'(${fmtNum(res.pointOut[0])}, ${fmtNum(res.pointOut[1])}, ${fmtNum(res.pointOut[2])})</span> في <span class="cg-math-pill" lang="en">M⁻¹</span> لازم ترجع فوراً لنقطة البداية الأصلية <span class="cg-math-pill" lang="en">P(${fmtNum(res.pointBack[0])}, ${fmtNum(res.pointBack[1])}, ${fmtNum(res.pointBack[2])})</span>:</p>
          ${renderEquation4Html(res.inverse, res.pointOut, res.pointBack, res.invTitle, { outLabel: 'P', inLabel: "P'", variant: 'sage' })}
        </div>
      `
      : '';

    return `
      <div class="cg-calm-block is-copper">
        <h3>1) المعادلة والمصفوفة المستخدمة (<span lang="en" dir="ltr">${esc(res.title)}</span>)</h3>
        <div class="cg-formula-box" lang="en">${esc(res.formula)}</div>
        <p>${esc(res.note)}</p>
        ${renderEquation4Html(res.matrix, res.pointIn, res.pointOut, res.title)}
      </div>

      <div class="cg-lab-grid-2">
        <div class="cg-step-card">
          <div class="cg-step-card-top">
            <span class="cg-step-card-head">2) ضرب الصفوف في العمود خطوة بخطوة (Row × Column)</span>
            <span class="cg-step-outcome" lang="en">P' = (${fmtNum(res.pointOut[0])}, ${fmtNum(res.pointOut[1])}, ${fmtNum(res.pointOut[2])})</span>
          </div>
          <ul class="cg-micro-list">${dotCards}</ul>
        </div>

        <div class="cg-plot-card">
          <div class="cg-lab-card-head">
            <h4 class="cg-lab-card-title">3) التمثيل ثلاثي الأبعاد (Isometric 3D View)</h4>
            <div class="cg-plot-legend">
              <span><span class="cg-legend-dot" style="background:var(--accent)"></span>الأصلية P</span>
              <span><span class="cg-legend-dot" style="background:var(--sage)"></span>بعد التحويل P'</span>
            </div>
          </div>
          <div class="cg-svg-stage">${render3DProjectionSvg(res.pointIn, res.pointOut, res.axisHighlight)}</div>
        </div>
      </div>

      ${invSection}
    `;
  }

  /* ==========================================================================
     6. Export Global Engine + Register Lecture 9 Problem Lab Tab
     ========================================================================== */
  const ENGINE = {
    cleanNum,
    fmtNum,
    identity4,
    matMul4,
    matVec4,
    transpose4,
    T3,
    invT3,
    S3,
    invS3,
    fixedScale3,
    invFixedScale3,
    Rz,
    Rx,
    Ry,
    invRz,
    invRx,
    invRy,
    Hx,
    invHx,
    fixedRot3,
    invFixedRot3,
    compose3D,
    buildDotProductRows,
    solveOperation,
    renderMatrix4Html,
    renderSymbolicMatrix4Html,
    renderEquation4Html,
    render3DProjectionSvg,
    renderSolverResultHtml
  };

  root.CG_TRANSFORM_3D_ENGINE = ENGINE;

  root.CG_PROBLEM_LABS = root.CG_PROBLEM_LABS || {};

  root.CG_PROBLEM_LABS['9'] = {
    mount: function (container, helpers) {
      const refreshIcons = (helpers && helpers.refreshIcons) || function () {};
      const state = {
        subtab: 'solver',
        op: 'rx',
        x: 2,
        y: 3,
        z: 4,
        tx: 3,
        ty: 4,
        tz: -2,
        sx: 2,
        sy: 3,
        sz: 2,
        xf: 1,
        yf: 1,
        zf: 1,
        deg: 90,
        showInverse: true
      };

      function renderParamInputs() {
        if (state.op === 'translate') {
          return `
            <div class="cg-field"><label for="cg3d-tx">tx</label><input id="cg3d-tx" type="number" step="any" value="${state.tx}"></div>
            <div class="cg-field"><label for="cg3d-ty">ty</label><input id="cg3d-ty" type="number" step="any" value="${state.ty}"></div>
            <div class="cg-field"><label for="cg3d-tz">tz</label><input id="cg3d-tz" type="number" step="any" value="${state.tz}"></div>
          `;
        }
        if (state.op === 'scale') {
          return `
            <div class="cg-field"><label for="cg3d-sx">sx (&gt;0)</label><input id="cg3d-sx" type="number" step="any" value="${state.sx}"></div>
            <div class="cg-field"><label for="cg3d-sy">sy (&gt;0)</label><input id="cg3d-sy" type="number" step="any" value="${state.sy}"></div>
            <div class="cg-field"><label for="cg3d-sz">sz (&gt;0)</label><input id="cg3d-sz" type="number" step="any" value="${state.sz}"></div>
          `;
        }
        if (state.op === 'fixedScale') {
          return `
            <div class="cg-field"><label for="cg3d-xf">xf</label><input id="cg3d-xf" type="number" step="any" value="${state.xf}"></div>
            <div class="cg-field"><label for="cg3d-yf">yf</label><input id="cg3d-yf" type="number" step="any" value="${state.yf}"></div>
            <div class="cg-field"><label for="cg3d-zf">zf</label><input id="cg3d-zf" type="number" step="any" value="${state.zf}"></div>
            <div class="cg-field"><label for="cg3d-sx">sx</label><input id="cg3d-sx" type="number" step="any" value="${state.sx}"></div>
            <div class="cg-field"><label for="cg3d-sy">sy</label><input id="cg3d-sy" type="number" step="any" value="${state.sy}"></div>
            <div class="cg-field"><label for="cg3d-sz">sz</label><input id="cg3d-sz" type="number" step="any" value="${state.sz}"></div>
          `;
        }
        if (state.op === 'fixedRotZ' || state.op === 'fixedRotX' || state.op === 'fixedRotY') {
          return `
            <div class="cg-field"><label for="cg3d-xf">xf / tx</label><input id="cg3d-xf" type="number" step="any" value="${state.xf}"></div>
            <div class="cg-field"><label for="cg3d-yf">yf / ty</label><input id="cg3d-yf" type="number" step="any" value="${state.yf}"></div>
            <div class="cg-field"><label for="cg3d-zf">zf / tz</label><input id="cg3d-zf" type="number" step="any" value="${state.zf}"></div>
            <div class="cg-field"><label for="cg3d-deg">زاوية الدوران θ (°)</label><input id="cg3d-deg" type="number" step="any" value="${state.deg}"></div>
          `;
        }
        if (state.op === 'shearX') {
          return `
            <div class="cg-field"><label for="cg3d-deg">زاوية القص θ (° — مثل 45°)</label><input id="cg3d-deg" type="number" step="any" value="${state.deg}"></div>
          `;
        }
        if (state.op === 'composite') {
          return `
            <div class="cg-field"><label for="cg3d-tx">tx</label><input id="cg3d-tx" type="number" step="any" value="${state.tx}"></div>
            <div class="cg-field"><label for="cg3d-ty">ty</label><input id="cg3d-ty" type="number" step="any" value="${state.ty}"></div>
            <div class="cg-field"><label for="cg3d-tz">tz</label><input id="cg3d-tz" type="number" step="any" value="${state.tz}"></div>
            <div class="cg-field"><label for="cg3d-deg">زاوية Rz (°)</label><input id="cg3d-deg" type="number" step="any" value="${state.deg}"></div>
            <div class="cg-field"><label for="cg3d-sx">sx</label><input id="cg3d-sx" type="number" step="any" value="${state.sx}"></div>
            <div class="cg-field"><label for="cg3d-sy">sy</label><input id="cg3d-sy" type="number" step="any" value="${state.sy}"></div>
            <div class="cg-field"><label for="cg3d-sz">sz</label><input id="cg3d-sz" type="number" step="any" value="${state.sz}"></div>
          `;
        }
        return `
          <div class="cg-field"><label for="cg3d-deg">زاوية الدوران θ (بالدرجات CCW)</label><input id="cg3d-deg" type="number" step="any" value="${state.deg}"></div>
        `;
      }

      function renderQuickSolver() {
        const res = solveOperation(state.op, state, [state.x, state.y, state.z]);
        const ops = [
          ['translate', 'إزاحة 3D (T)'],
          ['scale', 'تحجيم 3D (S)'],
          ['fixedScale', 'تحجيم حول نقطة ثابتة'],
          ['rx', 'دوران X (Pitch)'],
          ['ry', 'دوران Y (Yaw)'],
          ['rz', 'دوران Z (Roll)'],
          ['shearX', 'قص X (3D Shear)'],
          ['fixedRotZ', 'دوران Z حول نقطة'],
          ['fixedRotX', 'دوران X حول نقطة'],
          ['fixedRotY', 'دوران Y حول نقطة'],
          ['composite', 'مركّب (T→Rz→S)']
        ];

        return `
          <div class="cg-lab-section">
            <div class="cg-solver-controls">
              <div class="cg-lab-card-head" style="padding-bottom:8px">
                <h3 class="cg-lab-card-title">الحاسبة السريعة لمصفوفات التحويل ثلاثي الأبعاد (4×4)</h3>
                <span class="cg-lab-pill" lang="en">Column Vector P' = M · P</span>
              </div>

              <div class="cg-preset-bar" role="group" aria-label="اختر نوع التحويل ثلاثي الأبعاد">
                ${ops.map(([id, label]) => `
                  <button type="button" class="cg-filter-pill ${state.op === id ? 'is-active' : ''}" data-3d-op="${id}">${esc(label)}</button>
                `).join('')}
              </div>

              <form id="cg-3d-quick-form" class="cg-solver-inputs" style="grid-template-columns:repeat(auto-fit,minmax(108px,1fr))">
                <div class="cg-field"><label for="cg3d-x">x</label><input id="cg3d-x" type="number" step="any" value="${state.x}"></div>
                <div class="cg-field"><label for="cg3d-y">y</label><input id="cg3d-y" type="number" step="any" value="${state.y}"></div>
                <div class="cg-field"><label for="cg3d-z">z</label><input id="cg3d-z" type="number" step="any" value="${state.z}"></div>
                ${renderParamInputs()}
                <button type="submit" class="cg-step-btn is-primary" style="min-height:42px;justify-content:center">
                  <i data-lucide="calculator" aria-hidden="true"></i>
                  <span>احسب 4×4</span>
                </button>
              </form>

              <div class="cg-preset-bar">
                <span class="cg-preset-label">أمثلة سريعة:</span>
                <button type="button" class="cg-preset-btn" data-3d-preset="rx">Rx(90°) على (2,3,4)</button>
                <button type="button" class="cg-preset-btn" data-3d-preset="ry">Ry(90°) على (1,2,3)</button>
                <button type="button" class="cg-preset-btn" data-3d-preset="shear">Hx(45°) قص (2,3,5)</button>
                <button type="button" class="cg-preset-btn" data-3d-preset="fixedRotZ">دوران Z حول (1,1,2)</button>
                <button type="button" class="cg-preset-btn" data-3d-preset="fixed">تحجيم ثابت (1,1,1)</button>
                <button type="button" class="cg-preset-btn" data-3d-preset="translate">إزاحة (3,4,-2)</button>
                <button type="button" class="cg-chip-toggle" id="cg-3d-inv-toggle" aria-pressed="${state.showInverse ? 'true' : 'false'}" style="margin-right:auto">
                  <i data-lucide="rotate-ccw" aria-hidden="true"></i>
                  <span>إظهار المصفوفة العكسية (M⁻¹)</span>
                </button>
              </div>
            </div>

            ${renderSolverResultHtml(res, state.showInverse)}
          </div>
        `;
      }

      function renderCheatSheet() {
        return `
          <div class="cg-lab-section">
            <div class="cg-lab-grid-2">
              <article class="cg-lab-card is-copper">
                <div class="cg-lab-card-head">
                  <h3 class="cg-lab-card-title">1. الإزاحة 3D (Translation)</h3>
                  <span class="cg-lab-pill" lang="en">Rigid-Body · T⁻¹ = T(-tx,-ty,-tz)</span>
                </div>
                ${renderSymbolicMatrix4Html([
                  ['1', '0', '0', 'tx'],
                  ['0', '1', '0', 'ty'],
                  ['0', '0', '1', 'tz'],
                  ['0', '0', '0', '1']
                ], 'T(tx, ty, tz)')}
              </article>

              <article class="cg-lab-card is-sage">
                <div class="cg-lab-card-head">
                  <h3 class="cg-lab-card-title">2. التحجيم 3D (Scaling)</h3>
                  <span class="cg-lab-pill is-sage" lang="en">S⁻¹ = S(1/sx, 1/sy, 1/sz)</span>
                </div>
                ${renderSymbolicMatrix4Html([
                  ['sx', '0', '0', '0'],
                  ['0', 'sy', '0', '0'],
                  ['0', '0', 'sz', '0'],
                  ['0', '0', '0', '1']
                ], 'S(sx, sy, sz)', { variant: 'sage' })}
              </article>
            </div>

            <div class="cg-lab-grid-2">
              <article class="cg-lab-card is-copper">
                <div class="cg-lab-card-head">
                  <h3 class="cg-lab-card-title">3. الدوران حول X — Pitch (x ثابت)</h3>
                  <span class="cg-lab-pill" lang="en">Y → Z · R3x⁻¹(θ) = R3x(-θ)</span>
                </div>
                ${renderSymbolicMatrix4Html([
                  ['1', '0', '0', '0'],
                  ['0', 'cos θ', '-sin θ', '0'],
                  ['0', 'sin θ', 'cos θ', '0'],
                  ['0', '0', '0', '1']
                ], 'R3x(θ) — Pitch')}
              </article>

              <article class="cg-lab-card is-amber">
                <div class="cg-lab-card-head">
                  <h3 class="cg-lab-card-title">4. الدوران حول Y — Yaw (y ثابت — انتبه للإشارة!)</h3>
                  <span class="cg-lab-pill is-amber" lang="en">Z → X · +sin Row 1, -sin Row 3</span>
                </div>
                ${renderSymbolicMatrix4Html([
                  ['cos θ', '0', '+sin θ', '0'],
                  ['0', '1', '0', '0'],
                  ['-sin θ', '0', 'cos θ', '0'],
                  ['0', '0', '0', '1']
                ], 'R3y(θ) — Yaw', { variant: 'amber' })}
              </article>
            </div>

            <div class="cg-lab-grid-2">
              <article class="cg-lab-card is-sage">
                <div class="cg-lab-card-head">
                  <h3 class="cg-lab-card-title">5. الدوران حول Z — Roll (z ثابت)</h3>
                  <span class="cg-lab-pill is-sage" lang="en">X → Y · Same as 2D Rotation</span>
                </div>
                ${renderSymbolicMatrix4Html([
                  ['cos θ', '-sin θ', '0', '0'],
                  ['sin θ', 'cos θ', '0', '0'],
                  ['0', '0', '1', '0'],
                  ['0', '0', '0', '1']
                ], 'R3z(θ) — Roll', { variant: 'sage' })}
              </article>

              <article class="cg-lab-card is-copper">
                <div class="cg-lab-card-head">
                  <h3 class="cg-lab-card-title">6. التحجيم حول نقطة ثابتة (xf, yf, zf)</h3>
                  <span class="cg-lab-pill" lang="en">T(f) · S(s) · T(-f)</span>
                </div>
                ${renderSymbolicMatrix4Html([
                  ['sx', '0', '0', 'xf(1-sx)'],
                  ['0', 'sy', '0', 'yf(1-sy)'],
                  ['0', '0', 'sz', 'zf(1-sz)'],
                  ['0', '0', '0', '1']
                ], 'Fixed-Point 3D Scaling')}
              </article>
            </div>

            <div class="cg-lab-grid-2">
              <article class="cg-lab-card is-amber">
                <div class="cg-lab-card-head">
                  <h3 class="cg-lab-card-title">7. القص 3D في اتجاه X (3D x-Shear)</h3>
                  <span class="cg-lab-pill is-amber" lang="en">y, z Fixed · Hx⁻¹(θ) = Hx(-θ)</span>
                </div>
                ${renderSymbolicMatrix4Html([
                  ['1', 'cot θ', '0', '0'],
                  ['0', '1', '0', '0'],
                  ['0', '0', '1', '0'],
                  ['0', '0', '0', '1']
                ], 'Hx(θ) — 3D x-Shear', { variant: 'amber' })}
              </article>

              <article class="cg-lab-card is-copper">
                <div class="cg-lab-card-head">
                  <h3 class="cg-lab-card-title">8. دوران Z حول نقطة عامة (tx, ty, tz)</h3>
                  <span class="cg-lab-pill" lang="en">T(t) · R3z(θ) · T(-t)</span>
                </div>
                ${renderSymbolicMatrix4Html([
                  ['cos θ', '-sin θ', '0', 'tx-tx·c+ty·s'],
                  ['sin θ', 'cos θ', '0', 'ty-tx·s-ty·c'],
                  ['0', '0', '1', '0'],
                  ['0', '0', '0', '1']
                ], 'Fixed-Point Z-Rotation')}
              </article>
            </div>
          </div>
        `;
      }

      function render() {
        const bodyHtml = state.subtab === 'solver' ? renderQuickSolver() : renderCheatSheet();
        container.innerHTML = `
          <header class="cg-lab-header">
            <div class="cg-lab-header-top">
              <div>
                <h2 class="cg-lab-title">ورشة مسائل التحويلات ثلاثية الأبعاد — 3D Transformations Lab</h2>
                <p class="cg-lab-sub">حاسبة مصفوفات 4×4 التفاعلية بالرسم الأيزومتري ثلاثي الأبعاد (شاملة دوران X/Y/Z، القص 3D Shear، والدوران والتحجيم حول نقطة ثابتة) + ملخص قوانين المحاضرتين 9 و 10.</p>
              </div>
              <a href="transform-3d-mastery.html" class="cg-step-btn is-primary">
                <i data-lucide="book-open" aria-hidden="true"></i>
                <span>افتح دليل الإتقان الكامل (8 مسائل + 20 سؤالاً)</span>
              </a>
            </div>
            <div class="cg-lab-subtabs" role="tablist" aria-label="أقسام ورشة مسائل 3D">
              <button type="button" role="tab" class="cg-lab-tab-btn ${state.subtab === 'solver' ? 'is-active' : ''}" data-3d-tab="solver" aria-selected="${state.subtab === 'solver'}">
                <i data-lucide="calculator" aria-hidden="true"></i>
                <span>حاسبة مصفوفات 4×4</span>
              </button>
              <button type="button" role="tab" class="cg-lab-tab-btn ${state.subtab === 'cheatsheet' ? 'is-active' : ''}" data-3d-tab="cheatsheet" aria-selected="${state.subtab === 'cheatsheet'}">
                <i data-lucide="grid-3x3" aria-hidden="true"></i>
                <span>ملخص مصفوفات 4×4</span>
              </button>
            </div>
          </header>
          ${bodyHtml}
        `;
        refreshIcons(container);
      }

      if (!container.dataset.transform3dLabBound) {
        container.dataset.transform3dLabBound = '1';

        container.addEventListener('click', event => {
          const tabBtn = event.target.closest('[data-3d-tab]');
          if (tabBtn) {
            state.subtab = tabBtn.dataset['3dTab'];
            render();
            return;
          }

          const opBtn = event.target.closest('[data-3d-op]');
          if (opBtn) {
            state.op = opBtn.dataset['3dOp'];
            render();
            return;
          }

          const presetBtn = event.target.closest('[data-3d-preset]');
          if (presetBtn) {
            const p = presetBtn.dataset['3dPreset'];
            if (p === 'rx') {
              Object.assign(state, { op: 'rx', x: 2, y: 3, z: 4, deg: 90 });
            } else if (p === 'ry') {
              Object.assign(state, { op: 'ry', x: 1, y: 2, z: 3, deg: 90 });
            } else if (p === 'shear') {
              Object.assign(state, { op: 'shearX', x: 2, y: 3, z: 5, deg: 45 });
            } else if (p === 'fixedRotZ') {
              Object.assign(state, { op: 'fixedRotZ', x: 3, y: 1, z: 5, xf: 1, yf: 1, zf: 2, deg: 90 });
            } else if (p === 'fixed') {
              Object.assign(state, { op: 'fixedScale', x: 3, y: 2, z: 4, xf: 1, yf: 1, zf: 1, sx: 2, sy: 3, sz: 2 });
            } else if (p === 'translate') {
              Object.assign(state, { op: 'translate', x: 2, y: -1, z: 5, tx: 3, ty: 4, tz: -2 });
            }
            render();
            return;
          }

          if (event.target.closest('#cg-3d-inv-toggle')) {
            state.showInverse = !state.showInverse;
            render();
          }
        });

        container.addEventListener('submit', event => {
          if (event.target && event.target.id === 'cg-3d-quick-form') {
            event.preventDefault();
            const read = (id, def) => {
              const el = container.querySelector('#' + id);
              return el ? Number(el.value) : def;
            };
            state.x = read('cg3d-x', state.x);
            state.y = read('cg3d-y', state.y);
            state.z = read('cg3d-z', state.z);
            state.tx = read('cg3d-tx', state.tx);
            state.ty = read('cg3d-ty', state.ty);
            state.tz = read('cg3d-tz', state.tz);
            state.sx = read('cg3d-sx', state.sx);
            state.sy = read('cg3d-sy', state.sy);
            state.sz = read('cg3d-sz', state.sz);
            state.xf = read('cg3d-xf', state.xf);
            state.yf = read('cg3d-yf', state.yf);
            state.zf = read('cg3d-zf', state.zf);
            state.deg = read('cg3d-deg', state.deg);
            render();
          }
        });
      }

      render();
    }
  };

  root.CG_PROBLEM_LABS['10'] = root.CG_PROBLEM_LABS['9'];
})(typeof window !== 'undefined' ? window : globalThis);
