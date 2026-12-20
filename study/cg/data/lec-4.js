/* Lecture 4 (Chapter 3 · Part 2): Output Primitives #2 — Circle-Generating / Midpoint Circle Algorithm (27 Slides) */
(function (root) {
  'use strict';

  root.CG_SLIDE_LESSONS = root.CG_SLIDE_LESSONS || {};

  root.CG_SLIDE_LESSONS['4'] = {
    id: '4',
    courseId: 'computer-graphics',
    badgeCode: 'CS222 · CH3 #2',
    kicker: 'الفصل الثالث · الجزء الثاني — رسم الدائرة (Circle)',
    title: 'خوارزميات رسم الدائرة (Midpoint / Bresenham Circle Algorithm)',
    subtitle: 'شرح تفصيلي لـ 27 سلايد: معادلات الدائرة، التماثل الثماني (8-Way Symmetry)، خطوات خوارزمية Midpoint Circle، وتتبع المثال الرقمي (r = 10) اللي جه في ميدتيرم 2025.',
    sourceFile: 'CG_04_Output_Primitives_Circle.pdf',
    pdfPath: 'materials/cg/CG_04_Output_Primitives_Circle.pdf',
    slideBasePath: 'materials/slides/cg-lec4',
    masteryUrl: 'circle-mastery.html',
    masteryLabel: 'دليل حل مسائل Midpoint Circle',
    sections: [
      { id: 'circle-eq', title: 'تعريف الدائرة ومعادلاتها (الديكارتية والقطبية)', from: 1, to: 9 },
      { id: 'symmetry8', title: 'التماثل الثماني (8-Way Octant Symmetry)', from: 10, to: 15 },
      { id: 'circle-algo', title: 'خطوات خوارزمية Midpoint / Bresenham Circle', from: 16, to: 23 },
      { id: 'circle-example', title: 'المثال المحلول خطوة بخطوة (r = 10 — ميدتيرم 2025!)', from: 24, to: 27 }
    ],
    slides: [
      {
        num: 1,
        title: 'غلاف المحاضرة الرابعة — الفصل الثالث (الجزء 2: الدائرة)',
        enTitle: 'Chapter 3: Output Primitives #2',
        explanation: [
          'ده شرح سلايد 1: الجزء الثاني من شابتر 3 (`Output Primitives`) — بعد ما اتعلّمنا إزاي نرسم الخط المستقيم بـ `DDA` و `Bresenham`، دلوقتي هننقل لرسم **الدائرة** (`Circle-Generating Algorithms`) على شاشة الـ Raster.',
          'المحاضرة دي واحدة من أهم محاضرات المنهج كله؛ لأنها جت عليها أسئلة اختياري كتير في **ميدتيرم 2025** (المعادلة الديكارتية، الـ `8-Symmetry`، وتوفير 8 أضعاف الحسابات)، وكمان المسألة المقالية الرئيسية (`r = 10`) جت بالنص الحرفي من السلايدات!'
        ],
        points: [
          {
            term: 'Chapter_3 — Output Primitives #2',
            desc: 'الجزء الثاني من وحدة عناصر الرسم الأساسية، ومخصّص بالكامل لخوارزميات توليد الدائرة على شبكة البكسلات.'
          },
          {
            term: 'Lecture Roadmap: Equations → 8-Way Symmetry → Midpoint Algorithm → r = 10 Trace',
            desc: [
              '1) معادلات الدائرة الديكارتية والقطبية وليه الطرق المباشرة بطيئة أو مش متساوية المسافات.',
              '2) التماثل الثماني (`8-Way Octant Symmetry`) اللي بيقلّل الحسابات بمقدار 8 أضعاف.',
              '3) خوارزمية `Midpoint / Bresenham Circle` بالأعداد الصحيحة فقط + تتبّع مثال `r = 10`.'
            ]
          }
        ],
        notebook: {
          title: 'Lecture 4 Roadmap:',
          lines: [
            {
              en: 'Circle equations: Cartesian and Polar forms.',
              ar: 'معادلات الدائرة: الديكارتية والقطبية وعيوبهما.'
            },
            {
              en: '8-Way Octant Symmetry cuts work by 8x.',
              ar: 'التماثل الثماني يقلل الحسابات 8 أضعاف.'
            },
            {
              en: 'Midpoint Circle Algorithm + r = 10 trace.',
              ar: 'خوارزمية Midpoint Circle ومثال r = 10.'
            }
          ]
        }
      },
      {
        num: 2,
        title: 'عنوان الموضوع: خوارزمية توليد الدائرة',
        enTitle: 'Circle-Generating Algorithm',
        explanation: [
          'ده شرح سلايد 2: سلايد عنوان بتفتح موضوع **خوارزميات توليد الدائرة** (`Circle-Generating Algorithm`) على شاشات الـ Raster.',
          'السؤال الأساسي اللي المحاضرة كلها بتجاوب عليه هو: إزاي نختار أقرب بكسلات صحيحة (`integer pixels`) لمحيط الدائرة بسرعة عالية، ومسافات متساوية، ومن غير جذور تربيعية (`sqrt`) ولا دوال مثلثية (`sin / cos`)؟'
        ],
        points: [
          {
            term: 'Circle-Generating Algorithm',
            desc: 'الهدف الأساسي: رسم محيط دائرة ناعم ومتصل (`continuous`) بأقل عمليات حسابية ممكنة (جمع وطرح أعداد صحيحة فقط).'
          }
        ],
        notebook: {
          title: 'Circle Algorithm Goals:',
          lines: [
            {
              en: 'Produce smooth, evenly spaced raster circle pixels.',
              ar: 'رسم دائرة ناعمة بمسافات بكسلات متساوية.'
            },
            {
              en: 'Use only fast integer additions and subtractions.',
              ar: 'استخدام جمع وطرح الأعداد الصحيحة فقط.'
            },
            {
              en: 'Avoid square roots and sin/cos trigonometric calls.',
              ar: 'تجنب الجذر التربيعي ودوال sin و cos.'
            }
          ]
        }
      },
      {
        num: 3,
        title: 'تعريف الدائرة الهندسي وأهميتها في الرسوميات',
        enTitle: 'Definition of a Circle',
        explanation: [
          'ده شرح سلايد 3: الدائرة هي أبسط وأشهر المنحنيات اللي بنرسمها في الـ `Computer Graphics` بعد الخط المستقيم.',
          'هندسياً، الدائرة هي مجموعة كل النقط `(x, y)` اللي بتبعد مسافة ثابتة اسمها نصف القطر `r` (`radius`) عن نقطة مركزية ثابتة اسمها المركز `(xc, yc)` (`center position`).'
        ],
        points: [
          {
            term: 'A circle is defined as the set of points at a given distance r from a center position (xc, yc).',
            desc: 'التعريف الهندسي الرسمي: أي نقطة على محيط الدائرة تبعد نفس المسافة الثابتة `r` عن المركز `(xc, yc)`.'
          }
        ],
        notebook: {
          title: 'Circle Definition:',
          lines: [
            {
              en: 'Set of points at distance r from center (xc, yc).',
              ar: 'مجموعة النقط ببعد ثابت r عن المركز (xc, yc).'
            },
            {
              en: 'Defined completely by center (xc, yc) and radius r.',
              ar: 'تتحدد الدائرة بالمركز (xc, yc) ونصف القطر r.'
            }
          ]
        }
      },
      {
        num: 4,
        title: 'معادلة الدائرة الديكارتية (فيثاغورس) — سؤال ميدتيرم 2025!',
        enTitle: 'Cartesian Circle Equation (Pythagorean Theorem)',
        explanation: [
          'ده شرح سلايد 4: لما نترجم تعريف "المسافة بين `(x, y)` والمركز `(xc, yc)` تساوي `r`" باستخدام **نظرية فيثاغورس** في الإحداثيات الديكارتية، بنحصل على المعادلة الديكارتية الشهيرة للدايرة: `(x - xc)² + (y - yc)² = r²`.',
          'السؤال ده جه بالنص في **ميدتيرم 2025 (سؤال 13)**، والخدعة المشهورة فيه إنهم يشيلوا التربيع من فوق الـ `r` أو من فوق الأقواس عشان يلخبطوك!'
        ],
        points: [
          {
            term: '(x - xc)² + (y - yc)² = r²',
            desc: 'المعادلة الديكارتية للدايرة اللي مركزها `(xc, yc)` ونصف قطرها `r` — انتبه إن التربيع موجود على **التلات حدود** (`(x - xc)²` و `(y - yc)²` و `r²`).'
          }
        ],
        notebook: {
          title: 'Cartesian Circle Equation (Midterm 2025):',
          lines: [
            {
              en: 'Cartesian equation: (x - xc)² + (y - yc)² = r².',
              ar: 'المعادلة الديكارتية: التربيع على الثلاثة حدود.'
            },
            {
              en: 'Derived directly from the Pythagorean theorem.',
              ar: 'مشتقة مباشرة من نظرية فيثاغورس للمسافة.'
            },
            {
              en: 'At origin (0, 0): x² + y² = r².',
              ar: 'عند نقطة الأصل تتبسط إلى x² + y² = r².'
            }
          ]
        },
        depth: {
          title: 'لماذا نربّع الطرفين؟ (من مسافة فيثاغورس إلى المعادلة القياسية)',
          paragraphs: [
            'المسافة الإقليدية (`Euclidean distance`) بين أي نقطة `(x, y)` والمركز `(xc, yc)` هي `d = √((x - xc)² + (y - yc)²)`. ولأن النقطة على الدائرة، لازم يكون `d = r`.',
            'بمجرد ما نربّع الطرفين عشان نتخلّص من الجذر التربيعي، بنوصل للمعادلة القياسية `(x - xc)² + (y - yc)² = r²`.',
            'الميزة الجبارة للصيغة المربّعة دي إنها بتسمحلنا لاحقاً في خوارزمية `Midpoint Circle` نعرّف الدالة `f(x, y) = (x - xc)² + (y - yc)² - r²` ونختبر موقع أي نقطة (جوه ولا برّه الدائرة) من غير أي جذور تربيعية!'
          ],
          formula: 'd = sqrt((x - xc)² + (y - yc)²) = r   ==>   (x - xc)² + (y - yc)² = r²'
        },
        examSpot: {
          tag: 'Midterm 2025 Q13',
          items: [
            {
              en: 'Which is the correct circle equation? → (x - xc)² + (y - yc)² = r².',
              ar: 'اوعى تنسى التربيع فوق الـ `r`!'
            }
          ]
        },
        quiz: {
          source: 'Midterm 2025 · Q13',
          question: 'Which is the correct Cartesian equation of a circle with center (xc, yc) and radius r?',
          options: [
            '(x - xc) + (y - yc) = r²',
            '(x - xc)² + (y - yc)² = r²',
            '(x - xc)² + (y - yc)² = r',
            'None of these'
          ],
          correct: 1,
          explanation: 'المعادلة الصحيحة بنظرية فيثاغورس هي `(x - xc)² + (y - yc)² = r²` (التربيع على التلات أطراف).'
        }
      },
      {
        num: 5,
        title: 'رسمة الدائرة بالمركز (xc, yc) ونصف القطر r',
        enTitle: 'Circle Diagram — Center (xc, yc) and Radius r',
        explanation: [
          'ده شرح سلايد 5: رسمة هندسية توضيحية بتوريك الدائرة في الربع الأول على محوري `X` و `Y` بمركز عام `(xc, yc)` ونصف قطر `r` واصل من المركز لأي نقطة `(x, y)` على المحيط.',
          'الهدف من الرسمة إنك تستوعب إن الدائرة ممكن تبقى في أي مكان على الشاشة (مش شرط عند الأصل)، لكن حدودها الأفقية دايماً بتكون من `xc - r` لحد `xc + r`، وحدودها الرأسية من `yc - r` لحد `yc + r`.'
        ],
        points: [
          {
            term: 'Center (xc, yc) & Radius r',
            desc: 'المركز `(xc, yc)` يحدد موقع الدائرة على الشاشة، ونصف القطر `r` يحدد حجمها.'
          },
          {
            term: 'Horizontal span: [xc - r, xc + r] and Vertical span: [yc - r, yc + r]',
            desc: 'أقصى نقطة شمال هي `(xc - r, yc)`، وأقصى نقطة يمين هي `(xc + r, yc)`، وأعلى نقطة هي `(xc, yc + r)`، وأوطى نقطة هي `(xc, yc - r)`.'
          }
        ],
        notebook: {
          title: 'Circle Bounding Coordinates:',
          lines: [
            {
              en: 'Horizontal span runs from (xc - r) to (xc + r).',
              ar: 'المدى الأفقي يمتد من (xc-r) إلى (xc+r).'
            },
            {
              en: 'Vertical span runs from (yc - r) to (yc + r).',
              ar: 'المدى الرأسي يمتد من (yc-r) إلى (yc+r).'
            }
          ]
        }
      },
      {
        num: 6,
        title: 'الطريقة المباشرة (المعادلة 1): حل المعادلة بالنسبة لـ y بالجذر التربيعي',
        enTitle: 'Direct Cartesian Method — Equation (1)',
        explanation: [
          'ده شرح سلايد 6: أول فكرة بديهية تيجي في بال أي مبرمج عشان يرسم الدائرة هي إنه يحل المعادلة الديكارتية بالنسبة لـ `y` مباشرة!',
          'بنمشي على محور `x` خطوة بـ `1` (unit steps) من أقصى اليسار `xc - r` لحد أقصى اليمين `xc + r`، وعند كل قيمة `x` بنعوّض في المعادلة (1): `y = yc ± √(r² - (xc - x)²)` فبتطلعلنا نقطتين (واحدة فوق المركز وواحدة تحته).'
        ],
        points: [
          {
            term: 'Step along x from xc - r to xc + r:  y = yc ± sqrt(r² - (xc - x)²)   (1)',
            desc: 'معادلة (1): عند كل خطوة `x` بنحسب جذر تربيعي واحد ونطلع نقطتين متناظرتين رأسياً: `(x, yc + dy)` فوق و `(x, yc - dy)` تحت.'
          }
        ],
        notebook: {
          title: 'Direct Cartesian Method (Eq. 1):',
          lines: [
            {
              en: 'Step x by 1 from (xc - r) to (xc + r).',
              ar: 'نحرك x خطوة بـ 1 من (xc-r) إلى (xc+r).'
            },
            {
              en: 'y = yc ± sqrt(r² - (xc - x)²) gives 2 pixels.',
              ar: 'نحسب y بالجذر التربيعي لنحصل على بكسلين متناظرين.'
            }
          ]
        }
      },
      {
        num: 7,
        title: 'عيوب الطريقة المباشرة (ليه مش بنستخدم الجذر التربيعي؟)',
        enTitle: 'Drawbacks of the Direct Cartesian Method',
        explanation: [
          'ده شرح سلايد 7: مع إن المعادلة (1) شكلها بسيط رياضياً، لكنها **طريقة سيئة جداً** في رسم الدائرة على الشاشة لسببين جوهريين بيتكرروا في الأسئلة النظرية:',
          '1) **ثِقل الحسابات:** في كل خطوة بتحتاج عمليات ضرب/تربيع وجذر تربيعي (`square root`) بالأعداد العشرية، وده بطيء جداً على المعالج.',
          '2) **عدم تساوي المسافات بين البكسلات (`Non-uniform pixel spacing`):** البكسلات بتبقى مزنوقة جنب بعض فوق وتحت (عند `y = ±r` لما الميل قريب من `0`)، لكن على الجنبين (عند `y = 0` لما الميل حاد جداً) بتظهر **فراغات كبيرة** بين البكسلات!'
        ],
        points: [
          {
            term: 'Problem 1: Considerable computation at each step (squares & square roots).',
            desc: 'العيب الأول: عمليات حسابية مكلفة في كل بكسل (تربيع + طرح + جذر تربيعي عشري + تقريب).'
          },
          {
            term: 'Problem 2: Spacing between plotted pixels is NOT uniform (gaps near steep edges).',
            desc: 'العيب الثاني: المسافة بين البكسلات غير متساوية؛ لما الميل الحاد يزيد عن `1` (قرب `x = ±r`)، خطوة واحدة في `x` بتعمل قفزة ضخمة في `y` فتظهر فراغات واضحة.'
          }
        ],
        notebook: {
          title: 'Drawbacks of Direct Cartesian Method:',
          lines: [
            {
              en: 'Slow due to squaring and square-root calculations.',
              ar: 'بطيئة جداً بسبب التربيع والجذور التربيعية العشرية.'
            },
            {
              en: 'Non-uniform pixel spacing leaves gaps on steep sides.',
              ar: 'المسافات غير متساوية فتظهر فراغات على الجوانب.'
            }
          ]
        },
        depth: {
          title: 'الإثبات الرقمي لفجوات الطريقة المباشرة عند الميل الحاد (r = 10)',
          paragraphs: [
            'ميل المماس للدائرة `x² + y² = r²` هو `dy/dx = -x / y`. طول ما إحنا فوق خط الـ `45°` (`x < y`) بيكون مقدار الميل أقل من `1`، فكل خطوة `Δx = 1` بتغيّر `y` بأقل من `1` بكسل فتطلع البكسلات متلاصقة.',
            'بمجرد ما نعدّي خط الـ `45°` (`x > y`)، مقدار الميل بيبقى أكبر من `1` ويبدأ يكبر بسرعة جداً لحد ما يوصل لـ `∞` عند `(r, 0)`.',
            'شوف الأرقام الحقيقية لـ `r = 10`: عند `x = 8` تكون `y = 6`؛ عند `x = 9` تكون `y = √19 ≈ 4.36` (قفزة `1.64` بكسل)؛ وعند `x = 10` تكون `y = 0` (قفزة `4.36` بكسل)! يعني البكسلات `(10, 1)` و `(10, 2)` و `(10, 3)` و `(10, 4)` مش هتترسم أصلاً!'
          ],
          formula: 'dy/dx = -x/y   |   At r=10: x=0→1 gives Δy=0.05,  but x=9→10 gives Δy=4.36 (GAP!)'
        }
      },
      {
        num: 8,
        title: 'الطريقة الثانية: المعادلات القطبية (Polar Coordinates) — Equation (2)',
        enTitle: 'Parametric Polar Form — Equation (2)',
        explanation: [
          'ده شرح سلايد 8: عشان نحل مشكلة المسافات غير المتساوية (`Non-uniform spacing`) اللي ظهرت في الطريقة الديكارتية، بنعبّر عن الدائرة بالإحداثيات القطبية (`Polar Coordinates`) بدلالة نصف القطر `r` والزاوية `θ`.',
          'في المعادلة (2): بنحسب `x = xc + r · cos(θ)` و `y = yc + r · sin(θ)`. كده لما نغيّر الزاوية `θ` بخطوات متساوية، النقط بتتوزّع بانتظام تام حوالين المحيط كله من غير أي فراغات عند الجوانب!'
        ],
        points: [
          {
            term: 'x = xc + r · cos(θ)   (2)',
            desc: 'الإحداثي الأفقي `x` في الصورة القطبية: يساوي مركز `x` زائد `r · cos(θ)`.'
          },
          {
            term: 'y = yc + r · sin(θ)   (2)',
            desc: 'الإحداثي الرأسي `y` في الصورة القطبية: يساوي مركز `y` زائد `r · sin(θ)`.'
          }
        ],
        notebook: {
          title: 'Parametric Polar Equations (Eq. 2):',
          lines: [
            {
              en: 'Polar x-coordinate: x = xc + r · cos(θ).',
              ar: 'الإحداثي الأفقي القطبي هو x = xc + r·cos(θ).'
            },
            {
              en: 'Polar y-coordinate: y = yc + r · sin(θ).',
              ar: 'الإحداثي الرأسي القطبي هو y = yc + r·sin(θ).'
            },
            {
              en: 'Gives uniform spacing, but sin/cos calls stay slow.',
              ar: 'مسافات منتظمة لكنها بطيئة بسبب sin و cos.'
            }
          ]
        },
        depth: {
          title: 'المفاضلة في الإحداثيات القطبية: انتظام مثالي مقابل تكلفة sin و cos',
          paragraphs: [
            'ميزة الإحداثيات القطبية إنها تتحرك على طول قوس الدائرة نفسه وليس على طول محور `x`؛ وبالتالي كل زيادة ثابتة `Δθ` في الزاوية تقطع نفس طول القوس بالظبط مهما كان مكانك (فوق أو على الجنب أو عند `45°`).',
            'لكن المشكلة العملية إن حساب `cos(θ)` و `sin(θ)` في كل بكسل بيستهلك دورات معالج كتير (عمليات `floating-point` متكررة)، وده بيخليها غير مناسبة للرسم السريع (`real-time rasterization`) مقارنة بخوارزمية `Midpoint Circle` اللي بتستخدم جمع وطرح أعداد صحيحة فقط.'
          ],
          formula: 'x = xc + r·cos(θ),   y = yc + r·sin(θ),   θ ∈ [0, 2π)'
        }
      },
      {
        num: 9,
        title: 'خطوة الزاوية θ = 1 / r في الطريقة القطبية',
        enTitle: 'Angular Step Size (1 / r)',
        explanation: [
          'ده شرح سلايد 9: لو استخدمنا خطوة زاوية ثابتة `Δθ` في المعادلات القطبية، النقط المرسومة هتطلع على مسافات متساوية تماماً على طول محيط الدائرة.',
          'طيب نختار حجم خطوة الزاوية `Δθ` بكام عشان البكسلات تبقى متلاصقة وتعمل حدود متصلة (`continuous boundary`) من غير فراغات ولا تكرار زيادة؟ بنختارها تساوي **`1 / r`** بالتقدير الدائري (`radians`)!'
        ],
        points: [
          {
            term: 'Fixed angular step size → equally spaced points along the circumference.',
            desc: 'تثبيت خطوة الزاوية بيضمن تساوي المسافات بين كل نقطتين متتاليتين على محيط الدائرة.'
          },
          {
            term: 'For a continuous boundary on a raster display, set angular step size = 1 / r.',
            desc: 'عشان نضمن حدود متصلة على شاشة الـ Raster (مسافة بكسل واحد تقريباً بين كل نقطتين)، بنخلي خطوة الزاوية `Δθ = 1 / r`.'
          }
        ],
        notebook: {
          title: 'Polar Angular Step Size:',
          lines: [
            {
              en: 'Fixed angular step Δθ spaces circle pixels equally.',
              ar: 'تثبيت خطوة الزاوية يوزع البكسلات بمسافات متساوية.'
            },
            {
              en: 'Use Δθ = 1 / r radians for continuous boundaries.',
              ar: 'لحدود متصلة نستخدم خطوة زاوية Δθ = 1/r راديان.'
            }
          ]
        },
        depth: {
          title: 'ليه بالظبط Δθ = 1 / r بالتقدير الدائري؟',
          paragraphs: [
            'من قانون طول القوس في الدائرة: `s = r · Δθ` (حيث `Δθ` بالتقدير الدائري `radians`).',
            'إحنا عايزين المسافة بين كل بكسل واللي بعده على المحيط تكون وحدة واحدة (`s = 1 pixel`) عشان الحد يبان متصل بدون فجوات. بالتعويض `1 = r · Δθ` ينتج مباشرة `Δθ = 1 / r`!',
            'وده معناه إن عدد النقط على محيط الدائرة الكامل (`2π` راديان) هيكون `2π / (1/r) = 2πr`، وهو بالظبط محيط الدائرة بوحدة البكسل!'
          ],
          formula: 'Arc length s = r · Δθ = 1 pixel   ==>   Δθ = 1 / r  radians'
        }
      },
      {
        num: 10,
        title: 'توفير الحسابات باستخدام تماثل الدائرة (الربع الأول ↔ الربع الثاني)',
        enTitle: 'Reducing Computations with Circle Symmetry',
        explanation: [
          'ده شرح سلايد 10: قبل ما نغيّر المعادلة أصلاً، فيه ذكاء هندسي ضخم نقدر نطبّقه على أي طريقة رسم دايرة وهو **التماثل (`Symmetry`)**!',
          'الدائرة شكل متماثل تماماً حول المحاور؛ فلو حسبنا قوس الدائرة في **الربع الأول (`Q1`)** فقط، نقدر نطلع **الربع الثاني (`Q2`)** فوراً بالانعكاس حول محور `y` — يعني بس نغيّر إشارة `x` من `(+x, y)` إلى `(-x, y)` من غير أي حسابات إضافية!'
        ],
        points: [
          {
            term: 'Computation can be reduced by considering the symmetry of circles.',
            desc: 'التماثل الهندسي للدائرة بيسمحلنا نحسب جزء صغير بس من المحيط ونعكسه لباقي الأجزاء.'
          },
          {
            term: 'Quadrant 1 (Q1) and Quadrant 2 (Q2) are symmetric with respect to the y-axis.',
            desc: 'الربع الثاني هو صورة مرآة للربع الأول حول محور `y`: كل نقطة `(x, y)` في `Q1` تقابلها فوراً `(-x, y)` في `Q2`.'
          }
        ],
        notebook: {
          title: 'Quadrant Symmetry (y-Axis):',
          lines: [
            {
              en: 'Geometric symmetry greatly reduces circle calculations.',
              ar: 'التماثل الهندسي يقلل حسابات رسم الدائرة بشكل كبير.'
            },
            {
              en: 'Reflect Q1 across y-axis: (x, y) gives (-x, y).',
              ar: 'الربع الثاني انعكاس الأول حول y: (-x, y).'
            }
          ]
        }
      },
      {
        num: 11,
        title: 'رسمة تماثل الدائرة حول المحاور',
        enTitle: 'Circle Axis Symmetry Diagram',
        explanation: [
          'ده شرح سلايد 11: رسمة بصرية بتورّيك إزاي المحورين الأفقي (`X`) والرأسي (`Y`) بيقسموا الدائرة إلى **أربعة أرباع متطابقة تماماً** (`4 symmetric quadrants`).',
          'بمجرد ما تعكس نقطة واحدة `(x, y)` حول محور `y` ثم حول محور `x`، بتحصل على 4 نقط متناظرة: `(x, y)` و `(-x, y)` و `(-x, -y)` و `(x, -y)` — وده اسمه `4-Way Symmetry` (وهو أقصى تماثل للـ `Ellipse`، لكن الدائرة لسه فيها خطوة أذكى!).'
        ],
        points: [
          {
            term: 'Four symmetric quadrants across the x-axis and y-axis',
            desc: 'الانعكاس حول محوري `X` و `Y` يحوّل نقطة واحدة `(x, y)` إلى 4 نقط في الأرباع الأربعة: `(±x, ±y)`.'
          }
        ],
        notebook: {
          title: '4-Way Axis Symmetry:',
          lines: [
            {
              en: 'Reflecting across x and y axes yields 4 quadrants.',
              ar: 'الانعكاس حول محوري x و y يولّد 4 أرباع.'
            },
            {
              en: 'One point (x, y) generates four points: (±x, ±y).',
              ar: 'النقطة الواحدة تعطي 4 نقط بتغيير الإشارات (±x, ±y).'
            }
          ]
        }
      },
      {
        num: 12,
        title: 'التماثل الثماني بين الثُمنين (Octant Symmetry — خط الـ 45°!)',
        enTitle: 'Symmetry Across x-Axis & Between Octants (45° Line)',
        explanation: [
          'ده شرح سلايد 12: أولاً بنجيب النص السفلي (`Q3` و `Q4`) من النص العلوي (`Q1` و `Q2`) بالانعكاس حول محور `x` (تغيير إشارة `y`).',
          'ثانياً — ودي ميزة **الدائرة** العبقرية — جوه الربع الواحد في تماثل إضافي بين الثُمنين المتجاورين (`adjacent octants`) حول **خط الـ `45°`** (`y = x`)! يعني أي نقطة `(x, y)` نبدّل إحداثياتها فتدينا `(y, x)` على الدائرة برضه، وبكده الدائرة فيها **8-Way Symmetry**!'
        ],
        points: [
          {
            term: 'Q3 & Q4 are obtained from Q1 & Q2 by symmetry about the x-axis.',
            desc: 'الربع الثالث والرابع هما انعكاس الربع الأول والثاني حول محور `x` (نغيّر إشارة `y`).'
          },
          {
            term: 'Adjacent octants within one quadrant are symmetric about the 45° line (y = x).',
            desc: 'الثُمنين جوه أي ربع متماثلان حول خط الزاوية `45°` (`y = x`) — فتبديل `x` مكان `y` يدينا النقطة المتماثلة `(y, x)` فوراً!'
          }
        ],
        notebook: {
          title: '8-Way Octant Symmetry (45° Line):',
          lines: [
            {
              en: 'Reflect Q1 and Q2 across x-axis for Q3, Q4.',
              ar: 'الربع الثالث والرابع انعكاس العلويين حول محور x.'
            },
            {
              en: 'Adjacent octants reflect across 45° line (y = x).',
              ar: 'الثُمنان المتجاوران متماثلان حول خط الزاوية 45°.'
            },
            {
              en: 'Swapping (x, y) to (y, x) gives 8-Way Symmetry.',
              ar: 'تبديل x و y يكمل التماثل الثماني للدائرة.'
            }
          ]
        },
        depth: {
          title: 'ليه الدائرة ليها 8-Way Symmetry والـ Ellipse ليه 4-Way Symmetry بس؟',
          paragraphs: [
            'في معادلة الدائرة عند الأصل `x² + y² = r²`، الجمع إبدالي ومعاملات `x²` و `y²` متساوية تماماً! فلو `(x, y)` تحقق المعادلة، إذن تبديلهم `(y, x)` يحقق `y² + x² = r²` بالظبط، وكذلك أي تغيير إشارة `(±x, ±y)` و `(±y, ±x)`.',
            'أما في القطع الناقص (`Ellipse`) معادلته `(x/rx)² + (y/ry)² = 1` حيث `rx ≠ ry`. لو بدّلت `x` مكان `y` هتطلع `(y/rx)² + (x/ry)² ≠ 1`! لذلك الـ `Ellipse` لا يملك تماثل حول خط `45°` ويقتصر على **4-Way Symmetry** فقط (حول محوري `x` و `y`).'
          ],
          formula: 'Circle: x² + y² = y² + x² = r² (8-Way)  vs  Ellipse: x²/rx² + y²/ry² ≠ y²/rx² + x²/ry² (4-Way)'
        }
      },
      {
        num: 13,
        title: 'توفير 8 أضعاف الحسابات: نحسب من x = 0 إلى x = y فقط! (ميدتيرم 2025!)',
        enTitle: 'One-Eighth Sector: Calculate ONLY from x = 0 to x = y',
        explanation: [
          'ده شرح سلايد 13: دي من أهم السلايدات في المحاضرة كلها، وجه عليها **سؤالين كاملين في ميدتيرم 2025** (سؤال 7 وسؤال 19)!',
          'بفضل الـ `8-Way Octant Symmetry`، كل نقطة واحدة `(x, y)` بنحسبها في ثُمن واحد بس (من `x = 0` لحد ما نوصل `x = y`) بنقدر نرسم بيها **8 نقط** في الـ 8 أثمان — وده بيقلّل الحسابات بمعامل **8 أضعاف** (`reduces computation by a factor of eight`)!'
        ],
        points: [
          {
            term: 'One point (x, y) maps into 7 other octants (8 points total) → reduces computation by a factor of eight.',
            desc: 'ميدتيرم 2025 (Q7 & Q19): الفائدة الرئيسية للتماثل الثماني هي تقليل الحسابات **8 أضعاف** (`factor of eight`).'
          },
          {
            term: 'Calculate pixel positions ONLY within one octant from x = 0 until x = y (stop when x >= y).',
            desc: 'نحسب البكسلات في الثُمن الأول فقط: نبدأ من `x = 0` عند القمة `(0, r)` ونقف أول ما يتحقق شرط التوقف `x ≥ y`.'
          }
        ],
        notebook: {
          title: 'Octant Symmetry Speedup (Midterm 2025):',
          lines: [
            {
              en: '8-Way Octant Symmetry reduces computation by factor of 8.',
              ar: 'التماثل الثماني يقلل الحسابات 8 أضعاف (ميدتيرم 2025).'
            },
            {
              en: 'Compute only one octant from x = 0 until x >= y.',
              ar: 'نحسب ثُمناً واحداً فقط من x=0 حتى x>=y.'
            }
          ]
        },
        examSpot: {
          tag: 'Midterm 2025 Q7 & Q19',
          items: [
            {
              en: 'Q7: In circle drawing algorithm we use ____? → 8-Symmetry.',
              ar: 'الدائرة `8-Symmetry` — والـ Ellipse `4-Symmetry`!'
            },
            {
              en: 'Q19: Main benefit of octant symmetry? → Reduces computation by a factor of eight.',
              ar: 'جه بالنص الحرفي في ميدتيرم 2025!'
            }
          ]
        },
        quiz: {
          source: 'Midterm 2025 · Q19',
          question: 'What is the main benefit of octant symmetry in the Midpoint Circle Algorithm?',
          options: [
            'Reduces computation by a factor of eight',
            'Simplifies the color model',
            'Eliminates the frame buffer',
            'Requires trigonometric functions'
          ],
          correct: 0,
          explanation: 'التماثل الثماني بيخلينا نحسب ثُمن واحد بس (`1/8`) من الدائرة ونعكسه، فبنقلل الحسابات 8 أضعاف (`factor of eight`)!'
        }
      },
      {
        num: 14,
        title: 'رسمة الـ 8 نقط المتماثلة حول الدائرة (بزاوية 45°)',
        enTitle: '8-Way Symmetry Points Diagram',
        explanation: [
          'ده شرح سلايد 14: الرسمة دي بتلخّصلك **الـ 8 نقط المتماثلة** اللي بنولدها من أي نقطة واحدة `(x, y)` محسوبة عند الأصل! احفظهم بالطريقة البسيطة دي: 4 نقط بـ `(±x, ±y)` + 4 نقط بتبديل الإحداثيات `(±y, ±x)`.',
          'ولو الدائرة مش عند الأصل ومركزها `(xc, yc)`، كل اللي بنعمله إننا نضيف `xc` للإحداثي الأول و `yc` للإحداثي الثاني في التمن نقط كلهم!'
        ],
        points: [
          {
            term: 'Origin 8 symmetric points: (x, y), (y, x), (y, -x), (x, -y), (-x, -y), (-y, -x), (-y, x), (-x, y)',
            desc: 'احفظها كجوزين: 4 نقط `(±x, ±y)` و 4 نقط بالعكس `(±y, ±x)` = 8 نقط كاملة في كل خطوة!'
          },
          {
            term: 'Shifted to center (xc, yc): (xc ± x, yc ± y) and (xc ± y, yc ± x)',
            desc: 'لو المركز عام `(xc, yc)`، بنرحّل كل نقطة من الـ 8 بإضافة `xc` للأول و `yc` للتاني.'
          }
        ],
        notebook: {
          title: 'The 8 Symmetric Circle Points:',
          lines: [
            { isGroup: true, en: '2 Groups of 4 Symmetric Points:', ar: 'مجموعتا النقاط الثمانية المتماثلة:' },
            {
              en: 'Direct-order 4 points: (x,y), (-x,y), (x,-y), (-x,-y).',
              ar: 'أربع نقط بنفس الترتيب مع كل الإشارات (±x, ±y).'
            },
            {
              en: 'Swapped 4 points: (y,x), (-y,x), (y,-x), (-y,-x).',
              ar: 'أربع نقط بتبديل الإحداثيات حول 45° (±y, ±x).'
            },
            {
              endGroup: true, en: 'Add center (xc, yc) to shift all 8 points.',
              ar: 'نضيف المركز (xc, yc) لترحيل كل النقط الثمانية.'
            }
          ]
        },
        depth: {
          title: 'الترحيل لمركز عشوائي (xc, yc) وحالات التكرار الخاصة (x = 0 و x = y)',
          paragraphs: [
            'في الكود العملي (دالة `plotCirclePoints(xc, yc, x, y)`) بنكتب 8 أوامر `setPixel` بالظبط: `(xc+x, yc+y)`, `(xc-x, yc+y)`, `(xc+x, yc-y)`, `(xc-x, yc-y)`, `(xc+y, yc+x)`, `(xc-y, yc+x)`, `(xc+y, yc-x)`, `(xc-y, yc-x)`.',
            'خد بالك من نقطتين خاصتين: عند البداية `(0, r)`، النقطة `(+0, r)` هي نفسها `(-0, r)`، فتنتج 4 نقط مميزة فقط هي الأقطاب الأربعة `(0, r), (0, -r), (r, 0), (-r, 0)`.',
            'وكذلك عند النهاية لو `x = y` (مثل `(7, 7)` في مثال `r = 10`)، تبديل `(x, y)` يدي نفس النقطة `(7, 7)`، فتنتج 4 نقط مميزة فقط على الأقطار الأربعة `(7,7), (-7,7), (7,-7), (-7,-7)`!'
          ],
          formula: 'plot(xc ± x, yc ± y)  and  plot(xc ± y, yc ± x)   -->   8 points (4 distinct if x=0 or x=y)'
        }
      },
      {
        num: 15,
        title: 'القطاع المظلّل (الثُمن الذي نحسبه من (0, r) إلى x = y)',
        enTitle: 'First Octant Sector Diagram (x = 0 to x = y)',
        explanation: [
          'ده شرح سلايد 15: الرسمة دي بتظلّل **الثُمن الوحيد** اللي خوارزمية `Midpoint Circle` بتشغّل عليه الحسابات — القطاع اللي فوق على اليمين بين محور `y` الموجب (`x = 0`, زاوية `90°`) وخط `y = x` (زاوية `45°`).',
          'ليه اخترنا الثُمن ده بالذات؟ لأننا بنبدأ فيه من نقطة صحيحة معروفة ومضمونة 100% هي `(0, r)`، وطول الثُمن ده الميل بيتراوح بين `0` و `-1`، يعني `x` دايماً بتزيد `1` في كل خطوة و `y` يا إما تثبت يا إما تنقص `1` بس!'
        ],
        points: [
          {
            term: 'Shaded octant: from top (0, r) clockwise to the 45° line (x = y)',
            desc: 'البداية دايماً من القمة `(0, r)` باتجاه عقارب الساعة لحد خط `x = y`.'
          },
          {
            term: 'Slope range in this octant: from 0 (at x = 0) to -1 (at x = y)',
            desc: 'بما إن الميل محصور بين `0` و `-1`، فالحركة دايماً خطوة ثابتة `+1` في `x`، والاختيار محصور بين بكسلين فقط لـ `y` (`y` أو `y - 1`).'
          }
        ],
        notebook: {
          title: 'First Octant Choice:',
          lines: [
            {
              en: 'Trace upper-right octant from (0, r) to x = y.',
              ar: 'نحسب الثُمن العلوي الأيمن من (0,r) حتى x=y.'
            },
            {
              en: 'Start point (0, r) is always an exact integer.',
              ar: 'نقطة البداية (0, r) دائماً بكسل صحيح تماماً.'
            },
            {
              en: 'Slope stays in [0, -1], so x steps +1 safely.',
              ar: 'الميل بين 0 و -1 فيمنع ظهور أي فراغات.'
            }
          ]
        }
      },
      {
        num: 16,
        title: 'ليه بنلجأ لخوارزميات معامل القرار التزايدية (Integer Operations)؟',
        enTitle: 'Need for Incremental Integer Circle Algorithms',
        explanation: [
          'ده شرح سلايد 16: حتى بعد ما طبّقنا التماثل الثماني، لو لسه بنستخدم الطريقة الديكارتية (1) هنفضل نعمل ضرب وجذور تربيعية (`sqrt`)، ولو بنستخدم الطريقة القطبية (2) هنفضل نعمل ضرب ودوال مثلثية (`sin / cos`).',
          'عشان كده الحل الأذكى والأسرع في الـ `Raster Graphics` (بنفس فلسفة خوارزمية `Bresenham` للخط) هو استخدام **خوارزمية معامل قرار تزايدية** (`Incremental Decision Parameter`) تعتمد على **عمليات أعداد صحيحة بسيطة (`integer add/sub`) فقط**!'
        ],
        points: [
          {
            term: 'Cartesian method (1): still requires multiplications and square-root calculations.',
            desc: 'الطريقة الديكارتية: حتى مع التماثل لسه بطيئة بسبب الضرب والجذور التربيعية.'
          },
          {
            term: 'Polar method (2): still requires multiplications and trigonometric calculations (sin, cos).',
            desc: 'الطريقة القطبية: بتدي مسافات منتظمة لكنها لسه بطيئة بسبب الدوال المثلثية.'
          },
          {
            term: 'Midpoint / Bresenham Circle: uses simple incremental integer operations only!',
            desc: 'الحل المثالي: معامل قرار تزايدي بالأعداد الصحيحة فقط (جمع وطرح فقط) ← أعلى سرعة وأدق نتيجة!'
          }
        ],
        notebook: {
          title: 'Comparison of Circle Algorithms:',
          lines: [
            { isGroup: true, en: '3 Circle Drawing Approaches:', ar: 'مقارنة طرق رسم الدائرة الثلاثة:' },
            {
              en: 'Cartesian: slow square roots and non-uniform pixel spacing.',
              ar: 'الديكارتية: بطيئة بسبب الجذر ومسافاتها غير متساوية.'
            },
            {
              en: 'Polar: uniform spacing, but slow trigonometric sin/cos calls.',
              ar: 'القطبية: مسافاتها منتظمة لكنها بطيئة بسبب sin/cos.'
            },
            {
              en: 'Midpoint Circle: uniform circles with fast integer math only.',
              ar: 'Midpoint: دوائر منتظمة بعمليات أعداد صحيحة سريعة فقط.'
            }
          ]
        }
      },
      {
        num: 17,
        title: 'تجنب الجذر التربيعي بمقارنة مربعات المسافات',
        enTitle: 'Avoiding Square Roots via Squared Distances',
        explanation: [
          'ده شرح سلايد 17: معادلة الدائرة معادلة غير خطية (`nonlinear`) فيها `x²` و `y²`، لكننا نقدر نتجنّب حساب الجذر التربيعي تماماً بإننا نقارن **مربعات المسافات** (`squared distances`) بدل المسافات نفسها!',
          'يعني بنعرّف دالة الدائرة الضمنية `f_circle(x, y) = x² + y² - r²`: إشارتها بس (سالب ولا صفر ولا موجب) بتقولنا فوراً هل النقطة جوه الدائرة ولا عليها ولا برّاها من غير ما نجيب جذر واحد!'
        ],
        points: [
          {
            term: 'Avoids square-root calculations by comparing squared distances via f_circle(x, y) = x² + y² - r².',
            desc: 'بدل ما نحسب المسافة `√(x² + y²)` ونقارنها بـ `r`، بنقارن `x² + y²` بـ `r²` مباشرة عن طريق إشارة `f_circle(x, y) = x² + y² - r²`!'
          },
          {
            term: 'Sign test: f < 0 (inside), f = 0 (on boundary), f > 0 (outside)',
            desc: [
              '• لو `f_circle(x, y) < 0` ← النقطة **داخل** الدائرة (`inside`).',
              '• لو `f_circle(x, y) = 0` ← النقطة **على محيط** الدائرة (`on boundary`).',
              '• لو `f_circle(x, y) > 0` ← النقطة **خارج** الدائرة (`outside`).'
            ]
          }
        ],
        notebook: {
          title: 'Implicit Circle Function:',
          lines: [
            {
              en: 'Use f_circle(x, y) = x² + y² - r² without sqrt.',
              ar: 'نتجنب الجذر التربيعي بمقارنة مربعات المسافات.'
            },
            { isGroup: true, en: '3 Sign Cases of f_circle(x, y):', ar: 'حالات إشارة دالة الدائرة الثلاثة:' },
            {
              en: 'f < 0: inside circle; f = 0: on boundary.',
              ar: 'القيمة السالبة داخل الدائرة والصفر على محيطها.'
            },
            {
              en: 'f > 0 means the point lies outside circle.',
              ar: 'القيمة الموجبة تعني أن النقطة خارج الدائرة.'
            }
          ]
        },
        depth: {
          title: 'ليه مقارنة مربعات المسافات مكافئة 100% لمقارنة المسافات الأصلية؟',
          paragraphs: [
            'المسافة الحقيقية لأي نقطة `(x, y)` عن الأصل هي `d = √(x² + y²) ≥ 0`، ونصف القطر `r > 0`. ولأن الدالة `t → t²` متزايدة تماماً للأعداد غير السالبة، يكون `d < r` إذا وفقط إذا كان `d² < r²`، أي `x² + y² - r² < 0`!',
            'بكده استبدلنا عملية الجذر التربيعي الثقيلة (`sqrt`) بمقارنة إشارة `f_circle(x, y)` — وفي السلايدات الجاية كمان هنشيل التربيع نفسه باستخدام التحديث التزايدي (`incremental update`)!'
          ],
          formula: 'f_circle(x, y) = x² + y² - r²   (< 0 inside,  = 0 on,  > 0 outside)'
        }
      },
      {
        num: 18,
        title: 'عنوان الخوارزمية: Bresenham / Midpoint Circle Algorithm',
        enTitle: "Bresenham's / Midpoint Circle Algorithm",
        explanation: [
          'ده شرح سلايد 18: سلايد عنوان بتدخلنا مباشرة في الجزء العملي الأهم في المحاضرة: خطوات **خوارزمية `Bresenham / Midpoint Circle`** المرقّمة من 1 لـ 6.',
          'ملاحظة مهمة عشان متتلخبطش في مسميات الامتحان: السلايد بتسمّي الخوارزمية `Bresenham\'s / Midpoint Circle Algorithm`، فلو السؤال طلب `Midpoint Circle` أو `Bresenham Circle` فهي **نفس الخطوات بالظبط** (`p_0 = 1 - r` وتحديث `2x_(k+1) + 1` و `- 2y_(k+1)`).'
        ],
        points: [
          {
            term: "Bresenham's / Midpoint Circle Algorithm",
            desc: 'الاسم الرسمي الموحد للخوارزمية المقررة في الامتحان لحساب ثُمن الدائرة بالأعداد الصحيحة.'
          }
        ],
        notebook: {
          title: 'Midpoint / Bresenham Circle Overview:',
          lines: [
            {
              en: 'Bresenham and Midpoint Circle use identical integer steps.',
              ar: 'اسما Bresenham و Midpoint يشيران لنفس الخوارزمية.'
            },
            {
              en: 'Evaluates decision parameter p_k at candidate pixel midpoint.',
              ar: 'تختبر معامل القرار p_k عند منتصف البكسلين المرشحين.'
            }
          ]
        }
      },
      {
        num: 19,
        title: 'العمل عند الأصل ثم الإزاحة (+ تنبيه غلطة مطبعية في السلايد!)',
        enTitle: 'Origin Calculation, Center Shift & Slope (0 to -1)',
        explanation: [
          'ده شرح سلايد 19: لتسهيل الحسابات، بنفترض دايماً إن مركز الدائرة هو **نقطة الأصل `(0, 0)`** ونحسب بكسلات الثُمن الأول هناك، وبعدين نرحّل كل نقطة للمركز الحقيقي `(xc, yc)` بإضافة `xc` إلى `x` وإضافة `yc` إلى `y`.',
          'وانتبه لغَلطة مطبعية ظريفة موجودة في السطر التاني من السلايد الأصلية: مكتوبة `adding xc to x and xc to y` والمقصود الصحيح طبعاً `adding xc to x and yc to y`!',
          'وكمان بتفكّرنا السلايد إننا على مدار الثُمن الأول كله (من `x = 0` إلى `x = y`) بيكون ميل المنحنى بين `0` و `-1`، وبالتالي بنمشي خطوة ثابتة `+1` في اتجاه `+x`.'
        ],
        points: [
          {
            term: 'Shift origin points to center (xc, yc) by adding xc to x and yc to y [Slide typo printed xc to y!].',
            desc: 'قاعدة الإزاحة الصحيحة: `(x_screen, y_screen) = (x + xc, y + yc)` — اوعى تنقل الغلطة المطبعية اللي في السلايد!'
          },
          {
            term: 'Along the circle section from x = 0 to x = y in the first quadrant, the slope varies from 0 to -1 → take unit steps in +x.',
            desc: 'لأن مقدار الميل لا يتجاوز `1` في الثُمن الأول، بنزود `x` بـ `1` كل خطوة وبنختبر فقط هل `y` هتثبت ولا هتنقص `1`.'
          }
        ],
        notebook: {
          title: 'Origin Shift & Slope Bound:',
          lines: [
            {
              en: 'Compute at origin (0, 0), then shift by (xc, yc).',
              ar: 'نحسب عند الأصل (0, 0) ثم نرحّل بالمركز.'
            },
            {
              en: 'Shift pixels via (x+xc, y+yc) — fix slide typo.',
              ar: 'الإزاحة الصحيحة (x+xc, y+yc) عكس خطأ السلايد المطبعي.'
            },
            {
              en: 'Slope is 0 to -1, so take +1 x steps.',
              ar: 'الميل من 0 إلى -1 فنزيد x بمقدار 1.'
            }
          ]
        },
        depth: {
          title: 'الترحيل من الأصل (0, 0) إلى أي مركز (xc, yc) وحدود الميل',
          paragraphs: [
            'لو حاولت تطبق خوارزمية `Midpoint Circle` مباشرة على `(x - xc)² + (y - yc)² = r²`، هتتعقد المعادلات بالثوابت `xc` و `yc` بدون أي داعي! التغيير الوحيد بين دائرة عند الأصل ودائرة عند `(xc, yc)` هو إزاحة خطية ثابتة (`translation`) لا تغيّر شكل البكسلات ولا قيم `p_k`.',
            'إذن الترتيب الذهبي في أي مسألة مركزها ليس `(0, 0)` هو: (1) نفّذ الجدول كاملاً عند `(0, 0)` بدايةً من `(0, r)`، (2) هات الـ 8 نقط المتماثلة `(±x, ±y)` و `(±y, ±x)`، (3) أضف `(xc, yc)` لكل نقطة في الخطوة الأخيرة.',
            'أما عن الميل: باشتقاق `x² + y² = r²` ضمنياً نجد `2x + 2y(dy/dx) = 0` ومنها `dy/dx = -x/y`. عند `x = 0` يكون الميل `0`، وعند `x = y` يكون الميل `-1`. لذلك طوال الثُمن الأول `0 ≥ dy/dx ≥ -1`.'
          ],
          formula: 'x_final = x + xc,   y_final = y + yc   |   Slope dy/dx = -x/y ∈ [-1, 0] for 0 ≤ x ≤ y'
        }
      },
      {
        num: 20,
        title: 'رسمة نقطة المنتصف (Midpoint) بين البكسل العلوي والسفلي',
        enTitle: 'Midpoint Between (xk+1, yk) and (xk+1, yk-1)',
        explanation: [
          'ده شرح سلايد 20: دي الرسمة اللي بتفهمك **روح الخوارزمية** كلها! تخيل إنك واقف عند البكسل الحالي `(x_k, y_k)` وهتتحرك عمود واحد يمين للعمود `x_k + 1`.',
          'قدامك اختيارين اتنين بس: البكسل العلوي `(x_k + 1, y_k)` أو البكسل السفلي `(x_k + 1, y_k - 1)`. بنجيب **نقطة المنتصف (`Midpoint`)** اللي في النص بينهم بالظبط `(x_k + 1, y_k - 1/2)` ونعوض بيها في `f_circle(x, y) = x² + y² - r²` عشان نعرف القوس الحقيقي للدايرة معدي فوقها ولا تحتها!'
        ],
        points: [
          {
            term: 'Candidate pixels at x_(k+1) = x_k + 1: Upper (x_k + 1, y_k) and Lower (x_k + 1, y_k - 1)',
            desc: 'عند كل خطوة يمين، قدامنا بكسلين فقط للاختيار: نفس الصف `y_k` أو الصف اللي تحته `y_k - 1`.'
          },
          {
            term: 'Decision parameter: p_k = f_circle(x_k + 1, y_k - 1/2) = (x_k + 1)² + (y_k - 1/2)² - r²',
            desc: [
              '• لو `p_k < 0`: نقطة المنتصف **جوه** الدائرة ← يبقى محيط الدائرة فوقها ← نختار البكسل **العلوي** `(x_k + 1, y_k)`.',
              '• لو `p_k ≥ 0`: نقطة المنتصف **على أو برّه** الدائرة ← يبقى محيط الدائرة تحتها أو عليها ← نختار البكسل **السفلي** `(x_k + 1, y_k - 1)`.'
            ]
          }
        ],
        notebook: {
          title: 'Midpoint Decision Test:',
          lines: [
            {
              en: 'Test midpoint: p_k = f_circle(x_k + 1, y_k - 1/2).',
              ar: 'نختبر نقطة المنتصف بين البكسل العلوي والسفلي.'
            },
            { isGroup: true, en: '2 Midpoint Decision Cases:', ar: 'حالتا قرار نقطة المنتصف:' },
            {
              en: 'p_k < 0 (inside): choose upper pixel (x_k+1, y_k).',
              ar: 'لو p_k سالب فالمنتصف بالداخل ونثبّت y.'
            },
            {
              en: 'p_k >= 0 (outside): choose lower pixel (x_k+1, y_k-1).',
              ar: 'لو p_k موجب أو صفر فالمنتصف بالخارج وننقص y.'
            }
          ]
        },
        depth: {
          title: 'التفسير الهندسي لاختبار نقطة المنتصف (Midpoint Geometry)',
          paragraphs: [
            'تخيل خط رأسي عند العمود `x = x_k + 1` بيقطع قوس الدائرة في نقطة حقيقية `y_true`. النقطة دي محصورة بين البكسل العلوي `y_k` والبكسل السفلي `y_k - 1`، والخط الفاصل اللي مسافته متساوية عن البكسلين هو بالظبط `y_mid = y_k - 0.5`.',
            'لو `y_true > y_mid` (يعني البكسل العلوي أقرب)، تبقى نقطة المنتصف تحت القوس، يعني **داخل الدائرة** (`x² + y² < r²`) وبالتالي `p_k < 0`.',
            'أما لو `y_true ≤ y_mid` (يعني البكسل السفلي أقرب أو متساوي)، تبقى نقطة المنتصف على القوس أو فوقه، يعني **على أو خارج الدائرة** (`x² + y² ≥ r²`) وبالتالي `p_k ≥ 0`!'
          ],
          formula: 'p_k = f_circle(x_k + 1, y_k - 1/2) = (x_k + 1)² + (y_k - 1/2)² - r²'
        }
      },
      {
        num: 21,
        title: 'الخطوة 1 و 2: نقطة البداية (0, r) وقانون p0 = 5/4 - r (أو 1 - r)',
        enTitle: 'Circle Algorithm Steps 1 & 2 — Initial Point & p0',
        explanation: [
          'ده شرح سلايد 21: نبدأ دلوقتي الخطوات الـ 6 الرسمية للخوارزمية! **الخطوة 1:** بنستقبل نصف القطر `r` والمركز `(xc, yc)`، ونثبّت أول نقطة على دائرة الأصل وهي القمة `(x_0, y_0) = (0, r)`.',
          '**الخطوة 2:** بنحسب أول معامل قرار `p_0` بالتعويض بـ `(0, r)` في قانون المنتصف فيطلع `p_0 = 5/4 - r`. وبما إن `r` عدد صحيح في مسائلنا، بنقرّبه للصيغة الصحيحة **`p_0 = 1 - r`**!'
        ],
        points: [
          {
            term: '1. Input radius r and circle center (xc, yc), and obtain the first point on the circumference centered on the origin: (x_0, y_0) = (0, r).',
            desc: 'أول نقطة نبدأ منها الجدول دايماً هي القمة `(0, r)` (ومعاها `2x_0 = 0` و `2y_0 = 2r`).'
          },
          {
            term: '2. Calculate the initial value of the decision parameter as: p_0 = 5/4 - r  (for integer r → p_0 = 1 - r).',
            desc: 'احفظ الصيغتين كويس جداً: الصيغة الدقيقة بالكسر هي `p_0 = 5/4 - r`، وللأعداد الصحيحة في المسائل بنستخدم `p_0 = 1 - r`!'
          }
        ],
        notebook: {
          title: 'Algorithm Steps 1 & 2 (Init):',
          lines: [
            { isGroup: true, en: 'Initialization Steps (1 & 2):', ar: 'خطوتا البداية (1 و 2):' },
            {
              en: 'Step 1: Set start point (x_0, y_0) = (0, r).',
              ar: 'خطوة 1: نقطة البداية عند الأصل (0, r).'
            },
            {
              en: 'Set initial terms: 2x_0 = 0 and 2y_0 = 2r.',
              ar: 'القيم الأولية للأعمدة: 2x_0=0 و 2y_0=2r.'
            },
            {
              en: 'Step 2: p_0 = 5/4 - r (integer: p_0 = 1 - r).',
              ar: 'خطوة 2: p_0 = 5/4 - r ولنصف القطر الصحيح 1 - r.'
            }
          ]
        },
        depth: {
          title: 'إثبات p_0 = 5/4 - r ولماذا التقريب إلى p_0 = 1 - r دقيق 100% بلا أي خطأ!',
          paragraphs: [
            'نعوّض بنقطة البداية `(x_0, y_0) = (0, r)` في قانون معامل القرار `p_0 = f_circle(0 + 1, r - 1/2)`:',
            '`p_0 = 1² + (r - 1/2)² - r² = 1 + (r² - r + 1/4) - r² = 5/4 - r = (1 - r) + 1/4`.',
            'طب ليه حذف الـ `1/4` لا يغيّر قرار واحد أبداً؟ لأن كل تحديث بعد كده (`+ 2x_(k+1) + 1` أو `- 2y_(k+1)`) هو **عدد صحيح تماماً**! إذن في كل خطوة `k`، القيمة الدقيقة تساوي `p_exact = p_int + 1/4`.',
            'تأمل الإشارة: لو `p_int ≤ -1` يكون `p_int + 1/4 ≤ -0.75 < 0` (كلاهما سالب!). ولو `p_int ≥ 0` يكون `p_int + 1/4 ≥ +0.25 > 0` (كلاهما موجب!). يعني اختبار `p_int < 0` متطابق رياضياً 100% مع `p_exact < 0` لجميع أنصاف الأقطار الصحيحة!'
          ],
          formula: 'p_0 = 1² + (r - 1/2)² - r² = 5/4 - r = (1 - r) + 1/4   ==>   p_0 = 1 - r (exact for integer r!)'
        },
        examSpot: {
          tag: 'Critical Formula',
          items: [
            {
              en: 'p0 = 5/4 - r (exact)  →  p0 = 1 - r (for integer radius r).',
              ar: 'احفظ الصيغتين عشان ممكن تيجي `5/4 - r` في النظري و `1 - r` في المسألة!'
            }
          ]
        }
      },
      {
        num: 22,
        title: 'الخطوة 3: قاعدة القرار وتحديث p_(k+1) و 2x و 2y',
        enTitle: 'Circle Algorithm Step 3 — Decision Test & Incremental Terms',
        explanation: [
          'ده شرح سلايد 22: ده **قلب الجدول** اللي هتحل بيه مسألة الامتحان! في كل صف `k` بنبص على إشارة `p_k` وننفّذ واحدة من الحالتين:',
          '• لو `p_k < 0`: النقطة الجاية `(x_k + 1, y_k)` (`y` ثابتة)، ونحدّث `p_(k+1) = p_k + 2x_(k+1) + 1`.',
          '• لو `p_k ≥ 0`: النقطة الجاية `(x_k + 1, y_k - 1)` (`y` تنقص `1`)، ونحدّث `p_(k+1) = p_k + 2x_(k+1) + 1 - 2y_(k+1)`.',
          'وللتسهيل والسرعة من غير ضرب خالص: عمود `2x` بيزيد `2` في كل صف (`2x_(k+1) = 2x_k + 2`)، وعمود `2y` بينقص `2` بس لما `y` تنقص (`2y_(k+1) = 2y_k - 2`)!'
        ],
        points: [
          {
            term: 'If p_k < 0: next point is (x_k + 1, y_k) and p_(k+1) = p_k + 2·x_(k+1) + 1',
            desc: 'حالة السالب (`p_k < 0`): بنثبّت `y`، وبنحسب `p` الجديد بجمع قيمة عمود `2x` **الجديد** زائد `1`.'
          },
          {
            term: 'If p_k >= 0: next point is (x_k + 1, y_k - 1) and p_(k+1) = p_k + 2·x_(k+1) + 1 - 2·y_(k+1)',
            desc: 'حالة الموجب أو الصفر (`p_k ≥ 0`): بننقص `y` بمقدار `1`، وبنحسب `p` الجديد بجمع `2x` **الجديد** `+ 1` ناقص `2y` **الجديد**!'
          },
          {
            term: 'Incremental terms: 2·x_(k+1) = 2·x_k + 2   and   2·y_(k+1) = 2·y_k - 2',
            desc: 'بدل ما تضرب في `2` كل صف: عمود `2x` بيزيد `+2` دايماً (`2, 4, 6, 8...`)، وعمود `2y` بينقص `-2` فقط لما `y` تنقص `1`!'
          }
        ],
        notebook: {
          title: 'Algorithm Step 3 (Decision & Updates):',
          lines: [
            { isGroup: true, en: '2 Decision Cases:', ar: 'حالتا معامل القرار:' },
            {
              en: '1) p_k < 0: pick (x+1, y), p_(k+1) = p_k + 2x_(k+1) + 1.',
              ar: 'لو p_k < 0: تثبت y ونجمع 2x الجديدة + 1.'
            },
            {
              en: '2) p_k >= 0: (x+1, y-1), p_(k+1) = p_k + 2x_(k+1) + 1 - 2y_(k+1).',
              ar: 'لو p_k >= 0: تنقص y ونجمع 2x+1 ونطرح 2y الجديدة.'
            },
            { isGroup: true, en: 'Column Updates:', ar: 'تحديث العمودين:' },
            {
              en: 'Update 2x_(k+1) = 2x_k + 2 at every step.',
              ar: 'يزيد عمود 2x بمقدار 2 في كل صف.'
            },
            {
              en: 'Update 2y_(k+1) = 2y_k - 2 only when y drops.',
              ar: 'ينقص عمود 2y بمقدار 2 فقط عندما تنقص y.'
            }
          ]
        },
        depth: {
          title: 'الاشتقاق الجبري الكامل لقانون تحديث p_(k+1) من p_k',
          paragraphs: [
            'لدينا `p_k = (x_k + 1)² + (y_k - 1/2)² - r²`، وفي الخطوة التالية يكون `x_(k+1) = x_k + 1` فتصبح `p_(k+1) = ((x_k + 1) + 1)² + (y_(k+1) - 1/2)² - r²`.',
            'بطرح المعادلتين `p_(k+1) - p_k`: فرق حدود `x` هو `(x_(k+1) + 1)² - x_(k+1)² = 2·x_(k+1) + 1`.',
            'وفرق حدود `y` هو `(y_(k+1) - 1/2)² - (y_k - 1/2)²`. لو `y_(k+1) = y_k` (حالة `p_k < 0`) فالفرق يساوي **صفر**، إذن `p_(k+1) = p_k + 2x_(k+1) + 1`.',
            'أما لو `y_(k+1) = y_k - 1` (حالة `p_k ≥ 0`)، يصبح الفرق `(y_k - 3/2)² - (y_k - 1/2)² = -2y_k + 2 = -2(y_k - 1) = -2·y_(k+1)`! وبذلك نحصل على `p_(k+1) = p_k + 2x_(k+1) + 1 - 2y_(k+1)`.'
          ],
          formula: 'p_(k+1) = p_k + 2x_(k+1) + 1  (if p_k < 0)   OR   p_k + 2x_(k+1) + 1 - 2y_(k+1)  (if p_k >= 0)'
        }
      },
      {
        num: 23,
        title: 'الخطوات 4 و 5 و 6: التماثل الثماني والإزاحة وشرط التوقف (x ≥ y)',
        enTitle: 'Circle Steps 4, 5 & 6 — Symmetry, Shift & Stop Rule',
        explanation: [
          'ده شرح سلايد 23: آخر 3 خطوات بتقفل بيهم خوارزمية `Midpoint Circle` بالكامل:',
          '• **الخطوة 4:** من كل نقطة `(x, y)` حسبناها في الثُمن الأول، نطلع الـ 7 نقط المتماثلة في الأثمان الباقية.',
          '• **الخطوة 5:** نرحّل كل نقطة من الـ 8 للمركز الحقيقي للدايرة بإضافة `(xc, yc)`: `x = x + xc` و `y = y + yc`.',
          '• **الخطوة 6:** نكرر الخطوات من 3 لـ 5 لحد ما يتحقق **شرط التوقف الذهبي: `x ≥ y`**!'
        ],
        points: [
          {
            term: '4. Determine symmetry points in the other seven octants.',
            desc: 'من كل بكسل `(x, y)` نجيب الـ 7 نقط المتماثلة حول المحاور وخط الـ `45°`.'
          },
          {
            term: '5. Move each calculated pixel position (x, y) onto the circular path centered on (xc, yc): x = x + xc, y = y + yc.',
            desc: 'إزاحة النقط من الأصل `(0, 0)` إلى المركز الفعلي `(xc, yc)` ثم رسمها على الشاشة.'
          },
          {
            term: '6. Repeat steps 3 through 5 until x >= y.',
            desc: 'شرط التوقف الحاسم: بمجرد ما `x` تساوي أو تتعدى `y` نوقف التكرار فوراً (لأننا وصلنا لخط الـ `45°`!).'
          }
        ],
        notebook: {
          title: 'Algorithm Steps 4, 5 & 6:',
          lines: [
            { isGroup: true, en: 'Symmetry, Shift & Loop Steps (4 to 6):', ar: 'خطوات التماثل والإزاحة والتكرار (4 إلى 6):' },
            {
              en: 'Step 4: Generate 7 symmetric points in other octants.',
              ar: 'خطوة 4: استنتاج النقط السبع المتماثلة في باقي الأثمان.'
            },
            {
              en: 'Step 5: Translate all 8 points by adding (xc, yc).',
              ar: 'خطوة 5: إزاحة الـ 8 نقط للمركز بإضافة (xc, yc).'
            },
            {
              en: 'Step 6: Repeat steps 3–5 until x >= y.',
              ar: 'خطوة 6: تكرار الخطوات 3 إلى 5 حتى x >= y.'
            }
          ]
        },
        depth: {
          title: 'ليه شرط التوقف هو x >= y بالظبط؟ وإيه اللي يحصل لو مكملين بعده؟',
          paragraphs: [
            'نهاية الثُمن الأول هي تقاطع الدائرة `x² + y² = r²` مع خط الـ `45°` (`y = x`)، أي عند `x = y = r / √2 ≈ 0.7071 · r`.',
            'أحياناً البكسل الأخير يقع بالظبط على الخط (مثل `r = 10` حيث `10 / √2 ≈ 7.07` فنصل `(7, 7)` حيث `x = y`)، وأحياناً أخرى ينطّ فوقه بخطوة (مثل `r = 8` حيث `8 / √2 ≈ 5.66`، فنمر بـ `(5, 6)` ثم نصل `(6, 5)` حيث `x > y`!).',
            'عشان كده الشرط لازم يكون `x ≥ y` (مش `x == y` فقط!). ولو نسيت توقف عند `x ≥ y`، أولاً هتبدأ تكرر رسم بكسلات الثُمن التاني اللي أنت أصلاً جبتها بالتماثل، وثانياً الميل هيعدّي `-1` فتبدأ تظهر فراغات!'
          ],
          formula: 'Stop when x >= y   (boundary crosses 45° diagonal at x = y = r / sqrt(2) ≈ 0.707r)'
        }
      },
      {
        num: 24,
        title: 'المثال المحلول: r = 10 عند الأصل (نفس سؤال ميدتيرم 2025!)',
        enTitle: 'Example 2: Midpoint Circle r = 10 at (0, 0)',
        explanation: [
          'ده شرح سلايد 24: وصلنا لأهم مثال عملي في المحاضرة كلها — المثال ده جه **بالنص الحرفي** كسؤال مقالي في **امتحان ميدتيرم 2025**!',
          'المعطيات: نصف القطر `r = 10`، والمركز عند نقطة الأصل `(0, 0)`، والمطلوب استخدام خوارزمية `Midpoint Circle` لتحديد البكسلات على طول الثُمن الأول من `x = 0` إلى `x = y`.',
          'أول خطوة بنعملها فوراً هي حساب معامل القرار الابتدائي: `p_0 = 1 - r = 1 - 10 = -9`!'
        ],
        points: [
          {
            term: 'Given: radius r = 10, center (xc, yc) = (0, 0)',
            desc: 'المركز هو نقطة الأصل `(0, 0)`، إذن لا توجد إزاحة إضافية (`xc = 0, yc = 0`).'
          },
          {
            term: 'Initial decision parameter: p_0 = 1 - r = 1 - 10 = -9',
            desc: 'لأن `r = 10` عدد صحيح نستخدم القانون الصحيح `p_0 = 1 - r` فيطلع `p_0 = -9`.'
          }
        ],
        notebook: {
          title: 'Worked Example Setup (r = 10):',
          lines: [
            {
              en: 'Midterm 2025 problem: r = 10 at origin (0, 0).',
              ar: 'مسألة ميدتيرم 2025: دائرة r = 10 عند الأصل.'
            },
            {
              en: 'Digitize first octant from x = 0 to x = y.',
              ar: 'المطلوب حساب بكسلات الثُمن الأول من x=0 حتى x=y.'
            },
            {
              en: 'Initial decision parameter: p_0 = 1 - 10 = -9.',
              ar: 'معامل القرار الابتدائي: p_0 = 1 - 10 = -9.'
            }
          ]
        },
        examSpot: {
          tag: 'Midterm 2025 Written Problem!',
          items: [
            {
              en: 'Midterm 2025: "Use the Midpoint circle-drawing algorithm to digitize the pixel along the circular path with radius r = 10, centered at the coordinate origin."',
              ar: 'المثال ده جه بالنص الحرفي في ميدتيرم 2025!'
            }
          ]
        }
      },
      {
        num: 25,
        title: 'تجهيز نقطة البداية والأعمدة الأولية للمثال (r = 10)',
        enTitle: 'Example Init: (0, 10), 2x0 = 0, 2y0 = 20',
        explanation: [
          'ده شرح سلايد 25: قبل ما نبدأ الصف الأول (`k = 0`) في الجدول، بنسجّل **نقطة البداية** وقيم الأعمدة المساعدة الابتدائية:',
          '• أول نقطة مرسومة على الدائرة هي القمة `(x_0, y_0) = (0, 10)`.',
          '• القيم الأولية لأعمدة التحديث التزايدي هي: `2x_0 = 0` و `2y_0 = 2 × 10 = 20`.',
          'كده كل أدواتنا جاهزة (`(0, 10)`, `p_0 = -9`, `2x_0 = 0`, `2y_0 = 20`) ونقدر نبني الجدول صف بصف بسلاسة!'
        ],
        points: [
          {
            term: 'Initial point: (x_0, y_0) = (0, 10)',
            desc: 'أول بكسل يتم رسمه في الثُمن الأول (لا تنسَ إدراجه في قائمة البكسلات النهائية!).'
          },
          {
            term: 'Initial incremental terms: 2x_0 = 0 and 2y_0 = 20',
            desc: 'عند كل صف جديد هتزود `2` على `2x`، وهتنقص `2` من `2y` فقط لما `y` تنقص `1`.'
          }
        ],
        notebook: {
          title: 'Pre-Table Init (r = 10):',
          lines: [
            {
              en: 'Plot start point (x_0, y_0) = (0, 10) first.',
              ar: 'نرسم نقطة البداية (0, 10) أولاً قبل صف k=0.'
            },
            {
              en: 'Set 2x_0 = 0, 2y_0 = 20, and p_0 = -9.',
              ar: 'القيم الابتدائية: 2x_0=0 و 2y_0=20 و p_0=-9.'
            },
            {
              en: 'Table columns: k, p_k, (x, y), 2x, and 2y.',
              ar: 'جهز 5 أعمدة: k، p_k، النقطة، 2x، 2y.'
            }
          ]
        }
      },
      {
        num: 26,
        title: 'جدول التتبع الكامل للمثال (k = 0 إلى 6 حتى (7, 7))',
        enTitle: 'Complete Trace Table for r = 10 (k = 0 to 6)',
        explanation: [
          'ده شرح سلايد 26: ده **الجدول الكامل المحلول خطوة بخطوة** من `k = 0` لحد `k = 6` (7 صفوف فقط!) لحد ما وصلنا للنقطة `(7, 7)` وتحقق شرط التوقف `x ≥ y` (`7 ≥ 7`).',
          'اتتبع معايا كل صف بالترتيب ولاحظ إن كل الحسابات مجرد جمع وطرح أرقام صغيرة باستخدام `2x` و `2y` **بتاعة نفس الصف الجديد**!'
        ],
        points: [
          {
            term: 'k = 0: p_0 = -9 < 0 → (1, 10), 2x = 2, 2y = 20 → p_1 = -9 + 2 + 1 = -6',
            desc: 'سالب: `y` تثبت عند `10`، `2x` تزيد `2` لتصبح `2`، ونحسب `p_1 = -9 + 2 + 1 = -6`.'
          },
          {
            term: 'k = 1: p_1 = -6 < 0 → (2, 10), 2x = 4, 2y = 20 → p_2 = -6 + 4 + 1 = -1',
            desc: 'سالب: `y` تثبت عند `10`، `2x` تصبح `4`، ونحسب `p_2 = -6 + 4 + 1 = -1`.'
          },
          {
            term: 'k = 2: p_2 = -1 < 0 → (3, 10), 2x = 6, 2y = 20 → p_3 = -1 + 6 + 1 = +6',
            desc: 'سالب: `y` تثبت عند `10` لآخر مرة، `2x` تصبح `6`، ويقفز `p_3` للموجب: `-1 + 6 + 1 = +6`!'
          },
          {
            term: 'k = 3: p_3 = +6 >= 0 → (4, 9), 2x = 8, 2y = 18 → p_4 = 6 + 8 + 1 - 18 = -3',
            desc: 'موجب: تنزل `y` لأول مرة إلى `9`، `2x = 8` و `2y = 18`، ونطرح `2y`: `p_4 = 6 + 8 + 1 - 18 = -3`.'
          },
          {
            term: 'k = 4: p_4 = -3 < 0 → (5, 9), 2x = 10, 2y = 18 → p_5 = -3 + 10 + 1 = +8',
            desc: 'سالب: `y` تثبت عند `9`، `2x = 10` و `2y = 18`، ونحسب `p_5 = -3 + 10 + 1 = +8`.'
          },
          {
            term: 'k = 5: p_5 = +8 >= 0 → (6, 8), 2x = 12, 2y = 16 → p_6 = 8 + 12 + 1 - 16 = +5',
            desc: 'موجب: تنزل `y` إلى `8` (`(6, 8)` تقع على الدائرة بالظبط!)، `2x = 12` و `2y = 16`، و `p_6 = 8 + 12 + 1 - 16 = +5`.'
          },
          {
            term: 'k = 6: p_6 = +5 >= 0 → (7, 7), 2x = 14, 2y = 14 → STOP (7 >= 7)!',
            desc: 'موجب: تنزل `y` إلى `7` فنصل `(7, 7)` وعندها `2x = 14, 2y = 14` ويتحقق `x ≥ y` (`7 ≥ 7`) ← **نقف فوراً!**'
          }
        ],
        notebook: {
          title: 'Complete Trace for r = 10 (k = 0..6):',
          lines: [
            {
              en: 'k=0..2: p_k = -9, -6, -1 (<0) → (1,10), (2,10), (3,10).',
              ar: 'أول 3 خطوات p سالب فتثبت y=10 حتى (3, 10).'
            },
            {
              en: 'k=3..4: p_3=+6 → (4,9); p_4=-3 → (5,9).',
              ar: 'عند k=3 تنزل y لـ 9 ثم تثبت عند (5,9).'
            },
            {
              en: 'k=5..6: p_5=+8 → (6,8); p_6=+5 → (7,7) STOP.',
              ar: 'عند k=5 نصل (6,8) وعند k=6 نقف عند (7,7).'
            },
            {
              en: '8 pixels: (0,10)..(3,10), (4,9), (5,9), (6,8), (7,7).',
              ar: 'تسلسل p_k: -9، -6، -1، +6، -3، +8، +5.'
            }
          ]
        },
        depth: {
          title: 'مراجعة دقة كل بكسل في جدول r = 10 (ميدتيرم 2025) بالمعادلة الحقيقية!',
          paragraphs: [
            'خلينا نتحقق إن خوارزمية `Midpoint Circle` اختارت فعلاً **أقرب بكسل ممكن** لمحيط الدائرة `x² + y² = 100` في كل عمود من `x = 0` إلى `x = 7`:',
            '• `(0, 10) → 0 + 100 = 100` (دقيق)؛ `(1, 10) → 101` أقرب من `(1, 9) → 82`؛ `(2, 10) → 104` أقرب من `(2, 9) → 85`؛ `(3, 10) → 109` (فرق `9`) أقرب من `(3, 9) → 90` (فرق `10`)!',
            '• `(4, 9) → 97` (فرق `3`) أقرب من `(4, 10) → 116` (فرق `16`)؛ `(5, 9) → 106` (فرق `6`) أقرب من `(5, 8) → 89` (فرق `11`)؛ `(6, 8) → 36 + 64 = 100` (ثلاثية فيثاغورس بالظبط!)؛ `(7, 7) → 98` (فرق `2`) أقرب من `(7, 8) → 113` (فرق `13`).',
            'وكمان لاحظ تطابق `p_k` الصحيح مع الدالة الدقيقة عند كل منتصف: عند `k = 2` مثلاً، `f(3, 9.5) = 9 + 90.25 - 100 = -0.75 = -1 + 0.25`، وعند `k = 5` يكون `f(6, 8.5) = 36 + 72.25 - 100 = +8.25 = +8 + 0.25` — دقة مطلقة!'
          ],
          formula: 'x² + y² vs 100:  100, 101, 104, 109, 97, 106, 100, 98   (every single pixel is optimal!)'
        }
      },
      {
        num: 27,
        title: 'رسم البكسلات النهائية للربع الأول مع الانعكاس حول خط y = x',
        enTitle: 'Final Plotted Pixels in Quadrant 1 (r = 10)',
        explanation: [
          'ده شرح سلايد 27 (آخر سلايد في المحاضرة!): الرسمة النهائية بتورّيك ثمرة كل الشغل اللي عملناه على شبكة البكسلات للربع الأول بالكامل!',
          'الكرات السوداء المصمتة (`solid circles`) هي الـ 8 بكسلات اللي حسبناهم في الثُمن الأول من `(0, 10)` لحد `(7, 7)`. أما الدوائر الفاضية (`hollow circles`) فهي انعكاسها الفوري حول خط الـ `45°` (`y = x`) بمجرد تبديل الإحداثيات `(x, y) → (y, x)`: `(8,6), (9,5), (9,4), (10,3), (10,2), (10,1), (10,0)` من غير ولا عملية حسابية!',
          'دلوقتي تقدر تفتح **دليل حل مسائل Midpoint Circle** أسفل المحاضرة عشان تجرّب المحاكي التفاعلي لأي `r` وأي مركز `(xc, yc)` وتراجع كل حالات الامتحان!'
        ],
        points: [
          {
            term: 'Solid circles: computed first octant (0,10), (1,10), (2,10), (3,10), (4,9), (5,9), (6,8), (7,7)',
            desc: 'الـ 8 بكسلات المحسوبة مباشرة من جدول خوارزمية `Midpoint Circle`.'
          },
          {
            term: 'Hollow circles: reflected second octant (y, x) → (8,6), (9,5), (9,4), (10,3), (10,2), (10,1), (10,0)',
            desc: 'الـ 7 بكسلات المنعكسة حول خط `y = x` بدون أي حسابات! لاحظ إن `(7, 7)` تقع على الخط نفسه فمش بتتكرر.'
          },
          {
            term: 'Full circle completion: reflect Quadrant 1 across both axes into Q2, Q3, and Q4',
            desc: 'وبانعكاس الربع الأول (15 بكسل مميز) حول محوري `X` و `Y` بتكتمل الدائرة الكاملة بسلاسة تامة وبأقل مجهود حسابي!'
          }
        ],
        notebook: {
          title: 'Quadrant 1 Completion (r = 10):',
          lines: [
            {
              en: 'Solid dots: 8 computed pixels from (0,10) to (7,7).',
              ar: 'النقط السوداء هي الـ 8 بكسلات المحسوبة بالجدول.'
            },
            {
              en: 'Hollow dots: 7 reflected (y,x) pixels, (8,6) to (10,0).',
              ar: 'النقط الفارغة 7 بكسلات منعكسة بتبديل (x, y) حول 45°.'
            },
            {
              en: 'Reflect Q1 across x and y axes for full circle.',
              ar: 'عكس الربع الأول حول المحاور يكمل الدائرة كاملة.'
            }
          ]
        }
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
