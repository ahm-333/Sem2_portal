/* Calm, Exhaustive Exam Mastery Guide for 2D Transformations (CS222 · Chapter 4) */
(function () {
  'use strict';

  const engine = window.CG_TRANSFORM_2D_ENGINE;
  const FONT_KEY = 'sem2_cg_slide_font_scale';
  const PROG_KEY = 'sem2_cg_t2d_mastery_v1';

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
    const cols = rows[0] ? rows[0].length : 3;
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
     1. 6 Calm, One-At-A-Time Law Lessons
     ========================================================================== */
  const LAW_LESSONS = [
    {
      id: 'homogeneous',
      short: 'الإحداثيات المتجانسة',
      kicker: 'الخطوة 1 من 7 — أساس الفصل الرابع كله',
      title: 'ليه بنستخدم الإحداثيات المتجانسة (Homogeneous Coordinates 3×3)؟',
      lead: 'قبل ما تحفظ أي مصفوفة، افهم الفكرة العبقرية اللي بتجمع الإزاحة والدوران والتحجيم والانعكاس في عملية واحدة بس.',
      zaitona: 'الزيتونة في جملة واحدة: بنضيف 1 تحت النقطة فتبقى [x, y, 1]^T عشان نحوّل كل التحويلات (بما فيها الإزاحة!) لضرب مصفوفات 3×3!',
      render: function () {
        const mP = renderCssMatrix([['x'], ['y'], ['1']], 'Point P', { '2,0': 'is-sage' });
        const mM = renderCssMatrix([['a', 'b', 'tx'], ['c', 'd', 'ty'], ['0', '0', '1']], 'M (3×3)', { '0,2': 'is-hl', '1,2': 'is-hl', '2,2': 'is-sage' });
        const mOut = renderCssMatrix([["x'"], ["y'"], ['1']], "P'");
        return `
          <div class="cg-calm-block is-copper">
            <h3>1) المشكلة الأصلية قبل الإحداثيات المتجانسة</h3>
            <ul class="cg-point-steps">
              <li>الإزاحة (<strong>Translation</strong>) كانت عملية <strong>جمع</strong>: <span class="cg-math-pill" lang="en">P' = P + T</span>.</li>
              <li>الدوران والتحجيم (<strong>Rotation &amp; Scaling</strong>) كانوا عمليات <strong>ضرب</strong>: <span class="cg-math-pill" lang="en">P' = M · P</span>.</li>
              <li>عشان نركّب 5 تحويلات ورا بعض في مصفوفة واحدة، لازم نخليهم كلهم <strong>ضرب مصفوفات</strong>!</li>
            </ul>
          </div>
          <div class="cg-calm-block is-sage">
            <h3>2) الحل: النقطة تصبح عمود 3×1 والمصفوفة 3×3</h3>
            <div class="cg-mat-eq">${mOut}<span class="cg-mat-op">=</span>${mM}<span class="cg-mat-op">×</span>${mP}</div>
            <ul class="cg-point-steps">
              <li>العمود الثالث في المصفوفة دايماً مسؤول عن <strong>الإزاحة (tx, ty)</strong>.</li>
              <li>الصف الثالث دايماً ثابت: <span class="cg-math-pill" lang="en">0 , 0 , 1</span>.</li>
            </ul>
          </div>
        `;
      }
    },
    {
      id: 'basic-matrices',
      short: 'المصفوفات الـ 3 الأساسية',
      kicker: 'الخطوة 2 من 7 — العمود الفقري لكل المسائل',
      title: 'مصفوفات الإزاحة والدوران والتحجيم (T, R, S) + معكوس كل واحدة',
      lead: 'لو حفظت الـ 3 مصفوفات دول كويس هتقدر تبني أي مسألة في الفصل الرابع من غير ما تتلخبط في إشارة واحدة!',
      zaitona: 'الزيتونة: T تحط (tx, ty) في العمود الثالث، R السالب فوق يمين للـ CCW وتحت شمال للـ CW، و S تحط (sx, sy) على القطر الرئيسي!',
      render: function () {
        const mT = renderCssMatrix([['1', '0', 'tx'], ['0', '1', 'ty'], ['0', '0', '1']], 'T(tx, ty)', { '0,2': 'is-hl', '1,2': 'is-hl' });
        const mTinv = renderCssMatrix([['1', '0', '-tx'], ['0', '1', '-ty'], ['0', '0', '1']], 'T⁻¹', { '0,2': 'is-sage', '1,2': 'is-sage' });
        const mR = renderCssMatrix([['cos θ', '-sin θ', '0'], ['sin θ', 'cos θ', '0'], ['0', '0', '1']], 'R(θ) · CCW', { '0,1': 'is-hl', '1,0': 'is-hl' });
        const mRinv = renderCssMatrix([['cos θ', '+sin θ', '0'], ['-sin θ', 'cos θ', '0'], ['0', '0', '1']], 'R(-θ) = Rᵀ · CW', { '0,1': 'is-sage', '1,0': 'is-sage' });
        const mS = renderCssMatrix([['sx', '0', '0'], ['0', 'sy', '0'], ['0', '0', '1']], 'S(sx, sy)', { '0,0': 'is-amber', '1,1': 'is-amber' });
        const mSinv = renderCssMatrix([['1/sx', '0', '0'], ['0', '1/sy', '0'], ['0', '0', '1']], 'S⁻¹', { '0,0': 'is-sage', '1,1': 'is-sage' });
        return `
          <div class="cg-calm-block is-copper">
            <h3>1) الإزاحة — Translation: T(tx, ty)</h3>
            <div class="cg-mat-eq">${mT}<span class="cg-mat-op">↔</span>${mTinv}</div>
            <ul class="cg-point-steps">
              <li>تحويل جسم صلب (<strong>Rigid-Body</strong>) بدون تشويه: <span class="cg-math-pill" lang="en">x' = x + tx</span> و <span class="cg-math-pill" lang="en">y' = y + ty</span>.</li>
              <li>المعكوس <span class="cg-math-pill" lang="en">T⁻¹</span> ببساطة بيعكس إشارات <span class="cg-math-pill" lang="en">tx, ty</span> في العمود التالت.</li>
            </ul>
          </div>
          <div class="cg-calm-block is-sage">
            <h3>2) الدوران حول الأصل — Rotation: R(θ)</h3>
            <div class="cg-mat-eq">${mR}<span class="cg-mat-op">↔</span>${mRinv}</div>
            <ul class="cg-point-steps">
              <li>زاوية موجبة (<span class="cg-math-pill" lang="en">+θ</span>) = عكس عقارب الساعة (<strong>CCW</strong>) ← السالب فوق يمين.</li>
              <li>زاوية سالبة (<span class="cg-math-pill" lang="en">-θ</span>) = مع عقارب الساعة (<strong>CW</strong>) ← الموجب فوق يمين والسالب تحت شمال!</li>
            </ul>
          </div>
          <div class="cg-calm-block is-amber">
            <h3>3) التحجيم حول الأصل — Scaling: S(sx, sy)</h3>
            <div class="cg-mat-eq">${mS}<span class="cg-mat-op">↔</span>${mSinv}</div>
            <ul class="cg-point-steps">
              <li>التحويل الوحيد اللي بيغيّر <strong>الحجم</strong>! لو <span class="cg-math-pill" lang="en">sx = sy</span> يبقى منتظم (<strong>Uniform</strong>)، ولو مختلفين يبقى تفاضلي (<strong>Differential</strong>).</li>
              <li>المعكوس <span class="cg-math-pill" lang="en">S⁻¹</span> بيحط المقلوب <span class="cg-math-pill" lang="en">1/sx, 1/sy</span> على القطر الرئيسي.</li>
            </ul>
          </div>
        `;
      }
    },
    {
      id: 'composite',
      short: 'التركيب والترتيب',
      kicker: 'الخطوة 3 من 7 — أخطر قاعدة في الامتحان',
      title: 'التحويلات المركّبة (Composite): الترتيب من اليمين لليسار + التجميع والضرب',
      lead: 'السؤال ده بيتكرر كل سنة في الفاينل (زي فاينل 2026 Q1.7 و Q2.2 و Q4.1)!',
      zaitona: 'الزيتونة: في Column Vectors بنقرأ التحويلات من اليمين لليسار! يعني T · R · P معناها: دوّر الأول (R) وبعدين أزِح (T)!',
      render: function () {
        return `
          <div class="cg-calm-block is-copper">
            <h3>1) قاعدة اليمين لليسار (Non-Commutative!)</h3>
            <div class="cg-formula-box" lang="en">P' = M_k · ... · M_2 · M_1 · P   (M_1 runs FIRST!)</div>
            <ul class="cg-point-steps">
              <li>ضرب المصفوفات <strong>غير إبدالي</strong> (<span class="cg-math-pill" lang="en">NOT Commutative</span>): <span class="cg-math-pill" lang="en">T · R ≠ R · T</span>.</li>
              <li>في فاينل 2026 Q1.7: التحويل المركب <span class="cg-math-pill" lang="en">T · R</span> معناه <strong>Rotate then Translate</strong>!</li>
            </ul>
          </div>
          <div class="cg-calm-block is-sage">
            <h3>2) خواص التتابع (مضمونة في الإثبات والاختياري)</h3>
            <ul class="cg-point-steps">
              <li><strong>الإزاحات المتتالية تجميعية (Additive):</strong> <span class="cg-math-pill" lang="en">T(tx2,ty2)·T(tx1,ty1) = T(tx1+tx2, ty1+ty2)</span>.</li>
              <li><strong>الدورانات المتتالية تجميعية (Additive):</strong> <span class="cg-math-pill" lang="en">R(θ2)·R(θ1) = R(θ1 + θ2)</span> (إثبات فاينل 2026 Q4.1!).</li>
              <li><strong>التحجيمات المتتالية ضربية (Multiplicative):</strong> <span class="cg-math-pill" lang="en">S(sx2,sy2)·S(sx1,sy1) = S(sx1·sx2, sy1·sy2)</span>.</li>
            </ul>
          </div>
        `;
      }
    },
    {
      id: 'pivot-fixed',
      short: 'نقطة محورية وثابتة',
      kicker: 'الخطوة 4 من 7 — قاعدة الساندوتش (3 خطوات)',
      title: 'الدوران حول نقطة محورية (Pivot Point) والتحجيم حول نقطة ثابتة (Fixed Point)',
      lead: 'مصفوفات R(θ) و S(sx, sy) الأساسية شغّالة حول الأصل (0, 0) بس — طب لو السؤال طلب ندور أو نكبّر حول نقطة (xf, yf)؟',
      zaitona: 'الزيتونة (ساندوتش الـ 3 خطوات): انقل النقطة للأصل T(-xr,-yr) ← نفّذ التحويل R أو S ← رجّعها مكانها T(xr,yr)!',
      render: function () {
        const mTplus = renderCssMatrix([['1', '0', 'xr'], ['0', '1', 'yr'], ['0', '0', '1']], '③ T(+xr, +yr)', { '0,2': 'is-sage', '1,2': 'is-sage' });
        const mR = renderCssMatrix([['cosθ', '-sinθ', '0'], ['sinθ', 'cosθ', '0'], ['0', '0', '1']], '② R(θ)', { '0,1': 'is-hl', '1,0': 'is-hl' });
        const mTminus = renderCssMatrix([['1', '0', '-xr'], ['0', '1', '-yr'], ['0', '0', '1']], '① T(-xr, -yr)', { '0,2': 'is-amber', '1,2': 'is-amber' });
        const mFixed = renderCssMatrix([['sx', '0', 'xf(1-sx)'], ['0', 'sy', 'yf(1-sy)'], ['0', '0', '1']], 'Fixed-Point Scaling M', { '0,0': 'is-hl', '1,1': 'is-hl', '0,2': 'is-sage', '1,2': 'is-sage' });
        return `
          <div class="cg-calm-block is-copper">
            <h3>1) الدوران حول Pivot Point (xr, yr) — الساندوتش الثلاثي</h3>
            <div class="cg-mat-eq">${mTplus}<span class="cg-mat-op">×</span>${mR}<span class="cg-mat-op">×</span>${mTminus}</div>
            <ul class="cg-point-steps">
              <li><strong>الخطوة 1 (على اليمين):</strong> انقل النقطة المحورية للأصل بـ <span class="cg-math-pill" lang="en">T(-xr, -yr)</span>.</li>
              <li><strong>الخطوة 2 (في النص):</strong> دوّر حول الأصل بزاوية <span class="cg-math-pill" lang="en">R(θ)</span>.</li>
              <li><strong>الخطوة 3 (على الشمال):</strong> رجّع المحور لمكانه بـ <span class="cg-math-pill" lang="en">T(+xr, +yr)</span>.</li>
            </ul>
          </div>
          <div class="cg-calm-block is-sage">
            <h3>2) التحجيم حول Fixed Point (xf, yf) — المصفوفة المختصرة</h3>
            <div class="cg-mat-eq">${mFixed}</div>
            <ul class="cg-point-steps">
              <li>نفس الساندوتش: <span class="cg-math-pill" lang="en">M = T(xf, yf) · S(sx, sy) · T(-xf, -yf)</span>.</li>
              <li>المعادلة السريعة للحل المباشر: <span class="cg-math-pill" lang="en">x' = sx·x + xf(1 - sx)</span> و <span class="cg-math-pill" lang="en">y' = sy·y + yf(1 - sy)</span>.</li>
            </ul>
          </div>
        `;
      }
    },
    {
      id: 'reflection',
      short: 'الانعكاس والخط المائل',
      kicker: 'الخطوة 5 من 7 — ملك مسائل الفاينل المقالية',
      title: 'كل حالات الانعكاس (X, Y, Origin, y=x, y=-x) والخط العام y = mx + b',
      lead: 'احفظ الحالات الخمس السريعة + قاعدة الـ 5 خطوات للخط المائل y = mx + b، وخد بالك من غلطة سلايدات 24–27!',
      zaitona: 'الزيتونة للخط العام y = mx + b: M = T(0, b) · R(θ) · Ref_x · R(-θ) · T(0, -b) — ولحالة y = x + b (θ = 45°): x\' = y - b و y\' = x + b!',
      render: function () {
        const mRefX = renderCssMatrix([['1', '0', '0'], ['0', '-1', '0'], ['0', '0', '1']], 'Ref(x) → (x,-y)', { '1,1': 'is-hl' });
        const mRefY = renderCssMatrix([['-1', '0', '0'], ['0', '1', '0'], ['0', '0', '1']], 'Ref(y) → (-x,y)', { '0,0': 'is-hl' });
        const mRefO = renderCssMatrix([['-1', '0', '0'], ['0', '-1', '0'], ['0', '0', '1']], 'Origin → (-x,-y)', { '0,0': 'is-amber', '1,1': 'is-amber' });
        const mRefYX = renderCssMatrix([['0', '1', '0'], ['1', '0', '0'], ['0', '0', '1']], 'y = x → (y,x)', { '0,1': 'is-sage', '1,0': 'is-sage' });
        const mRefGen = renderCssMatrix([['cos 2θ', 'sin 2θ', '-b·sin 2θ'], ['sin 2θ', '-cos 2θ', 'b(1+cos 2θ)'], ['0', '0', '1']], 'General Line y = mx + b (الصحيحة بـ −b)', { '0,2': 'is-sage', '1,2': 'is-sage' });
        return `
          <div class="cg-calm-block is-copper">
            <h3>1) مصفوفات حالات الانعكاس الأساسية (مرسومة كاملة)</h3>
            <div class="cg-mat-eq">${mRefX}${mRefY}${mRefO}${mRefYX}</div>
            <ul class="cg-point-steps">
              <li>حول <strong>محور X</strong>: نعكس إشارة y فقط ← <span class="cg-math-pill" lang="en">(x, -y)</span>.</li>
              <li>حول <strong>محور Y</strong>: نعكس إشارة x فقط ← <span class="cg-math-pill" lang="en">(-x, y)</span>.</li>
              <li>حول <strong>الأصل (Origin)</strong>: نعكس الاتنين ← <span class="cg-math-pill" lang="en">(-x, -y)</span> (يكافئ <span class="cg-math-pill" lang="en">R(180°)</span>).</li>
              <li>حول <strong>القطر y = x</strong>: نبدّل x و y ← <span class="cg-math-pill" lang="en">(y, x)</span> (وحول <span class="cg-math-pill" lang="en">y = -x</span> نبدّل ونعكس الإشارتين).</li>
            </ul>
          </div>
          <div class="cg-calm-block is-amber">
            <h3>2) الانعكاس حول خط عام y = mx + b (الـ 5 خطوات + تصحيح سلايدات 24–27)</h3>
            <div class="cg-formula-box" lang="en">M = T(0, +b) · R(+θ) · Ref(x) · R(-θ) · T(0, -b) ,   θ = tan⁻¹(m)</div>
            <div class="cg-mat-eq">${mRefGen}</div>
            <ul class="cg-point-steps">
              <li><strong>تنبيه تصحيح سلايدات 24–27:</strong> المصفوفة أقصى اليمين لازم فيها <span class="cg-math-pill" lang="en">-b</span> بالسالب (مش +b)!</li>
              <li>وللخط <span class="cg-math-pill" lang="en">y = x + b</span> (زي فاينل 2026 <span class="cg-math-pill" lang="en">y = x + 1</span>) بتصفى على: <span class="cg-math-pill" lang="en">x' = y - b</span> و <span class="cg-math-pill" lang="en">y' = x + b</span>.</li>
            </ul>
          </div>
        `;
      }
    },
    {
      id: 'directional-traps',
      short: 'Directional Scaling والأفخاخ',
      kicker: 'الخطوة 6 من 7 — التحجيم الاتجاهي على قطر مائل',
      title: 'التحجيم الاتجاهي (Directional Scaling) + أخطر أفخاخ الفاينل',
      lead: 'آخر قانون مهم (جه في فاينل 2024 و 2021 و 2020) ومعاه أشهر 4 أفخاخ تقفل بيهم الشابتر 100%.',
      zaitona: 'الزيتونة: في Directional Scaling بندوّر المحور المائل +θ (أو -θ حسب اتجاه المحور) عشان ينطبق على المحاور، نحجّم S(s1,s2)، ونرجّع الدوران العكسي!',
      render: function () {
        const mRinv = renderCssMatrix([['cosθ', '+sinθ', '0'], ['-sinθ', 'cosθ', '0'], ['0', '0', '1']], '③ R(-θ)', { '0,1': 'is-sage', '1,0': 'is-sage' });
        const mS = renderCssMatrix([['s1', '0', '0'], ['0', 's2', '0'], ['0', '0', '1']], '② S(s1, s2)', { '0,0': 'is-amber', '1,1': 'is-amber' });
        const mR = renderCssMatrix([['cosθ', '-sinθ', '0'], ['sinθ', 'cosθ', '0'], ['0', '0', '1']], '① R(θ)', { '0,1': 'is-hl', '1,0': 'is-hl' });
        return `
          <div class="cg-calm-block is-copper">
            <h3>1) التحجيم الاتجاهي — Directional Scaling</h3>
            <div class="cg-mat-eq">${mRinv}<span class="cg-mat-op">×</span>${mS}<span class="cg-mat-op">×</span>${mR}</div>
            <ul class="cg-point-steps">
              <li>للتكبير بمعاملين <span class="cg-math-pill" lang="en">s1, s2</span> في اتجاهين متعامدين مائلين بزاوية <span class="cg-math-pill" lang="en">θ</span>: نطبق <span class="cg-math-pill" lang="en">R(θ)</span> ثم <span class="cg-math-pill" lang="en">S(s1, s2)</span> ثم <span class="cg-math-pill" lang="en">R(-θ)</span>.</li>
            </ul>
          </div>
          <div class="cg-calm-block is-sage">
            <h3>2) أشهر 4 أفخاخ بتوقع الطلبة في الامتحان</h3>
            <ul class="cg-point-steps">
              <li><strong>Clockwise vs CCW:</strong> كلمة Clockwise معناها زاوية سالبة <span class="cg-math-pill" lang="en">-θ</span> فوراً!</li>
              <li><strong>ترتيب T·R:</strong> دائماً المصفوفة الأقرب للنقطة (على اليمين) تتنفذ أولاً!</li>
              <li><strong>التحقق من الانعكاس:</strong> منتصف <span class="cg-math-pill" lang="en">V</span> و <span class="cg-math-pill" lang="en">V'</span> لازم يحقق معادلة الخط <span class="cg-math-pill" lang="en">y = mx + b</span>!</li>
              <li><strong>نسيان -b في y = mx + b:</strong> دائماً <span class="cg-math-pill" lang="en">T(0, -b)</span> على اليمين و <span class="cg-math-pill" lang="en">T(0, +b)</span> على اليسار.</li>
            </ul>
          </div>
        `;
      }
    },
    {
      id: 'centroid-point-ref',
      short: 'التركيب T·R·S وانعكاس نقطة',
      kicker: 'الخطوة 7 من 7 — أفكار المحاضرات #4 و #5 الجديدة',
      title: 'التركيب الثلاثي T·R(c)·S(c) + الانعكاس حول نقطة عامة (xp, yp) + تصحيح أخطاء السلايدات',
      lead: 'أهم فكرتين مميزتين من محاضرة 5 (التركيب الثلاثي حول مركز الثقل + تمرين الانعكاس حول النقطة (3, 2)) مع كشف الأخطاء المطبعية في السلايدات.',
      zaitona: 'الزيتونة: التركيب الثلاثي يُضرب T · R(xc,yc,θ) · S(xc,yc,sx,sy) — والانعكاس حول أي نقطة عامة (xp, yp) هو M = T(xp,yp)·Ref(0,0)·T(-xp,-yp) = (2xp - x, 2yp - y)!',
      render: function () {
        const mRefPt = renderCssMatrix([['-1', '0', '2xp'], ['0', '-1', '2yp'], ['0', '0', '1']], 'Ref about (xp, yp)', { '0,0': 'is-hl', '1,1': 'is-hl', '0,2': 'is-sage', '1,2': 'is-sage' });
        const mRef32 = renderCssMatrix([['-1', '0', '6'], ['0', '-1', '4'], ['0', '0', '1']], 'Slide 25: Point (3, 2)', { '0,2': 'is-amber', '1,2': 'is-amber' });
        return `
          <div class="cg-calm-block is-copper">
            <h3>1) التركيب الثلاثي حول مركز الثقل: Scale ← Rotate ← Translate</h3>
            <div class="cg-formula-box" lang="en">M = T(tx, ty) · R(xc, yc, θ) · S(xc, yc, sx, sy)   (Right → Left!)</div>
            <ul class="cg-point-steps">
              <li>أول تحويل يُطبّق (أقصى اليمين): التحجيم حول المركز <span class="cg-math-pill" lang="en">S(xc, yc, sx, sy)</span>.</li>
              <li>ثاني تحويل (في المنتصف): الدوران حول المركز <span class="cg-math-pill" lang="en">R(xc, yc, θ)</span>.</li>
              <li>آخر تحويل (أقصى اليسار): الإزاحة النهائية <span class="cg-math-pill" lang="en">T(tx, ty)</span> فتنتقل نقطة المركز <span class="cg-math-pill" lang="en">(xc, yc) → (xc+tx, yc+ty)</span>!</li>
              <li><strong>إنقاذ الامتحان (تصحيح سلايدات 5 و 7 و 9 في Ch4 #5):</strong> في سلايد 5 الصحيح <span class="cg-math-pill" lang="en">xc(1 - sx)</span> وليس sy. وفي سلايد 7 و 9 الصحيح <span class="cg-math-pill" lang="en">+yc sinθ</span> في صف 1 و <span class="cg-math-pill" lang="en">-xc sinθ</span> في صف 2 (وهو ما أكّده الناتج الصحيح في سلايد 10!).</li>
            </ul>
          </div>
          <div class="cg-calm-block is-sage">
            <h3>2) الانعكاس حول الأصل وإبدالية Ref(x)·Ref(y) + الانعكاس حول نقطة عامة (xp, yp)</h3>
            <div class="cg-mat-eq">${mRefPt}<span class="cg-mat-op">⇒</span>${mRef32}</div>
            <ul class="cg-point-steps">
              <li>حول الأصل: <span class="cg-math-pill" lang="en">Ref(0,0) = Ref(x)·Ref(y) = Ref(y)·Ref(x) = R(180°) = diag(-1, -1, 1)</span> (الضرب هنا إبدالي!).</li>
              <li>حول نقطة عامة <span class="cg-math-pill" lang="en">(xp, yp)</span> (تمرين سلايد 25): <span class="cg-math-pill" lang="en">M = T(xp, yp) · Ref(0,0) · T(-xp, -yp)</span> ← المعادلة المباشرة <span class="cg-math-pill" lang="en">x' = 2xp - x</span> و <span class="cg-math-pill" lang="en">y' = 2yp - y</span>!</li>
              <li>للتحقق دائماً: منتصف أي رأس وصورته يجب أن يساوي <span class="cg-math-pill" lang="en">(xp, yp)</span> بالضبط!</li>
            </ul>
          </div>
        `;
      }
    }
  ];

  /* ==========================================================================
     2. 6 Real Past-Exam Worked Problems (Live-Computed via CG_TRANSFORM_2D_ENGINE)
     ========================================================================== */
  const SOLVED_QUESTIONS = [
    {
      id: 'q1',
      short: 'إثبات فاينل 2026 (Q4.1)',
      tag: 'سؤال 1 — فاينل يونيو 2026 (Q4.1 · 3 درجات)',
      examEn: 'Q4.1: Proof That Successive Rotations are Additive: R(θ2) · R(θ1) = R(θ1 + θ2).',
      examAr: 'أثبت رياضياً أن تطبيق دورانين متتاليين بزاويتين θ1 ثم θ2 حول نقطة الأصل يكافئ دوراناً واحداً بمجموع الزاويتين θ1 + θ2.',
      given: ['R(θ1)', 'R(θ2)'],
      find: 'R(θ2) · R(θ1) = R(θ1 + θ2)',
      render: function () {
        return `
          <div class="cg-calm-block is-copper">
            <h3>الخطوة 1: نكتب مصفوفة كل دوران 3×3</h3>
            <div class="cg-formula-box" lang="en">R(θ2) · R(θ1) = [[c2, -s2, 0], [s2, c2, 0], [0, 0, 1]] · [[c1, -s1, 0], [s1, c1, 0], [0, 0, 1]]</div>
            <p>حيث اختصرنا <span class="cg-math-pill" lang="en">c1 = cos θ1, s1 = sin θ1, c2 = cos θ2, s2 = sin θ2</span> للتوضيح.</p>
          </div>
          <div class="cg-calm-block is-sage">
            <h3>الخطوة 2: نضرب صف × عمود لكل عنصر في الجزء 2×2</h3>
            <ul class="cg-micro-list">
              <li><span class="cg-micro-tag">1</span><div class="cg-micro-body"><strong>(صف 1 × عمود 1):</strong> <span class="cg-math-pill" lang="en">cos θ2 cos θ1 - sin θ2 sin θ1 = cos(θ1 + θ2)</span></div></li>
              <li><span class="cg-micro-tag">2</span><div class="cg-micro-body"><strong>(صف 1 × عمود 2):</strong> <span class="cg-math-pill" lang="en">-cos θ2 sin θ1 - sin θ2 cos θ1 = -(sin θ1 cos θ2 + cos θ1 sin θ2) = -sin(θ1 + θ2)</span></div></li>
              <li><span class="cg-micro-tag">3</span><div class="cg-micro-body"><strong>(صف 2 × عمود 1):</strong> <span class="cg-math-pill" lang="en">sin θ2 cos θ1 + cos θ2 sin θ1 = sin(θ1 + θ2)</span></div></li>
              <li><span class="cg-micro-tag">4</span><div class="cg-micro-body"><strong>(صف 2 × عمود 2):</strong> <span class="cg-math-pill" lang="en">-sin θ2 sin θ1 + cos θ2 cos θ1 = cos(θ1 + θ2)</span></div></li>
            </ul>
          </div>
          <div class="cg-calm-block is-amber">
            <h3>الخطوة 3: النتيجة النهائية (وهو المطلوب إثباته!)</h3>
            <div class="cg-formula-box" lang="en">R(θ2) · R(θ1) = [[cos(θ1+θ2), -sin(θ1+θ2), 0], [sin(θ1+θ2), cos(θ1+θ2), 0], [0, 0, 1]] = R(θ1 + θ2) ✓</div>
          </div>
        `;
      }
    },
    {
      id: 'q2',
      short: 'دوران CW فاينل 2026 (Q4.2)',
      tag: 'سؤال 2 — فاينل يونيو 2026 (Q4.2 · 5 درجات)',
      examEn: 'Q4.2: Derive the rotation matrix and calculate the new coordinates of a point (2, 3) after a rotation of 45° about the origin in the clockwise direction.',
      examAr: 'اشتق مصفوفة الدوران ثم احسب الإحداثيات الجديدة للنقطة (2, 3) بعد تدويرها بزاوية 45° مع عقارب الساعة (يعني θ = -45°!) حول نقطة الأصل.',
      given: ['P = (2, 3)', 'θ = -45° (Clockwise)', 'Origin (0, 0)'],
      find: "P'(x', y') = (3.536, 0.707)",
      render: function () {
        const sol = engine.solveOperation('rotate', { deg: -45 }, [{ label: 'P', x: 2, y: 3 }]);
        return `
          <div class="cg-calm-block is-sage">
            <h3>الجزء الأول — اشتقاق مصفوفة الدوران (Polar Derivation):</h3>
            <ul class="cg-point-steps">
              <li>نكتب النقطة بالصورة القطبية: <span class="cg-math-pill" lang="en">x = r cos φ , y = r sin φ</span>.</li>
              <li>بعد الدوران بزاوية <span class="cg-math-pill" lang="en">θ</span>: <span class="cg-math-pill" lang="en">x' = r cos(φ + θ) = x cos θ - y sin θ</span> و <span class="cg-math-pill" lang="en">y' = r sin(φ + θ) = x sin θ + y cos θ</span>.</li>
              <li>لأن الدوران <strong>Clockwise</strong> نعوض بـ <span class="cg-math-pill" lang="en">θ = -45°</span> ← <span class="cg-math-pill" lang="en">cos(-45°) = 0.7071</span> و <span class="cg-math-pill" lang="en">sin(-45°) = -0.7071</span>!</li>
            </ul>
          </div>
          ${engine.renderSolutionOutput(sol)}
        `;
      }
    },
    {
      id: 'q3',
      short: 'مثلث y=x+1 فاينل 2026 (Q4.3)',
      tag: 'سؤال 3 — فاينل يونيو 2026 (Q4.3 · 7 درجات)',
      examEn: 'Q4.3: Reflect the triangle with vertices A(1, 1), B(3, 1), C(2, 4) about an arbitrary line whose equation is y = x + 1? Note: You should first write down your steps before the solution.',
      examAr: 'مسألة الـ 7 درجات من فاينل 2026! اكتب الـ 5 خطوات أولاً ثم اضرب المصفوفات الخمس لتحصل على A\'(0,2), B\'(0,4), C\'(3,3).',
      given: ['A(1,1), B(3,1), C(2,4)', 'Line: y = x + 1 (m=1, b=1, θ=45°)'],
      find: "A'(0,2), B'(0,4), C'(3,3)",
      render: function () {
        const sol = engine.solveOperation('reflectLine', { m: 1, b: 1 }, [
          { label: 'A', x: 1, y: 1 },
          { label: 'B', x: 3, y: 1 },
          { label: 'C', x: 2, y: 4 }
        ]);
        return engine.renderSolutionOutput(sol);
      }
    },
    {
      id: 'q4',
      short: 'دوران حول (1,1) فاينل 2023',
      tag: 'سؤال 4 — فاينل 2023 وفاينل 2021 (Pivot Point Rotation)',
      examEn: 'Q4: Find the composite transformation matrix for rotating an object counterclockwise by 45° about the fixed pivot point (1, 1), and apply it to point P(2, 2).',
      examAr: 'سؤال كلاسيكي تكرر في فاينل 2023 و 2021: الدوران عكس عقارب الساعة 45° حول نقطة محورية (1, 1) بالثلاث خطوات.',
      given: ['Pivot (xr, yr) = (1, 1)', 'θ = +45° (CCW)', 'P(2, 2)'],
      find: "M = T(1,1)·R(45°)·T(-1,-1) & P'",
      render: function () {
        const sol = engine.solveOperation('pivotRotate', { xr: 1, yr: 1, deg: 45 }, [
          { label: 'P', x: 2, y: 2 },
          { label: 'Q', x: 3, y: 1 }
        ]);
        return engine.renderSolutionOutput(sol);
      }
    },
    {
      id: 'q5',
      short: 'Directional Scaling (45°)',
      tag: 'سؤال 5 — مثال المحاضرة #4 (ص 22–28) وفاينل 2024 و 2021 (General Scaling Directions)',
      examEn: 'Q5: Determine the composite matrix for general directional scaling with factors s1 = 1 and s2 = 2 along axes rotated by θ = 45°, and apply it to the unit square (0,0), (1,0), (1,1), (0,1).',
      examAr: 'مسألة الـ General Scaling Directions الرسمية من محاضرة الفصل 4 (#4 · ص 22–28) وفاينل 2024: تطبيق R(-45°) · S(1, 2) · R(45°) ينتج المصفوفة المتماثلة [[3/2, 1/2], [1/2, 3/2]] ويمد مربع الوحدة إلى معين على القطر!',
      given: ['s1 = 1, s2 = 2', 'θ = 45°', 'Unit Square (0,0)..(0,1)'],
      find: 'M = [[1.5, 0.5, 0], [0.5, 1.5, 0], [0, 0, 1]] → (0,0), (1.5,0.5), (2,2), (0.5,1.5)',
      render: function () {
        const sol = engine.solveOperation('directionalScale', { s1: 1, s2: 2, deg: 45 }, [
          { label: 'A', x: 0, y: 0 },
          { label: 'B', x: 1, y: 0 },
          { label: 'C', x: 1, y: 1 },
          { label: 'D', x: 0, y: 1 }
        ]);
        return `
          <div class="cg-calm-block is-amber">
            <h3>تنبيه تصحيح سلايد 24 في محاضرة #4:</h3>
            <p>العنصر (2,2) الصحيح هو <span class="cg-math-pill" lang="en">s1·sin²θ + s2·cos²θ = 1·sin²45° + 2·cos²45° = 3/2</span> (السلايد بدّلت sin و cos عند 45° فطلع نفس الرقم، لكن التزم بالصيغة الصحيحة لأي زاوية أخرى!).</p>
          </div>
          ${engine.renderSolutionOutput(sol)}
        `;
      }
    },
    {
      id: 'q6',
      short: 'تمرين المحاضرة 8 (y = 2x + 1.5)',
      tag: 'سؤال 6 — تمرين سلايد 28 في المحاضرة الثامنة (خط بميل 2)',
      examEn: 'Exercise (1): Reflect the 5-vertex polygon V1(5,1), V2(7,2), V3(7,3), V4(6,3), V5(5,4) about the general line y = 2x + 1.5.',
      examAr: 'تمرين آخر سلايد في المحاضرة الثامنة! هنا الميل m = 2 و b = 1.5 فالمصفوفة تصفى على أرقام عشرية دقيقة 100% [-0.6, 0.8, -1.2 / 0.8, 0.6, 0.6].',
      given: ['V1..V5', 'Line: y = 2x + 1.5 (m=2, b=1.5)'],
      find: "V1'(-3.4, 5.2) .. V5'(-1, 7)",
      render: function () {
        const sol = engine.solveOperation('reflectLine', { m: 2, b: 1.5 }, [
          { label: 'V1', x: 5, y: 1 },
          { label: 'V2', x: 7, y: 2 },
          { label: 'V3', x: 7, y: 3 },
          { label: 'V4', x: 6, y: 3 },
          { label: 'V5', x: 5, y: 4 }
        ]);
        return engine.renderSolutionOutput(sol);
      }
    },
    {
      id: 'q7',
      short: 'البيت CW 45° والمعين حول (5,3)',
      tag: 'سؤال 7 — أمثلة المحاضرة #3 (ص 14–23) وتمرين المحاضرة #4 (ص 9)',
      examEn: 'Ch4 #3 Ex3 & #4 Ex(p.9): (a) Rotate the 5-vertex house V1(5,1), V2(7,2), V3(7,3), V4(6,3), V5(5,4) by 45° clockwise about the origin. (b) Rotate the diamond (5,1), (7,2), (5,3), (3,2) by 45° CCW about pivot point (5, 3).',
      examAr: 'مثال دوران البيت من 5 رؤوس بزاوية -45° (CW) من المحاضرة #3، وتمرين دوران المعين حول رأسه V3(5,3) بزاوية +45° (CCW) من المحاضرة #4.',
      given: ['House V1..V5, θ = -45°', 'Diamond, Pivot (5,3), θ = +45°'],
      find: "V1'(4.24,-2.83)..V5'(6.36,-0.71)  &  V3'(5,3) ثابتة",
      render: function () {
        const solHouse = engine.solveOperation('rotate', { deg: -45 }, [
          { label: 'V1', x: 5, y: 1 },
          { label: 'V2', x: 7, y: 2 },
          { label: 'V3', x: 7, y: 3 },
          { label: 'V4', x: 6, y: 3 },
          { label: 'V5', x: 5, y: 4 }
        ]);
        const solDiamond = engine.solveOperation('pivotRotate', { xr: 5, yr: 3, deg: 45 }, [
          { label: 'V1', x: 5, y: 1 },
          { label: 'V2', x: 7, y: 2 },
          { label: 'V3', x: 5, y: 3 },
          { label: 'V4', x: 3, y: 2 }
        ]);
        return `
          <div class="cg-calm-block is-copper">
            <h3>الجزء (أ) — دوران البيت 5 رؤوس بزاوية 45° مع عقارب الساعة (θ = −45°):</h3>
          </div>
          ${engine.renderSolutionOutput(solHouse)}
          <div class="cg-calm-block is-sage">
            <h3>الجزء (ب) — حل تمرين سلايد 9 (محاضرة #4): دوران المعين 45° CCW حول (5, 3)</h3>
            <p>لاحظ أن الرأس <span class="cg-math-pill" lang="en">V3(5, 3)</span> هو نفسه النقطة المحورية فيبقى ثابتاً 100%!</p>
          </div>
          ${engine.renderSolutionOutput(solDiamond)}
        `;
      }
    },
    {
      id: 'q8',
      short: 'التركيب الثلاثي T·R·S (#5)',
      tag: 'سؤال 8 — اشتقاق المحاضرة #5 (ص 2–10): التركيب المتسلسل حول مركز الثقل',
      examEn: 'Ch4 #5 (Slides 2–10): Derive the single composite 3×3 matrix M to (1) scale an object by (sx, sy) about centroid (xc, yc), (2) rotate it by θ CCW about (xc, yc), and (3) translate it by (tx, ty).',
      examAr: 'اشتقاق مصفوفة التركيب الثلاثي من المحاضرة #5 مع تصحيح الأخطاء المطبعية في سلايدات 5 و 7 و 9 (والتي تأكد تصحيحها في ناتج سلايد 10).',
      given: ['Centroid (xc, yc)', 'S(xc,yc,sx,sy) → R(xc,yc,θ) → T(tx,ty)'],
      find: 'M = T(tx,ty) · R(xc,yc,θ) · S(xc,yc,sx,sy)',
      render: function () {
        const mS = renderCssMatrix([['sx', '0', 'xc(1-sx)'], ['0', 'sy', 'yc(1-sy)'], ['0', '0', '1']], '① S(xc,yc,sx,sy)', { '0,2': 'is-hl', '1,2': 'is-hl' });
        const mR = renderCssMatrix([['c', '-s', 'xc(1-c)+yc·s'], ['s', 'c', 'yc(1-c)-xc·s'], ['0', '0', '1']], '② R(xc,yc,θ)', { '0,2': 'is-sage', '1,2': 'is-sage' });
        const mT = renderCssMatrix([['1', '0', 'tx'], ['0', '1', 'ty'], ['0', '0', '1']], '③ T(tx,ty)', { '0,2': 'is-amber', '1,2': 'is-amber' });
        return `
          <div class="cg-calm-block is-copper">
            <h3>1) كتابة المصفوفات الثلاث بالترتيب الصحيح (من اليمين لليسار):</h3>
            <div class="cg-mat-eq">${mT}<span class="cg-mat-op">×</span>${mR}<span class="cg-mat-op">×</span>${mS}</div>
          </div>
          <div class="cg-calm-block is-sage">
            <h3>2) ناتج الضرب النهائي المصحّح (مطابق تماماً لسلايد 10):</h3>
            <ul class="cg-micro-list">
              <li><span class="cg-micro-tag">Row 1</span><div class="cg-micro-body"><span class="cg-math-pill" lang="en">[ sx·cosθ ,  -sy·sinθ ,  xc(1-sx)cosθ - yc(1-sy)sinθ + xc(1-cosθ) + yc·sinθ + tx ]</span></div></li>
              <li><span class="cg-micro-tag">Row 2</span><div class="cg-micro-body"><span class="cg-math-pill" lang="en">[ sx·sinθ ,  sy·cosθ ,  xc(1-sx)sinθ + yc(1-sy)cosθ + yc(1-cosθ) - xc·sinθ + ty ]</span></div></li>
              <li><span class="cg-micro-tag">Row 3</span><div class="cg-micro-body"><span class="cg-math-pill" lang="en">[ 0 ,  0 ,  1 ]</span></div></li>
            </ul>
          </div>
          <div class="cg-calm-block is-amber">
            <h3>3) كشف وتصحيح أخطاء السلايدات (5 و 7 و 9):</h3>
            <ul class="cg-point-steps">
              <li>في سلايد 5: كُتب <span class="cg-math-pill" lang="en">xc(1 - sy)</span> بالغلط والصحيح <span class="cg-math-pill" lang="en">xc(1 - sx)</span>.</li>
              <li>في سلايد 7 و 9: كُتب <span class="cg-math-pill" lang="en">+xc sinθ</span> و <span class="cg-math-pill" lang="en">-yc sinθ</span> بالغلط والصحيح <span class="cg-math-pill" lang="en">+yc sinθ</span> و <span class="cg-math-pill" lang="en">-xc sinθ</span>!</li>
              <li>اختبار سريع: عوّض بمركز الثقل <span class="cg-math-pill" lang="en">(xc, yc)</span> في المصفوفة النهائية ← يختصر كل شيء ويخرج لك <span class="cg-math-pill" lang="en">(xc + tx, yc + ty)</span> ✓!</li>
            </ul>
          </div>
        `;
      }
    },
    {
      id: 'q9',
      short: 'انعكاس حول نقطة (3, 2) (#5)',
      tag: 'سؤال 9 — تمرين سلايد 25 في المحاضرة #5 (Reflection about Arbitrary Point)',
      examEn: 'Ch4 #5 Exercise (Slide 25): Find the composite transformation matrix to reflect the 5-vertex polygon V1(5,1), V2(7,2), V3(7,3), V4(6,3), V5(5,4) about the arbitrary point (3, 2) and find the new vertices.',
      examAr: 'فكرة جديدة ومميزة في آخر سلايد من المحاضرة #5! الانعكاس حول نقطة عامة (3, 2) بساندوتش T(3,2) · Ref(0,0) · T(-3,-2) يكافئ دوران 180° حول (3, 2) ويعطي (6 - x, 4 - y)!',
      given: ['Center (xp, yp) = (3, 2)', 'Polygon V1(5,1)..V5(5,4)'],
      find: "M = [[-1,0,6],[0,-1,4],[0,0,1]] → V1'(1,3)..V5'(1,0)",
      render: function () {
        const sol = engine.solveOperation('reflectPoint', { xp: 3, yp: 2 }, [
          { label: 'V1', x: 5, y: 1 },
          { label: 'V2', x: 7, y: 2 },
          { label: 'V3', x: 7, y: 3 },
          { label: 'V4', x: 6, y: 3 },
          { label: 'V5', x: 5, y: 4 }
        ]);
        return engine.renderSolutionOutput(sol);
      }
    }
  ];

  /* ==========================================================================
     3. 15 Real Past-Exam Practice MCQs
     ========================================================================== */
  const EXAM_BANK = [
    {
      q: 'Expressing positions in homogeneous coordinates allows us to represent all geometric transformations as matrix _________. (Final 2026)',
      opts: ['subtraction', 'addition', 'multiplications', 'division'],
      ans: 2,
      exp: 'الإحداثيات المتجانسة توحّد كل التحويلات (بما فيها الإزاحة) في صورة ضرب مصفوفات 3×3.'
    },
    {
      q: 'Which transformation changes the size of an object? (Final 2026)',
      opts: ['Rotation', 'Translation', 'Reflection', 'Scaling'],
      ans: 3,
      exp: 'التحجيم (Scaling) هو التحويل الوحيد بين الأربعة الذي يغيّر حجم الجسم؛ أما الباقي فيحافظ على المقاسات.'
    },
    {
      q: 'Composite transformation T · R means _________. (Final 2026)',
      opts: ['Scale then rotate', 'Translate then rotate', 'Rotate then translate', 'Rotate then scale'],
      ans: 2,
      exp: 'في Column Vectors ننفّذ المصفوفة الأقرب للنقطة (على اليمين) أولاً، إذن R (Rotate) ثم T (Translate)!'
    },
    {
      q: 'Reflection about the y-axis maps (3, 4) to _________. (Final 2026)',
      opts: ['(-3, 4)', '(3, -4)', '(-3, -4)', '(4, 3)'],
      ans: 0,
      exp: 'الانعكاس حول محور Y يعكس إشارة x فقط ويثبّت y، فتصبح (3, 4) ← (-3, 4).'
    },
    {
      q: 'Translation by (3, -2) maps (1, 4) to _________. (Final 2026)',
      opts: ['(4, 2)', '(4, 6)', '(-2, 6)', '(4, -2)'],
      ans: 0,
      exp: 'نجمع مباشرة: (1 + 3, 4 - 2) = (4, 2).'
    },
    {
      q: 'Rotation by 180° about the origin maps (5, -3) to _________. (Final 2026)',
      opts: ['(3, -5)', '(5, 3)', '(-5, -3)', '(-5, 3)'],
      ans: 3,
      exp: 'دوران 180° يعكس إشارتي x و y معاً (مثل الانعكاس حول الأصل): (5, -3) ← (-5, 3).'
    },
    {
      q: 'Rotation with negative angles is called _________ rotation. (Final 2026)',
      opts: ['Clockwise', 'Radial', 'Counterclockwise', 'Polar'],
      ans: 0,
      exp: 'الزاوية الموجبة عكس عقارب الساعة (CCW)، والزاوية السالبة مع عقارب الساعة (Clockwise).'
    },
    {
      q: 'A point (2, 3) is translated by T(-5, 4); the new point is _________. (Final 2026)',
      opts: ['(7, 7)', '(-3, 7)', '(-6, 8)', '(3, -1)'],
      ans: 1,
      exp: 'نجمع: x\' = 2 + (-5) = -3، و y\' = 3 + 4 = 7، إذن (-3, 7).'
    },
    {
      q: 'Scaling by (2, 4) about the origin maps (3, 3) to _________. (Final 2026)',
      opts: ['(3, 3)', '(12, 6)', '(6, 12)', '(6, 6)'],
      ans: 2,
      exp: 'نضرب: x\' = 2 × 3 = 6 و y\' = 4 × 3 = 12، إذن (6, 12).'
    },
    {
      q: 'Uniform scaling by factor 3 about the origin maps (2, -1) to _________. (Final 2026)',
      opts: ['(6, -1)', '(-6, 3)', '(2, -3)', '(6, -3)'],
      ans: 3,
      exp: 'في الـ Uniform Scaling يكون sx = sy = 3، إذن (3×2, 3×-1) = (6, -3).'
    },
    {
      q: 'Why is the order of composite transformations important?',
      opts: ['Matrix multiplication is not associative', 'Matrix multiplication is not commutative', 'Matrices must be square', 'Homogeneous coordinate w changes'],
      ans: 1,
      exp: 'ضرب المصفوفات غير إبدالي (Not Commutative): أي M1·M2 ≠ M2·M1 عموماً.'
    },
    {
      q: 'Rotating an object by θ and then by -θ yields the _________ matrix. (Final 2026)',
      opts: ['Zero', 'Identity', 'Reflection', 'Scaling'],
      ans: 1,
      exp: 'لأن R(-θ) هو المعكوس الضربي لـ R(θ)، فضربهما يعطي مصفوفة الوحدة (Identity Matrix I).'
    },
    {
      q: 'To rotate a point about an arbitrary pivot (xr, yr), the composite matrix is:',
      opts: ['T(-xr,-yr)·R(θ)·T(xr,yr)', 'T(xr,yr)·R(θ)·T(-xr,-yr)', 'R(θ)·T(xr,yr)', 'T(xr,yr)·R(-θ)'],
      ans: 1,
      exp: 'نبدأ من اليمين: ننقل للأصل T(-xr,-yr)، ندور R(θ)، ثم نرجّع لمكانه T(xr,yr).'
    },
    {
      q: 'Reflecting point A(1, 1) across the line y = x + 1 yields:',
      opts: ['(0, 2)', '(2, 2)', '(2, 0)', '(-1, 2)'],
      ans: 0,
      exp: 'للخط y = x + 1: x\' = y - 1 = 0 و y\' = x + 1 = 2، والمنتصف (0.5, 1.5) يقع على الخط.'
    },
    {
      q: 'Successive scaling matrices S(sx2, sy2) · S(sx1, sy1) are _________.',
      opts: ['Additive', 'Multiplicative', 'Subtractive', 'Always Identity'],
      ans: 1,
      exp: 'التحجيمات المتتالية ضربية (Multiplicative): S(sx1·sx2, sy1·sy2)، بعكس الإزاحة والدوران (Additive).'
    },
    {
      q: 'Applying General Scaling Directions R(-45°) · S(1, 2) · R(45°) to the unit square maps (1, 1) to: (Ch4 #4)',
      opts: ['(1, 2)', '(1.5, 0.5)', '(2, 2)', '(0.5, 1.5)'],
      ans: 2,
      exp: 'المصفوفة المركبة هي [[1.5, 0.5, 0], [0.5, 1.5, 0], [0, 0, 1]] فتتضاعف النقطة (1, 1) على القطر إلى (2, 2)!'
    },
    {
      q: 'To scale about centroid (xc, yc), then rotate about (xc, yc), then translate by (tx, ty), the composite matrix is: (Ch4 #5)',
      opts: ['S · R · T', 'T · R · S', 'R · T · S', 'T + R + S'],
      ans: 1,
      exp: 'نقرأ التحويلات في Column Vectors من اليمين لليسار: S أولاً، ثم R، ثم T أخيراً ← M = T · R · S.'
    },
    {
      q: 'Which identity holds for 2D Reflection about the origin Ref(0, 0)? (Ch4 #5)',
      opts: ['Ref(x)·Ref(y) = Ref(y)·Ref(x) = R(180°)', 'Ref(x)·Ref(y) ≠ Ref(y)·Ref(x)', 'Ref(0, 0) = R(90°)', 'Ref(0, 0) = Ref(y = x)'],
      ans: 0,
      exp: 'الانعكاس حول X ثم Y (أو العكس) إبدالي ويعطي diag(-1, -1, 1) = R(180°).'
    },
    {
      q: 'Reflecting point V1(5, 1) about the arbitrary point (3, 2) yields: (Ch4 #5 Slide 25)',
      opts: ['(-5, -1)', '(1, 3)', '(-2, 1)', '(2, 3)'],
      ans: 1,
      exp: 'من المصفوفة T(3,2)·Ref(0,0)·T(-3,-2) = [[-1,0,6],[0,-1,4],[0,0,1]]: x\' = 6 - 5 = 1 و y\' = 4 - 1 = 3 ← (1, 3)!'
    },
    {
      q: 'Rotating vertex V1(5, 1) by 45° clockwise (θ = -45°) about the origin gives approximately: (Ch4 #3)',
      opts: ['(2.83, 4.24)', '(4.24, -2.83)', '(-4.24, 2.83)', '(5, -1)'],
      ans: 1,
      exp: 'بالتعويض بـ θ = -45°: x\' = 0.7071(5+1) = 4.24 و y\' = 0.7071(-5+1) = -2.83.'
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
      op: 'reflectLine',
      params: { tx: 3, ty: -2, deg: -45, sx: 2, sy: 3, xr: 1, yr: 1, xf: 1, yf: 1, xp: 3, yp: 2, m: 1, b: 1, s1: 1, s2: 2 },
      ptsText: '1,1; 3,1; 2,4'
    },
    fontScale: Number(storage.getItem(FONT_KEY)) || 1
  };

  function parsePoints(text) {
    const labels = ['A', 'B', 'C', 'D', 'E', 'F'];
    const parts = String(text || '').split(';').map(s => s.trim()).filter(Boolean);
    const pts = [];
    parts.forEach((pair, idx) => {
      const nums = pair.replace(/[()]/g, '').split(',').map(v => Number(v.trim()));
      if (nums.length >= 2 && Number.isFinite(nums[0]) && Number.isFinite(nums[1])) {
        pts.push({ label: labels[idx] || `P${idx + 1}`, x: nums[0], y: nums[1] });
      }
    });
    return pts.length ? pts : [{ label: 'A', x: 1, y: 1 }, { label: 'B', x: 3, y: 1 }, { label: 'C', x: 2, y: 4 }];
  }

  function markVisited(kind, index) {
    const arr = kind === 'law' ? progress.laws : progress.questions;
    if (!arr.includes(index)) {
      arr.push(index);
      saveProgress(progress);
    }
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
        <span class="cg-mastery-subbar-label">امشي بالترتيب من خطوة 1 لحد ${LAW_LESSONS.length} (كل قانون لوحده بهدوء):</span>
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
        <span class="cg-mastery-subbar-label">اختر مسألة الامتحان اللي عايز تذاكرها بالخطوات والمصفوفات والرسمة:</span>
        <div class="cg-mastery-subtabs">${subtabs}</div>
      </div>
      <article class="cg-calm-sheet">
        <div class="cg-question-banner">
          <div class="cg-question-banner-top">
            <span class="cg-question-banner-tag">${esc(item.tag)}</span>
            <span class="cg-lab-pill" lang="en">REAL EXAM PROBLEM</span>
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
            ? '<button type="button" class="cg-step-btn is-primary" data-m-tab="solver"><span>جرّب أي مسألة بنفسك في الحاسبة</span><i data-lucide="chevron-left" aria-hidden="true"></i></button>'
            : `<button type="button" class="cg-step-btn is-primary" data-q-delta="1"><span>السؤال التالي: ${esc(SOLVED_QUESTIONS[idx + 1].short)}</span><i data-lucide="chevron-left" aria-hidden="true"></i></button>`}
        </footer>
      </article>
    `;
  }

  function renderSolverFields(op, p) {
    if (op === 'translate') {
      return `
        <div class="cg-field"><label for="cg-m2-tx">tx</label><input id="cg-m2-tx" name="tx" type="number" step="any" value="${esc(p.tx)}"></div>
        <div class="cg-field"><label for="cg-m2-ty">ty</label><input id="cg-m2-ty" name="ty" type="number" step="any" value="${esc(p.ty)}"></div>
      `;
    }
    if (op === 'rotate') {
      return `<div class="cg-field"><label for="cg-m2-deg">زاوية θ° (سالب = CW)</label><input id="cg-m2-deg" name="deg" type="number" step="any" value="${esc(p.deg)}"></div>`;
    }
    if (op === 'scale') {
      return `
        <div class="cg-field"><label for="cg-m2-sx">sx</label><input id="cg-m2-sx" name="sx" type="number" step="any" value="${esc(p.sx)}"></div>
        <div class="cg-field"><label for="cg-m2-sy">sy</label><input id="cg-m2-sy" name="sy" type="number" step="any" value="${esc(p.sy)}"></div>
      `;
    }
    if (op === 'pivotRotate') {
      return `
        <div class="cg-field"><label for="cg-m2-xr">xr</label><input id="cg-m2-xr" name="xr" type="number" step="any" value="${esc(p.xr)}"></div>
        <div class="cg-field"><label for="cg-m2-yr">yr</label><input id="cg-m2-yr" name="yr" type="number" step="any" value="${esc(p.yr)}"></div>
        <div class="cg-field"><label for="cg-m2-deg">زاوية θ°</label><input id="cg-m2-deg" name="deg" type="number" step="any" value="${esc(p.deg)}"></div>
      `;
    }
    if (op === 'fixedScale') {
      return `
        <div class="cg-field"><label for="cg-m2-xf">xf</label><input id="cg-m2-xf" name="xf" type="number" step="any" value="${esc(p.xf)}"></div>
        <div class="cg-field"><label for="cg-m2-yf">yf</label><input id="cg-m2-yf" name="yf" type="number" step="any" value="${esc(p.yf)}"></div>
        <div class="cg-field"><label for="cg-m2-sx">sx</label><input id="cg-m2-sx" name="sx" type="number" step="any" value="${esc(p.sx)}"></div>
        <div class="cg-field"><label for="cg-m2-sy">sy</label><input id="cg-m2-sy" name="sy" type="number" step="any" value="${esc(p.sy)}"></div>
      `;
    }
    if (op === 'reflectPoint') {
      return `
        <div class="cg-field"><label for="cg-m2-xp">مركز الانعكاس xp</label><input id="cg-m2-xp" name="xp" type="number" step="any" value="${esc(p.xp !== undefined ? p.xp : 3)}"></div>
        <div class="cg-field"><label for="cg-m2-yp">مركز الانعكاس yp</label><input id="cg-m2-yp" name="yp" type="number" step="any" value="${esc(p.yp !== undefined ? p.yp : 2)}"></div>
      `;
    }
    if (op === 'reflectLine') {
      return `
        <div class="cg-field"><label for="cg-m2-m">الميل m</label><input id="cg-m2-m" name="m" type="number" step="any" value="${esc(p.m)}"></div>
        <div class="cg-field"><label for="cg-m2-b">المقطع الصادي b</label><input id="cg-m2-b" name="b" type="number" step="any" value="${esc(p.b)}"></div>
      `;
    }
    if (op === 'directionalScale') {
      return `
        <div class="cg-field"><label for="cg-m2-s1">s1</label><input id="cg-m2-s1" name="s1" type="number" step="any" value="${esc(p.s1)}"></div>
        <div class="cg-field"><label for="cg-m2-s2">s2</label><input id="cg-m2-s2" name="s2" type="number" step="any" value="${esc(p.s2)}"></div>
        <div class="cg-field"><label for="cg-m2-deg">زاوية θ°</label><input id="cg-m2-deg" name="deg" type="number" step="any" value="${esc(p.deg)}"></div>
      `;
    }
    return '';
  }

  function renderSolverTab() {
    const s = state.solver;
    const pts = parsePoints(s.ptsText);
    const sol = engine.solveOperation(s.op, s.params, pts);

    const ops = [
      ['translate', 'إزاحة Translation (tx, ty)'],
      ['rotate', 'دوران حول الأصل Rotation (θ)'],
      ['scale', 'تحجيم حول الأصل Scaling (sx, sy)'],
      ['pivotRotate', 'دوران حول Pivot Point (xr, yr, θ)'],
      ['fixedScale', 'تحجيم حول Fixed Point (xf, yf, sx, sy)'],
      ['reflectX', 'انعكاس حول محور X'],
      ['reflectY', 'انعكاس حول محور Y'],
      ['reflectOrigin', 'انعكاس حول نقطة الأصل'],
      ['reflectPoint', 'انعكاس حول نقطة عامة (xp, yp)'],
      ['reflectYX', 'انعكاس حول y = x'],
      ['reflectYNegX', 'انعكاس حول y = -x'],
      ['reflectLine', 'انعكاس حول خط عام y = mx + b'],
      ['directionalScale', 'تحجيم اتجاهي Directional Scaling']
    ];

    return `
      <article class="cg-calm-sheet">
        <header class="cg-calm-head">
          <span class="cg-calm-kicker">حاسبة ومخطط التحويلات ثنائية الأبعاد 3×3</span>
          <h2 class="cg-calm-title">اكتب أي نقطة أو مضلع وشوف كل المصفوفات + المصفوفة المركّبة + الرسم البياني</h2>
        </header>

        <div class="cg-preset-bar">
          <span class="cg-preset-label">مسائل امتحانات جاهزة:</span>
          <button type="button" class="cg-preset-btn" data-m2-preset="final2026-tri">فاينل 2026: مثلث حول y=x+1</button>
          <button type="button" class="cg-preset-btn" data-m2-preset="final2026-cw">فاينل 2026: (2,3) CW 45°</button>
          <button type="button" class="cg-preset-btn" data-m2-preset="final2023-piv">فاينل 2023: Pivot (1,1) 45°</button>
          <button type="button" class="cg-preset-btn" data-m2-preset="final2024-dir">محاضرة #4: Directional (1,2) 45°</button>
          <button type="button" class="cg-preset-btn" data-m2-preset="lec13-pt">تمرين #5: انعكاس حول (3,2)</button>
          <button type="button" class="cg-preset-btn" data-m2-preset="lec8-ex">تمرين #6: y=2x+1.5</button>
        </div>

        <form id="cg-m2-solver-form" class="cg-solver-inputs">
          <div class="cg-field" style="grid-column: span 2">
            <label for="cg-m2-op">نوع التحويل (Operation)</label>
            <select id="cg-m2-op" name="op">
              ${ops.map(([val, lbl]) => `<option value="${val}" ${s.op === val ? 'selected' : ''}>${lbl}</option>`).join('')}
            </select>
          </div>
          ${renderSolverFields(s.op, s.params)}
          <div class="cg-field" style="grid-column: span 2">
            <label for="cg-m2-pts">النقاط (افصل بين النقاط بفاصلة منقوطة ;)</label>
            <input id="cg-m2-pts" name="pts" type="text" dir="ltr" value="${esc(s.ptsText)}">
          </div>
          <button type="submit" class="cg-step-btn is-primary" style="min-height:42px;justify-content:center">
            <i data-lucide="calculator" aria-hidden="true"></i><span>احسب وارسم</span>
          </button>
        </form>

        ${engine.renderSolutionOutput(sol)}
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
          <button type="button" class="cg-preset-btn" id="cg-m2-exam-reset">إعادة الاختبار</button>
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
    const mount = document.getElementById('cg-t2d-mount');
    if (!mount || !engine) return;
    const mainTabs = [
      ['laws', 'book-open', `1. افهم القوانين والمصفوفات (${LAW_LESSONS.length})`],
      ['questions', 'list', `2. مسائل فاينل ومحاضرات (${SOLVED_QUESTIONS.length} مسائل)`],
      ['solver', 'calculator', '3. حاسبة ومخطط 2D'],
      ['exam', 'help-circle', `4. اختبر نفسك (${EXAM_BANK.length} سؤالاً)`]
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
            <span>تقدمك في إتقان التحويلات 2D (${stats.doneUnits} / ${stats.totalUnits} خطوة ومسألة)</span>
          </span>
          <div class="cg-mastery-prog-bar" aria-hidden="true"><div class="cg-mastery-prog-fill" style="width:${stats.pct}%"></div></div>
          <span class="cg-mastery-prog-pct" lang="en">${stats.pct}%</span>
        </div>
        <nav class="cg-mastery-nav" role="tablist" aria-label="الأقسام الرئيسية لدليل التحويلات 2D">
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
          <h1>الدليل الشامل لحل مسائل التحويلات الهندسية 2D</h1>
          <p>${LAW_LESSONS.length} خطوات قوانين ومصفوفات · ${SOLVED_QUESTIONS.length} مسائل فاينل محلولة · ${EXAM_BANK.length} سؤال محلول ومشروح بالكامل.</p>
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

    const mount = document.getElementById('cg-t2d-mount');
    if (!mount) return;

    mount.addEventListener('change', event => {
      if (event.target && event.target.id === 'cg-m2-op') {
        state.solver.op = event.target.value;
        render();
      }
    });

    mount.addEventListener('submit', event => {
      if (event.target && event.target.id === 'cg-m2-solver-form') {
        event.preventDefault();
        const fd = new window.FormData(event.target);
        state.solver.op = String(fd.get('op') || state.solver.op);
        ['tx', 'ty', 'deg', 'sx', 'sy', 'xr', 'yr', 'xf', 'yf', 'xp', 'yp', 'm', 'b', 's1', 's2'].forEach(k => {
          if (fd.has(k)) {
            const v = Number(fd.get(k));
            if (Number.isFinite(v)) state.solver.params[k] = v;
          }
        });
        state.solver.ptsText = String(fd.get('pts') || state.solver.ptsText);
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

      const preset = event.target.closest('[data-m2-preset]');
      if (preset) {
        const id = preset.dataset.m2Preset;
        if (id === 'final2026-tri') {
          state.solver.op = 'reflectLine'; state.solver.params.m = 1; state.solver.params.b = 1; state.solver.ptsText = '1,1; 3,1; 2,4';
        } else if (id === 'final2026-cw') {
          state.solver.op = 'rotate'; state.solver.params.deg = -45; state.solver.ptsText = '2,3';
        } else if (id === 'final2023-piv') {
          state.solver.op = 'pivotRotate'; state.solver.params.xr = 1; state.solver.params.yr = 1; state.solver.params.deg = 45; state.solver.ptsText = '2,2; 3,1';
        } else if (id === 'final2024-dir') {
          state.solver.op = 'directionalScale'; state.solver.params.s1 = 1; state.solver.params.s2 = 2; state.solver.params.deg = 45; state.solver.ptsText = '0,0; 1,0; 1,1; 0,1';
        } else if (id === 'lec13-pt') {
          state.solver.op = 'reflectPoint'; state.solver.params.xp = 3; state.solver.params.yp = 2; state.solver.ptsText = '5,1; 7,2; 7,3; 6,3; 5,4';
        } else if (id === 'lec8-ex') {
          state.solver.op = 'reflectLine'; state.solver.params.m = 2; state.solver.params.b = 1.5; state.solver.ptsText = '5,1; 7,2; 7,3; 6,3; 5,4';
        }
        render();
        return;
      }

      const exIdx = event.target.closest('[data-exam-idx]');
      if (exIdx) { state.examIdx = parseInt(exIdx.dataset.examIdx, 10); render(); return; }
      const exDelta = event.target.closest('[data-exam-delta]');
      if (exDelta) { state.examIdx = Math.max(0, Math.min(EXAM_BANK.length - 1, state.examIdx + parseInt(exDelta.dataset.examDelta, 10))); render(); return; }
      if (event.target.closest('#cg-m2-exam-reset')) { state.examAnswers = {}; state.examIdx = 0; render(); return; }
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
