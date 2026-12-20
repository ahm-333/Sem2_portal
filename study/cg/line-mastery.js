/* Calm, Exhaustive, Side-by-Side Exam Mastery Guide for Bresenham's Line Algorithm (CS222 · Ch3 Part 1) */
(function () {
  'use strict';

  const FONT_KEY = 'sem2_cg_slide_font_scale';
  const PROG_KEY = 'sem2_cg_line_mastery_v1';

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
     1. Exact Bresenham Line Algorithm Engine (Handles 0<=m<=1, m>1, Swapped, Negative)
     ========================================================================== */
  function solveBresenhamLine(x1In, y1In, x2In, y2In) {
    let x1 = Math.max(-40, Math.min(80, Math.round(Number(x1In) || 0)));
    let y1 = Math.max(-40, Math.min(80, Math.round(Number(y1In) || 0)));
    let x2 = Math.max(-40, Math.min(80, Math.round(Number(x2In) || 0)));
    let y2 = Math.max(-40, Math.min(80, Math.round(Number(y2In) || 0)));
    if (x1 === x2 && y1 === y2) {
      x2 = x1 + 6;
      y2 = y1 + 4;
    }

    const origStart = [x1, y1];
    const origEnd = [x2, y2];
    const steep = Math.abs(y2 - y1) > Math.abs(x2 - x1);
    let wasSwapped = false;

    if (!steep && x1 > x2) {
      [x1, x2] = [x2, x1];
      [y1, y2] = [y2, y1];
      wasSwapped = true;
    } else if (steep && y1 > y2) {
      [x1, x2] = [x2, x1];
      [y1, y2] = [y2, y1];
      wasSwapped = true;
    }

    const dx = Math.abs(x2 - x1);
    const dy = Math.abs(y2 - y1);
    const sx = x2 >= x1 ? 1 : -1;
    const sy = y2 >= y1 ? 1 : -1;
    const slope = dx === 0 ? Infinity : Number(((y2 - y1) / (x2 - x1)).toFixed(2));

    const steps = [];
    let x = x1;
    let y = y1;
    const majorDelta = steep ? dy : dx;
    const minorDelta = steep ? dx : dy;
    const incNeg = 2 * minorDelta;
    const incPos = 2 * minorDelta - 2 * majorDelta;
    const p0 = 2 * minorDelta - majorDelta;
    let p = p0;

    for (let k = 0; k < majorDelta; k++) {
      const pBefore = p;
      const isNeg = pBefore < 0;
      const xPrev = x;
      const yPrev = y;

      if (!steep) {
        x += sx;
        if (!isNeg) y += sy;
      } else {
        y += sy;
        if (!isNeg) x += sx;
      }

      const pNext = isNeg ? pBefore + incNeg : pBefore + incPos;
      const incUsed = isNeg ? incNeg : incPos;
      const formula = `${pBefore} ${incUsed >= 0 ? '+ ' + incUsed : '- ' + Math.abs(incUsed)} = ${pNext}`;

      steps.push({
        k,
        pBefore,
        isNeg,
        xPrev,
        yPrev,
        x,
        y,
        pNext,
        incUsed,
        formula
      });

      p = pNext;
    }

    return {
      origStart,
      origEnd,
      x1,
      y1,
      x2,
      y2,
      dx,
      dy,
      sx,
      sy,
      slope,
      steep,
      wasSwapped,
      majorDelta,
      minorDelta,
      incNeg,
      incPos,
      p0,
      steps
    };
  }

  /* ==========================================================================
     2. Interactive SVG Pixel Grid for Bresenham Line
     ========================================================================== */
  function renderLineSvg(sol, visibleCount, activeIdx) {
    const allPts = [[sol.x1, sol.y1], ...sol.steps.map(s => [s.x, s.y])];
    const xs = allPts.map(p => p[0]);
    const ys = allPts.map(p => p[1]);
    const minX = Math.min(...xs) - 1;
    const maxX = Math.max(...xs) + 1;
    const minY = Math.min(...ys) - 1;
    const maxY = Math.max(...ys) + 1;
    const cols = maxX - minX + 1;
    const rows = maxY - minY + 1;

    const cell = Math.max(22, Math.min(40, Math.floor(420 / Math.max(cols, rows))));
    const padL = 42;
    const padR = 24;
    const padT = 22;
    const padB = 40;
    const w = padL + cols * cell + padR;
    const h = padT + rows * cell + padB;

    const toX = gx => padL + (gx - minX + 0.5) * cell;
    const toY = gy => padT + (maxY - gy + 0.5) * cell;

    let grid = '';
    for (let i = 0; i <= cols; i++) {
      const lx = padL + i * cell;
      grid += `<line x1="${lx}" y1="${padT}" x2="${lx}" y2="${padT + rows * cell}" stroke="var(--line)" stroke-width="1"/>`;
      if (i < cols) {
        grid += `<text x="${lx + cell / 2}" y="${padT + rows * cell + 18}" text-anchor="middle" fill="var(--muted)" font-size="11" font-family="JetBrains Mono, monospace">${minX + i}</text>`;
      }
    }
    for (let j = 0; j <= rows; j++) {
      const ly = padT + j * cell;
      grid += `<line x1="${padL}" y1="${ly}" x2="${padL + cols * cell}" y2="${ly}" stroke="var(--line)" stroke-width="1"/>`;
      if (j < rows) {
        grid += `<text x="${padL - 10}" y="${ly + cell / 2 + 4}" text-anchor="end" fill="var(--muted)" font-size="11" font-family="JetBrains Mono, monospace">${maxY - j}</text>`;
      }
    }

    const shown = visibleCount == null ? allPts : allPts.slice(0, visibleCount + 1);
    const cellsSvg = shown.map((pt, idx) => {
      const px = padL + (pt[0] - minX) * cell + 3;
      const py = padT + (maxY - pt[1]) * cell + 3;
      const s = cell - 6;
      const isActive = activeIdx != null && idx === activeIdx;
      const fill = idx === 0 ? 'var(--sage)' : 'var(--accent)';
      const ring = isActive
        ? `<rect class="cg-active-pixel-ring" x="${px - 2}" y="${py - 2}" width="${s + 4}" height="${s + 4}" rx="7" fill="none" stroke="var(--amber)" stroke-width="2.8"/>`
        : '';
      return `
        ${ring}
        <rect x="${px}" y="${py}" width="${s}" height="${s}" rx="5" fill="${fill}" fill-opacity="${isActive ? '1' : '0.84'}"/>
        <circle cx="${toX(pt[0])}" cy="${toY(pt[1])}" r="3.2" fill="var(--paper)"/>
      `;
    }).join('');

    return `
      <svg viewBox="0 0 ${w} ${h}" direction="ltr" role="img" aria-label="رسم بكسلات خط Bresenham">
        ${grid}
        ${cellsSvg}
        <line x1="${toX(sol.x1)}" y1="${toY(sol.y1)}" x2="${toX(sol.x2)}" y2="${toY(sol.y2)}" stroke="var(--ink)" stroke-width="2" stroke-opacity="0.72" stroke-dasharray="4 3"/>
      </svg>
    `;
  }

  /* ==========================================================================
     3. Reusable Exhaustive Side-by-Side Solution Sheet (Steps Right <-> Sticky Table Left)
     ========================================================================== */
  function renderLineSolution(sol, opts) {
    const o = opts || {};
    const stepAxis = sol.steep ? 'y' : 'x';
    const otherAxis = sol.steep ? 'x' : 'y';
    const negLabel = sol.steep ? '2·Δx' : '2·Δy';
    const posLabel = sol.steep ? '2·Δx - 2·Δy' : '2·Δy - 2·Δx';
    const p0Label = sol.steep ? '2·Δx - Δy' : '2·Δy - Δx';
    const stepDirSign = sol.steep ? (sol.sy > 0 ? '+ 1' : '- 1') : (sol.sx > 0 ? '+ 1' : '- 1');
    const otherDirSign = sol.steep ? (sol.sx > 0 ? '+ 1' : '- 1') : (sol.sy > 0 ? '+ 1' : '- 1');

    const stepCards = sol.steps.map(st => {
      const isLast = st.k === sol.steps.length - 1;
      return `
        <div class="cg-step-card ${st.isNeg ? 'is-sage' : ''}" data-sync-region="line" data-sync-k="${st.k}">
          <div class="cg-step-card-top">
            <span class="cg-step-card-head">الصف k = ${st.k} — واقفين عند <span class="cg-math-pill" lang="en">(${st.xPrev}, ${st.yPrev})</span> ومعانا <span class="cg-math-pill" lang="en">p_${st.k} = ${st.pBefore}</span></span>
            <span class="cg-step-outcome" lang="en">Pixel: (${st.x}, ${st.y})</span>
          </div>
          <ul class="cg-micro-list">
            <li>
              <span class="cg-micro-tag">أ</span>
              <div class="cg-micro-body"><strong>فحص الإشارة وتحديد البكسل الجديد:</strong> لأن <span class="cg-math-pill" lang="en">p_${st.k} = ${st.pBefore}</span> هو رقم ${st.isNeg ? `<strong>سالب (&lt; 0)</strong> ← نحرك <span class="cg-math-pill" lang="en">${stepAxis}</span> خطوة (${stepDirSign})، و <span class="cg-math-pill" lang="en">${otherAxis}</span> تفضل <strong>ثابتة</strong>` : `<strong>موجب أو صفر (≥ 0)</strong> ← نحرك <span class="cg-math-pill" lang="en">${stepAxis}</span> خطوة (${stepDirSign})، وكمان نحرك <span class="cg-math-pill" lang="en">${otherAxis}</span> خطوة (${otherDirSign})`} ← البكسل الجديد هو <span class="cg-math-pill" lang="en">(${st.x}, ${st.y})</span>.</div>
            </li>
            <li>
              <span class="cg-micro-tag">ب</span>
              <div class="cg-micro-body">${isLast
                ? `<strong>نهاية الجدول (التأكد الذهبي):</strong> 🏁 خلصنا الـ <span class="cg-math-pill" lang="en">${sol.majorDelta}</span> خطوات ووصلنا بالظبط لنقطة النهاية <span class="cg-math-pill" lang="en">(${sol.x2}, ${sol.y2})</span>! إذن الحل صح 100%.`
                : `<strong>حساب معامل القرار التالي (<span class="cg-math-pill" lang="en">p_${st.k + 1}</span>):</strong> لأن <span class="cg-math-pill" lang="en">p_${st.k} ${st.isNeg ? '&lt; 0' : '≥ 0'}</span> نجمع الثابت <span class="cg-math-pill" lang="en">${st.isNeg ? negLabel : posLabel} = ${st.incUsed}</span> ← بالتعويض: <span class="cg-math-pill" lang="en">p_${st.k + 1} = ${st.formula}</span>.`
              }</div>
            </li>
          </ul>
        </div>
      `;
    }).join('');

    const tableRows = sol.steps.map(st => `
      <tr data-sync-row-region="line" data-sync-row-k="${st.k}">
        <td>${st.k}</td>
        <td class="${st.isNeg ? 'is-neg' : 'is-pos'}">${st.pBefore}</td>
        <td class="is-pixel">(${st.x}, ${st.y})</td>
      </tr>
    `).join('');

    return `
      ${sol.wasSwapped ? `
        <div class="cg-calm-block is-amber">
          <h3>تنبيه مهم جداً (الخطوة 0 — ترتيب النقطتين!):</h3>
          <p>النقطتين في السؤال كانوا معكوستين (<span class="cg-math-pill" lang="en">(${sol.origStart[0]}, ${sol.origStart[1]}) → (${sol.origEnd[0]}, ${sol.origEnd[1]})</span>)! الخوارزمية بتشترط نبدأ من النقطة اليسرى (أو السفلية لو m &gt; 1)، فرتبناهم الأول عشان نبدأ من <span class="cg-math-pill" lang="en">(${sol.x1}, ${sol.y1})</span> وننتهي عند <span class="cg-math-pill" lang="en">(${sol.x2}, ${sol.y2})</span>.</p>
        </div>
      ` : ''}

      <div class="cg-calm-block is-copper">
        <h3>المرحلة 1: تجهيز الثوابت وفحص الميل (${sol.steep ? 'حالة خاصة: |m| > 1 نبدّل دور x و y!' : 'الحالة القياسية: |m| ≤ 1'})</h3>
        <div class="cg-const-grid">
          <div class="cg-const-chip"><span lang="en">Δx = |${sol.x2} - ${sol.x1}|</span><strong>${sol.dx}</strong></div>
          <div class="cg-const-chip"><span lang="en">Δy = |${sol.y2} - ${sol.y1}|</span><strong>${sol.dy}</strong></div>
          <div class="cg-const-chip"><span lang="en">${negLabel} (لما p&lt;0)</span><strong>${sol.incNeg}</strong></div>
          <div class="cg-const-chip"><span lang="en">${posLabel} (لما p≥0)</span><strong>${sol.incPos}</strong></div>
        </div>
        <ul class="cg-micro-list">
          <li><span class="cg-micro-tag">1</span><div class="cg-micro-body"><strong>حساب الميل:</strong> <span class="cg-math-pill" lang="en">m = (${sol.y2} - ${sol.y1}) / (${sol.x2} - ${sol.x1}) = ${sol.slope}</span> ← ${sol.steep ? 'أكبر من 1 (<span class="cg-math-pill" lang="en">Δy &gt; Δx</span>) فنمشي <span class="cg-math-pill" lang="en">+1</span> في <span class="cg-math-pill" lang="en">y</span> لعدد <span class="cg-math-pill" lang="en">Δy</span> خطوات!' : 'أصغر من أو يساوي 1 فنمشي <span class="cg-math-pill" lang="en">+1</span> في <span class="cg-math-pill" lang="en">x</span> لعدد <span class="cg-math-pill" lang="en">Δx</span> خطوات.'}</div></li>
          <li><span class="cg-micro-tag">2</span><div class="cg-micro-body"><strong>نقطة البداية المرسومة أولاً:</strong> <span class="cg-math-pill" lang="en">(x0, y0) = (${sol.x1}, ${sol.y1})</span>.</div></li>
          <li><span class="cg-micro-tag">3</span><div class="cg-micro-body"><strong>حساب أول معامل قرار:</strong> <span class="cg-math-pill" lang="en">p0 = ${p0Label} = 2(${sol.minorDelta}) - ${sol.majorDelta} = ${sol.p0}</span>.</div></li>
        </ul>
      </div>

      <!-- Sticky Split: Step Cards on Right <-> Fixed Exam Table on Left -->
      <section class="cg-table-split" aria-label="خطوات وجدول خوارزمية Bresenham">
        <div class="cg-split-steps">${stepCards}</div>
        <aside class="cg-split-table-sticky">
          <div class="cg-split-table-card">
            <div class="cg-split-table-head">
              <h4>جدول Bresenham (ثابت على الشمال للمتابعة)</h4>
              <span class="cg-lab-pill" lang="en">${sol.majorDelta} rows</span>
            </div>
            <p class="cg-split-hint">مرّر الماوس على أي صف على اليمين هينوّرلك صفه فوراً في الجدول هنا!</p>
            <div class="cg-trace-table-wrap">
              <table class="cg-trace-table">
                <thead><tr><th>k</th><th>p_k</th><th>(x_{k+1}, y_{k+1})</th></tr></thead>
                <tbody>${tableRows}</tbody>
              </table>
            </div>
          </div>
        </aside>
      </section>

      ${o.includePlot ? `
        <div class="cg-plot-card">
          <div class="cg-lab-card-head">
            <h4 class="cg-lab-card-title">الرسم البصري لبكسلات الخط على الشبكة</h4>
            <div class="cg-plot-legend">
              <span><span class="cg-legend-dot" style="background:var(--sage)"></span>نقطة البداية (${sol.x1}, ${sol.y1})</span>
              <span><span class="cg-legend-dot" style="background:var(--accent)"></span>بكسلات الجدول (${sol.majorDelta} بكسل)</span>
            </div>
          </div>
          <div class="cg-svg-stage">${renderLineSvg(sol)}</div>
        </div>
      ` : ''}
    `;
  }

  /* ==========================================================================
     4. 5 Calm Law Lessons ("افهم قوانين رسم الخط خطوة بخطوة")
     ========================================================================== */
  const LAW_LESSONS = [
    {
      id: 'idea',
      short: 'فكرة Bresenham والميل',
      kicker: 'الخطوة 1 من 5 — ابدأ من الصفر',
      title: 'ليه خوارزمية Bresenham هي الأسرع؟ وإزاي بنفكر فيها؟',
      lead: 'بدل ما نحسب كسور ونقرّب في كل خطوة (اللي بتعمل بطء)، Bresenham بيحسب رقم صحيح واحد اسمه p_k يخلينا نختار البكسل الأقرب بالجمع والطرح بس!',
      zaitona: 'الزيتونة في جملة واحدة: Bresenham كلها أعداد صحيحة (Integer calculations)، وعند كل عمود x+1 بنختار بين البكسل اللي تحت (y ثابتة) واللي فوق (y+1).',
      render: function () {
        return `
          <div class="cg-calm-block is-copper">
            <h3>1) المعطيات في أي مسألة خط:</h3>
            <ul class="cg-point-steps">
              <li>السؤال دايماً بيديك نقطتين: البداية <span class="cg-math-pill" lang="en">(x1, y1)</span> والنهاية <span class="cg-math-pill" lang="en">(x2, y2)</span>.</li>
              <li>لازم تتأكد إن نقطة البداية <span class="cg-math-pill" lang="en">(x0, y0)</span> هي اللي ليها <span class="cg-math-pill" lang="en">x</span> أصغر (النقطة اليسرى — لو معكوسين اقلبهم!).</li>
            </ul>
          </div>
          <div class="cg-calm-block is-sage">
            <h3>2) فحص الميل m قبل ما تكتب أي قانون:</h3>
            <div class="cg-formula-box" lang="en">Δx = x2 - x1   |   Δy = y2 - y1   |   m = Δy / Δx</div>
            <ul class="cg-point-steps">
              <li>لو <span class="cg-math-pill" lang="en">0 &lt; m &lt; 1</span> (يعني <span class="cg-math-pill" lang="en">Δy &lt; Δx</span>): دي الحالة القياسية اللي بنمشي فيها <span class="cg-math-pill" lang="en">x + 1</span> كل صف.</li>
              <li>لو <span class="cg-math-pill" lang="en">m &gt; 1</span> (يعني <span class="cg-math-pill" lang="en">Δy &gt; Δx</span>): بنبدّل دور <span class="cg-math-pill" lang="en">x</span> و <span class="cg-math-pill" lang="en">y</span> (وهنشرحها لوحدها في الخطوة 4!).</li>
            </ul>
          </div>
        `;
      }
    },
    {
      id: 'constants',
      short: 'الثوابت وقانون p0',
      kicker: 'الخطوة 2 من 5 — تجهيز هامش الورقة',
      title: 'أول 3 أرقام تحسبهم قبل الجدول (وهيخلّوك تحل المسألة في دقيقة!)',
      lead: 'لما تحسب الثابتين ومعامل القرار الأول p0، هتلاقي الجدول كله مجرد جمع رقم أو طرح رقم — مفيش أسهل من كده!',
      zaitona: 'الزيتونة في جملة واحدة: احفظ الفرق كويس — p0 = 2Δy - Δx (طرح Δx واحدة)، أما ثابت التحديث فهو 2Δy - 2Δx (طرح 2Δx)!',
      render: function () {
        return `
          <div class="cg-calm-block is-amber">
            <h3>1) قانون أول معامل قرار p0 (جه في ميدتيرم 2025 بالنص!):</h3>
            <div class="cg-formula-box" lang="en">p0 = 2·Δy - Δx</div>
          </div>
          <div class="cg-calm-block is-copper">
            <h3>2) الثابتين اللي هنستخدمهم جوه الجدول:</h3>
            <div class="cg-const-grid">
              <div class="cg-const-chip"><span>لو p_k &lt; 0 نجمع:</span><strong>2·Δy</strong></div>
              <div class="cg-const-chip"><span>لو p_k ≥ 0 نجمع:</span><strong>2·Δy - 2·Δx</strong></div>
              <div class="cg-const-chip"><span>عدد صفوف الجدول:</span><strong>Δx</strong></div>
              <div class="cg-const-chip"><span>أول بكسل يُرسم:</span><strong>(x0, y0)</strong></div>
            </div>
          </div>
          <div class="cg-calm-block is-sage">
            <h3>تطبيق سريع على مثال المحاضرة (20, 10) → (30, 18):</h3>
            <ul class="cg-micro-list">
              <li><span class="cg-micro-tag">1</span><div class="cg-micro-body"><span class="cg-math-pill" lang="en">Δx = 30 - 20 = 10</span> و <span class="cg-math-pill" lang="en">Δy = 18 - 10 = 8</span>.</div></li>
              <li><span class="cg-micro-tag">2</span><div class="cg-micro-body"><span class="cg-math-pill" lang="en">p0 = 2(8) - 10 = 16 - 10 = 6</span>.</div></li>
              <li><span class="cg-micro-tag">3</span><div class="cg-micro-body">ثابت السالب: <span class="cg-math-pill" lang="en">2Δy = +16</span> ، وثابت الموجب/الصفر: <span class="cg-math-pill" lang="en">2Δy - 2Δx = 16 - 20 = -4</span>!</div></li>
            </ul>
          </div>
        `;
      }
    },
    {
      id: 'table-rules',
      short: 'قواعد الجدول (0 < m < 1)',
      kicker: 'الخطوة 3 من 5 — قلب الحل في ورقة الإجابة',
      title: 'إزاي تملى كل صف في جدول Bresenham بالتفصيل الممل؟',
      lead: 'في كل صف k من 0 لحد Δx - 1: قيمة x بتزيد 1 دايماً، وبس بنبص على إشارة p_k!',
      zaitona: 'الزيتونة في جملة واحدة: سالب (< 0) = y ثابتة واجمع +2Δy | موجب أو صفر (≥ 0) = y تزيد 1 واجمع (2Δy - 2Δx)!',
      render: function () {
        return `
          <div class="cg-calm-block is-sage">
            <h3>1) لو p_k طلع سالب (&lt; 0):</h3>
            <ul class="cg-point-steps">
              <li>البكسل الجاي: <span class="cg-math-pill" lang="en">(x + 1, y)</span> — يعني <strong>y تفضل ثابتة</strong>!</li>
              <li>معامل القرار الجاي: <span class="cg-math-pill" lang="en">p_(k+1) = p_k + 2·Δy</span>.</li>
            </ul>
          </div>
          <div class="cg-calm-block is-copper">
            <h3>2) لو p_k طلع موجب أو صفر (≥ 0):</h3>
            <ul class="cg-point-steps">
              <li>البكسل الجاي: <span class="cg-math-pill" lang="en">(x + 1, y + 1)</span> — يعني <strong>y تزيد 1</strong>!</li>
              <li>معامل القرار الجاي: <span class="cg-math-pill" lang="en">p_(k+1) = p_k + 2·Δy - 2·Δx</span>.</li>
            </ul>
          </div>
          <div class="cg-calm-block is-amber">
            <h3>3) إمتى نوقف الجدول؟ وازاي تتأكد إن حلك صح 100%؟</h3>
            <p>بنكرر الخطوة <span class="cg-math-pill" lang="en">Δx</span> مرة (من <span class="cg-math-pill" lang="en">k = 0</span> لحد <span class="cg-math-pill" lang="en">k = Δx - 1</span>). ولازم <strong>آخر بكسل يطلع في الجدول هو نقطة النهاية <span class="cg-math-pill" lang="en">(x2, y2)</span> بالظبط</strong> — لو مطلعتش هي، اعرف فوراً إن عندك غلطة جمع وراجعها!</p>
          </div>
        `;
      }
    },
    {
      id: 'steep',
      short: 'حالة الميل > 1 (ميدتيرم 2025!)',
      kicker: 'الخطوة 4 من 5 — التريكة اللي جت في ميدتيرم 2025',
      title: 'تعمل إيه لو جالك خط ميله أكبر من 1 (يعني Δy > Δx)؟',
      lead: 'ده بالظبط اللي جه في سؤال رقم 8 في ميدتيرم 2025: الخط من (2, 3) إلى (5, 8) فيه Δx = 3 و Δy = 5 (يعني m = 5/3 > 1)!',
      zaitona: 'الزيتونة في جملة واحدة: لما Δy > Δx بدّل حرف x مكان y في كل القوانين: امشي y+1 لعدد Δy خطوات، و p0 = 2Δx - Δy!',
      render: function () {
        return `
          <div class="cg-calm-block is-copper">
            <h3>القوانين بعد تبديل دور x و y (لما Δy &gt; Δx):</h3>
            <ul class="cg-micro-list">
              <li><span class="cg-micro-tag">1</span><div class="cg-micro-body"><strong>الخطوة الثابتة:</strong> المرة دي <span class="cg-math-pill" lang="en">y</span> هي اللي بتزيد 1 كل صف لعدد <span class="cg-math-pill" lang="en">Δy</span> خطوات!</div></li>
              <li><span class="cg-micro-tag">2</span><div class="cg-micro-body"><strong>معامل القرار الابتدائي:</strong> <span class="cg-math-pill" lang="en">p0 = 2·Δx - Δy</span>.</div></li>
              <li><span class="cg-micro-tag">3</span><div class="cg-micro-body"><strong>لو p_k &lt; 0:</strong> تفضل <span class="cg-math-pill" lang="en">x</span> ثابتة ← <span class="cg-math-pill" lang="en">(x, y + 1)</span> ونجمع <span class="cg-math-pill" lang="en">+2·Δx</span>.</div></li>
              <li><span class="cg-micro-tag">4</span><div class="cg-micro-body"><strong>لو p_k ≥ 0:</strong> تزيد <span class="cg-math-pill" lang="en">x</span> بـ 1 ← <span class="cg-math-pill" lang="en">(x + 1, y + 1)</span> ونجمع <span class="cg-math-pill" lang="en">2·Δx - 2·Δy</span>.</div></li>
            </ul>
          </div>
        `;
      }
    },
    {
      id: 'traps',
      short: 'أفخاخ الامتحان',
      kicker: 'الخطوة 5 من 5 — أسرار الدرجة النهائية',
      title: 'أشهر 4 أفخاخ في مسائل الخط (+ غلطة سلايد 22)',
      lead: 'خلي بالك من الـ 4 نقط دول ومستحيل تغلط في أي مسألة خط في الامتحان.',
      zaitona: 'الزيتونة في جملة واحدة: رتب النقطة اليسرى الأول، الصفر يدخل مع ≥ 0، واحسب نقطة البداية ضمن العد لما يسألك عن "تالت نقطة مرسومة"!',
      render: function () {
        return `
          <div class="cg-calm-block is-copper">
            <h3>1) فخ النقط المعكوسة (مثلاً من (30, 18) إلى (20, 10)):</h3>
            <p>دايماً ابدأ بالنقطة اللي ليها <span class="cg-math-pill" lang="en">x</span> أصغر (<span class="cg-math-pill" lang="en">(20, 10)</span>) قبل ما تحسب <span class="cg-math-pill" lang="en">Δx</span> و <span class="cg-math-pill" lang="en">Δy</span>!</p>
          </div>
          <div class="cg-calm-block is-sage">
            <h3>2) فخ الصفر (p_k = 0):</h3>
            <p>الشرط الأول هو <span class="cg-math-pill" lang="en">p_k &lt; 0</span> فقط (السالب بس). إذن الصفر <span class="cg-math-pill" lang="en">p_k = 0</span> يدخل مع حالة <span class="cg-math-pill" lang="en">≥ 0</span> (يعني نزوّد y بـ 1 ونجمع <span class="cg-math-pill" lang="en">2Δy - 2Δx</span>).</p>
          </div>
          <div class="cg-calm-block is-amber">
            <h3>3) فخ «النقطة التالتة المرسومة (Third point plotted)» في ميدتيرم 2025:</h3>
            <p>النقطة الأولى المرسومة هي نقطة البداية <span class="cg-math-pill" lang="en">(x0, y0)</span>، التانية هي ناتج <span class="cg-math-pill" lang="en">k = 0</span>، والتالتة هي ناتج <span class="cg-math-pill" lang="en">k = 1</span>!</p>
          </div>
          <div class="cg-calm-block is-copper">
            <h3>4) تنبيه غلطة مطبعية في سلايد 22:</h3>
            <p>سلايد 22 كتبت في أول سطر <span class="cg-math-pill" lang="en">m = Δx / Δy</span> بالغلط — الصح دايماً <span class="cg-math-pill" lang="en">m = Δy / Δx</span> (الميل = فرق الصادات على فرق السينات).</p>
          </div>
        `;
      }
    }
  ];

  const officialLine = solveBresenhamLine(20, 10, 30, 18);

  /* ==========================================================================
     5. 6 Dedicated Solved-Question Tabs (REAL EXAM WORDING + STICKY TABLES!)
     ========================================================================== */
  const SOLVED_QUESTIONS = [
    {
      id: 'q1',
      short: 'مثال المحاضرة تفاعلياً',
      tag: 'سؤال 1 — محاكي مثال المحاضرة خطوة بخطوة (Slides 27–30)',
      examEn: 'Q1: Use Bresenham’s line-drawing algorithm to digitize the line segment with endpoints (20, 10) and (30, 18). Show each decision parameter pk and plotted pixel (xk+1, yk+1).',
      examAr: 'مثال المحاضرة الرسمي! امشي معايا صف بصف (أو اضغط تشغيل تلقائي) وشوف الجدول على الشمال بيتبني قصاد الشرح بالتفصيل الممل على اليمين.',
      given: ['(x1, y1) = (20, 10)', '(x2, y2) = (30, 18)', 'm = 0.8 (< 1)'],
      find: 'All 10 Table Rows (k = 0..9) + Grid Plot',
      render: function (state) {
        const totalSteps = officialLine.steps.length + 1;
        const idx = Math.max(0, Math.min(totalSteps - 1, state.walkIdx));
        const isInit = idx === 0;
        const curStep = isInit ? null : officialLine.steps[idx - 1];

        const dotsHtml = Array.from({ length: totalSteps }, (_, i) => {
          const label = i === 0 ? 'تجهيز' : 'k=' + (i - 1);
          const cls = i === idx ? 'is-active' : i < idx ? 'is-done' : '';
          return `<button type="button" class="cg-walk-dot ${cls}" data-walk-idx="${i}">${label}</button>`;
        }).join('');

        const micro = isInit
          ? [
              ['1', '<strong>تحديد البداية والنهاية:</strong> لأن <span class="cg-math-pill" lang="en">20 &lt; 30</span> نبدأ من <span class="cg-math-pill" lang="en">(x0, y0) = (20, 10)</span> وننتهي عند <span class="cg-math-pill" lang="en">(30, 18)</span>.'],
              ['2', '<strong>حساب Δx و Δy والميل:</strong> <span class="cg-math-pill" lang="en">Δx = 30 - 20 = 10</span> ، <span class="cg-math-pill" lang="en">Δy = 18 - 10 = 8</span> ، <span class="cg-math-pill" lang="en">m = 8/10 = 0.8 &lt; 1</span>.'],
              ['3', '<strong>حساب الثابتين:</strong> ثابت السالب <span class="cg-math-pill" lang="en">2Δy = 2 × 8 = +16</span> ، وثابت الموجب/الصفر <span class="cg-math-pill" lang="en">2Δy - 2Δx = 16 - 20 = -4</span>.'],
              ['4', '<strong>حساب أول معامل قرار:</strong> <span class="cg-math-pill" lang="en">p0 = 2Δy - Δx = 16 - 10 = +6</span> (هنبدأ بيه الصف k = 0).']
            ]
          : [
              ['أ', `<strong>فحص الإشارة والقرار:</strong> واقفين عند <span class="cg-math-pill" lang="en">(${curStep.xPrev}, ${curStep.yPrev})</span> ومعانا <span class="cg-math-pill" lang="en">p_${curStep.k} = ${curStep.pBefore}</span> — ده رقم ${curStep.isNeg ? `<strong>سالب (&lt; 0)</strong> ← x تزيد 1 (<span class="cg-math-pill" lang="en">${curStep.xPrev}+1 = ${curStep.x}</span>) و y تفضل <strong>ثابتة ${curStep.y}</strong>` : `<strong>موجب أو صفر (≥ 0)</strong> ← x تزيد 1 (<span class="cg-math-pill" lang="en">${curStep.xPrev}+1 = ${curStep.x}</span>) و y تزيد 1 (<span class="cg-math-pill" lang="en">${curStep.yPrev}+1 = ${curStep.y}</span>)`} ← البكسل الجديد <span class="cg-math-pill" lang="en">(${curStep.x}, ${curStep.y})</span>.`],
              ['ب', idx === totalSteps - 1
                ? '<strong>نهاية الجدول:</strong> 🏁 وصلنا بالظبط لنقطة النهاية <span class="cg-math-pill" lang="en">(30, 18)</span> بعد 10 خطوات (Δx = 10)!'
                : `<strong>حساب معامل القرار التالي:</strong> نجمع الثابت <span class="cg-math-pill" lang="en">${curStep.isNeg ? '2Δy = +16' : '2Δy - 2Δx = -4'}</span> ← <span class="cg-math-pill" lang="en">p_${curStep.k + 1} = ${curStep.formula}</span>.`
              ]
            ];

        const rowsHtml = officialLine.steps.slice(0, idx).map((st, rIdx) => `
          <tr class="${rIdx === idx - 1 ? 'cg-walk-highlight-row' : ''}">
            <td>${st.k}</td>
            <td class="${st.isNeg ? 'is-neg' : 'is-pos'}">${st.pBefore}</td>
            <td class="is-pixel">(${st.x}, ${st.y})</td>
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
              <article class="cg-step-card ${curStep && curStep.isNeg ? 'is-sage' : ''}">
                <div class="cg-step-card-top">
                  <span class="cg-step-card-head">${isInit ? 'الخطوة 0: تجهيز الثوابت وحساب p0 = 6' : `الصف k = ${curStep.k} (من p_${curStep.k} = ${curStep.pBefore})`}</span>
                  <span class="cg-step-outcome" lang="en">${isInit ? 'Start (20, 10)' : `Pixel (${curStep.x}, ${curStep.y})`}</span>
                </div>
                <ul class="cg-micro-list">
                  ${micro.map(([t, h]) => `<li><span class="cg-micro-tag">${t}</span><div class="cg-micro-body">${h}</div></li>`).join('')}
                </ul>
              </article>

              <div class="cg-plot-card">
                <div class="cg-lab-card-head">
                  <h3 class="cg-lab-card-title">الشبكة الحية للخط (20,10) → (30,18)</h3>
                  <span class="cg-lab-pill is-amber" lang="en">Live Pixel Grid</span>
                </div>
                <div class="cg-svg-stage">${renderLineSvg(officialLine, idx, idx)}</div>
              </div>
            </div>

            <aside class="cg-split-table-sticky">
              <div class="cg-split-table-card">
                <div class="cg-split-table-head">
                  <h4>جدول Bresenham (يتكوّن قصادك صف بصف)</h4>
                  <span class="cg-lab-pill" lang="en">${idx} / 10 rows</span>
                </div>
                ${rowsHtml ? `
                  <div class="cg-trace-table-wrap">
                    <table class="cg-trace-table">
                      <thead><tr><th>k</th><th>p_k</th><th>(x, y)</th></tr></thead>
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
      short: 'ورقة حل مثال المحاضرة',
      tag: 'سؤال 2 — ورقة الإجابة الكاملة لمثال المحاضرة (20,10) → (30,18)',
      examEn: 'Q2: Trace Bresenham’s line algorithm from (20, 10) to (30, 18), writing all constants, decision parameters, the full trace table, and the pixel plot.',
      examAr: 'الحل الكامل بالتفصيل الممل على اليمين والجدول ثابت قصادك على الشمال عشان تربط كل خطوة بصفها فوراً.',
      given: ['(20, 10) → (30, 18)', 'Δx = 10, Δy = 8'],
      find: 'Complete Trace Table + Plot',
      render: function () {
        return renderLineSolution(officialLine, { includePlot: true });
      }
    },
    {
      id: 'q3',
      short: 'ميدتيرم 2025: ميل > 1',
      tag: 'سؤال 3 — سؤال ميدتيرم 2025 الحقيقي (Q8 — حالة m > 1)',
      examEn: 'Q3 (Midterm 2025 Q8): If a line is to be drawn from (2, 3) to (5, 8) using Bresenham’s line drawing algorithm, trace all pixels and find the THIRD point to be plotted.',
      examAr: 'ده سؤال ميدتيرم 2025 بالنص! لأن Δy = 5 أكبر من Δx = 3 (يعني الميل أكبر من 1)، هنبدّل دور x و y ونمشي y+1 في كل خطوة!',
      given: ['(x1, y1) = (2, 3)', '(x2, y2) = (5, 8)', 'm = 5/3 > 1 (Steep!)'],
      find: 'Full Table + 3rd Plotted Point = (3, 5)',
      render: function () {
        const sol = solveBresenhamLine(2, 3, 5, 8);
        return `
          ${renderLineSolution(sol, { includePlot: true })}
          <div class="cg-zaitona-box">
            <span class="cg-zaitona-head">إجابة سؤال الاختياري في ميدتيرم 2025:</span>
            <p>النقط المرسومة بالترتيب: الأولى (البداية) <span class="cg-math-pill" lang="en">(2, 3)</span> ← الثانية (k=0) <span class="cg-math-pill" lang="en">(3, 4)</span> ← <strong>الثالثة (k=1) هي <span class="cg-math-pill" lang="en">(3, 5)</span></strong> (الاختيار a)!</p>
          </div>
        `;
      }
    },
    {
      id: 'q4',
      short: 'نقطتين معكوستين',
      tag: 'سؤال 4 — فكرة النقط المعكوسة (x1 > x2)',
      examEn: 'Q4: Apply Bresenham’s line algorithm to digitize the line segment from (15, 12) to (9, 8).',
      examAr: 'خد بالك إن x1 = 15 أكبر من x2 = 9! أول خطوة لازم نعكس النقطتين عشان نبدأ من النقطة اليسرى (9, 8) ونوصل لـ (15, 12).',
      given: ['Given: (15, 12) → (9, 8)', 'Swap to: (9, 8) → (15, 12)'],
      find: 'Sorted Left Start + Full Table',
      render: function () {
        return renderLineSolution(solveBresenhamLine(15, 12, 9, 8), { includePlot: true });
      }
    },
    {
      id: 'q5',
      short: 'فخ الصفر (p_k = 0)',
      tag: 'سؤال 5 — فخ امتحان: لما p_k تساوي صفر بالظبط!',
      examEn: 'Q5: Digitize the line from (1, 1) to (7, 4) using Bresenham’s algorithm. Clearly demonstrate how p_k = 0 is handled.',
      examAr: 'هنا Δx = 6 و Δy = 3 (الميل 0.5 بالظبط!) فهتلاقي p0 = 0 وبتتكرر صفر تاني جوه الجدول — شوف إزاي الصفر دايماً يدخل مع ≥ 0!',
      given: ['(1, 1) → (7, 4)', 'Δx = 6, Δy = 3, m = 0.5'],
      find: 'Exact Handling of p_k = 0',
      render: function () {
        return renderLineSolution(solveBresenhamLine(1, 1, 7, 4), { includePlot: true });
      }
    },
    {
      id: 'q6',
      short: 'مسائل قصيرة (الميل والتقريب)',
      tag: 'سؤال 6 — أسئلة قصيرة من ميدتيرم 2025 (الميل، المعادلة، والتقريب)',
      examEn: 'Q6: (a) Find the slope m and y-intercept b for the line joining (1, 2) and (3, 4). (b) What integer pixel represents the computed position (10.48, 20.51), and what visual artifact does rounding produce?',
      examAr: 'سؤالين مباشرين من السلايدات ومن ميدتيرم 2025 — كل تفصيلة مشروحة بالراحة.',
      given: ['y = mx + b', 'Rounding to Integers'],
      find: 'm, b, Rounded Pixel & Artifact Name',
      render: function () {
        return `
          <div class="cg-calm-block is-copper">
            <h3>الجزء (a): حساب الميل m والجزء المقطوع b بين (1, 2) و (3, 4)</h3>
            <ul class="cg-micro-list">
              <li><span class="cg-micro-tag">1</span><div class="cg-micro-body"><strong>الميل m:</strong> <span class="cg-math-pill" lang="en">m = (y2 - y1) / (x2 - x1) = (4 - 2) / (3 - 1) = 2 / 2 = 1</span>.</div></li>
              <li><span class="cg-micro-tag">2</span><div class="cg-micro-body"><strong>الجزء المقطوع b:</strong> <span class="cg-math-pill" lang="en">b = y1 - m·x1 = 2 - (1 × 1) = 1</span>.</div></li>
              <li><span class="cg-micro-tag">3</span><div class="cg-micro-body"><strong>معادلة الخط:</strong> <span class="cg-math-pill" lang="en">y = x + 1</span>.</div></li>
            </ul>
          </div>
          <div class="cg-calm-block is-sage">
            <h3>الجزء (b): تقريب (10.48, 20.51) وتأثير الـ Jaggies</h3>
            <ul class="cg-micro-list">
              <li><span class="cg-micro-tag">1</span><div class="cg-micro-body"><span class="cg-math-pill" lang="en">10.48</span> أقرب لـ <span class="cg-math-pill" lang="en">10</span>، و <span class="cg-math-pill" lang="en">20.51</span> أقرب لـ <span class="cg-math-pill" lang="en">21</span> ← إذن البكسل هو <span class="cg-math-pill" lang="en">(10, 21)</span>.</div></li>
              <li><span class="cg-micro-tag">2</span><div class="cg-micro-body">التأثير المشرشر الناتج عن التقريب اسمه <strong>Stair-step effect (The Jaggies)</strong>.</div></li>
            </ul>
          </div>
        `;
      }
    }
  ];

  /* ==========================================================================
     6. 12 Exam Practice Questions (Including Real Midterm 2025 Questions!)
     ========================================================================== */
  const EXAM_BANK = [
    {
      q: '1. [Midterm 2025 Q1] The basic geometric structures that describe a scene on display are called:',
      opts: ['Attributes', 'Output primitives', 'Lines', 'Curves'],
      ans: 1,
      exp: 'الهياكل الهندسية الأساسية لوصف المشهد هي Output primitives.'
    },
    {
      q: '2. [Midterm 2025 Q2] What is the formula for calculating the slope m of a line?',
      opts: ['m = dy / dx', 'm = dx / dy', 'y = mx + c', 'None of the above'],
      ans: 0,
      exp: 'الميل هو فرق الصادات على فرق السينات: m = Δy / Δx.'
    },
    {
      q: '3. [Midterm 2025 Q5] In the line equation y = mx + b, what is b?',
      opts: ['The x-intercept', 'The height at which the line crosses the y-axis (y-intercept)', 'The slope of the line', 'The pixel depth'],
      ans: 1,
      exp: 'b هو الجزء المقطوع من محور الصادات (y-intercept).'
    },
    {
      q: '4. [Midterm 2025 Q14] Equation of initial decision parameter p0 for Bresenham’s line algorithm (0 < m < 1) is:',
      opts: ['p0 = Δy - Δx', 'p0 = 2Δy - Δx', 'p0 = 2Δy - 2Δx', 'p0 = Δy - 2Δx'],
      ans: 1,
      exp: 'قانون البداية هو p0 = 2Δy - Δx.'
    },
    {
      q: '5. [Midterm 2025 Q20] What is the primary input for Bresenham’s Line Algorithm?',
      opts: ['Radius and center point', 'Two endpoints of the line', 'Major and minor axes', 'Angle and distance'],
      ans: 1,
      exp: 'المدخل الأساسي هو نقطتي البداية والنهاية للخط (Two endpoints).'
    },
    {
      q: '6. [Midterm 2025 Q18] Slope of the line joining (1, 2) and (3, 4) is:',
      opts: ['0', '1', '2', '3'],
      ans: 1,
      exp: 'm = (4 - 2) / (3 - 1) = 2 / 2 = 1.'
    },
    {
      q: '7. [Midterm 2025 Q8] If a line is drawn from (2, 3) to (5, 8) using Bresenham’s algorithm, the third point plotted is:',
      opts: ['(3, 5)', '(3, 6)', '(4, 7)', '(4, 8)'],
      ans: 0,
      exp: 'لأن Δy=5 > Δx=3: الأولى (2,3)، الثانية k=0 (p0=1 ≥ 0 → (3,4), p1=-3)، الثالثة k=1 (p1=-3 < 0 → (3,5))!'
    },
    {
      q: '8. Why is Bresenham’s line algorithm faster than basic slope-intercept plotting?',
      opts: ['It uses trigonometric functions', 'It uses ONLY incremental integer calculations (addition/subtraction)', 'It skips endpoints', 'It uses floating-point division at every pixel'],
      ans: 1,
      exp: 'ميزة Bresenham الجوهرية هي استخدام أعداد صحيحة فقط (Incremental integer calculations).'
    },
    {
      q: '9. Rounding computed float coordinates like (10.48, 20.51) to integer pixels causes:',
      opts: ['Color bleeding', 'Stair-step appearance ("the jaggies")', 'Memory overflow', 'Polar distortion'],
      ans: 1,
      exp: 'التقريب لأقرب بكسل صحيح يسبب مظهر السلم المشرشر (The Jaggies).'
    },
    {
      q: '10. In Bresenham’s algorithm (0 < m < 1), if pk = 0 at pixel (xk, yk), what is the next pixel?',
      opts: ['(xk + 1, yk)', '(xk + 1, yk + 1)', '(xk, yk + 1)', '(xk + 1, yk - 1)'],
      ans: 1,
      exp: 'الصفر يدخل مع حالة Otherwise (pk ≥ 0) فتزيد y بـ 1 ويبقى البكسل (xk + 1, yk + 1).'
    },
    {
      q: '11. For the official example (20, 10) to (30, 18), what are (p0, 2Δy, 2Δy - 2Δx)?',
      opts: ['(6, 16, -4)', '(8, 16, -4)', '(6, 20, -4)', '(-4, 16, 6)'],
      ans: 0,
      exp: 'Δx=10, Δy=8 → p0 = 16 - 10 = 6، و 2Δy = 16، و 2Δy - 2Δx = 16 - 20 = -4.'
    },
    {
      q: '12. How many times is Step 4 repeated in Bresenham’s line algorithm for (0 < m < 1)?',
      opts: ['Δy times', 'Δx times', 'Δx + Δy times', '2·Δx times'],
      ans: 1,
      exp: 'الخطوة 5 في السلايد: Repeat step 4 Δx times (من k=0 إلى k=Δx-1).'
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
    solver: { x1: 20, y1: 10, x2: 30, y2: 18 },
    examIdx: 0,
    examAnswers: {},
    fontScale: Number(storage.getItem(FONT_KEY)) || 1
  };

  function stopAutoPlay() {
    if (autoPlayTimer) {
      window.clearInterval(autoPlayTimer);
      autoPlayTimer = null;
    }
    state.autoPlaying = false;
  }

  function markVisited(kind, index) {
    const arr = kind === 'law' ? progress.laws : progress.questions;
    if (!arr.includes(index)) {
      arr.push(index);
      saveProgress(progress);
    }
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
                 <span>جرب تحل أي مسألة خط في الحاسبة</span>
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
    const sol = solveBresenhamLine(s.x1, s.y1, s.x2, s.y2);
    return `
      <article class="cg-calm-sheet">
        <header class="cg-calm-head">
          <span class="cg-calm-kicker">حاسبة مساعدة لخوارزمية Bresenham</span>
          <h2 class="cg-calm-title">اكتب أي نقطتين وشوف الحل بالتفصيل الممل والجدول الثابت على الشمال</h2>
        </header>

        <form id="cg-line-solver-form" class="cg-solver-inputs">
          <div class="cg-field"><label for="cg-l-x1">x1</label><input id="cg-l-x1" type="number" min="-40" max="80" value="${s.x1}"></div>
          <div class="cg-field"><label for="cg-l-y1">y1</label><input id="cg-l-y1" type="number" min="-40" max="80" value="${s.y1}"></div>
          <div class="cg-field"><label for="cg-l-x2">x2</label><input id="cg-l-x2" type="number" min="-40" max="80" value="${s.x2}"></div>
          <div class="cg-field"><label for="cg-l-y2">y2</label><input id="cg-l-y2" type="number" min="-40" max="80" value="${s.y2}"></div>
          <button type="submit" class="cg-step-btn is-primary" style="min-height:42px;justify-content:center">
            <i data-lucide="calculator" aria-hidden="true"></i>
            <span>احسب وارسم</span>
          </button>
        </form>

        <div class="cg-preset-bar">
          <span class="cg-preset-label">أمثلة جاهزة:</span>
          <button type="button" class="cg-preset-btn" data-l-preset="20,10,30,18">المحاضرة (20,10)→(30,18)</button>
          <button type="button" class="cg-preset-btn" data-l-preset="2,3,5,8">ميدتيرم 2025 (2,3)→(5,8)</button>
          <button type="button" class="cg-preset-btn" data-l-preset="15,12,9,8">معكوسة (15,12)→(9,8)</button>
          <button type="button" class="cg-preset-btn" data-l-preset="1,1,7,4">فخ الصفر (1,1)→(7,4)</button>
        </div>

        ${renderLineSolution(sol, { includePlot: true })}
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
          <button type="button" class="cg-preset-btn" id="cg-l-exam-reset">إعادة الاختبار</button>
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
    const mount = document.getElementById('cg-line-mount');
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
            <span>تقدمك في إتقان رسم الخط (${stats.done} / ${stats.total} خطوة وسؤال)</span>
          </span>
          <div class="cg-mastery-prog-bar" aria-hidden="true">
            <div class="cg-mastery-prog-fill" style="width:${stats.pct}%"></div>
          </div>
          <span class="cg-mastery-prog-pct" lang="en">${stats.pct}%</span>
        </div>

        <nav class="cg-mastery-nav" role="tablist" aria-label="الأقسام الرئيسية لدليل رسم الخط">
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
          <h1>الدليل الشامل لحل مسائل رسم الخط (Bresenham Line)</h1>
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

    // Live hover/click sync between right step cards and sticky left table rows
    const clearSync = split => { if (split) split.querySelectorAll('.is-sync-active').forEach(el => el.classList.remove('is-sync-active')); };
    const highlightSync = (split, k) => {
      if (!split || k == null) return;
      clearSync(split);
      split.querySelector(`[data-sync-k="${k}"]`)?.classList.add('is-sync-active');
      split.querySelector(`[data-sync-row-k="${k}"]`)?.classList.add('is-sync-active');
    };

    const mount = document.getElementById('cg-line-mount');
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
      if (walkDeltaBtn) { stopAutoPlay(); state.walkIdx = Math.max(0, Math.min(officialLine.steps.length, state.walkIdx + parseInt(walkDeltaBtn.dataset.walkDelta, 10))); render(); return; }

      if (event.target.closest('#cg-walk-autoplay')) {
        if (state.autoPlaying) { stopAutoPlay(); render(); }
        else {
          if (state.walkIdx >= officialLine.steps.length) state.walkIdx = 0;
          state.autoPlaying = true;
          render();
          autoPlayTimer = window.setInterval(() => {
            if (state.walkIdx < officialLine.steps.length) { state.walkIdx += 1; render(); }
            else { stopAutoPlay(); render(); }
          }, 1600);
        }
        return;
      }

      const presetBtn = event.target.closest('[data-l-preset]');
      if (presetBtn) {
        const p = presetBtn.dataset.lPreset.split(',').map(Number);
        state.solver = { x1: p[0], y1: p[1], x2: p[2], y2: p[3] };
        render();
        return;
      }

      const examIdxBtn = event.target.closest('[data-exam-idx]');
      if (examIdxBtn) { state.examIdx = parseInt(examIdxBtn.dataset.examIdx, 10); render(); return; }

      const examDeltaBtn = event.target.closest('[data-exam-delta]');
      if (examDeltaBtn) { state.examIdx = Math.max(0, Math.min(EXAM_BANK.length - 1, state.examIdx + parseInt(examDeltaBtn.dataset.examDelta, 10))); render(); return; }

      if (event.target.closest('#cg-l-exam-reset')) { state.examAnswers = {}; state.examIdx = 0; render(); return; }

      const examOptBtn = event.target.closest('[data-exam-q]');
      if (examOptBtn) {
        const qIdx = parseInt(examOptBtn.dataset.examQ, 10);
        const oIdx = parseInt(examOptBtn.dataset.examOpt, 10);
        if (!Object.prototype.hasOwnProperty.call(state.examAnswers, qIdx)) { state.examAnswers[qIdx] = oIdx; render(); }
      }
    });

    mount.addEventListener('submit', event => {
      if (event.target && event.target.id === 'cg-line-solver-form') {
        event.preventDefault();
        state.solver = {
          x1: Number(document.getElementById('cg-l-x1')?.value || 0),
          y1: Number(document.getElementById('cg-l-y1')?.value || 0),
          x2: Number(document.getElementById('cg-l-x2')?.value || 6),
          y2: Number(document.getElementById('cg-l-y2')?.value || 4)
        };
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
