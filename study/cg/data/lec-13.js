/* Chapter 4 · Lecture #5 (ID 13): Combined Centroid T·R·S & General Reflection Case 1 (Origin & Point) — Complete 25-Slide Dataset */
(function (root) {
  'use strict';

  root.CG_SLIDE_LESSONS = root.CG_SLIDE_LESSONS || {};

  root.CG_SLIDE_LESSONS['13'] = {
    id: '13',
    courseId: 'computer-graphics',
    badgeCode: 'CS222 · CH4 #5',
    kicker: 'الفصل الرابع · المحاضرة الخامسة — التركيب الشامل حول المركز والانعكاس حول الأصل ونقطة عامة',
    title: 'التركيب الشامل T · R(xc,yc,θ) · S(xc,yc,sx,sy) والانعكاس حول الأصل (0,0) وحول نقطة (3,2)',
    subtitle: 'شرح تفصيلي لـ 25 سلايد خطوة بخطوة: اشتقاق المصفوفة المركّبة لتكبير وتدوير جسم حول مركزه ثم إزاحته (مع تصحيح أخطاء السلايدات 5 و 7 و 9!)، والحالة الأولى للانعكاس العام حول الأصل بطريقتين متكافئتين، ومثال المضلع الخماسي، والحل الكامل لتمرين سلايد 25 حول النقطة (3, 2).',
    sourceFile: 'CG_07d_2D_Transformations_5.pdf',
    pdfPath: 'materials/cg/CG_07d_2D_Transformations_5.pdf',
    slideBasePath: 'materials/slides/cg-lec13',
    masteryUrl: 'transform-2d-mastery.html',
    masteryLabel: 'دليل حل مسائل التحويلات 2D',
    sections: [
      { id: 'centroid-trs', title: 'مثال 1: التركيب الشامل T(tx,ty) · R(xc,yc,θ) · S(xc,yc,sx,sy) + تصحيح السلايدات', from: 1, to: 10 },
      { id: 'general-reflection-origin', title: 'الحالة الأولى للانعكاس العام: الانعكاس حول الأصل (0,0) بطريقتين', from: 11, to: 17 },
      { id: 'origin-reflection-ex', title: 'مثال محلول: انعكاس المضلع الخماسي حول الأصل (0, 0)', from: 18, to: 24 },
      { id: 'point-reflection-ex', title: 'حل تمرين سلايد 25: انعكاس المضلع الخماسي حول النقطة (3, 2)', from: 25, to: 25 }
    ],
    slides: [
      {
        num: 1,
        title: 'غلاف المحاضرة — الفصل الرابع (المحاضرة #5: التركيب الشامل والانعكاس حول الأصل)',
        enTitle: 'Chapter 4: 2D Transformations — Lecture #5',
        explanation: [
          'ده شرح سلايد 1: المحاضرة الخامسة في الفصل الرابع بتجمع فكرتين قويتين جداً للامتحان:',
          '1) اشتقاق المصفوفة المركّبة الكاملة لجسم يتم **تحجيمه ثم تدويره حول مركزه `(x_c, y_c)` ثم إزاحته بمقدار `(t_x, t_y)`** (مع كشف أخطاء مطبعية مهمة في سلايد 5 و 7 و 9!).\n2) مدخل **الانعكاس العام (`General Reflection`)** بحالاته الثلاث، وتفصيل الحالة الأولى (**الانعكاس حول الأصل `(0, 0)`**) وتمرين سلايد 25 (**الانعكاس حول نقطة عامة `(3, 2)`**)!'
        ],
        points: [
          { term: 'Chapter 4 · Lecture #5 Core Topics', desc: ['1) Composite `T(tx,ty) · R(xc,yc,θ) · S(xc,yc,sx,sy)`.', '2) Origin Reflection `Ref(x)·Ref(y) = Ref(y)·Ref(x) = diag(-1, -1, 1)`.', '3) Arbitrary Point Reflection `T(3,2)·Ref(0,0)·T(-3,-2)`.'] }
        ],
        notebook: {
          title: 'Chapter 4 Lecture #5 Overview:',
          lines: [
            { en: 'Part 1: Combined T(tx,ty) · R(xc,yc,θ) · S(xc,yc,sx,sy) derivation.', ar: 'الجزء 1: اشتقاق التركيب الشامل حول المركز (تحجيم ثم دوران ثم إزاحة).' },
            { en: 'Part 2: General Reflection Case 1 — about origin (0,0) & about point (3,2).', ar: 'الجزء 2: الانعكاس حول الأصل (0,0) وحول نقطة عامة (3,2).' }
          ]
        }
      },
      {
        num: 2,
        title: 'مثال 1: تحجيم وتدوير جسم حول مركزه (x_c, y_c) ثم إزاحته',
        enTitle: 'Example (1): Scale & Rotate About Centroid (xc, yc), Then Translate',
        explanation: [
          'ده شرح سلايد 2: المطلوب اشتقاق مصفوفة التحويل المركّب لجسم يخضع لـ 3 عمليات متتالية: (1) تحجيم حول مركزه `(x_c, y_c)`، (2) دوران حول مركزه `(x_c, y_c)`، (3) إزاحة بمتجه `(t_x, t_y)`.',
          'بما إن أول تحويل (`Scaling`) يتم حول نقطة غير الأصل `(x_c, y_c)`، فهو نفسه تحويل مركّب `S(x_c, y_c, s_x, s_y)`!'
        ],
        points: [{ term: 'First Transformation', desc: 'تحجيم مركّب حول المركز `(x_c, y_c)` باستخدام ساندوتش الإزاحة.' }],
        notebook: { title: 'Example 1 Sequence:', lines: [{ en: '1) Scale about (xc,yc) → 2) Rotate about (xc,yc) → 3) Translate (tx,ty).', ar: 'الترتيب: 1) تحجيم حول المركز → 2) دوران حول المركز → 3) إزاحة.' }] }
      },
      {
        num: 3,
        title: 'مصفوفة التحجيم المركّب حول المركز S(x_c, y_c, s_x, s_y)',
        enTitle: 'Composite Scaling About Centroid (xc, yc)',
        explanation: [
          'ده شرح سلايد 3: نكتب ساندوتش التحجيم حول `(x_c, y_c)`: `S(x_c, y_c, s_x, s_y) = T(x_c, y_c) · S(s_x, s_y) · T(-x_c, -y_c)`، والنتيجة الصحيحة 100% كما هو مكتوب هنا: العمود الثالث هو `x_c(1 - s_x)` و `y_c(1 - s_y)`.'
        ],
        points: [{ term: 'Correct Formula (Slide 3)', desc: 'Row 1 Col 3 = `x_c(1 - s_x)` و Row 2 Col 3 = `y_c(1 - s_y)`.' }],
        notebook: { title: 'Centroid Scaling Matrix:', lines: [{ en: 'Diag(sx, sy, 1), Col 3 = [xc(1-sx), yc(1-sy), 1]^T.', ar: 'القطر (sx, sy, 1) والعمود 3: xc(1-sx) و yc(1-sy).' }] }
      },
      {
        num: 4,
        title: 'الخطوة الوسيطة للضرب: T(x_c, y_c) · S(s_x, s_y)',
        enTitle: 'Intermediate Multiplication: T(xc, yc) · S(sx, sy)',
        explanation: [
          'ده شرح سلايد 4: ضرب أول مصفوفتين من اليسار `T(x_c, y_c) · S(s_x, s_y)` يعطي القطر `(s_x, s_y, 1)` مع وضع `(x_c, y_c)` في العمود الثالث.'
        ],
        points: [{ term: 'Intermediate Product', desc: '`[[sx, 0, xc], [0, sy, yc], [0, 0, 1]]`.' }],
        notebook: { title: 'Step 1 Product:', lines: [{ en: 'T(xc,yc)·S(sx,sy) puts (xc, yc) in col 3 of S.', ar: 'الضرب الأول يضع (xc, yc) في العمود الثالث لـ S.' }] }
      },
      {
        num: 5,
        title: 'استكمال الضرب × T(-x_c, -y_c) — تنبيه تصحيح خطأ مطبعي بالسلايد!',
        enTitle: 'Second Product × T(-xc, -yc) — Slide 5 Typo Correction',
        explanation: [
          'ده شرح سلايد 5: هنا بنضرب الناتج في `T(-x_c, -y_c)` عشان نطلع مصفوفة التحجيم المركّب.',
          '**تنبيه خطأ مطبعي في سلايد 5:** في السطر الأخير في الصف الأول العمود الثالث كُتب `s_y × -x_c + x_c` ثم `x_c(1 - s_y)` سهواً — والصحيح هو **`s_x`** أي **`x_c(1 - s_x)`** (تماماً كما هو مكتوب في السطر الأوسط من نفس السلايد وفي سلايد 3 وسلايد 9!).'
        ],
        points: [{ term: 'Slide 5 Typo Fix', desc: 'الصف 1 العمود 3 الصحيح هو **`x_c(1 - s_x)`** (وليس `x_c(1 - s_y)`!).' }],
        notebook: { title: 'Slide 5 Typo Fix:', lines: [{ en: 'Fix: Row 1 Col 3 must be xc(1 - sx), NOT xc(1 - sy)!', ar: 'تصحيح سلايد 5: الصف 1 عمود 3 هو xc(1 - sx) وليس sy!' }] }
      },
      {
        num: 6,
        title: 'التحويل الثاني: الدوران المركّب حول المركز R(x_c, y_c, θ)',
        enTitle: 'Second Transformation: Composite Rotation About Centroid',
        explanation: [
          'ده شرح سلايد 6: التحويل الثاني هو الدوران حول المركز `(x_c, y_c)` بزاوية `θ`، ويُكتب بالساندوتش: `R(x_c, y_c, θ) = T(x_c, y_c) · R(θ) · T(-x_c, -y_c)`.'
        ],
        points: [{ term: 'R(x_c, y_c, θ)', desc: 'نفس مصفوفة `Pivot-Point Rotation` التي اشتققناها في المحاضرة الرابعة.' }],
        notebook: { title: 'Second Transform:', lines: [{ en: 'R(xc, yc, θ) = T(xc, yc) · R(θ) · T(-xc, -yc).', ar: 'التحويل الثاني: دوران حول المركز (xc, yc).' }] }
      },
      {
        num: 7,
        title: 'مصفوفة الدوران حول المركز — تنبيه تصحيح خطأ مطبعي مهم بالسلايد!',
        enTitle: 'Centroid Rotation Matrix — Critical Slide 7 Typo Alert!',
        explanation: [
          'ده شرح سلايد 7 — **تنبيه امتحاني مهم جداً!** بص على العمود الثالث في سلايد 7 (وتكرر نفس الخطأ في سلايد 9):',
          'السلايد كتبت `+ x_c sin θ` في الصف الأول و `- y_c sin θ` في الصف الثاني بالخطأ! **والصحيح رياضياً 100%** (زي ما اشتققناه في المحاضرة الرابعة سلايد 8، وزي ما طلع صح في سلايد 10!): الصف الأول فيه **`+ y_c sin θ`** والصف الثاني فيه **`- x_c sin θ`**!'
        ],
        points: [
          { term: 'Corrected Column 3 of R(x_c, y_c, θ)', desc: ['Row 1 Col 3 (صحيح): `x_c(1 - cos θ) + y_c sin θ` (مع `y_c` وليس `x_c`!).', 'Row 2 Col 3 (صحيح): `y_c(1 - cos θ) - x_c sin θ` (مع `x_c` وليس `y_c`!).'] }
        ],
        matrices: [
          {
            label: 'المصفوفة الصحيحة لـ R(x_c, y_c, θ) بعد تصحيح خطأ سلايد 7 و 9',
            parts: [
              { type: 'mat', caption: 'Correct R(xc,yc,θ)', cols: 3, cells: ['cosθ', '-sinθ', { t: 'xc(1-cosθ)+yc·sinθ', hl: 'amber' }, 'sinθ', 'cosθ', { t: 'yc(1-cosθ)-xc·sinθ', hl: 'amber' }, '0', '0', '1'] }
            ],
            note: 'الخلايا الصفراء توضح التصحيح: `+y_c sinθ` في الصف الأول و `-x_c sinθ` في الصف الثاني!'
          }
        ],
        notebook: { title: 'Slide 7 & 9 Typo Fix:', lines: [{ en: 'Fix: Row1 has +yc sinθ (not +xc sinθ); Row2 has -xc sinθ (not -yc sinθ)!', ar: 'تصحيح سلايد 7 و 9: صف 1 فيه +yc sinθ وصف 2 فيه -xc sinθ!' }] },
        examSpot: {
          tag: 'Slide Typo Saver · Slide 7 & 9',
          items: [{ en: 'In pivot rotation matrix: Row 1 Col 3 = xc(1-cosθ) + yc sinθ and Row 2 Col 3 = yc(1-cosθ) - xc sinθ.', ar: 'لا تنقل خطأ سلايد 7 في الامتحان — وتأكيد الصحة موجود في الناتج النهائي في سلايد 10 نفسه!' }]
        }
      },
      {
        num: 8,
        title: 'التحويل الثالث (الإزاحة) والتركيب النهائي — A\' = T(tx, ty) · R(xc, yc, θ) · S(xc, yc, sx, sy) · A',
        enTitle: 'Third Transformation (Translation) & Final Composite Order',
        explanation: [
          'ده شرح سلايد 8: التحويل الثالث هو إزاحة عادية `T(t_x, t_y)`. بدمج الثلاثة من اليمين لليسار (أولاً التحجيم، ثانياً الدوران، ثالثاً الإزاحة):',
          '**`A\' = T(t_x, t_y) · R(x_c, y_c, θ) · S(x_c, y_c, s_x, s_y) · A`**! (ملحوظة شكلية: الجملة الثانية في السلايد منسوخة سهواً من سلايد 6 عن الدوران، والمقصود هو الإزاحة).'
        ],
        points: [{ term: 'Right-to-Left Composite Order', desc: '`S` (الأقرب لـ `A` يميناً) ← ثم `R` (في الوسط) ← ثم `T` (على اليسار).' }],
        notebook: { title: 'Final Composite Equation:', lines: [{ en: 'A\' = T(tx,ty) · R(xc,yc,θ) · S(xc,yc,sx,sy) · A.', ar: 'المعادلة النهائية: A\' = T · R(centroid) · S(centroid) · A.' }] }
      },
      {
        num: 9,
        title: 'كتابة المصفوفات الثلاث متجاورة قبل الضرب النهائي',
        enTitle: 'Writing the Three 3×3 Matrices Side by Side',
        explanation: [
          'ده شرح سلايد 9: هنا رصّينا الثلاث مصفوفات `3×3` جنب بعض (`T × R × S × A`). تذكر أن `x_g, y_g` في المصفوفة الثالثة المقصود بها نفس المركز `(x_c, y_c)`، وتذكر تصحيح `+y_c sin θ` و `-x_c sin θ` في المصفوفة الوسطى.'
        ],
        points: [{ term: 'Three-Matrix Product', desc: 'بضرب المصفوفات الثلاث (مع نفس المركز `x_c, y_c`) تنتج المصفوفة المدمجة الصحيحة في سلايد 10!' }],
        notebook: { title: 'Matrix Setup:', lines: [{ en: 'Multiply T(tx,ty) × R(xc,yc,θ) × S(xc,yc,sx,sy) to get single 3x3.', ar: 'نضرب T × R × S لنحصل على مصفوفة واحدة 3×3.' }] }
      },
      {
        num: 10,
        title: 'المصفوفة المركّبة النهائية الصحيحة 100% للتحجيم والدوران حول المركز ثم الإزاحة!',
        enTitle: 'Final Verified Composite Matrix for Scale + Rotate (Centroid) + Translate',
        explanation: [
          'ده شرح سلايد 10 — **الناتج النهائي ده صحيح 100% وعبقري!** بص على كل خانة فيه:',
          '• الجزء الخطي `2×2`: `[[s_x cos θ, -s_y sin θ], [s_x sin θ, s_y cos θ]]` (لاحظ إن `s_x` مضروبة في العمود الأول و `s_y` مضروبة في العمود الثاني لأن `S` اتنفذت قبل `R`!).\n• العمود الثالث: الصف 1 = **`x_c(1 - s_x cos θ) + y_c s_y sin θ + t_x`** · الصف 2 = **`y_c(1 - s_y cos θ) - x_c s_x sin θ + t_y`**!'
        ],
        points: [
          { term: 'Why This Proof Confirms Slide 7 Fix', desc: 'بص على العمود الثالث في سلايد 10: فعلاً `+ y_c s_y sin θ` و `- x_c s_x sin θ` — وبذلك تأكدنا 100% من صحة الاشتقاق!' },
          { term: 'Smart Shortcut Proof', desc: 'في الحقيقة: `T(tx,ty) · [T(c)·R·T(-c)] · [T(c)·S·T(-c)]` يتبسط فيها `T(-c)·T(c) = I` مباشرة فتصبح `T(xc+tx, yc+ty) · R(θ) · S(sx, sy) · T(-xc, -yc)`!' }
        ],
        matrices: [
          {
            label: 'المصفوفة المركّبة النهائية (Slide 10 — صحيحة 100%)',
            parts: [
              {
                type: 'mat',
                caption: 'T·R(c)·S(c)',
                cols: 3,
                cells: [
                  { t: 'sx·cosθ', hl: 'copper' }, { t: '-sy·sinθ', hl: 'copper' }, { t: 'xc(1-sx·c)+yc·sy·s+tx', hl: 'sage' },
                  { t: 'sx·sinθ', hl: 'copper' }, { t: 'sy·cosθ', hl: 'copper' }, { t: 'yc(1-sy·c)-xc·sx·s+ty', hl: 'sage' },
                  '0', '0', '1'
                ]
              }
            ],
            note: 'لو عوّضت بالنقطة المركزية `(x_c, y_c)` نفسها في المصفوفة دي هتطلع لك `(x_c + t_x, y_c + t_y)` بالظبط (لم تتحرك بالتحجيم أو الدوران، فقط أُزيحت بمقدار `tx, ty`!).'
          }
        ],
        notebook: {
          title: 'Combined T·R(c)·S(c) Matrix (Verified):',
          lines: [
            { en: 'Row 1: [sx cosθ, -sy sinθ, xc(1 - sx cosθ) + yc sy sinθ + tx].', ar: 'صف 1: [sx cosθ, -sy sinθ, xc(1-sx cosθ)+yc sy sinθ+tx].' },
            { en: 'Row 2: [sx sinθ,  sy cosθ, yc(1 - sy cosθ) - xc sx sinθ + ty].', ar: 'صف 2: [sx sinθ, sy cosθ, yc(1-sy cosθ)-xc sx sinθ+ty].' }
          ]
        }
      },
      {
        num: 11,
        title: 'القسم الثاني — الحالات الثلاث للانعكاس العام (General Reflection)',
        enTitle: 'General Reflection — The 3 Cases',
        explanation: [
          'ده شرح سلايد 11: خريطة حالات الانعكاس العام الثلاث في المنهج:',
          '1) الحالة الأولى: الانعكاس حول **نقطة الأصل `(0, 0)`** (مشروحة في باقي المحاضرة دي!).\n2) الحالة الثانية: الانعكاس حول **الخط القطري `y = x`** (مشروحة في المحاضرة التالية #6 = `lec-8`).\n3) الحالة الثالثة: الانعكاس حول **الخط المائل العام `y = ax + b`** (مشروحة في `lec-8` وسؤال الـ 7 درجات في فاينل 2026!).'
        ],
        points: [{ term: '3 Cases of General Reflection', desc: ['Case I: Coordinate Origin `(0, 0)`', 'Case II: Diagonal Line `y = x`', 'Case III: General Line `y = ax + b`'] }],
        notebook: { title: '3 General Reflection Cases:', lines: [{ en: 'I: Origin (0,0)  |  II: Diagonal y = x  |  III: General line y = ax + b.', ar: 'الحالات الثلاث: الأصل (0,0) | القطر y=x | الخط العام y=ax+b.' }] }
      },
      {
        num: 12,
        title: 'الحالة الأولى للانعكاس: الانعكاس حول نقطة الأصل (0, 0)',
        enTitle: 'First Reflection Case: Reflection About Coordinate Origin (0, 0)',
        explanation: [
          'ده شرح سلايد 12: المطلوب اشتقاق المصفوفة المركّبة للانعكاس حول نقطة الأصل `(0, 0)`، وأفضل طريقة للفهم هي رسم مثلث بسيط في الربع الأول وملاحظة صورته في الربع الثالث!'
        ],
        points: [{ term: 'Origin Reflection Goal', desc: 'قلب كل نقطة `(x, y)` إلى صورتها المتماثلة حول الأصل `(-x, -y)`.' }],
        notebook: { title: 'First Reflection Case:', lines: [{ en: 'Derive composite reflection matrix about coordinate origin (0,0).', ar: 'اشتقاق مصفوفة الانعكاس حول نقطة الأصل (0,0).' }] }
      },
      {
        num: 13,
        title: 'التصور البصري: مثلث في الربع الأول (1,1),(3,1),(2,3) وانعكاسه في الربع الثالث',
        enTitle: 'Illustration: Triangle Reflected About Origin (0, 0)',
        explanation: [
          'ده شرح سلايد 13: بص على المثلث الأزرق في الربع الأول `(1,1), (3,1), (2,3)` والمثلث الأحمر المعكوس حول الأصل في الربع الثالث `(-1,-1), (-3,-1), (-2,-3)`!',
          'لاحظ إن كل نقطة اتعكست إشارة الـ `x` بتاعتها وكمان اتعكست إشارة الـ `y` بتاعتها! يعني كأنك عملت انعكاس حول `y` وبعده انعكاس حول `x` (أو العكس) — وكمان هي نفسها تماماً دوران `180°` حول الأصل!'
        ],
        points: [{ term: 'Coordinate Flip', desc: '`a(1,1) → a\'(-1,-1)` · `b(3,1) → b\'(-3,-1)` · `c(2,3) → c\'(-2,-3)`.' }],
        notebook: { title: 'Visual Origin Reflection:', lines: [{ en: 'Quadrant I triangle maps to Quadrant III: (x, y) → (-x, -y).', ar: 'المثلث في الربع الأول ينعكس إلى الربع الثالث: (x, y) → (-x, -y).' }] }
      },
      {
        num: 14,
        title: 'الطريقة الأولى: انعكاس حول Y ثم انعكاس حول X — A² = Ref(x) · Ref(y) · A',
        enTitle: 'First Way: Reflect About y-Axis, Then About x-Axis',
        explanation: [
          'ده شرح سلايد 14: الطريقة الأولى لتحقيق الانعكاس حول الأصل: أولاً نعمل انعكاس حول محور `y` (`A¹ = Ref(y)·A`) فينتقل الشكل للربع الثاني، ثم نعمل انعكاس حول محور `x` (`A² = Ref(x)·A¹`) فينزل للربع الثالث!'
        ],
        points: [{ term: 'First Way Formula', desc: '`A² = Ref(x) · Ref(y) · A`.' }],
        notebook: { title: 'Way 1:', lines: [{ en: 'Way 1: A² = Ref(x) · Ref(y) · A.', ar: 'الطريقة 1: انعكاس حول y ثم حول x.' }] }
      },
      {
        num: 15,
        title: 'ضرب مصفوفتي الطريقة الأولى: Ref(x) · Ref(y) = diag(-1, -1, 1)',
        enTitle: 'Matrix Product for Way 1: Ref(x) · Ref(y)',
        explanation: [
          'ده شرح سلايد 15: نضرب مصفوفة `Ref(x) = diag(1, -1, 1)` في `Ref(y) = diag(-1, 1, 1)` فينتج فوراً **`[[-1, 0, 0], [0, -1, 0], [0, 0, 1]]`**!'
        ],
        points: [{ term: 'Origin Reflection Matrix', desc: '`x\' = -x` و `y\' = -y` — وهي مطابقة تماماً لمصفوفة الدوران `R(180°)`!' }],
        matrices: [
          {
            label: 'حاصل الضرب: Ref(x) × Ref(y) = Ref(Origin)',
            parts: [
              { type: 'mat', caption: 'Ref(x)', cols: 3, cells: ['1', '0', '0', '0', { t: '-1', hl: 'danger' }, '0', '0', '0', '1'] },
              { type: 'op', text: '×' },
              { type: 'mat', caption: 'Ref(y)', cols: 3, cells: [{ t: '-1', hl: 'danger' }, '0', '0', '0', '1', '0', '0', '0', '1'] },
              { type: 'op', text: '=' },
              { type: 'mat', caption: 'Ref(0,0)', cols: 3, cells: [{ t: '-1', hl: 'copper' }, '0', '0', '0', { t: '-1', hl: 'copper' }, '0', '0', '0', '1'] }
            ],
            note: 'القطر الرئيسي أصبح `(-1, -1, 1)` فيعكس إشارتي `x` و `y` معاً!'
          }
        ],
        notebook: { title: 'Way 1 Result:', lines: [{ en: 'Ref(x) · Ref(y) = diag(-1, -1, 1) = R(180°).', ar: 'الناتج: diag(-1, -1, 1) وهو مطابق لدوران 180°.' }] }
      },
      {
        num: 16,
        title: 'الطريقة الثانية: انعكاس حول X ثم انعكاس حول Y — A² = Ref(y) · Ref(x) · A',
        enTitle: 'Second Way: Reflect About x-Axis, Then About y-Axis',
        explanation: [
          'ده شرح سلايد 16: لو عكسنا الترتيب: أولاً انعكاس حول `x` (`A¹ = Ref(x)·A`) فينزل للربع الرابع، ثم انعكاس حول `y` (`A² = Ref(y)·A¹`) فينتقل للربع الثالث!'
        ],
        points: [{ term: 'Second Way Formula', desc: '`A² = Ref(y) · Ref(x) · A`.' }],
        notebook: { title: 'Way 2:', lines: [{ en: 'Way 2: A² = Ref(y) · Ref(x) · A.', ar: 'الطريقة 2: انعكاس حول x ثم حول y.' }] }
      },
      {
        num: 17,
        title: 'نتيجة الطريقة الثانية: الطريقتان متطابقتان تماماً (حالة خاصة إبدالية!)',
        enTitle: 'Both Ways Produce the Exact Same Matrix diag(-1, -1, 1)',
        explanation: [
          'ده شرح سلايد 17: ملاحظة امتحانية ممتازة (تجي في صح وغلط!): رغم إن ضرب المصفوفات عموماً غير إبدالي، إلا إن **`Ref(x) · Ref(y) = Ref(y) · Ref(x) = diag(-1, -1, 1)`** (لأنهما مصفوفتان قطريتان `Diagonal Matrices`!)، فلا يفرق بأي طريقة تبدأ!'
        ],
        points: [{ term: 'Commutative Special Case', desc: '`Ref(x) · Ref(y) = Ref(y) · Ref(x) = Ref(0, 0) = R(180°)`.' }],
        notebook: { title: 'Key Note:', lines: [{ en: 'Ref(x)·Ref(y) = Ref(y)·Ref(x) = diag(-1,-1,1) — order does not matter here!', ar: 'الطريقتان تعطيان نفس المصفوفة تماماً diag(-1,-1,1)!' }] },
        quiz: {
          source: 'Ch4 Lecture #5 · Slide 17',
          question: 'Which statement is TRUE about reflecting a 2D object about the coordinate origin (0, 0)?',
          options: [
            'Ref(x)·Ref(y) gives a different matrix than Ref(y)·Ref(x)',
            'Both Ref(x)·Ref(y) and Ref(y)·Ref(x) equal diag(-1, -1, 1), equivalent to R(180°)',
            'Origin reflection only negates x and keeps y unchanged',
            'Origin reflection changes the area of the object'
          ],
          correct: 1,
          explanation: 'لأن `Ref(x)` و `Ref(y)` مصفوفتان قطريتان، فـ `Ref(x)·Ref(y) = Ref(y)·Ref(x) = diag(-1, -1, 1)` وهو مطابق تماماً لدوران `180°`.'
        }
      },
      {
        num: 18,
        title: 'مثال عملي: انعكاس المضلع الخماسي V1..V5 حول نقطة الأصل (0, 0)',
        enTitle: 'Example: Reflect 5-Vertex Polygon About Origin (0, 0)',
        explanation: [
          'ده شرح سلايد 18: المطلوب عكس المضلع الخماسي `V1(1, 0.5), V2(3, 1), V3(3, 3), V4(2, 2), V5(1, 3.5)` حول نقطة الأصل باستخدام المصفوفة `diag(-1, -1, 1)`.'
        ],
        points: [{ term: 'Polygon Vertices', desc: '`V1(1, 0.5)`, `V2(3, 1)`, `V3(3, 3)`, `V4(2, 2)`, `V5(1, 3.5)`.' }],
        notebook: { title: 'Origin Reflection Example:', lines: [{ en: 'Apply diag(-1, -1, 1) to V1..V5.', ar: 'تطبيق diag(-1, -1, 1) على رؤوس المضلع الخمسة.' }] }
      },
      {
        num: 19,
        title: 'الخطوة 1: انعكاس V1(1, 0.5) → (-1, -0.5)',
        enTitle: 'Step 1: Reflect V1(1, 0.5) → (-1, -0.5)',
        explanation: ['ده شرح سلايد 19: بضرب `diag(-1, -1, 1)` في `[1, 0.5, 1]^T` نحصل على **`V1\' = (-1, -0.5)`**.'],
        points: [{ term: 'V1(1, 0.5) → (-1, -0.5)', desc: 'عكس إشارة كل من `x` و `y`.' }],
        notebook: { title: 'Step 1:', lines: [{ en: 'V1\' = (-1, -0.5).', ar: 'V1\' = (-1, -0.5).' }] }
      },
      {
        num: 20,
        title: 'الخطوة 2: انعكاس V2(3, 1) → (-3, -1)',
        enTitle: 'Step 2: Reflect V2(3, 1) → (-3, -1)',
        explanation: ['ده شرح سلايد 20: بضرب `diag(-1, -1, 1)` في `[3, 1, 1]^T` نحصل على **`V2\' = (-3, -1)`**.'],
        points: [{ term: 'V2(3, 1) → (-3, -1)', desc: 'عكس إشارة كل من `x` و `y`.' }],
        notebook: { title: 'Step 2:', lines: [{ en: 'V2\' = (-3, -1).', ar: 'V2\' = (-3, -1).' }] }
      },
      {
        num: 21,
        title: 'الخطوة 3: انعكاس V3(3, 3) → (-3, -3)',
        enTitle: 'Step 3: Reflect V3(3, 3) → (-3, -3)',
        explanation: ['ده شرح سلايد 21: بضرب `diag(-1, -1, 1)` في `[3, 3, 1]^T` نحصل على **`V3\' = (-3, -3)`**.'],
        points: [{ term: 'V3(3, 3) → (-3, -3)', desc: 'عكس إشارة كل من `x` و `y`.' }],
        notebook: { title: 'Step 3:', lines: [{ en: 'V3\' = (-3, -3).', ar: 'V3\' = (-3, -3).' }] }
      },
      {
        num: 22,
        title: 'الخطوة 4: انعكاس V4(2, 2) → (-2, -2)',
        enTitle: 'Step 4: Reflect V4(2, 2) → (-2, -2)',
        explanation: ['ده شرح سلايد 22: بضرب `diag(-1, -1, 1)` في `[2, 2, 1]^T` نحصل على **`V4\' = (-2, -2)`**.'],
        points: [{ term: 'V4(2, 2) → (-2, -2)', desc: 'عكس إشارة كل من `x` و `y`.' }],
        notebook: { title: 'Step 4:', lines: [{ en: 'V4\' = (-2, -2).', ar: 'V4\' = (-2, -2).' }] }
      },
      {
        num: 23,
        title: 'الخطوة 5: انعكاس V5(1, 3.5) → (-1, -3.5)',
        enTitle: 'Step 5: Reflect V5(1, 3.5) → (-1, -3.5)',
        explanation: ['ده شرح سلايد 23: بضرب `diag(-1, -1, 1)` في `[1, 3.5, 1]^T` نحصل على **`V5\' = (-1, -3.5)`**.'],
        points: [{ term: 'V5(1, 3.5) → (-1, -3.5)', desc: 'عكس إشارة كل من `x` و `y`.' }],
        notebook: { title: 'Step 5:', lines: [{ en: 'V5\' = (-1, -3.5).', ar: 'V5\' = (-1, -3.5).' }] }
      },
      {
        num: 24,
        title: 'الرسم النهائي: المضلع الأصلي (الربع 1) والمضلع المعكوس حول الأصل (الربع 3)',
        enTitle: 'Plot: Original vs Origin-Reflected 5-Vertex Polygon',
        explanation: [
          'ده شرح سلايد 24: بص على المضلع الأزرق في الربع الأول والمضلع الأحمر المقلوب في الربع الثالث — انعكاس كامل حول `(0, 0)` (مطابق لدوران `180°`!).'
        ],
        points: [{ term: 'All 5 Reflected Vertices', desc: '`(-1, -0.5), (-3, -1), (-3, -3), (-2, -2), (-1, -3.5)`.' }],
        notebook: { title: 'Example Result:', lines: [{ en: '(-1,-0.5), (-3,-1), (-3,-3), (-2,-2), (-1,-3.5).', ar: 'الرؤوس الخمسة الجديدة كلها في الربع الثالث.' }] }
      },
      {
        num: 25,
        title: 'حل تمرين سلايد 25 (فكرة جديدة!): الانعكاس حول النقطة العامة (3, 2)',
        enTitle: 'Solved Exercise (Slide 25): Reflect Polygon About Arbitrary Point (3, 2)',
        explanation: [
          'ده شرح سلايد 25 — **فكرة امتحان مميزة جداً ومحلولة بالكامل هنا!** المطلوب عكس نفس المضلع الخماسي حول **النقطة `(3, 2)`** (بدل نقطة الأصل `(0, 0)`!).',
          'بقاعدة الساندوتش اللي اتعلمناها: `M = T(3, 2) · Ref(0, 0) · T(-3, -2)`! لما نضرب التلات مصفوفات تطلع مصفوفة سحرية وسهلة جداً: **`[[-1, 0, 6], [0, -1, 4], [0, 0, 1]]`** — يعني ببساطة **`x\' = 2(3) - x = 6 - x`** و **`y\' = 2(2) - y = 4 - y`**!'
        ],
        points: [
          {
            term: 'General Formula for Reflection About Any Point (x_p, y_p)',
            desc: '`M = T(x_p, y_p) · Ref(0, 0) · T(-x_p, -y_p) = [[-1, 0, 2x_p], [0, -1, 2y_p], [0, 0, 1]]` ← أي `x\' = 2x_p - x` و `y\' = 2y_p - y`!'
          },
          {
            term: 'Complete Solved Vertices for (3, 2) → (6 - x, 4 - y)',
            desc: [
              '`V1(1, 0.5) → (6-1, 4-0.5)` = **`(5, 3.5)`**',
              '`V2(3, 1) → (6-3, 4-1)` = **`(3, 3)`**',
              '`V3(3, 3) → (6-3, 4-3)` = **`(3, 1)`**',
              '`V4(2, 2) → (6-2, 4-2)` = **`(4, 2)`**',
              '`V5(1, 3.5) → (6-1, 4-3.5)` = **`(5, 0.5)`**'
            ]
          }
        ],
        easyGuide: {
          title: 'ببساطة — التحقق بقاعدة المنتصف في ثانيتين!',
          analogy: 'عشان تتأكد إن حلك صح 100%: منتصف أي نقطة مع صورتها لازم يطلع بالظبط مركز الانعكاس `(3, 2)`!',
          steps: [
            'تحقق على `V1(1, 0.5)` و `V1\'(5, 3.5)`: المنتصف = `((1+5)/2, (0.5+3.5)/2) = (3, 2)` ✓!',
            'تحقق على `V4(2, 2)` و `V4\'(4, 2)`: المنتصف = `(3, 2)` ✓!',
            'بالمصفوفة: `T(3,2)·Ref(0,0)·T(-3,-2) = [[-1, 0, 6], [0, -1, 4], [0, 0, 1]]`.'
          ],
          shortcut: 'الانعكاس حول أي نقطة `(xp, yp)`: `M = [[-1, 0, 2xp], [0, -1, 2yp], [0, 0, 1]]` ← `(2xp - x, 2yp - y)`!'
        },
        matrices: [
          {
            label: 'المصفوفة المركّبة للانعكاس حول النقطة (3, 2)',
            parts: [
              { type: 'mat', caption: 'T(3,2)', cols: 3, cells: ['1', '0', '3', '0', '1', '2', '0', '0', '1'] },
              { type: 'op', text: '×' },
              { type: 'mat', caption: 'Ref(0,0)', cols: 3, cells: ['-1', '0', '0', '0', '-1', '0', '0', '0', '1'] },
              { type: 'op', text: '×' },
              { type: 'mat', caption: 'T(-3,-2)', cols: 3, cells: ['1', '0', '-3', '0', '1', '-2', '0', '0', '1'] },
              { type: 'op', text: '=' },
              { type: 'mat', caption: 'M', cols: 3, cells: [{ t: '-1', hl: 'copper' }, '0', { t: '6', hl: 'sage' }, '0', { t: '-1', hl: 'copper' }, { t: '4', hl: 'sage' }, '0', '0', '1'] }
            ],
            note: 'تُطبق فوراً كـ `x\' = 6 - x` و `y\' = 4 - y`!'
          }
        ],
        notebook: {
          title: 'Slide 25 Exercise Solution — Reflect About (3, 2):',
          lines: [
            { en: 'M = T(3,2)·Ref(0,0)·T(-3,-2) = [[-1,0,6], [0,-1,4], [0,0,1]].', ar: 'المصفوفة: [[-1,0,6], [0,-1,4], [0,0,1]] أي (6-x, 4-y).' },
            { en: 'Result: (5,3.5), (3,3), (3,1), (4,2), (5,0.5).', ar: 'الناتج: (5,3.5), (3,3), (3,1), (4,2), (5,0.5).' }
          ]
        },
        quiz: {
          source: 'Ch4 Lecture #5 · Slide 25 Exercise',
          question: 'What is the composite 3×3 matrix for reflecting a 2D point about an arbitrary center point (3, 2)?',
          options: [
            '[[-1, 0, 3], [0, -1, 2], [0, 0, 1]]',
            '[[-1, 0, 6], [0, -1, 4], [0, 0, 1]]',
            '[[1, 0, -6], [0, 1, -4], [0, 0, 1]]',
            '[[-1, 0, -6], [0, -1, -4], [0, 0, 1]]'
          ],
          correct: 1,
          explanation: 'بحساب `T(3,2)·Ref(0,0)·T(-3,-2)`: العمود الثالث هو `(-1)(-3)+3 = 6` و `(-1)(-2)+2 = 4` ← `[[-1, 0, 6], [0, -1, 4], [0, 0, 1]]`.'
        }
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
