/* Lecture 7 (Chapter 4 · Part 2): 2D Transformations #2 — Complete 21-Slide Interactive Dataset */
(function (root) {
  'use strict';

  root.CG_SLIDE_LESSONS = root.CG_SLIDE_LESSONS || {};

  root.CG_SLIDE_LESSONS['7'] = {
    id: '7',
    courseId: 'computer-graphics',
    badgeCode: 'CS222 · CH4 #2',
    kicker: 'الفصل الرابع · الجزء الثاني — التحجيم والتحويلات المركّبة والانعكاس',
    title: 'التحويلات الهندسية ثنائية الأبعاد (2): التحجيم، التحويلات المركّبة، والانعكاس',
    subtitle: 'شرح تفصيلي مريح لـ 21 سلايد خطوة بخطوة: Scaling، Composite Transformations، الدوران حول Pivot Point، التحجيم حول Fixed Point، Directional Scaling، والانعكاس (Reflection).',
    sourceFile: 'CG_07_2D_Transformations_2.pdf',
    pdfPath: 'materials/cg/CG_07_2D_Transformations_2.pdf',
    slideBasePath: 'materials/slides/cg-lec7',
    masteryUrl: 'transform-2d-mastery.html',
    masteryLabel: 'دليل حل مسائل التحويلات 2D',
    sections: [
      { id: 'scaling', title: 'التحجيم (Scaling) ومصفوفته ومعكوسه', from: 1, to: 9 },
      { id: 'composite-same', title: 'التحويلات المركّبة من نفس النوع', from: 10, to: 12 },
      { id: 'composite-diff', title: 'التحويلات المركّبة المختلفة (Pivot-Point)', from: 13, to: 15 },
      { id: 'reflection', title: 'الانعكاس (Reflection) وحالاته الشائعة', from: 16, to: 21 }
    ],
    slides: [
      {
        num: 1,
        title: 'غلاف المحاضرة — الفصل الرابع (الجزء 2: التحجيم والتحويلات المركّبة والانعكاس)',
        enTitle: 'Chapter 4: 2D Transformations — Lecture #2',
        explanation: [
          'ده شرح سلايد 1: دي صفحة البداية للجزء الثاني من الفصل الرابع (2D Transformations — Lecture #2)، واللي فيه بنكمّل باقي التحويلات الهندسية الأساسية والمركّبة في البُعد الثنائي.',
          'في الجزء الأول أخدنا الإزاحة (`Translation`) والدوران (`Rotation`) وفكرة الإحداثيات المتجانسة (`Homogeneous Coordinates`)؛ هنا هنكمل التالت بتاعهم وهو التحجيم (`Scaling`)، وبعدين نتعلم إزاي نركّب أكتر من تحويل في مصفوفة واحدة (`Composite Transformations`)، ونختم بالانعكاس (`Reflection`).',
          'خد بالك إن المحاضرة دي من أكتر المحاضرات اللي بتيجي عليها أسئلة مضمونة في الفاينل — من أول الاختياري والأكمل لحد مسائل الإثبات والـ Pivot-Point والانعكاس!'
        ],
        points: [
          {
            term: 'Chapter_4 — 2D Transformations (Lecture #2)',
            desc: [
              'المحاضرة متقسّمة 3 محاور أساسية: التحجيم (`Scaling`)، التحويلات المركّبة (`Composite Transformations`)، والانعكاس (`Reflection`).',
              'امشي معايا سلايد بسلايد وهتلاقي كل مصفوفة مشروحة بالراحة ومعاها أسئلة الامتحانات الرسمية.'
            ]
          }
        ],
        notebook: {
          title: 'Lecture 7 Roadmap — 2D Transformations #2:',
          lines: [
            { isGroup: true, en: '3 Main Topics of Lecture 7:', ar: 'المحاور الثلاثة للمحاضرة السابعة:' },
            {
              en: 'Part 1: Scaling (uniform, non-uniform, matrix, inverse).',
              ar: 'التحجيم المنتظم وغير المنتظم ومصفوفته ومعكوسه.'
            },
            {
              en: 'Part 2: Composite transformations & pivot-point rotation.',
              ar: 'التحويلات المركّبة والدوران حول نقطة ارتكاز.'
            },
            {
              en: 'Part 3: 2D Reflection (x-axis, y-axis, and extensions).',
              ar: 'الانعكاس ثنائي الأبعاد حول المحاور والمستقيمات.'
            }
          ]
        }
      },
      {
        num: 2,
        title: 'عنوان الموضوع: التحجيم (Scaling)',
        enTitle: 'Scaling',
        explanation: [
          'ده شرح سلايد 2: دي سلايد عنوان بتفتح أول محور في محاضرتنا وهو التحجيم (`Scaling`)، يعني تكبير أو تصغير الأجسام الهندسية.',
          'قبل ما ندخل في المعادلات، حط في بالك معلومة ذهبية في الامتحانات: الإزاحة (`Translation`) والدوران (`Rotation`) والانعكاس (`Reflection`) كلها تحويلات جسم صلب (`Rigid-body`) تحافظ على الحجم، أما `Scaling` فهو التحويل الأساسي اللي **بيغيّر حجم الجسم**!'
        ],
        points: [
          {
            term: 'Scaling',
            desc: [
              'التحجيم هو التحويل المسؤول عن تغيير أبعاد وحجم الشكل الهندسي سواء بالتكبير أو التصغير.',
              'على عكس الإزاحة والدوران، التحجيم مش تحويل جسم صلب لأنه بيغيّر الأطوال والمساحات.'
            ]
          }
        ],
        notebook: {
          title: 'Scaling — Core Idea:',
          lines: [
            {
              en: 'Scaling is the basic transformation that alters size.',
              ar: 'التحجيم هو التحويل الأساسي الذي يغيّر حجم الجسم.'
            },
            {
              en: 'Unlike T and R, scaling is NOT a rigid-body transform.',
              ar: 'بخلاف الإزاحة والدوران، التحجيم ليس تحويل جسم صلب.'
            }
          ]
        }
      },
      {
        num: 3,
        title: 'تعريف التحجيم ومعادلاته (x\' = sx·x, y\' = sy·y)',
        enTitle: 'Scaling Definition & Coordinate Equations',
        explanation: [
          'ده شرح سلايد 3: هنا بندخل في المعادلات العملية للتحجيم (`Scaling`). لما يكون عندك مضلّع (`Polygon`) وعايز تكبّره أو تصغّره، مش بتلمس البكسلات اللي جواه — كل اللي بتعمله إنك تضرب إحداثيات كل رأس `(x, y)` في معاملين: `sx` لمحور `x` و `sy` لمحور `y`.',
          'بالتالي الإحداثيات الجديدة `(x\', y\')` بتتحسب بالضرب المباشر: `x\' = sx · x` و `y\' = sy · y`. المعامل `sx` بيتحكم في التمدد أو الانكماش أفقياً في اتجاه `x`، والمعامل `sy` بيتحكم في التمدد أو الانكماش رأسياً في اتجاه `y`.',
          'لاحظ إن المعادلات دي بتفترض إن التحجيم بيتم بالنسبة لنقطة الأصل `(0, 0)`، يعني لو الشكل بعيد عن الأصل فحجمه هيتغيّر ومكانه كمان هيتحرّك ناحية الأصل أو يبعد عنه!'
        ],
        points: [
          {
            term: 'A scaling transformation alters the size of an object.',
            desc: 'الوظيفة الأساسية لتحويل `Scaling` هي تغيير حجم الجسم (وده نص سؤال مباشر جه في فاينل 2026!).'
          },
          {
            term: 'Multiplying (x, y) of each polygon vertex by sx and sy',
            desc: 'لتكبير أو تصغير أي مضلّع، بنطبّق العملية على كل رأس (`vertex`) من رؤوسه بضرب إحداثياته في معاملات التحجيم `sx` و `sy`.'
          },
          {
            term: "x' = sx · x   and   y' = sy · y",
            desc: [
              'معادلتا التحجيم الأساسيتان حول نقطة الأصل `(0, 0)`.',
              'مثال سريع (فاينل 2026 Q1.19): النقطة `(3, 3)` بتحجيم `(sx=2, sy=4)` تبقى `(2×3, 4×3) = (6, 12)`.'
            ]
          },
          {
            term: 'sx scales in x direction · sy scales in y direction',
            desc: 'معامل `sx` بيغيّر البُعد الأفقي (العرض)، بينما معامل `sy` بيغيّر البُعد الرأسي (الارتفاع) بشكل مستقل.'
          }
        ],
        notebook: {
          title: '2D Scaling Equations:',
          lines: [
            {
              en: 'Scaling alters object size via factors sx and sy.',
              ar: 'التحجيم يغيّر حجم الجسم بمعاملي sx و sy.'
            },
            {
              en: "Formulas: x' = sx * x  and  y' = sy * y.",
              ar: "المعادلات: x' = sx · x و y' = sy · y."
            },
            {
              en: 'Applied to each polygon vertex about the origin.',
              ar: 'يُطبّق على كل رأس في المضلع حول نقطة الأصل.'
            }
          ]
        },
        easyGuide: {
          title: 'ببساطة وبالأرقام — ليه التحجيم حول الأصل بيزحزح الشكل كمان؟',
          analogy: 'تخيّل إنك رابط الشكل بأستك في نقطة الأصل `(0, 0)` وبتشدّه؛ لو ضربت الإحداثيات في رقم أكبر من `1`، المسافة بين النقطة والأصل هي كمان بتتضاعف — فالشكل بيكبر ويبعد عن `(0, 0)` في نفس الوقت!',
          steps: [
            'خد مثال فاينل 2026: النقطة `P = (3, 3)` ومعاملات التحجيم `sx = 2` و `sy = 4`.',
            'احسب `x\'` بضرب `x` في `sx`: `x\' = 2 × 3 = 6` (بُعدها الأفقي عن الأصل اتضاعف مرتين).',
            'احسب `y\'` بضرب `y` في `sy`: `y\' = 4 × 3 = 12` (بُعدها الرأسي عن الأصل بقى 4 أضعاف).',
            'النتيجة `(6, 12)`: لاحظ إنها ما كبرتش في مكانها `(3, 3)` بس، دي كمان اتنقلت بعيد عن الأصل لأننا ضربنا الإحداثيات نفسها!'
          ],
          shortcut: 'تحجيم حول الأصل = اضرب `x` في `sx` واضرب `y` في `sy` مباشرة (`(3, 3) × (2, 4) = (6, 12)`). لو عايز تكبّر في مكانك من غير زحزحة ← استخدم `Fixed-Point Scaling`!'
        },
        examSpot: {
          tag: 'Final 2026 · Q1.4 & Q1.19',
          items: [
            {
              en: 'Q1.4: Which transformation changes the size of an object? -> Scaling.',
              ar: 'سؤال اختياري مباشر من سلايد 3: التحويل الذي يغيّر حجم الجسم هو `Scaling`.'
            },
            {
              en: 'Q1.19: Scaling by (2, 4) about the origin maps (3, 3) to (6, 12).',
              ar: 'تطبيق مباشر على المعادلتين: `x\' = 2×3 = 6` و `y\' = 4×3 = 12`.'
            }
          ]
        },
        quiz: {
          source: 'Final 2026 · Q1.19',
          question: 'Scaling by (sx = 2, sy = 4) about the origin maps the point (3, 3) to:',
          options: [
            '(3, 3)',
            '(12, 6)',
            '(6, 12)',
            '(6, 6)'
          ],
          correct: 2,
          explanation: 'بالتعويض المباشر في معادلات التحجيم حول نقطة الأصل: `x\' = sx · x = 2 × 3 = 6` و `y\' = sy · y = 4 × 3 = 12`، إذن النقطة الجديدة هي `(6, 12)`.'
        }
      },
      {
        num: 4,
        title: 'رسم توضيحي: الفرق بين التحجيم المنتظم وغير المنتظم',
        enTitle: 'Uniform and Non-Uniform Scaling (Visual)',
        explanation: [
          'ده شرح سلايد 4: الرسمة دي بتوريك بالعين المجردة الفرق الكبير بين نوعي التحجيم اللي هندرسهم في السلايدين الجايين.',
          'بص على المكعب الأصلي فوق على الشمال: السهم الأفقي فوق على اليمين ضغط المكعب بالعرض ومطّه بالطول فالصورة اللي عليه اتشوّهت (`Non-uniform scaling` لأن `sx ≠ sy`).',
          'أما السهم المايل تحت على اليمين فصغّر المكعب كله بنفس النسبة في كل الاتجاهات، ففضلت الصورة محتفظة بتناسقها من غير أي تشويه (`Uniform scaling` لأن `sx = sy`).'
        ],
        points: [
          {
            term: 'Top-right arrow — Non-uniform scaling (sx ≠ sy)',
            desc: 'تغيير الأبعاد بنسب مختلفة على المحاور بيسبب تمدد أو انضغاط غير متناسق (`Distortion`) في شكل الجسم.'
          },
          {
            term: 'Bottom-right arrow — Uniform scaling (sx = sy)',
            desc: 'تغيير الأبعاد بنفس النسبة على كل المحاور بيحافظ على التناسق الهندسي (`Aspect Ratio`) والزوايا الداخلية للشكل.'
          }
        ],
        notebook: {
          title: 'Visualizing Uniform vs Non-Uniform:',
          lines: [
            {
              en: 'Uniform scaling (sx = sy) preserves shape proportions.',
              ar: 'التحجيم المنتظم يحافظ على تناسق نسب الشكل.'
            },
            {
              en: 'Non-uniform scaling (sx != sy) stretches or distorts.',
              ar: 'التحجيم غير المنتظم يمطّ الشكل أو يشوّه نسبه.'
            }
          ]
        },
        depth: {
          title: 'إيه اللي بيحافظ عليه التحجيم المنتظم وإيه اللي بيغيّره؟',
          paragraphs: [
            'في الـ `Uniform scaling` (`sx = sy = s`)، المربع يفضل مربع، والدائرة تفضل دائرة، وكل الزوايا الداخلية تفضل زي ما هي بالظبط — الحاجة الوحيدة اللي بتتغير هي الأطوال (تتضرب في `s`) والمساحة (تتضرب في `s²`).',
            'أما في الـ `Non-uniform scaling` (`sx ≠ sy`)، فالمربع يتحول لمستطيل والدائرة تتحول لقطع ناقص (`Ellipse`) والزوايا المايلة بتتغيّر، والمساحة الكلية بتتضرب في `sx · sy`.'
          ],
          formula: 'Area_new = |sx · sy| · Area_old'
        }
      },
      {
        num: 5,
        title: 'التكبير (Magnification)، التصغير (Reduction)، والتحجيم المنتظم',
        enTitle: 'Magnification, Reduction & Uniform Scaling',
        explanation: [
          'ده شرح سلايد 5: هنا بنحط المصطلحات الرسمية اللي بتتسأل فيها في أسئلة التعريفات والاختياري.',
          'أولاً من ناحية **تأثير الحجم**: لو معاملات التحجيم أكبر من `1` فالجسم بيكبر والحالة دي اسمها **`Magnification`** (تكبير). ولو معاملات التحجيم أصغر من `1` (يعني كسر موجب بين `0` و `1` زي `0.5`) فالجسم بيصغر والحالة دي اسمها **`Reduction`** (تصغير).',
          'ثانياً من ناحية **تساوي المعاملات**: بنسمّي التحجيم منتظم (**`Uniform scaling`**) لو كان `sx = sy`، يعني بنكبر أو نصغر المحورين بنفس النسبة بالظبط.'
        ],
        points: [
          {
            term: 'Scaling makes an object bigger or smaller.',
            desc: 'التحجيم يتيح لنا تكبير الشكل أو تصغيره حسب قيمة معاملي التحجيم بالنسبة للرقم `1`.'
          },
          {
            term: 'Scaling factors > 1 -> "Magnification"',
            desc: 'لو `sx > 1` و `sy > 1` الجسم يكبر، والمصطلح الرسمي للحالة دي هو **التكبير (`Magnification`)**.'
          },
          {
            term: 'Scaling factors < 1 -> "Reduction"',
            desc: 'لو `0 < sx < 1` و `0 < sy < 1` الجسم يصغر (وكمان بيقرب من نقطة الأصل)، والمصطلح الرسمي هو **التصغير (`Reduction`)**.'
          },
          {
            term: 'Uniform scaling: sx = sy',
            desc: 'التحجيم المنتظم شرطه `sx = sy`، وساعتها الجسم بيحافظ على نفس النسب والتناسب الهندسي.'
          }
        ],
        notebook: {
          title: 'Magnification, Reduction & Uniform Scaling:',
          lines: [
            { isGroup: true, en: '3 Scaling Factor Cases:', ar: 'حالات معاملات التحجيم الثلاثة:' },
            {
              en: 'Factors > 1 make object bigger (Magnification).',
              ar: 'معاملات أكبر من 1 تكبّر الجسم (Magnification).'
            },
            {
              en: 'Factors < 1 make object smaller (Reduction).',
              ar: 'معاملات أصغر من 1 تصغّر الجسم (Reduction).'
            },
            {
              en: 'Uniform scaling occurs when sx = sy.',
              ar: 'يُسمّى التحجيم منتظماً عندما sx = sy.'
            }
          ]
        },
        easyGuide: {
          title: 'ببساطة وبالأرقام — فرق الـ 3 كلمات في ثانيتين',
          analogy: 'فكّر في صورة على موبايلك: لو عملت Zoom In بصباعين تبقى `Magnification`، لو Zoom Out تبقى `Reduction`، ولو سحبتها من الزاوية بنفس النسبة تفضل `Uniform` من غير ما الوش يتبطّط!',
          steps: [
            'مثال `Magnification` + `Uniform` (فاينل 2026): معامل `3` يعني `sx = sy = 3 > 1` ← النقطة `(2, -1)` تبقى `(3×2, 3×-1) = (6, -3)`.',
            'مثال `Reduction` + `Uniform`: معامل `0.5` يعني `sx = sy = 0.5 < 1` ← النقطة `(4, 6)` تصغر وتقرب للأصل وتبقى `(2, 3)`.',
            'مثال `Non-uniform`: معاملات `(2, 4)` هنا `sx ≠ sy` ← الشكل بيتمدد في `y` ضعف `x` فالنسب تتشوّه.'
          ],
          shortcut: 'أكبر من `1` = `Magnification` (تكبير) · أصغر من `1` = `Reduction` (تصغير) · `sx = sy` = `Uniform` (منتظم بدون تشويه)!'
        },
        examSpot: {
          tag: 'Final 2026 · Q1.20 · Terminology',
          items: [
            {
              en: 'Q1.20: Uniform scaling by factor 3 about origin maps (2, -1) to (6, -3).',
              ar: 'كلمة `Uniform` معناها فوراً إن `sx = sy = 3`، فتضرب الإحداثيين في `3`: `(6, -3)`.'
            },
            {
              en: 'Key terms: > 1 is Magnification, < 1 is Reduction, sx = sy is Uniform.',
              ar: 'احفظ المصطلحات الإنجليزية التلاتة زي ما هي: `Magnification` و `Reduction` و `Uniform`.'
            }
          ]
        },
        quiz: {
          source: 'Final 2026 · Q1.20',
          question: 'Uniform scaling by factor 3 about the origin maps the point (2, -1) to:',
          options: [
            '(6, -1)',
            '(-6, 3)',
            '(2, -3)',
            '(6, -3)'
          ],
          correct: 3,
          explanation: 'بما إن التحجيم منتظم (`Uniform`) بمعامل `3`، إذن `sx = sy = 3`. بالتعويض: `x\' = 3 × 2 = 6` و `y\' = 3 × (-1) = -3` ← الإجابة `(6, -3)`.'
        }
      },
      {
        num: 6,
        title: 'التحجيم غير المنتظم وقيود قيم المعاملات (sx, sy)',
        enTitle: 'Non-Uniform Scaling & Scaling Factor Rules',
        explanation: [
          'ده شرح سلايد 6: هنا بنكمل شروط وخصائص معاملات التحجيم `sx` و `sy`. أول حالة هي التحجيم غير المنتظم (**`Non-uniform scaling`**) وده بيحصل لما `sx ≠ sy`، وساعتها الجسم بيتمدد أو ينضغط في اتجاه أكتر من التاني.',
          'السلايد بتأكد إن معاملات التحجيم القياسية بتكون غير سالبة (`Non-negative`) ونقدر نديها أي قيمة رقمية موجبة، سواء صحيحة زي `2` و `3` أو عشرية زي `0.25` و `1.5`.',
          'وأخيراً: لو حطيت `sx = 1` و `sy = 1` فحجم الجسم بيفضل ثابت تماماً (**`unchanged`**) لأنك بتضرب في `1` — ودي بتدينا مصفوفة الوحدة (`Identity Matrix`)!'
        ],
        points: [
          {
            term: 'Scaling is called non-uniform if: sx ≠ sy',
            desc: 'لما معامل `x` يختلف عن معامل `y` يبقى التحجيم غير منتظم (`Non-uniform`)، زي تحويل مربع لمستطيل أو دايرة لـ Ellipse.'
          },
          {
            term: 'Scaling factors sx and sy are non-negatives (any positive numeric values)',
            desc: 'للتحجيم البحت بنختار قيماً موجبة لـ `sx` و `sy` (لأن القيم السالبة بتضيف انعكاساً مع التحجيم).'
          },
          {
            term: 'Specifying 1 for both sx and sy leaves object size unchanged.',
            desc: 'عند `sx = 1` و `sy = 1` بتكون `x\' = x` و `y\' = y`، ودي حالة التحويل المحايد (`Identity`).'
          }
        ],
        notebook: {
          title: 'Non-Uniform & Factor Properties:',
          lines: [
            {
              en: 'Non-uniform scaling occurs when sx != sy.',
              ar: 'التحجيم غير المنتظم يحدث عندما sx ≠ sy.'
            },
            {
              en: 'Standard scaling factors are positive (non-negative).',
              ar: 'معاملات التحجيم القياسية تكون قيماً موجبة غير سالبة.'
            },
            {
              en: 'Setting sx = 1 and sy = 1 leaves size unchanged.',
              ar: 'وضع sx = 1 و sy = 1 يترك حجم الجسم دون تغيير.'
            }
          ]
        },
        depth: {
          title: 'طب ماذا لو كانت sx أو sy سالبة أو تساوي صفر؟ + تأثير التحجيم على مكان الجسم!',
          paragraphs: [
            'لو حطيت `sx` أو `sy` بقيمة **سالبة** (مثلاً `sy = -1` و `sx = 1`)، الجسم مش بس بيتحجم ده كمان **بينعكس** حول المحور — وده بالظبط اللي هنشوفه في جزء الـ `Reflection` في آخر المحاضرة! ولو خليت واحد فيهم بـ `0` فالشكل كله بيتضغط وينهار على المحور التاني.',
            'كمان لاحظ نقطة مهمة جداً: لما تعمل `Scaling` حول نقطة الأصل `(0, 0)` لجسم بعيد عن الأصل، الجسم مش بيكبر أو يصغر في مكانه بس، ده كمان **مكانه بيتزحزح** (يبعد عن الأصل لو `s > 1` ويقرب من الأصل لو `s < 1`). عشان نكبّر الجسم في مكانه من غير ما يتزحزح بنستخدم `Fixed-Point Scaling` اللي هنتكلم عليه في سلايد 13 و 15!'
          ],
          formula: 'sx = sy = 1  ==>  S(1, 1) = I  (Identity Matrix)'
        }
      },
      {
        num: 7,
        title: 'تحجيم الدائرة والقطع الناقص (Circle & Ellipse Scaling)',
        enTitle: 'Scaling Circles and Ellipses',
        explanation: [
          'ده شرح سلايد 7: في سلايد 3 قلنا إن المضلّعات بنحجّمها بضرب كل رأس `(x, y)` في `sx, sy`. طب الدائرة والقطع الناقص مالهمش رؤوس (`vertices`) زي المثلث والمربع — نعمل فيهم إيه؟',
          'بالنسبة **للدائرة** في حالة الـ `Uniform scaling`: الحل أذكى وأسرع بكتير! بدل ما تحوّل كل بكسل على محيط الدائرة، كل اللي بتعمله إنك تضرب نصف القطر بس في معامل التحجيم (`r\' = s · r`)، وبعدين تعيد رسم الدائرة حول إحداثيات مركزها بنصف القطر الجديد.',
          'وبنفس الفكرة **للقطع الناقص (`Ellipse`)** في وضعه القياسي (محاوره موازية لـ `x` و `y`): بنضرب نص المحور الكبير (`semi-major`) ونص المحور الصغير (`semi-minor`) في معاملات التحجيم (`rx\' = sx · rx` و `ry\' = sy · ry`) ونعيد رسمه حول مركزه المحدد.'
        ],
        points: [
          {
            term: 'Uniform scaling of a circle: adjust radius & redisplay about center',
            desc: [
              'في التحجيم المنتظم للدائرة (`sx = sy = s`)، نضرب نصف القطر فقط في `s` (`r\' = s · r`).',
              'ثم نعيد رسم الدائرة (`Midpoint Circle`) حول إحداثيات المركز باستخدام نصف القطر المعدّل.'
            ]
          },
          {
            term: 'Ellipse in standard position: scale semi-major & semi-minor axes',
            desc: [
              'للـ `Ellipse` الموازي لمحاور الإحداثيات، بنضرب `rx` في `sx` و `ry` في `sy`.',
              'ثم نعيد رسم الـ `Ellipse` حول المركز المحدد (`designated center coordinates`).'
            ]
          }
        ],
        notebook: {
          title: 'Scaling Circles & Ellipses:',
          lines: [
            {
              en: 'Circle uniform scaling: scale radius r, redraw at center.',
              ar: 'تحجيم الدائرة المنتظم: نعدّل نصف القطر ونعيد رسمها.'
            },
            {
              en: 'Standard ellipse: scale rx and ry, redraw at center.',
              ar: 'القطع الناقص القياسي: نعدّل rx و ry ونعيد رسمه.'
            }
          ]
        },
        depth: {
          title: 'ليه اشترطت السلايد Uniform Scaling للدائرة و Standard Position للـ Ellipse؟',
          paragraphs: [
            'في الدائرة، لو طبّقت عليها `Non-uniform scaling` (`sx ≠ sy`) ما عادتش دايرة أصلاً — بتتحول فوراً لـ `Ellipse` بنصفي قطر `rx = sx · r` و `ry = sy · r`! عشان كده تعديل نصف قطر واحد بس ينفع في حالة `Uniform scaling` فقط.',
            'أما في الـ `Ellipse`، لو كان مايل بزاوية (مش في الـ `standard position`)، فالتحجيم العادي على محوري `x, y` هيغيّر زاوية ميله، فمش هينفع نضرب `rx` و `ry` مباشرة إلا لو كان في الوضع القياسي الموازي للمحاور.'
          ],
          formula: "Circle (Uniform): r' = s·r   |   Standard Ellipse: rx' = sx·rx,  ry' = sy·ry"
        }
      },
      {
        num: 8,
        title: 'مصفوفة التحجيم في الإحداثيات المتجانسة (3×3 Homogeneous Matrix)',
        enTitle: 'Scaling in Homogeneous Coordinates (3×3 Matrix)',
        explanation: [
          'ده شرح سلايد 8: دلوقتي بنكتب التحجيم بالصيغة الموحدة اللي هنستخدمها في كل المسائل المركّبة، وهي **الإحداثيات المتجانسة (`Homogeneous Coordinates`)**.',
          'افتكر من المحاضرة اللي فاتت: ليه بنزود بُعد تالت قيمته `1` ونخلي النقطة عمود من 3 عناصر `[x, y, 1]^T` والمصفوفات `3×3`؟ عشان نقدر نمثّل **كل** التحويلات الهندسية (الإزاحة والدوران والتحجيم والانعكاس) كـ **ضرب مصفوفات (`matrix multiplications`)** بدل ما الإزاحة تبقى جمع والباقي ضرب!',
          'مصفوفة التحجيم `3×3` بسيطة جداً: مصفوفة قطرية فيها `sx` في أول عنصر، و `sy` في تاني عنصر، و `1` في آخر عنصر على القطر الرئيسي، وباقي العناصر كلها أصفار.'
        ],
        points: [
          {
            term: 'Homogeneous coordinates -> represent all transformations as matrix multiplications',
            desc: 'الهدف الأساسي من الإحداثيات المتجانسة هو توحيد كل التحويلات الهندسية في عملية واحدة هي ضرب المصفوفات (سؤال فاينل 2026 Q1.11 بالنص!).'
          },
          {
            term: '3-element column vectors [x, y, 1]^T and 3 × 3 matrices',
            desc: 'كل نقطة 2D بتُكتب كمتجه عمودي من 3 عناصر `[x, y, 1]^T`، وكل عملية تحويل بتُكتب كمصفوفة `3×3`.'
          },
          {
            term: "[x', y', 1]^T = [[sx, 0, 0], [0, sy, 0], [0, 0, 1]] · [x, y, 1]^T",
            desc: [
              'فكّ الضرب للتأكد: الصف الأول `sx·x + 0·y + 0·1 = sx·x` ← يديك `x\'`.',
              'الصف التاني `0·x + sy·y + 0·1 = sy·y` ← يديك `y\'`.',
              'الصف التالت `0·x + 0·y + 1·1 = 1` ← يحافظ على الإحداثي المتجانس `1`.'
            ]
          }
        ],
        notebook: {
          title: 'Homogeneous 3×3 Scaling Matrix:',
          lines: [
            {
              en: 'Homogeneous coords express all transforms as matrix products.',
              ar: 'الإحداثيات المتجانسة توحّد كل التحويلات كضرب مصفوفات.'
            },
            {
              en: 'Points are 3x1 column vectors; transforms are 3x3 matrices.',
              ar: 'النقاط متجهات عمودية 3×1 والتحويلات مصفوفات 3×3.'
            },
            {
              en: 'S(sx, sy) = [[sx, 0, 0], [0, sy, 0], [0, 0, 1]].',
              ar: 'مصفوفة التحجيم قطرية عناصرها (sx, sy, 1).'
            }
          ]
        },
        matrices: [
          {
            label: 'مصفوفة التحجيم 3×3 في الإحداثيات المتجانسة — S(sx, sy) · P',
            parts: [
              {
                type: 'mat',
                caption: 'S(sx, sy)',
                cols: 3,
                cells: [
                  { t: 'sx', hl: 'copper' }, '0', '0',
                  '0', { t: 'sy', hl: 'copper' }, '0',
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
                  { t: 'sx·x', hl: 'copper' },
                  { t: 'sy·y', hl: 'copper' },
                  { t: '1', hl: 'sage' }
                ]
              }
            ],
            note: 'بص على أماكن الأرقام: `sx` و `sy` قاعدين على **القطر الرئيسي** بس، والعمود التالت كله `0, 0, 1` لأن مفيش إزاحة!'
          }
        ],
        easyGuide: {
          title: 'ببساطة وبالأرقام — فين بتقعد tx, ty وفين بتقعد sx, sy؟',
          analogy: 'المصفوفة `3×3` عاملة زي شقة فيها غرفتين: **العمود التالت** هو غرفة الجمع (الإزاحة `tx, ty`)، أما **القطر الرئيسي** فهو غرفة الضرب (التحجيم `sx, sy`)!',
          steps: [
            'في الإزاحة `T(tx, ty)`: القطر الرئيسي بيبقى `1, 1, 1` و `tx, ty` بيقعدوا في **العمود التالت** عشان يتضربوا في الـ `1` اللي تحت ويتجمعوا على `x, y`.',
            'في التحجيم `S(sx, sy)`: العمود التالت بيبقى `0, 0, 1` و `sx, sy` بيقعدوا على **القطر الرئيسي** عشان يتضربوا مباشرة في `x` و `y`.',
            'جرّب بالأرقام `S(2, 4)` على النقطة `[3, 3, 1]^T`: الصف الأول `2×3 + 0×3 + 0×1 = 6`، والصف التاني `0×3 + 4×3 + 0×1 = 12`، والصف التالت `0×3 + 0×3 + 1×1 = 1` ← الناتج `[6, 12, 1]^T`!'
          ],
          shortcut: 'إزاحة `T` = حط `tx, ty` في **العمود التالت** (الجمع) · تحجيم `S` = حط `sx, sy` على **القطر الرئيسي** (الضرب)!'
        },
        depth: {
          title: 'مقارنة سريعة بين مصفوفات الـ 3×3 التلاتة الأساسية (احفظها بعيونك!)',
          paragraphs: [
            'في الإزاحة `T(tx, ty)`: القطر كله `1` والمعاملات `tx, ty` في **العمود التالت**.',
            'في الدوران `R(θ)`: البلوك العلوي `2×2` فيه `[[cos θ, -sin θ], [sin θ, cos θ]]` والعمود التالت `[0, 0, 1]^T`.',
            'في التحجيم `S(sx, sy)`: المعاملات `sx, sy` على **القطر الرئيسي** والباقي كله أصفار (مع `1` في الزاوية تحت يمين).'
          ],
          formula: 'T: col 3 = (tx,ty,1)  |  R: top-left 2x2 = [cos,-sin; sin,cos]  |  S: diag = (sx,sy,1)'
        },
        examSpot: {
          tag: 'Final 2026 · Q1.11 & Q2.6',
          items: [
            {
              en: 'Q1.11: Expressing positions in homogeneous coordinates allows us to represent all geometric transformation equations as matrix multiplications.',
              ar: 'الجملة الأولى في سلايد 8 جت بالنص الحرفي في فاينل 2026 Q1.11 — الإجابة: `multiplications`!'
            }
          ]
        }
      },
      {
        num: 9,
        title: 'الصيغة المختصرة للتحجيم ومعكوس مصفوفة التحجيم (Inverse Scaling)',
        enTitle: 'Abbreviated Form & Inverse Scaling Matrix',
        explanation: [
          'ده شرح سلايد 9: هنا بنختصر معادلة المصفوفات في صيغة رمزية نضيفة وسريعة في الكتابة: `P\' = S(sx, sy) · P`، حيث `P` هو متجه النقطة الأصلي و `P\'` النقطة بعد التحجيم و `S(sx, sy)` هي مصفوفة التحجيم `3×3`.',
          'الجزء التاني في السلايد مهم جداً وهو **معكوس مصفوفة التحجيم (`Inverse Scaling Matrix`)**: لو كبّرت جسم مرتين (`sx = 2`) وعايز ترجّعه لحجمه الأصلي، بتضرب في نص (`1/2`). إذن معكوس `S(sx, sy)` بنجيبه بإننا نستبدل `sx` بـ `1/sx` و `sy` بـ `1/sy` (بشرط `sx, sy ≠ 0`).',
          'تنبيه لطيف ومهم جداً على أخطاء مطبعية في نص السلايد الأصلية: في السطر التاني كاتبة `translation matrix` بالخطأ والمقصود `scaling matrix`، وفي آخر سطر كاتبة `Saling` (المقصود `Scaling`) وكاتبة `1/sx and 1/sx` بالخطأ والمقصود الصحيح رياضياً هو **`1/sx` و `1/sy`**!'
        ],
        points: [
          {
            term: "P' = S(sx, sy) · P",
            desc: [
              'الصيغة المختصرة للتحجيم باستخدام المصفوفة `S(sx, sy)` ذات الأبعاد `3×3`.',
              'ملاحظة تصحيحية: كلمة `translation matrix` في السلايد خطأ مطبعي والصواب هو `scaling matrix`.'
            ]
          },
          {
            term: 'Inverse Scaling Matrix: replace sx, sy with 1/sx and 1/sy',
            desc: [
              'معكوس مصفوفة التحجيم هو `S⁻¹(sx, sy) = S(1/sx, 1/sy)`.',
              'تحقق: `S(sx, sy) · S(1/sx, 1/sy) = S(sx·(1/sx), sy·(1/sy)) = S(1, 1) = I` (مصفوفة الوحدة!).',
              'ملاحظة تصحيحية: في السلايد مكتوبة `1/sx and 1/sx` خطأً مطبعياً، والصواب طبعاً `1/sx` و `1/sy`.'
            ]
          }
        ],
        notebook: {
          title: 'Abbreviated Form & Inverse Scaling:',
          lines: [
            {
              en: "Abbreviated scaling equation: P' = S(sx, sy) · P.",
              ar: "الصيغة المختصرة للتحجيم: P' = S(sx, sy) · P."
            },
            {
              en: 'Inverse matrix: S^-1(sx, sy) = S(1/sx, 1/sy).',
              ar: 'معكوس مصفوفة التحجيم يستبدل sx و sy بـ 1/sx و 1/sy.'
            },
            {
              en: 'Check: S(sx, sy) · S(1/sx, 1/sy) = I (Identity).',
              ar: 'حاصل ضرب المصفوفة في معكوسها يعطي مصفوفة الوحدة I.'
            }
          ]
        },
        matrices: [
          {
            label: 'مصفوفة التحجيم ومعكوسها — S(sx, sy) ↔ S⁻¹ = S(1/sx, 1/sy)',
            parts: [
              {
                type: 'mat',
                caption: 'S(sx, sy)',
                cols: 3,
                cells: [
                  { t: 'sx', hl: 'copper' }, '0', '0',
                  '0', { t: 'sy', hl: 'copper' }, '0',
                  '0', '0', '1'
                ]
              },
              { type: 'op', text: '↔' },
              {
                type: 'mat',
                caption: 'S⁻¹ = S(1/sx, 1/sy)',
                cols: 3,
                cells: [
                  { t: '1/sx', hl: 'sage' }, '0', '0',
                  '0', { t: '1/sy', hl: 'sage' }, '0',
                  '0', '0', '1'
                ]
              }
            ],
            note: 'تنبيه خطأ مطبعي في السلايد الأصلية: السلايد كاتبة `1/sx and 1/sx` بالخطأ (وكاتبة `translation` بدل `scaling`) — الصواب الرياضي المؤكّد هو **`1/sx` و `1/sy`**!'
          }
        ],
        easyGuide: {
          title: 'ببساطة وبالأرقام — لو كبّرت ×2، عشان ترجع تضرب في 1/2!',
          analogy: 'لو معاك مبلغ اتضرب في `2` (بقيت ضعفه)، مش هينفع تضربه في `-2` عشان يرجع — لازم تقسم على `2` يعني تضرب في **`1/2`**! ده بالظبط معنى معكوس التحجيم.',
          steps: [
            'افترض كبّرنا النقطة `(4, 10)` بمصفوفة `S(2, 5)` ← بقت `(2×4, 5×10) = (8, 50)`.',
            'عشان نرجّع `(8, 50)` لأصلها، بنقلب كل معامل (`1/sx` و `1/sy`): `S⁻¹ = S(1/2, 1/5)`.',
            'طبّق `S(1/2, 1/5)` على `(8, 50)`: `x = (1/2)×8 = 4` و `y = (1/5)×50 = 10` ← رجعت `(4, 10)` بالظبط!',
            'تحقق بالمصفوفات: `S(2, 5) · S(1/2, 1/5) = S(2×1/2, 5×1/5) = S(1, 1) = I` (مصفوفة الوحدة).'
          ],
          shortcut: 'المعكوس في 3 ثواني: الإزاحة `T` نعكس الإشارة (`-tx, -ty`) · الدوران `R` نعكس الزاوية (`-θ`) · التحجيم `S` نقلب الكسر (`1/sx, 1/sy`)!'
        },
        depth: {
          title: 'جدول معكوس التحويلات الأساسية التلاتة (كلهم في لقطة واحدة!)',
          paragraphs: [
            '1) **معكوس الإزاحة (`Inverse Translation`)**: نعكس إشارة الإزاحة ← `T⁻¹(tx, ty) = T(-tx, -ty)`.',
            '2) **معكوس الدوران (`Inverse Rotation`)**: نعكس إشارة الزاوية (وهو نفسه منقول المصفوفة!) ← `R⁻¹(θ) = R(-θ) = Rᵀ(θ)`، وعشان كده في فاينل 2026 Q2.8: تدوير بزاوية `θ` ثم `-θ` بيدي مصفوفة الوحدة `I`.',
            '3) **معكوس التحجيم (`Inverse Scaling`)**: نقلب المعاملات ← `S⁻¹(sx, sy) = S(1/sx, 1/sy)` (بشرط ألا يساوي أي منهما صفر).'
          ],
          formula: 'T⁻¹ = T(-tx,-ty)   |   R⁻¹ = R(-θ) = Rᵀ(θ)   |   S⁻¹ = S(1/sx, 1/sy)'
        },
        quiz: {
          source: 'Lecture 7 · Slide 9',
          question: 'What is the inverse of the 2D scaling matrix S(2, 5)?',
          options: [
            'S(-2, -5)',
            'S(1/2, 1/5)',
            'S(5, 2)',
            'S(1/2, 1/2)'
          ],
          correct: 1,
          explanation: 'معكوس مصفوفة التحجيم بنجيبه بقلب كل معامل (`1/sx` و `1/sy`) مش بتغيير الإشارة! إذن معكوس `S(2, 5)` هو `S(1/2, 1/5)` لأن `2×(1/2)=1` و `5×(1/5)=1`.'
        }
      },
      {
        num: 10,
        title: 'التحويلات المركّبة (Composite Transformations) وترتيب ضرب المصفوفات',
        enTitle: 'Composite Transformations',
        explanation: [
          'ده شرح سلايد 10: هنا بنبدأ أهم جزء في الفصل الرابع كله وهو **التحويلات المركّبة (`Composite Transformations`)**. في أي لعبة أو برنامج جرافيكس، نادراً ما تعمل تحويل واحد بس — عادة بتعمل سلسلة تحويلات متتالية (مثلاً إزاحة ثم دوران ثم تحجيم).',
          'بفضل الإحداثيات المتجانسة، نقدر نضرب مصفوفات التحويلات الفردية في بعضها الأول عشان نطلع **مصفوفة مركّبة واحدة (`Composite Transformation Matrix`)** `M = M₂ · M₁`، وبعدين نضربها في كل نقط الجسم مرة واحدة بس!',
          'القاعدة الذهبية اللي بيجي عليها أسئلة كل سنة (فاينل 2026 Q1.7 و Q2.2): لما نكتب `P\' = M₂ · M₁ · P`، التطبيق بيتم **من اليمين لليسار** (`M₁` الأول وبعدين `M₂`)! إذن **`T · R`** معناها **دوران أولاً ثم إزاحة** (`Rotate then Translate`). وكمان **الترتيب مهم جداً** لأن ضرب المصفوفات **غير إبدالي (`Not Commutative`)**: بشكل عام `T · R ≠ R · T`!'
        ],
        points: [
          {
            term: 'Composite transformation represent any sequence of transformations.',
            desc: 'التحويل المركّب يمثّل أي تتابع (`sequence`) من تحويلين أو أكتر بيتطبّقوا على نفس الجسم.'
          },
          {
            term: 'Composite transformation matrix = matrix product of individual transformations',
            desc: [
              'بدل ما نحسب النقطة الوسطية بعد كل تحويل، بنضرب المصفوفات الفردية في مصفوفة واحدة `M = Mₙ · ... · M₂ · M₁`.',
              'التطبيق مع متجهات الأعمدة يكون **من اليمين لليسار**: `M₁` الأقرب لـ `P` يتنفذ أولاً.'
            ]
          },
          {
            term: 'First kind: Two successive transformations of the same kind.',
            desc: 'النوع الأول: تحويلان متتاليان من نفس النوع (إزاحتان، أو تحجيمان، أو دورانان) — ودول هنشوفهم في سلايد 11 و 12.'
          },
          {
            term: 'Second kind: Successive transformations of different kinds.',
            desc: 'النوع الثاني: تحويلات متتالية من أنواع مختلفة (زي إزاحة ودوران مع بعض)، وهنا الترتيب حرج لأن الضرب غير إبدالي!'
          }
        ],
        notebook: {
          title: 'Composite Transformations Rules:',
          lines: [
            {
              en: 'Combine any transform sequence into one product matrix M.',
              ar: 'نجمع أي سلسلة تحويلات بضرب مصفوفاتها في مصفوفة واحدة.'
            },
            {
              en: 'Column-vector order is right-to-left: T · R = Rotate then Translate.',
              ar: 'التنفيذ من اليمين لليسار: T · R يعني تدوير ثم إزاحة.'
            },
            {
              en: 'Order matters: matrix multiplication is NOT commutative.',
              ar: 'الترتيب مهم لأن ضرب المصفوفات غير إبدالي.'
            },
            {
              en: 'Two kinds: same-kind successive vs different-kind.',
              ar: 'نوعان: تحويلات متتالية من نفس النوع أو أنواع مختلفة.'
            }
          ]
        },
        easyGuide: {
          title: 'ببساطة وبالأرقام — شوف بعينك ليه الترتيب يغيّر الناتج وليه بنقرأ من اليمين لليسار!',
          analogy: 'زي لما تلبس الشراب الأول وبعدين الجزمة — لو عكست ولبست الجزمة فوق الشراب النتيجة كارثة! وبما إن النقطة `P` قاعدة على **اليمين** في `T · R · P`، فالمصفوفة اللازقة فيها على اليمين (`R`) هي اللي بتلمس `P` وتشتغل الأول!',
          steps: [
            'خد نقطة بسيطة `P = (1, 0)` ومعانا تحويلين: دوران `R(90°)` (بيحوّل `(x, y) → (-y, x)`) وإزاحة `T(2, 0)` (بتزوّد `+2` على `x`).',
            'الترتيب الأول `T(2, 0) · R(90°) · P` (اليمين الأول = دوران ثم إزاحة): الأول `R(90°)` يدور `(1, 0)` تبقى `(0, 1)` ← ثم `T(2, 0)` يزيحها `+2` في `x` فتطلع **`(2, 1)`**.',
            'الترتيب التاني `R(90°) · T(2, 0) · P` (اليمين الأول = إزاحة ثم دوران): الأول `T(2, 0)` يزيح `(1, 0)` تبقى `(3, 0)` ← ثم `R(90°)` يدور `(3, 0)` فتطلع **`(0, 3)`**!',
            'قارن الناتجين: `(2, 1) ≠ (0, 3)` تماماً — وده بيثبت إن ضرب المصفوفات **غير إبدالي (`Not Commutative`)**!'
          ],
          shortcut: 'قاعدة قراءة المصفوفات: الأقرب لـ `P` (على اليمين) يتنفذ أولاً! يبقى `T · R` = دوّر الأول (`R`) ثم أزِح (`T`)، و `T · R ≠ R · T`!'
        },
        depth: {
          title: 'إثبات بالأرقام ليه T · R ≠ R · T (عدم الإبدال في ضرب المصفوفات)!',
          paragraphs: [
            'خد النقطة `P = (1, 0)` وجرّب عليها دوران `R(90°)` وإزاحة `T(2, 0)` بالترتيبين:',
            '• لو طبّقت **`T · R`** (دوران 90° أولاً ثم إزاحة `(2, 0)`): النقطة `(1, 0)` تدور 90° تبقى `(0, 1)`، ثم تتزاح `+2` في `x` تبقى **`(2, 1)`**.',
            '• لو طبّقت **`R · T`** (إزاحة `(2, 0)` أولاً ثم دوران 90°): النقطة `(1, 0)` تتزاح تبقى `(3, 0)`، ثم تدور 90° تبقى **`(0, 3)`**!',
            'شايف الفرق؟ `(2, 1) ≠ (0, 3)` تماماً! وعشان كده لو عندك شكل فيه 10,000 نقطة، ضرب المصفوفات مرة واحدة بالترتيب الصح بيوفر آلاف العمليات وبيضمن النتيجة الصح.'
          ],
          formula: "P' = M_n · ... · M_2 · M_1 · P   (M_1 applied FIRST)   |   A · B ≠ B · A"
        },
        examSpot: {
          tag: 'Final 2026 · Q1.7 & Q2.2',
          items: [
            {
              en: 'Q1.7: Composite transformation T · R means -> Rotate then translate.',
              ar: 'لأن `P\' = T · R · P = T · (R · P)` فالمصفوفة اليمين `R` بتتضرب في `P` الأول، وبعدين `T`!'
            },
            {
              en: 'Q2.2: The order of composite transformations is important because matrix multiplication is not -> Commutative.',
              ar: 'أكمل مشهور جداً في الامتحانات: ضرب المصفوفات غير إبدالي (`Not commutative`).'
            }
          ]
        },
        quiz: {
          source: 'Final 2026 · Q1.7',
          question: 'With column-vector representation P\' = M · P, the composite transformation T · R means:',
          options: [
            'Scale then rotate',
            'Translate then rotate',
            'Rotate then translate',
            'Rotate then scale'
          ],
          correct: 2,
          explanation: 'مع متجهات الأعمدة `P\' = T · R · P = T · (R · P)`، التحويل الأقرب للنقطة (على اليمين) بيتطبق أولاً؛ إذن نطبّق `R` (الدوران) أولاً ثم `T` (الإزاحة): `Rotate then translate`.'
        }
      },
      {
        num: 11,
        title: 'النوع الأول: إزاحتان متتاليتان (Additive) وتحجيمان متتاليان (Multiplicative)',
        enTitle: 'Two Successive Translations & Two Successive Scalings',
        explanation: [
          'ده شرح سلايد 11: هنا بندرس أول حالتين من النوع الأول (تحويلان متتاليان من نفس النوع):',
          'أولاً **إزاحتان متتاليتان (`Two successive translations`)**: لما تضرب مصفوفة `T(tx1, ty1)` في `T(tx2, ty2)`، بتلاقي الناتج مصفوفة إزاحة واحدة فيها **`tx1 + tx2`** و **`ty1 + ty2`**. يعني الإزاحات المتتالية **جمعية (`Additive`)** — وكمان إبدالية لأن الجمع إبدالي!',
          'ثانياً **تحجيمان متتاليان (`Two successive scalings`)**: لما تضرب مصفوفة `S(sx1, sy1)` في `S(sx2, sy2)`، بتلاقي الناتج مصفوفة تحجيم واحدة فيها **`sx1 · sx2`** و **`sy1 · sy2`**. يعني عمليات التحجيم المتتالية **ضربية (`Multiplicative`)** — مش جمعية! (مثلاً تكبير ×2 ثم تكبير ×3 يساوي تكبير ×6 مش ×5!).'
        ],
        points: [
          {
            term: 'T(tx1, ty1) · T(tx2, ty2) = T(tx1 + tx2, ty1 + ty2)',
            desc: [
              'عند ضرب مصفوفتي الإزاحة: العنصر `(1,3)` يساوي `1·tx2 + 0·ty2 + tx1·1 = tx1 + tx2`.',
              'والعنصر `(2,3)` يساوي `0·tx2 + 1·ty2 + ty1·1 = ty1 + ty2` ← إذن الإزاحات المتتالية **تجميعية (`Additive`)**.'
            ]
          },
          {
            term: 'S(sx1, sy1) · S(sx2, sy2) = S(sx1 · sx2, sy1 · sy2)',
            desc: [
              'عند ضرب مصفوفتي التحجيم القطريتين: العنصر `(1,1)` يساوي `sx1 · sx2` والعنصر `(2,2)` يساوي `sy1 · sy2`.',
              'إذن عمليات التحجيم المتتالية **ضربية (`Multiplicative`)** (وممكن التبديل بين تحجيمين فقط لأن الضرب العددي إبدالي).'
            ]
          }
        ],
        notebook: {
          title: 'Successive Translations & Scalings:',
          lines: [
            { isGroup: true, en: '2 Same-Kind Composite Laws:', ar: 'قانونا تركيب التحويلات من نفس النوع:' },
            {
              en: 'T(tx1, ty1) · T(tx2, ty2) = T(tx1 + tx2, ty1 + ty2).',
              ar: 'ضرب إزاحتين يعطي إزاحة بمجموع المركبات.'
            },
            {
              en: 'Successive translations are ADDITIVE.',
              ar: 'عمليات الإزاحة المتتالية جمعية (Additive).'
            },
            {
              en: 'S(sx1, sy1) · S(sx2, sy2) = S(sx1·sx2, sy1·sy2).',
              ar: 'ضرب تحجيمين يعطي تحجيماً بحاصل ضرب المعاملات.'
            },
            {
              en: 'Successive scalings are MULTIPLICATIVE.',
              ar: 'عمليات التحجيم المتتالية ضربية (Multiplicative).'
            }
          ]
        },
        matrices: [
          {
            label: '1) إزاحتان متتاليتان = جمع (Additive) — T(tx1, ty1) × T(tx2, ty2)',
            parts: [
              {
                type: 'mat',
                caption: 'T(tx1, ty1)',
                cols: 3,
                cells: [
                  '1', '0', { t: 'tx1', hl: 'amber' },
                  '0', '1', { t: 'ty1', hl: 'amber' },
                  '0', '0', '1'
                ]
              },
              { type: 'op', text: '×' },
              {
                type: 'mat',
                caption: 'T(tx2, ty2)',
                cols: 3,
                cells: [
                  '1', '0', { t: 'tx2', hl: 'copper' },
                  '0', '1', { t: 'ty2', hl: 'copper' },
                  '0', '0', '1'
                ]
              },
              { type: 'op', text: '=' },
              {
                type: 'mat',
                caption: 'T(tx1+tx2, ty1+ty2)',
                cols: 3,
                cells: [
                  '1', '0', { t: 'tx1+tx2', hl: 'sage' },
                  '0', '1', { t: 'ty1+ty2', hl: 'sage' },
                  '0', '0', '1'
                ]
              }
            ],
            note: 'الصف 1 × العمود 3 = `1·tx2 + 0·ty2 + tx1·1 = tx1 + tx2` ← إذن الإزاحات المتتالية **تتجمع (`Additive`)**!'
          },
          {
            label: '2) تحجيمان متتاليان = ضرب (Multiplicative) — S(sx1, sy1) × S(sx2, sy2)',
            parts: [
              {
                type: 'mat',
                caption: 'S(sx1, sy1)',
                cols: 3,
                cells: [
                  { t: 'sx1', hl: 'amber' }, '0', '0',
                  '0', { t: 'sy1', hl: 'amber' }, '0',
                  '0', '0', '1'
                ]
              },
              { type: 'op', text: '×' },
              {
                type: 'mat',
                caption: 'S(sx2, sy2)',
                cols: 3,
                cells: [
                  { t: 'sx2', hl: 'copper' }, '0', '0',
                  '0', { t: 'sy2', hl: 'copper' }, '0',
                  '0', '0', '1'
                ]
              },
              { type: 'op', text: '=' },
              {
                type: 'mat',
                caption: 'S(sx1·sx2, sy1·sy2)',
                cols: 3,
                cells: [
                  { t: 'sx1·sx2', hl: 'sage' }, '0', '0',
                  '0', { t: 'sy1·sy2', hl: 'sage' }, '0',
                  '0', '0', '1'
                ]
              }
            ],
            note: 'الصف 1 × العمود 1 = `sx1·sx2` والصف 2 × العمود 2 = `sy1·sy2` ← إذن التحجيم المتتالي **ينضرب (`Multiplicative`)**!'
          }
        ],
        easyGuide: {
          title: 'ببساطة وبالأرقام — التكبير مرتين ×2 ثم ×3 = ×6 مش ×5!',
          analogy: 'لو مشيت خطوتين يمين ثم 3 خطوات يمين ← إجمالي المشي `2 + 3 = 5` (جمع). لكن لو كبّرت صورة مرتين (`×2`) وبعدين كبّرت الناتج 3 مرات (`×3`) ← كبرت `2 × 3 = 6` مرات مش `5`!',
          steps: [
            'إزاحتان بالأرقام: `T(2, 1) · T(3, 4)` ← اجمع `x` مع `x` و `y` مع `y`: `T(2+3, 1+4) = T(5, 5)` (`Additive`).',
            'تحجيمان بالأرقام: `S(2, 2) · S(3, 3)` ← اضرب `sx` في `sx` و `sy` في `sy`: `S(2×3, 2×3) = S(6, 6)` (`Multiplicative`) — مش `S(5, 5)` أبداً!',
            'جربها على النقطة `(1, 1)`: بعد `S(2, 2)` تبقى `(2, 2)`، وبعد `S(3, 3)` تبقى `(6, 6)` — نفس نتيجة `S(6, 6)` مرة واحدة!'
          ],
          shortcut: 'في الـ MCQ: الإزاحة `T` = `Additive` (جمع) · الدوران `R` = `Additive` (جمع) · التحجيم `S` الوحيد اللي `Multiplicative` (ضرب)!'
        },
        depth: {
          title: 'ملخص الجمعية والضربية والإبدال للتحويلات المتتالية من نفس النوع',
          paragraphs: [
            'دايماً في الـ MCQ بييجي يقارن بين التلاتة دول، فاحفظ الجدول ده زي اسمك:',
            '• **Two successive Translations** ← **`Additive`** (`tx1 + tx2, ty1 + ty2`) ← إبدالي (`T1·T2 = T2·T1`).',
            '• **Two successive Rotations** ← **`Additive`** (`θ + β`) ← إبدالي (`R1·R2 = R2·R1`).',
            '• **Two successive Scalings** ← **`Multiplicative`** (`sx1·sx2, sy1·sy2`) ← إبدالي (`S1·S2 = S2·S1`).',
            'خلي بالك: التحويلان المتتاليان من **نفس النوع** إبداليان (`Commutative`)، لكن تحويلان من **نوعين مختلفين** (زي `T` و `R` أو `S` و `R`) **غير إبداليين** بشكل عام (إلا في حالة خاصة واحدة: `Uniform Scaling` مع `Rotation` بيكونوا إبداليين!).'
          ],
          formula: 'T: Additive  |  R: Additive  |  S: Multiplicative'
        },
        examSpot: {
          tag: 'Classic MCQ · Additive vs Multiplicative',
          items: [
            {
              en: 'Successive Translations = Additive · Successive Rotations = Additive · Successive Scalings = Multiplicative.',
              ar: 'لا تتلخبط أبداً في الـ MCQ: الإزاحة والدوران `Additive` (جمع)، والتحجيم الوحيد اللي `Multiplicative` (ضرب)!'
            }
          ]
        }
      },
      {
        num: 12,
        title: 'دورانان متتاليان (Successive Rotations are Additive) — إثبات الفاينل!',
        enTitle: 'Two Successive Rotations',
        explanation: [
          'ده شرح سلايد 12: دي من أهم سلايدات المنهج كله لأنها جت **سؤال إثبات مقالي مباشر في فاينل 2026 Q4.1 (بـ 3 درجات!)** وجت اختياري في فاينل 2024 Q15!',
          'لو دوّرت جسم بزاوية `β` وبعدين دوّرته بزاوية `θ` حول نقطة الأصل، ضرب المصفوفتين `R(θ) · R(β)` بيطلع مصفوفة دوران واحدة بالظبط بزاوية **`θ + β`**!',
          'السر الرياضي بسيط جداً: لما تضرب صف في عمود، العناصر بتطلع على شكل متطابقتي جمع زاويتين من حساب المثلثات (`cos(θ+β)` و `sin(θ+β)`). إذن الدورات المتتالية **جمعية (`Additive`)**!'
        ],
        points: [
          {
            term: 'R(θ) · R(β) = R(θ + β)',
            desc: [
              'ضرب مصفوفتي دوران حول الأصل يكافئ مصفوفة دوران واحدة بزاوية `θ + β`.',
              'الصف 1 × العمود 1: `cos θ · cos β - sin θ · sin β = cos(θ + β)`.',
              'الصف 1 × العمود 2: `-cos θ · sin β - sin θ · cos β = -sin(θ + β)`.',
              'الصف 2 × العمود 1: `sin θ · cos β + cos θ · sin β = sin(θ + β)`.',
              'الصف 2 × العمود 2: `-sin θ · sin β + cos θ · cos β = cos(θ + β)`.'
            ]
          },
          {
            term: 'Special Case: R(-θ) · R(θ) = R(0) = I',
            desc: 'لو كانت الزاوية التانية `-θ`، مجموع الزاويتين يساوي `0`، ومصفوفة `R(0)` هي مصفوفة الوحدة `I` (فاينل 2026 Q2.8!).'
          }
        ],
        notebook: {
          title: 'Successive Rotations Proof (Final 2026 Q4.1):',
          lines: [
            {
              en: 'R(θ) · R(β) = R(θ + β) -> rotations are ADDITIVE.',
              ar: 'دورانان متتاليان يكافئان دوراناً بمجموع الزاويتين.'
            },
            {
              en: 'cos(θ+β) = cos θ cos β - sin θ sin β.',
              ar: 'متطابقة جيب التمام تعطي عنصري القطر الرئيسي.'
            },
            {
              en: 'sin(θ+β) = sin θ cos β + cos θ sin β.',
              ar: 'متطابقة الجيب تعطي العنصرين خارج القطر.'
            },
            {
              en: 'Special case: R(-θ) · R(θ) = R(0) = Identity (I).',
              ar: 'حالة خاصة: الدوران بـ θ ثم -θ يعطي مصفوفة الوحدة.'
            }
          ]
        },
        matrices: [
          {
            label: 'إثبات فاينل 2026 Q4.1 [3 درجات] — R(θ) × R(β) = R(θ + β)',
            parts: [
              {
                type: 'mat',
                caption: 'R(θ)',
                cols: 3,
                cells: [
                  { t: 'cos θ', hl: 'amber' }, { t: '-sin θ', hl: 'amber' }, '0',
                  { t: 'sin θ', hl: 'copper' }, { t: 'cos θ', hl: 'copper' }, '0',
                  '0', '0', '1'
                ]
              },
              { type: 'op', text: '×' },
              {
                type: 'mat',
                caption: 'R(β)',
                cols: 3,
                cells: [
                  { t: 'cos β', hl: 'amber' }, { t: '-sin β', hl: 'copper' }, '0',
                  { t: 'sin β', hl: 'amber' }, { t: 'cos β', hl: 'copper' }, '0',
                  '0', '0', '1'
                ]
              },
              { type: 'op', text: '=' },
              {
                type: 'mat',
                caption: 'R(θ + β)',
                cols: 3,
                cells: [
                  { t: 'cos(θ+β)', hl: 'sage' }, { t: '-sin(θ+β)', hl: 'sage' }, '0',
                  { t: 'sin(θ+β)', hl: 'sage' }, { t: 'cos(θ+β)', hl: 'sage' }, '0',
                  '0', '0', '1'
                ]
              }
            ],
            note: 'البلوك `2×2` العلوي بيطلع من ضرب صف × عمود ثم تطبيق متطابقتي `cos(θ+β)` و `sin(θ+β)`، والصف والعمود التالت يفضلوا `[0, 0, 1]` زي ما هما!'
          }
        ],
        easyGuide: {
          title: 'ببساطة — ازاي تكتب إثبات Final 2026 Q4.1 (3 درجات) من ذاكرتك خلية بخلية؟',
          analogy: 'لو لفّيت عجلة `30°` وبعدين لفّيتها `60°` ← أكيد لفّت `30° + 60° = 90°`! المصفوفة بس بتثبت البديهية دي بـ 4 عمليات ضرب صف × عمود.',
          steps: [
            'خلية `(Row 1 × Col 1)`: اضرب `[cos θ, -sin θ, 0]` في `[cos β, sin β, 0]^T` ← يطلع `cos θ·cos β - sin θ·sin β = cos(θ + β)`.',
            'خلية `(Row 1 × Col 2)`: اضرب `[cos θ, -sin θ, 0]` في `[-sin β, cos β, 0]^T` ← يطلع `-cos θ·sin β - sin θ·cos β = -(sin θ·cos β + cos θ·sin β) = -sin(θ + β)`.',
            'خلية `(Row 2 × Col 1)`: اضرب `[sin θ, cos θ, 0]` في `[cos β, sin β, 0]^T` ← يطلع `sin θ·cos β + cos θ·sin β = sin(θ + β)`.',
            'خلية `(Row 2 × Col 2)`: اضرب `[sin θ, cos θ, 0]` في `[-sin β, cos β, 0]^T` ← يطلع `-sin θ·sin β + cos θ·cos β = cos(θ + β)` — والصف/العمود 3 يدّوا `0, 0, 1`!',
            'جملة الختام للدرجة النهائية: `Therefore R(θ) · R(β) = R(θ + β), so successive rotations are additive.` (ولما `β = -θ` ← `R(0) = I`).'
          ],
          shortcut: 'افتكر المتطابقتين بس: `cos(θ+β) = cc - ss` (في القطر) و `sin(θ+β) = sc + cs` (خارج القطر، وسالب فوق) ← تضمن 3 درجات في دقيقتين!'
        },
        depth: {
          title: 'إزاي تكتب إثبات Final 2026 Q4.1 وتاخد الـ 3 درجات كاملين؟',
          paragraphs: [
            '1) اكتب المصفوفتين `R(θ)` و `R(β)` بصيغة `3×3` متجانسة واضربهم في بعض صف × عمود.',
            '2) اكتب ناتج كل عنصر من الـ 4 عناصر في البلوك `2×2` العلوي قبل التبسيط، واذكر إن الصف التالت `[0, 0, 1]` والعمود التالت `[0, 0, 1]^T`.',
            '3) طبّق المتطابقتين المثلثيتين واكتب المصفوفة النهائية `R(θ + β)`، وفي الآخر اكتب سطر الخاتمة: `Therefore, R(θ) · R(β) = R(θ + β), so successive rotations are additive (Q.E.D.)`.'
          ],
          formula: 'R(θ) · R(β) = [[cos(θ+β), -sin(θ+β), 0], [sin(θ+β), cos(θ+β), 0], [0, 0, 1]]'
        },
        examSpot: {
          tag: 'Final 2026 · Q4.1 & Q2.8 · Final 2024 Q15',
          items: [
            {
              en: 'Final 2026 Q4.1 [3 Marks]: Proof That Successive Rotations are Additive.',
              ar: 'إثبات مقالي كامل مباشر من سلايد 12: اضرب `R(θ)·R(β)` وطبّق متطابقتي `cos(θ+β)` و `sin(θ+β)`.'
            },
            {
              en: 'Final 2026 Q2.8: Rotating an object by θ and then by -θ yields the Identity matrix.',
              ar: 'تطبيق مباشر على نفس السلايد: `R(-θ)·R(θ) = R(0) = I`.'
            },
            {
              en: 'Final 2024 Q15: Two consecutive rotation transformations r1 and r2 are -> Additive.',
              ar: 'اختياري مباشر ومضمون: الدوران المتتالي `Additive`.'
            }
          ]
        },
        quiz: {
          source: 'Final 2024 · Q15 & Final 2026 · Q2.8',
          question: 'Two successive 2D rotations R(θ) and R(β) about the origin are ______, and R(-θ) · R(θ) equals ______:',
          options: [
            'Multiplicative ; Zero matrix',
            'Additive ; Identity matrix',
            'Subtractive ; Translation matrix',
            'Multiplicative ; Identity matrix'
          ],
          correct: 1,
          explanation: 'لأن `R(θ) · R(β) = R(θ + β)` فالدورانان المتتاليان جمعيان (`Additive`)، ولما نضع `β = -θ` نحصل على `R(0)` وهي مصفوفة الوحدة (`Identity matrix`).'
        }
      },
      {
        num: 13,
        title: 'النوع الثاني: تجميع التحويلات المختلفة — مقدمة الدوران حول Pivot Point',
        enTitle: 'Concatenation of Transformations & General Pivot-Point Rotation',
        explanation: [
          'ده شرح سلايد 13: دلوقتي ندخل في النوع التاني من التحويلات المركّبة وهو تجميع تحويلات من أنواع مختلفة، واللي بنسمّيه كمان **`Concatenation of Transformations`**.',
          'أشهر وأهم مثال عليه هو **الدوران العام حول نقطة ارتكاز اختيارية (`General Pivot-Point Rotation`)**: مكتبة الجرافيكس بتديك دالة دوران جاهزة حول نقطة الأصل `(0, 0)` بس، طب لو عايز تلفّ جسم حول نقطة تانية `(xc, yc)` (زي مفصلة باب أو مركز عجلة) تعمل إيه؟',
          'العبقرية هنا إننا بننفذ تسلسل شهير من 3 خطوات اسمه **`translate - rotate - translate`**: ننقل نقطة الارتكاز للأصل، نلفّ حول الأصل، وبعدين نرجّع نقطة الارتكاز لمكانها الأصلي!'
        ],
        points: [
          {
            term: 'Concatenation of Transformations',
            desc: 'هو الاسم التاني للتحويل المركّب من أنواع مختلفة (يعني ربط مصفوفات تحويلات مختلفة بضربها في بعض).'
          },
          {
            term: 'Example: Derive the matrix representation of the General Pivot-Point Rotation.',
            desc: 'الهدف اشتقاق مصفوفة `3×3` واحدة تلفّ أي نقطة حول نقطة ارتكاز `(xc, yc)` (أو `(xr, yr)` في بعض الكتب).'
          },
          {
            term: 'Sequence of translate-rotate-translate operations about pivot (xc, yc)',
            desc: 'لو مكتبة الرسم بتوفّر الدوران حول الأصل فقط، نقدر نحاكي الدوران حول أي نقطة `(xc, yc)` بتتابع: إزاحة ← دوران ← إزاحة عكسية.'
          }
        ],
        notebook: {
          title: 'Concatenation & Pivot-Point Idea:',
          lines: [
            {
              en: 'Different-kind composites are called Concatenation.',
              ar: 'التحويلات المركّبة المختلفة تُسمّى Concatenation.'
            },
            {
              en: 'Pivot-point rotation revolves about any point (xc, yc).',
              ar: 'الدوران حول نقطة ارتكاز يدور الجسم حول أي (xc, yc).'
            },
            {
              en: 'Uses 3 steps: translate -> rotate -> translate back.',
              ar: 'يتم بـ 3 خطوات: إزاحة ثم دوران ثم إزاحة راجعة.'
            }
          ]
        },
        depth: {
          title: 'نفس فكرة الـ 3 خطوات بتحل مسألتين تانيين في الامتحان: Fixed-Point Scaling و Directional Scaling!',
          paragraphs: [
            '1) **التحجيم حول نقطة ثابتة (`General Fixed-Point Scaling`)**: لو عايز تكبّر شكل حول نقطة ثابتة `(xf, yf)` عشان ما يتزحزحش من مكانه، بتعمل نفس فكرة الـ Pivot بالظبط بس بتحط `S` بدل `R`: **`M = T(xf, yf) · S(sx, sy) · T(-xf, -yf)`**!',
            '2) **التحجيم في اتجاه مائل (`Directional Scaling` — فاينل 2024 Q26–Q33!)**: لو عايز تمطّ جسم (مثلاً مربع الوحدة) بمحاذاة قطر مائل بزاوية `θ` (زي القطر `y = x` حيث `θ = 45°`)، بتعمل 3 خطوات مشابهة: تلفّ القطر لينطبق على محور الإحداثيات (`R(θ)` أو `R(-θ)` حسب أي محور هتمد عليه)، ثم تعمل `S(s1, s2)`، ثم تلفّ راجع للوضع الأصلي! في مسألة فاينل 2024 (تمديد المربع على القطر `y = x` بـ `sx=1, sy=2`، `θ = 45°`): **`M = R(-45°) · S(1, 2) · R(45°)`** وبتطلع `[[3/2, 1/2, 0], [1/2, 3/2, 0], [0, 0, 1]]`!'
          ],
          formula: 'Fixed-Point: T(xf,yf)·S(sx,sy)·T(-xf,-yf)   |   Directional: R(-θ)·S(s1,s2)·R(θ)'
        },
        examSpot: {
          tag: 'Final 2026 Q2.4 · Final 2024 Q26–Q33',
          items: [
            {
              en: 'Final 2024 (Q26–Q33): Stretch unit square along diagonal (0,0)-(1,1) with sx=1, sy=2 -> M = R(-45°)·S(1,2)·R(45°) = [[3/2, 1/2, 0], [1/2, 3/2, 0], [0, 0, 1]].',
              ar: 'مسألة الـ 8 أسئلة في فاينل 2024 مبنية على نفس فكرة التركيب (`R(-θ)·S·R(θ)`): تدوير لمحاذاة القطر ← تحجيم ← تدوير عكسي!'
            }
          ]
        }
      },
      {
        num: 14,
        title: 'الخطوات التلاتة للدوران حول نقطة ارتكاز (Pivot-Point Rotation Steps)',
        enTitle: 'Three Steps of General Pivot-Point Rotation',
        explanation: [
          'ده شرح سلايد 14: هنا السلايد بتفصّل خطوات الـ `translate - rotate - translate` التلاتة بترتيب تنفيذهم على الجسم:',
          'الخطوة 1: نزيح الجسم كله بمقدار `(-xc, -yc)` عشان نقطة الارتكاز `(xc, yc)` تروح وتقعد بالظبط على نقطة الأصل `(0, 0)`. الخطوة 2: ندور الجسم بالزاوية المطلوبة `θ` حول نقطة الأصل (`R(θ)`). الخطوة 3: نزيح الجسم راجع بمقدار `(+xc, +yc)` عشان نقطة الارتكاز ترجع لمكانها الأصلي بالظبط!',
          'انتبه لأخطر فخ في الامتحانات: خطوة 1 هي `T(-xc, -yc)` وخطوة 3 هي `T(xc, yc)`، لكن لما تكتب **معادلة ضرب المصفوفات** بنرتّبهم من **اليمين لليسار** فتبقى **`M = T(xc, yc) · R(θ) · T(-xc, -yc)`** — الإزاحة السالبة على اليمين والموجبة على الشمال!'
        ],
        points: [
          {
            term: '1. Translate the object so that the pivot-point position is moved to the coordinate origin.',
            desc: 'الخطوة الأولى (تُكتب أقصى اليمين في الضرب): مصفوفة `T(-xc, -yc)` عشان تنقل `(xc, yc)` إلى `(0, 0)`.'
          },
          {
            term: '2. Rotate the object about the coordinate origin.',
            desc: 'الخطوة الثانية (في المنتصف): مصفوفة الدوران القياسية `R(θ)` حول نقطة الأصل.'
          },
          {
            term: '3. Translate the object so that the pivot point is returned to its original position.',
            desc: 'الخطوة الثالثة (تُكتب أقصى اليسار في الضرب): مصفوفة `T(xc, yc)` لترجيع نقطة الارتكاز إلى `(xc, yc)`.'
          }
        ],
        notebook: {
          title: 'Pivot-Point 3 Steps & Matrix Order:',
          lines: [
            { isGroup: true, en: '3 Pivot-Rotation Steps:', ar: 'الخطوات الثلاث للدوران حول نقطة محورية:' },
            {
              en: 'Step 1: Translate pivot (xc, yc) to origin -> T(-xc, -yc).',
              ar: 'إزاحة نقطة الارتكاز لنقطة الأصل بـ T(-xc, -yc).'
            },
            {
              en: 'Step 2: Rotate about origin -> R(θ).',
              ar: 'تدوير الجسم حول الأصل بـ R(θ).'
            },
            {
              en: 'Step 3: Translate pivot back -> T(xc, yc).',
              ar: 'إرجاع نقطة الارتكاز لمكانها بـ T(xc, yc).'
            },
            {
              endGroup: true,
              en: 'Matrix order: M = T(xc, yc) · R(θ) · T(-xc, -yc).',
              ar: 'ترتيب المصفوفات: T(xc,yc) · R(θ) · T(-xc,-yc).'
            }
          ]
        },
        easyGuide: {
          title: 'ببساطة وبالأرقام — دوّر النقطة (3, 1) بزاوية 90° حول نقطة الارتكاز (1, 1)!',
          analogy: 'تخيّل عندك مسمار متثبت في الترابيزة عند `(1, 1)` ومش عارف تلفّ الورقة غير عند `(0, 0)` — اسحب الورقة بحيث المسمار يروح على `(0, 0)`، لفّ الورقة `90°`، وبعدين رجّع المسمار مكانه `(1, 1)`!',
          steps: [
            'المعطيات: النقطة `P = (3, 1)`، نقطة الارتكاز `Pivot = (1, 1)`، الزاوية `θ = 90°`.',
            'الخطوة 1 — ودّي الـ Pivot للأصل بـ `T(-1, -1)`: اطرح `(1, 1)` من `(3, 1)` ← `(3-1, 1-1) = (2, 0)`.',
            'الخطوة 2 — دوّر `90°` عكس عقارب الساعة حول الأصل (`(x, y) → (-y, x)`): النقطة `(2, 0)` تدور وتبقى `(0, 2)`.',
            'الخطوة 3 — رجّع الـ Pivot لمكانه بـ `T(+1, +1)`: اجمع `(1, 1)` على `(0, 2)` ← `(0+1, 2+1) = (1, 3)`! (شوف بالعين: `(3, 1)` كانت يمين `(1, 1)` بمسافة `2`، لما دارت `90°` بقت فوق `(1, 1)` بمسافة `2` عند `(1, 3)`!).'
          ],
          shortcut: 'في المعادلة اكتب الخطوات من **اليمين لليسار**: `M = T(+xc, +yc) · R(θ) · T(-xc, -yc)` — السالب على اليمين (أول خطوة) والموجب على الشمال (آخر خطوة)!'
        },
        examSpot: {
          tag: 'Final 2026 · Q2.4',
          items: [
            {
              en: 'Q2.4: To rotate a point around an arbitrary pivot (not the origin), you must first [translate] the point, then rotate, then [translate] back.',
              ar: 'سؤال أكمل رسمي من سلايد 14 بالنص — الكلمتان هما `translate` ثم `translate`!'
            }
          ]
        },
        quiz: {
          source: 'Lecture 7 · Slide 14–15',
          question: 'Which composite matrix rotates an object by θ about an arbitrary pivot point (xr, yr) using column vectors?',
          options: [
            'T(-xr, -yr) · R(θ) · T(xr, yr)',
            'T(xr, yr) · R(θ) · T(-xr, -yr)',
            'R(θ) · T(xr, yr) · T(-xr, -yr)',
            'T(xr, yr) · T(-xr, -yr) · R(θ)'
          ],
          correct: 1,
          explanation: 'لأن الضرب يتطبق من اليمين لليسار: نطبّق `T(-xr, -yr)` أولاً (على اليمين) لنقل الـ pivot للأصل، ثم `R(θ)` في النص، ثم `T(xr, yr)` أخيراً (على اليسار) لإرجاعه ← `T(xr, yr) · R(θ) · T(-xr, -yr)`.'
        }
      },
      {
        num: 15,
        title: 'اشتقاق المصفوفة النهائية للدوران حول Pivot Point',
        enTitle: 'Composite Matrix for General Pivot-Point Rotation',
        explanation: [
          'ده شرح سلايد 15: هنا بنضرب المصفوفات التلاتة بتاعة سلايد 14 في بعض فعلياً عشان نطلع بمصفوفة واحدة جاهزة لأي مسألة دوران حول `(xc, yc)`.',
          'بص على المصفوفة الناتجة تحت: البلوك العلوي `2×2` فضل هو نفسه مصفوفة الدوران `[[cos θ, -sin θ], [sin θ, cos θ]]` ما تغيّرش! التغيير كله حصل في **العمود التالت** بس (اللي بيجمع تأثير الإزاحتين مع الدوران):',
          'الصف الأول عمود 3 بقى **`xc(1 - cos θ) + yc · sin θ`**، والصف التاني عمود 3 بقى **`yc(1 - cos θ) - xc · sin θ`**. لاحظ الإشارات بعناية: فوق **`+ yc sin θ`** وتحت **`- xc sin θ`**! ولو حطيت `xc = 0, yc = 0` العمود التالت يرجع أصفار وتتحول لدوران حول الأصل!'
        ],
        points: [
          {
            term: 'T(xc, yc) · R(θ) · T(-xc, -yc)',
            desc: 'الترتيب الصحيح لضرب المصفوفات التلاتة: `T(+xc,+yc)` يساراً، `R(θ)` وسطاً، و `T(-xc,-yc)` يميناً.'
          },
          {
            term: 'Row 1, Col 3 = xc(1 - cos θ) + yc · sin θ',
            desc: 'ده مقدار الإزاحة الصافية في `x` بعد دمج الإزاحتين مع الدوران؛ تأكد من إشارة `+` قبل `yc sin θ`.'
          },
          {
            term: 'Row 2, Col 3 = yc(1 - cos θ) - xc · sin θ',
            desc: 'ده مقدار الإزاحة الصافية في `y`؛ تأكد من إشارة `-` قبل `xc sin θ`.'
          },
          {
            term: 'Quick Sanity Check: substitute P = (xc, yc)',
            desc: [
              'لو عوّضت بالنقطة `(xc, yc)` نفسها في المصفوفة الناتجة:',
              '`x\' = xc·cos θ - yc·sin θ + xc - xc·cos θ + yc·sin θ = xc` — فعلاً نقطة الارتكاز ما بتتحركش من مكانها!'
            ]
          }
        ],
        notebook: {
          title: 'General Pivot-Point Matrix Formula:',
          lines: [
            {
              en: 'M = T(xc, yc) · R(θ) · T(-xc, -yc).',
              ar: 'مصفوفة الدوران حول نقطة ارتكاز (xc, yc).'
            },
            {
              en: 'Top-left 2x2 stays standard R(θ).',
              ar: 'الجزء العلوي 2×2 يبقى نفس مصفوفة الدوران R(θ).'
            },
            {
              en: 'Col 3, Row 1: xc(1 - cos θ) + yc·sin θ.',
              ar: 'العمود الثالث صف 1: xc(1 - cos θ) + yc·sin θ.'
            },
            {
              en: 'Col 3, Row 2: yc(1 - cos θ) - xc·sin θ.',
              ar: 'العمود الثالث صف 2: yc(1 - cos θ) - xc·sin θ.'
            }
          ]
        },
        matrices: [
          {
            label: 'ضرب المصفوفات التلاتة للدوران حول Pivot — T(xc, yc) × R(θ) × T(-xc, -yc)',
            parts: [
              {
                type: 'mat',
                caption: 'T(xc, yc)',
                cols: 3,
                cells: [
                  '1', '0', { t: 'xc', hl: 'amber' },
                  '0', '1', { t: 'yc', hl: 'amber' },
                  '0', '0', '1'
                ]
              },
              { type: 'op', text: '×' },
              {
                type: 'mat',
                caption: 'R(θ)',
                cols: 3,
                cells: [
                  'cos θ', '-sin θ', '0',
                  'sin θ', 'cos θ', '0',
                  '0', '0', '1'
                ]
              },
              { type: 'op', text: '×' },
              {
                type: 'mat',
                caption: 'T(-xc, -yc)',
                cols: 3,
                cells: [
                  '1', '0', { t: '-xc', hl: 'copper' },
                  '0', '1', { t: '-yc', hl: 'copper' },
                  '0', '0', '1'
                ]
              }
            ],
            note: 'رتّبنا الـ 3 مصفوفات من اليمين لليسار: الأول `T(-xc, -yc)` (أقصى اليمين) ← ثم `R(θ)` (في النص) ← ثم `T(xc, yc)` (أقصى الشمال).'
          },
          {
            label: 'المصفوفة المركّبة النهائية — لاحظ إن التغيير كله في العمود الثالث بس!',
            parts: [
              {
                type: 'mat',
                caption: 'M_pivot(xc, yc, θ)',
                cols: 3,
                cells: [
                  'cos θ', '-sin θ', { t: 'xc(1-cos θ) + yc·sin θ', hl: 'sage' },
                  'sin θ', 'cos θ', { t: 'yc(1-cos θ) - xc·sin θ', hl: 'sage' },
                  '0', '0', '1'
                ]
              }
            ],
            note: 'البلوك `2×2` العلوي شمال هو نفسه `R(θ)` بالظبط! بس **العمود الثالث** (المظلّل بالأخضر) هو اللي لمّ تأثير الإزاحتين مع الدوران.'
          }
        ],
        easyGuide: {
          title: 'ببساطة وبالأرقام — سر اشتقاق العمود التالت في خطوتين وتأكيد بمثال (3, 1)!',
          analogy: 'ما تحفظش العمود التالت صم وتتلخبط في إشاراته! افتكر إنه دايماً بيطلع من: اضرب الاتنين اللي على اليمين الأول، وبعدين `T(xc, yc)` بس بتزود `+xc` فوق و `+yc` تحت!',
          steps: [
            'اضرب اليمين الأول `R(θ) · T(-xc, -yc)`: الصف 1 × العمود 3 = `-xc·cos θ + yc·sin θ`، والصف 2 × العمود 3 = `-xc·sin θ - yc·cos θ`.',
            'اضرب `T(xc, yc)` من الشمال: دي بس بتجمع `+xc` على الصف 1 عمود 3، و `+yc` على الصف 2 عمود 3 ← فيطلع `xc(1-cos θ) + yc·sin θ` فوق، و `yc(1-cos θ) - xc·sin θ` تحت!',
            'تحقق بالأرقام بمثال سلايد 14 (`xc = 1, yc = 1, θ = 90°`, إذن `cos 90° = 0, sin 90° = 1`): الصف 1 عمود 3 = `1(1-0) + 1(1) = 2`، والصف 2 عمود 3 = `1(1-0) - 1(1) = 0`.',
            'اضرب المصفوفة `[[0,-1,2],[1,0,0],[0,0,1]]` في `[3, 1, 1]^T`: `x\' = 0(3) - 1(1) + 2 = 1` و `y\' = 1(3) + 0(1) + 0 = 3` ← `(1, 3)` نفس الناتج بالظبط!'
          ],
          shortcut: 'إشارات العمود التالت سهلة جداً: مع `x` فوق **`+ yc sin θ`** (موجب زي عكس `-sin` في الصف الأول)، ومع `y` تحت **`- xc sin θ`** (سالب)!'
        },
        depth: {
          title: 'خطوات ضرب المصفوفات التلاتة بالتفصيل + مصفوفة Fixed-Point Scaling!',
          paragraphs: [
            'عشان تشتق سلايد 15 بإيدك في الامتحان من غير ما تحفظها صم، اضرب اليمين أولاً: `R(θ) · T(-xc, -yc)` بيدي `[[cos θ, -sin θ, -xc·cos θ + yc·sin θ], [sin θ, cos θ, -xc·sin θ - yc·cos θ], [0, 0, 1]]`.',
            'بعدها اضرب `T(xc, yc)` من الشمال — كل اللي بتعمله `T(xc, yc)` إنها تجمع `+xc` على العنصر `(1,3)` وتجمع `+yc` على العنصر `(2,3)`! فيطلع فوراً `xc - xc·cos θ + yc·sin θ = xc(1 - cos θ) + yc·sin θ` و `yc - yc·cos θ - xc·sin θ = yc(1 - cos θ) - xc·sin θ`!',
            'وبنفس الطريقة بالظبط لـ **General Fixed-Point Scaling** `T(xf, yf) · S(sx, sy) · T(-xf, -yf)`: بتطلع المصفوفة `[[sx, 0, xf(1 - sx)], [0, sy, yf(1 - sy)], [0, 0, 1]]`.'
          ],
          formula: 'Fixed-Point Scaling Matrix = [[sx, 0, xf(1-sx)], [0, sy, yf(1-sy)], [0, 0, 1]]'
        },
        examSpot: {
          tag: 'Derivation & Problem Solving',
          items: [
            {
              en: 'Derive the composite matrix for Pivot-Point Rotation about (xc, yc).',
              ar: 'لو طلب الاشتقاق في الامتحان، اكتب الـ 3 خطوات ثم اضرب `R(θ)·T(-xc,-yc)` أولاً ثم اضرب `T(xc,yc)` من اليسار — أضمن طريقة بدون أخطاء إشارة!'
            }
          ]
        }
      },
      {
        num: 16,
        title: 'عنوان الموضوع: الانعكاس (Reflection)',
        enTitle: 'Reflection',
        explanation: [
          'ده شرح سلايد 16: وصلنا لآخر محور في المحاضرة وهو **الانعكاس (`Reflection`)** — يعني ببساطة صورة المرآة (`Mirror Image`) لأي جسم هندسي.',
          'زي ما قلنا في أول المحاضرة، الانعكاس بيحافظ على حجم الشكل وأطوال أضلاعه وزواياه (فهو `Rigid-body`)، لكنه بيعكس اتجاه الشكل (`Orientation / Handedness`) — زي لما تبص في المراية تلاقي إيدك اليمين باينة شمال!'
        ],
        points: [
          {
            term: 'Reflection',
            desc: 'تحويل هندسي ينتج صورة مرآة للجسم حول محور انعكاس (أو نقطة)، مع الحفاظ على الحجم والأبعاد.'
          }
        ],
        notebook: {
          title: 'Reflection — Overview:',
          lines: [
            {
              en: 'Reflection produces a mirror image of an object.',
              ar: 'الانعكاس ينتج صورة مرآة مطابقة لحجم الجسم.'
            },
            {
              en: 'Preserves lengths/angles but flips handedness (det = -1).',
              ar: 'يحافظ على الأطوال والزوايا لكنه يقلب اتجاه الشكل.'
            }
          ]
        }
      },
      {
        num: 17,
        title: 'تعريف الانعكاس وعلاقته بالدوران 180° حول محور الانعكاس',
        enTitle: 'Reflection Definition & Axis of Reflection',
        explanation: [
          'ده شرح سلايد 17: السلايد دي بتقدم تعريف جميل وعميق للانعكاس ثنائي الأبعاد (`2D Reflection`): هو صورة مرآة بتنتج عن **تدوير الجسم زاوية `180°` حول محور الانعكاس (`axis of reflection`)**!',
          'وعندنا اختيارين لمحور الانعكاس ده: إما يكون خط **داخل المستوى `xy`** نفسه (زي محور `x` أو محور `y` أو الخط `y = x`)، أو يكون محور **عمودي على المستوى `xy`** (زي محور `z` اللي بيعدي بنقطة الأصل).',
          'السطر الأخير مهم جداً في أسئلة الصح والغلط والاختياري: لما يكون محور الانعكاس خط **داخل** المستوى `xy`، مسار الدوران `180°` حوالينه بيكون في مستوى **عمودي** على المستوى `xy` (يعني الجسم بيتقلب عبر الفراغ التالت زي ما تقلب ورقة على المكتب!).'
        ],
        points: [
          {
            term: 'A reflection is a transformation that produces a mirror image of an object.',
            desc: 'التعريف الرسمي للانعكاس: تحويل يُنتج صورة مرآة للجسم.'
          },
          {
            term: 'Generated relative to an axis of reflection by rotating the object 180° about the axis.',
            desc: 'فكرة الانعكاس هندسياً هي دوران بزاوية `180°` حول محور الانعكاس (ملاحظة: `1800` في نص السلايد مقصود بيها `180°`).'
          },
          {
            term: 'Axis of reflection can be IN the xy plane or PERPENDICULAR to the xy plane.',
            desc: 'محور الانعكاس إما خط مرسوم جوه مستوى الورقة (`xy plane`)، أو خط طالع عمودي على الورقة (`perpendicular to xy plane`).'
          },
          {
            term: 'Axis IN xy plane -> rotation path is in a plane PERPENDICULAR to xy plane.',
            desc: 'لو المحور خط في مستوى `xy` (مثل محور `x`)، مسار تقليب الشكل `180°` بيخرج في مستوى عمودي على `xy`.'
          }
        ],
        notebook: {
          title: 'Reflection Geometry & Axis Types:',
          lines: [
            {
              en: 'Reflection = 180° rotation about an axis of reflection.',
              ar: 'الانعكاس يكافئ دوراناً بزاوية 180° حول محور الانعكاس.'
            },
            {
              en: 'Axis may lie IN xy-plane or PERPENDICULAR to xy-plane.',
              ar: 'محور الانعكاس إما داخل مستوى xy أو عمودي عليه.'
            },
            {
              en: 'Axis IN xy-plane -> rotation path is PERPENDICULAR to xy.',
              ar: 'محور داخل xy يجعل مسار الدوران عمودياً على المستوى.'
            }
          ]
        },
        depth: {
          title: 'تخيل الفرق بين المحورين بـ «كارت كوتشينة على ترابيزة»!',
          paragraphs: [
            'تخيل مستوى `xy` هو سطح الترابيزة وعليه كارت كوتشينة:',
            '• **محور داخل المستوى `xy`** (زي محور `x` أو `y`): عشان تعكس الكارت لازم ترفعه من الترابيزة وتقلبه `180°` على ضهره! المسار هنا خرج في الهواء (مستوى **عمودي** على الترابيزة) — وده بيقلب وش الكارت لضهره!',
            '• **محور عمودي على المستوى `xy`** (زي دبوس مغروز في الترابيزة عند نقطة الأصل): هنا بتلفّ الكارت `180°` وهو نايم على الترابيزة من غير ما تقلبه على ضهره — المسار هنا **داخل** المستوى `xy` نفسه، وده يكافئ بالظبط دوران `R(180°)` يعني `(x, y) → (-x, -y)`!'
          ]
        }
      },
      {
        num: 18,
        title: 'المحور العمودي + الانعكاس حول محور x (الخط y = 0)',
        enTitle: 'Perpendicular Axis & Reflection About the x-axis (y = 0)',
        explanation: [
          'ده شرح سلايد 18: أول سطر بيكمل قاعدة سلايد 17: لما يكون محور الانعكاس **عمودياً على المستوى `xy`** (زي محور `z` عند نقطة الأصل)، فمسار الدوران `180°` بيكون **داخل المستوى `xy`** نفسه.',
          'بعدها بنبدأ أول وأشهر حالة انعكاس: **الانعكاس حول محور `x` (المستقيم `y = 0`)**. تخيل إن محور `x` هو المراية الأفقية: أي نقطة فوق المحور بتنزل تحته بنفس المسافة، وبنفس قيمة `x`!',
          'عشان كده مصفوفة الانعكاس حول محور `x` فيها `1` في `(1,1)` و **`-1`** في `(2,2)` و `1` في `(3,3)`؛ يعني بتحافظ على `x` زي ما هي (`x\' = x`) وبتقلب إشارة `y` (`y\' = -y`).'
        ],
        points: [
          {
            term: 'Reflection axes perpendicular to xy plane -> rotation path is IN the xy plane.',
            desc: 'عكس الحالة اللي فاتت: المحور العمودي على `xy` يخلي الدوران `180°` يتم بالكامل داخل المستوى `xy` (يعني انعكاس حول نقطة الأصل!).'
          },
          {
            term: 'Reflection about the x-axis (line y = 0)',
            desc: 'الانعكاس حول محور `x` معادلته `y = 0`، وبيشتغل كمراية أفقية.'
          },
          {
            term: "[x', y', 1]^T = [[1, 0, 0], [0, -1, 0], [0, 0, 1]] · [x, y, 1]^T",
            desc: 'مصفوفة الانعكاس حول محور `x`: القطر الرئيسي هو `(1, -1, 1)` وباقي العناصر أصفار (هي نفسها `S(1, -1)`!).'
          },
          {
            term: 'Keeps x values the same, flips y values -> (x, y) -> (x, -y)',
            desc: 'قيمة `x` لا تتغير أبداً، بينما تنعكس إشارة `y` فقط — مثلاً `(3, 4)` تصبح `(3, -4)`.'
          }
        ],
        notebook: {
          title: 'Reflection About x-axis (y = 0):',
          lines: [
            {
              en: 'Axis perpendicular to xy -> rotation path lies IN xy.',
              ar: 'محور عمودي على xy يجعل مسار الدوران داخل xy.'
            },
            {
              en: 'Ref_x = [[1, 0, 0], [0, -1, 0], [0, 0, 1]].',
              ar: 'مصفوفة الانعكاس حول محور x قطرها (1, -1, 1).'
            },
            {
              en: "Rule: x' = x, y' = -y (keeps x, flips y).",
              ar: 'تحافظ على x وتقلب إشارة y فقط.'
            }
          ]
        },
        matrices: [
          {
            label: 'مصفوفة الانعكاس حول محور x (المستقيم y = 0) — Ref_x · P',
            parts: [
              {
                type: 'mat',
                caption: 'Ref_x',
                cols: 3,
                cells: [
                  '1', '0', '0',
                  '0', { t: '-1', hl: 'copper' }, '0',
                  '0', '0', '1'
                ]
              },
              { type: 'op', text: '×' },
              {
                type: 'mat',
                caption: 'P',
                cols: 1,
                cells: ['x', 'y', '1']
              },
              { type: 'op', text: '=' },
              {
                type: 'mat',
                caption: "P'",
                cols: 1,
                cells: [
                  { t: 'x', hl: 'sage' },
                  { t: '-y', hl: 'copper' },
                  '1'
                ]
              }
            ],
            note: 'الـ **`-1`** قاعدة في مكان `y` (الصف 2، العمود 2) عشان تقلب إشارة `y` بس وتسيب `x` زي ما هي (`S(1, -1)`)!'
          }
        ],
        easyGuide: {
          title: 'ببساطة وبالأرقام — قاعدة الـ ثانيتين للانعكاس حول محور X',
          analogy: 'تخيّل محور `X` سطح مية ساكنة (مراية أفقية): لما تقف فوق المية عند `(4, 5)`، صورتك في المية بتكون على نفس مكانك يمين/شمال (`x = 4`) لكن تحت المية (`y = -5`)!',
          steps: [
            'خد مثال النقطة `P = (4, -5)` وعايزين نعكسها حول محور `x` (المستقيم `y = 0`).',
            'ثبّت `x` زي ما هي: `x\' = 1 × 4 = 4`.',
            'اقلب إشارة `y` بضربها في `-1`: `y\' = (-1) × (-5) = +5`.',
            'النتيجة فوراً: `P\' = (4, 5)`!'
          ],
          shortcut: 'احفظها في ثانيتين: اعكس حول `X` ← ثبّت `X` واقلب `Y`! اعكس حول `Y` ← ثبّت `Y` واقلب `X`!'
        },
        examSpot: {
          tag: 'Matrix & Point Mapping · MCQ',
          items: [
            {
              en: 'Reflection about x-axis (y = 0): keeps x, flips y -> (x, y) maps to (x, -y).',
              ar: 'خدعة للحفظ السريع: المحور اللي بتعكس حواليه **يفضل ثابت** والمحور التاني هو اللي تتقلب إشارته! (حول `x` ← `x` ثابتة و `y` تتقلب).'
            }
          ]
        },
        quiz: {
          source: 'Lecture 7 · Slide 18',
          question: 'Reflection about the x-axis (line y = 0) maps the point (4, -5) to:',
          options: [
            '(-4, -5)',
            '(4, 5)',
            '(-4, 5)',
            '(-5, 4)'
          ],
          correct: 1,
          explanation: 'الانعكاس حول محور `x` يثبّت `x` ويقلب إشارة `y` (`(x, y) → (x, -y)`). بالتعويض عن `(4, -5)` تبقى `(4, -(-5)) = (4, 5)`.'
        }
      },
      {
        num: 19,
        title: 'رسم توضيحي: الانعكاس حول محور x',
        enTitle: 'Reflection About the x-axis (Diagram)',
        explanation: [
          'ده شرح سلايد 19: الرسمة دي بتوضح عملياً تطبيق مصفوفة سلايد 18 على مثلث رؤوسه `1` و `2` و `3` موجود فوق محور `x`.',
          'بص على السهم اللي نازل لتحت عبر محور `x`: القاعدة `2–3` اللي كانت قريبة من محور `x` فضلت قريبة منه تحت (`2\'–3\'`)، أما القمة `1` اللي كانت فوق خالص فنزلت بقت تحت خالص (`1\'`)!',
          'ولاحظ كمان إن إحداثي `x` لكل رأس ما اتحركش يمين ولا شمال — كل رأس نزلت رأسياً بالظبط على نفس العمود الرأسي بتاعها.'
        ],
        points: [
          {
            term: 'Original Position (1, 2, 3) -> Reflected Position (1\', 2\', 3\')',
            desc: [
              'الرأس `1` فوق محور `x` انعكست لتحت عند `1\'` (نفس `x`، وإشارة `y` معكوسة).',
              'الرأسان `2` و `3` نزلوا عمودياً إلى `2\'` و `3\'` على نفس المسافة من محور `x`.'
            ]
          }
        ],
        notebook: {
          title: 'Visual Check — x-axis Reflection:',
          lines: [
            {
              en: 'Triangle flips vertically across horizontal x-axis.',
              ar: 'المثلث ينقلب رأسياً عبر محور x الأفقي.'
            },
            {
              en: 'Each vertex keeps its x-column and negates its y.',
              ar: 'كل رأس يحتفظ بإحداثي x ويعكس إشارة y.'
            }
          ]
        },
        depth: {
          title: 'ملاحظة هندسية جميلة: الانعكاس بيقلب ترتيب الرؤوس!',
          paragraphs: [
            'بص على ترتيب رؤوس المثلث الأصلي `1 → 2 → 3`: لو مشيت من `1` لـ `2` لـ `3` هتلاقيك ماشي **عكس عقارب الساعة (`CCW`)**.',
            'أما في المثلث المعكوس `1\' → 2\' → 3\'`: لو مشيت بنفس الترتيب هتلاقيك ماشي **مع عقارب الساعة (`CW`)**! ده بيحصل لأن محدد مصفوفة الانعكاس بيساوي **`-1`**، ودي معلومة مهمة جداً بعدين في الـ 3D Graphics عشان حساب اتجاه الـ Surface Normals.'
          ],
          formula: 'det(Ref_x) = (1)(-1)(1) = -1  (flips orientation)'
        }
      },
      {
        num: 20,
        title: 'الانعكاس حول محور y (الخط x = 0)',
        enTitle: 'Reflection About the y-axis (x = 0)',
        explanation: [
          'ده شرح سلايد 20: تاني حالة أساسية هي **الانعكاس حول محور `y` (المستقيم `x = 0`)**. هنا محور `y` هو المراية الرأسية: أي نقطة يمين المحور بتتنقل لشماله بنفس المسافة وعلى نفس الارتفاع `y`!',
          'بالتالي مصفوفة الانعكاس حول محور `y` فيها **`-1`** في `(1,1)` و `1` في `(2,2)` و `1` في `(3,3)`؛ يعني بتحافظ على `y` زي ما هي (`y\' = y`) وبتقلب إشارة `x` (`x\' = -x`).',
          'ودي جت عليها مسألة اختياري مباشرة في **فاينل 2026 Q1.9**: انعكاس النقطة `(3, 4)` حول محور `y` بيدي فوراً **`(-3, 4)`**!'
        ],
        points: [
          {
            term: 'Reflection about the y-axis (line x = 0)',
            desc: 'الانعكاس حول محور `y` معادلته `x = 0`، وبيشتغل كمراية رأسية.'
          },
          {
            term: "[x', y', 1]^T = [[-1, 0, 0], [0, 1, 0], [0, 0, 1]] · [x, y, 1]^T",
            desc: 'مصفوفة الانعكاس حول محور `y`: القطر الرئيسي هو `(-1, 1, 1)` وباقي العناصر أصفار (هي نفسها `S(-1, 1)`!).'
          },
          {
            term: 'Keeps y values the same, flips x values -> (x, y) -> (-x, y)',
            desc: 'تثبّت `y` وتعكس إشارة `x` فقط — مثلاً `(3, 4)` تصبح `(-3, 4)`.'
          }
        ],
        notebook: {
          title: 'Reflection About y-axis (x = 0):',
          lines: [
            {
              en: 'Ref_y = [[-1, 0, 0], [0, 1, 0], [0, 0, 1]].',
              ar: 'مصفوفة الانعكاس حول محور y قطرها (-1, 1, 1).'
            },
            {
              en: "Rule: x' = -x, y' = y (keeps y, flips x).",
              ar: 'تحافظ على y وتقلب إشارة x فقط.'
            },
            {
              en: 'Exam example: (3, 4) -> (-3, 4) [Final 2026 Q1.9].',
              ar: 'مثال امتحان: (3, 4) تصبح (-3, 4).'
            }
          ]
        },
        matrices: [
          {
            label: 'مصفوفة الانعكاس حول محور y (المستقيم x = 0) — Ref_y · P',
            parts: [
              {
                type: 'mat',
                caption: 'Ref_y',
                cols: 3,
                cells: [
                  { t: '-1', hl: 'copper' }, '0', '0',
                  '0', '1', '0',
                  '0', '0', '1'
                ]
              },
              { type: 'op', text: '×' },
              {
                type: 'mat',
                caption: 'P',
                cols: 1,
                cells: ['x', 'y', '1']
              },
              { type: 'op', text: '=' },
              {
                type: 'mat',
                caption: "P'",
                cols: 1,
                cells: [
                  { t: '-x', hl: 'copper' },
                  { t: 'y', hl: 'sage' },
                  '1'
                ]
              }
            ],
            note: 'الـ **`-1`** قاعدة في مكان `x` (الصف 1، العمود 1) عشان تقلب إشارة `x` بس وتسيب `y` ثابتة (`S(-1, 1)`)!'
          }
        ],
        easyGuide: {
          title: 'ببساطة وبالأرقام — حل سؤال فاينل 2026 Q1.9 في ثانيتين!',
          analogy: 'تخيّل محور `Y` مراية واقفة قدامك في الأوضة: ارتفاعك عن الأرض (`y`) بيفضل زي ما هو بالظبط، لكن اليمين بيتقلب شمال (`x` تبقى `-x`)!',
          steps: [
            'سؤال فاينل 2026 Q1.9: اعكس النقطة `(3, 4)` حول محور `y` (المستقيم `x = 0`).',
            'اقلب إشارة `x` بضربها في `-1`: `x\' = (-1) × 3 = -3`.',
            'ثبّت `y` زي ما هي: `y\' = 1 × 4 = 4`.',
            'النتيجة فوراً: `(-3, 4)` — بدون أي حسابات معقّدة!'
          ],
          shortcut: 'اعكس حول `X` ← ثبّت `X` واقلب `Y`! اعكس حول `Y` ← ثبّت `Y` واقلب `X`!'
        },
        examSpot: {
          tag: 'Final 2026 · Q1.9',
          items: [
            {
              en: 'Q1.9: Reflection about the y-axis maps (3, 4) to -> (-3, 4).',
              ar: 'نثبّت `y = 4` ونعكس إشارة `x = 3` ← تطلع `(-3, 4)` في ثانية واحدة!'
            }
          ]
        },
        quiz: {
          source: 'Final 2026 · Q1.9',
          question: 'Reflection about the y-axis (line x = 0) maps the point (3, 4) to:',
          options: [
            '(-3, 4)',
            '(3, -4)',
            '(-3, -4)',
            '(4, 3)'
          ],
          correct: 0,
          explanation: 'الانعكاس حول محور `y` يحافظ على `y` ثابتة ويعكس إشارة `x` فقط: `(x\', y\') = (-x, y) = (-3, 4)`.'
        }
      },
      {
        num: 21,
        title: 'رسم توضيحي للانعكاس حول محور y + خلاصة كل حالات الانعكاس للامتحان',
        enTitle: 'Reflection About y-axis & Complete Reflection Reference',
        explanation: [
          'ده شرح سلايد 21 (آخر سلايد في المحاضرة!): الرسمة بتوضح انعكاس مثلث `1-2-3` موجود شمال محور `y` عبر المراية الرأسية إلى المثلث `1\'-2\'-3\'` يمين محور `y`. لاحظ إن الرأس `1` الأقرب لمحور `y` فضلت أقرب نقطة ليه (`1\'`)، وكل رأس حافظت على نفس ارتفاعها `y` بالظبط.',
          'وبكده خلصت سلايدات المحاضرة، لكن عشان تقفّل مسائل الامتحان 100% — خصوصاً سؤال **فاينل 2026 Q4.3 (بـ 7 درجات!)** — افتح درج «عمق في الشرح» تحت عشان تلمّ باقي حالات الانعكاس الـ 4 اللي مكملة معانا في الفصل الرابع: الانعكاس حول الأصل، وحول `y = x`، وحول `y = -x`، وحول أي مستقيم عام `y = mx + b`!',
          'وما تنساش تفتح دليل حل مسائل التحويلات 2D عشان تطبق بإيدك على كل المصفوفات دي بالأرقام.'
        ],
        points: [
          {
            term: 'Original Position (left of y-axis) -> Reflected Position (right of y-axis)',
            desc: 'المثلث بينقلب أفقياً عبر محور `y` بحيث كل رأس `(x, y)` تتحول إلى `(-x, y)` مع ثبات الارتفاع الرأسي.'
          },
          {
            term: 'Complete Chapter 4 Reflection Toolkit (Exam Extensions)',
            desc: [
              '• حول الأصل `(0, 0)`: `(x, y) → (-x, -y)` ومصفوفتها `[[-1,0,0],[0,-1,0],[0,0,1]]` (= دوران `180°`).',
              '• حول القطر `y = x`: `(x, y) → (y, x)` ومصفوفتها `[[0,1,0],[1,0,0],[0,0,1]]`.',
              '• حول القطر `y = -x`: `(x, y) → (-y, -x)` ومصفوفتها `[[0,-1,0],[-1,0,0],[0,0,1]]`.',
              '• حول مستقيم عام `y = mx + b` (فاينل 2026 Q4.3): `M = T(0,b) · R(θ) · Ref_x · R(-θ) · T(0,-b)` حيث `tan θ = m`.'
            ]
          }
        ],
        notebook: {
          title: 'All 2D Reflections Cheat Sheet:',
          lines: [
            { isGroup: true, en: '4 Key 2D Reflection Cases:', ar: 'أهم 4 حالات للانعكاس ثنائي الأبعاد:' },
            {
              en: 'Origin: (-x, -y) -> diag(-1, -1, 1) = R(180°).',
              ar: 'حول الأصل: (-x, -y) وتكافئ دوراناً بـ 180°.'
            },
            {
              en: 'Line y = x: (y, x) -> [[0,1,0],[1,0,0],[0,0,1]].',
              ar: 'حول y = x: نبدّل الإحداثيين (y, x).'
            },
            {
              en: 'Line y = -x: (-y, -x) -> [[0,-1,0],[-1,0,0],[0,0,1]].',
              ar: 'حول y = -x: نبدّل الإحداثيين ونعكس الإشارتين.'
            },
            {
              en: 'Arbitrary y=mx+b: T(0,b)·R(θ)·Ref_x·R(-θ)·T(0,-b).',
              ar: 'حول مستقيم عام y=mx+b: 5 خطوات إزاحة ودوران وانعكاس.'
            }
          ]
        },
        matrices: [
          {
            label: 'الانعكاس حول نقطة الأصل (Origin) — Ref_origin = R(180°)',
            parts: [
              {
                type: 'mat',
                caption: 'Ref_origin',
                cols: 3,
                cells: [
                  { t: '-1', hl: 'copper' }, '0', '0',
                  '0', { t: '-1', hl: 'copper' }, '0',
                  '0', '0', '1'
                ]
              },
              { type: 'op', text: '×' },
              {
                type: 'mat',
                caption: 'P',
                cols: 1,
                cells: ['x', 'y', '1']
              },
              { type: 'op', text: '=' },
              {
                type: 'mat',
                caption: "P'",
                cols: 1,
                cells: [
                  { t: '-x', hl: 'copper' },
                  { t: '-y', hl: 'copper' },
                  '1'
                ]
              }
            ],
            note: 'الـ **`-1`** موجودة في `x` و `y` معاً ← بتقلب الإشارتين (`(x, y) → (-x, -y)`)، وهي بالظبط مصفوفة الدوران `R(180°)` لأن `cos 180° = -1` و `sin 180° = 0`!'
          },
          {
            label: 'مقارنة لقطة واحدة — فين بتقعد الـ (-1) في حالات الانعكاس الثلاثة؟',
            parts: [
              {
                type: 'mat',
                caption: 'Ref_x  (x, -y)',
                cols: 3,
                cells: [
                  '1', '0', '0',
                  '0', { t: '-1', hl: 'copper' }, '0',
                  '0', '0', '1'
                ]
              },
              { type: 'op', text: '·' },
              {
                type: 'mat',
                caption: 'Ref_y  (-x, y)',
                cols: 3,
                cells: [
                  { t: '-1', hl: 'copper' }, '0', '0',
                  '0', '1', '0',
                  '0', '0', '1'
                ]
              },
              { type: 'op', text: '·' },
              {
                type: 'mat',
                caption: 'Ref_origin  (-x, -y)',
                cols: 3,
                cells: [
                  { t: '-1', hl: 'copper' }, '0', '0',
                  '0', { t: '-1', hl: 'copper' }, '0',
                  '0', '0', '1'
                ]
              }
            ],
            note: 'بص على مكان الـ **`-1`** النحاسي في التلات مصفوفات: في `Ref_x` عند `y`، وفي `Ref_y` عند `x`، وفي `Ref_origin` عند الاتنين معاً!'
          }
        ],
        easyGuide: {
          title: 'ببساطة وبالأرقام — جدول حفظ كل حالات الانعكاس على النقطة (3, 4) في ثانيتين!',
          analogy: 'عشان ما تتلخبطش في الامتحان أبداً: المحور اللي بتعكس حواليه بيفضل زي ما هو، والتاني هو اللي إشارته بتتقلب؛ ولو حول نقطة الأصل `(0, 0)` الاتنين بيتقلبوا!',
          steps: [
            'حول محور `x` (`y = 0`): ثبّت `x` واقلب `y` ← `(3, 4)` تبقى `(3, -4)`.',
            'حول محور `y` (`x = 0`): ثبّت `y` واقلب `x` ← `(3, 4)` تبقى `(-3, 4)`.',
            'حول نقطة الأصل `(0, 0)` (= `R(180°)`): اقلب الاتنين ← `(3, 4)` تبقى `(-3, -4)`.',
            'حول القطر `y = x`: بدّل مكانهم بس ← `(3, 4)` تبقى `(4, 3)` (وحول `y = -x`: بدّل واقلب الإشارتين ← `(-4, -3)`).'
          ],
          shortcut: 'اعكس حول `X` ← ثبّت `X` واقلب `Y`! اعكس حول `Y` ← ثبّت `Y` واقلب `X`! اعكس حول الأصل ← اقلب الاتنين (`= R(180°)`)!'
        },
        depth: {
          title: 'الـ 5 خطوات الرسمية للانعكاس حول أي مستقيم عام y = mx + b (فاينل 2026 Q4.3 — 7 درجات!)',
          paragraphs: [
            'لو جالك في الامتحان سؤال زي فاينل 2026 Q4.3 ("اعكس المثلث حول المستقيم `y = x + 1` مع كتابة الخطوات أولاً")، بتحسب الأول الميل `m` والجزء المقطوع `b` وزاوية الميل `θ = arctan(m)` (هنا `m = 1 ⇒ θ = 45°`, `b = 1`).',
            'الخطوات الـ 5 بالترتيب: (1) إزاحة `T(0, -b)` عشان المستقيم يمر بنقطة الأصل؛ (2) دوران مع عقارب الساعة `R(-θ)` عشان المستقيم ينطبق على محور `x`؛ (3) انعكاس حول محور `x` (`Ref_x`)؛ (4) دوران عكسي `R(+θ)`؛ (5) إزاحة راجعة `T(0, +b)`.',
            'ولحظة ذكية في حالة `m = 1` (`θ = 45°`): حاصل ضرب التلاتة اللي في النص `R(45°) · Ref_x · R(-45°)` بيدي فوراً مصفوفة الانعكاس حول `y = x` وهي `[[0,1,0],[1,0,0],[0,0,1]]`! وبعدها بضرب الإزاحتين `T(0,1) · Ref_{y=x} · T(0,-1)` بتطلع المعادلتان السهلتان `x\' = y - 1` و `y\' = x + 1`!'
          ],
          formula: 'M = T(0, b) · R(θ) · Ref_x · R(-θ) · T(0, -b)   where  θ = arctan(m)'
        },
        examSpot: {
          tag: 'Final 2026 · Q4.3 [7 Marks]',
          items: [
            {
              en: 'Q4.3: Reflect triangle A(1,1), B(3,1), C(2,4) about y = x + 1 (write the 5 steps first!).',
              ar: 'الناتج بعد تطبيق `x\' = y - 1` و `y\' = x + 1` هو `A\'(0,2), B\'(0,4), C\'(3,3)` — لا تنسَ كتابة الخطوات الـ 5 أولاً!'
            }
          ]
        }
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
