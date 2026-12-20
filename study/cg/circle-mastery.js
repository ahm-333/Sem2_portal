/* Calm, Exhaustive, Side-by-Side Exam Mastery Guide for Midpoint Circle Algorithm (CS222 · Ch3 Part 2) */
(function () {
  'use strict';

  const FONT_KEY = 'sem2_cg_slide_font_scale';
  const PROG_KEY = 'sem2_cg_circle_mastery_v1';

  const storage = (window.PortalStorage && typeof window.PortalStorage.getItem === 'function')
    ? window.PortalStorage
    : {
        getItem(k) { try { return localStorage.getItem(k); } catch (_) { return null; } },
        setItem(k, v) { try { localStorage.setItem(k, String(v)); } catch (_) {} }
      };

  function esc(val) {
    return String(val ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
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

  function loadProgress() {
    try {
      const raw = storage.getItem(PROG_KEY);
      const parsed = raw ? JSON.parse(raw) : null;
      return {
        laws: Array.isArray(parsed && parsed.laws) ? parsed.laws : [0],
        questions: Array.isArray(parsed && parsed.questions) ? parsed.questions : []
      };
    } catch (_) {
      return { laws: [0], questions: [] };
    }
  }

  function saveProgress(prog) {
    try {
      storage.setItem(PROG_KEY, JSON.stringify(prog));
    } catch (_) {
      // Ignore storage quota errors
    }
  }

  /* ==========================================================================
     1. Exact Midpoint Circle Algorithm Engine
     ========================================================================== */
  function solveMidpointCircle(rIn, xcIn, ycIn) {
    const r = Math.max(2, Math.min(20, Math.round(Number(rIn) || 10)));
    const xc = Math.max(-99, Math.min(99, Math.round(Number(xcIn) || 0)));
    const yc = Math.max(-99, Math.min(99, Math.round(Number(ycIn) || 0)));

    let x = 0;
    let y = r;
    let twoX = 0;
    let twoY = 2 * r;
    const p0 = 1 - r;
    let p = p0;

    const steps = [];
    let k = 0;
    while (x < y) {
      const pBefore = p;
      const isNeg = pBefore < 0;
      const xPrev = x;
      const yPrev = y;
      const twoXPrev = twoX;
      const twoYPrev = twoY;

      x += 1;
      twoX += 2;
      let pNext;
      let formula;
      if (isNeg) {
        pNext = pBefore + twoX + 1;
        formula = `${pBefore} + ${twoX} + 1 = ${pNext}`;
      } else {
        y -= 1;
        twoY -= 2;
        pNext = pBefore + twoX + 1 - twoY;
        formula = `${pBefore} + ${twoX} + 1 - ${twoY} = ${pNext}`;
      }

      steps.push({
        k,
        pBefore,
        isNeg,
        xPrev,
        yPrev,
        twoXPrev,
        twoYPrev,
        x,
        y,
        twoX,
        twoY,
        pNext,
        formula,
        shifted: [x + xc, y + yc]
      });

      p = pNext;
      k += 1;
    }

    return {
      r,
      xc,
      yc,
      p0,
      startPoint: { x: 0, y: r, twoX: 0, twoY: 2 * r, shifted: [xc, r + yc] },
      steps
    };
  }

  /* ==========================================================================
     2. Interactive SVG Pixel Grid (Q1 with Octant Reflection OR Full 8-Way Circle)
     ========================================================================== */
  function renderCircleSvg(sol, opts) {
    const o = opts || {};
    const r = sol.r;
    const fullSym = Boolean(o.fullSymmetry);
    const visCount = o.visibleCount == null ? sol.steps.length : o.visibleCount;
    const activeIdx = o.activeIdx;

    const octantPts = [[0, r], ...sol.steps.slice(0, visCount).map(s => [s.x, s.y])];

    if (!fullSym) {
      const cols = r + 2;
      const rows = r + 2;
      const cell = Math.max(20, Math.min(36, Math.floor(420 / cols)));
      const padL = 42;
      const padR = 24;
      const padT = 22;
      const padB = 40;
      const w = padL + cols * cell + padR;
      const h = padT + rows * cell + padB;

      const toX = gx => padL + (gx + 0.5) * cell;
      const toY = gy => padT + (rows - 1 - gy + 0.5) * cell;

      let grid = '';
      for (let gx = 0; gx <= cols; gx++) {
        const lx = padL + gx * cell;
        grid += `<line x1="${lx}" y1="${padT}" x2="${lx}" y2="${padT + rows * cell}" stroke="var(--line)" stroke-width="1"/>`;
        if (gx < cols) {
          grid += `<text x="${lx + cell / 2}" y="${padT + rows * cell + 18}" text-anchor="middle" fill="var(--muted)" font-size="11" font-family="JetBrains Mono, monospace">${gx}</text>`;
        }
      }
      for (let gy = 0; gy <= rows; gy++) {
        const ly = padT + gy * cell;
        const valY = rows - 1 - gy;
        grid += `<line x1="${padL}" y1="${ly}" x2="${padL + cols * cell}" y2="${ly}" stroke="var(--line)" stroke-width="1"/>`;
        if (valY >= 0 && gy < rows) {
          grid += `<text x="${padL - 10}" y="${ly + cell / 2 + 4}" text-anchor="end" fill="var(--muted)" font-size="11" font-family="JetBrains Mono, monospace">${valY}</text>`;
        }
      }

      const curvePts = [];
      for (let i = 0; i <= 60; i++) {
        const th = (Math.PI / 2) * (1 - i / 60);
        curvePts.push(`${toX(r * Math.cos(th)).toFixed(1)},${toY(r * Math.sin(th)).toFixed(1)}`);
      }

      const reflSvg = octantPts
        .filter(([px, py]) => px !== py)
        .map(([px, py]) => {
          const rx = padL + py * cell + 3;
          const ry = padT + (rows - 1 - px) * cell + 3;
          const s = cell - 6;
          return `<rect x="${rx}" y="${ry}" width="${s}" height="${s}" rx="5" fill="var(--sage-soft)" stroke="var(--sage)" stroke-width="1.5"/>`;
        }).join('');

      const compSvg = octantPts.map(([px, py], idx) => {
        const bx = padL + px * cell + 3;
        const by = padT + (rows - 1 - py) * cell + 3;
        const s = cell - 6;
        const isActive = activeIdx != null && idx === activeIdx;
        const ring = isActive
          ? `<rect class="cg-active-pixel-ring" x="${bx - 2}" y="${by - 2}" width="${s + 4}" height="${s + 4}" rx="7" fill="none" stroke="var(--amber)" stroke-width="2.8"/>`
          : '';
        return `
          ${ring}
          <rect x="${bx}" y="${by}" width="${s}" height="${s}" rx="5" fill="var(--accent)" fill-opacity="${isActive ? '1' : '0.86'}"/>
          <circle cx="${toX(px)}" cy="${toY(py)}" r="3" fill="var(--paper)"/>
        `;
      }).join('');

      return `
        <svg viewBox="0 0 ${w} ${h}" direction="ltr" role="img" aria-label="شبكة بكسلات الدائرة r=${r}">
          ${grid}
          <line x1="${toX(0)}" y1="${toY(0)}" x2="${toX(r * 0.86)}" y2="${toY(r * 0.86)}" stroke="var(--amber)" stroke-width="1.8" stroke-dasharray="5 4"/>
          <text x="${toX(r * 0.86) + 4}" y="${toY(r * 0.86) - 4}" fill="var(--amber)" font-size="11" font-weight="700" font-family="JetBrains Mono, monospace">y = x (45°)</text>
          ${reflSvg}
          ${compSvg}
          <polyline points="${curvePts.join(' ')}" fill="none" stroke="var(--ink)" stroke-width="2" stroke-opacity="0.7" stroke-dasharray="3 3"/>
        </svg>
      `;
    }

    // Full 8-Way Symmetry Circle Plot
    const span = r + 2;
    const w = 440;
    const h = 400;
    const scale = Math.min((w - 70) / (2 * span), (h - 70) / (2 * span));
    const cx0 = w / 2;
    const cy0 = h / 2;
    const toX = gx => cx0 + gx * scale;
    const toY = gy => cy0 - gy * scale;
    const rad = Math.max(3.8, Math.min(7, scale * 0.34));

    const ptsSvg = octantPts.map(([px, py]) => {
      const octs = [
        [px, py, 'var(--accent)', 1],
        [py, px, 'var(--sage)', 0.72],
        [-px, py, 'var(--sage)', 0.55],
        [-py, px, 'var(--sage)', 0.55],
        [-px, -py, 'var(--sage)', 0.55],
        [-py, -px, 'var(--sage)', 0.55],
        [px, -py, 'var(--sage)', 0.55],
        [py, -px, 'var(--sage)', 0.55]
      ];
      return octs.map(([qx, qy, fill, op]) =>
        `<circle cx="${toX(qx).toFixed(1)}" cy="${toY(qy).toFixed(1)}" r="${rad.toFixed(1)}" fill="${fill}" fill-opacity="${op}"/>`
      ).join('');
    }).join('');

    return `
      <svg viewBox="0 0 ${w} ${h}" direction="ltr" role="img" aria-label="الدائرة الكاملة بالتماثل الثماني r=${r}">
        <line x1="24" y1="${cy0}" x2="${w - 24}" y2="${cy0}" stroke="var(--line-strong)" stroke-width="1.4"/>
        <line x1="${cx0}" y1="20" x2="${cx0}" y2="${h - 20}" stroke="var(--line-strong)" stroke-width="1.4"/>
        <line x1="${toX(-r)}" y1="${toY(-r)}" x2="${toX(r)}" y2="${toY(r)}" stroke="var(--line)" stroke-dasharray="4 4"/>
        <line x1="${toX(-r)}" y1="${toY(r)}" x2="${toX(r)}" y2="${toY(-r)}" stroke="var(--line)" stroke-dasharray="4 4"/>
        <circle cx="${cx0}" cy="${cy0}" r="${(r * scale).toFixed(1)}" fill="none" stroke="var(--ink)" stroke-opacity="0.35" stroke-width="1.6" stroke-dasharray="4 4"/>
        ${ptsSvg}
        <circle cx="${cx0}" cy="${cy0}" r="4.5" fill="var(--amber)"/>
        <text x="${cx0 + 8}" y="${cy0 - 8}" fill="var(--amber)" font-size="11" font-weight="700" font-family="JetBrains Mono, monospace">(${sol.xc}, ${sol.yc})</text>
      </svg>
    `;
  }

  /* ==========================================================================
     3. Reusable Exhaustive Side-by-Side Solution Sheet (Steps Right <-> Sticky Table Left)
     ========================================================================== */
  function renderCircleSolution(sol, opts) {
    const o = opts || {};
    const hasShift = sol.xc !== 0 || sol.yc !== 0;

    const stepCards = sol.steps.map(st => {
      const stopNow = st.x >= st.y;
      return `
        <div class="cg-step-card ${st.isNeg ? 'is-sage' : ''}" data-sync-region="circle" data-sync-k="${st.k}">
          <div class="cg-step-card-top">
            <span class="cg-step-card-head">الصف k = ${st.k} — واقفين عند <span class="cg-math-pill" lang="en">(${st.xPrev}, ${st.yPrev})</span> ومعانا <span class="cg-math-pill" lang="en">p_${st.k} = ${st.pBefore}</span></span>
            <span class="cg-step-outcome" lang="en">Pixel: (${st.x}, ${st.y})${hasShift ? ` → Screen (${st.shifted[0]}, ${st.shifted[1]})` : ''}</span>
          </div>
          <ul class="cg-micro-list">
            <li>
              <span class="cg-micro-tag">أ</span>
              <div class="cg-micro-body"><strong>فحص الإشارة وتحديد البكسل الجديد:</strong> لأن <span class="cg-math-pill" lang="en">p_${st.k} = ${st.pBefore}</span> رقم ${st.isNeg ? `<strong>سالب (&lt; 0)</strong> ← بنزود x بـ 1 فتبقى <span class="cg-math-pill" lang="en">${st.xPrev}+1 = ${st.x}</span> و y تفضل <strong>ثابتة ${st.y}</strong>` : `<strong>موجب أو صفر (≥ 0)</strong> ← بنزود x بـ 1 فتبقى <span class="cg-math-pill" lang="en">${st.xPrev}+1 = ${st.x}</span> وننقص y بـ 1 فتبقى <span class="cg-math-pill" lang="en">${st.yPrev}-1 = ${st.y}</span>`} ← البكسل الجديد <span class="cg-math-pill" lang="en">(${st.x}, ${st.y})</span>${hasShift ? ` (على الشاشة: <span class="cg-math-pill" lang="en">(${st.shifted[0]}, ${st.shifted[1]})</span>)` : ''}.</div>
            </li>
            <li>
              <span class="cg-micro-tag">ب</span>
              <div class="cg-micro-body"><strong>تحديث عمودي 2x و 2y من الصف السابق:</strong> <span class="cg-math-pill" lang="en">2x = ${st.twoXPrev} + 2 = ${st.twoX}</span>. أما <span class="cg-math-pill" lang="en">2y</span> ${st.isNeg ? `فثابت <span class="cg-math-pill" lang="en">${st.twoY}</span> لأن y ماتغيرتش` : `فينقص 2: <span class="cg-math-pill" lang="en">${st.twoYPrev} - 2 = ${st.twoY}</span>`}.</div>
            </li>
            <li>
              <span class="cg-micro-tag">ج</span>
              <div class="cg-micro-body"><strong>حساب معامل القرار التالي (<span class="cg-math-pill" lang="en">p_${st.k + 1}</span>):</strong> نستخدم القانون ${st.isNeg ? '<span class="cg-math-pill" lang="en">p + 2x_new + 1</span>' : '<span class="cg-math-pill" lang="en">p + 2x_new + 1 - 2y_new</span>'} ← بالتعويض: <span class="cg-math-pill" lang="en">p_${st.k + 1} = ${st.formula}</span>.</div>
            </li>
            <li>
              <span class="cg-micro-tag">د</span>
              <div class="cg-micro-body"><strong>فحص شرط التوقف (<span class="cg-math-pill" lang="en">x ≥ y</span>):</strong> نقارن <span class="cg-math-pill" lang="en">${st.x}</span> بـ <span class="cg-math-pill" lang="en">${st.y}</span> ← ${stopNow ? `نعم! <span class="cg-math-pill" lang="en">${st.x} ≥ ${st.y}</span> 🏁 <strong>تقف الخوارزمية فوراً!</strong> كده الثُمن الأول اكتمل بنجاح!` : `لأ، لسه <span class="cg-math-pill" lang="en">${st.x} &lt; ${st.y}</span> ✅ نكمل وندخل على k = ${st.k + 1}.`}</div>
            </li>
          </ul>
        </div>
      `;
    }).join('');

    const tableRows = sol.steps.map(st => `
      <tr data-sync-row-region="circle" data-sync-row-k="${st.k}">
        <td>${st.k}</td>
        <td class="${st.isNeg ? 'is-neg' : 'is-pos'}">${st.pBefore}</td>
        <td class="is-pixel">(${st.x}, ${st.y})</td>
        <td>${st.twoX}</td>
        <td>${st.twoY}</td>
        ${hasShift ? `<td class="is-pixel">(${st.shifted[0]}, ${st.shifted[1]})</td>` : ''}
      </tr>
    `).join('');

    return `
      <div class="cg-calm-block is-copper">
        <h3>المرحلة 1: تجهيز نقطة البداية والأعمدة الأولية ومعامل القرار p0</h3>
        <div class="cg-const-grid">
          <div class="cg-const-chip"><span lang="en">(x0, y0) = (0, r)</span><strong>(0, ${sol.r})</strong></div>
          <div class="cg-const-chip"><span lang="en">p0 = 1 - r</span><strong>${sol.p0}</strong></div>
          <div class="cg-const-chip"><span lang="en">2·x0</span><strong>0</strong></div>
          <div class="cg-const-chip"><span lang="en">2·y0 = 2r</span><strong>${2 * sol.r}</strong></div>
        </div>
        <ul class="cg-micro-list">
          <li><span class="cg-micro-tag">1</span><div class="cg-micro-body"><strong>أول بكسل مرسوم عند الأصل:</strong> دايماً القمة <span class="cg-math-pill" lang="en">(0, ${sol.r})</span>${hasShift ? ` (وعلى الشاشة بعد جمع المركز: <span class="cg-math-pill" lang="en">(${sol.xc}, ${sol.r + sol.yc})</span>)` : ''}.</div></li>
          <li><span class="cg-micro-tag">2</span><div class="cg-micro-body"><strong>حساب p0:</strong> <span class="cg-math-pill" lang="en">p0 = 1 - r = 1 - ${sol.r} = ${sol.p0}</span> (وإن كان بالكسور: <span class="cg-math-pill" lang="en">5/4 - ${sol.r} = ${(1.25 - sol.r).toFixed(2)} ≈ ${sol.p0}</span>).</div></li>
        </ul>
      </div>

      <!-- Sticky Split: Steps on Right <-> Fixed Exam Table on Left -->
      <section class="cg-table-split" aria-label="خطوات وجدول خوارزمية الدائرة">
        <div class="cg-split-steps">${stepCards}</div>
        <aside class="cg-split-table-sticky">
          <div class="cg-split-table-card">
            <div class="cg-split-table-head">
              <h4>جدول Midpoint Circle (ثابت على الشمال)</h4>
              <span class="cg-lab-pill" lang="en">${sol.steps.length} rows</span>
            </div>
            <p class="cg-split-hint">مرّر الماوس على أي خطوة على اليمين هينوّرلك صفها فوراً في الجدول هنا!</p>
            <div class="cg-trace-table-wrap">
              <table class="cg-trace-table">
                <thead>
                  <tr>
                    <th>k</th>
                    <th>p_k</th>
                    <th>(x, y)</th>
                    <th>2x</th>
                    <th>2y</th>
                    ${hasShift ? `<th>(+${sol.xc},+${sol.yc})</th>` : ''}
                  </tr>
                </thead>
                <tbody>${tableRows}</tbody>
              </table>
            </div>
          </div>
        </aside>
      </section>

      ${o.includePlot ? `
        <div class="cg-plot-card">
          <div class="cg-lab-card-head">
            <h4 class="cg-lab-card-title">الرسم البصري لبكسلات الدائرة (r = ${sol.r})</h4>
            <div class="cg-plot-legend">
              <span><span class="cg-legend-dot" style="background:var(--accent)"></span>الثُمن المحسوب (x = 0 → x ≥ y)</span>
              <span><span class="cg-legend-dot" style="background:var(--sage)"></span>البكسلات المتماثلة بالتبديل</span>
              <span><span class="cg-legend-dot" style="background:var(--amber)"></span>خط التماثل y = x (45°)</span>
            </div>
          </div>
          <div class="cg-svg-stage">${renderCircleSvg(sol, { fullSymmetry: Boolean(o.fullSymmetry) })}</div>
        </div>
      ` : ''}
    `;
  }

  /* ==========================================================================
     4. 5 Calm Law Lessons ("افهم قوانين الدائرة خطوة بخطوة")
     ========================================================================== */
  const LAW_LESSONS = [
    {
      id: 'idea',
      short: 'فكرة الثُمن والـ 8-Way',
      kicker: 'الخطوة 1 من 5 — ابدأ من الصفر',
      title: 'ليه بنحسب ثُمن واحد بس من الدائرة (1/8) ونوفر 8 أضعاف المجهود؟',
      lead: 'الدائرة أجمل شكل في الجرافيكس لأنها متماثلة حول X و Y وحول خط 45° (y = x) — يعني كل نقطة بتطلع 8 نقط مرة واحدة!',
      zaitona: 'الزيتونة في جملة واحدة: الدائرة 8-Way Symmetry (عكس الـ Ellipse اللي 4-Way)، وبنحسب فقط من القمة (0, r) لحد خط 45° (x ≥ y)!',
      render: function () {
        return `
          <div class="cg-calm-block is-copper">
            <h3>1) الثُمن الأول اللي بنشتغل فيه:</h3>
            <ul class="cg-point-steps">
              <li>نبدأ من أعلى نقطة عند الأصل: <span class="cg-math-pill" lang="en">(x0, y0) = (0, r)</span>.</li>
              <li>نمشي خطوة ثابتة <span class="cg-math-pill" lang="en">x + 1</span> كل صف لحد ما نوصل لخط <span class="cg-math-pill" lang="en">45°</span> (أول ما <span class="cg-math-pill" lang="en">x ≥ y</span> نوقف فوراً!).</li>
            </ul>
          </div>
          <div class="cg-calm-block is-sage">
            <h3>2) التمن نقط المتماثلة (8-Way Symmetry):</h3>
            <ul class="cg-point-steps">
              <li>أربع نقط بنفس الترتيب: <span class="cg-math-pill" lang="en">(xc ± x, yc ± y)</span>.</li>
              <li>وأربع نقط بتبديل x و y: <span class="cg-math-pill" lang="en">(xc ± y, yc ± x)</span>.</li>
            </ul>
          </div>
        `;
      }
    },
    {
      id: 'init',
      short: 'البداية وقانون p0',
      kicker: 'الخطوة 2 من 5 — أول سطرين في ورقة الإجابة',
      title: 'أسهل بداية في المنهج كله: (0, r) و p0 = 1 - r',
      lead: 'مسألة الدائرة أسرع وأسهل بكتير من الـ Ellipse لأن معادلة p0 من رقمين بس!',
      zaitona: 'الزيتونة في جملة واحدة: احفظ إن بالكسر p0 = 5/4 - r، وللأعداد الصحيحة في الجدول p0 = 1 - r، وابدأ بـ 2x0 = 0 و 2y0 = 2r!',
      render: function () {
        return `
          <div class="cg-calm-block is-amber">
            <h3>1) قانون معامل القرار الابتدائي p0:</h3>
            <div class="cg-formula-box" lang="en">p0 = 5/4 - r   ⟹   For integer r:  p0 = 1 - r</div>
          </div>
          <div class="cg-calm-block is-copper">
            <h3>2) تجهيز البداية لمثال المحاضرة (وميدتيرم 2025: r = 10):</h3>
            <div class="cg-const-grid">
              <div class="cg-const-chip"><span lang="en">(x0, y0)</span><strong>(0, 10)</strong></div>
              <div class="cg-const-chip"><span lang="en">p0 = 1 - 10</span><strong>-9</strong></div>
              <div class="cg-const-chip"><span lang="en">2x0</span><strong>0</strong></div>
              <div class="cg-const-chip"><span lang="en">2y0 = 2(10)</span><strong>20</strong></div>
            </div>
          </div>
        `;
      }
    },
    {
      id: 'table',
      short: 'قواعد الجدول (p < 0 vs ≥ 0)',
      kicker: 'الخطوة 3 من 5 — قلب الجدول',
      title: 'قواعد ملء جدول Midpoint Circle بالتفصيل الممل',
      lead: 'في كل صف x بتزيد 1 (فـ 2x تزيد 2)، وبنبص على إشارة p_k عشان نقرر y هتثبت ولا هتنقص 1!',
      zaitona: 'الزيتونة في جملة واحدة: دايماً في الدائرة بنجمع (+ 2x_new + 1)، ولو p ≥ 0 بس بننقص y بـ 1 ونطرح كمان (- 2y_new)!',
      render: function () {
        return `
          <div class="cg-calm-block is-sage">
            <h3>1) لو p_k طلع سالب (&lt; 0):</h3>
            <ul class="cg-point-steps">
              <li>البكسل الجاي: <span class="cg-math-pill" lang="en">(x + 1, y)</span> — يعني <strong>y ثابتة</strong>!</li>
              <li>الأعمدة: <span class="cg-math-pill" lang="en">2x</span> تزيد 2، و <span class="cg-math-pill" lang="en">2y</span> تفضل ثابتة.</li>
              <li>حساب التالي: <span class="cg-math-pill" lang="en">p_(k+1) = p_k + 2x_new + 1</span>.</li>
            </ul>
          </div>
          <div class="cg-calm-block is-copper">
            <h3>2) لو p_k طلع موجب أو صفر (≥ 0):</h3>
            <ul class="cg-point-steps">
              <li>البكسل الجاي: <span class="cg-math-pill" lang="en">(x + 1, y - 1)</span> — يعني <strong>y تنقص 1</strong>!</li>
              <li>الأعمدة: <span class="cg-math-pill" lang="en">2x</span> تزيد 2، و <span class="cg-math-pill" lang="en">2y</span> تنقص 2.</li>
              <li>حساب التالي: <span class="cg-math-pill" lang="en">p_(k+1) = p_k + 2x_new + 1 - 2y_new</span>.</li>
            </ul>
          </div>
          <div class="cg-calm-block is-amber">
            <h3>3) شرط التوقف:</h3>
            <p>أول ما تلاقي <span class="cg-math-pill" lang="en">x ≥ y</span> (زي <span class="cg-math-pill" lang="en">(7, 7)</span> في مثال r=10) ← <strong>قف فوراً!</strong></p>
          </div>
        `;
      }
    },
    {
      id: 'shift',
      short: 'المركز المتشفت والـ 8 نقط',
      kicker: 'الخطوة 4 من 5 — لو المركز مش (0, 0)',
      title: 'إزاي تحل دايرة مركزها متشفت (xc, yc) وتطلع الـ 8 نقط؟',
      lead: 'نفس القاعدة الذهبية للـ Ellipse: إوعى تدخل المركز في p_k أو 2x أو 2y!',
      zaitona: 'الزيتونة في جملة واحدة: حل عند (0, 0) الأول، وزود عمود Screen (x + xc, y + yc) — وانتبه للنقط اللي على المحاور أو على x = y بتدي 4 نقط بس مش 8!',
      render: function () {
        return `
          <div class="cg-calm-block is-copper">
            <h3>1) المركز المتشفت (xc, yc):</h3>
            <p>لو المركز مثلاً <span class="cg-math-pill" lang="en">(50, 40)</span> ونصف القطر <span class="cg-math-pill" lang="en">r = 8</span>، احسب الجدول كله عند الأصل <span class="cg-math-pill" lang="en">(0, 0)</span>، وفي آخر عمود اجمع <span class="cg-math-pill" lang="en">(+50, +40)</span> على كل بكسل!</p>
          </div>
          <div class="cg-calm-block is-sage">
            <h3>2) فخ عدد النقط المتماثلة في الامتحان:</h3>
            <ul class="cg-point-steps">
              <li>نقطة عادية (<span class="cg-math-pill" lang="en">x ≠ 0</span> و <span class="cg-math-pill" lang="en">x ≠ y</span>) زي <span class="cg-math-pill" lang="en">(2, 10)</span> ← بتطلع <strong>8 نقط مختلفة</strong>!</li>
              <li>نقطة على محور زي <span class="cg-math-pill" lang="en">(0, 10)</span> أو على خط 45° زي <span class="cg-math-pill" lang="en">(7, 7)</span> ← بتطلع <strong>4 نقط مختلفة فقط</strong> لأن التبديل بيكرر نفس النقطة!</li>
            </ul>
          </div>
        `;
      }
    },
    {
      id: 'traps',
      short: 'أفخاخ وغلطات السلايدات',
      kicker: 'الخطوة 5 من 5 — أسرار الدرجة النهائية',
      title: 'أشهر أفخاخ الدائرة + تنبيه غلطتين في سلايدات الدكتور',
      lead: 'راجع الـ 3 نقط دول في 30 ثانية قبل ما تدخل على المسائل.',
      zaitona: 'الزيتونة في جملة واحدة: في الدائرة y بتنقص 1 (عكس الخط اللي بتزيد فيه!)، والصفر يدخل مع ≥ 0، وتستخدم 2x و 2y الجداد مش القدام!',
      render: function () {
        return `
          <div class="cg-calm-block is-copper">
            <h3>1) اوعى تستخدم 2x و 2y بتوع الصف اللي قبله!</h3>
            <p>المعادلة بتقول <span class="cg-math-pill" lang="en">2x_(k+1)</span> و <span class="cg-math-pill" lang="en">2y_(k+1)</span> — يعني تحسب عمودي <span class="cg-math-pill" lang="en">2x</span> و <span class="cg-math-pill" lang="en">2y</span> بتوع الصف الحالي الأول وبعدين تحسب منهم <span class="cg-math-pill" lang="en">p_(k+1)</span>!</p>
          </div>
          <div class="cg-calm-block is-amber">
            <h3>2) غلطتين مطبعيتين في سلايدات الدكتور:</h3>
            <ul class="cg-point-steps">
              <li><strong>سلايد 19:</strong> كتبت <span class="cg-math-pill" lang="en">adding xc to x and xc to y</span> — والصح طبعاً <span class="cg-math-pill" lang="en">yc to y</span>!</li>
              <li><strong>سلايد 22:</strong> كتبت <span class="cg-math-pill" lang="en">along the line</span> بالغلط (منسوخة من محاضرة الخط) والمقصود <span class="cg-math-pill" lang="en">along the circle</span>.</li>
            </ul>
          </div>
        `;
      }
    }
  ];

  const officialCircle = solveMidpointCircle(10, 0, 0);

  /* ==========================================================================
     5. 6 Dedicated Solved-Question Tabs (REAL MIDTERM 2025 + STICKY TABLES!)
     ========================================================================== */
  const SOLVED_QUESTIONS = [
    {
      id: 'q1',
      short: 'ميدتيرم 2025 تفاعلياً (r=10)',
      tag: 'سؤال 1 — مسألة المحاضرة وميدتيرم 2025 (محاكي خطوة بخطوة)',
      examEn: 'Q1 (Midterm 2025 Written Exam & Lecture Slides 24–27): Use the Midpoint circle-drawing algorithm to digitize the pixels along the circular path with radius r = 10, centered at the coordinate origin (0, 0).',
      examAr: 'ده نفس السؤال المقالي اللي جه بالنص الحرفي في ميدتيرم 2025! امشي معايا صف بصف (أو اضغط تشغيل تلقائي) وشوف الجدول على الشمال بيتبني قصاد الشرح على اليمين.',
      given: ['r = 10', 'Center = (0, 0)', 'p0 = 1 - 10 = -9'],
      find: 'First Octant Pixels (x = 0 → x ≥ y) + Plot',
      render: function (state) {
        const totalSteps = officialCircle.steps.length + 1;
        const idx = Math.max(0, Math.min(totalSteps - 1, state.walkIdx));
        const isInit = idx === 0;
        const cur = isInit ? null : officialCircle.steps[idx - 1];

        const dotsHtml = Array.from({ length: totalSteps }, (_, i) => {
          const label = i === 0 ? 'تجهيز' : 'k=' + (i - 1);
          const cls = i === idx ? 'is-active' : i < idx ? 'is-done' : '';
          return `<button type="button" class="cg-walk-dot ${cls}" data-walk-idx="${i}">${label}</button>`;
        }).join('');

        const micro = isInit
          ? [
              ['1', '<strong>نقطة البداية عند الأصل:</strong> دايماً <span class="cg-math-pill" lang="en">(x0, y0) = (0, r) = (0, 10)</span>.'],
              ['2', '<strong>معامل القرار الابتدائي:</strong> <span class="cg-math-pill" lang="en">p0 = 1 - r = 1 - 10 = -9</span>.'],
              ['3', '<strong>الأعمدة الأولية عند (0, 10):</strong> <span class="cg-math-pill" lang="en">2x0 = 0</span> و <span class="cg-math-pill" lang="en">2y0 = 2 × 10 = 20</span>.']
            ]
          : [
              ['أ', `<strong>فحص الإشارة والقرار:</strong> واقفين عند <span class="cg-math-pill" lang="en">(${cur.xPrev}, ${cur.yPrev})</span> ومعانا <span class="cg-math-pill" lang="en">p_${cur.k} = ${cur.pBefore}</span> — ده رقم ${cur.isNeg ? `<strong>سالب (&lt; 0)</strong> ← x تزيد 1 (<span class="cg-math-pill" lang="en">${cur.xPrev}+1 = ${cur.x}</span>) و y تفضل <strong>ثابتة ${cur.y}</strong>` : `<strong>موجب أو صفر (≥ 0)</strong> ← x تزيد 1 (<span class="cg-math-pill" lang="en">${cur.xPrev}+1 = ${cur.x}</span>) و y تنقص 1 (<span class="cg-math-pill" lang="en">${cur.yPrev}-1 = ${cur.y}</span>)`} ← البكسل الجديد <span class="cg-math-pill" lang="en">(${cur.x}, ${cur.y})</span>.`],
              ['ب', `<strong>تحديث 2x و 2y:</strong> <span class="cg-math-pill" lang="en">2x = ${cur.twoXPrev} + 2 = ${cur.twoX}</span>، و <span class="cg-math-pill" lang="en">2y</span> ${cur.isNeg ? `ثابت <span class="cg-math-pill" lang="en">${cur.twoY}</span>` : `نقص 2 فبقى <span class="cg-math-pill" lang="en">${cur.twoYPrev} - 2 = ${cur.twoY}</span>`}.`],
              ['ج', `<strong>حساب p_${cur.k + 1}:</strong> <span class="cg-math-pill" lang="en">p_${cur.k + 1} = ${cur.formula}</span>.`],
              ['د', cur.x >= cur.y
                ? '<strong>فحص شرط التوقف:</strong> <span class="cg-math-pill" lang="en">7 ≥ 7</span> 🏁 تحقق الشرط! كده الثُمن الأول اكتمل بالكامل من <span class="cg-math-pill" lang="en">(0, 10)</span> لحد <span class="cg-math-pill" lang="en">(7, 7)</span>!'
                : `<strong>فحص شرط التوقف:</strong> لسه <span class="cg-math-pill" lang="en">${cur.x} &lt; ${cur.y}</span> ✅ نكمل للصف k = ${cur.k + 1}.`
              ]
            ];

        const rowsHtml = officialCircle.steps.slice(0, idx).map((st, rIdx) => `
          <tr class="${rIdx === idx - 1 ? 'cg-walk-highlight-row' : ''}">
            <td>${st.k}</td>
            <td class="${st.isNeg ? 'is-neg' : 'is-pos'}">${st.pBefore}</td>
            <td class="is-pixel">(${st.x}, ${st.y})</td>
            <td>${st.twoX}</td>
            <td>${st.twoY}</td>
          </tr>
        `).join('');

        return `
          <div class="cg-walk-bar">
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
              <button type="button" class="cg-step-btn" data-walk-delta="-1" ${idx <= 0 ? 'disabled' : ''}>
                <i data-lucide="chevron-right" aria-hidden="true"></i>
                <span>السابقة</span>
              </button>
              <button type="button" class="cg-step-btn is-primary" data-walk-delta="1" ${idx >= totalSteps - 1 ? 'disabled' : ''}>
                <span>الخطوة التالية</span>
                <i data-lucide="chevron-left" aria-hidden="true"></i>
              </button>
              <button type="button" class="cg-chip-toggle" id="cg-walk-autoplay" aria-pressed="${state.autoPlaying ? 'true' : 'false'}">
                <i data-lucide="play" aria-hidden="true"></i>
                <span>${state.autoPlaying ? 'إيقاف التشغيل التلقائي' : 'شغّل الحل تلقائياً'}</span>
              </button>
              <span class="cg-lab-pill" lang="en">Step ${idx + 1} / ${totalSteps}</span>
            </div>
            <div class="cg-walk-dots">${dotsHtml}</div>
          </div>

          <div class="cg-table-split">
            <div class="cg-split-steps">
              <article class="cg-step-card ${cur && cur.isNeg ? 'is-sage' : ''}">
                <div class="cg-step-card-top">
                  <span class="cg-step-card-head">${isInit ? 'الخطوة 0: البداية (0, 10) وحساب p0 = -9' : `الصف k = ${cur.k} (من p_${cur.k} = ${cur.pBefore})`}</span>
                  <span class="cg-step-outcome" lang="en">${isInit ? 'Start (0, 10)' : cur.x >= cur.y ? 'DONE (7, 7)' : `Pixel (${cur.x}, ${cur.y})`}</span>
                </div>
                <ul class="cg-micro-list">
                  ${micro.map(([t, h]) => `<li><span class="cg-micro-tag">${t}</span><div class="cg-micro-body">${h}</div></li>`).join('')}
                </ul>
              </article>

              <div class="cg-plot-card">
                <div class="cg-lab-card-head">
                  <h3 class="cg-lab-card-title">الشبكة الحية للربع الأول (r = 10)</h3>
                  <span class="cg-lab-pill is-amber" lang="en">Live Octant + Reflection</span>
                </div>
                <div class="cg-svg-stage">${renderCircleSvg(officialCircle, { visibleCount: idx, activeIdx: idx })}</div>
              </div>
            </div>

            <aside class="cg-split-table-sticky">
              <div class="cg-split-table-card">
                <div class="cg-split-table-head">
                  <h4>جدول Midpoint Circle (يتكوّن صف بصف)</h4>
                  <span class="cg-lab-pill" lang="en">${idx} / 7 rows</span>
                </div>
                ${rowsHtml ? `
                  <div class="cg-trace-table-wrap">
                    <table class="cg-trace-table">
                      <thead><tr><th>k</th><th>p_k</th><th>(x, y)</th><th>2x</th><th>2y</th></tr></thead>
                      <tbody>${rowsHtml}</tbody>
                    </table>
                  </div>
                ` : '<p class="cg-visual-caption">اضغط «الخطوة التالية» أو «شغّل الحل تلقائياً» لتبدأ الصف k = 0!</p>'}
              </div>
            </aside>
          </div>
        `;
      }
    },
    {
      id: 'q2',
      short: 'ورقة حل ميدتيرم 2025 (r=10)',
      tag: 'سؤال 2 — ورقة الإجابة الكاملة لمسألة r = 10 (ميدتيرم 2025)',
      examEn: 'Q2: Trace the Midpoint Circle Algorithm for a circle of radius r = 10 centered at (0, 0). Provide all step calculations, the complete 5-column table, and the Quadrant 1 plot.',
      examAr: 'نفس مسألة المحاضرة وميدتيرم 2025 مكتوبة بالتفصيل الممل على اليمين والجدول ثابت قصادك على الشمال.',
      given: ['r = 10', 'Center = (0, 0)'],
      find: 'Complete 5-Column Table + Plot',
      render: function () {
        return renderCircleSolution(officialCircle, { includePlot: true });
      }
    },
    {
      id: 'q3',
      short: 'مركز متشفت (50, 40)',
      tag: 'سؤال 3 — فكرة المركز المتشفت (Shifted Center)',
      examEn: 'Q3: Use the Midpoint Circle Algorithm to compute first-octant screen coordinates for a circle with radius r = 8 and center at (xc, yc) = (50, 40).',
      examAr: 'نفس فكرة الـ Ellipse: بنحل الجدول كامل عند الأصل (0, 0) الأول، وبعدين نجمع (+50, +40) في العمود الأخير!',
      given: ['r = 8', 'Center = (50, 40)', 'p0 = 1 - 8 = -7'],
      find: 'Shifted Screen Pixels (+50, +40)',
      render: function () {
        return renderCircleSolution(solveMidpointCircle(8, 50, 40), { includePlot: false });
      }
    },
    {
      id: 'q4',
      short: 'مسألة سريعة (r = 6)',
      tag: 'سؤال 4 — مسألة قصيرة متوقعة (r = 6 عند الأصل)',
      examEn: 'Q4: Apply the Midpoint Circle Algorithm for radius r = 6 centered at (0, 0) until x >= y, and show how p_k = 0 behaves in the table.',
      examAr: 'مسألة قصيرة وجميلة (4 صفوف بس!) وبيظهر فيها فخ p_k = 0 عند k = 2 عشان تشوفه عملياً!',
      given: ['r = 6', 'Center = (0, 0)', 'p0 = -5'],
      find: 'Short Trace Table + Plot',
      render: function () {
        return renderCircleSolution(solveMidpointCircle(6, 0, 0), { includePlot: true });
      }
    },
    {
      id: 'q5',
      short: 'التماثل الثماني (8 نقط vs 4)',
      tag: 'سؤال 5 — مسائل التماثل الثماني (8-Way Symmetry)',
      examEn: 'Q5: (a) Given origin point (3, 9) on a circle centered at (20, 15), list all 8 symmetric screen points. (b) How many distinct points does (7, 7) produce on a circle centered at (0, 0)?',
      examAr: 'من أشهر الأسئلة القصيرة في امتحانات الدائرة: إزاي تطلع الـ 8 نقط المتناظرة وإمتى يبقوا 4 نقط بس!',
      given: ['(xc±x, yc±y) & (xc±y, yc±x)'],
      find: 'All 8 Points + Special Case (x = y)',
      render: function () {
        return `
          <div class="cg-calm-block is-copper">
            <h3>الجزء (a): التمن نقط لـ (3, 9) عند المركز (20, 15)</h3>
            <ul class="cg-micro-list">
              <li><span class="cg-micro-tag">1</span><div class="cg-micro-body"><strong>الأربع نقط بـ (xc ± x, yc ± y) = (20 ± 3, 15 ± 9):</strong> <span class="cg-math-pill" lang="en">(23, 24)</span> ، <span class="cg-math-pill" lang="en">(17, 24)</span> ، <span class="cg-math-pill" lang="en">(23, 6)</span> ، <span class="cg-math-pill" lang="en">(17, 6)</span>.</div></li>
              <li><span class="cg-micro-tag">2</span><div class="cg-micro-body"><strong>الأربع نقط بالتبديل (xc ± y, yc ± x) = (20 ± 9, 15 ± 3):</strong> <span class="cg-math-pill" lang="en">(29, 18)</span> ، <span class="cg-math-pill" lang="en">(11, 18)</span> ، <span class="cg-math-pill" lang="en">(29, 12)</span> ، <span class="cg-math-pill" lang="en">(11, 12)</span>.</div></li>
            </ul>
          </div>
          <div class="cg-calm-block is-sage">
            <h3>الجزء (b): كم نقطة مختلفة تنتج من (7, 7) عند الأصل (0, 0)؟</h3>
            <ul class="cg-micro-list">
              <li><span class="cg-micro-tag">1</span><div class="cg-micro-body">بما إن <span class="cg-math-pill" lang="en">x = y = 7</span>، فتبديل <span class="cg-math-pill" lang="en">(x, y)</span> لـ <span class="cg-math-pill" lang="en">(y, x)</span> بيدي نفس النقطة!</div></li>
              <li><span class="cg-micro-tag">2</span><div class="cg-micro-body">إذن النتيجة <strong>4 نقط مختلفة فقط</strong>: <span class="cg-math-pill" lang="en">(7, 7)</span> ، <span class="cg-math-pill" lang="en">(-7, 7)</span> ، <span class="cg-math-pill" lang="en">(-7, -7)</span> ، <span class="cg-math-pill" lang="en">(7, -7)</span>.</div></li>
            </ul>
          </div>
        `;
      }
    },
    {
      id: 'q6',
      short: 'اختبار نقطة والمعادلة القطبية',
      tag: 'سؤال 6 — اختبار موقع نقطة + المعادلات القطبية',
      examEn: 'Q6: (a) Test whether P(6, 8) and Q(7, 8) lie inside, on, or outside the circle r = 10 centered at (0, 0). (b) What angular step size gives a continuous boundary in polar form for r = 10?',
      examAr: 'أسئلة سريعة على دالة الدائرة f(x, y) = x² + y² - r² وخطوة الزاوية 1/r.',
      given: ['f(x, y) = x² + y² - r²', 'Δθ = 1 / r'],
      find: 'Point Position + Angular Step',
      render: function () {
        return `
          <div class="cg-calm-block is-copper">
            <h3>الجزء (a): اختبار النقطتين P(6, 8) و Q(7, 8) لدائرة r = 10 (r² = 100)</h3>
            <ul class="cg-micro-list">
              <li><span class="cg-micro-tag">1</span><div class="cg-micro-body">لـ <span class="cg-math-pill" lang="en">P(6, 8)</span>: <span class="cg-math-pill" lang="en">f(6, 8) = 6² + 8² - 100 = 36 + 64 - 100 = 0</span> ← <strong>على محيط الدائرة بالظبط (On)</strong>!</div></li>
              <li><span class="cg-micro-tag">2</span><div class="cg-micro-body">لـ <span class="cg-math-pill" lang="en">Q(7, 8)</span>: <span class="cg-math-pill" lang="en">f(7, 8) = 7² + 8² - 100 = 49 + 64 - 100 = +13 &gt; 0</span> ← <strong>خارج الدائرة (Outside)</strong>!</div></li>
            </ul>
          </div>
          <div class="cg-calm-block is-sage">
            <h3>الجزء (b): خطوة الزاوية في الطريقة القطبية لدائرة r = 10</h3>
            <p>القانون من سلايد 9: <span class="cg-math-pill" lang="en">Δθ = 1 / r = 1 / 10 = 0.1 radians</span>.</p>
          </div>
        `;
      }
    }
  ];

  /* ==========================================================================
     6. 12 Exam Practice Questions (Including Real Midterm 2025 Circle Questions!)
     ========================================================================== */
  const EXAM_BANK = [
    {
      q: '1. [Midterm 2025 Q7] In circle drawing algorithm we use:',
      opts: ['4-Symmetry', '2-Symmetry', '8-Symmetry', 'No Symmetry'],
      ans: 2,
      exp: 'الدائرة تستخدم 8-Symmetry (التماثل الثماني)، بينما الـ Ellipse يستخدم 4-Symmetry.'
    },
    {
      q: '2. [Midterm 2025 Q13] Which is the correct circle equation?',
      opts: ['(x - xc) + (y - yc) = r²', '(x - xc)² + (y - yc)² = r²', '(x - xc)² + (y - yc)² = r', 'None of these'],
      ans: 1,
      exp: 'المعادلة الديكارتية للدائرة بنظرية فيثاغورس هي (x - xc)² + (y - yc)² = r².'
    },
    {
      q: '3. [Midterm 2025 Q19] What is the main benefit of octant symmetry in the Midpoint Circle Algorithm?',
      opts: ['Reduces computation by a factor of eight', 'Increases square root calculations', 'Removes the need for a radius', 'Works only in 3D'],
      ans: 0,
      exp: 'التماثل الثماني يقلل الحسابات بمقدار 8 أضعاف (factor of eight).'
    },
    {
      q: '4. What is the initial point (x0, y0) at the origin for the Midpoint Circle Algorithm?',
      opts: ['(r, 0)', '(0, r)', '(r, r)', '(0, 0)'],
      ans: 1,
      exp: 'بنبدأ دائماً من أعلى نقطة على محور Y وهي (0, r).'
    },
    {
      q: '5. What is the initial decision parameter p0 for an integer radius r = 10?',
      opts: ['9', '-9', '-10', '11'],
      ans: 1,
      exp: 'p0 = 1 - r = 1 - 10 = -9.'
    },
    {
      q: '6. When does the Midpoint Circle Algorithm STOP calculating first-octant pixels?',
      opts: ['When y = 0', 'When x >= y', 'When x = r', 'When p_k = 0'],
      ans: 1,
      exp: 'الخطوة 6: Repeat until x >= y (نقف عند خط الـ 45°!).'
    },
    {
      q: '7. In Midpoint Circle, if p_k < 0 at (x_k, y_k), what is the next pixel and update formula?',
      opts: ['(x+1, y) and p + 2x_new + 1', '(x+1, y-1) and p + 2x_new + 1 - 2y_new', '(x+1, y+1) and p + 2y_new', '(x, y-1) and p - 2y_new'],
      ans: 0,
      exp: 'لما p_k < 0 تفضل y ثابتة ← (x+1, y) ونجمع 2x_new + 1.'
    },
    {
      q: '8. In Midpoint Circle, if p_k >= 0 (including p_k = 0!), what happens to y?',
      opts: ['y increases by 1', 'y stays the same', 'y decreases by 1', 'y becomes 0'],
      ans: 2,
      exp: 'لما p_k ≥ 0 ننزل بـ y خطوة (y - 1) ونطرح 2y_new من معادلة p_(k+1).'
    },
    {
      q: '9. [Trace] For r = 10, at k=3 we are at (3, 10) with p3 = +6. What is the next pixel and p4?',
      opts: ['(4, 10), p4 = +15', '(4, 9), p4 = -3', '(4, 9), p4 = +3', '(3, 9), p4 = -3'],
      ans: 1,
      exp: 'لأن +6 ≥ 0 ← (4, 9)، و 2x = 8 و 2y = 18 ← p4 = 6 + 8 + 1 - 18 = -3.'
    },
    {
      q: '10. Why is the direct Cartesian method y = yc ± √(r² - (xc - x)²) NOT preferred?',
      opts: ['Heavy computation (sqrt) AND non-uniform pixel spacing', 'It only draws straight lines', 'It cannot handle center (0, 0)', 'It requires 8-way symmetry'],
      ans: 0,
      exp: 'عيوب الطريقة المباشرة (سلايد 7): عمليات جذر تربيعي تقيلة + مسافات غير متساوية بين البكسلات.'
    },
    {
      q: '11. In polar circle drawing, what angular step size produces a continuous raster boundary?',
      opts: ['r', '1 / r', '2r', 'r²'],
      ans: 1,
      exp: 'سلايد 9: خطوة الزاوية المناسبة هي 1 / r.'
    },
    {
      q: '12. How many distinct symmetric points does (7, 7) produce on a circle centered at (0, 0)?',
      opts: ['8 points', '4 points', '2 points', '1 point'],
      ans: 1,
      exp: 'لأن x = y = 7، تبديل الإحداثيات بيكرر نفس النقطة فبتطلع 4 نقط مختلفة فقط!'
    }
  ];

  /* ==========================================================================
     7. App State, Live Sync, Auto-Play & Renderers
     ========================================================================== */
  const progress = loadProgress();
  let autoPlayTimer = null;

  const state = {
    tab: 'laws',
    lawIdx: 0,
    qIdx: 0,
    walkIdx: 0,
    autoPlaying: false,
    solver: { r: 10, xc: 0, yc: 0, fullSymmetry: false },
    examIdx: 0,
    examAnswers: {},
    fontScale: Number(storage.getItem(FONT_KEY)) || 1
  };

  function stopAutoPlay() {
    if (autoPlayTimer) { window.clearInterval(autoPlayTimer); autoPlayTimer = null; }
    state.autoPlaying = false;
  }

  function markVisited(kind, index) {
    const arr = kind === 'law' ? progress.laws : progress.questions;
    if (!arr.includes(index)) { arr.push(index); saveProgress(progress); }
  }

  function getStats() {
    const total = LAW_LESSONS.length + SOLVED_QUESTIONS.length;
    const done = progress.laws.length + progress.questions.length;
    return { done, total, pct: Math.min(100, Math.round((done / total) * 100)) };
  }

  function applyFontScale() {
    state.fontScale = Math.max(0.85, Math.min(1.3, Number(state.fontScale.toFixed(2))));
    document.documentElement.style.setProperty('--cg-font-scale', String(state.fontScale));
    storage.setItem(FONT_KEY, state.fontScale);
  }

  function renderLawsTab() {
    const idx = Math.max(0, Math.min(LAW_LESSONS.length - 1, state.lawIdx));
    markVisited('law', idx);
    const lesson = LAW_LESSONS[idx];
    const isLast = idx === LAW_LESSONS.length - 1;

    const subtabs = LAW_LESSONS.map((item, i) => {
      const visited = progress.laws.includes(i);
      return `
        <button type="button" class="cg-subtab-pill ${i === idx ? 'is-active' : ''} ${visited ? 'is-visited' : ''}" data-law-idx="${i}">
          <span class="cg-subtab-num">${visited && i !== idx ? '✓' : i + 1}</span>
          <span>${esc(item.short)}</span>
        </button>
      `;
    }).join('');

    return `
      <div class="cg-mastery-subbar">
        <span class="cg-mastery-subbar-label">امشي بالترتيب من خطوة 1 لحد 5 (كل خطوة لوحدها براحة):</span>
        <div class="cg-mastery-subtabs">${subtabs}</div>
      </div>

      <article class="cg-calm-sheet">
        <header class="cg-calm-head">
          <span class="cg-calm-kicker">${esc(lesson.kicker)}</span>
          <h2 class="cg-calm-title">${esc(lesson.title)}</h2>
          <p class="cg-calm-lead">${esc(lesson.lead)}</p>
        </header>
        ${lesson.render()}
        <div class="cg-zaitona-box">
          <span class="cg-zaitona-head">خلاصة الخطوة:</span>
          <p>${esc(lesson.zaitona)}</p>
        </div>
        <footer class="cg-calm-footer">
          <button type="button" class="cg-step-btn" data-law-delta="-1" ${idx <= 0 ? 'disabled' : ''}>
            <i data-lucide="chevron-right" aria-hidden="true"></i>
            <span>الخطوة السابقة</span>
          </button>
          ${isLast
            ? `<button type="button" class="cg-step-btn is-primary" data-m-tab="questions">
                 <span>فهمت القوانين! ادخل على الأسئلة المحلولة</span>
                 <i data-lucide="chevron-left" aria-hidden="true"></i>
               </button>`
            : `<button type="button" class="cg-step-btn is-primary" data-law-delta="1">
                 <span>فهمت دي — الخطوة ${idx + 2}: ${esc(LAW_LESSONS[idx + 1].short)}</span>
                 <i data-lucide="chevron-left" aria-hidden="true"></i>
               </button>`
          }
        </footer>
      </article>
    `;
  }

  function renderQuestionsTab() {
    const idx = Math.max(0, Math.min(SOLVED_QUESTIONS.length - 1, state.qIdx));
    markVisited('question', idx);
    const item = SOLVED_QUESTIONS[idx];
    const isLast = idx === SOLVED_QUESTIONS.length - 1;

    const subtabs = SOLVED_QUESTIONS.map((q, i) => {
      const visited = progress.questions.includes(i);
      return `
        <button type="button" class="cg-subtab-pill ${i === idx ? 'is-active' : ''} ${visited ? 'is-visited' : ''}" data-q-idx="${i}">
          <span class="cg-subtab-num">${visited && i !== idx ? '✓' : 'س' + (i + 1)}</span>
          <span>${esc(q.short)}</span>
        </button>
      `;
    }).join('');

    const givenHtml = (item.given || []).map(g => `<span class="cg-given-chip">معطى: <strong>${esc(g)}</strong></span>`).join('');

    return `
      <div class="cg-mastery-subbar">
        <span class="cg-mastery-subbar-label">اختر السؤال (كل تاب فيه صيغة الامتحان الحقيقية والجدول ثابت على الشمال):</span>
        <div class="cg-mastery-subtabs">${subtabs}</div>
      </div>

      <article class="cg-calm-sheet">
        <div class="cg-question-banner">
          <div class="cg-question-banner-top">
            <span class="cg-question-banner-tag">${esc(item.tag)}</span>
            <span class="cg-lab-pill" lang="en">REAL EXAM FORMAT</span>
          </div>
          <p class="cg-exam-prompt-en" lang="en">${esc(item.examEn)}</p>
          <p class="cg-exam-prompt-ar">${esc(item.examAr)}</p>
          <div class="cg-given-strip">
            ${givenHtml}
            ${item.find ? `<span class="cg-given-chip is-find">المطلوب: <span lang="en" dir="ltr">${esc(item.find)}</span></span>` : ''}
          </div>
        </div>

        ${item.render(state)}

        <footer class="cg-calm-footer">
          <button type="button" class="cg-step-btn" data-q-delta="-1" ${idx <= 0 ? 'disabled' : ''}>
            <i data-lucide="chevron-right" aria-hidden="true"></i>
            <span>السؤال السابق</span>
          </button>
          ${isLast
            ? `<button type="button" class="cg-step-btn is-primary" data-m-tab="solver">
                 <span>جرب تحل أي دايرة في الحاسبة</span>
                 <i data-lucide="chevron-left" aria-hidden="true"></i>
               </button>`
            : `<button type="button" class="cg-step-btn is-primary" data-q-delta="1">
                 <span>السؤال التالي (س${idx + 2}: ${esc(SOLVED_QUESTIONS[idx + 1].short)})</span>
                 <i data-lucide="chevron-left" aria-hidden="true"></i>
               </button>`
          }
        </footer>
      </article>
    `;
  }

  function renderSolverTab() {
    const s = state.solver;
    const sol = solveMidpointCircle(s.r, s.xc, s.yc);
    return `
      <article class="cg-calm-sheet">
        <header class="cg-calm-head">
          <span class="cg-calm-kicker">حاسبة مساعدة لخوارزمية Midpoint Circle</span>
          <h2 class="cg-calm-title">اكتب أي نصف قطر وأي مركز وشوف الحل بالتفصيل الممل والجدول الثابت على الشمال</h2>
        </header>

        <form id="cg-circle-solver-form" class="cg-solver-inputs">
          <div class="cg-field"><label for="cg-c-r">نصف القطر (r)</label><input id="cg-c-r" type="number" min="2" max="20" value="${sol.r}"></div>
          <div class="cg-field"><label for="cg-c-xc">مركز X (xc)</label><input id="cg-c-xc" type="number" min="-99" max="99" value="${sol.xc}"></div>
          <div class="cg-field"><label for="cg-c-yc">مركز Y (yc)</label><input id="cg-c-yc" type="number" min="-99" max="99" value="${sol.yc}"></div>
          <button type="button" class="cg-chip-toggle" id="cg-c-toggle-sym" aria-pressed="${s.fullSymmetry ? 'true' : 'false'}" style="min-height:42px;justify-content:center">
            <i data-lucide="layers" aria-hidden="true"></i>
            <span>${s.fullSymmetry ? 'شبكة الربع الأول' : 'الدائرة 8-Way كاملة'}</span>
          </button>
          <button type="submit" class="cg-step-btn is-primary" style="min-height:42px;justify-content:center">
            <i data-lucide="calculator" aria-hidden="true"></i>
            <span>احسب وارسم</span>
          </button>
        </form>

        <div class="cg-preset-bar">
          <span class="cg-preset-label">أمثلة جاهزة:</span>
          <button type="button" class="cg-preset-btn" data-c-preset="10,0,0">ميدتيرم 2025 (r=10)</button>
          <button type="button" class="cg-preset-btn" data-c-preset="8,50,40">متشفت (r=8 @ 50,40)</button>
          <button type="button" class="cg-preset-btn" data-c-preset="6,0,0">فخ الصفر (r=6)</button>
          <button type="button" class="cg-preset-btn" data-c-preset="12,10,10">دائرة كبيرة (r=12)</button>
        </div>

        ${renderCircleSolution(sol, { includePlot: true, fullSymmetry: s.fullSymmetry })}
      </article>
    `;
  }

  function renderExamTab() {
    const idx = Math.max(0, Math.min(EXAM_BANK.length - 1, state.examIdx));
    const item = EXAM_BANK[idx];
    const total = EXAM_BANK.length;
    const isAns = Object.prototype.hasOwnProperty.call(state.examAnswers, idx);
    const chosen = state.examAnswers[idx];

    let correctCount = 0;
    EXAM_BANK.forEach((q, i) => { if (state.examAnswers[i] === q.ans) correctCount += 1; });

    const numDots = EXAM_BANK.map((q, i) => {
      let cls = '';
      if (i === idx) cls = 'is-active';
      else if (Object.prototype.hasOwnProperty.call(state.examAnswers, i)) {
        cls = state.examAnswers[i] === q.ans ? 'is-done' : '';
      }
      return `<button type="button" class="cg-walk-dot ${cls}" data-exam-idx="${i}">${i + 1}</button>`;
    }).join('');

    const optsHtml = item.opts.map((opt, oIdx) => {
      let cls = 'cg-quiz-opt';
      if (isAns) {
        if (oIdx === item.ans) cls += ' is-correct';
        else if (oIdx === chosen) cls += ' is-wrong';
      }
      return `<button type="button" class="${cls}" data-exam-q="${idx}" data-exam-opt="${oIdx}" ${isAns ? 'disabled' : ''}>${esc(opt)}</button>`;
    }).join('');

    const fb = isAns
      ? `<div class="cg-quiz-feedback ${chosen === item.ans ? 'is-correct' : 'is-wrong'}" role="status">
          <strong>${chosen === item.ans ? 'إجابة صحيحة — عاش!' : 'إجابة غير دقيقة — شوف التفسير:'}</strong>
          <div>${esc(item.exp)}</div>
        </div>`
      : '';

    return `
      <div class="cg-mastery-subbar">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap">
          <span class="cg-mastery-subbar-label">سؤال ${idx + 1} من ${total} — درجتك الحالية: ${correctCount} / ${total}</span>
          <button type="button" class="cg-preset-btn" id="cg-c-exam-reset">إعادة الاختبار</button>
        </div>
        <div class="cg-walk-dots">${numDots}</div>
      </div>

      <article class="cg-calm-sheet">
        <div class="cg-quiz-card" style="background:var(--surface-2)">
          <p class="cg-quiz-q" lang="en">${esc(item.q)}</p>
          <div class="cg-quiz-opts">${optsHtml}</div>
          ${fb}
        </div>
        <footer class="cg-calm-footer">
          <button type="button" class="cg-step-btn" data-exam-delta="-1" ${idx <= 0 ? 'disabled' : ''}>
            <i data-lucide="chevron-right" aria-hidden="true"></i>
            <span>السؤال السابق</span>
          </button>
          <button type="button" class="cg-step-btn is-primary" data-exam-delta="1" ${idx >= total - 1 ? 'disabled' : ''}>
            <span>السؤال التالي</span>
            <i data-lucide="chevron-left" aria-hidden="true"></i>
          </button>
        </footer>
      </article>
    `;
  }

  function render() {
    const mount = document.getElementById('cg-circle-mount');
    if (!mount) return;

    const mainTabs = [
      ['laws', 'book-open', '1. افهم القوانين خطوة بخطوة'],
      ['questions', 'list', '2. أسئلة محلولة (سؤال بسؤال)'],
      ['solver', 'calculator', '3. حاسبة المسائل والرسم'],
      ['exam', 'help-circle', '4. اختبر نفسك (12 سؤالاً)']
    ];

    let body = '';
    if (state.tab === 'laws') body = renderLawsTab();
    else if (state.tab === 'questions') body = renderQuestionsTab();
    else if (state.tab === 'solver') body = renderSolverTab();
    else body = renderExamTab();

    const stats = getStats();

    mount.innerHTML = `
      <div class="cg-mastery-wrap">
        <div class="cg-mastery-progress" role="status" aria-live="polite">
          <span class="cg-mastery-prog-text">
            <i data-lucide="check" aria-hidden="true"></i>
            <span>تقدمك في إتقان رسم الدائرة (${stats.done} / ${stats.total} خطوة وسؤال)</span>
          </span>
          <div class="cg-mastery-prog-bar" aria-hidden="true">
            <div class="cg-mastery-prog-fill" style="width:${stats.pct}%"></div>
          </div>
          <span class="cg-mastery-prog-pct" lang="en">${stats.pct}%</span>
        </div>

        <nav class="cg-mastery-nav" role="tablist" aria-label="الأقسام الرئيسية لدليل رسم الدائرة">
          ${mainTabs.map(([id, icon, label]) => `
            <button type="button" role="tab" class="cg-lab-tab-btn ${state.tab === id ? 'is-active' : ''}" data-m-tab="${id}" aria-selected="${state.tab === id}">
              <i data-lucide="${icon}" aria-hidden="true"></i>
              <span>${label}</span>
            </button>
          `).join('')}
        </nav>
        ${body}
      </div>
    `;

    refreshIcons(mount);
  }

  function init() {
    applyFontScale();

    function printCompleteBooklet() {
      const lawsHtml = LAW_LESSONS.map((lesson, i) => `
        <article class="cg-calm-sheet cg-print-item">
          <header class="cg-calm-head">
            <span class="cg-calm-kicker">${esc(lesson.kicker || `الخطوة ${i + 1}`)}</span>
            <h3 class="cg-calm-title">${esc(lesson.title)}</h3>
            ${lesson.lead ? `<p class="cg-calm-lead">${esc(lesson.lead)}</p>` : ''}
          </header>
          ${lesson.render(state)}
          ${lesson.zaitona ? `<div class="cg-zaitona-box"><span class="cg-zaitona-head">خلاصة الخطوة:</span><p>${esc(lesson.zaitona)}</p></div>` : ''}
        </article>
      `).join('');

      const probsHtml = SOLVED_QUESTIONS.map((item, i) => {
        const givenHtml = (item.given || []).map(g => `<span class="cg-given-chip">معطى: <strong>${esc(g)}</strong></span>`).join('');
        return `
          <article class="cg-calm-sheet cg-print-item">
            <div class="cg-question-banner">
              <div class="cg-question-banner-top">
                <span class="cg-question-banner-tag">مسألة ${i + 1} · ${esc(item.tag)}</span>
                <span class="cg-lab-pill" lang="en">REAL EXAM FORMAT</span>
              </div>
              <p class="cg-exam-prompt-en" lang="en">${esc(item.examEn)}</p>
              <p class="cg-exam-prompt-ar">${esc(item.examAr)}</p>
              <div class="cg-given-strip">
                ${givenHtml}
                ${item.find ? `<span class="cg-given-chip is-find">المطلوب: <span lang="en" dir="ltr">${esc(item.find)}</span></span>` : ''}
              </div>
            </div>
            ${item.render(state)}
          </article>
        `;
      }).join('');

      const examHtml = EXAM_BANK.map((q, i) => `
        <article class="cg-quiz-card cg-print-exam-card">
          <div class="cg-print-q-num" lang="en">Q${i + 1} / ${EXAM_BANK.length}</div>
          <p class="cg-quiz-q" lang="en">${esc(q.q)}</p>
          <div class="cg-quiz-opts">
            ${q.opts.map((opt, j) => `<div class="cg-quiz-opt ${j === q.ans ? 'is-correct' : ''}">${j === q.ans ? '✓ ' : ''}${esc(opt)}</div>`).join('')}
          </div>
          <div class="cg-quiz-feedback is-correct">
            <strong>الإجابة الصحيحة والشرح:</strong>
            <div>${esc(q.exp || q.explain || '')}</div>
          </div>
        </article>
      `).join('');

      document.getElementById('cg-print-booklet')?.remove();
      const booklet = document.createElement('div');
      booklet.id = 'cg-print-booklet';
      booklet.className = 'cg-print-booklet';
      booklet.innerHTML = `
        <header class="cg-print-cover">
          <div class="cg-print-cover-meta" lang="en">KERNAL · CS222 COMPUTER GRAPHICS · MASTERY GUIDE</div>
          <h1>الدليل الشامل لحل مسائل رسم الدائرة (Midpoint Circle)</h1>
          <p>${LAW_LESSONS.length} خطوات قوانين · ${SOLVED_QUESTIONS.length} مسائل امتحان محلولة بالجدول · ${EXAM_BANK.length} سؤال محلول ومشروح بالكامل.</p>
        </header>
        <section class="cg-print-section">
          <h2 class="cg-print-section-title">القسم الأول: جميع القوانين والخطوات (${LAW_LESSONS.length})</h2>
          ${lawsHtml}
        </section>
        <section class="cg-print-section">
          <h2 class="cg-print-section-title">القسم الثاني: جميع مسائل الامتحان المحلولة (${SOLVED_QUESTIONS.length})</h2>
          ${probsHtml}
        </section>
        <section class="cg-print-section">
          <h2 class="cg-print-section-title">القسم الثالث: بنك الأسئلة محلول ومشروح بالكامل (${EXAM_BANK.length})</h2>
          <div class="cg-print-exam-grid">${examHtml}</div>
        </section>
      `;
      document.body.appendChild(booklet);
      document.body.classList.add('cg-printing-booklet');
      const cleanup = () => {
        document.body.classList.remove('cg-printing-booklet');
        booklet.remove();
      };
      window.addEventListener('afterprint', cleanup, { once: true });
      window.setTimeout(() => window.print(), 100);
    }

    document.getElementById('cg-mastery-print-btn')?.addEventListener('click', printCompleteBooklet);
    document.getElementById('cg-font-dec')?.addEventListener('click', () => { state.fontScale -= 0.08; applyFontScale(); });
    document.getElementById('cg-font-inc')?.addEventListener('click', () => { state.fontScale += 0.08; applyFontScale(); });

    const clearSync = split => { if (split) split.querySelectorAll('.is-sync-active').forEach(el => el.classList.remove('is-sync-active')); };
    const highlightSync = (split, k) => {
      if (!split || k == null) return;
      clearSync(split);
      split.querySelector(`[data-sync-k="${k}"]`)?.classList.add('is-sync-active');
      split.querySelector(`[data-sync-row-k="${k}"]`)?.classList.add('is-sync-active');
    };

    const mount = document.getElementById('cg-circle-mount');
    if (!mount) return;

    mount.addEventListener('pointerover', event => {
      const card = event.target.closest('[data-sync-k]');
      if (card) { highlightSync(card.closest('.cg-table-split'), card.dataset.syncK); return; }
      const row = event.target.closest('[data-sync-row-k]');
      if (row) highlightSync(row.closest('.cg-table-split'), row.dataset.syncRowK);
    });
    mount.addEventListener('pointerout', event => {
      const split = event.target.closest('.cg-table-split');
      if (split && (!event.relatedTarget || !split.contains(event.relatedTarget))) clearSync(split);
    });

    mount.addEventListener('click', event => {
      const row = event.target.closest('[data-sync-row-k]');
      if (row) {
        const split = row.closest('.cg-table-split');
        const k = row.dataset.syncRowK;
        highlightSync(split, k);
        split?.querySelector(`[data-sync-k="${k}"]`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        return;
      }

      const tabBtn = event.target.closest('[data-m-tab]');
      if (tabBtn) { stopAutoPlay(); state.tab = tabBtn.dataset.mTab; render(); window.scrollTo({ top: 0, behavior: 'smooth' }); return; }

      const lawIdxBtn = event.target.closest('[data-law-idx]');
      if (lawIdxBtn) { state.lawIdx = parseInt(lawIdxBtn.dataset.lawIdx, 10); render(); return; }

      const lawDeltaBtn = event.target.closest('[data-law-delta]');
      if (lawDeltaBtn) { state.lawIdx = Math.max(0, Math.min(LAW_LESSONS.length - 1, state.lawIdx + parseInt(lawDeltaBtn.dataset.lawDelta, 10))); render(); window.scrollTo({ top: 0, behavior: 'smooth' }); return; }

      const qIdxBtn = event.target.closest('[data-q-idx]');
      if (qIdxBtn) { stopAutoPlay(); state.qIdx = parseInt(qIdxBtn.dataset.qIdx, 10); render(); return; }

      const qDeltaBtn = event.target.closest('[data-q-delta]');
      if (qDeltaBtn) { stopAutoPlay(); state.qIdx = Math.max(0, Math.min(SOLVED_QUESTIONS.length - 1, state.qIdx + parseInt(qDeltaBtn.dataset.qDelta, 10))); render(); window.scrollTo({ top: 0, behavior: 'smooth' }); return; }

      const walkIdxBtn = event.target.closest('[data-walk-idx]');
      if (walkIdxBtn) { stopAutoPlay(); state.walkIdx = parseInt(walkIdxBtn.dataset.walkIdx, 10); render(); return; }

      const walkDeltaBtn = event.target.closest('[data-walk-delta]');
      if (walkDeltaBtn) { stopAutoPlay(); state.walkIdx = Math.max(0, Math.min(officialCircle.steps.length, state.walkIdx + parseInt(walkDeltaBtn.dataset.walkDelta, 10))); render(); return; }

      if (event.target.closest('#cg-walk-autoplay')) {
        if (state.autoPlaying) { stopAutoPlay(); render(); }
        else {
          if (state.walkIdx >= officialCircle.steps.length) state.walkIdx = 0;
          state.autoPlaying = true;
          render();
          autoPlayTimer = window.setInterval(() => {
            if (state.walkIdx < officialCircle.steps.length) { state.walkIdx += 1; render(); }
            else { stopAutoPlay(); render(); }
          }, 1600);
        }
        return;
      }

      if (event.target.closest('#cg-c-toggle-sym')) { state.solver.fullSymmetry = !state.solver.fullSymmetry; render(); return; }

      const presetBtn = event.target.closest('[data-c-preset]');
      if (presetBtn) {
        const p = presetBtn.dataset.cPreset.split(',').map(Number);
        state.solver.r = p[0];
        state.solver.xc = p[1];
        state.solver.yc = p[2];
        render();
        return;
      }

      const examIdxBtn = event.target.closest('[data-exam-idx]');
      if (examIdxBtn) { state.examIdx = parseInt(examIdxBtn.dataset.examIdx, 10); render(); return; }

      const examDeltaBtn = event.target.closest('[data-exam-delta]');
      if (examDeltaBtn) { state.examIdx = Math.max(0, Math.min(EXAM_BANK.length - 1, state.examIdx + parseInt(examDeltaBtn.dataset.examDelta, 10))); render(); return; }

      if (event.target.closest('#cg-c-exam-reset')) { state.examAnswers = {}; state.examIdx = 0; render(); return; }

      const examOptBtn = event.target.closest('[data-exam-q]');
      if (examOptBtn) {
        const qIdx = parseInt(examOptBtn.dataset.examQ, 10);
        const oIdx = parseInt(examOptBtn.dataset.examOpt, 10);
        if (!Object.prototype.hasOwnProperty.call(state.examAnswers, qIdx)) { state.examAnswers[qIdx] = oIdx; render(); }
      }
    });

    mount.addEventListener('submit', event => {
      if (event.target && event.target.id === 'cg-circle-solver-form') {
        event.preventDefault();
        state.solver.r = Number(document.getElementById('cg-c-r')?.value || 10);
        state.solver.xc = Number(document.getElementById('cg-c-xc')?.value || 0);
        state.solver.yc = Number(document.getElementById('cg-c-yc')?.value || 0);
        render();
      }
    });

    const params = new URLSearchParams(window.location.search);
    const reqTab = params.get('tab');
    if (reqTab && ['laws', 'questions', 'solver', 'exam'].includes(reqTab)) state.tab = reqTab;

    render();
    refreshIcons(document.body);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
