/* Computer Graphics (CS222) — Official Past Midterm Exams Dataset (7 Exams, 133 Questions) */
(function (root) {
  'use strict';

  root.CG_PAST_EXAMS = root.CG_PAST_EXAMS || {};

  /* =========================================================================
   * 0. MIDTERM NOV 18, 2026 (AY 2026-2027) — AI & DATA SCIENCES PROGRAM
   *    12 MCQ (6 Marks) + Q2 Bresenham Line (4 Marks) + Q3 Circle r=10 (5 Marks) = 14 Questions (15 Marks)
   * ========================================================================= */
  root.CG_PAST_EXAMS['mid-2026-ai'] = {
    id: 'mid-2026-ai',
    kind: 'midterm',
    year: '2026',
    badgeCode: 'CS222 · MID NOV 2026 (AI & DS)',
    shortTab: 'ميدتيرم نوفمبر 2026 (AI)',
    shortTitle: 'ميدتيرم نوفمبر 2026 (2026–2027) — الذكاء الاصطناعي وعلوم البيانات',
    kicker: 'الفرقة الثانية (AI & Data Sciences) · 18 نوفمبر 2026 · 15 درجة',
    title: 'امتحان منتصف الفصل — نوفمبر 2026 (ذكاء اصطناعي وعلوم بيانات)',
    metaLabel: '14 سؤالاً · 12 اختياري (6 درجات) + مسألة خط Bresenham (4 درجات) + مسألة دائرة r = 10 (5 درجات) · 15 درجة',
    duration: 'ساعة واحدة (60 دقيقة)',
    questions: [
      {
        num: 1,
        section: 'Q(I): Choose the correct answer (12×0.5 = 6 Marks)',
        type: 'mcq',
        q: 'The applications of computer graphics are many and varied; we can, however, divide them into .................. major areas.',
        options: ['Three', 'Four', 'Five', 'Six'],
        correct: 1,
        origin: 'الفصل 1 · سلايد 4–5 — مجالات تطبيقات الرسوم بالحاسوب الأربعة',
        whyPoints: [
          'تنقسم تطبيقات الرسوم بالحاسوب في المنهج إلى **أربعة (`Four`)** مجالات رئيسية: `Display of information`، `Design`، `Simulation and animation`، و `User interfaces`.'
        ]
      },
      {
        num: 2,
        section: 'Q(I): Choose the correct answer (12×0.5 = 6 Marks)',
        type: 'mcq',
        q: 'The field of .................... provides graphical tools that help researchers to interpret the vast quantity of data that they generate.',
        options: ['Medicine', 'Biology', 'Scientific Visualization', 'Design'],
        correct: 2,
        origin: 'الفصل 1 · سلايد 6 — التصور العلمي للبيانات (Scientific Visualization)',
        whyPoints: [
          'مجال التصور العلمي (**`Scientific Visualization`**) هو الذي يوفر الأدوات الرسومية التي تساعد الباحثين على تفسير وتحليل الكميات الضخمة من البيانات.'
        ]
      },
      {
        num: 3,
        section: 'Q(I): Choose the correct answer (12×0.5 = 6 Marks)',
        type: 'mcq',
        q: 'Based on Computer Graphics, and starting with a set of specifications, engineers and architects seek a ...................... solution that satisfies the specifications.',
        options: ['Cost-effective', 'Noisy', 'New', 'Modern'],
        correct: 0,
        origin: 'الفصل 1 · سلايد 7 — التصميم الهندسي (CAD / Design)',
        whyPoints: [
          'في مجال التصميم (`Design`) يبدأ المهندسون والمعماريون بمجموعة من المواصفات للوصول إلى حل **فعّال من حيث التكلفة (`Cost-effective`)** يحقق تلك المواصفات.'
        ]
      },
      {
        num: 4,
        section: 'Q(I): Choose the correct answer (12×0.5 = 6 Marks)',
        type: 'mcq',
        q: 'If there is no light source, the objects would be ............, and there would be nothing visible in our image.',
        options: ['Bright', 'Dark', 'Gray', 'Red'],
        correct: 1,
        origin: 'الفصل 1 · سلايد 39 — تكوين الصورة ومصادر الإضاءة',
        whyPoints: [
          'بدون مصدر إضاءة (`Light source`) تصبح الأجسام **مظلمة (`Dark`)** تماماً ولا يظهر أي شيء مرئي في الصورة.'
        ]
      },
      {
        num: 5,
        section: 'Q(I): Choose the correct answer (12×0.5 = 6 Marks)',
        type: 'mcq',
        q: '.................., which has wavelengths in the range of 350 to 780 nanometers (nm).',
        options: ['Gamma ray', 'Radio wave', 'The visible spectrum', 'X-Ray'],
        correct: 2,
        origin: 'الفصل 1 · سلايد 42–43 — الطيف المرئي (The Visible Spectrum)',
        whyPoints: [
          'الطيف المرئي (**`The visible spectrum`**) الذي تراه العين البشرية يمتد أطواله الموجية من **`350` إلى `780` نانومتر (`nm`)**.'
        ]
      },
      {
        num: 6,
        section: 'Q(I): Choose the correct answer (12×0.5 = 6 Marks)',
        type: 'mcq',
        q: 'The interface between an application program and a graphics system can specified through a set of functions that resides in a graphics library. These specifications are called the ...........................',
        options: ['GUI', 'CAD', 'API', 'VSLI'],
        correct: 2,
        origin: 'الفصل 1 · سلايد 53 — واجهة برمجة التطبيقات الرسومية (API)',
        whyPoints: [
          'الواجهة البرمجية بين التطبيق ونظام الرسوميات عبر مجموعة دوال في مكتبة رسومية تُسمى **`API` (`Application Programmer\'s Interface`)**.'
        ]
      },
      {
        num: 7,
        section: 'Q(I): Choose the correct answer (12×0.5 = 6 Marks)',
        type: 'mcq',
        q: 'The graphic functions divided into .................... major groups.',
        options: ['Four', 'Five', 'Six', 'Seven'],
        correct: 3,
        origin: 'الفصل 2 · سلايد 4–5 — مجموعات الدوال الرسومية السبع',
        whyPoints: [
          'تنقسم دوال الـ `API` الرسومية إلى **سبع (`Seven`)** مجموعات رئيسية: `Primitive, Attribute, Viewing, Transformation, Input, Control, Query`.'
        ]
      },
      {
        num: 8,
        section: 'Q(I): Choose the correct answer (12×0.5 = 6 Marks)',
        type: 'mcq',
        q: 'The .......... functions define the low-level objects, or atomic entities that our system can display.',
        options: ['Primitive', 'Viewing', 'Transformation', 'Attribute'],
        correct: 0,
        origin: 'الفصل 2 · سلايد 6 — دوال البدائيات (Primitive Functions)',
        whyPoints: [
          'دوال البدائيات (**`Primitive`**) تُعرّف الكيانات الذرية منخفضة المستوى (مثل النقاط والخطوط والمضلعات) — أي تحدد «ماذا» سيُعرض.'
        ]
      },
      {
        num: 9,
        section: 'Q(I): Choose the correct answer (12×0.5 = 6 Marks)',
        type: 'mcq',
        q: '................ functions allow us to perform operations ranging from choosing the color with which we display a line segment, to picking a pattern with which to fill the inside of a polygon, to selecting a typeface for the titles on a graph.',
        options: ['Primitive', 'Transformation', 'Attribute', 'Viewing'],
        correct: 2,
        origin: 'الفصل 2 · سلايد 7 — دوال الخصائص (Attribute Functions)',
        whyPoints: [
          'دوال الخصائص (**`Attribute`**) تحدد «كيف» يُعرض الكائن: اختيار اللون، نمط تعبئة المضلع، ونوع الخط للعناوين.'
        ]
      },
      {
        num: 10,
        section: 'Q(I): Choose the correct answer (12×0.5 = 6 Marks)',
        type: 'mcq',
        q: 'One of the characteristics of a good API is that it provides the user with a set of .............. functions that allows her to carry out rotation, translation, and scaling.',
        options: ['Control', 'Attribute', 'Transformation', 'Viewing'],
        correct: 2,
        origin: 'الفصل 2 · سلايد 10 — دوال التحويلات (Transformation Functions)',
        whyPoints: [
          'تنفيذ الدوران (`Rotation`) والإزاحة (`Translation`) والتحجيم (`Scaling`) هو اختصاص دوال التحويلات (**`Transformation`**).'
        ]
      },
      {
        num: 11,
        section: 'Q(I): Choose the correct answer (12×0.5 = 6 Marks)',
        type: 'mcq',
        q: 'The ............. functions enable us to communicate with the window system, to initialize our programs, and to deal with any errors that take place during the execution of our programs.',
        options: ['Control', 'Attribute', 'Transformation', 'Viewing'],
        correct: 0,
        origin: 'الفصل 2 · سلايد 12 — دوال التحكم (Control Functions)',
        whyPoints: [
          'دوال التحكم (**`Control`**) هي المسؤولة عن التواصل مع نظام النوافذ، تهيئة البرنامج (`Initialization`)، ومعالجة أخطاء التشغيل.'
        ]
      },
      {
        num: 12,
        section: 'Q(I): Choose the correct answer (12×0.5 = 6 Marks)',
        type: 'mcq',
        q: 'A ...................... can displayed as a single pixel or a small group of pixels.',
        options: ['Point', 'Circle', 'Straight Line', 'Polygon'],
        correct: 0,
        origin: 'الفصل 2 · سلايد 15 — تمثيل النقطة (Point Primitive)',
        whyPoints: [
          'النقطة (**`Point`**) هي أبسط بدائية رسومية ويمكن عرضها كبكسل واحد (`single pixel`) أو مجموعة صغيرة من البكسلات.'
        ]
      },
      {
        num: 13,
        section: 'Q2: Written Problem (4 Marks)',
        type: 'essay',
        q: 'Q2: Digitize the line with endpoints (20, 10) and (30, 18) and draw the digited points. (4 Marks)',
        promptAr: 'احسب جميع البكسلات المرقمنة للخط المستقيم الواصل بين النقطتين (20, 10) و (30, 18) باستخدام خوارزمية بريزنهام للخط، ثم ارسم النقاط على الشبكة.',
        modelAnswerEn: [
          'Given endpoints: (x_0, y_0) = (20, 10) and (x_end, y_end) = (30, 18).',
          'Step 1 — Deltas & Slope: Δx = 30 - 20 = 10, Δy = 18 - 10 = 8  =>  slope m = 8/10 = 0.8 (0 < m < 1).',
          'Step 2 — Constants: 2Δy = 16,  2Δy - 2Δx = 16 - 20 = -4.',
          'Step 3 — Initial decision parameter: p_0 = 2Δy - Δx = 16 - 10 = 6. Plot starting pixel (20, 10).',
          'k = 0: p_0 = 6 >= 0  =>  Plot (21, 11),  p_1 = 6 + (-4) = 2.',
          'k = 1: p_1 = 2 >= 0  =>  Plot (22, 12),  p_2 = 2 + (-4) = -2.',
          'k = 2: p_2 = -2 < 0  =>  Plot (23, 12),  p_3 = -2 + 16 = 14.',
          'k = 3: p_3 = 14 >= 0 =>  Plot (24, 13),  p_4 = 14 + (-4) = 10.',
          'k = 4: p_4 = 10 >= 0 =>  Plot (25, 14),  p_5 = 10 + (-4) = 6.',
          'k = 5: p_5 = 6 >= 0  =>  Plot (26, 15),  p_6 = 6 + (-4) = 2.',
          'k = 6: p_6 = 2 >= 0  =>  Plot (27, 16),  p_7 = 2 + (-4) = -2.',
          'k = 7: p_7 = -2 < 0  =>  Plot (28, 16),  p_8 = -2 + 16 = 14.',
          'k = 8: p_8 = 14 >= 0 =>  Plot (29, 17),  p_9 = 14 + (-4) = 10.',
          'k = 9: p_9 = 10 >= 0 =>  Plot (30, 18) — Endpoint reached!',
          'All 11 digitized pixels: (20,10), (21,11), (22,12), (23,12), (24,13), (25,14), (26,15), (27,16), (28,16), (29,17), (30,18).'
        ],
        modelAnswerTable: {
          headers: ['k', 'p_k', 'Decision', '(x_{k+1}, y_{k+1})', 'p_{k+1}'],
          rows: [
            ['Init', '—', 'Start Point', '(20, 10)', 'p_0 = 6'],
            ['0', '6', 'p_0 ≥ 0 (y + 1)', '(21, 11)', '2'],
            ['1', '2', 'p_1 ≥ 0 (y + 1)', '(22, 12)', '-2'],
            ['2', '-2', 'p_2 < 0 (y ثابتة)', '(23, 12)', '14'],
            ['3', '14', 'p_3 ≥ 0 (y + 1)', '(24, 13)', '10'],
            ['4', '10', 'p_4 ≥ 0 (y + 1)', '(25, 14)', '6'],
            ['5', '6', 'p_5 ≥ 0 (y + 1)', '(26, 15)', '2'],
            ['6', '2', 'p_6 ≥ 0 (y + 1)', '(27, 16)', '-2'],
            ['7', '-2', 'p_7 < 0 (y ثابتة)', '(28, 16)', '14'],
            ['8', '14', 'p_8 ≥ 0 (y + 1)', '(29, 17)', '10'],
            ['9', '10', 'p_9 ≥ 0 (y + 1)', '(30, 18)', 'Done']
          ]
        },
        origin: 'الفصل 3 (الجزء 1) · سلايد 24–29 — مثال الكتاب الرسمي لخوارزمية Bresenham للخط',
        whyPoints: [
          'هذا هو المثال القياسي الأشهر في المحاضرة! لأن الميل `m = 0.8 < 1` تزيد `x` بواحد في كل خطوة؛ عندما `p_k >= 0` نزيد `y` ونطرح `4` (`+2Δy-2Δx`)، وعندما `p_k < 0` نثبّت `y` ونجمع `16` (`+2Δy`).',
          'لاحظ النمط الدوري الجميل: القيم تتكرر كل 5 خطوات (`6, 2, -2, 14, 10`) مما يجعل التحقق من حلك في اللجنة فوري ومضمون 100%!'
        ]
      },
      {
        num: 14,
        section: 'Q3: Written Problem (5 Marks)',
        type: 'essay',
        q: 'Q3: Use 8-point symmetry in drawing the digited points on the circumference of the circle with radius 10. (5 Marks)',
        promptAr: 'استخدم خوارزمية Midpoint للدائرة والتماثل الثماني (8-point symmetry) لحساب ورسم النقاط المرقمنة على محيط دائرة نصف قطرها r = 10 ومركزها (0, 0).',
        modelAnswerEn: [
          'Given: r = 10, center (0, 0). Starting point: (x_0, y_0) = (0, 10).',
          'Initial decision parameter: p_0 = 1 - r = 1 - 10 = -9.',
          'k = 0: p_0 = -9 < 0  =>  Plot (1, 10),  p_1 = -9 + 2(1) + 1 = -6.',
          'k = 1: p_1 = -6 < 0  =>  Plot (2, 10),  p_2 = -6 + 2(2) + 1 = -1.',
          'k = 2: p_2 = -1 < 0  =>  Plot (3, 10),  p_3 = -1 + 2(3) + 1 = 6.',
          'k = 3: p_3 = 6 >= 0  =>  Plot (4, 9),   p_4 = 6 + 2(4) + 1 - 2(9) = -3.',
          'k = 4: p_4 = -3 < 0  =>  Plot (5, 9),   p_5 = -3 + 2(5) + 1 = 8.',
          'k = 5: p_5 = 8 >= 0  =>  Plot (6, 8),   p_6 = 8 + 2(6) + 1 - 2(8) = 5.',
          'k = 6: p_6 = 5 >= 0  =>  Plot (7, 7) — Stop condition reached (x >= y).',
          'First-octant points: (0,10), (1,10), (2,10), (3,10), (4,9), (5,9), (6,8), (7,7).',
          '8-Point Symmetry Rule: for each computed (x, y), plot all 8 symmetric pixels: (x, y), (y, x), (-x, y), (-y, x), (-x, -y), (-y, -x), (x, -y), (y, -x).'
        ],
        modelAnswerTable: {
          headers: ['k', 'p_k', 'Decision', '(x_{k+1}, y_{k+1})', '2x_{k+1}', '2y_{k+1}'],
          rows: [
            ['Init', '—', 'Start (0, r)', '(0, 10)', '0', '20'],
            ['0', '-9', 'p_0 < 0 (y ثابتة)', '(1, 10)', '2', '20'],
            ['1', '-6', 'p_1 < 0 (y ثابتة)', '(2, 10)', '4', '20'],
            ['2', '-1', 'p_2 < 0 (y ثابتة)', '(3, 10)', '6', '20'],
            ['3', '6', 'p_3 ≥ 0 (y - 1)', '(4, 9)', '8', '18'],
            ['4', '-3', 'p_4 < 0 (y ثابتة)', '(5, 9)', '10', '18'],
            ['5', '8', 'p_5 ≥ 0 (y - 1)', '(6, 8)', '12', '16'],
            ['6', '5', 'p_6 ≥ 0 (y - 1)', '(7, 7)', '14', '14']
          ]
        },
        origin: 'الفصل 3 (الجزء 2) · سلايد 21–27 — مثال r = 10 الرسمي والتماثل الثماني للدائرة',
        whyPoints: [
          'نحسب الثُمن الأول فقط من `(0, 10)` حتى يتساوى `x = y = 7`، ثم نُعمّم كل نقطة `(x, y)` على الـ 8 أثمان بقاعدة التماثل الثماني: `(±x, ±y)` و `(±y, ±x)`.',
          'لا تنسَ كتابة النقاط الثماني المتماثلة لنقطة واحدة كمثال (مثلاً `(6,8), (8,6), (-6,8), (-8,6), (-6,-8), (-8,-6), (6,-8), (8,-6)`) ورسم المحاور والدائرة لضمان الـ 5 درجات كاملة!'
        ]
      }
    ]
  };

  /* =========================================================================
   * 1. MIDTERM APRIL 2025 — GENERAL PROGRAM (Model 1A)
   *    10 MCQ + 10 True/False + 1 Written Problem (Circle r = 5) = 21 Questions
   * ========================================================================= */
  root.CG_PAST_EXAMS['mid-2025-general'] = {
    id: 'mid-2025-general',
    kind: 'midterm',
    year: '2025',
    badgeCode: 'CS222 · MID 2025 (General)',
    shortTab: 'ميدتيرم 2025 (عام)',
    shortTitle: 'ميدتيرم أبريل 2025 — البرنامج العام (Model 1A)',
    kicker: 'البرنامج العام · أبريل 2025 · نموذج 1A',
    title: 'امتحان منتصف الفصل — أبريل 2025 (البرنامج العام)',
    metaLabel: '21 سؤالاً · 10 اختياري + 10 صح/خطأ + مسألة دائرة (r = 5) · 15 درجة',
    duration: 'ساعة واحدة (60 دقيقة)',
    questions: [
      {
        num: 1,
        section: 'Question 1: MCQ (5 Marks)',
        type: 'mcq',
        q: 'Primitive functions are used to define:',
        options: [
          'Colors of objects',
          'Types of fonts',
          'Low-level objects like points and lines',
          'Types of transformations'
        ],
        correct: 2,
        origin: 'الفصل 2 · سلايد 6 — دوال البدائيات (Primitive Functions)',
        whyPoints: [
          'دوال البدائيات (`Primitive Functions`) بتحدد «ماذا» سيتم رسمه (`What` to draw)، وهي العناصر الهندسية البسيطة منخفضة المستوى مثل النقاط (`Points`) والقطع المستقيمة (`Line Segments`) والمضلعات (`Polygons`).',
          'أما الألوان (`Colors`) وأنواع الخطوط (`Fonts`) فتتبع دوال الخصائص (`Attribute Functions`)، بينما التحويلات (`Transformations`) لها مجموعة دوال مستقلة.'
        ]
      },
      {
        num: 2,
        section: 'Question 1: MCQ (5 Marks)',
        type: 'mcq',
        q: 'A color solid is a:',
        options: [
          '2D object',
          'Mathematical expression',
          'Polygon',
          '3D representation of a color model'
        ],
        correct: 3,
        origin: 'الفصل 2 · سلايد 38 — المجسم اللوني ثلاثي الأبعاد (Color Solid)',
        whyPoints: [
          'المجسم اللوني (`Color Solid`) هو تمثيل هندسي ثلاثي الأبعاد (`3D representation`) لنموذج الألوان — مثل مكعب `RGB` حيث تمثل المحاور الثلاثة شدة الأحمر والأخضر والأزرق.',
          'بسبب وجود 3 مكونات أساسية مستقلة للألوان (`R, G, B` أو `C, M, Y`)، يكون فضاء اللون ثلاثي الأبعاد بطبيعته.'
        ]
      },
      {
        num: 3,
        section: 'Question 1: MCQ (5 Marks)',
        type: 'mcq',
        q: 'Polygons are important because:',
        options: [
          'They are colorful',
          'They can approximate surfaces and are rendered rapidly',
          'They are easy to draw manually',
          'They only use straight lines'
        ],
        correct: 1,
        origin: 'الفصل 2 · سلايد 16 و19 و20 — المضلعات والتثليث (Polygons & Triangulation)',
        whyPoints: [
          'المضلعات (`Polygons`) — وخصوصاً المثلثات — هي حجر الأساس في الرسوميات ثلاثية الأبعاد لأنها تقدر تقرّب أي سطح منحني (`approximate surfaces`) بدقة عالية، وكارت الشاشة (`GPU`) مصمم لرسمها وتعبئتها بسرعة فائقة (`rendered rapidly`).',
          'الاختيارات التانية سطحية ولا تعبر عن السبب الهندسي الحقيقي لأهمية المضلعات في أنظمة الرسوميات.'
        ]
      },
      {
        num: 4,
        section: 'Question 1: MCQ (5 Marks)',
        type: 'mcq',
        q: 'How many bits does each RGB component have in a 24-bit system?',
        options: ['2', '4', '8', '16'],
        correct: 2,
        origin: 'الفصل 2 · سلايد 40 (والفصل 1 · سلايد 31–32) — نظام الألوان الحقيقية 24-bit True Color',
        whyPoints: [
          'في نظام الألوان `24-bit` (`True Color`) يتوزع عدد البتات بالتساوي على القنوات الثلاث (`R, G, B`): `24 / 3 = 8 bits` لكل قناة.',
          'كل قناة بـ `8 bits` تعطي `2^8 = 256` درجة شدة (من `0` إلى `255`)، وإجمالي الألوان الممكنة هو `2^24 = 16,777,216` لوناً.'
        ]
      },
      {
        num: 5,
        section: 'Question 1: MCQ (5 Marks)',
        type: 'mcq',
        q: 'Attribute functions determine:',
        options: [
          'The input from mouse',
          'The view of the camera',
          'How objects are displayed',
          'The order of rendering'
        ],
        correct: 2,
        origin: 'الفصل 2 · سلايد 7 و30 — دوال الخصائص (Attribute Functions)',
        whyPoints: [
          'القاعدة الذهبية في الفصل الثاني: `Primitives` تحدد «ماذا» نرسم (`What`)، بينما `Attributes` تحدد «كيف» يُعرض الكائن (`How objects are displayed`) مثل اللون وسُمك الخط ونمطه وتعبئة المضلع.',
          'إدخال الماوس يتبع `Input Functions`، ورؤية الكاميرا تتبع `Viewing Functions`.'
        ]
      },
      {
        num: 6,
        section: 'Question 1: MCQ (5 Marks)',
        type: 'mcq',
        q: 'What does A = 0.0 represent in transparency?',
        options: [
          'Fully transparent',
          'Partially transparent',
          'Fully opaque',
          'Blurry'
        ],
        correct: 0,
        origin: 'الفصل 2 · سلايد 41 — قناة الشفافية والعتامة (Alpha Channel / RGBA)',
        whyPoints: [
          'في نظام `RGBA`، تمثل قيمة ألفا (`A` أو `Opacity`) درجة العتامة وتتراوح من `0.0` إلى `1.0`.',
          'عندما `A = 0.0` يكون الجسم شفافاً تماماً (`Fully transparent`) ولا يحجب ما خلفه، بينما `A = 1.0` يعني معتماً تماماً (`Fully opaque`).'
        ]
      },
      {
        num: 7,
        section: 'Question 1: MCQ (5 Marks)',
        type: 'mcq',
        q: "The y-intercept 'b' can be calculated using which formula?",
        options: [
          'y2 - y1',
          'y1 - m * x1',
          'x2 - x1',
          'm * x2 - y2'
        ],
        correct: 1,
        origin: 'الفصل 3 (الجزء 1) · سلايد 12 — معادلة الخط المستقيم والميل والجزء المقطوع',
        whyPoints: [
          'من معادلة الخط المستقيم `y = m * x + b`، بالتعويض بنقطة البداية `(x_1, y_1)` نحصل على: `y_1 = m * x_1 + b`.',
          'بإعادة الترتيب لحساب الجزء المقطوع من محور الصادات (`y-intercept`): `b = y_1 - m * x_1`.'
        ]
      },
      {
        num: 8,
        section: 'Question 1: MCQ (5 Marks)',
        type: 'mcq',
        q: "For the line from (20,10) to (30,18), how many pixels are plotted using Bresenham's algorithm?",
        options: ['7', '8', '9', '10'],
        correct: 3,
        origin: 'الفصل 3 (الجزء 1) · سلايد 26 و29 — مثال خوارزمية Bresenham للخط (20,10) → (30,18)',
        whyPoints: [
          'نحسب الفرقين: `Δx = 30 - 20 = 10` و `Δy = 18 - 10 = 8`. وبما أن الميل `m = 8/10 = 0.8 < 1`، فإن خطوة التكرار في الخوارزمية (الخطوة 5 في سلايد 26) تتكرر `Δx = 10` مرات (`k = 0` حتى `k = 9`).',
          'ملحوظة دقيقة: جدول سلايد 29 يحسب `10` بكسلات جديدة من `(21,11)` حتى `(30,18)` (بالإضافة لنقطة البداية `(20,10)` فيصبح إجمالي النقاط على القطعة `11`، لكن المطلوب هنا عدد خطوات الرسم المحسوبة في الحلقة وهو `Δx = 10` وهو الاختيار المعتمد في الحل الرسمي).'
        ]
      },
      {
        num: 9,
        section: 'Question 1: MCQ (5 Marks)',
        type: 'mcq',
        q: 'RGB color model is used for _________',
        options: [
          'Painting',
          'Sketching',
          'Printing',
          'Computer display'
        ],
        correct: 3,
        origin: 'الفصل 2 · سلايد 35 — نظام الألوان الجمعي (Additive RGB Color Model)',
        whyPoints: [
          'نموذج `RGB` هو نظام جمعي (`Additive`) يعتمد على بعث الضوء (أحمر + أخضر + أزرق)، ولذلك يُستخدم في شاشات العرض الإلكترونية (`Computer display`) مثل `CRT` و`LCD` و`OLED`.',
          'أما الطباعة (`Printing`) فتعتمد على النظام الطرحي `CMY / CMYK` لأن الحبر يمتص الضوء.'
        ]
      },
      {
        num: 10,
        section: 'Question 1: MCQ (5 Marks)',
        type: 'mcq',
        q: 'The intersection of primary colors in the CMYK color model will generate the _________',
        options: [
          'Green color',
          'White color',
          'Black color',
          'Dark red'
        ],
        correct: 2,
        origin: 'الفصل 2 · سلايد 36–37 — نظام الألوان الطرحي (Subtractive CMY / CMYK)',
        whyPoints: [
          'في النموذج الطرحي (`CMY / CMYK`)، كل لون أساسي (سماوي `C`، أرجواني `M`، أصفر `Y`) يمتص جزءاً من الطيف؛ وعند تقاطع الألوان الأساسية الثلاثة معاً يُمتص كل الضوء فينتج اللون الأسود (`Black color`).',
          'عكس ذلك تماماً في النموذج الجمعي `RGB` حيث ينتج عن تقاطع الألوان الثلاثة اللون الأبيض (`White`).'
        ]
      },
      {
        num: 11,
        section: 'Question 2: True/False (5 Marks)',
        type: 'tf',
        q: 'In circle, the point (x, y) maps to 7 other points using symmetry.',
        options: ['True', 'False'],
        correct: 0,
        origin: 'الفصل 3 (الجزء 2) · سلايد 13–14 — التماثل الثماني للدائرة (8-Way Symmetry)',
        whyPoints: [
          'الإجابة `True`: الدائرة تتمتع بالتماثل الثماني (`8-Way Symmetry`)؛ فأي نقطة `(x, y)` في الثُمن الأول تنتج `7` نقاط متناظرة أخرى حول المحاور وخطي `y = ±x` ليصبح المجموع `8` نقاط: `(±x, ±y)` و `(±y, ±x)`.'
        ]
      },
      {
        num: 12,
        section: 'Question 2: True/False (5 Marks)',
        type: 'tf',
        notIncluded: true,
        notIncludedReason: 'القطع الناقص (Ellipse) مش معانا في المنهج',
        q: 'Standard ellipses align their axes with coordinate axes.',
        options: ['True', 'False'],
        correct: 0,
        origin: 'الفصل 3 (الجزء 3) · سلايد 9–10 — الوضع القياسي للقطع الناقص (Standard Position)',
        whyPoints: [
          'الإجابة `True`: في الوضع القياسي (`Standard Position`) للقطع الناقص (`Ellipse`)، يكون المحور الأكبر (`Major Axis`) والمحور الأصغر (`Minor Axis`) موازيين لمحوري الإحداثيات `x` و `y`، مما يبسط معادلته إلى `((x - x_c)/r_x)^2 + ((y - y_c)/r_y)^2 = 1`.'
        ]
      },
      {
        num: 13,
        section: 'Question 2: True/False (5 Marks)',
        type: 'tf',
        q: "Bresenham's algorithm uses floating-point arithmetic.",
        options: ['True', 'False'],
        correct: 1,
        origin: 'الفصل 3 (الجزء 1) · سلايد 14 — مزايا خوارزمية Bresenham',
        whyPoints: [
          'الإجابة `False`: الميزة الجوهرية لخوارزمية `Bresenham` أنها تعتمد حصراً على العمليات الحسابية بالأعداد الصحيحة (`Integer arithmetic`: جمع وطرح وضرب في 2 فقط) وتتجنب تماماً عمليات الفاصلة العائمة (`Floating-point`) البطيئة.'
        ]
      },
      {
        num: 14,
        section: 'Question 2: True/False (5 Marks)',
        type: 'tf',
        q: "Only the first quadrant needs to be computed in Bresenham's circle algorithm.",
        options: ['True', 'False'],
        correct: 1,
        origin: 'الفصل 3 (الجزء 2) · سلايد 12–15 — الثُمن الأول مقابل الربع الأول',
        whyPoints: [
          'الإجابة `False`: في خوارزمية رسم الدائرة نحتاج لحساب **الثُمن الأول فقط (`First Octant`)** — أي من `x = 0` حتى `x = y` بزاوية `45°` — وليس الربع الأول كاملاً (`Quadrant`)!',
          'لاحظ الفخ الشائع: الربع الأول يكفي في القطع الناقص (`Ellipse` لأن تماثله رباعي `4-Way`)، أما في الدائرة فالتماثل ثماني (`8-Way`) لذلك نكتفي بالثُمن الأول فقط.'
        ]
      },
      {
        num: 15,
        section: 'Question 2: True/False (5 Marks)',
        type: 'tf',
        q: 'Jaggies are more visible at high resolution.',
        options: ['True', 'False'],
        correct: 1,
        origin: 'الفصل 3 (الجزء 1) · سلايد 8–9 — ظاهرة التدرج المشرشر (The Jaggies)',
        whyPoints: [
          'الإجابة `False`: ظاهرة التدرج المشرشر (`Jaggies` أو `Stair-step effect`) تكون **أقل وضوحاً (`less visible`)** في الدقة العالية (`high resolution`) لأن حجم البكسل يصغر، وتظهر بوضوح أكبر في الدقة المنخفضة (`low resolution`).'
        ]
      },
      {
        num: 16,
        section: 'Question 2: True/False (5 Marks)',
        type: 'tf',
        q: "Bresenham's algorithm selects between two nearest pixels at each step.",
        options: ['True', 'False'],
        correct: 0,
        origin: 'الفصل 3 (الجزء 1) · سلايد 15–18 — آلية اختيار البكسل التالي في Bresenham',
        whyPoints: [
          'الإجابة `True`: عند كل عمود تالٍ `x_k + 1` (في حالة `0 < m < 1`)، تختار الخوارزمية بين أقرب بكسلين للخط الحقيقي: البكسل السفلي `(x_k + 1, y_k)` أو العلوي `(x_k + 1, y_k + 1)` حسب إشارة معامل القرار `p_k`.'
        ]
      },
      {
        num: 17,
        section: 'Question 2: True/False (5 Marks)',
        type: 'tf',
        q: 'CRT monitors use electron beams for display.',
        options: ['True', 'False'],
        correct: 0,
        origin: 'الفصل 1 · سلايد 34–35 — أنبوب أشعة الكاثود (CRT Display)',
        whyPoints: [
          'الإجابة `True`: شاشة الـ `CRT` (`Cathode-Ray Tube`) تحتوي على مدفع إلكتروني يطلق حزمة إلكترونات (`electron beam`) تُوجَّه بملفات انحراف مغناطيسية لتصطدم بطبقة الفوسفور على الشاشة فتضيء.'
        ]
      },
      {
        num: 18,
        section: 'Question 2: True/False (5 Marks)',
        type: 'tf',
        q: 'Raster characters are stored as bit blocks.',
        options: ['True', 'False'],
        correct: 0,
        origin: 'الفصل 2 · سلايد 27 — النص النقطي (Raster Text & Bit-Block Transfer)',
        whyPoints: [
          'الإجابة `True`: في الـ `Raster Text` يُخزَّن كل حرف كمصفوفة مستطيلة من البتات (`bit blocks / bitmaps`) وتُنسخ بسرعة مباشرة إلى الـ `Frame Buffer` عبر عملية `Bit-Block Transfer (BitBlt)`.'
        ]
      },
      {
        num: 19,
        section: 'Question 2: True/False (5 Marks)',
        type: 'tf',
        q: 'RGB is a subtractive color system.',
        options: ['True', 'False'],
        correct: 1,
        origin: 'الفصل 2 · سلايد 35–36 — مقارنة النظام الجمعي RGB والطرحي CMY',
        whyPoints: [
          'الإجابة `False`: نظام `RGB` هو نظام ألوان **جمعي (`Additive`)** يضيف أضواء معاً لإنتاج الأبيض، بينما `CMY / CMYK` هو النظام **الطرحي (`Subtractive`)**.'
        ]
      },
      {
        num: 20,
        section: 'Question 2: True/False (5 Marks)',
        type: 'tf',
        q: 'Control functions are responsible for program startup and error handling.',
        options: ['True', 'False'],
        correct: 0,
        origin: 'الفصل 2 · سلايد 10 — دوال التحكم (Control Functions)',
        whyPoints: [
          'الإجابة `True`: دوال التحكم (`Control Functions`) مسؤولة عن التواصل مع نظام النوافذ (`window system`)، وتهيئة وتشغيل البرنامج (`initialize / startup`)، والتعامل مع الأخطاء (`error handling`) أثناء التنفيذ.'
        ]
      },
      {
        num: 21,
        section: 'Question 3: Written Problem (5 Marks)',
        type: 'essay',
        q: 'Calculate all pixels of a circle in the first octant, proceeding to positive X axis direction. The radius: 5 and center at (0, 0).',
        promptAr: 'احسب جميع بكسلات الدائرة في الثُمن الأول باستخدام خوارزمية Midpoint / Bresenham للدائرة في اتجاه محور X الموجب، علماً بأن نصف القطر r = 5 والمركز عند نقطة الأصل (0, 0).',
        modelAnswerEn: [
          'Given: r = 5, center (x_c, y_c) = (0, 0).',
          'Step 1 — Starting point: (x_0, y_0) = (0, r) = (0, 5).',
          'Step 2 — Initial decision parameter: p_0 = 1 - r = 1 - 5 = -4.',
          'k = 0: p_0 = -4 < 0  =>  x_1 = 0 + 1 = 1, y_1 = 5 (unchanged)  =>  Plot (1, 5).',
          '       p_1 = p_0 + 2*x_1 + 1 = -4 + 2(1) + 1 = -1.',
          'k = 1: p_1 = -1 < 0  =>  x_2 = 1 + 1 = 2, y_2 = 5 (unchanged)  =>  Plot (2, 5).',
          '       p_2 = p_1 + 2*x_2 + 1 = -1 + 2(2) + 1 = 4.',
          'k = 2: p_2 = 4 >= 0  =>  x_3 = 2 + 1 = 3, y_3 = 5 - 1 = 4  =>  Plot (3, 4).',
          '       p_3 = p_2 + 2*x_3 + 1 - 2*y_3 = 4 + 2(3) + 1 - 2(4) = 3.',
          'k = 3: p_3 = 3 >= 0  =>  x_4 = 3 + 1 = 4, y_4 = 4 - 1 = 3  =>  Plot (4, 3).',
          'Stop condition reached: x = 4 >= y = 3.',
          'First-octant pixels sequence: (0, 5), (1, 5), (2, 5), (3, 4), (4, 3).'
        ],
        modelAnswerTable: {
          headers: ['k', 'p_k', 'Decision', '(x_{k+1}, y_{k+1})', '2x_{k+1}', '2y_{k+1}'],
          rows: [
            ['Init', '—', 'Start (0, r)', '(0, 5)', '0', '10'],
            ['0', '-4', 'p_0 < 0 (y ثابتة)', '(1, 5)', '2', '10'],
            ['1', '-1', 'p_1 < 0 (y ثابتة)', '(2, 5)', '4', '10'],
            ['2', '4', 'p_2 ≥ 0 (y تقل 1)', '(3, 4)', '6', '8'],
            ['3', '3', 'p_3 ≥ 0 (y تقل 1)', '(4, 3)', '8', '6']
          ]
        },
        origin: 'الفصل 3 (الجزء 2) · سلايد 21–26 — خوارزمية Midpoint / Bresenham للدائرة',
        whyPoints: [
          'نبدأ دايماً من أعلى الدائرة عند `(x_0, y_0) = (0, r) = (0, 5)` ونحسب معامل القرار الابتدائي `p_0 = 1 - r = 1 - 5 = -4` (لأن `r` عدد صحيح بنقرب `5/4 - r` إلى `1 - r`).',
          'في كل خطوة `x` بتزيد `1` دايماً؛ لو `p_k < 0` بتفضل `y` ثابتة ونحدّث `p_{k+1} = p_k + 2x_{k+1} + 1`، ولو `p_k >= 0` بننقص `y` بمقدار `1` ونحدّث `p_{k+1} = p_k + 2x_{k+1} + 1 - 2y_{k+1}`.',
          'نتوقف بمجرد أن يصبح `x >= y` (هنا عند `(4, 3)` حيث `4 >= 3`) — وهو نفس الجدول والناتج المعتمد في الحل الرسمي للميدتيرم: `(0, 5), (1, 5), (2, 5), (3, 4), (4, 3)` (مع العلم أن `(4, 3)` هي انعكاس `(3, 4)` حول خط `y = x`).'
        ]
      }
    ]
  };

  /* =========================================================================
   * 2. MIDTERM NOV 2024 (AY 2024/2025) — AI PROGRAM (Model 1A)
   *    20 MCQ + 1 Written Problem (Circle r = 10) = 21 Questions
   * ========================================================================= */
  root.CG_PAST_EXAMS['mid-2025-ai'] = {
    id: 'mid-2025-ai',
    kind: 'midterm',
    year: '2025',
    badgeCode: 'CS222 · MID 2025 (AI)',
    shortTab: 'ميدتيرم 2025 (AI)',
    shortTitle: 'ميدتيرم نوفمبر 2024 / 2025 — برنامج الذكاء الاصطناعي (Model 1A)',
    kicker: 'برنامج الذكاء الاصطناعي · نوفمبر 2024 (دفعة 2025) · نموذج 1A',
    title: 'امتحان منتصف الفصل — برنامج الذكاء الاصطناعي (Model 1A)',
    metaLabel: '21 سؤالاً · 20 اختياري + مسألة دائرة (r = 10) · 15 درجة',
    duration: 'ساعة واحدة (60 دقيقة)',
    questions: [
      {
        num: 1,
        section: 'MCQ (Q1–Q20)',
        type: 'mcq',
        q: 'The basic geometric structures that describe a scene on display is called: _________',
        options: ['Attributes', 'Output primitive', 'Lines', 'Curves'],
        correct: 1,
        origin: 'الفصل 2 · سلايد 6 والفصل 3 (الجزء 1) · سلايد 1 — بدائيات الإخراج (Output Primitives)',
        whyPoints: [
          'البُنى الهندسية الأساسية التي تصف المشهد على الشاشة (نقاط، خطوط، مضلعات، دوائر...) تُسمى بدائيات الإخراج (`Output primitives`).',
          'أما `Attributes` فهي الخصائص الشكلية لتلك البدائيات (لون، سُمك، نمط)، والخطوط والمنحنيات مجرد أمثلة فرعية وليست الاسم الجامع.'
        ]
      },
      {
        num: 2,
        section: 'MCQ (Q1–Q20)',
        type: 'mcq',
        q: "What is the formula for calculating the slope 'm' of a line?",
        options: ['m = dy / dx', 'm = dx / dy', 'y = mx + c', 'None of the above'],
        correct: 0,
        origin: 'الفصل 3 (الجزء 1) · سلايد 12 — معادلة الميل (Slope)',
        whyPoints: [
          'ميل الخط المستقيم (`Slope`) هو معدل التغير الرأسي مقسوماً على التغير الأفقي: `m = Δy / Δx = (y_2 - y_1) / (x_2 - x_1)`، أي `m = dy / dx`.',
          'الاختيار `dx / dy` هو مقلوب الميل، و `y = mx + c` هي معادلة الخط نفسه وليست قانون الميل.'
        ]
      },
      {
        num: 3,
        section: 'MCQ (Q1–Q20)',
        type: 'mcq',
        q: 'The original coordinates of the point in polar coordinates are_________',
        options: [
          "X' = r cos (ø +θ) and Y' = r cos (ø +θ)",
          "X' = r cos (ø +θ) and Y' = r sin (ø +θ)",
          "X' = r cos (ø +θ) and Y' = r cos (ø -θ)",
          "X' = r cos (ø +θ) and Y' = r sin (ø -θ)"
        ],
        correct: 1,
        origin: 'الفصل 4 · التحويلات الهندسية ثنائية الأبعاد (2D Rotation in Polar Coordinates)',
        whyPoints: [
          'في الإحداثيات القطبية، النقطة الأصلية هي `x = r cos(ø)` و `y = r sin(ø)`، وبعد تدويرها بزاوية `θ` عكس عقارب الساعة تصبح الإحداثيات الجديدة: `X\' = r cos(ø + θ)` و `Y\' = r sin(ø + θ)`.',
          'تنبيه على صياغة الورقة الامتحانية: السؤال كتب كلمة `original coordinates` سهواً بينما جميع الاختيارات بصيغة `(X\', Y\')` بعد الدوران، والخيار الصحيح رياضياً والمعتمد في المفتاح الرسمي هو `(b)`.'
        ]
      },
      {
        num: 4,
        section: 'MCQ (Q1–Q20)',
        type: 'mcq',
        q: 'To generate a rotation, we must specify',
        options: [
          'Rotation angle θ',
          'Distance dx and dy',
          'Rotation distance',
          'All of the mentioned'
        ],
        correct: 0,
        origin: 'الفصل 4 · التحويلات الهندسية ثنائية الأبعاد (2D Rotation)',
        whyPoints: [
          'لتنفيذ عملية الدوران (`Rotation`) حول نقطة الأصل أو نقطة ارتكاز، العنصر الأساسي المطلوب تحديده هو زاوية الدوران `θ` (`Rotation angle θ`).',
          'أما `dx` و `dy` فهما مسافتا الإزاحة في عملية الانتقال (`Translation`)، ولا يوجد شيء اسمه `Rotation distance`.'
        ]
      },
      {
        num: 5,
        section: 'MCQ (Q1–Q20)',
        type: 'mcq',
        q: 'The equation of a line, y= mx+b, b is _________',
        options: [
          'slope of a line the height at which the line crosses the x-axis.',
          'constant',
          'slope of a line the height at which the line crosses the y-axis.',
          'slope of a line'
        ],
        correct: 2,
        origin: 'الفصل 3 (الجزء 1) · سلايد 11–12 — معادلة الخط (y = mx + b)',
        whyPoints: [
          'في المعادلة `y = mx + b`، يمثل `m` الميل، ويمثل `b` الجزء المقطوع من محور `y` (`y-intercept`) أي الارتفاع الذي يقطع عنده الخط محور `y` (`the height at which the line crosses the y-axis`).',
          'تنبيه هام على خطأ مطبعي شهير في ورقة الامتحان: جملة `slope of a line` تكررت سهواً في بداية الاختيار `(c)` قبل `the height at which the line crosses the y-axis`، والاختيار المعتمد رسمياً في نموذج الإجابة هو `(c)`.'
        ]
      },
      {
        num: 6,
        section: 'MCQ (Q1–Q20)',
        type: 'mcq',
        q: '_________, of the frame buffer, defined as the number of bits that are used for each pixel.',
        options: ['The view', 'The GPU', 'The memory', 'The depth'],
        correct: 3,
        origin: 'الفصل 1 · سلايد 29–30 — عمق مخزن الإطار (Frame Buffer Depth)',
        whyPoints: [
          'عمق مخزن الإطار (`The depth` أو `Bit Depth / Color Depth`) يُعرَّف حرفياً بأنه عدد البتات المخصصة لكل بكسل (`number of bits used for each pixel`).',
          'كلما زاد العمق `k` زاد عدد الألوان التي يمكن تمثيلها حسب القاعدة `2^k`.'
        ]
      },
      {
        num: 7,
        section: 'MCQ (Q1–Q20)',
        type: 'mcq',
        q: 'In circle drawing algorithm we use _________',
        options: ['4-Symmetry', '2-Symmetry', '8-Symmetry', 'No Symmetry'],
        correct: 2,
        origin: 'الفصل 3 (الجزء 2) · سلايد 12–14 — التماثل الثماني للدائرة',
        whyPoints: [
          'في خوارزميات رسم الدائرة نستخدم التماثل الثماني (`8-Symmetry`)، فنحسب ثُمن واحد فقط (`0 <= x <= y`) ونعكسه للحصول على النقاط الـ 7 الأخرى في باقي الدائرة.',
          'تذكّر الفرق: الدائرة `8-Symmetry`، أما القطع الناقص (`Ellipse`) فله `4-Symmetry` فقط.'
        ]
      },
      {
        num: 8,
        section: 'MCQ (Q1–Q20)',
        type: 'mcq',
        q: "If a line is to be drawn from (2,3) to (5,8) using Bresenham's line drawing algorithm, the third point to be plotted is _______.",
        options: ['(3,5)', '(3,6)', '(4,7)', '(4,8)'],
        correct: 0,
        origin: 'الفصل 3 (الجزء 1) · سلايد 25–26 — تطبيق خوارزمية Bresenham لحالة الميل الحاد (m > 1)',
        whyPoints: [
          'هنا `Δx = 5 - 2 = 3` و `Δy = 8 - 3 = 5`، إذن الميل `m = 5/3 > 1`؛ لذلك نبدّل دور `x` و `y` (تزيد `y` بمقدار `1` كل خطوة، ويكون `p_0 = 2Δx - Δy = 6 - 5 = 1`).',
          'النقطة الأولى (البداية): `(2, 3)`. الخطوة الأولى: `p_0 = 1 >= 0` فتزيد `x` و `y` فنحصل على النقطة الثانية `(3, 4)` ويكون `p_1 = p_0 + 2Δx - 2Δy = 1 + 6 - 10 = -3`.',
          'الخطوة الثانية: `p_1 = -3 < 0` فتثبت `x = 3` وتزيد `y = 5`، إذن النقطة الثالثة المرسومة هي `(3, 5)`!'
        ]
      },
      {
        num: 9,
        section: 'MCQ (Q1–Q20)',
        type: 'mcq',
        q: 'The _________ functions enable us to communicate with the window system, to initialize our programs, and to deal with any errors that take place during the execution of our programs.',
        options: ['Attribute', 'Control', 'Viewing', 'Input'],
        correct: 1,
        origin: 'الفصل 2 · سلايد 10 — دوال التحكم (Control Functions)',
        whyPoints: [
          'هذا التعريف النصي المباشر لدوال التحكم (`Control Functions`) في الفصل الثاني: التواصل مع نظام النوافذ، تهيئة البرنامج، ومعالجة الأخطاء أثناء التشغيل.'
        ]
      },
      {
        num: 10,
        section: 'MCQ (Q1–Q20)',
        type: 'mcq',
        q: 'In Computer Graphics, an _________ for interfacing with graphic system can contain hundreds of individual functions.',
        options: ['Polygon', 'Image/Raster', 'API', 'Depth'],
        correct: 2,
        origin: 'الفصل 1 · سلايد 57 والفصل 2 · سلايد 5 — واجهة برمجة التطبيقات الرسومية (Graphics API)',
        whyPoints: [
          'واجهة برمجة التطبيقات (`API — Application Programmer Interface`) مثل `OpenGL` و `Direct3D` هي الوسيط الذي يتعامل به المبرمج مع نظام الرسوميات ويمكن أن تضم مئات الدوال الفردية.'
        ]
      },
      {
        num: 11,
        section: 'MCQ (Q1–Q20)',
        type: 'mcq',
        q: 'RGB color model is used for _________',
        options: ['Painting', 'Sketching', 'Printing', 'Computer display'],
        correct: 3,
        origin: 'الفصل 2 · سلايد 35 — نظام الألوان الجمعي RGB',
        whyPoints: [
          'نموذج `RGB` الجمعي مبني على انبعاث الضوء الأحمر والأخضر والأزرق، وهو النموذج القياسي لشاشات الحاسوب (`Computer display`).'
        ]
      },
      {
        num: 12,
        section: 'MCQ (Q1–Q20)',
        type: 'mcq',
        q: 'The intersection of primary colors in the CMYK color model will generate the _________',
        options: ['Green color', 'White color', 'Black color', 'Dark red'],
        correct: 2,
        origin: 'الفصل 2 · سلايد 36–37 — تقاطع الألوان الطرحية في CMY / CMYK',
        whyPoints: [
          'دمج الألوان الطرحية الأساسية (`Cyan + Magenta + Yellow`) يمتص كل ألوان الطيف الضوئي فينتج اللون الأسود (`Black color`).'
        ]
      },
      {
        num: 13,
        section: 'MCQ (Q1–Q20)',
        type: 'mcq',
        q: 'Which is the correct circle equation?',
        options: [
          '(x - x_c) + (y - y_c) = r²',
          '(x - x_c)² + (y - y_c)² = r²',
          '(x - x_c)² + (y - y_c)² = r',
          'None of these'
        ],
        correct: 1,
        origin: 'الفصل 3 (الجزء 2) · سلايد 4 — المعادلة الديكارتية للدائرة',
        whyPoints: [
          'من نظرية فيثاغورس، المسافة بين أي نقطة `(x, y)` على محيط الدائرة والمركز `(x_c, y_c)` تساوي نصف القطر `r`، وبتربيع الطرفين: `(x - x_c)^2 + (y - y_c)^2 = r^2`.'
        ]
      },
      {
        num: 14,
        section: 'MCQ (Q1–Q20)',
        type: 'mcq',
        q: 'Equation of initial decision parameter for Bresenham line algorithm is :',
        options: [
          'p₀ = Δy - Δx',
          'p₀ = 2 Δy - Δx',
          'p₀ = 2 Δy - 2 Δx',
          'p₀ = Δy - 2 Δx'
        ],
        correct: 1,
        origin: 'الفصل 3 (الجزء 1) · سلايد 25 — معامل القرار الابتدائي في Bresenham للخط',
        whyPoints: [
          'في خوارزمية `Bresenham` للخط المستقيم (للميل القياسي `0 < m < 1`)، معامل القرار الابتدائي يُحسب بالقانون: `p_0 = 2Δy - Δx`.',
          'أما `2Δy - 2Δx` فهو مقدار الزيادة عند `p_k >= 0` وليس قيمة `p_0`.'
        ]
      },
      {
        num: 15,
        section: 'MCQ (Q1–Q20)',
        type: 'mcq',
        q: 'What is a "frame buffer" in graphics?',
        options: [
          'A temporary storage for video frames',
          'A section of the hard drive for storing animations',
          'A GPU feature for storing completed 3D models',
          'A compression algorithm for raster images'
        ],
        correct: 0,
        origin: 'الفصل 1 · سلايد 29 — مخزن الإطار (Frame Buffer)',
        whyPoints: [
          'مخزن الإطار (`Frame Buffer`) هو جزء سريع من الذاكرة (تخزين مؤقت لإطارات الفيديو/الصور المعروضة `temporary storage for video frames`) يحفظ قيم البكسلات (اللون/الشدة) التي ستُعرض حالياً على الشاشة.'
        ]
      },
      {
        num: 16,
        section: 'MCQ (Q1–Q20)',
        type: 'mcq',
        q: 'In _________ color systems, the primaries are usually complementary colors: cyan, magenta, and yellow.',
        options: ['Full', 'Additive', 'Subtractive', 'Solid'],
        correct: 2,
        origin: 'الفصل 2 · سلايد 36 — أنظمة الألوان الطرحية (Subtractive Color Systems)',
        whyPoints: [
          'في الأنظمة الطرحية (`Subtractive`) تكون الألوان الأساسية هي الألوان المكملة (`Complementary colors`): السماوي `Cyan`، والأرجواني `Magenta`، والأصفر `Yellow`.'
        ]
      },
      {
        num: 17,
        section: 'MCQ (Q1–Q20)',
        type: 'mcq',
        q: 'What role does computer graphics play in data visualization?',
        options: [
          'Creating physical prototypes',
          'Representing data in visual formats',
          'Simulating market trends',
          'Designing mobile applications'
        ],
        correct: 1,
        origin: 'الفصل 1 · سلايد 5–7 — عرض المعلومات والتصوير العلمي (Display of Information / Visualization)',
        whyPoints: [
          'دور الرسوميات في تمثيل البيانات (`Data / Scientific Visualization`) هو تحويل الأرقام والبيانات الضخمة إلى صور ورسوم بيانية مفهومة بصرياً (`Representing data in visual formats`) لتسهيل الفهم واتخاذ القرار.'
        ]
      },
      {
        num: 18,
        section: 'MCQ (Q1–Q20)',
        type: 'mcq',
        q: 'Slope of the line joining the points (1, 2) and (3, 4) is _____________.',
        options: ['0', '1', '2', '3'],
        correct: 1,
        origin: 'الفصل 3 (الجزء 1) · سلايد 12 — حساب ميل الخط المستقيم',
        whyPoints: [
          'نطبق قانون الميل: `m = (y_2 - y_1) / (x_2 - x_1) = (4 - 2) / (3 - 1) = 2 / 2 = 1`.'
        ]
      },
      {
        num: 19,
        section: 'MCQ (Q1–Q20)',
        type: 'mcq',
        q: 'What is the main benefit of octant symmetry in the Midpoint Circle Algorithm?',
        options: [
          'Reduces computation by a factor of eight',
          'Simplifies the algorithm',
          'Ensures higher accuracy',
          'Enhances visual quality'
        ],
        correct: 0,
        origin: 'الفصل 3 (الجزء 2) · سلايد 13 — فائدة التماثل الثماني',
        whyPoints: [
          'الفائدة الرئيسية للتماثل الثماني (`Octant symmetry`) هي تقليل الحسابات بمقدار 8 أضعاف (`Reduces computation by a factor of eight`) لأننا نحسب ثُمن الدائرة فقط (`1/8`) ثم نعكس كل نقطة لتوليد الـ 7 نقاط المتبقية فوراً.'
        ]
      },
      {
        num: 20,
        section: 'MCQ (Q1–Q20)',
        type: 'mcq',
        q: "What is the primary input for Bresenham's Line Algorithm?",
        options: [
          'Radius and center point',
          'Two endpoints of the line',
          'Major and minor axes',
          'Angle and distance'
        ],
        correct: 1,
        origin: 'الفصل 3 (الجزء 1) · سلايد 25 — مدخلات خوارزمية Bresenham للخط',
        whyPoints: [
          'المدخل الأساسي لخوارزمية `Bresenham` للخط المستقيم هو نقطتا الطرفين (`Two endpoints of the line`: `(x_0, y_0)` و `(x_end, y_end)`).',
          'أما نصف القطر والمركز فللدائرة، والمحوران الأكبر والأصغر للقطع الناقص.'
        ]
      },
      {
        num: 21,
        section: 'Written Problem (Circle Algorithm)',
        type: 'essay',
        q: 'Use the Midpoint circle-drawing algorithm to digitize the pixel along the circular path with radius r = 10, centered at the coordinate origin.',
        promptAr: 'استخدم خوارزمية نقطة المنتصف (Midpoint Circle Algorithm) لحساب بكسلات الدائرة التي نصف قطرها r = 10 ومركزها نقطة الأصل (0, 0) في الثُمن الأول (وهي نفس مسألة سلايد 24–26 بالمحاضرة الرابعة).',
        modelAnswerEn: [
          'Given: r = 10, center (x_c, y_c) = (0, 0).',
          'Step 1 — Starting point: (x_0, y_0) = (0, r) = (0, 10), with 2x_0 = 0 and 2y_0 = 20.',
          'Step 2 — Initial decision parameter: p_0 = 1 - r = 1 - 10 = -9.',
          'k = 0: p_0 = -9 < 0  =>  (1, 10), 2x = 2, 2y = 20,  p_1 = -9 + 2 + 1 = -6.',
          'k = 1: p_1 = -6 < 0  =>  (2, 10), 2x = 4, 2y = 20,  p_2 = -6 + 4 + 1 = -1.',
          'k = 2: p_2 = -1 < 0  =>  (3, 10), 2x = 6, 2y = 20,  p_3 = -1 + 6 + 1 = 6.',
          'k = 3: p_3 = 6 >= 0  =>  (4, 9),  2x = 8, 2y = 18,  p_4 = 6 + 8 + 1 - 18 = -3.',
          'k = 4: p_4 = -3 < 0  =>  (5, 9),  2x = 10, 2y = 18, p_5 = -3 + 10 + 1 = 8.',
          'k = 5: p_5 = 8 >= 0  =>  (6, 8),  2x = 12, 2y = 16, p_6 = 8 + 12 + 1 - 16 = 5.',
          'k = 6: p_6 = 5 >= 0  =>  (7, 7),  2x = 14, 2y = 14.',
          'Stop condition reached: x = 7 >= y = 7.',
          'First-octant pixels: (0, 10), (1, 10), (2, 10), (3, 10), (4, 9), (5, 9), (6, 8), (7, 7).',
          'Remaining 7 octants are plotted using 8-way symmetry: (±x, ±y) and (±y, ±x).'
        ],
        modelAnswerTable: {
          headers: ['k', 'p_k', 'Decision', '(x_{k+1}, y_{k+1})', '2x_{k+1}', '2y_{k+1}'],
          rows: [
            ['Init', '—', 'Start (0, r)', '(0, 10)', '0', '20'],
            ['0', '-9', 'p_0 < 0 (y ثابتة)', '(1, 10)', '2', '20'],
            ['1', '-6', 'p_1 < 0 (y ثابتة)', '(2, 10)', '4', '20'],
            ['2', '-1', 'p_2 < 0 (y ثابتة)', '(3, 10)', '6', '20'],
            ['3', '6', 'p_3 ≥ 0 (y تقل 1)', '(4, 9)', '8', '18'],
            ['4', '-3', 'p_4 < 0 (y ثابتة)', '(5, 9)', '10', '18'],
            ['5', '8', 'p_5 ≥ 0 (y تقل 1)', '(6, 8)', '12', '16'],
            ['6', '5', 'p_6 ≥ 0 (y تقل 1)', '(7, 7)', '14', '14']
          ]
        },
        origin: 'الفصل 3 (الجزء 2) · سلايد 24–26 — المثال المحلول للدائرة (r = 10)',
        whyPoints: [
          'دي بالضبط مسألة المحاضرة الرابعة (سلايد 24–26) بحذافيرها! نبدأ من `(0, 10)` و `p_0 = 1 - 10 = -9`.',
          'لاحظ إن `2x` بتزيد `2` في كل صف (`2, 4, 6, 8, 10, 12, 14`)، و `2y` بتقل `2` بس لما `p_k >= 0` (عند `k = 3, 5, 6`).',
          'بمجرد ما نوصل للنقطة `(7, 7)` يتحقق شرط التوقف `x >= y` وتنتهي نقاط الثُمن الأول، ثم نستكمل باقي الدائرة بالتماثل الثماني (`8-Way Symmetry`).'
        ]
      }
    ]
  };

  /* =========================================================================
   * 3. MIDTERM APRIL 2024 — GENERAL PROGRAM (Model 1A)
   *    17 MCQ + 3 True/False (Q16–Q18) + 1 Written Problem (Circle r = 8) = 21 Questions
   * ========================================================================= */
  root.CG_PAST_EXAMS['mid-2024'] = {
    id: 'mid-2024',
    kind: 'midterm',
    year: '2024',
    badgeCode: 'CS222 · MID 2024',
    shortTab: 'ميدتيرم 2024',
    shortTitle: 'ميدتيرم أبريل 2024 — البرنامج العام (Model 1A)',
    kicker: 'البرنامج العام · أبريل 2024 · نموذج 1A',
    title: 'امتحان منتصف الفصل — أبريل 2024 (البرنامج العام)',
    metaLabel: '21 سؤالاً · 17 اختياري + 3 صح/خطأ + مسألة دائرة (r = 8) · 15 درجة',
    duration: 'ساعة واحدة (60 دقيقة)',
    questions: [
      {
        num: 1,
        section: 'Question 1: Objective (10 Marks)',
        type: 'mcq',
        q: 'Which of the following is an example of a computer graphics application used in the field of education?',
        options: [
          'Virtual surgical simulations',
          '3D modeling for game development',
          'Financial market analysis',
          'Social media management'
        ],
        correct: 0,
        origin: 'الفصل 1 · سلايد 4 و13–16 — تطبيقات الرسوميات: المحاكاة والتدريب التعليمي',
        whyPoints: [
          'محاكاة العمليات الجراحية الافتراضية (`Virtual surgical simulations`) مثال مباشر لاستخدام الرسوميات والمحاكاة في التعليم والتدريب الطبي (مثل محاكيات الطيران والطب).',
          'باقي الاختيارات تتبع الترفيه والألعاب أو التمويل أو إدارة الشبكات الاجتماعية.'
        ]
      },
      {
        num: 2,
        section: 'Question 1: Objective (10 Marks)',
        type: 'mcq',
        q: 'Which of the following is NOT a function of image editing software?',
        options: [
          'Color correction',
          '3D modeling',
          'Cropping and resizing',
          'Adding filters and effects'
        ],
        correct: 1,
        origin: 'الفصل 1 · سلايد 8–12 — الفرق بين برامج تعديل الصور (2D) وبرامج النمذجة ثلاثية الأبعاد (CAD / 3D)',
        whyPoints: [
          'برامج تعديل الصور (`Image editing software`) تختص بالصور النقطية ثنائية الأبعاد: تصحيح الألوان (`Color correction`)، القص وتغيير الحجم (`Cropping and resizing`)، وإضافة الفلاتر (`Filters`).',
          'أما النمذجة ثلاثية الأبعاد (`3D modeling`) فهي وظيفة برامج التصميم الهندسي `CAD` وبرامج الـ `3D`، وليست من الوظائف الأساسية لبرامج تعديل الصور.'
        ]
      },
      {
        num: 3,
        section: 'Question 1: Objective (10 Marks)',
        type: 'mcq',
        q: 'In an equation of a line, y = mx + b, b is ________.',
        options: [
          'Slope of a line',
          'constant',
          'the height at which the line crosses the x-axis',
          'the height at which the line crosses the y-axis'
        ],
        correct: 3,
        origin: 'الفصل 3 (الجزء 1) · سلايد 11–12 — معادلة الخط المستقيم',
        whyPoints: [
          'في `y = mx + b` عندما `x = 0` يكون `y = b`، لذلك `b` هو الجزء المقطوع من محور `y` (`the height at which the line crosses the y-axis`).',
          'لاحظ إن في نسخة 2024 الاختيار `(d)` مكتوب بشكل سليم ومن غير خطأ لصق كلمة `slope of a line`.'
        ]
      },
      {
        num: 4,
        section: 'Question 1: Objective (10 Marks)',
        type: 'mcq',
        q: 'RGB color model is used for -',
        options: ['Painting', 'Computer display', 'Printing', 'Sketching'],
        correct: 1,
        origin: 'الفصل 2 · سلايد 35 — استخدام نظام RGB',
        whyPoints: [
          'نظام الألوان الجمعي `RGB` يُستخدم في شاشات العرض الإلكترونية (`Computer display`) التي تبعث الضوء.'
        ]
      },
      {
        num: 5,
        section: 'Question 1: Objective (10 Marks)',
        type: 'mcq',
        q: 'If one octant of the circle is generated, to complete the generation of full circle, how many reflections are required?',
        options: ['1', '2', '4', '8'],
        correct: 3,
        origin: 'الفصل 3 (الجزء 2) · سلايد 10–14 — التماثل الثماني للدائرة (8-Way Symmetry)',
        whyPoints: [
          'الإجابة المعتمدة في نموذج حل الامتحان الرسمي (2024) هي `8` إشارةً إلى التماثل الثماني (`8-Way Symmetry`) حيث يتكرر الثُمن على `8` مواضع متناظرة لإكمال الدائرة.',
          'معلومة هندسية دقيقة للمذاكرة: رياضياً، لإكمال الـ `7` أثمان الباقية من ثُمن واحد تكفي `3` انعكاسات متتالية فقط (حول خط `y = x` ثم محور `y` ثم محور `x`) لتنتج `7` نسخ متناظرة؛ وبما أن `3` و `7` غير موجودين ضمن الخيارات `(1, 2, 4, 8)` فالإجابة المعتمدة في هذا السؤال هي `8`.'
        ]
      },
      {
        num: 6,
        section: 'Question 1: Objective (10 Marks)',
        type: 'mcq',
        q: 'The intersection of primary colors in the CMYK color model will generate the _________',
        options: ['Green color', 'White color', 'Black color', 'Dark red'],
        correct: 2,
        origin: 'الفصل 2 · سلايد 36–37 — نظام CMY / CMYK الطرحي',
        whyPoints: [
          'تقاطع الألوان الأساسية الطرحية (`C, M, Y`) يمتص جميع مكونات الضوء المرئي فينتج اللون الأسود (`Black color`).'
        ]
      },
      {
        num: 7,
        section: 'Question 1: Objective (10 Marks)',
        type: 'mcq',
        q: "The value of initial decision parameter in Bresenham's line drawing algorithm for |m| < 1 is ________",
        options: ['2Δy - Δx', '2Δy + Δx', '-2Δy + Δx', '-2Δy - Δx'],
        correct: 0,
        origin: 'الفصل 3 (الجزء 1) · سلايد 25 — معامل القرار الابتدائي للخط',
        whyPoints: [
          'لحالة الميل الأقل من الواحد (`|m| < 1`) في خوارزمية `Bresenham` للخط، معامل القرار الابتدائي هو `p_0 = 2Δy - Δx`.'
        ]
      },
      {
        num: 8,
        section: 'Question 1: Objective (10 Marks)',
        type: 'mcq',
        q: 'To change the position of a circle or ellipse we translate',
        options: [
          'Center coordinates',
          'Center coordinates and redraw the figure in new location',
          'Outline coordinates',
          'All of the mentioned'
        ],
        correct: 1,
        origin: 'الفصل 4 · التحويلات الهندسية ثنائية الأبعاد (Translation of Circles & Ellipses)',
        whyPoints: [
          'لتحريك (إزاحة) دائرة أو قطع ناقص لموقع جديد بأكفأ طريقة، لا نحسب الإزاحة لكل بكسل على المحيط، بل نزيح إحداثيات المركز فقط `(x_c + t_x, y_c + t_y)` ثم نعيد رسم الشكل في الموقع الجديد بنفس نصف القطر (`Center coordinates and redraw the figure in new location`).'
        ]
      },
      {
        num: 9,
        section: 'Question 1: Objective (10 Marks)',
        type: 'mcq',
        q: 'Slope of the line joining the points (1, 2) and (3, 4) is ____________.',
        options: ['0', '1', '2', '3'],
        correct: 1,
        origin: 'الفصل 3 (الجزء 1) · سلايد 12 — قانون الميل',
        whyPoints: [
          '`m = (y_2 - y_1) / (x_2 - x_1) = (4 - 2) / (3 - 1) = 2 / 2 = 1`.'
        ]
      },
      {
        num: 10,
        section: 'Question 1: Objective (10 Marks)',
        type: 'mcq',
        q: "Reflection about the line y=0, the axis, is accomplished with the transformation matrix with how many elements as '0'?",
        options: ['8', '9', '4', '6'],
        correct: 3,
        origin: 'الفصل 4 · التحويلات الهندسية (2D Reflection Matrix — Homogeneous 3×3)',
        whyPoints: [
          'مصفوفة الانعكاس المتجانسة (`3×3`) حول محور `x` (المستقيم `y = 0`) هي: `[[1, 0, 0], [0, -1, 0], [0, 0, 1]]`.',
          'عناصر القطر الرئيسي الثلاثة غير صفرية (`1, -1, 1`)، أما باقي العناصر خارج القطر فعددها `9 - 3 = 6` عناصر تساوي صفراً (`0`).'
        ]
      },
      {
        num: 11,
        section: 'Question 1: Objective (10 Marks)',
        type: 'mcq',
        q: 'In Computer Graphics, _________ produced when a line is generated as a series of pixel positions.',
        options: ['Polygon', 'Stair-step effect', 'Polyline', 'Depth'],
        correct: 1,
        origin: 'الفصل 3 (الجزء 1) · سلايد 8–9 — تأثير السلم المشرشر (Stair-step / Jaggies)',
        whyPoints: [
          'عند تمثيل خط مائل على شبكة بكسلات رقمية متقطعة يظهر التدرج المشرشر المعروف باسم تأثير السلم (`Stair-step effect` أو `Jaggies`).'
        ]
      },
      {
        num: 12,
        section: 'Question 1: Objective (10 Marks)',
        type: 'mcq',
        q: 'Color depth can be defined by _________ which can be displayed on a display unit',
        options: [
          'Bits per pixel',
          'Bytes per pixel',
          'Megabyte per pixel',
          'None of these'
        ],
        correct: 0,
        origin: 'الفصل 1 · سلايد 29–30 — عمق اللون (Color Depth)',
        whyPoints: [
          'عمق اللون (`Color depth`) يُقاس بعدد البتات المخصصة لكل بكسل (`Bits per pixel — bpp`) داخل الـ `Frame Buffer`.'
        ]
      },
      {
        num: 13,
        section: 'Question 1: Objective (10 Marks)',
        type: 'mcq',
        q: 'If an object allows most all light to pass through it then it is',
        options: ['transparent', 'opaque', 'translucent', 'clear'],
        correct: 0,
        origin: 'الفصل 2 · سلايد 41 — الشفافية والعتامة (Transparency & Opacity)',
        whyPoints: [
          'الجسم الذي يسمح بمرور معظم/كل الضوء من خلاله يُسمى شفافاً (`transparent`)؛ أما المعتم (`opaque`) فيمنع مرور الضوء، ونصف الشفاف (`translucent`) يمرر الضوء مشتتاً.'
        ]
      },
      {
        num: 14,
        section: 'Question 1: Objective (10 Marks)',
        type: 'mcq',
        q: 'Two successive translations are __________.',
        options: ['Multiplicative', 'Inverse', 'Subtractive', 'Additive'],
        correct: 3,
        origin: 'الفصل 4 · التحويلات المركبة (Composite 2D Transformations)',
        whyPoints: [
          'عند تطبيق إزاحتين متتاليتين نحصل على: `T(t_{x2}, t_{y2}) · T(t_{x1}, t_{y1}) = T(t_{x1} + t_{x2}, t_{y1} + t_{y2})`، أي أن الإزاحتين جمعيتان (`Additive`).',
          'للمقارنة السريعة: الانتقال (`Translation`) والدوران (`Rotation`) جمعيان (`Additive`)، بينما التحجيم (`Scaling`) ضربي (`Multiplicative`).'
        ]
      },
      {
        num: 15,
        section: 'Question 1: Objective (10 Marks)',
        type: 'mcq',
        q: 'The _________ functions enable us to communicate with the window system, to initialize our programs, and to deal with any errors that take place during the execution of our programs.',
        options: ['Attribute', 'Control', 'Viewing', 'Input'],
        correct: 1,
        origin: 'الفصل 2 · سلايد 10 — دوال التحكم (Control Functions)',
        whyPoints: [
          'التعريف النصي لدوال التحكم (`Control Functions`) في الفصل الثاني: التواصل مع نظام النوافذ وتهيئة البرامج ومعالجة الأخطاء.'
        ]
      },
      {
        num: 16,
        section: 'Question 1: True/False Items (Q16–Q18)',
        type: 'tf',
        q: 'Vector graphics is composed of Pixels.',
        options: ['True', 'False'],
        correct: 1,
        origin: 'الفصل 1 · سلايد 29 والفصل 2 · سلايد 13 — الفرق بين Raster و Vector Graphics',
        whyPoints: [
          'الإجابة `False`: الرسوميات النقطية (`Raster Graphics`) هي التي تتكون من بكسلات (`Pixels`)، أما الرسوميات المتجهية (`Vector Graphics`) فتتكون من معادلات ومسارات هندسية (نقاط وخطوط ومنحنيات) لا تفقد جودتها عند التكبير.'
        ]
      },
      {
        num: 17,
        section: 'Question 1: True/False Items (Q16–Q18)',
        type: 'tf',
        notIncluded: true,
        notIncludedReason: 'تعريف القطع الناقص (Ellipse) مش معانا في المنهج',
        q: 'Circle is defined as set of points such that the sum of the distances is same for all points.',
        options: ['True', 'False'],
        correct: 1,
        origin: 'الفصل 3 (الجزء 2 · سلايد 3 والجزء 3 · سلايد 3–5) — تعريف الدائرة مقابل القطع الناقص',
        whyPoints: [
          'الإجابة `False`: «مجموعة النقاط التي يكون مجموع بُعديها عن بؤرتين ثابتاً (`d_1 + d_2 = constant`)» هو تعريف **القطع الناقص (`Ellipse`)** وليس الدائرة!',
          'أما الدائرة (`Circle`) فهي مجموعة النقاط التي تبعد مسافة ثابتة واحدة (`r`) عن نقطة مركز واحدة `(x_c, y_c)`.'
        ]
      },
      {
        num: 18,
        section: 'Question 1: True/False Items (Q16–Q18)',
        type: 'tf',
        q: 'Two successive translations are not commutative.',
        options: ['True', 'False'],
        correct: 1,
        origin: 'الفصل 4 · خصائص التحويلات المركبة (Commutativity of Translations)',
        whyPoints: [
          'الإجابة `False`: بما أن `T(t_{x1}, t_{y1}) · T(t_{x2}, t_{y2}) = T(t_{x1} + t_{x2}, t_{y1} + t_{y2}) = T(t_{x2}, t_{y2}) · T(t_{x1}, t_{y1})` وعملية الجمع إبدالية، فإن الإزاحتين المتتاليتين **إبداليتان (`commutative`)**، وبالتالي عبارة `not commutative` خاطئة.'
        ]
      },
      {
        num: 19,
        section: 'Question 1: Objective (10 Marks)',
        type: 'mcq',
        q: '_________ scaling occurs if the scaling factors are greater than "1".',
        options: ['Magnification', 'Reduction', 'Non-Uniform', 'Uniform'],
        correct: 0,
        origin: 'الفصل 4 · التحويلات الهندسية ثنائية الأبعاد (2D Scaling)',
        whyPoints: [
          'عندما تكون معاملات التحجيم أكبر من الواحد (`s_x > 1, s_y > 1`) يكبر حجم الشكل ويحدث تكبير (`Magnification`).',
          'بينما إذا كانت أقل من الواحد (`0 < s_x, s_y < 1`) يحدث تصغير (`Reduction`).'
        ]
      },
      {
        num: 20,
        section: 'Question 1: Objective (10 Marks)',
        type: 'mcq',
        q: 'In _________ color systems, the primaries are usually complementary colors: cyan, magenta, and yellow.',
        options: ['Full', 'Additive', 'Subtractive', 'Solid'],
        correct: 2,
        origin: 'الفصل 2 · سلايد 36 — أنظمة الألوان الطرحية (Subtractive)',
        whyPoints: [
          'الألوان الأساسية المكملة (`Cyan, Magenta, Yellow`) هي أساس النظام اللوني الطرحي (`Subtractive color systems`).'
        ]
      },
      {
        num: 21,
        section: 'Question 2: Written Problem (10 Marks)',
        type: 'essay',
        q: 'Given a circle radius r = 8, and centered at the coordinate origin. Find the points on a circle of its first octant only.',
        promptAr: 'أعطيت دائرة نصف قطرها r = 8 ومركزها نقطة الأصل (0, 0). أوجد نقاط الدائرة في الثُمن الأول فقط باستخدام خوارزمية Midpoint Circle.',
        modelAnswerEn: [
          'Given: r = 8, center (x_c, y_c) = (0, 0).',
          'Step 1 — Starting point: (x_0, y_0) = (0, r) = (0, 8), with 2x_0 = 0 and 2y_0 = 16.',
          'Step 2 — Initial decision parameter: p_0 = 1 - r = 1 - 8 = -7.',
          'k = 0: p_0 = -7 < 0  =>  (1, 8), 2x = 2, 2y = 16,  p_1 = -7 + 2 + 1 = -4.',
          'k = 1: p_1 = -4 < 0  =>  (2, 8), 2x = 4, 2y = 16,  p_2 = -4 + 4 + 1 = 1.',
          'k = 2: p_2 = 1 >= 0  =>  (3, 7), 2x = 6, 2y = 14,  p_3 = 1 + 6 + 1 - 14 = -6.',
          'k = 3: p_3 = -6 < 0  =>  (4, 7), 2x = 8, 2y = 14,  p_4 = -6 + 8 + 1 = 3.',
          'k = 4: p_4 = 3 >= 0  =>  (5, 6), 2x = 10, 2y = 12, p_5 = 3 + 10 + 1 - 12 = 2.',
          'k = 5: p_5 = 2 >= 0  =>  (6, 5), 2x = 12, 2y = 10.',
          'Stop condition reached: x = 6 >= y = 5.',
          'First-octant pixels sequence: (0, 8), (1, 8), (2, 8), (3, 7), (4, 7), (5, 6), (6, 5).'
        ],
        modelAnswerTable: {
          headers: ['k', 'p_k', 'Decision', '(x_{k+1}, y_{k+1})', '2x_{k+1}', '2y_{k+1}'],
          rows: [
            ['Init', '—', 'Start (0, r)', '(0, 8)', '0', '16'],
            ['0', '-7', 'p_0 < 0 (y ثابتة)', '(1, 8)', '2', '16'],
            ['1', '-4', 'p_1 < 0 (y ثابتة)', '(2, 8)', '4', '16'],
            ['2', '1', 'p_2 ≥ 0 (y تقل 1)', '(3, 7)', '6', '14'],
            ['3', '-6', 'p_3 < 0 (y ثابتة)', '(4, 7)', '8', '14'],
            ['4', '3', 'p_4 ≥ 0 (y تقل 1)', '(5, 6)', '10', '12'],
            ['5', '2', 'p_5 ≥ 0 (y تقل 1)', '(6, 5)', '12', '10']
          ]
        },
        origin: 'الفصل 3 (الجزء 2) · سلايد 21–26 — خوارزمية Midpoint للدائرة',
        whyPoints: [
          'نبدأ من `(0, 8)` ومعامل القرار الابتدائي `p_0 = 1 - 8 = -7`.',
          'نطبّق قاعدة التحديث في كل خطوة: عند `p_k < 0` نستخدم `p_{k+1} = p_k + 2x_{k+1} + 1` مع ثبات `y`، وعند `p_k >= 0` نُنقِص `y` بمقدار `1` ونستخدم `p_{k+1} = p_k + 2x_{k+1} + 1 - 2y_{k+1}`.',
          'تتوقف الحلقة عندما `x >= y` عند النقطة `(6, 5)` (وهي انعكاس `(5, 6)` حول خط `y = x`)، وهو مطابق تماماً للحل الرسمي لميدتيرم 2024.'
        ]
      }
    ]
  };

  /* =========================================================================
   * 4. MIDTERM APRIL 2022 — MODEL A (PDF header: April 2022 · Model 2B)
   *    20 MCQ (Q1–Q10 standalone + Q11–Q20 Midpoint Circle r = 10 trace) = 20 Questions
   * ========================================================================= */
  root.CG_PAST_EXAMS['mid-2022-a'] = {
    id: 'mid-2022-a',
    kind: 'midterm',
    year: '2022',
    badgeCode: 'CS222 · MID 2022 (Model A)',
    shortTab: 'ميدتيرم 2022 (نموذج A)',
    shortTitle: 'ميدتيرم أبريل 2022 — نموذج A (ورقة Model 2B)',
    kicker: 'البرنامج العام · أبريل 2022 · نموذج A (Model 2B)',
    title: 'امتحان منتصف الفصل — أبريل 2022 (نموذج A)',
    metaLabel: '20 سؤالاً · 10 اختياري نظري + 10 اختياري تتبع مسألة الدائرة (r = 10) · 15 درجة',
    duration: 'ساعة واحدة (60 دقيقة)',
    questions: [
      {
        num: 1,
        section: 'Part 1: General Concepts (Q1–Q10)',
        type: 'mcq',
        q: '_________, of the frame buffer, defined as the number of bits that are used for each pixel.',
        options: ['The view', 'The GPU', 'The memory', 'The depth'],
        correct: 3,
        origin: 'الفصل 1 · سلايد 29–30 — عمق مخزن الإطار (Depth)',
        whyPoints: [
          'عمق مخزن الإطار (`The depth`) هو عدد البتات المخصصة لتمثيل كل بكسل داخل الـ `Frame Buffer`.'
        ]
      },
      {
        num: 2,
        section: 'Part 1: General Concepts (Q1–Q10)',
        type: 'mcq',
        q: 'In circle drawing algorithm we use ____________.',
        options: ['4-Symmetry', '2-Symmetry', '8-Symmetry', 'No Symmetry'],
        correct: 2,
        origin: 'الفصل 3 (الجزء 2) · سلايد 12–14 — التماثل الثماني للدائرة',
        whyPoints: [
          'خوارزمية رسم الدائرة تستغل التماثل الثماني (`8-Symmetry`) لحساب ثُمن واحد فقط وعكسه في باقي الأثمان السبعة.'
        ]
      },
      {
        num: 3,
        section: 'Part 1: General Concepts (Q1–Q10)',
        type: 'mcq',
        q: '_________ is the rigid body transformation that moves object without deformation.',
        options: ['Translation', 'Rotation', 'Scaling', 'Reflection'],
        correct: 0,
        origin: 'الفصل 4 · التحويلات الهندسية ثنائية الأبعاد (2D Translation — Hearn & Baker)',
        whyPoints: [
          'هذا التعريف الحرفي للانتقال (`Translation`) في مرجع المادة (`Hearn & Baker`): تحويل جسم صلب ينقل الكائن من موضع لآخر بدون تشويه (`moves objects without deformation`).',
          'مع أن الدوران (`Rotation`) أيضاً تحويل جسم صلب، إلا أن كلمة `moves` مع هذا النص الحرفي تعني `Translation`.'
        ]
      },
      {
        num: 4,
        section: 'Part 1: General Concepts (Q1–Q10)',
        type: 'mcq',
        q: "What is the formula for calculating the slope 'm' of a line?",
        options: ['m = dx / dy', 'm = dy / dx', 'y = mx + c', 'None of the above'],
        correct: 1,
        origin: 'الفصل 3 (الجزء 1) · سلايد 12 — قانون الميل',
        whyPoints: [
          'ميل الخط المستقيم هو التغير في `y` مقسوماً على التغير في `x`: `m = dy / dx`.'
        ]
      },
      {
        num: 5,
        section: 'Part 1: General Concepts (Q1–Q10)',
        type: 'mcq',
        q: 'The original coordinates of the point in polar coordinates are',
        options: [
          "X' = r cos (ø +θ) and Y' = r cos (ø +θ)",
          "X' = r cos (ø +θ) and Y' = r sin (ø +θ)",
          "X' = r cos (ø +θ) and Y' = r cos (ø -θ)",
          "X' = r cos (ø +θ) and Y' = r sin (ø -θ)"
        ],
        correct: 1,
        origin: 'الفصل 4 · الدوران في الإحداثيات القطبية (2D Polar Rotation)',
        whyPoints: [
          'إحداثيات النقطة بعد الدوران بزاوية `θ` من الزاوية الأصلية `ø` هي: `X\' = r cos(ø + θ)` و `Y\' = r sin(ø + θ)`.',
          'تنبيه على نص السؤال: وردت كلمة `original coordinates` سهواً في الصياغة بينما الاختيارات جميعها للصورة بعد الدوران `(X\', Y\')`، والخيار الصحيح هو `(b)`.'
        ]
      },
      {
        num: 6,
        section: 'Part 1: General Concepts (Q1–Q10)',
        type: 'mcq',
        q: 'To generate a rotation, we must specify',
        options: [
          'Rotation angle θ',
          'Distance dx and dy',
          'Rotation distance',
          'All of the mentioned'
        ],
        correct: 0,
        origin: 'الفصل 4 · الدوران ثنائي الأبعاد (2D Rotation)',
        whyPoints: [
          'لتوليد دوران (`Rotation`) يجب تحديد زاوية الدوران `θ` (`Rotation angle θ`).'
        ]
      },
      {
        num: 7,
        section: 'Part 1: General Concepts (Q1–Q10)',
        type: 'mcq',
        q: 'The equation of a line, y = mx+b, b is ....... ',
        options: [
          'slope of a line the height at which the line crosses the x-axis.',
          'slope of a line the height at which the line crosses the y-axis.',
          'constant',
          'slope of a line'
        ],
        correct: 1,
        origin: 'الفصل 3 (الجزء 1) · سلايد 11–12 — معادلة الخط المستقيم',
        whyPoints: [
          'المعامل `b` هو الجزء المقطوع من محور الصادات (`the height at which the line crosses the y-axis`).',
          'تنبيه مطبعي: تكررت عبارة `slope of a line` سهواً في بداية الاختيار `(b)` في الورقة الأصلية، وهو الاختيار المعتمد رسمياً.'
        ]
      },
      {
        num: 8,
        section: 'Part 1: General Concepts (Q1–Q10)',
        type: 'mcq',
        q: 'The _________ functions enable us to communicate with the window system, to initialize our programs, and to deal with any errors that take place during the execution of our programs.',
        options: ['Attribute', 'Control', 'Viewing', 'Input'],
        correct: 1,
        origin: 'الفصل 2 · سلايد 10 — دوال التحكم (Control Functions)',
        whyPoints: [
          'دوال التحكم (`Control Functions`) هي المسؤولة عن التواصل مع نظام النوافذ وتهيئة البرامج ومعالجة الأخطاء.'
        ]
      },
      {
        num: 9,
        section: 'Part 1: General Concepts (Q1–Q10)',
        type: 'mcq',
        q: "If a line is to be drawn from (2,3) to (5,8) using Bresenham's line drawing algorithm, the third point to be plotted is .......",
        options: ['(3,5)', '(3,6)', '(4,7)', '(4,8)'],
        correct: 0,
        origin: 'الفصل 3 (الجزء 1) · سلايد 25–26 — خوارزمية Bresenham للميل الأكبر من 1',
        whyPoints: [
          '`Δx = 3` و `Δy = 5` إذن `m = 5/3 > 1`، ونبدأ بـ `p_0 = 2Δx - Δy = 6 - 5 = 1`.',
          'النقطة الأولى: `(2, 3)` ← النقطة الثانية (`p_0 = 1 >= 0`): `(3, 4)` و `p_1 = 1 + 6 - 10 = -3` ← النقطة الثالثة (`p_1 = -3 < 0`): `(3, 5)`.'
        ]
      },
      {
        num: 10,
        section: 'Part 1: General Concepts (Q1–Q10)',
        type: 'mcq',
        q: 'In Computer Graphics, an _________ for interfacing with graphic system can contain hundreds of individual functions.',
        options: ['Polygon', 'Image/Raster', 'API', 'Depth'],
        correct: 2,
        origin: 'الفصل 1 · سلايد 57 والفصل 2 · سلايد 5 — Graphics API',
        whyPoints: [
          'واجهة برمجة التطبيقات (`API`) هي الوسيط البرمجي مع نظام الرسوميات وتحتوي عادةً على مئات الدوال.'
        ]
      },
      {
        num: 11,
        section: 'Part 2: Midpoint Circle Trace r = 10 (Q11–Q20)',
        context: "Use the Midpoint circle-drawing algorithm to digitize the pixel along the circular path with radius r = 10 centered at the coordinate origin. Use the point (0, 10) as a starting point. Choose the correct answers. (Hint: k is a non-negative integer refers to step' number starting with k = 0 and p_k is the decision parameter).",
        type: 'mcq',
        q: 'For k = 0, the value of the decision parameter, p₀ is:',
        options: ['-9', '-6', '9', '6'],
        correct: 0,
        origin: 'الفصل 3 (الجزء 2) · سلايد 21 و25 — حساب معامل القرار الابتدائي (r = 10)',
        whyPoints: [
          'معامل القرار الابتدائي لنصف قطر صحيح هو: `p_0 = 1 - r = 1 - 10 = -9`.'
        ]
      },
      {
        num: 12,
        section: 'Part 2: Midpoint Circle Trace r = 10 (Q11–Q20)',
        context: 'Midpoint Circle Algorithm: r = 10, center (0, 0), starting point (0, 10).',
        type: 'mcq',
        q: 'For k = 1, what is the generated pixel position?',
        options: ['(2,12)', '(2,10)', '(2,11)', '(1,11)'],
        correct: 1,
        origin: 'الفصل 3 (الجزء 2) · سلايد 26 — جدول تتبع الدائرة (r = 10, k = 1)',
        whyPoints: [
          'عند `k = 0`: `p_0 = -9 < 0` فالبكسل المولّد هو `(x_1, y_1) = (1, 10)` ثم `p_1 = -9 + 2(1) + 1 = -6`.',
          'عند `k = 1`: بما أن `p_1 = -6 < 0` تزيد `x` بمقدار `1` وتظل `y` ثابتة، فيكون البكسل المولّد `(x_2, y_2) = (2, 10)`.'
        ]
      },
      {
        num: 13,
        section: 'Part 2: Midpoint Circle Trace r = 10 (Q11–Q20)',
        context: 'Midpoint Circle Algorithm: r = 10, center (0, 0), starting point (0, 10).',
        type: 'mcq',
        q: 'For k = 2, the value of the decision parameter, p₂ is:',
        options: ['-1', '-3', '6', '2'],
        correct: 0,
        origin: 'الفصل 3 (الجزء 2) · سلايد 26 — جدول تتبع الدائرة (r = 10, k = 2)',
        whyPoints: [
          'لأن `p_1 = -6 < 0` وبعدها وصلنا إلى `(x_2, y_2) = (2, 10)`، نحدّث معامل القرار: `p_2 = p_1 + 2x_2 + 1 = -6 + 2(2) + 1 = -1`.'
        ]
      },
      {
        num: 14,
        section: 'Part 2: Midpoint Circle Trace r = 10 (Q11–Q20)',
        context: 'Midpoint Circle Algorithm: r = 10, center (0, 0), starting point (0, 10).',
        type: 'mcq',
        q: 'For k = 2, what is the generated pixel position?',
        options: ['(3,12)', '(3,11)', '(3,10)', '(2,13)'],
        correct: 2,
        origin: 'الفصل 3 (الجزء 2) · سلايد 26 — جدول تتبع الدائرة (r = 10, k = 2)',
        whyPoints: [
          'بما أن `p_2 = -1 < 0`، نزيد `x` بواحد لتصبح `3` وتبقى `y = 10` بدون تغيير، إذن النقطة هي `(x_3, y_3) = (3, 10)`.'
        ]
      },
      {
        num: 15,
        section: 'Part 2: Midpoint Circle Trace r = 10 (Q11–Q20)',
        context: 'Midpoint Circle Algorithm: r = 10, center (0, 0), starting point (0, 10).',
        type: 'mcq',
        q: 'For k = 3, the value of the decision parameter, p₃ is:',
        options: ['5', '7', '6', '-6'],
        correct: 2,
        origin: 'الفصل 3 (الجزء 2) · سلايد 26 — جدول تتبع الدائرة (r = 10, k = 3)',
        whyPoints: [
          'من الخطوة السابقة كان `p_2 = -1 < 0` والنقطة `(3, 10)`، إذن `p_3 = p_2 + 2x_3 + 1 = -1 + 2(3) + 1 = 6`.'
        ]
      },
      {
        num: 16,
        section: 'Part 2: Midpoint Circle Trace r = 10 (Q11–Q20)',
        context: 'Midpoint Circle Algorithm: r = 10, center (0, 0), starting point (0, 10).',
        type: 'mcq',
        q: 'For k = 3, what is the generated pixel position?',
        options: ['(4,10)', '(4,8)', '(5,9)', '(4,9)'],
        correct: 3,
        origin: 'الفصل 3 (الجزء 2) · سلايد 26 — جدول تتبع الدائرة (r = 10, k = 3)',
        whyPoints: [
          'بما أن `p_3 = 6 >= 0`، نزيد `x` بمقدار `1` ونُنقص `y` بمقدار `1`: `(x_4, y_4) = (3 + 1, 10 - 1) = (4, 9)`.'
        ]
      },
      {
        num: 17,
        section: 'Part 2: Midpoint Circle Trace r = 10 (Q11–Q20)',
        context: 'Midpoint Circle Algorithm: r = 10, center (0, 0), starting point (0, 10).',
        type: 'mcq',
        q: 'For k = 4, what is the generated pixel position?',
        options: ['(4,10)', '(5,9)', '(5,8)', '(6,9)'],
        correct: 1,
        origin: 'الفصل 3 (الجزء 2) · سلايد 26 — جدول تتبع الدائرة (r = 10, k = 4)',
        whyPoints: [
          'أولاً نحسب `p_4` بعد نزول `y` في `k = 3`: `p_4 = p_3 + 2x_4 + 1 - 2y_4 = 6 + 2(4) + 1 - 2(9) = 6 + 8 + 1 - 18 = -3`.',
          'بما أن `p_4 = -3 < 0`، تزيد `x` وتظل `y` ثابتة، فالبكسل هو `(x_5, y_5) = (5, 9)`.'
        ]
      },
      {
        num: 18,
        section: 'Part 2: Midpoint Circle Trace r = 10 (Q11–Q20)',
        context: 'Midpoint Circle Algorithm: r = 10, center (0, 0), starting point (0, 10).',
        type: 'mcq',
        q: 'For k = 5, the value of the decision parameter, p₅ is:',
        options: ['7', '-8', '8', '-6'],
        correct: 2,
        origin: 'الفصل 3 (الجزء 2) · سلايد 26 — جدول تتبع الدائرة (r = 10, k = 5)',
        whyPoints: [
          'بما أن `p_4 = -3 < 0` وكانت النقطة `(5, 9)`، نحسب `p_5 = p_4 + 2x_5 + 1 = -3 + 2(5) + 1 = 8`.'
        ]
      },
      {
        num: 19,
        section: 'Part 2: Midpoint Circle Trace r = 10 (Q11–Q20)',
        context: 'Midpoint Circle Algorithm: r = 10, center (0, 0), starting point (0, 10).',
        type: 'mcq',
        q: 'For k = 5, what is the generated pixel position?',
        options: ['(5,8)', '(7,7)', '(6,8)', '(6,7)'],
        correct: 2,
        origin: 'الفصل 3 (الجزء 2) · سلايد 26 — جدول تتبع الدائرة (r = 10, k = 5)',
        whyPoints: [
          'بما أن `p_5 = 8 >= 0`، نزيد `x` بمقدار `1` وننقص `y` بمقدار `1`: `(x_6, y_6) = (5 + 1, 9 - 1) = (6, 8)`.'
        ]
      },
      {
        num: 20,
        section: 'Part 2: Midpoint Circle Trace r = 10 (Q11–Q20)',
        context: 'Midpoint Circle Algorithm: r = 10, center (0, 0), starting point (0, 10).',
        type: 'mcq',
        q: 'For k = 6, the value of the decision parameter, p₆ is:',
        options: ['4', '3', '5', '6'],
        correct: 2,
        origin: 'الفصل 3 (الجزء 2) · سلايد 26 — جدول تتبع الدائرة (r = 10, k = 6)',
        whyPoints: [
          'بما أن `p_5 = 8 >= 0` والنقطة `(6, 8)`، نستخدم قاعدة التحديث الكاملة: `p_6 = p_5 + 2x_6 + 1 - 2y_6 = 8 + 2(6) + 1 - 2(8) = 8 + 12 + 1 - 16 = 5`.'
        ]
      }
    ]
  };

  /* =========================================================================
   * 5. MIDTERM MODEL B (File: Mid 2022 - Model B / Header: April 2023 IT201 Model 1A)
   *    15 MCQ + 5 True/False + 1 Written Bresenham Line (2,3) -> (5,8) = 21 Questions
   * ========================================================================= */
  root.CG_PAST_EXAMS['mid-2022-b'] = {
    id: 'mid-2022-b',
    kind: 'midterm',
    year: '2022',
    badgeCode: 'IT201 · MID 2022/2023 (Model B)',
    shortTab: 'ميدتيرم 2022 (نموذج B)',
    shortTitle: 'ميدتيرم نموذج B (ورقة أبريل 2023 · IT201 Model 1A)',
    kicker: 'البرنامج العام · نموذج B (IT201 · أبريل 2023 · Model 1A)',
    title: 'امتحان منتصف الفصل — نموذج B (IT201)',
    metaLabel: '21 سؤالاً · 15 اختياري + 5 صح/خطأ + مسألة خط Bresenham من (2,3) إلى (5,8)',
    duration: 'ساعة واحدة (60 دقيقة)',
    questions: [
      {
        num: 1,
        section: 'Q1: MCQ (10 Marks)',
        type: 'mcq',
        q: 'The equation of a line, y = mx+b, b is ....... ',
        options: [
          'slope of a line the height at which the line crosses the x-axis.',
          'constant',
          'slope of a line the height at which the line crosses the y-axis.',
          'slope of a line'
        ],
        correct: 2,
        origin: 'الفصل 3 (الجزء 1) · سلايد 11–12 — معادلة الخط المستقيم',
        whyPoints: [
          'في معادلة الخط `y = mx + b` يمثل `b` الجزء المقطوع من محور `y` (`the height at which the line crosses the y-axis`).',
          'تنبيه: نفس الخطأ المطبعي المتكرر في الورقة بلصق عبارة `slope of a line` في بداية `(c)`، والخيار المعتمد رسمياً هو `(c)`.'
        ]
      },
      {
        num: 2,
        section: 'Q1: MCQ (10 Marks)',
        type: 'mcq',
        q: 'The basic attributes of a straight line segment are',
        options: ['Type', 'Width', 'Color', 'All of these'],
        correct: 3,
        origin: 'الفصل 2 · سلايد 30–31 — خصائص الخط المستقيم (Line Attributes)',
        whyPoints: [
          'الخصائص الأساسية الثلاث للقطعة المستقيمة هي: نوع الخط (`Type`: متصل/متقطع/منقط)، وسُمكه (`Width`)، ولونه (`Color`)، إذن الإجابة `All of these`.'
        ]
      },
      {
        num: 3,
        section: 'Q1: MCQ (10 Marks)',
        type: 'mcq',
        q: "During a circle creation using Bresenham's algorithm, it is usually simple to generate a circle?",
        options: [
          'One octant first and other by successive translation',
          'One octant first and other by successive reflection',
          'Both A and B',
          'None of the above mentioned'
        ],
        correct: 1,
        origin: 'الفصل 3 (الجزء 2) · سلايد 12–14 — التماثل الثماني بالانعكاس',
        whyPoints: [
          'نولّد ثُمن واحد فقط أولاً ثم نحصل على الأثمان السبعة الأخرى عن طريق الانعكاس المتتالي (`successive reflection`) حول خط `y = x` ومحوري `x` و `y`.',
          'الانتقال (`translation`) يحرك الشكل بنفس اتجاهه ولا يقلبه، لذلك لا يولّد باقي أجزاء الدائرة!'
        ]
      },
      {
        num: 4,
        section: 'Q1: MCQ (10 Marks)',
        type: 'mcq',
        q: 'RGB color model is used for -',
        options: ['Painting', 'Sketching', 'Printing', 'Computer display'],
        correct: 3,
        origin: 'الفصل 2 · سلايد 35 — نظام RGB للشاشات',
        whyPoints: [
          'نموذج الألوان الجمعي `RGB` مخصص لشاشات العرض (`Computer display`).'
        ]
      },
      {
        num: 5,
        section: 'Q1: MCQ (10 Marks)',
        type: 'mcq',
        q: "In 2D-translation, a point (x, y) can move to the new position (x', y') by using the equation",
        options: [
          "x'=x+dx and y'=y+dx",
          "x'=x+dx and y'=y+dy",
          "X'=x+dy and Y'=y+dx",
          "X'=x-dx and y'=y-dy"
        ],
        correct: 1,
        origin: 'الفصل 4 · معادلات الانتقال ثنائي الأبعاد (2D Translation)',
        whyPoints: [
          'في الإزاحة ثنائية الأبعاد (`2D Translation`) نضيف مسافة الإزاحة الأفقية `dx` إلى `x` والعمودية `dy` إلى `y`: `x\' = x + dx` و `y\' = y + dy`.'
        ]
      },
      {
        num: 6,
        section: 'Q1: MCQ (10 Marks)',
        type: 'mcq',
        q: 'The intersection of primary colors in the CMYK color model will generate the _________',
        options: ['Green color', 'White color', 'Black color', 'Dark red'],
        correct: 2,
        origin: 'الفصل 2 · سلايد 36–37 — تقاطع ألوان CMYK',
        whyPoints: [
          'تقاطع الألوان الأساسية في النظام الطرحي `CMYK` يمتص كل الضوء ويولّد اللون الأسود (`Black color`).'
        ]
      },
      {
        num: 7,
        section: 'Q1: MCQ (10 Marks)',
        type: 'mcq',
        q: 'Which is the correct circle equation?',
        options: [
          '(x - x_c) + (y - y_c) = r²',
          '(x - x_c)² + (y - y_c)² = r²',
          '(x - x_c)² + (y - y_c)² = r',
          'None of these'
        ],
        correct: 1,
        origin: 'الفصل 3 (الجزء 2) · سلايد 4 — معادلة الدائرة',
        whyPoints: [
          'المعادلة الديكارتية الصحيحة للدائرة التي مركزها `(x_c, y_c)` ونصف قطرها `r` هي `(x - x_c)^2 + (y - y_c)^2 = r^2`.'
        ]
      },
      {
        num: 8,
        section: 'Q1: MCQ (10 Marks)',
        type: 'mcq',
        q: 'Equation of initial decision parameter for the Bresenham line algorithm is :',
        options: [
          'p₀ = Δy - Δx',
          'p₀ = 2 Δy - Δx',
          'p₀ = 2 Δy - 2 Δx',
          'p₀ = Δy - 2 Δx'
        ],
        correct: 1,
        origin: 'الفصل 3 (الجزء 1) · سلايد 25 — معامل القرار الابتدائي للخط',
        whyPoints: [
          'معامل القرار الابتدائي لخوارزمية `Bresenham` للخط المستقيم (عند `0 < m < 1`) هو `p_0 = 2Δy - Δx`.'
        ]
      },
      {
        num: 9,
        section: 'Q1: MCQ (10 Marks)',
        type: 'mcq',
        q: 'To change the position of a circle or ellipse we translate',
        options: [
          'Center coordinates',
          'Outline coordinates',
          'Center coordinates and redraw the figure in new location',
          'All of the mentioned'
        ],
        correct: 2,
        origin: 'الفصل 4 · إزاحة الدوائر والقطع الناقص',
        whyPoints: [
          'نزيح إحداثيات المركز فقط إلى الموقع الجديد ثم نعيد رسم الدائرة أو القطع الناقص بنفس أبعاده (`Center coordinates and redraw the figure in new location`).'
        ]
      },
      {
        num: 10,
        section: 'Q1: MCQ (10 Marks)',
        type: 'mcq',
        q: 'Display card is used for the purpose of',
        options: [
          'Sending graphics data to input unit',
          'Sending graphics data to output unit',
          'Receiving graphics data from output unit',
          'None of these'
        ],
        correct: 1,
        origin: 'الفصل 1 · سلايد 27–33 — كارت الشاشة ونظام الإخراج (Display Card / GPU)',
        whyPoints: [
          'كارت الشاشة (`Display card / Graphics card`) يعالج بيانات الرسوميات ويرسل إشارة الصورة من مخزن الإطار إلى وحدة الإخراج أي الشاشة (`Sending graphics data to output unit`).'
        ]
      },
      {
        num: 11,
        section: 'Q1: MCQ (10 Marks)',
        type: 'mcq',
        q: '_________ is a rigid body transformation that moves objects without deformation.',
        options: ['Rotation', 'Scaling', 'Translation', 'All of the mentioned'],
        correct: 2,
        origin: 'الفصل 4 · تعريف الانتقال (2D Translation)',
        whyPoints: [
          'الانتقال (`Translation`) هو تحويل جسم صلب ينقل الكائن دون أي تغيير في حجمه أو شكله (`moves objects without deformation`).'
        ]
      },
      {
        num: 12,
        section: 'Q1: MCQ (10 Marks)',
        type: 'mcq',
        q: 'Color depth can be defined by _________ which can be displayed on a display unit',
        options: [
          'Bits per pixel',
          'Bytes per pixel',
          'Megabyte per pixel',
          'None of these'
        ],
        correct: 0,
        origin: 'الفصل 1 · سلايد 29–30 — عمق اللون',
        whyPoints: [
          'يُعرَّف عمق اللون (`Color depth`) بعدد البتات لكل بكسل (`Bits per pixel`).'
        ]
      },
      {
        num: 13,
        section: 'Q1: MCQ (10 Marks)',
        type: 'mcq',
        q: 'Equation of initial decision parameter for the midpoint circle algorithm is :',
        options: ['p₀ = 1 - r', 'p₀ = 1 + r', 'p₀ = 1 + 2r', 'p₀ = 1 - 2r'],
        correct: 0,
        origin: 'الفصل 3 (الجزء 2) · سلايد 21 — معامل القرار الابتدائي للدائرة',
        whyPoints: [
          'معامل القرار الابتدائي في خوارزمية `Midpoint Circle` هو `p_0 = 5/4 - r`، ولأن نصف القطر `r` عدد صحيح يتم تقريبه إلى `p_0 = 1 - r` للعمل بالأعداد الصحيحة فقط.'
        ]
      },
      {
        num: 14,
        section: 'Q1: MCQ (10 Marks)',
        type: 'mcq',
        q: 'Two successive translations are _________',
        options: ['Multiplicative', 'Inverse', 'Subtractive', 'Additive'],
        correct: 3,
        origin: 'الفصل 4 · التحويلات المركبة (Successive Translations)',
        whyPoints: [
          'إزاحتان متتاليتان تُجمعان معاً في إزاحة واحدة (`Additive`): `T(tx1, ty1) · T(tx2, ty2) = T(tx1 + tx2, ty1 + ty2)`.'
        ]
      },
      {
        num: 15,
        section: 'Q1: MCQ (10 Marks)',
        type: 'mcq',
        q: 'An efficient transformation method which produces a parallel mirror image of an object is also referred as,',
        options: ['Rotation', 'Reflection', 'Shear', 'All of the mentioned above'],
        correct: 1,
        origin: 'الفصل 4 · التحويلات الهندسية: الانعكاس (2D Reflection)',
        whyPoints: [
          'التحويل الذي يُنتج صورة مرآوية (`mirror image`) للكائن حول محور أو خط يُسمى الانعكاس (`Reflection`).'
        ]
      },
      {
        num: 16,
        section: 'Q2: True or False (5 Marks)',
        type: 'tf',
        q: 'If the scaling factors values sx and sy are assigned to the same value then nonuniform scaling is produced.',
        options: ['True', 'False'],
        correct: 1,
        origin: 'الفصل 4 · التحجيم المنتظم مقابل غير المنتظم (Uniform vs Non-Uniform Scaling)',
        whyPoints: [
          'الإجابة `False`: عندما يتساوى معاملا التحجيم (`s_x = s_y`) ينتج **تحجيم منتظم (`Uniform scaling`)** يحافظ على نسب الشكل بدون تشويه؛ أما التحجيم غير المنتظم (`Non-uniform scaling`) فيحدث عندما `s_x ≠ s_y`.'
        ]
      },
      {
        num: 17,
        section: 'Q2: True or False (5 Marks)',
        type: 'tf',
        q: 'Positive values for the rotation angle θ defines Counterclockwise rotations about the pivot point.',
        options: ['True', 'False'],
        correct: 0,
        origin: 'الفصل 4 · اتجاه زاوية الدوران (Rotation Direction Convention)',
        whyPoints: [
          'الإجابة `True`: حسب الاتفاق القياسي في الرياضيات والرسوميات، الزاوية الموجبة (`θ > 0`) تعني الدوران عكس عقارب الساعة (`Counterclockwise`)، بينما الزاوية السالبة (`θ < 0`) تعني الدوران مع عقارب الساعة (`Clockwise`).'
        ]
      },
      {
        num: 18,
        section: 'Q2: True or False (5 Marks)',
        type: 'tf',
        q: 'If the scaling factors values sx and sy < 1 then, It reduces the size of object.',
        options: ['True', 'False'],
        correct: 0,
        origin: 'الفصل 4 · التكبير والتصغير في التحجيم (2D Scaling)',
        whyPoints: [
          'الإجابة `True`: إذا كانت قيم معاملات التحجيم أقل من `1` (وموجبة: `0 < s_x, s_y < 1`) فإنها تصغّر حجم الكائن (`Reduces the size`) وتقرّبه من نقطة الأصل.'
        ]
      },
      {
        num: 19,
        section: 'Q2: True or False (5 Marks)',
        type: 'tf',
        q: 'In color raster system, the number of color choices available depends on amount of storage provided per pixel in a frame buffer.',
        options: ['True', 'False'],
        correct: 0,
        origin: 'الفصل 1 · سلايد 29–31 — علاقة عدد الألوان بعمق مخزن الإطار',
        whyPoints: [
          'الإجابة `True`: عدد الألوان المتاحة يساوي `2^k` حيث `k` هو عدد البتات (مساحة التخزين) المخصصة لكل بكسل في الـ `Frame Buffer`.'
        ]
      },
      {
        num: 20,
        section: 'Q2: True or False (5 Marks)',
        type: 'tf',
        q: 'Vector graphics is composed of Pixels.',
        options: ['True', 'False'],
        correct: 1,
        origin: 'الفصل 1 · سلايد 29 والفصل 2 · سلايد 13 — Raster vs Vector Graphics',
        whyPoints: [
          'الإجابة `False`: الرسوميات النقطية (`Raster graphics`) هي التي تتكون من بكسلات، بينما الـ `Vector graphics` تعتمد على وصف رياضي للخطوط والمنحنيات.'
        ]
      },
      {
        num: 21,
        section: 'Q3: Written Problem (10 Marks)',
        type: 'essay',
        q: "Using Bresenham's algorithm, generate the coordinates of the pixels that lie on a line segment having the endpoints (2, 3) and (5, 8).",
        promptAr: 'استخدم خوارزمية Bresenham للخط المستقيم لتوليد إحداثيات البكسلات الواقعة على القطعة المستقيمة بين النقطتين (2, 3) و (5, 8) (لاحظ أن الميل هنا أكبر من 1!).',
        modelAnswerEn: [
          'Given endpoints: (x_0, y_0) = (2, 3) and (x_end, y_end) = (5, 8).',
          'Step 1 — Compute differences and slope:',
          '  Δx = 5 - 2 = 3,  Δy = 8 - 3 = 5,  m = Δy / Δx = 5 / 3 > 1 (steep slope!).',
          'Step 2 — Because m > 1, swap the roles of x and y: increment y by 1 at every step and decide whether to increment x.',
          '  Constants: 2Δx = 6,  2Δy = 10,  2Δx - 2Δy = 6 - 10 = -4.',
          '  Initial decision parameter: p_0 = 2Δx - Δy = 2(3) - 5 = 1.',
          '  Plot initial endpoint: (2, 3).',
          'Step 3 — Iterate Δy = 5 times (k = 0 to 4):',
          '  k = 0: p_0 = 1 >= 0  =>  x = 2 + 1 = 3, y = 3 + 1 = 4  =>  Plot (3, 4);  p_1 = p_0 + 2Δx - 2Δy = 1 + (-4) = -3.',
          '  k = 1: p_1 = -3 < 0  =>  x = 3 (same),  y = 4 + 1 = 5  =>  Plot (3, 5);  p_2 = p_1 + 2Δx = -3 + 6 = 3.',
          '  k = 2: p_2 = 3 >= 0  =>  x = 3 + 1 = 4, y = 5 + 1 = 6  =>  Plot (4, 6);  p_3 = p_2 + 2Δx - 2Δy = 3 + (-4) = -1.',
          '  k = 3: p_3 = -1 < 0  =>  x = 4 (same),  y = 6 + 1 = 7  =>  Plot (4, 7);  p_4 = p_3 + 2Δx = -1 + 6 = 5.',
          '  k = 4: p_4 = 5 >= 0  =>  x = 4 + 1 = 5, y = 7 + 1 = 8  =>  Plot (5, 8) (end point reached!).',
          'Final pixel sequence: (2, 3), (3, 4), (3, 5), (4, 6), (4, 7), (5, 8).'
        ],
        modelAnswerTable: {
          headers: ['k', 'p_k', 'Decision', 'Next Pixel (x, y)', 'p_{k+1}'],
          rows: [
            ['Init', '—', 'Start point', '(2, 3)', 'p_0 = 2(3) - 5 = 1'],
            ['0', '1', 'p_0 ≥ 0 (x++, y++)', '(3, 4)', '1 + (-4) = -3'],
            ['1', '-3', 'p_1 < 0 (x ثابتة, y++)', '(3, 5)', '-3 + 6 = 3'],
            ['2', '3', 'p_2 ≥ 0 (x++, y++)', '(4, 6)', '3 + (-4) = -1'],
            ['3', '-1', 'p_3 < 0 (x ثابتة, y++)', '(4, 7)', '-1 + 6 = 5'],
            ['4', '5', 'p_4 ≥ 0 (x++, y++)', '(5, 8)', 'وصلنا لنقطة النهاية']
          ]
        },
        origin: 'الفصل 3 (الجزء 1) · سلايد 25–26 — خوارزمية Bresenham لحالة الميل الحاد (m > 1)',
        whyPoints: [
          'أهم فخ في المسألة دي إن `Δx = 3` و `Δy = 5` يعني الميل `m = 5/3 > 1` (أكبر من 1)! فبدل ما نزيد `x` كل خطوة، بنبدّل الأدوار ونزيد `y` كل خطوة ونستخدم `p_0 = 2Δx - Δy = 1`.',
          'قواعد التحديث للميل الأكبر من 1: لو `p_k < 0` بتثبت `x` ونجمع `+2Δx` (`+6`)، ولو `p_k >= 0` بتزيد `x` بمقدار `1` ونجمع `2Δx - 2Δy` (`-4`).',
          'تصحيح خطأ شائع في الحلول المتداولة: في صورة الحل الطلابي المنتشرة للمسألة دي، الطالب أخطأ عند `p_4` وطرح `4` من `-1` (`-1 - 4 = -5`) رغم إن `p_3 = -1 < 0`، فانتهى غلط عند `(4, 8)`! الصح إننا نجمع `+2Δx = +6` فتكون `p_4 = -1 + 6 = 5 >= 0` ونصل بالضبط لنقطة النهاية الحقيقية `(5, 8)`.'
        ]
      }
    ]
  };

  /* =========================================================================
   * 6. MIDTERM NOVEMBER 2021 — AI PROGRAM (Model 1B)
   *    13 MCQ (Q1–Q13) + 2 True/False (Q14–Q15) = 15 Questions
   * ========================================================================= */
  root.CG_PAST_EXAMS['mid-2021-ai'] = {
    id: 'mid-2021-ai',
    kind: 'midterm',
    year: '2021',
    badgeCode: 'CS222 · MID 2021 (AI · 1B)',
    shortTab: 'ميدتيرم 2021 (AI)',
    shortTitle: 'ميدتيرم نوفمبر 2021 — برنامج الذكاء الاصطناعي (Model 1B)',
    kicker: 'برنامج الذكاء الاصطناعي · نوفمبر 2021 · د. هناء حمزة · نموذج 1B',
    title: 'امتحان منتصف الفصل — نوفمبر 2021 (الذكاء الاصطناعي · Model 1B)',
    metaLabel: '15 سؤالاً · 13 اختياري + 2 صح/خطأ · 15 درجة',
    duration: '30 دقيقة',
    questions: [
      {
        num: 1,
        section: 'MCQ (Q1–Q13)',
        type: 'mcq',
        q: 'In Computer Graphics, primitives could be separated into two classes: geometric primitives and ............... primitives.',
        options: ['Polygon', 'Image/Raster', 'Polyline', 'Depth'],
        correct: 1,
        origin: 'الفصل 2 · سلايد 13 — تصنيف البدائيات (Geometric vs Image/Raster Primitives)',
        whyPoints: [
          'تنقسم بدائيات الرسوميات إلى فئتين أساسيتين: بدائيات هندسية (`Geometric primitives`: نقاط وخطوط ومضلعات ومنحنيات) وبدائيات نقطية/صورية (`Image / Raster primitives`: مصفوفات البكسلات والـ `Bitmaps`).'
        ]
      },
      {
        num: 2,
        section: 'MCQ (Q1–Q13)',
        type: 'mcq',
        q: 'In Computer Graphics, if successive vertices (and line segments) are connected, this form is called ...............',
        options: ['Polygon', 'Image/Raster', 'Polyline', 'Depth'],
        correct: 2,
        origin: 'الفصل 2 · سلايد 15 — النقاط والخطوط المتصلة (Polylines)',
        whyPoints: [
          'عند توصيل مجموعة من الرؤوس المتتالية بقطع مستقيمة مفتوحة (`successive vertices connected`) يتكون خط منكسر متصل يُسمى `Polyline`.',
          'أما إذا أُغلق المسار ليعود آخر رأس إلى أول رأس ليحصر مساحة داخلية فعندها يصبح مضلعاً (`Polygon`).'
        ]
      },
      {
        num: 3,
        section: 'MCQ (Q1–Q13)',
        type: 'mcq',
        q: '..............., of the frame buffer, defined as the number of bits that are used for each pixel.',
        options: ['The view', 'The GPU', 'The memory', 'The depth'],
        correct: 3,
        origin: 'الفصل 1 · سلايد 29–30 — عمق مخزن الإطار (Frame Buffer Depth)',
        whyPoints: [
          'عمق مخزن الإطار (`The depth`) هو عدد البتات المخصصة لكل بكسل في الـ `Frame Buffer`.'
        ]
      },
      {
        num: 4,
        section: 'MCQ (Q1–Q13)',
        type: 'mcq',
        q: 'Using advanced Computer Graphics techniques, we can generate images by a computer that are ............... from photographs of real objects.',
        options: ['Remarkable', 'Notable', 'Indistinguishable', 'Variant'],
        correct: 2,
        origin: 'الفصل 1 · سلايد 38 — الصور الفيزيائية والصور الاصطناعية (Synthetic Images)',
        whyPoints: [
          'تتيح تقنيات الرسوميات المتقدمة توليد صور اصطناعية (`Synthetic images`) لا يمكن تمييزها عن الصور الفوتوغرافية الحقيقية (`Indistinguishable from photographs of real objects`).'
        ]
      },
      {
        num: 5,
        section: 'MCQ (Q1–Q13)',
        type: 'mcq',
        q: 'Which of the following is component of graphics systems?',
        options: [
          'Input devices',
          'Graphics Processing Unit',
          'Frame buffer',
          'All of the above'
        ],
        correct: 3,
        origin: 'الفصل 1 · سلايد 27–28 — مكونات نظام الرسوميات الستة',
        whyPoints: [
          'المكونات الأساسية لنظام الرسوميات تشمل: وحدات الإدخال (`Input devices`)، المعالج المركزي (`CPU`)، معالج الرسوميات (`GPU`)، الذاكرة (`Memory`)، مخزن الإطار (`Frame buffer`)، ووحدات الإخراج (`Output devices`) — إذن الإجابة `All of the above`.'
        ]
      },
      {
        num: 6,
        section: 'MCQ (Q1–Q13)',
        type: 'mcq',
        q: "Which of the following are true with respect to the Bresenham's algorithm?",
        options: [
          'It produces smooth polygons',
          'The results of this algorithm are 100 percent accurate.',
          "Due to integer operations, it's complexity gets reduced",
          'All of the above'
        ],
        correct: 2,
        origin: 'الفصل 3 (الجزء 1) · سلايد 14 — مزايا خوارزمية Bresenham',
        whyPoints: [
          'ميزة `Bresenham` الحقيقية أنها تستخدم العمليات الصحيحة (`integer operations`) فقط، مما يقلل التعقيد الحسابي ويزيد السرعة بشكل كبير.',
          'الاختيار `(a)` خطأ لأنها خوارزمية لرسم الخطوط/الدوائر وليست لتنعيم المضلعات، والاختيار `(b)` خطأ لأن أي رسم على شبكة بكسلات رقمية هو تقريب متقطع وليس دقيقاً بنسبة 100% مقارنة بالخط الرياضي المستمر.'
        ]
      },
      {
        num: 7,
        section: 'MCQ (Q1–Q13)',
        type: 'mcq',
        q: "What is the formula for calculating the slope 'm' of a line?",
        options: ['m = dx / dy', 'm = dy / dx', 'y = mx + c', 'None of the above'],
        correct: 1,
        origin: 'الفصل 3 (الجزء 1) · سلايد 12 — قانون الميل',
        whyPoints: [
          'قانون الميل هو `m = dy / dx = (y_2 - y_1) / (x_2 - x_1)`.'
        ]
      },
      {
        num: 8,
        section: 'MCQ (Q1–Q13)',
        type: 'mcq',
        q: '............... is the smallest addressable screen element.',
        options: ['dots', 'point', 'pixels', 'spot'],
        correct: 2,
        origin: 'الفصل 1 · سلايد 29 — تعريف البكسل (Pixel / Picture Element)',
        whyPoints: [
          'البكسل (`Pixel — Picture Element`) هو أصغر عنصر قابل للعنونة والتحكم فيه على شاشة العرض (`smallest addressable screen element`).'
        ]
      },
      {
        num: 9,
        section: 'MCQ (Q1–Q13)',
        type: 'mcq',
        q: 'The computer graphics allows _____ on pictures before displaying it.',
        options: [
          'rotation',
          'translation',
          'scaling and projections',
          'all of above'
        ],
        correct: 3,
        origin: 'الفصل 2 · سلايد 8 (دوال الرؤية والتحويلات) والفصل 4',
        whyPoints: [
          'أنظمة الرسوميات تتيح إجراء جميع التحويلات الهندسية والإسقاطات على الصور والكائنات قبل عرضها: الدوران (`rotation`)، والانتقال (`translation`)، والتحجيم والإسقاط (`scaling and projections`) — إذن `all of above`.'
        ]
      },
      {
        num: 10,
        section: 'MCQ (Q1–Q13)',
        type: 'mcq',
        q: 'The equation of a line, y = mx+b, b is _____',
        options: [
          'slope of a line the height at which the line crosses the x-axis.',
          'slope of a line the height at which the line crosses the y-axis.',
          'constant',
          'slope of a line'
        ],
        correct: 1,
        origin: 'الفصل 3 (الجزء 1) · سلايد 11–12 — معادلة الخط المستقيم',
        whyPoints: [
          'المعامل `b` هو الجزء المقطوع من محور `y` (`the height at which the line crosses the y-axis`).',
          'تنبيه مطبعي: نفس خطأ لصق `slope of a line` في بداية الاختيار `(b)` بالورقة الأصلية، والاختيار المعتمد رسمياً هو `(b)`.'
        ]
      },
      {
        num: 11,
        section: 'MCQ (Q1–Q13)',
        type: 'mcq',
        q: "In Bresenham's circle generation algorithm if (x, y) is the current pixel position then y-value of the next pixel position is :",
        options: ['Y or Y+1', 'Y alone', 'Y+1 or Y-1', 'Y or Y-1'],
        correct: 3,
        origin: 'الفصل 3 (الجزء 2) · سلايد 20–22 — تحديث الإحداثي y في خوارزمية الدائرة',
        whyPoints: [
          'في الثُمن الأول نتحرك من الأعلى `(0, r)` باتجاه اليمين والأسفل نحو خط `x = y`؛ فإذا كان `p_k < 0` تبقى `y` كما هي (`Y`)، وإذا كان `p_k >= 0` تقل بمقدار `1` (`Y - 1`). إذن الإجابة `Y or Y-1`.'
        ]
      },
      {
        num: 12,
        section: 'MCQ (Q1–Q13)',
        type: 'mcq',
        q: 'In circle drawing algorithm we use __________',
        options: ['4 Symmetry', '2 Symmetry', '8 Symmetry', 'No Symmetry'],
        correct: 2,
        origin: 'الفصل 3 (الجزء 2) · سلايد 12–14 — التماثل الثماني للدائرة',
        whyPoints: [
          'الدائرة تستخدم التماثل الثماني (`8 Symmetry`) لتقليل الحسابات 8 أضعاف.'
        ]
      },
      {
        num: 13,
        section: 'MCQ (Q1–Q13)',
        type: 'mcq',
        q: "In Bresenham's circle generation algorithms if (x, y) is the current pixel position then the x-value of the next pixel position is :",
        options: ['X', 'X-1', 'X+1', 'X+2'],
        correct: 2,
        origin: 'الفصل 3 (الجزء 2) · سلايد 22 — تحديث الإحداثي x في خوارزمية الدائرة',
        whyPoints: [
          'في الثُمن الأول (من `x = 0` إلى `x = y` باتجاه محور `X` الموجب)، تزداد قيمة `x` بمقدار `1` دائماً في كل خطوة بغض النظر عن إشارة `p_k`: `x_{k+1} = x_k + 1`.'
        ]
      },
      {
        num: 14,
        section: 'True/False (Q14–Q15)',
        type: 'tf',
        q: 'Properties that describe how an object should be rendered are called primitives.',
        options: ['True', 'False'],
        correct: 1,
        origin: 'الفصل 2 · سلايد 6–7 و30 — الفرق بين Primitives و Attributes',
        whyPoints: [
          'الإجابة `False`: الخصائص التي تصف «كيف» يُرسم الكائن (`how an object should be rendered`) تُسمى **الخصائص (`Attributes`)** وليست البدائيات (`Primitives`)، لأن البدائيات تصف «ماذا» يُرسم.'
        ]
      },
      {
        num: 15,
        section: 'True/False (Q14–Q15)',
        type: 'tf',
        q: 'Saturation, also called "Chroma," is a measure of the purity of a color or how sharp or dull the color appears.',
        options: ['True', 'False'],
        correct: 0,
        origin: 'الفصل 2 · سلايد 32–38 — خصائص اللون (Hue, Saturation / Chroma, Value)',
        whyPoints: [
          'الإجابة `True`: التشبع (`Saturation` أو `Chroma`) يقيس درجة نقاء اللون (`purity of a color`) ومدى حيويته أو بهتانه (`how sharp or dull`)؛ فكلما قل التشبع اقترب اللون من الرمادي، وكلما زاد أصبح نقياً ومشبعاً.'
        ]
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
