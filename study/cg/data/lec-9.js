/* Lecture 9 (Chapter 5 · Part 1): 3D Transformations #1 — Complete 24-Slide Interactive Dataset */
(function (root) {
  'use strict';

  root.CG_SLIDE_LESSONS = root.CG_SLIDE_LESSONS || {};

  root.CG_SLIDE_LESSONS['9'] = {
    id: '9',
    courseId: 'computer-graphics',
    badgeCode: 'CS222 · CH5 #1',
    kicker: 'الفصل الخامس · الجزء الأول — التحويلات ثلاثية الأبعاد (3D Transformations)',
    title: 'التحويلات الهندسية ثلاثية الأبعاد: نظام الإحداثيات، الإزاحة، التحجيم، والدوران (4×4)',
    subtitle: 'شرح تفصيلي مريح لـ 24 سلايد خطوة بخطوة: قاعدة اليد اليمنى، الإحداثيات المتجانسة 4×4، 3D Translation، 3D Scaling، 3D Rotation حول X و Y و Z، والمصفوفات العكسية.',
    sourceFile: 'CG_09_3D_Transformations_1.pdf',
    pdfPath: 'materials/cg/CG_09_3D_Transformations_1.pdf',
    slideBasePath: 'materials/slides/cg-lec9',
    masteryUrl: 'transform-3d-mastery.html',
    masteryLabel: 'دليل حل مسائل التحويلات 3D',
    sections: [
      { id: 'intro-3d-space', title: 'مقدمة الفضاء ثلاثي الأبعاد وقاعدة اليد اليمنى', from: 1, to: 4 },
      { id: 'translation-3d', title: 'الإزاحة ثلاثية الأبعاد (3D Translation) ومعكوسها', from: 5, to: 10 },
      { id: 'scaling-3d', title: 'التحجيم ثلاثي الأبعاد (3D Scaling) ومعكوسه', from: 11, to: 17 },
      { id: 'rotation-3d', title: 'الدوران ثلاثي الأبعاد (3D Rotation) والدوران حول X', from: 18, to: 24 }
    ],
    slides: [
      {
        num: 1,
        title: 'غلاف المحاضرة — الفصل الخامس (الجزء 1: التحويلات ثلاثية الأبعاد)',
        enTitle: 'Chapter 5: 3D Transformations — Lecture #1',
        explanation: [
          'ده شرح سلايد 1: دي صفحة البداية للفصل الخامس (Chapter 5: 3D Transformations — Lecture #1)، واللي بننقل فيه كل اللي اتعلمناه في الـ 2D للفضاء ثلاثي الأبعاد (3D)!',
          'الخبر الحلو إن التحويلات ثلاثية الأبعاد مش حاجة غريبة خالص؛ هي امتداد مباشر للـ 2D مع إضافة بُعد تالت هو العمق `z`، وتكبير مصفوفة التحويل من `3×3` إلى `4×4` في الإحداثيات المتجانسة.',
          'امشي معايا سلايد بسلايد، وهتلاقي كل مصفوفة وكل معادلة عكسية مشروحة بأمثلة رقمية سريعة تخليك تحل أي مسألة في الامتحان بثقة كاملة.'
        ],
        points: [
          {
            term: 'Computer Graphics — Chapter_5: 3D Transformations (Lecture #1)',
            desc: [
              'الجزء الأول من الفصل الخامس يغطي الأساسيات: نظام الإحداثيات ثلاثي الأبعاد وقاعدة اليد اليمنى، ثم الـ 3D Translation، والـ 3D Scaling، ومقدمة الـ 3D Rotation مع التفصيل الكامل للدوران حول محور `x`.',
              'الدوران حول محوري `y` و `z` والـ Composite 3D Transformations والـ Reflection/Shearing بتكمل مباشرة في الجزء التاني (المحاضرة 10).'
            ]
          }
        ],
        notebook: {
          title: 'Lecture 9 Overview — 3D Transformations #1:',
          lines: [
            {
              en: 'Extends 2D transforms into 3D space using 4x4 matrices.',
              ar: 'توسيع تحويلات 2D للفضاء 3D باستخدام مصفوفات 4×4.'
            },
            {
              en: 'Covers: 3D space, Translation, Scaling, and X-Rotation.',
              ar: 'تغطي: الفضاء 3D، الإزاحة، التحجيم، والدوران حول X.'
            }
          ]
        }
      },
      {
        num: 2,
        title: 'خريطة موضوعات المحاضرة (Lecture Outline)',
        enTitle: 'Today\'s Lecture Agenda — Transformations in 3-D',
        explanation: [
          'ده شرح سلايد 2: الدكتور هنا بيحط لنا خريطة واضحة للي هنمشي عليه النهارده في المحاضرة من أوله لآخره.',
          'أولاً هنفهم إزاي الفضاء ثلاثي الأبعاد بيشتغل وإزاي بنمثل أي نقطة فيه بإحداثيات متجانسة (3-D Homogeneous Coordinates) من 4 عناصر `[x, y, z, 1]^T` عشان كل تحويل يبقى ضرب مصفوفة `4×4`.',
          'وبعدها هنمسك التلات تحويلات الأساسية واحد ورا التاني: الإزاحة (`3D Translation`)، والتحجيم (`3D Scaling`)، والدوران (`3D Rotation`) ومع كل واحد هنعرف معادلاته ومصفوفته ومعكوسه (`Inverse`).'
        ],
        points: [
          {
            term: 'How do transformations in 3-D work?',
            desc: 'فهم نظام الإحداثيات ذي الثلاثة محاور (`x, y, z`) واتجاهات المحاور الموجبة بقاعدة اليد اليمنى.'
          },
          {
            term: '3-D homogeneous coordinates and matrix based transformations',
            desc: [
              'في 2D كنا بنزود عنصر رابع؟ لأ، في 2D كانت النقطة `(x, y)` بتتحول لمتجه طوله 3 هو `[x, y, 1]^T` ومصفوفاتنا `3×3`.',
              'في 3D النقطة `(x, y, z)` بتتحول لمتجه متجانس طوله 4 هو `[x, y, z, 1]^T` ومصفوفاتنا كلها بتبقى `4×4` عشان نوحّد الجمع (الإزاحة) والضرب (التحجيم والدوران) في عملية واحدة!'
            ]
          },
          {
            term: '3D Translation · 3D Scaling · 3D Rotation',
            desc: 'التحويلات الهندسية الأساسية الثلاثة في الفضاء ثلاثي الأبعاد: نقل موقع المجسم، تكبيره أو تصغيره، وتدويره حول محور.'
          }
        ],
        notebook: {
          title: '3D Transformations Roadmap:',
          lines: [
            {
              en: '3D homogeneous point vector is [x, y, z, 1]^T (4x1).',
              ar: 'النقطة المتجانسة 3D تكتب كمتجه عمودي [x, y, z, 1]^T.'
            },
            {
              en: 'Every 3D transform uses a unified 4x4 square matrix.',
              ar: 'كل تحويل 3D يُمثل بمصفوفة مربعة موحدة 4×4.'
            },
            {
              en: 'Core operations: Translation, Scaling, and Rotation.',
              ar: 'العمليات الأساسية: الإزاحة والتحجيم والدوران.'
            }
          ]
        },
        depth: {
          title: 'ليه بنرقّي المصفوفات من 3×3 إلى 4×4 في الـ 3D؟',
          paragraphs: [
            'لو حاولت تكتب الإزاحة `x\' = x + tx` باستخدام مصفوفة `3×3` مضروبة في `[x, y, z]^T` مش هتعرف أبداً، لأن ضرب المصفوفات بيديك ضرب وجمع للمتغيرات (`a·x + b·y + c·z`) ومفيش مكان تجمع فيه ثابت حر زي `+tx`!',
            'بمجرد ما نضيف البُعد الرابع الثابت `1` للنقطة فتبقى `[x, y, z, 1]^T` ونكبّر المصفوفة لـ `4×4`، العمود الرابع بيضرب في الـ `1` فبيضيف `+tx, +ty, +tz` بكل سلاسة — وبكده نقدر ندمج أي سلسلة من الإزاحة والتحجيم والدوران بضرب مصفوفات `4×4` متتالية في مصفوفة واحدة مركّبة!'
          ],
          formula: 'P_3D = [x, y, z, 1]^T    ⇒    P\' = M_(4×4) · P'
        }
      },
      {
        num: 3,
        title: 'فضاء الإحداثيات ثلاثي الأبعاد (3-D Coordinate Space)',
        enTitle: '3-D Coordinate Space — Point P(x, y, z)',
        explanation: [
          'ده شرح سلايد 3: الرسمة دي بتوريك إزاي بنحدد مكان أي نقطة `P` في الفضاء ثلاثي الأبعاد باستخدام تلات محاور متعامدة على بعض: `x axis`، `y axis`، و `z axis`.',
          'بص على متوازي المستطيلات المنقّط باللون البرتقالي: عشان توصل من نقطة الأصل `(0, 0, 0)` للنقطة `P`، بتمشي مسافة `x` على محور `x` (يمين لتحت)، وبعدين مسافة `z` على محور `z` (للأمام ناحيتك)، وبعدين تطلع مسافة `y` لفوق على محور `y`.',
          'الترتيب ده للمحاور (`x` يمين، `y` لأعلى، `z` خارج من الشاشة ناحية المشاهد) هو النظام القياسي في الجرافيكس (مثل OpenGL وكتب Computer Graphics) واسمه نظام اليد اليمنى.'
        ],
        points: [
          {
            term: 'Three Mutually Perpendicular Axes (x, y, z)',
            desc: [
              'محور `x`: يمثل العرض (يمين/شمال) ويمتد في الرسمة لليمين.',
              'محور `y`: يمثل الارتفاع (فوق/تحت) ويمتد عمودياً لأعلى.',
              'محور `z`: يمثل العمق (للأمام/للخلف) ويخرج من الشاشة في اتجاه المشاهد.'
            ]
          },
          {
            term: 'Point P = (x, y, z)',
            desc: 'أي نقطة `P` في الفضاء بتتحدد بثلاثي مرتب من الإحداثيات يمثل إسقاطها على المحاور الثلاثة (زي أبعاد الصندوق المنقّط في الرسمة).'
          }
        ],
        notebook: {
          title: '3-D Coordinate Space:',
          lines: [
            {
              en: 'Point P(x, y, z) is located by three orthogonal axes.',
              ar: 'تتحدد النقطة P(x, y, z) بثلاثة محاور متعامدة.'
            },
            {
              en: 'Standard layout: +x right, +y up, +z toward viewer.',
              ar: 'الوضع القياسي: +x يمين، +y أعلى، +z نحو المشاهد.'
            }
          ]
        },
        depth: {
          title: 'إيه الفرق بين نظام اليد اليمنى (Right-Handed) واليد اليسرى (Left-Handed)؟',
          paragraphs: [
            'في نظام اليد اليمنى (المستخدم في المنهج و OpenGL): `+x` يمين، `+y` أعلى، و `+z` طالع من الشاشة ناحيتك (يعني اللي جوه الشاشة بيكون `z` سالب).',
            'في نظام اليد اليسرى (المستخدم مثلاً في DirectX و Unity): `+x` يمين، `+y` أعلى، لكن `+z` بيدخل لجوه الشاشة بعيد عنك. عشان كده لازم دايماً نلتزم بنظام اليد اليمنى بتاع المنهج عشان إشارات `sin θ` في الدوران تطلع مظبوطة!'
          ]
        }
      },
      {
        num: 4,
        title: 'نظام الإسناد لقاعدة اليد اليمنى (Right-Hand Reference System)',
        enTitle: 'Right-Hand Reference System',
        explanation: [
          'ده شرح سلايد 4: الرسمة دي من أهم الأساسيات في شابتر 5 كله — لأنها القاعدة اللي بتحدد اتجاه المحاور وكمان بتحدد الاتجاه الموجب للدوران (`+θ`) في الـ 3D!',
          'طبّقها بإيدك اليمين دلوقتي زي الصورة بالظبط: خلي أصابع إيدك اليمين الأربعة تلف من الاتجاه الموجب لمحور `x` (`+x`) رايحة للاتجاه الموجب لمحور `y` (`+y`) — السهم الأحمر المقوس في الرسمة بيوريك اتجاه اللف ده — وهتلاقي إبهامك تلقائياً بيشاور في الاتجاه الموجب لمحور `z` (`+z`) خارج من الشاشة نحوك!',
          'ونفس اليد اليمنى بنستخدمها مع أي محور دوران: وجّه إبهام إيدك اليمين مع الاتجاه الموجب لمحور الدوران، فالتفاف أصابعك الأربعة يديك فوراً اتجاه الدوران الموجب (Counterclockwise لما تبص من طرف المحور الموجب ناحية نقطة الأصل).'
        ],
        points: [
          {
            term: 'Right-Hand Rule for Axes Orientation',
            desc: [
              'لف أصابع اليد اليمنى من `+x` إلى `+y` (السهم الأحمر).',
              'الإبهام يشير تلقائياً إلى الاتجاه الموجب لمحور `+z` (يعني `x × y = z`).'
            ]
          },
          {
            term: 'Right-Hand Rule for Positive Rotation (+θ)',
            desc: [
              'وجّه إبهام اليد اليمنى على طول الاتجاه الموجب لمحور الدوران (سواء `x` أو `y` أو `z`).',
              'اتجاه التواء الأصابع يحدد اتجاه الزاوية الموجبة `θ > 0` (عكس عقارب الساعة CCW عند النظر من الطرف الموجب للمحور تجاه نقطة الأصل).'
            ]
          }
        ],
        notebook: {
          title: 'Right-Hand Reference System:',
          lines: [
            { isGroup: true, en: '3 Right-Hand System Rules:', ar: 'قواعد نظام اليد اليمنى الثلاثة:' },
            {
              en: 'Curl right fingers +x to +y; thumb points along +z.',
              ar: 'لف أصابع اليد اليمنى من +x لـ +y فيشير الإبهام لـ +z.'
            },
            {
              en: 'Thumb along +axis; fingers show +θ (CCW) rotation.',
              ar: 'الإبهام مع +المحور والأصابع تحدد الدوران الموجب CCW.'
            },
            {
              en: 'Cyclic positive order: X → Y → Z → X.',
              ar: 'الترتيب الدوري الموجب للمحاور: X → Y → Z → X.'
            }
          ]
        },
        depth: {
          title: 'ليه قاعدة الترتيب الدوري (X → Y → Z → X) سحرية في الامتحان؟',
          paragraphs: [
            'في نظام اليد اليمنى، الضرب الاتجاهي بين المحاور بيمشي في دورة واحدة ثابتة: `x → y → z → x`.',
            'يعني: لو لفّيت من `x` لـ `y` فالدوران حول `z`؛ ولو لفّيت من `y` لـ `z` فالدوران حول `x`؛ ولو لفّيت من `z` لـ `x` فالدوران حول `y`! القاعدة البسيطة دي هي السبب الوحيد اللي هيخليك تكتب مصفوفات الدوران التلاتة (`Rx`, `Ry`, `Rz`) في الامتحان من غير ما تحفظ إشارات وتتلخبط أبداً!'
          ],
          formula: 'x × y = z  ,   y × z = x  ,   z × x = y   (Cyclic Order)'
        },
        examSpot: {
          tag: 'Concept · MCQ',
          items: [
            {
              en: 'In a Right-Handed Coordinate System, curling fingers from +x to +y makes the thumb point toward +z.',
              ar: 'تأكد من اتجاه `+z`: في نظام اليد اليمنى يخرج من الشاشة نحو المشاهد (`+x × +y = +z`).'
            }
          ]
        },
        quiz: {
          source: 'Lecture 9 · Slide 4',
          question: 'In a Right-Hand Reference System, when you curl the fingers of your right hand from the +x axis toward the +y axis, which way does your thumb point?',
          options: [
            'Along the -z axis (into the screen)',
            'Along the +z axis (out of the screen toward the viewer)',
            'Along the +y axis (upward)',
            'Along the -x axis (to the left)'
          ],
          correct: 1,
          explanation: 'بقاعدة اليد اليمنى، التفاف الأصابع من `+x` نحو `+y` يجعل الإبهام يشير تلقائياً إلى الاتجاه الموجب لمحور `z` (`+z`) خارجاً من الشاشة باتجاه المشاهد.'
        }
      },
      {
        num: 5,
        title: 'عنوان القسم الأول: الإزاحة ثلاثية الأبعاد (3D Translation)',
        enTitle: 'Section 1: 3D Translation',
        explanation: [
          'ده شرح سلايد 5: هنا بنبدأ أول وأسهل تحويل من التحويلات الثلاثية الأبعاد وهو الـ `3D Translation` (الإزاحة أو النقل في الفضاء).',
          'فكرة الإزاحة إننا بننقل المجسم من مكان لمكان تاني في الفضاء من غير ما نغيّر حجمه ولا نلفه ولا نشوّهه — مجرد زقّة بمقدار `(tx, ty, tz)`.'
        ],
        points: [
          {
            term: '3D Translation',
            desc: 'تحريك كل نقطة في المجسم الثلاثي الأبعاد بمقدار إزاحة ثابت على المحاور الثلاثة: `tx` أفقياً، `ty` رأسياً، و `tz` في العمق.'
          }
        ],
        notebook: {
          title: '3D Translation — Core Idea:',
          lines: [
            {
              en: 'Moves a 3D object to a new position via (tx, ty, tz).',
              ar: 'نقل مجسم 3D لموقع جديد عبر الإزاحات (tx, ty, tz).'
            },
            {
              en: 'Preserves object size, shape, and orientation.',
              ar: 'يحافظ على حجم وشكل واتجاه المجسم دون تغيير.'
            }
          ]
        }
      },
      {
        num: 6,
        title: 'معادلات الإزاحة ثلاثية الأبعاد (3D Translation Equations)',
        enTitle: '3D Translation Coordinate Equations',
        explanation: [
          'ده شرح سلايد 6: عشان نعمل إزاحة (Translate) لأي نقطة `(x, y, z)` في الفضاء بمقدار `tx` و `ty` و `tz`، كل اللي بنعمله هو عملية جمع مباشرة لكل إحداثي مع مقدار الإزاحة بتاعه!',
          'لو `tx` موجب النقطة بتتحرك يمين، ولو سالب بتتحرك شمال؛ ونفس الكلام مع `ty` (فوق/تحت) ومع `tz` (للأمام ناحيتك لو موجب، أو للخلف جوه الشاشة لو سالب).',
          'خد بالك إن التلات معادلات مستقلين تماماً عن بعض: تغيير `tx` مش بيأثر لا على `y\'` ولا على `z\'`.'
        ],
        points: [
          {
            term: "x' = x + tx",
            desc: 'الإحداثي الجديد على محور `x` يساوي القديم مضافاً إليه مسافة الإزاحة `tx`.'
          },
          {
            term: "y' = y + ty",
            desc: 'الإحداثي الجديد على محور `y` يساوي القديم مضافاً إليه مسافة الإزاحة `ty`.'
          },
          {
            term: "z' = z + tz",
            desc: 'الإحداثي الجديد على محور `z` يساوي القديم مضافاً إليه مسافة الإزاحة `tz`.'
          }
        ],
        notebook: {
          title: '3D Translation Equations:',
          lines: [
            {
              en: "x' = x + tx ,   y' = y + ty ,   z' = z + tz.",
              ar: 'نجمع tx و ty و tz على الإحداثيات x و y و z مباشرة.'
            },
            {
              en: 'Translation vector T = (tx, ty, tz) shifts each axis.',
              ar: 'متجه الإزاحة (tx, ty, tz) يحرك النقطة على كل محور.'
            }
          ]
        },
        depth: {
          title: 'مثال رقمي سريع على معادلات الإزاحة 3D',
          paragraphs: [
            'لو عندنا نقطة `P = (2, 5, -3)` وعايزين نعملها إزاحة بالمتجه `(tx, ty, tz) = (4, -2, 6)`:',
            'بنجمع كل إحداثي مع نظيره: `x\' = 2 + 4 = 6`، و `y\' = 5 + (-2) = 3`، و `z\' = -3 + 6 = 3`. يبقى الموقع الجديد `P\' = (6, 3, 3)` في ثانية واحدة!'
          ],
          formula: 'P(2, 5, -3) + T(4, -2, 6) = P\'(6, 3, 3)'
        }
      },
      {
        num: 7,
        title: 'رسم توضيحي للإزاحة ثلاثية الأبعاد (قبل وبعد النقل)',
        enTitle: 'Original Object vs Translated Object in 3D',
        explanation: [
          'ده شرح سلايد 7: الرسمة دي بتقارن بين المجسم الأصلي (`Original Object`) وهو عبارة عن هرم ثلاثي في الفضاء، وبين نفس المجسم بعد الإزاحة (`Translated Object`).',
          'لاحظ إن الرأس المعلمة بالنقطة الحمراء `(x, y, z)` اتحركت وبقت `(x\', y\', z\')` أقرب لمحور `z`، وكل باقي رؤوس الهرم اتحركت معاها بنفس المسافة ونفس الاتجاه بالظبط.',
          'بص على شكل الهرم وحجمه وزواياه: ما تغيروش ولا مليمتر واحد! وده المعنى العملي إن الإزاحة تحافظ على المجسم كجسم صلب.'
        ],
        points: [
          {
            term: 'Original Object with vertex (x, y, z)',
            desc: 'المجسم الأصلي (الهرم) في موقعه الابتدائي داخل نظام الإحداثيات ثلاثي الأبعاد.'
          },
          {
            term: 'Translated Object with vertex (x\', y\', z\')',
            desc: [
              'نفس المجسم بعد نقله بإضافة `(tx, ty, tz)` لكل رأس (Vertex) من رؤوسه.',
              'عملياً في الكمبيوتر جرافيكس، عشان نحرك مجسم متعدد الأوجه بنطبّق الإزاحة على رؤوسه (Vertices) بس ونعيد توصيل الأضلاع بينها!'
            ]
          }
        ],
        notebook: {
          title: 'Visualizing 3D Translation:',
          lines: [
            {
              en: 'Translate an object by shifting all of its vertices.',
              ar: 'لإزاحة مجسم كامل نطبق الإزاحة على جميع رؤوسه.'
            },
            {
              en: 'Edges, angles, and volume remain completely unchanged.',
              ar: 'الأضلاع والزوايا والحجم تبقى ثابتة تماماً بعد النقل.'
            }
          ]
        }
      },
      {
        num: 8,
        title: 'مصفوفة الإزاحة المتجانسة 4×4 (3D Translation Matrix)',
        enTitle: '4×4 Homogeneous 3D Translation Matrix',
        explanation: [
          'ده شرح سلايد 8: هنا بنحوّل التلات معادلات اللي في سلايد 6 لصورة مصفوفة متجانسة `4×4` مضروبة في متجه النقطة العمودي `[x, y, z, 1]^T`.',
          'بص على المصفوفة هتلاقيها سهلة الحفظ جداً: هي مصفوفة الوحدة `I_4` (القطر الرئيسي كله وحايد `1, 1, 1, 1` والباقي أصفار)، بس بنحط عوامل الإزاحة `tx, ty, tz` في أول تلات خانات من **العمود الرابع (الأخير)**!',
          'تعالى نتأكد بضرب صف × عمود: الصف الأول `[1, 0, 0, tx] · [x, y, z, 1]^T = x + tx = x\'`، والصف التاني `y + ty = y\'`، والتالت `z + tz = z\'`، والرابع `[0, 0, 0, 1] · [x, y, z, 1]^T = 1`. عشان كده الدكتور قال إنها امتداد مباشر للـ 2D Translation!'
        ],
        points: [
          {
            term: 'Homogeneous Matrix Form: P\' = T(tx, ty, tz) · P',
            desc: [
              'الصف 1: `[1, 0, 0, tx]` ← ينتج `x\' = 1·x + 0·y + 0·z + tx·1 = x + tx`.',
              'الصف 2: `[0, 1, 0, ty]` ← ينتج `y\' = y + ty`.',
              'الصف 3: `[0, 0, 1, tz]` ← ينتج `z\' = z + tz`.',
              'الصف 4: `[0, 0, 0, 1]` ← يحافظ على الإحداثي المتجانس `w = 1`.'
            ]
          },
          {
            term: 'Straightforward extension of the 2D translation',
            desc: 'في 2D كانت مصفوفة `3×3` فيها `tx, ty` في العمود التالت؛ هنا زودنا صف وعمود لمحور `z` فبقت `4×4` فيها `tx, ty, tz` في العمود الرابع.'
          }
        ],
        notebook: {
          title: '4x4 3D Translation Matrix:',
          lines: [
            {
              en: 'Identity 4x4 with [tx, ty, tz] placed in column 4.',
              ar: 'مصفوفة وحدة 4×4 مع وضع tx و ty و tz في العمود الرابع.'
            },
            {
              en: 'Row 4 is always [0, 0, 0, 1] for affine transforms.',
              ar: 'الصف الرابع دائماً [0, 0, 0, 1] في التحويلات التآلفية.'
            },
            {
              en: 'Direct 4x4 extension of the 3x3 2D translation matrix.',
              ar: 'امتداد مباشر لمصفوفة الإزاحة 2D ذات المقاس 3×3.'
            }
          ]
        },
        depth: {
          title: 'إزاي تتأكد إنك حطيت tx, ty, tz في المكان الصح (عمود ولا صف)؟',
          paragraphs: [
            'في منهجنا النقطة بتتكتب **متجه عمودي (Column Vector)** على اليمين `P\' = M · P`. وعشان `tx` يتضرب في الـ `1` اللي في آخر المتجه `[x, y, z, 1]^T`، لازم `tx, ty, tz` يكونوا في **العمود الرابع (Column 4)**!',
            'لو بالغلط حطيتهم في الصف الرابع هتلاقي الناتج `x\' = x` ومفيش إزاحة حصلت، وهتخرب الـ `1` اللي تحت — الصف الرابع بيستخدم بس في نظام الـ Row Vectors (زي DirectX القديم) مش نظامنا.'
          ],
          formula: 'T(tx,ty,tz) = [[1,0,0,tx], [0,1,0,ty], [0,0,1,tz], [0,0,0,1]]'
        },
        examSpot: {
          tag: 'Matrix Recall · Exam',
          items: [
            {
              en: 'In column-vector convention P\' = T · P, translation parameters (tx, ty, tz) occupy rows 1–3 of column 4.',
              ar: 'احفظها كويس: في نظامنا (`P\' = M · P`) عوامل الإزاحة دايماً في العمود الرابع والقطر الرئيسي كله وحايد.'
            }
          ]
        },
        quiz: {
          source: 'Lecture 9 · Slide 8',
          question: 'In the 4×4 homogeneous 3D translation matrix T(tx, ty, tz) using column vectors (P\' = T · P), where are tx, ty, and tz placed?',
          options: [
            'Along the main diagonal (positions (1,1), (2,2), (3,3))',
            'In the fourth row (positions (4,1), (4,2), (4,3))',
            'In the fourth column (positions (1,4), (2,4), (3,4))',
            'In the third column (positions (1,3), (2,3), (3,3))'
          ],
          correct: 2,
          explanation: 'في نظام المتجهات العمودية `P\' = T · P`، تُوضع عوامل الإزاحة `tx, ty, tz` في العمود الرابع (الصفوف 1 و 2 و 3) لتُضرب في الإحداثي المتجانس `1`.'
        }
      },
      {
        num: 9,
        title: 'خصائص الإزاحة 3D والصيغة المختصرة P\' = T(tx, ty, tz) · P',
        enTitle: '3D Translation Properties & Compact Notation',
        explanation: [
          'ده شرح سلايد 9: السلايد ده بيلخّص أهم صفتين نظريتين للإزاحة بيجوا كتير في أسئلة الـ True/False والـ MCQ، ومعاهم الصيغة المختصرة للضرب.',
          'أول صفة إن الإزاحة هي **Rigid-Body Transformation** (تحويل جسم صلب) — يعني بينقل المجسم من غير أي تشويه (Deformation): لا بيغير أطوال الأضلاع ولا الزوايا بينها.',
          'تاني صفة إن كل نقطة في المجسم بتتزاح بنفس المقدار بالظبط، وبنختصر المصفوفة الـ `4×4` كلها بالرمز `T(tx, ty, tz)` فنكتب المعادلة ببساطة `P\' = T(tx, ty, tz) · P`.'
        ],
        points: [
          {
            term: 'Rigid-body transformation (moves objects without deformation)',
            desc: 'تحويل الجسم الصلب يحافظ على المسافات والزوايا وشكل المجسم كما هو تماماً أثناء الحركة.'
          },
          {
            term: 'Every point in the object is translated by the same amount',
            desc: 'الإزاحة منتظمة على كامل المجسم: نفس المتجه `(tx, ty, tz)` يُضاف لكل نقطة بدون استثناء.'
          },
          {
            term: "P' = T(tx, ty, tz) · P   (where T is a 4×4 square matrix)",
            desc: 'الصيغة المختصرة القياسية اللي بنستخدمها لما نركّب عدة تحويلات ورا بعض في المسائل.'
          }
        ],
        notebook: {
          title: '3D Translation Properties:',
          lines: [
            {
              en: 'Translation is a rigid-body transform (no deformation).',
              ar: 'الإزاحة تحويل جسم صلب ينقل المجسم دون أي تشويه.'
            },
            {
              en: 'Every point shifts by the exact same (tx, ty, tz).',
              ar: 'كل نقطة في المجسم تُزاح بنفس المقدار بالضبط.'
            },
            {
              en: "Compact matrix form: P' = T(tx, ty, tz) · P (4x4).",
              ar: "الصيغة المختصرة: P' = T(tx, ty, tz) · P بمصفوفة 4×4."
            }
          ]
        },
        depth: {
          title: 'خاصية إضافية مهمة: تركيب إزاحتين متتاليتين (Additive Property)',
          paragraphs: [
            'لو عملت إزاحة أولى بـ `T(tx1, ty1, tz1)` وبعدها إزاحة تانية بـ `T(tx2, ty2, tz2)` وضربت المصفوفتين في بعض، هتلاقي الناتج بيساوي إزاحة واحدة بمجموع القيم: `T(tx1 + tx2, ty1 + ty2, tz1 + tz2)`!',
            'وده معناه كمان إن الإزاحات المتتالية **إبدالية (Commutative)** — يعني تزق المجسم يمين وبعدين فوق، هي بالظبط لو زقيته فوق وبعدين يمين!'
          ],
          formula: 'T(tx2, ty2, tz2) · T(tx1, ty1, tz1) = T(tx1 + tx2, ty1 + ty2, tz1 + tz2)'
        },
        examSpot: {
          tag: 'True/False · MCQ',
          items: [
            {
              en: '3D Translation is a rigid-body transformation: it moves objects without deformation.',
              ar: 'جملة امتحان مشهورة: الإزاحة والدوران هما التحويلان الأصليان للجسم الصلب (Rigid-body).'
            }
          ]
        }
      },
      {
        num: 10,
        title: 'معكوس الإزاحة ثلاثية الأبعاد (Inverse of 3D Translation)',
        enTitle: 'Inverse 3D Translation Matrix',
        explanation: [
          'ده شرح سلايد 10: إزاي نرجّع مجسم اتعمله إزاحة لمكانه الأصلي بالظبط؟ ده معنى **المصفوفة العكسية (Inverse Matrix)** `T⁻¹`!',
          'المنطق بديهي جداً: لو حركت المجسم `+5` يمين و `-3` لتحت و `+2` للأمام، عشان ترجّعه مكانه الأصلي بتحركه العكس تماماً: `-5` و `+3` و `-2`!',
          'يعني عشان نجيب معكوس مصفوفة الإزاحة `T⁻¹(tx, ty, tz)` مش محتاجين نحسب محددات ولا مصفوفة مرافقة؛ بنستبدل بس `tx, ty, tz` بسوالبها `-tx, -ty, -tz` فتبقى `T(-tx, -ty, -tz)`.'
        ],
        points: [
          {
            term: 'Replace tx, ty & tz with their negatives: -tx, -ty & -tz',
            desc: 'القاعدة الذهبية لمعكوس الإزاحة: اعكس إشارة كل عنصر من عناصر الإزاحة التلاتة في العمود الرابع.'
          },
          {
            term: "A' = T⁻¹(tx, ty, tz) · A   Or   A' = T(-tx, -ty, -tz) · A",
            desc: [
              'الضرب في المعكوس يلغي الإزاحة الأصلية تماماً لأن `T(-tx, -ty, -tz) · T(tx, ty, tz) = I_4` (مصفوفة الوحدة).',
              'لاحظ استخدام السلايد للرمز `A` و `A\'` كاسم للنقطة، وهو نفس فكرة `P` و `P\'`.'
            ]
          }
        ],
        notebook: {
          title: 'Inverse of 3D Translation:',
          lines: [
            {
              en: 'Negate parameters: T⁻¹(tx,ty,tz) = T(-tx,-ty,-tz).',
              ar: 'معكوس الإزاحة بعكس إشارات العوامل: T(-tx, -ty, -tz).'
            },
            {
              en: 'T(-tx, -ty, -tz) · T(tx, ty, tz) = I (Identity 4x4).',
              ar: 'ضرب المصفوفة في معكوسها يعطي مصفوفة الوحدة I.'
            }
          ]
        },
        depth: {
          title: 'ليه معكوس الإزاحة مهم جداً في مسائل الامتحان (الـ Fixed Point)؟',
          paragraphs: [
            'في المسائل المركبة (Composite Transformations) لما يطلب منك تعمل Scaling أو Rotation حول **نقطة ثابتة `(xf, yf, zf)`** بدل نقطة الأصل، بتستخدم الإزاحة ومعكوسها في ساندوتش مشهور جداً!',
            'أولاً بتعمل `T(-xf, -yf, -zf)` تنقل النقطة الثابتة للأصل، ثم تعمل التحويل المطلوب (`S` أو `R`)، وأخيراً تعمل المعكوس `T(xf, yf, zf)` ترجّع المجسم لمكانه!'
          ],
          formula: 'M = T(xf, yf, zf) · R · T(-xf, -yf, -zf)'
        },
        examSpot: {
          tag: 'Inverse Rule · Exam',
          items: [
            {
              en: 'T⁻¹(tx, ty, tz) = T(-tx, -ty, -tz) — simply negate the three translation parameters.',
              ar: 'قارن بين المعكوسات الثلاثة: الإزاحة تعكس الإشارة (`-t`)، التحجيم يقلب الكسر (`1/s`)، الدوران يعكس الزاوية (`-θ`).'
            }
          ]
        },
        quiz: {
          source: 'Lecture 9 · Slide 10',
          question: 'What is the inverse of the 3D translation matrix T(3, -5, 2)?',
          options: [
            'T(1/3, -1/5, 1/2)',
            'T(-3, 5, -2)',
            'T(-3, -5, -2)',
            'T(3, 5, 2)'
          ],
          correct: 1,
          explanation: 'معكوس الإزاحة يأتي بعكس إشارة كل معامل: `-3` و `-(-5) = +5` و `-2`، فتكون النتيجة `T(-3, 5, -2)`.'
        }
      },
      {
        num: 11,
        title: 'عنوان القسم الثاني: التحجيم ثلاثي الأبعاد (3D Scaling)',
        enTitle: 'Section 2: 3D Scaling',
        explanation: [
          'ده شرح سلايد 11: ننتقل الآن لثاني تحويل أساسي وهو **التحجيم ثلاثي الأبعاد (`3D Scaling`)** — يعني تكبير أو تصغير حجم المجسم في اتجاهات `x` و `y` و `z`.',
          'في الـ 3D ممكن نكبّر المجسم كله بنفس النسبة (Uniform Scaling)، أو نطوّله في محور ونضغطه في محور تاني (Non-uniform / Differential Scaling) حسب قيم `sx, sy, sz`.'
        ],
        points: [
          {
            term: '3D Scaling',
            desc: 'تغيير أبعاد المجسم ثلاثي الأبعاد بالضرب في معاملات التحجيم `sx, sy, sz` بالنسبة لنقطة الأصل `(0, 0, 0)`.'
          }
        ],
        notebook: {
          title: '3D Scaling — Core Idea:',
          lines: [
            {
              en: 'Resizes a 3D object along axes using (sx, sy, sz).',
              ar: 'تغيير حجم مجسم 3D على المحاور بعوامل (sx, sy, sz).'
            },
            {
              en: 'Standard scaling operates relative to origin (0,0,0).',
              ar: 'التحجيم القياسي يتم بالنسبة لنقطة الأصل (0,0,0).'
            }
          ]
        }
      },
      {
        num: 12,
        title: 'معادلات التحجيم ثلاثي الأبعاد (3D Scaling Equations)',
        enTitle: '3D Scaling Coordinate Equations',
        explanation: [
          'ده شرح سلايد 12: عشان نعمل تحجيم (`Scale`) لنقطة `(x, y, z)` بمعاملات التحجيم `sx` و `sy` و `sz`، بنضرب كل إحداثي مباشرة في معامل التحجيم الخاص بمحوره!',
          'لاحظ الفرق البسيط بين الإزاحة والتحجيم: الإزاحة كانت **جمع** (`x + tx`)، أما التحجيم فهو **ضرب** (`x × sx`).',
          'وبما إننا بنضرب الإحداثيات نفسها مباشرة في `sx, sy, sz`، فالنقطة الوحيدة اللي مش بتتحرك من مكانها أثناء التحجيم القياسي هي نقطة الأصل `(0, 0, 0)` لأن `0 × s = 0`!'
        ],
        points: [
          {
            term: "x' = x × sx",
            desc: 'ضرب إحداثي `x` في معامل التحجيم الأفقي `sx`.'
          },
          {
            term: "y' = y × sy",
            desc: 'ضرب إحداثي `y` في معامل التحجيم الرأسي `sy`.'
          },
          {
            term: "z' = z × sz",
            desc: 'ضرب إحداثي `z` في معامل التحجيم في اتجاه العمق `sz`.'
          }
        ],
        notebook: {
          title: '3D Scaling Equations:',
          lines: [
            {
              en: "x' = x · sx ,   y' = y · sy ,   z' = z · sz.",
              ar: 'نضرب كل إحداثي في معامل التحجيم الخاص بمحوره.'
            },
            {
              en: 'Origin (0, 0, 0) stays fixed during basic 3D scaling.',
              ar: 'نقطة الأصل (0, 0, 0) تبقى ثابتة أثناء التحجيم الأساسي.'
            }
          ]
        }
      },
      {
        num: 13,
        title: 'رسم توضيحي للتحجيم ثلاثي الأبعاد (الأثر على الحجم والموقع)',
        enTitle: 'Original Object vs Scaled Object in 3D',
        explanation: [
          'ده شرح سلايد 13: بص كويس جداً على الرسمة دي! فيها ملاحظة ذكية جداً بتفرق الطالب الفاهم من الطالب الحافظ.',
          'الهرم الأصلي (`Original Object`) لما عملنا له تكبير (`Scaled Object`) مش بس حجمه كِبِر — لأ، ده كمان **بِعِد عن نقطة الأصل** واتزحزح ناحية `+x`!',
          'ليه حصل كده؟ لأن معادلة التحجيم الأساسي `x\' = x · sx` بتضرب بُعد كل نقطة عن نقطة الأصل في `sx`؛ فلو `sx > 1` المجسم بيكبر ويبعد عن الأصل، ولو `0 < sx < 1` بيصغر ويقرب من الأصل!'
        ],
        points: [
          {
            term: 'Original Object (x, y, z) → Scaled Object (x\', y\', z\')',
            desc: [
              'عند التكبير (`s > 1`) بالنسبة لنقطة الأصل، يزداد حجم المجسم وتزداد المسافة بينه وبين نقطة الأصل معاً.',
              'عشان نكبّر مجسم في مكانه من غير ما يتحرك بعيد عن موقعه، بنحتاج نعمل Scaling حول Fixed Point (بإزاحة للأصل، ثم تحجيم، ثم إزاحة عكسية).'
            ]
          }
        ],
        notebook: {
          title: 'Side Effect of Scaling About Origin:',
          lines: [
            {
              en: 'Scaling about origin changes both size and position.',
              ar: 'التحجيم حول الأصل يغير الحجم والموقع معاً.'
            },
            {
              en: 's > 1 pushes away from origin; s < 1 pulls closer.',
              ar: 's > 1 يُبعد المجسم عن الأصل و s < 1 يقربه.'
            }
          ]
        },
        depth: {
          title: 'مثال رقمي يوضح ليه المجسم بيتحرك مع التكبير!',
          paragraphs: [
            'تخيل ضلع طوله `2` محصور بين النقطتين `(2, 0, 0)` و `(4, 0, 0)`. لو عملنا له `Scaling` بـ `sx = 2`:',
            'النقطة الأولى هتبقى `(4, 0, 0)` والتانية `(8, 0, 0)`. فعلاً طوله اتضاعف من `2` إلى `4`، لكن بدايته كمان اتحركت من `x = 2` إلى `x = 4` (بعدت عن الأصل)!'
          ],
          formula: '[2, 4] × (sx = 2)  ⇒  [4, 8]   (Length 2→4 AND shifted right!)'
        }
      },
      {
        num: 14,
        title: 'مصفوفة التحجيم المتجانسة 4×4 (3D Scaling Matrix)',
        enTitle: '4×4 Homogeneous 3D Scaling Matrix',
        explanation: [
          'ده شرح سلايد 14: هنا بنحط معادلات التحجيم التلاتة في مصفوفة متجانسة `4×4` جميلة جداً وبسيطة — مصفوفة قُطرية (Diagonal Matrix)!',
          'بص على القطر الرئيسي من فوق شمال لتحت يمين: `sx`، ثم `sy`، ثم `sz`، وفي الركن التحتاني اليمين `1`؛ وكل باقي خانات المصفوفة أصفار `0`!',
          'جرّب تضربها في `[x, y, z, 1]^T`: الصف الأول يديك `sx·x`، التاني `sy·y`، التالت `sz·z`، والرابع `1`. ومثل الإزاحة بالظبط، هي امتداد مباشر لمصفوفة الـ 2D Scaling اللي كانت `3×3`.'
        ],
        points: [
          {
            term: '4×4 Diagonal Scaling Matrix S(sx, sy, sz)',
            desc: [
              'الصف 1: `[sx, 0, 0, 0]` ← ينتج `x\' = sx · x`.',
              'الصف 2: `[0, sy, 0, 0]` ← ينتج `y\' = sy · y`.',
              'الصف 3: `[0, 0, sz, 0]` ← ينتج `z\' = sz · z`.',
              'الصف 4: `[0, 0, 0, 1]` ← يحافظ على الإحداثي المتجانس `1`.'
            ]
          },
          {
            term: 'Straightforward extension of the 2D scaling',
            desc: 'أضفنا فقط صف وعمود للمحور `z` بقيمة `sz` على القطر الرئيسي فانتقلنا من `3×3` إلى `4×4`.'
          }
        ],
        notebook: {
          title: '4x4 3D Scaling Matrix:',
          lines: [
            {
              en: 'Diagonal 4x4 matrix: diag(sx, sy, sz, 1).',
              ar: 'مصفوفة قطرية 4×4 عناصر قطرها (sx, sy, sz, 1).'
            },
            {
              en: 'All off-diagonal entries are zero.',
              ar: 'جميع العناصر خارج القطر الرئيسي تساوي صفراً.'
            },
            {
              en: 'Direct 4x4 extension of the 3x3 2D scaling matrix.',
              ar: 'امتداد مباشر لمصفوفة التحجيم 2D ذات المقاس 3×3.'
            }
          ]
        },
        depth: {
          title: 'تركيب تحجيمين متتاليين (Multiplicative Property)',
          paragraphs: [
            'على عكس الإزاحة اللي كانت بتتجمع، لو ضربت مصفوفتين تحجيم متتاليتين `S(sx2, sy2, sz2) · S(sx1, sy1, sz1)` هتلاقي القطر الرئيسي بيتضرب في بعضه: `S(sx1·sx2, sy1·sy2, sz1·sz2)`!',
            'وكمان التحجيم المتتالي **إبدالي (Commutative)** مع نفسه (تضرب في 2 ثم 3 زي 3 ثم 2)، لكنه **مش إبدالي** مع الإزاحة!'
          ],
          formula: 'S(sx2, sy2, sz2) · S(sx1, sy1, sz1) = S(sx1·sx2, sy1·sy2, sz1·sz2)'
        },
        examSpot: {
          tag: 'Matrix Recall · Exam',
          items: [
            {
              en: '3D Scaling matrix S(sx, sy, sz) puts sx, sy, sz, 1 along the main diagonal and 0 everywhere else.',
              ar: 'ما تتلخبطش بين الإزاحة والتحجيم: الإزاحة في العمود الرابع، والتحجيم على القطر الرئيسي!'
            }
          ]
        },
        quiz: {
          source: 'Lecture 9 · Slide 14',
          question: 'Applying S(2, 0.5, 3) to the point P = (4, 6, -2) produces which new point P\'?',
          options: [
            '(6, 6.5, 1)',
            '(8, 3, -6)',
            '(2, 12, -2/3)',
            '(8, 3, 6)'
          ],
          correct: 1,
          explanation: 'نضرب كل إحداثي في معامل محوره: `x\' = 4×2 = 8`، و `y\' = 6×0.5 = 3`، و `z\' = -2×3 = -6` فتكون النقطة `(8, 3, -6)`.'
        }
      },
      {
        num: 15,
        title: 'خصائص التحجيم 3D والصيغة المختصرة (وملحوظة دقيقة على السلايد!)',
        enTitle: '3D Scaling Properties & Compact Matrix Form',
        explanation: [
          'ده شرح سلايد 15: السلايد ده بيعرض الصيغة المختصرة للتحجيم `P\' = S(sx, sy, sz) · P` وبيذكر خصائصه — لكن هنا في **ملحوظة علمية مهمة جداً** لازم ننتبه ليها!',
          'السلايد مكتوب فيه نصاً: "The 3D scaling is a rigid-body transformation that magnify/reduce objects without deformation". واضح إن الجملة اتنقلت من قالب سلايد 9 (بتاع الإزاحة)، لكن علمياً التحجيم **مش** Rigid-body transformation لأنه بيغير الحجم والأطوال، وكمان لو `sx, sy, sz` مش متساويين (Non-uniform) بيحصل تشويه للنسب (Deformation)!',
          'الصح إننا نفهم الاتنين: نبقى عارفين نص السلايد (بافتراض Uniform Scaling `sx = sy = sz` يحافظ على الشكل بدون تشويه نسبي)، وعارفين الحقيقة الرياضية إن الـ Rigid-Body Transformations بالمعنى الدقيق هما الـ **Translation** والـ **Rotation** فقط.'
        ],
        points: [
          {
            term: 'Slide text: "The 3D scaling is a rigid-body transformation that magnify/reduce objects without deformation."',
            desc: [
              'تنبيه مهم على السلايد: فيه زلة صياغة ونحوية (`magnify/reduce` بدل `magnifies/reduces`)، والأهم علمياً أن الـ Rigid-Body يحافظ على الأبعاد والمسافات (مثل الإزاحة والدوران)، بينما التحجيم يغيّر الحجم!',
              'عدم التشويه (Without deformation) يتحقق في التحجيم فقط عند الـ Uniform Scaling (`sx = sy = sz`) حيث تتساوى نسب التكبير/التصغير في كل المحاور.'
            ]
          },
          {
            term: 'Every point in the object is scaled by the same amount',
            desc: 'تُطبّق نفس مصفوفة التحجيم `S(sx, sy, sz)` على جميع رؤوس ونقاط المجسم.'
          },
          {
            term: "P' = S(sx, sy, sz) · P   (where S is the 4×4 square matrix)",
            desc: 'الصيغة المختصرة القياسية لمصفوفة التحجيم الثلاثي الأبعاد.'
          }
        ],
        notebook: {
          title: '3D Scaling Form & Rigid-Body Note:',
          lines: [
            {
              en: "Compact matrix form: P' = S(sx, sy, sz) · P (4x4).",
              ar: "الصيغة المختصرة: P' = S(sx, sy, sz) · P بمصفوفة 4×4."
            },
            {
              en: 'Uniform scaling (sx=sy=sz) keeps proportions intact.',
              ar: 'التحجيم المنتظم (sx=sy=sz) يحافظ على نسب الشكل.'
            },
            {
              en: 'Note: Strictly, only Translation & Rotation are rigid.',
              ar: 'تنبيه: علمياً الإزاحة والدوران فقط تحويلات جسم صلب.'
            }
          ]
        },
        depth: {
          title: 'Uniform Scaling مقابل Non-Uniform Scaling (Differential Scaling)',
          paragraphs: [
            'لما تكون `sx = sy = sz` ده اسمه **Uniform Scaling** (تحجيم منتظم): المكعب يفضل مكعب والكرة تفضل كرة، بس أكبر أو أصغر — وده بيسموه في الهندسة Similarity Transformation (يحافظ على الزوايا والنسب).',
            'أما لما تختلف القيم (مثلاً `sx = 3, sy = 1, sz = 1`) ده اسمه **Non-uniform / Differential Scaling**: الكرة تتمط وتتحول لشكل بيضاوي (Ellipsoid)، والمكعب يتحول لمتوازي مستطيلات (يعني بيحصل تشويه في النسب!).'
          ],
          formula: 'Uniform: sx = sy = sz   |   Non-Uniform: sx ≠ sy or sy ≠ sz'
        },
        examSpot: {
          tag: 'Slide Note · Exam',
          items: [
            {
              en: 'Strict textbook rule: Translation and Rotation are rigid-body transforms; Scaling alters size (uniform keeps shape, non-uniform distorts).',
              ar: 'خلي بالك في الأسئلة: الإزاحة والدوران يحافظان على الحجم والشكل، أما التحجيم فيغير الحجم (والمنتظم فقط يحافظ على النسب).'
            }
          ]
        }
      },
      {
        num: 16,
        title: 'شروط وقيم معاملات التحجيم (Magnification vs Reduction)',
        enTitle: 'Scaling Factor Conditions (sx > 1, sx < 1, sx = 1, sx > 0)',
        explanation: [
          'ده شرح سلايد 16: السلايد ده واضح ومباشر جداً وبيجي منه أسئلة MCQ مضمونة! بيلخّصلك تأثير قيمة معامل التحجيم `sx` (ونفس القاعدة بالظبط بتنطبق على `sy` و `sz`).',
          'لو المعامل أكبر من `1` (`sx > 1`) بيحصل **تكبير (`Magnification`)**؛ ولو أصغر من `1` (يعني بين `0` و `1`) بيحصل **تصغير (`Reduction`)**؛ ولو بيساوي `1` بالظبط (`sx = 1`) فمافيش أي تغيير (`No Scaling`) لأن الضرب في `1` بيطلع نفس الرقم!',
          'وأهم شرط في آخر السلايد: **`sx must be greater than 0`** — يعني لازم يكون موجب أكبر من الصفر، لأن الصفر بيفرم المجسم ويطبّقه في مستوى واحد، والسالب بيعمل انعكاس (Reflection) مش تحجيم صافي!'
        ],
        points: [
          {
            term: 'sx > 1 is called magnification',
            desc: 'التكبير: المجسم يتمدد على محور `x` (مثلاً `sx = 2` يضاعف البُعد على `x`).'
          },
          {
            term: 'sx < 1 is called reduction',
            desc: 'التصغير (المقصود `0 < sx < 1`): المجسم ينكمش على محور `x` (مثلاً `sx = 0.5` يصغّره للنصف).'
          },
          {
            term: 'sx = 1 , No Scaling',
            desc: 'لا يحدث تحجيم على هذا المحور؛ ولو `sx = sy = sz = 1` تتحول المصفوفة لمصفوفة الوحدة `I_4`.'
          },
          {
            term: 'sx must be greater than 0',
            desc: [
              'يجب أن تكون معاملات التحجيم موجبة (`sx, sy, sz > 0`).',
              'لو `s = 0` ينهار البُعد لصفر (Projection/Collapse)، ولو `s < 0` يقلب المجسم بالانعكاس (Reflection).'
            ]
          }
        ],
        notebook: {
          title: 'Scaling Factor Rules (applies to sx, sy, sz):',
          lines: [
            { isGroup: true, en: '3 Scaling Factor Cases:', ar: 'الحالات الثلاث لمعامل التحجيم:' },
            {
              en: '1) s > 1: Magnification (enlarges object).',
              ar: 's > 1 تعني تكبير (Magnification) للمجسم.'
            },
            {
              en: '2) 0 < s < 1: Reduction (shrinks object).',
              ar: '0 < s < 1 تعني تصغير (Reduction) للمجسم.'
            },
            {
              en: '3) s = 1: No scaling (identity). Must have s > 0.',
              ar: 's = 1 بدون تغيير، ويشترط أن يكون s > 0 دائماً.'
            }
          ]
        },
        depth: {
          title: 'ماذا يحدث لو خالفنا الشرط وجربنا s = 0 أو s < 0؟',
          paragraphs: [
            'لو حطيت `sx = 0`، كل قيم `x\'` هتبقى `0` — يعني المجسم الثلاثي الأبعاد هيتفعص ويبقى مسطّح تماماً على مستوى `y-z` ومش هتعرف ترجّعه أبداً (المصفوفة ساعتها مالهاش معكوس لأن `1/0` غير معرّف!).',
            'أما لو حطيت `sx = -1` (سالب)، فالنقطة `(x, y, z)` تتحول لـ `(-x, y, z)` — ده انعكاس (Reflection) عبر مستوى `y-z` مش تحجيم عادي!'
          ]
        },
        examSpot: {
          tag: 'Rules · MCQ',
          items: [
            {
              en: 'sx > 1 = magnification | 0 < sx < 1 = reduction | sx = 1 = no scaling | constraint: sx > 0.',
              ar: 'احفظ الأربعة سطور دول بالترتيب — خاصة إن `s` لازم تكون أكبر من الصفر عشان المصفوفة تفضل قابلة للعكس بدون انعكاس.'
            }
          ]
        },
        quiz: {
          source: 'Lecture 9 · Slide 16',
          question: 'Which condition on the scaling factor sx produces a reduction (shrinking) without reflection or collapse?',
          options: [
            'sx > 1',
            '0 < sx < 1',
            'sx = 1',
            'sx < 0'
          ],
          correct: 1,
          explanation: 'التصغير (Reduction) يحدث عندما يكون معامل التحجيم موجباً وأصغر من 1 (`0 < sx < 1`)، لأن `sx > 1` تكبير، و `sx = 1` بدون تغيير، والقيم السالبة تسبب انعكاساً.'
        }
      },
      {
        num: 17,
        title: 'معكوس التحجيم ثلاثي الأبعاد (Inverse of 3D Scaling)',
        enTitle: 'Inverse 3D Scaling Matrix',
        explanation: [
          'ده شرح سلايد 17: لو كبّرت مجسم مرتين (`sx = 2`) وعايز ترجّعه لحجمه الأصلي، بتعمل إيه؟ بتضربه في النص (`1/2`)!',
          'عشان كده معكوس مصفوفة التحجيم `S⁻¹(sx, sy, sz)` بيتجاب فوراً بتبديل كل معامل تحجيم بـ **مقلوبه الضربي (`Reciprocal`)**: يعني `1/sx` و `1/sy` و `1/sz`!',
          'وكمان دلوقتي فهمت سبب إضافي لشرط سلايد 16 إن `sx, sy, sz > 0` — لأن لو أي واحد فيهم بيساوي صفر مش هينفع نقسم عليه نجيب `1/s`!'
        ],
        points: [
          {
            term: 'Replace sx, sy & sz with their reciprocals: 1/sx, 1/sy & 1/sz',
            desc: 'على القطر الرئيسي للمصفوفة العكسية نضع `1/sx` و `1/sy` و `1/sz` و `1`.'
          },
          {
            term: "A' = S⁻¹(sx, sy, sz) · A   Or   A' = S(1/sx, 1/sy, 1/sz) · A",
            desc: 'ضرب `S(1/sx, 1/sy, 1/sz) · S(sx, sy, sz)` يعطي القطر `(1, 1, 1, 1)` أي مصفوفة الوحدة `I_4`.'
          }
        ],
        notebook: {
          title: 'Inverse of 3D Scaling:',
          lines: [
            {
              en: 'Use reciprocals: S⁻¹(sx,sy,sz) = S(1/sx, 1/sy, 1/sz).',
              ar: 'معكوس التحجيم بمقلوب العوامل: S(1/sx, 1/sy, 1/sz).'
            },
            {
              en: 'Requires sx, sy, sz != 0 so reciprocals exist.',
              ar: 'يشترط عدم تساوي العوامل بالصفر لوجود المقلوب.'
            }
          ]
        },
        depth: {
          title: 'تحقق سريع بمثال رقمي لمعكوس التحجيم',
          paragraphs: [
            'لو طبّقنا تحجيم `S(2, 0.5, 4)` على نقطة، المعكوس بتاعه هو `S(1/2, 1/0.5, 1/4) = S(0.5, 2, 0.25)`.',
            'لاحظ إن المقلوب بتاع التصغير (`0.5`) هو تكبير (`2`)، والمقلوب بتاع التكبير (`4`) هو تصغير (`0.25`) — وبضربهم معاً يرجع كل بُعد إلى `1`!'
          ],
          formula: 'S(0.5, 2, 0.25) · S(2, 0.5, 4) = S(1, 1, 1) = I_4'
        },
        examSpot: {
          tag: 'Inverse Rule · MCQ',
          items: [
            {
              en: 'S⁻¹(sx, sy, sz) = S(1/sx, 1/sy, 1/sz) — reciprocals (NOT negatives!).',
              ar: 'فخ شائع في الامتحان: معكوس التحجيم هو المقلوب (`1/s`) مش السالب (`-s`)؛ السالب ده بتاع الإزاحة!'
            }
          ]
        }
      },
      {
        num: 18,
        title: 'عنوان القسم الثالث: الدوران ثلاثي الأبعاد (3D Rotation)',
        enTitle: 'Section 3: 3D Rotation',
        explanation: [
          'ده شرح سلايد 18: وصلنا لأمتع وأهم جزء في الفصل الخامس كله وهو **الدوران ثلاثي الأبعاد (`3D Rotation`)**!',
          'في الـ 2D كنا بندور حوالين **نقطة** (مثل نقطة الأصل)، لأن المستوى المسطّح مالوش غير اتجاه دوران واحد. أما في الـ 3D فإحنا بندور حوالين **محور (Axis of Rotation)** — وده اللي هيخلي عندنا 3 أنواع دوران أساسية (`X, Y, Z`)!'
        ],
        points: [
          {
            term: '3D Rotation',
            desc: 'تدوير مجسم ثلاثي الأبعاد بزاوية `θ` حول خط مستقيم يُسمى محور الدوران (Axis of Rotation) دون تغيير حجمه أو شكله.'
          }
        ],
        notebook: {
          title: '3D Rotation — Core Shift from 2D:',
          lines: [
            {
              en: '2D rotates around a point; 3D rotates around an axis.',
              ar: 'في 2D ندور حول نقطة، وفي 3D ندور حول محور.'
            },
            {
              en: 'Three principal axes: x-axis, y-axis, and z-axis.',
              ar: 'توجد ثلاثة محاور دوران رئيسية: x و y و z.'
            }
          ]
        }
      },
      {
        num: 19,
        title: 'تعريف الدوران 3D وعلاقة محور الدوران بالمستويات الإحداثية',
        enTitle: '3D Rotation Definition & Perpendicular Coordinate Planes',
        explanation: [
          'ده شرح سلايد 19: السلايد ده بيشرح نقطة هندسية جميلة جداً بتخليك تتخيل أي دوران 3D كأنه دوران 2D بالظبط!',
          'تعريف الـ 3D Rotation بيعتمد على اختيار **محور الدوران (Axis of Rotation)**، وعندنا تلات مستويات إحداثية نقدر نختار المحور عمودي (Perpendicular) على واحد منها:',
          'العمودي على مستوى `X-Y` هو **محور `Z`** (فالدوران يحصل جوه مستوى `X-Y` و `z` يفضل ثابت!)، والعمودي على مستوى `X-Z` هو **محور `Y`** (فـ `y` يفضل ثابت!)، والعمودي على مستوى `Y-Z` هو **محور `X`** (فـ `x` يفضل ثابت!).'
        ],
        points: [
          {
            term: 'A 3D rotation is a transformation that produces a rotation of an object',
            desc: 'تحويل هندسي يغيّر اتجاه المجسم (Orientation) بتدويره بزاوية `θ`.'
          },
          {
            term: 'The definition of the 3D rotation is based on the axis of rotation',
            desc: 'لا يكفي تحديد الزاوية `θ` وحدها في الـ 3D؛ لا بد من تحديد محور الدوران الذي تدور حوله النقاط.'
          },
          {
            term: 'Axis perpendicular to: X-Y plane, X-Z plane, or Y-Z plane',
            desc: [
              'عمودي على مستوى `X-Y` ← يعني الدوران حول **محور `Z`** (`z\' = z` ثابت، و `x, y` يتغيران).',
              'عمودي على مستوى `X-Z` ← يعني الدوران حول **محور `Y`** (`y\' = y` ثابت، و `x, z` يتغيران).',
              'عمودي على مستوى `Y-Z` ← يعني الدوران حول **محور `X`** (`x\' = x` ثابت، و `y, z` يتغيران).'
            ]
          }
        ],
        notebook: {
          title: 'Rotation Axis & Coordinate Planes:',
          lines: [
            {
              en: '3D rotation requires both angle θ and rotation axis.',
              ar: 'الدوران 3D يتطلب تحديد الزاوية θ ومحور الدوران.'
            },
            {
              en: 'Axis ⊥ X-Y is Z; ⊥ X-Z is Y; ⊥ Y-Z is X.',
              ar: 'العمودي على X-Y هو Z، وعلى X-Z هو Y، وعلى Y-Z هو X.'
            },
            {
              en: 'Coordinate along the rotation axis remains unchanged.',
              ar: 'الإحداثي الموازي لمحور الدوران يبقى ثابتاً لا يتغير.'
            }
          ]
        },
        depth: {
          title: 'القاعدة الذهبية: كل دوران 3D حول محور رئيسي هو في الحقيقة دوران 2D!',
          paragraphs: [
            'تخيل إنك بتدور مجسم حول محور `x` (العمودي على مستوى `Y-Z`). كل نقطة في المجسم بترسم دايرة موازية لمستوى `Y-Z`، فبُعدها على محور `x` ما بيتغيرش أبداً (`x\' = x`)!',
            'وده معناه إن الدوران حول `z` هو نفس معادلات الـ 2D القديمة على `(x, y)`، والدوران حول `x` هو نفس معادلات الـ 2D على `(y, z)`، والدوران حول `y` هو نفس معادلات الـ 2D على `(z, x)` بالترتيب الدوري!'
          ]
        },
        examSpot: {
          tag: 'Plane ↔ Axis · MCQ',
          items: [
            {
              en: 'Perpendicular to Y-Z plane → X-axis | Perpendicular to X-Z plane → Y-axis | Perpendicular to X-Y plane → Z-axis.',
              ar: 'سؤال امتحان سريع: لو قالك دوران في مستوى `Y-Z` أو عمودي عليه، فالمحور هو الحرف الناقص (`X`)!'
            }
          ]
        }
      },
      {
        num: 20,
        title: 'خيارات الدوران الثلاثة ومسميات الطيران (Pitch, Yaw, Roll)',
        enTitle: 'Three Principal 3D Rotations: Pitch, Yaw, and Roll',
        explanation: [
          'ده شرح سلايد 20: السلايد ده من أشهر السلايدات في الامتحانات! بيديك التلات خيارات للدوران حول المحاور الأساسية مع أسمائهم المشهورة في الطيران والألعاب (Euler Angles) مرسومة على طيارة واضحة.',
          '1) الدوران حول محور `x` اسمه **Pitch** (الميلان للأعلى والأسفل — زي مقدمة الطيارة لما تطلع لفوق عند الإقلاع أو تنزل لتحت عند الهبوط، حول المحور العرضي Lateral).',
          '2) الدوران حول محور `y` اسمه **Yaw** (الالتفاف يمين وشمال زي حركة "لأ" بالرأس، حول المحور الرأسي Vertical). 3) الدوران حول محور `z` اسمه **Roll** (التدحرج أو إمالة الجناحين يمين وشمال حول المحور الطولي Longitudinal).'
        ],
        points: [
          {
            term: '1- Rotate about x-axis (is called pitch)',
            desc: 'دوران حول المحور العرضي (`Lateral axis`) — يرفع أو يخفض مقدمة الطائرة (مثل إيماءة "نعم" بالرأس).'
          },
          {
            term: '2- Rotate about y-axis (is called yaw)',
            desc: 'دوران حول المحور الرأسي (`Vertical axis`) — يلف الجسم يميناً أو يساراً (مثل حركة "لأ" بالرأس).'
          },
          {
            term: '3- Rotate about z-axis (is called roll)',
            desc: 'دوران حول المحور الطولي (`Longitudinal axis`) — يميل جناحي الطائرة جانباً (مثل إمالة الرأس نحو الكتف).'
          }
        ],
        notebook: {
          title: 'Pitch, Yaw & Roll (Euler Rotations):',
          lines: [
            { isGroup: true, en: '3 Principal 3D Rotation Names:', ar: 'مسميات الدوران الثلاثة حول المحاور:' },
            {
              en: 'Rotate about x-axis = Pitch (lateral, nose up/down).',
              ar: 'الدوران حول محور x يسمى Pitch (ميلان لأعلى ولأسفل).'
            },
            {
              en: 'Rotate about y-axis = Yaw (vertical, turn left/right).',
              ar: 'الدوران حول محور y يسمى Yaw (التفاف يميناً ويساراً).'
            },
            {
              en: 'Rotate about z-axis = Roll (longitudinal, tilt wings).',
              ar: 'الدوران حول محور z يسمى Roll (إمالة جانبية).'
            }
          ]
        },
        depth: {
          title: 'لمحة سريعة على الـ 3 مصفوفات وسر انقلاب إشارة الـ Y-axis!',
          paragraphs: [
            'المحاضرة دي بتكمل تفصيل محور `x` (في سلايد 21–24)، والمحاضرة الجاية بتكمل `y` و `z` — بس خد القاعدة الذهبية من دلوقتي عشان تبقى سابق بخطوة: الترتيب الدوري لنظام اليد اليمنى هو `X → Y → Z → X`!',
            'في الدوران حول `z`: نلف من `x → y` فـ `-sin θ` فوق يمين (`R[1,2]`). وفي الدوران حول `x`: نلف من `y → z` فـ `-sin θ` فوق يمين (`R[2,3]`). لكن في الدوران حول `y`: الترتيب الدوري هو `z → x` (وليس `x → z`!)، فلما نكتب الصفوف بترتيب `(x, y, z)` تنعكس الإشارات فتلاقي `+sin θ` في الصف 1 العمود 3، و `-sin θ` في الصف 3 العمود 1! ده أشهر سؤال فخ في امتحانات الجرافيكس كلها!'
          ],
          formula: 'Ry(θ):  x\' = x cos θ + z sin θ  ,   y\' = y  ,   z\' = -x sin θ + z cos θ'
        },
        examSpot: {
          tag: 'Terminology · MCQ',
          items: [
            {
              en: 'x-axis → Pitch | y-axis → Yaw | z-axis → Roll.',
              ar: 'احفظ الربط بالترتيب: `x = Pitch`، `y = Yaw`، `z = Roll` (بتتكرر كتير في أسئلة الاختياري والتوصيل!).'
            }
          ]
        },
        quiz: {
          source: 'Lecture 9 · Slide 20',
          question: 'According to the 3D rotation terminology, rotating an object about the x-axis, y-axis, and z-axis are called respectively:',
          options: [
            'Roll, Pitch, Yaw',
            'Yaw, Roll, Pitch',
            'Pitch, Yaw, Roll',
            'Pitch, Roll, Yaw'
          ],
          correct: 2,
          explanation: 'الدوران حول محور `x` يُسمى `Pitch`، وحول محور `y` يُسمى `Yaw`، وحول محور `z` يُسمى `Roll`.'
        }
      },
      {
        num: 21,
        title: 'الدوران حول محور X — تخيل زاوية النظر والمعادلات',
        enTitle: '3D Rotation About the x-axis (Equations & View)',
        explanation: [
          'ده شرح سلايد 21: هنا بنبدأ أول دوران بالتفصيل وهو **الدوران حول محور `x` (Pitch)**. بص على الرسمة العسل دي: فيه شخص واقف على الطرف الموجب لمحور `x` وباصص ناحية نقطة الأصل (السهم الأزرق)!',
          'لما تبص من `+x` ناحية الأصل، هتلاقي محور `y` طالع لفوق ومحور `z` رايح شمال — فاتجاه الدوران الموجب عكس عقارب الساعة (السهم الأحمر المقوّس) بيلف النقطة من `+y` نحو `+z`!',
          'وبالتالي: إحداثي `x` ما بيتغيرش (`x\' = x`)، أما `y` و `z` فبياخدوا بالظبط نفس معادلات الدوران الـ 2D لما تبدل `(x, y)` بـ `(y, z)`: يعني `y\' = y cos θ - z sin θ` و `z\' = y sin θ + z cos θ`!'
        ],
        points: [
          {
            term: 'Observer looking from +x toward the origin (Blue arrow + Red CCW arrow)',
            desc: 'عند النظر من الاتجاه الموجب لمحور `x` تجاه نقطة الأصل، يكون الدوران الموجب `+θ` عكس عقارب الساعة (من `+y` إلى `+z`) طبقاً لقاعدة اليد اليمنى.'
          },
          {
            term: "x' = x",
            desc: 'محور الدوران هو `x`، لذلك يظل الإحداثي `x` ثابتاً تماماً لكل نقطة.'
          },
          {
            term: "y' = y cos θ - z sin θ",
            desc: 'المعادلة الأولى في مستوى `Y-Z` (مناظرة لـ `x\' = x cos θ - y sin θ` في الـ 2D).'
          },
          {
            term: "z' = y sin θ + z cos θ",
            desc: 'المعادلة الثانية في مستوى `Y-Z` (مناظرة لـ `y\' = x sin θ + y cos θ` في الـ 2D).'
          }
        ],
        notebook: {
          title: '3D Rotation About x-axis Equations:',
          lines: [
            {
              en: "x' = x   (x stays constant during x-axis rotation).",
              ar: "تظل x' = x ثابتة أثناء الدوران حول محور x."
            },
            {
              en: "y' = y cos θ - z sin θ ,   z' = y sin θ + z cos θ.",
              ar: "معادلتا مستوى Y-Z: y'=y cosθ-z sinθ و z'=y sinθ+z cosθ."
            },
            {
              en: 'Positive +θ rotates CCW from +y toward +z.',
              ar: 'الزاوية الموجبة +θ تدور عكس عقارب الساعة من +y لـ +z.'
            }
          ]
        },
        depth: {
          title: 'اختبار سريع بالزاوية 90° للتأكد من الإشارات في ثانيتين!',
          paragraphs: [
            'لو شكيت في إشارة `-sin θ` في الامتحان، جرب فوراً النقطة `(0, 1, 0)` (على محور `+y`) ودورها `+90°` حول `+x`: بقاعدة اليد اليمنى لازم تروح لمحور `+z` يعني `(0, 0, 1)`!',
            'عوّض في المعادلات بـ `cos 90° = 0` و `sin 90° = 1`: `x\' = 0`، و `y\' = 1(0) - 0(1) = 0`، و `z\' = 1(1) + 0(0) = +1` ← طلعت `(0, 0, 1)` بالظبط! يبقى الإشارات سليمة 100%!'
          ],
          formula: 'Test θ = 90° on (0, 1, 0):  y\' = 0 ,  z\' = +1  ⇒  (0, 0, 1) ✓'
        },
        examSpot: {
          tag: 'Formula · Exam',
          items: [
            {
              en: 'X-rotation keeps x fixed and applies cyclic (y → z) 2D rotation: y\' = y cosθ - z sinθ, z\' = y sinθ + z cosθ.',
              ar: 'اختبر معادلتك دايماً بنقطة `(0, 1, 0)` عند `θ = 90°`: لازم تتحول لـ `(0, 0, 1)`!'
            }
          ]
        }
      },
      {
        num: 22,
        title: 'مصفوفة الدوران حول محور X مقاس 4×4 (CCW)',
        enTitle: '4×4 Counterclockwise X-Axis Rotation Matrix',
        explanation: [
          'ده شرح سلايد 22: هنا بنكتب معادلات الدوران حول محور `x` في صورة مصفوفة متجانسة `4×4` جميلة ومنظّمة.',
          'بص على شكل المصفوفة: الصف الأول والعمود الأول زي مصفوفة الوحدة (`1` في الركن الأول والباقي أصفار) لأن `x\' = x` ثابت؛ والصف الرابع والعمود الرابع برضه `0, 0, 0, 1` عشان الإحداثيات المتجانسة!',
          'وفي النص بالظبط (الصفين 2 و 3 والعمودين 2 و 3) بتقعد كتلة الـ `2×2` المشهورة بتاعة الدوران: `[[cos θ, -sin θ], [sin θ, cos θ]]`. وبكده يبقى الدوران 3D هو **Rigid-Body Transformation** حقيقي يدور المجسم بدون أي تشويه.'
        ],
        points: [
          {
            term: '4×4 CCW X-Rotation Matrix R3_x(θ)',
            desc: [
              'الصف 1: `[1, 0, 0, 0]` ← ينتج `x\' = x`.',
              'الصف 2: `[0, cos θ, -sin θ, 0]` ← ينتج `y\' = y cos θ - z sin θ`.',
              'الصف 3: `[0, sin θ, cos θ, 0]` ← ينتج `z\' = y sin θ + z cos θ`.',
              'الصف 4: `[0, 0, 0, 1]` ← يحافظ على الإحداثي المتجانس `1`.'
            ]
          },
          {
            term: 'The 3D rotation is a rigid-body transformation that rotates objects without deformation',
            desc: 'الدوران يحافظ تماماً على أطوال الأضلاع والزوايا وحجم المجسم (ملحوظة نحوية بسيطة بالسلايد: مكتوبة `that rotate` والمقصود `that rotates`).'
          }
        ],
        notebook: {
          title: '4x4 X-Axis Rotation Matrix (CCW):',
          lines: [
            {
              en: 'Row 1: [1, 0, 0, 0] and Row 4: [0, 0, 0, 1].',
              ar: 'الصف الأول [1, 0, 0, 0] والرابع [0, 0, 0, 1].'
            },
            {
              en: 'Inner 2x2 (y,z): [[cosθ, -sinθ], [sinθ, cosθ]].',
              ar: 'الكتلة الداخلية (y,z): [[cosθ, -sinθ], [sinθ, cosθ]].'
            },
            {
              en: '3D rotation is a true rigid-body transform.',
              ar: 'الدوران 3D تحويل جسم صلب حقيقي بلا تشويه.'
            }
          ]
        },
        depth: {
          title: 'مقارنة 3×3 إلى 4×4: إزاي بنوسّع أي مصفوفة دوران 3×3 لمصفوفة 4×4؟',
          paragraphs: [
            'مصفوفة الدوران الأساسية في الفضاء `3D` مقاسها `3×3` (الجزء العلوي الأيسر). عشان نحولها لـ `4×4` في الإحداثيات المتجانسة، بنضيف عمود رابع `[0, 0, 0]^T` وصف رابع `[0, 0, 0]` ونحط `1` في الركن السفلي الأيمن `(4, 4)`.',
            'القاعدة دي واحدة لكل مصفوفات الدوران والتحجيم الخطية (`R` و `S`) — بتخليهم متوافقين للضرب المباشر مع مصفوفة الإزاحة `T`!'
          ],
          formula: 'R3_x(θ) = [[1, 0, 0, 0], [0, cosθ, -sinθ, 0], [0, sinθ, cosθ, 0], [0, 0, 0, 1]]'
        },
        examSpot: {
          tag: 'Matrix · Worked Problem',
          items: [
            {
              en: 'In R3_x(θ), -sin θ is at Row 2 Col 3 and +sin θ is at Row 3 Col 2 (unlike Ry where +sin θ is at Row 1 Col 3!).',
              ar: 'انتبه لمكان السالب: في `Rx` السالب في الصف 2 العمود 3 (`-sin θ`)، وهيبان الفرق مع `Ry` اللي السالب فيها في الصف 3 العمود 1!'
            }
          ]
        },
        quiz: {
          source: 'Lecture 9 · Slide 22',
          question: 'What are the new coordinates of point P = (2, 0, 3) after a 90° counterclockwise rotation about the x-axis?',
          options: [
            '(2, 3, 0)',
            '(2, -3, 0)',
            '(-3, 0, 2)',
            '(0, 2, 3)'
          ],
          correct: 1,
          explanation: 'عند `θ = 90°` تكون `cos 90° = 0` و `sin 90° = 1`، فيكون `x\' = 2`، و `y\' = 0(0) - 3(1) = -3`، و `z\' = 0(1) + 3(0) = 0` ← النقطة `(2, -3, 0)`.'
        }
      },
      {
        num: 23,
        title: 'الصيغة المختصرة للدوران حول محور X — P\' = R3_x(θ) · P',
        enTitle: 'Compact Matrix Notation for X-Axis Rotation',
        explanation: [
          'ده شرح سلايد 23: زي ما عملنا في الإزاحة (`T`) وفي التحجيم (`S`)، السلايد ده بيعتمد الرمز المختصر القياسي للدوران ثلاثي الأبعاد حول محور `x` وهو `R3_x(θ)`.',
          'الرقم `3` في `R3_x` بيدل على إنه دوران ثلاثي الأبعاد (مصفوفة `4×4`)، والحرف الصغير `x` بيحدد محور الدوران، والزاوية `θ` هي زاوية الدوران المطبّقة بالتساوي على كل نقطة في المجسم.'
        ],
        points: [
          {
            term: 'Every point in the object is rotated by the same angle',
            desc: 'جميع رؤوس ونقاط المجسم تدور بنفس الزاوية `θ` حول محور `x`، مما يحافظ على شكل المجسم.'
          },
          {
            term: "P' = R3_x(θ) · P   (where R3_x(θ) is the 4×4 square matrix)",
            desc: 'الصيغة المختصرة لكتابة الدوران حول محور `x`، وبالمثل ستكون `R3_y(θ)` و `R3_z(θ)` لباقي المحاور.'
          }
        ],
        notebook: {
          title: 'Compact X-Rotation Notation:',
          lines: [
            {
              en: 'Every vertex rotates by the same angle θ about x.',
              ar: 'تدور كل نقطة في المجسم بنفس الزاوية θ حول محور x.'
            },
            {
              en: "Notation: P' = R3_x(θ) · P, where R3_x is 4x4.",
              ar: "الصيغة المختصرة: P' = R3_x(θ) · P بمصفوفة 4×4."
            }
          ]
        }
      },
      {
        num: 24,
        title: 'معكوس الدوران ثلاثي الأبعاد (Inverse of 3D Rotation)',
        enTitle: 'Inverse 3D Rotation Matrix — R3_x⁻¹(θ) = R3_x(-θ)',
        explanation: [
          'ده شرح سلايد 24 (آخر سلايد في المحاضرة!): لو دوّرت مجسم بزاوية `+θ` عكس عقارب الساعة حول محور `x`، إزاي ترجّعه لوضعه الأصلي؟ ببساطة تدوره بنفس الزاوية في الاتجاه العكسي، يعني `-θ` (مع عقارب الساعة)!',
          'عشان كده معكوس مصفوفة الدوران `R3_x⁻¹(θ)` بيساوي `R3_x(-θ)` — يعني بتستبدل كل `θ` بسالبها `-θ`.',
          'وبما إن `cos(-θ) = cos θ` (دالة زوجية) و `sin(-θ) = -sin θ` (دالة فردية)، هتلاقي نتيجة التعويض بـ `-θ` بتقلب إشارات `sin θ` بس، وده بيطلع بالظبط **مدوّر المصفوفة (`Transpose`) `R3_xᵀ(θ)`**! ودي أعظم خاصية لمصفوفات الدوران المتعامدة (`Orthogonal Matrices`).'
        ],
        points: [
          {
            term: 'Replace the rotation angle θ with its negative -θ',
            desc: 'عكس الدوران يكون بالدوران بنفس المقدار في الاتجاه المعاكس (`-θ`).'
          },
          {
            term: "A' = R3_x⁻¹(θ) · A   Or   A' = R3_x(-θ) · A",
            desc: [
              'عند التعويض بـ `-θ` في المصفوفة: `cos(-θ) = cos θ`، و `-sin(-θ) = +sin θ`، و `sin(-θ) = -sin θ`.',
              'لذلك فإن `R3_x⁻¹(θ) = R3_x(-θ) = R3_xᵀ(θ)` (المعكوس يساوي المدوّر دائماً لأي مصفوفة دوران!).'
            ]
          }
        ],
        notebook: {
          title: 'Inverse of 3D Rotation:',
          lines: [
            {
              en: 'Negate angle: R3_x⁻¹(θ) = R3_x(-θ) = R3_x^T(θ).',
              ar: 'معكوس الدوران بعكس الزاوية: R⁻¹(θ) = R(-θ) = Rᵀ(θ).'
            },
            {
              en: 'Uses cos(-θ) = cos θ and sin(-θ) = -sin θ.',
              ar: 'يعتمد على cos(-θ) = cos θ و sin(-θ) = -sin θ.'
            },
            {
              en: 'Orthogonal property: inverse equals transpose.',
              ar: 'خاصية التعامد: معكوس أي مصفوفة دوران يساوي مدورها.'
            }
          ]
        },
        depth: {
          title: 'ملخص ذهبي لمعكوسات التحويلات الثلاثة في 3D + تمهيد المحاضرة 10',
          paragraphs: [
            'جمّع القواعد الثلاثة للمعكوسات في سطر واحد واحفظهم صم قبل الامتحان: 1) الإزاحة: `T⁻¹(tx,ty,tz) = T(-tx,-ty,-tz)` (اعكس الإشارات). 2) التحجيم: `S⁻¹(sx,sy,sz) = S(1/sx,1/sy,1/sz)` (اقلب الكسور). 3) الدوران: `R⁻¹(θ) = R(-θ) = Rᵀ(θ)` (اعكس الزاوية أو دوّر المصفوفة!).',
            'وفي المحاضرة الجاية (Lecture 10) هنكمل فوراً الدوران حول محور `y` (اللي فيه انقلاب إشارة `sin θ` الشهير بسبب الترتيب الدوري `X→Y→Z→X`) والدوران حول محور `z` والتحويلات المركّبة!'
          ],
          formula: 'T⁻¹(t) = T(-t)   |   S⁻¹(s) = S(1/s)   |   R⁻¹(θ) = R(-θ) = R^T(θ)'
        },
        examSpot: {
          tag: 'Orthogonal Property · Exam',
          items: [
            {
              en: 'For any 3D rotation matrix R(θ): R⁻¹(θ) = R(-θ) = R^T(θ) (transpose equals inverse).',
              ar: 'سؤال امتحان كلاسيكي: معكوس مصفوفة الدوران يُحسب بأسرع طريقة عن طريق أخذ الـ `Transpose` (تبديل الصفوف والأعمدة) أو استبدال `θ` بـ `-θ`!'
            }
          ]
        },
        quiz: {
          source: 'Lecture 9 · Slide 24',
          question: 'Which statement is ALWAYS true for the inverse of a 3D rotation matrix R3_x(θ)?',
          options: [
            'R3_x⁻¹(θ) = -R3_x(θ)',
            'R3_x⁻¹(θ) = R3_x(1/θ)',
            'R3_x⁻¹(θ) = R3_x(-θ) = R3_x^T(θ)',
            'R3_x⁻¹(θ) = R3_x(θ + 90°)'
          ],
          correct: 2,
          explanation: 'معكوس أي مصفوفة دوران هو الدوران بالزاوية السالبة `R(-θ)`، ولأن `cos(-θ)=cos θ` و `sin(-θ)=-sin θ` فهو يساوي تماماً مدوّر المصفوفة `R^T(θ)`.'
        }
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
