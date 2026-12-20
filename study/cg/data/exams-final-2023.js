/* ============================================================================
   Official ZU-FCI Past Exam — Computer Graphics (CS222 / IT201)
   Final Exam 2023 (Model-2 · 11 June 2023 · 180 min · Total Marks: 60)
   COMPLETE 75 Verified Questions: Q1–Q65 (MCQ) + Q66–Q75 (True / False)
   Verified against Final 2023 Answers PDF + Independent Math & Slides Audit
   ============================================================================ */
(function (root) {
  'use strict';

  root.CG_PAST_EXAMS = root.CG_PAST_EXAMS || {};

  const ELLIPSE_CONTEXT =
    'Given input ellipse parameter rx = 8 and ry = 6, determine pixel positions along the ellipse path in the first quadrant using the midpoint ellipse algorithm:';

  const ROTATION_PIVOT_CONTEXT =
    'Derive the transformation matrix for the counterclockwise rotation of an object about a general fixed point (xg, yg) using the rotation angle (θ) in the form: M = [[A1, A2, A3], [A4, A5, A6], [0, 0, 1]].';

  root.CG_PAST_EXAMS['final-2023'] = {
    id: 'final-2023',
    kind: 'final',
    year: '2023',
    badgeCode: 'CS222 · FINAL 2023',
    shortTab: 'فاينل 2023',
    shortTitle: 'امتحان الفاينل 2023 — كامل',
    kicker: 'امتحان نهاية الفصل الدراسي · فاينل 2023',
    title: 'امتحان الفاينل الرسمي 2023 — جميع الأسئلة بالشرح المفصّل والخطوات',
    metaLabel: '2023 · فاينل رسمي',
    duration: '3 ساعات',
    questions: [
      /* ======================================================================
         Q1. CHOOSE THE SUITABLE ANSWER (Q1 – Q65)
         ====================================================================== */
      {
        num: 1,
        section: 'Q1 · اختر الإجابة الصحيحة (MCQ)',
        type: 'mcq',
        q: 'The process of starting with a list of vertices and generate a set of triangles consistent with the polygon defined by the list is called _________.',
        options: ['Transformation', 'Convexity', 'Approximation', 'Triangulation'],
        correct: 3,
        origin: 'الفصل الثاني (Ch.2) · المضلعات والتثليث (Polygons & Triangulation)',
        whyPoints: [
          'تحويل قائمة رؤوس المضلع (`list of vertices`) إلى مجموعة من المثلثات المتوافقة مع حدوده يُسمّى **التثليث (`Triangulation`)**.',
          'تُستخدم هذه العملية لأن كروت الشاشة (`GPUs`) تتعامل بكفاءة وسرعة عالية مع المثلثات (`Triangles`) لأنها دائماً محدّبة (`Convex`) ومستوية (`Planar`).'
        ]
      },
      {
        num: 2,
        section: 'Q1 · اختر الإجابة الصحيحة (MCQ)',
        type: 'mcq',
        q: 'The three primary colors define which of these color models?',
        options: ['CMY and HSV', 'RGB and HSV', 'RGB and CMY', 'HSV and HLS'],
        correct: 2,
        origin: 'الفصل الثاني (Ch.2) · نماذج الألوان (Color Models)',
        whyPoints: [
          'النموذجان المبنيان على **ثلاثة ألوان أساسية (`Three Primary Colors`)** هما **`RGB` و `CMY`**.',
          'نموذج `RGB` يستخدم الألوان الجمعية الأساسية (`Red, Green, Blue`)، بينما `CMY` يستخدم الألوان الطرحية الأساسية (`Cyan, Magenta, Yellow`).',
          'أما `HSV` و `HLS` فيعتمدان على درجة اللون (`Hue`) والتشبع (`Saturation`) والإضاءة/القيمة (`Value/Lightness`).'
        ]
      },
      {
        num: 3,
        section: 'Q1 · اختر الإجابة الصحيحة (MCQ)',
        type: 'mcq',
        q: 'Raster graphics are composed of _________.',
        options: ['Pixels', 'Paths', 'Palette', 'None of these'],
        correct: 0,
        origin: 'الفصل الأول (Ch.1) · أنواع الرسوميات (Raster vs Vector)',
        whyPoints: [
          'الرسوميات النقطية (**`Raster Graphics`**) تتكون من شبكة ثنائية الأبعاد من النقاط الملونة تُسمّى **البكسلات (`Pixels`)**.',
          'على العكس، الرسوميات المتجهية (`Vector Graphics`) تتكون من مسارات ومعادلات هندسية (`Paths`).'
        ]
      },
      {
        num: 4,
          notIncluded: true,
          notIncludedReason: 'القطع الناقص (Ellipse) مش معانا في المنهج',
        section: 'Q1 · اختر الإجابة الصحيحة (MCQ)',
        type: 'mcq',
        q: 'Which of the following properties is followed by the ellipse?',
        options: ['4 - symmetry property', '8 - symmetry property', '6 - symmetry property', 'All of the above'],
        correct: 0,
        origin: 'الفصل الثالث · الجزء 3 (Ch.3 Part 3) · خوارزمية القطع الناقص (Midpoint Ellipse)',
        whyPoints: [
          'القطع الناقص (`Ellipse`) يتبع خاصية **التماثل الرباعي (`4-symmetry property`)** حول محوري `x` و `y` فقط: لكل نقطة `(x, y)` نحصل على `(-x, y)`, `(x, -y)`, `(-x, -y)`.',
          'لا يمتلك تماثلاً ثمانياً (`8-symmetry`) لأن `rx ≠ ry`، فلا يمكن تبديل `x` و `y` معاً مثل الدائرة.'
        ]
      },
      {
        num: 5,
        section: 'Q1 · اختر الإجابة الصحيحة (MCQ)',
        type: 'mcq',
        q: 'Which of the following transformation techniques is responsible for altering (either enlarging it or diminishing it) the size of the object?',
        options: ['Translation', 'Rotation', 'Scaling', 'Reflection'],
        correct: 2,
        origin: 'الفصل الرابع (Ch.4) · التحويلات الهندسية ثنائية الأبعاد (2D Transformations)',
        whyPoints: [
          'التحويل المسؤول عن تغيير حجم الشكل — تكبيراً (`Enlarging`) أو تصغيراً (`Diminishing`) — هو **تغيير المقياس (`Scaling`)**.',
          'يتم ذلك بضرب الإحداثيات في معاملي القياس `sx` و `sy`: `x\' = x · sx` و `y\' = y · sy`.'
        ]
      },
      {
        num: 6,
        section: 'Q1 · اختر الإجابة الصحيحة (MCQ)',
        type: 'mcq',
        q: 'What are the fundamental characteristics of a straight line?',
        options: ['Width', 'Color', 'Type', 'All of the mentioned above'],
        correct: 3,
        origin: 'الفصل الثاني (Ch.2) · خصائص البدائيات (Line Attributes)',
        whyPoints: [
          'الخصائص الأساسية (`Attributes`) لأي خط مستقيم تشمل: **السُمك (`Width`)**، **اللون (`Color`)**، و**النوع/النمط (`Type`: متصل، متقطع، منقّط)**.',
          'لذلك الإجابة الصحيحة هي **`All of the mentioned above`**.'
        ]
      },
      {
        num: 7,
        section: 'Q1 · اختر الإجابة الصحيحة (MCQ)',
        type: 'mcq',
        q: 'An efficient transformation method that produces a parallel mirror-image of an object is also referred as _________.',
        options: ['Rotation', 'Reflection', 'Shear', 'All of the mentioned above'],
        correct: 1,
        origin: 'الفصل الرابع (Ch.4) · الانعكاس (2D Reflection)',
        whyPoints: [
          'التحويل الذي ينتج صورة معكوسة كالمرآة (`Mirror-image`) للكائن حول محور معين هو **الانعكاس (`Reflection`)**.'
        ]
      },
      {
        num: 8,
        section: 'Q1 · اختر الإجابة الصحيحة (MCQ)',
        type: 'mcq',
        q: 'RGB model are used for _________.',
        options: ['Computer display', 'Printing', 'Painting', 'None of these'],
        correct: 0,
        origin: 'الفصل الثاني (Ch.2) · نموذج الألوان RGB',
        whyPoints: [
          'نموذج **`RGB`** (أحمر، أخضر، أزرق) هو نموذج لوني جمعي (`Additive`) يعتمد على انبعاث الضوء، لذا يُستخدم في **شاشات الحاسوب (`Computer display`)**.',
          'أما الطباعة (`Printing`) فتستخدم نموذج `CMYK` الطرحي.'
        ]
      },
      {
        num: 9,
        section: 'Q1 · اختر الإجابة الصحيحة (MCQ)',
        type: 'mcq',
        q: 'The intersection of primary CMYK color produces _________.',
        options: ['White color', 'Black color', 'Cyan color', 'Magenta color'],
        correct: 1,
        origin: 'الفصل الثاني (Ch.2) · نموذج الألوان CMYK',
        whyPoints: [
          'نموذج `CMY / CMYK` نموذج **طرحي (`Subtractive`)**: كل لون أساسي يمتص جزءاً من الطيف الضوئي.',
          'عند دمج/تقاطع الألوان الأساسية الثلاثة (`Cyan + Magenta + Yellow`) معاً يتم امتصاص كل الضوء المنعكس فينتج **اللون الأسود (`Black color`)**.'
        ]
      },
      {
        num: 10,
        section: 'Q1 · اختر الإجابة الصحيحة (MCQ)',
        type: 'mcq',
        q: 'We rotate a point P (2, 5) by 60° about a pivot point (1, 2). The new transformed point P\' would be:',
        options: ['(-4, 1)', '(1, -4)', '(-1, 4)', '(1, 4)'],
        correct: 2,
        origin: 'الفصل الرابع (Ch.4) · الدوران حول نقطة ارتكاز (Rotation about a Pivot Point)',
        whyPoints: [
          'المعطيات: النقطة `P(x, y) = (2, 5)`، نقطة الارتكاز `(xf, yf) = (1, 2)`، وزاوية الدوران `θ = 60°` (`cos 60° = 0.5`, `sin 60° = √3/2 ≈ 0.866`).',
          'الخطوة 1 — نطرح نقطة الارتكاز لنقل الأصل إليها: `dx = 2 - 1 = 1`، `dy = 5 - 2 = 3`.',
          'الخطوة 2 — نطبّق قانون الدوران حول نقطة ارتكاز: `x\' = xf + dx·cos 60° - dy·sin 60° = 1 + 1(0.5) - 3(0.866) = 1.5 - 2.598 = -1.098 ≈ -1`.',
          'الخطوة 3 — حساب `y\'`: `y\' = yf + dx·sin 60° + dy·cos 60° = 2 + 1(0.866) + 3(0.5) = 3.5 + 0.866 = 4.366 ≈ 4`.',
          'بالتقريب لأقرب إحداثي صحيح للبكسلات تصبح النقطة الجديدة **`(-1, 4)`**.'
        ]
      },
      {
        num: 11,
        section: 'Q1 · اختر الإجابة الصحيحة (MCQ)',
        type: 'mcq',
        q: 'The basic geometric structures that describes a scene on display is called _________.',
        options: ['Attributes', 'Output primitive', 'Lines', 'Curves'],
        correct: 1,
        origin: 'الفصل الثالث · الجزء 1 (Ch.3 Part 1) · بدائيات الإخراج (Output Primitives)',
        whyPoints: [
          'الهياكل الهندسية الأساسية التي تصف المشهد وتُستخدم لبناء الرسومات على الشاشة (مثل النقاط والخطوط والدوائر والمضلعات) تُسمّى **بدائيات الإخراج (`Output primitives`)**.'
        ]
      },
      {
        num: 12,
        section: 'Q1 · اختر الإجابة الصحيحة (MCQ)',
        type: 'mcq',
        q: 'Two consecutive rotation transformation r1 and r2 are _________.',
        options: ['Additive', 'Multiplicative', 'Subtractive', 'none of above'],
        correct: 0,
        origin: 'الفصل الرابع (Ch.4) · تركيب التحويلات (Composite Transformations)',
        whyPoints: [
          'دورانان متتاليان حول نفس المحور بزاويتين `θ1` و `θ2` يتكافآن مع دوران واحد بزاوية مجموعهما: `R(θ2) · R(θ1) = R(θ1 + θ2)`.',
          'إذن الدوران المتتالي (وكذلك الإزاحة `Translation`) خاصيته **جمعية (`Additive`)**، بعكس `Scaling` الذي يكون ضربياً (`Multiplicative`).'
        ]
      },
      {
        num: 13,
        section: 'Q1 · اختر الإجابة الصحيحة (MCQ)',
        type: 'mcq',
        q: 'We set all scale factors to reduce the object\'s dimension _________.',
        options: ['Greater than 0', 'Less than 1', 'in Between 0 and 1', 'None of the Above'],
        correct: 2,
        origin: 'الفصل الرابع (Ch.4) · تغيير المقياس (2D Scaling)',
        whyPoints: [
          'لتصغير أبعاد الكائن بدون قلبه أو اختفائه، نضبط معاملات القياس بحيث تكون **بين 0 و 1 (`0 < s < 1`)**.',
          'لأن القيم السالبة (`s < 0`) تُحدث انعكاساً (`Reflection`) والقيمة `0` تُلغي البُعد بالكامل، لذا أدق إجابة هي **`in Between 0 and 1`**.'
        ]
      },
      {
        num: 14,
        section: 'Q1 · اختر الإجابة الصحيحة (MCQ)',
        type: 'mcq',
        q: 'If an object is rotated through an angle A in clockwise direction, the rotation matrix R =',
        options: [
          '[cos A   sin A ; -sin A   cos A]',
          '[cos A  -sin A ;  sin A   cos A]',
          '[sin A   cos A ;  cos A   sin A]',
          'None'
        ],
        correct: 0,
        origin: 'الفصل الرابع (Ch.4) · مصفوفة الدوران (Clockwise vs Counterclockwise Rotation)',
        whyPoints: [
          'مصفوفة الدوران القياسية عكس عقارب الساعة (`CCW`) بزاوية `θ` (بنظام المتجه العمودي `P\' = R·P`) هي: `[[cos θ, -sin θ], [sin θ, cos θ]]`.',
          'للدوران **مع عقارب الساعة (`Clockwise`)** بزاوية `A` نعوّض `θ = -A`.',
          'باستخدام `cos(-A) = cos A` و `sin(-A) = -sin A` تصبح المصفوفة: **`[[cos A, sin A], [-sin A, cos A]]`**.'
        ]
      },
      {
        num: 15,
        section: 'Q1 · اختر الإجابة الصحيحة (MCQ)',
        type: 'mcq',
        q: '_________ is the part of the memory where the pixels are stored in.',
        options: ['Depth', 'Frame buffer', 'Resolution', 'Precision'],
        correct: 1,
        origin: 'الفصل الأول (Ch.1) · معمارية نظام الرسوميات ومخزن الإطار (Frame Buffer)',
        whyPoints: [
          'الجزء المخصص في الذاكرة لتخزين قيم الألوان/الشدة لجميع البكسلات المعروضة على الشاشة هو **مخزن الإطار (`Frame buffer`)**.',
          'أما `Depth` فهي عدد البتّات لكل بكسل داخل مخزن الإطار، و`Resolution` هي أبعاد الشبكة (`Width × Height`).'
        ]
      },
      {
        num: 16,
        section: 'Q1 · اختر الإجابة الصحيحة (MCQ)',
        type: 'mcq',
        q: 'During a circle creation using Bresenham\'s algorithm, it is usually simple to generate a circle?',
        options: [
          'One octant first and other by successive translation',
          'One octant first and other by successive reflection',
          'Both A and B',
          'None of the above mentioned'
        ],
        correct: 1,
        origin: 'الفصل الثالث · الجزء 2 (Ch.3 Part 2) · خوارزمية الدائرة والتماثل الثماني (8-Way Symmetry)',
        whyPoints: [
          'في خوارزمية رسم الدائرة (`Bresenham / Midpoint Circle`) نحسب نقاط **ثُمن واحد فقط (`One octant`)** من الدائرة (من `x = 0` حتى `x = y`).',
          'ثم نولّد الـ 7 أثمان المتبقية عن طريق **الانعكاس المتتالي (`Successive reflection`)** حول المحاور وخط `y = x` (وليست الإزاحة `Translation`).'
        ]
      },
      {
        num: 17,
          notIncluded: true,
          notIncludedReason: 'القطع الناقص (Ellipse) مش معانا في المنهج',
        section: 'Q1 · اختر الإجابة الصحيحة (MCQ)',
        type: 'mcq',
        q: 'An ellipse can also be rotated about its center coordinates by rotating _________.',
        options: ['End points', 'Major and minor axis', 'Only (a)', 'None'],
        correct: 1,
        origin: 'الفصل الثالث · الجزء 3 (Ch.3 Part 3) · خصائص القطع الناقص (Ellipse Properties)',
        whyPoints: [
          'يمكن تدوير القطع الناقص حول مركزه عن طريق تدوير **محوريه الأكبر والأصغر (`Major and minor axis`)** بزاوية الدوران المطلوبة.'
        ]
      },
      {
        num: 18,
        section: 'Q1 · اختر الإجابة الصحيحة (MCQ)',
        type: 'mcq',
        q: 'Which of the following options is not correct according to the definition of Computer Graphics?',
        options: [
          'Computer Graphics is used for animation purposes.',
          'Computer graphics can be used to provide better user interface.',
          'Computer graphics can improve the sound quality of a video.',
          'None of the above'
        ],
        correct: 2,
        origin: 'الفصل الأول (Ch.1) · مقدمة وتطبيقات الرسم بالحاسوب',
        whyPoints: [
          'الرسوميات بالحاسوب (`Computer Graphics`) تختص بإنشاء ومعالجة وعرض الصور والرسوم المتحركة (`Animation`) وواجهات المستخدم (`User Interface`).',
          'لكنها **لا علاقة لها بتحسين جودة الصوت (`Sound quality`)** لأن الصوت يندرج تحت معالجة الإشارات الصوتية (`Audio Processing`).'
        ]
      },
      {
        num: 19,
        section: 'Q1 · اختر الإجابة الصحيحة (MCQ)',
        type: 'mcq',
        q: 'Two consecutive scaling transformations s1 and s2 are _________.',
        options: ['Additive', 'Multiplicative', 'Subtractive', 'none of above'],
        correct: 1,
        origin: 'الفصل الرابع (Ch.4) · تركيب التحويلات (Composite Scaling)',
        whyPoints: [
          'تطبيق تحجيمين متتاليين بمعاملين `s1` و `s2` يكافئ تحجيماً واحداً بحاصل ضربهما: `S(s2) · S(s1) = S(s1 · s2)`.',
          'لذلك عمليات الـ `Scaling` المتتالية تكون **ضربية (`Multiplicative`)**.'
        ]
      },
      {
        num: 20,
        section: 'Q1 · اختر الإجابة الصحيحة (MCQ)',
        type: 'mcq',
        q: 'What will be the value of initial decision parameter if we intend to draw a line between A(3, 6) and B(4, 9) using Bresenham\'s algorithm?',
        options: ['6', '5', '3', 'None of these'],
        correct: 1,
        origin: 'الفصل الثالث · الجزء 1 (Ch.3 Part 1) · خوارزمية Bresenham لرسم الخط',
        whyPoints: [
          'نحسب الفروق بين نقطتي النهاية `A(3, 6)` و `B(4, 9)`: `Δx = 4 - 3 = 1`، `Δy = 9 - 6 = 3`.',
          'بالتعويض المباشر في قانون معامل القرار الابتدائي القياسي المعتمد في الامتحان: `p0 = 2Δy - Δx = 2(3) - 1 = 6 - 1 = 5`.',
          'تكرّر نفس السؤال بالنص في فاينل 2024 (Q41) وكانت الإجابة المعتمدة **`5`** (الخيار `b`).'
        ]
      },
      {
        num: 21,
        section: 'Q1 · اختر الإجابة الصحيحة (MCQ)',
        type: 'mcq',
        q: 'Reflection of an object is same as rotation with angle _________.',
        options: ['45 degree', '90 degree', '180 degree', '360 degree'],
        correct: 2,
        origin: 'الفصل الرابع (Ch.4) · العلاقة بين الانعكاس والدوران (Reflection & Rotation)',
        whyPoints: [
          'الانعكاس حول نقطة الأصل في المستوى ثنائي الأبعاد يحوّل `(x, y)` إلى `(-x, -y)`، وهو مطابق تماماً للدوران بزاوية **`180°`** (`cos 180° = -1`, `sin 180° = 0`).',
          'وكذلك انعكاس شكل مستوٍ حول محور في الفضاء ثلاثي الأبعاد يكافئ تدويره بزاوية `180°` حول ذلك المحور.'
        ]
      },
      {
        num: 22,
          notIncluded: true,
          notIncludedReason: 'القص (Clipping / Cohen-Sutherland) مش معانا في المنهج',
        section: 'Q1 · اختر الإجابة الصحيحة (MCQ)',
        type: 'mcq',
        q: 'The process of extracting a portion of a database or a picture inside or outside a specified region are called _________.',
        options: ['Transformation', 'Projection', 'Clipping', 'Mapping'],
        correct: 2,
        origin: 'الفصل الخامس (Ch.5) · القص والنافذة (Clipping)',
        whyPoints: [
          'التعريف الرسمي لعملية **القص (`Clipping`)** هو استخراج أو تحديد أجزاء الصورة أو قاعدة البيانات الواقعة داخل أو خارج منطقة محددة (`Clipping Window`).'
        ]
      },
      {
        num: 23,
          notIncluded: true,
          notIncludedReason: 'القص (Clipping / Cohen-Sutherland) مش معانا في المنهج',
        section: 'Q1 · اختر الإجابة الصحيحة (MCQ)',
        type: 'mcq',
        q: 'In clipping, the region code of a point is 1001. The point is in the _________ region of the window.',
        options: ['Top right', 'Top left', 'Bottom left', 'Bottom right'],
        correct: 1,
        origin: 'الفصل الخامس (Ch.5) · خوارزمية Cohen-Sutherland لقص الخطوط (Region Codes)',
        whyPoints: [
          'في خوارزمية `Cohen-Sutherland` يكون ترتيب الـ 4 بتّات لكود المنطقة هو **`TBRL`** (`Top, Bottom, Right, Left`).',
          'بتحليل الكود `1001`: البت الأيسر `T = 1` (أعلى النافذة)، `B = 0`، `R = 0`، والبت الأيمن `L = 1` (يسار النافذة).',
          'إذن النقطة تقع في منطقة **أعلى اليسار (`Top left`)**.'
        ]
      },
      {
        num: 24,
          notIncluded: true,
          notIncludedReason: 'القطع الناقص (Ellipse) مش معانا في المنهج',
        section: 'Q1 · اختر الإجابة الصحيحة (MCQ)',
        context: ELLIPSE_CONTEXT,
        type: 'mcq',
        q: 'The first initial point (x0, y0) = _________',
        options: ['(0, 8)', '(0, 6)', '(8, 6)', '(6, 8)'],
        correct: 1,
        origin: 'الفصل الثالث · الجزء 3 (Ch.3 Part 3) · تتبع خوارزمية Midpoint Ellipse (rx=8, ry=6)',
        whyPoints: [
          'تبدأ خوارزمية `Midpoint Ellipse` دائماً من أعلى نقطة على محور `y` في الربع الأول عند `(x0, y0) = (0, ry)`.',
          'بما أن `ry = 6` فإن نقطة البداية الأولى هي **`(0, 6)`**.'
        ]
      },
      {
        num: 25,
          notIncluded: true,
          notIncludedReason: 'القطع الناقص (Ellipse) مش معانا في المنهج',
        section: 'Q1 · اختر الإجابة الصحيحة (MCQ)',
        context: ELLIPSE_CONTEXT,
        type: 'mcq',
        q: 'The value of P1_0 = _________',
        options: ['23', '-23', '332', '-332'],
        correct: 3,
        origin: 'الفصل الثالث · الجزء 3 (Ch.3 Part 3) · تتبع خوارزمية Midpoint Ellipse (rx=8, ry=6)',
        whyPoints: [
          'نحسب المربعات أولاً: `rx² = 8² = 64`، `ry² = 6² = 36`.',
          'قانون معامل القرار الابتدائي للمنطقة الأولى (`Region 1`): `p1_0 = ry² - rx² · ry + (1/4) · rx²`.',
          'بالتعويض: `p1_0 = 36 - (64 × 6) + (0.25 × 64) = 36 - 384 + 16 = -332`.'
        ]
      },
      {
        num: 26,
          notIncluded: true,
          notIncludedReason: 'القطع الناقص (Ellipse) مش معانا في المنهج',
        section: 'Q1 · اختر الإجابة الصحيحة (MCQ)',
        context: ELLIPSE_CONTEXT,
        type: 'mcq',
        q: 'The value of (x1, y1) = _________',
        options: ['(1, 8)', '(1, 6)', '(1, 7)', '(1, 9)'],
        correct: 1,
        origin: 'الفصل الثالث · الجزء 3 (Ch.3 Part 3) · تتبع خوارزمية Midpoint Ellipse (rx=8, ry=6)',
        whyPoints: [
          'عند `k = 0`: كانت النقطة `(x0, y0) = (0, 6)` ومعامل القرار `p1_0 = -332 < 0`.',
          'في المنطقة الأولى، طالما `p1_k < 0` تزيد `x` بمقدار `1` وتثبت `y` كما هي: `(x1, y1) = (x0 + 1, y0) = (1, 6)`.'
        ]
      },
      {
        num: 27,
          notIncluded: true,
          notIncludedReason: 'القطع الناقص (Ellipse) مش معانا في المنهج',
        section: 'Q1 · اختر الإجابة الصحيحة (MCQ)',
        context: ELLIPSE_CONTEXT,
        type: 'mcq',
        q: 'The value of P1_1 = _________',
        options: ['224', '-224', '424', '-424'],
        correct: 1,
        origin: 'الفصل الثالث · الجزء 3 (Ch.3 Part 3) · تتبع خوارزمية Midpoint Ellipse (rx=8, ry=6)',
        whyPoints: [
          'بما أن `p1_0 = -332 < 0` نستخدم قاعدة التحديث: `p1_1 = p1_0 + 2ry² · x1 + ry²`.',
          'لدينا `2ry² = 2 × 36 = 72` و `x1 = 1`، إذن `2ry² · x1 = 72`.',
          'بالتعويض: `p1_1 = -332 + 72 + 36 = -332 + 108 = -224`.',
          'نتحقق من شرط المنطقة الأولى: `2ry²·x1 = 72 < 2rx²·y1 = 128 × 6 = 768`، إذن ما زلنا داخل `Region 1`.'
        ]
      },
      {
        num: 28,
          notIncluded: true,
          notIncludedReason: 'القطع الناقص (Ellipse) مش معانا في المنهج',
        section: 'Q1 · اختر الإجابة الصحيحة (MCQ)',
        context: ELLIPSE_CONTEXT,
        type: 'mcq',
        q: 'The value of (x2, y2) = _________',
        options: ['(2, 6)', '(2, 7)', '(1, 8)', '(2, 8)'],
        correct: 0,
        origin: 'الفصل الثالث · الجزء 3 (Ch.3 Part 3) · تتبع خوارزمية Midpoint Ellipse (rx=8, ry=6)',
        whyPoints: [
          'عند `k = 1`: كانت النقطة `(x1, y1) = (1, 6)` ومعامل القرار `p1_1 = -224 < 0`.',
          'بما أن `p1_1 < 0` تزيد `x` بمقدار `1` وتستمر `y` ثابتة على `6`: **`(x2, y2) = (2, 6)`**.'
        ]
      },
      {
        num: 29,
        section: 'Q1 · اختر الإجابة الصحيحة (MCQ)',
        type: 'mcq',
        q: 'The intersection of three primary RGB color produces _________.',
        options: ['White color', 'Black color', 'Magenta color', 'Blue color'],
        correct: 0,
        origin: 'الفصل الثاني (Ch.2) · نموذج الألوان الجمعي RGB',
        whyPoints: [
          'نموذج `RGB` جمعي (`Additive`): جمع الألوان الأساسية الثلاثة بأقصى شدة (`Red + Green + Blue`) ينتج **اللون الأبيض (`White color`)**.'
        ]
      },
      {
        num: 30,
        section: 'Q1 · اختر الإجابة الصحيحة (MCQ)',
        type: 'mcq',
        q: 'CMYK model is used for _________.',
        options: ['Computer display', 'Printing', 'Painting', 'None of these'],
        correct: 1,
        origin: 'الفصل الثاني (Ch.2) · نموذج الألوان CMYK',
        whyPoints: [
          'نموذج **`CMYK`** (`Cyan, Magenta, Yellow, Key/Black`) هو النموذج الطرحي المعتمد عالمياً في **الطباعة (`Printing`)**.'
        ]
      },
      {
        num: 31,
          notIncluded: true,
          notIncludedReason: 'القص (Clipping / Cohen-Sutherland) مش معانا في المنهج',
        section: 'Q1 · اختر الإجابة الصحيحة (MCQ)',
        type: 'mcq',
        q: 'In clipping, the region code of a point within the window is _________.',
        options: ['1111', '0000', '1000', '0001'],
        correct: 1,
        origin: 'الفصل الخامس (Ch.5) · خوارزمية Cohen-Sutherland (Region Codes)',
        whyPoints: [
          'أي نقطة تقع **داخل نافذة القص (`Inside the window`)** لا تتجاوز أياً من الحدود الأربعة (`Top, Bottom, Right, Left`)، لذا يكون كود منطقتها دائماً **`0000`**.'
        ]
      },
      {
        num: 32,
        section: 'Q1 · اختر الإجابة الصحيحة (MCQ)',
        type: 'mcq',
        q: '(2, 4) is a point on a circle that has center at the origin. Which of the following points are also on circle?',
        options: ['(2, -4)', '(-2, 4)', '(-4, -2)', 'All of above'],
        correct: 3,
        origin: 'الفصل الثالث · الجزء 2 (Ch.3 Part 2) · التماثل الثماني للدائرة (8-Way Symmetry)',
        whyPoints: [
          'من خاصية التماثل الثماني للدائرة التي مركزها `(0, 0)`، النقطة `(2, 4)` تولّد 8 نقاط هي: `(±2, ±4)` و `(±4, ±2)`.',
          'بالتحقق الرياضي من معادلة الدائرة `x² + y² = 2² + 4² = 20`: النقاط `(2, -4)` و `(-2, 4)` و `(-4, -2)` جميعها تحقق `x² + y² = 20`.',
          'إذن الإجابة الصحيحة هي **`All of above`**.'
        ]
      },
      {
        num: 33,
        section: 'Q1 · اختر الإجابة الصحيحة (MCQ)',
        type: 'mcq',
        q: 'The _________ functions define the low-level objects or atomic entities that our system can display including points, line segments, polygons, pixels, text and various types of curves and surfaces.',
        options: ['Transformation', 'Attribute', 'Viewing', 'Primitive'],
        correct: 3,
        origin: 'الفصل الثاني (Ch.2) · تصنيفات دوال واجهة الرسوميات السبع (API Function Groups)',
        whyPoints: [
          '**دوال البدائيات (`Primitive functions`)** هي التي تعرّف الكائنات الأولية منخفضة المستوى التي يعرضها النظام (نقاط، خطوط، مضلعات، نصوص، منحنيات) — وتجيب عن سؤال «ماذا نعرض؟ `WHAT`».'
        ]
      },
      {
        num: 34,
        section: 'Q1 · اختر الإجابة الصحيحة (MCQ)',
        type: 'mcq',
        q: 'In Computer Graphics, _________ produced when a line is generated as a series of pixel positions.',
        options: ['Polygon', 'Stair-step effect', 'Polyline', 'Depth'],
        correct: 1,
        origin: 'الفصل الثالث · الجزء 1 (Ch.3 Part 1) · التعرّج النقطي للخطوط (Aliasing / Stair-step Effect)',
        whyPoints: [
          'عند تمثيل خط مائل على شبكة بكسلات متقطعة، يظهر الخط بحواف متدرجة تشبه الدرج تُسمّى **تأثير الدرج (`Stair-step effect` أو `Jaggies / Aliasing`)**.'
        ]
      },
      {
        num: 35,
        section: 'Q1 · اختر الإجابة الصحيحة (MCQ)',
        type: 'mcq',
        q: 'Vector and _________ are the two types of computer graphics.',
        options: ['Scalar', 'Sector', 'Rector', 'Raster'],
        correct: 3,
        origin: 'الفصل الأول (Ch.1) · أنواع الرسوميات بالحاسوب',
        whyPoints: [
          'النوعان الرئيسيان للرسوميات بالحاسوب هما: الرسوميات المتجهية (**`Vector`**) والرسوميات النقطية (**`Raster`**).'
        ]
      },
      {
        num: 36,
          notIncluded: true,
          notIncludedReason: 'القص (Clipping / Cohen-Sutherland) مش معانا في المنهج',
        section: 'Q1 · اختر الإجابة الصحيحة (MCQ)',
        type: 'mcq',
        q: 'The result of logical AND operation with endpoint region codes is a nonzero value. Which of the following statement is true?',
        options: [
          'The line is completely inside the window',
          'The line is completely outside the window',
          'The line is partially inside the window',
          'The line is already clipped'
        ],
        correct: 1,
        origin: 'الفصل الخامس (Ch.5) · خوارزمية Cohen-Sutherland (Trivial Rejection)',
        whyPoints: [
          'في خوارزمية `Cohen-Sutherland`: إذا كان `code(P1) AND code(P2) ≠ 0000` فهذا يعني أن طرفي الخط يشتركان في نفس الجهة الخارجية (كلاهما مثلاً فوق النافذة أو كلاهما يسارها).',
          'وبالتالي يُرفض الخط فوراً (`Trivial Reject`) لأنه **خارج النافذة بالكامل (`The line is completely outside the window`)**.'
        ]
      },
      {
        num: 37,
        section: 'Q1 · اختر الإجابة الصحيحة (MCQ)',
        type: 'mcq',
        q: 'Design is an _________ process.',
        options: ['Iterative', 'Easy', 'Noisy', 'Modern'],
        correct: 0,
        origin: 'الفصل الأول (Ch.1) · التصميم بمساعدة الحاسوب (CAD)',
        whyPoints: [
          'في محاضرة المقدمة (تطبيقات `CAD`): التصميم الهندسي **عملية تكرارية (`Iterative process`)** يتم فيها إنشاء التصميم ومعاينته وتعديله بشكل متكرر حتى الوصول للشكل المثالي.'
        ]
      },
      {
        num: 38,
        section: 'Q1 · اختر الإجابة الصحيحة (MCQ)',
        type: 'mcq',
        q: 'The interface between an application program and a graphics system can be specified through a set of functions that resides in a graphics library. These specifications are called the _________.',
        options: ['GUI', 'CAD', 'API', 'VLSI'],
        correct: 2,
        origin: 'الفصل الأول والثاني (Ch.1–2) · واجهة برمجة التطبيقات الرسومية (Graphics API)',
        whyPoints: [
          'مجموعة الدوال الموجودة في مكتبة رسوميات (مثل `OpenGL`) التي تمثّل الواجهة بين البرنامج التطبيقي ونظام الرسوميات تُسمّى **واجهة برمجة التطبيقات (`API — Application Programmer\'s Interface`)**.'
        ]
      },
      {
        num: 39,
        section: 'Q1 · اختر الإجابة الصحيحة (MCQ)',
        type: 'mcq',
        q: '_________ Scaling occurs if the scaling factors are less than "1".',
        options: ['Magnification', 'Reduction', 'Non-Uniform', 'Uniform'],
        correct: 1,
        origin: 'الفصل الرابع (Ch.4) · أنواع تغيير المقياس (Scaling Types)',
        whyPoints: [
          'عندما تكون معاملات القياس أقل من `1` (`0 < s < 1`) يصغر حجم الكائن وتُسمّى العملية **التصغير (`Reduction`)**.',
          'أما إذا كانت أكبر من `1` (`s > 1`) فتُسمّى التكبير (`Magnification`).'
        ]
      },
      {
        num: 40,
        section: 'Q1 · اختر الإجابة الصحيحة (MCQ)',
        context: ROTATION_PIVOT_CONTEXT,
        type: 'mcq',
        q: 'The value of A2 using (xg, yg) and the rotation angle (θ) is _________.',
        options: ['-sin θ', 'cos θ', '(1 - cos θ)', '(1 - sin θ)'],
        correct: 0,
        origin: 'الفصل الرابع (Ch.4) · مصفوفة الدوران حول نقطة ثابتة (Fixed-Point Rotation Matrix)',
        whyPoints: [
          'نشتق المصفوفة المركبة للدوران عكس عقارب الساعة حول `(xg, yg)`: `M = T(xg, yg) · R(θ) · T(-xg, -yg)`.',
          'بضرب المصفوفات الثلاث: الصف الأول هو `[cos θ,  -sin θ,  xg(1 - cos θ) + yg·sin θ]`، والصف الثاني هو `[sin θ,  cos θ,  yg(1 - cos θ) - xg·sin θ]`.',
          'العنصر `A2` يقع في الصف الأول والعمود الثاني، وقيمته تساوي **`-sin θ`**.'
        ]
      },
      {
        num: 41,
        section: 'Q1 · اختر الإجابة الصحيحة (MCQ)',
        context: ROTATION_PIVOT_CONTEXT,
        type: 'mcq',
        q: 'The value of A3 using (xg, yg) and the rotation angle (θ) is _________.',
        options: ['sin θ', 'xg(1 - cos θ) + yg sin θ', '(1 - cos θ)', '(1 - sin θ)'],
        correct: 1,
        origin: 'الفصل الرابع (Ch.4) · مصفوفة الدوران حول نقطة ثابتة (Fixed-Point Rotation Matrix)',
        whyPoints: [
          'الخطوة 1: `R(θ) · T(-xg, -yg)` يعطي في العمود الثالث للصف الأول: `-xg·cos θ + yg·sin θ`.',
          'الخطوة 2: عند الضرب يساراً في `T(xg, yg)` نضيف `xg` للصف الأول: `A3 = xg - xg·cos θ + yg·sin θ`.',
          'بأخذ `xg` عاملاً مشتركاً نحصل على: **`A3 = xg(1 - cos θ) + yg·sin θ`**.'
        ]
      },
      {
        num: 42,
        section: 'Q1 · اختر الإجابة الصحيحة (MCQ)',
        context: ROTATION_PIVOT_CONTEXT,
        type: 'mcq',
        q: 'The value of A5 using (xg, yg) and the rotation angle (θ) is _________.',
        options: ['sin θ', 'cos θ', '(1 - cos θ)', '(1 - sin θ)'],
        correct: 1,
        origin: 'الفصل الرابع (Ch.4) · مصفوفة الدوران حول نقطة ثابتة (Fixed-Point Rotation Matrix)',
        whyPoints: [
          'في مصفوفة الدوران حول نقطة ثابتة `M = T(xg, yg) · R(θ) · T(-xg, -yg)`، يبقى الجزء العلوي الأيسر `2×2` مطابقاً تماماً لمصفوفة الدوران حول الأصل `R(θ)`.',
          'لذلك العنصر `A5` (الصف الثاني، العمود الثاني) يساوي **`cos θ`**.'
        ]
      },
      {
        num: 43,
        section: 'Q1 · اختر الإجابة الصحيحة (MCQ)',
        context: ROTATION_PIVOT_CONTEXT,
        type: 'mcq',
        q: 'The value of A6 using (xg, yg) and the rotation angle (θ) is _________.',
        options: ['sin θ', 'yg(1 - cos θ) - xg sin θ', '(1 - sin θ)', 'cos θ'],
        correct: 1,
        origin: 'الفصل الرابع (Ch.4) · مصفوفة الدوران حول نقطة ثابتة (Fixed-Point Rotation Matrix)',
        whyPoints: [
          'الخطوة 1: `R(θ) · T(-xg, -yg)` يعطي في العمود الثالث للصف الثاني: `-xg·sin θ - yg·cos θ`.',
          'الخطوة 2: عند الضرب يساراً في `T(xg, yg)` نضيف `yg` للصف الثاني: `A6 = yg - yg·cos θ - xg·sin θ`.',
          'بأخذ `yg` عاملاً مشتركاً نحصل على: **`A6 = yg(1 - cos θ) - xg·sin θ`**.'
        ]
      },
      {
        num: 44,
        section: 'Q1 · اختر الإجابة الصحيحة (MCQ)',
        context: ROTATION_PIVOT_CONTEXT,
        type: 'mcq',
        q: 'The value of A1 using xg = 1, yg = 1 and θ = 45° is _________.',
        options: ['-0.7683', '0.7071', '-0.8691', '-1.0016'],
        correct: 1,
        origin: 'الفصل الرابع (Ch.4) · التعويض العددي في مصفوفة الدوران حول (1, 1) بزاوية 45°',
        whyPoints: [
          'من المصفوفة المشتقة: `A1 = cos θ`.',
          'بالتعويض بـ `θ = 45°`: `A1 = cos 45° = √2 / 2 ≈ 0.7071`.'
        ]
      },
      {
        num: 45,
        section: 'Q1 · اختر الإجابة الصحيحة (MCQ)',
        context: ROTATION_PIVOT_CONTEXT,
        type: 'mcq',
        q: 'The value of A2 using xg = 1, yg = 1 and θ = 45° is _________.',
        options: ['-0.7071', '-0.6535', '-0.4041', '-1.0444'],
        correct: 0,
        origin: 'الفصل الرابع (Ch.4) · التعويض العددي في مصفوفة الدوران حول (1, 1) بزاوية 45°',
        whyPoints: [
          'من المصفوفة المشتقة: `A2 = -sin θ`.',
          'بالتعويض بـ `θ = 45°`: `A2 = -sin 45° = -√2 / 2 ≈ -0.7071`.'
        ]
      },
      {
        num: 46,
        section: 'Q1 · اختر الإجابة الصحيحة (MCQ)',
        context: ROTATION_PIVOT_CONTEXT,
        type: 'mcq',
        q: 'The value of A3 using xg = 1, yg = 1 and θ = 45° is _________.',
        options: ['1.000', '1.0013', '1.0033', '1.0112'],
        correct: 0,
        origin: 'الفصل الرابع (Ch.4) · التعويض العددي في مصفوفة الدوران حول (1, 1) بزاوية 45°',
        whyPoints: [
          'من المصفوفة المشتقة: `A3 = xg(1 - cos θ) + yg·sin θ`.',
          'بالتعويض بـ `xg = 1`, `yg = 1`, `cos 45° = sin 45° = 0.7071`:',
          '`A3 = 1(1 - 0.7071) + 1(0.7071) = 1 - 0.7071 + 0.7071 = 1.000` (قيمة دقيقة تماماً لأن `-cos 45°` و `+sin 45°` يلغي كل منهما الآخر!).'
        ]
      },
      {
        num: 47,
        section: 'Q1 · اختر الإجابة الصحيحة (MCQ)',
        context: ROTATION_PIVOT_CONTEXT,
        type: 'mcq',
        q: 'The value of A4 using xg = 1, yg = 1 and θ = 45° is _________.',
        options: ['0.1171', '0.9011', '0.7071', '0.6671'],
        correct: 2,
        origin: 'الفصل الرابع (Ch.4) · التعويض العددي في مصفوفة الدوران حول (1, 1) بزاوية 45°',
        whyPoints: [
          'من المصفوفة المشتقة: `A4 = sin θ`.',
          'بالتعويض بـ `θ = 45°`: `A4 = sin 45° = √2 / 2 ≈ 0.7071`.'
        ]
      },
      {
        num: 48,
        section: 'Q1 · اختر الإجابة الصحيحة (MCQ)',
        context: ROTATION_PIVOT_CONTEXT,
        type: 'mcq',
        q: 'The value of A5 using xg = 1, yg = 1 and θ = 45° is _________.',
        options: ['0.7037', '0.7037', '0.7071', '0.7037'],
        correct: 2,
        origin: 'الفصل الرابع (Ch.4) · التعويض العددي في مصفوفة الدوران حول (1, 1) بزاوية 45°',
        whyPoints: [
          'من المصفوفة المشتقة: `A5 = cos θ`.',
          'بالتعويض بـ `θ = 45°`: `A5 = cos 45° = √2 / 2 ≈ 0.7071` (الخيار `c` هو القيمة الصحيحة الوحيدة بين الاختيارات).'
        ]
      },
      {
        num: 49,
        section: 'Q1 · اختر الإجابة الصحيحة (MCQ)',
        context: ROTATION_PIVOT_CONTEXT,
        type: 'mcq',
        q: 'The value of A6 using xg = 1, yg = 1 and θ = 45° is _________.',
        options: ['-0.4419', '-0.1101', '-0.6288', '-0.4142'],
        correct: 3,
        origin: 'الفصل الرابع (Ch.4) · التعويض العددي في مصفوفة الدوران حول (1, 1) بزاوية 45°',
        whyPoints: [
          'من المصفوفة المشتقة: `A6 = yg(1 - cos θ) - xg·sin θ`.',
          'بالتعويض بـ `xg = 1`, `yg = 1`, `cos 45° = sin 45° = 0.7071`:',
          '`A6 = 1(1 - 0.7071) - 1(0.7071) = 1 - 2(0.7071) = 1 - 1.4142 = -0.4142`.'
        ]
      },
      {
        num: 50,
        section: 'Q1 · اختر الإجابة الصحيحة (MCQ)',
        type: 'mcq',
        q: 'The _________ functions enable us to communicate with the window system, to initialize our programs, and to deal with any errors that take place during the execution of our programs.',
        options: ['Control', 'Transformation', 'Attribute', 'Viewing'],
        correct: 0,
        origin: 'الفصل الثاني (Ch.2) · تصنيفات دوال الـ API (Control Functions)',
        whyPoints: [
          '**دوال التحكم (`Control functions`)** هي المسؤولة عن التواصل مع نظام النوافذ (`Window system`) وتهيئة البرنامج (`Initialization`) ومعالجة أخطاء التشغيل (`Error handling`).'
        ]
      },
      {
        num: 51,
        section: 'Q1 · اختر الإجابة الصحيحة (MCQ)',
        type: 'mcq',
        q: 'In Computer Graphics, the 2D reflection is defined based on the _________.',
        options: ['Reflection angle', 'Axis of reflection', 'Location', 'Orientation'],
        correct: 1,
        origin: 'الفصل الرابع (Ch.4) · الانعكاس ثنائي الأبعاد (2D Reflection)',
        whyPoints: [
          'يتحدد الانعكاس في المستوى ثنائي الأبعاد بناءً على **محور الانعكاس (`Axis of reflection`)** مثل محور `x` أو محور `y` أو المستقيم `y = x` أو نقطة الأصل.'
        ]
      },
      {
        num: 52,
        section: 'Q1 · اختر الإجابة الصحيحة (MCQ)',
        type: 'mcq',
        q: 'In Computer Graphics, we usually reserve the name _________ for an object that has a border that can be described by a line loop but also has a well-defined interior.',
        options: ['Polygon', 'Image/Raster', 'Polyline', 'Depth'],
        correct: 0,
        origin: 'الفصل الثاني (Ch.2) · تعريف المضلع (Polygon)',
        whyPoints: [
          'نستخدم اسم **المضلع (`Polygon`)** للكائن الذي له حدود مغلقة يمكن وصفها بحلقة خطوط (`Line loop`) وله أيضاً **مساحة داخلية محددة بوضوح (`Well-defined interior`)** يمكن تلوينها أو ملؤها.'
        ]
      },
      {
        num: 53,
        section: 'Q1 · اختر الإجابة الصحيحة (MCQ)',
        type: 'mcq',
        q: 'Two successive uniform scaling with scaling factors, a, b, is equivalent to a uniform scaling defined by the scaling factor _________.',
        options: ['a + b', 'a - b', 'a / b', 'a · b'],
        correct: 3,
        origin: 'الفصل الرابع (Ch.4) · تركيب التحجيم المنتظم (Successive Uniform Scaling)',
        whyPoints: [
          'بما أن تغيير المقياس (`Scaling`) عملية ضربية (`Multiplicative`)، فإن تحجيمين متتاليين بمعاملين `a` و `b` يكافئان تحجيماً منتظماً واحداً بمعامل **`a · b`**.'
        ]
      },
      {
        num: 54,
        section: 'Q1 · اختر الإجابة الصحيحة (MCQ)',
        type: 'mcq',
        q: 'Line drawing is accomplished by calculating _________ positions along the line path between two specified endpoint positions.',
        options: ['Complete', 'Intermediate', 'Subset', 'Filling'],
        correct: 1,
        origin: 'الفصل الثالث · الجزء 1 (Ch.3 Part 1) · خوارزميات رسم الخط المستقيم',
        whyPoints: [
          'رسم الخط المستقيم على الشاشة يتم بحساب **المواقع/البكسلات البينية (`Intermediate positions`)** الواقعة على مسار الخط بين نقطتي البداية والنهاية.'
        ]
      },
      {
        num: 55,
        section: 'Q1 · اختر الإجابة الصحيحة (MCQ)',
        type: 'mcq',
        q: 'Computed line position of (10.48, 20.51), for example, would be converted to pixel position _________.',
        options: ['(11, 21)', '(10.5, 20.5)', '(10, 20)', '(10, 21)'],
        correct: 3,
        origin: 'الفصل الثالث · الجزء 1 (Ch.3 Part 1) · تحويل الإحداثيات الحقيقية إلى بكسلات (Rounding)',
        whyPoints: [
          'تحويل الإحداثيات الحقيقية لمواقع بكسلات يتم بالتقريب لأقرب عدد صحيح (`round`).',
          '`round(10.48) = 10` لأن الجزء العشري `0.48 < 0.5`.',
          '`round(20.51) = 21` لأن الجزء العشري `0.51 ≥ 0.5`.',
          'إذن موقع البكسل هو **`(10, 21)`**.'
        ]
      },
      {
        num: 56,
        section: 'Q1 · اختر الإجابة الصحيحة (MCQ)',
        type: 'mcq',
        q: 'In _________ systems, there are 24 (or more) bits per pixel. Such systems can display sufficient colors to represent most images realistically.',
        options: ['Full-color', 'Gray', 'Vector drawing', 'Bitmap'],
        correct: 0,
        origin: 'الفصل الأول (Ch.1) · عمق الألوان (Full-Color / True-Color Systems)',
        whyPoints: [
          'الأنظمة التي تخصص `24-bit` أو أكثر لكل بكسل (8 بت لكل قناة `R, G, B` مما يعطي `2^24 ≈ 16.7` مليون لون) تُسمّى **أنظمة الألوان الكاملة (`Full-color systems` أو `True-color`)**.'
        ]
      },
      {
        num: 57,
        section: 'Q1 · اختر الإجابة الصحيحة (MCQ)',
        type: 'mcq',
        q: '_________ which has wavelengths in the range of 350 to 780 nanometers (nm).',
        options: ['Gamma ray', 'X-Ray', 'Radio wave', 'The visible spectrum'],
        correct: 3,
        origin: 'الفصل الأول (Ch.1) · الضوء والطيف المرئي (The Visible Spectrum)',
        whyPoints: [
          '**الطيف المرئي (`The visible spectrum`)** الذي تراه العين البشرية يمتد بأطوال موجية من `350 nm` (البنفسجي/الأزرق) إلى `780 nm` (الأحمر).'
        ]
      },
      {
        num: 58,
        section: 'Q1 · اختر الإجابة الصحيحة (MCQ)',
        type: 'mcq',
        q: 'Digital devices display a _________ by plotting discrete points between the two endpoints.',
        options: ['Line segment', 'Polygons', 'Circumference', 'Y-Intercept'],
        correct: 0,
        origin: 'الفصل الثالث · الجزء 1 (Ch.3 Part 1) · تمثيل القطعة المستقيمة (Line Segment)',
        whyPoints: [
          'الشاشات والأجهزة الرقمية تعرض **القطعة المستقيمة (`Line segment`)** برسم نقاط/بكسلات منفصلة (`Discrete points`) على امتداد المسار بين نقطتي النهاية.'
        ]
      },
      {
        num: 59,
        section: 'Q1 · اختر الإجابة الصحيحة (MCQ)',
        type: 'mcq',
        q: '_________ Scaling occurs if the values of the scaling factors are different.',
        options: ['Magnification', 'Reduction', 'Non-Uniform', 'Uniform'],
        correct: 2,
        origin: 'الفصل الرابع (Ch.4) · التحجيم المنتظم وغير المنتظم (Uniform vs Non-Uniform Scaling)',
        whyPoints: [
          'عندما تختلف قيم معاملات القياس (`sx ≠ sy`) يتغير الشكل النسبي للكائن وتُسمّى العملية **تحجيماً غير منتظم (`Non-Uniform / Differential Scaling`)**.',
          'أما عندما يتساوى المعاملان (`sx = sy`) فيُسمّى تحجيماً منتظماً (`Uniform Scaling`).'
        ]
      },
      {
        num: 60,
          notIncluded: true,
          notIncludedReason: 'القطع الناقص (Ellipse) مش معانا في المنهج',
        section: 'Q1 · اختر الإجابة الصحيحة (MCQ)',
        type: 'mcq',
        q: 'The shape of _________ is similar in each quadrant.',
        options: ['line segment', 'circle', 'ellipse', 'polygon'],
        correct: 1,
        origin: 'الفصل الثالث · الجزء 2 (Ch.3 Part 2) · تماثل الدائرة في الأرباع الأربعة',
        whyPoints: [
          'شكل **الدائرة (`circle`)** متماثل ومتشابه تماماً في كل ربع من الأرباع الأربعة (بل ومتماثل في جميع الأثمان الثمانية `8-way symmetry`)، وهذا هو التعريف المعتمد في كتاب `Hearn & Baker` وبنك أسئلة المادة.'
        ]
      },
      {
        num: 61,
        section: 'Q1 · اختر الإجابة الصحيحة (MCQ)',
        type: 'mcq',
        q: 'One of the characteristics of a good API is that it provides the user with a set of _________ to carry out rotation, translation, and scaling.',
        options: ['Primitive functions', 'Attribute functions', 'Transformation functions', 'Viewing functions'],
        correct: 2,
        origin: 'الفصل الثاني (Ch.2) · تصنيفات دوال الـ API (Transformation Functions)',
        whyPoints: [
          '**دوال التحويلات (`Transformation functions`)** هي المجموعة المسؤولة عن تنفيذ عمليات الدوران (`Rotation`) والإزاحة (`Translation`) وتغيير المقياس (`Scaling`).'
        ]
      },
      {
        num: 62,
        section: 'Q1 · اختر الإجابة الصحيحة (MCQ)',
        type: 'mcq',
        q: 'Rotation with negative angles is called _________ rotation.',
        options: ['Polar', 'Clockwise', 'Radial', 'Counterclockwise'],
        correct: 1,
        origin: 'الفصل الرابع (Ch.4) · اتجاه زاوية الدوران (Rotation Direction)',
        whyPoints: [
          'بالاتفاق القياسي في الرسم بالحاسوب: الزاوية الموجبة (`+θ`) تدل على الدوران عكس عقارب الساعة (`Counterclockwise`)، بينما الزاوية السالبة (`-θ`) تدل على الدوران **مع عقارب الساعة (`Clockwise`)**.'
        ]
      },
      {
        num: 63,
        section: 'Q1 · اختر الإجابة الصحيحة (MCQ)',
        type: 'mcq',
        q: 'A reflection about _________ is called a vertical mirror.',
        options: ['x-axis', 'Diagonal axis', 'y-axis', 'coordinate origin'],
        correct: 2,
        origin: 'الفصل الرابع (Ch.4) · الانعكاس حول المحاور (Reflection about Axes)',
        whyPoints: [
          'محور **`y-axis`** (`x = 0`) هو خط رأسي (`Vertical`)، لذا فإن الانعكاس حوله يعمل كـ **مرآة رأسية (`Vertical mirror`)** تقلب الشكل يميناً ويساراً: `(x, y) → (-x, y)`.',
          'أما الانعكاس حول `x-axis` فيعمل كمرآة أفقية (`Horizontal mirror`) تقلب أعلى وأسفل.'
        ]
      },
      {
        num: 64,
        section: 'Q1 · اختر الإجابة الصحيحة (MCQ)',
        type: 'mcq',
        q: '_________ transformation represents any sequence of transformations.',
        options: ['Singular', 'Composite', 'Single', 'Triple'],
        correct: 1,
        origin: 'الفصل الرابع (Ch.4) · التحويلات المركبة (Composite Transformations)',
        whyPoints: [
          'تتابع أكثر من تحويل هندسي ودمج مصفوفاتها بالضرب في مصفوفة واحدة يُسمّى **التحويل المركب (`Composite transformation`)**.'
        ]
      },
      {
        num: 65,
        section: 'Q1 · اختر الإجابة الصحيحة (MCQ)',
        type: 'mcq',
        q: 'In Bresenham\'s drawing algorithm of a line segment, the initial decision parameter is _________.',
        options: ['p0 = 2Δx - Δy', 'p0 = Δy - Δx', 'p0 = 2Δy - Δx', 'p0 = Δy - 2Δx'],
        correct: 2,
        origin: 'الفصل الثالث · الجزء 1 (Ch.3 Part 1) · قانون معامل القرار في خوارزمية Bresenham',
        whyPoints: [
          'في خوارزمية `Bresenham` لرسم الخط المستقيم (للميل الخفيف `0 < m < 1`)، معامل القرار الابتدائي يُحسب بالقانون: **`p0 = 2Δy - Δx`**.'
        ]
      },

      /* ======================================================================
         Q2. TRUE (T) OR FALSE (F) (Q66 – Q75)
         ====================================================================== */
      {
        num: 66,
        section: 'Q2 · صح أم خطأ (True / False)',
        type: 'tf',
        q: '"The term GRAPHICS in computer graphics is made up of graphs and pics." Based on the above statement, determine whether the following condition is true or false: "Computer games development does not include computer graphics as there are no graphs and pics in it."',
        options: ['True', 'False'],
        correct: 1,
        origin: 'الفصل الأول (Ch.1) · تطبيقات الرسم بالحاسوب (Video Games & Interactive Graphics)',
        whyPoints: [
          'الإجابة **خطأ (`False`)**: تطوير ألعاب الفيديو (`Computer games development`) يُعد من أضخم وأهم تطبيقات الرسوميات بالحاسوب (`Computer Graphics`).',
          'الرسوميات بالحاسوب لا تقتصر على الرسوم البيانية أو الصور الثابتة، بل تشمل النمذجة ثلاثية الأبعاد، التظليل، التحريك (`Animation`)، والتصيير الفوري (`Real-time rendering`).'
        ]
      },
      {
        num: 67,
          notIncluded: true,
          notIncludedReason: 'القطع الناقص (Ellipse) مش معانا في المنهج',
        section: 'Q2 · صح أم خطأ (True / False)',
        type: 'tf',
        q: 'An ellipse consists of two axes: major and minor axes where the major axis is the longest diameter and minor axis is the shortest diameter.',
        options: ['True', 'False'],
        correct: 0,
        origin: 'الفصل الثالث · الجزء 3 (Ch.3 Part 3) · تعريف محاور القطع الناقص (Major & Minor Axes)',
        whyPoints: [
          'الإجابة **صحيح (`True`)**: يتكون القطع الناقص من محورين متعامدين؛ **المحور الأكبر (`Major axis`)** وهو أطول قُطر، و**المحور الأصغر (`Minor axis`)** وهو أقصر قُطر.',
          'انتبه: في فاينل 2024 (Q21) تم عكس العبارة لتصبح خطأ — فاقرأ صياغة السؤال جيداً في الامتحان!'
        ]
      },
      {
        num: 68,
        section: 'Q2 · صح أم خطأ (True / False)',
        type: 'tf',
        q: 'The higher the resolution of an image, the smaller the size.',
        options: ['True', 'False'],
        correct: 1,
        origin: 'الفصل الأول (Ch.1) · الدقة وحجم مخزن الإطار (Resolution & Frame Buffer Size)',
        whyPoints: [
          'الإجابة **خطأ (`False`)**: العلاقة بين الدقة (`Resolution`) وحجم الصورة علاقة **طردية** وليست عكسية.',
          'كلما زادت الدقة زاد عدد البكسلات (`Width × Height`) وبالتالي **يزيد** حجم الصورة في الذاكرة (`Size = Width × Height × bpp`).'
        ]
      },
      {
        num: 69,
          notIncluded: true,
          notIncludedReason: 'القص (Clipping / Cohen-Sutherland) مش معانا في المنهج',
        section: 'Q2 · صح أم خطأ (True / False)',
        type: 'tf',
        q: 'Clipping defines parts of the scene that you do not want to display.',
        options: ['True', 'False'],
        correct: 0,
        origin: 'الفصل الخامس (Ch.5) · مفهوم القص (Clipping)',
        whyPoints: [
          'الإجابة **صحيح (`True`)**: عملية القص (`Clipping`) تحدد الأجزاء الواقعة خارج نافذة العرض (الأجزاء التي لا نريد عرضها) لاستبعادها والإبقاء على الأجزاء المرئية فقط.'
        ]
      },
      {
        num: 70,
        section: 'Q2 · صح أم خطأ (True / False)',
        type: 'tf',
        q: 'Properties that describe how an object should be rendered are called attributes.',
        options: ['True', 'False'],
        correct: 0,
        origin: 'الفصل الثاني (Ch.2) · سلايد 30 — تعريف الخصائص (Attributes of Graphics Objects)',
        whyPoints: [
          'الإجابة **صحيح (`True`)**: هذا نص حرفي من سلايد 30 في الفصل الثاني: «الخصائص التي تصف **كيف** يجب تصيير/عرض الكائن تُسمّى `Attributes`» (القاعدة الذهبية: `Primitives = WHAT` و `Attributes = HOW`).',
          'تنبيه مراجعة مهم: نسخة الحل المتداولة بخط اليد في ملف الإجابات أخطأت وكتبت `F`، لكن التعريف الرسمي في السلايدات وكتاب `Edward Angel` يؤكد 100% أنها **`True`**.'
        ]
      },
      {
        num: 71,
          notIncluded: true,
          notIncludedReason: 'القطع الناقص (Ellipse) مش معانا في المنهج',
        section: 'Q2 · صح أم خطأ (True / False)',
        type: 'tf',
        q: '"The mid-point algorithm is used for both circle drawing as well as ellipse drawing, but the procedure is different for both of them." Based on the above statement, determine whether the following condition is true or false: "The circle follows 8 - symmetry property whereas the ellipse follows 4 - symmetry property."',
        options: ['True', 'False'],
        correct: 0,
        origin: 'الفصل الثالث · الجزء 2 و 3 (Ch.3 Parts 2 & 3) · مقارنة تماثل الدائرة والقطع الناقص',
        whyPoints: [
          'الإجابة **صحيح (`True`)**: الدائرة تتبع **التماثل الثماني (`8-symmetry property`)** فنحسب ثُمناً واحداً فقط، بينما القطع الناقص يتبع **التماثل الرباعي (`4-symmetry property`)** فنحسب الربع الأول كاملاً.'
        ]
      },
      {
        num: 72,
        section: 'Q2 · صح أم خطأ (True / False)',
        type: 'tf',
        q: 'Transformation operations are associative meaning that they can be applied in any order and achieve the same result.',
        options: ['True', 'False'],
        correct: 1,
        origin: 'الفصل الرابع (Ch.4) · ترتيب التحويلات الهندسية (Associativity vs Commutativity)',
        whyPoints: [
          'الإجابة **خطأ (`False`)**: العبارة تخلط بين الخاصية التجميعية (`Associative`: `(A·B)·C = A·(B·C)`) والخاصية الإبدالية (`Commutative`: `A·B = B·A`).',
          'ضرب مصفوفات التحويلات الهندسية **ليس إبدالياً بشكل عام**؛ أي أن تغيير ترتيب التطبيق (مثل الإزاحة ثم الدوران مقابل الدوران ثم الإزاحة) يعطي **نتائج مختلفة**.'
        ]
      },
      {
        num: 73,
        section: 'Q2 · صح أم خطأ (True / False)',
        type: 'tf',
        q: 'Raster graphics refers to images represented in terms of continuous geometric primitives such as lines and curves.',
        options: ['True', 'False'],
        correct: 1,
        origin: 'الفصل الأول (Ch.1) · الفرق بين الرسوميات النقطية والمتجهية (Raster vs Vector)',
        whyPoints: [
          'الإجابة **خطأ (`False`)**: تمثيل الصور باستخدام بدائيات هندسية متصلة مثل الخطوط والمنحنيات هو تعريف **الرسوميات المتجهية (`Vector graphics`)** وليس `Raster graphics`.',
          'أما `Raster graphics` فتمثّل الصورة كشبكة متقطعة من البكسلات (`Discrete grid of pixels`).'
        ]
      },
      {
        num: 74,
          notIncluded: true,
          notIncludedReason: 'القطع الناقص (Ellipse) مش معانا في المنهج',
        section: 'Q2 · صح أم خطأ (True / False)',
        type: 'tf',
        q: 'Midpoint ellipse algorithm plots points of an ellipse on the first quadrant by dividing the quadrant into two regions.',
        options: ['True', 'False'],
        correct: 0,
        origin: 'الفصل الثالث · الجزء 3 (Ch.3 Part 3) · تقسيم الربع الأول في خوارزمية Midpoint Ellipse',
        whyPoints: [
          'الإجابة **صحيح (`True`)**: خوارزمية `Midpoint Ellipse` تقسّم الربع الأول فعلاً إلى **منطقتين (`Two regions`)** بناءً على ميل المماس:',
          '`Region 1` حيث `|slope| < 1` (`2ry²x < 2rx²y`) ونخطو فيها بـ `x`، ثم `Region 2` حيث `|slope| ≥ 1` (`2ry²x ≥ 2rx²y`) ونخطو فيها بـ `y`.',
          'تنبيه مراجعة مهم: نسخة الحل المتداولة بخط اليد أخطأت وكتبت `F`، بينما المنهج وكتاب `Hearn & Baker` وكذلك فاينل 2024 الرسمي (Q24) يؤكدون 100% أنها **`True`**.'
        ]
      },
      {
        num: 75,
        section: 'Q2 · صح أم خطأ (True / False)',
        type: 'tf',
        q: 'Reflection is an operation that displaces points by a fixed distance in a given direction.',
        options: ['True', 'False'],
        correct: 1,
        origin: 'الفصل الرابع (Ch.4) · تعريف الإزاحة مقابل الانعكاس (Translation vs Reflection)',
        whyPoints: [
          'الإجابة **خطأ (`False`)**: العملية التي تُزيح النقاط بمسافة ثابتة في اتجاه محدد (`x\' = x + tx`, `y\' = y + ty`) هي **الإزاحة (`Translation`)** وليست الانعكاس (`Reflection`).',
          'أما الانعكاس فيُنتج صورة مرآة للكائن حول محور أو نقطة.'
        ]
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
