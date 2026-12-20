/* Lecture 8 (Chapter 4 · Part 3): 2D Transformations Numerical Examples & Arbitrary Line Reflections — 28 Slides */
(function (root) {
  'use strict';

  root.CG_SLIDE_LESSONS = root.CG_SLIDE_LESSONS || {};

  root.CG_SLIDE_LESSONS['8'] = {
    id: '8',
    courseId: 'computer-graphics',
    badgeCode: 'CS222 · CH4 #3',
    kicker: 'الفصل الرابع · الجزء الثالث — أمثلة رقمية وحالات الانعكاس حول الخطوط المائلة',
    title: 'أمثلة رقمية محلولة: الانعكاس حول y = x والخط المائل العام y = ax + b',
    subtitle: 'شرح تفصيلي لـ 28 سلايد بالأرقام خطوة بخطوة: طريقتا الانعكاس حول القطر y = x، المثال الرقمي لـ 5 رؤوس، اشتقاق الخط العام y = ax + b، كشف خطأ سلايد 8 وسلايدات 24–27، وحل تمرين y = 2x + 1.5.',
    sourceFile: 'CG_08_2D_Transformations_Numerical_Examples.pdf',
    pdfPath: 'materials/cg/CG_08_2D_Transformations_Numerical_Examples.pdf',
    slideBasePath: 'materials/slides/cg-lec8',
    masteryUrl: 'transform-2d-mastery.html',
    masteryLabel: 'دليل حل مسائل التحويلات 2D',
    sections: [
      { id: 'diag-way1', title: 'الحالة الثانية: الانعكاس حول y = x (الطريقة الأولى)', from: 1, to: 6 },
      { id: 'diag-way2', title: 'الانعكاس حول y = x (الطريقة الثانية + التحذير)', from: 7, to: 10 },
      { id: 'diag-example', title: 'مثال رقمي كامل: عكس مضلع من 5 رؤوس حول y = x', from: 11, to: 17 },
      { id: 'general-line', title: 'الحالة الثالثة: الانعكاس حول خط عام y = ax + b', from: 18, to: 27 },
      { id: 'exercise', title: 'التمرين التطبيقي (y = 2x + 1.5) بحله الكامل', from: 28, to: 28 }
    ],
    slides: [
      {
        num: 1,
        title: 'غلاف المحاضرة — الفصل الرابع: أمثلة رقمية وحالات الانعكاس المتقدمة',
        enTitle: 'Chapter 4: 2D Transformations — Lecture #6 (Numerical Examples)',
        explanation: [
          'ده شرح سلايد 1: المحاضرة دي هي **كنز مسائل الفاينل المقالية**! تقريباً مفيش فاينل (2020، 2021، 2023، 2024، و 2026 Q4.3) بيخلو من مسألة انعكاس حول `y = x` أو حول خط عام `y = ax + b`!',
          'في المحاضرة دي هنشتغل على حالتين رئيسيتين بالتفصيل الممل: الانعكاس حول القطر `y = x` (بطريقتين مختلفتين ومثال عملي من 5 رؤوس)، وبعدين الانعكاس حول أي خط عام `y = ax + b` بالـ 5 خطوات الكاملة.',
          'وانتبه: فيه خطأين مطبعيين مهمين في المصفوفات على سلايد 8 وسلايدات 24–27 هنكشفهم ونصححهم لك عشان تقفل الدرجة النهائية في الفاينل.'
        ],
        points: [
          {
            term: 'Chapter_4 — 2D Transformations (Numerical Examples)',
            desc: 'تطبيق عملي كامل على تركيب المصفوفات (`Composite Matrices`) لحالات الانعكاس المائل والخطوط العامة.'
          }
        ],
        notebook: {
          title: 'Lecture 8 Roadmap — Reflection Cases:',
          lines: [
            { isGroup: true, en: '2 Reflection Cases Covered:', ar: 'حالتا الانعكاس في هذه المحاضرة:' },
            {
              en: 'Case 2: Reflection about diagonal y = x (2 methods + example).',
              ar: 'الحالة 2: الانعكاس حول y = x بطريقتين ومثال 5 رؤوس.'
            },
            {
              en: 'Case 3: Reflection about general line y = ax + b (5 steps).',
              ar: 'الحالة 3: الانعكاس حول خط عام y = ax + b في 5 خطوات.'
            }
          ]
        }
      },
      {
        num: 2,
        title: 'الحالة الثانية: مسألة اشتقاق مصفوفة الانعكاس حول القطر y = x',
        enTitle: 'Second Reflection Case — Diagonal Line y = x',
        explanation: [
          'ده شرح سلايد 2: بعد ما عرفنا الحالة الأولى في المحاضرة السابعة (الانعكاس حول محور `x` أو محور `y` أو نقطة الأصل)، بندخل دلوقتي على الحالة الثانية: إزاي نعكس جسم حول الخط القطري `y = x`؟',
          'فكرة الحل الهندسية ذكية جداً: إحنا عارفين بس إزاي نعكس حول محور `x` أو `y`، فلو لفّينا الخط `y = x` لحد ما ينطبق على محور `y` أو محور `x`، نعكس بسهولة، وبعدين نرجّعه مكانه تاني!'
        ],
        points: [
          {
            term: 'Problem: Derive the composite transformation matrix for reflection about y = x',
            desc: 'قبل كتابة أي مصفوفات، بنرسم شكل بسيط ونشوف زاوية ميل الخط `y = x` (وهي `45°` لأن الميل `m = 1` و `tan^-1(1) = 45°`).'
          }
        ],
        notebook: {
          title: 'Second Reflection Case (y = x):',
          lines: [
            {
              en: 'Goal: derive composite matrix for reflection across y = x.',
              ar: 'الهدف: اشتقاق المصفوفة المركبة للانعكاس حول y = x.'
            },
            {
              en: 'Strategy: align line with an axis, reflect, then restore.',
              ar: 'الفكرة: نطابق الخط مع محور، نعكس، ثم نعيده لأصله.'
            }
          ]
        }
      },
      {
        num: 3,
        title: 'رسم توضيحي للانعكاس حول الخط القطري y = x',
        enTitle: 'Illustration of Reflection About Diagonal y = x',
        explanation: [
          'ده شرح سلايد 3: الرسمة بتوضح مثلث أصلي رؤوسه `(a), (b), (c)` تحت الخط القطري `y = x`، وصورته المعكوسة `(a\'), (b\'), (c\')` فوق الخط بالظبط كأن الخط `y = x` مراية!',
          'بص كويس على الإحداثيات في الرسمة: هتلاقي كل نقطة `(x, y)` اتبدّل فيها الـ `x` والـ `y` فبقيت `(y, x)` — وده بالظبط اللي هنثبته جبرياً بضرب المصفوفات في السلايدات الجاية.'
        ],
        points: [
          {
            term: 'Original Object (a, b, c) vs Reflected Object (a\', b\', c\')',
            desc: 'المسافة العمودية من أي رأس للخط `y = x` بتساوي نفس المسافة العمودية من صورته المعكوسة للخط على الناحية التانية.'
          }
        ],
        notebook: {
          title: 'Visualizing Diagonal Reflection (y = x):',
          lines: [
            {
              en: 'Line y = x makes a 45° angle with both x and y axes.',
              ar: 'الخط y = x يصنع زاوية 45° مع المحورين x و y.'
            },
            {
              en: 'Mirroring across y = x swaps coordinates: (x, y) -> (y, x).',
              ar: 'الانعكاس حول y = x يبدل الإحداثيات: (x, y) ← (y, x).'
            }
          ]
        }
      },
      {
        num: 4,
        title: 'الطريقة الأولى للانعكاس حول y = x (مطابقة مع محور Y)',
        enTitle: 'First Way: Align y = x with Y-Axis (+45°, Ref_y, -45°)',
        explanation: [
          'ده شرح سلايد 4: بما إن الخط `y = x` في النص بالظبط بزاوية `45°` بين محور `x` ومحور `y`، نقدر نطبّقه على محور `y` بـ 3 خطوات:',
          '1) ندوّر الخط `y = x` عكس عقارب الساعة بزاوية `+45°` (`R(45°)`) فينطبق تماماً على محور `y`!',
          '2) نعكس الجسم حول محور `y` (`Ref_y`).',
          '3) نرجّع الخط لمكانه الأصلي بدوران مع عقارب الساعة بزاوية `-45°` (`R(-45°)`).'
        ],
        points: [
          {
            term: 'First Way (3 Steps via Y-Axis)',
            desc: [
              'الخطوة 1: `R(+45°)` — تدوير عكس عقارب الساعة لمطابقة `y = x` مع محور `y`.',
              'الخطوة 2: `Ref_y` — الانعكاس حول محور `y`.',
              'الخطوة 3: `R(-45°)` — تدوير عكسي لإرجاع الخط لوضعه الأصلي.'
            ]
          }
        ],
        notebook: {
          title: 'Diagonal Reflection — First Way (via Y-axis):',
          lines: [
            { isGroup: true, en: '3 Steps of First Way (via Y-axis):', ar: 'الخطوات الثلاث للطريقة الأولى (عبر محور Y):' },
            {
              en: 'Step 1: Rotate +45° (CCW) to align y = x with y-axis.',
              ar: 'خطوة 1: تدوير +45° لمطابقة الخط مع محور y.'
            },
            {
              en: 'Step 2: Reflect across y-axis (Ref_y).',
              ar: 'خطوة 2: عكس الجسم حول محور y.'
            },
            {
              en: 'Step 3: Rotate -45° (CW) back to original orientation.',
              ar: 'خطوة 3: تدوير -45° لإرجاع الخط لوضعه الأصلي.'
            }
          ]
        }
      },
      {
        num: 5,
        title: 'تركيب مصفوفات الطريقة الأولى (A\' = R(-θ) · Ref_y · R(θ) · A)',
        enTitle: 'Composite Matrix Setup for First Way',
        explanation: [
          'ده شرح سلايد 5: هنا بنترجم الـ 3 خطوات بتوع الطريقة الأولى لمعادلة مصفوفات متسلسلة — وخد بالك من الترتيب من **اليمين لليسار**!',
          'أول خطوة بتتعمل على النقطة `A` هي الأقرب ليها على اليمين (`A1 = R(θ) A`)، بعدها `A2 = Ref_y A1`، وأخيراً `A3 = R(-θ) A2`.',
          'لما نعوض في بعض، تطلع المصفوفة المركبة: **`A\' = R(-θ) · Ref_y · R(θ) · A`**، وعوّضنا بكل مصفوفة `3×3` في مكانها الصحيح!'
        ],
        points: [
          {
            term: 'A\' = R(-θ) · Ref_y · R(θ) · A',
            desc: [
              'المصفوفة على اليسار `R(-θ)`: `[[cos θ, sin θ, 0], [-sin θ, cos θ, 0], [0, 0, 1]]`.',
              'المصفوفة في المنتصف `Ref_y`: `[[-1, 0, 0], [0, 1, 0], [0, 0, 1]]`.',
              'المصفوفة على اليمين `R(θ)`: `[[cos θ, -sin θ, 0], [sin θ, cos θ, 0], [0, 0, 1]]`.'
            ]
          }
        ],
        notebook: {
          title: 'First Way Composite Matrix Order:',
          lines: [
            {
              en: 'Apply right-to-left: A\' = R(-θ) · Ref_y · R(θ) · A.',
              ar: 'الترتيب من اليمين لليسار: R(-θ) · Ref_y · R(θ) · A.'
            },
            {
              en: 'Ref_y = [[-1, 0, 0], [0, 1, 0], [0, 0, 1]].',
              ar: 'مصفوفة الانعكاس حول y تعكس إشارة x فقط.'
            }
          ]
        }
      },
      {
        num: 6,
        title: 'ناتج ضرب الطريقة الأولى والتعويض بـ θ = 45°',
        enTitle: 'Matrix Multiplication Result for First Way (θ = 45°)',
        explanation: [
          'ده شرح سلايد 6: بنضرب المصفوفات التلاتة خطوة بخطوة: أولاً `R(-θ) × Ref_y` فتعكس إشارة العمود الأول فقط (`-cos θ` فوق و `+sin θ` تحت).',
          'ثانياً نضرب الناتج في `R(θ)` فتطلع المصفوفة العامة: القطر الرئيسي `-cos²θ + sin²θ` و `cos²θ - sin²θ`، والقطر الفرعي `2 sin θ cos θ`!',
          'ولما نعوّض بـ **`θ = 45°`** (`sin 45° = cos 45° = 1/√2`): يطلع `sin²45° - cos²45° = 0`، و `2 sin 45° cos 45° = 2 × (1/2) = 1`! فالمصفوفة تصفى على الجمال ده: **`[[0, 1, 0], [1, 0, 0], [0, 0, 1]]`**!'
        ],
        points: [
          {
            term: 'General result: [[-cos²θ + sin²θ, 2 sin θ cos θ, 0], [2 sin θ cos θ, cos²θ - sin²θ, 0], [0, 0, 1]]',
            desc: 'عند `θ = 45°`: `cos²45° = sin²45° = 0.5` فتنعدم عناصر القطر، ويصبح `2 sin 45° cos 45° = 1`.'
          },
          {
            term: 'Final Matrix for y = x: [[0, 1, 0], [1, 0, 0], [0, 0, 1]]',
            desc: 'عند ضربها في `[x, y, 1]^T` تعطي مباشرة `[y, x, 1]^T` — يعني تبديل `x` و `y`!'
          }
        ],
        notebook: {
          title: 'Result of First Way at θ = 45°:',
          lines: [
            {
              en: 'At θ = 45°: cos²θ - sin²θ = 0 and 2 sin θ cos θ = 1.',
              ar: 'عند 45°: القطر يصبح أصفاراً والفرعي يصبح واحدات.'
            },
            {
              en: 'Ref(y=x) = [[0, 1, 0], [1, 0, 0], [0, 0, 1]] -> (y, x).',
              ar: 'مصفوفة y=x تبدل x مكان y مباشرة.'
            }
          ]
        },
        quiz: {
          question: 'What is the 3×3 homogeneous reflection matrix about the diagonal line y = x?',
          options: [
            '[[0, 1, 0], [1, 0, 0], [0, 0, 1]]',
            '[[0, -1, 0], [-1, 0, 0], [0, 0, 1]]',
            '[[-1, 0, 0], [0, 1, 0], [0, 0, 1]]',
            '[[1, 0, 0], [0, -1, 0], [0, 0, 1]]'
          ],
          correct: 0,
          why: 'الانعكاس حول y = x يبدّل الإحداثيين (x, y) ← (y, x)، ومصفوفته [[0, 1, 0], [1, 0, 0], [0, 0, 1]].'
        }
      },
      {
        num: 7,
        title: 'الطريقة الثانية للانعكاس حول y = x (مطابقة مع محور X)',
        enTitle: 'Second Way: Align y = x with X-Axis (-45°, Ref_x, +45°)',
        explanation: [
          'ده شرح سلايد 7: بدل ما نطلع بالخط `y = x` لمحور `y`، نقدر ننزّله لتحت ينطبق على محور `x`! ودي الطريقة التانية:',
          '1) ندوّر الخط `y = x` مع عقارب الساعة بزاوية `-45°` (`R(-45°)`) فينطبق على محور `x`.',
          '2) نعكس الجسم حول محور `x` (`Ref_x`).',
          '3) نرجّع الخط لمكانه بدوران عكس عقارب الساعة بزاوية `+45°` (`R(+45°)`).'
        ],
        points: [
          {
            term: 'Second Way (3 Steps via X-Axis)',
            desc: [
              'الخطوة 1: `R(-45°)` (مع عقارب الساعة).',
              'الخطوة 2: `Ref_x` (الانعكاس حول محور `x`).',
              'الخطوة 3: `R(+45°)` (عكس عقارب الساعة).'
            ]
          }
        ],
        notebook: {
          title: 'Diagonal Reflection — Second Way (via X-axis):',
          lines: [
            { isGroup: true, en: '3 Steps of Second Way (via X-axis):', ar: 'الخطوات الثلاث للطريقة الثانية (عبر محور X):' },
            {
              en: 'Step 1: Rotate -45° (CW) to align y = x with x-axis.',
              ar: 'خطوة 1: تدوير -45° لمطابقة الخط مع محور x.'
            },
            {
              en: 'Step 2: Reflect across x-axis (Ref_x).',
              ar: 'خطوة 2: عكس الجسم حول محور x.'
            },
            {
              en: 'Step 3: Rotate +45° (CCW) back to original position.',
              ar: 'خطوة 3: تدوير +45° لإرجاع الخط لوضعه الأصلي.'
            }
          ]
        }
      },
      {
        num: 8,
        title: 'تركيب مصفوفات الطريقة الثانية (وتصحيح خطأ مطبعي في R(-θ)!)',
        enTitle: 'Composite Matrix Setup for Second Way (Typo Alert)',
        explanation: [
          'ده شرح سلايد 8: معادلة التركيب للطريقة التانية من اليمين لليسار هي **`A\' = R(θ) · Ref_x · R(-θ) · A`**.',
          'انتبه جداً لغلطة مطبعية صغيرة على السلايد دي في المصفوفة اليمين `R(-θ)`: طبعت `-sin θ` في الصف الأول العمود التاني بالغلط (خلت الاتنين سالب)!',
          'التصحيح الأكيد (واللي السلايد رقم 9 نفسها صلّحته!): مصفوفة `R(-θ)` فيها **`+sin θ`** فوق يمين و **`-sin θ`** تحت شمال!'
        ],
        points: [
          {
            term: 'A\' = R(θ) · Ref_x · R(-θ) · A',
            desc: 'الطريقة دي هي نفسها بالظبط اللي هنعمّمها في الحالة الثالثة للخط العام `y = ax + b`!'
          },
          {
            term: 'Slide 8 Typo Fix in R(-θ)',
            desc: 'الصف الأول في `R(-θ)` هو `[cos θ, +sin θ, 0]` (مش `-sin θ`)، والصف التاني `[-sin θ, cos θ, 0]`.'
          }
        ],
        notebook: {
          title: 'Second Way Setup & Slide 8 Typo Fix:',
          lines: [
            {
              en: 'Formula: A\' = R(θ) · Ref_x · R(-θ) · A.',
              ar: 'المعادلة: A\' = R(θ) · Ref_x · R(-θ) · A.'
            },
            {
              en: 'Slide 8 typo: R(-θ) top-right entry must be +sin θ.',
              ar: 'تصحيح سلايد 8: عنصر R(-θ) فوق يمين هو +sin θ.'
            }
          ]
        },
        depth: {
          title: 'ليه السالب والموجب في R(-θ) كده؟',
          paragraphs: [
            'في الدوران العادي `R(θ)` الصف الأول `[cos θ, -sin θ, 0]` والصف التاني `[sin θ, cos θ, 0]`.',
            'لما نستبدل `θ` بـ `-θ`: لأن `cos(-θ) = cos θ` و `sin(-θ) = -sin θ`، فـ `-sin(-θ) = +sin θ` فوق يمين، و `sin(-θ) = -sin θ` تحت شمال!'
          ]
        }
      },
      {
        num: 9,
        title: 'ناتج ضرب الطريقة الثانية والتعويض بـ θ = 45°',
        enTitle: 'Matrix Multiplication Result for Second Way (θ = 45°)',
        explanation: [
          'ده شرح سلايد 9: هنا السلايد ضربت الـ 3 مصفوفات بالشكل الصح (لاحظ إن في السطر التاني `R(-θ)` مكتوبة صح `[cos θ, sin θ, 0]` و `[-sin θ, cos θ, 0]`).',
          'الناتج العام: **`[[cos²θ - sin²θ, 2 sin θ cos θ, 0], [2 sin θ cos θ, sin²θ - cos²θ, 0], [0, 0, 1]]`** — ودي بمناسبة متطابقة ضعف الزاوية هي `[[cos 2θ, sin 2θ, 0], [sin 2θ, -cos 2θ, 0], [0, 0, 1]]`!',
          'وعند **`θ = 45°`** تصفى على نفس المصفوفة بالظبط: **`[[0, 1, 0], [1, 0, 0], [0, 0, 1]]`**!'
        ],
        points: [
          {
            term: 'General X-axis aligned reflection: [[cos 2θ, sin 2θ, 0], [sin 2θ, -cos 2θ, 0], [0, 0, 1]]',
            desc: 'احفظ الصيغة دي لأن `cos²θ - sin²θ = cos 2θ` و `2 sin θ cos θ = sin 2θ`، وبتسهل جداً في أي زاوية ميل `θ`!'
          },
          {
            term: 'At θ = 45°: identical result [[0, 1, 0], [1, 0, 0], [0, 0, 1]]',
            desc: 'سواء استخدمت الطريقة الأولى أو الثانية للخط `y = x`، النتيجة واحدة 100%.'
          }
        ],
        notebook: {
          title: 'Result of Second Way (Reflection at Angle θ):',
          lines: [
            {
              en: 'General matrix: [[cos 2θ, sin 2θ, 0], [sin 2θ, -cos 2θ, 0], [0,0,1]].',
              ar: 'المصفوفة العامة للخط المار بالأصل بزاوية θ بدلالة 2θ.'
            },
            {
              en: 'At θ = 45°: yields identical swap matrix [[0,1,0],[1,0,0],[0,0,1]].',
              ar: 'عند 45° تعطي نفس مصفوفة تبديل الإحداثيات تماماً.'
            }
          ]
        }
      },
      {
        num: 10,
        title: 'ملاحظة وتحذير امتحان مهم جداً: إمتى الطريقتين مش متساويتين؟',
        enTitle: 'Critical Warning: Only Equal When θ = 45°',
        explanation: [
          'ده شرح سلايد 10: تحذير مهم جداً بيجي عليه أسئلة صح/غلط واختياري في الفاينل!',
          'الطريقتين طلعوا نفس النتيجة عند **`y = x`** بس لأن الزاوية **`θ = 45°`** (يعني زاوية الخط مع محور `x` بتساوي زاويته مع محور `y` = `45°`)!',
          'لكن لو زاوية الخط مع محور `x` مختلفة عن `45°` (مثلاً `θ = 30°`)، فالطريقتين **مش متساويتين**! لأن الزاوية اللي بين الخط ومحور `y` ساعتها `90° - θ = 60°` مش `30°`!'
        ],
        points: [
          {
            term: 'Warning: If θ ≠ 45°, the two ways are NOT identical!',
            desc: 'الزاوية مع محور `x` هي `θ`، لكن الزاوية مع محور `y` هي `90° - θ`؛ وهما بيتساووا فقط عند `θ = 45°`!'
          }
        ],
        notebook: {
          title: 'Equality Warning for the Two Reflection Ways:',
          lines: [
            {
              en: 'Both methods give the same result ONLY when θ = 45°.',
              ar: 'الطريقتان تتطابقان فقط عندما تكون الزاوية θ = 45°.'
            },
            {
              en: 'If θ ≠ 45°, rotating by +θ does NOT align line with y-axis.',
              ar: 'إذا اختلفت θ عن 45° فالزاوية مع محور y هي 90° - θ.'
            }
          ]
        },
        examSpot: {
          tag: 'True/False · MCQ Trap',
          items: [
            {
              en: 'For reflection about y = x (θ = 45°), both Y-axis and X-axis compositions yield the same matrix; for θ ≠ 45°, they differ.',
              ar: 'احفظ التحذير بالأحمر في سلايد 10: التطابق خاص بزاوية 45° فقط!'
            }
          ]
        }
      },
      {
        num: 11,
        title: 'مثال رقمي: عكس مضلع من 5 رؤوس حول القطر y = x',
        enTitle: 'Worked Example: Reflecting a 5-Vertex Polygon About y = x',
        explanation: [
          'ده شرح سلايد 11: هنا تطبيق رقمي كامل على مضلع مكوّن من 5 رؤوس: `V1(5, 1), V2(7, 2), V3(7, 3), V4(6, 3), V5(5, 4)`، وعايزين نعكسه حول القطر `y = x`.',
          'بما إننا اشتقينا مصفوفة الانعكاس حول `y = x` بالفعل (`[[0, 1, 0], [1, 0, 0], [0, 0, 1]]`)، هنمسك كل رأس ونضربه في المصفوفة دي واحد ورا التاني في السلايدات من 12 لحد 16.'
        ],
        points: [
          {
            term: 'Vertices: V1(5,1), V2(7,2), V3(7,3), V4(6,3), V5(5,4)',
            desc: 'نطبق `[x\', y\', 1]^T = [[0,1,0],[1,0,0],[0,0,1]] · [x, y, 1]^T` على الرؤوس الخمسة.'
          }
        ],
        notebook: {
          title: 'Example Setup — 5-Vertex Polygon about y = x:',
          lines: [
            {
              en: 'Vertices: (5,1), (7,2), (7,3), (6,3), (5,4).',
              ar: 'رؤوس المضلع الخمسة المطلوب عكسها حول y = x.'
            },
            {
              en: 'Multiply each vertex column [x, y, 1]^T by Ref(y=x).',
              ar: 'نضرب كل رأس كمصفوفة عمود في مصفوفة الانعكاس.'
            }
          ]
        }
      },
      {
        num: 12,
        title: 'الخطوة 1 في المثال: عكس الرأس الأول V1(5, 1) → V1\'(1, 5)',
        enTitle: 'Step 1: Reflect V1(5, 1)',
        explanation: [
          'ده شرح سلايد 12: بنضرب مصفوفة الانعكاس حول `y = x` في العمود `[5, 1, 1]^T` صف في عمود:',
          'الصف 1: `0×5 + 1×1 + 0×1 = 1`، والصف 2: `1×5 + 0×1 + 0×1 = 5`، والصف 3: `0×5 + 0×1 + 1×1 = 1`.',
          'إذن الرأس الجديد `V1\' = (1, 5)` — فعلاً اتبدّل `5` و `1`!'
        ],
        points: [
          {
            term: 'V1(5, 1) -> V1\'(1, 5)',
            desc: '`x\' = 0(5) + 1(1) + 0(1) = 1` ، `y\' = 1(5) + 0(1) + 0(1) = 5`.'
          }
        ],
        notebook: {
          title: 'Step 1 — V1(5, 1):',
          lines: [
            {
              en: 'Ref(y=x) · [5, 1, 1]^T = [1, 5, 1]^T.',
              ar: 'ضرب المصفوفة في الرأس الأول يعطي V1\'(1, 5).'
            },
            {
              en: 'Quick verify: coordinates simply swap from (5,1) to (1,5).',
              ar: 'تحقق سريع: تبدلت الإحداثيات من (5,1) إلى (1,5).'
            }
          ]
        }
      },
      {
        num: 13,
        title: 'الخطوة 2 في المثال: عكس الرأس الثاني V2(7, 2) → V2\'(2, 7)',
        enTitle: 'Step 2: Reflect V2(7, 2)',
        explanation: [
          'ده شرح سلايد 13: بنفس الطريقة نضرب المصفوفة في `[7, 2, 1]^T`:',
          'الصف 1 يدينا `0×7 + 1×2 + 0×1 = 2`، والصف 2 يدينا `1×7 + 0×2 + 0×1 = 7`.',
          'فتطلع النقطة الجديدة `V2\' = (2, 7)`.'
        ],
        points: [
          {
            term: 'V2(7, 2) -> V2\'(2, 7)',
            desc: 'الـ `x` الجديدة هي `2` والـ `y` الجديدة هي `7`.'
          }
        ],
        notebook: {
          title: 'Step 2 — V2(7, 2):',
          lines: [
            {
              en: 'Ref(y=x) · [7, 2, 1]^T = [2, 7, 1]^T.',
              ar: 'انعكاس الرأس الثاني V2(7, 2) يعطي V2\'(2, 7).'
            },
            {
              en: 'x\' = 2, y\' = 7 after row-by-column multiplication.',
              ar: 'x الجديدة = 2 و y الجديدة = 7.'
            }
          ]
        }
      },
      {
        num: 14,
        title: 'الخطوة 3 في المثال: عكس الرأس الثالث V3(7, 3) → V3\'(3, 7)',
        enTitle: 'Step 3: Reflect V3(7, 3)',
        explanation: [
          'ده شرح سلايد 14: نضرب مصفوفة الانعكاس في الرأس التالت `[7, 3, 1]^T`:',
          '`x\' = 0×7 + 1×3 + 0×1 = 3`، و `y\' = 1×7 + 0×3 + 0×1 = 7`.',
          'إذن `V3\' = (3, 7)` — لاحظ إن في الامتحان نقدر نكتب كل الرؤوس كأعمدة جنب بعض في مصفوفة واحدة `3×5` ونضربها مرة واحدة عشان نوفر وقت!'
        ],
        points: [
          {
            term: 'V3(7, 3) -> V3\'(3, 7)',
            desc: 'تبديل مباشر يعطي `(3, 7)`.'
          }
        ],
        notebook: {
          title: 'Step 3 — V3(7, 3):',
          lines: [
            {
              en: 'Ref(y=x) · [7, 3, 1]^T = [3, 7, 1]^T.',
              ar: 'انعكاس الرأس الثالث V3(7, 3) يعطي V3\'(3, 7).'
            },
            {
              en: 'Exam shortcut: batch all vertices into one 3×N matrix.',
              ar: 'اختصار للامتحان: يمكن صف كل الرؤوس في مصفوفة واحدة.'
            }
          ]
        }
      },
      {
        num: 15,
        title: 'الخطوة 4 في المثال: عكس الرأس الرابع V4(6, 3) → V4\'(3, 6)',
        enTitle: 'Step 4: Reflect V4(6, 3)',
        explanation: [
          'ده شرح سلايد 15: نضرب المصفوفة في `[6, 3, 1]^T`:',
          '`x\' = 0×6 + 1×3 + 0×1 = 3`، و `y\' = 1×6 + 0×3 + 0×1 = 6`، فتطلع `V4\' = (3, 6)`.'
        ],
        points: [
          {
            term: 'V4(6, 3) -> V4\'(3, 6)',
            desc: 'نفس قاعدة الضرب المباشر تعطي `(3, 6)`.'
          }
        ],
        notebook: {
          title: 'Step 4 — V4(6, 3):',
          lines: [
            {
              en: 'Ref(y=x) · [6, 3, 1]^T = [3, 6, 1]^T.',
              ar: 'انعكاس الرأس الرابع V4(6, 3) يعطي V4\'(3, 6).'
            },
            {
              en: 'Reflected vertex lies symmetrically above y = x.',
              ar: 'الرأس المعكوس يقع متماثلاً أعلى الخط y = x.'
            }
          ]
        }
      },
      {
        num: 16,
        title: 'الخطوة 5 في المثال: عكس الرأس الخامس V5(5, 4) → V5\'(4, 5)',
        enTitle: 'Step 5: Reflect V5(5, 4)',
        explanation: [
          'ده شرح سلايد 16: آخر رأس في المضلع `[5, 4, 1]^T`:',
          '`x\' = 0×5 + 1×4 + 0×1 = 4`، و `y\' = 1×5 + 0×4 + 0×1 = 5` ← إذن `V5\' = (4, 5)`!',
          'كده بقى معانا كل الرؤوس المعكوسة الخمسة: `(1,5), (2,7), (3,7), (3,6), (4,5)` وجاهزين نرسمهم في السلايد الجاية.'
        ],
        points: [
          {
            term: 'V5(5, 4) -> V5\'(4, 5)',
            desc: 'الرؤوس الخمسة النهائية: `V1\'(1,5), V2\'(2,7), V3\'(3,7), V4\'(3,6), V5\'(4,5)`.'
          }
        ],
        notebook: {
          title: 'Step 5 — V5(5, 4) & Final Vertices:',
          lines: [
            {
              en: 'Ref(y=x) · [5, 4, 1]^T = [4, 5, 1]^T.',
              ar: 'انعكاس الرأس الخامس V5(5, 4) يعطي V5\'(4, 5).'
            },
            {
              en: 'Full reflected set: (1,5), (2,7), (3,7), (3,6), (4,5).',
              ar: 'الرؤوس النهائية الخمسة جاهزة للرسم البياني.'
            }
          ]
        }
      },
      {
        num: 17,
        title: 'الرسم النهائي للمضلع الأصلي والمضلع المعكوس حول y = x',
        enTitle: 'Plotted Result: Original vs Reflected Polygon',
        explanation: [
          'ده شرح سلايد 17: دي نتيجة المثال مرسومة على الشبكة — المضلع الأصلي تحت الخط القطري `y = x` والمضلع المعكوس فوق الخط بالظبط كصورة مرآة كاملة!',
          'لاحظ إن لو وصلت أي رأس بنظيره (مثلاً `(5, 4)` و `(4, 5)`) هتلاقي الخط الواصل بينهم عمودي على `y = x` ونقطة منتصفه `(4.5, 4.5)` بتقع بالظبط على الخط `y = x` — ودي أحسن طريقة تراجع بيها حلك في الامتحان!'
        ],
        points: [
          {
            term: 'Geometric Verification Check',
            desc: 'أي انعكاس صحيح حول أي خط لازم يحقق شرطين: (1) نقطة المنتصف بين `V` و `V\'` تقع على خط الانعكاس، (2) القطعة `V-V\'` عمودية على خط الانعكاس!'
          }
        ],
        notebook: {
          title: 'Checking Any Reflection Result:',
          lines: [
            {
              en: 'Check 1: Midpoint of V and V\' must lie on the mirror line.',
              ar: 'تحقق 1: نقطة المنتصف بين الأصل والصورة تقع على الخط.'
            },
            {
              en: 'Check 2: Segment V-V\' must be perpendicular to the line.',
              ar: 'تحقق 2: القطعة بينهما عمودية على محور الانعكاس.'
            }
          ]
        }
      },
      {
        num: 18,
        title: 'الحالة الثالثة (أهم سؤال فاينل!): الانعكاس حول خط عام y = ax + b',
        enTitle: 'Third Reflection Case — General Line y = ax + b',
        explanation: [
          'ده شرح سلايد 18: وصلنا لأشهر مسألة مقالية في امتحانات فاينل الجرافيكس (فاينل 2026 Q4.3 على `y = x + 1` بـ 7 درجات، وفاينل 2021 و 2020 على `y = ax + b`!):',
          'المرة دي خط الانعكاس **لا يمر بنقطة الأصل**! معادلته العامة `y = ax + b` (أو `y = mx + b`)، حيث `a` هو الميل (`slope`) و `b` هو الجزء المقطوع من محور `y` (`y-intercept`).',
          'لأن الخط مش بيمر بالأصل، هنحتاج قبل الدوران نعمل **إزاحة** ننزل بيها الخط للأصل، وفي الآخر نرجّعه تاني — يعني **5 خطوات** بدل 3!'
        ],
        points: [
          {
            term: 'General Line Equation: y = ax + b (or y = mx + b)',
            desc: [
              '`a` (أو `m`): ميل الخط (`slope = tan θ`).',
              '`b`: نقطة تقاطع الخط مع محور `y` وهي `(0, b)`.'
            ]
          }
        ],
        notebook: {
          title: 'Third Reflection Case — Arbitrary Line y = ax + b:',
          lines: [
            {
              en: 'Line y = ax + b does NOT pass through the origin (b ≠ 0).',
              ar: 'الخط العام y = ax + b لا يمر بنقطة الأصل لوجود b.'
            },
            {
              en: 'Requires a 5-step composite transformation matrix.',
              ar: 'يحتاج إلى مصفوفة مركبة من 5 خطوات متتالية.'
            }
          ]
        },
        examSpot: {
          tag: 'Final 2026 Q4.3 · Final 2021 · Final 2020',
          items: [
            {
              en: 'Final 2026 Q4.3 (7 Marks): Reflect triangle A(1,1), B(3,1), C(2,4) about y = x + 1 (write steps first!).',
              ar: 'الدكتورة اشترطت في فاينل 2026 كتابة الـ 5 خطوات الأول قبل الحل الرياضي!'
            }
          ]
        }
      },
      {
        num: 19,
        title: 'رسمة محور الانعكاس المائل y = ax + b وتقاطعه مع محور Y',
        enTitle: 'Visualizing the Arbitrary Reflection Axis y = ax + b',
        explanation: [
          'ده شرح سلايد 19: الرسمة بتوضح محور الانعكاس المائل اللي بيقطع محور `y` عند النقطة `(0, b)` وعامل زاوية `θ` مع الاتجاه الموجب لمحور `x`.',
          'عشان نخلي المحور ده ينطبق تماماً على محور `x`: أولاً نشيله لتحت مسافة `-b` عشان يمر بـ `(0, 0)`، وبعدين ندوّره مع عقارب الساعة بزاوية `-θ`!'
        ],
        points: [
          {
            term: 'Y-intercept (0, b) & Inclination Angle θ',
            desc: 'بتحديد نقطتين `b` و `θ` من معادلة الخط `y = ax + b`، بتقدر تبني كل الـ 5 مصفوفات فوراً.'
          }
        ],
        notebook: {
          title: 'Geometry of Arbitrary Reflection Axis:',
          lines: [
            {
              en: 'Axis crosses y-axis at (0, b) with slope a = tan θ.',
              ar: 'الخط يقطع محور y عند (0, b) وميله a = tan θ.'
            },
            {
              en: 'Shift by (0, -b) first so the axis passes through origin.',
              ar: 'نزيحه أولاً بـ (0, -b) ليمر بنقطة الأصل (0, 0).'
            }
          ]
        }
      },
      {
        num: 20,
        title: 'تحديد زاوية ميل الخط العام: θ = tan^-1(a)',
        enTitle: 'Finding the Angle θ Between the Line and X-Axis',
        explanation: [
          'ده شرح سلايد 20: إزاي بنجيب زاوية الدوران `θ` من معادلة الخط `y = ax + b`؟ بأبسط قانون: **`θ = tan^-1(a)`** (حيث `a` هو معامل `x`)!',
          'مثال من فاينل 2026: في الخط `y = x + 1`، معامل `x` هو `a = 1`، إذن `θ = tan^-1(1) = 45°`، و `b = 1`.',
          'ولو الميل مش زاوية مشهورة (زي `a = 2` في تمرين سلايد 28): مش محتاج حتى الآلة الحاسبة للزاوية! ارسم مثلث قائم مقابله `a` ومجاوره `1` ووتره `√(1 + a²)`، يطلع فوراً `sin θ = a / √(1+a²)` و `cos θ = 1 / √(1+a²)`!'
        ],
        points: [
          {
            term: 'θ = tan^-1(a)  (where a is the slope of y = ax + b)',
            desc: 'الهدف إن محور الانعكاس ينطبق تماماً على محور `x` بعد الإزاحة والدوران.'
          }
        ],
        notebook: {
          title: 'Computing Slope Angle θ:',
          lines: [
            {
              en: 'Angle with x-axis: θ = tan^-1(a) from y = ax + b.',
              ar: 'زاوية الميل مع محور x هي θ = tan^-1(a).'
            },
            {
              en: 'Exact trig values: cos θ = 1/√(1+a²), sin θ = a/√(1+a²).',
              ar: 'القيم الدقيقة بدون تقريب من مثلث قائم أضلاعه 1 و a.'
            }
          ]
        },
        depth: {
          title: 'حيلة المثلث القائم — تضمن لك أرقام دقيقة 100% بدون تقريب!',
          paragraphs: [
            'لو الخط `y = 2x + 1.5` (زي تمرين سلايد 28)، الميل `a = 2`. لو حسبت `tan^-1(2) = 63.43°` وقربت `cos` و `sin` هتطلع أرقامك فيها خطأ تقريب!',
            'الأذكى: `cos θ = 1/√5` و `sin θ = 2/√5` ← فـ `cos²θ = 1/5 = 0.2` و `sin²θ = 4/5 = 0.8` و `2 sin θ cos θ = 4/5 = 0.8` — كسور عشرية منتهية ودقيقة 100%!'
          ]
        }
      },
      {
        num: 21,
        title: 'الخطوات الخمس الذهبية للانعكاس حول y = ax + b (تُحفظ بالنص!)',
        enTitle: 'The 5 Steps for Reflection About y = ax + b',
        explanation: [
          'ده شرح سلايد 21: السلايد دي عليها لوحدها درجات مخصوصة في الامتحان (في فاينل 2026 الدكتورة كتبت ملاحظة صريحة: "Note: You should first write down your steps before the solution")!',
          'احفظ الخمس خطوات كأنهم رحلة رايح-جاي (`Symmetrical Sandwich`):',
          '1) أزِح محور الانعكاس بمقدار `T(0, -b)` ليمر بالأصل. 2) دوّره مع عقارب الساعة `R(-θ)` لينطبق على محور `x`. 3) اعكس الجسم حول محور `x` (`Ref_x`). 4) رجّع الدوران عكس عقارب الساعة `R(θ)`. 5) رجّع الإزاحة لأصلها `T(0, b)`!'
        ],
        points: [
          {
            term: 'Step 1: T(0, -b)',
            desc: 'إزاحة محور الانعكاس رأسياً بمقدار `-b` ليمر بنقطة الأصل `(0, 0)`.'
          },
          {
            term: 'Step 2: R(-θ) (Clockwise)',
            desc: 'تدوير المحور بزاوية `θ` مع عقارب الساعة لينطبق على محور `x`.'
          },
          {
            term: 'Step 3: Ref_x',
            desc: 'عكس الجسم حول محور `x`.'
          },
          {
            term: 'Step 4: R(θ) (Counterclockwise)',
            desc: 'تدوير المحور عكس عقارب الساعة لإرجاعه لزاوية ميله الأصلية.'
          },
          {
            term: 'Step 5: T(0, b)',
            desc: 'إزاحة المحور بمقدار `+b` لإرجاعه لموقعه الأصلي تماماً.'
          }
        ],
        notebook: {
          title: '5 Steps to Reflect About y = ax + b:',
          lines: [
            { isGroup: true, en: '5 Reflection Steps (in order):', ar: 'خطوات الانعكاس الخمس بالترتيب:' },
            { en: '1) T(0, -b): shift line to pass through origin.', ar: 'إزاحة الخط بـ -b ليمر بنقطة الأصل.' },
            { en: '2) R(-θ): rotate CW to align line with x-axis.', ar: 'تدوير -θ لمطابقة الخط مع محور x.' },
            { en: '3) Ref_x: reflect the object across x-axis.', ar: 'عكس الجسم حول محور x.' },
            { en: '4) R(+θ): rotate CCW back to original angle.', ar: 'تدوير +θ لإرجاع ميل الخط الأصلي.' },
            { en: '5) T(0, +b): translate axis back to original spot.', ar: 'إزاحة +b لإرجاع الخط لموضعه الأصلي.' }
          ]
        },
        quiz: {
          question: 'What is the correct sequence of 5 steps to reflect an object about the arbitrary line y = ax + b?',
          options: [
            'T(0, -b), R(-θ), Ref_x, R(θ), T(0, b)',
            'T(0, b), R(θ), Ref_x, R(-θ), T(0, -b)',
            'R(-θ), T(0, -b), Ref_y, T(0, b), R(θ)',
            'T(-b, 0), R(-θ), Ref_x, R(θ), T(b, 0)'
          ],
          correct: 0,
          why: 'أولاً نُزيل المقطع الصادي بـ T(0,-b) ليمر الخط بالأصل، ثم ندوّره R(-θ) لينطبق على محور x، ثم نعكس Ref_x، ثم نرجّع R(θ) و T(0,b). وعند كتابة المصفوفة المركبة تُكتب بالعكس من اليمين لليسار!'
        }
      },
      {
        num: 22,
        title: 'رسم تتبّعي لخطوات الانعكاس الخمس على الشبكة',
        enTitle: 'Step-by-Step Visual Sequence of the 5 Transforms',
        explanation: [
          'ده شرح سلايد 22: الرسمة التوضيحية دي بتمشي معاك بالـ 5 مراحل على الشبكة عشان تشوف بعينك الخط وهو بيتحرك خطوة بخطوة:',
          'أول ما بتنزله `-b` بيعدي بالأصل، تاني خطوة بتلفه `-θ` فينام على محور `x`، تالت خطوة الشكل يتعكس فوق وتحت محور `x`، وبعدين نرجّع الخط والشكل المعكوس لمكانه الأصلي!'
        ],
        points: [
          {
            term: 'Visual Sandwich Symmetry',
            desc: 'لاحظ إن الخطوتين 4 و 5 هما المعكوس بالظبط للخطوتين 2 و 1 بترتيب عكسي: `(R(-θ)·T(0,-b))^-1 = T(0,b)·R(θ)`.'
          }
        ],
        notebook: {
          title: 'Visualizing the 5-Step Reflection:',
          lines: [
            {
              en: 'Steps 1-2 bring mirror line onto the x-axis.',
              ar: 'الخطوتان 1 و 2 تنقلان خط المرآة لينطبق على محور x.'
            },
            {
              en: 'Steps 4-5 are exact inverses that restore everything.',
              ar: 'الخطوتان 4 و 5 تعكسان التحضير وتعيدان الخط لمكانه.'
            }
          ]
        }
      },
      {
        num: 23,
        title: 'المعادلة الرمزية للمصفوفة المركبة: A\' = T(0,b) · R(θ) · Ref_x · R(-θ) · T(0,-b) · A',
        enTitle: 'Composite Matrix Formula for y = ax + b',
        explanation: [
          'ده شرح سلايد 23: هنا بنركّب الـ 5 خطوات في معادلة مصفوفات واحدة من اليمين لليسار!',
          'تبدأ النقطة `A` على أقصى اليمين وتدخل أولاً على `T(0, -b)` ← `A1`، ثم `R(-θ)` ← `A2`، ثم `Ref_x` ← `A3`، ثم `R(θ)` ← `A4`، وأخيراً `T(0, b)` ← `A5 = A\'`.',
          'إذن المعادلة النهائية الصحيحة 100% هي: **`A\' = T(0, b) · R(θ) · Ref_x · R(-θ) · T(0, -b) · A`**!'
        ],
        points: [
          {
            term: 'A\' = T(0, b) · R(θ) · Ref_x · R(-θ) · T(0, -b) · A',
            desc: 'خد بالك: الخطوة رقم 1 (`T(0, -b)`) مكتوبة على **أقصى اليمين** جنب `A`، والخطوة رقم 5 (`T(0, b)`) على **أقصى الشمال**!'
          }
        ],
        notebook: {
          title: 'Composite Equation for y = ax + b:',
          lines: [
            {
              en: 'A\' = T(0, b) · R(θ) · Ref_x · R(-θ) · T(0, -b) · A.',
              ar: 'المعادلة المركبة من اليمين لليسار تبدأ بـ T(0, -b).'
            },
            {
              en: 'Always verify T(0, -b) is rightmost and T(0, +b) leftmost.',
              ar: 'تأكد دائماً أن -b على اليمين و +b على اليسار.'
            }
          ]
        }
      },
      {
        num: 24,
        title: 'تعويض المصفوفات الخمس (انتبه: تصحيح خطأ مطبعي خطير في T(0, -b)!)',
        enTitle: 'Substituting the 5 Matrices — Critical Slide Typo Alert!',
        explanation: [
          'ده شرح سلايد 24: بص كويس جداً على السلايد دي! المعادلة الحمرا اللي فوق مكتوبة صح 100%: `A\' = T(0, b) R(θ) Ref(x) R(-θ) T(0, -b) A`.',
          'لكن في التعويض تحت، آخر مصفوفة على اليمين (`T(0, -b)`) اتطبعت بالغلط فيها **`+b`** بدل **`-b`** (اتنسيت إشارة السالب)!',
          'الغلطة دي كمّلت مع سلايدات 25 و 26 و 27 — فخلي بالك أوعى تنسخها في الامتحان! المصفوفة اليمين لازم يكون فيها **`-b`** في الصف التاني العمود التالت!'
        ],
        points: [
          {
            term: 'Slide 24–27 Critical Typo Alert',
            desc: [
              'الخطأ في السلايد: كتبت `T(0, -b)` على شكل `[[1,0,0],[0,1,b],[0,0,1]]` (موجب `b` بالغلط).',
              'التصحيح الأكيد: لازم تكون `[[1, 0, 0], [0, 1, -b], [0, 0, 1]]` (سالب `-b`).'
            ]
          }
        ],
        notebook: {
          title: '5 Matrices Substitution & Slide 24 Typo:',
          lines: [
            {
              en: 'Rightmost matrix T(0, -b) MUST have -b at row 2 col 3.',
              ar: 'المصفوفة اليمنى T(0,-b) يجب أن تحتوي -b (وليس +b).'
            },
            {
              en: 'Slides 24–27 dropped the minus sign by mistake.',
              ar: 'تنبيه هام: سلايدات 24–27 نسيت إشارة السالب مطبعياً.'
            }
          ]
        },
        depth: {
          title: 'إثبات بالارقام ليه السالب `-b` ضروري 100% (مثال فاينل 2026: y = x + 1)!',
          paragraphs: [
            'خد النقطة `A(1, 1)` واعكسها حول `y = x + 1` (`θ = 45°`, `b = 1`). النقطة `(1, 1)` تقع تحت الخط، ولما نعكسها لازم تطلع فوق الخط عند **`A\'(0, 2)`** (المنتصف `(0.5, 1.5)` بيحقق `1.5 = 0.5 + 1`).',
            'بالمصفوفة الصح (فيها `-b`): `x\' = y - b = 1 - 1 = 0` و `y\' = x + b = 1 + 1 = 2` ← تطلع `(0, 2)` صح 100%! أما لو استخدمت غلطة سلايد 27 (`+b`) هتطلع `(2, 2)` وده غلط تماماً!'
          ]
        }
      },
      {
        num: 25,
        title: 'خطوة الضرب الأولى: T(0, b) × R(θ)',
        enTitle: 'Multiplication Step 1: T(0, b) × R(θ)',
        explanation: [
          'ده شرح سلايد 25: هنا بدأنا نضرب المصفوفات من الشمال لليمين (لأن ضرب المصفوفات تجميعي `Associative`، فالمهم نحافظ على الترتيب فقط).',
          'لما نضرب `T(0, b) × R(θ)` بيطلع ناتج جميل وسهل جداً: نفس مصفوفة `R(θ)` بس الصف التاني العمود التالت بقى `b`! (وطبعاً بنفتكر إن المصفوفة الأخيرة على اليمين لازم تفضل `-b`).'
        ],
        points: [
          {
            term: 'T(0, b) · R(θ) = [[cos θ, -sin θ, 0], [sin θ, cos θ, b], [0, 0, 1]]',
            desc: 'الإزاحة على اليسار بتحط `b` مباشرة في الصف التاني العمود التالت من غير ما تغيّر عناصر `cos` و `sin`.'
          }
        ],
        notebook: {
          title: 'Step 1 Product — T(0, b) · R(θ):',
          lines: [
            {
              en: 'T(0,b)·R(θ) = [[cos θ, -sin θ, 0], [sin θ, cos θ, b], [0,0,1]].',
              ar: 'دمج أول مصفوفتين يضع b في العمود الثالث صف 2.'
            },
            {
              en: 'Remember to keep -b in the rightmost T(0, -b) matrix.',
              ar: 'حافظ دائماً على -b في المصفوفة الأخيرة يميناً.'
            }
          ]
        }
      },
      {
        num: 26,
        title: 'خطوة الضرب الثانية: ضرب الناتج في Ref_x',
        enTitle: 'Multiplication Step 2: Multiplying by Ref_x',
        explanation: [
          'ده شرح سلايد 26: دلوقتي نضرب الناتج اللي فات في `Ref_x = [[1,0,0],[0,-1,0],[0,0,1]]`.',
          'مصفوفة `Ref_x` لما تتضرب من اليمين كل اللي بتعمله إنها بتعكس إشارة **العمود التاني فقط**! فـ `-sin θ` فوق تبقى `+sin θ`، و `+cos θ` تحت تبقى `-cos θ`!'
        ],
        points: [
          {
            term: 'Result × Ref_x = [[cos θ, sin θ, 0], [sin θ, -cos θ, b], [0, 0, 1]]',
            desc: 'ضرب أي مصفوفة من اليمين في `Ref_x` يضرب عمودها الثاني في `-1` ويترك العمودين الأول والثالث كما هما.'
          }
        ],
        notebook: {
          title: 'Step 2 Product — Multiplying by Ref_x:',
          lines: [
            {
              en: 'Multiplying on right by Ref_x flips column 2 signs only.',
              ar: 'الضرب في Ref_x من اليمين يعكس إشارة العمود الثاني فقط.'
            },
            {
              en: 'Result: [[cos θ, sin θ, 0], [sin θ, -cos θ, b], [0, 0, 1]].',
              ar: 'تصبح +sin θ فوق و -cos θ تحت مع بقاء b ثابتة.'
            }
          ]
        }
      },
      {
        num: 27,
        title: 'المصفوفة المركبة النهائية للانعكاس حول y = ax + b (النسخة الصحيحة المصحّحة!)',
        enTitle: 'Final Composite Matrix for y = ax + b (Corrected!)',
        explanation: [
          'ده شرح سلايد 27: أولاً نضرب في `R(-θ)` فيطلع الجزء الأيسر العلوي `2×2` هو `[[cos²θ - sin²θ, 2 sin θ cos θ], [2 sin θ cos θ, sin²θ - cos²θ]]` (أي `[[cos 2θ, sin 2θ], [sin 2θ, -cos 2θ]]`) والعمود التالت `[0, b, 1]^T` — وده صح 100%!',
          'الخطوة الأخيرة: نضرب في **`T(0, -b)`** (خلي بالك: **`-b`** مش `+b` زي غلطة السلايد!).',
          'فيطلع العمود التالت الصحيح 100% هو: الصف 1 = **`-2b sin θ cos θ`** (`-b sin 2θ`)، والصف 2 = **`-b(sin²θ - cos²θ) + b = 2b cos²θ`** (`b(1 + cos 2θ)`)!'
        ],
        points: [
          {
            term: 'CORRECT Final Reflection Matrix about y = ax + b',
            desc: [
              'الصف 1: `[ cos 2θ,  sin 2θ,  -b sin 2θ ]`  (أي `[cos²θ - sin²θ, 2 sin θ cos θ, -2b sin θ cos θ]`).',
              'الصف 2: `[ sin 2θ, -cos 2θ,  b(1 + cos 2θ) ]`  (أي `[2 sin θ cos θ, sin²θ - cos²θ, 2b cos²θ]`).',
              'الصف 3: `[   0   ,     0  ,       1       ]`.'
            ]
          },
          {
            term: 'Special Check: y = x + b (θ = 45°)',
            desc: 'عند `θ = 45°`: `cos 2θ = 0, sin 2θ = 1` ← المصفوفة تصفى على `[[0, 1, -b], [1, 0, b], [0, 0, 1]]` يعني `x\' = y - b` و `y\' = x + b`! (تطبق مباشرة على فاينل 2026 `y = x + 1`!)'
          }
        ],
        notebook: {
          title: 'Corrected Final Matrix for y = ax + b:',
          lines: [
            {
              en: 'Row 1: [cos 2θ, sin 2θ, -b sin 2θ] (note the MINUS sign!).',
              ar: 'الصف 1: [cos 2θ, sin 2θ, -b sin 2θ] (انتبه للسالب!).'
            },
            {
              en: 'Row 2: [sin 2θ, -cos 2θ, b(1 + cos 2θ)].',
              ar: 'الصف 2: [sin 2θ, -cos 2θ, b(1 + cos 2θ)].'
            },
            {
              en: 'For y = x + b (45°): x\' = y - b and y\' = x + b.',
              ar: 'للخط y = x + b بزاوية 45°: x\' = y - b و y\' = x + b.'
            }
          ]
        },
        examSpot: {
          tag: 'Final 2026 Q4.3 Verification',
          items: [
            {
              en: 'For y = x + 1: M = [[0, 1, -1], [1, 0, 1], [0, 0, 1]] -> A(1,1)->(0,2), B(3,1)->(0,4), C(2,4)->(3,3).',
              ar: 'دي الإجابة النموذجية الكاملة لسؤال فاينل 2026 رقم 4.3 (7 درجات)!'
            }
          ]
        },
        quiz: {
          question: 'Reflecting the point A(1, 1) about the line y = x + 1 produces what new coordinates? (Final 2026 Q4.3)',
          options: ['(0, 2)', '(2, 2)', '(2, 0)', '(-1, 1)'],
          correct: 0,
          why: 'للخط y = x + 1 (أي b = 1 و θ = 45°): x\' = y - 1 = 0 و y\' = x + 1 = 2، إذن A\'(0, 2). وبالتحقق: المنتصف (0.5, 1.5) يقع تماماً على y = x + 1!'
        }
      },
      {
        num: 28,
        title: 'تمرين المحاضرة التطبيقي: عكس المضلع حول الخط العام y = 2x + 1.5 (بالحل الكامل)',
        enTitle: 'Exercise (1): Reflect Polygon About y = 2x + 1.5',
        explanation: [
          'ده شرح سلايد 28 (الأخيرة في المحاضرة الثامنة): تمرين شامل مطلوب فيه عكس نفس المضلع ذي الـ 5 رؤوس `V1(5,1), V2(7,2), V3(7,3), V4(6,3), V5(5,4)` حول الخط العام **`y = 2x + 1.5`**!',
          'من المعادلة: الميل `a = 2` والمقطع الصادي `b = 1.5`. بحيلة المثلث القائم: `1 + a² = 5`، إذن `cos 2θ = (1 - a²)/(1 + a²) = -3/5 = -0.6` و `sin 2θ = 2a/(1 + a²) = 4/5 = 0.8`!',
          'ونعوض في العمود الثالث الصح: `-b sin 2θ = -1.5 × 0.8 = -1.2`، و `b(1 + cos 2θ) = 1.5 × 0.4 = +0.6`! فتطلع المصفوفة النهائية أرقام عشرية نظيفة جداً: **`[[-0.6, 0.8, -1.2], [0.8, 0.6, 0.6], [0, 0, 1]]`**!'
        ],
        points: [
          {
            term: 'Exact Composite Matrix for y = 2x + 1.5',
            desc: [
              '`x\' = -0.6x + 0.8y - 1.2`.',
              '`y\' =  0.8x + 0.6y + 0.6`.'
            ]
          },
          {
            term: 'All 5 Verified Reflected Vertices',
            desc: [
              '`V1(5, 1)` → `V1\'(-3.4, 5.2)`.',
              '`V2(7, 2)` → `V2\'(-3.8, 7.4)`.',
              '`V3(7, 3)` → `V3\'(-3, 8)`.',
              '`V4(6, 3)` → `V4\'(-2.4, 7.2)`.',
              '`V5(5, 4)` → `V5\'(-1, 7)`.'
            ]
          }
        ],
        notebook: {
          title: 'Solved Exercise — y = 2x + 1.5:',
          lines: [
            {
              en: 'Slope a = 2, b = 1.5 -> cos 2θ = -0.6, sin 2θ = 0.8.',
              ar: 'الميل 2 و b = 1.5 تعطي cos 2θ = -0.6 و sin 2θ = 0.8.'
            },
            {
              en: 'M = [[-0.6, 0.8, -1.2], [0.8, 0.6, 0.6], [0, 0, 1]].',
              ar: 'المصفوفة النهائية الدقيقة بأرقام عشرية منتهية.'
            },
            {
              en: 'V1\'(-3.4,5.2), V3\'(-3,8), V5\'(-1,7) — all verified.',
              ar: 'كل النقاط الخمسة تحقق شرط المنتصف على الخط تماماً.'
            }
          ]
        },
        depth: {
          title: 'التحقق الهندسي السريع من صحة النقاط الخمسة في تمرين سلايد 28',
          paragraphs: [
            'نجرّب الرأس `V3(7, 3)` وصورته `V3\'(-3, 8)`: نقطة المنتصف هي `((7 - 3)/2, (3 + 8)/2) = (2, 5.5)`. عوض في معادلة الخط `y = 2x + 1.5`: `2(2) + 1.5 = 5.5` — انطباق تام 100%!',
            'وكمان الرأس `V5(5, 4)` وصورته `V5\'(-1, 7)`: المنتصف `(2, 5.5)` أيضاً (لاحظ إن `V3` و `V5` متماثلان) وميل القطعة `(7-4)/(-1-5) = -0.5` وهو العمودي على الميل `+2` بالظبط! وتقدر تجرب المسألة دي وتشوف رسمتها حية في «دليل حل مسائل التحويلات 2D»!'
          ]
        }
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
