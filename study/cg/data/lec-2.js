/* Lecture 2 (Chapter 2): Basic Concepts of Computer Graphics — Complete 42-Slide Interactive Dataset */
(function (root) {
  'use strict';

  root.CG_SLIDE_LESSONS = root.CG_SLIDE_LESSONS || {};

  root.CG_SLIDE_LESSONS['2'] = {
    id: '2',
    courseId: 'computer-graphics',
    badgeCode: 'CS222 · CH2',
    kicker: 'الفصل الثاني — المفاهيم الأساسية ونظم الألوان',
    title: 'المفاهيم الأساسية: الدوال والبدائيات والخصائص ونظم الألوان',
    subtitle: 'شرح تفصيلي مريح لـ 42 سلايد: مجموعات الدوال السبعة، الـ Primitives والـ Polygons والـ Triangulation، النصوص (Stroke vs Raster)، ونظم الألوان (RGB و CMY و Alpha).',
    sourceFile: 'CG_02_Basic_Concepts_2024_2025.pdf',
    pdfPath: 'materials/cg/CG_02_Basic_Concepts_2024_2025.pdf',
    slideBasePath: 'materials/slides/cg-lec2',
    sections: [
      { id: 'functions', title: 'مجموعات دوال الرسوميات السبعة', from: 1, to: 11 },
      { id: 'primitives', title: 'البدائيات والمضلعات والتثليث (Triangulation)', from: 12, to: 23 },
      { id: 'text-curves', title: 'النصوص (Stroke vs Raster) والمنحنيات والخصائص', from: 24, to: 31 },
      { id: 'color', title: 'الألوان ونظم RGB و CMY والشفافية (Alpha)', from: 32, to: 42 }
    ],
    slides: [
      {
        num: 1,
        title: 'غلاف المحاضرة الثانية — الرسم بالحاسوب',
        enTitle: 'Computer Graphics — Lecture 2',
        explanation: [
          'ده شرح سلايد 1: صفحة بداية المحاضرة الثانية في مادة Computer Graphics (الفصل الثاني: Basic Concepts).',
          'الفصل ده بيحطلك الأساس العملي لكل اللي هتدرسه بعدين في OpenGL والرسوميات، لأنه بيجاوب على 4 أسئلة جوهرية: إزاي بنتكلم مع نظام الرسوميات؟ إيه الأشكال الأساسية اللي بنرسم بيها؟ إزاي نتحكم في مظهرها؟ وإزاي الكمبيوتر بيمثّل الألوان والشفافية في الذاكرة؟',
          'من ناحية الامتحان، الفصل ده يعتبر من أكتر الشباتر المضمونة في الميدتيرم — بيجي منه أسئلة مباشرة جداً على المجموعات الـ 7 للدوال، والفرق بين `Primitives` و `Attributes`، والمضلعات والتثليث، والـ `Stroke` مقابل `Raster`، ونظم الألوان `RGB` و `CMYK` و `Alpha`.'
        ],
        points: [
          {
            term: 'Computer Graphics — Lecture 2 (Basic Concepts)',
            desc: [
              'تغطي المحاضرة أربعة محاور مترابطة ومضمونة في الامتحان:',
              '1) تصنيف دوال الرسوميات (7 Groups) ونموذج الصندوق الأسود (`Black Box`).',
              '2) البدائيات الهندسية والنقطية (`Primitives`)، المضلعات (`Polygons`)، والتثليث (`Triangulation`).',
              '3) النصوص (`Stroke` vs `Raster`)، المنحنيات (`Curved Objects`)، والخصائص (`Attributes`).',
              '4) فيزياء الألوان، الطيف المرئي، نظام `RGB` الجمعي، نظام `CMY/CMYK` الطرحي، ذاكرة الـ 24-bit، وقناة `Alpha`.'
            ]
          }
        ]
      },
      {
        num: 2,
        title: 'عنوان وخريطة الفصل الثاني',
        enTitle: 'Chapter 2',
        explanation: [
          'ده شرح سلايد 2: سلايد الافتتاح الرسمية للفصل الثاني (Chapter 2) اللي بتمهّد لرحلتنا جوه مفاهيم الـ Graphics API.',
          'قبل ما نغوص في التفاصيل، افتكر إن الفصل متقسّم بمنطق تدريجي مريح جداً: بنبدأ بالصورة الكبيرة (نظام الرسوميات كصندوق أسود ومجموعات دواله الـ 7)، وبعدين ننزل لمستوى الأشكال اللي بتترسم وخصائصها، ونختم بتمثيل الألوان والشفافية داخل الذاكرة.'
        ],
        points: [
          {
            term: 'Chapter 2 — Basic Concepts Roadmap',
            desc: [
              'خريطة الفصل الثاني في 4 محطات متتابعة:',
              '• المحطة الأولى (سلايد 3–11): نظام الرسوميات كصندوق أسود ومجموعات الدوال السبعة.',
              '• المحطة الثانية (سلايد 12–23): البدائيات، النقط، الخطوط، المضلعات، وطرق التثليث (`Triangulation`).',
              '• المحطة الثالثة (سلايد 24–31): النصوص (`Stroke` و `Raster`)، الكائنات المنحنية، والخصائص (`Attributes`).',
              '• المحطة الرابعة (سلايد 32–42): الطيف المرئي، `RGB` مقابل `CMY/CMYK`، مكعب الألوان، حساب 24-bit، والشفافية `Alpha`.'
            ]
          }
        ],
        notebook: {
          title: 'Chapter 2 Study Roadmap (4 Parts):',
          lines: [
            { isGroup: true, en: '4 Main Parts of Chapter 2:', ar: 'الأقسام الأربعة للفصل الثاني:' },
            { en: '1) Graphics Functions: Black Box & 7 groups.', ar: 'نموذج الصندوق الأسود ومجموعات الدوال السبع.' },
            { en: '2) Primitives, Polygons & Triangulation.', ar: 'البدائيات الهندسية والنقطية والمضلعات والتثليث.' },
            { en: '3) Text (Stroke vs Raster), Curves & Attributes.', ar: 'النصوص المتجهية والنقطية والمنحنيات والخصائص.' },
            { en: '4) Color Models: RGB, CMY/CMYK, 24-bit & Alpha.', ar: 'نظم الألوان وحساب الذاكرة وقناة الشفافية.' }
          ]
        }
      },
      {
        num: 3,
        title: 'نظام الرسوميات كـ صندوق أسود (Black Box)',
        enTitle: 'Graphics Functions — Black Box Model',
        explanation: [
          'ده شرح سلايد 3: لما تبدأ تكتب برنامج رسوميات، مش مطلوب منك تعرف تفاصيل الدوائر الإلكترونية جوه كارت الشاشة! عشان كده الدكتور بيقولك تخيّل الـ Graphics System كله كأنه **صندوق أسود (`Black Box`)**.',
          'بالمفهوم ده، إحنا بنركز بس على حاجتين: إيه **المدخلات (`Inputs`)** اللي بتدخل الصندوق من برنامجك ومن المستخدم ومن نظام التشغيل، وإيه **المخرجات (`Outputs`)** اللي بتطلع منه على الشاشة أو الطابعة.',
          'الفكرة دي هي اللي سمحت بظهور واجهات برمجة قياسية (Graphics APIs) زي OpenGL و Vulkan و DirectX، بحيث المبرمج ينادي دوال جاهزة والنظام يتصرف في التفاصيل الداخلية.'
        ],
        points: [
          {
            term: 'Inputs: function calls from application program, measurements from input devices (mouse/keyboard), OS messages.',
            desc: [
              'المدخلات اللي بتدخل الصندوق الأسود بتنحصر في 3 مصادر رئيسية:',
              '1) استدعاءات الدوال (`Function calls`) اللي بيبعتها برنامجك (زي ارسم مثلث أو غيّر اللون).',
              '2) قياسات أجهزة الإدخال (`Measurements from input devices`) زي حركة الماوس وضغطات الكيبورد.',
              '3) رسائل نظام التشغيل (`OS messages`) زي تغيير حجم النافذة أو إغلاقها.'
            ]
          },
          {
            term: 'Outputs: primarily the graphics sent to our output devices.',
            desc: [
              'المخرجات الأساسية هي الرسومات والصور النهائية اللي بتتبعت لأجهزة الإخراج (`Output devices`) زي الشاشة (`Display`) أو الطابعة (`Printer`).',
              'في البرامج التفاعلية، الدورة دي بتتكرر عشرات المرات في الثانية عشان الصورة تتحدّث فوراً مع حركة المستخدم.'
            ]
          }
        ],
        notebook: {
          title: 'Graphics System as a Black Box:',
          lines: [
            { en: 'Defined strictly by its inputs and outputs.', ar: 'يُعرَّف النظام بمدخلاته ومخرجاته دون تفاصيله الداخلية.' },
            { en: 'Inputs: app calls, input devices, OS messages.', ar: 'المدخلات: أوامر البرنامج وأجهزة الإدخال ورسائل النظام.' },
            { en: 'Outputs: rendered graphics sent to display devices.', ar: 'المخرجات: الرسومات المعروضة على الشاشات والطابعات.' }
          ]
        },
        depth: {
          title: 'ليه نموذج الـ Black Box مهم في هندسة البرمجيات والـ APIs؟',
          paragraphs: [
            'فكرة الـ **Black Box** بتعكس مبدأ أساسي في علوم الحاسب اسمه **التجريد (`Abstraction`)**: نفس كود OpenGL اللي بتكتبه على جهاز فيه كارت NVIDIA بيشتغل على جهاز تاني بكارت AMD أو Intel من غير ما تغيّر سطر واحد.',
            'السبب إن الـ API بيعمل عقد ثابت بين البرنامج والنظام: أنت تبعت `Inputs` قياسية، والدرايفر جوه الصندوق الأسود يترجمها لأوامر يفهمها الهاردوير ويطلّعلك `Outputs` مطابقة على الشاشة.'
          ]
        }
      },
      {
        num: 4,
        title: 'رسمة الصندوق الأسود لنظام الرسوميات',
        enTitle: 'Black Box Diagram',
        explanation: [
          'ده شرح سلايد 4: السلايد دي عبارة عن المخطط التوضيحي (Block Diagram) اللي بيلخّص كلام سلايد 3 بصرياً في نظرة واحدة.',
          'على الشمال هتلاقي الأسهم الداخلة للصندوق الأسود (`Function calls`, `Input devices`, `OS messages`)، وفي النص المربع الكبير (`Graphics System`) اللي بيعالج كل الأوامر دي، وعلى اليمين السهم الخارج لأجهزة الإخراج (`Output devices`).',
          'احفظ شكل الرسمة دي لأن أحياناً في أسئلة المقالي أو الشرح بيتطلب منك ترسم الـ Black Box Model لنظام الرسوميات وتكتب عليه المدخلات والمخرجات.'
        ],
        points: [
          {
            term: 'Inputs (Left) → Graphics System (Center) → Output Devices (Right)',
            desc: [
              'تدفق البيانات في المخطط يسير في اتجاه واضح من اليسار لليمين:',
              '• المدخلات: البرنامج التطبيقي + أجهزة الإدخال التفاعلية + رسائل نظام التشغيل.',
              '• المعالجة: نظام الرسوميات (`Graphics System`) يخفي تفاصيل الرسم والحسابات داخله.',
              '• المخرجات: إشارة الصورة المعروضة على الشاشة أو المطبوعة.'
            ]
          }
        ],
        notebook: {
          title: 'Black Box Architecture Diagram:',
          lines: [
            { en: '3 input arrows enter the Graphics System box.', ar: 'ثلاثة أسهم مدخلات تدخل صندوق نظام الرسوميات.' },
            { en: 'Inputs: Application calls, Input devices, OS messages.', ar: 'المدخلات: دوال التطبيق وأجهزة الإدخال ورسائل النظام.' },
            { en: '1 output arrow goes to Output Devices.', ar: 'سهم مخرجات واحد يتجه إلى أجهزة العرض.' }
          ]
        }
      },
      {
        num: 5,
        title: 'المجموعات السبع الرئيسية لدوال الرسوميات (موضع امتحان!)',
        enTitle: 'Seven Major Groups of Graphics Functions',
        explanation: [
          'ده شرح سلايد 5: دي واحدة من **أهم السلايدات في الفصل الثاني كله**! أي مكتبة رسوميات (Graphics API) زي OpenGL بتحتوي على مئات الدوال، وعشان نفهمها بسهولة العلماء قسّموها لـ **7 مجموعات رئيسية**.',
          'كل مجموعة ليها دور محدد ومستقل: مجموعة تقولك «هرسم إيه»، ومجموعة تقولك «هرسمه إزاي»، ومجموعتين للكاميرا والتحريك، وتلات مجموعات للتفاعل والتحكم والاستعلام.',
          'السلايدات من 6 لحد 11 هتمسك كل مجموعة فيهم وتشرحها بالتفصيل — احفظ أسماء المجموعات السبعة بالإنجليزي زي اسمك لأنهم أساس أسئلة الـ MCQ والتعداد في الميدتيرم!'
        ],
        points: [
          {
            term: '1. Primitive Functions',
            desc: 'بتحدد إيه الأشكال الأساسية اللي هتترسم (نقطة، خط، مضلع، نص) — دي «الـ WHAT».'
          },
          {
            term: '2. Attribute Functions',
            desc: 'بتحدد الأشكال دي هتترسم إزاي (لون، سمك، نمط تعبئة، نوع خط) — دي «الـ HOW».'
          },
          {
            term: '3. Viewing Functions',
            desc: 'بتحدد الكاميرا واقفة فين وبتبص بأي زاوية ومنظور على المشهد.'
          },
          {
            term: '4. Transformation Functions',
            desc: 'بتعمل التحويلات الهندسية على الأشكال: نقل (`Translation`)، دوران (`Rotation`)، وتكبير/تصغير (`Scaling`).'
          },
          {
            term: '5. Input Functions',
            desc: 'بتستقبل تفاعل المستخدم من الماوس والكيبورد والتابلت الرسومي.'
          },
          {
            term: '6. Control Functions',
            desc: 'بتتواصل مع نظام النوافذ وتهيّئ البرنامج وتعالج أخطاء التشغيل (سؤال ميدتيرم 2025!).'
          },
          {
            term: '7. Query Functions',
            desc: 'بتستعلم عن الحالة الداخلية للـ API زي إعدادات الكاميرا أو قيم الـ `Frame Buffer`.'
          }
        ],
        notebook: {
          title: 'The 7 Major Groups of Graphics Functions:',
          lines: [
            { en: '1) Primitive: defines low-level objects (WHAT).', ar: 'البدائيات: تحدد الأشكال الأساسية المراد رسمها.' },
            { en: '2) Attribute: controls visual appearance (HOW).', ar: 'الخصائص: تتحكم في مظهر الأشكال وألوانها.' },
            { en: '3) Viewing: specifies camera position and views.', ar: 'الرؤية: تحدد موقع الكاميرا وزوايا العرض.' },
            { en: '4) Transformation: moves, rotates, and scales objects.', ar: 'التحويلات: تنقل الأشكال وتدوّرها وتغيّر حجمها.' },
            { en: '5) Input: reads keyboard, mouse, and tablet.', ar: 'الإدخال: تتعامل مع الماوس والكيبورد للتفاعل.' },
            { en: '6) Control: windows, initialization, and error handling.', ar: 'التحكم: النوافذ وتهيئة البرنامج ومعالجة الأخطاء.' },
            { en: '7) Query: reads internal API and buffer state.', ar: 'الاستعلام: تقرأ بيانات الكاميرا وذاكرة الإطار.' }
          ]
        },
        depth: {
          title: 'إزاي المجموعات الـ 7 بتشتغل مع بعض في فريم واحد داخل لعبة أو تطبيق؟',
          paragraphs: [
            'تخيّل إنك بتفتح برنامج رسم ثلاثي الأبعاد: في البداية **Control** تفتح النافذة وتهيّئ النظام. بعدين المستخدم يحرك الماوس فتلتقطه **Input** وتعدّل زاوية الكاميرا عبر **Viewing**.',
            'لما تيجي ترسم عربية متحركة، **Transformation** تحركها وتلفّ العجل، و **Attribute** تحدد لونها أحمر لامع، و **Primitive** تبعت المثلثات اللي بتكوّن جسم العربية لكارت الشاشة. ولو الكود احتاج يتأكد من إعدادات الكاميرا أو دقة الشاشة، بينادي **Query**!'
          ]
        },
        examSpot: {
          tag: 'Very High Yield · List & MCQ',
          items: [
            {
              en: 'Graphics functions are divided into 7 major groups.',
              ar: 'احفظ العدد (7 مجموعات) ووظيفة كل واحدة لأنهم بيجوا تعريفات في الـ MCQ.'
            }
          ]
        }
      },
      {
        num: 6,
        title: 'المجموعة 1: دوال البدائيات (Primitive Functions)',
        enTitle: '1. Primitive Functions',
        explanation: [
          'ده شرح سلايد 6: دوال الـ **Primitive** هي «الطوب الأساسي» اللي بنبني بيه أي مشهد مهما كان معقد! زي ما أي مبنى ضخم بيتبني من طوب، أي لعبة أو فيلم أنيميشن بيتبني من بدائيات بسيطة.',
          'الميزة الذهبية في البدائيات إنها **كائنات منخفضة المستوى (`Low-level / Atomic entities`)** كارت الشاشة مصمم في الهاردوير بتاعه إنه يرسم منها ملايين في الثانية الواحدة.',
          'البدائيات بتشمل النقط والخطوط والمضلعات والبكسلات والنصوص والمنحنيات والأسطح — لكن أسرع حاجات الهاردوير بيدعمها مباشرة هي النقط والخطوط والمضلعات والنصوص.'
        ],
        points: [
          {
            term: 'Define the low-level objects or atomic entities that our system can display.',
            desc: [
              'البدائيات (`Primitives`) هي أصغر كائنات ذرية (`Atomic entities`) يقدر نظام الرسوميات يعرضها مباشرة.',
              'بنسميها «ذرية» لأننا مش بنفككها لحاجة أصغر منها داخل الـ API، بل بنجمّعها عشان نبني أشكال أكبر.'
            ]
          },
          {
            term: 'Include points, line segments, polygons, pixels, text, curves, and surfaces.',
            desc: [
              'أمثلة البدائيات الكاملة: النقط (`Points`)، القطع المستقيمة (`Line segments`)، المضلعات (`Polygons`)، البكسلات (`Pixels`)، النصوص (`Text`)، المنحنيات (`Curves`)، والأسطح (`Surfaces`).',
              'النقط والخطوط والمضلعات هي الأسرع في التنفيذ على الهاردوير الحديث.'
            ]
          }
        ],
        notebook: {
          title: '1. Primitive Functions (The WHAT):',
          lines: [
            { en: 'Define low-level atomic objects the system displays.', ar: 'تعرّف أصغر الكائنات التي يعرضها النظام مباشرة.' },
            { en: 'Examples: points, lines, polygons, pixels, text.', ar: 'أمثلة: النقط والخطوط والمضلعات والبكسلات والنصوص.' },
            { en: 'Also include curves and curved surfaces.', ar: 'تشمل أيضاً المنحنيات والأسطح المنحنية.' }
          ]
        }
      },
      {
        num: 7,
        title: 'المجموعة 2: دوال الخصائص (Attribute Functions) — الفرق بين What و How!',
        enTitle: '2. Attribute Functions (What vs How)',
        explanation: [
          'ده شرح سلايد 7: بعد ما حددنا «إيه الشكل اللي هنرسمه» بالـ Primitives، محتاجين نحدد **«هيظهر شكله إزاي على الشاشة؟»** — وده بالظبط دور **دوال الخصائص (`Attribute Functions`)**!',
          'يعني مثلاً لو هنرسم خط (`Primitive`)، فالـ Attribute بتاعته هي: لونه أحمر ولا أزرق؟ سميك ولا رفيع؟ متصل ولا متقطع؟ ولو هنرسم مضلع، الـ Attribute هي لون التعبئة أو النقش (`Fill pattern`)، ولو نص يبقى نوع الفونت (`Typeface`).',
          'في آخر السلايد فيه أشهر قاعدة امتحان في الفصل الثاني كله: **الـ Primitives هي الـ WHAT، والـ Attributes هي الـ HOW!**'
        ],
        points: [
          {
            term: 'Choosing line color, polygon fill pattern, or typeface for titles.',
            desc: [
              'أمثلة عملية على دوال الخصائص (`Attributes`):',
              '• اختيار لون الخط وسمكه ونمطه (متصل/متقطع).',
              '• اختيار نمط تعبئة المضلع (`Fill pattern`) أو لونه الداخلي.',
              '• اختيار شكل الفونت (`Typeface`) للعناوين والنصوص.'
            ]
          },
          {
            term: 'Primitives = the WHAT of an API; Attributes = the HOW.',
            desc: 'القاعدة الذهبية للامتحان: `Primitives` تجيب عن سؤال «ماذا نعرض؟ (`WHAT`)»، بينما `Attributes` تجيب عن سؤال «كيف نعرضه؟ (`HOW`)».'
          }
        ],
        notebook: {
          title: '2. Attribute Functions (The HOW):',
          lines: [
            { en: 'Govern visual appearance of drawn primitives.', ar: 'تتحكم في المظهر البصري للبدائيات المرسومة.' },
            { en: 'Examples: color, line width, fill pattern, font.', ar: 'أمثلة: اللون وسمك الخط ونمط التعبئة والخطوط.' },
            { en: 'Primitives define WHAT; Attributes define HOW.', ar: 'البدائيات تجيب «ماذا» والخصائص تجيب «كيف».' }
          ]
        },
        depth: {
          title: 'نظام الـ State Machine: ليه الخاصية بتفضل شغالة مع الأشكال اللي بعدها؟',
          paragraphs: [
            'في مكتبات زي OpenGL، نظام الرسوميات بيشتغل كـ **آلة حالة (`State Machine`)**؛ يعني لما تنادي دالة خاصية زي «خلّي اللون الحالي أحمر»، النظام بيحفظ إن «اللون الحالي = أحمر» في الذاكرة الداخلية.',
            'بالتالي أي `Primitive` هترسمه بعد كده هياخد اللون الأحمر تلقائياً من غير ما تبعت اللون في كل مرة، ويفضل أحمر لحد ما تنادي دالة `Attribute` جديدة وتغيّره!'
          ]
        },
        examSpot: {
          tag: 'Classic MCQ',
          items: [
            {
              en: 'If primitives are the WHAT of an API, then attributes are the HOW.',
              ar: 'جملة مباشرة جداً بتيجي في أكمل أو اختياري.'
            }
          ]
        }
      },
      {
        num: 8,
        title: 'المجموعتان 3 و 4: الرؤية (Viewing) والتحويلات (Transformation)',
        enTitle: '3. Viewing & 4. Transformation Functions',
        explanation: [
          'ده شرح سلايد 8: السلايد دي بتجمع مجموعتين مرتبطين ببعض جداً في عالم الـ 2D والـ 3D: **دوال الرؤية (`Viewing`)** و **دوال التحويلات (`Transformation`)**.',
          'تخيّل نفسك مخرج سينمائي في ستوديو: **دوال الرؤية (`Viewing`)** هي تحكمك في **الكاميرا** (مكانها، اتجاهها، عدستها، هل التصوير منظور 3D ولا مسقط هندسي 2D؟).',
          'أما **دوال التحويلات (`Transformation`)** فهي تحكمك في **الممثلين والأجسام نفسها** داخل المشهد: تنقل الجسم لمكان تاني (`Translation`)، تلفّه بزاوية (`Rotation`)، أو تكبّره وتصغّره (`Scaling`).'
        ],
        points: [
          {
            term: 'Viewing functions allow us to specify various views.',
            desc: [
              'دوال الرؤية (`Viewing functions`) بتخلّيك تقدر تبص على نفس المشهد من زوايا ومناظير مختلفة.',
              'زي إنك تشوف مبنى من فوق (Top view) أو من الجنب أو بكاميرا منظور واقعي (Perspective).'
            ]
          },
          {
            term: 'Transformation functions carry out rotation, translation, and scaling.',
            desc: [
              'دوال التحويلات (`Transformation functions`) بتنفّذ التحويلات الهندسية الأساسية التلاتة على الكائنات:',
              '1) `Rotation`: تدوير الشكل حول محور أو نقطة.',
              '2) `Translation`: نقل/إزاحة الشكل من موضع لآخر.',
              '3) `Scaling`: تكبير أو تصغير أبعاد الشكل.'
            ]
          }
        ],
        notebook: {
          title: '3. Viewing & 4. Transformation Functions:',
          lines: [
            { en: 'Viewing: specifies camera views, positions, and projections.', ar: 'الرؤية: تحدد زوايا الكاميرا وطريقة عرض المشهد.' },
            { en: 'Viewing changes the camera, not object coordinates.', ar: 'الرؤية تغيّر الكاميرا دون تعديل إحداثيات الشكل.' },
            { en: 'Transformation: translation, rotation, and scaling.', ar: 'التحويلات: الإزاحة والدوران وتغيير حجم الكائنات.' }
          ]
        }
      },
      {
        num: 9,
        title: 'المجموعة 5: دوال الإدخال (Input Functions)',
        enTitle: '5. Input Functions',
        explanation: [
          'ده شرح سلايد 9: الرسوميات الحديثة مش مجرد صور ثابتة؛ أغلب البرامج اللي بنستخدمها **تفاعلية (`Interactive`)** — زي الألعاب، برامج الرسم، وبرامج التصميم الهندسي.',
          'عشان البرنامج يستجيب لحركاتك في لحظتها، لازم الـ Graphics API يوفّر **دوال الإدخال (`Input Functions`)** اللي بتقرأ الإشارات من أجهزة الإدخال المتنوعة زي الكيبورد والماوس وألواح الرسم (`Data tablets`).'
        ],
        points: [
          {
            term: 'Deal with diverse input devices: keyboards, mice, and data tablets.',
            desc: [
              'دوال الإدخال بتسمح للتطبيق بالتعامل مع أجهزة إدخال مختلفة بشكل موحّد:',
              '• لوحة المفاتيح (`Keyboards`) لإدخال الأوامر والاختصارات.',
              '• الفأرة (`Mice`) لتحريك المؤشر والنقر والسحب.',
              '• ألواح الرسم الرقمية (`Data tablets`) للرسم الدقيق بالـ Stylus.'
            ]
          }
        ],
        notebook: {
          title: '5. Input Functions:',
          lines: [
            { en: 'Enable interactive graphics driven by user actions.', ar: 'تحوّل البرنامج إلى تطبيق رسومي تفاعلي حي.' },
            { en: 'Handle keyboards, mice, and data tablets.', ar: 'تتعامل مع لوحة المفاتيح والماوس وألواح الرسم.' }
          ]
        }
      },
      {
        num: 10,
        title: 'المجموعة 6: دوال التحكم (Control Functions) — سؤال ميدتيرم 2025!',
        enTitle: '6. Control Functions',
        explanation: [
          'ده شرح سلايد 10: أي برنامج رسوميات مش بيشتغل لوحده في فراغ! ده بيشتغل جوه نظام تشغيل حديث (`Multiprocessing & Multi-window environment`) فيه عشرات النوافذ والبرامج شغالة في نفس الوقت.',
          'عشان برنامجك يقدر يفتح نافذة على الشاشة، ويهيّئ نفسه قبل ما يبدأ يرسم، ويتعامل مع أي خطأ يحصل أثناء التشغيل من غير ما الجهاز يهنّج، بنحتاج **دوال التحكم (`Control Functions`)**.',
          'السلايد دي مهمة جداً جداً في الامتحان لأن تعريفها جه بالنص الحرفي في سؤال 9 في ميدتيرم 2025!'
        ],
        points: [
          {
            term: 'Enable us to communicate with the window system, initialize programs, and deal with errors.',
            desc: [
              'احفظ التلات وظائف الأساسية لدوال التحكم (`Control functions`) بالنص:',
              '1) التواصل مع نظام النوافذ (`Communicate with the window system`) لفتح وتنظيم نافذة العرض.',
              '2) تهيئة البرنامج (`Initialize programs`) وإعداد بيئة الرسوميات عند التشغيل.',
              '3) التعامل مع الأخطاء (`Deal with any errors`) اللي ممكن تحصل أثناء التنفيذ.'
            ]
          }
        ],
        notebook: {
          title: '6. Control Functions (Midterm 2025 Q9):',
          lines: [
            { en: 'Communicate directly with the window system.', ar: 'التواصل مع نظام النوافذ في نظام التشغيل.' },
            { en: 'Initialize graphics programs and display context.', ar: 'تهيئة برامج الرسوميات عند بدء التشغيل.' },
            { en: 'Handle runtime errors during program execution.', ar: 'اكتشاف ومعالجة الأخطاء أثناء التنفيذ.' }
          ]
        },
        depth: {
          title: 'ليه OpenGL نفسه مش فيه دوال لفتح النوافذ وبنستخدم مكتبات مساعدة زي GLUT / GLFW؟',
          paragraphs: [
            'مكتبة OpenGL مصممة إنها تكون مستقلة عن نظام التشغيل (`Platform-independent`)، لكن فتح نافذة بيختلف تماماً بين Windows و Linux و macOS.',
            'عشان كده بتيجي مكتبات مساعدة زي `GLUT` أو `GLFW` أو `SDL` وتوفّر طبقة الـ **Control Functions** و **Input Functions** بشكل موحّد يشتغل على كل أنظمة التشغيل!'
          ]
        },
        examSpot: {
          tag: 'Midterm 2025 Q9',
          items: [
            {
              en: 'The ____ functions enable us to communicate with the window system, initialize programs, and handle errors. → Control.',
              ar: 'جه بالنص الحرفي في ميدتيرم 2025!'
            }
          ]
        },
        quiz: {
          source: 'Midterm 2025 · Q9',
          question: 'The _________ functions enable us to communicate with the window system, to initialize our programs, and to deal with any errors.',
          options: ['Attribute', 'Control', 'Viewing', 'Input'],
          correct: 1,
          explanation: 'دوال التحكم (Control functions) هي المسؤولة عن النوافذ وتهيئة البرنامج ومعالجة الأخطاء.'
        }
      },
      {
        num: 11,
        title: 'المجموعة 7: دوال الاستعلام (Query Functions)',
        enTitle: '7. Query Functions',
        explanation: [
          'ده شرح سلايد 11: آخر مجموعة في المجموعات السبع هي **دوال الاستعلام (`Query Functions`)**.',
          'فكرتها بسيطة جداً: أغلب الدوال اللي فاتت بتبعت أوامر *للنظام* (Set)، لكن أحياناً برنامجك يحتاج *يسأل* النظام (Get) عن معلومات مخزنة جوه الـ API — زي إعدادات الكاميرا الحالية، أو قيم البكسلات الموجودة في الـ `Frame Buffer`، أو إمكانيات كارت الشاشة نفسه.',
          'بالمجموعة دي نبقى قفلنا القسم الأول من الفصل الثاني بالكامل (7 مجموعات = 7 أدوار واضحة ومتكاملة).'
        ],
        points: [
          {
            term: 'Provide internal API info such as camera parameters or frame buffer values.',
            desc: [
              'دوال الاستعلام (`Query functions`) بترجّع للبرنامج معلومات داخلية عن حالة الـ API والهاردوير.',
              'أمثلة شائعة: قراءة معاملات الكاميرا (`Camera parameters`)، قراءة ألوان البكسلات من الـ `Frame Buffer`، أو معرفة اللون الحالي وأبعاد النافذة.'
            ]
          }
        ],
        notebook: {
          title: '7. Query Functions:',
          lines: [
            { en: 'Retrieve internal API state back to application.', ar: 'تستعلم عن الحالة الداخلية لنظام الرسوميات.' },
            { en: 'Examples: camera parameters and frame buffer values.', ar: 'أمثلة: قراءة إعدادات الكاميرا وقيم ذاكرة الإطار.' }
          ]
        }
      },
      {
        num: 12,
        title: 'البدائيات والخصائص — الحد الأدنى في أي نظام',
        enTitle: 'Primitives and Attributes — Minimal Systems',
        explanation: [
          'ده شرح سلايد 12: هنا بنبدأ القسم الثاني من المحاضرة (**Primitives and Attributes**). فيه سؤال فلسفي قديم بين مصممي الـ APIs: المفروض نحط كام بدائية (Primitive) في النظام؟',
          'بعض الأنظمة بتكون ضخمة وتدعم عشرات الأشكال والمنحنيات المعقدة، لكن الأنظمة البسيطة أو الدنيا (**Minimal systems**) بتلتزم بأصغر مجموعة عملية يقدر الهاردوير يرسمها بسرعة خارقة: **الخطوط (`Lines`)، المضلعات (`Polygons`)، وشكل ما من النصوص (`Text`)**.',
          'ليه التلاتة دول بالذات؟ لأننا نقدر نبني بيهم تقريباً أي رسم ثنائي أو ثلاثي الأبعاد مع إضافة عناوين وتوضيحات عليه!'
        ],
        points: [
          {
            term: 'Minimal systems typically support lines, polygons, and some form of text.',
            desc: [
              'الحد الأدنى العملي في أي نظام رسوميات (`Minimal system`) بيدعم 3 بدائيات أساسية:',
              '1) الخطوط (`Lines`).',
              '2) المضلعات (`Polygons`).',
              '3) نوع من النصوص (`Some form of text`).',
              'والسبب إن الهاردوير بيقدر ينفّذ التلاتة دول بسرعة فائقة جداً.'
            ]
          }
        ],
        notebook: {
          title: 'Minimal Graphics System Primitives:',
          lines: [
            { en: 'Minimal systems support 3 essential primitives.', ar: 'الأنظمة البسيطة تدعم ثلاث بدائيات أساسية فقط.' },
            { en: 'Lines, polygons, and some form of text.', ar: 'الخطوط والمضلعات ونوع من النصوص التوضيحية.' }
          ]
        }
      },
      {
        num: 13,
        title: 'تصنيف البدائيات إلى نوعين: Geometric و Raster',
        enTitle: 'Two Classes of Primitives',
        explanation: [
          'ده شرح سلايد 13: كل البدائيات اللي بنرسمها في الجرافيكس بتنقسم لـ **فئتين كبيرتين (`Two classes`)** مختلفتين في طريقة تمثيلهم ومعالجتهم:',
          '1) **البدائيات الهندسية (`Geometric primitives`)**: بتتوصف بإحداثيات رياضية في الفضاء (زي نقط ورؤوس ومعادلات)، وتشمل النقط والقطع المستقيمة والمضلعات والمنحنيات والأسطح — ودي اللي بتمر بكل مراحل التحويلات والكاميرا.',
          '2) **البدائيات الصورية أو النقطية (`Image / Raster primitives`)**: عبارة عن مصفوفات جاهزة من البكسلات (`Bitmaps / Pixel arrays`) بتتعامل مباشرة مع الـ `Frame Buffer`.'
        ],
        points: [
          {
            term: 'Class 1: Geometric Primitives',
            desc: [
              'البدائيات الهندسية بتتحدد في فضاء المشكلة (2D أو 3D) بالإحداثيات والمعادلات.',
              'تشمل: النقط (`Points`)، القطع المستقيمة (`Line segments`)، المضلعات (`Polygons`)، المنحنيات (`Curves`)، والأسطح (`Surfaces`).'
            ]
          },
          {
            term: 'Class 2: Image (or Raster) Primitives',
            desc: 'البدائيات الصورية/النقطية عبارة عن مصفوفات بكسلات (زي الصور الرقمية والـ Bitmaps) وتُنسخ بسرعة للذاكرة.'
          },
          {
            term: 'A point can be displayed as a single pixel or a small group of pixels.',
            desc: 'أبسط بدائية هندسية هي **النقطة (`Point`)**، وبتتعرض على الشاشة إما كبكسل واحد أو كمجموعة صغيرة من البكسلات (لو زوّدنا حجم النقطة).'
          }
        ],
        notebook: {
          title: 'Two Classes of Primitives:',
          lines: [
            { isGroup: true, en: '2 Primitive Classes:', ar: 'تصنيفا البدائيات:' },
            { en: '1) Geometric: vertices in space (points, lines, polygons).', ar: 'بدائيات هندسية: تُوصف بالرؤوس كالنقط والخطوط والمضلعات.' },
            { en: '2) Image/Raster: pixel arrays (bitmaps) in frame buffer.', ar: 'بدائيات نقطية: مصفوفات بكسلات تُنسخ لذاكرة الإطار.' },
            { endGroup: true, en: 'Key Fact: Point is the simplest geometric primitive.', ar: 'النقطة هي أبسط بدائية هندسية وتُعرض كبكسل.' }
          ]
        },
        depth: {
          title: 'الفرق في مسار المعالجة (Pipeline) بين Geometric و Raster Primitives',
          paragraphs: [
            'البدائيات الهندسية (`Geometric`) بتدخل من أول الـ Graphics Pipeline: بتتضرب في مصفوفات التحويل (`Model-View-Projection`)، يتعملها قص (`Clipping`)، وبعدين تتحول لبكسلات في مرحلة الـ `Rasterization`.',
            'أما البدائيات النقطية (`Raster / Image`) فبتكون أصلاً عبارة عن بكسلات جاهزة! فبتعدّي طريق مختصر وتروح مباشرة لمرحلة دمج البكسلات في الـ `Frame Buffer`، وده بيخليها سريعة جداً لكنها أصعب في التدوير والتكبير بدون فقدان جودة.'
          ]
        }
      },
      {
        num: 14,
        title: 'القطع المستقيمة (Line Segments)',
        enTitle: 'Line Segments',
        explanation: [
          'ده شرح سلايد 14: في الرياضة، الخط المستقيم ممتد للمالانهاية، لكن على شاشة الكمبيوتر المحدودة إحنا بنتعامل مع **القطعة المستقيمة (`Line Segment`)** — وهي جزء محدود بين نقطتين/رأسين (`Two vertices`).',
          'القطع المستقيمة ليها استخدامين أساسيين في الرسوميات: الأول توصيل قيم البيانات في الرسوم البيانية (`Graphs / Plots`)، والتاني بناء الحواف (`Edges`) اللي بتكوّن حدود المضلعات المغلقة والمجسمات الـ Wireframe.'
        ],
        points: [
          {
            term: 'Finite sections of lines between two vertices = line segments.',
            desc: 'القطعة المستقيمة هي جزء محدود من خط مستقيم، بيتحدد بالكامل بنقطة بداية ونقطة نهاية (`Two vertices`).'
          },
          {
            term: 'Used to connect graph data values or form edges of closed polygons.',
            desc: [
              'أهم استخدامين للقطع المستقيمة:',
              '1) توصيل نقط البيانات لرسم المنحنيات والرسوم البيانية (`Graphs`).',
              '2) تكوين أضلاع/حواف (`Edges`) الأشكال والمضلعات المغلقة.'
            ]
          }
        ],
        notebook: {
          title: 'Line Segments:',
          lines: [
            { en: 'Finite line defined strictly between two vertices.', ar: 'قطعة مستقيمة محدودة بين نقطتي بداية ونهاية.' },
            { en: 'Connect data points in graphs and charts.', ar: 'تُستخدم لتوصيل نقاط البيانات في الرسوم البيانية.' },
            { en: 'Form the boundary edges of closed polygons.', ar: 'تكوّن الأضلاع والحدود الخارجية للمضلعات المغلقة.' }
          ]
        }
      },
      {
        num: 15,
        title: 'أنواع النقط والخطوط المتصلة (Points, Lines, Polylines)',
        enTitle: 'Point and Line-Segment Types Diagram',
        explanation: [
          'ده شرح سلايد 15: السلايد دي بتوريك رسمة ذكية جداً: لو عندك **نفس مجموعة الرؤوس (`Vertices`)** في الذاكرة (`v0, v1, v2, v3, ...`)، تقدر تطلب من الـ API يرسمهم بـ 4 طرق مختلفة تماماً!',
          'ممكن يرسمهم كنقط منفصلة (`Points`)، أو كأزواج خطوط منفصلة (`Lines`)، أو كخط منكسر متصل من أول نقطة لآخر نقطة (`Line Strip / Polyline`)، أو كحلقة مغلقة بتوصل آخر نقطة بأول نقطة تاني (`Line Loop`).',
          'الفرق ده مش بس شكلي؛ اختيار `Line Strip` أو `Line Loop` بيوفّر نص عدد الرؤوس اللي بتبعتها لكارت الشاشة بدل ما تكرر نفس النقطة مرتين!'
        ],
        points: [
          {
            term: 'Points',
            desc: 'يرسم كل رأس (Vertex) كنقطة مستقلة على الشاشة بدون أي توصيل بينها.'
          },
          {
            term: 'Lines (Disconnected Line Segments)',
            desc: 'يأخذ كل نقطتين متتاليتين `(v0,v1)` ثم `(v2,v3)` ويرسم بينهم قطعة مستقيمة منفصلة.'
          },
          {
            term: 'Line Strip (Open Polyline)',
            desc: 'يوصّل كل نقطة باللي بعدها في سلسلة متصلة مفتوحة: `v0→v1→v2→v3`.'
          },
          {
            term: 'Line Loop (Closed Polyline)',
            desc: 'نفس الـ `Line Strip` بالظبط، لكنه يضيف ضلع أخير يوصّل آخر نقطة بأول نقطة (`v_n → v0`) ليقفل الشكل!'
          }
        ],
        notebook: {
          title: 'Point & Line-Segment Primitive Types:',
          lines: [
            { isGroup: true, en: '4 Point & Line Types:', ar: 'الأنواع الأربعة للنقط والخطوط:' },
            { en: '1) Points: each vertex drawn independently.', ar: 'نقط منفصلة: كل رأس يُرسم كنقطة مستقلة.' },
            { en: '2) Lines: vertex pairs form separate segments.', ar: 'خطوط منفصلة: كل نقطتين تكوّنان خطاً مستقلاً.' },
            { en: '3) Line Strip: open connected chain (N - 1 lines).', ar: 'خط متصل مفتوح: سلسلة متصلة من الأضلاع.' },
            { en: '4) Line Loop: closed polyline connecting last to first.', ar: 'حلقة مغلقة: توصل آخر نقطة بأول نقطة.' }
          ]
        },
        depth: {
          title: 'توفير الذاكرة في كارت الشاشة بين Lines و Line Strip و Line Loop',
          paragraphs: [
            'لو عندك مضلع له `N` رأس وعايز ترسم حدوده: باستخدام `Lines` هتضطر تكرر كل رأس مرتين وتبعت `2N` رأس للـ GPU. أما باستخدام `Line Loop` فبتبعت `N` رأس بس — يعني وفّرت **50% من البيانات** المرسلة عبر الـ Bus!',
            'في الجرافيكس الحقيقي لما المشهد يكون فيه ملايين الأضلاع، تقليل عدد الرؤوس المكررة بيفرق بشكل ضخم في الأداء والـ Frame Rate.'
          ],
          formula: 'Lines: N/2 segments   |   Line Strip: N - 1 segments   |   Line Loop: N segments (closed)'
        }
      },
      {
        num: 16,
        title: 'المضلعات (Polygons) وطرق عرضها الثلاثة',
        enTitle: 'Polygons & Rendering Modes',
        explanation: [
          'ده شرح سلايد 16: المضلعات (**Polygons**) هي حجر الأساس الحقيقي في عالم الرسوميات الـ 2D والـ 3D! سبب شهرتها إن ليها ميزة مزدوجة: أولاً كروت الشاشة مصممة إنها ترسمها **بسرعة فائقة جداً**، وثانياً نقدر نجمع عدد كبير من المضلعات الصغيرة عشان **نقرّب أي سطح منحني (`Approximate arbitrary surfaces`)** زي كرة أو سيارة أو وجه إنسان.',
          'المضلع مش مجرد حواف فاضية زي الـ `Line Loop`، لا ده ليه **مساحة داخلية (`Interior`)** نقدر نلوّنها! وعشان كده السلايد بتقولك إن فيه **3 طرق رئيسية لعرض/تصيير المضلع (`3 ways to render a polygon`)**.',
          'ممكن نعرض حوافه فقط (`Edges only` — يعني هيكل سلكي أو Wireframe)، أو نملى الجزء الداخلي بتاعه بلون سادة أو نقش (`Solid color or pattern fill`)، أو نعرضه مملوء مع خيار إظهار أو إخفاء حدوده الخارجية (`With or without edges`).'
        ],
        points: [
          {
            term: 'Polygons can be displayed rapidly and can approximate arbitrary curved surfaces.',
            desc: [
              'ليه المضلعات هي أهم بدائية في الرسوميات؟ لسببين أساسيين:',
              '1) سرعتها العالية جداً في العرض على الهاردوير (`Displayed rapidly`).',
              '2) قدرتها على تقريب أي سطح منحني مهما كان معقداً (`Approximate arbitrary surfaces`) عند تجميع عدد كافٍ منها.'
            ]
          },
          {
            term: 'Rendering Mode 1: Display edges only (Wireframe)',
            desc: 'الطريقة الأولى: رسم أضلاع وحدود المضلع فقط بدون تلوين الجزء الداخلي — بتظهر الشكل كأنه هيكل سلكي شفاف (`Wireframe`).'
          },
          {
            term: 'Rendering Mode 2: Fill the interior with a solid color or a pattern',
            desc: 'الطريقة الثانية: تعبئة المساحة الداخلية للمضلع إما بلون واحد مصمت (`Solid color`) أو بنقش/تظليل متكرر (`Pattern`).'
          },
          {
            term: 'Rendering Mode 3: Render the filled polygon with or without its edges',
            desc: 'الطريقة الثالثة: التحكم في إظهار أو إخفاء الحدود الخارجية (`Edges`) حول المضلع المملوء — عشان يا إما نبرز الحدود (زي الرسوم الهندسية) أو نخفيها عشان المضلعات تندمج كسطح ناعم واحد.'
          }
        ],
        notebook: {
          title: 'Polygons & 3 Rendering Modes:',
          lines: [
            { en: 'Fast to draw & approximate curved surfaces.', ar: 'سريعة الرسم وتقرّب الأسطح المنحنية.' },
            { isGroup: true, en: '3 Rendering Modes:', ar: 'طرق العرض الثلاثة:' },
            { en: '1) Edges only (Wireframe).', ar: 'حواف فقط بدون تلوين داخلي.' },
            { en: '2) Filled interior (solid color or pattern).', ar: 'تعبئة داخلية بلون سادة أو نقش.' },
            { en: '3) Filled with or without edges.', ar: 'تعبئة مع إظهار أو إخفاء الحدود.' }
          ]
        },
        depth: {
          title: 'متى نختار كل طريقة عرض في المحركات وبرامج التصميم الحقيقية؟',
          paragraphs: [
            'في محركات الألعاب وبرامج الـ 3D زي Unity و Unreal و Blender، التبديل بين الطرق التلاتة بيحصل بضغطة زر حسب المرحلة اللي شغال فيها: وضع **Edges Only (Wireframe)** بيُستخدم في فحص أخطاء الـ Mesh واكتشاف المضلعات الزائدة، ووضع **Filled With Edges** بيُستخدم في النمذجة (`Modeling`) عشان تشوف السطح الصلب وتتحكم في أضلاعه في نفس الوقت.',
            'أما عند العرض النهائي للمستخدم (Final Render / Gameplay)، فالمحرك بيستخدم **Filled Without Edges** مع تدرج إضاءة ناعم (`Smooth Shading`) عشان عين المشاهد متلاحظش إن السطح المنحني مبني من مضلعات مسطحة!'
          ]
        }
      },
      {
        num: 17,
        title: 'أمثلة بصرية لطرق تعبئة وعرض المضلع',
        enTitle: 'Filled Objects — Polygon Display Methods',
        explanation: [
          'ده شرح سلايد 17: السلايد دي بتطبّق كلام سلايد 16 بالصور مباشرة عشان عينك تثبّت الفرق فوراً من غير أي حفظ أعمى!',
          'هتلاقي نفس الشكل المضلع مرسوم بأكثر من أسلوب: مرة بحدود بس (`Edges only`)، ومرة مملوء بلون سادة (`Solid fill`)، ومرة مملوء بنمط/نقش داخلي (`Pattern fill`)، ومرة مملوء مع إبراز أو إخفاء حدوده.'
        ],
        points: [
          {
            term: 'Wireframe (Edges Only)',
            desc: 'يظهر المحيط الخارجي فقط وتظل المساحة الداخلية فارغة تماماً.'
          },
          {
            term: 'Solid Color Fill',
            desc: 'تغطية كامل المساحة الداخلية للمضلع بلون موحد واحد.'
          },
          {
            term: 'Pattern Fill',
            desc: 'تعبئة المساحة الداخلية بنمط متكرر (مثل خطوط مائلة أو شبكة أو نقش).'
          }
        ],
        notebook: {
          title: 'Visual Comparison of Polygon Modes:',
          lines: [
            { en: 'Same vertices render as outline, solid, or pattern.', ar: 'نفس الرؤوس تُعرض كإطار أو لون أو نقش.' },
            { en: 'Geometry is the Primitive; fill style is Attribute.', ar: 'الشكل بدائية، وطريقة التعبئة مجرد خاصية.' }
          ]
        }
      },
      {
        num: 18,
        title: 'الفرق بين المضلع البسيط (Simple) وغير البسيط (Non-Simple)',
        enTitle: 'Simple vs Non-Simple Polygons',
        explanation: [
          'ده شرح سلايد 18: مش كل مضلع بنقدر نلوّنه بسهولة! قبل ما كارت الشاشة يملأ المضلع من جوه، لازم يعرف بوضوح: **فين "جوه" المضلع وفين "برّه"؟**',
          'في **المضلع البسيط (`Simple Polygon`)** (شكل a)، الأضلاع مش بتتقاطع مع بعضها أبداً غير عند الرؤوس المشتركة — ففيه منطقة داخلية واحدة واضحة ومحددة. أما في **المضلع غير البسيط (`Non-Simple / Self-Intersecting Polygon`)** (شكل b)، الأضلاع بتقطع بعضها زي شكل الساعة الرملية أو ربطة العنق (`Bowtie`)!',
          'تقاطع الأضلاع ده بيعمل لبس وحيرة في خوارزميات التعبئة، وعشان كده أغلب أنظمة الرسوميات السريعة زي OpenGL بتفضّل أو تشترط إن المضلعات تكون **بسيطة ومحدبة** (أو تتحول لمثلثات!).'
        ],
        points: [
          {
            term: '(a) Simple Polygon',
            desc: [
              'مضلع لا تتقاطع أضلاعه مع بعضها أبداً (إلا عند الرؤوس المتجاورة).',
              'له داخل (`Interior`) وخارج (`Exterior`) واضحين تماماً، وسهل التلوين والتعبئة.'
            ]
          },
          {
            term: '(b) Non-Simple (Self-Intersecting) Polygon',
            desc: [
              'مضلع تتقاطع أضلاعه مع نفسها في نقطة داخلية (مثل شكل الساعة الرملية / الفيونكة).',
              'يسبب غموضاً ومشاكل في تحديد أي منطقة يجب تلوينها داخل خوارزميات الـ Fill!'
            ]
          }
        ],
        notebook: {
          title: 'Simple vs Non-Simple Polygons:',
          lines: [
            { isGroup: true, en: '2 Polygon Categories (Simple vs Non-Simple):', ar: 'تصنيفا المضلعات (بسيط مقابل غير بسيط):' },
            { en: 'Simple: no non-adjacent edges intersect each other.', ar: 'المضلع البسيط لا تتقاطع أضلاعه أبداً.' },
            { en: 'Simple polygons have clear interior and exterior.', ar: 'حدوده واضحة وتفصل الداخل عن الخارج بدقة.' },
            { en: 'Non-simple: edges cross, making interior ambiguous.', ar: 'غير البسيط تتقاطع أضلاعه فيغمض تعريف داخله.' }
          ]
        },
        depth: {
          title: 'ليه المضلع المتقاطع بيحيّر خوارزمية التلوين؟ (قواعد Inside-Outside)',
          paragraphs: [
            'تخيّل نجمة خماسية مرسومة بـ 5 خطوط متقاطعة (`Non-simple`): هل المثلث الصغير اللي في نص النجمة يعتبر «جوه» النجمة ويتلوّن، ولا «برّه» ويفضل فاضي؟',
            'الخوارزميات بتختلف في الإجابة حسب القاعدة المستخدمة: قاعدة **الزوجي-الفردي (`Odd-Even Rule`)** بتسيب النص فاضي، بينما قاعدة **اللف غير الصفري (`Non-Zero Winding Rule`)** بتلوّنه! وعشان كروت الشاشة متضيعش وقت في التعقيدات دي، بنقسم الأشكال لمثلثات لأن المثلث **يستحيل يكون Non-simple**.'
          ]
        }
      },
      {
        num: 19,
        title: 'تقريب الكرة بالمثلثات وطرق عرض المثلث (والوضع الافتراضي)',
        enTitle: 'Approximating a Sphere & Triangle Modes',
        explanation: [
          'ده شرح سلايد 19: إزاي نرسم كرة 3D ناعمة مع إن كارت الشاشة مبيعرفش يرسم غير مضلعات مسطحة؟ بنقسم سطح الكرة لشبكة من **المثلثات الصغيرة (`Triangles`)** — وكل ما صغّرنا المثلثات وزوّدنا عددها، الكرة تبان أنعم وأقرب للكرة الحقيقية!',
          'السلايد بتحددلك كمان **3 طرق لعرض المثلثات** على الشاشة: إما نعرض رؤوسها كنقط (`Vertices / Points`)، أو نعرض أضلاعها كشبكة (`Edges / Wireframe`)، أو نملى مساحتها الداخلية (`Filled interiors`).',
          'وركّز في المعلومة الذهبية للامتحان: **الطريقة الثالثة (التعبئة الداخلية `Filled interiors`) هي الوضع الافتراضي (`Default`)** في أنظمة الرسوميات!'
        ],
        points: [
          {
            term: 'A sphere (or any curved surface) can be approximated by a mesh of triangles.',
            desc: 'تقريب الكرة بيتم بتغطية سطحها بمثلثات متجاورة — زيادة عدد المثلثات تزيد النعومة والواقعية.'
          },
          {
            term: 'Triangles can be displayed in 3 ways: (1) vertices/points, (2) edges, (3) filled interiors.',
            desc: [
              'طرق عرض المثلثات الثلاثة:',
              '1) عرض الرؤوس فقط كنقط (`Vertices / Points`).',
              '2) عرض الأضلاع فقط (`Edges`).',
              '3) عرض المساحة الداخلية مملوءة (`Filled interiors`).'
            ]
          },
          {
            term: 'The third way (filled interiors) is the default mode.',
            desc: 'موضع سؤال MCQ مباشر: الوضع الافتراضي (`Default`) لعرض المثلثات هو **تعبئة المساحة الداخلية (`Filled interiors`)**.'
          }
        ],
        notebook: {
          title: 'Sphere Mesh & 3 Triangle Display Modes:',
          lines: [
            { en: 'Curved surfaces are approximated by flat triangle meshes.', ar: 'نقرّب الأسطح المنحنية بشبكة مثلثات مسطحة.' },
            { isGroup: true, en: '3 Triangle Display Modes:', ar: 'طرق عرض المثلثات الثلاثة:' },
            { en: '1) Vertices only (point cloud).', ar: 'عرض الرؤوس فقط كسحابة من النقاط.' },
            { en: '2) Edges only (wireframe mesh).', ar: 'عرض الأضلاع فقط كشبكة سلكية.' },
            { en: '3) Filled interiors (DEFAULT mode).', ar: 'تعبئة المثلثات من الداخل وهي الوضع الافتراضي.' }
          ]
        },
        depth: {
          title: 'الموازنة بين النعومة والأداء (Tessellation & Level of Detail)',
          paragraphs: [
            'لو كرة بعيدة جداً عن الكاميرا في لعبة، هل محتاجين نرسمها بـ 10,000 مثلث؟ لأ طبعاً، عين اللاعب مش هتلاحظ الفرق عن 100 مثلث!',
            'عشان كده المحركات الحديثة بتستخدم تقنية اسمها **مستوى التفاصيل (`LOD — Level of Detail`)**: لما الكرة تقرّب من الكاميرا نرسمها بمثلثات كتير جداً عشان تبان ناعمة تماماً، ولما تبعد نبدّلها بشبكة فيها مثلثات أقل عشان نسرّع الـ GPU.'
          ]
        }
      },
      {
        num: 20,
        title: 'التثليث (Triangulation) — ليه كارت الشاشة بيعشق المثلثات؟',
        enTitle: 'Triangulation & Why Triangles Rule',
        explanation: [
          'ده شرح سلايد 20: لو حد سألك «إيه أهم مبدأ هندسي في تاريخ كروت الشاشة؟» الإجابة هي **التثليث (`Triangulation`)** — يعني تقسيم أي مضلع كبير (رباعي، خماسي، غير منتظم) لمجموعة من المثلثات الصغيرة!',
          'وليه المثلث بالذات هو الملك المتوّج على عرش الـ GPU؟ لأن أي مثلث في الكون بيضمن **3 خصائص هندسية مستحيل تختل**: دايماً **بسيط (`Simple`)**، ودايماً **مسطح في مستوى واحد (`Flat / Planar`)**، ودايماً **محدّب (`Convex`)**!',
          'بسبب التلات خصائص دول، الهاردوير مش محتاج يضيع وقت في فحص هل الأضلاع متقاطعة ولا هل الرؤوس مش على مستوى واحد — بيرسم المثلث فوراً وبأعلى سرعة ممكنة.'
        ],
        points: [
          {
            term: 'A triangle is ALWAYS simple, flat, and convex → easy to render.',
            desc: [
              'ليه المثلث سهل ومضمون جداً في الرسم على الهاردوير؟ لأنه دايماً يحقق 3 خصائص:',
              '1) `Simple` (بسيط): أضلاعه التلاتة مستحيل تتقاطع مع نفسها.',
              '2) `Flat` (مسطح/مستوٍ): أي 3 نقط في الفضاء الـ 3D تقع دايماً في مستوى واحد بالظبط!',
              '3) `Convex` (محدّب): كل زواياه الداخلية أقل من `180°`، وأي خط بين نقطتين جواه يفضل جواه.'
            ]
          },
          {
            term: 'Triangulation: generating a set of triangles from a polygon vertex list.',
            desc: 'التثليث (`Triangulation`) هو عملية تحويل قائمة رؤوس أي مضلع عام إلى مجموعة من المثلثات المتجاورة لتسهيل وتسريع الرسم.'
          }
        ],
        notebook: {
          title: 'Triangulation & Why GPUs Love Triangles:',
          lines: [
            { en: 'Every triangle is always Simple, Flat, and Convex.', ar: 'أي مثلث دائماً بسيط ومسطح ومحدب.' },
            { en: 'Edges never cross; vertices always share one plane.', ar: 'لا يتقاطع أبداً ويقع دائماً بمستوى واحد.' },
            { en: 'Triangulation splits any polygon into triangles.', ar: 'التثليث يقسّم أي مضلع إلى مثلثات سريعة الرسم.' }
          ]
        },
        depth: {
          title: 'السر الهندسي والرياضي: ليه كارت الشاشة بيشتغل بمثلثات بس؟',
          paragraphs: [
            'في خط المسح (`Scan-line Rasterization`) لما نيجي نلوّن صف أفقي من البكسلات جوه شكل محدّب (`Convex`) زي المثلث، الخط الأفقي بيدخل الشكل مرة واحدة ويخرج مرة واحدة (فترة واحدة متصلة من اليسار لليمين). أما الشكل المقعّر (`Concave`) فممكن الخط يدخل ويخرج عدة مرات، وده يعقّد الدوائر الإلكترونية في الهاردوير.',
            'كمان لأن المثلث دايماً مسطح (`Flat`)، حساب اللون والإضاءة والعمق (`Z-buffer`) لأي نقطة جواه بيتم بسلاسة بمعادلة خطية بسيطة اسمها **الإحداثيات الباري سنترية (`Barycentric Interpolation`)**.'
          ],
          formula: 'P = α·V1 + β·V2 + γ·V3   where   α + β + γ = 1   and   α, β, γ ≥ 0'
        },
        examSpot: {
          tag: 'High Yield Concept',
          items: [
            {
              en: 'Why are triangles preferred? Because they are always simple, flat, and convex.',
              ar: 'احفظ التلات كلمات دول: `Simple, Flat, Convex`!'
            }
          ]
        }
      },
      {
        num: 21,
        title: 'طرق مختلفة لتثليث نفس المضلع',
        enTitle: 'Multiple Triangulations of a 2D Polygon',
        explanation: [
          'ده شرح سلايد 21: معلومة هندسية مهمة بتوضحها الرسمة دي: **التثليث ليس وحيداً (`Triangulation is not unique`)**!',
          'لو عندك مضلع 2D واحد (مثلاً خماسي أو سداسي أو مضلع مقعّر)، تقدر توصّل أقطار مختلفة بين رؤوسه غير المتجاورة وتطلع بأكتر من تقسيمة مثلثية صحيحة تغطي نفس الشكل بالظبط.',
          'بعض التقسيمات بتكون أفضل من غيرها (زي تجنّب المثلثات الرفيعة جداً والطويلة زي الإبرة — `Sliver triangles` — لأنها بتعمل تشوهات في الإضاءة والظلال).'
        ],
        points: [
          {
            term: 'A single polygon can have multiple valid triangulations.',
            desc: [
              'نفس المضلع يمكن تقسيمه لمثلثات بأكثر من طريقة صحيحة عن طريق اختيار أقطار (`Diagonals`) مختلفة.',
              'كل التقسيمات الصحيحة لنفس المضلع البسيط تنتج نفس **عدد** المثلثات (`N - 2`)، لكنها تختلف في **شكل** المثلثات وزواياها.'
            ]
          }
        ],
        notebook: {
          title: 'Non-Uniqueness of Polygon Triangulation:',
          lines: [
            { en: 'Polygon triangulation is NOT mathematically unique.', ar: 'تثليث المضلع ليس وحيداً بل له عدة طرق.' },
            { en: 'Different diagonal choices produce valid triangle sets.', ar: 'اختيار أقطار مختلفة ينتج تقسيمات صحيحة للمضلع.' }
          ]
        }
      },
      {
        num: 22,
        title: 'التثليث التكراري لمضلع محدب (Recursive Triangulation)',
        enTitle: 'Recursive Triangulation of a Convex Polygon',
        explanation: [
          'ده شرح سلايد 22: إزاي نكتب خوارزمية بسيطة وسريعة لتثليث **مضلع محدب (`Convex Polygon`)** عنده `N` رأس؟ السلايد بتشرح طريقة أنيقة جداً اسمها **التثليث التكراري (`Recursive Triangulation`)**!',
          'الفكرة بتمشي خطوة بخطوة: نختار 3 رؤوس متتالية (`v0, v1, v2`) ونقصّهم كأول مثلث (`Triangle 1`)؛ كده المضلع قلّ رأس وبقى عنده `N - 1` رأس. نكرر نفس الخطوة بالتكرار (`Recursion`) مع المضلع الباقي لحد ما يتبقى آخر 3 رؤوس يعملوا آخر مثلث!',
          'ولأن المضلع **محدب (`Convex`)**، أي قطر بين رأسين مضمون إنه يقع بالكامل جوه المضلع، فمبنحتاجش نعمل اختبارات تقاطع معقدة.'
        ],
        points: [
          {
            term: 'Recursive triangulation of a convex polygon.',
            desc: [
              'خطوات التثليث التكراري لمضلع محدب:',
              '1) قص مثلث واحد من 3 رؤوس متجاورة (مثلاً `v0, v1, v2`).',
              '2) يتبقى مضلع محدب أصغر بعدد رؤوس `N - 1`.',
              '3) كرر العملية (`Recursion`) حتى يتبقى مضلع من 3 رؤوس (مثلث واحد أخير).'
            ]
          },
          {
            term: 'A convex polygon with N vertices always yields (N - 2) triangles.',
            desc: 'قاعدة رياضية سهلة: مضلع به `N` رأس ينقسم دايماً إلى `N - 2` مثلث (مثلاً سداسي بـ 6 رؤوس → `4` مثلثات).'
          }
        ],
        notebook: {
          title: 'Recursive Triangulation of Convex Polygons:',
          lines: [
            { en: 'Peel one triangle from three consecutive vertices.', ar: 'نقص مثلثاً من ثلاثة رؤوس متتالية كل مرة.' },
            { en: 'Recurse on remaining (N - 1) vertices until N = 3.', ar: 'نكرر العملية حتى تتبقى ثلاث رؤوس فقط.' },
            { en: 'N-vertex polygon yields (N - 2) triangles, (N - 3) diagonals.', ar: 'مضلع من N رأس يعطي N-2 مثلث.' }
          ]
        },
        depth: {
          title: 'مقارنة: تثليث المضلع المحدب (Fan) مقابل المضلع المقعّر (Ear-Clipping)',
          paragraphs: [
            'لما المضلع يكون **محدب (`Convex`)**، كل الأقطار اللي طالعة من رأس واحدة `v0` (زي المروحة — `Triangle Fan`) مضمونة إنها تقع جوه المضلع بالكامل، فالتعقيد الزمني بيكون سريع جداً `O(N)`.',
            'أما لو المضلع **مقعّر (`Concave`)**، مش أي 3 رؤوس متتالية ينفع نقصّهم! ساعتها بنستخدم خوارزمية **قص الأذن (`Ear-Clipping`)** اللي بتتأكد أولاً إن الزاوية محدبة وإن المثلث فاضي مفيهوش أي رؤوس تانية داخله قبل ما تقصّه.'
          ],
          formula: 'Triangles = N - 2   |   Diagonals = N - 3   (for any simple N-gon)'
        }
      },
      {
        num: 23,
        title: 'تقريب الكرة بمضلعات رباعية (Quadrilaterals)',
        enTitle: 'Sphere Approximation with Quadrilaterals',
        explanation: [
          'ده شرح سلايد 23: في سلايد 19 شوفنا تقريب الكرة باستخدام المثلثات، وهنا بنشوف طريقة تانية مشهورة لتقريب الكرة باستخدام **مضلعات رباعية (`Quadrilaterals / Quads`)** — شبه شبكة خطوط الطول (`Longitude`) ودوائر العرض (`Latitude`) على الكرة الأرضية!',
          'لاحظ عند القطبين (الشمالي والجنوبي للكرة) إن الأضلاع العلوية للرباعيات بتتلاقى في نقطة واحدة، فالرقع اللي عند القطبين بتتحول فعلياً لمثلثات.',
          'وحتى لو صممنا الكرة بـ Quads عشان أسهل في التصميم البشري والـ UV Mapping، كارت الشاشة في الآخر بيقسم كل Quad لمثلثين (`2 triangles`) وقت الرسم!'
        ],
        points: [
          {
            term: 'Sphere approximated by quadrilateral (quad) patches.',
            desc: [
              'تُبنى الشبكة بتقاطع خطوط الطول ودوائر العرض لتكوين رقع رباعية (`Quadrilaterals`).',
              'زيادة عدد الخطوط والدوائر تزيد عدد الرقع وتجعل سطح الكرة أكثر نعومة ودقة.'
            ]
          },
          {
            term: 'Quads vs Triangles in practice',
            desc: 'الـ Quads مريحة جداً للمصممين في برامج النمذجة، لكن عند الرسم النهائي ينقسم كل Quad بسهولة إلى مثلثين لضمان التسطّح (`Planarity`).'
          }
        ],
        notebook: {
          title: 'Sphere Approximation with Quadrilaterals:',
          lines: [
            { en: 'Spheres can use quad patches (latitude & longitude).', ar: 'يمكن تقريب الكرة بمضلعات رباعية كخطوط الطول والعرض.' },
            { en: 'More quads yield a smoother curved surface.', ar: 'زيادة عدد الرباعيات تجعل الكرة أنعم بصرياً.' },
            { en: 'GPUs split each quad into 2 flat triangles.', ar: 'يقسّم كارت الشاشة كل رباعي إلى مثلثين.' }
          ]
        }
      },
      {
        num: 24,
        title: 'النصوص والخطوط (Text & Fonts)',
        enTitle: 'Text and Fonts',
        explanation: [
          'ده شرح سلايد 24: هنا بنبدأ القسم الثالث من الفصل الثاني (**النصوص، المنحنيات، والخصائص**). الرسوميات مش صور وأشكال بس؛ أي رسم بياني أو خريطة أو واجهة برنامج محتاجة **كتابة وتوضيحات (`Annotation`)** زي العناوين وتسمية المحاور.',
          'ولأن شكل الكتابة بيفرق جداً في القراءة والجمال، ظهرت فكرة **عائلات الخطوط (`Fonts`)** — وهي مجموعة من أشكال الحروف (`Typefaces`) المصممة بستايل واحد متناسق زي `Times` أو `Helvetica` أو `Arial`.',
          'في السلايدات الجاية (25–28) هنشوف الطريقتين اللي الكمبيوتر بيمثّل بيهم النصوص دي: `Stroke text` و `Raster text`.'
        ],
        points: [
          {
            term: 'Graphical output requires annotation (e.g., graph labels and titles).',
            desc: 'الكتابة والتعليقات التوضيحية (`Annotation`) جزء أساسي من أي إخراج رسومي (عناوين الرسوم البيانية، الأرقام، القوائم).'
          },
          {
            term: 'Fonts are families of typefaces of a particular style (e.g., Times, Helvetica).',
            desc: 'الـ `Font` هو عائلة كاملة من أشكال الحروف (`Typefaces`) لها نفس الأسلوب والتصميم الموحد (مثل `Times` و `Helvetica`).'
          }
        ],
        notebook: {
          title: 'Text & Fonts:',
          lines: [
            { en: 'Graphics output requires text for titles and labels.', ar: 'تحتاج الرسوميات للنصوص لعرض العناوين والتوضيحات.' },
            { en: 'Font: a family of typefaces in one style.', ar: 'الخط هو عائلة حروف بتصميم متناسق واحد.' },
            { en: 'Classic font examples: Times and Helvetica.', ar: 'من أشهر أمثلة الخطوط Times و Helvetica.' }
          ]
        }
      },
      {
        num: 25,
        title: 'مثال بصري للنص المتجهي (Stroke / PostScript Font)',
        enTitle: 'Stroke Text (PostScript Font) Diagram',
        explanation: [
          'ده شرح سلايد 25: السلايد دي بتعرضلك صورة مكبّرة لحرف مرسوم بنظام **النص المتجهي (`Stroke / PostScript Font`)** عشان تشوف بنفسك إزاي الحرف بيتكوّن.',
          'بدل ما الحرف يتخزن كمربعات بكسلات، هنا الحرف متعرّف **بحدود خارجية (`Outlines`)** مرسومة بخطوط ومنحنيات رياضية (زي منحنيات PostScript / Bézier) — وعشان كده لو كبّرته بحجم لوحة إعلانات في الشارع، حوافه بتفضل حادة وناعمة 100%!'
        ],
        points: [
          {
            term: 'PostScript / Stroke Font outline',
            desc: [
              'الحرف متمثل رياضياً كمجموعة رؤوس (`Vertices`) وقطع مستقيمة ومنحنيات ترسم حدود الحرف.',
              'الميزة البصرية: التكبير والتصغير والتدوير يحافظ على الحواف ناعمة تماماً بدون أي بكسلة (`No jagged edges`).'
            ]
          }
        ],
        notebook: {
          title: 'Visualizing Stroke / PostScript Fonts:',
          lines: [
            { en: 'Defined mathematically by lines and smooth curves.', ar: 'تُعرَّف الحروف رياضياً بخطوط ومنحنيات ناعمة.' },
            { en: 'Scales and rotates cleanly with zero pixelation.', ar: 'تقبل التكبير والتدوير بدقة تامة دون بكسلة.' }
          ]
        }
      },
      {
        num: 26,
        title: 'النوع الأول للنصوص: Stroke Text (النص المتجهي)',
        enTitle: 'Stroke Text',
        explanation: [
          'ده شرح سلايد 26: هنا بنبدأ واحدة من **أشهر مقارنات الامتحان في الفصل الثاني**: الكمبيوتر بيمثّل النصوص بطريقتين مختلفتين تماماً — **النص المتجهي (`Stroke Text`)** والنص النقطي (**`Raster Text`**).',
          'النوع الأول هو **`Stroke Text`**: هنا بنعامل كل حرف وكأنه **كائن هندسي (`Geometric primitive`)** عادي! بنعرّفه بمجموعة رؤوس (`Vertices`) بتحدد قطع مستقيمة أو منحنيات ترسم حدود الحرف. ولو حدود الحرف مغلقة (زي حرف O أو B أو حدود حرف سميك)، نقدر نملأه من جوه بلون (`Fill`).',
          'ميزته الجبارة: تقدر تطبق عليه كل التحويلات الهندسية (تكبير، تصغير، تدوير، منظور 3D) ويفضل ناعم دايماً! لكن عيبه إنه أبطأ وبيحتاج حسابات ومعالجة أكتر من الـ Raster.'
        ],
        points: [
          {
            term: 'Two forms of text in computer graphics: Stroke and Raster.',
            desc: 'النوعان الأساسيان للنصوص في الجرافيكس هما: `Stroke text` (متجهي/هندسي) و `Raster text` (نقطي/بكسلات).'
          },
          {
            term: 'Stroke text is constructed like other geometric primitives using vertices, line segments, and curves.',
            desc: [
              'الـ `Stroke text` يُبنى بنفس طريقة البدائيات الهندسية: رؤوس تحدد خطوطاً ومنحنيات ترسم شكل الحرف.',
              'إذا كانت حدود الحرف مغلقة، يمكن تعبئة داخله بلون أو نمط (`Filled`).',
              'يقبل التكبير والتدوير بسلاسة بدون بكسلة، لكنه أبطأ نسبياً في الرسم من الـ `Raster`.'
            ]
          }
        ],
        notebook: {
          title: 'Stroke Text (Vector Text):',
          lines: [
            { en: 'Two text types: Stroke text and Raster text.', ar: 'نوعا النصوص في الرسوميات: متجهي ونقطي.' },
            { en: 'Built like geometric primitives using lines and curves.', ar: 'يُبنى الحرف كشكل هندسي بخطوط ومنحنيات قابلة للتعبئة.' },
            { en: 'Pro: scales smoothly; Con: slower computation.', ar: 'يمتاز بنعومة التكبير لكنه أبطأ حسابياً.' }
          ]
        },
        depth: {
          title: 'مقارنة شاملة: Stroke Text مقابل Raster Text (وإزاي الخطوط الحديثة جمعت بينهم)',
          paragraphs: [
            '• **الـ Stroke Text**: هندسي (Vertices & Curves) — ناعم عند أي تكبير — يقبل التدوير والـ 3D بسهولة — لكنه أبطأ ويستهلك حسابات أكتر.\n• **الـ Raster Text**: نقطي (Bit blocks من 0 و 1) — سريع جداً عن طريق `Bit-block transfer` — لكنه يبكسل ويتشرشر لو حاولت تكبّره بـ `Pixel replication`!',
            'في أنظمة التشغيل الحديثة (Windows/macOS)، خطوط `TrueType` و `OpenType` بتجمع بين الميزتين بذكاء: بتخزّن الحرف كمنحنيات رياضية (`Stroke/Outline`)، ولما تطلب مقاس معين (مثلاً `16px`) بتحوّله مرة واحدة لصورة بكسلات (`Rasterized Glyph Cache`) وتنسخه بسرعة البرق على الشاشة!'
          ]
        }
      },
      {
        num: 27,
        title: 'النوع الثاني للنصوص: Raster Text (النص النقطي) و Bit-Block Transfer',
        enTitle: 'Raster Text & Bit-Block Transfer',
        explanation: [
          'ده شرح سلايد 27: لو مش محتاج تلفّ النص أو تكبّره بأحجام غريبة وعايز **أعلى سرعة وأبسط تنفيذ ممكن**، هنا بيجي دور النوع التاني وهو **`Raster Text`**!',
          'في الـ `Raster Text`، كل حرف محفوظ جاهز في الذاكرة كمستطيل صغير من الأصفار والوحايد اسمه **`Bit block`** (مثلاً مصفوفة `8 × 8` أو `8 × 16` بت: الواحد معناه نوّر البكسل، والصفر معناه سيبه فاضي).',
          'وعشان نعرض الحرف على الشاشة، مش بنحسب معادلات ولا منحنيات؛ بننسخ مستطيل البتات ده مباشرة وبسرعة البرق جوه الـ `Frame Buffer` بعملية هاردوير مشهورة جداً اسمها **`Bit-block transfer` (`BitBlt`)**!'
        ],
        points: [
          {
            term: 'Raster text is simple and fast; characters are defined as rectangles of bits called bit blocks (0s and 1s).',
            desc: [
              'الـ `Raster text` يتميز بـ **البساطة والسرعة الفائقة**.',
              'كل حرف عبارة عن مصفوفة مستطيلة من البتات (`0s and 1s`) تسمى **`Bit block`** (أو Bitmap).'
            ]
          },
          {
            term: 'Characters are placed rapidly in the frame buffer by a bit-block transfer operation.',
            desc: 'يتم وضع الحرف في الـ `Frame Buffer` بسرعة كبيرة عبر عملية نسخ كتلة البتات المسماة **`Bit-block transfer`** (`BitBlt`).'
          }
        ],
        notebook: {
          title: 'Raster Text & Bit-Block Transfer:',
          lines: [
            { en: 'Simple and fast; characters stored as bit blocks.', ar: 'بسيط وسريع ويُخزن الحرف كمصفوفة أصفار ووحايد.' },
            { en: 'Copied directly to frame buffer via Bit-block transfer.', ar: 'يُنسخ لذاكرة الإطار مباشرة بعملية Bit-block transfer.' }
          ]
        },
        depth: {
          title: 'حساب ذاكرة Bit-Block لخط Raster بسيط',
          paragraphs: [
            'تخيّل خط `Raster` بسيط حجم الحرف فيه `8 × 16` بكسل (1 بت لكل بكسل: أبيض أو أسود). كل حرف محتاج `8 × 16 = 128 bits = 16 bytes` فقط!',
            'يعني جدول الـ ASCII كله (128 حرف ورمز) مش بياخد غير `128 × 16 = 2,048 bytes` (يعني `2 KB` بس!) — وده سبب إنه كان مثالي للأجهزة البسيطة والأنظمة المدمجة (`Embedded Systems`).'
          ],
          formula: '1 Glyph (8×16, 1-bit) = 128 bits = 16 bytes   |   128 ASCII glyphs = 2 KB'
        },
        examSpot: {
          tag: 'Comparison · MCQ',
          items: [
            {
              en: 'Raster text is placed rapidly in the frame buffer using ____? → Bit-block transfer.',
              ar: 'سؤال مصطلح مهم جداً!'
            }
          ]
        }
      },
      {
        num: 28,
        title: 'عيب تكبير الـ Raster Text (البكسلة / Pixel Replication)',
        enTitle: 'Raster-Character Replication',
        explanation: [
          'ده شرح سلايد 28: لو الـ `Raster Text` سريع وبسيط كده، ليه مخترعناش كل الخطوط بيه وخلاص؟ السلايد دي بتديك الإجابة بالصورة!',
          'لو عندك حرف Raster صغير وعايز تكبّره للضعف أو 3 أضعاف، الطريقة الساذجة هي **`Pixel Replication` (تكرار البكسلات)** — يعني كل بكسل واحد يتحول لمربع `2 × 2` أو `3 × 3` بكسلات. النتيجة؟ الحرف بيظهر **مشرشر ومبكسل (`Blocky / Jagged`)** وشكله وحش جداً!',
          'عشان كده لو عايز خط Raster بكذا حجم بشكل نضيف، لازم تخزن `Bit block` منفصل لكل حجم (10pt، 12pt، 16pt...)، بعكس الـ `Stroke text` اللي بيتخزن مرة واحدة ويتكبر لأي مقاس بنعومة.'
        ],
        points: [
          {
            term: 'Scaling raster text via pixel replication causes blocky / jagged edges.',
            desc: [
              'العيب الرئيسي في الـ `Raster text`: عند تكبيره بطريقة تكرار البكسلات (`Pixel replication`) بتظهر حواف مدرّجة ومربعات واضحة (`Blocky / Jagged appearance`).',
              'التدوير (`Rotation`) لزاوية غير `90°` كمان بيشوّه شكل الـ Raster text بشدة.'
            ]
          }
        ],
        notebook: {
          title: 'Limitation of Raster Text:',
          lines: [
            { en: 'Enlarging via pixel replication makes text look blocky.', ar: 'تكبيره بتكرار البكسلات يجعله خشناً ومبكسلاً.' },
            { en: 'Needs separate bitmaps per font size, using memory.', ar: 'يتطلب تخزين نسخة منفصلة لكل مقاس خط.' }
          ]
        }
      },
      {
        num: 29,
        title: 'الكائنات المنحنية (Curved Objects) — طريقتان لرسمها',
        enTitle: 'Curved Objects — Two Approaches',
        explanation: [
          'ده شرح سلايد 29: لحد دلوقتي اتكلمنا عن النقط والخطوط المستقيمة والمضلعات المسطحة. طب لو عايزين نرسم **كائنات منحنية (`Curved Objects`)** زي دايرة أو قطع ناقص (`Ellipse`) أو كرة أو سطح سيارة انسيابي؟',
          'قدامنا في الجرافيكس **طريقتين أساسيتين (`Two Approaches`)** لحل المشكلة دي:',
          'الطريقة الأولى هي **التقريب (`Approximation`)** باستخدام البدائيات اللي عندنا أصلاً (نرسم الدايرة كـ 60 قطعة مستقيمة صغيرة، أو الكرة كـ 1000 مثلث صغير). والطريقة الثانية هي **التعريف الرياضي المباشر (`Mathematical Definitions`)** وبناء دوال رسم مخصصة للمنحنيات (وده بالظبط اللي هنعمله في الفصل التالت في خوارزميات الدائرة والقطع الناقص!).'
        ],
        points: [
          {
            term: 'Approach 1: Approximate curves and surfaces using existing simple primitives (lines/polygons).',
            desc: [
              'الطريقة الأولى (**التقريب / Tessellation**): نستخدم الخطوط والمضلعات السريعة اللي الهاردوير بيدعمها أصلاً عشان نقرّب المنحنى أو السطح.',
              'مثال: تقريب الدائرة بمضلع منتظم له عدد كبير من الأضلاع، أو تقريب الكرة بشبكة مثلثات.'
            ]
          },
          {
            term: 'Approach 2: Start from mathematical definitions of curved objects and build dedicated graphics functions.',
            desc: [
              'الطريقة الثانية (**المعادلات الرياضية المباشرة**): نبدأ بالمعادلة الرياضية للمنحنى (زي `x² + y² = r²` أو منحنيات Bézier و Splines) ونبني دوال مخصصة ترسمه بدقة.'
            ]
          }
        ],
        notebook: {
          title: 'Two Approaches for Curved Objects:',
          lines: [
            { isGroup: true, en: '2 Ways to Represent Curved Objects:', ar: 'طريقتا تمثيل الأجسام المنحنية:' },
            { en: '1) Approximate curves using short lines and polygons.', ar: 'تقريب المنحنيات والأسطح بخطوط قصيرة ومضلعات صغيرة.' },
            { en: '2) Use exact math equations with dedicated functions.', ar: 'استخدام المعادلات الرياضية وبناء دوال رسم مخصصة.' }
          ]
        },
        depth: {
          title: 'في التطبيق العملي: الجمع بين الطريقتين (التمثيل الرياضي + التثليث وقت العرض)',
          paragraphs: [
            'في برامج التصميم الصناعي (CAD) وأفلام Pixar، المصمم بيخزّن جسم العربية كمعادلات منحنيات ناعمة (`NURBS / Bézier Surfaces`) — دي الطريقة التانية — عشان يقدر يعدّل الانحناءات بدقة متناهية وبحجم ملف صغير.',
            'وبعدين في لحظة العرض على الشاشة، البرنامج بيحوّل المعادلات دي أوتوماتيك لشبكة مثلثات صغيرة (`Tessellation`) — دي الطريقة الأولى — عشان الـ GPU يرسمها بسرعة 60 فريم في الثانية!'
          ]
        }
      },
      {
        num: 30,
        title: 'الخصائص (Attributes) بالتفصيل',
        enTitle: 'Attributes of Graphics Objects',
        explanation: [
          'ده شرح سلايد 30: هنا بنرجع نركّز على تعريف **الخصائص (`Attributes`)** بشكل رسمي ودقيق بعد ما عرفنا أنواع البدائيات كلها.',
          'أي صفة بتوصف **إزاي (`HOW`)** الكائن المفروض يترسم على الشاشة اسمها `Attribute`. والمهم تعرفه إن **الخصائص بتعتمد على نوع الكائن** (`Depend on the type of object`)!',
          'يعني خاصية زي «نمط التعبئة (`Fill pattern`)» منطقية للمضلع لكن ملهاش معنى للخط؛ وخاصية «متصل ولا متقطع (`Solid / Dashed`)» منطقية للخط؛ وخاصية «نوع الخط (`Font / Typeface`)» تخص النصوص!'
        ],
        points: [
          {
            term: 'Properties that describe HOW an object should be rendered are called attributes.',
            desc: 'التعريف الرسمي للـ `Attributes`: هي الخصائص التي تصف **كيفية** عرض وتصيير الكائن على الشاشة.'
          },
          {
            term: 'Line segment attributes: color, style (solid/dashed/dotted), width.',
            desc: 'خصائص القطعة المستقيمة: اللون، النمط (متصل، متقطع، منقط)، والسمك (`Width`).'
          },
          {
            term: 'Polygon attributes: solid color fill, pattern fill, edge visibility.',
            desc: 'خصائص المضلع: التعبئة بلون سادة أو بنمط (`Pattern`)، وإظهار أو إخفاء الحواف.'
          }
        ],
        notebook: {
          title: 'Attributes of Graphics Objects:',
          lines: [
            { en: 'Attributes define HOW a primitive appears visually.', ar: 'الخصائص تحدد كيف يظهر الشكل عند رسمه.' },
            { en: 'Available attributes depend on the primitive type.', ar: 'تختلف الخصائص المتاحة حسب نوع البدائية المرسومة.' },
            { en: 'Lines: width/style; Polygons: fill; Text: font/size.', ar: 'للخطوط سمك ونمط وللمضلعات تعبئة وللنصوص خط.' }
          ]
        },
        depth: {
          title: 'الخصائص الفردية مقابل حزم الخصائص (Attribute Bundles)',
          paragraphs: [
            'في بعض أنظمة الرسوميات بنضبط كل خاصية لوحدها (اللون في دالة، والسمك في دالة، والنمط في دالة). لكن أحياناً لما نحتاج نرسم رسومات متكررة بنفس الستايل (زي كل الشوارع الرئيسية في خريطة: أصفر + سميك + متصل)، بنجمعهم في **حزمة خصائص (`Attribute Bundle`)** ونطبّقها بأمر واحد!',
            'الفكرة دي موجودة لحد النهاردة في برمجة الويب (`CSS Classes`) وفي محركات الـ 3D (`Materials`) اللي بتجمع اللون واللمعان والخامة في كائن واحد.'
          ]
        }
      },
      {
        num: 31,
        title: 'أمثلة بصرية لخصائص الخطوط والمضلعات',
        enTitle: 'Attributes for Lines & Polygons Diagram',
        explanation: [
          'ده شرح سلايد 31: رسمة تلخيصية جميلة بتختم القسم الثالث قبل ما ندخل على الألوان! بتقسم الصورة نصين:',
          'جزء `(a)` بيوريك **خصائص الخطوط** (خط رفيع، خط سميك، خط متقطع `Dashed`، خط منقّط `Dotted`)، وجزء `(b)` بيوريك **خصائص تعبئة المضلعات** (مضلع سادة، ومضلع مملوء بأنماط تهشير ونقوش مختلفة).'
        ],
        points: [
          {
            term: '(a) Line attributes: width and dash/dot styles',
            desc: 'أمثلة بصرية لخصائص الخط: تغيير السمك ونمط التقطيع (متصل، متقطع، منقط).'
          },
          {
            term: '(b) Polygon fill attributes: solid and hatch/pattern fills',
            desc: 'أمثلة بصرية لخصائص المضلع: تعبئة سادة أو تعبئة بأنماط مخططة ومتقاطعة (`Hatching / Patterns`).'
          }
        ],
        notebook: {
          title: 'Line & Polygon Attributes Visuals:',
          lines: [
            { en: 'Line attributes control stroke width and dash style.', ar: 'خصائص الخط تتحكم في السمك والنمط المتصل والمتقطع.' },
            { en: 'Polygon attributes control solid or patterned interior fills.', ar: 'خصائص المضلع تتحكم في التعبئة السادة أو المنقوشة.' }
          ]
        }
      },
      {
        num: 32,
        title: 'بداية قسم الألوان (Color)',
        enTitle: 'Color & Human Visual Model',
        explanation: [
          'ده شرح سلايد 32: هنا بنبدأ **القسم الرابع والأهم في الميدتيرم**: **الألوان (`Color`)**! اللون يعتبر أهم وأشهر `Attribute` في الجرافيكس كله.',
          'فيزياء الضوء الحقيقية معقدة جداً لأن أي لون في الطبيعة هو عدد لا نهائي من الأطوال الموجية؛ لكن لحسن حظنا، **العين البشرية** مش بتقيس كل طول موجي لوحده!',
          'عشان كده في Computer Graphics بنستغل **نموذج النظام البصري البشري (`Human Visual System`)** عشان نبني نماذج ألوان بسيطة وعملية ومضغوطة زي `RGB` و `CMYK` تقدر تخدع العين وتطلّع ملايين الألوان بـ 3 أرقام بس!'
        ],
        points: [
          {
            term: 'Color is one of the most important attributes in computer graphics.',
            desc: 'اللون من أهم الخصائص البصرية اللي بتدّي الواقعية وتمييز المعلومات في الرسوميات.'
          },
          {
            term: 'We use the model of the human visual system to obtain a simple, useful color model.',
            desc: 'بدلاً من محاكاة الفيزياء المعقدة لكل الأطوال الموجية، نعتمد على طريقة إدراك العين البشرية للضوء لتصميم نماذج ألوان عملية (مثل `RGB`).'
          }
        ],
        notebook: {
          title: 'Introduction to Color Models:',
          lines: [
            { en: 'Full light physics is too heavy per pixel.', ar: 'تمثيل فيزياء الضوء الكاملة مكلف جداً للذاكرة.' },
            { en: 'Graphics uses human vision to build 3-channel models.', ar: 'نعتمد على نموذج العين لبناء نظم ثلاثية الألوان.' }
          ]
        }
      },
      {
        num: 33,
        title: 'الطيف المرئي ودالة اللون C(λ) (350 إلى 780 نانومتر)',
        enTitle: 'Visible Spectrum C(λ): 350 to 780 nm',
        explanation: [
          'ده شرح سلايد 33: من الناحية الفيزيائية، الضوء المرئي هو جزء صغير جداً من الطيف الكهرومغناطيسي، وبيمتد بين طولين موجيين لازم تحفظهم كويس: من حوالي **`350 nm`** (عند البنفسجي) لحد **`780 nm`** (عند الأحمر).',
          'أي لون حقيقي بتشوفه في الطبيعة نقدر نوصفه رياضياً بدالة اسمها **`C(λ)`** (توزيع الطاقة الطيفي — Color Distribution)، بحيث قيمة الدالة عند أي طول موجي `λ` بتقولنا **شدة (`Intensity`)** الطول الموجي ده داخل اللون.',
          'المشكلة إن الدالة `C(λ)` دالة مستمرة فيها عدد لا نهائي من النقط، وده هيقودنا في سلايد 35 للحل السحري بتاع المخاريط التلاتة في العين!'
        ],
        points: [
          {
            term: 'Visible color C(λ) occupies wavelengths from ~350 to 780 nm.',
            desc: 'احفظ النطاق الرقمي للطيف المرئي كويس جداً: من `350 nm` (بنفسجي/أزرق) إلى `780 nm` (أحمر).'
          },
          {
            term: 'The value of C(λ) at any wavelength λ gives the intensity of that wavelength in the color.',
            desc: 'قيمة الدالة `C(λ)` عند طول موجي معين `λ` بتعبّر عن شدة (`Intensity`) هذا الطول الموجي في تكوين اللون.'
          }
        ],
        notebook: {
          title: 'Visible Spectrum & Color Function C(λ):',
          lines: [
            { en: 'Visible light ranges from 350 nm to 780 nm.', ar: 'يمتد الطيف المرئي من 350 إلى 780 نانومتر.' },
            { en: 'C(λ) gives light intensity at each wavelength λ.', ar: 'الدالة C(λ) تعطي شدة الضوء لكل طول موجي.' }
          ]
        },
        depth: {
          title: 'ظاهرة الـ Metamerism: إزاي لونين بطيفين مختلفين يبانوا نفس اللون بالظبط؟',
          paragraphs: [
            'لأن العين البشرية بتجمع الطيف المستمر `C(λ)` وتختزله في 3 إشارات بس من المخاريط التلاتة، ممكن ضوء أصفر نقي (طول موجي واحد حوالي `580 nm`) وضوء تاني متكوّن من أحمر + أخضر (من غير أي موجة `580 nm` خالص!) يحفّزوا المخاريط بنفس النسبة بالظبط!',
            'الظاهرة دي اسمها **`Metamerism`**، وهي السبب العلمي اللي خلى شاشات التلفزيون والموبايل تقدر تعرض كل الألوان بـ 3 مصابيح صغيرة (R, G, B) فقط.'
          ],
          formula: 'Visible Spectrum:  350 nm ≤ λ ≤ 780 nm   |   Intensity = C(λ)'
        }
      },
      {
        num: 34,
        title: 'رسمة توزيع طيف اللون (Color Distribution)',
        enTitle: 'A Color Distribution Curve',
        explanation: [
          'ده شرح سلايد 34: رسم بياني بسيط بيوريك شكل دالة توزيع اللون **`C(λ)`** اللي اتكلمنا عنها في سلايد 33.',
          'على المحور الأفقي هتلاقي الطول الموجي **`λ`** ممتد من `350 nm` إلى `780 nm`، وعلى المحور الرأسي هتلاقي الشدة **`C(λ)`**. المنحنى بيوضح إن أي لون طبيعي غالباً مش طول موجي واحد بس، ده «خليط» من أطوال موجية بدرجات شدة مختلفة.'
        ],
        points: [
          {
            term: 'Horizontal axis: Wavelength λ (350–780 nm)',
            desc: 'يمثل المحور الأفقي الطول الموجي `λ` عبر نطاق الطيف المرئي من البنفسجي (`350 nm`) إلى الأحمر (`780 nm`).'
          },
          {
            term: 'Vertical axis: Intensity C(λ)',
            desc: 'يمثل المحور الرأسي شدة (`Intensity`) كل طول موجي داخل اللون المعروض.'
          }
        ],
        notebook: {
          title: 'Color Distribution Curve C(λ):',
          lines: [
            { en: 'Plots intensity C(λ) against wavelength λ (350–780 nm).', ar: 'يرسم شدة الضوء مقابل الطول الموجي للطيف المرئي.' },
            { en: 'Peak wavelength determines the dominant perceived hue.', ar: 'قمة المنحنى تحدد الطول الموجي واللون الغالب.' }
          ]
        }
      },
      {
        num: 35,
        title: 'المخاريط الثلاثة في العين ونظام الألوان الجمعي (Additive RGB)',
        enTitle: 'Three Cones & Additive Color (RGB)',
        explanation: [
          'ده شرح سلايد 35: ركّز جداً هنا — السلايد دي واللي بعدها جالهم **3 أسئلة في ميدتيرم 2025**! شبكية العين البشرية فيها **3 أنواع فقط من الخلايا المخروطية (`3 types of cones`)** المسؤولة عن رؤية الألوان (حساسة للأحمر والأخضر والأزرق).',
          'بسبب الطبيعة دي في عين الإنسان، شاشات الكمبيوتر (`CRT / LCD / LED`) مش محتاجة غير **3 ألوان أساسية بس (`Tri-stimulus values`)** هما: **الأحمر (`Red`)، الأخضر (`Green`)، والأزرق (`Blue`)**.',
          'النظام ده اسمه **نظام الألوان الجمعي (`Additive Color System`)** لأن الشاشة بتبدأ سوداء (مفيش ضوء)، وكل ما نجمع/نزوّد أضواء `R` و `G` و `B` على بعض، السطوع يزيد لحد ما تقاطع التلاتة مع بعض يدينا **اللون الأبيض (`White`)**!'
        ],
        points: [
          {
            term: 'Human visual system has 3 types of cones → displays need only 3 primary colors (tri-stimulus values).',
            desc: 'بسبب وجود 3 أنواع مخاريط (`Cones`) في العين، يكفي استخدام 3 ألوان أساسية (`Tri-stimulus`) لتوليد معظم الألوان التي نراها.'
          },
          {
            term: 'Computer displays (CRTs/LCDs/LEDs) use Additive Color (RGB): primaries add together to produce the perceived color.',
            desc: [
              'نظام `RGB` هو نظام **جمعي (`Additive`)** يُستخدم أساساً في **شاشات الكمبيوتر (`Computer displays`)**.',
              'فيه: غياب الضوء `(0, 0, 0)` = **أسود**، وجمع التلات ألوان الأساسية معاً `(1, 1, 1)` = **أبيض**!'
            ]
          }
        ],
        notebook: {
          title: 'Three Cones & Additive RGB Model:',
          lines: [
            { en: '3 human eye cones enable 3-primary color models.', ar: 'ثلاثة مخاريط بالعين تكفي لتمثيل الألوان بثلاث قيم.' },
            { en: 'RGB is ADDITIVE and used for computer displays.', ar: 'نظام RGB جمعي ويُستخدم في شاشات الكمبيوتر.' },
            { en: 'Starts at Black (0,0,0); R + G + B = White.', ar: 'يبدأ بالأسود وتقاطع ألوانه الثلاثة ينتج الأبيض.' }
          ]
        },
        depth: {
          title: 'التركيب الجمعي للضوء (Additive Mixing Equations)',
          paragraphs: [
            'في النظام الجمعي `RGB`، الضوء بيجي مباشرة من المصدر (الشاشة) إلى عينك. كل ما تضيف قناة لون، بتزود كمية الضوء اللي واصلة للعين، فاللون يفتح ويقرب من الأبيض.',
            'الألوان الثانوية في `RGB` هي بالظبط الألوان الأساسية في `CMY`! يعني جمع اتنين من `RGB` يديك واحد من `CMY`:'
          ],
          formula: 'R + G = Yellow  |  G + B = Cyan  |  R + B = Magenta  |  R + G + B = White'
        },
        examSpot: {
          tag: 'Midterm 2025 Q11',
          items: [
            {
              en: 'RGB color model is used for ____? → Computer display (Additive).',
              ar: 'ميدتيرم 2025: الـ `RGB` لشاشات الكمبيوتر، والـ `CMY/CMYK` للطباعة!'
            }
          ]
        },
        quiz: {
          source: 'Midterm 2025 · Q11',
          question: 'The RGB color model is primarily used for _________:',
          options: ['Painting', 'Sketching', 'Printing', 'Computer display'],
          correct: 3,
          explanation: 'نظام `RGB` هو نظام جمعي للضوء يُستخدم في شاشات الكمبيوتر (Computer displays)، بينما الطباعة تستخدم `CMYK`.'
        }
      },
      {
        num: 36,
        title: 'نظام الألوان الطرحي (Subtractive CMY / CMYK) — سؤال ميدتيرم 2025!',
        enTitle: 'Subtractive Color System (CMY / CMYK)',
        explanation: [
          'ده شرح سلايد 36: لما نسيب الشاشة ونروح للـ **طباعة على الورق (`Printing`)**، الفيزياء بتتعكس 180 درجة! الورقة البيضاء مش بتشعّ نور؛ دي **بتعكس** ضوء الغرفة الأبيض، والأحبار اللي بنطبعها على الورقة **بتمتص (تطرح)** جزء من الضوء المنعكس!',
          'عشان كده النظام ده اسمه **نظام الألوان الطرحي (`Subtractive Color System`)**، وألوانه الأساسية هي الألوان التكميلية (`Complementary colors`): **السماوي (`Cyan`)، الأرجواني (`Magenta`)، والأصفر (`Yellow`)** — اختصاراً `CMY` (ولما نضيف حبر أسود نقي `Key/Black` يبقى `CMYK`).',
          'بما إن كل حبر بيمتص جزء من الضوء، لو خلطنا التلات ألوان الأساسية مع بعض (`C + M + Y`) بيمتصوا كل الضوء ومايعكسوش حاجة — فتقاطعهم بيدي **اللون الأسود (`Black`)**! (السلايد دي جالها سؤالين في ميدتيرم 2025: Q12 و Q16!).'
        ],
        points: [
          {
            term: 'In subtractive systems, the primaries are complementary colors: Cyan, Magenta, and Yellow (CMY).',
            desc: 'في النظام الطرحي (`Subtractive`) المستخدم في **الطباعة (`Printing`)**، الألوان الأساسية هي: `Cyan` و `Magenta` و `Yellow`.'
          },
          {
            term: 'RGB additive system has a dual relationship with the CMY subtractive system.',
            desc: [
              'علاقة الازدواج (`Dual`) الرياضية بين النظامين:',
              '• `C = 1 - R` (الـ Cyan بيمتص الأحمر ويعكس الأخضر والأزرق).',
              '• `M = 1 - G` (الـ Magenta بيمتص الأخضر ويعكس الأحمر والأزرق).',
              '• `Y = 1 - B` (الـ Yellow بيمتص الأزرق ويعكس الأحمر والأخضر).',
              'وتقاطع التلات ألوان الأساسية مع بعض في `CMY/CMYK` ينتج **اللون الأسود (`Black`)**!'
            ]
          }
        ],
        notebook: {
          title: 'Subtractive Color Model (CMY / CMYK):',
          lines: [
            { en: 'CMY/CMYK is SUBTRACTIVE and used for printing.', ar: 'نظام CMY/CMYK طرحي ويُستخدم في الطباعة.' },
            { en: 'Primaries are Cyan, Magenta, and Yellow.', ar: 'ألوانه الأساسية: السماوي والأرجواني والأصفر.' },
            { en: 'Starts at White; combining all primaries yields Black.', ar: 'يبدأ بالأبيض وتقاطع ألوانه الثلاثة ينتج الأسود.' },
            { en: 'Dual to RGB: C=1-R, M=1-G, Y=1-B.', ar: 'متمّم لنظام RGB بطرح كل قناة من واحد.' }
          ]
        },
        depth: {
          title: 'ليه في الطابعات الحقيقية بنستخدم CMYK وبنزود حرف K (الأسود) مع إن C+M+Y = أسود؟',
          paragraphs: [
            'نظرياً، خلط حبر `Cyan + Magenta + Yellow` المفروض يطلع أسود نقي؛ لكن عملياً الأحبار التجارية مش نقية 100%، فخلط التلاتة مع بعض بيطلع **بني غامق معكّر** مش أسود فاحم، وكمان بيبوّش الورقة بحبر كتير ومكلف جداً لما تطبع كتاب كله كلام أسود!',
            'عشان كده أضافوا خرطوشة حبر أسود مستقلة اسمها **`K` (Key / Black)** عشان النصوص السوداء تطلع حادة ورخيصة ونقية — وده أصل اسم **`CMYK`**.'
          ],
          formula: 'C = 1 - R   |   M = 1 - G   |   Y = 1 - B   |   C + M + Y → Black'
        },
        examSpot: {
          tag: 'Midterm 2025 Q12 & Q16',
          items: [
            {
              en: 'Q16: In ____ color systems, primaries are cyan, magenta, and yellow. → Subtractive.',
              ar: 'سؤال مباشر جداً في ميدتيرم 2025.'
            },
            {
              en: 'Q12: Intersection of primary colors in CMYK generates ____? → Black color.',
              ar: 'تقاطع ألوان `RGB` يعطي أبيض، بينما تقاطع ألوان `CMYK` يعطي أسود!'
            }
          ]
        },
        quiz: {
          source: 'Midterm 2025 · Q12',
          question: 'The intersection of primary colors in the CMYK color model will generate the _________:',
          options: ['Green color', 'White color', 'Black color', 'Dark red'],
          correct: 2,
          explanation: 'في النظام الطرحي `CMYK` كل حبر بيمتص جزء من الضوء، فخلط التلات ألوان الأساسية مع بعض بيمتص كل الضوء ويدي **أسود (Black)**!'
        }
      },
      {
        num: 37,
        title: 'رسمة مقارنة تكوين اللون: الجمعي (RGB) مقابل الطرحي (CMY)',
        enTitle: 'Additive (RGB) vs Subtractive (CMY) Diagram',
        explanation: [
          'ده شرح سلايد 37: الرسمة الأيقونية بتاعة **الدواير الثلاث المتداخلة (`Venn Diagram`)** اللي بتلخّص سلايد 35 و 36 في لقطة بصرية مستحيل تتنسي!',
          'في الرسمة `(a)` على الشمال (**Additive RGB**): الخلفية **سوداء**، التلات دواير هما `Red`, `Green`, `Blue`، وتقاطع كل اتنين بيدي `Yellow`, `Cyan`, `Magenta`، والتقاطع التلاتي في النص بيدي **أبيض (`White`)**.',
          'في الرسمة `(b)` على اليمين (**Subtractive CMY**): الخلفية **بيضاء**، التلات دواير هما `Cyan`, `Magenta`, `Yellow`، وتقاطع كل اتنين بيدي `Red`, `Green`, `Blue`، والتقاطع التلاتي في النص بيدي **أسود (`Black`)**!'
        ],
        points: [
          {
            term: '(a) Additive RGB: Black background → Center intersection = White',
            desc: 'في النظام الجمعي نبدأ من الظلام (أسود)، وتقاطع الدوائر الثلاث ينتج أبيض، وتقاطع كل اثنتين ينتج `C, M, Y`.'
          },
          {
            term: '(b) Subtractive CMY: White background → Center intersection = Black',
            desc: 'في النظام الطرحي نبدأ من الورقة البيضاء، وتقاطع الدوائر الثلاث ينتج أسود، وتقاطع كل اثنتين ينتج `R, G, B`.'
          }
        ],
        notebook: {
          title: 'Additive (RGB) vs Subtractive (CMY):',
          lines: [
            { en: 'RGB: Black background; center overlap is White.', ar: 'في RGB الخلفية سوداء والتقاطع المركزي أبيض.' },
            { en: 'CMY: White background; center overlap is Black.', ar: 'في CMY الخلفية بيضاء والتقاطع المركزي أسود.' },
            { en: 'Pairwise overlaps of one model yield the other.', ar: 'تقاطع أي لونين في نظام يعطي ألوان الآخر.' }
          ]
        }
      },
      {
        num: 38,
        title: 'المجسم اللوني ثلاثي الأبعاد (Color Solid)',
        enTitle: '3D Color Solid (RGB Color Cube)',
        explanation: [
          'ده شرح سلايد 38: كلنا عارفين عجلة الألوان المسطحة الـ 2D (`Color Wheel`) اللي بنشوفها في برامج الرسم، لكن لأن نماذج الألوان زي `RGB` ليها **3 أبعاد/محاور** (`R`, `G`, `B`)، بنمثّلها في الفضاء ثلاثي الأبعاد على شكل مجسم اسمه **`Color Solid`**!',
          'أشهر مثال للـ `Color Solid` هو **مكعب ألوان RGB (`RGB Color Cube`)** اللي طول ضلعه `1` (كل محور بيتدرج من `0` إلى `1`).',
          'كل نقطة جوه المكعب ده بتمثّل لون فريد: الزوايا الـ 8 هما الألوان الصافية (الأسود عند `(0,0,0)` والأبيض عند `(1,1,1)`، و 3 ألوان RGB و 3 ألوان CMY)، والقطر الرئيسي اللي واصل بين الأسود والأبيض بيمثّل كل درجات **الرمادي (`Grayscale`)**!'
        ],
        points: [
          {
            term: 'A color solid is the 3D representation of a color model (the 3D analog of a 2D color wheel).',
            desc: 'الـ `Color solid` هو التمثيل ثلاثي الأبعاد لنموذج الألوان (النظير الـ 3D لعجلة الألوان الـ 2D).'
          },
          {
            term: 'RGB Color Cube: axes R, G, B ∈ [0, 1] with Black at (0,0,0) and White at (1,1,1).',
            desc: [
              'زوايا مكعب `RGB` الثمانية:',
              '• الأصل `(0, 0, 0)` = أسود (`Black`)، والزاوية المقابلة `(1, 1, 1)` = أبيض (`White`).',
              '• المحاور الثلاثة: أحمر `(1,0,0)`، أخضر `(0,1,0)`، أزرق `(0,0,1)`.',
              '• باقي الزوايا التلاتة: أصفر `(1,1,0)`، سماوي `(0,1,1)`، أرجواني `(1,0,1)`.'
            ]
          }
        ],
        notebook: {
          title: '3D Color Solid (RGB Color Cube):',
          lines: [
            { en: 'Color solid: 3D analog of a 2D color wheel.', ar: 'المجسم اللوني هو المكافئ ثلاثي الأبعاد لعجلة الألوان.' },
            { en: 'Unit RGB cube runs from Black (0,0,0) to White (1,1,1).', ar: 'مكعب RGB يمتد من الأسود للأبيض.' },
            { en: 'Main diagonal (R = G = B) represents all grays.', ar: 'القطر الرئيسي يمثل جميع درجات اللون الرمادي.' }
          ]
        },
        depth: {
          title: 'خريطة زوايا مكعب الـ RGB وقطر الرمادي',
          paragraphs: [
            'مكعب الألوان ده مش مجرد رسمة حلوة؛ ده بيخلّيك تتخيل المزج بين أي لونين كأنه حركة على خط مستقيم جوه المكعب! مثلاً لو عملت تدرّج خطي من الأحمر `(1,0,0)` للأبيض `(1,1,1)` فكل النقط في النص بتديك درجات الوردي الفاتح.',
            'أما أي نقطة فيها `R = G = B` فتقع على القطر الرئيسي من `(0,0,0)` إلى `(1,1,1)` وبتنتج لون محايد رمادي بدون أي تشبع لوني.'
          ],
          formula: 'Black=(0,0,0)  White=(1,1,1)  Gray=(t,t,t)  |  Opposite pairs sum to (1,1,1)'
        }
      },
      {
        num: 39,
        title: 'تمثيل ألوان RGB داخل الذاكرة (Separate R, G, B Buffers)',
        enTitle: 'RGB Color in Memory',
        explanation: [
          'ده شرح سلايد 39: بعد ما فهمنا نظرية `RGB`، إزاي الكمبيوتر بيخزّن ألوان الشاشة دي فعلياً في ذاكرة كارت الشاشة (**Frame Buffer**)?',
          'مفهومياً (`Conceptually`)، تقدر تتخيل إن الـ `Frame Buffer` متقسّم لـ **3 مخازن ألوان منفصلة (`Separate buffers`)**: مخزن للأحمر (`Red buffer`)، مخزن للأخضر (`Green buffer`)، ومخزن للأزرق (`Blue buffer`).',
          'بالتالي كل بكسل واحد على الشاشة ليه 3 خانات/مكونات في الذاكرة `(R, G, B)` بيتحدد بيهم شدة كل لون أساسي عند البكسل ده، وده اللي بنسميه **نظام الألوان الحقيقية (`True Color / Direct RGB`)**.'
        ],
        points: [
          {
            term: 'Conceptually separate frame buffers for Red, Green, and Blue.',
            desc: 'يمكن تصور الـ `Frame Buffer` كثلاث مصفوفات منفصلة للأحمر والأخضر والأزرق، كل واحدة منها بنفس أبعاد الشاشة.'
          },
          {
            term: 'Each pixel has dedicated R, G, and B memory components.',
            desc: 'كل بكسل يُخزَّن له 3 قيم لونية مستقلة في الذاكرة تحدد لونه النهائي مباشرة (على عكس نظام الـ Indexed Color الذي يخزّن فهرساً فقط).'
          }
        ],
        notebook: {
          title: 'RGB Color Representation in Memory:',
          lines: [
            { en: 'Frame buffer acts as 3 separate R, G, B buffers.', ar: 'تُعامل ذاكرة الإطار كثلاث طبقات منفصلة للألوان.' },
            { en: 'Each pixel stores independent R, G, B color values.', ar: 'كل بكسل يخزّن قيم الأحمر والأخضر والأزرق مستقلة.' }
          ]
        }
      },
      {
        num: 40,
        title: 'مثال عملي: نظام 24-bit True Color و 16 مليون لون!',
        enTitle: '24-Bit RGB System & 16M Colors',
        explanation: [
          'ده شرح سلايد 40: ده **أهم مثال حسابي في الفصل الثاني** وبييجي منه مسائل أرقام كتير في الامتحانات! تخيّل شاشة دقتها **`1280 × 1024`** بكسل، وكل بكسل بيستخدم نظام **`24-bit RGB` (`True Color`)**.',
          'بما إن الـ `24 bits` بتتقسّم بالتساوي على التلات قنوات، يبقى كل قناة (`R`, `G`, `B`) بتاخد **`8 bits` (`1 byte`)** — يعني من `0` إلى `255` درجة لكل لون، والمجموع **`3 bytes` لكل بكسل**.',
          'طب الشاشة دي تقدر تعرض كام لون مختلف؟ `2^24 = 2^4 × 2^20 = 16 × 1,048,576 = 16,777,216` لون — وبنختصرها في الجرافيكس إلى **`16M colors`** (حيث `M = 2^20`). وحجم الـ Frame Buffer الكلي بيساوي `1280 × 1024 × 3 bytes ≈ 3.75 MB`!'
        ],
        points: [
          {
            term: '24 bits per pixel = 3 bytes (1 byte = 8 bits each for R, G, and B).',
            desc: 'كل قناة لون تأخذ `8 bits` (`1 byte` = قيم من `0` إلى `255`)، وبالتالي كل بكسل يستهلك `3 × 8 = 24 bits` (`3 bytes`).'
          },
          {
            term: 'Total possible colors = 2^24 = 16M colors (where M = 2^20 = 1,048,576).',
            desc: [
              'عدد الألوان الممكنة = `2^24 = 16,777,216` لون (تُختصر إلى `16M colors` لأن `2^4 = 16` و `2^20 = 1M`).',
              'حجم ذاكرة الـ Frame Buffer لشاشة `1280 × 1024` بنظام `24-bit` = `1280 × 1024 × 3 bytes = 3,932,160 bytes = 3.75 MB`!'
            ]
          }
        ],
        notebook: {
          title: '24-Bit RGB True Color & Memory Math:',
          lines: [
            { en: '24-bit RGB uses 8 bits (1 byte) per channel.', ar: 'نظام 24 بت يخصص بايتاً واحداً لكل قناة.' },
            { en: 'Total colors = 2^24 = 16M (16,777,216 colors).', ar: 'عدد الألوان الممكنة يساوي 16 مليون لون.' },
            { en: 'Buffer Size = Width × Height × (bpp / 8).', ar: 'حجم الذاكرة يساوي الأبعاد في عدد البايتات للبكسل.' },
            { en: '1280 × 1024 at 24-bit = 3.75 MB.', ar: 'شاشة 1280×1024 بعمق 24 بت تحتاج 3.75 ميجابايت.' }
          ]
        },
        depth: {
          title: 'مقارنة مهمة: True Color (24-bit RGB) مقابل Indexed Color (Lookup Table / CLUT)',
          paragraphs: [
            'في الأجهزة القديمة لما كانت الذاكرة غالية، تخزين `3 bytes` لكل بكسل كان مكلف جداً! فابتكروا نظام **الألوان المفهرسة (`Indexed Color`)**: بدل ما البكسل يخزّن `24 bits` مباشرة، بيخزّن بس **رقم فهرس صغير (`8 bits` = بايت واحد)** يشير لصف في جدول اسمه **جدول البحث اللوني (`Color Lookup Table — CLUT / Palette`)**.',
            'جدول الـ CLUT فيه `256` صف فقط (لأن `2^8 = 256`)، وكل صف متخزن فيه لون `24-bit` كامل! ده بيوفّر تلتين حجم الـ Frame Buffer (بياخد `1 byte` للبكسل بدل `3 bytes`)، لكن عيبه إن الصورة الواحدة متقدرش تعرض أكتر من `256` لون في نفس اللحظة (وده اللي بتستخدمه صور `GIF`)!'
          ],
          formula: 'True Color: 24 bits/px → 2^24 = 16M simultaneous colors   |   Indexed (8-bit CLUT): 2^8 = 256 colors at once'
        },
        examSpot: {
          tag: 'Calculation Favorite',
          items: [
            {
              en: 'In a 24-bit RGB system, total possible colors = 2^24 (16M colors), and 1 byte per R/G/B channel.',
              ar: 'احفظ المعادلة دي لأنها بتيجي في مسائل حساب الـ Frame Buffer وعدد الألوان!'
            }
          ]
        }
      },
      {
        num: 41,
        title: 'الشفافية (Transparency) والعتامة (Opacity) — قناة Alpha (A)',
        enTitle: 'Transparency, Opacity & Alpha Channel',
        explanation: [
          'ده شرح سلايد 41: آخر مفهوم تقني في الفصل الثاني هو **الشفافية (`Transparency`) والعتامة (`Opacity`)**! في عالمنا الحقيقي فيه أجسام مصمتة مش بنشوف وراها (زي الحائط)، وأجسام شفافة تماماً (زي الزجاج النقي)، وأجسام نص شفافة (زي زجاج ملوّن أو ميه أو دخان).',
          'عشان نمثّل الكلام ده في الجرافيكس، بنزود على الـ `RGB` قناة رابعة اسمها **قناة ألفا (`Alpha Channel — A`)** فيبقى النظام **`RGBA`** (قيمتها بين `0.0` و `1.0` — وبالمناسبة لو كل قناة `8 bits` يبقى `RGBA` بياخد `32 bits = 4 bytes` للبكسل!).',
          'وخلي بالك من فخ الامتحان الشهير: قناة **`A` بتقيس العتامة (`Opacity`)** مش الشفافية! يعني `A = 1.0` معناها **معتم تماماً (`Fully Opaque`)**، و `A = 0.0` معناها **شفاف تماماً (`Fully Transparent`)**.'
        ],
        points: [
          {
            term: 'Transparency and opacity are complements of each other.',
            desc: 'الشفافية (`Transparency`) والعتامة (`Opacity`) متمّمتان لبعضهما: `Opacity + Transparency = 1.0` (يعني عتامة 70% = شفافية 30%).'
          },
          {
            term: 'Fully Transparent: A = 0.0 (passes ALL light)',
            desc: 'عندما تكون قيمة `A = 0.0` يكون الكائن **شفافاً تماماً (`Fully transparent`)** — يمرّر كل الضوء ويظهر ما خلفه بالكامل.'
          },
          {
            term: 'Fully Opaque: A = 1.0 (passes NO light)',
            desc: 'عندما تكون قيمة `A = 1.0` يكون الكائن **معتمًا تماماً (`Fully opaque`)** — لا يمرّر أي ضوء ويحجب ما خلفه بالكامل.'
          },
          {
            term: 'Translucent / Semi-Transparent: 0.0 < A < 1.0',
            desc: 'أي قيمة بين `0.0` و `1.0` تعطي شفافية جزئية تمزج لون الكائن الأمامي مع لون الخلفية (`Alpha Blending`).'
          }
        ],
        notebook: {
          title: 'Transparency, Opacity & Alpha (RGBA):',
          lines: [
            { en: 'Opacity and transparency are complements (O = 1 - T).', ar: 'العتامة والشفافية متمّمان ومجموعهما يساوي واحداً.' },
            { isGroup: true, en: '3 Alpha (A) Transparency States:', ar: 'حالات قناة الشفافية الثلاثة:' },
            { en: 'A = 0.0: Fully Transparent (passes all light).', ar: 'القيمة A=0 تعني شفافاً تماماً يمرر كل الضوء.' },
            { en: 'A = 1.0: Fully Opaque (blocks all light).', ar: 'القيمة A=1 تعني معتماً تماماً يحجب الضوء.' },
            { en: '0 < A < 1: partial transparency (alpha blending).', ar: 'القيم بين الصفر والواحد تعطي شفافية جزئية.' }
          ]
        },
        depth: {
          title: 'معادلة دمج الشفافية (Alpha Blending / Porter-Duff Over Equation)',
          paragraphs: [
            'إزاي كارت الشاشة بيحسب لون البكسل النهائي لما نرسم طبقة شبه شفافة (`Source`) بلون `C_src` وعتامة `A` فوق خلفية موجودة (`Destination`) بلون `C_dst`؟',
            'بيستخدم معادلة مزج خطي بسيطة جداً: يأخذ نسبة `A` من لون الطبقة الأمامية، ونسبة `(1 - A)` من لون الخلفية! جرب تعوض بنفسك: لو `A = 1` يطلع `C_src` بس (معتم)، ولو `A = 0` يطلع `C_dst` بس (شفاف تماماً)!'
          ],
          formula: 'C_out = A · C_src + (1 - A) · C_dst   (where 0.0 ≤ A ≤ 1.0)'
        },
        examSpot: {
          tag: 'Sign/Value Trap',
          items: [
            {
              en: 'A = 0.0 is fully transparent; A = 1.0 is fully opaque.',
              ar: 'انتبه متعكسهمش: `A = 1.0` معناه عتامة كاملة (Opaque) مش شفافية!'
            }
          ]
        }
      },
      {
        num: 42,
        title: 'نهاية الفصل الثاني — أسئلة؟',
        enTitle: 'Questions?',
        explanation: [
          'ده شرح سلايد 42: مبروك! كده خلصت **الفصل الثاني (Basic Concepts)** بالكامل بكل تفاصيلة ومفاهيمه وأسئلة الميدتيرم اللي جت عليه.',
          'قبل ما تنقل للفصل الثالث، راجع في دماغك الـ 5 كنوز بتوع الفصل ده: (1) المجموعات السبعة للدوال وخصوصاً `Control` و `What vs How`، (2) المضلعات والتثليث `Simple, Flat, Convex`، (3) `Stroke` مقابل `Raster` و `Bit-block transfer`، (4) `RGB` الجمعي للشاشات مقابل `CMYK` الطرحي للطباعة، (5) حساب `2^24 = 16M` وقيم `Alpha`.',
          'افتح تبويب **«كشكول الملخص»** فوق وجرّب زر **«مراجعة سريعة»** عشان تختبر نفسك في الشابتر كله في أقل من 3 دقايق!'
        ],
        points: [
          {
            term: 'End of Chapter 2 — Exam Checklist',
            desc: [
              'تأكد إنك متمكن 100% من النقاط الخمس الذهبية قبل ما تدخل على الفصل الثالث:',
              '1) المجموعات الـ 7 للدوال (`Primitive, Attribute, Viewing, Transformation, Input, Control, Query`).',
              '2) قاعدة `Primitives = WHAT` و `Attributes = HOW`، وطرق عرض المضلع التلاتة، والوضع الافتراضي للمثلث (`Filled`).',
              '3) لماذا المثلث (`Simple, Flat, Convex`) وقانون التثليث (`N - 2` مثلث).',
              '4) `Stroke Text` (متجهي ناعم) مقابل `Raster Text` (`Bit-block transfer` ويبكسل بالـ `Pixel replication`).',
              '5) الطيف المرئي (`350–780 nm`)، `RGB` (جمعي → أبيض → شاشات)، `CMYK` (طرحي → أسود → طباعة)، `24-bit = 16M colors`، و `Alpha` (`0.0` شفاف، `1.0` معتم).'
            ]
          }
        ],
        notebook: {
          title: 'Chapter 2 Final Exam Quick-Check:',
          lines: [
            { en: '7 groups: Primitive (WHAT), Attribute (HOW) & Control.', ar: 'المجموعات السبع: أبرزها البدائيات والخصائص والتحكم.' },
            { en: 'Triangles: Simple, Flat, Convex; default mode is Filled.', ar: 'المثلثات بسيطة ومسطحة ومحدبة والوضع الافتراضي التعبئة.' },
            { en: 'Stroke scales smoothly; Raster uses BitBlt but pixelates.', ar: 'النص المتجهي ناعم والنقطي سريع لكنه يبكسل بالتكبير.' },
            { en: 'RGB = displays (White); CMYK = printing (Black); A=1 Opaque.', ar: 'RGB للشاشات وCMYK للطباعة وA=1 تعني معتماً.' }
          ]
        }
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
