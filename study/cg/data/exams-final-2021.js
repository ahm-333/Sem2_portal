/* ============================================================================
   Official ZU-FCI Past Exams — Computer Graphics (CS222 / IT201)
   1) Final Exam June 16, 2021 (Model 2 · 2nd Year 2nd Term · 80 Questions · 80 Marks)
      -> root.CG_PAST_EXAMS['final-2021-june']
   2) Final Exam March 4, 2021 (Model 1 · 3rd Year 1st Term · 90 Questions · 90 Marks)
      -> root.CG_PAST_EXAMS['final-2021-march']
   COMPLETE 170 Verified Questions (80 + 90), including all reflection sections
   Independently solved and mathematically verified via Node.js
   ============================================================================ */
(function (root) {
  'use strict';

  root.CG_PAST_EXAMS = root.CG_PAST_EXAMS || {};

  /* --------------------------------------------------------------------------
     Shared Problem Contexts (so every grouped question is 100% self-contained)
     -------------------------------------------------------------------------- */
  const ROTATION_PIVOT_CONTEXT =
    'Derive the transformation matrix for counterclockwise rotation of an object about a general fixed point (xg, yg) using the rotation angle (θ) in the form: M = [[A1, A2, A3], [A4, A5, A6], [0, 0, 1]].';

  const ROTATION_PIVOT_NUM_CONTEXT =
    'Derive the transformation matrix for counterclockwise rotation of an object about a general fixed point (xg, yg) using angle (θ) in the form M = [[A1, A2, A3], [A4, A5, A6], [0, 0, 1]]. Evaluate with xg = 1, yg = 1, and θ = 45°.';

  const MIDPOINT_CIRCLE_R10_CONTEXT =
    'Use the Midpoint circle-drawing algorithm to digitize the pixel along the circular path with radius r = 10 centered at the coordinate origin. Use the point (0, 10) as a starting point. (Hint: k is a non-negative integer referring to step number starting with k = 0, and p_k is the decision parameter).';

  const REFLECTION_LINE_SYM_CONTEXT =
    'Suppose we want to reflect the vertices V1(1,1), V2(6,1), V3(6,6), V4(3,1), and V5(1,2) about the straight general line y = ax + b (Hint: Use the x-axis for the standard reflection). Derive the transformation matrix in the form [x\', y\', 1]^T = [[a11, a12, a13], [a21, a22, a23], [0, 0, 1]] [x, y, 1]^T, where tan(θ) = a.';

  const REFLECTION_LINE_NUM_CONTEXT =
    'Reflection about the general line y = ax + b using M = T(0,b) · R(θ) · Ref_x · R(-θ) · T(0,-b). Use a = 1 and b = 3 (line y = x + 3, θ = 45°), which simplifies to x\' = y - 3 and y\' = x + 3.';

  const BRESENHAM_LINE_CONTEXT =
    'Use Bresenham\'s line-drawing algorithm to digitize the line segment with endpoints (20, 10) and (30, 18). (Hint: k is a non-negative integer referring to step number starting with k = 0, and p_k is the decision parameter).';

  const BRESENHAM_ROT45_CONTEXT =
    'Use Bresenham\'s line-drawing algorithm to digitize the line segment from (20, 10) to (30, 18), then apply counter-clockwise rotation with an angle θ = 45° about the pivot point (0, 0): x\' = x·cos(45°) - y·sin(45°), y\' = x·sin(45°) + y·cos(45°). (Note: the top stem header prints 60°, while the rotation sub-heading explicitly specifies 45°, which all options follow.)';

  const DIRECTIONAL_SCALING_SYM_CONTEXT =
    'Suppose we want to apply scaling transformation defined by scaling parameters s1 and s2 along rotated axes (axis s1 at angle -θ below the +x axis, and axis s2 perpendicular to s1 in the first quadrant at angle 90° - θ) to scale the polygon V1(2,10), V2(6,4), V3(10,5), V4(12,12), V5(8,18), V6(3,16). Derive the matrix [x\', y\', 1]^T = [[a11, a12, 0], [a21, a22, 0], [0, 0, 1]] [x, y, 1]^T via M = R(-θ) · S(s1, s2) · R(θ).';

  const DIRECTIONAL_SCALING_NUM_CONTEXT =
    'Directional scaling with M = R(-θ) · S(s1, s2) · R(θ) for polygon V1(2,10), V2(6,4), V3(10,5), V4(12,12), V5(8,18), V6(3,16). Use s1 = 1, s2 = 2, and θ = 45° (giving M = [[1.5, 0.5, 0], [0.5, 1.5, 0], [0, 0, 1]]).';

  /* ==========================================================================
     EXAM 1: FINAL JUNE 16, 2021 — MODEL 2 (80 QUESTIONS: Q1–Q80)
     ========================================================================== */
  root.CG_PAST_EXAMS['final-2021-june'] = {
    id: 'final-2021-june',
    kind: 'final',
    year: '2021',
    badgeCode: 'CS222 · FINAL JUNE 2021',
    shortTab: 'فاينل يونيو 2021',
    shortTitle: 'امتحان الفاينل يونيو 2021 — كامل (Model 2)',
    kicker: 'امتحان نهاية الفصل الدراسي الثاني · 16 يونيو 2021 · Model 2',
    title: 'امتحان الفاينل الرسمي يونيو 2021 (80 سؤالاً) — جميع الأسئلة بالشرح والخطوات',
    metaLabel: 'يونيو 2021 · فاينل رسمي (80 سؤال)',
    duration: '3 ساعات',
    questions: [
      /* ----------------------------------------------------------------------
         QUESTION (I): CHOOSE THE CORRECT ANSWER (Q1 – Q20)
         ---------------------------------------------------------------------- */
      {
        num: 1,
        section: 'Question (I) · اختر الإجابة الصحيحة (Q1–Q20)',
        type: 'mcq',
        q: 'Finite sections of lines between two vertices called _________.',
        options: ['Line Segment', 'Point', 'Straight Line', 'Polygon'],
        correct: 0,
        origin: 'الفصل الثاني (Ch.2) · الأوليات الهندسية (Geometric Primitives)',
        whyPoints: [
          'الجزء المحدود من خط مستقيم بين رأسين (`two vertices`) يُسمّى **القطعة المستقيمة (`Line Segment`)**.',
          'على عكس الخط المستقيم اللانهائي (`Straight Line`)، تمتلك القطعة المستقيمة نقطتي بداية ونهاية محددتين.'
        ]
      },
      {
        num: 2,
        section: 'Question (I) · اختر الإجابة الصحيحة (Q1–Q20)',
        type: 'mcq',
        q: 'The usual rendering strategy of polygons is to start with a list of vertices and generate a set of triangles consistent with the polygon defined by the list—this process is known as _________.',
        options: ['Voxelization', 'Triangulation', 'Rendering', 'Filling'],
        correct: 1,
        origin: 'الفصل الثاني (Ch.2) · المضلعات والتثليث (Polygons & Triangulation)',
        whyPoints: [
          'عملية تقسيم المضلع انطلاقاً من قائمة رؤوسه (`list of vertices`) إلى مجموعة من المثلثات المتوافقة معه تُسمّى **التثليث (`Triangulation`)**.',
          'تعتمد عليها بطاقات الرسوميات لأن كل مثلث يكون دائماً بسيطاً ومحدباً ومستوياً (`Simple, Convex, Planar`).'
        ]
      },
      {
        num: 3,
        section: 'Question (I) · اختر الإجابة الصحيحة (Q1–Q20)',
        type: 'mcq',
        q: 'In _________ color systems, the primaries are usually complementary colors: cyan, magenta, and yellow.',
        options: ['Full', 'Additive', 'Subtractive', 'Solid'],
        correct: 2,
        origin: 'الفصل الثاني (Ch.2) · أنظمة الألوان الطرحية والجمعية (Color Systems)',
        whyPoints: [
          'في **أنظمة الألوان الطرحية (`Subtractive color systems`)** مثل الطباعة، تكون الألوان الأساسية هي الألوان المكملة: **السماوي والأرجواني والأصفر (`CMY: Cyan, Magenta, Yellow`)**.',
          'أما الأنظمة الجمعية (`Additive`) المستخدمة في الشاشات فتعتمد على الأحمر والأخضر والأزرق (`RGB`).'
        ]
      },
      {
        num: 4,
        section: 'Question (I) · اختر الإجابة الصحيحة (Q1–Q20)',
        type: 'mcq',
        q: 'Line drawing is accomplished by calculating _________ positions along the line path between two specified endpoint positions.',
        options: ['Complete', 'Intermediate', 'Subset', 'Filling'],
        correct: 1,
        origin: 'الفصل الثالث · الجزء 1 (Ch.3 Part 1) · خوارزميات رسم الخطوط (Line-Drawing Algorithms)',
        whyPoints: [
          'يتم رسم الخط المستقيم بحساب **المواضع البينية (`Intermediate positions`)** على طول مسار الخط بين نقطتي البداية والنهاية المحددتين.'
        ]
      },
      {
        num: 5,
        section: 'Question (I) · اختر الإجابة الصحيحة (Q1–Q20)',
        type: 'mcq',
        q: 'Digital devices display a _________ by plotting discrete points between the two endpoints.',
        options: ['Line segment', 'Polygons', 'Circumference', 'Y-Intercept'],
        correct: 0,
        origin: 'الفصل الثالث · الجزء 1 (Ch.3 Part 1) · تمثيل الخطوط على الشاشات الرقمية',
        whyPoints: [
          'تقوم الأجهزة الرقمية (`Digital devices`) بعرض **القطعة المستقيمة (`Line segment`)** عن طريق رسم نقاط متقطعة (`discrete points / pixels`) بين نقطتي النهاية.'
        ]
      },
      {
        num: 6,
        section: 'Question (I) · اختر الإجابة الصحيحة (Q1–Q20)',
        type: 'mcq',
        q: 'A computed line position of (10.48, 20.51), for example, would be converted to pixel position _________.',
        options: ['(11,21)', '(10.5,20.5)', '(10,20)', '(10,21)'],
        correct: 3,
        origin: 'الفصل الثالث · الجزء 1 (Ch.3 Part 1) · تقريب الإحداثيات إلى بكسلات الشاشة',
        whyPoints: [
          'نقرّب كل إحداثي لأقرب عدد صحيح (`round`): `round(10.48) = 10` لأن الجزء العشري `0.48 < 0.5`.',
          'و `round(20.51) = 21` لأن الجزء العشري `0.51 >= 0.5`، فتكون النتيجة **`(10, 21)`**.'
        ]
      },
      {
        num: 7,
        section: 'Question (I) · اختر الإجابة الصحيحة (Q1–Q20)',
        type: 'mcq',
        q: 'For the raster-graphics device-level algorithms, object positions are specified directly in _________ device coordinates.',
        options: ['Integer', 'Complex', 'Raster', 'Real'],
        correct: 0,
        origin: 'الفصل الثالث · الجزء 1 (Ch.3 Part 1) · إحداثيات الأجهزة النقطية (Integer Device Coordinates)',
        whyPoints: [
          'في خوارزميات الرسوميات النقطية على مستوى الجهاز (`device-level algorithms`)، تُحدَّد مواضع الكائنات مباشرةً باستخدام **إحداثيات صحيحة (`Integer device coordinates`)** لأن البكسلات مفهرسة بأعداد صحيحة.'
        ]
      },
      {
        num: 8,
        section: 'Question (I) · اختر الإجابة الصحيحة (Q1–Q20)',
        type: 'mcq',
        q: '_________ are referenced with integer values, so plotted positions may only approximate actual Line positions between two specified endpoints.',
        options: ['Screen Locations', 'Polygon', 'Endpoints', 'Virtual points'],
        correct: 0,
        origin: 'الفصل الثالث · الجزء 1 (Ch.3 Part 1) · مواقع الشاشة والتقريب النقطي',
        whyPoints: [
          '**مواقع الشاشة (`Screen Locations`)** يُشار إليها بقيم صحيحة (`integer values`)، ولذلك فإن المواضع المرسومة تقرّب فقط المواضع الرياضية الحقيقية للخط بين نقطتي النهاية.'
        ]
      },
      {
        num: 9,
        section: 'Question (I) · اختر الإجابة الصحيحة (Q1–Q20)',
        type: 'mcq',
        q: 'The characteristic _________ shape of raster lines is particularly noticeable on systems with low resolution.',
        options: ['Damage', 'Distortion', 'Irregular', 'Jaggie'],
        correct: 3,
        origin: 'الفصل الثالث · الجزء 1 (Ch.3 Part 1) · التعرّج النقطي (Stair-Step / Jaggies)',
        whyPoints: [
          'في المرجع (`Hearn & Baker`) يُوصف الشكل المميز للخطوط النقطية على الشاشات منخفضة الدقة بأنه شكل السلالم المتدرجة (`stair-step shape`)، ويُعرف هذا الشكل تحديداً باسم **التعرّج (`Jaggie / The Jaggies`)**.',
          'بناءً على الاختيارات الأربعة المتاحة في الامتحان، **`Jaggie`** هو المصطلح العلمي الصحيح الوحيد المعبّر عن هذه الظاهرة.'
        ]
      },
      {
        num: 10,
        section: 'Question (I) · اختر الإجابة الصحيحة (Q1–Q20)',
        type: 'mcq',
        q: 'In RGB color system, each pixel has separate red, green, and blue components that correspond to _________.',
        options: ['Locations in Memory', 'Screen', 'Raster', 'Full-Color'],
        correct: 0,
        origin: 'الفصل الثاني (Ch.2 · سلايد 39) · تمثيل ألوان RGB في الذاكرة',
        whyPoints: [
          'في نظام ألوان `RGB` (كما ورد نصاً في كتاب `Edward Angel` وسلايد 39 بالفصل الثاني)، يمتلك كل بكسل مكونات منفصلة للأحمر والأخضر والأزرق تقابل **مواقع في الذاكرة (`Locations in Memory`)** داخل مخزن الإطار (`Frame Buffer`).',
          'تنبيه مهم: اختيار `Full-Color` (الذي قد يظنه البعض صحيحاً) يصف عدد البتّات (`24-bit+`) وليس ما تقابله القنوات المنفصلة في البنية الداخلية للذاكرة.'
        ]
      },
      {
        num: 11,
        section: 'Question (I) · اختر الإجابة الصحيحة (Q1–Q20)',
        type: 'mcq',
        q: 'If there is no light source, the objects would be _________, and there would be nothing visible in our image.',
        options: ['Bright', 'Dark', 'Gray', 'Red'],
        correct: 1,
        origin: 'الفصل الأول (Ch.1) · تكوين الصورة ومصادر الضوء (Image Formation)',
        whyPoints: [
          'بدون وجود مصدر ضوء (`light source`) لن ينعكس أي ضوء من الأجسام إلى الكاميرا أو العين، فتبدو الأجسام **مظلمة (`Dark`)** ولا يظهر شيء في الصورة.'
        ]
      },
      {
        num: 12,
        section: 'Question (I) · اختر الإجابة الصحيحة (Q1–Q20)',
        type: 'mcq',
        q: '_________, which has wavelengths in the range of 350 to 780 nanometers (nm).',
        options: ['Gamma ray', 'The visible spectrum', 'Radio wave', 'X-Ray'],
        correct: 1,
        origin: 'الفصل الأول (Ch.1) · الطيف الكهرومغناطيسي والطيف المرئي',
        whyPoints: [
          '**الطيف المرئي (`The visible spectrum`)** الذي تدركه العين البشرية يمتد بأطوال موجية من `350 nm` (البنفسجي/الأزرق) إلى `780 nm` (الأحمر).'
        ]
      },
      {
        num: 13,
        section: 'Question (I) · اختر الإجابة الصحيحة (Q1–Q20)',
        type: 'mcq',
        q: 'The interface between an application program and a graphics system can specified through a set of functions that resides in a graphics library. These specifications are called the _________.',
        options: ['GUI', 'CAD', 'API', 'VSLI'],
        correct: 2,
        origin: 'الفصل الثاني (Ch.2) · واجهة برمجة التطبيقات الرسومية (Graphics API)',
        whyPoints: [
          'الواجهة البرمجية التي تربط البرنامج التطبيقي بنظام الرسوميات عبر مجموعة دوال داخل مكتبة رسومية تُسمّى **`API` (`Application Programmer\'s Interface`)** مثل `OpenGL`.'
        ]
      },
      {
        num: 14,
        section: 'Question (I) · اختر الإجابة الصحيحة (Q1–Q20)',
        type: 'mcq',
        q: 'The graphic functions divided into _________ major groups.',
        options: ['Four', 'Five', 'Six', 'Seven'],
        correct: 3,
        origin: 'الفصل الثاني (Ch.2 · سلايد 5) · المجموعات السبع لدوال الرسوميات',
        whyPoints: [
          'تنقسم الدوال الرسومية في واجهة `API` إلى **سبع مجموعات رئيسية (`Seven`)**: `Primitive`, `Attribute`, `Viewing`, `Transformation`, `Input`, `Control`, `Query`.'
        ]
      },
      {
        num: 15,
        section: 'Question (I) · اختر الإجابة الصحيحة (Q1–Q20)',
        type: 'mcq',
        q: 'The _________ functions define the low-level objects, or atomic entities that our system can display.',
        options: ['Primitive', 'Transformation', 'Viewing', 'Attribute'],
        correct: 0,
        origin: 'الفصل الثاني (Ch.2) · مجموعات الدوال الرسومية (Primitive Functions)',
        whyPoints: [
          '**دوال الأوليات (`Primitive functions`)** هي التي تعرّف الكائنات منخفضة المستوى أو الوحدات الذرية (`atomic entities`) التي يستطيع النظام عرضها مثل النقاط والخطوط والمضلعات.'
        ]
      },
      {
        num: 16,
        section: 'Question (I) · اختر الإجابة الصحيحة (Q1–Q20)',
        type: 'mcq',
        q: '_________ functions allow us to perform operations ranging from choosing the color with which we display a line segment, to picking a pattern with which to fill the inside of a polygon, to selecting a typeface for the titles on a graph.',
        options: ['Primitive', 'Transformation', 'Attribute', 'Viewing'],
        correct: 2,
        origin: 'الفصل الثاني (Ch.2) · مجموعات الدوال الرسومية (Attribute Functions)',
        whyPoints: [
          '**دوال الخصائص (`Attribute functions`)** تتحكم في مظهر الأوليات عند عرضها: مثل اختيار لون الخط، ونمط تعبئة المضلع (`fill pattern`)، ونوع الخط (`typeface`).'
        ]
      },
      {
        num: 17,
        section: 'Question (I) · اختر الإجابة الصحيحة (Q1–Q20)',
        type: 'mcq',
        q: 'One of the characteristics of a good API is that it provides the user with a set of _________ functions that allows her to carry out rotation, translation, and scaling.',
        options: ['Primitive', 'Transformation', 'Attribute', 'Viewing'],
        correct: 1,
        origin: 'الفصل الثاني (Ch.2) · مجموعات الدوال الرسومية (Transformation Functions)',
        whyPoints: [
          '**دوال التحويل (`Transformation functions`)** هي التي تتيح للمستخدم تنفيذ عمليات الدوران (`rotation`) والإزاحة (`translation`) وتغيير المقياس (`scaling`).'
        ]
      },
      {
        num: 18,
        section: 'Question (I) · اختر الإجابة الصحيحة (Q1–Q20)',
        type: 'mcq',
        q: 'The _________ functions enable us to communicate with the window system, to initialize our programs, and to deal with any errors that take place during the execution of our programs.',
        options: ['Control', 'Transformation', 'Attribute', 'Viewing'],
        correct: 0,
        origin: 'الفصل الثاني (Ch.2) · مجموعات الدوال الرسومية (Control Functions)',
        whyPoints: [
          '**دوال التحكم (`Control functions`)** مسؤولة عن التواصل مع نظام النوافذ (`window system`)، وتهيئة البرامج (`initialize`)، ومعالجة الأخطاء أثناء التنفيذ.'
        ]
      },
      {
        num: 19,
        section: 'Question (I) · اختر الإجابة الصحيحة (Q1–Q20)',
        type: 'mcq',
        q: '_________ are specified in the problem domain and include points, line segments, polygons, curves, and surfaces.',
        options: ['Attributes', 'functions', 'Transformations', 'Geometric primitives'],
        correct: 3,
        origin: 'الفصل الثاني (Ch.2) · الأوليات الهندسية (Geometric Primitives)',
        whyPoints: [
          '**الأوليات الهندسية (`Geometric primitives`)** تُحدَّد في نطاق المشكلة (`problem domain`) وتشمل النقاط والقطع المستقيمة والمضلعات والمنحنيات والأسطح.'
        ]
      },
      {
        num: 20,
        section: 'Question (I) · اختر الإجابة الصحيحة (Q1–Q20)',
        type: 'mcq',
        q: 'A _________ can displayed as a single pixel or a small group of pixels.',
        options: ['Point', 'Circle', 'Straight Line', 'Polygon'],
        correct: 0,
        origin: 'الفصل الثالث · الجزء 1 (Ch.3 Part 1) · تمثيل النقطة على الشاشة',
        whyPoints: [
          '**النقطة (`Point`)** هي أبسط أولية رسومية ويمكن عرضها كبكسل واحد (`single pixel`) أو مجموعة صغيرة من البكسلات.'
        ]
      },

      /* ----------------------------------------------------------------------
         QUESTION (II): 2D ROTATION ABOUT FIXED POINT (xg, yg) (Q21 – Q30)
         ---------------------------------------------------------------------- */
      {
        num: 21,
        section: 'Question (II) · الدوران حول نقطة ثابتة (xg, yg) (Q21–Q30)',
        context: ROTATION_PIVOT_CONTEXT,
        type: 'mcq',
        q: 'The value of A2 using (xg, yg) and the rotation angle (θ) is _________.',
        options: ['-sin θ', 'cos θ', '(1 - cos θ)', '(1 - sin θ)'],
        correct: 0,
        origin: 'الفصل الرابع (Ch.4) · مصفوفة الدوران حول نقطة ثابتة (Fixed-Point Rotation)',
        whyPoints: [
          'نشتق المصفوفة المركبة للدوران عكس عقارب الساعة حول `(xg, yg)` بضرب 3 مصفوفات: `M = T(xg, yg) · R(θ) · T(-xg, -yg)`.',
          'الجزء الدوراني العلوي `2×2` لا يتغير بالإزاحة: الصف الأول هو `[cos θ, -sin θ, A3]`، إذن العنصر **`A2 = -sin θ`**.'
        ]
      },
      {
        num: 22,
        section: 'Question (II) · الدوران حول نقطة ثابتة (xg, yg) (Q21–Q30)',
        context: ROTATION_PIVOT_CONTEXT,
        type: 'mcq',
        q: 'The value of A3 using (xg, yg) and the rotation angle (θ) is _________.',
        options: ['sin θ', 'xg(1 - cos θ) + yg sin θ', '(1 - cos θ)', '(1 - sin θ)'],
        correct: 1,
        origin: 'الفصل الرابع (Ch.4) · مصفوفة الدوران حول نقطة ثابتة (Fixed-Point Rotation)',
        whyPoints: [
          'عند ضرب `T(xg, yg) · R(θ) · T(-xg, -yg)`:',
          '`A3 = -xg cos θ + yg sin θ + xg = xg(1 - cos θ) + yg sin θ`.'
        ]
      },
      {
        num: 23,
        section: 'Question (II) · الدوران حول نقطة ثابتة (xg, yg) (Q21–Q30)',
        context: ROTATION_PIVOT_CONTEXT,
        type: 'mcq',
        q: 'The value of A5 using (xg, yg) and the rotation angle (θ) is _________.',
        options: ['sin θ', 'cos θ', '(1 - cos θ)', '(1 - sin θ)'],
        correct: 1,
        origin: 'الفصل الرابع (Ch.4) · مصفوفة الدوران حول نقطة ثابتة (Fixed-Point Rotation)',
        whyPoints: [
          'الصف الثاني من مصفوفة الدوران هو `[sin θ, cos θ, A6]`.',
          'إذن العنصر القطري الثاني **`A5 = cos θ`**.'
        ]
      },
      {
        num: 24,
        section: 'Question (II) · الدوران حول نقطة ثابتة (xg, yg) (Q21–Q30)',
        context: ROTATION_PIVOT_CONTEXT,
        type: 'mcq',
        q: 'The value of A6 using (xg, yg) and the rotation angle (θ) is _________.',
        options: ['sin θ', 'yg(1 - cos θ) - xg sin θ', '(1 - sin θ)', 'cos θ'],
        correct: 1,
        origin: 'الفصل الرابع (Ch.4) · مصفوفة الدوران حول نقطة ثابتة (Fixed-Point Rotation)',
        whyPoints: [
          'من ضرب `T(xg, yg) · R(θ) · T(-xg, -yg)` نحصل على عنصر الإزاحة الرأسية:',
          '`A6 = -xg sin θ - yg cos θ + yg = yg(1 - cos θ) - xg sin θ`.'
        ]
      },
      {
        num: 25,
        section: 'Question (II) · الدوران حول نقطة ثابتة (xg, yg) (Q21–Q30)',
        context: ROTATION_PIVOT_NUM_CONTEXT,
        type: 'mcq',
        q: 'The value of A1 using xg = 1, yg = 1 and θ = 45° is _________.',
        options: ['-0.7683', '0.7071', '-0.8691', '-1.0016'],
        correct: 1,
        origin: 'الفصل الرابع (Ch.4) · تطبيق عددي لمصفوفة الدوران حول (1,1)',
        whyPoints: [
          '`A1 = cos(45°) = √2 / 2 ≈ 0.7071`.'
        ]
      },
      {
        num: 26,
        section: 'Question (II) · الدوران حول نقطة ثابتة (xg, yg) (Q21–Q30)',
        context: ROTATION_PIVOT_NUM_CONTEXT,
        type: 'mcq',
        q: 'The value of A2 using xg = 1, yg = 1 and θ = 45° is _________.',
        options: ['-0.7071', '-0.6535', '-0.4041', '-1.0444'],
        correct: 0,
        origin: 'الفصل الرابع (Ch.4) · تطبيق عددي لمصفوفة الدوران حول (1,1)',
        whyPoints: [
          '`A2 = -sin(45°) = -√2 / 2 ≈ -0.7071`.'
        ]
      },
      {
        num: 27,
        section: 'Question (II) · الدوران حول نقطة ثابتة (xg, yg) (Q21–Q30)',
        context: ROTATION_PIVOT_NUM_CONTEXT,
        type: 'mcq',
        q: 'The value of A3 using xg = 1, yg = 1 and θ = 45° is _________.',
        options: ['1.000', '1.0013', '1.0033', '1.0112'],
        correct: 0,
        origin: 'الفصل الرابع (Ch.4) · تطبيق عددي لمصفوفة الدوران حول (1,1)',
        whyPoints: [
          '`A3 = xg(1 - cos 45°) + yg sin 45° = 1·(1 - 0.7071) + 1·(0.7071) = 1 - 0.7071 + 0.7071 = 1.000`.'
        ]
      },
      {
        num: 28,
        section: 'Question (II) · الدوران حول نقطة ثابتة (xg, yg) (Q21–Q30)',
        context: ROTATION_PIVOT_NUM_CONTEXT,
        type: 'mcq',
        q: 'The value of A4 using xg = 1, yg = 1 and θ = 45° is _________.',
        options: ['0.1171', '0.9011', '0.7071', '0.6671'],
        correct: 2,
        origin: 'الفصل الرابع (Ch.4) · تطبيق عددي لمصفوفة الدوران حول (1,1)',
        whyPoints: [
          '`A4 = sin(45°) = √2 / 2 ≈ 0.7071`.'
        ]
      },
      {
        num: 29,
        section: 'Question (II) · الدوران حول نقطة ثابتة (xg, yg) (Q21–Q30)',
        context: ROTATION_PIVOT_NUM_CONTEXT,
        type: 'mcq',
        q: 'The value of A5 using xg = 1, yg = 1 and θ = 45° is _________.',
        options: ['0.7037', '0.7037', '0.7071', '0.7037'],
        correct: 2,
        origin: 'الفصل الرابع (Ch.4) · تطبيق عددي لمصفوفة الدوران حول (1,1)',
        whyPoints: [
          '`A5 = cos(45°) = √2 / 2 ≈ 0.7071` (في ورقة الامتحان الأصلية تكرر الرقم الخاطئ `0.7037` في الاختيارات الأخرى وبقي الاختيار `(c) 0.7071` هو الصحيح).'
        ]
      },
      {
        num: 30,
        section: 'Question (II) · الدوران حول نقطة ثابتة (xg, yg) (Q21–Q30)',
        context: ROTATION_PIVOT_NUM_CONTEXT,
        type: 'mcq',
        q: 'The value of A6 using xg = 1, yg = 1 and θ = 45° is _________.',
        options: ['-0.4419', '-0.1101', '-0.6288', '-0.4142'],
        correct: 3,
        origin: 'الفصل الرابع (Ch.4) · تطبيق عددي لمصفوفة الدوران حول (1,1)',
        whyPoints: [
          '`A6 = yg(1 - cos 45°) - xg sin 45° = 1·(1 - 0.7071) - 1·(0.7071) = 1 - 1.4142 = -0.4142`.'
        ]
      },

      /* ----------------------------------------------------------------------
         QUESTION (III): MIDPOINT CIRCLE ALGORITHM r = 10 (Q31 – Q40)
         ---------------------------------------------------------------------- */
      {
        num: 31,
        section: 'Question (III) · خوارزمية الدائرة Midpoint Circle (r = 10) (Q31–Q40)',
        context: MIDPOINT_CIRCLE_R10_CONTEXT,
        type: 'mcq',
        q: 'For k = 0, the value of the decision parameter, p0 is:',
        options: ['9', '-6', '-9', '6'],
        correct: 2,
        origin: 'الفصل الثالث · الجزء 2 (Ch.3 Part 2) · خوارزمية Midpoint Circle',
        whyPoints: [
          'عندما يكون نصف القطر عدداً صحيحاً (`r = 10`)، نستخدم الصيغة الصحيحة لمعامل القرار الابتدائي:',
          '`p0 = 1 - r = 1 - 10 = -9`.'
        ]
      },
      {
        num: 32,
        section: 'Question (III) · خوارزمية الدائرة Midpoint Circle (r = 10) (Q31–Q40)',
        context: MIDPOINT_CIRCLE_R10_CONTEXT,
        type: 'mcq',
        q: 'For k = 1, what is the generated pixel position?',
        options: ['(2, 12)', '(1, 11)', '(2, 11)', '(2, 10)'],
        correct: 3,
        origin: 'الفصل الثالث · الجزء 2 (Ch.3 Part 2) · تتبّع خطوات Midpoint Circle',
        whyPoints: [
          'عند `k = 0`: `p0 = -9 < 0` ⇒ نختار `(x1, y1) = (1, 10)`، ونحدّث `p1 = -9 + 2(1) + 1 = -6`.',
          'عند `k = 1`: بما أن `p1 = -6 < 0` ⇒ نزيد `x` فقط وتبقى `y` ثابتة: **`(x2, y2) = (2, 10)`**.'
        ]
      },
      {
        num: 33,
        section: 'Question (III) · خوارزمية الدائرة Midpoint Circle (r = 10) (Q31–Q40)',
        context: MIDPOINT_CIRCLE_R10_CONTEXT,
        type: 'mcq',
        q: 'For k = 2, the value of the decision parameter, p2 is:',
        options: ['-1', '-3', '6', '2'],
        correct: 0,
        origin: 'الفصل الثالث · الجزء 2 (Ch.3 Part 2) · تتبّع خطوات Midpoint Circle',
        whyPoints: [
          'من خطوة `k = 1`: كان `p1 = -6 < 0` والبيكسل المولّد `(2, 10)`.',
          'نحدّث معامل القرار: `p2 = p1 + 2·x2 + 1 = -6 + 2(2) + 1 = -1`.'
        ]
      },
      {
        num: 34,
        section: 'Question (III) · خوارزمية الدائرة Midpoint Circle (r = 10) (Q31–Q40)',
        context: MIDPOINT_CIRCLE_R10_CONTEXT,
        type: 'mcq',
        q: 'For k = 2, what is the generated pixel position?',
        options: ['(3, 12)', '(3, 10)', '(3, 11)', '(2, 13)'],
        correct: 1,
        origin: 'الفصل الثالث · الجزء 2 (Ch.3 Part 2) · تتبّع خطوات Midpoint Circle',
        whyPoints: [
          'عند `k = 2`: قيمة `p2 = -1 < 0`، إذن نزيد `x` بمقدار 1 ونبقي `y` كما هي: **`(3, 10)`**.'
        ]
      },
      {
        num: 35,
        section: 'Question (III) · خوارزمية الدائرة Midpoint Circle (r = 10) (Q31–Q40)',
        context: MIDPOINT_CIRCLE_R10_CONTEXT,
        type: 'mcq',
        q: 'For k = 3, the value of the decision parameter, p3 is:',
        options: ['5', '7', '6', '-6'],
        correct: 2,
        origin: 'الفصل الثالث · الجزء 2 (Ch.3 Part 2) · تتبّع خطوات Midpoint Circle',
        whyPoints: [
          'من خطوة `k = 2`: كان `p2 = -1 < 0` والبيكسل المولّد `(3, 10)`.',
          'إذن `p3 = p2 + 2·x3 + 1 = -1 + 2(3) + 1 = 6`.'
        ]
      },
      {
        num: 36,
        section: 'Question (III) · خوارزمية الدائرة Midpoint Circle (r = 10) (Q31–Q40)',
        context: MIDPOINT_CIRCLE_R10_CONTEXT,
        type: 'mcq',
        q: 'For k = 3, what is the generated pixel position?',
        options: ['(4, 10)', '(4, 9)', '(5, 9)', '(4, 8)'],
        correct: 1,
        origin: 'الفصل الثالث · الجزء 2 (Ch.3 Part 2) · تتبّع خطوات Midpoint Circle',
        whyPoints: [
          'عند `k = 3`: بما أن `p3 = 6 >= 0` ⇒ نزيد `x` بمقدار 1 وننقص `y` بمقدار 1، فيصبح البيكسل المولّد **`(4, 9)`**.'
        ]
      },
      {
        num: 37,
        section: 'Question (III) · خوارزمية الدائرة Midpoint Circle (r = 10) (Q31–Q40)',
        context: MIDPOINT_CIRCLE_R10_CONTEXT,
        type: 'mcq',
        q: 'For k = 4, what is the generated pixel position?',
        options: ['(4, 10)', '(5, 9)', '(5, 8)', '(6, 9)'],
        correct: 1,
        origin: 'الفصل الثالث · الجزء 2 (Ch.3 Part 2) · تتبّع خطوات Midpoint Circle',
        whyPoints: [
          'نحسب أولاً `p4` بعد النقطة `(4, 9)`: `p4 = p3 + 2(4) + 1 - 2(9) = 6 + 8 + 1 - 18 = -3`.',
          'عند `k = 4`: بما أن `p4 = -3 < 0` ⇒ نزيد `x` فقط وتبقى `y = 9`، فنحصل على **`(5, 9)`**.'
        ]
      },
      {
        num: 38,
        section: 'Question (III) · خوارزمية الدائرة Midpoint Circle (r = 10) (Q31–Q40)',
        context: MIDPOINT_CIRCLE_R10_CONTEXT,
        type: 'mcq',
        q: 'For k = 5, the value of the decision parameter, p5 is:',
        options: ['7', '-8', '8', '-6'],
        correct: 2,
        origin: 'الفصل الثالث · الجزء 2 (Ch.3 Part 2) · تتبّع خطوات Midpoint Circle',
        whyPoints: [
          'من خطوة `k = 4`: كان `p4 = -3 < 0` والبيكسل المولّد `(5, 9)`.',
          'نحدّث معامل القرار: `p5 = p4 + 2(5) + 1 = -3 + 10 + 1 = 8`.'
        ]
      },
      {
        num: 39,
        section: 'Question (III) · خوارزمية الدائرة Midpoint Circle (r = 10) (Q31–Q40)',
        context: MIDPOINT_CIRCLE_R10_CONTEXT,
        type: 'mcq',
        q: 'For k = 5, what is the generated pixel position?',
        options: ['(5, 8)', '(7, 7)', '(6, 8)', '(6, 7)'],
        correct: 2,
        origin: 'الفصل الثالث · الجزء 2 (Ch.3 Part 2) · تتبّع خطوات Midpoint Circle',
        whyPoints: [
          'عند `k = 5`: بما أن `p5 = 8 >= 0` ⇒ نزيد `x` إلى `6` وننقص `y` إلى `8`، فيكون البيكسل المولّد **`(6, 8)`**.'
        ]
      },
      {
        num: 40,
        section: 'Question (III) · خوارزمية الدائرة Midpoint Circle (r = 10) (Q31–Q40)',
        context: MIDPOINT_CIRCLE_R10_CONTEXT,
        type: 'mcq',
        q: 'For k = 6, the value of the decision parameter, p6 is:',
        options: ['4', '3', '5', '6'],
        correct: 2,
        origin: 'الفصل الثالث · الجزء 2 (Ch.3 Part 2) · تتبّع خطوات Midpoint Circle',
        whyPoints: [
          'من خطوة `k = 5`: كان `p5 = 8 >= 0` والبيكسل المولّد `(6, 8)`.',
          'نحدّث معامل القرار: `p6 = p5 + 2(6) + 1 - 2(8) = 8 + 12 + 1 - 16 = 5` (وعند `k = 6` تتولد النقطة `(7, 7)` وتنتهي الخوارزمية عند `x >= y`).'
        ]
      },

      /* ----------------------------------------------------------------------
         QUESTION (IV) [printed as "Question (VI):" on page 4]: THEORY (Q41 – Q55)
         ---------------------------------------------------------------------- */
      {
        num: 41,
        section: 'Question (IV) · مفاهيم الأوليات والتحويلات (Q41–Q55)',
        type: 'mcq',
        q: 'Two successive rotations with angles θ1 and θ2 is equivalent to a rotation with the angle _________.',
        options: ['2(θ1 + θ2)', 'θ1 - θ2', 'θ1 + θ2', 'θ2 - θ1'],
        correct: 2,
        origin: 'الفصل الرابع (Ch.4) · دمج التحويلات المتتالية (Successive Rotations)',
        whyPoints: [
          'الدورانات المتتالية جمعية في الزوايا (`Additive`): `R(θ2) · R(θ1) = R(θ1 + θ2)`.'
        ]
      },
      {
        num: 42,
        section: 'Question (IV) · مفاهيم الأوليات والتحويلات (Q41–Q55)',
        type: 'mcq',
        q: 'In Computer Graphics, primitives could be separated into two classes: geometric primitives and _________ primitives.',
        options: ['Polygon', 'Image/Raster', 'Polyline', 'Depth'],
        correct: 1,
        origin: 'الفصل الثاني (Ch.2) · تصنيف الأوليات الرسومية (Primitive Classes)',
        whyPoints: [
          'تنقسم الأوليات في الرسوميات الحاسوبية إلى فئتين أساسيتين: الأوليات الهندسية (`Geometric primitives`) و **الأوليات الصورية/النقطية (`Image/Raster primitives`)**.'
        ]
      },
      {
        num: 43,
        section: 'Question (IV) · مفاهيم الأوليات والتحويلات (Q41–Q55)',
        type: 'mcq',
        q: 'In Computer Graphics, if successive vertices (and line segments) are connected, this form is called _________.',
        options: ['Polygon', 'Image/Raster', 'Polyline', 'Depth'],
        correct: 2,
        origin: 'الفصل الثاني (Ch.2) · الخطوط المتعددة المتصلة (Polyline)',
        whyPoints: [
          'عند توصيل سلسلة من الرؤوس والقطع المستقيمة المتتالية ببعضها البعض نحصل على **خط متعدد متصل (`Polyline`)**.'
        ]
      },
      {
        num: 44,
        section: 'Question (IV) · مفاهيم الأوليات والتحويلات (Q41–Q55)',
        type: 'mcq',
        q: 'Two successive uniform scaling with scaling factors, a, b, is equivalent to a uniform scaling defined by the scaling factor _________.',
        options: ['a + b', 'a - b', 'a / b', 'a * b'],
        correct: 3,
        origin: 'الفصل الرابع (Ch.4) · دمج عمليات تغيير المقياس المتتالية (Successive Scaling)',
        whyPoints: [
          'عمليات تغيير المقياس المتتالية **ضربية (`Multiplicative`)**: `S(b, b) · S(a, a) = S(a · b, a · b)`.'
        ]
      },
      {
        num: 45,
        section: 'Question (IV) · مفاهيم الأوليات والتحويلات (Q41–Q55)',
        type: 'mcq',
        q: 'In Computer Graphics, we usually reserve the name _________ for an object that has a border that can be described by a line loop but also has a well-defined interior.',
        options: ['Polygon', 'Image/Raster', 'Polyline', 'Depth'],
        correct: 0,
        origin: 'الفصل الثاني (Ch.2) · تعريف المضلع (Polygon Definition)',
        whyPoints: [
          'يُطلق مصطلح **المضلع (`Polygon`)** على الشكل الذي يمتلك حدوداً مغلقة يمكن وصفها بحلقة خطوط (`line loop`) بالإضافة إلى منطقة داخلية معرّفة بوضوح (`well-defined interior`).'
        ]
      },
      {
        num: 46,
        section: 'Question (IV) · مفاهيم الأوليات والتحويلات (Q41–Q55)',
        type: 'mcq',
        q: 'A 2D object is translated twice in the x-direction with the translation factors, tx1, tx2. This is equivalent to a translation with the factors _________.',
        options: ['tx1 + ty1', 'tx1 - tx2', 'tx1 + tx2', 'tx1 * tx2'],
        correct: 2,
        origin: 'الفصل الرابع (Ch.4) · دمج عمليات الإزاحة المتتالية (Successive Translations)',
        whyPoints: [
          'عمليات الإزاحة المتتالية **جمعية (`Additive`)**: `T(tx2, 0) · T(tx1, 0) = T(tx1 + tx2, 0)`.'
        ]
      },
      {
        num: 47,
        section: 'Question (IV) · مفاهيم الأوليات والتحويلات (Q41–Q55)',
        type: 'mcq',
        q: 'In Computer Graphics, there are two forms of text: stroke and raster where _________ is constructed as are other geometric objects.',
        options: ['Stroke text', 'Font', 'Polyline', 'Depth'],
        correct: 0,
        origin: 'الفصل الثاني (Ch.2) · أنواع النصوص الرسومية (Stroke vs Raster Text)',
        whyPoints: [
          '**النص الخطي (`Stroke text`)** يُبنى باستخدام قطع مستقيمة ومنحنيات تماماً مثل باقي الكائنات الهندسية، ولذلك يمكن تدويره وتكبيره دون تشوّه.'
        ]
      },
      {
        num: 48,
        section: 'Question (IV) · مفاهيم الأوليات والتحويلات (Q41–Q55)',
        type: 'mcq',
        q: 'In Computer Graphics, _________ produced when a line is generated as a series of pixel positions.',
        options: ['Polygon', 'Stair-step effect', 'Polyline', 'Depth'],
        correct: 1,
        origin: 'الفصل الثالث · الجزء 1 (Ch.3 Part 1) · تأثير التدرّج (Stair-step Effect / Jaggies)',
        whyPoints: [
          'ينتج **تأثير السلالم المتدرجة (`Stair-step effect / Jaggies`)** عند تمثيل خط مائل كسلسلة من مواضع البكسلات المنفصلة على الشبكة الرقمية.'
        ]
      },
      {
        num: 49,
        section: 'Question (IV) · مفاهيم الأوليات والتحويلات (Q41–Q55)',
        type: 'mcq',
        q: 'In triangle-drawing algorithm, how many axes of symmetry could be applied?',
        options: ['8-point', '4-point', '3-point', '0-point'],
        correct: 3,
        origin: 'الفصل الثالث (Ch.3) · مقارنة التماثل بين الدائرة والقطع الناقص والمثلث العام',
        whyPoints: [
          'في خوارزميات الرسم النقطي: الدائرة تستخدم التماثل الثماني (`8-point`)، والقطع الناقص المحاذي للمحاور يستخدم التماثل الرباعي (`4-point`).',
          'أما **خوارزمية رسم المثلث العام (`triangle-drawing algorithm`)** فلا يمكنها استغلال محاور تماثل عامة لأن المثلث العشوائي برؤوس غير مقيدة لا يملك أي محور تماثل مضمون ⇒ **`0-point`**.',
          'تنبيه: اختيار `3-point` فخ شائع يخلط بين المثلث المتساوي الأضلاع فقط وبين خوارزمية رسم المثلث العام.'
        ]
      },
      {
        num: 50,
        section: 'Question (IV) · مفاهيم الأوليات والتحويلات (Q41–Q55)',
        type: 'mcq',
        q: 'In Computer Graphics, combination of translations cannot alter the shape or volume of an object; they can alter only the object\'s _________.',
        options: ['Polygon', 'Orientation', 'Size', 'Location'],
        correct: 3,
        origin: 'الفصل الرابع (Ch.4) · خصائص تحويل الإزاحة (Translation as Rigid-Body Motion)',
        whyPoints: [
          'الإزاحة (`Translation`) تحويل جسم صلب لا يغيّر الشكل أو الحجم أو الاتجاه، وإنما يغيّر **موقع الكائن (`Location`)** فقط.'
        ]
      },
      {
        num: 51,
        section: 'Question (IV) · مفاهيم الأوليات والتحويلات (Q41–Q55)',
        type: 'mcq',
        q: 'In Computer Graphics, the 2D reflection is defined based on the _________.',
        options: ['Reflection angle', 'Axis of reflection', 'Location', 'Orientation'],
        correct: 1,
        origin: 'الفصل الرابع (Ch.4) · الانعكاس ثنائي الأبعاد (2D Reflection)',
        whyPoints: [
          'يتحدد الانعكاس ثنائي الأبعاد (`2D reflection`) بناءً على **محور الانعكاس (`Axis of reflection`)** الذي يُقلَب الشكل حوله.'
        ]
      },
      {
        num: 52,
        section: 'Question (IV) · مفاهيم الأوليات والتحويلات (Q41–Q55)',
        type: 'mcq',
        q: 'In Computer Graphics, an _________ for interfacing with graphic system can contain hundreds of individual functions.',
        options: ['Polygon', 'Image/Raster', 'API', 'Depth'],
        correct: 2,
        origin: 'الفصل الثاني (Ch.2) · واجهة برمجة التطبيقات الرسومية (API)',
        whyPoints: [
          'واجهة برمجة التطبيقات (**`API`**) المستخدمة للتعامل مع نظام الرسوميات قد تحتوي على مئات الدوال الفردية (`hundreds of individual functions`).'
        ]
      },
      {
        num: 53,
        section: 'Question (IV) · مفاهيم الأوليات والتحويلات (Q41–Q55)',
        type: 'mcq',
        q: 'In Computer Graphics, we obtain the inverse of 2D scaling matrix, S(sx, sy), by applying the _________ of the scaling factors.',
        options: ['Reciprocals', 'Perpendicular', 'Additive', 'Subtracted'],
        correct: 0,
        origin: 'الفصل الرابع (Ch.4) · معكوس مصفوفة تغيير المقياس (Inverse Scaling Matrix)',
        whyPoints: [
          'نحصل على معكوس مصفوفة القياس `S^-1(sx, sy) = S(1/sx, 1/sy)` باستخدام **مقلوبات (`Reciprocals`)** معاملات القياس.'
        ]
      },
      {
        num: 54,
        section: 'Question (IV) · مفاهيم الأوليات والتحويلات (Q41–Q55)',
        type: 'mcq',
        q: 'Scaling with scaling factors < 1 is called _________.',
        options: ['Magnification', 'Smoothing', 'Concatenation', 'Reduction'],
        correct: 3,
        origin: 'الفصل الرابع (Ch.4) · التصغير والتكبير في تغيير المقياس (Scaling)',
        whyPoints: [
          'عندما تكون معاملات القياس أقل من 1 (`0 < s < 1`) ينكمش حجم الشكل ويُسمّى ذلك **تصغيراً (`Reduction`)**، أما إذا كانت أكبر من 1 فيُسمّى تكبيراً (`Magnification`).'
        ]
      },
      {
        num: 55,
        section: 'Question (IV) · مفاهيم الأوليات والتحويلات (Q41–Q55)',
        type: 'mcq',
        notIncluded: true,
        notIncludedReason: 'القص (Clipping) مش معانا في المنهج',
        q: '_________ involves eliminating objects that lie outside the viewing volume.',
        options: ['Clipping', 'Transformation', 'Rendering', 'Rasterization'],
        correct: 0,
        origin: 'الفصل الأول / الرابع · خط أنابيب الرسوميات (Clipping)',
        whyPoints: [
          '**القص (`Clipping`)** هو المرحلة المسؤولة عن استبعاد الكائنات أو الأجزاء التي تقع خارج حجم الرؤية (`viewing volume`) حتى لا يتم رسمها.'
        ]
      },

      /* ----------------------------------------------------------------------
         QUESTION (V): 2D REFLECTION ABOUT GENERAL LINE y = ax + b (Q56 – Q65)
         ---------------------------------------------------------------------- */
      {
        num: 56,
        section: 'Question (V) · الانعكاس حول خط عام y = ax + b (Q56–Q65)',
        context: REFLECTION_LINE_SYM_CONTEXT,
        type: 'mcq',
        q: 'The value of the element a11 is:',
        options: ['sin²(θ) + cos²(θ)', 'cos²(θ) - sin²(θ)', '-2b sin(θ) cos(θ)', '2 sin(θ) cos(θ)'],
        correct: 1,
        origin: 'الفصل الرابع (Ch.4) · اشتقاق مصفوفة الانعكاس حول خط عام y = ax + b',
        whyPoints: [
          'مصفوفة الانعكاس حول الخط `y = ax + b` (بميل `tan θ = a` وتقاطع `(0, b)`) تُحسب بخمس خطوات: `M = T(0, b) · R(θ) · Ref_x · R(-θ) · T(0, -b)`.',
          'بضرب الجزء الدوراني `R(θ) · diag(1, -1) · R(-θ)` ينتج: `a11 = cos²(θ) - sin²(θ) = cos(2θ)`.'
        ]
      },
      {
        num: 57,
        section: 'Question (V) · الانعكاس حول خط عام y = ax + b (Q56–Q65)',
        context: REFLECTION_LINE_SYM_CONTEXT,
        type: 'mcq',
        q: 'The value of the element a12 is:',
        options: ['sin²(θ) + cos²(θ)', 'cos²(θ) - sin²(θ)', '-2b sin(θ) cos(θ)', '2 sin(θ) cos(θ)'],
        correct: 3,
        origin: 'الفصل الرابع (Ch.4) · اشتقاق مصفوفة الانعكاس حول خط عام y = ax + b',
        whyPoints: [
          'من حاصل الضرب `[[cos θ, -sin θ], [sin θ, cos θ]] · [[1, 0], [0, -1]] · [[cos θ, sin θ], [-sin θ, cos θ]]`:',
          '`a12 = cos θ · sin θ + sin θ · cos θ = 2 sin(θ) cos(θ) = sin(2θ)`.'
        ]
      },
      {
        num: 58,
        section: 'Question (V) · الانعكاس حول خط عام y = ax + b (Q56–Q65)',
        context: REFLECTION_LINE_SYM_CONTEXT,
        type: 'mcq',
        q: 'The value of the element a13 is:',
        options: ['sin²(θ) + cos²(θ)', 'cos²(θ) - sin²(θ)', '-2b sin(θ) cos(θ)', '2 sin(θ) cos(θ)'],
        correct: 2,
        origin: 'الفصل الرابع (Ch.4) · اشتقاق مصفوفة الانعكاس حول خط عام y = ax + b',
        whyPoints: [
          'بإدخال الإزاحة الأولية `T(0, -b)` والرجوع `T(0, b)` على `[[a11, a12, 0], [a21, a22, 0], [0, 0, 1]]`:',
          '`a13 = -b · a12 = -2b sin(θ) cos(θ)`.'
        ]
      },
      {
        num: 59,
        section: 'Question (V) · الانعكاس حول خط عام y = ax + b (Q56–Q65)',
        context: REFLECTION_LINE_SYM_CONTEXT,
        type: 'mcq',
        q: 'The value of the element a21 is:',
        options: ['sin²(θ) - cos²(θ)', 'cos²(θ) - sin²(θ)', '2 sin(θ) cos(θ)', '-2 sin(θ) cos(θ)'],
        correct: 2,
        origin: 'الفصل الرابع (Ch.4) · اشتقاق مصفوفة الانعكاس حول خط عام y = ax + b',
        whyPoints: [
          'المصفوفة الخطية للانعكاس متماثلة (`a21 = a12`):',
          '`a21 = sin θ · cos θ + cos θ · sin θ = 2 sin(θ) cos(θ)`.'
        ]
      },
      {
        num: 60,
        section: 'Question (V) · الانعكاس حول خط عام y = ax + b (Q56–Q65)',
        context: REFLECTION_LINE_SYM_CONTEXT,
        type: 'mcq',
        q: 'The value of the element a22 is:',
        options: ['sin²(θ) - cos²(θ)', 'cos²(θ) + sin²(θ)', '-2b sin(θ) cos(θ)', '2 sin(θ) cos(θ)'],
        correct: 0,
        origin: 'الفصل الرابع (Ch.4) · اشتقاق مصفوفة الانعكاس حول خط عام y = ax + b',
        whyPoints: [
          'من ضرب الصف الثاني في العمود الثاني من `R(θ) · Ref_x · R(-θ)`:',
          '`a22 = sin²(θ) - cos²(θ) = -cos(2θ)` (ومعها `a23 = b(1 - a22) = 2b cos²(θ)`).'
        ]
      },
      {
        num: 61,
        section: 'Question (V) · الانعكاس حول خط عام y = ax + b (Q56–Q65)',
        context: REFLECTION_LINE_NUM_CONTEXT,
        type: 'mcq',
        q: 'Use a = 1 and b = 3: What is the reflected pixel position for V1(1, 1)?',
        options: ['x\' = -2', 'x\' = -3', 'x\' = 4', 'x\' = -1'],
        correct: 0,
        origin: 'الفصل الرابع (Ch.4) · تطبيق عددي للانعكاس حول y = x + 3',
        whyPoints: [
          'بالتعويض `a = 1 ⇒ θ = 45°` و `b = 3` تصبح المصفوفة `M = [[0, 1, -3], [1, 0, 3], [0, 0, 1]]` أي `x\' = y - 3` و `y\' = x + 3`.',
          'للرأس `V1(1, 1)`: **`x\' = 1 - 3 = -2`** و `y\' = 1 + 3 = 4`.'
        ]
      },
      {
        num: 62,
        section: 'Question (V) · الانعكاس حول خط عام y = ax + b (Q56–Q65)',
        context: REFLECTION_LINE_NUM_CONTEXT,
        type: 'mcq',
        q: 'Use a = 1 and b = 3: What is the reflected pixel position for V2(6, 1)?',
        options: ['y\' = 9', 'y\' = -2', 'y\' = 3', 'y\' = 6'],
        correct: 0,
        origin: 'الفصل الرابع (Ch.4) · تطبيق عددي للانعكاس حول y = x + 3',
        whyPoints: [
          'باستخدام `x\' = y - 3` و `y\' = x + 3` للرأس `V2(6, 1)`:',
          '`x\' = 1 - 3 = -2`، و **`y\' = 6 + 3 = 9`**.'
        ]
      },
      {
        num: 63,
        section: 'Question (V) · الانعكاس حول خط عام y = ax + b (Q56–Q65)',
        context: REFLECTION_LINE_NUM_CONTEXT,
        type: 'mcq',
        q: 'Use a = 1 and b = 3: What is the reflected pixel position for V3(6, 6)?',
        options: ['y\' = 9', 'y\' = -2', 'y\' = 3', 'y\' = 6'],
        correct: 0,
        origin: 'الفصل الرابع (Ch.4) · تطبيق عددي للانعكاس حول y = x + 3',
        whyPoints: [
          'باستخدام `x\' = y - 3` و `y\' = x + 3` للرأس `V3(6, 6)`:',
          '`x\' = 6 - 3 = 3`، و **`y\' = 6 + 3 = 9`**.'
        ]
      },
      {
        num: 64,
        section: 'Question (V) · الانعكاس حول خط عام y = ax + b (Q56–Q65)',
        context: REFLECTION_LINE_NUM_CONTEXT,
        type: 'mcq',
        q: 'Use a = 1 and b = 3: What is the reflected pixel position for V4(3, 2)?',
        options: ['y\' = -1', 'y\' = 2', 'y\' = 4', 'y\' = 6'],
        correct: 3,
        origin: 'الفصل الرابع (Ch.4) · تطبيق عددي للانعكاس حول y = x + 3',
        whyPoints: [
          'للرأس `V4(3, 2)` (وحتى لو أُخذت `V4(3, 1)` من مقدمة السؤال فإن `x = 3` في الحالتين):',
          '**`y\' = x + 3 = 3 + 3 = 6`** (و `x\' = 2 - 3 = -1`).'
        ]
      },
      {
        num: 65,
        section: 'Question (V) · الانعكاس حول خط عام y = ax + b (Q56–Q65)',
        context: REFLECTION_LINE_NUM_CONTEXT,
        type: 'mcq',
        q: 'Use a = 1 and b = 3: What is the reflected pixel position for V5(1, 2)?',
        options: ['x\' = 2', 'x\' = 4', 'x\' = -1', 'x\' = 6'],
        correct: 2,
        origin: 'الفصل الرابع (Ch.4) · تطبيق عددي للانعكاس حول y = x + 3',
        whyPoints: [
          'للرأس `V5(1, 2)`: باستخدام `x\' = y - 3` و `y\' = x + 3`:',
          '**`x\' = 2 - 3 = -1`** (و `y\' = 1 + 3 = 4`).'
        ]
      },

      /* ----------------------------------------------------------------------
         QUESTION (VI): BRESENHAM LINE (20,10)->(30,18) + 45° ROTATION (Q66 – Q80)
         ---------------------------------------------------------------------- */
      {
        num: 66,
        section: 'Question (VI) · خوارزمية بريزنهام Bresenham + الدوران 45° (Q66–Q80)',
        context: BRESENHAM_LINE_CONTEXT,
        type: 'mcq',
        q: 'For k = 0, what is the generated pixel position?',
        options: ['(20, 10)', '(20, 11)', '(21, 11)', '(10, 20)'],
        correct: 2,
        origin: 'الفصل الثالث · الجزء 1 (Ch.3 Part 1) · خوارزمية Bresenham للخطوط',
        whyPoints: [
          'نحسب `Δx = 30 - 20 = 10` و `Δy = 18 - 10 = 8`، ومنه `2Δy = 16` و `2Δy - 2Δx = -4`.',
          'معامل القرار الابتدائي `p0 = 2Δy - Δx = 16 - 10 = 6 >= 0` ⇒ نزيد `x` و `y` معاً من `(20, 10)` لنحصل على **`(21, 11)`**.'
        ]
      },
      {
        num: 67,
        section: 'Question (VI) · خوارزمية بريزنهام Bresenham + الدوران 45° (Q66–Q80)',
        context: BRESENHAM_LINE_CONTEXT,
        type: 'mcq',
        q: 'For k = 1, what is the generated pixel position?',
        options: ['(22, 12)', '(21, 11)', '(21, 12)', '(21, 13)'],
        correct: 0,
        origin: 'الفصل الثالث · الجزء 1 (Ch.3 Part 1) · تتبّع خطوات Bresenham',
        whyPoints: [
          'بعد `k = 0`: `p1 = p0 + (2Δy - 2Δx) = 6 + (-4) = 2 >= 0`.',
          'عند `k = 1`: بما أن `p1 = 2 >= 0` ⇒ نزيد `x` و `y` معاً من `(21, 11)` فنحصل على **`(22, 12)`**.'
        ]
      },
      {
        num: 68,
        section: 'Question (VI) · خوارزمية بريزنهام Bresenham + الدوران 45° (Q66–Q80)',
        context: BRESENHAM_LINE_CONTEXT,
        type: 'mcq',
        q: 'For k = 2, what is the generated pixel position?',
        options: ['(22, 13)', '(23, 13)', '(22, 12)', '(23, 12)'],
        correct: 3,
        origin: 'الفصل الثالث · الجزء 1 (Ch.3 Part 1) · تتبّع خطوات Bresenham',
        whyPoints: [
          'بعد `k = 1`: `p2 = p1 - 4 = 2 - 4 = -2 < 0`.',
          'عند `k = 2`: بما أن `p2 = -2 < 0` ⇒ نزيد `x` فقط وتبقى `y = 12`، فنحصل على **`(23, 12)`**.'
        ]
      },
      {
        num: 69,
        section: 'Question (VI) · خوارزمية بريزنهام Bresenham + الدوران 45° (Q66–Q80)',
        context: BRESENHAM_LINE_CONTEXT,
        type: 'mcq',
        q: 'For k = 3, what is the value of decision parameter p3?',
        options: ['12', '10', '14', '13'],
        correct: 2,
        origin: 'الفصل الثالث · الجزء 1 (Ch.3 Part 1) · تتبّع خطوات Bresenham',
        whyPoints: [
          'بما أن `p2 = -2 < 0`، نضيف `2Δy = 16` لنحصل على معامل الخطوة التالية:',
          '`p3 = p2 + 2Δy = -2 + 16 = 14`.'
        ]
      },
      {
        num: 70,
        section: 'Question (VI) · خوارزمية بريزنهام Bresenham + الدوران 45° (Q66–Q80)',
        context: BRESENHAM_LINE_CONTEXT,
        type: 'mcq',
        q: 'For k = 4, what is the generated pixel position?',
        options: ['(24, 13)', '(24, 14)', '(25, 13)', '(25, 14)'],
        correct: 3,
        origin: 'الفصل الثالث · الجزء 1 (Ch.3 Part 1) · تتبّع خطوات Bresenham',
        whyPoints: [
          'عند `k = 3`: `p3 = 14 >= 0` ⇒ `(24, 13)` و `p4 = 14 - 4 = 10`.',
          'عند `k = 4`: بما أن `p4 = 10 >= 0` ⇒ نزيد `x` و `y` معاً فنحصل على **`(25, 14)`**.'
        ]
      },
      {
        num: 71,
        section: 'Question (VI) · خوارزمية بريزنهام Bresenham + الدوران 45° (Q66–Q80)',
        context: BRESENHAM_LINE_CONTEXT,
        type: 'mcq',
        q: 'For k = 6, what is the value of decision parameter p6?',
        options: ['6', '-6', '2', '-2'],
        correct: 2,
        origin: 'الفصل الثالث · الجزء 1 (Ch.3 Part 1) · تتبّع خطوات Bresenham',
        whyPoints: [
          'بعد `k = 4` (`p4 = 10 >= 0`): `p5 = 10 - 4 = 6 >= 0` (يولّد `(26, 15)`).',
          'بعد `k = 5`: `p6 = p5 - 4 = 6 - 4 = 2`.'
        ]
      },
      {
        num: 72,
        section: 'Question (VI) · خوارزمية بريزنهام Bresenham + الدوران 45° (Q66–Q80)',
        context: BRESENHAM_LINE_CONTEXT,
        type: 'mcq',
        q: 'For k = 7, what is the generated pixel position?',
        options: ['(28, 17)', '(26, 16)', '(27, 17)', '(28, 16)'],
        correct: 3,
        origin: 'الفصل الثالث · الجزء 1 (Ch.3 Part 1) · تتبّع خطوات Bresenham',
        whyPoints: [
          'عند `k = 6`: `p6 = 2 >= 0` ⇒ البيكسل `(27, 16)` و `p7 = 2 - 4 = -2 < 0`.',
          'عند `k = 7`: بما أن `p7 = -2 < 0` ⇒ نزيد `x` فقط وتبقى `y = 16`، فنحصل على **`(28, 16)`**.'
        ]
      },
      {
        num: 73,
        section: 'Question (VI) · خوارزمية بريزنهام Bresenham + الدوران 45° (Q66–Q80)',
        context: BRESENHAM_LINE_CONTEXT,
        type: 'mcq',
        q: 'For k = 8, what is the value of decision parameter p8?',
        options: ['10', '14', '6', '-2'],
        correct: 1,
        origin: 'الفصل الثالث · الجزء 1 (Ch.3 Part 1) · تتبّع خطوات Bresenham',
        whyPoints: [
          'بما أن `p7 = -2 < 0`، نضيف `2Δy = 16`:',
          '`p8 = p7 + 16 = -2 + 16 = 14`.'
        ]
      },
      {
        num: 74,
        section: 'Question (VI) · خوارزمية بريزنهام Bresenham + الدوران 45° (Q66–Q80)',
        context: BRESENHAM_LINE_CONTEXT,
        type: 'mcq',
        q: 'For k = 8, what is the generated pixel position?',
        options: ['(28, 18)', '(27, 18)', '(29, 18)', '(29, 17)'],
        correct: 3,
        origin: 'الفصل الثالث · الجزء 1 (Ch.3 Part 1) · تتبّع خطوات Bresenham',
        whyPoints: [
          'عند `k = 8`: `p8 = 14 >= 0` ⇒ نزيد `x` و `y` معاً من `(28, 16)` فنحصل على **`(29, 17)`**.'
        ]
      },
      {
        num: 75,
        section: 'Question (VI) · خوارزمية بريزنهام Bresenham + الدوران 45° (Q66–Q80)',
        context: BRESENHAM_LINE_CONTEXT,
        type: 'mcq',
        q: 'For k = 9, what is the value of decision parameter p9?',
        options: ['10', '14', '6', '-2'],
        correct: 0,
        origin: 'الفصل الثالث · الجزء 1 (Ch.3 Part 1) · تتبّع خطوات Bresenham',
        whyPoints: [
          'من خطوة `k = 8` كان `p8 = 14 >= 0`، فنطرح `4` (أي نضيف `2Δy - 2Δx = -4`):',
          '`p9 = 14 - 4 = 10` (ويولّد آخر نقطة `(30, 18)`).'
        ]
      },
      {
        num: 76,
        section: 'Question (VI) · تدوير نقاط بريزنهام بزاوية 45° حول (0,0) (Q76–Q80)',
        context: BRESENHAM_ROT45_CONTEXT,
        type: 'mcq',
        q: 'After counter-clockwise rotation with an angle 45°: For k = 0, what is the new pixel position?',
        options: [
          'x\' = 7.07106; y\' = 22.62741',
          'x\' = 9.2301; y\' = 21.0023',
          'x\' = 8.00910; y\' = 20.6120',
          'x\' = 6.8791; y\' = 19.0813'
        ],
        correct: 0,
        origin: 'الفصل الرابع (Ch.4) · تدوير بكسلات الخط بزاوية 45° حول نقطة الأصل',
        whyPoints: [
          'النقطة المولّدة عند `k = 0` هي `(21, 11)`.',
          '`x\' = (21 - 11)·cos(45°) = 10 × 0.7071068 ≈ 7.07106`.',
          '`y\' = (21 + 11)·sin(45°) = 32 × 0.7071068 ≈ 22.62741`.'
        ]
      },
      {
        num: 77,
        section: 'Question (VI) · تدوير نقاط بريزنهام بزاوية 45° حول (0,0) (Q76–Q80)',
        context: BRESENHAM_ROT45_CONTEXT,
        type: 'mcq',
        q: 'After counter-clockwise rotation with an angle 45°: For k = 3, what is the new pixel position?',
        options: [
          'x\' = 7.0711; y\' = 22.6274',
          'x\' = 7.23010; y\' = 21.0023',
          'x\' = 7.77817; y\' = 26.16295',
          'x\' = 8.0091; y\' = 23.612'
        ],
        correct: 2,
        origin: 'الفصل الرابع (Ch.4) · تدوير بكسلات الخط بزاوية 45° حول نقطة الأصل',
        whyPoints: [
          'النقطة المولّدة عند `k = 3` هي `(24, 13)`.',
          '`x\' = (24 - 13) / √2 = 11 / √2 ≈ 7.77817`.',
          '`y\' = (24 + 13) / √2 = 37 / √2 ≈ 26.16295`.'
        ]
      },
      {
        num: 78,
        section: 'Question (VI) · تدوير نقاط بريزنهام بزاوية 45° حول (0,0) (Q76–Q80)',
        context: BRESENHAM_ROT45_CONTEXT,
        type: 'mcq',
        q: 'After counter-clockwise rotation with an angle 45°: For k = 6, what is the new pixel position?',
        options: [
          'x\' = 9.0214; y\' = 26.6274',
          'x\' = 8.2301; y\' = 30.10023',
          'x\' = 8.0091; y\' = 29.612',
          'x\' = 7.77817; y\' = 30.40559'
        ],
        correct: 3,
        origin: 'الفصل الرابع (Ch.4) · تدوير بكسلات الخط بزاوية 45° حول نقطة الأصل',
        whyPoints: [
          'النقطة المولّدة عند `k = 6` هي `(27, 16)`.',
          '`x\' = (27 - 16) / √2 = 11 / √2 ≈ 7.77817`.',
          '`y\' = (27 + 16) / √2 = 43 / √2 ≈ 30.40559`.'
        ]
      },
      {
        num: 79,
        section: 'Question (VI) · تدوير نقاط بريزنهام بزاوية 45° حول (0,0) (Q76–Q80)',
        context: BRESENHAM_ROT45_CONTEXT,
        type: 'mcq',
        q: 'After counter-clockwise rotation with an angle 45°: For k = 7, what is the new pixel position?',
        options: [
          'x\' = 9.20123; y\' = 31.6262',
          'x\' = 9.5601; y\' = 28.0127',
          'x\' = 8.48528; y\' = 31.11269',
          'x\' = 7.7782; y\' = 31.9914'
        ],
        correct: 2,
        origin: 'الفصل الرابع (Ch.4) · تدوير بكسلات الخط بزاوية 45° حول نقطة الأصل',
        whyPoints: [
          'النقطة المولّدة عند `k = 7` هي `(28, 16)`.',
          '`x\' = (28 - 16) / √2 = 12 / √2 ≈ 8.48528`.',
          '`y\' = (28 + 16) / √2 = 44 / √2 ≈ 31.11270` (تطابق الاختيار `31.11269`).'
        ]
      },
      {
        num: 80,
        section: 'Question (VI) · تدوير نقاط بريزنهام بزاوية 45° حول (0,0) (Q76–Q80)',
        context: BRESENHAM_ROT45_CONTEXT,
        type: 'mcq',
        q: 'After counter-clockwise rotation with an angle 45°: For k = 9, what is the new pixel position?',
        options: [
          'x\' = 10.1234; y\' = 28.6262',
          'x\' = 9.5601; y\' = 28.0127',
          'x\' = 8.4853; y\' = 33.9411',
          'x\' = 8.4853; y\' = 31.1267'
        ],
        correct: 2,
        origin: 'الفصل الرابع (Ch.4) · تدوير بكسلات الخط بزاوية 45° حول نقطة الأصل',
        whyPoints: [
          'النقطة المولّدة عند `k = 9` هي نقطة النهاية `(30, 18)`.',
          '`x\' = (30 - 18) / √2 = 12 / √2 ≈ 8.4853`.',
          '`y\' = (30 + 18) / √2 = 48 / √2 ≈ 33.9411`.'
        ]
      }
    ]
  };

  /* ==========================================================================
     EXAM 2: FINAL MARCH 4, 2021 — MODEL 1 (90 QUESTIONS: Q1–Q90)
     ========================================================================== */
  root.CG_PAST_EXAMS['final-2021-march'] = {
    id: 'final-2021-march',
    kind: 'final',
    year: '2021',
    badgeCode: 'CS222 · FINAL MARCH 2021',
    shortTab: 'فاينل مارس 2021',
    shortTitle: 'امتحان الفاينل مارس 2021 — كامل (Model 1)',
    kicker: 'امتحان نهاية الفصل الدراسي الأول · 4 مارس 2021 · Model 1',
    title: 'امتحان الفاينل الرسمي مارس 2021 (90 سؤالاً) — جميع الأسئلة بالشرح والخطوات',
    metaLabel: 'مارس 2021 · فاينل رسمي (90 سؤال)',
    duration: '3 ساعات',
    questions: [
      /* ----------------------------------------------------------------------
         QUESTION (I): CHOOSE THE CORRECT ANSWER (Q1 – Q20)
         ---------------------------------------------------------------------- */
      {
        num: 1,
        section: 'Question (I) · اختر الإجابة الصحيحة (Q1–Q20)',
        type: 'mcq',
        q: 'Using advanced Computer Graphics techniques, we can generate images by a computer that are _________ from photographs of real objects.',
        options: ['Remarkable', 'Notable', 'Indistinguishable', 'Variant'],
        correct: 2,
        origin: 'الفصل الأول (Ch.1) · مقدمة في الرسوميات الحاسوبية الواقعية',
        whyPoints: [
          'بتقنيات الرسوميات المتقدمة يمكن للحاسوب توليد صور **لا يمكن تمييزها (`Indistinguishable`)** عن الصور الفوتوغرافية للأجسام الحقيقية (`Photorealism`).'
        ]
      },
      {
        num: 2,
        section: 'Question (I) · اختر الإجابة الصحيحة (Q1–Q20)',
        type: 'mcq',
        q: 'The applications of computer graphics are many and varied; we can, however, divide them into _________ major areas.',
        options: ['Three', 'Four', 'Five', 'Six'],
        correct: 1,
        origin: 'الفصل الأول (Ch.1) · المجالات الأربعة الرئيسية لتطبيقات الرسوميات',
        whyPoints: [
          'تنقسم تطبيقات الرسوميات الحاسوبية (بحسب `Edward Angel`) إلى **أربعة مجالات رئيسية (`Four`)**: عرض المعلومات (`Display of Information`)، التصميم (`Design`)، المحاكاة والرسوم المتحركة (`Simulation & Animation`)، وواجهات المستخدم (`User Interfaces`).'
        ]
      },
      {
        num: 3,
        section: 'Question (I) · اختر الإجابة الصحيحة (Q1–Q20)',
        type: 'mcq',
        q: 'Design is an _________ process.',
        options: ['Iterative', 'Easy', 'Noisy', 'Modern'],
        correct: 0,
        origin: 'الفصل الأول (Ch.1) · تطبيقات التصميم (CAD & Design)',
        whyPoints: [
          'التصميم الهندسي عملية **تكرارية (`Iterative process`)**: يصمم المهندس النموذج ويعاينه رسومياً ثم يعدّله مراراً حتى يصل للحل الأمثل.'
        ]
      },
      {
        num: 4,
        section: 'Question (I) · اختر الإجابة الصحيحة (Q1–Q20)',
        type: 'mcq',
        q: 'Today, the use of interactive graphical tools in _________ pervades fields such as architecture.',
        options: ['Graphics', 'Functions', 'Computer-Aided Design', 'Design'],
        correct: 2,
        origin: 'الفصل الأول (Ch.1) · التصميم بمساعدة الحاسوب (CAD)',
        whyPoints: [
          'استخدام الأدوات الرسومية التفاعلية في **التصميم بمساعدة الحاسوب (`Computer-Aided Design / CAD`)** منتشر بقوة في مجالات مثل العمارة والهندسة الميكانيكية والإلكترونية.'
        ]
      },
      {
        num: 5,
        section: 'Question (I) · اختر الإجابة الصحيحة (Q1–Q20)',
        type: 'mcq',
        q: 'Once graphics systems evolved to be capable of generating sophisticated images in real-time, designers and researchers began to use them as _________.',
        options: ['CAD', 'Simulators', 'Graphic functions', 'Design'],
        correct: 1,
        origin: 'الفصل الأول (Ch.1) · المحاكاة في الزمن الحقيقي (Real-Time Simulators)',
        whyPoints: [
          'بمجرد أن أصبحت أنظمة الرسوميات قادرة على توليد صور معقدة في الزمن الحقيقي (`real-time`)، بدأ المصممون والباحثون باستخدامها **كمحاكيات (`Simulators`)** مثل محاكيات الطيران.'
        ]
      },
      {
        num: 6,
        section: 'Question (I) · اختر الإجابة الصحيحة (Q1–Q20)',
        type: 'mcq',
        q: 'There are _________ major elements in the computer graphics system.',
        options: ['Four', 'Five', 'Six', 'Seven'],
        correct: 2,
        origin: 'الفصل الأول (Ch.1 · سلايد 24) · العناصر الستة لنظام الرسوميات',
        whyPoints: [
          'يتكون نظام الرسوميات الحاسوبية من **ستة عناصر رئيسية (`Six`)**: أجهزة الإدخال (`Input devices`)، المعالج (`Processor`)، الذاكرة (`Memory`)، مخزن الإطار (`Frame buffer`)، أجهزة الإخراج (`Output devices`)، ومعالج الرسوميات/المعالجة المركزية.'
        ]
      },
      {
        num: 7,
        section: 'Question (I) · اختر الإجابة الصحيحة (Q1–Q20)',
        type: 'mcq',
        q: 'The image we see on the output device is an array of picture elements, or _________, produced by the graphics system.',
        options: ['Pixels', 'Balls', 'Segments', 'Polygons'],
        correct: 0,
        origin: 'الفصل الأول (Ch.1) · تعريف البكسلات (Pixels)',
        whyPoints: [
          'الصورة المعروضة على جهاز الإخراج عبارة عن مصفوفة من عناصر الصورة (`picture elements`) وتُعرف اختصاراً باسم **البكسلات (`Pixels`)**.'
        ]
      },
      {
        num: 8,
        section: 'Question (I) · اختر الإجابة الصحيحة (Q1–Q20)',
        type: 'mcq',
        q: 'By using more bits to describe them can represent varying shades of color where 8 bits used for _________ colors.',
        options: ['64', '256', '128', '512'],
        correct: 1,
        origin: 'الفصل الأول (Ch.1) · عمق مخزن الإطار (Bit Depth)',
        whyPoints: [
          'باستخدام `8 bits` لكل بكسل يمكن تمثيل `2^8 = 256` لوناً أو درجة رمادية مختلفة.'
        ]
      },
      {
        num: 9,
        section: 'Question (I) · اختر الإجابة الصحيحة (Q1–Q20)',
        type: 'mcq',
        q: 'In _________ systems, there are 24 (or more) bits per pixel. Such systems can display sufficient colors to represent most images realistically.',
        options: ['Full-color', 'Gray', 'Vector drawing', 'Bitmap'],
        correct: 0,
        origin: 'الفصل الأول (Ch.1 · سلايد 32) · أنظمة الألوان الكاملة (Full-Color Systems)',
        whyPoints: [
          'الأنظمة التي تستخدم `24` بت أو أكثر لكل بكسل (أكثر من 16.7 مليون لون) تُسمّى **أنظمة الألوان الكاملة (`Full-color systems` أو `True-color`)**.'
        ]
      },
      {
        num: 10,
        section: 'Question (I) · اختر الإجابة الصحيحة (Q1–Q20)',
        type: 'mcq',
        q: 'The interface between an application program and a graphics system can specified through a set of functions that resides in a graphics library. These specifications are called the _________.',
        options: ['GUI', 'CAD', 'API', 'VSLI'],
        correct: 2,
        origin: 'الفصل الثاني (Ch.2) · واجهة برمجة التطبيقات (API)',
        whyPoints: [
          'مواصفات مجموعة الدوال التي تربط البرنامج التطبيقي بمكتبة ونظام الرسوميات تُسمّى **`API` (`Application Programmer\'s Interface`)**.'
        ]
      },
      {
        num: 11,
        section: 'Question (I) · اختر الإجابة الصحيحة (Q1–Q20)',
        type: 'mcq',
        q: 'The graphic functions divided into _________ major groups.',
        options: ['Four', 'Five', 'Six', 'Seven'],
        correct: 3,
        origin: 'الفصل الثاني (Ch.2 · سلايد 5) · المجموعات السبع لدوال الرسوميات',
        whyPoints: [
          'تنقسم دوال الرسوميات في الـ `API` إلى **سبع مجموعات رئيسية (`Seven`)**: `Primitive, Attribute, Viewing, Transformation, Input, Control, Query`.'
        ]
      },
      {
        num: 12,
        section: 'Question (I) · اختر الإجابة الصحيحة (Q1–Q20)',
        type: 'mcq',
        q: 'The _________ define the low-level objects, or atomic entities that our system can display.',
        options: ['Primitive functions', 'Attribute functions', 'Transformation functions', 'Viewing functions'],
        correct: 0,
        origin: 'الفصل الثاني (Ch.2) · دوال الأوليات (Primitive Functions)',
        whyPoints: [
          '**دوال الأوليات (`Primitive functions`)** هي التي تحدد الكائنات منخفضة المستوى أو الوحدات الذرية التي يعرضها النظام (نقاط، خطوط، مضلعات).'
        ]
      },
      {
        num: 13,
        section: 'Question (I) · اختر الإجابة الصحيحة (Q1–Q20)',
        type: 'mcq',
        q: 'One of the characteristics of a good API is that it provides the user with a set of _________ that allows her to carry out rotation, translation, and scaling.',
        options: ['Primitive functions', 'Attribute functions', 'Transformation functions', 'Viewing functions'],
        correct: 2,
        origin: 'الفصل الثاني (Ch.2) · دوال التحويلات (Transformation Functions)',
        whyPoints: [
          '**دوال التحويلات (`Transformation functions`)** توفر عمليات الدوران والإزاحة وتغيير المقياس على الكائنات.'
        ]
      },
      {
        num: 14,
        section: 'Question (I) · اختر الإجابة الصحيحة (Q1–Q20)',
        type: 'mcq',
        q: '_________ are specified in the problem domain and include points, line segments, polygons, curves, and surfaces.',
        options: ['Geometric functions', 'Geometric primitives', 'Transformations', 'Attributes'],
        correct: 1,
        origin: 'الفصل الثاني (Ch.2) · الأوليات الهندسية (Geometric Primitives)',
        whyPoints: [
          '**الأوليات الهندسية (`Geometric primitives`)** تُعرَّف في فضاء المسألة وتشمل النقاط والقطع المستقيمة والمضلعات والمنحنيات والأسطح.'
        ]
      },
      {
        num: 15,
        section: 'Question (I) · اختر الإجابة الصحيحة (Q1–Q20)',
        type: 'mcq',
        q: '_________ used to display the edges of closed objects, such as polygons, that have interiors.',
        options: ['Point', 'Line Segment', 'Straight Line', 'Polygons'],
        correct: 1,
        origin: 'الفصل الثاني (Ch.2) · القطع المستقيمة وحدود المضلعات (Line Segments)',
        whyPoints: [
          'تُستخدم **القطع المستقيمة (`Line Segment`)** لعرض أضلاع وحواف الكائنات المغلقة مثل المضلعات التي تمتلك مساحة داخلية.'
        ]
      },
      {
        num: 16,
        section: 'Question (I) · اختر الإجابة الصحيحة (Q1–Q20)',
        type: 'mcq',
        q: 'The usual rendering strategy of polygons is to start with a list of vertices and generate a set of triangles consistent with the polygon defined by the list—this process is known as _________.',
        options: ['Voxelization', 'Triangulation', 'Rendering', 'Filling'],
        correct: 1,
        origin: 'الفصل الثاني (Ch.2) · تثليث المضلعات (Triangulation)',
        whyPoints: [
          'تحويل المضلع المعرَّف بقائمة رؤوس إلى مجموعة مثلثات متوافقة معه يُعرف باسم **التثليث (`Triangulation`)**.'
        ]
      },
      {
        num: 17,
        section: 'Question (I) · اختر الإجابة الصحيحة (Q1–Q20)',
        type: 'mcq',
        q: 'In _________ color systems, the primaries are usually complementary colors: cyan, magenta, and yellow.',
        options: ['Full', 'Additive', 'Subtractive', 'Solid'],
        correct: 2,
        origin: 'الفصل الثاني (Ch.2) · أنظمة الألوان الطرحية (Subtractive Color Systems)',
        whyPoints: [
          'في **الأنظمة الطرحية (`Subtractive`)** تكون الألوان الأساسية هي `Cyan, Magenta, Yellow (CMY)` كما في الطباعة والأحبار.'
        ]
      },
      {
        num: 18,
        section: 'Question (I) · اختر الإجابة الصحيحة (Q1–Q20)',
        type: 'mcq',
        q: 'A computed line position of (10.48, 20.51), for example, would be converted to pixel position _________.',
        options: ['(11,21)', '(10.5,20.5)', '(10,20)', '(10,21)'],
        correct: 3,
        origin: 'الفصل الثالث · الجزء 1 (Ch.3 Part 1) · تقريب مواقع البكسلات',
        whyPoints: [
          'بتقريب كل إحداثي لأقرب عدد صحيح: `round(10.48) = 10` و `round(20.51) = 21` ⇒ **`(10, 21)`**.'
        ]
      },
      {
        num: 19,
        section: 'Question (I) · اختر الإجابة الصحيحة (Q1–Q20)',
        type: 'mcq',
        q: 'For the raster-graphics device-level algorithms, object positions are specified directly in _________ device coordinates.',
        options: ['Integer', 'Complex', 'Raster', 'Real'],
        correct: 0,
        origin: 'الفصل الثالث · الجزء 1 (Ch.3 Part 1) · إحداثيات الأجهزة النقطية',
        whyPoints: [
          'تُحدَّد مواضع الكائنات في خوارزميات مستوى الجهاز النقطي مباشرةً بإحداثيات **صحيحة (`Integer`)**.'
        ]
      },
      {
        num: 20,
        section: 'Question (I) · اختر الإجابة الصحيحة (Q1–Q20)',
        type: 'mcq',
        q: 'The shape of _________ is similar in each quadrant. Also, in each octant.',
        options: ['Line segment', 'Polygon', 'Circle', 'Oval'],
        correct: 2,
        origin: 'الفصل الثالث · الجزء 2 (Ch.3 Part 2) · التماثل الثماني للدائرة (Circle Symmetry)',
        whyPoints: [
          '**الدائرة (`Circle`)** هي الشكل الذي يتماثل في الأرباع الأربعة وكذلك في الأثمان الثمانية (`8-way octant symmetry`).'
        ]
      },

      /* ----------------------------------------------------------------------
         QUESTION (II): DIRECTIONAL SCALING ALONG ROTATED AXES (Q21 – Q30)
         ---------------------------------------------------------------------- */
      {
        num: 21,
        section: 'Question (II) · تغيير المقياس الاتجاهي Directional Scaling (Q21–Q30)',
        context: DIRECTIONAL_SCALING_SYM_CONTEXT,
        type: 'mcq',
        q: 'The value of the element a11 is:',
        options: [
          's1 sin²(θ) + s2 cos²(θ)',
          's1 cos²(θ) + s2 sin²(θ)',
          '(s2 - s1) sin(θ) cos(θ)',
          '(s2 + s1) sin(θ) cos(θ)'
        ],
        correct: 1,
        origin: 'الفصل الرابع (Ch.4) · اشتقاق مصفوفة القياس الاتجاهي (Directional Scaling)',
        whyPoints: [
          'بما أن المحور `s1` يميل بزاوية `-θ` أسفل محور `+x` والمحور `s2` عمودي عليه في الربع الأول، ندوّر أولاً عكس عقارب الساعة بزاوية `+θ` (`R(θ)`) لمحاذاة `s1` مع `x` و `s2` مع `y`، ثم نطبق `S(s1, s2)`، ثم نعيد التدوير بزاوية `-θ` (`R(-θ)`).',
          'بضرب `M = R(-θ) · S(s1, s2) · R(θ) = [[cos θ, sin θ], [-sin θ, cos θ]] · [[s1 cos θ, -s1 sin θ], [s2 sin θ, s2 cos θ]]` ينتج:',
          '**`a11 = s1 cos²(θ) + s2 sin²(θ)`**.'
        ]
      },
      {
        num: 22,
        section: 'Question (II) · تغيير المقياس الاتجاهي Directional Scaling (Q21–Q30)',
        context: DIRECTIONAL_SCALING_SYM_CONTEXT,
        type: 'mcq',
        q: 'The value of the element a12 is:',
        options: [
          's1 sin²(θ) + s2 cos²(θ)',
          's1 cos²(θ) + s2 sin²(θ)',
          '(s2 - s1) sin(θ) cos(θ)',
          '(s2 + s1) sin(θ) cos(θ)'
        ],
        correct: 2,
        origin: 'الفصل الرابع (Ch.4) · اشتقاق مصفوفة القياس الاتجاهي (Directional Scaling)',
        whyPoints: [
          'من الصف الأول × العمود الثاني في `R(-θ) · S(s1, s2) · R(θ)`:',
          '`a12 = cos θ · (-s1 sin θ) + sin θ · (s2 cos θ) = (s2 - s1) sin(θ) cos(θ)`.'
        ]
      },
      {
        num: 23,
        section: 'Question (II) · تغيير المقياس الاتجاهي Directional Scaling (Q21–Q30)',
        context: DIRECTIONAL_SCALING_SYM_CONTEXT,
        type: 'mcq',
        q: 'The value of the element a21 is:',
        options: [
          's1 sin²(θ) + s2 cos²(θ)',
          's1 cos²(θ) + s2 sin²(θ)',
          '(s2 - s1) cos(θ) sin(θ)',
          '(s2 + s1) sin(θ) cos(θ)'
        ],
        correct: 2,
        origin: 'الفصل الرابع (Ch.4) · اشتقاق مصفوفة القياس الاتجاهي (Directional Scaling)',
        whyPoints: [
          'مصفوفة القياس الاتجاهي متماثلة (`a21 = a12`): من الصف الثاني × العمود الأول:',
          '`a21 = (-sin θ)(s1 cos θ) + (cos θ)(s2 sin θ) = (s2 - s1) cos(θ) sin(θ)`.'
        ]
      },
      {
        num: 24,
        section: 'Question (II) · تغيير المقياس الاتجاهي Directional Scaling (Q21–Q30)',
        context: DIRECTIONAL_SCALING_SYM_CONTEXT,
        type: 'mcq',
        q: 'The value of the element a22 is:',
        options: [
          's1 sin²(θ) + s2 cos²(θ)',
          's1 sin²(θ) - s2 cos²(θ)',
          '(s2 - s1) sin(θ) cos(θ)',
          '(s2 + s1) sin(θ) cos(θ)'
        ],
        correct: 0,
        origin: 'الفصل الرابع (Ch.4) · اشتقاق مصفوفة القياس الاتجاهي (Directional Scaling)',
        whyPoints: [
          'من الصف الثاني × العمود الثاني في `R(-θ) · S(s1, s2) · R(θ)`:',
          '`a22 = (-sin θ)(-s1 sin θ) + (cos θ)(s2 cos θ) = s1 sin²(θ) + s2 cos²(θ)`.'
        ]
      },
      {
        num: 25,
        section: 'Question (II) · تغيير المقياس الاتجاهي Directional Scaling (Q21–Q30)',
        context: DIRECTIONAL_SCALING_NUM_CONTEXT,
        type: 'mcq',
        q: 'Use s1 = 1, s2 = 2, and θ = 45°: The new position of the vertex V1(2, 10) is:',
        options: ['(8, 16)', '(11, 9)', '(6, 11)', '(6, 18)'],
        correct: 0,
        origin: 'الفصل الرابع (Ch.4) · تطبيق عددي للقياس الاتجاهي (s1=1, s2=2, θ=45°)',
        whyPoints: [
          'عند `s1 = 1, s2 = 2, θ = 45°` (حيث `cos² = sin² = sin·cos = 0.5`): `a11 = a22 = 1(0.5) + 2(0.5) = 1.5` و `a12 = a21 = (2 - 1)(0.5) = 0.5`.',
          'إذن `x\' = 1.5x + 0.5y` و `y\' = 0.5x + 1.5y`.',
          'للرأس `V1(2, 10)`: `x\' = 1.5(2) + 0.5(10) = 3 + 5 = 8`، `y\' = 0.5(2) + 1.5(10) = 1 + 15 = 16` ⇒ **`(8, 16)`**.'
        ]
      },
      {
        num: 26,
        section: 'Question (II) · تغيير المقياس الاتجاهي Directional Scaling (Q21–Q30)',
        context: DIRECTIONAL_SCALING_NUM_CONTEXT,
        type: 'mcq',
        q: 'The new position of the vertex V2(6, 4) is:',
        options: ['(8, 16)', '(9, 21)', '(6, 17)', '(11, 9)'],
        correct: 3,
        origin: 'الفصل الرابع (Ch.4) · تطبيق عددي للقياس الاتجاهي (s1=1, s2=2, θ=45°)',
        whyPoints: [
          'للرأس `V2(6, 4)`:',
          '`x\' = 1.5(6) + 0.5(4) = 9 + 2 = 11`.',
          '`y\' = 0.5(6) + 1.5(4) = 3 + 6 = 9` ⇒ **`(11, 9)`**.'
        ]
      },
      {
        num: 27,
        section: 'Question (II) · تغيير المقياس الاتجاهي Directional Scaling (Q21–Q30)',
        context: DIRECTIONAL_SCALING_NUM_CONTEXT,
        type: 'mcq',
        q: 'The new position of the vertex V3(10, 5) is:',
        options: ['(15.5, 14.5)', '(17.5, 12.5)', '(12.5, 14)', '(9, 16)'],
        correct: 1,
        origin: 'الفصل الرابع (Ch.4) · تطبيق عددي للقياس الاتجاهي (s1=1, s2=2, θ=45°)',
        whyPoints: [
          'للرأس `V3(10, 5)`:',
          '`x\' = 1.5(10) + 0.5(5) = 15 + 2.5 = 17.5`.',
          '`y\' = 0.5(10) + 1.5(5) = 5 + 7.5 = 12.5` ⇒ **`(17.5, 12.5)`**.'
        ]
      },
      {
        num: 28,
        section: 'Question (II) · تغيير المقياس الاتجاهي Directional Scaling (Q21–Q30)',
        context: DIRECTIONAL_SCALING_NUM_CONTEXT,
        type: 'mcq',
        q: 'The new position of the vertex V4(12, 12) is:',
        options: ['(20, 20)', '(18, 18)', '(24, 24)', '(22.5, 22.5)'],
        correct: 2,
        origin: 'الفصل الرابع (Ch.4) · تطبيق عددي للقياس الاتجاهي (s1=1, s2=2, θ=45°)',
        whyPoints: [
          'للرأس `V4(12, 12)`:',
          '`x\' = 1.5(12) + 0.5(12) = 18 + 6 = 24`.',
          '`y\' = 0.5(12) + 1.5(12) = 6 + 18 = 24` ⇒ **`(24, 24)`** (لأن `(12,12)` يقع مباشرة على محور `s2` فيُضرب في `s2 = 2`).'
        ]
      },
      {
        num: 29,
        section: 'Question (II) · تغيير المقياس الاتجاهي Directional Scaling (Q21–Q30)',
        context: DIRECTIONAL_SCALING_NUM_CONTEXT,
        type: 'mcq',
        q: 'The new position of the vertex V5(8, 18) is:',
        options: ['(18, 16)', '(21, 31)', '(22, 29)', '(20, 30)'],
        correct: 1,
        origin: 'الفصل الرابع (Ch.4) · تطبيق عددي للقياس الاتجاهي (s1=1, s2=2, θ=45°)',
        whyPoints: [
          'للرأس `V5(8, 18)`:',
          '`x\' = 1.5(8) + 0.5(18) = 12 + 9 = 21`.',
          '`y\' = 0.5(8) + 1.5(18) = 4 + 27 = 31` ⇒ **`(21, 31)`**.'
        ]
      },
      {
        num: 30,
        section: 'Question (II) · تغيير المقياس الاتجاهي Directional Scaling (Q21–Q30)',
        context: DIRECTIONAL_SCALING_NUM_CONTEXT,
        type: 'mcq',
        q: 'The new position of the vertex V6(3, 16) is:',
        options: ['(12.5, 25.5)', '(15.5, 26)', '(11.5, 22.5)', '(11.5, 23)'],
        correct: 0,
        origin: 'الفصل الرابع (Ch.4) · تطبيق عددي للقياس الاتجاهي (s1=1, s2=2, θ=45°)',
        whyPoints: [
          'للرأس `V6(3, 16)`:',
          '`x\' = 1.5(3) + 0.5(16) = 4.5 + 8 = 12.5`.',
          '`y\' = 0.5(3) + 1.5(16) = 1.5 + 24 = 25.5` ⇒ **`(12.5, 25.5)`**.'
        ]
      },

      /* ----------------------------------------------------------------------
         QUESTION (III): BRESENHAM LINE (20,10)->(30,18) + 45° ROTATION (Q31 – Q45)
         ---------------------------------------------------------------------- */
      {
        num: 31,
        section: 'Question (III) · خوارزمية بريزنهام Bresenham + الدوران 45° (Q31–Q45)',
        context: BRESENHAM_LINE_CONTEXT,
        type: 'mcq',
        q: 'For k = 0, what is the generated pixel position?',
        options: ['(20, 10)', '(20, 11)', '(21, 11)', '(10, 20)'],
        correct: 2,
        origin: 'الفصل الثالث · الجزء 1 (Ch.3 Part 1) · خوارزمية Bresenham للخطوط',
        whyPoints: [
          '`Δx = 10, Δy = 8, 2Δy = 16, 2Δy - 2Δx = -4`، والمعامل الابتدائي `p0 = 2Δy - Δx = 16 - 10 = 6 >= 0`.',
          'بما أن `p0 >= 0` نزيد `x` و `y` معاً من `(20, 10)` ⇒ **`(21, 11)`**.'
        ]
      },
      {
        num: 32,
        section: 'Question (III) · خوارزمية بريزنهام Bresenham + الدوران 45° (Q31–Q45)',
        context: BRESENHAM_LINE_CONTEXT,
        type: 'mcq',
        q: 'For k = 1, what is the generated pixel position?',
        options: ['(22, 12)', '(21, 11)', '(21, 12)', '(21, 13)'],
        correct: 0,
        origin: 'الفصل الثالث · الجزء 1 (Ch.3 Part 1) · تتبّع خطوات Bresenham',
        whyPoints: [
          '`p1 = p0 - 4 = 6 - 4 = 2 >= 0` ⇒ نزيد `x` و `y` معاً من `(21, 11)` فنحصل على **`(22, 12)`**.'
        ]
      },
      {
        num: 33,
        section: 'Question (III) · خوارزمية بريزنهام Bresenham + الدوران 45° (Q31–Q45)',
        context: BRESENHAM_LINE_CONTEXT,
        type: 'mcq',
        q: 'For k = 2, what is the generated pixel position?',
        options: ['(22, 13)', '(23, 13)', '(22, 12)', '(23, 12)'],
        correct: 3,
        origin: 'الفصل الثالث · الجزء 1 (Ch.3 Part 1) · تتبّع خطوات Bresenham',
        whyPoints: [
          '`p2 = p1 - 4 = 2 - 4 = -2 < 0` ⇒ نزيد `x` فقط وتبقى `y = 12` فنحصل على **`(23, 12)`**.'
        ]
      },
      {
        num: 34,
        section: 'Question (III) · خوارزمية بريزنهام Bresenham + الدوران 45° (Q31–Q45)',
        context: BRESENHAM_LINE_CONTEXT,
        type: 'mcq',
        q: 'For k = 3, what is the value of decision parameter p3?',
        options: ['12', '10', '14', '13'],
        correct: 2,
        origin: 'الفصل الثالث · الجزء 1 (Ch.3 Part 1) · تتبّع خطوات Bresenham',
        whyPoints: [
          'بما أن `p2 = -2 < 0`: `p3 = p2 + 2Δy = -2 + 16 = 14`.'
        ]
      },
      {
        num: 35,
        section: 'Question (III) · خوارزمية بريزنهام Bresenham + الدوران 45° (Q31–Q45)',
        context: BRESENHAM_LINE_CONTEXT,
        type: 'mcq',
        q: 'For k = 4, what is the generated pixel position?',
        options: ['(24, 13)', '(24, 14)', '(25, 13)', '(25, 14)'],
        correct: 3,
        origin: 'الفصل الثالث · الجزء 1 (Ch.3 Part 1) · تتبّع خطوات Bresenham',
        whyPoints: [
          'عند `k = 3`: `p3 = 14 >= 0` ⇒ `(24, 13)` و `p4 = 14 - 4 = 10 >= 0`.',
          'عند `k = 4`: `p4 = 10 >= 0` ⇒ نزيد `x` و `y` معاً لنحصل على **`(25, 14)`**.'
        ]
      },
      {
        num: 36,
        section: 'Question (III) · خوارزمية بريزنهام Bresenham + الدوران 45° (Q31–Q45)',
        context: BRESENHAM_LINE_CONTEXT,
        type: 'mcq',
        q: 'For k = 6, what is the value of decision parameter p6?',
        options: ['6', '-6', '2', '-2'],
        correct: 2,
        origin: 'الفصل الثالث · الجزء 1 (Ch.3 Part 1) · تتبّع خطوات Bresenham',
        whyPoints: [
          '`p4 = 10 >= 0 ⇒ p5 = 10 - 4 = 6 >= 0` (البيكسل `(26, 15)`).',
          'وبالتالي `p6 = p5 - 4 = 6 - 4 = 2`.'
        ]
      },
      {
        num: 37,
        section: 'Question (III) · خوارزمية بريزنهام Bresenham + الدوران 45° (Q31–Q45)',
        context: BRESENHAM_LINE_CONTEXT,
        type: 'mcq',
        q: 'For k = 7, what is the generated pixel position?',
        options: ['(28, 17)', '(26, 16)', '(27, 17)', '(28, 16)'],
        correct: 3,
        origin: 'الفصل الثالث · الجزء 1 (Ch.3 Part 1) · تتبّع خطوات Bresenham',
        whyPoints: [
          'عند `k = 6`: `p6 = 2 >= 0` ⇒ `(27, 16)` و `p7 = 2 - 4 = -2 < 0`.',
          'عند `k = 7`: `p7 = -2 < 0` ⇒ نزيد `x` فقط فنحصل على **`(28, 16)`**.'
        ]
      },
      {
        num: 38,
        section: 'Question (III) · خوارزمية بريزنهام Bresenham + الدوران 45° (Q31–Q45)',
        context: BRESENHAM_LINE_CONTEXT,
        type: 'mcq',
        q: 'For k = 8, what is the value of decision parameter p8?',
        options: ['10', '14', '6', '-2'],
        correct: 1,
        origin: 'الفصل الثالث · الجزء 1 (Ch.3 Part 1) · تتبّع خطوات Bresenham',
        whyPoints: [
          'بما أن `p7 = -2 < 0`: `p8 = p7 + 2Δy = -2 + 16 = 14`.'
        ]
      },
      {
        num: 39,
        section: 'Question (III) · خوارزمية بريزنهام Bresenham + الدوران 45° (Q31–Q45)',
        context: BRESENHAM_LINE_CONTEXT,
        type: 'mcq',
        q: 'For k = 8, what is the generated pixel position?',
        options: ['(28, 18)', '(27, 18)', '(29, 18)', '(29, 17)'],
        correct: 3,
        origin: 'الفصل الثالث · الجزء 1 (Ch.3 Part 1) · تتبّع خطوات Bresenham',
        whyPoints: [
          'عند `k = 8`: `p8 = 14 >= 0` ⇒ نزيد `x` و `y` معاً من `(28, 16)` فنحصل على **`(29, 17)`**.'
        ]
      },
      {
        num: 40,
        section: 'Question (III) · خوارزمية بريزنهام Bresenham + الدوران 45° (Q31–Q45)',
        context: BRESENHAM_LINE_CONTEXT,
        type: 'mcq',
        q: 'For k = 9, what is the value of decision parameter p9?',
        options: ['10', '14', '6', '-2'],
        correct: 0,
        origin: 'الفصل الثالث · الجزء 1 (Ch.3 Part 1) · تتبّع خطوات Bresenham',
        whyPoints: [
          'بما أن `p8 = 14 >= 0`: `p9 = p8 - 4 = 14 - 4 = 10` (ويولّد نقطة النهاية `(30, 18)`).'
        ]
      },
      {
        num: 41,
        section: 'Question (III) · تدوير نقاط بريزنهام بزاوية 45° حول (0,0) (Q41–Q45)',
        context: BRESENHAM_ROT45_CONTEXT,
        type: 'mcq',
        q: 'After counter-clockwise rotation with an angle 45°: For k = 0, what is the new pixel position?',
        options: [
          'x\' = 7.0711; y\' = 22.6274',
          'x\' = 9.2301; y\' = 21.0023',
          'x\' = 8.0091; y\' = 20.612',
          'x\' = 6.8791; y\' = 19.0813'
        ],
        correct: 0,
        origin: 'الفصل الرابع (Ch.4) · تدوير بكسلات الخط بزاوية 45° حول نقطة الأصل',
        whyPoints: [
          'البيكسل عند `k = 0` هو `(21, 11)`.',
          '`x\' = (21 - 11) / √2 = 10 / √2 ≈ 7.0711`.',
          '`y\' = (21 + 11) / √2 = 32 / √2 ≈ 22.6274`.'
        ]
      },
      {
        num: 42,
        section: 'Question (III) · تدوير نقاط بريزنهام بزاوية 45° حول (0,0) (Q41–Q45)',
        context: BRESENHAM_ROT45_CONTEXT,
        type: 'mcq',
        q: 'After counter-clockwise rotation with an angle 45°: For k = 2, what is the new pixel position?',
        options: [
          'x\' = 7.0711; y\' = 22.6274',
          'x\' = 7.2301; y\' = 21.0023',
          'x\' = 7.7782; y\' = 24.7487',
          'x\' = 8.0091; y\' = 23.612'
        ],
        correct: 2,
        origin: 'الفصل الرابع (Ch.4) · تدوير بكسلات الخط بزاوية 45° حول نقطة الأصل',
        whyPoints: [
          'البيكسل عند `k = 2` هو `(23, 12)`.',
          '`x\' = (23 - 12) / √2 = 11 / √2 ≈ 7.7782`.',
          '`y\' = (23 + 12) / √2 = 35 / √2 ≈ 24.7487`.'
        ]
      },
      {
        num: 43,
        section: 'Question (III) · تدوير نقاط بريزنهام بزاوية 45° حول (0,0) (Q41–Q45)',
        context: BRESENHAM_ROT45_CONTEXT,
        type: 'mcq',
        q: 'After counter-clockwise rotation with an angle 45°: For k = 5, what is the new pixel position?',
        options: [
          'x\' = 9.0214; y\' = 26.6274',
          'x\' = 8.2301; y\' = 21.0023',
          'x\' = 8.0091; y\' = 25.612',
          'x\' = 7.7782; y\' = 28.9914'
        ],
        correct: 3,
        origin: 'الفصل الرابع (Ch.4) · تدوير بكسلات الخط بزاوية 45° حول نقطة الأصل',
        whyPoints: [
          'البيكسل عند `k = 5` هو `(26, 15)`.',
          '`x\' = (26 - 15) / √2 = 11 / √2 ≈ 7.7782`.',
          '`y\' = (26 + 15) / √2 = 41 / √2 ≈ 28.9914`.'
        ]
      },
      {
        num: 44,
        section: 'Question (III) · تدوير نقاط بريزنهام بزاوية 45° حول (0,0) (Q41–Q45)',
        context: BRESENHAM_ROT45_CONTEXT,
        type: 'mcq',
        q: 'After counter-clockwise rotation with an angle 45°: For k = 8, what is the new pixel position?',
        options: [
          'x\' = 10.123; y\' = 28.6262',
          'x\' = 9.5601; y\' = 28.0127',
          'x\' = 8.4853; y\' = 32.5659',
          'x\' = 7.7782; y\' = 28.9914'
        ],
        correct: 2,
        origin: 'الفصل الرابع (Ch.4) · تدوير بكسلات الخط بزاوية 45° حول نقطة الأصل',
        whyPoints: [
          'البيكسل عند `k = 8` هو `(29, 17)`.',
          '`x\' = (29 - 17) / √2 = 12 / √2 ≈ 8.4853`، و `y\' = (29 + 17) / √2 = 46 / √2 ≈ 32.5269`.',
          'ملاحظة: في ورقة الامتحان طُبع `y\' = 32.5659` بخطأ مطبعي طفيف في خانتين (`56` بدل `52`)، وهو الاختيار الوحيد المطابق لقيمة `x\' = 8.4853` وقيمة `y\' ≈ 32.5`.'
        ]
      },
      {
        num: 45,
        section: 'Question (III) · تدوير نقاط بريزنهام بزاوية 45° حول (0,0) (Q41–Q45)',
        context: BRESENHAM_ROT45_CONTEXT,
        type: 'mcq',
        q: 'After counter-clockwise rotation with an angle 45°: For k = 9, what is the new pixel position?',
        options: [
          'x\' = 10.1234; y\' = 28.6262',
          'x\' = 9.5601; y\' = 28.0127',
          'x\' = 8.4853; y\' = 33.9411',
          'x\' = 8.4853; y\' = 31.1267'
        ],
        correct: 2,
        origin: 'الفصل الرابع (Ch.4) · تدوير بكسلات الخط بزاوية 45° حول نقطة الأصل',
        whyPoints: [
          'البيكسل عند `k = 9` هو `(30, 18)`.',
          '`x\' = (30 - 18) / √2 = 12 / √2 ≈ 8.4853`.',
          '`y\' = (30 + 18) / √2 = 48 / √2 ≈ 33.9411`.'
        ]
      },

      /* ----------------------------------------------------------------------
         QUESTION (IV): 2D ROTATION ABOUT FIXED POINT (xg, yg) (Q46 – Q55)
         ---------------------------------------------------------------------- */
      {
        num: 46,
        section: 'Question (IV) · الدوران حول نقطة ثابتة (xg, yg) (Q46–Q55)',
        context: ROTATION_PIVOT_CONTEXT,
        type: 'mcq',
        q: 'The value of A2 using (xg, yg) and the rotation angle (θ) is _________.',
        options: ['-sin θ', 'cos θ', '(1 - cos θ)', '(1 - sin θ)'],
        correct: 0,
        origin: 'الفصل الرابع (Ch.4) · مصفوفة الدوران حول نقطة ثابتة (Fixed-Point Rotation)',
        whyPoints: [
          'من `M = T(xg, yg) · R(θ) · T(-xg, -yg)` يكون الصف الأول `[cos θ, -sin θ, A3]`، إذن **`A2 = -sin θ`**.'
        ]
      },
      {
        num: 47,
        section: 'Question (IV) · الدوران حول نقطة ثابتة (xg, yg) (Q46–Q55)',
        context: ROTATION_PIVOT_CONTEXT,
        type: 'mcq',
        q: 'The value of A3 using (xg, yg) and the rotation angle (θ) is _________.',
        options: ['sin θ', 'xg(1 - cos θ) + yg sin θ', '(1 - cos θ)', '(1 - sin θ)'],
        correct: 1,
        origin: 'الفصل الرابع (Ch.4) · مصفوفة الدوران حول نقطة ثابتة (Fixed-Point Rotation)',
        whyPoints: [
          'من ضرب `T(xg, yg) · R(θ) · T(-xg, -yg)`: **`A3 = xg(1 - cos θ) + yg sin θ`**.'
        ]
      },
      {
        num: 48,
        section: 'Question (IV) · الدوران حول نقطة ثابتة (xg, yg) (Q46–Q55)',
        context: ROTATION_PIVOT_CONTEXT,
        type: 'mcq',
        q: 'The value of A5 using (xg, yg) and the rotation angle (θ) is _________.',
        options: ['sin θ', 'cos θ', '(1 - cos θ)', '(1 - sin θ)'],
        correct: 1,
        origin: 'الفصل الرابع (Ch.4) · مصفوفة الدوران حول نقطة ثابتة (Fixed-Point Rotation)',
        whyPoints: [
          'الصف الثاني من المصفوفة هو `[sin θ, cos θ, A6]`، إذن **`A5 = cos θ`**.'
        ]
      },
      {
        num: 49,
        section: 'Question (IV) · الدوران حول نقطة ثابتة (xg, yg) (Q46–Q55)',
        context: ROTATION_PIVOT_CONTEXT,
        type: 'mcq',
        q: 'The value of A6 using (xg, yg) and the rotation angle (θ) is _________.',
        options: ['sin θ', 'cos θ', '(1 - cos θ)', 'yg(1 - cos θ) - xg sin θ'],
        correct: 3,
        origin: 'الفصل الرابع (Ch.4) · مصفوفة الدوران حول نقطة ثابتة (Fixed-Point Rotation)',
        whyPoints: [
          'عنصر الإزاحة الرأسية في `T(xg, yg) · R(θ) · T(-xg, -yg)` يساوي: **`A6 = yg(1 - cos θ) - xg sin θ`**.'
        ]
      },
      {
        num: 50,
        section: 'Question (IV) · الدوران حول نقطة ثابتة (xg, yg) (Q46–Q55)',
        context: ROTATION_PIVOT_NUM_CONTEXT,
        type: 'mcq',
        q: 'The value of A1 using xg = 1, yg = 1 and θ = 45° is _________.',
        options: ['-0.7683', '0.7071', '-0.8691', '-1.0016'],
        correct: 1,
        origin: 'الفصل الرابع (Ch.4) · تطبيق عددي لمصفوفة الدوران حول (1,1)',
        whyPoints: [
          '`A1 = cos(45°) = √2 / 2 ≈ 0.7071`.'
        ]
      },
      {
        num: 51,
        section: 'Question (IV) · الدوران حول نقطة ثابتة (xg, yg) (Q46–Q55)',
        context: ROTATION_PIVOT_NUM_CONTEXT,
        type: 'mcq',
        q: 'The value of A2 using xg = 1, yg = 1 and θ = 45° is _________.',
        options: ['-0.7071', '-0.6535', '-0.4041', '-1.0444'],
        correct: 0,
        origin: 'الفصل الرابع (Ch.4) · تطبيق عددي لمصفوفة الدوران حول (1,1)',
        whyPoints: [
          '`A2 = -sin(45°) = -√2 / 2 ≈ -0.7071`.'
        ]
      },
      {
        num: 52,
        section: 'Question (IV) · الدوران حول نقطة ثابتة (xg, yg) (Q46–Q55)',
        context: ROTATION_PIVOT_NUM_CONTEXT,
        type: 'mcq',
        q: 'The value of A3 using xg = 1, yg = 1 and θ = 45° is _________.',
        options: ['1.000', '1.0013', '1.0033', '1.0112'],
        correct: 0,
        origin: 'الفصل الرابع (Ch.4) · تطبيق عددي لمصفوفة الدوران حول (1,1)',
        whyPoints: [
          '`A3 = 1·(1 - cos 45°) + 1·sin 45° = 1 - 0.7071 + 0.7071 = 1.000`.'
        ]
      },
      {
        num: 53,
        section: 'Question (IV) · الدوران حول نقطة ثابتة (xg, yg) (Q46–Q55)',
        context: ROTATION_PIVOT_NUM_CONTEXT,
        type: 'mcq',
        q: 'The value of A4 using xg = 1, yg = 1 and θ = 45° is _________.',
        options: ['0.1171', '0.9011', '0.7071', '0.6671'],
        correct: 2,
        origin: 'الفصل الرابع (Ch.4) · تطبيق عددي لمصفوفة الدوران حول (1,1)',
        whyPoints: [
          '`A4 = sin(45°) = √2 / 2 ≈ 0.7071`.'
        ]
      },
      {
        num: 54,
        section: 'Question (IV) · الدوران حول نقطة ثابتة (xg, yg) (Q46–Q55)',
        context: ROTATION_PIVOT_NUM_CONTEXT,
        type: 'mcq',
        q: 'The value of A5 using xg = 1, yg = 1 and θ = 45° is _________.',
        options: ['-0.4037', '-0.4037', '0.7071', '-0.1037'],
        correct: 2,
        origin: 'الفصل الرابع (Ch.4) · تطبيق عددي لمصفوفة الدوران حول (1,1)',
        whyPoints: [
          '`A5 = cos(45°) = √2 / 2 ≈ 0.7071`.'
        ]
      },
      {
        num: 55,
        section: 'Question (IV) · الدوران حول نقطة ثابتة (xg, yg) (Q46–Q55)',
        context: ROTATION_PIVOT_NUM_CONTEXT,
        type: 'mcq',
        q: 'The value of A6 using xg = 1, yg = 1 and θ = 45° is _________.',
        options: ['0.4419', '0.1101', '0.6288', '-0.4142'],
        correct: 3,
        origin: 'الفصل الرابع (Ch.4) · تطبيق عددي لمصفوفة الدوران حول (1,1)',
        whyPoints: [
          '`A6 = 1·(1 - cos 45°) - 1·sin 45° = 1 - 2(0.7071) = 1 - 1.4142 = -0.4142`.'
        ]
      },

      /* ----------------------------------------------------------------------
         QUESTION (V): MIDPOINT CIRCLE ALGORITHM r = 10 (Q56 – Q65)
         ---------------------------------------------------------------------- */
      {
        num: 56,
        section: 'Question (V) · خوارزمية الدائرة Midpoint Circle (r = 10) (Q56–Q65)',
        context: MIDPOINT_CIRCLE_R10_CONTEXT,
        type: 'mcq',
        q: 'For k = 0, the value of the decision parameter, p0 is:',
        options: ['9', '-6', '-9', '6'],
        correct: 2,
        origin: 'الفصل الثالث · الجزء 2 (Ch.3 Part 2) · خوارزمية Midpoint Circle',
        whyPoints: [
          'معامل القرار الابتدائي لنصف قطر صحيح `r = 10`: `p0 = 1 - r = 1 - 10 = -9`.'
        ]
      },
      {
        num: 57,
        section: 'Question (V) · خوارزمية الدائرة Midpoint Circle (r = 10) (Q56–Q65)',
        context: MIDPOINT_CIRCLE_R10_CONTEXT,
        type: 'mcq',
        q: 'For k = 1, what is the generated pixel position?',
        options: ['(2, 12)', '(1, 11)', '(2, 11)', '(2, 10)'],
        correct: 3,
        origin: 'الفصل الثالث · الجزء 2 (Ch.3 Part 2) · تتبّع خطوات Midpoint Circle',
        whyPoints: [
          'عند `k = 0`: `p0 = -9 < 0` ⇒ `(1, 10)` و `p1 = -9 + 2(1) + 1 = -6`.',
          'عند `k = 1`: `p1 = -6 < 0` ⇒ نزيد `x` فقط وتبقى `y = 10`: **`(2, 10)`**.'
        ]
      },
      {
        num: 58,
        section: 'Question (V) · خوارزمية الدائرة Midpoint Circle (r = 10) (Q56–Q65)',
        context: MIDPOINT_CIRCLE_R10_CONTEXT,
        type: 'mcq',
        q: 'For k = 2, the value of the decision parameter, p2 is:',
        options: ['-1', '-3', '6', '2'],
        correct: 0,
        origin: 'الفصل الثالث · الجزء 2 (Ch.3 Part 2) · تتبّع خطوات Midpoint Circle',
        whyPoints: [
          'بعد النقطة `(2, 10)` مع `p1 = -6 < 0`: `p2 = -6 + 2(2) + 1 = -1`.'
        ]
      },
      {
        num: 59,
        section: 'Question (V) · خوارزمية الدائرة Midpoint Circle (r = 10) (Q56–Q65)',
        context: MIDPOINT_CIRCLE_R10_CONTEXT,
        type: 'mcq',
        q: 'For k = 2, what is the generated pixel position?',
        options: ['(3, 12)', '(3, 10)', '(3, 11)', '(2, 13)'],
        correct: 1,
        origin: 'الفصل الثالث · الجزء 2 (Ch.3 Part 2) · تتبّع خطوات Midpoint Circle',
        whyPoints: [
          'بما أن `p2 = -1 < 0`: نزيد `x` فقط وتبقى `y = 10` ⇒ **`(3, 10)`**.'
        ]
      },
      {
        num: 60,
        section: 'Question (V) · خوارزمية الدائرة Midpoint Circle (r = 10) (Q56–Q65)',
        context: MIDPOINT_CIRCLE_R10_CONTEXT,
        type: 'mcq',
        q: 'For k = 3, the value of the decision parameter, p3 is:',
        options: ['5', '7', '6', '-6'],
        correct: 2,
        origin: 'الفصل الثالث · الجزء 2 (Ch.3 Part 2) · تتبّع خطوات Midpoint Circle',
        whyPoints: [
          'بعد النقطة `(3, 10)` مع `p2 = -1 < 0`: `p3 = -1 + 2(3) + 1 = 6`.'
        ]
      },
      {
        num: 61,
        section: 'Question (V) · خوارزمية الدائرة Midpoint Circle (r = 10) (Q56–Q65)',
        context: MIDPOINT_CIRCLE_R10_CONTEXT,
        type: 'mcq',
        q: 'For k = 3, what is the generated pixel position?',
        options: ['(4, 10)', '(4, 9)', '(5, 9)', '(4, 8)'],
        correct: 1,
        origin: 'الفصل الثالث · الجزء 2 (Ch.3 Part 2) · تتبّع خطوات Midpoint Circle',
        whyPoints: [
          'بما أن `p3 = 6 >= 0`: نزيد `x` إلى `4` وننقص `y` إلى `9` ⇒ **`(4, 9)`**.'
        ]
      },
      {
        num: 62,
        section: 'Question (V) · خوارزمية الدائرة Midpoint Circle (r = 10) (Q56–Q65)',
        context: MIDPOINT_CIRCLE_R10_CONTEXT,
        type: 'mcq',
        q: 'For k = 4, what is the generated pixel position?',
        options: ['(4, 10)', '(5, 9)', '(5, 8)', '(6, 9)'],
        correct: 1,
        origin: 'الفصل الثالث · الجزء 2 (Ch.3 Part 2) · تتبّع خطوات Midpoint Circle',
        whyPoints: [
          'نحدّث `p4 = 6 + 2(4) + 1 - 2(9) = -3 < 0`.',
          'بما أن `p4 < 0`: نزيد `x` فقط وتبقى `y = 9` ⇒ **`(5, 9)`**.'
        ]
      },
      {
        num: 63,
        section: 'Question (V) · خوارزمية الدائرة Midpoint Circle (r = 10) (Q56–Q65)',
        context: MIDPOINT_CIRCLE_R10_CONTEXT,
        type: 'mcq',
        q: 'For k = 5, the value of the decision parameter, p5 is:',
        options: ['7', '-8', '8', '-6'],
        correct: 2,
        origin: 'الفصل الثالث · الجزء 2 (Ch.3 Part 2) · تتبّع خطوات Midpoint Circle',
        whyPoints: [
          'بعد النقطة `(5, 9)` مع `p4 = -3 < 0`: `p5 = -3 + 2(5) + 1 = 8`.'
        ]
      },
      {
        num: 64,
        section: 'Question (V) · خوارزمية الدائرة Midpoint Circle (r = 10) (Q56–Q65)',
        context: MIDPOINT_CIRCLE_R10_CONTEXT,
        type: 'mcq',
        q: 'For k = 5, what is the generated pixel position?',
        options: ['(5, 8)', '(7, 7)', '(6, 8)', '(6, 7)'],
        correct: 2,
        origin: 'الفصل الثالث · الجزء 2 (Ch.3 Part 2) · تتبّع خطوات Midpoint Circle',
        whyPoints: [
          'بما أن `p5 = 8 >= 0`: نزيد `x` إلى `6` وننقص `y` إلى `8` ⇒ **`(6, 8)`**.'
        ]
      },
      {
        num: 65,
        section: 'Question (V) · خوارزمية الدائرة Midpoint Circle (r = 10) (Q56–Q65)',
        context: MIDPOINT_CIRCLE_R10_CONTEXT,
        type: 'mcq',
        q: 'For k = 6, the value of the decision parameter, p6 is:',
        options: ['4', '3', '5', '6'],
        correct: 2,
        origin: 'الفصل الثالث · الجزء 2 (Ch.3 Part 2) · تتبّع خطوات Midpoint Circle',
        whyPoints: [
          'بعد النقطة `(6, 8)` مع `p5 = 8 >= 0`: `p6 = 8 + 2(6) + 1 - 2(8) = 5` (وتولّد الخطوة `(7, 7)` ثم تتوقف الخوارزمية).'
        ]
      },

      /* ----------------------------------------------------------------------
         QUESTION (VI): THEORY / TRANSFORMATIONS / PRIMITIVES (Q66 – Q80)
         ---------------------------------------------------------------------- */
      {
        num: 66,
        section: 'Question (VI) · مفاهيم الأوليات والتحويلات 2D/3D (Q66–Q80)',
        type: 'mcq',
        q: 'Two successive rotations with angles θ1 and θ2 is equivalent to a rotation with the angle _________.',
        options: ['2(θ1 + θ2)', 'θ1 - θ2', 'θ1 + θ2', 'θ2 - θ1'],
        correct: 2,
        origin: 'الفصل الرابع (Ch.4) · دمج الدورانات المتتالية (Successive Rotations)',
        whyPoints: [
          'الدورانات المتتالية جمعية: `R(θ2) · R(θ1) = R(θ1 + θ2)`.'
        ]
      },
      {
        num: 67,
        section: 'Question (VI) · مفاهيم الأوليات والتحويلات 2D/3D (Q66–Q80)',
        type: 'mcq',
        q: 'In Computer Graphics, primitives could be separated into two classes: geometric primitives and _________ primitives.',
        options: ['Polygon', 'Image/Raster', 'Polyline', 'Depth'],
        correct: 1,
        origin: 'الفصل الثاني (Ch.2) · تصنيف الأوليات (Geometric vs Image/Raster)',
        whyPoints: [
          'تنقسم الأوليات إلى أوليات هندسية (`Geometric primitives`) وأوليات **صورية/نقطية (`Image/Raster primitives`)**.'
        ]
      },
      {
        num: 68,
        section: 'Question (VI) · مفاهيم الأوليات والتحويلات 2D/3D (Q66–Q80)',
        type: 'mcq',
        q: 'In Computer Graphics, if successive vertices (and line segments) are connected, this form is called _________.',
        options: ['Polygon', 'Image/Raster', 'Polyline', 'Depth'],
        correct: 2,
        origin: 'الفصل الثاني (Ch.2) · الخطوط المتعددة المتصلة (Polyline)',
        whyPoints: [
          'سلسلة الرؤوس والقطع المستقيمة المتصلة المتتالية تُسمّى **`Polyline`**.'
        ]
      },
      {
        num: 69,
        section: 'Question (VI) · مفاهيم الأوليات والتحويلات 2D/3D (Q66–Q80)',
        type: 'mcq',
        q: 'Two successive uniform scaling with scaling factors, a, b, is equivalent to a uniform scaling defined by the scaling factor _________.',
        options: ['a + b', 'a - b', 'a / b', 'a * b'],
        correct: 3,
        origin: 'الفصل الرابع (Ch.4) · دمج عمليات تغيير المقياس (Successive Scaling)',
        whyPoints: [
          'تغيير المقياس المتتالي عمليّة **ضربية**: `S(b) · S(a) = S(a * b)`.'
        ]
      },
      {
        num: 70,
        section: 'Question (VI) · مفاهيم الأوليات والتحويلات 2D/3D (Q66–Q80)',
        type: 'mcq',
        q: 'In Computer Graphics, we usually reserve the name _________ for an object that has a border that can be described by a line loop but also has a well-defined interior.',
        options: ['Polygon', 'Image/Raster', 'Polyline', 'Depth'],
        correct: 0,
        origin: 'الفصل الثاني (Ch.2) · تعريف المضلع (Polygon)',
        whyPoints: [
          '**المضلع (`Polygon`)** له حدود مغلقة (`line loop`) وداخل معرّف بوضوح (`well-defined interior`).'
        ]
      },
      {
        num: 71,
        section: 'Question (VI) · مفاهيم الأوليات والتحويلات 2D/3D (Q66–Q80)',
        type: 'mcq',
        q: 'A 2D object is translated twice in the x-direction with the translation factors, tx1, tx2. This is equivalent to a translation with the factors _________.',
        options: ['tx1 + ty1', 'tx1 - tx2', 'tx1 + tx2', 'tx1 * tx2'],
        correct: 2,
        origin: 'الفصل الرابع (Ch.4) · دمج عمليات الإزاحة (Successive Translations)',
        whyPoints: [
          'الإزاحات المتتالية جمعية: `T(tx2, 0) · T(tx1, 0) = T(tx1 + tx2, 0)`.'
        ]
      },
      {
        num: 72,
        section: 'Question (VI) · مفاهيم الأوليات والتحويلات 2D/3D (Q66–Q80)',
        type: 'mcq',
        q: 'In Computer Graphics, there are two forms of text: stroke and raster where _________ is constructed as are other geometric objects.',
        options: ['Stroke text', 'Font', 'Polyline', 'Depth'],
        correct: 0,
        origin: 'الفصل الثاني (Ch.2) · النصوص الخطية مقابل النقطية (Stroke vs Raster Text)',
        whyPoints: [
          '**النص الخطي (`Stroke text`)** يُبنى كغيره من الكائنات الهندسية باستخدام خطوط ومنحنيات.'
        ]
      },
      {
        num: 73,
        section: 'Question (VI) · مفاهيم الأوليات والتحويلات 2D/3D (Q66–Q80)',
        type: 'mcq',
        q: 'In Computer Graphics, _________ produced when a line is generated as a series of pixel positions.',
        options: ['Polygon', 'Stair-step effect', 'Polyline', 'Depth'],
        correct: 1,
        origin: 'الفصل الثالث · الجزء 1 (Ch.3 Part 1) · تأثير التدرّج (Stair-step Effect)',
        whyPoints: [
          'ينتج **تأثير السلالم المتدرجة (`Stair-step effect / Jaggies`)** عند توليد خط مائل على شبكة بكسلات متقطعة.'
        ]
      },
      {
        num: 74,
        section: 'Question (VI) · مفاهيم الأوليات والتحويلات 2D/3D (Q66–Q80)',
        type: 'mcq',
        notIncluded: true,
        notIncludedReason: 'القطع الناقص (Ellipse) مش معانا في المنهج',
        q: 'The complexity of the ellipse-drawing algorithm could be reduced by applying _________ symmetry.',
        options: ['4-point', '8-point symmetry', '2-point', 'all points'],
        correct: 0,
        origin: 'الفصل الثالث · الجزء 3 (Ch.3 Part 3) · التماثل الرباعي للقطع الناقص (4-Way Symmetry)',
        whyPoints: [
          'القطع الناقص (`Ellipse`) متماثل حول المحورين `x` و `y` فقط (`rx ≠ ry`)، ولذلك نطبق **التماثل الرباعي (`4-point symmetry`)**: `(±x, ±y)`، مما يقلل الحسابات إلى الربع.'
        ]
      },
      {
        num: 75,
        section: 'Question (VI) · مفاهيم الأوليات والتحويلات 2D/3D (Q66–Q80)',
        type: 'mcq',
        q: 'In Computer Graphics, combination of translations cannot alter the shape or volume of an object; they can alter only the object\'s _________.',
        options: ['Polygon', 'Orientation', 'Size', 'Location'],
        correct: 3,
        origin: 'الفصل الرابع (Ch.4) · خصائص الإزاحة (Translation)',
        whyPoints: [
          'الإزاحة تغيّر **موقع الكائن (`Location`)** فقط دون المساس بشكله أو حجمه أو اتجاهه.'
        ]
      },
      {
        num: 76,
        section: 'Question (VI) · مفاهيم الأوليات والتحويلات 2D/3D (Q66–Q80)',
        type: 'mcq',
        q: 'In Computer Graphics, the 3D rotation is defined based on the _________.',
        options: ['Rotation angle', 'Axis of rotation', 'Location', 'orientation'],
        correct: 1,
        origin: 'الفصل الخامس (Ch.5) · التحويلات ثلاثية الأبعاد — الدوران 3D (3D Rotation)',
        whyPoints: [
          'في محاضرات التحويلات ثلاثية الأبعاد (`3D Transformations`) ورد بالنص: `"The definition of the 3D rotation is based on the axis of rotation"`.',
          'فعلى عكس الدوران ثنائي الأبعاد الذي يتم حول نقطة، يُعرَّف الدوران ثلاثي الأبعاد أساساً حول **محور الدوران (`Axis of rotation`)** مثل محاور `x, y, z` أو محور عشوائي.'
        ]
      },
      {
        num: 77,
        section: 'Question (VI) · مفاهيم الأوليات والتحويلات 2D/3D (Q66–Q80)',
        type: 'mcq',
        q: 'In Computer Graphics, an _________ for interfacing with graphic system can contain hundreds of individual functions.',
        options: ['Polygon', 'Image/Raster', 'API', 'Depth'],
        correct: 2,
        origin: 'الفصل الثاني (Ch.2) · واجهة برمجة التطبيقات الرسومية (API)',
        whyPoints: [
          'واجهة برمجة التطبيقات (**`API`**) الخاصة بالرسوميات يمكن أن تضم مئات الدوال الفردية.'
        ]
      },
      {
        num: 78,
        section: 'Question (VI) · مفاهيم الأوليات والتحويلات 2D/3D (Q66–Q80)',
        type: 'mcq',
        q: 'In Computer Graphics, we obtain the inverse of 3D scaling matrix, S(sx, sy, sz), by applying the _________ of the scaling factors.',
        options: ['Reciprocals', 'Perpendicular', 'Additive', 'Subtracted'],
        correct: 0,
        origin: 'الفصل الخامس (Ch.5) · معكوس مصفوفة القياس ثلاثي الأبعاد (Inverse 3D Scaling)',
        whyPoints: [
          'معكوس مصفوفة تغيير المقياس ثلاثية الأبعاد `S^-1(sx, sy, sz) = S(1/sx, 1/sy, 1/sz)` يُحسب بأخذ **مقلوبات (`Reciprocals`)** معاملات القياس (مع ملاحظة خطأ مطبعي بسيط في الورقة الأصلية حيث كُتبت `S(sx, sy, sy)`).'
        ]
      },
      {
        num: 79,
        section: 'Question (VI) · مفاهيم الأوليات والتحويلات 2D/3D (Q66–Q80)',
        type: 'mcq',
        q: 'Scaling with scaling factors < 1 is called _________.',
        options: ['Magnification', 'Smoothing', 'Concatenation', 'Reduction'],
        correct: 3,
        origin: 'الفصل الرابع (Ch.4) · التصغير والتكبير في القياس (Scaling)',
        whyPoints: [
          'تغيير المقياس بمعاملات أقل من `1` يؤدي إلى تصغير الكائن ويُسمّى **`Reduction`**.'
        ]
      },
      {
        num: 80,
        section: 'Question (VI) · مفاهيم الأوليات والتحويلات 2D/3D (Q66–Q80)',
        type: 'mcq',
        notIncluded: true,
        notIncludedReason: 'القص (Clipping) مش معانا في المنهج',
        q: '_________ involves eliminating objects that lie outside the viewing volume.',
        options: ['Clipping', 'Transformation', 'Rendering', 'Rasterization'],
        correct: 0,
        origin: 'الفصل الأول / الرابع · القص داخل خط أنابيب الرسوميات (Clipping)',
        whyPoints: [
          '**القص (`Clipping`)** يستبعد الكائنات الواقعة خارج حجم الرؤية (`viewing volume`).'
        ]
      },

      /* ----------------------------------------------------------------------
         QUESTION (VII): 2D REFLECTION ABOUT GENERAL LINE y = ax + b (Q81 – Q90)
         ---------------------------------------------------------------------- */
      {
        num: 81,
        section: 'Question (VII) · الانعكاس حول خط عام y = ax + b (Q81–Q90)',
        context: REFLECTION_LINE_SYM_CONTEXT,
        type: 'mcq',
        q: 'The value of the element a11 is:',
        options: ['sin²(θ) + cos²(θ)', 'cos²(θ) - sin²(θ)', '-2b sin(θ) cos(θ)', '2 sin(θ) cos(θ)'],
        correct: 1,
        origin: 'الفصل الرابع (Ch.4) · اشتقاق مصفوفة الانعكاس حول خط عام y = ax + b',
        whyPoints: [
          'من `M = T(0, b) · R(θ) · Ref_x · R(-θ) · T(0, -b)` حيث `tan(θ) = a`:',
          '**`a11 = cos²(θ) - sin²(θ) = cos(2θ)`**.'
        ]
      },
      {
        num: 82,
        section: 'Question (VII) · الانعكاس حول خط عام y = ax + b (Q81–Q90)',
        context: REFLECTION_LINE_SYM_CONTEXT,
        type: 'mcq',
        q: 'The value of the element a12 is:',
        options: ['sin²(θ) + cos²(θ)', 'cos²(θ) - sin²(θ)', '-2b sin(θ) cos(θ)', '2 sin(θ) cos(θ)'],
        correct: 3,
        origin: 'الفصل الرابع (Ch.4) · اشتقاق مصفوفة الانعكاس حول خط عام y = ax + b',
        whyPoints: [
          'من حاصل ضرب `R(θ) · diag(1, -1) · R(-θ)`:',
          '**`a12 = 2 sin(θ) cos(θ) = sin(2θ)`**.'
        ]
      },
      {
        num: 83,
        section: 'Question (VII) · الانعكاس حول خط عام y = ax + b (Q81–Q90)',
        context: REFLECTION_LINE_SYM_CONTEXT,
        type: 'mcq',
        q: 'The value of the element a13 is:',
        options: ['sin²(θ) + cos²(θ)', 'cos²(θ) - sin²(θ)', '-2b sin(θ) cos(θ)', '2 sin(θ) cos(θ)'],
        correct: 2,
        origin: 'الفصل الرابع (Ch.4) · اشتقاق مصفوفة الانعكاس حول خط عام y = ax + b',
        whyPoints: [
          'بتطبيق الإزاحة `T(0, -b)` ثم الإرجاع `T(0, b)`:',
          '**`a13 = -b · a12 = -2b sin(θ) cos(θ)`**.'
        ]
      },
      {
        num: 84,
        section: 'Question (VII) · الانعكاس حول خط عام y = ax + b (Q81–Q90)',
        context: REFLECTION_LINE_SYM_CONTEXT,
        type: 'mcq',
        q: 'The value of the element a21 is:',
        options: ['sin²(θ) - cos²(θ)', 'cos²(θ) - sin²(θ)', '2 sin(θ) cos(θ)', '-2 sin(θ) cos(θ)'],
        correct: 2,
        origin: 'الفصل الرابع (Ch.4) · اشتقاق مصفوفة الانعكاس حول خط عام y = ax + b',
        whyPoints: [
          'الجزء الخطي `2×2` للانعكاس متماثل (`a21 = a12`):',
          '**`a21 = 2 sin(θ) cos(θ)`**.'
        ]
      },
      {
        num: 85,
        section: 'Question (VII) · الانعكاس حول خط عام y = ax + b (Q81–Q90)',
        context: REFLECTION_LINE_SYM_CONTEXT,
        type: 'mcq',
        q: 'The value of the element a22 is:',
        options: ['sin²(θ) - cos²(θ)', 'cos²(θ) + sin²(θ)', '-2b sin(θ) cos(θ)', '2 sin(θ) cos(θ)'],
        correct: 0,
        origin: 'الفصل الرابع (Ch.4) · اشتقاق مصفوفة الانعكاس حول خط عام y = ax + b',
        whyPoints: [
          'من الصف الثاني × العمود الثاني في `R(θ) · Ref_x · R(-θ)`:',
          '**`a22 = sin²(θ) - cos²(θ) = -cos(2θ)`** (ومعها `a23 = 2b cos²(θ)`).'
        ]
      },
      {
        num: 86,
        section: 'Question (VII) · الانعكاس حول خط عام y = ax + b (Q81–Q90)',
        context: REFLECTION_LINE_NUM_CONTEXT,
        type: 'mcq',
        q: 'Use a = 1 and b = 3: What is the reflected pixel position for V1(1, 1)?',
        options: ['x\' = -2', 'x\' = -3', 'x\' = 4', 'x\' = -1'],
        correct: 0,
        origin: 'الفصل الرابع (Ch.4) · تطبيق عددي للانعكاس حول y = x + 3',
        whyPoints: [
          'بالتعويض `a = 1 (θ = 45°)` و `b = 3` تصبح المعادلة `M = [[0, 1, -3], [1, 0, 3], [0, 0, 1]]` أي `x\' = y - 3` و `y\' = x + 3`.',
          'للرأس `V1(1, 1)`: **`x\' = 1 - 3 = -2`** و `y\' = 1 + 3 = 4`.'
        ]
      },
      {
        num: 87,
        section: 'Question (VII) · الانعكاس حول خط عام y = ax + b (Q81–Q90)',
        context: REFLECTION_LINE_NUM_CONTEXT,
        type: 'mcq',
        q: 'Use a = 1 and b = 3: What is the reflected pixel position for V2(6, 1)?',
        options: ['y\' = 9', 'y\' = -2', 'y\' = 3', 'y\' = 6'],
        correct: 0,
        origin: 'الفصل الرابع (Ch.4) · تطبيق عددي للانعكاس حول y = x + 3',
        whyPoints: [
          'للرأس `V2(6, 1)`: `x\' = 1 - 3 = -2` و **`y\' = 6 + 3 = 9`**.'
        ]
      },
      {
        num: 88,
        section: 'Question (VII) · الانعكاس حول خط عام y = ax + b (Q81–Q90)',
        context: REFLECTION_LINE_NUM_CONTEXT,
        type: 'mcq',
        q: 'Use a = 1 and b = 3: What is the reflected pixel position for V3(6, 6)?',
        options: ['y\' = 9', 'y\' = -2', 'y\' = 3', 'y\' = 6'],
        correct: 0,
        origin: 'الفصل الرابع (Ch.4) · تطبيق عددي للانعكاس حول y = x + 3',
        whyPoints: [
          'للرأس `V3(6, 6)`: `x\' = 6 - 3 = 3` و **`y\' = 6 + 3 = 9`**.'
        ]
      },
      {
        num: 89,
        section: 'Question (VII) · الانعكاس حول خط عام y = ax + b (Q81–Q90)',
        context: REFLECTION_LINE_NUM_CONTEXT,
        type: 'mcq',
        q: 'Use a = 1 and b = 3: What is the reflected pixel position for V4(3, 2)?',
        options: ['y\' = -1', 'y\' = 2', 'y\' = 4', 'y\' = 6'],
        correct: 3,
        origin: 'الفصل الرابع (Ch.4) · تطبيق عددي للانعكاس حول y = x + 3',
        whyPoints: [
          'للرأس `V4(3, 2)` (وكذلك `V4(3, 1)` المذكور في المقدمة): **`y\' = x + 3 = 3 + 3 = 6`** (و `x\' = 2 - 3 = -1`).'
        ]
      },
      {
        num: 90,
        section: 'Question (VII) · الانعكاس حول خط عام y = ax + b (Q81–Q90)',
        context: REFLECTION_LINE_NUM_CONTEXT,
        type: 'mcq',
        q: 'Use a = 1 and b = 3: What is the reflected pixel position for V5(1, 2)?',
        options: ['x\' = 2', 'x\' = 4', 'x\' = -1', 'x\' = 6'],
        correct: 2,
        origin: 'الفصل الرابع (Ch.4) · تطبيق عددي للانعكاس حول y = x + 3',
        whyPoints: [
          'للرأس `V5(1, 2)`: **`x\' = y - 3 = 2 - 3 = -1`** (و `y\' = 1 + 3 = 4`).'
        ]
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
