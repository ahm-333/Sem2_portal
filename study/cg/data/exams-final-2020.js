/* ============================================================================
   Official ZU-FCI Past Exam — Computer Graphics (CS222)
   Final Exam Jan 9, 2020 (Model 4 — Academic Year 2019–2020)
   Complete 90 Verified MCQ Questions (Q1–Q90) with Step-by-Step Solutions
   ============================================================================ */
(function (root) {
  'use strict';

  root.CG_PAST_EXAMS = root.CG_PAST_EXAMS || {};

  var CTX_CIRCLE_R10 =
    'Question (I): Use the Midpoint circle-drawing algorithm to digitize the pixels along the circular path with radius r = 10 centered at the coordinate origin. Use the point (0, 10) as a starting point. (Hint: k is a non-negative integer referring to the step number starting with k = 0 and p_k is the decision parameter).';

  var CTX_REFLECT_MATRIX =
    'Question (II): Suppose we want to reflect the vertices V1(1, 1), V2(6, 1), V3(6, 6), V4(3, 1), and V5(1, 2) about the general straight line y = a·x + b. (Hint: Use the x-axis for the standard reflection). Derive the transformation matrix in the form [x\', y\', 1]^T = [[a11, a12, a13], [a21, a22, a23], [0, 0, 1]] · [x, y, 1]^T and choose the correct answers:';

  var CTX_REFLECT_POINTS =
    'Question (II — Continued): Reflecting vertices about the general line y = a·x + b using the derived matrix M = T(0, b) · R(θ) · Ref_x · R(-θ) · T(0, -b). Use a = 1 and b = 3 (so the line is y = x + 3 with θ = 45°), then choose the correct reflected coordinates:';

  var CTX_CAMERA =
    'Question (III — Synthetic Camera Model): Look at the pinhole/synthetic camera diagram showing the center of the lens (Center of Projection — COP), the film plane of dimensions w × h, and the three orthogonal camera axes centered at the COP, then answer:';

  var CTX_BEZIER =
    'Question (III — Cubic Bézier Curves): Many graphics packages restrict Bézier curves to have only 4 control points (i.e. n = 3), where the Bézier blending functions are BEZ_{k, n}(u) = C(n, k) · u^k · (1 - u)^(n - k):';

  var CTX_BRESENHAM_LINE =
    'Question (IV — Part 1): Use Bresenham\'s line-drawing algorithm to digitize the line segment with endpoints (20, 10) and (30, 18). (Hint: k is a non-negative integer referring to the step number starting with k = 0 and p_k is the decision parameter).';

  var CTX_BRESENHAM_ROT =
    'Question (IV — Part 2): Rotate the digitized Bresenham line segment from (20, 10) to (30, 18) in the counter-clockwise direction by angle θ = 45° about a perpendicular rotation axis crossing the x-y plane at pivot point (a, b) = (2, 3). (Using cos 45° = sin 45° ≈ 0.7071):';

  var CTX_SCALE_MATRIX =
    'Question (V — Part 1): Apply a directional scaling transformation defined by scaling parameters s1 and s2 to the polygon with vertices V1(2, 10), V2(6, 4), V3(10, 5), V4(12, 12), V5(8, 18), and V6(3, 16), where the s1 axis is rotated clockwise by angle θ below the +x axis (and s2 is perpendicular to s1, rotated clockwise by θ from the +y axis). Derive the transformation matrix [x\', y\', 1]^T = [[a11, a12, 0], [a21, a22, 0], [0, 0, 1]] · [x, y, 1]^T:';

  var CTX_SCALE_POINTS =
    'Question (V — Part 2): Apply the derived directional scaling matrix (axis s1 rotated clockwise by θ below +x) with s1 = 1, s2 = 2, and θ = 45° to the polygon vertices V1(2, 10), V2(6, 4), V3(10, 5), V4(12, 12), V5(8, 18), and V6(3, 16):';

  root.CG_PAST_EXAMS['final-2020'] = {
    id: 'final-2020',
    kind: 'final',
    year: '2020',
    badgeCode: 'CS222 · FINAL 2020',
    shortTab: 'فاينل 2020',
    shortTitle: 'امتحان الفاينل 2020 — كامل (90 سؤال)',
    kicker: 'امتحان نهاية الفصل الدراسي · فاينل يناير 2020 (نموذج 4)',
    title: 'امتحان الفاينل الرسمي يناير 2020 — جميع الـ 90 سؤالاً بالشرح المفصّل والخطوات',
    metaLabel: '2020 · فاينل رسمي · 90 سؤال',
    duration: '3 ساعات',
    questions: [
      /* ======================================================================
         QUESTION (I): MIDPOINT CIRCLE ALGORITHM (r = 10, start (0, 10)) (Q1–Q10)
         ====================================================================== */
      {
        num: 1,
        section: 'السؤال الأول · خوارزمية Midpoint لرسم الدائرة (Q1–Q10)',
        context: CTX_CIRCLE_R10,
        type: 'mcq',
        q: 'For k = 0, the value of the decision parameter, p0, is:',
        options: ['9', '-6', '-9', '6'],
        correct: 2,
        origin: 'الفصل 3 (الجزء 2) · Midpoint Circle Algorithm',
        whyPoints: [
          'لما يكون نصف القطر `r` عدداً صحيحاً، معامل القرار الابتدائي في خوارزمية `Midpoint Circle` هو: `p0 = 1 - r`.',
          'بالتعويض عن `r = 10`: نحصل على `p0 = 1 - 10 = -9`.'
        ]
      },
      {
        num: 2,
        section: 'السؤال الأول · خوارزمية Midpoint لرسم الدائرة (Q1–Q10)',
        context: CTX_CIRCLE_R10,
        type: 'mcq',
        q: 'For k = 1, what is the generated pixel position?',
        options: ['(2, 12)', '(1, 11)', '(2, 11)', '(2, 10)'],
        correct: 3,
        origin: 'الفصل 3 (الجزء 2) · Midpoint Circle Algorithm',
        whyPoints: [
          'عند `k = 0`: `p0 = -9 < 0` ← نزيد `x` بمقدار 1 وتظل `y` ثابتة، فتكون النقطة المولّدة `(1, 10)`، ونحدّث: `p1 = p0 + 2x1 + 1 = -9 + 2(1) + 1 = -6`.',
          'عند `k = 1`: `p1 = -6 < 0` ← تزداد `x` لتصبح `2` وتظل `y = 10` ثابتة، فتكون النقطة المولّدة **`(2, 10)`**.'
        ]
      },
      {
        num: 3,
        section: 'السؤال الأول · خوارزمية Midpoint لرسم الدائرة (Q1–Q10)',
        context: CTX_CIRCLE_R10,
        type: 'mcq',
        q: 'For k = 2, the value of the decision parameter, p2, is:',
        options: ['-1', '-3', '6', '2'],
        correct: 0,
        origin: 'الفصل 3 (الجزء 2) · Midpoint Circle Algorithm',
        whyPoints: [
          'من الخطوة `k = 1`: كان `p1 = -6 < 0` والنقطة المولّدة `(x2, y2) = (2, 10)`.',
          'قانون التحديث عند `p_k < 0`: `p2 = p1 + 2x2 + 1 = -6 + 2(2) + 1 = -6 + 5 = -1`.'
        ]
      },
      {
        num: 4,
        section: 'السؤال الأول · خوارزمية Midpoint لرسم الدائرة (Q1–Q10)',
        context: CTX_CIRCLE_R10,
        type: 'mcq',
        q: 'For k = 2, what is the generated pixel position?',
        options: ['(3, 12)', '(3, 10)', '(3, 11)', '(2, 13)'],
        correct: 1,
        origin: 'الفصل 3 (الجزء 2) · Midpoint Circle Algorithm',
        whyPoints: [
          'عند `k = 2`: وجدنا `p2 = -1 < 0` (سالبة)، إذن نقطة المنتصف داخل الدائرة.',
          'لذلك نختار البكسل العلوي: نزيد `x` إلى `3` ونُبقي `y = 10` كما هي ← **`(3, 10)`**.'
        ]
      },
      {
        num: 5,
        section: 'السؤال الأول · خوارزمية Midpoint لرسم الدائرة (Q1–Q10)',
        context: CTX_CIRCLE_R10,
        type: 'mcq',
        q: 'For k = 3, the value of the decision parameter, p3, is:',
        options: ['5', '7', '6', '-6'],
        correct: 2,
        origin: 'الفصل 3 (الجزء 2) · Midpoint Circle Algorithm',
        whyPoints: [
          'في الخطوة `k = 2`: كان `p2 = -1 < 0` والنقطة المولّدة `(x3, y3) = (3, 10)`.',
          'نحدّث معامل القرار: `p3 = p2 + 2x3 + 1 = -1 + 2(3) + 1 = -1 + 7 = 6`.'
        ]
      },
      {
        num: 6,
        section: 'السؤال الأول · خوارزمية Midpoint لرسم الدائرة (Q1–Q10)',
        context: CTX_CIRCLE_R10,
        type: 'mcq',
        q: 'For k = 3, what is the generated pixel position?',
        options: ['(4, 10)', '(4, 9)', '(5, 9)', '(4, 8)'],
        correct: 1,
        origin: 'الفصل 3 (الجزء 2) · Midpoint Circle Algorithm',
        whyPoints: [
          'عند `k = 3`: قيمة `p3 = 6 ≥ 0` (موجبة)، أي أن نقطة المنتصف تقع خارج محيط الدائرة.',
          'لذلك نزيد `x` بمقدار 1 (`3 → 4`) وننقص `y` بمقدار 1 (`10 → 9`)، فتكون النقطة المولّدة **`(4, 9)`**.'
        ]
      },
      {
        num: 7,
        section: 'السؤال الأول · خوارزمية Midpoint لرسم الدائرة (Q1–Q10)',
        context: CTX_CIRCLE_R10,
        type: 'mcq',
        q: 'For k = 4, what is the generated pixel position?',
        options: ['(4, 10)', '(5, 9)', '(5, 8)', '(6, 9)'],
        correct: 1,
        origin: 'الفصل 3 (الجزء 2) · Midpoint Circle Algorithm',
        whyPoints: [
          'أولاً نحسب `p4` من الخطوة `k = 3` (حيث `p3 = 6 ≥ 0` والنقطة `(4, 9)`): `p4 = p3 + 2x4 + 1 - 2y4 = 6 + 2(4) + 1 - 2(9) = 15 - 18 = -3`.',
          'لأن `p4 = -3 < 0` ← نزيد `x` إلى `5` وتبقى `y = 9` ثابتة، فتنتج النقطة **`(5, 9)`**.'
        ]
      },
      {
        num: 8,
        section: 'السؤال الأول · خوارزمية Midpoint لرسم الدائرة (Q1–Q10)',
        context: CTX_CIRCLE_R10,
        type: 'mcq',
        q: 'For k = 5, the value of the decision parameter, p5, is:',
        options: ['7', '-8', '8', '-6'],
        correct: 2,
        origin: 'الفصل 3 (الجزء 2) · Midpoint Circle Algorithm',
        whyPoints: [
          'من الخطوة `k = 4`: كان `p4 = -3 < 0` والنقطة المولّدة `(x5, y5) = (5, 9)`.',
          'نحدّث معامل القرار: `p5 = p4 + 2x5 + 1 = -3 + 2(5) + 1 = -3 + 11 = 8`.'
        ]
      },
      {
        num: 9,
        section: 'السؤال الأول · خوارزمية Midpoint لرسم الدائرة (Q1–Q10)',
        context: CTX_CIRCLE_R10,
        type: 'mcq',
        q: 'For k = 5, what is the generated pixel position?',
        options: ['(5, 8)', '(7, 7)', '(6, 8)', '(6, 7)'],
        correct: 2,
        origin: 'الفصل 3 (الجزء 2) · Midpoint Circle Algorithm',
        whyPoints: [
          'عند `k = 5`: قيمة `p5 = 8 ≥ 0` ← إذن نزيد `x` بمقدار 1 (`5 → 6`) وننقص `y` بمقدار 1 (`9 → 8`).',
          'النقطة المولّدة هي **`(6, 8)`**.'
        ]
      },
      {
        num: 10,
        section: 'السؤال الأول · خوارزمية Midpoint لرسم الدائرة (Q1–Q10)',
        context: CTX_CIRCLE_R10,
        type: 'mcq',
        q: 'For k = 6, the value of the decision parameter, p6, is:',
        options: ['4', '3', '5', '6'],
        correct: 2,
        origin: 'الفصل 3 (الجزء 2) · Midpoint Circle Algorithm',
        whyPoints: [
          'من الخطوة `k = 5`: كان `p5 = 8 ≥ 0` والنقطة المولّدة `(x6, y6) = (6, 8)`.',
          'قانون التحديث عند `p_k ≥ 0`: `p6 = p5 + 2x6 + 1 - 2y6 = 8 + 2(6) + 1 - 2(8) = 21 - 16 = 5`.'
        ]
      },

      /* ======================================================================
         QUESTION (II): 2D REFLECTION ABOUT GENERAL LINE y = ax + b (Q11–Q25)
         ====================================================================== */
      {
        num: 11,
        section: 'السؤال الثاني · مصفوفة الانعكاس حول خط عام y = ax + b (Q11–Q25)',
        context: CTX_REFLECT_MATRIX,
        type: 'mcq',
        q: 'The value of the element a11 is:',
        options: [
          'sin²(θ) + cos²(θ)',
          'cos²(θ) - sin²(θ)',
          '-2b sin(θ) cos(θ)',
          '2 sin(θ) cos(θ)'
        ],
        correct: 1,
        origin: 'الفصل 4 · 2D Reflection about General Line',
        whyPoints: [
          'لإيجاد الانعكاس حول الخط `y = a·x + b` (حيث `tan(θ) = a`) باستخدام الانعكاس القياسي حول محور `x`، نطبّق التسلسل: `M = T(0, b) · R(θ) · Ref_x · R(-θ) · T(0, -b)`.',
          'بضرب الجزء الدوراني `R(θ) · diag(1, -1) · R(-θ)` نجد أن العنصر `a11 = cos(θ)·cos(θ) - sin(θ)·sin(θ) = cos²(θ) - sin²(θ)` (وهي نفسها `cos(2θ)`).'
        ]
      },
      {
        num: 12,
        section: 'السؤال الثاني · مصفوفة الانعكاس حول خط عام y = ax + b (Q11–Q25)',
        context: CTX_REFLECT_MATRIX,
        type: 'mcq',
        q: 'The value of the element a12 is:',
        options: [
          'sin²(θ) + cos²(θ)',
          'cos²(θ) - sin²(θ)',
          '-2b sin(θ) cos(θ)',
          '2 sin(θ) cos(θ)'
        ],
        correct: 3,
        origin: 'الفصل 4 · 2D Reflection about General Line',
        whyPoints: [
          'في حاصل ضرب المصفوفة `R(θ) · Ref_x · R(-θ)`، العنصر في الصف الأول والعمود الثاني هو:',
          '`a12 = cos(θ)·sin(θ) + (-sin(θ))·(-cos(θ)) = 2 sin(θ) cos(θ)` (وهي نفسها `sin(2θ)`).'
        ]
      },
      {
        num: 13,
        section: 'السؤال الثاني · مصفوفة الانعكاس حول خط عام y = ax + b (Q11–Q25)',
        context: CTX_REFLECT_MATRIX,
        type: 'mcq',
        q: 'The value of the element a13 is:',
        options: [
          'sin²(θ) + cos²(θ)',
          'cos²(θ) - sin²(θ)',
          '-2b sin(θ) cos(θ)',
          '2 sin(θ) cos(θ)'
        ],
        correct: 2,
        origin: 'الفصل 4 · 2D Reflection about General Line',
        whyPoints: [
          'عند ضرب المصفوفة الناتجة في مصفوفة الإزاحة الأولى `T(0, -b)` (والتي عمودها الثالث `[0, -b, 1]^T`)، فإن عنصر الإزاحة الأفقي `a13` يساوي `-b · a12`.',
          'وبما أن `a12 = 2 sin(θ) cos(θ)`، إذن **`a13 = -2b sin(θ) cos(θ)`**.'
        ]
      },
      {
        num: 14,
        section: 'السؤال الثاني · مصفوفة الانعكاس حول خط عام y = ax + b (Q11–Q25)',
        context: CTX_REFLECT_MATRIX,
        type: 'mcq',
        q: 'The value of the element a21 is:',
        options: [
          'sin²(θ) - cos²(θ)',
          'cos²(θ) - sin²(θ)',
          '2 sin(θ) cos(θ)',
          '-2 sin(θ) cos(θ)'
        ],
        correct: 2,
        origin: 'الفصل 4 · 2D Reflection about General Line',
        whyPoints: [
          'مصفوفة الانعكاس الدائري `R(θ) · Ref_x · R(-θ)` متماثلة (`Symmetric`)، أي أن `a21 = a12`.',
          'بالتفصيل: `a21 = sin(θ)·cos(θ) + cos(θ)·sin(θ) = 2 sin(θ) cos(θ)`.'
        ]
      },
      {
        num: 15,
        section: 'السؤال الثاني · مصفوفة الانعكاس حول خط عام y = ax + b (Q11–Q25)',
        context: CTX_REFLECT_MATRIX,
        type: 'mcq',
        q: 'The value of the element a22 is:',
        options: [
          'sin²(θ) - cos²(θ)',
          'cos²(θ) + sin²(θ)',
          '-2b sin(θ) cos(θ)',
          '2 sin(θ) cos(θ)'
        ],
        correct: 0,
        origin: 'الفصل 4 · 2D Reflection about General Line',
        whyPoints: [
          'العنصر في الصف الثاني والعمود الثاني من `R(θ) · Ref_x · R(-θ)` هو:',
          '`a22 = sin(θ)·sin(θ) + cos(θ)·(-cos(θ)) = sin²(θ) - cos²(θ)` (أي `-cos(2θ)`، وهي عكس إشارة `a11`).'
        ]
      },
      {
        num: 16,
        section: 'السؤال الثاني · تطبيق الانعكاس حول y = x + 3 (Q16–Q25)',
        context: CTX_REFLECT_POINTS,
        type: 'mcq',
        q: 'What is the reflected pixel position for V1(1, 1)? (Find x\')',
        options: ["x' = -2", "x' = -3", "x' = 4", "x' = -1"],
        correct: 0,
        origin: 'الفصل 4 · 2D Reflection about y = x + 3',
        whyPoints: [
          'لما `a = 1` و `b = 3`: زاوية الميل `θ = arctan(1) = 45°` ← `cos²(45°) = sin²(45°) = 0.5` و `2 sin(45°) cos(45°) = 1`.',
          'فتتبسّط معادلتا الانعكاس حول `y = x + 3` تماماً إلى: `x\' = y - 3` و `y\' = x + 3` (لأن `a11 = 0, a12 = 1, a13 = -3, a21 = 1, a22 = 0, a23 = 3`).',
          'للنقطة `V1(1, 1)`: `x\' = 1 - 3 = -2`.'
        ]
      },
      {
        num: 17,
        section: 'السؤال الثاني · تطبيق الانعكاس حول y = x + 3 (Q16–Q25)',
        context: CTX_REFLECT_POINTS,
        type: 'mcq',
        q: 'What is the reflected pixel position for V1(1, 1)? (Find y\')',
        options: ["y' = -2", "y' = -3", "y' = 4", "y' = -1"],
        correct: 2,
        origin: 'الفصل 4 · 2D Reflection about y = x + 3',
        whyPoints: [
          'من معادلة الانعكاس حول الخط `y = x + 3`: `y\' = x + 3`.',
          'بالتعويض عن `V1(1, 1)`: نحصل على `y\' = 1 + 3 = 4` (لتصبح النقطة المنعكسة `(-2, 4)`).'
        ]
      },
      {
        num: 18,
        section: 'السؤال الثاني · تطبيق الانعكاس حول y = x + 3 (Q16–Q25)',
        context: CTX_REFLECT_POINTS,
        type: 'mcq',
        q: 'What is the reflected pixel position for V2(6, 1)? (Find x\')',
        options: ["x' = 9", "x' = -2", "x' = 3", "x' = -1"],
        correct: 1,
        origin: 'الفصل 4 · 2D Reflection about y = x + 3',
        whyPoints: [
          'باستخدام معادلة الانعكاس حول `y = x + 3`: `x\' = y - 3`.',
          'للنقطة `V2(6, 1)` (حيث `x = 6, y = 1`): نحصل على `x\' = 1 - 3 = -2`.'
        ]
      },
      {
        num: 19,
        section: 'السؤال الثاني · تطبيق الانعكاس حول y = x + 3 (Q16–Q25)',
        context: CTX_REFLECT_POINTS,
        type: 'mcq',
        q: 'What is the reflected pixel position for V2(6, 1)? (Find y\')',
        options: ["y' = 9", "y' = -2", "y' = 3", "y' = 6"],
        correct: 0,
        origin: 'الفصل 4 · 2D Reflection about y = x + 3',
        whyPoints: [
          'باستخدام معادلة الانعكاس حول `y = x + 3`: `y\' = x + 3`.',
          'للنقطة `V2(6, 1)`: نحصل على `y\' = 6 + 3 = 9` (النقطة المنعكسة `(-2, 9)`).'
        ]
      },
      {
        num: 20,
        section: 'السؤال الثاني · تطبيق الانعكاس حول y = x + 3 (Q16–Q25)',
        context: CTX_REFLECT_POINTS,
        type: 'mcq',
        q: 'What is the reflected pixel position for V3(6, 6)? (Find x\')',
        options: ["x' = 9", "x' = -2", "x' = 3", "x' = 6"],
        correct: 2,
        origin: 'الفصل 4 · 2D Reflection about y = x + 3',
        whyPoints: [
          'باستخدام `x\' = y - 3` للنقطة `V3(6, 6)`:',
          'نحصل على `x\' = 6 - 3 = 3`.'
        ]
      },
      {
        num: 21,
        section: 'السؤال الثاني · تطبيق الانعكاس حول y = x + 3 (Q16–Q25)',
        context: CTX_REFLECT_POINTS,
        type: 'mcq',
        q: 'What is the reflected pixel position for V3(6, 6)? (Find y\')',
        options: ["y' = 9", "y' = -2", "y' = 3", "y' = 6"],
        correct: 0,
        origin: 'الفصل 4 · 2D Reflection about y = x + 3',
        whyPoints: [
          'باستخدام `y\' = x + 3` للنقطة `V3(6, 6)`:',
          'نحصل على `y\' = 6 + 3 = 9` (النقطة المنعكسة `(3, 9)`).'
        ]
      },
      {
        num: 22,
        section: 'السؤال الثاني · تطبيق الانعكاس حول y = x + 3 (Q16–Q25)',
        context: CTX_REFLECT_POINTS,
        type: 'mcq',
        q: 'What is the reflected pixel position for V4(3, 2)? (Find x\')',
        options: ["x' = -1", "x' = 2", "x' = 4", "x' = 6"],
        correct: 0,
        origin: 'الفصل 4 · 2D Reflection about y = x + 3',
        whyPoints: [
          'ملاحظة مهمة على ورقة الامتحان: رأس المسألة ذكر خطأً `V4(3, 1)`، لكن السؤالين `Q22` و `Q23` حددا النقطة صراحةً **`V4(3, 2)`** (والاختيارات تؤكد ذلك لأن `-2` غير موجودة أصلاً!).',
          'بالتعويض عن `V4(3, 2)` في `x\' = y - 3`: نحصل على `x\' = 2 - 3 = -1`.'
        ]
      },
      {
        num: 23,
        section: 'السؤال الثاني · تطبيق الانعكاس حول y = x + 3 (Q16–Q25)',
        context: CTX_REFLECT_POINTS,
        type: 'mcq',
        q: 'What is the reflected pixel position for V4(3, 2)? (Find y\')',
        options: ["y' = -1", "y' = 2", "y' = 4", "y' = 6"],
        correct: 3,
        origin: 'الفصل 4 · 2D Reflection about y = x + 3',
        whyPoints: [
          'بالتعويض عن `V4(3, 2)` في `y\' = x + 3`:',
          'نحصل على `y\' = 3 + 3 = 6` (النقطة المنعكسة `(-1, 6)`).'
        ]
      },
      {
        num: 24,
        section: 'السؤال الثاني · تطبيق الانعكاس حول y = x + 3 (Q16–Q25)',
        context: CTX_REFLECT_POINTS,
        type: 'mcq',
        q: 'What is the reflected pixel position for V5(1, 2)? (Find x\')',
        options: ["x' = 2", "x' = 4", "x' = -1", "x' = 6"],
        correct: 2,
        origin: 'الفصل 4 · 2D Reflection about y = x + 3',
        whyPoints: [
          'بالتعويض عن `V5(1, 2)` في معادلة الانعكاس `x\' = y - 3`:',
          'نحصل على `x\' = 2 - 3 = -1`.'
        ]
      },
      {
        num: 25,
        section: 'السؤال الثاني · تطبيق الانعكاس حول y = x + 3 (Q16–Q25)',
        context: CTX_REFLECT_POINTS,
        type: 'mcq',
        q: 'What is the reflected pixel position for V5(1, 2)? (Find y\')',
        options: ["y' = 2", "y' = 4", "y' = -1", "y' = 6"],
        correct: 1,
        origin: 'الفصل 4 · 2D Reflection about y = x + 3',
        whyPoints: [
          'بالتعويض عن `V5(1, 2)` في معادلة الانعكاس `y\' = x + 3`:',
          'نحصل على `y\' = 1 + 3 = 4` (النقطة المنعكسة `(-1, 4)`).'
        ]
      },

      /* ======================================================================
         QUESTION (III): CORE CG THEORY, TRANSFORMATIONS, CAMERA & BÉZIER (Q26–Q60)
         ====================================================================== */
      {
        num: 26,
          notIncluded: true,
          notIncludedReason: 'موضوع Clipping / HSR مش معانا في المنهج',
        section: 'السؤال الثالث · أساسيات الرسوميات والتحويلات (Q26–Q53)',
        type: 'mcq',
        q: '............... involves eliminating objects that lie outside the viewing volume.',
        options: ['Clipping', 'Transformation', 'Rendering', 'Rasterization'],
        correct: 0,
        origin: 'الفصل 1 · Graphics Pipeline (Clipping)',
        whyPoints: [
          'عملية القص (`Clipping`) هي حذف الأجسام أو أجزاء الأجسام التي تقع خارج نطاق الرؤية (`Viewing volume`) قبل التقطيع النقطي.'
        ]
      },
      {
        num: 27,
        section: 'السؤال الثالث · أساسيات الرسوميات والتحويلات (Q26–Q53)',
        type: 'mcq',
        q: '............... is one of the four major areas of computer graphics.',
        options: ['Memory', 'Frame Buffer', 'Design', 'Programming'],
        correct: 2,
        origin: 'الفصل 1 · Applications of Computer Graphics',
        whyPoints: [
          'المجالات الأربعة الرئيسية للرسم بالحاسوب هي: عرض المعلومات (`Display of information`)، التصميم (`Design`)، المحاكاة والتحريك (`Simulation and animation`)، وواجهات المستخدم (`User interfaces`).'
        ]
      },
      {
        num: 28,
          notIncluded: true,
          notIncludedReason: 'موضوع Clipping / HSR مش معانا في المنهج',
        section: 'السؤال الثالث · أساسيات الرسوميات والتحويلات (Q26–Q53)',
        type: 'mcq',
        q: '............... determines which fragments correspond to objects that are visible, namely, those that are in the view volume and are not blocked from view by other objects closer to the camera.',
        options: ['Clipping', 'Hidden-surface removal', 'Design', 'Rasterization'],
        correct: 1,
        origin: 'الفصل 1 · Graphics Pipeline (HSR)',
        whyPoints: [
          'إزالة الأسطح المخفية (`Hidden-surface removal`) هي المرحلة التي تحدد الأجزاء المرئية فعلياً والتي لا تحجبها أجسام أقرب للكاميرا.'
        ]
      },
      {
        num: 29,
        section: 'السؤال الثالث · أساسيات الرسوميات والتحويلات (Q26–Q53)',
        type: 'mcq',
        q: 'In full-color systems, there are ............... bits per pixel.',
        options: ['22', '16', '24', '128'],
        correct: 2,
        origin: 'الفصل 1 · Frame Buffer & Color Depth',
        whyPoints: [
          'أنظمة الألوان الكاملة (`Full-color / True-color`) تستخدم `24 bits per pixel` (8 بت لكل قناة من قنوات `RGB`)، ما يعطي `2^24 ≈ 16.7` مليون لون.'
        ]
      },
      {
        num: 30,
        section: 'السؤال الثالث · أساسيات الرسوميات والتحويلات (Q26–Q53)',
        type: 'mcq',
        q: 'A ............... decides which primitives, or parts of primitives, can possibly appear on the display and be passed on to the rasterizer.',
        options: ['Rasterizer', 'Transformer', 'Encoder', 'Clipper'],
        correct: 3,
        origin: 'الفصل 1 · Pipeline Architecture',
        whyPoints: [
          'وحدة القص (`Clipper`) في خط أنابيب الرسوميات تقرر أي البدائيات (أو أجزاءها) يمكن أن تظهر على الشاشة وتُمرَّر بعد ذلك لمرحلة الـ `Rasterizer`.'
        ]
      },
      {
        num: 31,
        section: 'السؤال الثالث · أساسيات الرسوميات والتحويلات (Q26–Q53)',
        type: 'mcq',
        q: 'Our interaction with computers has become dominated by a visual paradigm that includes windows, icons, menus and pointing device, such as a mouse that is called...............',
        options: ['Simulation', 'User Interfaces', 'Simulation (duplicate in exam)', 'Programming'],
        correct: 1,
        origin: 'الفصل 1 · Major Areas of CG',
        whyPoints: [
          'النموذج البصري للتفاعل عبر النوافذ والأيقونات والقوائم والفأرة (`WIMP`) يُعرف بواجهات المستخدم (**`User Interfaces`**).',
          'ملاحظة: في الورقة الأصلية تكرّر الاختيار `Simulation` في `(a)` و `(c)`.'
        ]
      },
      {
        num: 32,
        section: 'السؤال الثالث · أساسيات الرسوميات والتحويلات (Q26–Q53)',
        type: 'mcq',
        q: 'The field of ............... provides graphical tools that help researchers to interpret the vast quantity of data that they generate.',
        options: ['Mathematics', 'Fluid flow', 'Scientific Visualization', 'Biology'],
        correct: 2,
        origin: 'الفصل 1 · Display of Information',
        whyPoints: [
          'مجال التصوير العلمي للبيانات (**`Scientific Visualization`**) يوفّر أدوات رسومية تساعد الباحثين على فهم وتحليل الكميات الهائلة من البيانات.'
        ]
      },
      {
        num: 33,
        section: 'السؤال الثالث · أساسيات الرسوميات والتحويلات (Q26–Q53)',
        type: 'mcq',
        q: '............... is the number of pixels in the frame buffer which determines the detail you can see in the image.',
        options: ['Resolution', 'Depth', 'Contrast', 'Illumination'],
        correct: 0,
        origin: 'الفصل 1 · Frame Buffer Concepts',
        whyPoints: [
          'الدقة (**`Resolution`**) هي عدد البكسلات في مخزن الإطار (`Frame buffer`) وهي التي تحدد مستوى التفاصيل المرئية في الصورة.'
        ]
      },
      {
        num: 34,
        section: 'السؤال الثالث · أساسيات الرسوميات والتحويلات (Q26–Q53)',
        type: 'mcq',
        q: 'The ............... allows the user to indicate a position on the screen and almost always incorporates one or more buttons to allow the user to send signals or interrupts to the computer.',
        options: ['Input device', 'Pointing device', 'Design Tools', 'Programming'],
        correct: 1,
        origin: 'الفصل 1 · Input Hardware',
        whyPoints: [
          'أداة التأشير (**`Pointing device`** مثل الفأرة أو الـ `Trackball`) تتيح تحديد موضع على الشاشة وإرسال إشارات أو مقاطعات عبر أزرارها.'
        ]
      },
      {
        num: 35,
        section: 'السؤال الثالث · أساسيات الرسوميات والتحويلات (Q26–Q53)',
        type: 'mcq',
        q: 'The ............... of the frame buffer is defined as the number of bits that are used for each pixel.',
        options: ['Illumination', 'Memory', 'Resolution', 'Depth'],
        correct: 3,
        origin: 'الفصل 1 · Frame Buffer Concepts',
        whyPoints: [
          'عمق مخزن الإطار (**`Depth`**) هو عدد البتّات المخصصة لكل بكسل (`bits per pixel`) لتحديد عدد الألوان أو مستويات الشدة الممكنة.'
        ]
      },
      {
        num: 36,
        section: 'السؤال الثالث · أساسيات الرسوميات والتحويلات (Q26–Q53)',
        type: 'mcq',
        q: 'The visible spectrum has wavelengths in the range of ............... nanometers (nm).',
        options: ['800 to 910', '100 to 209', '350 to 780', '210 to 290'],
        correct: 2,
        origin: 'الفصل 1 · Light & Human Visual System',
        whyPoints: [
          'الطيف المرئي (`Visible spectrum`) الذي تراه العين البشرية يمتد بأطوال موجية بين **`350 to 780 nm`** (من البنفسجي/الأزرق حتى الأحمر).'
        ]
      },
      {
        num: 37,
        section: 'السؤال الثالث · أساسيات الرسوميات والتحويلات (Q26–Q53)',
        type: 'mcq',
        q: 'The ............... functions define the low-level objects or atomic entities that our system can display.',
        options: ['Input', 'Query', 'Transformation', 'Primitive'],
        correct: 3,
        origin: 'الفصل 2 · OpenGL API Function Groups',
        whyPoints: [
          'دوال البدائيات (**`Primitive functions`**) تُعرّف العناصر الأولية منخفضة المستوى (مثل النقاط والخطوط والمضلعات) التي يستطيع النظام رسمها.'
        ]
      },
      {
        num: 38,
        section: 'السؤال الثالث · أساسيات الرسوميات والتحويلات (Q26–Q53)',
        type: 'mcq',
        q: 'Two successive rotations with angles θ1 and θ2 is equivalent to a rotation with the angle...............',
        options: ['2(θ1 + θ2)', 'θ1 - θ2', 'θ1 + θ2', 'θ2 - θ1'],
        correct: 2,
        origin: 'الفصل 4 · Composite 2D Transformations',
        whyPoints: [
          'الدورانات المتتابعة جمعية (`Additive`): `R(θ2) · R(θ1) = R(θ1 + θ2)`.'
        ]
      },
      {
        num: 39,
        section: 'السؤال الثالث · أساسيات الرسوميات والتحويلات (Q26–Q53)',
        type: 'mcq',
        q: 'In Computer Graphics, primitives could be separated into two classes: geometric primitives and ............... primitives.',
        options: ['Polygon', 'Image/Raster', 'Polyline', 'Depth'],
        correct: 1,
        origin: 'الفصل 2 · Primitives Classification',
        whyPoints: [
          'تنقسم البدائيات في الرسوميات إلى فئتين أساسيتين: بدائيات هندسية (`Geometric primitives`) وبدائيات صورية/نقطية (**`Image/Raster primitives`**).'
        ]
      },
      {
        num: 40,
        section: 'السؤال الثالث · أساسيات الرسوميات والتحويلات (Q26–Q53)',
        type: 'mcq',
        q: 'In Computer Graphics, if successive vertices (and line segments) are connected, this form is called ...............',
        options: ['Polygon', 'Image/Raster', 'Polyline', 'Depth'],
        correct: 2,
        origin: 'الفصل 2 · Geometric Primitives',
        whyPoints: [
          'توصيل رؤوس وقطع مستقيمة متتالية معاً يكوّن خطاً متعدد الأضلاع يُسمى **`Polyline`** (وعندما يُغلق بمحتوى داخلي مُعرّف يصبح `Polygon`).'
        ]
      },
      {
        num: 41,
        section: 'السؤال الثالث · أساسيات الرسوميات والتحويلات (Q26–Q53)',
        type: 'mcq',
        q: 'Two successive uniform scaling with scaling factors, 2/3, 1.2, is equivalent to a uniform scaling defined by the scaling factor...............',
        options: ['1.8666', '0.666', '1.8', '0.8'],
        correct: 3,
        origin: 'الفصل 4 · Composite 2D Scaling',
        whyPoints: [
          'التحجيم المتتابع عملية **ضربية (`Multiplicative`)**: `S(s2) · S(s1) = S(s1 × s2)`.',
          'بالتعويض: `(2 / 3) × 1.2 = 2.4 / 3 = 0.8`.'
        ]
      },
      {
        num: 42,
        section: 'السؤال الثالث · أساسيات الرسوميات والتحويلات (Q26–Q53)',
        type: 'mcq',
        q: 'In Computer Graphics, we usually reserve the name ............... for an object that has a border that can be described by a line loop but also has a well-defined interior.',
        options: ['Polygon', 'Image/Raster', 'Polyline', 'Depth'],
        correct: 0,
        origin: 'الفصل 2 · Polygons & Fill Areas',
        whyPoints: [
          'المضلع (**`Polygon`**) هو كائن له حدود مغلقة (`Line loop`) ومنطقة داخلية مُعرّفة بوضوح يمكن تعبئتها باللون أو النسيج.'
        ]
      },
      {
        num: 43,
        section: 'السؤال الثالث · أساسيات الرسوميات والتحويلات (Q26–Q53)',
        type: 'mcq',
        q: 'A 2D object is translated twice in the x-direction with the translation factors, tx1, tx2. This is equivalent to a translation with the factors ...............',
        options: ['tx1 + ty1', 'tx1 - tx2', 'tx1 + tx2', 'tx1 * tx2'],
        correct: 2,
        origin: 'الفصل 4 · Composite 2D Translation',
        whyPoints: [
          'الإزاحات المتتابعة عملية **جمعية (`Additive`)**: `T(tx2, 0) · T(tx1, 0) = T(tx1 + tx2, 0)`.'
        ]
      },
      {
        num: 44,
        section: 'السؤال الثالث · أساسيات الرسوميات والتحويلات (Q26–Q53)',
        type: 'mcq',
        q: 'In Computer Graphics, there are two forms of text: stroke and raster where ............... is constructed as are other geometric objects.',
        options: ['Stroke text', 'Font', 'Polyline', 'Depth'],
        correct: 0,
        origin: 'الفصل 2 · Text Primitives',
        whyPoints: [
          'النص الخطّي (**`Stroke text`**) يُبنى باستخدام قطع مستقيمة ومنحنيات مثل باقي الأجسام الهندسية، لذا يمكن تكبيره وتدويره دون تشوّه (عكس `Raster text`).'
        ]
      },
      {
        num: 45,
        section: 'السؤال الثالث · أساسيات الرسوميات والتحويلات (Q26–Q53)',
        type: 'mcq',
        q: 'In Computer Graphics, ............... produced when a line is generated as a series of pixel positions.',
        options: ['Polygon', 'Stair-step effect', 'Polyline', 'Depth'],
        correct: 1,
        origin: 'الفصل 3 (الجزء 1) · Line Scan Conversion',
        whyPoints: [
          'تأثير التدرّج/السلالم (**`Stair-step effect / Jaggies`**) ينتج عن تقريب الخط المستقيم المائل بمجموعة من البكسلات المتقطعة على الشبكة.'
        ]
      },
      {
        num: 46,
          notIncluded: true,
          notIncludedReason: 'القطع الناقص (Ellipse) مش معانا في المنهج',
        section: 'السؤال الثالث · أساسيات الرسوميات والتحويلات (Q26–Q53)',
        type: 'mcq',
        q: 'The complexity of the ellipse-drawing algorithm could be reduced by applying ............... symmetry.',
        options: ['4-point', '8-point symmetry', '2-point', 'all points'],
        correct: 0,
        origin: 'الفصل 3 (الجزء 3) · Midpoint Ellipse Algorithm',
        whyPoints: [
          'القطع الناقص (`Ellipse`) متماثل حول المحورين فقط في الأرباع الأربعة (**`4-point symmetry`**)، وليس 8-point مثل الدائرة لأن `rx ≠ ry`.'
        ]
      },
      {
        num: 47,
        section: 'السؤال الثالث · أساسيات الرسوميات والتحويلات (Q26–Q53)',
        type: 'mcq',
        q: 'In Computer Graphics, combination of translations cannot alter the shape or volume of an object; they can alter only the object\'s ...............',
        options: ['Polygon', 'Orientation', 'Size', 'Location'],
        correct: 3,
        origin: 'الفصل 4 · Rigid-Body Transformations',
        whyPoints: [
          'الإزاحة (`Translation`) تحويل جسم صلب لا يغيّر الشكل أو الحجم أو الاتجاه، وإنما يغيّر **الموقع (`Location`)** فقط.'
        ]
      },
      {
        num: 48,
        section: 'السؤال الثالث · أساسيات الرسوميات والتحويلات (Q26–Q53)',
        type: 'mcq',
        q: 'In Computer Graphics, the 3D rotation is defined based on the...............',
        options: ['Rotation angle', 'Axis of rotation', 'Location', 'orientation'],
        correct: 1,
        origin: 'الفصل 5 · 3D Transformations (3D Rotation)',
        whyPoints: [
          'في محاضرات `3D Transformations` (سلايد 19 بالنص): `"The definition of the 3D rotation is based on the axis of rotation."`',
          'فعلى عكس الـ 2D التي تدور حول نقطة، الدوران ثلاثي الأبعاد يُعرَّف أساساً حول **محور الدوران (`Axis of rotation`)** مثل محاور `x` أو `y` أو `z` (`pitch, yaw, roll`).'
        ]
      },
      {
        num: 49,
        section: 'السؤال الثالث · أساسيات الرسوميات والتحويلات (Q26–Q53)',
        type: 'mcq',
        q: 'In Computer Graphics, an ............... for interfacing with graphic system can contain hundreds of individual functions.',
        options: ['Polygon', 'Image/Raster', 'API', 'Depth'],
        correct: 2,
        origin: 'الفصل 1 & 2 · Graphics API (OpenGL)',
        whyPoints: [
          'واجهة برمجة التطبيقات (**`API`** مثل `OpenGL`) تربط البرنامج بنظام الرسوميات ويمكن أن تحتوي على مئات الدوال المتخصصة.'
        ]
      },
      {
        num: 50,
        section: 'السؤال الثالث · أساسيات الرسوميات والتحويلات (Q26–Q53)',
        type: 'mcq',
        q: 'In Computer Graphics, we obtain the inverse of 3D scaling matrix, S(sx, sy, sz), by applying the ............... of the scaling factors.',
        options: ['Reciprocals', 'Perpendicular', 'Additive', 'Subtracted'],
        correct: 0,
        origin: 'الفصل 5 · 3D Transformations (Inverse Scaling)',
        whyPoints: [
          'في محاضرات `3D Transformations` (سلايد 17 بالنص): نحصل على معكوس مصفوفة التحجيم `S⁻¹(sx, sy, sz) = S(1/sx, 1/sy, 1/sz)` باستخدام **المقلوب الضربي (`Reciprocals`)** لمعاملات التحجيم.',
          'ملاحظة: ورد خطأ مطبعي بسيط في الورقة `S(sx, sy, sy)` والمقصود `S(sx, sy, sz)`.'
        ]
      },
      {
        num: 51,
          notIncluded: true,
          notIncludedReason: 'منحنيات Bézier / Splines مش معانا في المنهج',
        section: 'السؤال الثالث · أساسيات الرسوميات والتحويلات (Q26–Q53)',
        type: 'mcq',
        q: 'A spline curve is specified using a set of ...............',
        options: ['Control points', 'Polygon', 'Polyline', 'Segments'],
        correct: 0,
        origin: 'المنحنيات والأسطح · Spline & Bézier Curves',
        whyPoints: [
          'منحنى الـ `Spline` (بما في ذلك `Bézier` و `B-Spline`) يُحدَّد رياضياً بمجموعة من **نقاط التحكم (`Control points`)**.'
        ]
      },
      {
        num: 52,
          notIncluded: true,
          notIncludedReason: 'منحنيات Bézier / Splines مش معانا في المنهج',
        section: 'السؤال الثالث · أساسيات الرسوميات والتحويلات (Q26–Q53)',
        type: 'mcq',
        q: 'Pierre Bézier used ............... and spline to make tighter curves.',
        options: ['Polygon', 'Ruler', 'Polyline', 'Ducks'],
        correct: 3,
        origin: 'المنحنيات والأسطح · History of Splines',
        whyPoints: [
          'تاريخياً في الرسم الهندسي (هياكل السفن والسيارات قبل الحاسوب)، استُخدمت شرائط مرنة (`Splines`) تُثبَّت بأثقال معدنية تُسمى **`Ducks`** لتشكيل منحنيات أكثر انحناءً وإحكاماً.'
        ]
      },
      {
        num: 53,
        section: 'السؤال الثالث · أساسيات الرسوميات والتحويلات (Q26–Q53)',
        type: 'mcq',
        q: 'Scaling with scaling factors < 1 is called...............',
        options: ['Magnification', 'Smoothing', 'Concatenation', 'Reduction'],
        correct: 3,
        origin: 'الفصل 4 & 5 · Scaling Parameters',
        whyPoints: [
          'عندما يكون معامل التحجيم أصغر من 1 (`0 < s < 1`) يصغر حجم الشكل وتُسمى العملية تصغيراً (**`Reduction`**)، بينما `s > 1` تُسمى تكبيراً (`Magnification`).'
        ]
      },

      /* ======================================================================
         QUESTION (III — CAMERA MODEL): Q54–Q56
         ====================================================================== */
      {
        num: 54,
        section: 'السؤال الثالث · نموذج الكاميرا الاصطناعية (Q54–Q56)',
        context: CTX_CAMERA,
        type: 'mcq',
        q: 'The ............... usually is given by the position of the center of the lens, which is the center of projection (COP).',
        options: ['Camera location', 'Orientation', 'Resolution', 'Depth'],
        correct: 0,
        origin: 'الفصل 1 · Synthetic Camera Model',
        whyPoints: [
          'موقع الكاميرا (**`Camera location`**) في النموذج الاصطناعي يُحدَّد بموضع مركز العدسة، وهو نفسه مركز الإسقاط (`Center of Projection — COP`).'
        ]
      },
      {
        num: 55,
        section: 'السؤال الثالث · نموذج الكاميرا الاصطناعية (Q54–Q56)',
        context: CTX_CAMERA,
        type: 'mcq',
        q: 'Once we have positioned the camera, we can place the ..............., or a camera coordinate system with its origin at the center of projection. We can then rotate the camera independently around the three axes of this system.',
        options: ['Camera location', 'Orientation', 'Hight', 'Shift'],
        correct: 1,
        origin: 'الفصل 1 · Synthetic Camera Model',
        whyPoints: [
          'بعد تحديد موضع الكاميرا (`Location`)، نحدّد اتجاهها (**`Orientation`**) عبر إطار إحداثيات الكاميرا عند مركز الإسقاط (`COP`)، والذي يسمح بتدويرها حول المحاور الثلاثة بحرية.'
        ]
      },
      {
        num: 56,
        section: 'السؤال الثالث · نموذج الكاميرا الاصطناعية (Q54–Q56)',
        context: CTX_CAMERA,
        type: 'mcq',
        q: 'The ............... of the lens determines the size of the image on the film plane or, equivalently, the portion of the world the camera sees.',
        options: ['Orientation', 'Camera location', 'Focal length', 'Depth'],
        correct: 2,
        origin: 'الفصل 1 · Synthetic Camera Model',
        whyPoints: [
          'البُعد البؤري للعدسة (**`Focal length`**) هو الذي يحدد حجم الصورة على مستوى الفيلم، وبالتالي مقدار زاوية الرؤية (`Field of view`) التي تلتقطها الكاميرا من العالم.'
        ]
      },

      /* ======================================================================
         QUESTION (III — CUBIC BÉZIER BLENDING FUNCTIONS): Q57–Q60
         ====================================================================== */
      {
        num: 57,
          notIncluded: true,
          notIncludedReason: 'منحنيات Bézier / Splines مش معانا في المنهج',
        section: 'السؤال الثالث · دوال مزج منحنى Bézier التكعيبي (Q57–Q60)',
        context: CTX_BEZIER,
        type: 'mcq',
        q: 'The Bézier blending function, BEZ_{0,3}, is...............',
        options: ['(u)³', '(1 - u)³', '3u²(1 - u)', '3u(1 - u)²'],
        correct: 1,
        origin: 'المنحنيات والأسطح · Cubic Bézier Blending Functions',
        whyPoints: [
          'القانون العام لدوال بيرنشتاين/بيزييه: `BEZ_{k, n}(u) = C(n, k) · u^k · (1 - u)^(n - k)`.',
          'عند `n = 3, k = 0`: نحصل على `C(3, 0) · u^0 · (1 - u)^3 = 1 · 1 · (1 - u)³ = (1 - u)³`.'
        ]
      },
      {
        num: 58,
          notIncluded: true,
          notIncludedReason: 'منحنيات Bézier / Splines مش معانا في المنهج',
        section: 'السؤال الثالث · دوال مزج منحنى Bézier التكعيبي (Q57–Q60)',
        context: CTX_BEZIER,
        type: 'mcq',
        q: 'The Bézier blending function, BEZ_{3,3}, is...............',
        options: ['(u)³', '(1 - u)³', '3u²(1 - u)', '3u(1 - u)²'],
        correct: 0,
        origin: 'المنحنيات والأسطح · Cubic Bézier Blending Functions',
        whyPoints: [
          'عند `n = 3, k = 3`: نحصل على `BEZ_{3,3}(u) = C(3, 3) · u^3 · (1 - u)^0 = 1 · u³ · 1 = (u)³`.',
          'وهي الدالة التي تجعل المنحنى يصل تماماً إلى نقطة التحكم الأخيرة `P3` عندما `u = 1`.'
        ]
      },
      {
        num: 59,
          notIncluded: true,
          notIncludedReason: 'منحنيات Bézier / Splines مش معانا في المنهج',
        section: 'السؤال الثالث · دوال مزج منحنى Bézier التكعيبي (Q57–Q60)',
        context: CTX_BEZIER,
        type: 'mcq',
        q: 'The Bézier blending function, BEZ_{2,3}, is...............',
        options: ['(u)³', '(1 - u)³', '3u²(1 - u)', '3u(1 - u)²'],
        correct: 2,
        origin: 'المنحنيات والأسطح · Cubic Bézier Blending Functions',
        whyPoints: [
          'عند `n = 3, k = 2`: معامل التوافيق `C(3, 2) = 3`.',
          'إذن `BEZ_{2,3}(u) = 3 · u² · (1 - u)^(3 - 2) = 3u²(1 - u)`.'
        ]
      },
      {
        num: 60,
          notIncluded: true,
          notIncludedReason: 'منحنيات Bézier / Splines مش معانا في المنهج',
        section: 'السؤال الثالث · دوال مزج منحنى Bézier التكعيبي (Q57–Q60)',
        context: CTX_BEZIER,
        type: 'mcq',
        q: 'The Bézier blending function, BEZ_{1,3}, is...............',
        options: ['(u)³', '(1 - u)³', '3u²(1 - u)', '3u(1 - u)²'],
        correct: 3,
        origin: 'المنحنيات والأسطح · Cubic Bézier Blending Functions',
        whyPoints: [
          'عند `n = 3, k = 1`: معامل التوافيق `C(3, 1) = 3`.',
          'إذن `BEZ_{1,3}(u) = 3 · u^1 · (1 - u)^(3 - 1) = 3u(1 - u)²` (ولاحظ أن مجموع الدوال الأربع يساوي `[(1-u) + u]³ = 1`).'
        ]
      },

      /* ======================================================================
         QUESTION (IV — PART 1): BRESENHAM LINE (20,10) -> (30,18) (Q61–Q75)
         ====================================================================== */
      {
        num: 61,
        section: 'السؤال الرابع (1) · خوارزمية Bresenham للخط المستقيم (Q61–Q75)',
        context: CTX_BRESENHAM_LINE,
        type: 'mcq',
        q: 'For k = 0, what is the value of decision parameter p0?',
        options: ['2', '6', '3', '4'],
        correct: 1,
        origin: 'الفصل 3 (الجزء 1) · Bresenham Line Algorithm',
        whyPoints: [
          'نحسب الفروق: `Δx = 30 - 20 = 10` و `Δy = 18 - 10 = 8` (الميل `m = 0.8 < 1`).',
          'الثوابت: `2Δy = 16` و `2Δy - 2Δx = 16 - 20 = -4`.',
          'معامل القرار الابتدائي: `p0 = 2Δy - Δx = 16 - 10 = 6`.'
        ]
      },
      {
        num: 62,
        section: 'السؤال الرابع (1) · خوارزمية Bresenham للخط المستقيم (Q61–Q75)',
        context: CTX_BRESENHAM_LINE,
        type: 'mcq',
        q: 'For k = 0, what is the generated pixel position?',
        options: ['(20, 10)', '(20, 11)', '(21, 11)', '(10, 20)'],
        correct: 2,
        origin: 'الفصل 3 (الجزء 1) · Bresenham Line Algorithm',
        whyPoints: [
          'نقطة البداية `(x0, y0) = (20, 10)`، وعند `k = 0`: قيمة `p0 = 6 ≥ 0`.',
          'لأن `p0 ≥ 0` نزيد كلاً من `x` و `y` بمقدار 1 ← النقطة المولّدة **`(21, 11)`**، ويصبح `p1 = 6 + (-4) = 2`.'
        ]
      },
      {
        num: 63,
        section: 'السؤال الرابع (1) · خوارزمية Bresenham للخط المستقيم (Q61–Q75)',
        context: CTX_BRESENHAM_LINE,
        type: 'mcq',
        q: 'For k = 1, what is the generated pixel position?',
        options: ['(22, 12)', '(21, 11)', '(21, 12)', '(21, 13)'],
        correct: 0,
        origin: 'الفصل 3 (الجزء 1) · Bresenham Line Algorithm',
        whyPoints: [
          'عند `k = 1`: قيمة `p1 = 2 ≥ 0` ← نزيد `x` و `y` معاً من `(21, 11)` إلى **`(22, 12)`**.',
          'ويتم تحديث معامل القرار للخطوة التالية: `p2 = 2 + (-4) = -2`.'
        ]
      },
      {
        num: 64,
        section: 'السؤال الرابع (1) · خوارزمية Bresenham للخط المستقيم (Q61–Q75)',
        context: CTX_BRESENHAM_LINE,
        type: 'mcq',
        q: 'For k = 2, what is the value of decision parameter p2?',
        options: ['2', '-6', '-2', '5'],
        correct: 2,
        origin: 'الفصل 3 (الجزء 1) · Bresenham Line Algorithm',
        whyPoints: [
          'لأن `p1 = 2 ≥ 0`، نضيف `2Δy - 2Δx = -4`:',
          '`p2 = p1 - 4 = 2 - 4 = -2`.'
        ]
      },
      {
        num: 65,
        section: 'السؤال الرابع (1) · خوارزمية Bresenham للخط المستقيم (Q61–Q75)',
        context: CTX_BRESENHAM_LINE,
        type: 'mcq',
        q: 'For k = 2, what is the generated pixel position?',
        options: ['(22, 13)', '(23, 13)', '(22, 12)', '(23, 12)'],
        correct: 3,
        origin: 'الفصل 3 (الجزء 1) · Bresenham Line Algorithm',
        whyPoints: [
          'عند `k = 2`: قيمة `p2 = -2 < 0` (سالبة) ← نزيد `x` فقط وتبقى `y = 12` ثابتة!',
          'فتصبح النقطة المولّدة **`(23, 12)`**.'
        ]
      },
      {
        num: 66,
        section: 'السؤال الرابع (1) · خوارزمية Bresenham للخط المستقيم (Q61–Q75)',
        context: CTX_BRESENHAM_LINE,
        type: 'mcq',
        q: 'For k = 3, what is the value of decision parameter p3?',
        options: ['12', '10', '14', '13'],
        correct: 2,
        origin: 'الفصل 3 (الجزء 1) · Bresenham Line Algorithm',
        whyPoints: [
          'لأن `p2 = -2 < 0`، نضيف `2Δy = 16` إلى `p2`:',
          '`p3 = -2 + 16 = 14`.'
        ]
      },
      {
        num: 67,
        section: 'السؤال الرابع (1) · خوارزمية Bresenham للخط المستقيم (Q61–Q75)',
        context: CTX_BRESENHAM_LINE,
        type: 'mcq',
        q: 'For k = 4, what is the generated pixel position?',
        options: ['(24, 13)', '(24, 14)', '(25, 13)', '(25, 14)'],
        correct: 3,
        origin: 'الفصل 3 (الجزء 1) · Bresenham Line Algorithm',
        whyPoints: [
          'عند `k = 3`: `p3 = 14 ≥ 0` ← النقطة `(24, 13)`، ثم `p4 = 14 - 4 = 10`.',
          'عند `k = 4`: `p4 = 10 ≥ 0` ← نزيد `x` و `y` معاً من `(24, 13)` إلى **`(25, 14)`**.'
        ]
      },
      {
        num: 68,
        section: 'السؤال الرابع (1) · خوارزمية Bresenham للخط المستقيم (Q61–Q75)',
        context: CTX_BRESENHAM_LINE,
        type: 'mcq',
        q: 'For k = 5, what is the generated pixel position?',
        options: ['(26, 15)', '(26, 15) (duplicate in exam)', '(25, 16)', '(26, 16)'],
        correct: 0,
        origin: 'الفصل 3 (الجزء 1) · Bresenham Line Algorithm',
        whyPoints: [
          'من `k = 4`: كان `p4 = 10 ≥ 0` ← إذن `p5 = 10 - 4 = 6 ≥ 0`.',
          'لذلك عند `k = 5` نزيد `x` و `y` معاً من `(25, 14)` لتنتج النقطة **`(26, 15)`**.',
          'ملاحظة: في ورقة الامتحان الأصلية طُبع الاختيار الصحيح `(26, 15)` مكرّراً في `(a)` و `(b)` سهواً.'
        ]
      },
      {
        num: 69,
        section: 'السؤال الرابع (1) · خوارزمية Bresenham للخط المستقيم (Q61–Q75)',
        context: CTX_BRESENHAM_LINE,
        type: 'mcq',
        q: 'For k = 6, what is the value of decision parameter p6?',
        options: ['6', '-6', '2', '-2'],
        correct: 2,
        origin: 'الفصل 3 (الجزء 1) · Bresenham Line Algorithm',
        whyPoints: [
          'عند `k = 5` كان `p5 = 6 ≥ 0` ← نطرح `4` (`2Δy - 2Δx = -4`):',
          '`p6 = 6 - 4 = 2`.'
        ]
      },
      {
        num: 70,
        section: 'السؤال الرابع (1) · خوارزمية Bresenham للخط المستقيم (Q61–Q75)',
        context: CTX_BRESENHAM_LINE,
        type: 'mcq',
        q: 'For k = 6, what is the generated pixel position?',
        options: ['(26, 17)', '(26, 16)', '(27, 17)', '(27, 16)'],
        correct: 3,
        origin: 'الفصل 3 (الجزء 1) · Bresenham Line Algorithm',
        whyPoints: [
          'عند `k = 6`: قيمة `p6 = 2 ≥ 0` ← نزيد `x` و `y` معاً من `(26, 15)` لتصبح **`(27, 16)`**.'
        ]
      },
      {
        num: 71,
        section: 'السؤال الرابع (1) · خوارزمية Bresenham للخط المستقيم (Q61–Q75)',
        context: CTX_BRESENHAM_LINE,
        type: 'mcq',
        q: 'For k = 7, what is the value of decision parameter p7?',
        options: ['6', '-6', '2', '-2'],
        correct: 3,
        origin: 'الفصل 3 (الجزء 1) · Bresenham Line Algorithm',
        whyPoints: [
          'بما أن `p6 = 2 ≥ 0`، نحدّث: `p7 = p6 + (2Δy - 2Δx) = 2 - 4 = -2`.'
        ]
      },
      {
        num: 72,
        section: 'السؤال الرابع (1) · خوارزمية Bresenham للخط المستقيم (Q61–Q75)',
        context: CTX_BRESENHAM_LINE,
        type: 'mcq',
        q: 'For k = 7, what is the generated pixel position?',
        options: ['(28, 17)', '(26, 16)', '(27, 17)', '(28, 16)'],
        correct: 3,
        origin: 'الفصل 3 (الجزء 1) · Bresenham Line Algorithm',
        whyPoints: [
          'عند `k = 7`: قيمة `p7 = -2 < 0` ← نزيد `x` فقط وتبقى `y = 16` ثابتة!',
          'النقطة المولّدة هي **`(28, 16)`**.'
        ]
      },
      {
        num: 73,
        section: 'السؤال الرابع (1) · خوارزمية Bresenham للخط المستقيم (Q61–Q75)',
        context: CTX_BRESENHAM_LINE,
        type: 'mcq',
        q: 'For k = 8, what is the value of decision parameter p8?',
        options: ['10', '14', '6', '-2'],
        correct: 1,
        origin: 'الفصل 3 (الجزء 1) · Bresenham Line Algorithm',
        whyPoints: [
          'بما أن `p7 = -2 < 0`، نضيف `2Δy = 16`:',
          '`p8 = -2 + 16 = 14` (لاحظ تكرار النمط الدوري لقيم `p_k`: `6, 2, -2, 14, 10, 6, 2, -2, 14, 10`).'
        ]
      },
      {
        num: 74,
        section: 'السؤال الرابع (1) · خوارزمية Bresenham للخط المستقيم (Q61–Q75)',
        context: CTX_BRESENHAM_LINE,
        type: 'mcq',
        q: 'For k = 8, what is the generated pixel position?',
        options: ['(28, 18)', '(27, 18)', '(29, 18)', '(29, 17)'],
        correct: 3,
        origin: 'الفصل 3 (الجزء 1) · Bresenham Line Algorithm',
        whyPoints: [
          'عند `k = 8`: قيمة `p8 = 14 ≥ 0` ← نزيد `x` و `y` معاً من `(28, 16)` لتصبح **`(29, 17)`**.'
        ]
      },
      {
        num: 75,
        section: 'السؤال الرابع (1) · خوارزمية Bresenham للخط المستقيم (Q61–Q75)',
        context: CTX_BRESENHAM_LINE,
        type: 'mcq',
        q: 'For k = 9, what is the value of decision parameter p9?',
        options: ['10', '14', '6', '-2'],
        correct: 0,
        origin: 'الفصل 3 (الجزء 1) · Bresenham Line Algorithm',
        whyPoints: [
          'بما أن `p8 = 14 ≥ 0`، نحدّث: `p9 = 14 - 4 = 10`.',
          'وعند `k = 9` تكون النقطة النهائية المولّدة هي `(30, 18)` (وصولاً لنهاية الخط بالضبط).'
        ]
      },

      /* ======================================================================
         QUESTION (IV — PART 2): CCW ROTATION BY 45° ABOUT (2, 3) (Q76–Q80)
         ====================================================================== */
      {
        num: 76,
        section: 'السؤال الرابع (2) · دوران الخط المقطّع بزاوية 45° حول (2, 3) (Q76–Q80)',
        context: CTX_BRESENHAM_ROT,
        type: 'mcq',
        q: 'For k = 0, what is the new pixel position?',
        options: [
          "x' = 9.7781; y' = 22.0917",
          "x' = 9.2301; y' = 21.0023",
          "x' = 8.0091; y' = 20.612",
          "x' = 6.8791; y' = 19.0813"
        ],
        correct: 0,
        origin: 'الفصل 4 · 2D Rotation about Pivot Point',
        whyPoints: [
          'قانون الدوران عكس عقارب الساعة حول النقطة `(a, b) = (2, 3)` بزاوية `45°` (حيث `cos 45° = sin 45° ≈ 0.7071`):',
          '`x\' = 2 + [(x - 2) - (y - 3)] × 0.7071` و `y\' = 3 + [(x - 2) + (y - 3)] × 0.7071`.',
          'عند `k = 0` البكسل المولّد هو `(21, 11)` ← `dx = 19, dy = 8`: إذن `x\' = 2 + 11 × 0.7071 = 9.7781` و `y\' = 3 + 27 × 0.7071 = 22.0917`.'
        ]
      },
      {
        num: 77,
        section: 'السؤال الرابع (2) · دوران الخط المقطّع بزاوية 45° حول (2, 3) (Q76–Q80)',
        context: CTX_BRESENHAM_ROT,
        type: 'mcq',
        q: 'For k = 2, what is the new pixel position?',
        options: [
          "x' = 7.0711; y' = 22.6274",
          "x' = 7.2301; y' = 21.0023",
          "x' = 8.0091; y' = 23.612",
          "x' = 10.4852; y' = 24.2130"
        ],
        correct: 3,
        origin: 'الفصل 4 · 2D Rotation about Pivot Point',
        whyPoints: [
          'عند `k = 2` البكسل المولّد هو `(23, 12)` ← إذن `x - 2 = 21` و `y - 3 = 9`.',
          '`x\' = 2 + (21 - 9) × 0.7071 = 2 + 12 × 0.7071 = 10.4852`.',
          '`y\' = 3 + (21 + 9) × 0.7071 = 3 + 30 × 0.7071 = 24.2130`.'
        ]
      },
      {
        num: 78,
        section: 'السؤال الرابع (2) · دوران الخط المقطّع بزاوية 45° حول (2, 3) (Q76–Q80)',
        context: CTX_BRESENHAM_ROT,
        type: 'mcq',
        q: 'For k = 4, what is the new pixel position?',
        options: [
          "x' = 9.0214; y' = 26.6274",
          "x' = 8.2301; y' = 23.0023",
          "x' = 10.0091; y' = 25.612",
          "x' = 10.4852; y' = 27.0414"
        ],
        correct: 3,
        origin: 'الفصل 4 · 2D Rotation about Pivot Point',
        whyPoints: [
          'عند `k = 4` البكسل المولّد هو `(25, 14)` ← إذن `x - 2 = 23` و `y - 3 = 11`.',
          '`x\' = 2 + (23 - 11) × 0.7071 = 2 + 12 × 0.7071 = 10.4852`.',
          '`y\' = 3 + (23 + 11) × 0.7071 = 3 + 34 × 0.7071 = 27.0414`.'
        ]
      },
      {
        num: 79,
        section: 'السؤال الرابع (2) · دوران الخط المقطّع بزاوية 45° حول (2, 3) (Q76–Q80)',
        context: CTX_BRESENHAM_ROT,
        type: 'mcq',
        q: 'For k = 7, what is the new pixel position?',
        options: [
          "x' = 10.123; y' = 28.6262",
          "x' = 10.5601; y' = 28.0127",
          "x' = 11.1923; y' = 30.5769",
          "x' = 11.7782; y' = 28.9914"
        ],
        correct: 2,
        origin: 'الفصل 4 · 2D Rotation about Pivot Point',
        whyPoints: [
          'عند `k = 7` البكسل المولّد هو `(28, 16)` ← إذن `x - 2 = 26` و `y - 3 = 13`.',
          '`x\' = 2 + (26 - 13) × 0.7071 = 2 + 13 × 0.7071 = 11.1923`.',
          '`y\' = 3 + (26 + 13) × 0.7071 = 3 + 39 × 0.7071 = 30.5769`.'
        ]
      },
      {
        num: 80,
        section: 'السؤال الرابع (2) · دوران الخط المقطّع بزاوية 45° حول (2, 3) (Q76–Q80)',
        context: CTX_BRESENHAM_ROT,
        type: 'mcq',
        q: 'For k = 9, what is the new pixel position?',
        options: [
          "x' = 11.1234; y' = 33.6262",
          "x' = 10.5601; y' = -32.0127",
          "x' = 11.1923; y' = 33.4053",
          "x' = 11.4853; y' = 32.1267"
        ],
        correct: 2,
        origin: 'الفصل 4 · 2D Rotation about Pivot Point',
        whyPoints: [
          'عند `k = 9` البكسل المولّد هو نقطة النهاية `(30, 18)` ← إذن `x - 2 = 28` و `y - 3 = 15`.',
          '`x\' = 2 + (28 - 15) × 0.7071 = 2 + 13 × 0.7071 = 11.1923`.',
          '`y\' = 3 + (28 + 15) × 0.7071 = 3 + 43 × 0.7071 = 33.4053`.'
        ]
      },

      /* ======================================================================
         QUESTION (V): DIRECTIONAL SCALING (s1 CW by θ below +x) (Q81–Q90)
         ====================================================================== */
      {
        num: 81,
        section: 'السؤال الخامس · التحجيم في اتجاهين مائلين (Q81–Q90)',
        context: CTX_SCALE_MATRIX,
        type: 'mcq',
        q: 'The value of the element a11 is:',
        options: [
          's1 sin²(θ) + s2 cos²(θ)',
          's1 cos²(θ) + s2 sin²(θ)',
          '(s2 - s1) sin(θ) cos(θ)',
          '(s2 + s1) sin(θ) cos(θ)'
        ],
        correct: 1,
        origin: 'الفصل 4 · Scaling in Arbitrary Directions',
        whyPoints: [
          'بما أن محور `s1` مائل **مع عقارب الساعة** بزاوية `θ` أسفل محور `+x`، نطابقه أولاً مع `+x` بدوران عكس عقارب الساعة `R(+θ)`، ثم نطبّق `S(s1, s2)`، ثم نرجعه بـ `R(-θ)`.',
          'أي أن `M = R(-θ) · S(s1, s2) · R(+θ)` ← العنصر الأول في القطر الرئيسي هو **`a11 = s1 cos²(θ) + s2 sin²(θ)`**.'
        ]
      },
      {
        num: 82,
        section: 'السؤال الخامس · التحجيم في اتجاهين مائلين (Q81–Q90)',
        context: CTX_SCALE_MATRIX,
        type: 'mcq',
        q: 'The value of the element a12 is:',
        options: [
          's1 sin²(θ) + s2 cos²(θ)',
          's1 cos²(θ) + s2 sin²(θ)',
          '(s2 - s1) sin(θ) cos(θ)',
          '(s2 + s1) sin(θ) cos(θ)'
        ],
        correct: 2,
        origin: 'الفصل 4 · Scaling in Arbitrary Directions',
        whyPoints: [
          'بفك حاصل الضرب `R(-θ) · S(s1, s2) · R(+θ)`:',
          '`a12 = cos(θ)·(s1)(-sin(θ)) + sin(θ)·(s2)(cos(θ)) = (s2 - s1) sin(θ) cos(θ)`.'
        ]
      },
      {
        num: 83,
        section: 'السؤال الخامس · التحجيم في اتجاهين مائلين (Q81–Q90)',
        context: CTX_SCALE_MATRIX,
        type: 'mcq',
        q: 'The value of the element a21 is:',
        options: [
          's1 sin²(θ) + s2 cos²(θ)',
          's1 cos²(θ) + s2 sin²(θ)',
          '(s2 - s1) cos(θ) sin(θ)',
          '(s2 + s1) sin(θ) cos(θ)'
        ],
        correct: 2,
        origin: 'الفصل 4 · Scaling in Arbitrary Directions',
        whyPoints: [
          'مصفوفة التحجيم الاتجاهي `R(-θ) · S(s1, s2) · R(+θ)` دائماً متماثلة (`Symmetric`)، إذن `a21 = a12`.',
          'بالتفصيل: `a21 = (-sin(θ))(s1 cos(θ)) + (cos(θ))(s2 sin(θ)) = (s2 - s1) cos(θ) sin(θ)`.'
        ]
      },
      {
        num: 84,
        section: 'السؤال الخامس · التحجيم في اتجاهين مائلين (Q81–Q90)',
        context: CTX_SCALE_MATRIX,
        type: 'mcq',
        q: 'The value of the element a22 is:',
        options: [
          's1 sin²(θ) + s2 cos²(θ)',
          's1 sin²(θ) - s2 cos²(θ)',
          '(s2 - s1) sin(θ) cos(θ)',
          '(s2 + s1) sin(θ) cos(θ)'
        ],
        correct: 0,
        origin: 'الفصل 4 · Scaling in Arbitrary Directions',
        whyPoints: [
          'العنصر الثاني في القطر الرئيسي من `R(-θ) · S(s1, s2) · R(+θ)` هو:',
          '`a22 = (-sin(θ))(s1)(-sin(θ)) + cos(θ)(s2)(cos(θ)) = s1 sin²(θ) + s2 cos²(θ)`.'
        ]
      },
      {
        num: 85,
        section: 'السؤال الخامس · تطبيق التحجيم الاتجاهي على رؤوس المضلع (Q85–Q90)',
        context: CTX_SCALE_POINTS,
        type: 'mcq',
        q: 'The new position of the vertex V1 is:',
        options: ['(8, 16)', '(11, 9)', '(6, 11)', '(6, 18)'],
        correct: 0,
        origin: 'الفصل 4 · Directional Scaling Application',
        whyPoints: [
          'بالتعويض `s1 = 1, s2 = 2, θ = 45°` (`cos² 45° = sin² 45° = sin 45° cos 45° = 0.5`): `a11 = a22 = 1.5` و `a12 = a21 = 0.5`.',
          'إذن معادلتا التحويل هما: `x\' = 1.5x + 0.5y` و `y\' = 0.5x + 1.5y`.',
          'للرأس `V1(2, 10)`: `x\' = 1.5(2) + 0.5(10) = 3 + 5 = 8` و `y\' = 0.5(2) + 1.5(10) = 1 + 15 = 16` ← **`(8, 16)`**.'
        ]
      },
      {
        num: 86,
        section: 'السؤال الخامس · تطبيق التحجيم الاتجاهي على رؤوس المضلع (Q85–Q90)',
        context: CTX_SCALE_POINTS,
        type: 'mcq',
        q: 'The new position of the vertex V2 is:',
        options: ['(8, 16)', '(9, 21)', '(6, 17)', '(11, 9)'],
        correct: 3,
        origin: 'الفصل 4 · Directional Scaling Application',
        whyPoints: [
          'باستخدام `x\' = 1.5x + 0.5y` و `y\' = 0.5x + 1.5y` على الرأس `V2(6, 4)`:',
          '`x\' = 1.5(6) + 0.5(4) = 9 + 2 = 11` و `y\' = 0.5(6) + 1.5(4) = 3 + 6 = 9` ← **`(11, 9)`**.'
        ]
      },
      {
        num: 87,
        section: 'السؤال الخامس · تطبيق التحجيم الاتجاهي على رؤوس المضلع (Q85–Q90)',
        context: CTX_SCALE_POINTS,
        type: 'mcq',
        q: 'The new position of the vertex V3 is:',
        options: ['(15.5, 14.5)', '(17.5, 12.5)', '(12.5, 14)', '(9, 16)'],
        correct: 1,
        origin: 'الفصل 4 · Directional Scaling Application',
        whyPoints: [
          'بتطبيق `x\' = 1.5x + 0.5y` و `y\' = 0.5x + 1.5y` على الرأس `V3(10, 5)`:',
          '`x\' = 1.5(10) + 0.5(5) = 15 + 2.5 = 17.5` و `y\' = 0.5(10) + 1.5(5) = 5 + 7.5 = 12.5` ← **`(17.5, 12.5)`**.'
        ]
      },
      {
        num: 88,
        section: 'السؤال الخامس · تطبيق التحجيم الاتجاهي على رؤوس المضلع (Q85–Q90)',
        context: CTX_SCALE_POINTS,
        type: 'mcq',
        q: 'The new position of the vertex V4 is:',
        options: ['(20, 20)', '(18, 18)', '(24, 24)', '(22.5, 22.5)'],
        correct: 2,
        origin: 'الفصل 4 · Directional Scaling Application',
        whyPoints: [
          'للرأس `V4(12, 12)`: يقع تماماً على محور التمدد `s2` (القطر `y = x`)، لذا يتضاعف طوله مباشرة بمعامل `s2 = 2`!',
          'بالتعويض: `x\' = 1.5(12) + 0.5(12) = 24` و `y\' = 0.5(12) + 1.5(12) = 24` ← **`(24, 24)`**.'
        ]
      },
      {
        num: 89,
        section: 'السؤال الخامس · تطبيق التحجيم الاتجاهي على رؤوس المضلع (Q85–Q90)',
        context: CTX_SCALE_POINTS,
        type: 'mcq',
        q: 'The new position of the vertex V5 is:',
        options: ['(18, 16)', '(21, 31)', '(22, 29)', '(20, 30)'],
        correct: 1,
        origin: 'الفصل 4 · Directional Scaling Application',
        whyPoints: [
          'بتطبيق `x\' = 1.5x + 0.5y` و `y\' = 0.5x + 1.5y` على الرأس `V5(8, 18)`:',
          '`x\' = 1.5(8) + 0.5(18) = 12 + 9 = 21` و `y\' = 0.5(8) + 1.5(18) = 4 + 27 = 31` ← **`(21, 31)`**.'
        ]
      },
      {
        num: 90,
        section: 'السؤال الخامس · تطبيق التحجيم الاتجاهي على رؤوس المضلع (Q85–Q90)',
        context: CTX_SCALE_POINTS,
        type: 'mcq',
        q: 'The new position of the vertex V6 is:',
        options: ['(12.5, 25.5)', '(15.5, 26)', '(11.5, 22.5)', '(11.5, 23)'],
        correct: 0,
        origin: 'الفصل 4 · Directional Scaling Application',
        whyPoints: [
          'بتطبيق `x\' = 1.5x + 0.5y` و `y\' = 0.5x + 1.5y` على الرأس `V6(3, 16)`:',
          '`x\' = 1.5(3) + 0.5(16) = 4.5 + 8 = 12.5` و `y\' = 0.5(3) + 1.5(16) = 1.5 + 24 = 25.5` ← **`(12.5, 25.5)`**.'
        ]
      }
    ]
  };
})(window);
