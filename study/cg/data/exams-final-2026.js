/* ============================================================================
   Official ZU-FCI Final Exam — Computer Graphics (IT201) — June 7, 2026
   Academic Year 2025/2026 · Second Semester · Model (1) · Dr. Yasmeen Khedr
   Complete 35 Questions: Q1 (20 MCQ) + Q2 (10 Complete) + Q3 (2 Problems) + Q4 (3 Problems)
   ============================================================================ */
(function (root) {
  'use strict';

  root.CG_PAST_EXAMS = root.CG_PAST_EXAMS || {};

  root.CG_PAST_EXAMS['final-2026'] = {
    id: 'final-2026',
    kind: 'final',
    year: '2026',
    badgeCode: 'IT201 · FINAL 2026',
    shortTab: 'فاينل 2026',
    shortTitle: 'امتحان الفاينل 2026 — كامل بالمقالي (35 سؤال)',
    kicker: 'امتحان نهاية الفصل الدراسي · فاينل 7 يونيو 2026 (د. ياسمين خضر · نموذج 1)',
    title: 'امتحان الفاينل الرسمي يونيو 2026 — 20 اختياري + 10 أكمل + 5 مسائل مقالية كاملة',
    metaLabel: '2026 · فاينل رسمي · 60 درجة · 35 سؤال',
    duration: '3 ساعات',
    questions: [
      /* ======================================================================
         Q1: Choose the correct answer [20 Marks] (1–20)
         ====================================================================== */
      {
        num: 'Q1.1',
        section: 'Q1: Choose the correct answer (20 Marks)',
        type: 'mcq',
        q: 'Sphere approximation with quadrilateral means representing a sphere surface using many small ______ patches.',
        options: ['Quads', 'Triangles', 'Circles', 'Lines'],
        correct: 0,
        origin: 'الفصل 2 (المضلعات والبدائيات) · سلايد 16 و 19 — تقريب الأسطح المنحنية بالمضلعات',
        whyPoints: [
          'كلمة `Quadrilateral` معناها شكل رباعي الأضلاع (`4-sided polygon`)، واختصارها في الرسوميات هو **`Quads`**.',
          'السؤال نفسه بيقولك `with quadrilateral`، فلو قال ثلاثيات كنا اخترنا `Triangles`، لكن عشان قال رباعيات تبقى الإجابة **`Quads`**.'
        ]
      },
      {
        num: 'Q1.2',
        section: 'Q1: Choose the correct answer (20 Marks)',
        type: 'mcq',
        q: 'The midpoint circle algorithm reduces computation by drawing only ______.',
        options: ['One quadrant', 'One octant', 'One semicircle', 'Full circle directly'],
        correct: 1,
        origin: 'الفصل 3 (الجزء 2 — الدائرة) · سلايدات 10–15 — التماثل الثماني للدائرة',
        whyPoints: [
          'خوارزمية `Midpoint Circle` بتحسب **تُمن واحد فقط (`One octant`)** من الدائرة (من `x = 0` لحد `x = y`) وبعدها بتعكس كل نقطة لباقي الـ 7 أثمان بالتناظر.',
          'خد بالك: `One quadrant` (ربع واحد) ده في الـ `Ellipse` بس، أما الدائرة فـ **`One octant`**!'
        ]
      },
      {
        num: 'Q1.3',
        section: 'Q1: Choose the correct answer (20 Marks)',
        type: 'mcq',
        q: 'A 2D translation matrix in homogeneous coordinates is ______.',
        options: [
          '[ [0, 1, t_x], [1, 0, t_y], [0, 0, 1] ]',
          '[ [t_x, 0, 0], [0, t_y, 0], [0, 0, 1] ]',
          '[ [1, 0, t_x], [0, 1, t_y], [0, 0, 1] ]',
          '[ [t_x, 1, 0], [1, t_y, 0], [0, 0, 1] ]'
        ],
        correct: 2,
        origin: 'الفصل 4 (التحويلات ثنائية الأبعاد — الجزء 1) · مصفوفة الإزاحة المتجانسة 3×3',
        whyPoints: [
          'مصفوفة الإزاحة في الإحداثيات المتجانسة بتكون مصفوفة الوحدة (`1` على القطر الرئيسي) ومعاملات الإزاحة `t_x` و `t_y` في العمود التالت: `[[1, 0, t_x], [0, 1, t_y], [0, 0, 1]]`.',
          'لما نضربها في `[x, y, 1]^T` يطلع `[1·x + 0·y + t_x, 0·x + 1·y + t_y, 1] = [x + t_x, y + t_y, 1]`.'
        ]
      },
      {
        num: 'Q1.4',
        section: 'Q1: Choose the correct answer (20 Marks)',
        type: 'mcq',
        q: 'Which transformation changes the size of an object?',
        options: ['Rotation', 'Translation', 'Reflection', 'Scaling'],
        correct: 3,
        origin: 'الفصل 4 (التحويلات ثنائية الأبعاد — الجزء 2) · تعريف التكبير والتصغير Scaling',
        whyPoints: [
          'التحويل الوحيد اللي بيغيّر حجم الجسم (تكبير أو تصغير) هو **`Scaling`**.',
          'أما `Translation` و `Rotation` و `Reflection` فدي تحويلات جسم صلب (`Rigid-body`) تحافظ على الحجم والأبعاد.'
        ]
      },
      {
        num: 'Q1.5',
        section: 'Q1: Choose the correct answer (20 Marks)',
        type: 'mcq',
        q: 'If the decision parameter in Bresenham\'s line algorithm p_k >= 0, the next parameter p_{k+1} is ______.',
        options: ['p_k + 2 Δy - 2 Δx', 'p_k + 2 Δx', 'p_k + 2 Δy', 'p_k + 2 Δy + 2 Δx'],
        correct: 0,
        origin: 'الفصل 3 (الجزء 1 — الخط المستقيم) · سلايد 24 — قاعدة تحديث معامل القرار في Bresenham',
        whyPoints: [
          'في خوارزمية `Bresenham` للخط (`0 < m < 1`): لو `p_k >= 0` بنختار البكسل العلوي `(x_k + 1, y_k + 1)`، وبالتالي التحديث بيكون **`p_{k+1} = p_k + 2 Δy - 2 Δx`**.',
          'أما لو `p_k < 0` فنختار `(x_k + 1, y_k)` وبيكون التحديث `p_{k+1} = p_k + 2 Δy`.'
        ]
      },
      {
        num: 'Q1.6',
        section: 'Q1: Choose the correct answer (20 Marks)',
        type: 'mcq',
        q: 'Which symmetry is exploited in the Bresenham\'s circle drawing algorithm?',
        options: ['4-way symmetry', '8-way symmetry', '6-way symmetry', '2-way symmetry'],
        correct: 1,
        origin: 'الفصل 3 (الجزء 2 — الدائرة) · سلايد 12–13 — التماثل الثماني 8-Way Symmetry',
        whyPoints: [
          'الدائرة متماثلة حول المحورين `X, Y` وحول القطرين `y = x` و `y = -x`، فبنستغل **`8-way symmetry`** (نحسب نقطة ونرسم 8 نقط مرة واحدة).'
        ]
      },
      {
        num: 'Q1.7',
        section: 'Q1: Choose the correct answer (20 Marks)',
        type: 'mcq',
        q: 'Composite transformation T · R means ______.',
        options: ['Scale then rotate', 'Translate then rotate', 'Rotate then translate', 'Rotate then scale'],
        correct: 2,
        origin: 'الفصل 4 (التحويلات المركبة — الجزء 2) · ترتيب ضرب المصفوفات مع متجهات الأعمدة',
        whyPoints: [
          'في تمثيل متجهات الأعمدة `P\' = T · R · P = T · (R · P)`، التحويل الأقرب للنقطة (على اليمين) بيتطبق **أولاً**.',
          'إذن `R` (الدوران) يتطبق أولاً، وبعدها `T` (الإزاحة) -> **`Rotate then translate`**!'
        ]
      },
      {
        num: 'Q1.8',
        section: 'Q1: Choose the correct answer (20 Marks)',
        type: 'mcq',
        q: 'Bresenham\'s line algorithm uses only ______.',
        options: ['Floating-point multiplication', 'Trigonometric functions', 'Integer addition', 'Division operations'],
        correct: 2,
        origin: 'الفصل 3 (الجزء 1 — الخط المستقيم) · سلايد 14 و 22 — ميزة خوارزمية Bresenham',
        whyPoints: [
          'أكبر ميزة في خوارزمية `Bresenham` إنها تتخلص تماماً من الكسور والقسمة والـ `sin/cos` وتعتمد فقط على عمليات الأعداد الصحيحة (**`Integer addition`** والطرح والإزاحة الثنائية).'
        ]
      },
      {
        num: 'Q1.9',
        section: 'Q1: Choose the correct answer (20 Marks)',
        type: 'mcq',
        q: 'Reflection about the y-axis maps (3, 4) to ______.',
        options: ['(-3, 4)', '(3, -4)', '(-3, -4)', '(4, 3)'],
        correct: 0,
        origin: 'الفصل 4 (التحويلات ثنائية الأبعاد — الجزء 2) · الانعكاس حول محور y',
        whyPoints: [
          'الانعكاس حول محور `y` بيعكس إشارة `x` بس ويسيب `y` ثابتة: `(x\', y\') = (-x, y)`.',
          'بالتعويض عن `(3, 4)` -> **`(-3, 4)`**.'
        ]
      },
      {
        num: 'Q1.10',
        section: 'Q1: Choose the correct answer (20 Marks)',
        type: 'mcq',
        q: 'The color model is used for printing purposes is ______.',
        options: ['HSV', 'RGB', 'CMYK', 'HSL'],
        correct: 2,
        origin: 'الفصل 2 (نظم الألوان) · سلايد 36–38 — الألوان الطرحية والطباعة',
        whyPoints: [
          'الطباعة تستخدم نظام الألوان الطرحي (**`CMYK`**: Cyan, Magenta, Yellow, Black) لأن الحبر بيمتص الضوء من الورق الأبيض.',
          'أما الشاشات فبتستخدم `RGB` (نظـام جمعي).'
        ]
      },
      {
        num: 'Q1.11',
        section: 'Q1: Choose the correct answer (20 Marks)',
        type: 'mcq',
        q: 'Expressing positions in homogeneous coordinates allows us to represent all geometric transformation equations as matrix ______.',
        options: ['subtraction', 'addition', 'multiplications', 'division'],
        correct: 2,
        origin: 'الفصل 4 (التحويلات ثنائية الأبعاد — الجزء 1) · سبب استخدام الإحداثيات المتجانسة',
        whyPoints: [
          'الإحداثيات المتجانسة `(x, y, 1)` بتوحّد الإزاحة (اللي كانت جمع) مع الدوران والتكبير (اللي كانوا ضرب) عشان تبقى كل التحويلات عبارة عن ضرب مصفوفات (**`multiplications`**) بس!'
        ]
      },
      {
        num: 'Q1.12',
        section: 'Q1: Choose the correct answer (20 Marks)',
        type: 'mcq',
        q: '______ functions allow us to specify various views.',
        options: ['Transformation', 'Primitive', 'Attribute', 'Viewing'],
        correct: 3,
        origin: 'الفصل 2 (مجموعات الدوال السبعة) · سلايد 9 — Viewing Functions',
        whyPoints: [
          'دوال الرؤية (**`Viewing functions`**) هي المسؤولة عن تحديد الكاميرا وزاوية المشاهدة ونوع الإسقاط (`various views`).'
        ]
      },
      {
        num: 'Q1.13',
        section: 'Q1: Choose the correct answer (20 Marks)',
        type: 'mcq',
        q: 'Translation by (3, -2) maps (1, 4) to ______.',
        options: ['(4, 2)', '(4, 6)', '(-2, 6)', '(4, -2)'],
        correct: 0,
        origin: 'الفصل 4 (التحويلات ثنائية الأبعاد — الجزء 1) · معادلات الإزاحة 2D',
        whyPoints: [
          'قانون الإزاحة: `x\' = x + t_x` و `y\' = y + t_y`.',
          'بالتعويض: `x\' = 1 + 3 = 4` و `y\' = 4 + (-2) = 2` -> النقطة الجديدة **`(4, 2)`**.'
        ]
      },
      {
        num: 'Q1.14',
        section: 'Q1: Choose the correct answer (20 Marks)',
        type: 'mcq',
        q: 'Rotation by 180° about the origin maps (5, -3) to ______.',
        options: ['(3, -5)', '(5, 3)', '(-5, -3)', '(-5, 3)'],
        correct: 3,
        origin: 'الفصل 4 (التحويلات ثنائية الأبعاد — الجزء 1) · الدوران حول نقطة الأصل',
        whyPoints: [
          'عند `θ = 180°`: `cos 180° = -1` و `sin 180° = 0`، فمعادلة الدوران بتبسط إلى `(x\', y\') = (-x, -y)`.',
          'بالتعويض عن `(5, -3)`: `x\' = -5` و `y\' = -(-3) = 3` -> **`(-5, 3)`**.'
        ]
      },
      {
        num: 'Q1.15',
        section: 'Q1: Choose the correct answer (20 Marks)',
        type: 'mcq',
        q: 'The smallest addressable unit on a display screen is called a ______.',
        options: ['Byte', 'Line', 'Resolution', 'Pixel'],
        correct: 3,
        origin: 'الفصل 1 (معمارية نظام الرسوميات) · سلايد 29 — تعريف الـ Pixel',
        whyPoints: [
          'أصغر وحدة عنصر صورة قابلة للعنونة على الشاشة هي البكسل (**`Pixel`** = Picture Element).'
        ]
      },
      {
        num: 'Q1.16',
        section: 'Q1: Choose the correct answer (20 Marks)',
        type: 'mcq',
        q: 'The visible spectrum ranges approximately from ______.',
        options: ['100–200 nm', '350–780 nm', '200–400 nm', '450–900 nm'],
        correct: 1,
        origin: 'الفصل 1 (الضوء والطيف الكهرومغناطيسي) · سلايد 44 — مدى الطيف المرئي',
        whyPoints: [
          'المدى المعتمد في المحاضرة للطيف المرئي للعين البشرية هو **`350–780 nm`** (من البنفسجي للأحمر).'
        ]
      },
      {
        num: 'Q1.17',
        section: 'Q1: Choose the correct answer (20 Marks)',
        type: 'mcq',
        q: 'Rotation with negative angles is called ______ rotation.',
        options: ['Clockwise', 'Radial', 'Counterclockwise', 'Polar'],
        correct: 0,
        origin: 'الفصل 4 (التحويلات ثنائية الأبعاد — الجزء 1) · إشارة زاوية الدوران',
        whyPoints: [
          'الزاوية الموجبة (`+θ`) تعني دوران عكس عقارب الساعة (`Counterclockwise`)، بينما الزاوية السالبة (`-θ`) تعني دوران مع عقارب الساعة (**`Clockwise`**).'
        ]
      },
      {
        num: 'Q1.18',
        section: 'Q1: Choose the correct answer (20 Marks)',
        type: 'mcq',
        q: 'A point (2, 3) is translated by T(-5, 4), the new point is ______.',
        options: ['(7, 7)', '(-3, 7)', '(-6, 8)', '(3, -1)'],
        correct: 1,
        origin: 'الفصل 4 (التحويلات ثنائية الأبعاد — الجزء 1) · معادلات الإزاحة 2D',
        whyPoints: [
          'نجمع مركبات الإزاحة مباشرة: `x\' = 2 + (-5) = -3` و `y\' = 3 + 4 = 7`.',
          'إذن النقطة الجديدة هي **`(-3, 7)`**.'
        ]
      },
      {
        num: 'Q1.19',
        section: 'Q1: Choose the correct answer (20 Marks)',
        type: 'mcq',
        q: 'Scaling by (2, 4) about the origin maps (3, 3) to ______.',
        options: ['(3, 3)', '(12, 6)', '(6, 12)', '(6, 6)'],
        correct: 2,
        origin: 'الفصل 4 (التحويلات ثنائية الأبعاد — الجزء 2) · التكبير غير المنتظم Non-Uniform Scaling',
        whyPoints: [
          'قانون التكبير حول نقطة الأصل: `x\' = s_x · x` و `y\' = s_y · y`.',
          'بالتعويض: `x\' = 2 × 3 = 6` و `y\' = 4 × 3 = 12` -> النقطة **`(6, 12)`**.'
        ]
      },
      {
        num: 'Q1.20',
        section: 'Q1: Choose the correct answer (20 Marks)',
        type: 'mcq',
        q: 'Uniform scaling by factor 3 about the origin maps (2, -1) to ______.',
        options: ['(6, -1)', '(-6, 3)', '(2, -3)', '(6, -3)'],
        correct: 3,
        origin: 'الفصل 4 (التحويلات ثنائية الأبعاد — الجزء 2) · التكبير المنتظم Uniform Scaling',
        whyPoints: [
          'التكبير المنتظم (`Uniform scaling`) معناه `s_x = s_y = 3`.',
          'بالتعويض: `x\' = 3 × 2 = 6` و `y\' = 3 × (-1) = -3` -> النقطة **`(6, -3)`**.'
        ]
      },

      /* ======================================================================
         Q2: Complete the following statement [10 Marks] (1–10)
         ====================================================================== */
      {
        num: 'Q2.1',
        section: 'Q2: Complete the statement (10 Marks)',
        type: 'essay',
        q: 'The simplest basic elements in computer graphics, such as points, lines, polygons, and triangles, from which all more complex shapes are built, are known as ______.',
        promptAr: 'أكمل: أبسط العناصر الأساسية التي تُبنى منها كل الأشكال المعقدة في الرسوميات تُسمّى ...',
        modelAnswerEn: ['Output primitives (or Geometric primitives / Primitives)'],
        origin: 'الفصل 2 (سلايد 7 و 12) + الفصل 3 (سلايد 1) — تعريف Output Primitives',
        whyPoints: [
          'أوليات الإخراج (**`Output primitives`**) هي الهياكل الهندسية الأساسية (نقط، خطوط، مضلعات، مثلثات) اللي بنبني بيها أي مشهد معقد على الشاشة.'
        ]
      },
      {
        num: 'Q2.2',
        section: 'Q2: Complete the statement (10 Marks)',
        type: 'essay',
        q: 'The order of composite transformations is important because matrix multiplication is not ______.',
        promptAr: 'أكمل: ترتيب التحويلات المركبة مهم لأن ضرب المصفوفات ليس ...',
        modelAnswerEn: ['Commutative (i.e., A · B ≠ B · A in general)'],
        origin: 'الفصل 4 (التحويلات المركبة — الجزء 2) — خاصية عدم الإبدال في ضرب المصفوفات',
        whyPoints: [
          'ضرب المصفوفات غير إبدالي (**`Not commutative`**)، يعني `T · R ≠ R · T`؛ عشان كده تدوير ثم إزاحة بيطلع نتيجة مختلفة تماماً عن إزاحة ثم تدوير.'
        ]
      },
      {
        num: 'Q2.3',
        section: 'Q2: Complete the statement (10 Marks)',
        type: 'essay',
        q: '______ play a special role in computer graphics because we can display them rapidly and use them to approximate arbitrary surfaces.',
        promptAr: 'أكمل: ... تلعب دوراً خاصاً في الرسوميات لأننا نعرضها بسرعة ونستخدمها لتقريب الأسطح المنحنية.',
        modelAnswerEn: ['Polygons'],
        origin: 'الفصل 2 (المضلعات) · سلايد 16 بالنص الحرفي',
        whyPoints: [
          'المضلعات (**`Polygons`**) هي الجملة الحرفية في سلايد 16 بالفصل الثاني: سريعة العرض على الهاردوير وتقدر تقرّب أي سطح منحني.'
        ]
      },
      {
        num: 'Q2.4',
        section: 'Q2: Complete the statement (10 Marks)',
        type: 'essay',
        q: 'To rotate a point around an arbitrary pivot (not the origin), you must first ______ the point, then rotate, then ______ back.',
        promptAr: 'أكمل خطوات الدوران حول نقطة ارتكاز اختيارية (Pivot Point) غير نقطة الأصل.',
        modelAnswerEn: ['First: translate (to the origin) · Second: translate (back to the pivot position)'],
        origin: 'الفصل 4 (التحويلات المركبة — الجزء 2) — الدوران حول نقطة ارتكاز Pivot-Point Rotation',
        whyPoints: [
          'المعادلة المركبة هي `M = T(x_r, y_r) · R(θ) · T(-x_r, -y_r)`: أولاً نعمل إزاحة (`translate`) لنقطة الأصل، ثم ندور بزاوية `θ`، ثم نعمل إزاحة (`translate`) راجعة لنفس مكان الـ Pivot.'
        ]
      },
      {
        num: 'Q2.5',
        section: 'Q2: Complete the statement (10 Marks)',
        type: 'essay',
        q: 'In scan conversion, the main memory area that stores pixel color values before being sent to the screen is called the ______.',
        promptAr: 'أكمل: منطقة الذاكرة التي تخزّن قيم ألوان البكسلات قبل إرسالها للشاشة تُسمّى ...',
        modelAnswerEn: ['Frame buffer (or Refresh buffer)'],
        origin: 'الفصل 1 (معمارية نظام الرسوميات) · سلايد 28–29 — تعريف الـ Frame Buffer',
        whyPoints: [
          'مخزن الإطار (**`Frame buffer`**) هو الجزء المخصص في الذاكرة لتخزين مصفوفة قيم وألوان البكسلات قبل عرضها على الشاشة.'
        ]
      },
      {
        num: 'Q2.6',
        section: 'Q2: Complete the statement (10 Marks)',
        type: 'essay',
        q: 'A translation can be represented as a matrix multiplication in 2D only by using ______ coordinates.',
        promptAr: 'أكمل: يمكن تمثيل الإزاحة كضرب مصفوفات في البعد الثنائي فقط باستخدام إحداثيات ...',
        modelAnswerEn: ['Homogeneous (Homogeneous coordinates)'],
        origin: 'الفصل 4 (التحويلات ثنائية الأبعاد — الجزء 1) — الإحداثيات المتجانسة',
        whyPoints: [
          'في الإحداثيات العادية `(x, y)` الإزاحة عبارة عن جمع متجهات (`P\' = P + T`)، وعشان نحولها لضرب مصفوفات لازم نستخدم الإحداثيات المتجانسة (**`Homogeneous coordinates`**) `(x, y, 1)` ومصفوفة `3×3`.'
        ]
      },
      {
        num: 'Q2.7',
        section: 'Q2: Complete the statement (10 Marks)',
        type: 'essay',
        q: 'Translation is a ______ that moves objects without deformation.',
        promptAr: 'أكمل: الإزاحة هي ... تحرّك الأجسام بدون تشويه.',
        modelAnswerEn: ['Rigid-body transformation'],
        origin: 'الفصل 4 (التحويلات ثنائية الأبعاد — الجزء 1) · سلايد تعريف Translation',
        whyPoints: [
          'الإزاحة هي تحويل جسم صلب (**`Rigid-body transformation`**) لأنها تنقل كل نقطة بنفس الإزاحة بدون أي تغيير في الشكل أو الحجم أو الزوايا.'
        ]
      },
      {
        num: 'Q2.8',
        section: 'Q2: Complete the statement (10 Marks)',
        type: 'essay',
        q: 'Rotating an object by θ and then by -θ yields the ______ matrix.',
        promptAr: 'أكمل: تدوير جسم بزاوية θ ثم بزاوية -θ ينتج مصفوفة ...',
        modelAnswerEn: ['Identity (Identity matrix I)'],
        origin: 'الفصل 4 (التحويلات المركبة — الجزء 2) — معكوس الدوران Inverse Rotation',
        whyPoints: [
          'لأن الدورات المتتالية جمعية (`R(-θ) · R(θ) = R(θ - θ) = R(0)`), و `R(0)` هي مصفوفة الوحدة (**`Identity matrix`**) `I` اللي بترجّع الجسم لمكانه الأصلي بالظبط.'
        ]
      },
      {
        num: 'Q2.9',
        section: 'Q2: Complete the statement (10 Marks)',
        type: 'essay',
        q: 'A ______ is a geometric primitive defined by two endpoints with no thickness.',
        promptAr: 'أكمل: ... هو عنصر هندسي أولي يُعرّف بنقطتي نهاية بدون سُمك.',
        modelAnswerEn: ['Line segment (or Line)'],
        origin: 'الفصل 2 (سلايد 14) + الفصل 3 (سلايد 5) — تعريف القطعة المستقيمة',
        whyPoints: [
          'القطعة المستقيمة (**`Line segment`**) هي جزء محدود بين نقطتي نهاية (`two endpoints / vertices`) وبدون سُمك هندسي.'
        ]
      },
      {
        num: 'Q2.10',
        section: 'Q2: Complete the statement (10 Marks)',
        type: 'essay',
        q: 'Properties that describe how an object should be rendered are called ______.',
        promptAr: 'أكمل: الخصائص التي تصف كيفية عرض/تصيير الجسم تُسمّى ...',
        modelAnswerEn: ['Attributes'],
        origin: 'الفصل 2 (الخصائص والدوال) · سلايد 7 و 30 بالنص الحرفي',
        whyPoints: [
          'البدائيات (`Primitives`) بتحدد **ماذا** يُرسم (`WHAT`)، أما الخصائص (**`Attributes`**) فبتحدد **كيف** يُرسم (`HOW`: اللون، السُمك، نمط التعبئة).'
        ]
      },

      /* ======================================================================
         Q3: Answer the following questions [15 Marks] (2 Full Algorithm Problems)
         ====================================================================== */
      {
        num: 'Q3.1',
        section: 'Q3: Algorithm Problems (15 Marks)',
        type: 'essay',
        notIncluded: true,
        notIncludedReason: 'القطع الناقص (Ellipse) مش معانا في المنهج',
        q: 'Given input ellipse parameters r_x = 8 and r_y = 6, using the Midpoint Ellipse Algorithm, determine the pixel coordinates along the ellipse path in the first quadrant. [7 Marks]',
        promptAr: 'استخدم خوارزمية Midpoint Ellipse لحساب جميع بكسلات الربع الأول للقطع الناقص الذي أنصاف أقطاره rx = 8 و ry = 6.',
        modelAnswerEn: [
          'Constants: r_x = 8, r_y = 6 -> r_x² = 64, r_y² = 36, 2r_x² = 128, 2r_y² = 72.',
          'Start Point: (x_0, y_0) = (0, 6). Initial Region 1 parameter: p1_0 = r_y² - r_x²·r_y + 0.25·r_x² = 36 - 384 + 16 = -332.',
          'Region 1 loop (while 2r_y²·x < 2r_x²·y): generates (1,6), (2,6), (3,6), (4,5), (5,5), (6,4), (7,3).',
          'At (7,3): 2r_y²·x = 504 >= 2r_x²·y = 384 -> Switch to Region 2!',
          'Initial Region 2 parameter at (7,3): p2_0 = 36(7.5)² + 64(2)² - 2304 = 2025 + 256 - 2304 = -23.',
          'Region 2 loop (until y = 0): generates (8,2), (8,1), (8,0).',
          'Complete 1st-Quadrant Pixels: (0,6), (1,6), (2,6), (3,6), (4,5), (5,5), (6,4), (7,3), (8,2), (8,1), (8,0).'
        ],
        modelAnswerTable: {
          headers: ['Region', 'k', 'p_k', 'Next (x, y)', '2r_y²·x', '2r_x²·y'],
          rows: [
            ['Start', '-', '-', '(0, 6)', '0', '768'],
            ['R1', '0', '-332 < 0', '(1, 6)', '72', '768'],
            ['R1', '1', '-224 < 0', '(2, 6)', '144', '768'],
            ['R1', '2', '-44 < 0', '(3, 6)', '216', '768'],
            ['R1', '3', '+208 >= 0', '(4, 5)', '288', '640'],
            ['R1', '4', '-108 < 0', '(5, 5)', '360', '640'],
            ['R1', '5', '+288 >= 0', '(6, 4)', '432', '512'],
            ['R1', '6', '+244 >= 0', '(7, 3) [Switch]', '504', '384'],
            ['R2', '0', '-23 < 0', '(8, 2)', '576', '256'],
            ['R2', '1', '+361 >= 0', '(8, 1)', '576', '128'],
            ['R2', '2', '+297 >= 0', '(8, 0) [Stop]', '576', '0']
          ]
        },
        origin: 'الفصل 3 (الجزء 3 — القطع الناقص) · سلايدات 24–29 — المثال الرسمي للمحاضرة بالنص',
        whyPoints: [
          'في **المنطقة الأولى (`Region 1`)**: نمشي بخطوة `x + 1`؛ لو `p1_k < 0` تفضل `y` ثابتة ونضيف `2r_y²·x_{k+1} + r_y²`، ولو `p1_k >= 0` ننقص `y` بمقدار `1` ونضيف `2r_y²·x_{k+1} - 2r_x²·y_{k+1} + r_y²`.',
          'نوقف `Region 1` أول ما يصبح `2r_y²·x >= 2r_x²·y` وده حصل عند `(7, 3)` حيث `504 >= 384`.',
          'في **المنطقة الثانية (`Region 2`)**: نحسب `p2_0 = -23` عند `(7, 3)` ونمشي بخطوة `y - 1`؛ لو `p2_k > 0` تفضل `x` ثابتة ونطرح `2r_x²·y_{k+1}` ونضيف `r_x²`، ولو `p2_k <= 0` نزوّد `x` بمقدار `1` ونضيف `2r_y²·x_{k+1} - 2r_x²·y_{k+1} + r_x²`.'
        ]
      },
      {
        num: 'Q3.2',
        section: 'Q3: Algorithm Problems (15 Marks)',
        type: 'essay',
        q: 'Use Bresenham\'s line algorithm to rasterize the line from P_1(2, 3) to P_2(10, 6). (a) Calculate Δx, Δy and initial decision parameter p_0 [3 Marks]. (b) Generate all pixel positions for the line [4 Marks]. (c) Plot the pixels [1 Mark].',
        promptAr: 'ارسم الخط من (2, 3) إلى (10, 6) بخوارزمية Bresenham: احسب Δx و Δy و p0، ثم استخرج جميع البكسلات ومثّلها.',
        modelAnswerEn: [
          '(a) Δx = 10 - 2 = 8, Δy = 6 - 3 = 3 -> slope m = 3/8 = 0.375 (0 < m < 1).',
          '    Initial parameter: p_0 = 2Δy - Δx = 2(3) - 8 = -2.',
          '    Update constants: 2Δy = +6 (when p_k < 0), and 2Δy - 2Δx = 6 - 16 = -10 (when p_k >= 0).',
          '(b) Pixel sequence (9 pixels): (2,3), (3,3), (4,4), (5,4), (6,5), (7,5), (8,5), (9,6), (10,6).',
          '(c) Plot each integer point on an X-Y pixel grid from x = 2..10 and y = 3..6 showing the gentle stair-step climb.'
        ],
        modelAnswerTable: {
          headers: ['k', 'p_k', 'Condition', 'Next Pixel (x, y)', 'p_{k+1}'],
          rows: [
            ['Start', '-', '-', '(2, 3)', '-'],
            ['0', '-2', 'p_0 < 0 -> y stays', '(3, 3)', '-2 + 6 = +4'],
            ['1', '+4', 'p_1 >= 0 -> y + 1', '(4, 4)', '4 - 10 = -6'],
            ['2', '-6', 'p_2 < 0 -> y stays', '(5, 4)', '-6 + 6 = 0'],
            ['3', '0', 'p_3 >= 0 -> y + 1', '(6, 5)', '0 - 10 = -10'],
            ['4', '-10', 'p_4 < 0 -> y stays', '(7, 5)', '-10 + 6 = -4'],
            ['5', '-4', 'p_5 < 0 -> y stays', '(8, 5)', '-4 + 6 = +2'],
            ['6', '+2', 'p_6 >= 0 -> y + 1', '(9, 6)', '2 - 10 = -8'],
            ['7', '-8', 'p_7 < 0 -> y stays', '(10, 6)', 'Done']
          ]
        },
        origin: 'الفصل 3 (الجزء 1 — الخط المستقيم) · سلايدات 24–29 — خوارزمية Bresenham للميل 0 < m < 1',
        whyPoints: [
          'أول خطوة: نتحقق من الميل `m = 3/8 = 0.375`، بما إنه بين `0` و `1` فبنستخدم الحالة القياسية: `x` تزيد `1` في كل خطوة وعدد الخطوات يساوي `Δx = 8`.',
          'خد بالك عند `k = 3`: قيمة `p_3 = 0`، والشرط هو **`p_k >= 0`** (أكبر من أو يساوي صفر!)، عشان كده بنزود `y` وتبقى النقطة `(6, 5)` مش `(6, 4)`!',
          'للتحقق السريع: آخر نقطة طلعت `(10, 6)` بالظبط زي `P_2`، وده يضمن إن جدولك صح 100%.'
        ]
      },

      /* ======================================================================
         Q4: Answer the following questions [15 Marks] (3 Transformation Problems)
         ====================================================================== */
      {
        num: 'Q4.1',
        section: 'Q4: 2D Transformations Problems (15 Marks)',
        type: 'essay',
        q: 'Proof That Successive Rotations are Additive. [3 points]',
        promptAr: 'أثبت رياضياً أن عمليتي دوران متتاليتين بزاويتين θ1 و θ2 تكافئان دوراناً واحداً بزاوية (θ1 + θ2).',
        modelAnswerEn: [
          'Let R(θ_1) and R(θ_2) be two 2D homogeneous rotation matrices:',
          'R(θ_2) · R(θ_1) = [[cos θ_2, -sin θ_2, 0], [sin θ_2, cos θ_2, 0], [0, 0, 1]] · [[cos θ_1, -sin θ_1, 0], [sin θ_1, cos θ_1, 0], [0, 0, 1]].',
          'Row 1, Col 1: cos θ_2·cos θ_1 - sin θ_2·sin θ_1 = cos(θ_1 + θ_2).',
          'Row 1, Col 2: -(cos θ_2·sin θ_1 + sin θ_2·cos θ_1) = -sin(θ_1 + θ_2).',
          'Row 2, Col 1: sin θ_2·cos θ_1 + cos θ_2·sin θ_1 = sin(θ_1 + θ_2).',
          'Row 2, Col 2: -sin θ_2·sin θ_1 + cos θ_2·cos θ_1 = cos(θ_1 + θ_2).',
          'Therefore: R(θ_2) · R(θ_1) = R(θ_1 + θ_2) -> Successive rotations are additive (Q.E.D.).'
        ],
        origin: 'الفصل 4 (التحويلات المركبة — الجزء 2) — إثبات جمعية الدورات المتتالية',
        whyPoints: [
          'الفكرة كلها ضرب مصفوفتي الدوران `R(θ_2) · R(θ_1)` ثم استخدام متطابقتي حساب المثلثات: `cos(A+B) = cosA cosB - sinA sinB` و `sin(A+B) = sinA cosB + cosA sinB`.',
          'الناتج يطلع مصفوفة دوران واحدة بالظبط بزاوية `θ_1 + θ_2`.'
        ]
      },
      {
        num: 'Q4.2',
        section: 'Q4: 2D Transformations Problems (15 Marks)',
        type: 'essay',
        q: 'Derive the rotation matrix and calculate the new coordinates of a point (2, 3) after a rotation of 45° about the origin in the clockwise direction. [5 points]',
        promptAr: 'استنتج مصفوفة الدوران ثم احسب الإحداثيات الجديدة للنقطة (2, 3) بعد دوران 45° حول نقطة الأصل في اتجاه عقارب الساعة.',
        modelAnswerEn: [
          '1) Polar Derivation (CCW by θ): Let x = r cos φ, y = r sin φ.',
          '   After rotating by θ: x\' = r cos(φ + θ) = x cos θ - y sin θ, and y\' = r sin(φ + θ) = x sin θ + y cos θ.',
          '2) Clockwise rotation by 45° means θ = -45° (cos(-45°) = √2/2 ≈ 0.7071, sin(-45°) = -√2/2 ≈ -0.7071).',
          '   Clockwise Matrix R(-45°) = [[cos 45°, sin 45°, 0], [-sin 45°, cos 45°, 0], [0, 0, 1]] = [[0.7071, 0.7071, 0], [-0.7071, 0.7071, 0], [0, 0, 1]].',
          '3) Apply to P(2, 3):',
          '   x\' = 2(0.7071) + 3(0.7071) = 5 × (√2 / 2) ≈ 3.5355.',
          '   y\' = -2(0.7071) + 3(0.7071) = 1 × (√2 / 2) ≈ 0.7071.',
          '   Final New Coordinates: P\' = (3.5355, 0.7071) [exact: (5√2/2, √2/2)].'
        ],
        origin: 'الفصل 4 (التحويلات ثنائية الأبعاد — الجزء 1) · اشتقاق مصفوفة الدوران بالإحداثيات القطبية',
        whyPoints: [
          'انتبه لفخ مهم جداً في السؤال: قال **`clockwise direction`** (مع عقارب الساعة)، يعني الزاوية **`θ = -45°`** مش `+45°`!',
          'لما تعوض `sin(-45°) = -sin 45°` بتتبدّل إشارة `sin` في المصفوفة، فالمعادلة تبقى `x\' = x cos 45° + y sin 45°` و `y\' = -x sin 45° + y cos 45°`.',
          'للتحقق: طول المتجه قبل الدوران `√(2² + 3²) = √13 ≈ 3.6055` وبعد الدوران `√(3.5355² + 0.7071²) = √(12.5 + 0.5) = √13` (متطابق 100%!).'
        ]
      },
      {
        num: 'Q4.3',
        section: 'Q4: 2D Transformations Problems (15 Marks)',
        type: 'essay',
        q: 'Reflect the triangle with vertices A(1, 1), B(3, 1), C(2, 4) about an arbitrary line whose equation is y = x + 1? Note: You should first write down your steps before the solution. [7 points]',
        promptAr: 'اعكس المثلث A(1,1), B(3,1), C(2,4) حول المستقيم y = x + 1 مع كتابة الخطوات الخمس أولاً قبل الحل.',
        modelAnswerEn: [
          'Line parameters: y = m·x + b = 1·x + 1 -> slope m = 1 => θ = arctan(1) = 45°, y-intercept b = 1.',
          '5 Required Steps: (1) Translate by (0, -1) so the line passes through origin; (2) Rotate CW by -45° to align line with x-axis; (3) Reflect about x-axis; (4) Rotate CCW back by +45°; (5) Translate back by (0, +1).',
          'Composite Matrix: M = T(0, 1) · R(45°) · Ref_x · R(-45°) · T(0, -1).',
          'Note that R(45°) · Ref_x · R(-45°) = [[0, 1, 0], [1, 0, 0], [0, 0, 1]] (standard reflection about y = x).',
          'Multiply with translations: M = [[1, 0, 0], [0, 1, 1], [0, 0, 1]] · [[0, 1, 0], [1, 0, 0], [0, 0, 1]] · [[1, 0, 0], [0, 1, -1], [0, 0, 1]] = [[0, 1, -1], [1, 0, 1], [0, 0, 1]].',
          'Resulting Equations: x\' = y - 1, y\' = x + 1.',
          'Reflected Vertices: A\'(0, 2), B\'(0, 4), C\'(3, 3).'
        ],
        modelAnswerTable: {
          headers: ['Vertex', 'Original (x, y)', 'x\' = y - 1', 'y\' = x + 1', 'Reflected (x\', y\')'],
          rows: [
            ['A', '(1, 1)', '1 - 1 = 0', '1 + 1 = 2', 'A\'(0, 2)'],
            ['B', '(3, 1)', '1 - 1 = 0', '3 + 1 = 4', 'B\'(0, 4)'],
            ['C', '(2, 4)', '4 - 1 = 3', '2 + 1 = 3', 'C\'(3, 3)']
          ]
        },
        origin: 'الفصل 4 (الأمثلة الرقمية — المحاضرة 8) · الحالة الثالثة للانعكاس حول مستقيم عام y = mx + b',
        whyPoints: [
          'السؤال نبّه صراحةً: `Note: You should first write down your steps before the solution` — فلازم تكتب الـ 5 خطوات بوضوح قبل ما تضرب المصفوفات عشان تاخد الدرجة كاملة!',
          'بما إن الميل `m = 1` فالزاوية `45°`، وضرب `R(45°) · Ref_x · R(-45°)` بيدي مصفوفة الانعكاس حول `y = x` مباشرة `[[0, 1, 0], [1, 0, 0], [0, 0, 1]]`.',
          'للتحقق السريع لأي نقطة: منتصف المسافة بين `C(2, 4)` و `C\'(3, 3)` هو `(2.5, 3.5)` وفعلاً بيحقق `y = x + 1` (`3.5 = 2.5 + 1`)!'
        ]
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
