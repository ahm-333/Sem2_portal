/* Chapter 4 · Lecture #4 (ID 12): Pivot Rotation, Fixed-Point Scaling & General Scaling Directions — Complete 28-Slide Dataset */
(function (root) {
  'use strict';

  root.CG_SLIDE_LESSONS = root.CG_SLIDE_LESSONS || {};

  root.CG_SLIDE_LESSONS['12'] = {
    id: '12',
    courseId: 'computer-graphics',
    badgeCode: 'CS222 · CH4 #4',
    kicker: 'الفصل الرابع · المحاضرة الرابعة — الدوران حول نقطة محورية، التحجيم الثابت، واتجاهات التحجيم المائلة',
    title: 'Pivot-Point Rotation، Fixed-Point Scaling، والتحجيم في اتجاهات مائلة (General Scaling Directions)',
    subtitle: 'شرح تفصيلي لـ 28 سلايد خطوة بخطوة: اشتقاق مصفوفة الدوران حول مركز الشكل (xc, yc) وحل تمرين (5, 3) بزاوية 45°، واشتقاق التحجيم حول نقطة عامة (xg, yg)، وموضوع General Scaling Directions بتركيبة R(-θ)·S·R(θ) ومثال شد المربع على القطر 45°!',
    sourceFile: 'CG_07c_2D_Transformations_4.pdf',
    pdfPath: 'materials/cg/CG_07c_2D_Transformations_4.pdf',
    slideBasePath: 'materials/slides/cg-lec12',
    masteryUrl: 'transform-2d-mastery.html',
    masteryLabel: 'دليل حل مسائل التحويلات 2D',
    sections: [
      { id: 'pivot-rotation', title: 'الدوران حول نقطة محورية (General Pivot-Point Rotation) + تمرين (5,3)', from: 1, to: 9 },
      { id: 'fixed-scaling', title: 'التحجيم حول نقطة ثابتة عامة (General Fixed-Point Scaling)', from: 10, to: 16 },
      { id: 'scaling-directions', title: 'التحجيم في اتجاهات عامة مائلة (General Scaling Directions)', from: 17, to: 22 },
      { id: 'diagonal-stretch-ex', title: 'مثال محلول: شد مربع الوحدة على القطر 45° (sx=1, sy=2)', from: 23, to: 28 }
    ],
    slides: [
      {
        num: 1,
        title: 'غلاف المحاضرة — الفصل الرابع (المحاضرة #4: التحويلات المركّبة والاتجاهية)',
        enTitle: 'Chapter 4: 2D Transformations — Lecture #4',
        explanation: [
          'ده شرح سلايد 1: المحاضرة الرابعة من الفصل الرابع بتجمع أهم 3 اشتقاقات مركّبة في الـ 2D (`3×3`) اللي بتتكرر في امتحانات الفاينل كل سنة!',
          'الأول: الدوران حول نقطة محورية (`General Pivot-Point Rotation`) مع تمرين سلايد 9. الثاني: التحجيم حول نقطة ثابتة عامة (`General Fixed-Point Scaling`). والثالث (فكرة مميزة ومهمة جداً!): **التحجيم في اتجاهات مائلة (`General Scaling Directions`)** بمثال شد المربع على القطر `45°`!'
        ],
        points: [
          { term: '3 Core Composite Formulas', desc: ['1) Pivot Rotation: `T(xc,yc)·R(θ)·T(-xc,-yc)`', '2) Fixed-Point Scaling: `T(xg,yg)·S(sx,sy)·T(-xg,-yg)`', '3) General Scaling Directions: `R(-θ)·S(sx,sy)·R(θ)`'] }
        ],
        notebook: {
          title: 'Chapter 4 Lecture #4 Overview:',
          lines: [
            { en: '1) Pivot Rotation: T(xc,yc) · R(θ) · T(-xc,-yc).', ar: '1) الدوران المحوري: T(xc,yc) · R(θ) · T(-xc,-yc).' },
            { en: '2) Fixed Scaling: T(xg,yg) · S(sx,sy) · T(-xg,-yg).', ar: '2) التحجيم الثابت: T(xg,yg) · S(sx,sy) · T(-xg,-yg).' },
            { en: '3) General Scaling Directions: R(-θ) · S(sx,sy) · R(θ).', ar: '3) التحجيم الاتجاهي: R(-θ) · S(sx,sy) · R(θ).' }
          ]
        }
      },
      {
        num: 2,
        title: 'القسم الأول — الدوران حول نقطة محورية (General Pivot-Point Rotation)',
        enTitle: 'General Pivot-Point Rotation',
        explanation: [
          'ده شرح سلايد 2: ليه محتاجين `Pivot-Point Rotation`؟ لأن `R(θ)` الأساسية بتلف الشكل حوالين نقطة الأصل `(0,0)` بس — ولو الشكل بعيد عن الأصل هيلف في مدار كبير ويسيّب مكانه! هنا بنتعلم نلفّه حوالين مركزه `(x_c, y_c)` في 3 خطوات.'
        ],
        points: [{ term: 'Goal', desc: 'تدوير أي مضلع حول مركزه (أو أي نقطة محورية) دون أن يتحرك هذا المركز من مكانه.' }],
        notebook: { title: 'Pivot-Point Rotation:', lines: [{ en: 'Rotate object about arbitrary pivot/centroid (xc, yc).', ar: 'تدوير الجسم حول نقطة محورية عامة (xc, yc).' }] }
      },
      {
        num: 3,
        title: 'المسألة: تدوير شكل خماسي حول مركز ثقله (Centroid) بزاوية θ عكس عقارب الساعة',
        enTitle: 'Rotate 5-Vertex Object CCW About Its Centroid',
        explanation: [
          'ده شرح سلايد 3: عندنا شكل خماسي `V1..V5` في الربع الأول ومركزه `(x_c, y_c)` بعيد عن الأصل، وعايزين نلفه بزاوية `θ` عكس عقارب الساعة حول مركزه ده.'
        ],
        points: [{ term: 'Original Object', desc: 'مضلع خماسي يقع بعيداً عن نقطة الأصل `(0, 0)`.' }],
        notebook: { title: 'Initial State:', lines: [{ en: 'Object located away from origin; centroid at (xc, yc).', ar: 'الجسم بعيد عن الأصل ومركزه عند (xc, yc).' }] }
      },
      {
        num: 4,
        title: 'الخطوة 1: إزاحة مركز الشكل لينطبق على نقطة الأصل — A¹ = T(-x_c, -y_c) · A',
        enTitle: 'Step 1: Translate Centroid (xc, yc) to Origin',
        explanation: [
          'ده شرح سلايد 4: أول خطوة دائماً هي إزاحة الشكل بمقدار `(-x_c, -y_c)` بحيث ينطبق مركزه `(x_c, y_c)` على نقطة الأصل `(0, 0)` تماماً.'
        ],
        points: [{ term: 'A¹ = T(-x_c, -y_c) · A', desc: 'تُنقل كل نقطة في الشكل بحيث يصبح المركز عند الأصل.' }],
        notebook: { title: 'Step 1:', lines: [{ en: 'A¹ = T(-xc, -yc) · A (centroid moves to origin).', ar: 'الخطوة 1: إزاحة المركز إلى نقطة الأصل.' }] }
      },
      {
        num: 5,
        title: 'الخطوة 2: تدوير الشكل عند الأصل بزاوية θ — A² = R(θ) · A¹',
        enTitle: 'Step 2: Rotate Object CCW by θ About Origin',
        explanation: [
          'ده شرح سلايد 5: بعد ما بقى المركز عند الأصل، ننفّذ الدوران القياسي `R(θ)` عكس عقارب الساعة.'
        ],
        points: [{ term: 'A² = R(θ) · A¹', desc: 'الدوران حول نقطة الأصل بعد نقل المركز إليها.' }],
        notebook: { title: 'Step 2:', lines: [{ en: 'A² = R(θ) · A¹ (rotate at origin).', ar: 'الخطوة 2: الدوران القياسي عند الأصل.' }] }
      },
      {
        num: 6,
        title: 'الخطوة 3: إعادة الشكل لموضعه الأصلي — A³ = T(x_c, y_c) · A²',
        enTitle: 'Step 3: Translate Object Back to Original Centroid Position',
        explanation: [
          'ده شرح سلايد 6: آخر خطوة نرجّع الشكل لمكانه الأصلي بإزاحة موجبة `T(+x_c, +y_c)` فيظهر وكأنه لفّ في مكانه حول مركزه!'
        ],
        points: [{ term: 'A³ = T(x_c, y_c) · A²', desc: 'إعادة المركز من `(0, 0)` إلى `(x_c, y_c)`.' }],
        notebook: { title: 'Step 3:', lines: [{ en: 'A³ = T(xc, yc) · A² (restore centroid position).', ar: 'الخطوة 3: إعادة الجسم لموضعه الأصلي.' }] }
      },
      {
        num: 7,
        title: 'دمج الخطوات الثلاث (الترتيب مهم لأن ضرب المصفوفات غير إبدالي!)',
        enTitle: 'Composite Pivot-Rotation Sequence — Order Matters!',
        explanation: [
          'ده شرح سلايد 7: شريط التحذير الأزرق الغامق مهم جداً في أسئلة الصح والغلط: **ضرب المصفوفات ليس إبدالياً (`Matrix multiplication is NOT commutative`)**، لذا الترتيب حاسم!',
          'بالتعويض المتسلسل: `A³ = T(x_c, y_c) · R(θ) · T(-x_c, -y_c) · A` (السالب يميناً، الدوران وسطاً، الموجب يساراً).'
        ],
        points: [{ term: 'A³ = T(x_c, y_c) · R(θ) · T(-x_c, -y_c) · A', desc: 'أول عملية (`T(-xc, -yc)`) تكون الأقرب للمتجه `A` على اليمين.' }],
        notebook: { title: 'Non-Commutative Order:', lines: [{ en: 'Matrix product is NOT commutative: A³ = T(xc,yc)·R(θ)·T(-xc,-yc)·A.', ar: 'ضرب المصفوفات غير إبدالي: السالب يمين والموجب شمال.' }] }
      },
      {
        num: 8,
        title: 'الاشتقاق الكامل لمصفوفة الدوران المحوري 3×3',
        enTitle: 'Full 3×3 Derivation of Pivot-Point Rotation Matrix',
        explanation: [
          'ده شرح سلايد 8: الاشتقاق المرجعي الصحيح 100% في خطوتين: أولاً `T(xc, yc) · R(θ)` يضع `(xc, yc)` في العمود الثالث؛ ثانياً الضرب في `T(-xc, -yc)` يعطي العمود الثالث النهائي:',
          'الصف 1: **`x_c(1 - cos θ) + y_c sin θ`** · الصف 2: **`y_c(1 - cos θ) - x_c sin θ`**! (احفظ الإشارات دي صم لأن فيها خطأ مطبعي في المحاضرة #5 هننبّهك عليه!)'
        ],
        points: [
          { term: 'Verified Column 3 Entries', desc: ['Row 1 Col 3: `x_c(1 - cos θ) + y_c sin θ` (لاحظ `+y_c sin θ`!).', 'Row 2 Col 3: `y_c(1 - cos θ) - x_c sin θ` (لاحظ `-x_c sin θ`!).'] }
        ],
        matrices: [
          {
            label: 'المصفوفة المركّبة النهائية للدوران حول (x_c, y_c)',
            parts: [
              {
                type: 'mat',
                caption: 'T(c)·R(θ)·T(-c)',
                cols: 3,
                cells: [
                  { t: 'cosθ', hl: 'copper' }, { t: '-sinθ', hl: 'copper' }, { t: 'xc(1-cosθ)+yc·sinθ', hl: 'sage' },
                  { t: 'sinθ', hl: 'copper' }, { t: 'cosθ', hl: 'copper' }, { t: 'yc(1-cosθ)-xc·sinθ', hl: 'sage' },
                  '0', '0', '1'
                ]
              }
            ],
            note: 'لو عوّضت بالنقطة `(x_c, y_c)` نفسها في المصفوفة دي هتطلع لك `(x_c, y_c)` تاني بالظبط!'
          }
        ],
        notebook: {
          title: 'Pivot-Point Rotation Matrix (Verified):',
          lines: [
            { en: 'Row 1 col 3: xc(1 - cos θ) + yc sin θ.', ar: 'صف 1 عمود 3: xc(1 - cos θ) + yc sin θ.' },
            { en: 'Row 2 col 3: yc(1 - cos θ) - xc sin θ.', ar: 'صف 2 عمود 3: yc(1 - cos θ) - xc sin θ.' }
          ]
        }
      },
      {
        num: 9,
        title: 'حل تمرين سلايد 9: تدوير المعين حول مركزه (5, 3) بزاوية 45° عكس عقارب الساعة',
        enTitle: 'Solved Exercise: Rotate Diamond by 45° CCW About Center (5, 3)',
        explanation: [
          'ده شرح سلايد 9 (تمرين مهم ومحلول بالكامل!): عندنا معين (مربع مايل بزاوية `45°`) رؤوسه `(5,4), (6,3), (5,2), (4,3)` ومركزه `(x_c, y_c) = (5, 3)`، وعايزين ندوره `45°` عكس عقارب الساعة حول مركزه `(5, 3)`!',
          'شوف الجمال الهندسي لما نطبّق `M = T(5,3)·R(45°)·T(-5,-3)`: كل رأس يبعد عن `(5, 3)` مسافة `1` فقط، فلما يلف `45°` حول `(5, 3)` بيتحول المعين إلى مربع أفقي/رأسي أضلاعه موازية للمحاور ومزاح بمقدار `±1/√2 ≈ ±0.707` عن `(5, 3)`!'
        ],
        points: [
          {
            term: 'Step-by-Step Solved Vertices (Pivot (5, 3), θ = +45°, 1/√2 ≈ 0.707)',
            desc: [
              'المصفوفة: `c = s = 0.7071`، عمود 3: `5(1-0.7071)+3(0.7071) = 3.5858` و `3(1-0.7071)-5(0.7071) = -2.6569`.',
              'أو بالساندوتش الذهني السريع `P\' = (5, 3) + R(45°)(P - (5,3))`:',
              '`(5, 4)` ← إزاحته `(0, 1)` ← بعد `R(45°)` يصبح `(-0.707, +0.707)` ← نضيف `(5, 3)` ← **`(4.29, 3.71)`**.',
              '`(6, 3)` ← إزاحته `(1, 0)` ← بعد `R(45°)` يصبح `(+0.707, +0.707)` ← نضيف `(5, 3)` ← **`(5.71, 3.71)`**.',
              '`(5, 2)` ← إزاحته `(0, -1)` ← بعد `R(45°)` يصبح `(+0.707, -0.707)` ← نضيف `(5, 3)` ← **`(5.71, 2.29)`**.',
              '`(4, 3)` ← إزاحته `(-1, 0)` ← بعد `R(45°)` يصبح `(-0.707, -0.707)` ← نضيف `(5, 3)` ← **`(4.29, 2.29)`**.'
            ]
          }
        ],
        easyGuide: {
          title: 'النتيجة الهندسية الساحرة — المعين بقى مربع مضبوط مركزه (5, 3)!',
          analogy: 'المعين المرسوم هو مربع مايل `45°`؛ لما تلفّه `+45°` حوالين مركزه `(5, 3)` يرجع مربع قائم أضلاعه أفقية ورأسية!',
          steps: [
            'اطرح المركز `(5, 3)` من الرؤوس ← `(0,1), (1,0), (0,-1), (-1,0)`.',
            'دوّرهم `45°` عكس عقارب الساعة ← `(-0.71,0.71), (0.71,0.71), (0.71,-0.71), (-0.71,-0.71)`.',
            'اجمع `(5, 3)` تاني ← `(4.29, 3.71), (5.71, 3.71), (5.71, 2.29), (4.29, 2.29)`!'
          ],
          shortcut: 'الأربعة رؤوس الجديدة كلها بتحقق `x = 5 ± 0.707` و `y = 3 ± 0.707`!'
        },
        notebook: {
          title: 'Slide 9 Exercise Solution (Pivot 5,3 · 45°):',
          lines: [
            { en: 'Vertices become (5 ± 0.707, 3 ± 0.707): (4.29,3.71), (5.71,3.71), (5.71,2.29), (4.29,2.29).', ar: 'الناتج مربع قائم مركزه (5,3): (4.29,3.71), (5.71,3.71), (5.71,2.29), (4.29,2.29).' }
          ]
        }
      },
      {
        num: 10,
        title: 'القسم الثاني — التحجيم حول نقطة ثابتة عامة (General Fixed-Point Scaling)',
        enTitle: 'General Fixed-Point Scaling',
        explanation: [
          'ده شرح سلايد 10: نفس الفكرة الساندوتش بالظبط بنطبقها على التحجيم عشان نكبّر أو نصغّر الشكل في مكانه حوالين نقطة ثابتة `(x_g, y_g)` من غير ما يتهز من مكانه!'
        ],
        points: [{ term: 'Fixed-Point Scaling Goal', desc: 'تثبيت النقطة `(x_g, y_g)` أثناء تكبير أو تصغير باقي نقاط الجسم حولها.' }],
        notebook: { title: 'Fixed-Point Scaling:', lines: [{ en: 'Scale object in place about general fixed point (xg, yg).', ar: 'تحجيم الجسم في مكانه حول نقطة ثابتة عامة (xg, yg).' }] }
      },
      {
        num: 11,
        title: 'المثلث الأصلي والنقطة الثابتة العامة (x_g, y_g)',
        enTitle: 'Original Object with General Fixed Point (xg, yg)',
        explanation: ['ده شرح سلايد 11: مثلث في الربع الأول وبداخله النقطة الثابتة `(x_g, y_g)` التي نريد أن تظل في نفس إحداثياتها بعد التحجيم.'],
        points: [{ term: 'Original Triangle & Fixed Point', desc: 'النقطة `(x_g, y_g)` بعيدة عن الأصل `(0, 0)`.' }],
        notebook: { title: 'Initial Fixed-Point Setup:', lines: [{ en: 'Object positioned with fixed point at (xg, yg).', ar: 'تحديد النقطة الثابتة (xg, yg) داخل أو على الجسم.' }] }
      },
      {
        num: 12,
        title: 'الخطوة 1: إزاحة النقطة الثابتة إلى الأصل — A¹ = T(-x_g, -y_g) · A',
        enTitle: 'Step 1: Translate Fixed Point (xg, yg) to Origin',
        explanation: ['ده شرح سلايد 12: ننقل المثلث بإزاحة `T(-x_g, -y_g)` بحيث تنطبق النقطة `(x_g, y_g)` على نقطة الأصل `(0, 0)`.'],
        points: [{ term: 'A¹ = T(-x_g, -y_g) · A', desc: 'أول خطوة دائماً هي الإزاحة السالبة للأصل.' }],
        notebook: { title: 'Step 1:', lines: [{ en: 'A¹ = T(-xg, -yg) · A.', ar: 'الخطوة 1: نقل (xg, yg) للأصل.' }] }
      },
      {
        num: 13,
        title: 'الخطوة 2: التحجيم عند الأصل — A² = S(s_x, s_y) · A¹',
        enTitle: 'Step 2: Scale by (sx, sy) About Origin',
        explanation: ['ده شرح سلايد 13: نطبّق مصفوفة التحجيم القياسية `S(s_x, s_y)` عند الأصل فيكبر المثلث أو يصغر حول مركزه الموجود عند `(0, 0)`.'],
        points: [{ term: 'A² = S(s_x, s_y) · A¹', desc: 'تطبيق معاملات التحجيم حول نقطة الأصل.' }],
        notebook: { title: 'Step 2:', lines: [{ en: 'A² = S(sx, sy) · A¹.', ar: 'الخطوة 2: التحجيم عند الأصل.' }] }
      },
      {
        num: 14,
        title: 'الخطوة 3: إعادة المثلث لموضعه الأصلي — A³ = T(x_g, y_g) · A²',
        enTitle: 'Step 3: Translate Object Back to Original Position',
        explanation: ['ده شرح سلايد 14: نعيد المثلث المُكبَّر لموضعه بإزاحة موجبة `T(+x_g, +y_g)` فتعود النقطة الثابتة `(x_g, y_g)` لمكانها بالظبط!'],
        points: [{ term: 'A³ = T(x_g, y_g) · A²', desc: 'إعادة النقطة الثابتة لمكانها الأصلي.' }],
        notebook: { title: 'Step 3:', lines: [{ en: 'A³ = T(xg, yg) · A².', ar: 'الخطوة 3: العودة للنقطة الثابتة.' }] }
      },
      {
        num: 15,
        title: 'دمج الخطوات الثلاث للتحجيم الثابت — A³ = T(x_g, y_g) · S(s_x, s_y) · T(-x_g, -y_g) · A',
        enTitle: 'Composite Fixed-Point Scaling Sequence',
        explanation: ['ده شرح سلايد 15: نجمع الثلاث مصفوفات بنفس قاعدة اليمين لليسار: `A³ = T(x_g, y_g) · S(s_x, s_y) · T(-x_g, -y_g) · A` (لأن ضرب المصفوفات غير إبدالي!).'],
        points: [{ term: 'Order Matters', desc: 'السالب `T(-xg, -yg)` يميناً، ثم `S(sx, sy)` وسطاً، ثم الموجب `T(xg, yg)` يساراً.' }],
        notebook: { title: 'Fixed-Point Scaling Product:', lines: [{ en: 'M = T(xg, yg) · S(sx, sy) · T(-xg, -yg).', ar: 'المصفوفة المركّبة: T(xg,yg) · S(sx,sy) · T(-xg,-yg).' }] }
      },
      {
        num: 16,
        title: 'الاشتقاق النهائي لمصفوفة التحجيم حول نقطة ثابتة 3×3',
        enTitle: 'Derived 3×3 Fixed-Point Scaling Matrix',
        explanation: [
          'ده شرح سلايد 16: بضرب الثلاث مصفوفات تطلع لنا المصفوفة الشهيرة اللي لازم تكون محفورة في ذهنك:',
          'القطر الرئيسي `(s_x, s_y, 1)` والعمود الثالث **`[x_g(1 - s_x), y_g(1 - s_y), 1]^T`**!'
        ],
        points: [{ term: 'Resulting Equations', desc: '`x\' = s_x · x + x_g(1 - s_x)` و `y\' = s_y · y + y_g(1 - s_y)`.' }],
        matrices: [
          {
            label: 'المصفوفة المركّبة للتحجيم حول نقطة ثابتة (x_g, y_g)',
            parts: [
              { type: 'mat', caption: 'T(g)·S·T(-g)', cols: 3, cells: [{ t: 'sx', hl: 'copper' }, '0', { t: 'xg(1-sx)', hl: 'sage' }, '0', { t: 'sy', hl: 'copper' }, { t: 'yg(1-sy)', hl: 'sage' }, '0', '0', '1'] }
            ],
            note: 'تحقق سريع: عند `(x, y) = (x_g, y_g)` يعطي `s_x x_g + x_g - s_x x_g = x_g` (ثابتة 100%!).'
          }
        ],
        notebook: { title: 'Fixed-Point Scaling Matrix:', lines: [{ en: 'Diag (sx, sy, 1) | Col 3: [xg(1-sx), yg(1-sy), 1]^T.', ar: 'القطر (sx, sy, 1) والعمود 3: xg(1-sx) و yg(1-sy).' }] }
      },
      {
        num: 17,
        title: 'القسم الثالث (فكرة جديدة ومهمة جداً!) — التحجيم في اتجاهات مائلة (General Scaling Directions)',
        enTitle: 'General Scaling Directions',
        explanation: [
          'ده شرح سلايد 17 — **انتبه جداً للموضوع ده لأنه من أهم أفكار فاينل 2024 و 2021 ومش مشروح بالتفصيل إلا هنا!**',
          'في التحجيم العادي بنمطّ الشكل على محور `x` الأفقي أو محور `y` الرأسي بس. طب لو عايزين نمطّ مربع في **اتجاه مائل بزاوية `θ`** (زي القطر `y = x` بزاوية `45°`)؟ ده اسمه **`General Scaling Directions` (`Directional Scaling`)**!'
        ],
        points: [{ term: 'General Scaling Directions', desc: 'تطبيق معاملات تحجيم `s_x, s_y` (أو `s_1, s_2`) على طول محورين متعامدين مائلين بزاوية `θ` عن محوري `x, y`.' }],
        notebook: { title: 'General Scaling Directions:', lines: [{ en: 'Scale along arbitrary orthogonal axes tilted by angle θ.', ar: 'التحجيم على محورين متعامدين مائلين بزاوية θ.' }] }
      },
      {
        num: 18,
        title: 'تصور المحاور المائلة للتحجيم s1 و s2 بزاوية θ',
        enTitle: 'Tilted Scaling Directions s1 and s2 at Angle θ',
        explanation: [
          'ده شرح سلايد 18: بص على الرسمة: محورا التحجيم المطلوبان (`s_1` و `s_2`) متعامدان على بعض، لكن `s_1` مايل تحت محور `x` بزاوية `θ` (وبالتالي `s_2` مايل يمين محور `y` بنفس الزاوية `θ`!).',
          'عشان نطبّق التحجيم القياسي `S(s_x, s_y)`، لازم الأول نلف المحاور المائلة دي عشان تنطبق على محوري `x` و `y`!'
        ],
        points: [{ term: 'Axis Alignment Idea', desc: 'ندوّر النظام عكس عقارب الساعة بزاوية `+θ` لينطبق `s_1` على `+x` و `s_2` على `+y`، ثم نُحجّم، ثم نعيد التدوير بـ `-θ`!' }],
        notebook: { title: 'Tilted Axes Setup:', lines: [{ en: 'Orthogonal scaling axes s1, s2 tilted by θ from x, y.', ar: 'محورا التحجيم s1 و s2 مائلان بزاوية θ عن x و y.' }] }
      },
      {
        num: 19,
        title: 'الخطوة 1: تدوير محاور التحجيم لتنطبق على x و y — A¹ = R(θ) · A',
        enTitle: 'Step 1: Rotate CCW by θ to Align Scaling Directions with x & y',
        explanation: [
          'ده شرح سلايد 19: أول خطوة بنعمل دوران عكس عقارب الساعة (`CCW`) بزاوية **`+θ`** عشان اتجاهي `s_x` و `s_y` ينطبقوا بالظبط على محوري `x` و `y` (`A¹ = R(θ) · A`).'
        ],
        points: [{ term: 'A¹ = R(θ) · A', desc: 'تدوير عكس عقارب الساعة `+θ` لمحاذاة اتجاهات التحجيم مع المحاور الأساسية.' }],
        notebook: { title: 'Step 1:', lines: [{ en: 'A¹ = R(θ) · A (align s1, s2 with x, y axes).', ar: 'الخطوة 1: دوران +θ لمحاذاة المحاور.' }] }
      },
      {
        num: 20,
        title: 'الخطوتان 2 و 3: التحجيم S(sx, sy) ثم الدوران العكسي R(-θ)',
        enTitle: 'Step 2: Apply Scaling S(sx, sy) & Step 3: Rotate Back R(-θ)',
        explanation: [
          'ده شرح سلايد 20: الخطوة 2 نطبّق التحجيم العادي `A² = S(s_x, s_y) · A¹`؛ والخطوة 3 نعمل الدوران المعاكس **`A³ = R(-θ) · A²`** عشان نرجّع الشكل لاتجاهه الأصلي!'
        ],
        points: [
          { term: 'Step 2: A² = S(s_x, s_y) · A¹', desc: 'تطبيق التحجيم القياسي على المحاور المحاذية.' },
          { term: 'Step 3: A³ = R(-θ) · A²', desc: 'إعادة التدوير بزاوية `-θ` (مع عقارب الساعة) للوضع الأصلي.' }
        ],
        notebook: { title: 'Steps 2 & 3:', lines: [{ en: 'A² = S(sx, sy)·A¹  then  A³ = R(-θ)·A².', ar: 'الخطوة 2: تحجيم S(sx,sy) ثم الخطوة 3: دوران عكسي R(-θ).' }] }
      },
      {
        num: 21,
        title: 'المعادلة المركّبة للتحجيم الاتجاهي — A³ = R(-θ) · S(s_x, s_y) · R(θ) · A',
        enTitle: 'Composite Directional Scaling Formula — R(-θ) · S(sx, sy) · R(θ)',
        explanation: [
          'ده شرح سلايد 21: بدمج الخطوات الثلاث من اليمين لليسار نحصل على المعادلة الذهبية للتحجيم الاتجاهي: **`M = R(-θ) · S(s_x, s_y) · R(θ)`**! (احفظ الترتيب: `+θ` على اليمين، `S` في النص، و `-θ` على الشمال!).'
        ],
        points: [{ term: 'M = R(-θ) · S(s_x, s_y) · R(θ)', desc: 'نفس منطق الساندوتش لكن بدلاً من الإزاحة نستخدم الدوران ومعكوسه!' }],
        notebook: { title: 'Directional Scaling Formula:', lines: [{ en: 'M = R(-θ) · S(sx, sy) · R(θ)  (R(θ) on right, R(-θ) on left).', ar: 'التركيبة: M = R(-θ) · S(sx, sy) · R(θ).' }] },
        quiz: {
          source: 'Ch4 Lecture #4 · Slide 21',
          question: 'What is the composite matrix for general scaling along orthogonal directions tilted by θ (requiring +θ CCW alignment first)?',
          options: ['R(θ) · S(sx, sy) · R(-θ)', 'R(-θ) · S(sx, sy) · R(θ)', 'T(-θ) · S(sx, sy) · T(θ)', 'S(sx, sy) · R(θ) · R(-θ)'],
          correct: 1,
          explanation: 'أولاً `R(θ)` (على اليمين) لمحاذاة المحاور، ثم `S(sx, sy)`، وأخيراً `R(-θ)` (على اليسار) لإعادة التوجيه ← `R(-θ)·S(sx,sy)·R(θ)`.'
        }
      },
      {
        num: 22,
        title: 'الاشتقاق النهائي لمصفوفة التحجيم الاتجاهي 3×3 (معادلة فاينل 2024!)',
        enTitle: 'Derived 3×3 General Scaling Directions Matrix',
        explanation: [
          'ده شرح سلايد 22 — **احفظ المصفوفة دي كويس جداً لأنها جات في فاينل 2024 و 2021!** بضرب `R(-θ) · S(s_x, s_y) · R(θ)` نحصل على مصفوفة متماثلة (`Symmetric Matrix`):',
          'الركن `(1, 1)`: `s_x cos²θ + s_y sin²θ` · الركن `(2, 2)`: `s_x sin²θ + s_y cos²θ` · والركنان غير القطريين `(1, 2)` و `(2, 1)` متساويان ويساويان **`(s_y - s_x) cos θ sin θ`**!'
        ],
        points: [
          { term: 'Symmetric Structure Check', desc: 'لاحظ أن العنصر `(1, 2)` يساوي تماماً العنصر `(2, 1)` = `(s_y - s_x) cos θ sin θ`! ولو كان التحجيم منتظماً (`s_x = s_y = s`) يختفي الحد المختلط وترجع `S(s, s)` لأن `cos²θ + sin²θ = 1`!' }
        ],
        matrices: [
          {
            label: 'مصفوفة التحجيم الاتجاهي النهائية — R(-θ) · S(sx, sy) · R(θ)',
            parts: [
              {
                type: 'mat',
                caption: 'Directional Scale',
                cols: 3,
                cells: [
                  { t: 'sx·c² + sy·s²', hl: 'copper' }, { t: '(sy-sx)·c·s', hl: 'amber' }, '0',
                  { t: '(sy-sx)·c·s', hl: 'amber' }, { t: 'sx·s² + sy·c²', hl: 'copper' }, '0',
                  '0', '0', { t: '1', hl: 'sage' }
                ]
              }
            ],
            note: 'مصفوفة متماثلة (`Symmetric`)! العنصران الأصفران متطابقان = `(s_y - s_x) cos θ sin θ`.'
          }
        ],
        notebook: {
          title: 'General Scaling Matrix:',
          lines: [
            { en: 'M11 = sx cos²θ + sy sin²θ | M22 = sx sin²θ + sy cos²θ.', ar: 'القطر: sx cos²θ + sy sin²θ و sx sin²θ + sy cos²θ.' },
            { en: 'M12 = M21 = (sy - sx) cos θ sin θ (Symmetric!).', ar: 'العنصران المتقابلان متساويان: (sy - sx) cos θ sin θ.' }
          ]
        }
      },
      {
        num: 23,
        title: 'مثال عملي: شد مربع الوحدة (0,0)–(1,1) على طول القطر 45° بمعاملات sx = 1, sy = 2',
        enTitle: 'Worked Example: Stretch Unit Square Along 45° Diagonal (sx = 1, sy = 2)',
        explanation: [
          'ده شرح سلايد 23: عايزين نمطّ مربع الوحدة `V1(0,0), V2(1,0), V3(1,1), V4(0,1)` بمقدار الضعف (`s_y = 2`) على طول القطر الواصل من `(0,0)` إلى `(1,1)`، مع إبقاء الاتجاه العمودي عليه ثابتاً (`s_x = 1`)!',
          'القطر من `(0,0)` إلى `(1,1)` يصنع زاوية **`45°`** مع محور `y` (ومع محور `x`)، فلما نلفه `+45°` عكس عقارب الساعة ينطبق القطر على محور `y` تماماً!'
        ],
        points: [
          { term: 'Given Parameters', desc: 'مربع الوحدة `(0,0), (1,0), (1,1), (0,1)` · `θ = 45°` · `s_x = 1`, `s_y = 2`.' }
        ],
        notebook: { title: 'Diagonal Stretch Setup:', lines: [{ en: 'Unit square stretched along (0,0)→(1,1): θ = 45°, sx = 1, sy = 2.', ar: 'شد مربع الوحدة على القطر 45°: sx = 1 و sy = 2.' }] }
      },
      {
        num: 24,
        title: 'التعويض بالأرقام في المصفوفة → [[3/2, 1/2, 0], [1/2, 3/2, 0], [0, 0, 1]]',
        enTitle: 'Substituting sx = 1, sy = 2, θ = 45° Into the Matrix',
        explanation: [
          'ده شرح سلايد 24: عند `θ = 45°` تكون `cos² 45° = sin² 45° = cos 45° sin 45° = 1/2`! فالتعويض بيطلع كسور سهلة جداً:',
          '`M11 = 1(1/2) + 2(1/2) = 3/2` · `M22 = 1(1/2) + 2(1/2) = 3/2` · `M12 = M21 = (2 - 1)(1/2) = 1/2`! (ملحوظة دقيقة: في سلايد 24 كتبت في `M22` عبارة `1*cos²45 + 2*sin²45` سهواً بدل `1*sin²45 + 2*cos²45`، وبما أن `cos²45° = sin²45° = 1/2` فالناتج `3/2` لم يتأثر!)'
        ],
        points: [{ term: 'Exact Result Matrix', desc: '`[[1.5, 0.5, 0], [0.5, 1.5, 0], [0, 0, 1]]`.' }],
        matrices: [
          {
            label: 'المصفوفة العددية النهائية لشد المربع على القطر 45°',
            parts: [
              { type: 'mat', caption: 'M (45°, 1, 2)', cols: 3, cells: [{ t: '3/2', hl: 'copper' }, { t: '1/2', hl: 'amber' }, '0', { t: '1/2', hl: 'amber' }, { t: '3/2', hl: 'copper' }, '0', '0', '0', '1'] }
            ],
            note: 'بأرقام عشرية: `x\' = 1.5x + 0.5y` و `y\' = 0.5x + 1.5y`!'
          }
        ],
        notebook: { title: 'Diagonal Stretch Matrix:', lines: [{ en: 'M = [[3/2, 1/2, 0], [1/2, 3/2, 0], [0, 0, 1]] (1.5 & 0.5).', ar: 'المصفوفة الناتجة: [[1.5, 0.5, 0], [0.5, 1.5, 0], [0, 0, 1]].' }] }
      },
      {
        num: 25,
        title: 'حساب الرأسين الأول والثاني: V1(0,0) → (0,0) و V2(1,0) → (3/2, 1/2)',
        enTitle: 'Transformed Vertices V1 and V2',
        explanation: [
          'ده شرح سلايد 25: نضرب المصفوفة `[[3/2, 1/2, 0], [1/2, 3/2, 0], [0, 0, 1]]` في `V1(0, 0)` فيعطي `(0, 0)`، وفي `V2(1, 0)` فيعطي **`(3/2, 1/2) = (1.5, 0.5)`**.'
        ],
        points: [
          { term: 'V1(0, 0) → (0, 0)', desc: 'نقطة الأصل ثابتة.' },
          { term: 'V2(1, 0) → (1.5, 0.5)', desc: 'العمود الأول من المصفوفة مباشرة!' }
        ],
        notebook: { title: 'V1\' & V2\':', lines: [{ en: 'V1\'(0, 0),  V2\'(1.5, 0.5).', ar: 'V1\'(0, 0) و V2\'(1.5, 0.5).' }] }
      },
      {
        num: 26,
        title: 'حساب الرأسين الثالث والرابع: V3(1,1) → (2,2) و V4(0,1) → (1/2, 3/2)',
        enTitle: 'Transformed Vertices V3 and V4',
        explanation: [
          'ده شرح سلايد 26: نضرب المصفوفة في `V3(1, 1)` فيعطي `(4/2, 4/2) = (2, 2)` (اتضاعف طول القطر فعلاً من `(1,1)` إلى `(2,2)`!)، وفي `V4(0, 1)` فيعطي **`(1/2, 3/2) = (0.5, 1.5)`**.'
        ],
        points: [
          { term: 'V3(1, 1) → (2, 2)', desc: 'النقطة على القطر اتضاعفت `×2` تماماً كما طلبنا (`s_y = 2`)!' },
          { term: 'V4(0, 1) → (0.5, 1.5)', desc: 'العمود الثاني من المصفوفة مباشرة!' }
        ],
        notebook: { title: 'V3\' & V4\':', lines: [{ en: 'V3\'(2, 2) [doubled along diagonal!],  V4\'(0.5, 1.5).', ar: 'V3\'(2, 2) تضاعف على القطر و V4\'(0.5, 1.5).' }] }
      },
      {
        num: 27,
        title: 'الرسم الأصلي — مربع الوحدة (0,0), (1,0), (1,1), (0,1)',
        enTitle: 'Original Unit Square Plot',
        explanation: ['ده شرح سلايد 27: عرض مربع الوحدة الأزرق الأصلي قبل تطبيق الشد القطري.'],
        points: [{ term: 'Original Unit Square', desc: 'مربع ضلعه `1` وقطره من `(0,0)` إلى `(1,1)` طوله `√2`.' }],
        notebook: { title: 'Before Stretch:', lines: [{ en: 'Unit square with diagonal length √2.', ar: 'مربع الوحدة بقطر طوله √2.' }] }
      },
      {
        num: 28,
        title: 'الرسم النهائي — المعين المشدود على القطر 45°: (0,0), (1.5,0.5), (2,2), (0.5,1.5)',
        enTitle: 'Stretched Parallelogram / Rhombus After Directional Scaling',
        explanation: [
          'ده شرح سلايد 28: بص على التحول الرائع! المربع اتمطّ على طول القطر `45°` فبقى معين (`Rhombus`) رؤوسه `(0,0), (1.5,0.5), (2,2), (0.5,1.5)` — القطر الطويل اتضاعف من `√2` إلى `2√2`، بينما القطر العمودي عليه (بين `(1.5,0.5)` و `(0.5,1.5)`) فضِل طوله `√2` ثابت لأن `s_x = 1`!'
        ],
        points: [{ term: 'Geometric Verification', desc: 'القطر الطويل = `2√2` (`×2`)، والقطر القصير = `√((1.5-0.5)²+(0.5-1.5)²) = √2` (`×1` ثابت!).' }],
        notebook: { title: 'Final Stretched Vertices:', lines: [{ en: '(0,0), (1.5,0.5), (2,2), (0.5,1.5) — stretched 2× along 45° diagonal.', ar: 'الرؤوس النهائية: (0,0), (1.5,0.5), (2,2), (0.5,1.5).' }] }
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
