/* ============================================================================
   Official ZU-FCI Past Exam — Computer Graphics (CS222)
   Final Exam 2024 (Model-1, Jan 2024 — Dr. Hanaa M. Hamza)
   Complete 90 Questions (88 MCQ + 2 True/False) with Step-by-Step Solutions
   ============================================================================ */
(function (root) {
  'use strict';

  root.CG_PAST_EXAMS = root.CG_PAST_EXAMS || {};

  var CTX_CIRCLE_8PT =
    'According to the 8-point symmetry in circle drawing (centered at the origin), the given point in Octant 8 (4th quadrant, below +x axis) is (3, -1). Going counterclockwise around the circle: (a1, b1) is in Octant 1 (0°–45°), (a2, b2) in Octant 2 (45°–90°), (a3, b3) in Octant 3 (90°–135°), (a4, b4) in Octant 4 (135°–180°), (a5, b5) in Octant 5 (180°–225°), (a6, b6) in Octant 6 (225°–270°), and (a7, b7) in Octant 7 (270°–315°). Choose the correct missing coordinates:';

  var CTX_ELLIPSE_8_6 =
    'Given input ellipse parameters rx = 8 and ry = 6, determine pixel positions along the ellipse path in the first quadrant using the midpoint ellipse algorithm:';

  var CTX_SQUARE_STRETCH =
    'Stretching the square with vertices V1(0,0), V2(1,0), V3(1,1) & V4(0,1) along the diagonal from (0,0) to (1,1) using the scaling parameters sx = 1, sy = 2. Derive the transformation matrix in the form [x\', y\', 1]^T = [[a11, a12, 0], [a21, a22, 0], [0, 0, 1]] · [x, y, 1]^T and choose the correct answers:';

  root.CG_PAST_EXAMS['final-2024'] = {
    id: 'final-2024',
    kind: 'final',
    year: '2024',
    badgeCode: 'CS222 · FINAL 2024',
    shortTab: 'فاينل 2024',
    shortTitle: 'امتحان الفاينل 2024 — كامل',
    kicker: 'امتحان نهاية الفصل الدراسي · فاينل 2024',
    title: 'امتحان الفاينل الرسمي 2024 — جميع الأسئلة بالشرح المفصّل والخطوات',
    metaLabel: '2024 · فاينل رسمي',
    duration: '3 ساعات',
    questions: [
      /* ======================================================================
         SECTION 1: 8-POINT SYMMETRY IN CIRCLE DRAWING (Q1 – Q7)
         ====================================================================== */
      {
        num: 1,
        section: 'القسم الأول · تماثل الدائرة ذو الثماني نقاط (Q1–Q7)',
        context: CTX_CIRCLE_8PT,
        type: 'mcq',
        q: 'The Point (a1, b1), Its coordinate value ________',
        options: ['(1, 3)', '(3, 1)', '(-1, 3)', '(-1, -3)'],
        correct: 1,
        origin: 'الفصل 3 (الجزء 2) · 8-Way Circle Symmetry',
        whyPoints: [
          'النقطة المعطاة في الثُمن الثامن هي `(3, -1)` (في الربع الرابع أسفل محور `+x`).',
          'النقطة `(a1, b1)` تقع في الثُمن الأول (`0°–45°`) مباشرة فوق `(3, -1)`، فهي انعكاسها حول محور `x` (نقلب إشارة `y` فقط): `(3, -1) → (3, 1)`.'
        ]
      },
      {
        num: 2,
        section: 'القسم الأول · تماثل الدائرة ذو الثماني نقاط (Q1–Q7)',
        context: CTX_CIRCLE_8PT,
        type: 'mcq',
        q: 'The Point (a2, b2), Its coordinate value ________',
        options: ['(1, 3)', '(3, 1)', '(-1, 3)', '(-1, -3)'],
        correct: 0,
        origin: 'الفصل 3 (الجزء 2) · 8-Way Circle Symmetry',
        whyPoints: [
          'النقطة `(a2, b2)` تقع في الثُمن الثاني (`45°–90°`) داخل الربع الأول، أي انعكاس `(a1, b1) = (3, 1)` حول الخط القطري `y = x`.',
          'الانعكاس حول `y = x` يُبدّل الإحداثيين `(x, y) → (y, x)` مع الاحتفاظ بالإشارات الموجبة في الربع الأول، فتصبح `(1, 3)`.'
        ]
      },
      {
        num: 3,
        section: 'القسم الأول · تماثل الدائرة ذو الثماني نقاط (Q1–Q7)',
        context: CTX_CIRCLE_8PT,
        type: 'mcq',
        q: 'The Point (a3, b3), Its coordinate value ________',
        options: ['(1, 3)', '(3, 1)', '(-1, 3)', '(-1, -3)'],
        correct: 2,
        origin: 'الفصل 3 (الجزء 2) · 8-Way Circle Symmetry',
        whyPoints: [
          'النقطة `(a3, b3)` تقع في الثُمن الثالث (`90°–135°`) في الربع الثاني بالقرب من محور `+y`، وهي انعكاس `(a2, b2) = (1, 3)` حول محور `y`.',
          'الانعكاس حول محور `y` يغيّر إشارة `x` فقط: `(1, 3) → (-1, 3)`.'
        ]
      },
      {
        num: 4,
        section: 'القسم الأول · تماثل الدائرة ذو الثماني نقاط (Q1–Q7)',
        context: CTX_CIRCLE_8PT,
        type: 'mcq',
        q: 'The Point (a4, b4), Its coordinate value ________',
        options: ['(1, 3)', '(3, 1)', '(-3, 1)', '(-1, -3)'],
        correct: 2,
        origin: 'الفصل 3 (الجزء 2) · 8-Way Circle Symmetry',
        whyPoints: [
          'النقطة `(a4, b4)` تقع في الثُمن الرابع (`135°–180°`) في الربع الثاني بالقرب من محور `-x`، وهي انعكاس `(a1, b1) = (3, 1)` حول محور `y`.',
          'بضرب إحداثي `x` في `-1` (أو تبديل إحداثيي `(-1, 3)` مع إشارات الربع الثاني `(-, +)`): نحصل على `(-3, 1)`.'
        ]
      },
      {
        num: 5,
        section: 'القسم الأول · تماثل الدائرة ذو الثماني نقاط (Q1–Q7)',
        context: CTX_CIRCLE_8PT,
        type: 'mcq',
        q: 'The Point (a5, b5), Its coordinate value ________',
        options: ['(-3, -1)', '(3, 1)', '(-3, 1)', '(-1, -3)'],
        correct: 0,
        origin: 'الفصل 3 (الجزء 2) · 8-Way Circle Symmetry',
        whyPoints: [
          'النقطة `(a5, b5)` تقع في الثُمن الخامس (`180°–225°`) في الربع الثالث بالقرب من محور `-x`، وهي انعكاس `(a4, b4) = (-3, 1)` حول محور `x`.',
          'في الربع الثالث كلتا الإشارتين سالبتان `(-, -)`، وبقلب إشارة `y` نحصل على `(-3, -1)`.'
        ]
      },
      {
        num: 6,
        section: 'القسم الأول · تماثل الدائرة ذو الثماني نقاط (Q1–Q7)',
        context: CTX_CIRCLE_8PT,
        type: 'mcq',
        q: 'The Point (a6, b6), Its coordinate value ________',
        options: ['(-3, -1)', '(3, 1)', '(-3, 1)', '(-1, -3)'],
        correct: 3,
        origin: 'الفصل 3 (الجزء 2) · 8-Way Circle Symmetry',
        whyPoints: [
          'النقطة `(a6, b6)` تقع في الثُمن السادس (`225°–270°`) في الربع الثالث بالقرب من محور `-y`، وهي انعكاس `(a5, b5) = (-3, -1)` حول `y = x`.',
          'بتبديل الإحداثيين مع الإبقاء على إشارات الربع الثالث `(-, -)` نحصل على `(-1, -3)`.'
        ]
      },
      {
        num: 7,
        section: 'القسم الأول · تماثل الدائرة ذو الثماني نقاط (Q1–Q7)',
        context: CTX_CIRCLE_8PT,
        type: 'mcq',
        q: 'The Point (a7, b7), Its coordinate value ________',
        options: ['(-3, -1)', '(1, -3)', '(-1, -3)', '(-1, 3)'],
        correct: 1,
        origin: 'الفصل 3 (الجزء 2) · 8-Way Circle Symmetry',
        whyPoints: [
          'النقطة `(a7, b7)` تقع في الثُمن السابع (`270°–315°`) في الربع الرابع بالقرب من محور `-y`، وهي انعكاس `(a6, b6) = (-1, -3)` حول محور `y` (أو تبديل إحداثيي `(3, -1)` مع إشارات الربع الرابع `(+, -)`).',
          'إذن الإحداثيات الصحيحة هي `(1, -3)`.'
        ]
      },

      /* ======================================================================
         SECTION 2: MIDPOINT ELLIPSE ALGORITHM TRACE (Q8 – Q12)
         ====================================================================== */
      {
        num: 8,
          notIncluded: true,
          notIncludedReason: 'القطع الناقص (Ellipse) مش معانا في المنهج',
        section: 'القسم الثاني · مسألة Midpoint Ellipse (Q8–Q12)',
        context: CTX_ELLIPSE_8_6,
        type: 'mcq',
        q: 'The first initial point (x₀, y₀) = ________',
        options: ['(0, 8)', '(0, 6)', '(8, 6)', '(6, 8)'],
        correct: 1,
        origin: 'الفصل 3 (الجزء 3) · Midpoint Ellipse Algorithm',
        whyPoints: [
          'خوارزمية `Midpoint Ellipse` تبدأ دائمًا في المنطقة الأولى (`Region 1`) من أعلى نقطة على المحور الرأسي: `(x₀, y₀) = (0, ry)`.',
          'بالتعويض عن `ry = 6` نجد أن نقطة البداية هي `(0, 6)`.'
        ]
      },
      {
        num: 9,
          notIncluded: true,
          notIncludedReason: 'القطع الناقص (Ellipse) مش معانا في المنهج',
        section: 'القسم الثاني · مسألة Midpoint Ellipse (Q8–Q12)',
        context: CTX_ELLIPSE_8_6,
        type: 'mcq',
        q: 'The value of P1₀ = ________',
        options: ['23', '-23', '332', '-332'],
        correct: 3,
        origin: 'الفصل 3 (الجزء 3) · Midpoint Ellipse Algorithm',
        whyPoints: [
          'معامل القرار الابتدائي للمنطقة الأولى هو: `P1₀ = ry² - rx² · ry + (1/4) · rx²`.',
          'بالتعويض عن `rx = 8` (`rx² = 64`) و `ry = 6` (`ry² = 36`): `P1₀ = 36 - (64 × 6) + (0.25 × 64) = 36 - 384 + 16 = -332`.'
        ]
      },
      {
        num: 10,
          notIncluded: true,
          notIncludedReason: 'القطع الناقص (Ellipse) مش معانا في المنهج',
        section: 'القسم الثاني · مسألة Midpoint Ellipse (Q8–Q12)',
        context: CTX_ELLIPSE_8_6,
        type: 'mcq',
        q: 'The value of (x₁, y₁) = ________',
        options: ['(1, 8)', '(1, 6)', '(1, 7)', '(1, 9)'],
        correct: 1,
        origin: 'الفصل 3 (الجزء 3) · Midpoint Ellipse Algorithm',
        whyPoints: [
          'في المنطقة الأولى نزيد `x` بمقدار 1 في كل خطوة: `x₁ = x₀ + 1 = 0 + 1 = 1`.',
          'بما أن `P1₀ = -332 < 0`، فإن نقطة المنتصف داخل القطع الناقص، فلا نُغيّر `y` فتبقى `y₁ = y₀ = 6`، وتصبح النقطة `(1, 6)`.'
        ]
      },
      {
        num: 11,
          notIncluded: true,
          notIncludedReason: 'القطع الناقص (Ellipse) مش معانا في المنهج',
        section: 'القسم الثاني · مسألة Midpoint Ellipse (Q8–Q12)',
        context: CTX_ELLIPSE_8_6,
        type: 'mcq',
        q: 'The value of P1₁ = ________',
        options: ['224', '-224', '424', '424'],
        correct: 1,
        origin: 'الفصل 3 (الجزء 3) · Midpoint Ellipse Algorithm',
        whyPoints: [
          'عندما يكون `P1_k < 0` نحدّث معامل القرار بالقانون: `P1_{k+1} = P1_k + 2·ry²·x_{k+1} + ry²`.',
          'بالتعويض عن `P1₀ = -332` و `ry² = 36` و `x₁ = 1`: `P1₁ = -332 + 2(36)(1) + 36 = -332 + 72 + 36 = -224`.',
          'ملاحظة: في ورقة الامتحان طُبع الاختياران `(c)` و `(d)` كلاهما `424`، والإجابة الصحيحة هي `(b) -224`.'
        ]
      },
      {
        num: 12,
          notIncluded: true,
          notIncludedReason: 'القطع الناقص (Ellipse) مش معانا في المنهج',
        section: 'القسم الثاني · مسألة Midpoint Ellipse (Q8–Q12)',
        context: CTX_ELLIPSE_8_6,
        type: 'mcq',
        q: 'The value of (x₂, y₂) = ________',
        options: ['(2, 6)', '(2, 7)', '(1, 8)', '(2, 8)'],
        correct: 0,
        origin: 'الفصل 3 (الجزء 3) · Midpoint Ellipse Algorithm',
        whyPoints: [
          'نزيد `x` بمقدار 1 فتصبح `x₂ = x₁ + 1 = 2`.',
          'بما أن `P1₁ = -224 < 0`، لا يتغير `y` (`y₂ = y₁ = 6`)، فتكون النقطة التالية `(2, 6)`.'
        ]
      },

      /* ======================================================================
         SECTION 3: CLIPPING, ELLIPSE, TRANSFORMATIONS & BASICS (Q13 – Q25)
         ====================================================================== */
      {
        num: 13,
          notIncluded: true,
          notIncludedReason: 'القص (Clipping / Cohen-Sutherland) مش معانا في المنهج',
        section: 'القسم الثالث · القص والقطع الناقص ومخزن الإطار (Q13–Q25)',
        type: 'mcq',
        q: 'What is the primary use of clipping in computer graphics?',
        options: ['adding graphics', 'removing objects and lines', 'zooming', 'copying'],
        correct: 1,
        origin: 'الفصل 5 · Clipping & Viewing Pipeline',
        whyPoints: [
          'الوظيفة الأساسية لعملية القص (`Clipping`) هي إزالة الكائنات والخطوط (أو أجزائها) التي تقع خارج نافذة العرض (`viewing window`).'
        ]
      },
      {
        num: 14,
          notIncluded: true,
          notIncludedReason: 'القص (Clipping / Cohen-Sutherland) مش معانا في المنهج',
        section: 'القسم الثالث · القص والقطع الناقص ومخزن الإطار (Q13–Q25)',
        type: 'mcq',
        q: 'In line clipping, the portion of line which is ________ of window is cut and the portion that is ________ the window is kept.',
        options: ['outside, inside', 'inside, outside', 'exact copy, different', 'different, an exact copy'],
        correct: 0,
        origin: 'الفصل 5 · Line Clipping',
        whyPoints: [
          'في قص الخطوط (`Line Clipping`) يتم قص واستبعاد الجزء الواقع خارج النافذة (`outside`) والإبقاء على الجزء الواقع داخل النافذة (`inside`).'
        ]
      },
      {
        num: 15,
        section: 'القسم الثالث · القص والقطع الناقص ومخزن الإطار (Q13–Q25)',
        type: 'mcq',
        q: 'Two consecutive rotation transformation r1 and r2 are ________',
        options: ['Additive', 'Multiplicative', 'Subtractive', 'none of above'],
        correct: 0,
        origin: 'الفصل 4 · 2D Composite Transformations (Rotation)',
        whyPoints: [
          'دورانان متتاليان بزاويتين `θ1` و `θ2` يكافئان دورانًا واحدًا بمجموع الزاويتين: `R(θ2) · R(θ1) = R(θ1 + θ2)`.',
          'لذلك فإن الدوران (مثل الإزاحة) يُعد تحويلاً تجميعيًا (`Additive`)، بينما التحجيم (`Scaling`) يُعد تحويلاً ضربيًا (`Multiplicative`).'
        ]
      },
      {
        num: 16,
          notIncluded: true,
          notIncludedReason: 'القطع الناقص (Ellipse) مش معانا في المنهج',
        section: 'القسم الثالث · القص والقطع الناقص ومخزن الإطار (Q13–Q25)',
        type: 'mcq',
        q: 'Which of the following properties is followed by the ellipse?',
        options: ['8 - symmetry property', '6 - symmetry property', '4 - symmetry property', 'All of the above'],
        correct: 2,
        origin: 'الفصل 3 (الجزء 3) · Ellipse Symmetry',
        whyPoints: [
          'القطع الناقص (`Ellipse`) يمتلك تماثلاً رباعيًا (`4-way symmetry`) عبر الأرباع الأربعة `(±x, ±y)` فقط، لأن نصفي قطريه `rx` و `ry` غير متساويين في الحالة العامة.',
          'بينما الدائرة (`Circle`) هي التي تمتلك تماثلاً ثمانيًا (`8-way symmetry`).'
        ]
      },
      {
        num: 17,
        section: 'القسم الثالث · القص والقطع الناقص ومخزن الإطار (Q13–Q25)',
        type: 'mcq',
        q: 'An efficient transformation method that produces a parallel mirror image of an object is also referred as,',
        options: ['Rotation', 'Reflection', 'Shear', 'All of the mentioned above'],
        correct: 1,
        origin: 'الفصل 4 · 2D Reflection',
        whyPoints: [
          'التحويل الذي ينتج صورة معكوسة (مرآة) للكائن حول محور أو نقطة هو الانعكاس (`Reflection`).'
        ]
      },
      {
        num: 18,
        section: 'القسم الثالث · القص والقطع الناقص ومخزن الإطار (Q13–Q25)',
        type: 'mcq',
        q: 'RGB model are used for ________',
        options: ['Computer display', 'Printing', 'Painting', 'None of these'],
        correct: 0,
        origin: 'الفصل 1 / 2 · Color Models (RGB vs CMYK)',
        whyPoints: [
          'نظام الألوان الجمعي `RGB` (أحمر، أخضر، أزرق) يُستخدم في شاشات الحاسوب (`Computer display`) التي تبعث الضوء.',
          'أما الطباعة (`Printing`) فتستخدم نظام الألوان الطرحي `CMY / CMYK`.'
        ]
      },
      {
        num: 19,
        section: 'القسم الثالث · القص والقطع الناقص ومخزن الإطار (Q13–Q25)',
        type: 'mcq',
        q: 'Raster graphics are composed of ________',
        options: ['Paths', 'Palette', 'Pixels', 'None of these'],
        correct: 2,
        origin: 'الفصل 1 · Raster vs Vector Graphics',
        whyPoints: [
          'الرسوم النقطية (`Raster graphics`) تتكون من شبكة من البكسلات (`Pixels`)، بينما الرسوم المتجهية (`Vector graphics`) تتكون من مسارات ومعادلات رياضية (`Paths`).'
        ]
      },
      {
        num: 20,
          notIncluded: true,
          notIncludedReason: 'القطع الناقص (Ellipse) مش معانا في المنهج',
        section: 'القسم الثالث · القص والقطع الناقص ومخزن الإطار (Q13–Q25)',
        type: 'mcq',
        q: '________ is defined as set of points such that the sum of the distances is same for all points.',
        options: ['Polygons', 'Lines', 'Circles', 'Ellipses'],
        correct: 3,
        origin: 'الفصل 3 (الجزء 3) · Mathematical Definition of Ellipse',
        whyPoints: [
          'التعريف الهندسي للقطع الناقص (`Ellipse`) هو مجموعة النقاط في المستوى التي يكون مجموع بُعدي كل نقطة منها عن بؤرتين ثابتتين (`F1, F2`) مقدارًا ثابتًا (`d1 + d2 = constant`).'
        ]
      },
      {
        num: 21,
          notIncluded: true,
          notIncludedReason: 'القطع الناقص (Ellipse) مش معانا في المنهج',
        section: 'القسم الثالث · القص والقطع الناقص ومخزن الإطار (Q13–Q25)',
        type: 'tf',
        q: 'An ellipse consists of two axes: major and minor axes where the major axis is the shortest diameter and minor axis is the longest diameter.',
        options: ['True', 'False'],
        correct: 1,
        origin: 'الفصل 3 (الجزء 3) · Ellipse Properties',
        whyPoints: [
          'العبارة خاطئة (`False`) لأنها عكست التعريفين تمامًا.',
          'الصحيح أن المحور الأكبر (`Major axis`) هو أطول قُطر (`longest diameter`)، بينما المحور الأصغر (`Minor axis`) هو أقصر قُطر (`shortest diameter`).'
        ]
      },
      {
        num: 22,
        section: 'القسم الثالث · القص والقطع الناقص ومخزن الإطار (Q13–Q25)',
        type: 'mcq',
        q: 'During a circle creation using Bresenham\'s algorithm, it is usually simple to generate a circle?',
        options: [
          'One octant first and other by successive translation',
          'One octant first and other by successive reflection',
          'Both A and B',
          'None of the above mentioned'
        ],
        correct: 1,
        origin: 'الفصل 3 (الجزء 2) · Circle Generation & Octant Symmetry',
        whyPoints: [
          'تُحسب نقاط ثُمن واحد فقط (`One octant`) من الدائرة أولاً (مثلاً من `(0, r)` حتى `x = y`)، ثم تُستنتج الأثمان السبعة المتبقية بالانعكاس المتتالي (`successive reflection`) وليس بالإزاحة (`translation`).',
          'ملاحظة: لم يكن هذا السؤال مُظلّلاً في ملف حل الطلاب، وتم تأكيد الإجابة `(b)` من المنهج والحساب الهندسي.'
        ]
      },
      {
        num: 23,
          notIncluded: true,
          notIncludedReason: 'القص (Clipping / Cohen-Sutherland) مش معانا في المنهج',
        section: 'القسم الثالث · القص والقطع الناقص ومخزن الإطار (Q13–Q25)',
        type: 'mcq',
        q: 'The Cohen-Sutherland algorithm divides the region into how many columns?',
        options: ['9', '8', '7', '6'],
        correct: 0,
        origin: 'الفصل 5 · Cohen-Sutherland Line Clipping',
        whyPoints: [
          'خوارزمية `Cohen-Sutherland` تقسّم المستوى ثنائي الأبعاد حول نافذة العرض إلى `9` مناطق (`3 × 3` شبكة باستخدام كود رباعي البت `TBRL`).',
          'ملاحظة: وردت كلمة `columns` في نص ورقة الامتحان والمقصود بها عدد المناطق (`9 regions`).'
        ]
      },
      {
        num: 24,
          notIncluded: true,
          notIncludedReason: 'القطع الناقص (Ellipse) مش معانا في المنهج',
        section: 'القسم الثالث · القص والقطع الناقص ومخزن الإطار (Q13–Q25)',
        type: 'tf',
        q: 'Midpoint ellipse algorithm plots points of an ellipse on the first quadrant by dividing the quadrant into two regions.',
        options: ['True', 'False'],
        correct: 0,
        origin: 'الفصل 3 (الجزء 3) · Midpoint Ellipse Regions',
        whyPoints: [
          'العبارة صحيحة (`True`): يُقسّم الربع الأول إلى منطقتين (`Region 1` حيث `|slope| < 1` ونخطو في `x`، و`Region 2` حيث `|slope| ≥ 1` ونخطو في `y`) ويفصل بينهما الشرط `2·ry²·x = 2·rx²·y`.'
        ]
      },
      {
        num: 25,
        section: 'القسم الثالث · القص والقطع الناقص ومخزن الإطار (Q13–Q25)',
        type: 'mcq',
        q: '________ is the part of the memory where the pixels are stored in.',
        options: ['Depth', 'Frame buffer', 'Resolution', 'Precision'],
        correct: 1,
        origin: 'الفصل 1 · Graphics Architecture (Frame Buffer)',
        whyPoints: [
          'مخزن الإطار (`Frame buffer`) هو الجزء المخصص في الذاكرة لتخزين مصفوفة قيم وألوان البكسلات التي ستُعرض على الشاشة.'
        ]
      },

      /* ======================================================================
         SECTION 4: DIRECTIONAL SCALING ALONG DIAGONAL (Q26 – Q33)
         ====================================================================== */
      {
        num: 26,
        section: 'القسم الرابع · مسألة التحجيم على القطر 2D Scaling (Q26–Q33)',
        context: CTX_SQUARE_STRETCH,
        type: 'mcq',
        q: 'The value of the element a₁₁ is:',
        options: ['1/2', '3/2', '5/2', '2/5'],
        correct: 1,
        origin: 'الفصل 4 · 2D Directional Scaling Matrix',
        whyPoints: [
          'ميل القطر من `(0, 0)` إلى `(1, 1)` هو `m = (1-0)/(1-0) = 1`، إذن زاوية الدوران `θ = 45°`، ومنها `cos²(45°) = sin²(45°) = cos(45°)sin(45°) = 1/2`.',
          'باستخدام مصفوفة التحجيم المائل من شرائح الفصل 4: `M = R(-θ) · S(sx, sy) · R(θ)` (حيث `R(+45°)` يضع القطر `(1, 1)` على محور `+y` فيتم تمديده بـ `sy = 2` ثم يُعاد بـ `R(-45°)`).',
          'العنصر `a₁₁ = sx·cos²θ + sy·sin²θ = 1·(1/2) + 2·(1/2) = 3/2`.'
        ]
      },
      {
        num: 27,
        section: 'القسم الرابع · مسألة التحجيم على القطر 2D Scaling (Q26–Q33)',
        context: CTX_SQUARE_STRETCH,
        type: 'mcq',
        q: 'The value of the element a₁₂ is:',
        options: ['1/2', '3/2', '5/2', '2/5'],
        correct: 0,
        origin: 'الفصل 4 · 2D Directional Scaling Matrix',
        whyPoints: [
          'من نفس المصفوفة `M = R(-45°) · S(1, 2) · R(45°)`: العنصر `a₁₂ = (sy - sx) · cosθ · sinθ`.',
          'بالتعويض: `a₁₂ = (2 - 1) × (1/2) = 1/2`.'
        ]
      },
      {
        num: 28,
        section: 'القسم الرابع · مسألة التحجيم على القطر 2D Scaling (Q26–Q33)',
        context: CTX_SQUARE_STRETCH,
        type: 'mcq',
        q: 'The value of the element a₂₁ is:',
        options: ['1/2', '3/2', '5/2', '2/5'],
        correct: 0,
        origin: 'الفصل 4 · 2D Directional Scaling Matrix',
        whyPoints: [
          'المصفوفة الناتجة متماثلة (`a₂₁ = a₁₂`)، وقانونه: `a₂₁ = (sy - sx) · cosθ · sinθ`.',
          'بالتعويض: `a₂₁ = (2 - 1) × (1/2) = 1/2`.'
        ]
      },
      {
        num: 29,
        section: 'القسم الرابع · مسألة التحجيم على القطر 2D Scaling (Q26–Q33)',
        context: CTX_SQUARE_STRETCH,
        type: 'mcq',
        q: 'The value of the element a₂₂ is:',
        options: ['1/2', '3/2', '5/2', '2/5'],
        correct: 1,
        origin: 'الفصل 4 · 2D Directional Scaling Matrix',
        whyPoints: [
          'العنصر `a₂₂ = sx·sin²θ + sy·cos²θ = 1·(1/2) + 2·(1/2) = 3/2`.',
          'إذن المصفوفة الكاملة هي `[[3/2, 1/2, 0], [1/2, 3/2, 0], [0, 0, 1]]`.'
        ]
      },
      {
        num: 30,
        section: 'القسم الرابع · مسألة التحجيم على القطر 2D Scaling (Q26–Q33)',
        context: CTX_SQUARE_STRETCH,
        type: 'mcq',
        q: 'The new position of the vertex V₁ is:',
        options: ['(0, 0)', '(1/2, 3/2)', '(3/2, 1/2)', '(2, 2)'],
        correct: 0,
        origin: 'الفصل 4 · 2D Directional Scaling Matrix',
        whyPoints: [
          'نضرب مصفوفة التحويل في الرأس `V₁(0, 0)`: `x\' = (3/2)(0) + (1/2)(0) = 0` و `y\' = (1/2)(0) + (3/2)(0) = 0`.',
          'إذن نقطة الأصل تبقى ثابتة عند `(0, 0)`.'
        ]
      },
      {
        num: 31,
        section: 'القسم الرابع · مسألة التحجيم على القطر 2D Scaling (Q26–Q33)',
        context: CTX_SQUARE_STRETCH,
        type: 'mcq',
        q: 'The new position of the vertex V₂ is:',
        options: ['(0, 0)', '(1/2, 3/2)', '(3/2, 1/2)', '(2, 2)'],
        correct: 2,
        origin: 'الفصل 4 · 2D Directional Scaling Matrix',
        whyPoints: [
          'نضرب مصفوفة التحويل في الرأس `V₂(1, 0)`: `x\' = (3/2)(1) + (1/2)(0) = 3/2` و `y\' = (1/2)(1) + (3/2)(0) = 1/2`.',
          'إذن الموقع الجديد للرأس `V₂` هو `(3/2, 1/2)`.'
        ]
      },
      {
        num: 32,
        section: 'القسم الرابع · مسألة التحجيم على القطر 2D Scaling (Q26–Q33)',
        context: CTX_SQUARE_STRETCH,
        type: 'mcq',
        q: 'The new position of the vertex V3 is:',
        options: ['(0, 0)', '(1/2, 3/2)', '(3/2, 1/2)', '(2, 2)'],
        correct: 3,
        origin: 'الفصل 4 · 2D Directional Scaling Matrix',
        whyPoints: [
          'نضرب مصفوفة التحويل في الرأس `V₃(1, 1)`: `x\' = (3/2)(1) + (1/2)(1) = 4/2 = 2` و `y\' = (1/2)(1) + (3/2)(1) = 4/2 = 2`.',
          'لاحظ أن القطر `(1, 1)` امتد فعلاً بمقدار `2` ليصبح `(2, 2)`!'
        ]
      },
      {
        num: 33,
        section: 'القسم الرابع · مسألة التحجيم على القطر 2D Scaling (Q26–Q33)',
        context: CTX_SQUARE_STRETCH,
        type: 'mcq',
        q: 'The new position of the vertex V4 is:',
        options: ['(0, 0)', '(1/2, 3/2)', '(3/2, 1/2)', '(2, 2)'],
        correct: 1,
        origin: 'الفصل 4 · 2D Directional Scaling Matrix',
        whyPoints: [
          'نضرب مصفوفة التحويل في الرأس `V₄(0, 1)`: `x\' = (3/2)(0) + (1/2)(1) = 1/2` و `y\' = (1/2)(0) + (3/2)(1) = 3/2`.',
          'إذن الموقع الجديد للرأس `V₄` هو `(1/2, 3/2)`.'
        ]
      },

      /* ======================================================================
         SECTION 5: GEOMETRIC TRANSFORMATIONS, CLIPPING & BRESENHAM (Q34 – Q46)
         ====================================================================== */
      {
        num: 34,
          notIncluded: true,
          notIncludedReason: 'القطع الناقص (Ellipse) مش معانا في المنهج',
        section: 'القسم الخامس · التحويلات والقص وخوارزميات الرسم (Q34–Q46)',
        type: 'mcq',
        q: 'An ellipse can also be rotated about its center coordinates by rotating',
        options: ['End points', 'Major and minor axis', 'Only (a)', 'None'],
        correct: 1,
        origin: 'الفصل 3 (الجزء 3) · Ellipse Transformations',
        whyPoints: [
          'يمكن تدوير القطع الناقص حول مركزه بتدوير محوريْه الأكبر والأصغر (`Major and minor axis`) بنفس زاوية الدوران.'
        ]
      },
      {
        num: 35,
        section: 'القسم الخامس · التحويلات والقص وخوارزميات الرسم (Q34–Q46)',
        type: 'mcq',
        q: 'Slope of the line joining the points (1,2) and (3,4) is :',
        options: ['1', '2', '3', '4'],
        correct: 0,
        origin: 'الفصل 3 (الجزء 1) · Line Drawing Basics',
        whyPoints: [
          'قانون ميل المستقيم المار بنقطتين هو: `m = (y2 - y1) / (x2 - x1)`.',
          'بالتعويض: `m = (4 - 2) / (3 - 1) = 2 / 2 = 1`.'
        ]
      },
      {
        num: 36,
        section: 'القسم الخامس · التحويلات والقص وخوارزميات الرسم (Q34–Q46)',
        type: 'mcq',
        q: 'In 2D graphics, if S1 & S2 are two scaling matrix and T1 and T2 are two transition matrices, which of the following is true?',
        options: ['S1S2=S2S1', 'S1T1=S2T2', 'T2S2=T1S1', 'S1T1=T2S1'],
        correct: 0,
        origin: 'الفصل 4 · Commutativity of 2D Transformations',
        whyPoints: [
          'مصفوفتا التحجيم `S1` و `S2` هما مصفوفتان قطريتان (`diagonal matrices`)، وضرب المصفوفات القطرية إبدالي دائمًا: `S1 · S2 = S2 · S1`.',
          'أما التحجيم والإزاحة (`Translation` — وكُتبت `transition` خطأً في الورقة) فلا يتبادلان عمومًا، كما أن باقي الاختيارات تخلط مؤشرات مختلفة.'
        ]
      },
      {
        num: 37,
        section: 'القسم الخامس · التحويلات والقص وخوارزميات الرسم (Q34–Q46)',
        type: 'mcq',
        q: 'Graphics programs are those which create:',
        options: ['Image', 'Picture', 'Designs', 'All of the above'],
        correct: 3,
        origin: 'الفصل 1 · Introduction to Computer Graphics',
        whyPoints: [
          'برامج الرسوميات الحاسوبية تُستخدم لإنشاء الصور (`Image`) والرسوم (`Picture`) والتصميمات (`Designs`)، لذا الإجابة هي `All of the above`.'
        ]
      },
      {
        num: 38,
        section: 'القسم الخامس · التحويلات والقص وخوارزميات الرسم (Q34–Q46)',
        type: 'mcq',
        q: 'Reflection of a point about X-axis followed by a counter clockwise rotation of 90 degree is equivalent to reflection about the line?',
        options: ['x = -y', 'y = -x', 'x = y', 'x+y = 1'],
        correct: 2,
        origin: 'الفصل 4 · Composite Reflection & Rotation',
        whyPoints: [
          'نختبر نقطة عامة `(x, y)`: الانعكاس حول محور `X` يحوّلها إلى `(x, -y)`.',
          'ثم الدوران عكس عقارب الساعة بزاوية `90°` يحوّل `(u, v) → (-v, u)`، فتتحول `(x, -y)` إلى `(-(-y), x) = (y, x)`.',
          'التحويل `(x, y) → (y, x)` هو بالضبط الانعكاس حول المستقيم `x = y`! (وبالمصفوفات: `R(90°) · M_x = [[0, 1], [1, 0]]`).'
        ]
      },
      {
        num: 39,
        section: 'القسم الخامس · التحويلات والقص وخوارزميات الرسم (Q34–Q46)',
        type: 'mcq',
        q: 'A circle, if scaled only in one direction becomes a :',
        options: ['Parabola', 'Hyperbola', 'Ellipse', 'Circle'],
        correct: 2,
        origin: 'الفصل 4 · Non-Uniform Scaling',
        whyPoints: [
          'عند تحجيم الدائرة `x² + y² = r²` في اتجاه واحد فقط (مثلاً بمعامل `sx ≠ 1` و `sy = 1`) تصبح معادلتها `x\'²/(sx·r)² + y\'²/r² = 1`، وهي معادلة قطع ناقص (`Ellipse`).'
        ]
      },
      {
        num: 40,
          notIncluded: true,
          notIncludedReason: 'القص (Clipping / Cohen-Sutherland) مش معانا في المنهج',
        section: 'القسم الخامس · التحويلات والقص وخوارزميات الرسم (Q34–Q46)',
        type: 'mcq',
        q: 'In Cohen Sutherland Line Clipping, the region code 0000 represents the ________',
        options: ['Viewing window', 'Left clipping window', 'Right clipping window', 'Bottom clipping window'],
        correct: 0,
        origin: 'الفصل 5 · Cohen-Sutherland Region Codes',
        whyPoints: [
          'كود المنطقة `0000` (جميع بتّات `Top, Bottom, Right, Left` تساوي صفرًا) يعني أن النقطة تقع داخل نافذة العرض (`Viewing window`) مباشرة.'
        ]
      },
      {
        num: 41,
        section: 'القسم الخامس · التحويلات والقص وخوارزميات الرسم (Q34–Q46)',
        type: 'mcq',
        q: 'What will be the value of initial decision parameter if we intend to draw a line between A(3, 6) and B(4, 9) using Bresenham\'s algorithm?',
        options: ['6', '5', '3', 'None of these'],
        correct: 1,
        origin: 'الفصل 3 (الجزء 1) · Bresenham Line Algorithm',
        whyPoints: [
          'نحسب الفروق بين نقطتي النهاية `A(3, 6)` و `B(4, 9)`: `dx = 4 - 3 = 1` و `dy = 9 - 6 = 3`.',
          'بالتعويض في قانون معامل القرار الابتدائي القياسي لخوارزمية Bresenham: `p0 = 2·dy - dx = 2(3) - 1 = 6 - 1 = 5`.'
        ]
      },
      {
        num: 42,
        section: 'القسم الخامس · التحويلات والقص وخوارزميات الرسم (Q34–Q46)',
        type: 'mcq',
        q: 'Reflection of an object is same as rotation with angle ________',
        options: ['45 degree', '90 degree', '180 degree', '360 degree'],
        correct: 2,
        origin: 'الفصل 4 · 2D Reflection vs Rotation',
        whyPoints: [
          'الانعكاس حول نقطة الأصل `(x, y) → (-x, -y)` يكافئ تمامًا الدوران بزاوية `180 degree` (كما أن انعكاس شكل ثنائي الأبعاد حول محور داخل المستوى يكافئ تدويره `180°` في الفضاء ثلاثي الأبعاد حول ذلك المحور).'
        ]
      },
      {
        num: 43,
        section: 'القسم الخامس · التحويلات والقص وخوارزميات الرسم (Q34–Q46)',
        type: 'mcq',
        q: 'The intersection of three primary RGB color produces ________',
        options: ['White color', 'Black color', 'Magenta color', 'Blue color'],
        correct: 0,
        origin: 'الفصل 1 / 2 · Additive RGB Color Model',
        whyPoints: [
          'نموذج `RGB` هو نموذج لوني جمعي (`Additive`): دمج الألوان الأساسية الثلاثة (الأحمر + الأخضر + الأزرق) بكامل شدتها ينتج اللون الأبيض (`White color`).'
        ]
      },
      {
        num: 44,
        section: 'القسم الخامس · التحويلات والقص وخوارزميات الرسم (Q34–Q46)',
        type: 'mcq',
        q: 'In 2D-translation, a point (x, y) can move to the new position (x\', y\') by using the equation',
        options: [
          'x\'=x+dx and y\'=y+dx',
          'x\'=x+dx and y\'=y+dy',
          'x\'=x+dy and y\'=y+dx',
          'x\'=x-dx and y\'=y-dy'
        ],
        correct: 1,
        origin: 'الفصل 4 · 2D Translation Equations',
        whyPoints: [
          'معادلتا الإزاحة ثنائية الأبعاد تضيفان إزاحة المحور `x` (`dx`) إلى `x` وإزاحة المحور `y` (`dy`) إلى `y`: `x\' = x + dx` و `y\' = y + dy`.',
          'انتبه للفخ في `(a)` حيث وُضع `+dx` مع `y\'`، وفي `(c)` حيث عُكست `dx` و `dy`.'
        ]
      },
      {
        num: 45,
        section: 'القسم الخامس · التحويلات والقص وخوارزميات الرسم (Q34–Q46)',
        type: 'mcq',
        q: 'In Bresenham\'s circle generation algorithms if (x,y) is the current pixel position then the x-value of the next pixel position is :',
        options: ['X', 'X-1', 'X+1', 'X+2'],
        correct: 2,
        origin: 'الفصل 3 (الجزء 2) · Bresenham / Midpoint Circle Algorithm',
        whyPoints: [
          'في خوارزمية رسم الدائرة (في الثُمن الأول من `(0, r)` حتى `x = y`)، تزداد قيمة `x` بمقدار وحدة واحدة في كل تكرار: `x_{k+1} = x_k + 1`.'
        ]
      },
      {
        num: 46,
        section: 'القسم الخامس · التحويلات والقص وخوارزميات الرسم (Q34–Q46)',
        type: 'mcq',
        q: 'The ________ functions define the low-level objects or atomic entities that our system can display including points, line segments, polygons, pixels, text and various types of curves and surfaces.',
        options: ['Transformation', 'Attribute', 'Viewing', 'Primitive'],
        correct: 3,
        origin: 'الفصل 2 · Graphics API Function Categories',
        whyPoints: [
          'دوال العناصر الأولية (`Primitive functions`) هي المسؤولة عن تعريف الكائنات الأساسية القابلة للرسم مثل النقاط والخطوط والمضلعات والنصوص والمنحنيات.'
        ]
      },

      /* ======================================================================
         SECTION 6: 2D TRANSFORMATIONS, API & RASTER BASICS (Q47 – Q69)
         ====================================================================== */
      {
        num: 47,
        section: 'القسم السادس · التحويلات وواجهات البرمجة والأساسيات (Q47–Q69)',
        type: 'mcq',
        q: 'Positive values for the rotation angle θ defines ________',
        options: [
          'Counterclockwise rotations about the end points',
          'Counterclockwise translation about the pivot point',
          'Negative direction',
          'Counterclockwise rotations about the pivot point'
        ],
        correct: 3,
        origin: 'الفصل 4 · 2D Rotation Convention',
        whyPoints: [
          'وفق الاصطلاح القياسي في كتاب Hearn & Baker، القيم الموجبة لزاوية الدوران `θ` تمثّل دورانًا عكس عقارب الساعة حول نقطة الارتكاز (`Counterclockwise rotations about the pivot point`).',
          'ملاحظة: لم يكن هذا السؤال مُظلّلاً في ملف حل الطلاب، والاختيار `(b)` فخ لأنه يكتب `translation` بدلاً من `rotations`، و`(a)` يكتب `end points` بدلاً من `pivot point`.'
        ]
      },
      {
        num: 48,
        section: 'القسم السادس · التحويلات وواجهات البرمجة والأساسيات (Q47–Q69)',
        type: 'mcq',
        q: 'In Computer Graphics, ________ produced when a line is generated as a series of pixel positions.',
        options: ['Polygon', 'Stair-step effect', 'Polyline', 'Depth'],
        correct: 1,
        origin: 'الفصل 3 (الجزء 1) · Line Scan Conversion (Aliasing)',
        whyPoints: [
          'عند تمثيل خط مائل كسلسلة متقطعة من البكسلات على شبكة الشاشة يظهر التعرّج المعروف باسم تأثير الدرج (`Stair-step effect` أو `Jaggies`).'
        ]
      },
      {
        num: 49,
        section: 'القسم السادس · التحويلات وواجهات البرمجة والأساسيات (Q47–Q69)',
        type: 'mcq',
        q: 'When drawing a line, A computed line position of (10.51, 20.48) would be converted to pixel position ________',
        options: ['(10.51, 20.48)', '(10, 20)', '(11, 20)', '(11, 21)'],
        correct: 2,
        origin: 'الفصل 3 (الجزء 1) · Pixel Rounding in Line Drawing',
        whyPoints: [
          'نقرّب كل إحداثي لأقرب عدد صحيح (`round`): `round(10.51) = 11` و `round(20.48) = 20`.',
          'إذن موقع البكسل الصحيح هو `(11, 20)`.'
        ]
      },
      {
        num: 50,
        section: 'القسم السادس · التحويلات وواجهات البرمجة والأساسيات (Q47–Q69)',
        type: 'mcq',
        q: 'The two-dimensional rotation equation in the matrix form is ________',
        options: ['P\'=P+T', 'P\'=P*P', 'P\'=R*P', 'P\'=R+P'],
        correct: 2,
        origin: 'الفصل 4 · 2D Rotation Matrix Form',
        whyPoints: [
          'معادلة الدوران ثنائي الأبعاد بالصورة المصفوفية هي ضرب مصفوفة الدوران `R` في متجه النقطة `P`: `P\' = R * P`.'
        ]
      },
      {
        num: 51,
        section: 'القسم السادس · التحويلات وواجهات البرمجة والأساسيات (Q47–Q69)',
        type: 'mcq',
        q: 'The transformation that is used to alter the size of an object is ________',
        options: ['Reflection', 'Rotation', 'Translation', 'Scaling'],
        correct: 3,
        origin: 'الفصل 4 · 2D Scaling',
        whyPoints: [
          'التحويل المستخدم لتغيير حجم الكائن (تكبيرًا أو تصغيرًا) هو التحجيم (`Scaling`)، بينما الإزاحة والدوران والانعكاس تحافظ على الحجم.'
        ]
      },
      {
        num: 52,
        section: 'القسم السادس · التحويلات وواجهات البرمجة والأساسيات (Q47–Q69)',
        type: 'mcq',
        q: 'Which of the following is a Computer Graphics type?',
        options: ['Raster and Vector', 'Raster and Scalar', 'Scalar only', 'All of the above'],
        correct: 0,
        origin: 'الفصل 1 · Types of Computer Graphics',
        whyPoints: [
          'النوعان الأساسيان للرسوميات الحاسوبية هما الرسوم النقطية (`Raster`) والرسوم المتجهية (`Vector`).'
        ]
      },
      {
        num: 53,
        section: 'القسم السادس · التحويلات وواجهات البرمجة والأساسيات (Q47–Q69)',
        type: 'mcq',
        q: 'Scaling of a polygon is done by computing ________',
        options: ['The product of (x, y) of each vertex', '(x, y) of end points', 'Center coordinates', 'None of the above'],
        correct: 0,
        origin: 'الفصل 4 · Polygon Scaling',
        whyPoints: [
          'يتم تحجيم المضلع بضرب إحداثيي `(x, y)` لكل رأس من رؤوسه في معاملَي التحجيم `(sx, sy)` (`The product of (x, y) of each vertex`).'
        ]
      },
      {
        num: 54,
        section: 'القسم السادس · التحويلات وواجهات البرمجة والأساسيات (Q47–Q69)',
        type: 'mcq',
        q: 'The two-dimensional translation equation in the matrix form is ________',
        options: ['P\'=P+d', 'P\'=P-d', 'P\'=P*d', 'P\'=p'],
        correct: 0,
        origin: 'الفصل 4 · 2D Translation Matrix Form',
        whyPoints: [
          'في الإحداثيات الديكارتية بالصورة المصفوفية تُعبَّر الإزاحة بجمع متجه الإزاحة `d` (أو `T`) إلى متجه النقطة `P`: `P\' = P + d`.'
        ]
      },
      {
        num: 55,
        section: 'القسم السادس · التحويلات وواجهات البرمجة والأساسيات (Q47–Q69)',
        type: 'mcq',
        q: 'For interactive applications, an API must provide a set of ________ to allow us to deal with the diverse forms of input that characterize modern graphics system.',
        options: ['Viewing functions', 'Input functions', 'Primitives functions', 'Query functions'],
        correct: 1,
        origin: 'الفصل 2 · Graphics API Function Categories',
        whyPoints: [
          'للتطبيقات التفاعلية توفّر واجهة البرمجة (`API`) مجموعة من دوال الإدخال (`Input functions`) للتعامل مع الفأرة ولوحة المفاتيح وأجهزة التفاعل.'
        ]
      },
      {
        num: 56,
        section: 'القسم السادس · التحويلات وواجهات البرمجة والأساسيات (Q47–Q69)',
        type: 'mcq',
        q: 'The process of staring with a list of vertices and generate a set of triangles consistent with the polygon defined by the list is called ________',
        options: ['Transformation', 'Convexity', 'Approximation', 'Triangulation'],
        correct: 3,
        origin: 'الفصل 2 · Polygon Tessellation & Triangulation',
        whyPoints: [
          'عملية البدء بقائمة من الرؤوس وتقسيم المضلع إلى مجموعة متوافقة من المثلثات تُسمى التثليث (`Triangulation`).',
          'ملاحظة: كلمة `staring` مطبوعة هكذا في ورقة الامتحان والمقصود `starting`، وقد تكرر نفس السؤال بالنص في السؤال `Q82`.'
        ]
      },
      {
        num: 57,
        section: 'القسم السادس · التحويلات وواجهات البرمجة والأساسيات (Q47–Q69)',
        type: 'mcq',
        q: 'Line drawing is accomplished by calculating ________ positions along the line path between two specified endpoint positions.',
        options: ['Complete', 'Intermediate', 'Subset', 'Filling'],
        correct: 1,
        origin: 'الفصل 3 (الجزء 1) · Line-Drawing Algorithms',
        whyPoints: [
          'رسم الخط يتم بحساب المواقع البينية (`Intermediate positions`) الواقعة على طول المسار بين نقطتي البداية والنهاية المحددتين.'
        ]
      },
      {
        num: 58,
        section: 'القسم السادس · التحويلات وواجهات البرمجة والأساسيات (Q47–Q69)',
        type: 'mcq',
        q: 'In Computer Graphics, there are two forms of text: stroke and raster where ________ is constructed as are other geometric objects.',
        options: ['Stroke text', 'Font', 'Polyline', 'Depth'],
        correct: 0,
        origin: 'الفصل 2 · Text Primitives (Stroke vs Raster)',
        whyPoints: [
          'النص الخطّي (`Stroke text`) يُبنى من خطوط ومنحنيات تمامًا مثل باقي الكائنات الهندسية، لذا يمكن تدويره وتحجيمه بحرية دون تشوّه.'
        ]
      },
      {
        num: 59,
        section: 'القسم السادس · التحويلات وواجهات البرمجة والأساسيات (Q47–Q69)',
        type: 'mcq',
        q: 'Two successive uniform scaling with scaling factors, a, b, is equivalent to a uniform scaling defined by the scaling factor ________',
        options: ['a + b', 'a - b', 'a / b', 'a * b'],
        correct: 3,
        origin: 'الفصل 4 · Composite Scaling',
        whyPoints: [
          'التحجيم المتتالي عملية ضرب (`Multiplicative`): تطبيق تحجيم بمعامل `a` متبوعًا بتحجيم بمعامل `b` يكافئ تحجيمًا واحدًا بمعامل `a * b`.'
        ]
      },
      {
        num: 60,
        section: 'القسم السادس · التحويلات وواجهات البرمجة والأساسيات (Q47–Q69)',
        type: 'mcq',
        q: 'A 2D object is translated twice in the x-direction with the translation factors, t_x1, t_x2. This is equivalent to a translation with the factors ________',
        options: ['t_x1 + t_y1', 't_x1 - t_x2', 't_x1 + t_x2', 't_x1 * t_x2'],
        correct: 2,
        origin: 'الفصل 4 · Composite Translation',
        whyPoints: [
          'الإزاحات المتتالية عملية جمع (`Additive`): إزاحة في اتجاه `x` بمقدار `t_x1` ثم بمقدار `t_x2` تكافئ إزاحة واحدة بمقدار `t_x1 + t_x2`.'
        ]
      },
      {
        num: 61,
        section: 'القسم السادس · التحويلات وواجهات البرمجة والأساسيات (Q47–Q69)',
        type: 'mcq',
        q: 'In Computer Graphics, combination of translations cannot alter the shape or volume of an object; they can alter only the object\'s, ________',
        options: ['Polygon', 'Orientation', 'Size', 'Location'],
        correct: 3,
        origin: 'الفصل 4 · Properties of Translation',
        whyPoints: [
          'الإزاحة (`Translation`) تحويل جسم صلب ينقل الكائن دون تغيير شكله أو حجمه أو اتجاهه؛ فهو يغيّر موقعه فقط (`Location`).'
        ]
      },
      {
        num: 62,
          notIncluded: true,
          notIncludedReason: 'القص (Clipping / Cohen-Sutherland) مش معانا في المنهج',
        section: 'القسم السادس · التحويلات وواجهات البرمجة والأساسيات (Q47–Q69)',
        type: 'mcq',
        q: '________ involves eliminating objects that lie outside the viewing volume.',
        options: ['Clipping', 'Transformation', 'Rendering', 'Rasterization'],
        correct: 0,
        origin: 'الفصل 5 · Clipping & Viewing Volume',
        whyPoints: [
          'القص (`Clipping`) هو المرحلة المسؤولة عن استبعاد وحذف الكائنات أو أجزائها التي تقع خارج حجم الرؤية (`viewing volume`).'
        ]
      },
      {
        num: 63,
        section: 'القسم السادس · التحويلات وواجهات البرمجة والأساسيات (Q47–Q69)',
        type: 'mcq',
        q: 'The transformation that produces a mirror image of an object relative to an axis is called?',
        options: ['Rotation', 'translation', 'reflection', 'both a and b'],
        correct: 2,
        origin: 'الفصل 4 · 2D Reflection',
        whyPoints: [
          'التحويل الذي يولّد صورة مرآة (`mirror image`) للكائن بالنسبة إلى محور هو الانعكاس (`reflection`).'
        ]
      },
      {
        num: 64,
        section: 'القسم السادس · التحويلات وواجهات البرمجة والأساسيات (Q47–Q69)',
        type: 'mcq',
        q: 'Two successive uniform scaling with scaling factors, 2/3, 1.2, is equivalent to a uniform scaling defined by the scaling factor ________',
        options: ['1.8666', '0.666', '1.8', '0.8'],
        correct: 3,
        origin: 'الفصل 4 · Composite Scaling Calculation',
        whyPoints: [
          'لأن التحجيم المتتالي ضربي (`a * b`): نحسب `(2 / 3) × 1.2 = 2.4 / 3 = 0.8`.'
        ]
      },
      {
        num: 65,
        section: 'القسم السادس · التحويلات وواجهات البرمجة والأساسيات (Q47–Q69)',
        type: 'mcq',
        q: 'The two-dimensional scaling equation in the matrix form is ________',
        options: ['P\'=P+T', 'P\'=S*P', 'P\'=P*R', 'P\'=R+S'],
        correct: 1,
        origin: 'الفصل 4 · 2D Scaling Matrix Form',
        whyPoints: [
          'معادلة التحجيم بالصورة المصفوفية هي ضرب مصفوفة التحجيم `S` في متجه النقطة `P`: `P\' = S * P`.'
        ]
      },
      {
        num: 66,
        section: 'القسم السادس · التحويلات وواجهات البرمجة والأساسيات (Q47–Q69)',
        type: 'mcq',
        q: '________ functions allow us to perform operations ranging from choosing the color with which we display a line segment, to picking a pattern with which to fill the inside of a polygon, to selecting a typeface for the titles on a graph.',
        options: ['Attribute', 'Control', 'Viewing', 'Input'],
        correct: 0,
        origin: 'الفصل 2 · Graphics API Function Categories',
        whyPoints: [
          'دوال الخصائص (`Attribute functions`) تتحكم في مظهر العناصر المرسومة مثل اللون ونمط التعبئة ونوع الخط (`color, fill pattern, typeface`).'
        ]
      },
      {
        num: 67,
        section: 'القسم السادس · التحويلات وواجهات البرمجة والأساسيات (Q47–Q69)',
        type: 'mcq',
        q: 'The ________ functions enable us to communicate with the window system, to initialize our programs, and to deal with any errors that take place during the execution of our programs.',
        options: ['Attribute', 'Control', 'Viewing', 'Input'],
        correct: 1,
        origin: 'الفصل 2 · Graphics API Function Categories',
        whyPoints: [
          'دوال التحكم (`Control functions`) هي المسؤولة عن التواصل مع نظام النوافذ وتهيئة البرنامج ومعالجة الأخطاء أثناء التشغيل.'
        ]
      },
      {
        num: 68,
        section: 'القسم السادس · التحويلات وواجهات البرمجة والأساسيات (Q47–Q69)',
        type: 'mcq',
        q: 'The ________ allows the user to indicate a position on the screen and almost always incorporates one or more buttons to allow the user to send signals or interrupts to the computer.',
        options: ['Input device', 'pointing device', 'Design Tools', 'Programming'],
        correct: 1,
        origin: 'الفصل 1 · Interactive Graphics Input Hardware',
        whyPoints: [
          'أداة التأشير (`pointing device` مثل الفأرة أو اللوح اللمسي) تتيح للمستخدم تحديد موضع على الشاشة وتحتوي عادة على زر أو أكثر لإرسال الإشارات أو المقاطعات للحاسوب (نص حرفي من الفصل الأول بكتاب Edward Angel).'
        ]
      },
      {
        num: 69,
        section: 'القسم السادس · التحويلات وواجهات البرمجة والأساسيات (Q47–Q69)',
        type: 'mcq',
        q: 'Scaling with scaling factors > 1 is called ________',
        options: ['Magnification', 'Smoothing', 'Concatenation', 'Reduction'],
        correct: 0,
        origin: 'الفصل 4 · 2D Scaling (Magnification vs Reduction)',
        whyPoints: [
          'عندما تكون معاملات التحجيم أكبر من `1` (`s > 1`) يكبر حجم الكائن، وتُسمى هذه العملية التكبير (`Magnification`).'
        ]
      },

      /* ======================================================================
         SECTION 7: IMAGE REPRESENTATION, SCALING, ROTATION & API (Q70 – Q90)
         ====================================================================== */
      {
        num: 70,
        section: 'القسم السابع · تمثيل الصور والتحجيم والأنظمة الرسومية (Q70–Q90)',
        type: 'mcq',
        q: 'Intensity levels in 8bit image are ________',
        options: ['128', '255', '256', '512'],
        correct: 2,
        origin: 'الفصل 1 · Frame Buffer Depth & Intensity Levels',
        whyPoints: [
          'عدد مستويات الشدة اللونية في صورة بعمق `n` بت يساوي `2^n`.',
          'بالتعويض عن `n = 8`: `2^8 = 256` مستوى شدة (القيم من `0` إلى `255`).'
        ]
      },
      {
        num: 71,
        section: 'القسم السابع · تمثيل الصور والتحجيم والأنظمة الرسومية (Q70–Q90)',
        type: 'mcq',
        q: 'Black color in image processing is usually represented by the ________',
        options: ['0', '1', '255', '256'],
        correct: 0,
        origin: 'الفصل 1 · Image Intensity Representation',
        whyPoints: [
          'في معالجة الصور يمثّل الصفر (`0`) غياب الضوء أي اللون الأسود (`Black`)، بينما تمثّل القيمة القصوى `255` (في صور 8-bit) اللون الأبيض (`White`).'
        ]
      },
      {
        num: 72,
        section: 'القسم السابع · تمثيل الصور والتحجيم والأنظمة الرسومية (Q70–Q90)',
        type: 'mcq',
        q: 'If an object allows most all light to pass through it then it is ________',
        options: ['transparent', 'opaque', 'translucent', 'clear'],
        correct: 0,
        origin: 'الفصل 1 / 2 · Light & Material Properties',
        whyPoints: [
          'الجسم الذي يسمح بمرور معظم الضوء من خلاله بوضوح يُسمى شفافًا (`transparent`)، أما المعتم (`opaque`) فيمنع الضوء، وشبه الشفاف (`translucent`) يشتّت جزءًا منه.'
        ]
      },
      {
        num: 73,
        section: 'القسم السابع · تمثيل الصور والتحجيم والأنظمة الرسومية (Q70–Q90)',
        type: 'mcq',
        q: 'Polygons are translated by adding ________ to the coordinate position of each vertex and the current attribute setting.',
        options: ['Straight line path', 'Differences', 'Translation vector', 'None of the above'],
        correct: 2,
        origin: 'الفصل 4 · Polygon Translation',
        whyPoints: [
          'تتم إزاحة المضلع بجمع متجه الإزاحة (`Translation vector` `(tx, ty)`) إلى إحداثيات كل رأس من رؤوس المضلع مع الحفاظ على خصائص الرسم الحالية.'
        ]
      },
      {
        num: 74,
        section: 'القسم السابع · تمثيل الصور والتحجيم والأنظمة الرسومية (Q70–Q90)',
        type: 'mcq',
        q: 'In scaling, if the value of s_x=1 and s_y=1 then ________',
        options: [
          'Reduce the size of an object',
          'Distort the picture',
          'Produce an enlargement',
          'No change in the size of an object'
        ],
        correct: 3,
        origin: 'الفصل 4 · Identity Scaling Matrix',
        whyPoints: [
          'عندما يكون `sx = 1` و `sy = 1` تكون مصفوفة التحجيم هي مصفوفة الوحدة `I`، فلا يحدث أي تغيير في حجم الكائن (`No change in the size of an object`).'
        ]
      },
      {
        num: 75,
        section: 'القسم السابع · تمثيل الصور والتحجيم والأنظمة الرسومية (Q70–Q90)',
        type: 'mcq',
        q: '________ is a rigid body transformation that moves objects without deformation.',
        options: ['Rotation', 'Scaling', 'Translation', 'All of the mentioned'],
        correct: 2,
        origin: 'الفصل 4 · 2D Translation Definition',
        whyPoints: [
          'التعريف الحرفي للإزاحة (`Translation`) في كتاب Hearn & Baker هو: «تحويل جسم صلب ينقل الكائنات دون تشويه (`moves objects without deformation`)».',
          'لاحظ أن `(d) All of the mentioned` مستبعدة تمامًا لوجود `Scaling` (الذي يُغيّر الحجم وليس تحويل جسم صلب).'
        ]
      },
      {
        num: 76,
        section: 'القسم السابع · تمثيل الصور والتحجيم والأنظمة الرسومية (Q70–Q90)',
        type: 'mcq',
        q: 'Higher the number of pixels, ________ the image quality.',
        options: ['Bad', 'Better', 'Smaller', 'None of the above'],
        correct: 1,
        origin: 'الفصل 1 · Image Resolution & Quality',
        whyPoints: [
          'كلما زاد عدد البكسلات (ارتفاع الدقة `Resolution`) زادت التفاصيل وقلّ التعرّج وأصبحت جودة الصورة أفضل (`Better`).'
        ]
      },
      {
        num: 77,
        section: 'القسم السابع · تمثيل الصور والتحجيم والأنظمة الرسومية (Q70–Q90)',
        type: 'mcq',
        q: 'CRT means, ________',
        options: ['Cathode ray tube', 'Common ray tube', 'Common ray tube', 'None of the above'],
        correct: 0,
        origin: 'الفصل 1 · Display Devices (CRT)',
        whyPoints: [
          'اختصار `CRT` يعني أنبوب أشعة المهبط (`Cathode ray tube`).',
          'ملاحظة: طُبع الاختياران `(b)` و `(c)` متطابقين في الورقة الأصلية، والإجابة الصحيحة هي `(a)`.'
        ]
      },
      {
        num: 78,
        section: 'القسم السابع · تمثيل الصور والتحجيم والأنظمة الرسومية (Q70–Q90)',
        type: 'mcq',
        q: 'Each bit represent ________',
        options: ['One color', 'Two colors', 'Three colors', 'Four colors'],
        correct: 1,
        origin: 'الفصل 1 · Frame Buffer Bit Depth',
        whyPoints: [
          'البت الواحد له حالتان فقط (`0` أو `1`)، إذن يمثّل `2^1 = 2` لونين (`Two colors`) — مثل الأبيض والأسود في نظام `1-bit`.'
        ]
      },
      {
        num: 79,
        section: 'القسم السابع · تمثيل الصور والتحجيم والأنظمة الرسومية (Q70–Q90)',
        type: 'mcq',
        q: 'The matrix representation for scaling in homogeneous coordinates is ________',
        options: ['P\'=S*P', 'P\'=R*P', 'P\'=dx+dy', 'P\'=S*S'],
        correct: 0,
        origin: 'الفصل 4 · Homogeneous Coordinates Scaling',
        whyPoints: [
          'في الإحداثيات المتجانسة (`Homogeneous coordinates`) يُمثَّل التحجيم بضرب مصفوفة التحجيم `S` (بأبعاد `3×3`) في متجه النقطة `P`: `P\' = S * P`.'
        ]
      },
      {
        num: 80,
        section: 'القسم السابع · تمثيل الصور والتحجيم والأنظمة الرسومية (Q70–Q90)',
        type: 'mcq',
        q: 'Initial decision parameter P₀ in Mid Point Circle drawing algorithm is ________',
        options: ['P₀=1-R', 'P₀=1-R2', 'P₀= 1 + R', 'P₀= 1+R2'],
        correct: 0,
        origin: 'الفصل 3 (الجزء 2) · Midpoint Circle Algorithm',
        whyPoints: [
          'القيمة الدقيقة لمعامل القرار الابتدائي في خوارزمية `Midpoint Circle` هي `P₀ = (5/4) - R`.',
          'وعندما يكون نصف القطر `R` عددًا صحيحًا تُقرَّب الصيغة إلى `P₀ = 1 - R`.'
        ]
      },
      {
        num: 81,
        section: 'القسم السابع · تمثيل الصور والتحجيم والأنظمة الرسومية (Q70–Q90)',
        type: 'mcq',
        q: 'We set all scale factors ________ to reduce the object\'s dimension.',
        options: ['Greater than 0', 'Less than 1', 'in Between 0 and 1', 'None of the Above'],
        correct: 2,
        origin: 'الفصل 4 · 2D Scaling Factor Range',
        whyPoints: [
          'رياضيًا، لتصغير أبعاد الكائن دون انعكاس أو تلاشي يجب أن تقع معاملات التحجيم بين `0` و `1` (`0 < s < 1`، أي `in Between 0 and 1`).',
          'الاختيار `(b) Less than 1` غير دقيق رياضيًا لأنه يشمل `0` (الذي يُلاشي الشكل) والأعداد السالبة مثل `-2` (التي تعكس الشكل وتُكبّره!).',
          'ملاحظة مهمة: بعض ملفات حلول الطلاب ظَلّلت `(b) Less than 1` بافتراض أن المعاملات موجبة ضمنيًا (كما في Q85)، لكن بوجود `(c) in Between 0 and 1` تكون `(c)` هي الإجابة الدقيقة المعتمدة رياضيًا وفي بنوك الأسئلة القياسية.'
        ]
      },
      {
        num: 82,
        section: 'القسم السابع · تمثيل الصور والتحجيم والأنظمة الرسومية (Q70–Q90)',
        type: 'mcq',
        q: 'The process of staring with a list of vertices and generate a set of triangles consistent with the polygon defined by the list is called ________',
        options: ['Transformation', 'Convexity', 'Approximation', 'Triangulation'],
        correct: 3,
        origin: 'الفصل 2 · Polygon Triangulation',
        whyPoints: [
          'تقسيم المضلع المعرّف بقائمة رؤوس إلى مجموعة مثلثات متوافقة يُسمى التثليث (`Triangulation`).',
          'ملاحظة: هذا السؤال تكرّر حرفيًا في ورقة الامتحان الرسمية (نفس نص السؤال `Q56`).'
        ]
      },
      {
        num: 83,
        section: 'القسم السابع · تمثيل الصور والتحجيم والأنظمة الرسومية (Q70–Q90)',
        type: 'mcq',
        q: 'Design is an ________ process.',
        options: ['Iterative', 'Easy', 'Noisy', 'Modern'],
        correct: 0,
        origin: 'الفصل 1 · Applications of Computer Graphics (CAD)',
        whyPoints: [
          'في التصميم بمساعدة الحاسوب (`CAD`)، يُعد التصميم عملية تكرارية (`Iterative process`) تتكرر فيها دورات التعديل والاختبار والتحسين.'
        ]
      },
      {
        num: 84,
        section: 'القسم السابع · تمثيل الصور والتحجيم والأنظمة الرسومية (Q70–Q90)',
        type: 'mcq',
        q: 'The interface between an application program and a graphics system can specified through a set of functions that resides in a graphics library. These specifications are called the ________',
        options: ['GUI', 'CAD', 'API', 'VSLI'],
        correct: 2,
        origin: 'الفصل 1 / 2 · Graphics Application Programmer\'s Interface (API)',
        whyPoints: [
          'مجموعة الدوال في المكتبة الرسومية التي تشكّل الواجهة بين البرنامج التطبيقي ونظام الرسوميات تُسمى واجهة برمجة التطبيقات (`API` مثل `OpenGL`).'
        ]
      },
      {
        num: 85,
        section: 'القسم السابع · تمثيل الصور والتحجيم والأنظمة الرسومية (Q70–Q90)',
        type: 'mcq',
        q: '________ Scaling occurs if the scaling factors are less than "1".',
        options: ['Magnification', 'Reduction', 'Non-Uniform', 'Uniform'],
        correct: 1,
        origin: 'الفصل 4 · 2D Scaling (Reduction)',
        whyPoints: [
          'عندما تكون معاملات التحجيم الموجبة أقل من `1` (`0 < s < 1`) يصغر حجم الكائن وتُسمى العملية التصغير (`Reduction`).'
        ]
      },
      {
        num: 86,
        section: 'القسم السابع · تمثيل الصور والتحجيم والأنظمة الرسومية (Q70–Q90)',
        type: 'mcq',
        q: 'In Computer Graphics, the 2D reflection is defined based on the ________',
        options: ['Reflection angle', 'Axis of reflection', 'Location', 'Orientation'],
        correct: 1,
        origin: 'الفصل 4 · 2D Reflection',
        whyPoints: [
          'يُعرَّف الانعكاس ثنائي الأبعاد دائمًا بناءً على محور الانعكاس (`Axis of reflection`) مثل محور `x` أو محور `y` أو الخط `y = x`.'
        ]
      },
      {
        num: 87,
        section: 'القسم السابع · تمثيل الصور والتحجيم والأنظمة الرسومية (Q70–Q90)',
        type: 'mcq',
        q: 'In Computer Graphics, we usually reserve the name ________ for an object that has a border that can be described by a line loop but also has a well-defined interior.',
        options: ['Polygon', 'Image/Raster', 'Polyline', 'Depth'],
        correct: 0,
        origin: 'الفصل 2 · Polygons vs Polylines',
        whyPoints: [
          'المضلع (`Polygon`) هو شكل له حدود مغلقة (`line loop`) وداخل معرّف بوضوح (`well-defined interior`) يمكن تعبئته، على عكس `Polyline` الذي يمثّل حدودًا مفتوحة أو بدون تعبئة داخلية.'
        ]
      },
      {
        num: 88,
        section: 'القسم السابع · تمثيل الصور والتحجيم والأنظمة الرسومية (Q70–Q90)',
        type: 'mcq',
        q: '________ Scaling occurs if the values of the scaling factors are different.',
        options: ['Magnification', 'Reduction', 'Non-Uniform', 'Uniform'],
        correct: 2,
        origin: 'الفصل 4 · Uniform vs Non-Uniform Scaling',
        whyPoints: [
          'عندما تختلف قيم معاملات التحجيم (`sx ≠ sy`) يكون التحجيم غير منتظم (`Non-Uniform` أو `Differential scaling`)، أما عند تساويها (`sx = sy`) فيُسمى منتظمًا (`Uniform`).'
        ]
      },
      {
        num: 89,
        section: 'القسم السابع · تمثيل الصور والتحجيم والأنظمة الرسومية (Q70–Q90)',
        type: 'mcq',
        q: 'Rotation with negative angles is called ________ rotation.',
        options: ['Polar', 'Clockwise', 'Radial', 'Counterclockwise'],
        correct: 1,
        origin: 'الفصل 4 · 2D Rotation Direction',
        whyPoints: [
          'الزاوية السالبة (`θ < 0`) تعني دورانًا في اتجاه عقارب الساعة (`Clockwise rotation`)، بينما الزاوية الموجبة (`θ > 0`) تعني عكس عقارب الساعة (`Counterclockwise`).'
        ]
      },
      {
        num: 90,
        section: 'القسم السابع · تمثيل الصور والتحجيم والأنظمة الرسومية (Q70–Q90)',
        type: 'mcq',
        q: '________ transformation represents any sequence of transformations.',
        options: ['Singular', 'Composite', 'Single', 'Triple'],
        correct: 1,
        origin: 'الفصل 4 · Composite Transformations',
        whyPoints: [
          'التحويل المركّب (`Composite transformation`) هو التحويل الناتج عن دمج أي تسلسل من التحويلات الأساسية عبر ضرب مصفوفاتها معًا في مصفوفة واحدة.'
        ]
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
