/* Calm, Exhaustive Exam Mastery Guide for 3D Transformations (CS222 · Chapter 5 / Lecture 9) */
(function () {
  'use strict';

  const engine = window.CG_TRANSFORM_3D_ENGINE;
  const visuals = window.CG_VISUALS || {};
  const FONT_KEY = 'sem2_cg_slide_font_scale';
  const PROG_KEY = 'sem2_cg_t3d_mastery_v1';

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

  function renderCssMatrix(rows, label, hlMap) {
    const cols = rows[0] ? rows[0].length : 4;
    const cells = rows.map((r, ri) => r.map((v, ci) => {
      const tone = hlMap && hlMap[`${ri},${ci}`] ? ` ${hlMap[`${ri},${ci}`]}` : '';
      return `<span class="cg-mat-cell${tone}">${esc(v)}</span>`;
    }).join('')).join('');
    return `
      <div class="cg-mat-block">
        ${label ? `<span class="cg-mat-caption" lang="en">${esc(label)}</span>` : ''}
        <div class="cg-mat-bracket" style="--mat-cols:${cols}" lang="en" dir="ltr">${cells}</div>
      </div>
    `;
  }

  function refreshIcons(scope) {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      try { window.lucide.createIcons(scope ? { root: scope } : {}); } catch (_) { window.lucide.createIcons(); }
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
    try { storage.setItem(PROG_KEY, JSON.stringify(prog)); } catch (_) {}
  }

  function syncThemeButtons() {
    const active = document.documentElement.getAttribute('data-theme') || 'dark';
    document.querySelectorAll('[data-theme-btn]').forEach(btn => {
      const isCur = btn.dataset.themeBtn === active;
      btn.classList.toggle('is-active', isCur);
      btn.setAttribute('aria-pressed', String(isCur));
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

  /* ==========================================================================
     1. 5 Calm, One-At-A-Time Law Lessons for 3D Transformations
     ========================================================================== */
  const LAW_LESSONS = [
    {
      id: 'rhs-4x4',
      short: 'اليد اليمنى و 4×4',
      kicker: 'الخطوة 1 من 5 — أساس الفضاء ثلاثي الأبعاد',
      title: 'قاعدة اليد اليمنى (Right-Hand System) والإحداثيات المتجانسة 4×4',
      lead: 'نفس فكرة 2D بس زودنا محور العمق Z، فالنقطة بقت 4 عناصر والمصفوفة بقت 4×4!',
      zaitona: 'الزيتونة: في Right-Hand System الإبهام على +Z الموجب (لبرّه ناحية المشاهد)، والنقطة [x, y, z, 1]^T تتضرب في مصفوفة 4×4!',
      render: function () {
        const mP = renderCssMatrix([['x'], ['y'], ['z'], ['1']], 'Point P (4×1)', { '3,0': 'is-sage' });
        const mM = renderCssMatrix([['r11', 'r12', 'r13', 'tx'], ['r21', 'r22', 'r23', 'ty'], ['r31', 'r32', 'r33', 'tz'], ['0', '0', '0', '1']], 'M (4×4)', { '0,3': 'is-hl', '1,3': 'is-hl', '2,3': 'is-hl', '3,3': 'is-sage' });
        const mOut = renderCssMatrix([["x'"], ["y'"], ["z'"], ['1']], "P'");
        return `
          <div class="cg-calm-block is-copper">
            <h3>1) نظام الإحداثيات ثلاثي الأبعاد (Right-Hand Reference System)</h3>
            <ul class="cg-point-steps">
              <li>محور <span class="cg-math-pill" lang="en">+X</span> لليمين، ومحور <span class="cg-math-pill" lang="en">+Y</span> لأعلى، ومحور <span class="cg-math-pill" lang="en">+Z</span> للخارج نحو المشاهد (قاعدة اليد اليمنى).</li>
              <li>الدوران الموجب (<span class="cg-math-pill" lang="en">+θ</span>) حول أي محور يكون <strong>عكس عقارب الساعة</strong> لما تبص على طول المحور الموجب في اتجاه الأصل!</li>
            </ul>
          </div>
          <div class="cg-calm-block is-sage">
            <h3>2) الإحداثيات المتجانسة في 3D (Homogeneous 4×4)</h3>
            <div class="cg-mat-eq">${mOut}<span class="cg-mat-op">=</span>${mM}<span class="cg-mat-op">×</span>${mP}</div>
            <ul class="cg-point-steps">
              <li>الصف الرابع دائماً ثابت: <span class="cg-math-pill" lang="en">0 , 0 , 0 , 1</span>.</li>
              <li>العمود الرابع دايماً مسؤول عن <strong>الإزاحة (tx, ty, tz)</strong>.</li>
            </ul>
          </div>
        `;
      }
    },
    {
      id: 't3d',
      short: 'الإزاحة 3D ومعكوسها',
      kicker: 'الخطوة 2 من 5 — أبسط مصفوفة 4×4',
      title: 'الإزاحة ثلاثية الأبعاد (3D Translation) ومصفوفتها العكسية',
      lead: 'زي 2D بالظبط بس بنضيف عنصر تالت tz في العمود الرابع!',
      zaitona: 'الزيتونة: مصفوفة الوحدة 4×4 وحط (tx, ty, tz) في العمود الرابع؛ ومعكوسها T(-tx, -ty, -tz)!',
      render: function () {
        const mT = renderCssMatrix([['1', '0', '0', 'tx'], ['0', '1', '0', 'ty'], ['0', '0', '1', 'tz'], ['0', '0', '0', '1']], 'T(tx, ty, tz)', { '0,3': 'is-hl', '1,3': 'is-hl', '2,3': 'is-hl' });
        const mTinv = renderCssMatrix([['1', '0', '0', '-tx'], ['0', '1', '0', '-ty'], ['0', '0', '1', '-tz'], ['0', '0', '0', '1']], 'T⁻¹', { '0,3': 'is-sage', '1,3': 'is-sage', '2,3': 'is-sage' });
        return `
          <div class="cg-calm-block is-copper">
            <h3>1) مصفوفة الإزاحة 4×4 ومعكوسها</h3>
            <div class="cg-mat-eq">${mT}<span class="cg-mat-op">↔</span>${mTinv}</div>
            <ul class="cg-point-steps">
              <li>المعادلات المباشرة: <span class="cg-math-pill" lang="en">x' = x + tx</span> ، <span class="cg-math-pill" lang="en">y' = y + ty</span> ، <span class="cg-math-pill" lang="en">z' = z + tz</span>.</li>
              <li>المعكوس <span class="cg-math-pill" lang="en">T⁻¹ = T(-tx, -ty, -tz)</span> يحقق <span class="cg-math-pill" lang="en">T · T⁻¹ = I_(4×4)</span>.</li>
            </ul>
          </div>
        `;
      }
    },
    {
      id: 's3d',
      short: 'التحجيم 3D والنقطة الثابتة',
      kicker: 'الخطوة 3 من 5 — التكبير والتصغير في الفضاء',
      title: 'التحجيم ثلاثي الأبعاد (3D Scaling): حول الأصل وحول نقطة ثابتة (xf, yf, zf)',
      lead: 'نحط معاملات التحجيم (sx, sy, sz) على القطر الرئيسي — والمقلوب للمعكوس!',
      zaitona: 'الزيتونة: لو s > 1 تكبير (Magnification)، ولو 0 < s < 1 تصغير (Reduction)، ومعكوس S(sx,sy,sz) هو S(1/sx, 1/sy, 1/sz)!',
      render: function () {
        const mS = renderCssMatrix([['sx', '0', '0', '0'], ['0', 'sy', '0', '0'], ['0', '0', 'sz', '0'], ['0', '0', '0', '1']], 'S(sx, sy, sz)', { '0,0': 'is-hl', '1,1': 'is-hl', '2,2': 'is-hl' });
        const mSinv = renderCssMatrix([['1/sx', '0', '0', '0'], ['0', '1/sy', '0', '0'], ['0', '0', '1/sz', '0'], ['0', '0', '0', '1']], 'S⁻¹', { '0,0': 'is-sage', '1,1': 'is-sage', '2,2': 'is-sage' });
        return `
          <div class="cg-calm-block is-copper">
            <h3>1) مصفوفة التحجيم حول الأصل ومعكوسها (4×4)</h3>
            <div class="cg-mat-eq">${mS}<span class="cg-mat-op">↔</span>${mSinv}</div>
            <ul class="cg-point-steps">
              <li><strong>Uniform Scaling:</strong> عندما <span class="cg-math-pill" lang="en">sx = sy = sz</span> (يحافظ على نسب الشكل).</li>
              <li><strong>Differential Scaling:</strong> عندما تختلف المعاملات (يمطّ أو يضغط الشكل).</li>
            </ul>
          </div>
          <div class="cg-calm-block is-sage">
            <h3>2) التحجيم حول نقطة ثابتة (xf, yf, zf) — المصفوفة المركّبة 4×4</h3>
            <div class="cg-mat-eq">${renderCssMatrix([['sx', '0', '0', 'xf(1-sx)'], ['0', 'sy', '0', 'yf(1-sy)'], ['0', '0', 'sz', 'zf(1-sz)'], ['0', '0', '0', '1']], 'M = T(xf,yf,zf) · S · T(-xf,-yf,-zf)', { '0,0': 'is-hl', '1,1': 'is-hl', '2,2': 'is-hl', '0,3': 'is-sage', '1,3': 'is-sage', '2,3': 'is-sage' })}</div>
            <p>أو تحلها بـ 3 خطوات بسيطة: اطرح <span class="cg-math-pill" lang="en">(xf, yf, zf)</span> ← اضرب في <span class="cg-math-pill" lang="en">(sx, sy, sz)</span> ← اجمع <span class="cg-math-pill" lang="en">(xf, yf, zf)</span>!</p>
          </div>
        `;
      }
    },
    {
      id: 'r3d',
      short: 'الدوران حول X و Y و Z',
      kicker: 'الخطوة 4 من 5 — سر الـ Cyclic Order وفخ محور Y!',
      title: 'الدوران ثلاثي الأبعاد: Rx (Pitch) و Ry (Yaw) و Rz (Roll)',
      lead: 'أهم نقطة في المحاضرة التاسعة كلها: لما تدور حول محور، إحداثي المحور ده بيفضل ثابت (1 في القطر وأصفار في صفه وعموده)، والاتنين التانيين بيدوروا حسب الترتيب الدوري!',
      zaitona: 'الزيتونة الذهبية: احفظ الدائرة X → Y → Z → X! في Rz و Rx السالب (-sin) فوق يمين، لكن في Ry (لأن Z قبل X) الموجب (+sin) فوق يمين والسالب (-sin) تحت شمال!',
      render: function () {
        const cycSvg = visuals['3d-cyclic-axes'] ? visuals['3d-cyclic-axes'].svg() : '';
        const mRz = renderCssMatrix([['cosθ', '-sinθ', '0', '0'], ['sinθ', 'cosθ', '0', '0'], ['0', '0', '1', '0'], ['0', '0', '0', '1']], 'Rz(θ) · Roll (Z Fixed)', { '2,2': 'is-sage', '0,1': 'is-hl', '1,0': 'is-hl' });
        const mRx = renderCssMatrix([['1', '0', '0', '0'], ['0', 'cosθ', '-sinθ', '0'], ['0', 'sinθ', 'cosθ', '0'], ['0', '0', '0', '1']], 'Rx(θ) · Pitch (X Fixed)', { '0,0': 'is-sage', '1,2': 'is-hl', '2,1': 'is-hl' });
        const mRy = renderCssMatrix([['cosθ', '0', '+sinθ', '0'], ['0', '1', '0', '0'], ['-sinθ', '0', 'cosθ', '0'], ['0', '0', '0', '1']], 'Ry(θ) · Yaw (Y Fixed!)', { '1,1': 'is-sage', '0,2': 'is-amber', '2,0': 'is-amber' });
        return `
          <div class="cg-calm-block is-copper">
            <h3>1) الدوران حول Z (Roll) — z ثابت:</h3>
            <div class="cg-mat-eq">${mRz}</div>
            <div class="cg-formula-box" lang="en">x' = x cos θ - y sin θ ,  y' = x sin θ + y cos θ ,  z' = z</div>
          </div>
          <div class="cg-calm-block is-sage">
            <h3>2) الدوران حول X (Pitch) — x ثابت:</h3>
            <div class="cg-mat-eq">${mRx}</div>
            <div class="cg-formula-box" lang="en">x' = x ,  y' = y cos θ - z sin θ ,  z' = y sin θ + z cos θ</div>
          </div>
          <div class="cg-calm-block is-amber">
            <h3>3) الدوران حول Y (Yaw) — y ثابت (انتبه للإشارة المعكوسة!):</h3>
            <div class="cg-mat-eq">${mRy}</div>
            <div class="cg-formula-box" lang="en">x' = x cos θ + z sin θ ,  y' = y ,  z' = -x sin θ + z cos θ</div>
          </div>
          ${cycSvg ? `<div class="cg-visual-box"><div class="cg-visual-svg-wrap">${cycSvg}</div></div>` : ''}
        `;
      }
    },
    {
      id: 'inverses-traps',
      short: 'المعكوسات وأفخاخ الامتحان',
      kicker: 'الخطوة 5 من 5 — المراجعة النهائية لشابتر 5',
      title: 'المصفوفات العكسية (Orthogonal Transpose) وأهم أفخاخ 3D في الفاينل',
      lead: 'كل مصفوفة دوران 3D هي مصفوفة متعامدة (Orthogonal) — يعني معكوسها هو نفسه مدوّرها (Transpose) بدون أي حسابات!',
      zaitona: 'الزيتونة: R⁻¹(θ) = R(-θ) = Rᵀ(θ)، وفي التركيب معكوس (A·B·C)⁻¹ = C⁻¹·B⁻¹·A⁻¹ (نعكس الترتيب!).',
      render: function () {
        return `
          <div class="cg-calm-block is-copper">
            <h3>ملخص جدول المعكوسات 4×4 (سؤال امتحان مضمون)</h3>
            <ul class="cg-point-steps">
              <li><strong>الإزاحة:</strong> <span class="cg-math-pill" lang="en">T⁻¹(tx, ty, tz) = T(-tx, -ty, -tz)</span> (نعكس الإشارات).</li>
              <li><strong>التحجيم:</strong> <span class="cg-math-pill" lang="en">S⁻¹(sx, sy, sz) = S(1/sx, 1/sy, 1/sz)</span> (نقلب المعاملات).</li>
              <li><strong>الدوران:</strong> <span class="cg-math-pill" lang="en">R⁻¹(θ) = R(-θ) = Rᵀ(θ)</span> (نبدّل الصفوف والأعمدة أو نعكس الزاوية).</li>
            </ul>
          </div>
          <div class="cg-calm-block is-amber">
            <h3>أشهر 3 أفخاخ في أسئلة 3D:</h3>
            <ul class="cg-point-steps">
              <li>نسيان إن مصفوفات 3D مقاسها <strong>4×4</strong> (مش 3×3 زي 2D!).</li>
              <li>كتابة <span class="cg-math-pill" lang="en">-sin θ</span> في الصف الأول لـ <span class="cg-math-pill" lang="en">Ry</span> — الصح <span class="cg-math-pill" lang="en">+sin θ</span> فوق و <span class="cg-math-pill" lang="en">-sin θ</span> تحت!</li>
              <li>تغيير إحداثي المحور الذي ندور حوله — لازم يفضل <strong>ثابت 100%</strong>!</li>
            </ul>
          </div>
        `;
      }
    }
  ];

  /* ==========================================================================
     2. 5 Worked 3D Numerical Problems (Live-Computed via CG_TRANSFORM_3D_ENGINE)
     ========================================================================== */
  const SOLVED_QUESTIONS = [
    {
      id: 'q1',
      short: 'إزاحة 3D والمعكوس',
      tag: 'سؤال 1 — 3D Translation + التحقق بالمصفوفة العكسية',
      examEn: 'Q1: Translate the 3D point P(2, 3, 4) by translation vector T(5, -2, 3) using a 4×4 homogeneous matrix, then verify by applying T⁻¹.',
      examAr: 'إزاحة نقطة ثلاثية الأبعاد بمصفوفة 4×4 والتحقق إن T⁻¹ بترجعنا لنفس نقطة البداية (2, 3, 4).',
      given: ['P(2, 3, 4)', 'T(5, -2, 3)'],
      find: "P'(7, 1, 7) & Verify T⁻¹",
      render: function () {
        const res = engine.solveOperation('translate', { tx: 5, ty: -2, tz: 3 }, [2, 3, 4]);
        return engine.renderSolverResultHtml(res, true);
      }
    },
    {
      id: 'q2',
      short: 'دوران حول Z و X بـ 90°',
      tag: 'سؤال 2 — 3D Rotation about Z-Axis (Roll) & X-Axis (Pitch)',
      examEn: 'Q2: Rotate point P(2, 3, 4) by 90° counterclockwise about the Z-axis (Roll), and compare with rotating the same point by 90° about the X-axis (Pitch).',
      examAr: 'لاحظ كيف يثبت z = 4 عند الدوران حول Z، بينما يثبت x = 2 عند الدوران حول X!',
      given: ['P(2, 3, 4)', 'θ = 90° CCW'],
      find: "Rz(90°) → (-3, 2, 4) | Rx(90°) → (2, -4, 3)",
      render: function () {
        const resZ = engine.solveOperation('rz', { deg: 90 }, [2, 3, 4]);
        const resX = engine.solveOperation('rx', { deg: 90 }, [2, 3, 4]);
        return `
          <div class="cg-calm-block is-sage"><h3>أولاً: الدوران حول محور Z بزاوية 90° (z يظل ثابتاً = 4)</h3></div>
          ${engine.renderSolverResultHtml(resZ, false)}
          <div class="cg-calm-block is-amber"><h3>ثانياً: الدوران حول محور X بزاوية 90° (x يظل ثابتاً = 2)</h3></div>
          ${engine.renderSolverResultHtml(resX, false)}
        `;
      }
    },
    {
      id: 'q3',
      short: 'دوران حول Y بـ 90° (فخ الإشارة!)',
      tag: 'سؤال 3 — 3D Rotation about Y-Axis (Yaw — +sin θ in Row 1!)',
      examEn: 'Q3: Rotate point P(1, 2, 3) by 90° counterclockwise about the Y-axis using the 4×4 Ry matrix, and verify using Ry⁻¹ = Ryᵀ.',
      examAr: 'أهم مسألة لتثبيت فخ إشارة sin θ في محور Y: لاحظ إن x\' = z = 3 و z\' = -x = -1 بينما y = 2 ثابت!',
      given: ['P(1, 2, 3)', 'Ry(90°)'],
      find: "P'(3, 2, -1) & Verify Ryᵀ",
      render: function () {
        const res = engine.solveOperation('ry', { deg: 90 }, [1, 2, 3]);
        return engine.renderSolverResultHtml(res, true);
      }
    },
    {
      id: 'q4',
      short: 'تحجيم 3D حول نقطة ثابتة',
      tag: 'سؤال 4 — 3D Fixed-Point Scaling about (1, 1, 1)',
      examEn: 'Q4: Scale the 3D point P(3, 2, 4) by factors (sx=2, sy=3, sz=2) relative to the fixed point (xf, yf, zf) = (1, 1, 1).',
      examAr: 'تطبيق ساندوتش التحجيم ثلاثي الأبعاد T(1,1,1)·S(2,3,2)·T(-1,-1,-1) بمصفوفة 4×4.',
      given: ['P(3, 2, 4)', 'Fixed (1, 1, 1)', 'S(2, 3, 2)'],
      find: "P'(5, 4, 7)",
      render: function () {
        const res = engine.solveOperation('fixedScale', { xf: 1, yf: 1, zf: 1, sx: 2, sy: 3, sz: 2 }, [3, 2, 4]);
        return engine.renderSolverResultHtml(res, true);
      }
    },
    {
      id: 'q5',
      short: 'تحويل مركّب 3D ومعكوسه',
      tag: 'سؤال 5 — Composite 3D Sequence: Translate → Rotate Z → Scale',
      examEn: 'Q5: Apply a composite 3D transformation to P(1, 0, 2): first translate by (1, 2, 0), then rotate 90° about Z, then scale by (2, 2, 1), and verify with M⁻¹.',
      examAr: 'مثال شامل لتركيب 3 مصفوفات 4×4 من اليمين لليسار (S · Rz · T) والتحقق من المعكوس العكسي (T⁻¹ · Rz⁻¹ · S⁻¹)!',
      given: ['P(1, 0, 2)', 'T(1,2,0) → Rz(90°) → S(2,2,1)'],
      find: "P'(-4, 4, 2) & Verify M⁻¹",
      render: function () {
        const res = engine.solveOperation('composite', { tx: 1, ty: 2, tz: 0, deg: 90, sx: 2, sy: 2, sz: 1 }, [1, 0, 2]);
        return engine.renderSolverResultHtml(res, true);
      }
    }
  ];

  /* ==========================================================================
     3. 12 Practice MCQs on 3D Transformations
     ========================================================================== */
  const EXAM_BANK = [
    {
      q: 'What is the size of a homogeneous transformation matrix in 3D Computer Graphics?',
      opts: ['2 × 2', '3 × 3', '4 × 4', '3 × 4'],
      ans: 2,
      exp: 'في الفضاء ثلاثي الأبعاد نضيف بُعد التجانس w = 1 فتصبح النقطة 4×1 والمصفوفة 4×4.'
    },
    {
      q: 'In a Right-Handed 3D coordinate system, with +X pointing right and +Y pointing up, which way does +Z point?',
      opts: ['Into the screen away from the viewer', 'Out of the screen toward the viewer', 'Downward', 'To the left'],
      ans: 1,
      exp: 'طبقاً لقاعدة اليد اليمنى: عندما تشير الأصابع من +X إلى +Y يشير الإبهام للخارج نحو المشاهد (+Z).'
    },
    {
      q: 'What is the inverse of the 3D translation matrix T(tx, ty, tz)?',
      opts: ['T(1/tx, 1/ty, 1/tz)', 'T(-tx, -ty, -tz)', 'T(ty, tx, tz)', 'Identity matrix'],
      ans: 1,
      exp: 'معكوس الإزاحة هو عكس إشارة كل مركبات متجه الإزاحة: T(-tx, -ty, -tz).'
    },
    {
      q: 'What is the inverse of the 3D scaling matrix S(sx, sy, sz) (for non-zero factors)?',
      opts: ['S(-sx, -sy, -sz)', 'S(1/sx, 1/sy, 1/sz)', 'S(sx², sy², sz²)', 'Sᵀ(sx, sy, sz)'],
      ans: 1,
      exp: 'معكوس التحجيم هو مقلوب كل معامل تحجيم على القطر الرئيسي: S(1/sx, 1/sy, 1/sz).'
    },
    {
      q: 'Which coordinate remains UNCHANGED during a 3D rotation about the X-axis (Pitch)?',
      opts: ['x', 'y', 'z', 'All three change'],
      ans: 0,
      exp: 'عند الدوران حول أي محور يظل إحداثي هذا المحور ثابتاً تماماً (x\' = x في حالة Rx).'
    },
    {
      q: 'In the 4×4 Y-axis rotation matrix Ry(θ), what are the entries at (row 1, col 3) and (row 3, col 1)?',
      opts: ['-sin θ and +sin θ', '+sin θ and -sin θ', 'cos θ and -cos θ', '0 and 0'],
      ans: 1,
      exp: 'بسبب الترتيب الدوري (Z → X)، يكون الصف الأول في Ry هو [cos θ, 0, +sin θ, 0] والصف الثالث [-sin θ, 0, cos θ, 0]!'
    },
    {
      q: 'Rotating the point P(1, 2, 3) by 90° counterclockwise about the Y-axis produces:',
      opts: ['(-3, 2, 1)', '(3, 2, -1)', '(1, -3, 2)', '(-2, 1, 3)'],
      ans: 1,
      exp: 'في Ry(90°): x\' = z = 3، y\' = y = 2، z\' = -x = -1، فتصبح النقطة (3, 2, -1).'
    },
    {
      q: 'Which aerospace/3D term corresponds to rotation about the Z-axis?',
      opts: ['Pitch', 'Yaw', 'Roll', 'Shear'],
      ans: 2,
      exp: 'التوزيع القياسي: Pitch حول X، و Yaw حول Y، و Roll حول Z.'
    },
    {
      q: 'Because 3D rotation matrices are orthogonal, R⁻¹(θ) equals:',
      opts: ['R(θ)', '-R(θ)', 'R(-θ) = Rᵀ(θ)', '1 / R(θ)'],
      ans: 2,
      exp: 'كل مصفوفة دوران متعامدة (Orthogonal)، لذا معكوسها يساوي مدوّرها Rᵀ ويساوي R(-θ).'
    },
    {
      q: 'If sx = sy = sz = 0.5 in 3D scaling, this transformation is called:',
      opts: ['Uniform reduction', 'Uniform magnification', 'Differential scaling', 'Rigid-body rotation'],
      ans: 0,
      exp: 'تساوي المعاملات يعني Uniform، وكونها أقل من 1 (0.5) يعني تصغير (Reduction).'
    },
    {
      q: 'Translating P(2, 3, 4) by T(5, -2, 3) results in:',
      opts: ['(7, 5, 7)', '(7, 1, 7)', '(-3, 5, 1)', '(10, -6, 12)'],
      ans: 1,
      exp: 'نجمع كل إحداثي: (2+5, 3-2, 4+3) = (7, 1, 7).'
    },
    {
      q: 'What is the composite matrix for 3D scaling about an arbitrary fixed point (xf, yf, zf)?',
      opts: ['S(sx,sy,sz)·T(xf,yf,zf)', 'T(-xf,-yf,-zf)·S(sx,sy,sz)·T(xf,yf,zf)', 'T(xf,yf,zf)·S(sx,sy,sz)·T(-xf,-yf,-zf)', 'T(xf,yf,zf)·S(1/sx,1/sy,1/sz)'],
      ans: 2,
      exp: 'دائماً من اليمين لليسار: نُزيح للأصل T(-xf,-yf,-zf)، نحجّم S(sx,sy,sz)، ثم نرجّع للموضع T(xf,yf,zf).'
    }
  ];

  const progress = loadProgress();
  const state = {
    tab: 'laws',
    lawIdx: 0,
    qIdx: 0,
    examIdx: 0,
    examAnswers: {},
    solver: {
      op: 'ry',
      px: 1,
      py: 2,
      pz: 3,
      tx: 5,
      ty: -2,
      tz: 3,
      sx: 2,
      sy: 3,
      sz: 2,
      xf: 1,
      yf: 1,
      zf: 1,
      deg: 90,
      showInverse: true
    },
    fontScale: Number(storage.getItem(FONT_KEY)) || 1
  };

  function markVisited(kind, index) {
    const arr = kind === 'law' ? progress.laws : progress.questions;
    if (!arr.includes(index)) { arr.push(index); saveProgress(progress); }
  }

  function getMasteryStats() {
    const totalUnits = LAW_LESSONS.length + SOLVED_QUESTIONS.length;
    const doneUnits = progress.laws.length + progress.questions.length;
    const pct = Math.min(100, Math.round((doneUnits / totalUnits) * 100));
    return { doneUnits, totalUnits, pct };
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
      return `<button type="button" class="cg-subtab-pill ${i === idx ? 'is-active' : ''} ${visited ? 'is-visited' : ''}" data-law-idx="${i}"><span class="cg-subtab-num">${visited && i !== idx ? '✓' : i + 1}</span><span>${esc(item.short)}</span></button>`;
    }).join('');

    return `
      <div class="cg-mastery-subbar">
        <span class="cg-mastery-subbar-label">امشي بالترتيب من خطوة 1 لحد 5 (كل مصفوفة 4×4 لوحدها):</span>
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
            <i data-lucide="chevron-right" aria-hidden="true"></i><span>الخطوة السابقة</span>
          </button>
          ${isLast
            ? '<button type="button" class="cg-step-btn is-primary" data-m-tab="questions"><span>فهمت القوانين! ادخل على المسائل المحلولة</span><i data-lucide="chevron-left" aria-hidden="true"></i></button>'
            : `<button type="button" class="cg-step-btn is-primary" data-law-delta="1"><span>الخطوة ${idx + 2}: ${esc(LAW_LESSONS[idx + 1].short)}</span><i data-lucide="chevron-left" aria-hidden="true"></i></button>`}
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
      return `<button type="button" class="cg-subtab-pill ${i === idx ? 'is-active' : ''} ${visited ? 'is-visited' : ''}" data-q-idx="${i}"><span class="cg-subtab-num">${visited && i !== idx ? '✓' : 'س' + (i + 1)}</span><span>${esc(q.short)}</span></button>`;
    }).join('');
    const givenHtml = (item.given || []).map(g => `<span class="cg-given-chip">معطى: <strong>${esc(g)}</strong></span>`).join('');

    return `
      <div class="cg-mastery-subbar">
        <span class="cg-mastery-subbar-label">اختر المسألة المحلولة اللي عايز تذاكرها بالمصفوفات 4×4:</span>
        <div class="cg-mastery-subtabs">${subtabs}</div>
      </div>
      <article class="cg-calm-sheet">
        <div class="cg-question-banner">
          <div class="cg-question-banner-top">
            <span class="cg-question-banner-tag">${esc(item.tag)}</span>
            <span class="cg-lab-pill" lang="en">3D WORKED PROBLEM</span>
          </div>
          <p class="cg-exam-prompt-en" lang="en">${esc(item.examEn)}</p>
          <p class="cg-exam-prompt-ar">${esc(item.examAr)}</p>
          <div class="cg-given-strip">
            ${givenHtml}
            <span class="cg-given-chip is-find">المطلوب: <span lang="en" dir="ltr">${esc(item.find)}</span></span>
          </div>
        </div>
        ${item.render()}
        <footer class="cg-calm-footer">
          <button type="button" class="cg-step-btn" data-q-delta="-1" ${idx <= 0 ? 'disabled' : ''}>
            <i data-lucide="chevron-right" aria-hidden="true"></i><span>السؤال السابق</span>
          </button>
          ${isLast
            ? '<button type="button" class="cg-step-btn is-primary" data-m-tab="solver"><span>جرّب أي نقطة في حاسبة 4×4</span><i data-lucide="chevron-left" aria-hidden="true"></i></button>'
            : `<button type="button" class="cg-step-btn is-primary" data-q-delta="1"><span>السؤال التالي: ${esc(SOLVED_QUESTIONS[idx + 1].short)}</span><i data-lucide="chevron-left" aria-hidden="true"></i></button>`}
        </footer>
      </article>
    `;
  }

  function renderSolverFields(s) {
    const op = s.op;
    let extra = '';
    if (op === 'translate') {
      extra = `
        <div class="cg-field"><label for="cg-m3-tx">tx</label><input id="cg-m3-tx" name="tx" type="number" step="any" value="${esc(s.tx)}"></div>
        <div class="cg-field"><label for="cg-m3-ty">ty</label><input id="cg-m3-ty" name="ty" type="number" step="any" value="${esc(s.ty)}"></div>
        <div class="cg-field"><label for="cg-m3-tz">tz</label><input id="cg-m3-tz" name="tz" type="number" step="any" value="${esc(s.tz)}"></div>
      `;
    } else if (op === 'scale') {
      extra = `
        <div class="cg-field"><label for="cg-m3-sx">sx</label><input id="cg-m3-sx" name="sx" type="number" step="any" value="${esc(s.sx)}"></div>
        <div class="cg-field"><label for="cg-m3-sy">sy</label><input id="cg-m3-sy" name="sy" type="number" step="any" value="${esc(s.sy)}"></div>
        <div class="cg-field"><label for="cg-m3-sz">sz</label><input id="cg-m3-sz" name="sz" type="number" step="any" value="${esc(s.sz)}"></div>
      `;
    } else if (op === 'fixedScale') {
      extra = `
        <div class="cg-field"><label for="cg-m3-xf">xf</label><input id="cg-m3-xf" name="xf" type="number" step="any" value="${esc(s.xf)}"></div>
        <div class="cg-field"><label for="cg-m3-yf">yf</label><input id="cg-m3-yf" name="yf" type="number" step="any" value="${esc(s.yf)}"></div>
        <div class="cg-field"><label for="cg-m3-zf">zf</label><input id="cg-m3-zf" name="zf" type="number" step="any" value="${esc(s.zf)}"></div>
        <div class="cg-field"><label for="cg-m3-sx">sx</label><input id="cg-m3-sx" name="sx" type="number" step="any" value="${esc(s.sx)}"></div>
        <div class="cg-field"><label for="cg-m3-sy">sy</label><input id="cg-m3-sy" name="sy" type="number" step="any" value="${esc(s.sy)}"></div>
        <div class="cg-field"><label for="cg-m3-sz">sz</label><input id="cg-m3-sz" name="sz" type="number" step="any" value="${esc(s.sz)}"></div>
      `;
    } else if (op === 'rx' || op === 'ry' || op === 'rz') {
      extra = `<div class="cg-field"><label for="cg-m3-deg">زاوية θ°</label><input id="cg-m3-deg" name="deg" type="number" step="any" value="${esc(s.deg)}"></div>`;
    } else if (op === 'composite') {
      extra = `
        <div class="cg-field"><label for="cg-m3-tx">tx</label><input id="cg-m3-tx" name="tx" type="number" step="any" value="${esc(s.tx)}"></div>
        <div class="cg-field"><label for="cg-m3-ty">ty</label><input id="cg-m3-ty" name="ty" type="number" step="any" value="${esc(s.ty)}"></div>
        <div class="cg-field"><label for="cg-m3-tz">tz</label><input id="cg-m3-tz" name="tz" type="number" step="any" value="${esc(s.tz)}"></div>
        <div class="cg-field"><label for="cg-m3-deg">Rz θ°</label><input id="cg-m3-deg" name="deg" type="number" step="any" value="${esc(s.deg)}"></div>
        <div class="cg-field"><label for="cg-m3-sx">sx</label><input id="cg-m3-sx" name="sx" type="number" step="any" value="${esc(s.sx)}"></div>
        <div class="cg-field"><label for="cg-m3-sy">sy</label><input id="cg-m3-sy" name="sy" type="number" step="any" value="${esc(s.sy)}"></div>
        <div class="cg-field"><label for="cg-m3-sz">sz</label><input id="cg-m3-sz" name="sz" type="number" step="any" value="${esc(s.sz)}"></div>
      `;
    }
    return extra;
  }

  function renderSolverTab() {
    const s = state.solver;
    const res = engine.solveOperation(s.op, s, [s.px, s.py, s.pz]);
    const ops = [
      ['translate', 'إزاحة 3D Translation'],
      ['scale', 'تحجيم 3D Scaling'],
      ['fixedScale', 'تحجيم 3D حول Fixed Point'],
      ['rz', 'دوران حول Z (Roll)'],
      ['rx', 'دوران حول X (Pitch)'],
      ['ry', 'دوران حول Y (Yaw)'],
      ['composite', 'تركيب 3D: T → Rz → S']
    ];

    return `
      <article class="cg-calm-sheet">
        <header class="cg-calm-head">
          <span class="cg-calm-kicker">حاسبة مصفوفات 4×4 والمحاور ثلاثية الأبعاد</span>
          <h2 class="cg-calm-title">أدخل أي نقطة (x, y, z) وشوف ضرب الصفوف في الأعمدة + المصفوفة العكسية + الرسم 3D</h2>
        </header>

        <div class="cg-preset-bar">
          <span class="cg-preset-label">أمثلة جاهزة:</span>
          <button type="button" class="cg-preset-btn" data-m3-preset="ry90">Ry(90°) على (1,2,3)</button>
          <button type="button" class="cg-preset-btn" data-m3-preset="rx90">Rx(90°) على (2,3,4)</button>
          <button type="button" class="cg-preset-btn" data-m3-preset="tr">T(5,-2,3) على (2,3,4)</button>
          <button type="button" class="cg-preset-btn" data-m3-preset="fscale">Fixed Scale @ (1,1,1)</button>
          <button type="button" class="cg-chip-toggle" id="cg-m3-toggle-inv" aria-pressed="${s.showInverse ? 'true' : 'false'}" style="margin-right:auto">
            <i data-lucide="rotate-ccw" aria-hidden="true"></i>
            <span>${s.showInverse ? 'إخفاء المصفوفة العكسية M⁻¹' : 'إظهار التحقق بـ M⁻¹'}</span>
          </button>
        </div>

        <form id="cg-m3-solver-form" class="cg-solver-inputs">
          <div class="cg-field" style="grid-column: span 2">
            <label for="cg-m3-op">نوع التحويل (3D Operation)</label>
            <select id="cg-m3-op" name="op">
              ${ops.map(([val, lbl]) => `<option value="${val}" ${s.op === val ? 'selected' : ''}>${lbl}</option>`).join('')}
            </select>
          </div>
          <div class="cg-field"><label for="cg-m3-px">x</label><input id="cg-m3-px" name="px" type="number" step="any" value="${esc(s.px)}"></div>
          <div class="cg-field"><label for="cg-m3-py">y</label><input id="cg-m3-py" name="py" type="number" step="any" value="${esc(s.py)}"></div>
          <div class="cg-field"><label for="cg-m3-pz">z</label><input id="cg-m3-pz" name="pz" type="number" step="any" value="${esc(s.pz)}"></div>
          ${renderSolverFields(s)}
          <button type="submit" class="cg-step-btn is-primary" style="min-height:42px;justify-content:center">
            <i data-lucide="calculator" aria-hidden="true"></i><span>احسب وارسم 3D</span>
          </button>
        </form>

        ${engine.renderSolverResultHtml(res, s.showInverse)}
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
      else if (Object.prototype.hasOwnProperty.call(state.examAnswers, i)) cls = state.examAnswers[i] === q.ans ? 'is-done' : '';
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
          <strong>${chosen === item.ans ? 'إجابة صحيحة — عاش!' : 'إجابة غير دقيقة — راجع التفسير:'}</strong>
          <div>${esc(item.exp)}</div>
        </div>`
      : '';

    return `
      <div class="cg-mastery-subbar">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap">
          <span class="cg-mastery-subbar-label">سؤال ${idx + 1} من ${total} — درجتك الحالية: ${correctCount} / ${total}</span>
          <button type="button" class="cg-preset-btn" id="cg-m3-exam-reset">إعادة الاختبار</button>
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
            <i data-lucide="chevron-right" aria-hidden="true"></i><span>السؤال السابق</span>
          </button>
          <button type="button" class="cg-step-btn is-primary" data-exam-delta="1" ${idx >= total - 1 ? 'disabled' : ''}>
            <span>السؤال التالي</span><i data-lucide="chevron-left" aria-hidden="true"></i>
          </button>
        </footer>
      </article>
    `;
  }

  function render() {
    const mount = document.getElementById('cg-t3d-mount');
    if (!mount || !engine) return;
    const mainTabs = [
      ['laws', 'book-open', '1. افهم قوانين ومصفوفات 4×4'],
      ['questions', 'list', '2. مسائل محلولة (5 مسائل)'],
      ['solver', 'calculator', '3. حاسبة ومخطط 3D'],
      ['exam', 'help-circle', '4. اختبر نفسك (12 سؤالاً)']
    ];

    let body = '';
    if (state.tab === 'laws') body = renderLawsTab();
    else if (state.tab === 'questions') body = renderQuestionsTab();
    else if (state.tab === 'solver') body = renderSolverTab();
    else body = renderExamTab();

    const stats = getMasteryStats();
    mount.innerHTML = `
      <div class="cg-mastery-wrap">
        <div class="cg-mastery-progress" role="status" aria-live="polite">
          <span class="cg-mastery-prog-text">
            <i data-lucide="check" aria-hidden="true"></i>
            <span>تقدمك في إتقان التحويلات 3D (${stats.doneUnits} / ${stats.totalUnits} خطوة ومسألة)</span>
          </span>
          <div class="cg-mastery-prog-bar" aria-hidden="true"><div class="cg-mastery-prog-fill" style="width:${stats.pct}%"></div></div>
          <span class="cg-mastery-prog-pct" lang="en">${stats.pct}%</span>
        </div>
        <nav class="cg-mastery-nav" role="tablist" aria-label="الأقسام الرئيسية لدليل التحويلات 3D">
          ${mainTabs.map(([id, icon, label]) => `
            <button type="button" role="tab" class="cg-lab-tab-btn ${state.tab === id ? 'is-active' : ''}" data-m-tab="${id}" aria-selected="${state.tab === id}">
              <i data-lucide="${icon}" aria-hidden="true"></i><span>${label}</span>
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
    syncThemeButtons();

    function printCompleteBooklet() {
      const lawsHtml = LAW_LESSONS.map((lesson, i) => `
        <article class="cg-calm-sheet cg-print-item">
          <header class="cg-calm-head">
            <span class="cg-calm-kicker">${esc(lesson.kicker || `الخطوة ${i + 1}`)}</span>
            <h3 class="cg-calm-title">${esc(lesson.title)}</h3>
            ${lesson.lead ? `<p class="cg-calm-lead">${esc(lesson.lead)}</p>` : ''}
          </header>
          ${lesson.render()}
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
                <span class="cg-lab-pill" lang="en">REAL EXAM PROBLEM</span>
              </div>
              <p class="cg-exam-prompt-en" lang="en">${esc(item.examEn)}</p>
              <p class="cg-exam-prompt-ar">${esc(item.examAr)}</p>
              <div class="cg-given-strip">
                ${givenHtml}
                ${item.find ? `<span class="cg-given-chip is-find">المطلوب: <span lang="en" dir="ltr">${esc(item.find)}</span></span>` : ''}
              </div>
            </div>
            ${item.render()}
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
          <h1>الدليل الشامل لحل مسائل التحويلات الهندسية 3D</h1>
          <p>${LAW_LESSONS.length} خطوات قوانين ومصفوفات 4×4 · ${SOLVED_QUESTIONS.length} مسائل فاينل محلولة · ${EXAM_BANK.length} سؤال محلول ومشروح بالكامل.</p>
        </header>
        <section class="cg-print-section">
          <h2 class="cg-print-section-title">القسم الأول: جميع القوانين والمصفوفات (${LAW_LESSONS.length})</h2>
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
    document.querySelectorAll('[data-theme-btn]').forEach(btn => {
      btn.addEventListener('click', () => setTheme(btn.dataset.themeBtn));
    });

    const mount = document.getElementById('cg-t3d-mount');
    if (!mount) return;

    mount.addEventListener('change', event => {
      if (event.target && event.target.id === 'cg-m3-op') {
        state.solver.op = event.target.value;
        render();
      }
    });

    mount.addEventListener('submit', event => {
      if (event.target && event.target.id === 'cg-m3-solver-form') {
        event.preventDefault();
        const fd = new window.FormData(event.target);
        state.solver.op = String(fd.get('op') || state.solver.op);
        ['px', 'py', 'pz', 'tx', 'ty', 'tz', 'sx', 'sy', 'sz', 'xf', 'yf', 'zf', 'deg'].forEach(k => {
          if (fd.has(k)) {
            const v = Number(fd.get(k));
            if (Number.isFinite(v)) state.solver[k] = v;
          }
        });
        render();
      }
    });

    mount.addEventListener('click', event => {
      const tabBtn = event.target.closest('[data-m-tab]');
      if (tabBtn) { state.tab = tabBtn.dataset.mTab; render(); window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
      const lawBtn = event.target.closest('[data-law-idx]');
      if (lawBtn) { state.lawIdx = parseInt(lawBtn.dataset.lawIdx, 10); render(); return; }
      const lawDelta = event.target.closest('[data-law-delta]');
      if (lawDelta) { state.lawIdx = Math.max(0, Math.min(LAW_LESSONS.length - 1, state.lawIdx + parseInt(lawDelta.dataset.lawDelta, 10))); render(); window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
      const qBtn = event.target.closest('[data-q-idx]');
      if (qBtn) { state.qIdx = parseInt(qBtn.dataset.qIdx, 10); render(); return; }
      const qDelta = event.target.closest('[data-q-delta]');
      if (qDelta) { state.qIdx = Math.max(0, Math.min(SOLVED_QUESTIONS.length - 1, state.qIdx + parseInt(qDelta.dataset.qDelta, 10))); render(); window.scrollTo({ top: 0, behavior: 'smooth' }); return; }

      if (event.target.closest('#cg-m3-toggle-inv')) {
        state.solver.showInverse = !state.solver.showInverse;
        render();
        return;
      }

      const preset = event.target.closest('[data-m3-preset]');
      if (preset) {
        const id = preset.dataset.m3Preset;
        if (id === 'ry90') { state.solver.op = 'ry'; state.solver.px = 1; state.solver.py = 2; state.solver.pz = 3; state.solver.deg = 90; }
        else if (id === 'rx90') { state.solver.op = 'rx'; state.solver.px = 2; state.solver.py = 3; state.solver.pz = 4; state.solver.deg = 90; }
        else if (id === 'tr') { state.solver.op = 'translate'; state.solver.px = 2; state.solver.py = 3; state.solver.pz = 4; state.solver.tx = 5; state.solver.ty = -2; state.solver.tz = 3; }
        else if (id === 'fscale') { state.solver.op = 'fixedScale'; state.solver.px = 3; state.solver.py = 2; state.solver.pz = 4; state.solver.xf = 1; state.solver.yf = 1; state.solver.zf = 1; state.solver.sx = 2; state.solver.sy = 3; state.solver.sz = 2; }
        render();
        return;
      }

      const exIdx = event.target.closest('[data-exam-idx]');
      if (exIdx) { state.examIdx = parseInt(exIdx.dataset.examIdx, 10); render(); return; }
      const exDelta = event.target.closest('[data-exam-delta]');
      if (exDelta) { state.examIdx = Math.max(0, Math.min(EXAM_BANK.length - 1, state.examIdx + parseInt(exDelta.dataset.examDelta, 10))); render(); return; }
      if (event.target.closest('#cg-m3-exam-reset')) { state.examAnswers = {}; state.examIdx = 0; render(); return; }
      const exOpt = event.target.closest('[data-exam-q]');
      if (exOpt) {
        const qi = parseInt(exOpt.dataset.examQ, 10);
        const oi = parseInt(exOpt.dataset.examOpt, 10);
        if (!Object.prototype.hasOwnProperty.call(state.examAnswers, qi)) { state.examAnswers[qi] = oi; render(); }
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
