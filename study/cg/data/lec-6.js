/* Lecture 6 (Chapter 4 · Part 1): 2D Transformations #1 (Translation, Rotation & Homogeneous Coordinates) — 19 Slides */
(function (root) {
  'use strict';

  root.CG_SLIDE_LESSONS = root.CG_SLIDE_LESSONS || {};

  root.CG_SLIDE_LESSONS['6'] = {
    id: '6',
    courseId: 'computer-graphics',
    badgeCode: 'CS222 · CH4 #1',
    kicker: 'الفصل الرابع · الجزء الأول — التحويلات ثنائية الأبعاد (2D Transformations)',
    title: 'التحويلات الهندسية ثنائية الأبعاد (1): الإزاحة، الدوران، والإحداثيات المتجانسة',
    subtitle: 'شرح تفصيلي مريح لـ 19 سلايد خطوة بخطوة: الإزاحة (Translation)، الإحداثيات المتجانسة 3×3، اشتقاق الدوران بالصورة القطبية، ومواضع أسئلة فاينل 2020–2026.',
    sourceFile: 'CG_06_2D_Transformations_1.pdf',
    pdfPath: 'materials/cg/CG_06_2D_Transformations_1.pdf',
    slideBasePath: 'materials/slides/cg-lec6',
    masteryUrl: 'transform-2d-mastery.html',
    masteryLabel: 'دليل حل مسائل التحويلات 2D',
    sections: [
      { id: 'intro', title: 'مدخل الفصل الرابع والتحويلات 2D', from: 1, to: 2 },
      { id: 'translation', title: 'الإزاحة ثنائية الأبعاد (2D Translation)', from: 3, to: 8 },
      { id: 'homogeneous-t', title: 'الإحداثيات المتجانسة ومصفوفة الإزاحة 3×3', from: 9, to: 10 },
      { id: 'rotation', title: 'الدوران ثنائي الأبعاد واشتقاق معادلاته', from: 11, to: 16 },
      { id: 'homogeneous-r', title: 'مصفوفة الدوران 3×3 ومعكوسها', from: 17, to: 19 }
    ],
    slides: [
      {
        num: 1,
        title: 'غلاف المحاضرة — الفصل الرابع: التحويلات ثنائية الأبعاد (الجزء 1)',
        enTitle: 'Chapter 4: 2D Transformations — Lecture #1',
        explanation: [
          'ده شرح سلايد 1: أهلاً بيك في أهم فصل مسائل في الفاينل بعد الـ Ellipse والـ Circle — فصل التحويلات الهندسية ثنائية الأبعاد (`Chapter 4: 2D Transformations`).',
          'في الفصل التالت اتعلمنا إزاي نرسم خط أو دائرة أو قطع ناقص؛ هنا هنتعلم إزاي **نحرّك** الشكل (`Translation`) و**ندوّره** (`Rotation`) و**نكبّره أو نصغّره** (`Scaling`) و**نعكسه** (`Reflection`) باستخدام مصفوفات `3×3` موحدة!',
          'وما تنساش تفتح تاب «ورشة المسائل» فوق أو «دليل حل مسائل التحويلات 2D» عشان تحل أي مسألة مصفوفات وتشوف الرسمة والمصفوفات خطوة بخطوة.'
        ],
        points: [
          {
            term: 'Chapter_4 — 2D Transformations (Lecture #1)',
            desc: [
              'المحاضرة دي بتركّز على أول تحويلين أساسيين: الإزاحة (`Translation`) والدوران (`Rotation`).',
              'وبنعرف فيها سر الإحداثيات المتجانسة (`Homogeneous Coordinates`) اللي بتخلي كل التحويلات تتعمل بضرب مصفوفات `3×3`.'
            ]
          }
        ],
        notebook: {
          title: 'Lecture 6 Roadmap — 2D Transformations #1:',
          lines: [
            {
              en: 'Topics: 2D Translation, Homogeneous 3x3, and 2D Rotation.',
              ar: 'المواضيع: الإزاحة، الإحداثيات المتجانسة 3×3، والدوران 2D.'
            },
            {
              en: 'Goal: express all geometric transforms as matrix products.',
              ar: 'الهدف: تمثيل كل التحويلات الهندسية كضرب مصفوفات.'
            }
          ]
        }
      },
      {
        num: 2,
        title: 'عنوان القسم الأول: الإزاحة (Translation)',
        enTitle: 'Translation',
        explanation: [
          'ده شرح سلايد 2: بنبدأ بأبسط تحويل هندسي على الإطلاق وهو الإزاحة (`Translation`).',
          'الفكرة ببساطة إنك بتشيل جسم كامل وتنقله من مكان لمكان تاني في نفس المستوى `xy` من غير ما تلفّه ولا تغيّر مقاسه ولا تشوّه شكله.'
        ],
        points: [
          {
            term: 'Translation',
            desc: 'تحريك كل نقاط الجسم بنفس المسافة وفي نفس الاتجاه في خط مستقيم بدون دوران أو تغيير حجم.'
          }
        ],
        notebook: {
          title: 'Section 1 — 2D Translation:',
          lines: [
            {
              en: 'Translation moves an object to a new location in the xy plane.',
              ar: 'الإزاحة تنقل الجسم لموضع جديد في المستوى بدون تغيير شكله.'
            },
            {
              en: 'Size, shape, and orientation remain completely unchanged.',
              ar: 'الحجم والشكل والاتجاه تبقى ثابتة تماماً.'
            }
          ]
        }
      },
      {
        num: 3,
        title: 'التعريف الرسمي للإزاحة ومعادلة المتجه P\' = P + d',
        enTitle: 'Translation Definition & Displacement Vector',
        explanation: [
          'ده شرح سلايد 3: هنا التعريف الأكاديمي للإزاحة — هي عملية بتزيح النقاط بمسافة ثابتة (`fixed distance`) في اتجاه محدد (`given direction`).',
          'عشان نحدد أي إزاحة مش محتاجين غير متجه واحد اسمه متجه الإزاحة `d` (`displacement vector`)، وأي نقطة قديمة `P` على الجسم بتتحول لنقطة جديدة `P\'` بالمعادلة `P\' = P + d`.',
          'خد بالك: `P` بترمز لكل نقاط الجسم في موضعه القديم، و `P\'` بترمز لكل نقاط الجسم في موضعه الجديد بعد الحركة.'
        ],
        points: [
          {
            term: 'Translation displaces points by a fixed distance in a given direction.',
            desc: 'الإزاحة بتحرّك كل نقطة بنفس المسافة ونفس الاتجاه بالظبط.'
          },
          {
            term: 'P\' = P + d',
            desc: [
              '`P`: إحداثيات النقطة (أو كل نقاط الجسم) في الموقع الأصلي.',
              '`d`: متجه الإزاحة (`displacement vector`).',
              '`P\'`: إحداثيات النقطة في الموقع الجديد بعد الإزاحة.'
            ]
          }
        ],
        notebook: {
          title: 'Translation Vector Equation:',
          lines: [
            {
              en: 'Displaces every point by a fixed distance and direction.',
              ar: 'تزيح كل نقطة بمسافة ثابتة وفي اتجاه محدد.'
            },
            {
              en: 'Vector form: P\' = P + d (old position + displacement).',
              ar: 'الصيغة المتجهية: الموقع الجديد = الموقع القديم + متجه الإزاحة.'
            }
          ]
        },
        examSpot: {
          tag: 'Definition · MCQ',
          items: [
            {
              en: 'Translation is specified by a displacement vector d: P\' = P + d.',
              ar: 'سؤال نظري كلاسيكي: التحويل الذي يزيح النقاط بمسافة ثابتة واتجاه محدد هو Translation.'
            }
          ]
        }
      },
      {
        num: 4,
        title: 'رسم توضيحي لجسم قبل وبعد الإزاحة',
        enTitle: 'Original Object vs Translated Object',
        explanation: [
          'ده شرح سلايد 4: الرسمة بتوضح الفرق بين (a) الجسم في مكانه الأصلي و (b) نفس الجسم بعد الإزاحة.',
          'بص على الأضلاع والزوايا والمقاسات — كل حاجة فضلت زي ما هي بالمللي، اللي اتغير بس إن كل رأس من رؤوس المضلع اتنقل بنفس المتجه `d = (tx, ty)`.'
        ],
        points: [
          {
            term: '(a) Object in its original position vs (b) Translated Object',
            desc: 'الأسهم الواصلة بين كل نقطة قديمة ونظيرتها الجديدة كلها متوازية ومتساوية في الطول — وده معنى إن كل نقاط الجسم اتزاحت بنفس المتجه.'
          }
        ],
        notebook: {
          title: 'Visualizing 2D Translation:',
          lines: [
            {
              en: 'Every vertex moves along an identical parallel vector.',
              ar: 'كل رأس في الشكل يتحرك بمتجه موازٍ ومتساوٍ تماماً.'
            },
            {
              en: 'Edge lengths and interior angles stay preserved.',
              ar: 'أطوال الأضلاع والزوايا الداخلية تظل محفوظة بدون تشويه.'
            }
          ]
        }
      },
      {
        num: 5,
        title: 'معادلات الإزاحة الإحداثية (x\' = x + tx, y\' = y + ty)',
        enTitle: '2D Point Translation Equations',
        explanation: [
          'ده شرح سلايد 5: هنا بنفك معادلة المتجه لإحداثيات `x` و `y` عشان نحسب بالأرقام في الامتحان!',
          'لو عندك نقطة `(x, y)` وعايز تزيحها بمتجه إزاحة `(tx, ty)`، ببساطة تجمع `tx` على `x` وتجمع `ty` على `y`: `x\' = x + tx` و `y\' = y + ty`.',
          'الزوج `(tx, ty)` بيتسمى **متجه الإزاحة** (`translation vector` أو `shift vector`) — وده جه عليه سؤالين مباشرين في فاينل يونيو 2026 (Q1.13 و Q1.18)!'
        ],
        easyGuide: {
          title: 'ببساطة وبالأرقام — إزاي تحسب الإزاحة في ثانيتين؟',
          analogy: 'تخيل إنك واقف في مربع `(2, 3)` على ورقة رسم بياني، ومشيت `4` خطوات يمين (`tx = +4`) وخطوة واحدة لتحت (`ty = -1`) — مفيش أي ضرب ولا زوايا، مجرد جمع مباشر!',
          steps: [
            'ابدأ بالنقطة الأصلية `P = (2, 3)` ومتجه الإزاحة `(tx, ty) = (4, -1)`.',
            'احسب `x` الجديدة: `x\' = x + tx = 2 + 4 = 6` (اتحركت `4` وحدات يمين).',
            'احسب `y` الجديدة: `y\' = y + ty = 3 + (-1) = 2` (نزلت وحدة واحدة لتحت).',
            'إذن النقطة الجديدة بعد الإزاحة هي `P\' = (6, 2)` — ونفس الطريقة لو `tx` سالب بنمشي شمال!'
          ],
          shortcut: 'الإزاحة = جمع وبس: `x + tx` و `y + ty` — موجب يعني يمين/فوق، وسالب يعني شمال/تحت!'
        },
        points: [
          {
            term: 'x\' = x + tx  ,  y\' = y + ty',
            desc: [
              'لو `tx > 0` النقطة بتتحرك يمين، ولو `tx < 0` بتتحرك شمال.',
              'لو `ty > 0` النقطة بتطلع لفوق، ولو `ty < 0` بتنزل لتحت.'
            ]
          },
          {
            term: 'Translation vector / Shift vector: (tx, ty)',
            desc: 'الزوج المرتب `(tx, ty)` اسمه `translation vector` أو `shift vector` (احفظ الاسمين عشان الـ MCQ).'
          }
        ],
        notebook: {
          title: '2D Translation Coordinate Equations:',
          lines: [
            {
              en: 'x\' = x + tx  and  y\' = y + ty.',
              ar: 'نجمع tx على x ونجمع ty على y مباشرة.'
            },
            {
              en: 'Pair (tx, ty) is called translation vector or shift vector.',
              ar: 'الزوج (tx, ty) يُسمى متجه الإزاحة أو التحويل.'
            },
            {
              en: 'Example: (1, 4) shifted by (3, -2) -> (4, 2).',
              ar: 'مثال فاينل 2026: إزاحة (1,4) بـ (3,-2) تعطي (4,2).'
            }
          ]
        },
        examSpot: {
          tag: 'Final 2026 · Q1.13 & Q1.18',
          items: [
            {
              en: 'Final 2026 Q1.13: Translation by (3, -2) maps (1, 4) to (1+3, 4-2) = (4, 2).',
              ar: 'فاينل 2026 Q1.18: إزاحة (2, 3) بمتجه T(-5, 4) تعطي (2-5, 3+4) = (-3, 7)!'
            }
          ]
        },
        quiz: {
          question: 'A point (2, 3) is translated by T(-5, 4). What is the new position? (Final 2026 Q1.18)',
          options: ['(7, 7)', '(-3, 7)', '(-6, 8)', '(3, -1)'],
          correct: 1,
          explanation: 'بنجمع مباشرة: x\' = 2 + (-5) = -3، و y\' = 3 + 4 = 7، إذن النقطة الجديدة (-3, 7).'
        }
      },
      {
        num: 6,
        title: 'التمثيل بمتجهات الأعمدة والإزاحة كتحويل جسم صلب (Rigid-Body)',
        enTitle: 'Column Vectors & Rigid-Body Transformation',
        explanation: [
          'ده شرح سلايد 6: بدل ما نكتب معادلتين منفصلتين (`x\'` و `y\'`)، بنكتب النقطة كعمود `P = [x, y]^T` ومتجه الإزاحة كعمود `T = [tx, ty]^T` فتبقى `P\' = P + T`.',
          'وأهم جملة نظري في السلايد دي وجت بالنص سؤال «أكمل» في فاينل 2026 (Q2.7): الإزاحة هي **Rigid-Body Transformation** (تحويل جسم صلب) لأنها تحرّك الأجسام بدون أي تشويه (`without deformation`)!',
          'ده معناه إن كل نقطة على الجسم بتتزاح بنفس المقدار بالظبط، فالمسافة بين أي نقطتين على الجسم بتفضل ثابتة.'
        ],
        points: [
          {
            term: 'Column vector representation: P\' = P + T',
            desc: 'في منهجنا بنستخدم **Column Vectors** (متجهات أعمدة) فالمصفوفات دايماً بتتضرب من الشمال `P\' = M · P`.'
          },
          {
            term: 'Translation is a rigid-body transformation that moves objects without deformation.',
            desc: 'تحويل الجسم الصلب (`Rigid-Body Transformation`) يحافظ على الأطوال والزوايا والشكل تماماً — زي الإزاحة والدوران والانعكاس، بعكس التحجيم (`Scaling`) اللي بيغيّر الحجم!'
          }
        ],
        notebook: {
          title: 'Rigid-Body Property & Column Vectors:',
          lines: [
            {
              en: 'Column vector form: P\' = P + T where T = [tx, ty]^T.',
              ar: 'تمثيل الأعمدة: P\' = P + T باستخدام متجهات عمودية.'
            },
            {
              en: 'Translation is a rigid-body transform (no deformation).',
              ar: 'الإزاحة تحويل جسم صلب ينقل الأجسام بدون تشويه.'
            },
            {
              en: 'Every point on the object moves by the exact same amount.',
              ar: 'كل نقطة على الجسم تتحرك بنفس المقدار تماماً.'
            }
          ]
        },
        depth: {
          title: 'الفرق بين Rigid-Body Transformation والتحويلات التانية في الامتحان',
          paragraphs: [
            'أي تحويل بيحافظ على المسافات بين النقاط والأطوال والزوايا بنسميه `Rigid-Body Transformation`: دول هم `Translation` و `Rotation` (وكمان `Reflection` بيحافظ على المقاسات لكنه بيعكس الاتجاه).',
            'أما `Scaling` (التكبير/التصغير) و `Shearing` فمش Rigid-Body لأنهم بيغيّروا الحجم أو الشكل — وده جه في فاينل 2026 Q1.4: "Which transformation changes the size of an object? -> Scaling"!'
          ]
        },
        examSpot: {
          tag: 'Final 2026 · Q2.7 (Complete)',
          items: [
            {
              en: 'Translation is a __________ that moves objects without deformation. -> rigid-body transformation.',
              ar: 'جاءت بالنص في سؤال أكمل رقم 7 بفاينل يونيو 2026!'
            }
          ]
        }
      },
      {
        num: 7,
        title: 'إزاحة القطع المستقيمة والمضلعات (Lines & Polygons)',
        enTitle: 'Translating Straight Lines & Polygons',
        explanation: [
          'ده شرح سلايد 7: طب لو عندي خط مستقيم فيه 1000 بكسل، هل لازم أزيح الـ 1000 بكسل واحد ورا واحد؟ لأ طبعاً!',
          'عشان نزيح **قطعة مستقيمة (`Straight Line Segment`)**: بنطبّق معادلة الإزاحة على **نقطتي النهاية بس (`endpoints`)** ونعيد رسم الخط بينهم!',
          'وعشان نزيح **مضلع (`Polygon`)**: بنجمع متجه الإزاحة على **كل رأس (`vertex`)** من رؤوس المضلع بس، وبعدين نعيد توليد المضلع بالإحداثيات الجديدة وبنفس الـ `attributes` (اللون والسمك والملء).'
        ],
        points: [
          {
            term: 'Straight Line Segment Translation',
            desc: 'نزيح نقطتي البداية والنهاية فقط (`endpoints`) ثم نعيد رسم الخط بينهما — أسرع بكتير من إزاحة كل بكسل.'
          },
          {
            term: 'Polygon Translation',
            desc: 'نجمع `(tx, ty)` على كل رأس (`vertex`) من رؤوس المضلع ونعيد رسمه بنفس خصائص العرض (`attributes`).'
          }
        ],
        notebook: {
          title: 'Translating Lines & Polygons:',
          lines: [
            {
              en: 'Line segment: translate only the 2 endpoints and redraw.',
              ar: 'الخط المستقيم: نزيح نقطتي النهاية فقط ونعيد رسمه.'
            },
            {
              en: 'Polygon: add (tx, ty) to each vertex and regenerate.',
              ar: 'المضلع: نجمع متجه الإزاحة على كل رأس ونعيد توليده.'
            }
          ]
        }
      },
      {
        num: 8,
        title: 'إزاحة الدوائر والقطع الناقص والمنحنيات (Curved Objects)',
        enTitle: 'Translating Circles, Ellipses & Splines',
        explanation: [
          'ده شرح سلايد 8: نفس ذكاء التوفير بنستخدمه مع الأشكال المنحنية (`Curved Objects`).',
          'عشان نزيح **دائرة (`Circle`)** أو **قطع ناقص (`Ellipse`)**: بنزيح **إحداثيات المركز فقط (`center coordinates`)** ونعيد رسم الشكل في مكانه الجديد بنفس أنصاف الأقطار (`r` أو `rx, ry`)!',
          'أما المنحنيات التانية زي الـ **Splines** (أو Bézier): بنزيح نقاط التحكم المعرّفة للمنحنى (`defining coordinate positions / control points`) ونعيد بناء مسار المنحنى منها.'
        ],
        points: [
          {
            term: 'Circle & Ellipse Translation',
            desc: 'نزيح المركز `(xc, yc)` فقط إلى `(xc + tx, yc + ty)` ونعيد رسم الدائرة أو القطع الناقص.'
          },
          {
            term: 'Other Curves (e.g., Splines)',
            desc: 'نزيح النقاط المعرّفة للمنحنى (نقاط التحكم) ثم نعيد بناء المنحنى.'
          }
        ],
        notebook: {
          title: 'Translating Curved Objects:',
          lines: [
            {
              en: 'Circle/Ellipse: translate center coordinates only and redraw.',
              ar: 'الدائرة والقطع الناقص: نزيح المركز فقط ونعيد الرسم.'
            },
            {
              en: 'Splines: displace defining control points and reconstruct.',
              ar: 'المنحنيات (Splines): نزيح نقاط التحكم ونعيد بناء المسار.'
            }
          ]
        }
      },
      {
        num: 9,
        title: 'الإحداثيات المتجانسة ومصفوفة الإزاحة 3×3 (Homogeneous Coordinates)',
        enTitle: 'Homogeneous Coordinates & 3×3 Translation Matrix',
        explanation: [
          'ده شرح سلايد 9: دي أهم فكرة رياضية في الفصل الرابع كله! لحد دلوقتي كانت الإزاحة عملية **جمع** (`P\' = P + T`)، بينما الدوران والتحجيم عمليات **ضرب مصفوفات** (`P\' = M · P`).',
          'عشان نوحّد كل التحويلات الهندسية في عملية واحدة هي **ضرب المصفوفات (`matrix multiplications`)**، بنستخدم **الإحداثيات المتجانسة (`Homogeneous Coordinates`)**: بنضيف عنصر تالت قيمته `1` للنقطة فتبقى عمود `[x, y, 1]^T`، ونكتب أي تحويل كمصفوفة `3×3`!',
          'في مصفوفة الإزاحة `T(tx, ty)`: القطر الرئيسي كله `1`، والعمود التالت فيه `tx` فوق و `ty` في النص و `1` تحت — جرب تضربها في `[x, y, 1]^T`: الصف الأول يديك `1·x + 0·y + tx·1 = x + tx`!'
        ],
        easyGuide: {
          title: 'ببساطة وبالأرقام — ليه بنزود `1` تحت في الإحداثيات المتجانسة؟',
          analogy: 'لو حاولت تعمل إزاحة بمصفوفة `2×2` مش هينفع أبداً؛ لأن ضرب أي مصفوفة `2×2` في `[x, y]^T` يطلع `a·x + b·y` من غير رقم ثابت `+ tx`! عشان نخلي الإزاحة (اللي هي **جمع**) تتحول إلى **ضرب مصفوفات** زي الدوران والتحجيم، بنزود خانة تالتة قيمتها `1` تحت عشان `tx` تتضرب في `1` فتتجمع تلقائياً على `x`!',
          steps: [
            'مثال بالأرقام: نزيح النقطة `(2, 3)` بمتجه `(tx = 5, ty = -2)` باستخدام مصفوفة `3×3`: النقطة تصبح `[2, 3, 1]^T`.',
            'نضرب الصف 1 `[1, 0, 5]` × العمود `[2, 3, 1]^T` ← `(1 × 2) + (0 × 3) + (5 × 1) = 2 + 0 + 5 = 7`.',
            'نضرب الصف 2 `[0, 1, -2]` × العمود `[2, 3, 1]^T` ← `(0 × 2) + (1 × 3) + (-2 × 1) = 0 + 3 - 2 = 1`.',
            'نضرب الصف 3 `[0, 0, 1]` × العمود `[2, 3, 1]^T` ← `(0 × 2) + (0 × 3) + (1 × 1) = 1` ← الناتج `[7, 1, 1]^T` يعني النقطة `(7, 1)`!'
          ],
          shortcut: 'مصفوفة الإزاحة `3×3` = مصفوفة الوحدة `I` وحط `tx` و `ty` في العمود التالت فوق الـ `1`!'
        },
        matrices: [
          {
            label: 'معادلة الإزاحة بالمصفوفة المتجانسة 3×3 (الصف × العمود)',
            parts: [
              {
                type: 'mat',
                caption: 'T(tx, ty)',
                cols: 3,
                cells: [
                  '1', '0', { t: 'tx', hl: 'copper' },
                  '0', '1', { t: 'ty', hl: 'copper' },
                  '0', '0', { t: '1', hl: 'sage' }
                ]
              },
              { type: 'op', text: '×' },
              {
                type: 'mat',
                caption: 'P',
                cols: 1,
                cells: ['x', 'y', { t: '1', hl: 'sage' }]
              },
              { type: 'op', text: '=' },
              {
                type: 'mat',
                caption: "P'",
                cols: 1,
                cells: [
                  { t: 'x + tx', hl: 'copper' },
                  { t: 'y + ty', hl: 'copper' },
                  { t: '1', hl: 'sage' }
                ]
              }
            ],
            note: 'لاحظ السحر: الـ `1` الأخضر تحت هو اللي بيخلي `tx × 1` و `ty × 1` يتجمعوا على `x` و `y` بعملية **ضرب مصفوفات**!'
          }
        ],
        points: [
          {
            term: 'Why Homogeneous Coordinates?',
            desc: 'تسمح بتمثيل **جميع** التحويلات الهندسية (بما فيها الإزاحة!) كعمليات **ضرب مصفوفات** (`matrix multiplications`)، فنعرف نركّب أي عدد من التحويلات في مصفوفة واحدة `3×3`.'
          },
          {
            term: '3×3 Translation Matrix T(tx, ty)',
            desc: [
              'الصف 1: `[ 1,  0,  tx ]` ← ينتج `x\' = x + tx`.',
              'الصف 2: `[ 0,  1,  ty ]` ← ينتج `y\' = y + ty`.',
              'الصف 3: `[ 0,  0,  1  ]` ← يحافظ على `1 = 1`.'
            ]
          }
        ],
        notebook: {
          title: 'Homogeneous 3x3 Translation Matrix:',
          lines: [
            {
              en: 'Homogeneous coords turn all transforms into matrix products.',
              ar: 'الإحداثيات المتجانسة توحد كل التحويلات كضرب مصفوفات.'
            },
            {
              en: '2D points become 3-element column vectors [x, y, 1]^T.',
              ar: 'النقطة تصبح متجه عمود ثلاثي [x, y, 1] والمصفوفة 3×3.'
            },
            {
              en: 'T(tx, ty) = [[1,0,tx], [0,1,ty], [0,0,1]].',
              ar: 'مصفوفة الإزاحة: قطر واحدات و tx, ty في العمود الثالث.'
            }
          ]
        },
        depth: {
          title: 'فخ شهير في شكل مصفوفة الإزاحة في فاينل 2026!',
          paragraphs: [
            'في فاينل 2026 (Q1.3) جاب 4 مصفوفات متشابهة عشان يلخبط الطلبة: حط `tx, ty` مرة في القطر ومرة في العمود الأول ومرة `0 1 tx` في الصف الأول!',
            'دايماً افتكر إن مصفوفة الإزاحة عبارة عن **مصفوفة الوحدة (`Identity Matrix`)** `[[1,0,0],[0,1,0],[0,0,1]]` بس استبدلنا الصفرين اللي فوق في **العمود الأخير (الثالث)** بـ `tx` و `ty`!'
          ]
        },
        examSpot: {
          tag: 'Final 2026 · Q1.3, Q1.11 & Q2.6',
          items: [
            {
              en: 'Q1.11: Expressing positions in homogeneous coordinates allows us to represent all geometric transformations as matrix MULTIPLICATIONS.',
              ar: 'Q2.6 (أكمل): يمكن تمثيل الإزاحة كضرب مصفوفات في 2D فقط باستخدام Homogeneous coordinates!'
            }
          ]
        },
        quiz: {
          question: 'Expressing positions in homogeneous coordinates allows us to represent all geometric transformation equations as matrix _________. (Final 2026 Q1.11)',
          options: ['subtraction', 'addition', 'multiplications', 'division'],
          correct: 2,
          explanation: 'الهدف الأساسي من الإحداثيات المتجانسة هو تحويل كل التحويلات (بما فيها الإزاحة) إلى عمليات ضرب مصفوفات (matrix multiplications).'
        }
      },
      {
        num: 10,
        title: 'الصيغة المختصرة لمصفوفة الإزاحة ومعكوسها (Inverse Translation)',
        enTitle: 'Abbreviated Form & Inverse Translation Matrix',
        explanation: [
          'ده شرح سلايد 10: بدل ما نرسم المصفوفة `3×3` كل مرة في الإثباتات، بنكتبها بالصيغة المختصرة `P\' = T(tx, ty) · P`.',
          'طب لو حركت جسم يمين بـ `+5` وفوق بـ `+3` وعايز ترجّعه مكانه الأصلي بالظبط؟ بتحرّكه شمال بـ `-5` وتحت بـ `-3`!',
          'عشان كده **معكوس مصفوفة الإزاحة** `T^-1(tx, ty)` بنجيبه ببساطة بإننا نعكس إشارات `tx` و `ty`: `T^-1(tx, ty) = T(-tx, -ty)`!'
        ],
        easyGuide: {
          title: 'ببساطة وبالأرقام — رحلة ذهاب وعودة بالإزاحة ومعكوسها',
          analogy: 'زي لما تعمل `Ctrl+Z` (تراجع): لو مشيت `5` خطوات يمين و `2` لتحت، عشان ترجع لنفس البلاطة بالظبط بتمشي `5` خطوات شمال و `2` لفوق!',
          steps: [
            'الذهاب (الإزاحة الأصلية): نبدأ بالنقطة `(2, 3)` ونطبق `T(5, -2)` ← `(2 + 5, 3 - 2) = (7, 1)`.',
            'العودة (المعكوس `T^-1`): نعكس إشارتي المتجه فتبقى `T(-5, +2)` ونطبقها على `(7, 1)`.',
            'احسب: `(7 + (-5), 1 + 2) = (2, 3)` ← رجعنا للنقطة الأصلية `(2, 3)` بالمللي!',
            'وده معناه إن ضرب المصفوفتين معاً `T(5, -2) × T(-5, 2)` بيدينا مصفوفة الوحدة `I` (يعني «لا تغيير»).'
          ],
          shortcut: 'معكوس `T(tx, ty)` = اعكس إشارات العمود التالت بس: `T(-tx, -ty)`!'
        },
        matrices: [
          {
            label: 'مقارنة مصفوفة الإزاحة T ومعكوسها T⁻¹ جنباً إلى جنب',
            parts: [
              {
                type: 'mat',
                caption: 'T(tx, ty)',
                cols: 3,
                cells: [
                  '1', '0', { t: 'tx', hl: 'copper' },
                  '0', '1', { t: 'ty', hl: 'copper' },
                  '0', '0', { t: '1', hl: 'sage' }
                ]
              },
              { type: 'op', text: '↔' },
              {
                type: 'mat',
                caption: 'T⁻¹ = T(-tx, -ty)',
                cols: 3,
                cells: [
                  '1', '0', { t: '-tx', hl: 'danger' },
                  '0', '1', { t: '-ty', hl: 'danger' },
                  '0', '0', { t: '1', hl: 'sage' }
                ]
              }
            ],
            note: 'القطر الرئيسي `1, 1, 1` ما بيتغيرش أبداً — كل اللي بيتغير في المعكوس هو عكس إشارة `tx` و `ty` فقط!'
          }
        ],
        points: [
          {
            term: 'P\' = T(tx, ty) · P',
            desc: 'الصيغة المختصرة لمعادلة الإزاحة باستخدام مصفوفة `3×3`.'
          },
          {
            term: 'T^-1(tx, ty) = T(-tx, -ty)',
            desc: 'معكوس الإزاحة هو إزاحة بنفس المقدار وعكس الإشارة، وضرب `T(tx, ty) · T(-tx, -ty) = I` (مصفوفة الوحدة).'
          }
        ],
        notebook: {
          title: 'Translation Shorthand & Inverse:',
          lines: [
            {
              en: 'Shorthand matrix equation: P\' = T(tx, ty) · P.',
              ar: 'الصيغة المختصرة لمصفوفة الإزاحة: P\' = T(tx, ty) · P.'
            },
            {
              en: 'Inverse translation: replace (tx, ty) with (-tx, -ty).',
              ar: 'المعكوس: نستبدل tx و ty بسالب قيمهما T(-tx, -ty).'
            }
          ]
        }
      },
      {
        num: 11,
        title: 'عنوان القسم الثاني: الدوران (Rotation)',
        enTitle: 'Rotation',
        explanation: [
          'ده شرح سلايد 11: دلوقتي بندخل على تاني تحويل هندسي أساسي وهو الدوران (`Rotation`).',
          'الدوران برضه **Rigid-Body Transformation** بيحافظ على مقاس وشكل الجسم، بس بيغيّر اتجاهه (`orientation`) بزاوية `θ`.'
        ],
        points: [
          {
            term: 'Rotation',
            desc: 'تحويل هندسي يدوّر نقاط الجسم حول نقطة ارتكاز بزاوية معينة دون تشويه.'
          }
        ],
        notebook: {
          title: 'Section 2 — 2D Rotation:',
          lines: [
            {
              en: 'Rotation repositions points along a circular path.',
              ar: 'الدوران يحرك النقاط على مسار دائري بدون تشويه.'
            },
            {
              en: 'Requires two parameters: angle θ and pivot point.',
              ar: 'يحتاج معاملين: زاوية الدوران ونقطة الارتكاز.'
            }
          ]
        }
      },
      {
        num: 12,
        title: 'تعريف الدوران 2D واتجاه الزاوية الموجبة (Counterclockwise)',
        enTitle: '2D Rotation Parameters & Positive Angle Rule',
        explanation: [
          'ده شرح سلايد 12: الدوران ثنائي الأبعاد بيحرّك كل نقطة من نقاط الجسم على **مسار دائري (`circular path`)** في المستوى `xy`.',
          'عشان نحدد الدوران بالكامل محتاجين حاجتين: **زاوية الدوران `θ`** و**نقطة الارتكاز `(xr, yr)`** اللي اسمها `rotation point` أو `pivot point`.',
          'احفظ قاعدة الإشارة زي اسمك: **الزاوية الموجبة (`+θ`)** معناها دوران **عكس عقارب الساعة (`Counterclockwise / CCW`)**!'
        ],
        easyGuide: {
          title: 'ببساطة وبالأرقام — تخيّل الزاوية الموجبة (+θ) زي عقرب الساعة!',
          analogy: 'بص على ساعة حائط قدامك: العقرب بيشاور على رقم `3` (ده محور `x` الموجب). لو لفيته **عكس** اتجاه الساعة من `3` لفوق ناحية `12` (ده محور `y` الموجب)، يبقى ده دوران **موجب (`+θ` = CCW)**!',
          steps: [
            'اختبار عملي سريع على النقطة `(1, 0)` (واقفة على محور `x` الموجب عند الساعة `3`).',
            'نلفّها بزاوية موجبة `θ = +90°` (**عكس عقارب الساعة CCW**).',
            'النقطة تطلع ربع دايرة لفوق لحد محور `y` الموجب عند الساعة `12` ← مكانها الجديد `(0, 1)`!',
            'ولو لفّيناها `+180°` توصل عند الساعة `9` يعني `(-1, 0)`.'
          ],
          shortcut: 'موجب `+θ` = عكس عقارب الساعة (`CCW`) — افتكر `(1, 0)` بتطلع لفوق تبقى `(0, 1)`!'
        },
        points: [
          {
            term: 'Rotation parameters: angle θ and pivot point (xr, yr)',
            desc: 'لو السؤال مقالش نقطة الارتكاز فين، بتكون افتراضياً نقطة الأصل `(0, 0)`.'
          },
          {
            term: 'Positive angle (+θ) -> Counterclockwise (CCW)',
            desc: 'الزاوية الموجبة تدور الجسم عكس عقارب الساعة حول نقطة الارتكاز.'
          }
        ],
        notebook: {
          title: '2D Rotation Definition & Positive Angle:',
          lines: [
            {
              en: 'Moves object along a circular path in the xy plane.',
              ar: 'يحرك الجسم على مسار دائري في المستوى xy.'
            },
            {
              en: 'Specified by rotation angle θ and pivot point (xr, yr).',
              ar: 'يتحدد بزاوية الدوران θ ونقطة الارتكاز (xr, yr).'
            },
            {
              en: 'Positive θ rotates counterclockwise (CCW).',
              ar: 'الزاوية الموجبة تدور عكس عقارب الساعة (CCW).'
            }
          ]
        }
      },
      {
        num: 13,
        title: 'الزاوية السالبة (Clockwise) ومحور الدوران العمودي',
        enTitle: 'Negative Angle & Perpendicular Rotation Axis',
        explanation: [
          'ده شرح سلايد 13: عكس السلايد اللي فاتت — **الزاوية السالبة (`-θ`)** بتدوّر الجسم **مع عقارب الساعة (`Clockwise / CW`)**! وده جه بالنص في فاينل 2026 (Q1.17) وفي المسألة المقالية (Q4.2: دوران `45°` مع عقارب الساعة يعني نعوّض بـ `θ = -45°`!).',
          'وكمان نقدر نوصف الدوران في المستوى `xy` إنه دوران حول **محور دوران (`rotation axis`) عمودي على المستوى `xy`** (يعني موازي لمحور `z`) وبيمر بنقطة الارتكاز `(xr, yr)`.'
        ],
        easyGuide: {
          title: 'ببساطة وبالأرقام — قارن بين `90° CCW` و `90° CW` على نفس النقطة `(1, 0)`',
          analogy: 'على نفس ساعة الحائط، لو العقرب عند `3` (النقطة `(1, 0)`) ومشى **مع** عقارب الساعة ناحية `6` لتحت، فده دوران **سالب (`-θ` = Clockwise)**!',
          steps: [
            'ابدأ بنفس النقطة `(1, 0)` (عند الساعة `3` على محور `x` الموجب).',
            'اختبار `90° CCW` (`θ = +90°`): تطلع لفوق ناحية الساعة `12` ← الناتج `(0, +1)`.',
            'اختبار `90° CW` (`θ = -90°`): تنزل لتحت ناحية الساعة `6` ← الناتج `(0, -1)`.',
            'فخ الامتحان: لو السؤال قالك `rotate by 45° clockwise` إوعى تعوض بـ `+45°` — حط `θ = -45°` فوراً!'
          ],
          shortcut: 'سالب `-θ` = مع عقارب الساعة (`CW`) — نقطة `(1, 0)` تنزل لتحت عند `(0, -1)`!'
        },
        points: [
          {
            term: 'Negative angle (-θ) -> Clockwise (CW)',
            desc: 'أول ما تقرأ كلمة `clockwise` في أي مسألة امتحان، حط إشارة سالب للزاوية فوراً (`θ = -45°`)!'
          },
          {
            term: 'Perpendicular rotation axis through (xr, yr)',
            desc: 'في 3D ده بالظبط الدوران حول محور `Z` (لأن محور `Z` عمودي على المستوى `xy`) — وده اللي هيربطنا بالمحاضرة التاسعة!'
          }
        ],
        notebook: {
          title: 'Negative Angle & Rotation Axis:',
          lines: [
            {
              en: 'Negative angle (-θ) rotates clockwise (CW).',
              ar: 'الزاوية السالبة تدور مع عقارب الساعة (CW).'
            },
            {
              en: 'Axis is perpendicular to xy plane through pivot point.',
              ar: 'محور الدوران عمودي على المستوى xy ويمر بنقطة الارتكاز.'
            }
          ]
        },
        examSpot: {
          tag: 'Final 2026 · Q1.17 & Q4.2',
          items: [
            {
              en: 'Q1.17: Rotation with negative angles is called CLOCKWISE rotation.',
              ar: 'Q4.2: طلب تدوير النقطة (2,3) بزاوية 45° مع عقارب الساعة -> نستخدم θ = -45°!'
            }
          ]
        },
        quiz: {
          question: 'Rotation with negative angles is called _________ rotation. (Final 2026 Q1.17)',
          options: ['Clockwise', 'Radial', 'Counterclockwise', 'Polar'],
          correct: 0,
          explanation: 'في نظام الإحداثيات القياسي، الزاوية الموجبة عكس عقارب الساعة (CCW) والزاوية السالبة مع عقارب الساعة (Clockwise).'
        }
      },
      {
        num: 14,
        title: 'رسمة الدوران في الإحداثيات القطبية (ρ و φ و θ)',
        enTitle: 'Two-Dimensional Rotation Geometry',
        explanation: [
          'ده شرح سلايد 14: الرسمة دي هي مفتاح اشتقاق معادلات الدوران (اللي اتطلب بالنص في فاينل 2026 Q4.2: "Derive the rotation matrix")!',
          'بص على النقطة الأصلية `(x, y)`: بعدها عن الأصل اسمه `ρ` (نصف قطر المسار الدائري)، وعاملة زاوية `φ` مع محور `x` الموجب.',
          'لما نلف النقطة بزاوية إضافية `θ` عكس عقارب الساعة، بعدها عن الأصل يفضل نفس `ρ` بالظبط، لكن زاويتها الجديدة تبقى `φ + θ`!'
        ],
        easyGuide: {
          title: 'ببساطة وبالأرقام — إيه هي الرموز الغريبة `ρ` و `φ` و `θ`؟',
          analogy: 'تخيل إنك رابط خيط طوله `ρ` في مسمار عند نقطة الأصل `(0, 0)` وفي آخره كورة عند `(x, y)`! مهما تلف الكورة بزاوية `θ`، طول الخيط `ρ` ثابت ما بيتمطّش، بس الزاوية اللي عاملها الخيط بتزيد من `φ` تبقى `φ + θ`!',
          steps: [
            '`ρ` (تُنطق رو): طول الخيط = المسافة الثابتة من الأصل `(0, 0)` للنقطة = `√(x² + y²)`.',
            '`φ` (تُنطق فاي): زاوية البداية اللي النقطة الأصلية `(x, y)` عاملاها مع محور `x`.',
            '`θ` (تُنطق ثيتا): الزاوية الإضافية اللي إحنا عايزين نلفّ بيها النقطة.',
            'مثال بالأرقام: النقطة `(1, 0)` ليها `ρ = 1` و `φ = 0°`؛ لما نلفّها `θ = 90°` تبقى على نفس الخيط `ρ = 1` بزاوية جديدة `φ + θ = 0° + 90° = 90°` يعني `(0, 1)`!'
          ],
          shortcut: 'في الدوران: `ρ` ثابت، والزاوية القديمة `φ` بتزيد عليها زاوية الدوران `θ` فتبقى `φ + θ`!'
        },
        points: [
          {
            term: 'Original point (x, y) at distance ρ and angle φ',
            desc: 'الزاوية الأولية مع محور `x` هي `φ`، وطول نصف القطر `ρ = √(x² + y²)`.'
          },
          {
            term: 'Rotated point (x\', y\') at same distance ρ and angle (φ + θ)',
            desc: 'لأن الدوران جسم صلب، المسافة `ρ` من نقطة الأصل لا تتغير أبداً.'
          }
        ],
        notebook: {
          title: 'Polar Geometry of 2D Rotation:',
          lines: [
            {
              en: 'Point (x, y) lies at radius ρ and initial angle φ.',
              ar: 'النقطة الأصلية تقع على بُعد ρ وزاوية ابتدائية φ.'
            },
            {
              en: 'After rotating by θ, radius stays ρ and angle is φ + θ.',
              ar: 'بعد الدوران بـ θ يظل البُعد ρ وتصبح الزاوية φ + θ.'
            }
          ]
        }
      },
      {
        num: 15,
        title: 'بداية الاشتقاق: كتابة (x, y) بالصورة القطبية',
        enTitle: 'Polar Form of Original Coordinates',
        explanation: [
          'ده شرح سلايد 15: هنا بنبدأ الخطوة الأولى من الاشتقاق الرياضي للدوران حول نقطة الأصل `(0, 0)`.',
          'من المثلث القائم في الرسمة اللي فاتت، أي نقطة `(x, y)` بنعبّر عنها بالصورة القطبية (`Polar Form`): `x = ρ cos φ` و `y = ρ sin φ`.',
          'احفظ الخطوة دي لأنها أول سطر بتكتبه لو الدكتور طلب منك في الفاينل "Derive the 2D rotation matrix"!'
        ],
        easyGuide: {
          title: 'ببساطة وبالأرقام — منين جت `x = ρ cos φ` و `y = ρ sin φ`؟',
          analogy: 'دي قاعدة المثلث القائم بتاعة إعدادي وثانوي! لما تنزّل عمود من النقطة `(x, y)` على محور `x` بيتكوّن مثلث قائم وتره `ρ`، الضلع الأفقي (المجاور للزاوية `φ`) هو `x`، والضلع الرأسي (المقابل للزاوية `φ`) هو `y`.',
          steps: [
            'من تعريف حساب المثلثات: `cos φ = المجاور / الوتر = x / ρ` ← اضرب الطرفين في `ρ` تطلع `x = ρ cos φ`.',
            'وكذلك: `sin φ = المقابل / الوتر = y / ρ` ← اضرب الطرفين في `ρ` تطلع `y = ρ sin φ`.',
            'جرّب بالأرقام: لو الوتر `ρ = 5` والزاوية ليها `cos φ = 0.8` و `sin φ = 0.6` ← `x = 5 × 0.8 = 4` و `y = 5 × 0.6 = 3` (المثلث الشهير `3-4-5`!).',
            'احفظ التعبيرين دول كويس لأن في السلايد الجاية هنشيل كل `ρ cos φ` ونحط مكانها `x`، وكل `ρ sin φ` ونحط مكانها `y`!'
          ],
          shortcut: 'الأفقي `x` دايماً معاه `cos` (`x = ρ cos φ`)، والرأسي `y` دايماً معاه `sin` (`y = ρ sin φ`)!'
        },
        points: [
          {
            term: 'x = ρ cos φ  ,  y = ρ sin φ',
            desc: 'الصورة القطبية للنقطة الأصلية قبل الدوران حول نقطة الأصل `(0, 0)`.'
          }
        ],
        notebook: {
          title: 'Step 1 of Rotation Derivation (Polar Form):',
          lines: [
            {
              en: 'Represent original point in polar form: x = ρ cos φ.',
              ar: 'نكتب x بالصورة القطبية: x = ρ cos φ.'
            },
            {
              en: 'And vertical coordinate: y = ρ sin φ.',
              ar: 'والإحداثي الرأسي: y = ρ sin φ.'
            }
          ]
        }
      },
      {
        num: 16,
        title: 'استكمال الاشتقاق بمتطابقات مجموع زاويتين (معادلات الدوران)',
        enTitle: 'Trigonometric Expansion & Standard 2D Rotation Equations',
        explanation: [
          'ده شرح سلايد 16: الخطوة الثانية والأجمل في الاشتقاق! النقطة الجديدة `(x\', y\')` ليها نفس `ρ` بس زاويتها `(θ + φ)`، إذن `x\' = ρ cos(θ + φ)` و `y\' = ρ sin(θ + φ)`.',
          'نفك `cos(θ + φ)` و `sin(θ + φ)` بمتطابقات حساب المثلثات المشهورة: `cos(θ+φ) = cos θ cos φ - sin θ sin φ`، و `sin(θ+φ) = sin θ cos φ + cos θ sin φ`.',
          'دلوقتي عوض مكان `ρ cos φ` بـ `x` ومكان `ρ sin φ` بـ `y` ← يطلعلك أشهر معادلتين في الجرافيكس: **`x\' = x cos θ - y sin θ`** و **`y\' = x sin θ + y cos θ`**!'
        ],
        easyGuide: {
          title: 'ببساطة وبالأرقام — اشتقاق معادلات الدوران خطوة بخطوة بدون أي نط!',
          analogy: 'الاشتقاق كله مجرد «فك قوسين» ثم «شيل وحط»: بتفك `cos(θ + φ)` و `sin(θ + φ)`، تلاقي `ρ cos φ` و `ρ sin φ` طلعولك جاهزين فتشيلهم وتحط `x` و `y`!',
          steps: [
            'ابدأ بـ `x\' = ρ cos(θ + φ)` ← فك القوس: `ρ(cos θ cos φ - sin θ sin φ)` ← وزّع `ρ`: `(ρ cos φ) cos θ - (ρ sin φ) sin θ` ← عوض بـ `x` و `y` فتطلع `x\' = x cos θ - y sin θ`!',
            'نفس اللعبة مع `y\' = ρ sin(θ + φ)` ← فك القوس: `ρ(sin θ cos φ + cos θ sin φ)` ← وزّع `ρ`: `(ρ cos φ) sin θ + (ρ sin φ) cos θ` ← عوض فتطلع `y\' = x sin θ + y cos θ`!',
            'تحقق سريع بزاوية `90° CCW` على `(1, 0)`: عند `90°` يكون `cos 90° = 0` و `sin 90° = 1` ← `x\' = 1(0) - 0(1) = 0` و `y\' = 1(1) + 0(0) = 1` ← النقطة `(0, 1)` صح 100%!',
            'مسألة فاينل 2026 بالأرقام — دوران `(2, 3)` بزاوية `45° CW` يعني `θ = -45°`: نعوّض `cos(-45°) = +0.7071` و `sin(-45°) = -0.7071` ← `x\' = 2(0.7071) - 3(-0.7071) = 1.4142 + 2.1213 = 3.536`، و `y\' = 2(-0.7071) + 3(0.7071) = -1.4142 + 2.1213 = 0.707` ← الناتج `(3.536, 0.707)`!'
          ],
          shortcut: 'افتكرها كأغنية: `x\' = x cos - y sin` (فيها طرح) و `y\' = x sin + y cos` (فيها جمع) — وللـ `CW` حط `θ` سالبة!'
        },
        points: [
          {
            term: 'x\' = ρ cos(θ + φ) = ρ(cos θ cos φ - sin θ sin φ)',
            desc: 'بالتعويض بـ `x = ρ cos φ` و `y = ρ sin φ` نحصل على: `x\' = x cos θ - y sin θ`.'
          },
          {
            term: 'y\' = ρ sin(θ + φ) = ρ(cos θ sin φ + sin θ cos φ)',
            desc: 'بالتعويض نحصل على: `y\' = x sin θ + y cos θ`.'
          }
        ],
        notebook: {
          title: 'Standard 2D Rotation Equations (CCW):',
          lines: [
            {
              en: 'Expand x\' = ρ cos(θ+φ) and y\' = ρ sin(θ+φ).',
              ar: 'نفك جيب وجيب تمام مجموع الزاويتين ثم نعوض بـ x و y.'
            },
            { isGroup: true, en: '2 Standard CCW Rotation Equations:', ar: 'معادلتا الدوران الأساسيتان:' },
            {
              en: 'x\' = x cos θ - y sin θ.',
              ar: 'معادلة x الجديدة: x cos θ - y sin θ.'
            },
            {
              en: 'y\' = x sin θ + y cos θ.',
              ar: 'معادلة y الجديدة: x sin θ + y cos θ.'
            }
          ]
        },
        depth: {
          title: 'تطبيق مباشر: مسألة فاينل 2026 Q4.2 (دوران (2, 3) بـ 45° مع عقارب الساعة!)',
          paragraphs: [
            'لما يديك زاوية **مع عقارب الساعة** (`45° CW`) يعني `θ = -45°`: نعرف إن `cos(-45°) = +0.7071` و `sin(-45°) = -0.7071` (عشان الـ `cos` دالة زوجية والـ `sin` دالة فردية).',
            'إذن معادلات الـ CW تبقى `x\' = x cos 45° + y sin 45°` و `y\' = -x sin 45° + y cos 45°`. للنقطة `(2, 3)`: `x\' = (2 + 3) × 0.7071 = 3.536` و `y\' = (-2 + 3) × 0.7071 = 0.707`!',
            'وكمان حالة الـ `180°` (فاينل 2026 Q1.14): `cos 180° = -1, sin 180° = 0` ← `(x\', y\') = (-x, -y)`، فالنقطة `(5, -3)` تبقى `(-5, 3)`!'
          ]
        },
        examSpot: {
          tag: 'Final 2026 · Q1.14 & Q4.2',
          items: [
            {
              en: 'Q4.2 (5 Marks): Derive the rotation matrix and rotate (2, 3) by 45° clockwise -> (3.536, 0.707).',
              ar: 'Q1.14: دوران (5, -3) بزاوية 180° حول الأصل يعطي (-5, 3).'
            }
          ]
        },
        quiz: {
          question: 'Rotation by 180° about the origin maps the point (5, -3) to _________. (Final 2026 Q1.14)',
          options: ['(3, -5)', '(5, 3)', '(-5, -3)', '(-5, 3)'],
          correct: 3,
          explanation: 'عند θ = 180° يكون cos 180° = -1 و sin 180° = 0، إذن x\' = -x = -5 و y\' = -y = +3، فالنقطة (-5, 3).'
        }
      },
      {
        num: 17,
        title: 'كتابة الدوران كمصفوفة 2×2 والتمهيد للمصفوفة 3×3',
        enTitle: '2×2 Rotation Matrix & Transition to Homogeneous Form',
        explanation: [
          'ده شرح سلايد 17: بنحول معادلات سلايد 16 لمصفوفة `2×2`: الصف الأول `[cos θ, -sin θ]` والصف التاني `[sin θ, cos θ]`.',
          'خد بالك من مكان إشارة السالب: في الدوران العادي **CCW** إشارة السالب دايماً في **الصف الأول العمود التاني (`-sin θ`)**!',
          'وعشان نقدر نضرب مصفوفة الدوران في مصفوفة الإزاحة `3×3`، بنوسعها هي كمان لإحداثيات متجانسة `3×3` في السلايد الجاية.'
        ],
        easyGuide: {
          title: 'ببساطة وبالأرقام — إزاي تكتب مصفوفة الدوران 2×2 من غير ما تتلخبط في السالب؟',
          analogy: 'المصفوفة `2×2` مش حاجة جديدة تحفظها — دي نفس معادلتي سلايد 16 بس سحبنا المعاملات اللي جنب `x` و `y` وحطيناهم جوا قوس مصفوفة!',
          steps: [
            'الصف الأول `[cos θ, -sin θ]` × العمود `[x, y]^T` ← يديك `x cos θ - y sin θ = x\'`.',
            'الصف الثاني `[sin θ, cos θ]` × العمود `[x, y]^T` ← يديك `x sin θ + y cos θ = y\'`.',
            'اختبار في ثانية لو شكّيت في مكان السالب: عوض `θ = 90°` (`cos = 0, sin = 1`) على النقطة `(1, 0)` ← الصف 1 `[0, -1] × [1, 0]^T = 0`، الصف 2 `[1, 0] × [1, 0]^T = 1` ← `(0, 1)` (فعلاً طلعت لفوق CCW!).'
          ],
          shortcut: 'القطر الرئيسي `cos θ`، وفي `CCW` السالب فوق يمين (`-sin θ`)، وفي `CW` السالب ينزل تحت شمال!'
        },
        matrices: [
          {
            label: 'مصفوفة الدوران 2×2 القياسية (عكس عقارب الساعة CCW)',
            parts: [
              {
                type: 'mat',
                caption: 'R₂ₓ₂(θ)',
                cols: 2,
                cells: [
                  { t: 'cos θ', hl: 'copper' }, { t: '-sin θ', hl: 'danger' },
                  { t: '+sin θ', hl: 'amber' }, { t: 'cos θ', hl: 'copper' }
                ]
              },
              { type: 'op', text: '×' },
              {
                type: 'mat',
                caption: 'P',
                cols: 1,
                cells: ['x', 'y']
              },
              { type: 'op', text: '=' },
              {
                type: 'mat',
                caption: "P'",
                cols: 1,
                cells: [
                  { t: 'x cos θ - y sin θ', hl: 'copper' },
                  { t: 'x sin θ + y cos θ', hl: 'amber' }
                ]
              }
            ],
            note: 'خد بالك من الخانة الحمراء (`-sin θ`): في دوران `CCW` الموجب، السالب دايماً **فوق يمين**!'
          }
        ],
        points: [
          {
            term: '2×2 Rotation Matrix: [[cos θ, -sin θ], [sin θ, cos θ]]',
            desc: 'تذكّر القاعدة السريعة: القطر الرئيسي كله `cos θ`، والقطر الفرعي `sin θ` مع إشارة سالب فوق يمين (للـ CCW).'
          },
          {
            term: 'Homogeneous Coordinates Reminder',
            desc: 'تحويل كل العمليات لمصفوفات `3×3` هو اللي يخلينا ندمج الإزاحة والدوران والتحجيم بضرب المصفوفات.'
          }
        ],
        notebook: {
          title: '2x2 Rotation Matrix Form:',
          lines: [
            {
              en: '2x2 CCW matrix: [[cos θ, -sin θ], [sin θ, cos θ]].',
              ar: 'مصفوفة الدوران 2×2: القطر cos، وفوق يمين -sin.'
            },
            {
              en: 'Extend to 3x3 homogeneous form to combine with T.',
              ar: 'نوسعها لـ 3×3 لنتمكن من دمجها مع مصفوفة الإزاحة.'
            }
          ]
        }
      },
      {
        num: 18,
        title: 'مصفوفة الدوران المتجانسة 3×3 (Homogeneous Rotation Matrix)',
        enTitle: '3×3 Homogeneous Rotation Matrix R(θ)',
        explanation: [
          'ده شرح سلايد 18: هنا الشكل الرسمي المعتمد في كل مسائل الفاينل لمصفوفة الدوران `R(θ)` بمقاس `3×3`!',
          'بنحط مصفوفة الدوران `2×2` في الركن العلوي الشمال، وبنكمّل العمود التالت `[0, 0, 1]^T` والصف التالت `[0, 0, 1]`.',
          'بص على الفرق بينها وبين مصفوفة الإزاحة: في الإزاحة العمود التالت فيه `tx, ty, 1`؛ أما في الدوران حول الأصل العمود التالت فيه `0, 0, 1` لأن مفيش أي إزاحة!'
        ],
        easyGuide: {
          title: 'ببساطة وبالأرقام — خدعة الـ 3 ثواني لإشارة الـ sin في مصفوفة 3×3',
          analogy: 'عشان تحوّل مصفوفة الدوران من `2×2` لـ `3×3` كل اللي بتعمله إنك بتبني لها «برواز» من أصفار و `1` في الزاوية اللي تحت يمين — والفرق الوحيد بين `CCW` و `CW` هو مين من الـ `sin` اللي ياخد السالب!',
          steps: [
            'ليه الـ `cos` إشارته ما بتتغيرش في `CW`؟ لأن `cos(-θ) = cos θ`، بينما `sin(-θ) = -sin θ` فإشارتي الـ `sin` بس هم اللي بيتعكسوا!',
            'اختبار `90° CCW`: `R(90°) = [[0, -1, 0], [1, 0, 0], [0, 0, 1]]` × `[1, 0, 1]^T` ← الصف 1 = `0`، الصف 2 = `1`، الصف 3 = `1` ← `(0, 1)` (لفوق).',
            'اختبار `90° CW`: `R(-90°) = [[0, +1, 0], [-1, 0, 0], [0, 0, 1]]` × `[1, 0, 1]^T` ← الصف 1 = `0`، الصف 2 = `-1`، الصف 3 = `1` ← `(0, -1)` (لتحت).',
            'اتأكد دايماً إن العمود التالت والصف التالت `[0, 0, 1]` لأن الدوران هنا حول نقطة الأصل من غير إزاحة.'
          ],
          shortcut: 'في CCW السالب فوق يمين، وفي CW السالب ينزل تحت شمال!'
        },
        matrices: [
          {
            label: 'مقارنة مصفوفة الدوران 3×3: عكس الساعة R(θ) مقابل مع الساعة R(-θ)',
            parts: [
              {
                type: 'mat',
                caption: 'R(θ) · CCW (+θ)',
                cols: 3,
                cells: [
                  { t: 'cos θ', hl: 'copper' }, { t: '-sin θ', hl: 'danger' }, '0',
                  { t: '+sin θ', hl: 'amber' }, { t: 'cos θ', hl: 'copper' }, '0',
                  '0', '0', { t: '1', hl: 'sage' }
                ]
              },
              { type: 'op', text: '↔' },
              {
                type: 'mat',
                caption: 'R(-θ) · CW (-θ)',
                cols: 3,
                cells: [
                  { t: 'cos θ', hl: 'copper' }, { t: '+sin θ', hl: 'amber' }, '0',
                  { t: '-sin θ', hl: 'danger' }, { t: 'cos θ', hl: 'copper' }, '0',
                  '0', '0', { t: '1', hl: 'sage' }
                ]
              }
            ],
            note: 'بص على الخانة الحمراء (`-sin θ`): في `CCW` بتكون **فوق يمين**، وفي `CW` بتتبدل وتنزل **تحت شمال** — والباقي كله مطابق تماماً!'
          }
        ],
        points: [
          {
            term: '3×3 Rotation Matrix R(θ) (CCW)',
            desc: [
              'الصف 1: `[ cos θ, -sin θ, 0 ]`.',
              'الصف 2: `[ sin θ,  cos θ, 0 ]`.',
              'الصف 3: `[   0  ,    0  , 1 ]`.'
            ]
          },
          {
            term: 'Clockwise Rotation R(-θ)',
            desc: 'لما تعوّض بـ `-θ`: الصف 1 يبقى `[cos θ, +sin θ, 0]` والصف 2 يبقى `[-sin θ, cos θ, 0]` (السالب نزل تحت شمال!).'
          }
        ],
        notebook: {
          title: '3x3 Homogeneous Rotation Matrix:',
          lines: [
            {
              en: 'R(θ) = [[cos θ, -sin θ, 0], [sin θ, cos θ, 0], [0, 0, 1]].',
              ar: 'مصفوفة R(θ) ثلاثية: السالب فوق يمين والعمود الأخير 0,0,1.'
            },
            {
              en: 'For CW (-θ): swap sine signs -> +sin top, -sin bottom.',
              ar: 'مع عقارب الساعة (-θ): تنعكس إشارتا sin فقط.'
            }
          ]
        },
        quiz: {
          question: 'What is the 3×3 homogeneous matrix for a 90° counterclockwise (CCW) rotation about the origin?',
          options: [
            '[[0, -1, 0], [1, 0, 0], [0, 0, 1]]',
            '[[0, 1, 0], [-1, 0, 0], [0, 0, 1]]',
            '[[-1, 0, 0], [0, -1, 0], [0, 0, 1]]',
            '[[1, 0, 90], [0, 1, 90], [0, 0, 1]]'
          ],
          correct: 0,
          explanation: 'عند θ = 90° يكون cos 90° = 0 و sin 90° = 1، إذن الصف الأول [0, -1, 0] والصف الثاني [1, 0, 0].'
        }
      },
      {
        num: 19,
        title: 'الصيغة المختصرة لمصفوفة الدوران ومعكوسها R^-1(θ) = R(-θ) = R^T',
        enTitle: 'Abbreviated Form & Inverse Rotation Matrix',
        explanation: [
          'ده شرح سلايد 19 (الأخيرة في المحاضرة السادسة): بنكتب الدوران بالصيغة المختصرة `P\' = R(θ) · P`.',
          'وبنجيب **معكوس مصفوفة الدوران `R^-1(θ)`** ببساطة بإننا نعكس إشارة الزاوية إلى `-θ`: يعني `R^-1(θ) = R(-θ)`!',
          'ومعلومة ذهبية للامتحان: لأن `cos(-θ) = cos θ` و `sin(-θ) = -sin θ`، لو عملت **مدوّر (`Transpose`)** لمصفوفة `R(θ)` هتطلع هي نفسها `R(-θ)`! عشان كده مصفوفة الدوران مصفوفة **متعامدة (`Orthogonal`)**: `R^-1(θ) = R(-θ) = R^T(θ)`، ولو ضربت `R(θ) · R(-θ)` يديك مصفوفة الوحدة `I` (وده سؤال أكمل رقم 8 في فاينل 2026)!'
        ],
        easyGuide: {
          title: 'ببساطة وبالأرقام — ليه `R(θ) × R(-θ) = I` وليه المعكوس يساوي المدوّر `R^T`؟',
          analogy: 'لو لفيت تليفونك `90°` شمال (`+90°`) وبعدها لفيته `90°` يمين (`-90°`)، يرجع بالظبط زي ما كان (مصفوفة الوحدة `I`)! ومن غير ما تحسب معكوس مصفوفات صعب، مجرد تبديل الصفوف بالأعمدة (`Transpose`) ينزّل `-sin θ` لتحت شمال فيديك `R(-θ)` جاهز!',
          steps: [
            'اضرب الصف 1 من `R(θ)` في العمود 1 من `R(-θ)`: `cos θ · cos θ + (-sin θ)(-sin θ) = cos²θ + sin²θ = 1`!',
            'اضرب الصف 1 من `R(θ)` في العمود 2 من `R(-θ)`: `cos θ · sin θ + (-sin θ) · cos θ = 0` (بيطيروا مع بعض!).',
            'بنفس الحساب يطلع القطر كله `1, 1, 1` وباقي الخانات `0` ← يعني مصفوفة الوحدة **`I`** (`Identity Matrix`)!',
            'تجربة سريعة بالأرقام: النقطة `(1, 0)` نلفها `+90°` تبقى `(0, 1)`، ثم نلف `(0, 1)` بزاوية `-90°` ترجع `(1, 0)` بالظبط!'
          ],
          shortcut: 'معكوس الدوران ببلاش: `R^-1(θ) = R(-θ) = R^T(θ)` — في CCW السالب فوق يمين، وفي معكوسها (CW) السالب ينزل تحت شمال، وحاصل ضربهم دايماً `I`!'
        },
        matrices: [
          {
            label: 'إثبات بالضرب المباشر: R(θ) × R(-θ) = I (مصفوفة الوحدة)',
            parts: [
              {
                type: 'mat',
                caption: 'R(θ)',
                cols: 3,
                cells: [
                  'cos θ', { t: '-sin θ', hl: 'danger' }, '0',
                  { t: '+sin θ', hl: 'amber' }, 'cos θ', '0',
                  '0', '0', '1'
                ]
              },
              { type: 'op', text: '×' },
              {
                type: 'mat',
                caption: 'R(-θ) = Rᵀ',
                cols: 3,
                cells: [
                  'cos θ', { t: '+sin θ', hl: 'amber' }, '0',
                  { t: '-sin θ', hl: 'danger' }, 'cos θ', '0',
                  '0', '0', '1'
                ]
              },
              { type: 'op', text: '=' },
              {
                type: 'mat',
                caption: 'I (Identity)',
                cols: 3,
                cells: [
                  { t: '1', hl: 'sage' }, '0', '0',
                  '0', { t: '1', hl: 'sage' }, '0',
                  '0', '0', { t: '1', hl: 'sage' }
                ]
              }
            ],
            note: 'القطر الأخضر طلع `1` لأن `cos²θ + sin²θ = 1`، والباقي `0` لأن `cos θ sin θ - sin θ cos θ = 0`!'
          }
        ],
        points: [
          {
            term: 'P\' = R(θ) · P',
            desc: 'الصيغة المختصرة للدوران حول نقطة الأصل بمصفوفة `3×3`.'
          },
          {
            term: 'R^-1(θ) = R(-θ) = R^T(θ)  and  R(-θ) · R(θ) = I',
            desc: 'تدوير جسم بزاوية `θ` ثم بزاوية `-θ` يرجّعه لوضعه الأصلي، وحاصل ضرب المصفوفتين هو **مصفوفة الوحدة (`Identity Matrix I`)**!'
          }
        ],
        notebook: {
          title: 'Rotation Shorthand & Inverse:',
          lines: [
            {
              en: 'Shorthand form: P\' = R(θ) · P.',
              ar: 'الصيغة المختصرة للدوران: P\' = R(θ) · P.'
            },
            {
              en: 'Inverse rotation: R^-1(θ) = R(-θ) = R^T(θ).',
              ar: 'المعكوس هو R(-θ) ويساوي مدور المصفوفة R^T.'
            },
            {
              en: 'Rotating by θ then -θ yields the Identity matrix I.',
              ar: 'الدوران بـ θ ثم -θ ينتج مصفوفة الوحدة I.'
            }
          ]
        },
        examSpot: {
          tag: 'Final 2026 · Q2.8 (Complete)',
          items: [
            {
              en: 'Rotating an object by θ and then by -θ yields the __________ matrix. -> Identity.',
              ar: 'جاءت بالنص في سؤال أكمل رقم 8 بفاينل يونيو 2026!'
            }
          ]
        },
        quiz: {
          question: 'Rotating an object by θ and then by -θ yields the _________ matrix. (Final 2026 Q2.8)',
          options: ['Zero', 'Identity', 'Translation', 'Reflection'],
          correct: 1,
          explanation: 'لأن R(-θ) هو المعكوس الضربي لـ R(θ)، فحاصل ضربهما يعطي مصفوفة الوحدة (Identity matrix I).'
        }
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
