/* Lecture 1: Introduction to Computer Graphics — Complete 58-Slide Interactive Dataset */
(function (root) {
  'use strict';

  root.CG_SLIDE_LESSONS = root.CG_SLIDE_LESSONS || {};

  root.CG_SLIDE_LESSONS['1'] = {
  "id": "1",
  "courseId": "computer-graphics",
  "badgeCode": "CS222 · LEC 01",
  "kicker": "المحاضرة الأولى · الرسم بالحاسوب (CS222)",
  "title": "مقدمة في الرسم بالحاسوب ونظم التصوير",
  "subtitle": "شرح كل سلايد بالعامية مع المصطلحات الإنجليزي، وتفصيل كل سطر في السلايد، وملخص كشكول بالإنجليزي مرتّب تحت بعضه، ومواضع أسئلة الامتحان.",
  "sourceFile": "CG_01_intro_2024_2025.pdf",
  "pdfPath": "materials/cg/CG_01_Intro_2024_2025.pdf",
  "slideBasePath": "materials/slides/cg-lec1",
  "sections": [
    {
      "id": "intro",
      "title": "المقدمة وخريطة المنهج",
      "from": 1,
      "to": 4
    },
    {
      "id": "apps",
      "title": "تطبيقات الرسوميات الأربعة",
      "from": 5,
      "to": 25
    },
    {
      "id": "system",
      "title": "معمارية نظام الرسوميات والبكسلات",
      "from": 26,
      "to": 37
    },
    {
      "id": "images",
      "title": "تكوين الصورة والضوء والطيف",
      "from": 38,
      "to": 44
    },
    {
      "id": "imaging",
      "title": "الكاميرا المثقوبة والعين البشرية",
      "from": 45,
      "to": 54
    },
    {
      "id": "api",
      "title": "واجهة المبرمج والـ 3D API",
      "from": 55,
      "to": 58
    }
  ],
  "slides": [
    {
      "num": 1,
      "title": "غلاف المحاضرة الأولى — مقدمة الرسم بالحاسوب",
      "enTitle": "Computer Graphics — Lecture 1",
      "explanation": [
        "ده شرح سلايد 1: دي صفحة البداية بتاعة المحاضرة الأولى في مادة Computer Graphics (CS222).",
        "المحاضرة دي بتأسّسك وتفهمك الصورة الكبيرة للمادة كلها: يعني إيه Computer Graphics، بنستخدمه في إيه في حياتنا، وإزاي الجهاز بيحوّل أوامر الكود لصور على الشاشة عن طريق الـ CPU والـ GPU والـ Frame Buffer.",
        "وكمان بتمهّد للجزء الفيزيائي والهندسي اللي هنشتغل عليه طول الترم: الضوء والطيف المرئي، معادلات الكاميرا المثقوبة (Pinhole Camera)، العين البشرية، وواجهة المبرمج (3D API)."
      ],
      "points": [
        {
          "term": "Computer Graphics — Lecture 1",
          "desc": [
            "البداية التأسيسية للمادة؛ معظم مفاهيمها الأساسية بتتكرر في الـ Midterm بشكل مباشر.",
            "بتركّز على 6 محاور مترابطة: التعريف، التطبيقات الأربعة، هاردوير نظام الرسوميات وحسابات الـ Bit Depth، تكوين الصورة والضوء، الكاميرا المثقوبة والعين، والـ 3D API."
          ]
        }
      ]
    },
    {
      "num": 2,
      "title": "خريطة المنهج بالكامل (Course Outlines)",
      "enTitle": "Course Outlines",
      "explanation": [
        "ده شرح سلايد 2: الدكتور بيورينا هنا خطة الترم كله، وهتلاقي المواضيع ماشية بترتيب منطقي جداً بيبني على بعضه خطوة بخطوة.",
        "بنبدأ من المفاهيم العامة والهاردوير والألوان، وبعدين نتعلّم نرسم الأشكال الأساسية (خطوط ودواير)، وبعدين نحرّكها ونلفّها بالـ Matrices في الـ 2D والـ 3D، وأخيراً نقص اللي برّه الشاشة ونحوّل الأشكال لـ Pixels."
      ],
      "points": [
        {
          "term": "1. Introduction to Computer Graphics",
          "desc": "السطر الأول: مقدمة المجال، تطبيقاته الأربعة، مكونات الـ Graphics System، الضوء، والكاميرا المثقوبة والعين البشرية."
        },
        {
          "term": "2. Basic Concepts of Computer Graphics",
          "desc": "السطر الثاني: المفاهيم الأساسية زي مجموعات دوال الرسوميات (Graphics Functions) والبدائيات ونماذج الألوان زي RGB و CMYK."
        },
        {
          "term": "3. Output Primitives",
          "desc": "السطر الثالث: خوارزميات رسم النقطة والخط المستقيم (DDA و Bresenham) والدائرة والـ Ellipse على شبكة Pixels."
        },
        {
          "term": "4. 2D Transformations",
          "desc": "السطر الرابع: تحريك (Translation) وتدوير (Rotation) وتكبير/تصغير (Scaling) وعكس الأشكال في الـ 2D باستخدام الـ Matrices."
        },
        {
          "term": "5. 3D Transformations",
          "desc": "السطر الخامس: نفس التحويلات الهندسية بس في الفضاء ثلاثي الأبعاد `(x, y, z)` باستخدام مصفوفات `4 × 4`."
        },
        {
          "term": "6. Clipping & Rasterization",
          "desc": "السطر السادس: قص الأجزاء اللي خارجة برّه نافذة العرض (Clipping) وتحويل الأشكال الهندسية لبكسلات ملوّنة على الشاشة (Rasterization)."
        }
      ],
      "notebook": {
        "title": "CS222 Course Outlines",
        "lines": [
          {
            "en": "Intro, Basic Concepts, and Output Primitives.",
            "ar": "مقدمة ومفاهيم أساسية ورسم الأشكال الأولية."
          },
          {
            "en": "2D/3D Transformations, Clipping, and Rasterization.",
            "ar": "تحويلات 2D/3D والقص والتحويل لبكسلات."
          }
        ]
      },
      "depth": {
        "title": "إزاي الـ 6 مواضيع دول بيمثلوا الـ Graphics Pipeline؟",
        "paragraphs": [
          "ترتيب المنهج ده مش عشوائي خالص — ده نفس المسار الفعلي اللي بيمر بيه أي مشهد جوه كارت الشاشة! بتبدأ بتعريف البدائيات (Primitives) وخصائصها وألوانها، ثم تطبق عليها التحويلات الهندسية (2D/3D Transformations) عشان تحط كل جسم في مكانه الصحيح.",
          "بعد كده الكارت بيعمل Clipping عشان يرمي الأجزاء اللي برّه مجال رؤية الكاميرا، وأخيراً بيعمل Rasterization عشان يحوّل الأشكال المتبقية لبكسلات جاهزة للعرض."
        ]
      }
    },
    {
      "num": 3,
      "title": "يعني إيه Computer Graphics وتاريخه",
      "enTitle": "Definition & History of Computer Graphics",
      "explanation": [
        "ده شرح سلايد 3: هنا السلايد بتجاوب على أول سؤال بديهي في المادة: يعني إيه أصلاً Computer Graphics؟ الفكرة ببساطة إنك بتستخدم الكمبيوتر لتوليد وإنتاج صور ورسومات من الصفر.",
        "وكمان بتوريك النقلة التاريخية الضخمة اللي حصلت في المجال: بدأ متواضع جداً من حوالي 50 سنة بمجرد شوية خطوط بسيطة على شاشة CRT قديمة، ووصل النهاردة لمرحلة الـ Photorealism اللي متقدرش تفرق فيها بين الصورة المرسومة بالكمبيوتر والصورة الفوتوغرافية الحقيقية."
      ],
      "points": [
        {
          "term": "Computer graphics is concerned with all aspects of producing pictures or images using a computer.",
          "desc": "السطر الأول: ده التعريف الرسمي للمادة — أي جانب ليه علاقة بإنتاج وتوليد الصور والرسومات باستخدام الكمبيوتر (هاردوير، سوفتوير، خوارزميات، وإضاءة)."
        },
        {
          "term": "The field began humbly 50 years ago, with the display of a few lines on a cathode ray tube (CRT).",
          "desc": "السطر الثاني: البداية كانت متواضعة جداً من حوالي 50 سنة، مجرد كام خط بسيط بيظهروا على شاشة قديمة اسمها `CRT` (Cathode Ray Tube)."
        },
        {
          "term": "Currently, we can generate images by computer that are indistinguishable from photographs of real objects.",
          "desc": "السطر الثالث: دلوقتي التطور وصلنا لمرحلة الـ Photorealism — بنقدر نطلع صور بالكمبيوتر شكلها حقيقي 100% ومحدش يفرقها عن الصور الفوتوغرافية المتصورة بكاميرا."
        }
      ],
      "notebook": {
        "title": "What is Computer Graphics?",
        "lines": [
          {
            "en": "Producing pictures/images using a computer.",
            "ar": "إنتاج وتوليد الصور باستخدام الكمبيوتر."
          },
          {
            "en": "Started ~50 years ago with lines on CRT.",
            "ar": "بدأ من 50 سنة بخطوط بسيطة على شاشة CRT."
          },
          {
            "en": "Now generates photorealistic images.",
            "ar": "دلوقتي بيطلع صور واقعية كأنها حقيقية."
          }
        ]
      },
      "depth": {
        "title": "الفرق بين Computer Graphics و Image Processing و Computer Vision",
        "paragraphs": [
          "عشان متتلخبطش في الامتحان ولا في شغلك: الـ Computer Graphics بيمشي في اتجاه `(Model / Data → Image)`، يعني بيبقى معاك أرقام ومعادلات وموديلات هندسية وبتطلع منهم صورة.",
          "أما الـ Image Processing فبيمشي في اتجاه `(Image → Enhanced Image)`، يعني بتبدأ بصورة موجودة فعلاً وتعملها فلترة أو تحسين ألوان أو إزالة ضوضاء.",
          "والـ Computer Vision عكس الجرافيكس تماماً `(Image → Understanding / Data)`، يعني بيدخل صورة للكمبيوتر عشان يفهم اللي جواها (زي التعرف على الوجوه أو قراءة لوحة عربية)."
        ]
      },
      "examSpot": {
        "tag": "Definition & History",
        "items": [
          {
            "en": "Computer Graphics = producing pictures or images using a computer.",
            "ar": "احفظ نص التعريف كويس عشان بيجي في الـ MCQ والـ Complete."
          },
          {
            "en": "First display technology mentioned: Cathode Ray Tube (CRT).",
            "ar": "خلي بالك إن أول شاشة بدأ عليها المجال في السلايد هي الـ CRT."
          }
        ]
      }
    },
    {
      "num": 4,
      "title": "أهم 4 مجالات لتطبيقات الرسم بالحاسوب",
      "enTitle": "Applications of Computer Graphics",
      "explanation": [
        "ده شرح سلايد 4: السلايد دي بتقولك إن استخدامات الـ Computer Graphics في حياتنا كتيرة جداً وموجودة في كل حتة، بس عشان ندرسها بشكل مرتّب بنقسّمها لـ 4 مجالات رئيسية كبيرة.",
        "خلي بالك إن السلايدات الجاية كلها (من سلايد 5 لحد سلايد 25) هتمسك الأربعة مجالات دول واحد واحد وتشبعهم شرح وأمثلة وصور."
      ],
      "points": [
        {
          "term": "1. Display of Information",
          "desc": "السطر الأول: عرض المعلومات والبيانات الضخمة بشكل بصري مفهوم زي الرسوم البيانية والخرائط والـ Scientific Visualization."
        },
        {
          "term": "2. Design",
          "desc": "السطر الثاني: التصميم الهندسي والمعماري وتصميم القطع الميكانيكية والدوائر الإلكترونية ببرامج الـ CAD."
        },
        {
          "term": "3. Simulation and Animation",
          "desc": "السطر الثالث: المحاكاة التفاعلية في الزمن الحقيقي زي محاكي الطيران والسيارات، وكمان الألعاب وأفلام الأنيميشن."
        },
        {
          "term": "4. User Interfaces",
          "desc": "السطر الرابع: واجهات المستخدم الرسومية (GUI) اللي بنتعامل بيها يومياً في أنظمة التشغيل والمتصفحات والتطبيقات."
        }
      ],
      "notebook": {
        "title": "4 Applications of Computer Graphics",
        "lines": [
          {
            "isGroup": true,
            "en": "4 Main Applications:",
            "ar": "التطبيقات الأربعة الرئيسية:"
          },
          {
            "en": "1. Display of Information (charts, scientific data).",
            "ar": "1. عرض المعلومات والبيانات الضخمة بصرياً."
          },
          {
            "en": "2. Design (CAD in engineering & architecture).",
            "ar": "2. التصميم الهندسي والمعماري ببرامج CAD."
          },
          {
            "en": "3. Simulation & Animation (simulators, games, films).",
            "ar": "3. المحاكاة التفاعلية والألعاب وأفلام التحريك."
          },
          {
            "en": "4. User Interfaces (windows, icons, menus).",
            "ar": "4. واجهات المستخدم الرسومية (GUI)."
          }
        ]
      },
      "depth": {
        "title": "ليه التقسيمة الرباعية دي شاملة ومنطقية؟",
        "paragraphs": [
          "لو فكرت في أي استخدام للرسوميات على الكمبيوتر هتلاقيه لازم يقع في واحدة من الأربع خانات دول: يا إما بتفهم بيانات موجودة فعلاً (`Display of Information`)، يا إما بتصمّم منتج جديد (`Design`)، يا إما بتحاكي واقع متحرك أو قصة (`Simulation & Animation`)، يا إما بتتفاعل مع الجهاز نفسه (`User Interfaces`)."
        ]
      },
      "examSpot": {
        "tag": "High Yield · List / MCQ",
        "items": [
          {
            "en": "Q: What are the four major areas of computer graphics applications?",
            "ar": "سؤال نظري أو MCQ مشهور جداً — لازم تكون حافظ الـ 4 عناوين بالإنجليزي."
          },
          {
            "en": "Display of Information | Design | Simulation & Animation | User Interfaces",
            "ar": "أحياناً بيجيبلك 3 منهم ويحط اختيار رابع غلط ويسألك مين اللي مش تبعهم."
          }
        ]
      }
    },
    {
      "num": 5,
      "title": "فاصل: التطبيق الأول — عرض المعلومات",
      "enTitle": "1- Display of Information",
      "explanation": [
        "ده شرح سلايد 5: دي سلايد عنوان بتفتح بيها أول مجال من المجالات الأربعة وهو الـ Display of Information.",
        "الفكرة الجوهرية في القسم ده إن عين الإنسان ومخه أسرع بمراحل في اكتشاف الأنماط والاختلافات من صورة ملونة مقارنة بقراءة آلاف الأرقام المكتوبة في جداول نصية."
      ],
      "points": [
        {
          "term": "1- Display of Information",
          "desc": "بداية الكلام عن استخدام الرسوميات في عرض وتفسير البيانات العلمية والطبية والإحصائية الضخمة بصرياً."
        }
      ]
    },
    {
      "num": 6,
      "title": "التصوير العلمي (Scientific Visualization)",
      "enTitle": "Scientific Visualization",
      "explanation": [
        "ده شرح سلايد 6: السلايد دي بتشرحلك يعني إيه Scientific Visualization وليه هو ثورة في البحث العلمي.",
        "لما الباحثين يشغّلوا نماذج رياضية وتجارب، بيطلع عندهم ملايين الأرقام المستحيل تتقرأ بالعين في جدول! فبنستخدم أدوات رسومية تحوّل البيانات دي لأشكال هندسية وألوان على الشاشة عشان العلماء يقدروا يفسّروها ويكتشفوا علاقات وأنماط جديدة."
      ],
      "points": [
        {
          "term": "The field of scientific visualization provides graphical tools that help researchers to interpret the vast quantity of data that they generate.",
          "desc": "السطر الأول: الـ Scientific Visualization بيدي الباحثين أدوات رسومية تساعدهم يفسّروا (`Interpret`) الكميات الضخمة من البيانات اللي بيولّدوها."
        },
        {
          "term": "In fields such as fluid flow, molecular biology, and mathematics, images generated by conversion of data to geometric entities that can be displayed have yielded new insights into complex processes.",
          "desc": "السطر الثاني: في مجالات زي تدفق الموائع (`Fluid flow`) والبيولوجيا الجزيئية (`Molecular biology`) والرياضيات (`Mathematics`)، تحويل البيانات لـ `Geometric Entities` (أشكال هندسية قابلة للعرض) فتح للعلماء رؤى واكتشافات جديدة في عمليات معقدة."
        },
        {
          "term": "The system used a mathematical model to generate the data.",
          "desc": "السطر الثالث: أساس البيانات دي بيكون `Mathematical Model` (نموذج رياضي) هو اللي بيولّد الأرقام الأول قبل ما نحولها لرسوم."
        }
      ],
      "notebook": {
        "title": "Scientific Visualization",
        "lines": [
          {
            "en": "Graphical tools to interpret vast scientific data.",
            "ar": "أدوات رسومية لتفسير البيانات العلمية الضخمة."
          },
          {
            "en": "Converts math-model data into geometric shapes.",
            "ar": "تحوّل بيانات النموذج الرياضي لأشكال هندسية."
          },
          {
            "en": "Used in fluid flow, molecular biology, and math.",
            "ar": "تُستخدم في الموائع والبيولوجيا الجزيئية والرياضيات."
          }
        ]
      },
      "depth": {
        "title": "تخيل الموضوع بمثال بسيط من الواقع",
        "paragraphs": [
          "تخيل مهندس طيران بيدرس حركة الهواء حوالين جناح طائرة (Fluid flow). الكمبيوتر بيحسب الضغط والسرعة ودرجة الحرارة عند 5 مليون نقطة باستخدام معادلات رياضية (`Mathematical Model`).",
          "بدل ما المهندس يبص على جدول فيه 5 مليون رقم، برنامج الـ Scientific Visualization بيلوّن المناطق اللي فيها ضغط عالي بالأحمر والضغط القليل بالأزرق — في ثانية واحدة المهندس بيكتشف الدوامات الهوائية ويعرف يعدّل شكل الجناح فين!"
        ]
      },
      "examSpot": {
        "tag": "Mid 2025 AI · Q17",
        "items": [
          {
            "en": "Mid 2025 AI (Q17): What role does computer graphics play in data visualization?",
            "ar": "الإجابة الصح في الامتحان كانت: Representing data in visual formats (تمثيل البيانات في صيغ مرئية)."
          },
          {
            "en": "Key pipeline: Mathematical model → Data → Geometric entities → Image",
            "ar": "خد بالك من الأمثلة الثلاثة المذكورة في السلايد: Fluid flow و Molecular biology و Mathematics."
          }
        ]
      },
      "quiz": {
        "source": "Mid 2025 AI · Q17",
        "question": "What role does computer graphics play in data visualization?",
        "options": [
          "Creating physical prototypes",
          "Representing data in visual formats",
          "Simulating market trends",
          "Designing mobile applications"
        ],
        "correct": 1,
        "explanation": "الهدف الأساسي في الـ Data / Scientific Visualization هو تحويل البيانات لصيغ مرئية (Visual formats) عشان الباحث يقدر يفسرها بسهولة."
      }
    },
    {
      "num": 7,
      "title": "مثال بصري على الـ Scientific Visualization",
      "enTitle": "Scientific Visualization Example",
      "explanation": [
        "ده شرح سلايد 7: دي صورة توضيحية بتطبّق الكلام اللي فات في سلايد 6 على أرض الواقع.",
        "بتوريك إزاي البيانات العلمية غير المرئية (زي درجات الحرارة أو الكثافة أو حركة الغازات) لما بنربط كل قيمة رقمية بلون محدد (Color Mapping) وشكل هندسي، بتتحول لصورة ناطقة بتفهم منها الفروقات والأنماط فوراً."
      ],
      "points": [
        {
          "term": "Scientific Visualization (Visual Figure)",
          "desc": "صورة بتوضح استخدام الألوان التمثيلية (`Color Mapping` / `False Color`) والتمثيل الهندسي لقراءة البيانات العلمية الصعبة."
        }
      ],
      "depth": {
        "title": "يعني إيه False Color وليه بنستخدمه؟",
        "paragraphs": [
          "الضغط الجوي أو سرعة الرياح أو تركيز الأكسجين في مجرّة بعيدة حاجات ملهاش لون حقيقي في الطبيعة. ففي الـ Scientific Visualization بنختار تدريج لوني متفق عليه (Colormap) ونربط بيه الأرقام.",
          "النتيجة إن المخ البشري بيستغل قدرته الخارقة في تمييز الألوان والأشكال عشان «يشوف» معادلات رياضية مكنتش تتشاف قبل كده."
        ]
      }
    },
    {
      "num": 8,
      "title": "فاصل: التطبيق الثاني — التصميم (Design)",
      "enTitle": "2- Design",
      "explanation": [
        "ده شرح سلايد 8: دي سلايد عنوان بتبدأ بيها المجال التاني من تطبيقات الـ Computer Graphics وهو مجال الـ Design.",
        "في السلايدات الجاية (9 لـ 12) هنتعرف على طبيعة عملية التصميم الهندسي، ليه هي عملية تكرارية، الفرق بين مشاكل التصميم المختلفة، وبرامج الـ CAD."
      ],
      "points": [
        {
          "term": "2- Design",
          "desc": "بداية الكلام عن عملية التصميم الهندسي والمعماري وتطبيقات التصميم بمساعدة الحاسوب (`CAD`)."
        }
      ]
    },
    {
      "num": 9,
      "title": "يعني إيه عملية التصميم (Design) وليه هي تكرارية؟",
      "enTitle": "Design as an Iterative Process",
      "explanation": [
        "ده شرح سلايد 9: هنا الدكتور بيشرحلك طبيعة الشغل الهندسي في التصميم. المهندس أو المعماري بيبدأ بشوية شروط ومواصفات (`Specifications`) ويحاول يطلع حل عملي ومناسب للتكلفة (`Cost-effective`).",
        "أهم فكرتين في السلايد دي: إن التصميم مش خطوة واحدة وخلصنا، لأ ده عملية تكرارية (`Iterative Process`)، وإن نادر جداً في الواقع يكون في حل واحد بس مثالي (`Unique optimal solution`)."
      ],
      "points": [
        {
          "term": "Professions such as engineering and architecture are concerned with design.",
          "desc": "السطر الأول: مهن زي الهندسة (`Engineering`) والعمارة (`Architecture`) شغلها الأساسي هو الـ Design."
        },
        {
          "term": "Starting with a set of specifications, engineers and architects seek a cost-effective solution that satisfies the specifications.",
          "desc": "السطر الثاني: المهندس بيبدأ بمجموعة مواصفات (`Specifications`) وبيدوّر على حل عملي وموفر في التكلفة (`Cost-effective`) يحقق المواصفات دي."
        },
        {
          "term": "Design is an iterative process.",
          "desc": "السطر الثالث: التصميم عملية تكرارية — يعني بتصمم، تختبر، تعدّل، وتعيد لحد ما توصل لأحسن نتيجة."
        },
        {
          "term": "Rarely in the real world is a problem specified such that there is a unique optimal solution.",
          "desc": "السطر الرابع: نادر جداً في الواقع إنك تلاقي مشكلة تصميم ليها حل واحد بس مثالي (`Unique optimal solution`)."
        }
      ],
      "notebook": {
        "title": "Nature of Engineering Design",
        "lines": [
          {
            "en": "Core to engineering and architecture professions.",
            "ar": "عملية أساسية في مجالي الهندسة والعمارة."
          },
          {
            "en": "Starts with specs to find cost-effective solutions.",
            "ar": "تبدأ بمواصفات للوصول لحل عملي واقتصادي."
          },
          {
            "en": "Design is always an iterative process.",
            "ar": "التصميم عملية تكرارية بالتجربة والتعديل."
          },
          {
            "en": "Real problems rarely have one optimal solution.",
            "ar": "نادراً ما يوجد حل واحد مثالي بالواقع."
          }
        ]
      },
      "depth": {
        "title": "ليه التصميم دايماً Iterative؟",
        "paragraphs": [
          "لأنك عمرك ما بتجيبها مثالية 100% من أول محاولة! لما تصمم عربية أو كوبري أو مبنى، بتعمل نموذج مبدئي على الكمبيوتر وتختبره، تلاقي مثلاً إن الوزن زاد أو مقاومة الهواء عالية أو التكلفة عدّت الميزانية.",
          "فترجع تعدّل التصميم وتختبره تاني وتالت لحد ما توصل لأفضل توازن — وعشان كده برامج الرسوميات التفاعلية بقت لا غنى عنها للمهندسين."
        ]
      },
      "examSpot": {
        "tag": "True / False Trap",
        "items": [
          {
            "en": "Statement trap: \"Real-world design problems usually have a unique optimal solution.\" → FALSE",
            "ar": "انتبه لكلمة Rarely في السلايد — نادر جداً يكون في حل وحيد مثالي."
          },
          {
            "en": "Key keyword: Design is an ITERATIVE process.",
            "ar": "كلمة Iterative من الكلمات المفتاحية اللي بتيجي في الـ Complete والـ MCQ."
          }
        ]
      }
    },
    {
      "num": 10,
      "title": "مشاكل التصميم: Overdetermined ضد Underdetermined",
      "enTitle": "Overdetermined vs Underdetermined Problems",
      "explanation": [
        "ده شرح سلايد 10: دي واحدة من أهم سلايدات المحاضرة في الامتحانات! بتقسّم مشاكل التصميم لنوعين عكس بعض تماماً حسب عدد القيود والشروط.",
        "يا إما الشروط كتيرة ومتعارضة فمفيش ولا حل يرضيها كلها (`Overdetermined`)، يا إما الشروط مرنة ففي أكتر من حل ينفع (`Underdetermined`) — وفي الحالتين المصمم بيشتغل بدورة تكرارية."
      ],
      "points": [
        {
          "term": "Design problems are either overdetermined, such that they possess no solution that satisfies all the criteria,",
          "desc": "الجزء الأول: مشكلة `Overdetermined` يعني قيودها زيادة عن اللزوم ← مفيش ولا حل واحد يحقق كل الشروط مع بعض (`NO solution satisfies all criteria`)."
        },
        {
          "term": "or underdetermined, such that they have multiple solutions that satisfy the design criteria.",
          "desc": "الجزء الثاني: مشكلة `Underdetermined` يعني قيودها أقل ومرنة ← في كذا حل مختلفين كلهم بيحققوا الشروط المطلوبة (`MULTIPLE solutions`)."
        },
        {
          "term": "The designer works in an iterative manner. He/She generates a possible design, tests it, and then uses the results as the basis for exploring other solutions.",
          "desc": "السطر الأخير: خطوات الشغل التكراري للمصمم: (1) يعمل تصميم مبدئي (`Generates`) → (2) يختبره (`Tests it`) → (3) يستخدم النتيجة كأساس لاستكشاف حلول أحسن (`Explores other solutions`)."
        }
      ],
      "notebook": {
        "title": "Design Problems & Iterative Loop",
        "lines": [
          {
            "isGroup": true,
            "en": "2 Types of Design Problems:",
            "ar": "نوعا مسائل التصميم الهندسي:"
          },
          {
            "en": "Overdetermined: no solution satisfies all criteria.",
            "ar": "Overdetermined: لا يوجد حل يحقق كل الشروط."
          },
          {
            "en": "Underdetermined: multiple solutions fit all criteria.",
            "ar": "Underdetermined: توجد عدة حلول تحقق الشروط."
          },
          {
            "endGroup": true,
            "en": "Loop: generate a design, test it, explore others.",
            "ar": "الحلقة التكرارية: اقترح تصميماً واختبره وعدّله."
          }
        ]
      },
      "depth": {
        "title": "مثال بالعامية يثبّت الفرق في دماغك للأبد",
        "paragraphs": [
          "تخيل واحد بيقولك: «صمّمي موبايل بطاريته تقعد أسبوع، وزنه 50 جرام بس، شاشته 7 بوصة، وسعره 2000 جنيه!» — الشروط دي بتخبط في بعض ومستحيل تتحقق كلها مع بعض، فدي اسمها `Overdetermined`.",
          "أما لو قالك: «صمّمي أوضة نوم مساحتها 16 متر وفيها سرير ودولاب» — هنا تقدر تعمل 10 تصميمات مختلفة كلهم ينفعوا، فدي اسمها `Underdetermined`، والمصمم بيجرب كذا تصميم بالـ CAD لحد ما يختار الأفضل."
        ]
      },
      "examSpot": {
        "tag": "Very High Yield · MCQ",
        "items": [
          {
            "en": "Overdetermined = NO solution satisfies all criteria.",
            "ar": "اربط Over (زيادة قيود) بـ NO solution."
          },
          {
            "en": "Underdetermined = MULTIPLE solutions satisfy criteria.",
            "ar": "اربط Under (قيود أقل) بـ MULTIPLE solutions."
          }
        ]
      },
      "quiz": {
        "source": "Lecture 1 · Slide 10",
        "question": "A design problem that possesses NO solution satisfying all criteria is called:",
        "options": [
          "Underdetermined",
          "Overdetermined",
          "Optimal",
          "Iterative"
        ],
        "correct": 1,
        "explanation": "لما القيود تبقى زيادة ومفيش حل واحد يحقق كل الشروط مع بعض بنسميها Overdetermined، أما لو في أكتر من حل ينفع فبنسميها Underdetermined."
      }
    },
    {
      "num": 11,
      "title": "التصميم بمساعدة الحاسوب (CAD) ومجالاته الثلاثة",
      "enTitle": "Computer-Aided Design (CAD)",
      "explanation": [
        "ده شرح سلايد 11: بعد ما فهمنا إن التصميم عملية تكرارية محتاجة تجربة وتعديل، السلايد دي بتعرفك الأدوات التفاعلية اللي بتنفذ ده وهي برامج الـ `CAD` (Computer-Aided Design).",
        "وبتحددلك أشهر 3 مجالات منتشرة فيها أدوات الـ CAD النهاردة بشكل أساسي ومستحيل الشغل فيها من غيرها."
      ],
      "points": [
        {
          "term": "Today, the use of interactive graphical tools in computer-aided design (CAD) pervades fields such as:",
          "desc": "مقدمة السلايد: الأدوات الرسومية التفاعلية في برامج الـ `CAD` منتشرة جداً النهاردة في التلات مجالات دول:"
        },
        {
          "term": "1. Architecture",
          "desc": "المجال الأول: الهندسة المعمارية (تصميم المباني والمنشآت والمساقط والمناظير ثلاثية الأبعاد)."
        },
        {
          "term": "2. The design of mechanical parts",
          "desc": "المجال الثاني: تصميم القطع والأجزاء الميكانيكية (زي تروس ومواتير العربيات وهياكل الطيارات)."
        },
        {
          "term": "3. Very-large-scale integrated (VLSI) circuits",
          "desc": "المجال الثالث: تصميم الدوائر الإلكترونية المتكاملة فائقة الكثافة (شرائح المعالجات والـ Chips)."
        }
      ],
      "notebook": {
        "title": "CAD & Its 3 Major Fields",
        "lines": [
          {
            "en": "CAD: interactive graphical tools for design.",
            "ar": "CAD: أدوات رسومية تفاعلية للتصميم بالحاسوب."
          },
          {
            "isGroup": true,
            "en": "3 Major CAD Fields:",
            "ar": "مجالات التصميم الرئيسية الثلاثة:"
          },
          {
            "en": "1. Architecture (buildings and structural plans).",
            "ar": "العمارة وتصميم المباني والمساقط الهندسية."
          },
          {
            "en": "2. Design of mechanical parts and assemblies.",
            "ar": "تصميم القطع والأجزاء الميكانيكية بدقة."
          },
          {
            "en": "3. VLSI (Very-Large-Scale Integrated) circuits.",
            "ar": "دوائر VLSI والشرائح الإلكترونية الدقيقة."
          }
        ]
      },
      "depth": {
        "title": "ليه تصميم شرائح الـ VLSI مستحيل من غير CAD؟",
        "paragraphs": [
          "المعالج الحديث (CPU أو GPU) جواه مليارات الـ Transistors على مساحة قد عقلة الصباع! مستحيل إنسان يرسم التوصيلات دي بإيده على ورق.",
          "برامج الـ CAD الخاصة بالإلكترونيات بتخلي المهندس يصمم الطبقات الدقيقة ويتأكد أوتوماتيكياً إن مفيش سلكين لامسين بعض (Short Circuit) وإن الإشارة هتوصل في وقتها قبل ما تتطبع الشريحة في المصنع."
        ]
      },
      "examSpot": {
        "tag": "Acronyms & List",
        "items": [
          {
            "en": "CAD = Computer-Aided Design",
            "ar": "احفظ الاختصار بالكامل."
          },
          {
            "en": "VLSI = Very-Large-Scale Integrated circuits",
            "ar": "احفظ الاختصار التاني وكمان المجالات الـ 3 اللي بيشتغل فيها الـ CAD."
          }
        ]
      }
    },
    {
      "num": 12,
      "title": "صور لنماذج ميكانيكية مصممة ببرامج CAD",
      "enTitle": "CAD Mechanical Parts Examples",
      "explanation": [
        "ده شرح سلايد 12: دي أمثلة بصرية لقطع ميكانيكية وهياكل هندسية ثلاثية الأبعاد مرسومة ببرامج CAD (زي نظام تعليق عربية وقطعة محرك وهيكل هندسي).",
        "الصور دي بتوضحلك مستوى الدقة الواقعية اللي بيوصلها المهندس على الشاشة — يقدر يلفّ القطعة 360 درجة ويفحص المسامير والتجميع والصلابة قبل ما يصرف جنيه في التصنيع الفعلي."
      ],
      "points": [
        {
          "term": "3D Mechanical CAD Models",
          "desc": "الصور بتوضح النمذجة الرقمية ثلاثية الأبعاد (`Digital Prototyping`) وفحص التجميع الهندسي قبل التصنيع."
        }
      ],
      "depth": {
        "title": "من الرسم على الشاشة للتصنيع الفعلي (CAD → CAM)",
        "paragraphs": [
          "الميزة الأجمل في النماذج دي إن ملف الـ CAD بعد ما يخلص مش بس بيتفرجوا عليه — ده بيتبعت مباشرة لماكينات القطع بالليزر أو ماكينات الـ CNC أو الطابعات ثلاثية الأبعاد (عملية اسمها `CAM: Computer-Aided Manufacturing`) عشان تصنّع القطعة بنفس المقاسات بالميكرون."
        ]
      }
    },
    {
      "num": 13,
      "title": "فاصل: التطبيق الثالث — المحاكاة والتحريك",
      "enTitle": "3- Simulation and Animation",
      "explanation": [
        "ده شرح سلايد 13: دي سلايد عنوان بتبدأ بيها المجال التالت من تطبيقات الـ Computer Graphics وهو الـ Simulation (المحاكاة) والـ Animation (الرسوم المتحركة).",
        "المجال ده هو اللي خلى الجرافيكس يتحوّل من صور ثابتة إلى عوالم متحركة حية بنتدرّب فيها أو نستمتع بيها في الألعاب والسينما."
      ],
      "points": [
        {
          "term": "3- Simulation and Animation",
          "desc": "بداية الكلام عن استخدام الرسوميات الفورية في أجهزة المحاكاة (الطيران والسيارات) وألعاب الفيديو والأنيميشن."
        }
      ]
    },
    {
      "num": 14,
      "title": "المحاكاة في الزمن الحقيقي ومحاكي الطيران والألعاب",
      "enTitle": "Real-Time Simulation, Flight Simulators & VLSI",
      "explanation": [
        "ده شرح سلايد 14: أول ما أنظمة الرسوميات تطوّرت وبقت سريعة كفاية إنها تولّد صور معقدة في اللحظة نفسها (`Real Time`)، بدأ المهندسين والباحثين يستخدموها كأجهزة محاكاة (`Simulators`).",
        "السلايد بتدّيك مثالين مشهورين جداً وبييجوا في الامتحانات: محاكيات الطيران وفائدتيها (زيادة الأمان وتقليل التكلفة)، ودور شرائح الـ `VLSI` المخصصة في تطوير ألعاب الأركيد."
      ],
      "points": [
        {
          "term": "Once graphics systems evolved to be capable of generating sophisticated images in real time, designers and researchers began to use them as simulators.",
          "desc": "السطر الأول: بمجرد ما أنظمة الرسوميات قدرت ترسم صور معقدة في الـ `Real Time` (يعني فوري مع حركة المستخدم)، بدأ المهندسين والباحثين يستخدموها كـ `Simulators`."
        },
        {
          "term": "Graphical flight simulators have proved both to increase safety and to reduce training expenses.",
          "desc": "السطر الثاني: محاكيات الطيران أثبتت ميزتين مهمين جداً: بتزوّد الأمان (`Increase safety`) وبتقلل تكلفة التدريب (`Reduce training expenses`)."
        },
        {
          "term": "The use of special VLSI chips has led to a generation of arcade games as sophisticated as flight simulators.",
          "desc": "السطر الثالث: استخدام شرائح `VLSI` مخصصة للرسوميات طلع جيل من ألعاب الأركيد (`Arcade games`) بقى متطور ومعقد بنفس مستوى محاكيات الطيران."
        }
      ],
      "notebook": {
        "title": "Simulation, Flight Simulators & VLSI",
        "lines": [
          {
            "en": "Simulators need complex images in real time.",
            "ar": "المحاكاة تحتاج توليد صور معقدة لحظياً."
          },
          {
            "en": "Flight simulators increase safety and cut costs.",
            "ar": "محاكيات الطيران تزيد الأمان وتقلل التكاليف."
          },
          {
            "en": "Special VLSI chips brought simulator-level games.",
            "ar": "شرائح VLSI جعلت ألعاب الأركيد بواقعية المحاكيات."
          }
        ]
      },
      "depth": {
        "title": "يعني إيه Real Time في الجرافيكس؟",
        "paragraphs": [
          "في أفلام الأنيميشن السينمائية (زي أفلام Pixar)، الفريم الواحد ممكن ياخد ساعات عشان يترندر لأن الفيلم بيتسجل وبعدين يتذاع للمشاهد.",
          "أما في الـ Simulator أو الـ Game، لو الطيار حرّك الدراع يمين لازم الشاشة تتحدث فوراً بمعدل عالي (مثلاً `60` فريم في الثانية، يعني كل فريم يتحسب في أقل من `16.7 ms`) — هو ده الـ `Real-Time Rendering`، وعشان كده احتجنا شرائح هاردوير مخصصة (`Special VLSI chips` / `GPUs`)."
        ]
      },
      "examSpot": {
        "tag": "MCQ Favorite",
        "items": [
          {
            "en": "Benefits of graphical flight simulators: Increase safety + Reduce training expenses.",
            "ar": "سؤال اختيارات مشهور جداً — احفظ الفايدتين مع بعض."
          },
          {
            "en": "What enabled sophisticated arcade games? Special VLSI chips.",
            "ar": "خد بالك من ربط Special VLSI chips بتطور ألعاب الأركيد."
          }
        ]
      }
    },
    {
      "num": 15,
      "title": "مثال محاكاة: محاكي طائرة F16 المقاتلة",
      "enTitle": "F16 Fighter Simulator",
      "explanation": [
        "ده شرح سلايد 15: صورة لمحاكي طائرة مقاتلة F16 بتجسّد كلام سلايد 14 بشكل عملي.",
        "الطيار بيبقى قاعد جوه كابينة مطابقة للحقيقة وقدامه شاشات بانورامية بتحاكي السما والرادار والمناورات الخطيرة في الزمن الحقيقي من غير أي خطورة على حياته أو على طيارة تمنها عشرات الملايين."
      ],
      "points": [
        {
          "term": "F16 Fighter Simulator",
          "desc": "تطبيق عملي على الـ `Flight Simulators` اللي بتزود الـ `Safety` وتقلل الـ `Training expenses`."
        }
      ]
    },
    {
      "num": 16,
      "title": "مثال محاكاة: محاكي قيادة السيارات",
      "enTitle": "Driving Car Simulator",
      "explanation": [
        "ده شرح سلايد 16: مثال تاني على الـ Real-Time Simulation وهو محاكي قيادة السيارات.",
        "السائق بيسوق بعجلة قيادة ودواسات حقيقية قدام شاشات محيطة بيه عشان يتدرّب على القيادة أو عشان شركات العربيات تختبر أنظمة الأمان وسلوك السائق في ظروف طرق خطرة (زي الضباب أو المطر أو المفاجآت) بأمان تام."
      ],
      "points": [
        {
          "term": "Driving Car Simulator",
          "desc": "تطبيق عملي تاني للـ `Real-Time Simulation` لتدريب السائقين واختبار أنظمة أمان السيارات في ظروف خطرة بأمان."
        }
      ]
    },
    {
      "num": 17,
      "title": "فاصل: التطبيق الرابع — واجهة المستخدم",
      "enTitle": "4- User Interface",
      "explanation": [
        "ده شرح سلايد 17: دي سلايد عنوان لآخر مجال من المجالات الأربعة وهو الـ User Interface (واجهات المستخدم الرسومية).",
        "ده أكتر تطبيق بتتعامل معاه يومياً من غير ما تحس — كل شاشة بتلمسها على الموبايل أو بتضغط عليها بالماوس في اللابتوب هي تطبيق مباشر للـ Computer Graphics."
      ],
      "points": [
        {
          "term": "4- User Interface",
          "desc": "بداية الكلام عن واجهات المستخدم الرسومية (`GUI`) ونموذج `WIMP` وأنواع الأيقونات الخمسة."
        }
      ]
    },
    {
      "num": 18,
      "title": "النموذج البصري (WIMP) وأنظمة النوافذ",
      "enTitle": "Visual Paradigm & Windowing Systems",
      "explanation": [
        "ده شرح سلايد 18: زمان الناس كانت بتتعامل مع الكمبيوتر بكتابة أوامر نصية بس (`Command Line`)، لكن بفضل الـ Computer Graphics بقى تفاعلنا كله قايم على نموذج بصري مشهور اسمه `WIMP` مكوّن من 4 عناصر.",
        "وكمان السلايد بتوضح إن أنظمة النوافذ الكبيرة زي Microsoft Windows و Mac OS متشابهة جداً من وجهة نظر المستخدم العادي ومبتفرقش غير في التفاصيل الشكلية."
      ],
      "points": [
        {
          "term": "Our interaction with computers has become dominated by a visual paradigm that includes windows, icons, menus, and a pointing device, such as a mouse.",
          "desc": "السطر الأول: تفاعلنا مع الكمبيوتر بقى مسيطر عليه نموذج بصري مكوّن من 4 حاجات (اختصارهم `WIMP`): النوافذ (`Windows`)، الأيقونات (`Icons`)، القوائم (`Menus`)، وأداة تأشير (`Pointing device`) زي الماوس."
        },
        {
          "term": "From a user’s perspective, windowing systems such as Microsoft Windows and the Macintosh Operating System differ only in details.",
          "desc": "السطر الثاني: من وجهة نظر المستخدم العادي، أنظمة النوافذ زي `Microsoft Windows` و `Macintosh OS` بيختلفوا عن بعض في التفاصيل بس، لكن الفكرة البصرية واحدة."
        }
      ],
      "notebook": {
        "title": "Visual Paradigm (WIMP)",
        "lines": [
          {
            "en": "WIMP: windows, icons, menus, pointing device.",
            "ar": "النموذج البصري: نوافذ وأيقونات وقوائم وماوس."
          },
          {
            "en": "Windows and Mac OS differ only in details.",
            "ar": "ويندوز وماك يختلفان للمستخدم في التفاصيل فقط."
          }
        ]
      },
      "depth": {
        "title": "الفرق بين الواجهة النصية (CLI) ونموذج WIMP",
        "paragraphs": [
          "في الواجهة النصية القديمة (`CLI` زي DOS)، عشان تنسخ ملف لازم تكون حافظ الأمر واسم المسار بالحرف (زي `copy file1.txt D:\\backup`). أي غلطة في حرف بتدّيك خطأ.",
          "أما في نموذج `WIMP`، المخ بيعتمد على التعرّف البصري (`Recognition`) بدل التذكّر (`Recall`) — بتفتح نافذة وتشد أيقونة الملف بالماوس للفولدر التاني في ثانية!"
        ]
      },
      "examSpot": {
        "tag": "High Yield · Components",
        "items": [
          {
            "en": "4 Elements of Visual Paradigm: Windows, Icons, Menus, Pointing device.",
            "ar": "احفظ الأربعة كويس لأنهم بيجوا في الاختيارات والـ Complete."
          }
        ]
      }
    },
    {
      "num": 19,
      "title": "متصفحات الإنترنت وواجهاتها الرسومية",
      "enTitle": "Graphical Network Browsers",
      "explanation": [
        "ده شرح سلايد 19: السلايد دي بتكمل نفس فكرة الـ User Interface وتوريك إن انتشار الإنترنت عالمياً بين ملايين البشر حصل بفضل المتصفحات الرسومية (`Graphical Network Browsers`).",
        "المتصفحات دي (زي Firefox و Chrome و Safari و Internet Explorer) بتستخدم نفس أدوات الـ GUI اللي اتكلمنا عنها في سلايد 18 عشان تخلّي تصفح الويب سهل لأي مستخدم."
      ],
      "points": [
        {
          "term": "More recently, millions of people have become users of the Internet.",
          "desc": "السطر الأول: ملايين البشر بقوا مستخدمين للإنترنت يومياً حول العالم."
        },
        {
          "term": "Their access is through graphical network browsers, such as Firefox, Chrome, Safari, and Internet Explorer, that use these same interface tools.",
          "desc": "السطر الثاني: دخولهم للإنترنت بيتم عبر متصفحات رسومية زي `Firefox` و `Chrome` و `Safari` و `Internet Explorer`، وكلها شغالة بنفس أدوات الـ `GUI`."
        }
      ],
      "notebook": {
        "title": "Graphical Network Browsers",
        "lines": [
          {
            "en": "Millions access the web via graphical browsers.",
            "ar": "الملايين يدخلون الإنترنت عبر المتصفحات الرسومية."
          },
          {
            "en": "Chrome, Firefox, Safari reuse the same WIMP tools.",
            "ar": "كروم وفايرفوكس وسفاري تستخدم نفس أدوات WIMP."
          }
        ]
      },
      "depth": {
        "title": "إزاي المتصفح الرسومي غيّر تاريخ الإنترنت؟",
        "paragraphs": [
          "قبل ظهور المتصفحات الرسومية في أوائل التسعينيات، كان الإنترنت بيتستخدم بأوامر نصية بس لتبادل الملفات والرسائل بين الجامعات.",
          "أول ما ظهرت المتصفحات اللي بتعرض نصوص وصور وأزرار وروابط تضغط عليها بالماوس، انفجر عدد مستخدمي الإنترنت من آلاف إلى مليارات."
        ]
      }
    },
    {
      "num": 20,
      "title": "الأنواع الخمسة لأيقونات الـ GUI",
      "enTitle": "Five Types of GUI Icons",
      "explanation": [
        "ده شرح سلايد 20: هنا السلايد بتركّز على عنصر الأيقونات (`Icons`) جوه أي Graphical User Interface وتقسّمها لـ 5 أنواع محددة.",
        "كل نوع من الخمسة دول ليه وظيفة تفاعلية مختلفة، وهنشوف صورة ومثال واضح لكل واحد في السلايدات الخمسة الجاية (من 21 لـ 25)."
      ],
      "points": [
        {
          "term": "1. Program icons",
          "desc": "النوع الأول: أيقونات البرامج اللي بتضغط عليها عشان تشغّل تطبيق كامل."
        },
        {
          "term": "2. Object icons",
          "desc": "النوع الثاني: أيقونات الكائنات زي الملفات والفولدرات والأقراص وسلة المحذوفات."
        },
        {
          "term": "3. Menu icons",
          "desc": "النوع الثالث: أيقونات القوائم وأشرطة الأدوات (زي حفظ وطباعة وقص ونسخ)."
        },
        {
          "term": "4. Check-Box icons",
          "desc": "النوع الرابع: مربعات الاختيار اللي بتحط فيها علامة صح أو تشيلها لتفعيل أو تعطيل خاصية."
        },
        {
          "term": "5. Spinner icons",
          "desc": "النوع الخامس: أسهم صغيرة فوق وتحت جنب خانة رقم عشان تزوّده أو تقلّله خطوة بخطوة."
        }
      ],
      "notebook": {
        "title": "5 Types of GUI Icons",
        "lines": [
          {
            "isGroup": true,
            "en": "5 Types of GUI Icons:",
            "ar": "أنواع الأيقونات الخمسة:"
          },
          {
            "en": "1. Program icons: launch software applications.",
            "ar": "1. أيقونات البرامج: لتشغيل التطبيقات."
          },
          {
            "en": "2. Object icons: represent files and folders.",
            "ar": "2. أيقونات الكائنات: تمثل الملفات والمجلدات."
          },
          {
            "en": "3. Menu icons: quick commands in menus/toolbars.",
            "ar": "3. أيقونات القوائم: أوامر سريعة بالقوائم."
          },
          {
            "en": "4. Check-Box icons: independent on/off toggles.",
            "ar": "4. مربعات الاختيار: تفعيل أو تعطيل مستقل."
          },
          {
            "en": "5. Spinner icons: up/down arrows for numbers.",
            "ar": "5. أيقونات Spinner: أسهم لزيادة وتقليل الأرقام."
          }
        ]
      },
      "depth": {
        "title": "الفرق السريع بين Check-Box و Radio Button",
        "paragraphs": [
          "دايماً بنشوف المربع (`Check-Box`) والدايرة (`Radio Button`) في الإعدادات. الفرق جوهري: الـ `Check-Box` بيسمحلك تختار أي عدد من الخيارات مع بعض (مثلاً Bold و Italic و Underline في نفس الوقت).",
          "أما الـ `Radio Button` فبيجبرك تختار اختيار واحد بس من المجموعة (مثلاً محاذاة النص يا يمين يا شمال يا في النص)."
        ]
      },
      "examSpot": {
        "tag": "List Question",
        "items": [
          {
            "en": "GUI Icons (5 types): Program, Object, Menu, Check-Box, Spinner.",
            "ar": "احفظ الـ 5 أسماء بالترتيب لأنهم سؤال كلاسيكي في الـ MCQ."
          }
        ]
      }
    },
    {
      "num": 21,
      "title": "مثال بصري: Program Icons",
      "enTitle": "Program Icons",
      "explanation": [
        "ده شرح سلايد 21: صورة بتوريك أمثلة على الـ Program Icons — يعني الرموز الرسومية اللي بتمثل برامج وتطبيقات كاملة مثبّتة على جهازك.",
        "بمجرد ما تضغط على الأيقونة دي (Click أو Double-click)، نظام التشغيل بيحمّل البرنامج في الذاكرة ويفتح نافذته قدامك فوراً."
      ],
      "points": [
        {
          "term": "Program Icons",
          "desc": "أيقونات تشغيل البرامج والتطبيقات المثبّتة على الجهاز (زي المتصفح أو محرر النصوص أو برامج الجرافيكس)."
        }
      ]
    },
    {
      "num": 22,
      "title": "مثال بصري: Object Icons",
      "enTitle": "Object Icons",
      "explanation": [
        "ده شرح سلايد 22: صورة بتوريك أمثلة على الـ Object Icons — يعني الأيقونات اللي بتمثل «كائنات بيانات» زي ملفات ومجلدات ومستندات وأقراص تخزين.",
        "الميزة فيها إنها بتحاكي المكتب الحقيقي (`Desktop Metaphor`): تقدر تسحب ملف تحطه جوه فولدر، أو تنسخه، أو ترميه في سلة المهملات."
      ],
      "points": [
        {
          "term": "Object Icons",
          "desc": "أيقونات بتمثل كائنات بيانات زي Files و Folders و Documents و Drives."
        }
      ]
    },
    {
      "num": 23,
      "title": "مثال بصري: Menu Icons",
      "enTitle": "Menu Icons",
      "explanation": [
        "ده شرح سلايد 23: صورة بتوريك أمثلة على الـ Menu Icons — دي الأيقونات الصغيرة اللي بتظهر جوه القوائم أو على شريط الأدوات (`Toolbar`) جنب الأوامر المتكررة.",
        "الهدف منها إنك تعرف الأمر بنظرة واحدة (زي حفظ أو طباعة أو قص أو لصق) من غير ما تقعد تقرأ أسماء كل الأوامر."
      ],
      "points": [
        {
          "term": "Menu Icons",
          "desc": "أيقونات الأوامر والإجراءات السريعة داخل الـ `Menus` والـ `Toolbars` (زي Save و Print و Cut و Copy)."
        }
      ]
    },
    {
      "num": 24,
      "title": "مثال بصري: Check-box Icons",
      "enTitle": "Check-Box Icons",
      "explanation": [
        "ده شرح سلايد 24: صورة بتوريك الـ Check-box Icons — المربعات الصغيرة اللي بتعمل عليها علامة صح (`Checked`) أو تشيلها (`Unchecked`) لتفعيل أو تعطيل إعدادات معينة.",
        "بتسمحلك تختار أكتر من خيار في نفس الوقت لأن كل مربع بيمثل إعداد مستقل بذاته (`On / Off`)."
      ],
      "points": [
        {
          "term": "Check-box Icons",
          "desc": "عناصر اختيار ثنائية (تشغيل / إيقاف) تسمح بتفعيل أو تعطيل أكثر من خيار مستقل في نفس الوقت."
        }
      ]
    },
    {
      "num": 25,
      "title": "مثال بصري: Spinner Icons",
      "enTitle": "Spinner Icons",
      "explanation": [
        "ده شرح سلايد 25: صورة بتوريك الـ Spinner Icons — الأزرار اللي فيها سهم لفوق وسهم لتحت جنب خانة رقم عشان تزوّد القيمة أو تقللها خطوة بخطوة.",
        "النوع ده مريح جداً لما تحب تغيّر قيمة رقمية صغيرة (زي عدد النسخ أو مقاس الخط أو التاريخ) بالماوس من غير ما تنقل إيدك للكيبورد."
      ],
      "points": [
        {
          "term": "Spinner Icons",
          "desc": "أسهم `Up / Down` لزيادة أو إنقاص قيمة رقمية خطوة بخطوة بسهولة من غير الكتابة بالكيبورد."
        }
      ]
    },
    {
      "num": 26,
      "title": "مدخل لمعمارية نظام الرسوميات (Graphic System)",
      "enTitle": "Graphic System — Overview",
      "explanation": [
        "ده شرح سلايد 26: كده خلّصنا التطبيقات الأربعة بالكامل، وهنبدأ دلوقتي القسم الثالث من المحاضرة: إزاي هاردوير نظام الرسوميات (`Graphics System`) متصمّم من جوه!",
        "السلايد بتبدأ بقاعدة بسيطة ومهمة: نظام الرسوميات في الأساس هو نظام كمبيوتر كامل، فلازم يكون فيه كل مكونات الكمبيوتر العادي، وفوقيها مكونات مخصوصة لتسريع الرسم وعرض الصور."
      ],
      "points": [
        {
          "term": "A computer graphic system is a computer system; as such, it must have all the components of a general-purpose computer system.",
          "desc": "السطر الأول: نظام الرسوميات هو نظام كمبيوتر كامل، فلازم يحتوي على كل المكونات الأساسية لأي كمبيوتر عادي (معالج مركزي، ذاكرة، أجهزة إدخال، وأجهزة إخراج)."
        },
        {
          "term": "Let us start with the high-level view of a graphics system, as shown in the following block diagram.",
          "desc": "السطر الثاني: هنبدأ بالنظرة العامة (`High-level view`) عن طريق المخطط الكتلي (`Block Diagram`) اللي هيظهر في سلايد 27."
        }
      ],
      "notebook": {
        "title": "Graphics System Overview",
        "lines": [
          {
            "en": "A graphics system is a general-purpose computer.",
            "ar": "نظام الرسوميات هو كمبيوتر عادي بمكونات إضافية."
          },
          {
            "en": "Adds dedicated hardware like GPU and frame buffer.",
            "ar": "يضيف هاردوير متخصص للرسم مثل GPU ومخزن الإطار."
          }
        ]
      }
    },
    {
      "num": 27,
      "title": "المخطط الكتلي لنظام الرسوميات (Block Diagram)",
      "enTitle": "A Graphics System Block Diagram",
      "explanation": [
        "ده شرح سلايد 27: بص على الرسمة من الشمال لليمين — ده بالظبط الطريق اللي بتمشيه البيانات عشان الصورة تطلع على شاشتك!",
        "بتبدأ من أجهزة الإدخال (كيبورد، تابلت، ماوس) → تروح للـ `Central Processor (CPU)` اللي بيقرأ ويكتب في الـ `CPU Memory` → يبعت أوامر الرسم للـ `Graphics Processor (GPU)` اللي شغال مع الـ `GPU Memory` → يكتب ألوان البكسلات في الـ `Frame Buffer` → وأخيراً الشاشة تعرض الصورة."
      ],
      "points": [
        {
          "term": "Input Devices (Keyboard, Tablet, Mouse) → Central Processor",
          "desc": "الجزء الشمال: أجهزة الإدخال بتبعت حركاتك وأوامرك للـ `CPU` عشان البرنامج يقرّر يعمل إيه."
        },
        {
          "term": "Central Processor (CPU) ↔ CPU Memory",
          "desc": "المعالج المركزي بيقرأ الكود والبيانات من ذاكرة الجهاز الأساسية ويرجع يكتب فيها (عشان كده السهمين رايح جاي)."
        },
        {
          "term": "Graphics Processor (GPU) ↔ GPU Memory",
          "desc": "معالج الرسوميات بياخد أوامر الرسم من الـ `CPU` ويستخدم ذاكرته السريعة عشان يحسب هندسة المشهد والإضاءة."
        },
        {
          "term": "Frame Buffer → Output Display (Monitor)",
          "desc": "الجزء اليمين: الـ `GPU` بيخزّن ألوان كل بكسل جوه الـ `Frame Buffer`، والشاشة بتقراه وتعرضه ليك في اتجاه واحد."
        }
      ],
      "notebook": {
        "title": "Graphics System Data Flow",
        "lines": [
          {
            "en": "Input devices send user commands to the CPU.",
            "ar": "أجهزة الإدخال ترسل أوامر المستخدم إلى CPU."
          },
          {
            "en": "CPU with CPU Memory sends geometry to GPU.",
            "ar": "الـ CPU يرسل أوامر الرسم إلى الـ GPU."
          },
          {
            "en": "GPU with GPU Memory writes pixels to Frame Buffer.",
            "ar": "الـ GPU يكتب ألوان البكسلات في Frame Buffer."
          },
          {
            "en": "Monitor reads the final image from Frame Buffer.",
            "ar": "الشاشة تقرأ الصورة النهائية من Frame Buffer."
          }
        ]
      },
      "depth": {
        "title": "ليه في سهمين بين المعالج والذاكرة وسهم واحد بس رايح للشاشة؟",
        "paragraphs": [
          "الـ `CPU` والـ `GPU` محتاجين يقرأوا تعليمات وبيانات من الذاكرة ويرجعوا يكتبوا النتايج فيها تاني، عشان كده الأسهم بينهم رايح جاي (`Bidirectional`).",
          "أما الشاشة (`Monitor`) فهي جهاز إخراج (`Output`) بس: بتقرأ الصورة الجاهزة من الـ `Frame Buffer` وتعرضها لعينك ومبترجعش بيانات للخلف، عشان كده السهم في اتجاه واحد."
        ]
      },
      "examSpot": {
        "tag": "Diagram Question",
        "items": [
          {
            "en": "Which component sits directly before the display monitor? → Frame Buffer.",
            "ar": "احفظ ترتيب المخطط كويس لأنه ممكن ييجي سؤال رسم أو سؤال عن العنصر اللي قبل الشاشة مباشرة."
          }
        ]
      }
    },
    {
      "num": 28,
      "title": "المكونات الستة الأساسية لنظام الرسوميات",
      "enTitle": "Six Major Elements of a Graphics System",
      "explanation": [
        "ده شرح سلايد 28: السلايد دي بتلخّص المخطط اللي في سلايد 27 في قائمة مرتّبة من 6 عناصر أساسية بالرقم والاسم.",
        "القائمة دي من الثوابت في الامتحانات النظرية والـ MCQ — احفظ العدد (`6`) وأسماء الستة عناصر بالإنجليزي كويس جداً."
      ],
      "points": [
        {
          "term": "1. Input devices",
          "desc": "أجهزة الإدخال زي الماوس والكيبورد والـ Tablet والـ Joystick."
        },
        {
          "term": "2. Central Processing Unit (CPU)",
          "desc": "المعالج المركزي اللي بيشغّل البرنامج كله ويدير النظام ويبعت الأوامر الرسومية."
        },
        {
          "term": "3. Graphics Processing Unit (GPU)",
          "desc": "المعالج الرسومي المتخصص في الحسابات الهندسية المتوازية وتلوين البكسلات."
        },
        {
          "term": "4. Memory",
          "desc": "الذاكرة (سواء ذاكرة الـ `CPU` الرئيسية أو ذاكرة الـ `GPU` السريعة)."
        },
        {
          "term": "5. Frame buffer",
          "desc": "مخزن الإطار اللي بيتخزّن فيه ألوان البكسلات بتاعة الصورة الحالية الجاهزة للعرض."
        },
        {
          "term": "6. Output devices",
          "desc": "أجهزة الإخراج زي شاشات العرض (`CRT / LCD / OLED`) والطابعات."
        }
      ],
      "notebook": {
        "title": "6 Elements of a Graphics System",
        "lines": [
          {
            "isGroup": true,
            "en": "6 Core Elements of a Graphics System:",
            "ar": "المكونات الستة لنظام الرسوميات:"
          },
          {
            "en": "1. Input devices (mouse, keyboard, tablet).",
            "ar": "1. أجهزة الإدخال (ماوس، كيبورد، تابلت)."
          },
          {
            "en": "2. Central Processing Unit (CPU).",
            "ar": "2. وحدة المعالجة المركزية (CPU)."
          },
          {
            "en": "3. Graphics Processing Unit (GPU).",
            "ar": "3. وحدة معالجة الرسوميات (GPU)."
          },
          {
            "en": "4. Memory (CPU and GPU memory).",
            "ar": "4. الذاكرة (ذاكرة CPU وذاكرة GPU)."
          },
          {
            "en": "5. Frame buffer (stores screen pixels).",
            "ar": "5. مخزن الإطار (يخزّن بكسلات الشاشة)."
          },
          {
            "en": "6. Output devices (display monitors).",
            "ar": "6. أجهزة الإخراج (شاشات العرض)."
          }
        ]
      },
      "depth": {
        "title": "ليه الـ Frame Buffer اتعدّ عنصر لوحده برغم إنه جزء من الذاكرة؟",
        "paragraphs": [
          "صحيح إن الـ `Frame Buffer` تقنياً عبارة عن منطقة في الذاكرة (غالباً في ذاكرة الـ GPU)، لكنه ليه دور حيوي ومختلف تماماً عن الذاكرة العادية: هو الجسر المباشر بين المعالجة الرقمية والشاشة.",
          "الـ GPU بيكتب فيه البكسلات، وفي نفس الوقت دائرة العرض بتقرأ منه 60 مرة أو أكتر في الثانية عشان تحدّث الشاشة (`Refresh`)، وعشان كده بيتصنّف كعنصر أساسي مستقل."
        ]
      },
      "examSpot": {
        "tag": "High Yield List",
        "items": [
          {
            "en": "Total major elements in a graphics system = 6.",
            "ar": "احفظ العدد (6) وأسماءهم الستة بالإنجليزي."
          }
        ]
      }
    },
    {
      "num": 29,
      "title": "البكسلات ومخزن الإطار وعمق اللون (Depth)",
      "enTitle": "Pixels and the Frame Buffer",
      "explanation": [
        "ده شرح سلايد 29: ركّز جداً في السلايد دي لأنها من أكتر السلايدات اللي بتيجي في امتحانات الميدتيرم حرفياً (جه منها سؤالين في ميدتيرم 2025 لوحده!).",
        "السلايد بتدّيك 3 تعريفات ذهبية مرتبطة ببعض: الـ `Raster` (مصفوفة البكسلات اللي بتظهر على الشاشة)، الـ `Frame Buffer` (المكان في الذاكرة اللي البكسلات متخزنة فيه)، والـ `Depth` أو `Precision` (عدد البتّات المخصصة لكل بكسل واحد)."
      ],
      "points": [
        {
          "term": "The image we see on the output device is an array—the raster—of picture elements, or pixels, produced by the graphics system.",
          "desc": "السطر الأول: الصورة اللي بتشوفها على الشاشة هي عبارة عن مصفوفة ثنائية الأبعاد اسمها `Raster`، وكل مربع صغير فيها اسمه `Picture Element` أو اختصاراً `Pixel`."
        },
        {
          "term": "The pixels are stored in a part of memory called the frame buffer.",
          "desc": "السطر الثاني: البكسلات دي بتتخزّن مؤقتاً في جزء مخصوص من الذاكرة اسمه `Frame Buffer`."
        },
        {
          "term": "The depth, or precision, of the frame buffer, defined as the number of bits that are used for each pixel.",
          "desc": "السطر الثالث: عمق أو دقة الـ Frame Buffer (`Depth` أو `Precision`) هو عدد الـ `Bits` المستخدمة لتمثيل كل بكسل واحد — وكل ما زاد الرقم ده، زاد عدد الألوان الممكنة."
        }
      ],
      "notebook": {
        "title": "Pixels, Frame Buffer & Depth",
        "lines": [
          {
            "en": "Raster: 2D array of picture elements (pixels).",
            "ar": "Raster: مصفوفة ثنائية الأبعاد من البكسلات."
          },
          {
            "en": "Frame buffer: memory storing all screen pixels.",
            "ar": "Frame Buffer: ذاكرة تخزّن بكسلات الشاشة."
          },
          {
            "en": "Depth (precision): number of bits per pixel.",
            "ar": "العمق (Depth): عدد البتات لكل بكسل واحد."
          }
        ]
      },
      "depth": {
        "title": "إزاي تحسب مساحة الـ Frame Buffer في المسائل؟",
        "paragraphs": [
          "لو جالك في مسألة شاشة دقتها `1024 × 768` بكسل، والـ Depth بتاعها `24 bit` لكل بكسل، وعايز تعرف حجم الـ Frame Buffer:",
          "بتضرب عدد البكسلات الكلي (العرض × الطول) في عدد البتّات لكل بكسل، ولو عايزها بالبايت تقسم على `8` (لأن `24 bit = 3 Bytes`). هنا مثلاً: `1024 × 768 × 3 = 2,359,296 Bytes ≈ 2.25 MiB` (أو `2.36 MB`) للصورة الواحدة."
        ],
        "formula": "Frame Buffer Size (Bytes) = (Width × Height × Depth_in_bits) / 8"
      },
      "examSpot": {
        "tag": "Mid 2025 AI · Q6 & Q15",
        "items": [
          {
            "en": "Mid 2025 AI (Q6): \"____, of the frame buffer, defined as the number of bits that are used for each pixel.\" → The depth",
            "ar": "جت بالنص الحرفي من السطر التالت في سلايد 29!"
          },
          {
            "en": "Mid 2025 AI (Q15): \"What is a frame buffer in graphics?\" → A temporary storage for video frames",
            "ar": "وده السؤال التاني من نفس السلايد في نفس الامتحان — يعني السلايد دي مضمونة في الميدتيرم!"
          }
        ]
      },
      "quiz": {
        "source": "Mid 2025 AI · Q6",
        "question": "_________, of the frame buffer, is defined as the number of bits that are used for each pixel.",
        "options": [
          "The view",
          "The GPU",
          "The memory",
          "The depth"
        ],
        "correct": 3,
        "explanation": "الـ Depth (أو Precision) هو بالظبط عدد البتّات المستخدمة لكل بكسل في الـ Frame Buffer."
      }
    },
    {
      "num": 30,
      "title": "الجدول والرسم التوضيحي لـ Bit Depth",
      "enTitle": "Bit Depth & Binary Color Combinations",
      "explanation": [
        "ده شرح سلايد 30: السلايد دي بتربطلك عملياً بين عدد الـ Bits لكل بكسل (`Bit Depth`) وعدد الألوان الممكنة باستخدام النظام الثنائي (`Binary`).",
        "وكمان الرسمة اللي تحت الجدول بتوريك «مكعبات الذاكرة» (`Bit Planes`): كل ما الـ Bit Depth بيزيد، سُمك الطبقات ورا كل بكسل بيكبر من طبقة واحدة لـ 4 ثم 8 ثم 24 طبقة."
      ],
      "points": [
        {
          "term": "1-bit → 2 colors (0, 1)",
          "desc": "السطر الأول في الجدول: بت واحدة بتشيل احتمالين بس (`0` أو `1`)، يعني `2^1 = 2` لون (مثلاً أبيض وأسود)."
        },
        {
          "term": "2-bit → 4 colors (00, 01, 10, 11)",
          "desc": "السطر الثاني: `2` بت بيدوك `2^2 = 4` ألوان مختلفة."
        },
        {
          "term": "4-bit → 16 colors (0000 to 1111)",
          "desc": "السطر الثالث: `4` بت بيدوك `2^4 = 16` لون."
        },
        {
          "term": "1-bit / 4-bit / 8-bit / 24-bit Bitmap Cubes",
          "desc": "الرسم اللي تحت: بيوريك إن كل ما الـ `Bit Depth` بيزيد، «سُمك» الذاكرة (`Bit Planes`) ورا كل بكسل بيكبر عشان يشيل تفاصيل لونية أدق."
        }
      ],
      "notebook": {
        "title": "Bit Depth Formula",
        "lines": [
          {
            "en": "k bits per pixel give up to 2^k colors.",
            "ar": "عدد k بت لكل بكسل يعطي 2^k لون."
          },
          {
            "en": "N colors need k = ceil(log2(N)) bits per pixel.",
            "ar": "تمثيل N لون يحتاج log2(N) بت لكل بكسل."
          },
          {
            "en": "1-bit = 2, 2-bit = 4, 4-bit = 16 colors.",
            "ar": "1-bit: لونان، 2-bit: 4 ألوان، 4-bit: 16 لوناً."
          }
        ]
      },
      "depth": {
        "title": "تخيل الرسمة السفلية ببساطة (Bit Planes)",
        "paragraphs": [
          "تخيل الشاشة عبارة عن شبكة مربعات قدامك. في الـ `1-bit bitmap`، ورا كل مربع في خانة واحدة بس (يا `0` يا `1`).",
          "في الـ `24-bit bitmap`، ورا كل مربع في `24` خانة متراصين ورا بعض (`8` للون الأحمر + `8` للأخضر + `8` للأزرق)، يعني كل قناة فيها `256` درجة، و `256 × 256 × 256 = 16,777,216` درجة لون!"
        ],
        "formula": "Number of Colors = 2^k   ,   Bit Depth k = log2(Number of Colors)"
      },
      "examSpot": {
        "tag": "Calculation Question",
        "items": [
          {
            "en": "Given k bits per pixel → Colors = 2^k.",
            "ar": "لو اداك 8 بت مثلاً يبقى 2⁸ = 256 لون."
          },
          {
            "en": "Given N colors → Minimum bits = log2(N).",
            "ar": "لو عكس السؤال وقالك عايزين 16 لون نحتاج كام بت؟ يبقى log2(16) = 4 bits."
          }
        ]
      }
    },
    {
      "num": 31,
      "title": "تفصيل مستويات الألوان من 1-bit لحد 24-bit",
      "enTitle": "Pels / Pixels & Color Depth Values",
      "explanation": [
        "ده شرح سلايد 31: هنا الدكتور بيقولك معلومة جانبية مهمة جداً بتيجي في الامتحانات إن الـ `Pixels` ليها اسم تاني مختصر وهو `Pels`.",
        "وكمان بيدّيك الأرقام الدقيقة لعدد الألوان في أشهر 5 مستويات `Bit Depth` (4, 8, 15, 16, 24 بت) — وخلي بالك هننبّهك على غلطة مطبعية بسيطة في رقم الـ 24 بت في السلايد الأصلية."
      ],
      "points": [
        {
          "term": "These picture elements (known as pels or, more commonly, pixels) can be either on or off, as in the 1-bit bitmap.",
          "desc": "السطر الأول: الـ `Pixels` اسمها برضه `Pels`، وفي نظام الـ `1-bit bitmap` البكسل بيبقى يا منوّر (`On`) يا مطفي (`Off`)."
        },
        {
          "term": "1. 4 bits for 16 colors",
          "desc": "`4` بت = `2^4 = 16` لون."
        },
        {
          "term": "2. 8 bits for 256 colors",
          "desc": "`8` بت = `2^8 = 256` لون."
        },
        {
          "term": "3. 15 bits for 32,768 colors",
          "desc": "`15` بت = `2^15 = 32,768` لون (5 بت لكل قناة RGB)."
        },
        {
          "term": "4. 16 bits for 65,536 colors",
          "desc": "`16` بت = `2^16 = 65,536` لون (High Color — عادةً 5 أحمر + 6 أخضر + 5 أزرق)."
        },
        {
          "term": "5. 24 bits for 16,772,216 colors",
          "desc": "`24` بت = `2^24 ≈ 16.77` مليون لون (القيمة الرياضية الصحيحة `16,777,216` وفي السلايد الأصلية فيها غلطة مطبعية في الرقم الخامس بقت `2` بدل `7`)."
        }
      ],
      "notebook": {
        "title": "Pels & Standard Color Depths",
        "lines": [
          {
            "en": "Pixels (or pels): on or off in 1-bit bitmaps.",
            "ar": "البكسلات (Pels): مضاءة أو مطفأة في 1-bit."
          },
          {
            "isGroup": true,
            "en": "Standard Bit-Depth Color Counts:",
            "ar": "أعماق الألوان القياسية وعدد ألوانها:"
          },
          {
            "en": "4-bit = 16 colors; 8-bit = 256 colors.",
            "ar": "4-bit: 16 لوناً، و8-bit: 256 لوناً."
          },
          {
            "en": "15-bit = 32,768 colors; 16-bit = 65,536 colors.",
            "ar": "15-bit: 32,768 لوناً، و16-bit: 65,536 لوناً."
          },
          {
            "en": "24-bit = 16,777,216 colors (~16.7 million).",
            "ar": "24-bit تعطي حوالي 16.7 مليون لون (True Color)."
          }
        ]
      },
      "depth": {
        "title": "ليه الـ 16-bit بيدي اللون الأخضر 6 بت مش الأحمر أو الأزرق؟",
        "paragraphs": [
          "في نظام `16-bit` (`RGB565`)، بنقسّم الـ `16` بت كالتالي: `5` للأحمر، `6` للأخضر، `5` للأزرق. السبب بيولوجي بحت: خلايا العين البشرية (`Cones`) أكثر حساسية للفروقات الدقيقة في درجات اللون الأخضر مقارنة بالأحمر والأزرق!",
          "أما في نظام `24-bit` (`RGB888`)، كل قناة بتاخد `8` بت كاملة (`256` درجة لكل لون)، وده بيفوق قدرة العين البشرية على التمييز فالصورة بتبان طبيعية تماماً."
        ]
      },
      "examSpot": {
        "tag": "Direct Numbers MCQ",
        "items": [
          {
            "en": "Alternative name for pixels: Pels.",
            "ar": "أحياناً بيسأل: Picture elements are also known as ____? الإجابة: Pels أو Pixels."
          },
          {
            "en": "8-bit = 256 | 15-bit = 32,768 | 16-bit = 65,536 | 24-bit = ~16.7M colors.",
            "ar": "احفظ القيم دي أو احسبها بسرعة بقوة الـ 2 (2^k)."
          }
        ]
      }
    },
    {
      "num": 32,
      "title": "أنظمة الألوان الكاملة (Full-Color Systems) ومثال القطة",
      "enTitle": "Full-Color Systems (24-bit+)",
      "explanation": [
        "ده شرح سلايد 32: السلايد دي بتعرفك مصطلح `Full-Color Systems`، وبتوريك مثال بصري شهير جداً (صورة القطة Yeti).",
        "لما تبص على صورة القطة كاملة بتشوفها ناعمة وواقعية جداً، لكن لما نعمل Zoom جامد على منطقة صغيرة حوالين عينها بتكتشف الحقيقة: الصورة عبارة عن مربعات `Pixels` منفصلة متلونة جنب بعضها!"
      ],
      "points": [
        {
          "term": "Image of Yeti the cat && Detail of area around one eye showing individual pixels.",
          "desc": "توضيح الصورة: الصورة الكاملة بتبان متصلة وواقعية لأن البكسلات صغيرة جداً، بس لما تقرّب على العين بتظهر مربعات الـ `Pixels` المنفصلة (`Discrete`) بوضوح."
        },
        {
          "term": "In full-color systems, there are 24 (or more) bits per pixel. Such systems can display sufficient colors to represent most images realistically.",
          "desc": "السطر الأساسي: في أنظمة الـ `Full-Color` بيكون عندنا `24` بت أو أكتر لكل بكسل، وده بيدينا ألوان كافية جداً لعرض معظم الصور بواقعية عالية."
        }
      ],
      "notebook": {
        "title": "Full-Color Systems (24-bit+)",
        "lines": [
          {
            "en": "Full-color systems use 24+ bits per pixel.",
            "ar": "أنظمة الألوان الكاملة تستخدم 24 بت فأكثر."
          },
          {
            "en": "Zooming in reveals discrete individual pixels.",
            "ar": "التكبير الشديد يُظهر البكسلات المنفصلة للصورة."
          }
        ]
      },
      "depth": {
        "title": "إيه الفرق بين 24-bit و 32-bit في أنظمة Full-Color؟",
        "paragraphs": [
          "السلايد قالت «24 (or more) bits per pixel» — ليه «or more»؟ لأن معظم الأنظمة الحديثة بتستخدم `32 bits` لكل بكسل (`RGBA`): `8` للأحمر + `8` للأخضر + `8` للأزرق + `8` لقناة رابعة اسمها `Alpha` للشفافية (`Transparency`).",
          "وفي شاشات الـ HDR الحديثة كمان بنوصل لـ `30` أو `48` بت لكل بكسل عشان نعرض تدرّجات سطوع وإضاءة أوسع بكتير."
        ]
      },
      "examSpot": {
        "tag": "Number Recall",
        "items": [
          {
            "en": "Full-color systems require: 24 (or more) bits per pixel.",
            "ar": "الرقم السحري لـ Full-Color Systems هو 24 bits per pixel (أو 32-bit لو ضفنا قناة Alpha للشفافية)."
          }
        ]
      }
    },
    {
      "num": 33,
      "title": "وظيفة الـ CPU والـ GPU في نظام الرسوميات",
      "enTitle": "The CPU and the GPU",
      "explanation": [
        "ده شرح سلايد 33: هنا السلايد بتجاوب على سؤال محوري: إيه هي بالظبط الوظيفة الرسومية للمعالج (`Graphical Function of the Processor`)؟",
        "في الأجهزة البسيطة جداً ممكن يكون في معالج واحد بس (`CPU`) بيشيل الشغل العادي بتاع الجهاز + الشغل الرسومي، لكن الوظيفة الرسومية نفسها واحدة ومحددة جداً: تحويل الأشكال الهندسية لبكسلات في الـ Frame Buffer."
      ],
      "points": [
        {
          "term": "In a simple system, there may be only one processor, the (CPU) of the system, which must do both the normal processing and the graphical processing.",
          "desc": "السطر الأول: في النظام البسيط (من غير كارت شاشة منفصل)، الـ `CPU` لوحده بيشيل الشغل العادي بتاع النظام + الشغل الرسومي مع بعض."
        },
        {
          "term": "The graphical function of the processor is to take specifications of graphical primitives and to assign values to the pixels in the frame buffer.",
          "desc": "السطر الثاني (مهم جداً للامتحان): الوظيفة الرسومية للمعالج هي إنه ياخد مواصفات الأشكال الهندسية (`Graphical Primitives` زي خط أو مثلث) ويحسب ويحط القيم اللونية للبكسلات المقابلة ليها في الـ `Frame Buffer`."
        }
      ],
      "notebook": {
        "title": "CPU & GPU Roles",
        "lines": [
          {
            "en": "Simple systems use one CPU for all tasks.",
            "ar": "الأنظمة البسيطة تستخدم CPU لكل المهام."
          },
          {
            "en": "Graphical role: map primitives to frame-buffer pixels.",
            "ar": "الوظيفة الرسومية: تحويل الأشكال لقيم بكسلات."
          }
        ]
      },
      "depth": {
        "title": "ليه بنحتاج GPU منفصل في الأجهزة الحديثة؟",
        "paragraphs": [
          "الـ `CPU` متصمم فيه عدد قليل من الأنوية القوية جداً عشان ينفذ عمليات منطقية معقدة متتالية بسرعة. إنما تلوين ملايين البكسلات على شاشة `1920 × 1080` (أكتر من `2` مليون بكسل!) محتاج ملايين الحسابات البسيطة تتعمل في نفس اللحظة بالتوازي (`Parallelism`).",
          "عشان كده الـ `GPU` فيه آلاف الأنوية الصغيرة المتخصصة اللي بتعمل عملية الـ `Rasterization` وتلوين الـ `Frame Buffer` أسرع عشرات المرات من الـ `CPU`."
        ]
      },
      "examSpot": {
        "tag": "Exact Quote MCQ",
        "items": [
          {
            "en": "Graphical function of the processor = Take specifications of graphical primitives → Assign values to pixels in the frame buffer.",
            "ar": "الجملة دي بتيجي بالنص في الامتحانات عشان تختار الوظيفة الصحيحة للمعالج الرسومي."
          }
        ]
      },
      "quiz": {
        "source": "Lecture 1 · Slide 33",
        "question": "What is the primary graphical function of the processor in a graphics system?",
        "options": [
          "To compress audio files in system memory",
          "To take specifications of graphical primitives and assign values to pixels in the frame buffer",
          "To replace the keyboard and mouse inputs",
          "To convert analog voltages into digital text"
        ],
        "correct": 1,
        "explanation": "الوظيفة الرسومية للمعالج هي بالظبط تحويل مواصفات الأوليات الهندسية (Graphical Primitives) وتعيين قيم البكسلات في الـ Frame Buffer."
      }
    },
    {
      "num": 34,
      "title": "أجهزة الإخراج وشاشة الـ CRT",
      "enTitle": "Output Devices — Cathode-Ray Tube (CRT)",
      "explanation": [
        "ده شرح سلايد 34: هنا بنفهم فكرة عمل أشهر شاشة تاريخياً في عالم الكمبيوتر وهي الـ `CRT` (Cathode-Ray Tube أو أنبوب الأشعة المهبطية).",
        "الميكانيزم كله بيتلخّص في فكرتين: شعاع إلكترونات بيخبط في طبقة فوسفور فتطلع ضوء، ومحوّلات `DAC` بتحوّل أرقام الكمبيوتر لجهود كهربائية على ألواح الانحراف `x` و `y` عشان توجّه الشعاع لأي نقطة على الشاشة."
      ],
      "points": [
        {
          "term": "Until recently, the dominant type of display (or monitor) was the cathode-ray tube (CRT).",
          "desc": "السطر الأول: لحد وقت قريب، أكتر شاشة كانت مسيطرة ومنتشرة هي الـ `CRT` (أنبوب الأشعة المهبطية)."
        },
        {
          "term": "When electrons strike the phosphor coating on the tube, light is emitted.",
          "desc": "السطر الثاني: لما الإلكترونات بتخبط في طبقة الفوسفور (`Phosphor coating`) على السطح الداخلي للأنبوب، الطبقة دي بتتوهّج وتطلع ضوء (`Light is emitted`)."
        },
        {
          "term": "The output of the computer is converted, by digital-to-analog converters, to voltages across the x and y deflection plates.",
          "desc": "السطر الثالث: خرج الكمبيوتر الرقمي بيتحول عن طريق الـ `DACs` (`Digital-to-Analog Converters`) لجهود كهربائية تناظرية على ألواح الانحراف الأفقية والرأسية (`x and y deflection plates`) عشان تحرّك الشعاع للمكان المطلوب."
        }
      ],
      "notebook": {
        "title": "Cathode-Ray Tube (CRT)",
        "lines": [
          {
            "en": "CRT was historically the dominant display monitor.",
            "ar": "كانت شاشة CRT هي الشاشة السائدة قديماً."
          },
          {
            "en": "Electrons hitting phosphor coating emit light.",
            "ar": "تصادم الإلكترونات بطبقة الفوسفور يولّد الضوء."
          },
          {
            "en": "DACs convert output into x/y deflection voltages.",
            "ar": "محوّل DAC يحوّل الإشارة لجهد يوجّه الشعاع."
          }
        ]
      },
      "depth": {
        "title": "ليه لازم DAC في شاشة الـ CRT؟",
        "paragraphs": [
          "الكمبيوتر ما بيفهمش غير `0` و `1` (إشارة `Digital`)، لكن ألواح الانحراف (`Deflection Plates`) بتعمل مجال كهربائي بيجذب أو يتنافر مع شحنة الإلكترونات السالبة، والمجال ده لازم يتغير بنعومة (`Analog Voltage`) عشان يحرّك شعاع الإلكترونات بالملّي لأي إحداثي `(x, y)` على الشاشة — وعشان كده وجود الـ `Digital-to-Analog Converter (DAC)` ضروري."
        ]
      },
      "examSpot": {
        "tag": "Hardware Mechanism",
        "items": [
          {
            "en": "What causes light in a CRT? Electrons striking the phosphor coating.",
            "ar": "الإلكترونات + طبقة الـ Phosphor = انبعاث الضوء."
          },
          {
            "en": "Role of DACs: Convert digital computer output to analog voltages across x & y deflection plates.",
            "ar": "سؤال كلاسيكي عن وظيفة الـ DACs في شاشات الـ CRT."
          }
        ]
      }
    },
    {
      "num": 35,
      "title": "الرسم التشريحي لأنبوب الـ CRT",
      "enTitle": "The Cathode-Ray Tube (CRT) Diagram",
      "explanation": [
        "ده شرح سلايد 35: دي الرسمة التشريحية اللي بتوريك أجزاء أنبوب الـ `CRT` من جوه بالترتيب من الخلف للأمام.",
        "مدفع الإلكترونات (`Electron Gun`) في الخلف يطلق الشعاع، يعدي بين ألواح التوجيه الأفقية والرأسية (`Horizontal & Vertical Deflection Plates`) في النص، لحد ما يخبط بشدة كافية في طبقة الفوسفور في الواجهة فتنوّر."
      ],
      "points": [
        {
          "term": "Light appears on the surface of the CRT when a sufficiently intense beam of electrons is directed at the phosphor.",
          "desc": "شرح السطر: الضوء بيظهر على شاشة الـ `CRT` بشرط إن شعاع الإلكترونات اللي بيخبط في الفوسفور يكون بالشدة الكافية (`Sufficiently intense`)."
        }
      ],
      "notebook": {
        "title": "CRT Diagram Parts",
        "lines": [
          {
            "en": "Electron gun shoots beam through x/y plates.",
            "ar": "مدفع الإلكترونات يطلق شعاعاً توجهه ألواح الانحراف."
          },
          {
            "en": "An intense beam hitting phosphor creates light.",
            "ar": "الشعاع القوي يضيء طبقة الفوسفور على الشاشة."
          }
        ]
      }
    },
    {
      "num": 36,
      "title": "أجهزة الإدخال في أنظمة الرسوميات",
      "enTitle": "Input Devices",
      "explanation": [
        "ده شرح سلايد 36: بعد ما شوفنا أجهزة الإخراج (`CRT`)، السلايد دي بتكلمنا عن أجهزة الإدخال (`Input Devices`) اللي بتخلّي النظام تفاعلي (`Interactive`).",
        "معظم أنظمة الرسوميات فيها كيبورد للكتابة والأوامر، ومعاه على الأقل جهاز إدخال رسومي تاني (زي الماوس أو الجويستيك أو التابلت) عشان المستخدم يقدر يشاور ويحدد مكان معين على الشاشة."
      ],
      "points": [
        {
          "term": "Most graphics systems provide a keyboard and at least one other input device.",
          "desc": "السطر الأول: معظم أنظمة الرسوميات بيكون فيها `Keyboard` ومعاه جهاز إدخال تاني على الأقل."
        },
        {
          "term": "The most common input devices are the mouse, the joystick, and the data tablet.",
          "desc": "السطر الثاني: أشهر أجهزة الإدخال الرسومية هي: الماوس (`Mouse`)، عصا التحكم (`Joystick`)، ولوح الرسم (`Data tablet`)."
        },
        {
          "term": "These devices allow a user to indicate a particular location on the display.",
          "desc": "السطر الثالث: الوظيفة الأساسية للأجهزة دي إن المستخدم يقدر يشاور ويحدد موقع معين (`Particular location`) على الشاشة."
        }
      ],
      "notebook": {
        "title": "Graphics Input Devices",
        "lines": [
          {
            "en": "Systems pair a keyboard with a pointing device.",
            "ar": "الأنظمة تجمع الكيبورد مع جهاز تأشير مكاني."
          },
          {
            "en": "Common devices: mouse, joystick, data tablet.",
            "ar": "الأشهر: الماوس وعصا التحكم ولوح الرسم."
          },
          {
            "en": "Used to indicate specific locations on display.",
            "ar": "تُستخدم لتحديد موقع معين على الشاشة."
          }
        ]
      },
      "depth": {
        "title": "إيه الفرق بين الإدخال النسبي (Relative) والمطلق (Absolute)؟",
        "paragraphs": [
          "الماوس (`Mouse`) والـ `Trackball` أجهزة نسبية (`Relative`): بتقيس مقدار الحركة من آخر مكان كنت فيه، فلو رفعت الماوس وحطيته في مكان تاني المؤشر مبيتحركش.",
          "أما لوح الرسم (`Data Tablet`) فبيشتغل غالباً بشكل مطلق (`Absolute`): كل نقطة على اللوح بتقابل نقطة ثابتة بعينها على الشاشة، وده بيدّي الرسامين دقة فائقة."
        ]
      }
    },
    {
      "num": 37,
      "title": "أشكال أجهزة الإدخال الأربعة",
      "enTitle": "Mouse, Trackball, Data Tablet & Joystick",
      "explanation": [
        "ده شرح سلايد 37: دي صور توضيحية لأشهر 4 أجهزة إدخال رسومية عشان تبقى عارف شكل واسم وطريقة عمل كل جهاز فيهم.",
        "كل جهاز منهم مصمم لسيناريو شغل معين: الاستخدام المكتبي اليومي، الأماكن الضيقة، الرسم الدقيق بالقلم، أو التحكم المستمر في المحاكيات والألعاب."
      ],
      "points": [
        {
          "term": "Mouse",
          "desc": "الماوس العادي: بيتحرّك على سطح المكتب لتحريك المؤشر على الشاشة (الأكثر شيوعاً في الاستخدام اليومي)."
        },
        {
          "term": "Trackball",
          "desc": "كرة التتبع: شبه ماوس مقلوب؛ الجهاز ثابت مكانه وإنت بتلفّ الكرة بصابعك — مثالي لما المساحة على المكتب تكون ضيقة."
        },
        {
          "term": "Data tablet",
          "desc": "لوح الرسم الرقمي بالقلم (`Stylus`): بيستخدمه الرسامين ومصممين الجرافيكس والمهندسين للرسم اليدوي بدقة وحساسية ضغط عالية."
        },
        {
          "term": "Joystick",
          "desc": "عصا التحكم: بتقيس زاوية الميل في اتجاهات متعددة — مشهورة جداً في الألعاب ومحاكيات الطيران والتحكم في الروبوتات."
        }
      ],
      "notebook": {
        "title": "4 Graphical Input Devices",
        "lines": [
          {
            "en": "Mouse moves on desk; trackball rolls in place.",
            "ar": "الماوس يتحرك بالمكتب وTrackball تدور بمكانها."
          },
          {
            "en": "Data tablet draws precisely; joystick steers motion.",
            "ar": "التابلت للرسم الدقيق وعصا التحكم للاتجاهات."
          }
        ]
      }
    },
    {
      "num": 38,
      "title": "الصور الفيزيائية والصور الاصطناعية (Synthetic Images)",
      "enTitle": "Images: Physical and Synthetic",
      "explanation": [
        "ده شرح سلايد 38: دلوقتي بنخش على القسم الرابع من المحاضرة وهو واحد من أمتع الأجزاء: إزاي الصورة أصلاً بتتكون؟ سواء صورة فيزيائية بكاميرا حقيقية (`Physical`) أو صورة اصطناعية مولّدة بالكمبيوتر (`Synthetic`).",
        "عشان الكمبيوتر يطلع صورة 3D شكلها حقيقي ومقنع، مش كفاية نرسم شكل المجسم بس — لازم نحاكي الفيزياء: الإضاءة (`Lighting`) والتظليل (`Shading`) وخصائص الخامات (`Properties of materials`)."
      ],
      "points": [
        {
          "term": "In modern systems, we want to exploit the capabilities of the software and hardware to create realistic images of computer-generated three dimensional objects.",
          "desc": "السطر الأول: في الأنظمة الحديثة بنستغل قوة الـ `Software` والـ `Hardware` عشان نولّد صور واقعية لأجسام 3D معمولة بالكمبيوتر (`Synthetic Images`)."
        },
        {
          "term": "This task involves many aspects of image formation, such as lighting, shading, and properties of materials.",
          "desc": "السطر الثاني: عشان الصورة تطلع واقعية لازم نهتم بجوانب تكوين الصورة زي: الإضاءة (`Lighting`)، التظليل (`Shading`)، وخصائص الخامات (`Properties of materials`)."
        }
      ],
      "notebook": {
        "title": "Synthetic Images & Realism",
        "lines": [
          {
            "en": "Graphics creates realistic 3D synthetic images.",
            "ar": "الرسوميات تولّد صوراً اصطناعية واقعية 3D."
          },
          {
            "en": "Realism needs lighting, shading, and materials.",
            "ar": "الواقعية تعتمد على الإضاءة والتظليل والخامات."
          }
        ]
      },
      "depth": {
        "title": "الفرق بين Physical Image و Synthetic Image",
        "paragraphs": [
          "الصورة الفيزيائية (`Physical Image`) بتتكوّن طبيعياً في الواقع: فوتونات ضوء حقيقية بتخبط في جسم حقيقي وتنعكس وتدخل عدسة كاميرا أو عينك.",
          "أما الصورة الاصطناعية (`Synthetic Image`) فبنحاكي فيها نفس القوانين الفيزيائية بالمعادلات الرياضية جوه الكمبيوتر — يعني بنعمل جسم افتراضي، كاميرا افتراضية، وضوء افتراضي ونحسب الضوء المنعكس بالمعادلات."
        ]
      }
    },
    {
      "num": 39,
      "title": "أهم كيانين في تكوين الصورة: Object و Viewer",
      "enTitle": "Objects and Viewers",
      "explanation": [
        "ده شرح سلايد 39: السلايد دي بتحط أول قاعدة أساسية في علم تكوين الصور: عشان تتكوّن أي صورة في الدنيا (سواء فيزيائية أو على الكمبيوتر)، لازم يكون موجود كيانين مفيش غنى عنهم: جسم بنصوره (`Object`) ومشاهد أو كاميرا بتبص عليه (`Viewer`).",
        "وبتوضحلك كمان إننا في الكمبيوتر بنبني الأجسام من أوليات هندسية بسيطة (`Geometric Primitives`) زي النقط والخطوط والمضلعات."
      ],
      "points": [
        {
          "term": "Two basic entities must be part of any image-formation process: Object and Viewer.",
          "desc": "السطر الأول: الكيانان الأساسيان في أي عملية تكوين صورة هما الـ `Object` والـ `Viewer`."
        },
        {
          "term": "We form objects by specifying the positions in space of various geometric primitives, such as points, lines, and polygons.",
          "desc": "السطر الثاني: بنبني الـ `Objects` في الكمبيوتر عن طريق تحديد إحداثيات الأوليات الهندسية (`Geometric Primitives`) في الفراغ، زي النقاط (`Points`) والخطوط (`Lines`) والمضلعات (`Polygons`)."
        },
        {
          "term": "To form an image, we must have someone or something that is viewing our objects.",
          "desc": "السطر الثالث: وجود الأجسام لوحدها في الفضاء مش بيكوّن صورة — لازم يكون في شخص أو كاميرا (`Viewer`) بتبص عليها."
        }
      ],
      "notebook": {
        "title": "Objects & Viewers",
        "lines": [
          {
            "en": "Image formation needs an Object and a Viewer.",
            "ar": "تكوين الصورة يتطلب كيانين: الجسم والمشاهد."
          },
          {
            "en": "Objects are built from geometric primitives.",
            "ar": "الأجسام تُبنى من أشكال هندسية أولية."
          },
          {
            "en": "Primitives include points, lines, and polygons.",
            "ar": "الأشكال الأولية: النقاط والخطوط والمضلعات."
          }
        ]
      },
      "depth": {
        "title": "إزاي بنعمل شكل كروي أو وش إنسان من مضلعات مسطّحة؟",
        "paragraphs": [
          "الـ `GPU` سريع جداً في رسم المثلثات (`Polygons`). عشان كده لو عايزين نرسم كرة ناعمة أو شخصية في لعبة، بنقرّب سطحها باستخدام آلاف أو ملايين المثلثات الصغيرة جداً المتلاصقة مع بعضها (`Polygon Mesh`).",
          "وكل ما عدد المثلثات زاد وصغر حجمها، كل ما السطح بان ناعم ودائري تماماً للعين."
        ]
      },
      "examSpot": {
        "tag": "Core Exam Fact",
        "items": [
          {
            "en": "Two basic entities in any image-formation process: Object and Viewer.",
            "ar": "سؤال Complete أو MCQ مضمون — احفظ الكلمتين."
          },
          {
            "en": "Examples of geometric primitives: Points, Lines, Polygons.",
            "ar": "خلي بالك برضه من أمثلة الـ Geometric Primitives."
          }
        ]
      }
    },
    {
      "num": 40,
      "title": "المُشاهد (Viewer) هو اللي بيحدد شكل الصورة",
      "enTitle": "Image Seen by Three Different Viewers",
      "explanation": [
        "ده شرح سلايد 40: الصورة هنا بتوضح مبدأ مهم جداً في الرسوميات ثلاثية الأبعاد وهو استقلالية المشهد عن الكاميرا.",
        "عندنا نفس الـ `Object` بالظبط ثابت في الفراغ، لكن 3 مشاهدين (`3 Different Viewers`) بيبصوا عليه من 3 أماكن وزوايا مختلفة — والنتيجة إن كل واحد فيهم بيشوف صورة 2D مختلفة تماماً!"
      ],
      "points": [
        {
          "term": "It is the viewer that forms the image of our objects.",
          "desc": "الجملة الأساسية: الـ `Viewer` هو المسؤول عن تشكيل صورة الأجسام، وبالتالي تغيير مكانه أو زاويته بيغيّر الصورة الناتجة تماماً حتى لو الأجسام ماتحرّكتش."
        }
      ],
      "notebook": {
        "title": "Role of the Viewer",
        "lines": [
          {
            "en": "The viewer (camera) forms the final image.",
            "ar": "المشاهد (الكاميرا) هو من يكوّن الصورة."
          },
          {
            "en": "Different viewers see different views of one object.",
            "ar": "كل زاوية كاميرا تعطي صورة مختلفة لنفس الجسم."
          }
        ]
      },
      "depth": {
        "title": "ليه بنفصل تعريف الـ Objects عن تعريف الـ Camera؟",
        "paragraphs": [
          "الفصل ده هو حجر الأساس في نموذج الكاميرا الاصطناعية (`Synthetic-Camera Model`) اللي هيتكرر معانا في سلايد 58. تخيل لو بتلعب لعبة 3D وكل ما تحرّك الماوس عشان تبص يمين كنت مضطر تعيد بناء المباني والشوارع من الأول!",
          "بفضل الفصل ده، المشهد ثابت في مكانه وإحنا بس بنغيّر بارامترات الـ `Viewer` (مكانه واتجاهه) والـ GPU يولّد الصورة الجديدة فوراً."
        ]
      }
    },
    {
      "num": 41,
      "title": "أهمية الضوء وخصائص الأسطح في تكوين الصورة",
      "enTitle": "Light and Images",
      "explanation": [
        "ده شرح سلايد 41: طيب تخيل جبنا `Object` وجبنا `Viewer`، بس طفينا النور تماماً في الأوضة! النتيجة هتكون صورة سودا بالكامل ومفيش أي حاجة باينة.",
        "عشان كده السلايد بتضيف عنصرين حاسمين فوق الـ Object والـ Viewer: مصدر الضوء (`Light Source`) وخصائص سطح الجسم (`Surface Properties`) اللي بتحدد إزاي اللون بيتكوّن في الصورة."
      ],
      "points": [
        {
          "term": "If there is no light source, the objects would be dark, and there would be nothing visible in our image.",
          "desc": "السطر الأول: لو مفيش `Light Source`، الأجسام هتكون ضلمة ومفيش أي حاجة هتظهر في الصورة."
        },
        {
          "term": "We must indicate how the color enters the picture or what the effects of the surface properties of the objects are.",
          "desc": "السطر الثاني: لازم نحدد إزاي اللون بيدخل الصورة وتأثير خصائص سطح الجسم (هل السطح لامع بيعكس الضوء، ولا مطفي بيمتصه، ولونه الأساسي إيه)."
        }
      ],
      "notebook": {
        "title": "Light & Surface Properties",
        "lines": [
          {
            "en": "Without light, objects stay dark and invisible.",
            "ar": "بدون مصدر ضوء تبقى الأجسام مظلمة ومختفية."
          },
          {
            "en": "Color depends on light and surface properties.",
            "ar": "اللون يعتمد على الضوء وخصائص سطح الجسم."
          }
        ]
      },
      "depth": {
        "title": "إيه هي أهم 3 تفاعلات بين الضوء وسطح الجسم؟",
        "paragraphs": [
          "لما شعاع ضوء يخبط في سطح جسم، ممكن يحصل تلات حاجات (أو خليط منهم): الامتصاص (`Absorption`) اللي بيحدد اللون اللي اختفى، والانعكاس المنتشر (`Diffuse Reflection`) على الأسطح المطفية زي الورق والخشب، والانعكاس اللامع (`Specular Reflection`) اللي بيعمل لمعة واضحة على الأسطح الملساء زي المعدن والبلاستيك والزجاج."
        ]
      }
    },
    {
      "num": 42,
      "title": "مشهد الكاميرا مع الجسم ومصدر الضوء",
      "enTitle": "Camera System with Object and Light Source",
      "explanation": [
        "ده شرح سلايد 42: الرسمة هنا بتجمعلك عناصر المشهد الفيزيائي الكاملة في صورة واحدة واضحة: مصدر الضوء، الجسم، والكاميرا.",
        "بتوريك المسار الفيزيائي الفعلي للضوء: الأشعة بتطلع من الـ `Light Source` تخبط في سطح الـ `Object` وتنعكس منه في كل الاتجاهات، والجزء اللي بيدخل عدسة الكاميرا هو اللي بيكوّن الصورة على الفيلم."
      ],
      "points": [
        {
          "term": "A camera system with an object and a light source",
          "desc": "مسار الضوء الفيزيائي: `Light Source → Object Surface (Reflection) → Camera Lens → Image`."
        }
      ],
      "notebook": {
        "title": "Light Ray Path",
        "lines": [
          {
            "en": "Light leaves source, hits object, enters camera.",
            "ar": "الضوء ينبعث وينعكس عن الجسم ويدخل الكاميرا."
          },
          {
            "en": "Graphics often traces rays backwards from camera.",
            "ar": "الجرافيكس يتتبع الأشعة عكسياً من الكاميرا للمشهد."
          }
        ]
      },
      "depth": {
        "title": "إزاي الصورة دي بتمهّد لتقنية Ray Tracing؟",
        "paragraphs": [
          "الرسمة دي بتوضح فكرة تتبّع الأشعة (`Ray Tracing`): في الفيزياء الأشعة بتمشي من اللمبة ← الجسم ← العين (`Forward Ray Tracing`).",
          "لكن في البرمجة عشان نختصر ملايين الحسابات الضائعة، بنمشي بالعكس (`Backward Ray Tracing`): لكل بكسل على شاشة الكاميرا، بنطلق شعاع للخارج ونشوف أول جسم يخبط فيه، وبعدين نسأل: هل النقطة دي شايفة مصدر الضوء ولا في الضل؟"
        ]
      }
    },
    {
      "num": 43,
      "title": "الطيف الكهرومغناطيسي حسب طاقة الفوتون",
      "enTitle": "Electromagnetic Spectrum by Photon Energy",
      "explanation": [
        "ده شرح سلايد 43: الرسمة دي بتوريك الطيف الكهرومغناطيسي بالكامل (`Electromagnetic Spectrum`) متقسم حسب طاقة الفوتون الواحد (بوحدة `Electron Volts - eV`).",
        "الرسالة الأهم في السلايد دي إن الضوء اللي عينينا بتشوفه (`Visible Light`) مش حاجة منفصلة عن موجات الراديو والأشعة السينية — هو مجرد شريط رفيع جداً في نص الطيف الكهرومغناطيسي!"
      ],
      "points": [
        {
          "term": "High Photon Energy (Left): Gamma rays → X-rays → Ultraviolet",
          "desc": "الناحية الشمال: موجات طاقتها عالية جداً (تصل لـ `10^6 eV`) وطولها الموجي قصير جداً، زي أشعة جاما وإكس والأشعة فوق البنفسجية."
        },
        {
          "term": "Middle Narrow Band: Visible Light",
          "desc": "الشريط الضيّق في النص: ده بس النطاق اللي عين الإنسان بتستجيب ليه وبيشتغل عليه الـ `Computer Graphics`."
        },
        {
          "term": "Low Photon Energy (Right): Infrared → Microwaves → Radio waves",
          "desc": "الناحية اليمين: موجات طاقتها أقل (تنزل لحد `10^-9 eV`) وطولها الموجي طويل زي الأشعة تحت الحمراء والميكروويف وموجات الراديو."
        }
      ],
      "notebook": {
        "title": "Electromagnetic Spectrum",
        "lines": [
          {
            "en": "High energy: Gamma, X-rays, Ultraviolet.",
            "ar": "طاقة عالية: أشعة جاما وإكس وفوق بنفسجية."
          },
          {
            "en": "Low energy: Infrared, Microwaves, Radio waves.",
            "ar": "طاقة منخفضة: تحت حمراء وميكروويف وراديو."
          },
          {
            "en": "Visible light is a narrow band between them.",
            "ar": "الضوء المرئي شريط ضيق بالمنتصف بينهما."
          }
        ]
      },
      "depth": {
        "title": "إزاي تحفظ ترتيب الطيف الكهرومغناطيسي من غير ما تنساه؟",
        "paragraphs": [
          "افتكر الشريط المرئي (`Visible`) في النص، وحواليه توأمين سهلين جداً: على شمال البنفسجي (`Violet`) تيجي فوق البنفسجية (`Ultraviolet`)، وعلى يمين الأحمر (`Red`) تيجي تحت الحمراء (`Infrared`).",
          "بعد فوق البنفسجية بتعلى الطاقة أكتر: أشعة إكس (`X-rays`) ثم جاما (`Gamma rays`). وبعد تحت الحمراء بتقل الطاقة أكتر: الميكروويف (`Microwaves`) ثم الراديو (`Radio waves`)."
        ]
      }
    },
    {
      "num": 44,
      "title": "مدى الطول الموجي للضوء المرئي (350–780 nm)",
      "enTitle": "Visible Spectrum Wavelength Range",
      "explanation": [
        "ده شرح سلايد 44: هنا أهم رقم في جزء الضوء والطيف ولازم تحفظه كويس جداً للامتحان!",
        "الطيف المرئي (`Visible Spectrum`) — اللي بنسميه الضوء المرئي (`Visible Light`) — طوله الموجي محصور ما بين `350` و `780` نانومتر (`nm`). أي موجة أقصر من `350 nm` أو أطول من `780 nm` عين الإنسان متقدرش تشوفها."
      ],
      "points": [
        {
          "term": "The visible spectrum, which has wavelengths in the range of 350 to 780 nanometers (nm), is called (visible) light.",
          "desc": "السطر الأساسي: الطول الموجي للضوء المرئي محصور بين `350 nm` (ناحية البنفسجي والأزرق) و `780 nm` (ناحية الأحمر)."
        }
      ],
      "notebook": {
        "title": "Visible Light Range",
        "lines": [
          {
            "en": "Visible light spans 350 to 780 nanometers (nm).",
            "ar": "الطول الموجي للضوء المرئي: 350 إلى 780 نانومتر."
          },
          {
            "en": "Violet/Blue are shorter (~350); Red is longer (~780).",
            "ar": "البنفسجي والأزرق أقصر، والأحمر أطول موجة."
          }
        ]
      },
      "depth": {
        "title": "إيه علاقة الرقم ده بالـ Computer Graphics؟",
        "paragraphs": [
          "لأن عين الإنسان ما بتستجيبش غير للنطاق الضيق ده (`350–780 nm`)، فالشاشات وأنظمة الألوان في الكمبيوتر بتركّز بس على محاكاة استجابة العين داخل النطاق ده باستخدام 3 ألوان أساسية (`RGB`: أحمر وأخضر وأزرق)، ومش محتاجة تضيع طاقة في توليد أشعة فوق بنفسجية أو تحت حمراء."
        ]
      },
      "examSpot": {
        "tag": "Must-Memorize Number",
        "items": [
          {
            "en": "Visible spectrum wavelength range = 350 to 780 nanometers (nm).",
            "ar": "احفظ الرقمين 350 و 780 والوحدة nanometers (nm) كويس جداً لأنها بتيجي في الـ MCQ."
          }
        ]
      },
      "quiz": {
        "source": "Lecture 1 · Slide 44",
        "question": "The visible spectrum (visible light) has wavelengths in the range of:",
        "options": [
          "10 to 100 nm",
          "350 to 780 nm",
          "1000 to 2500 nm",
          "1 to 50 meters"
        ],
        "correct": 1,
        "explanation": "الطيف المرئي (Visible Light) يقع في المدى من 350 إلى 780 نانومتر."
      }
    },
    {
      "num": 45,
      "title": "أنظمة التصوير: الكاميرا المثقوبة والعين البشرية",
      "enTitle": "Imaging Systems",
      "explanation": [
        "ده شرح سلايد 45: كده خلّصنا كلام عن الضوء، وهنبدأ القسم الخامس من المحاضرة: إزاي بنبني أنظمة التصوير (`Imaging Systems`)؟",
        "عشان نعرف نصمم كاميرا افتراضية جوه الكمبيوتر، الدكتور بيقدّم لنا نموذجين حقيقيين ندرسهم بالتفصيل: الكاميرا المثقوبة (`Pinhole Camera`) عشان نفهم هندسة الإسقاط، والنظام البصري البشري (`Human Visual System`) عشان نفهم الإدراك والألوان والدقة."
      ],
      "points": [
        {
          "term": "We now introduce two imaging systems: The pinhole camera & The human visual system.",
          "desc": "السطر الأول: النظامين اللي هندرسهم دلوقتي هما الـ `Pinhole Camera` والـ `Human Visual System`."
        },
        {
          "term": "The pinhole camera is a simple example of an imaging system that will enable us to understand the functioning of cameras and of other optical imagers.",
          "desc": "السطر الثاني: بنبدأ بالـ `Pinhole Camera` لأنها أبسط نموذج بيفهمنا إزاي الكاميرات وأي جهاز بصري بيشتغل من غير تعقيد انكسار العدسات."
        }
      ],
      "notebook": {
        "title": "Two Imaging Systems",
        "lines": [
          {
            "en": "1. Pinhole camera: simple geometric optics model.",
            "ar": "1. الكاميرا المثقوبة: نموذج هندسي بسيط للتصوير."
          },
          {
            "en": "2. Human visual system: biological imaging model.",
            "ar": "2. النظام البصري البشري: نظام التصوير الطبيعي."
          }
        ]
      },
      "depth": {
        "title": "ليه بنبدأ بالـ Pinhole Camera بدل كاميرا حديثة بعدسات؟",
        "paragraphs": [
          "الكاميرات الحديثة فيها عدسات معقدة بتعمل انكسار للضوء وتشوهات بصرية وحدود للتركيز (`Depth of Field`).",
          "أما الكاميرا المثقوبة ففيها ثقب متناهي الصغر بيعدّي منه شعاع واحد بس من كل نقطة في العالم في خط مستقيم تماماً — فبتتحوّل المشكلة الفيزيائية لمسألة هندسة بسيطة جداً (تشابه مثلثين!) نقدر نحطها مباشرة في كود الـ 3D."
        ]
      }
    },
    {
      "num": 46,
      "title": "تركيب الكاميرا المثقوبة (The Pinhole Camera)",
      "enTitle": "The Pinhole Camera Structure",
      "explanation": [
        "ده شرح سلايد 46: الكاميرا المثقوبة فكرتها عبقرية وبسيطة جداً: صندوق مقفول ومعتم فيه ثقب صغير جداً (`Pinhole`) في منتصف أحد جوانبه.",
        "وعلى الجدار الداخلي المقابل للثقب مباشرة محطوط مستوى الفيلم (`Film Plane`) على مسافة ثابتة اسمها `d` من الثقب — المسافة `d` دي هي اللي بتقابل البُعد البؤري (`Focal Length`) في الكاميرات الحديثة."
      ],
      "points": [
        {
          "term": "A pinhole camera is a box with a small hole in the center of one side of the box.",
          "desc": "السطر الأول: صندوق معتم فيه ثقب صغير جداً (`Pinhole`) في منتصف أحد جوانبه."
        },
        {
          "term": "The film is placed inside the box on the side opposite the pinhole.",
          "desc": "السطر الثاني: الفيلم (`Film`) محطوط جوه الصندوق على الجدار المقابل للثقب مباشرة عشان يستقبل الأشعة ويكوّن الصورة."
        },
        {
          "term": "The film plane is located a distance d from the pinhole.",
          "desc": "السطر الثالث: المسافة بين الثقب ومستوى الفيلم اسمها `d` (ودي اللي بتحدد البُعد البؤري `Focal Length` وعمق الصندوق)."
        }
      ],
      "notebook": {
        "title": "Pinhole Camera Structure",
        "lines": [
          {
            "en": "Closed box with a tiny hole on one side.",
            "ar": "صندوق مغلق به ثقب صغير في منتصف وجهه."
          },
          {
            "en": "Film plane sits opposite at focal distance d.",
            "ar": "الفيلم بالجهة المقابلة على بُعد مسافة d."
          }
        ]
      },
      "depth": {
        "title": "إيه ميزة وعيب الثقب الصغير جداً في الكاميرا الحقيقية؟",
        "paragraphs": [
          "الميزة العبقرية للـ `Pinhole Camera` إن كل الأجسام القريبة والبعيدة بتطلع واضحة وفي بؤرة التركيز (`Infinite Depth of Field`) من غير أي عدسات!",
          "لكن العيب في العالم الحقيقي إن الثقب الصغير بيدخّل كمية ضوء قليلة جداً فالصورة بتكون خافتة وتحتاج زمن تعريض طويل. في الكمبيوتر بقى معندناش مشكلة الإضاءة الخافتة، فبنستخدم نموذج الـ Pinhole الرياضي بكل سهولة!"
        ]
      }
    },
    {
      "num": 47,
      "title": "معادلات الإسقاط في الكاميرا المثقوبة (+ تنبيه غلطة السلايد!)",
      "enTitle": "Pinhole Camera Projection Equations",
      "explanation": [
        "ده شرح سلايد 47: هنا أهم جزء رياضي في المحاضرة الأولى كلها! لو عندنا نقطة في الفضاء ثلاثي الأبعاد إحداثياتها `(x, y, z)` قدام الكاميرا المثقوبة، عايزين نحسب هتظهر فين بالظبط على الفيلم عند `(x_p, y_p, z_p)`.",
        "بنجيب الإحداثيات دي بسهولة بتشابه المثلثات، وبتطلع معادلات المنظور الشهيرة — وخلّي بالك فيه غلطة مطبعية مشهورة في السلايد الأصلية (كرّرت `y_p` مرتين بدل `x_p`) هننبّهك عليها عشان متغلطش فيها!"
      ],
      "points": [
        {
          "term": "we find that the y coordinate of the image is at yp, where: yp = - y / (z / d)",
          "desc": "المعادلة الأولى (من المنظور الجانبي `Side View`): الإحداثي الرأسي على الفيلم `y_p = -y / (z / d)` — يعني سالب `(y × d) / z`."
        },
        {
          "term": "A similar calculation, using a top view, yields: xp = - x / (z / d)  [Typo in slide printed yp!]",
          "desc": "المعادلة الثانية (من المنظور العلوي `Top View`): نفس الحساب بالظبط بيدينا الإحداثي الأفقي `x_p = -x / (z / d)`. السلايد الأصلية غلطت وكتبت `yp` تاني، لكن الصح رياضياً هو `x_p`!"
        },
        {
          "term": "Film plane z coordinate: zp = - d",
          "desc": "الإحداثي التالت: بما إن الفيلم ورا الثقب بمسافة `d` في الاتجاه السالب لمحور `z`، فأي نقطة على الفيلم عندها `z_p = -d`."
        }
      ],
      "notebook": {
        "title": "Pinhole Projection Equations",
        "lines": [
          {
            "isGroup": true,
            "en": "3 Pinhole Projection Equations:",
            "ar": "معادلات الإسقاط الثلاثة:"
          },
          {
            "en": "xp = -x/(z/d) from the top view.",
            "ar": "من المنظور العلوي: xp = -x/(z/d)."
          },
          {
            "en": "yp = -y/(z/d) from the side view.",
            "ar": "من المنظور الجانبي: yp = -y/(z/d)."
          },
          {
            "en": "zp = -d (constant depth on the film plane).",
            "ar": "عمق الفيلم ثابت دائماً عند zp = -d."
          },
          {
            "endGroup": true,
            "en": "Minus inverts image; /z shrinks distant objects.",
            "ar": "السالب يقلب الصورة والقسمة على z تصغّر البعيد."
          }
        ]
      },
      "depth": {
        "title": "ليه في إشارة سالب وليه بنقسم على z؟",
        "paragraphs": [
          "أولاً: الإشارة السالبة (`-`) معناها إن الصورة اللي بتتكوّن على الفيلم بتطلع مقلوبة (فوق تحت ويمين شمال)! لأن الشعاع اللي جاي من فوق (`+y`) بيعدي من الثقب عند `(0, 0, 0)` ويكمّل لتحت (`-y_p`).",
          "ثانياً: القسمة على `z` (المسافة بين الجسم والكاميرا) هي السر ورا المنظور الحقيقي (`Perspective`): كل ما الجسم يبعد عنك (`z` تكبر)، ناتج القسمة بيصغر، فالجسم يبان أصغر في الصورة — زي شريط القطر اللي بيبان بيقرب من بعضه في الأفق!",
          "ثالثاً: خلّي بالك من غلطة سلايد 47 — الدكتور كرر معادلة `yp` مرتين بالغلط، ففي الامتحان لو سأل على `Top View` يبقى المقصود `x_p = -x / (z / d)`."
        ],
        "formula": "x_p = -x / (z / d)   ,   y_p = -y / (z / d)   ,   z_p = -d"
      },
      "examSpot": {
        "tag": "Equation & Calculation",
        "items": [
          {
            "en": "Formulas: xp = -x / (z/d) , yp = -y / (z/d) , zp = -d",
            "ar": "احفظ المعادلات الـ 3 بالإشارة السالبة عشان المسائل أو الـ MCQ."
          },
          {
            "en": "Why is there a minus sign? Because the projected image on the film is inverted.",
            "ar": "سؤال فهم مهم: الإشارة السالبة سببها إن الصورة المتكوّنة مقلوبة."
          }
        ]
      },
      "quiz": {
        "source": "Lecture 1 · Slides 47–49",
        "question": "In a pinhole camera with film plane at z = -d, a 3D point (x, y, z) projects to (xp, yp, zp) where:",
        "options": [
          "xp = x / (z/d), yp = y / (z/d), zp = d",
          "xp = -x / (z/d), yp = -y / (z/d), zp = -d",
          "xp = -x · z / d, yp = -y · z / d, zp = -d",
          "xp = x + d, yp = y + d, zp = z - d"
        ],
        "correct": 1,
        "explanation": "بتشابه المثلثات بنطلع xp = -x/(z/d) و yp = -y/(z/d) والفيلم عند zp = -d."
      }
    },
    {
      "num": 48,
      "title": "الرسم ثلاثي الأبعاد للكاميرا المثقوبة",
      "enTitle": "Pinhole Camera (3D View)",
      "explanation": [
        "ده شرح سلايد 48: الرسمة دي بتوريك الصندوق ونظام الإحداثيات في الـ 3D عشان تتخيل المعادلات اللي فاتت بصرياً.",
        "نقطة الأصل `(0, 0, 0)` محطوطة بالظبط عند الثقب، الجسم في الفضاء قدام الكاميرا عند `(x, y, z)` في اتجاه `+z`، والشعاع بيمشي في خط مستقيم عبر الثقب لحد ما يخبط في الفيلم الخلفي عند `(x_p, y_p, -d)`."
      ],
      "points": [
        {
          "term": "Origin (0, 0, 0) at the Pinhole",
          "desc": "محاور `x` و `y` و `z` بتتقاطع عند الثقب بالظبط (مركز الإسقاط)."
        },
        {
          "term": "Object Point (x, y, z) → Projected Point (xp, yp, zp)",
          "desc": "الشعاع ماشي خط مستقيم من النقطة في العالم الخارجي عبر نقطة الأصل لحد ما يقطع مستوى الفيلم الخلفي."
        },
        {
          "term": "Box Depth = d",
          "desc": "عمق الصندوق هو المسافة `d` بين الثقب ومستوى الفيلم الخلفي الموجود عند `z = -d`."
        }
      ],
      "notebook": {
        "title": "Pinhole 3D Coordinates",
        "lines": [
          {
            "en": "Origin (0, 0, 0) sits right at the pinhole.",
            "ar": "نقطة الأصل (0,0,0) تقع عند الثقب تماماً."
          },
          {
            "en": "Object is at +z; inverted image lands at z = -d.",
            "ar": "الجسم عند +z والصورة المقلوبة عند z = -d."
          }
        ]
      },
      "depth": {
        "title": "إزاي بنخلص من الصورة المقلوبة في الكاميرا البرمجية؟",
        "paragraphs": [
          "في الكاميرا الحقيقية الصورة بتتقلب على الفيلم (زي ما العين كمان بتستقبلها مقلوبة والمخ بيعدلها). لكن في الكاميرا الافتراضية جوه الكمبيوتر، نقدر ببساطة نحط مستوى الإسقاط قدام نقطة الأصل عند `z = +d` بدل `-d`!",
          "بكده الإشارة السالبة بتختفي وتطلع الصورة معدولة على طول من غير ما نحتاج نقلبها بعدين."
        ]
      }
    },
    {
      "num": 49,
      "title": "المنظور الجانبي للكاميرا المثقوبة (إثبات القانون)",
      "enTitle": "Side View of the Pinhole Camera",
      "explanation": [
        "ده شرح سلايد 49: ده الإثبات الهندسي السهل جداً لمعادلات سلايد 47! لما تبص على الكاميرا من الجنب (المستوى `y-z` فقط)، هتلاقي مثلثين قائمين متشابهين متقابلين بالرأس عند الثقب.",
        "ومن تشابه المثلثين بنستنتج معادلة `y_p` في سطر واحد، وبنفس الطريقة تماماً من المنظور العلوي (`x-z`) بنجيب معادلة `x_p`."
      ],
      "points": [
        {
          "term": "Right Triangle (Outside): height = y, base = z",
          "desc": "المثلث اللي برّه الكاميرا (ناحية الجسم): ارتفاعه الرأسي `y` وقاعدته الأفقية `z`."
        },
        {
          "term": "Left Triangle (Inside): height = yp, base = -d",
          "desc": "المثلث اللي جوه الكاميرا (ناحية الفيلم): ارتفاعه `y_p` وقاعدته `-d` (في الاتجاه السالب لمحور `z`)."
        },
        {
          "term": "Similar Triangles: yp / (-d) = y / z  ⇒  yp = -y / (z / d)",
          "desc": "لأن المثلثين متشابهين (زاوية قائمة + زاويتين متقابلتين بالرأس عند الثقب)، فنسبة الأضلاع المتناظرة متساوية ومنها بيطلع القانون فوراً!"
        }
      ],
      "notebook": {
        "title": "Similar Triangles Proof",
        "lines": [
          {
            "en": "Side view forms two similar right triangles.",
            "ar": "المنظور الجانبي يكوّن مثلثين قائمين متشابهين."
          },
          {
            "en": "Similar triangles: yp/(-d) = y/z gives yp = -y/(z/d).",
            "ar": "من التشابه yp/(-d) = y/z نصل لمعادلة yp."
          }
        ]
      },
      "depth": {
        "title": "إزاي نتأكد إن القانون منطقي بالأرقام؟",
        "paragraphs": [
          "جرّب تختبر الحالتين دول بعقلك: لو الجسم ضاعف بُعده عن الكاميرا (يعني `z` بقت `2z`)، هتلاقي `y_p` قلّت للنص — فعلاً الجسم البعيد يبان نص الحجم!",
          "ولو كبّرنا البُعد البؤري `d` للضعف (`2d`)، هتلاقي `y_p` اتضاعفت — فعلاً تكبير الـ Focal Length بيعمل Zoom In ويكبّر الجسم في الكادر!"
        ],
        "formula": "y_p / (-d) = y / z   ⇒   y_p = -(y · d) / z = -y / (z / d)"
      }
    },
    {
      "num": 50,
      "title": "رسم مواصفات الكاميرا (COP و w × h)",
      "enTitle": "Camera Specifications Diagram",
      "explanation": [
        "ده شرح سلايد 50: الرسمة دي بتشرحلك عملياً إيه البارامترات اللي بتتحكم في لقطة أي كاميرا وهي راكبة على حامل (`Tripod`) في الفضاء ثلاثي الأبعاد.",
        "بتركّز على 3 حاجات واضحة على الرسمة: موقع مركز الإسقاط (`COP`)، الـ 3 أسهم اللي بيلفّوا الكاميرا حوالين محاورها (الاتجاه)، وأبعاد شباك الفيلم (`w × h`)."
      ],
      "points": [
        {
          "term": "COP (Center of Projection)",
          "desc": "النقطة اللي بتتجمع عندها أشعة الإسقاط — يعني موقع عدسة/ثقب الكاميرا في الفضاء ثلاثي الأبعاد."
        },
        {
          "term": "3 Rotation Arrows around X, Y, Z axes",
          "desc": "أسهم الدوران التلاتة بتمثل اتجاه وتوجيه الكاميرا (`Orientation`) في الفضاء."
        },
        {
          "term": "Film Plane Dimensions (w × h)",
          "desc": "عرض (`w`) وارتفاع (`h`) الفيلم اللي بيحددوا كادر الصورة ونسبة الأبعاد (`Aspect Ratio = w / h`)."
        }
      ],
      "notebook": {
        "title": "Camera Diagram Parameters",
        "lines": [
          {
            "en": "COP (Center of Projection): camera 3D position.",
            "ar": "COP: مركز الإسقاط وموقع الكاميرا ثلاثي الأبعاد."
          },
          {
            "en": "Three rotation axes define camera orientation.",
            "ar": "3 محاور دوران تحدد اتجاه وميل الكاميرا."
          },
          {
            "en": "Film plane (w × h) sets framing and aspect ratio.",
            "ar": "أبعاد الفيلم (w × h) تحدد الكادر ونسبة العرض."
          }
        ]
      },
      "depth": {
        "title": "العلاقة بين حجم الفيلم (w × h) وزاوية الرؤية (Field of View)",
        "paragraphs": [
          "زاوية مجال الرؤية (`Field of View - FOV`) بتتحدد بحاجتين مع بعض: حجم الفيلم (`w × h`) والبُعد البؤري (`d`).",
          "لو ثبتنا `d` وكبّرنا الفيلم `w × h` بنشوف مساحة أوسع من المشهد، ولو ثبتنا حجم الفيلم وصغّرنا `d` برضه زاوية الرؤية بتوسع (عدسة Wide-Angle)!"
        ]
      }
    },
    {
      "num": 51,
      "title": "المواصفات الأربعة الأساسية لتعريف الكاميرا",
      "enTitle": "Four Necessary Camera Specifications",
      "explanation": [
        "ده شرح سلايد 51: السلايد دي بتلخّص الرسمة اللي في سلايد 50 في قائمة واضحة ومباشرة من 4 مواصفات أساسية (`Four Necessary Specifications`) لازم تحددهم لأي كاميرا سواء حقيقية أو افتراضية في كود الـ 3D.",
        "احفظ الأربعة عناوين بالإنجليزي بالظبط لأنهم من الأسئلة المضمونة جداً في الامتحانات."
      ],
      "points": [
        {
          "term": "1. Position",
          "desc": "الموقع: الكاميرا واقفة فين في الـ 3D (إحداثيات الـ `COP`: `x, y, z`)."
        },
        {
          "term": "2. Orientation",
          "desc": "الاتجاه: الكاميرا باصة ناحية إيه وميولها إزاي حوالين المحاور التلاتة."
        },
        {
          "term": "3. Focal length",
          "desc": "البُعد البؤري (`d`): اللي بيتحكم في التكبير (`Zoom`) وزاوية مجال الرؤية (`Field of View`)."
        },
        {
          "term": "4. Film plane",
          "desc": "مستوى الفيلم: حجم وشكل الكادر (`w × h`) اللي الصورة بتتسقط وتترسم عليه."
        }
      ],
      "notebook": {
        "title": "4 Camera Specifications",
        "lines": [
          {
            "en": "1. Position: where the camera is located.",
            "ar": "1. الموقع (Position): مكان الكاميرا بالمشهد."
          },
          {
            "en": "2. Orientation: camera direction and tilt.",
            "ar": "2. الاتجاه (Orientation): وجهة وميل الكاميرا."
          },
          {
            "en": "3. Focal length (d): controls zoom and FOV.",
            "ar": "3. البُعد البؤري (d): يتحكم بالتقريب وزاوية الرؤية."
          },
          {
            "en": "4. Film plane: image rectangle size (w × h).",
            "ar": "4. مستوى الفيلم: أبعاد وشكل مستطيل الصورة."
          }
        ]
      },
      "depth": {
        "title": "إزاي البُعد البؤري (Focal Length d) بيتحكم في الـ Zoom؟",
        "paragraphs": [
          "ارجع لمعادلة سلايد 47: `y_p = -(y · d) / z`. لاحظ إن `d` موجودة في البسط! يعني لما تزوّد البُعد البؤري `d` للضعف، حجم الجسم على الفيلم بيتضاعف — وده بالظبط اللي بيحصل لما تعمل `Zoom In` بعدسة تيليفوتو.",
          "والعكس: لما تقلل `d`، الأجسام بتصغر على الفيلم فالكادر يشيل تفاصيل ومساحة أوسع حواليك (`Wide-Angle Lens`)."
        ]
      },
      "examSpot": {
        "tag": "High Yield List",
        "items": [
          {
            "en": "4 Camera Specifications: Position, Orientation, Focal length, Film plane.",
            "ar": "احفظ الأربعة بالظبط — من الأسئلة المضمونة في الجزء ده."
          }
        ]
      }
    },
    {
      "num": 52,
      "title": "النظام البصري البشري (العين ككاميرا طبيعية)",
      "enTitle": "The Human Visual System — Part 1",
      "explanation": [
        "ده شرح سلايد 52: بعد ما خلّصنا الكاميرا المثقوبة، بندرس تاني نظام تصوير وهو النظام البصري البشري (`Human Visual System`).",
        "السلايد بتوريك التشابه المذهل بين عين الإنسان والكاميرا الفيزيائية: الضوء بيدخل من القرنية (`Cornea`) والعدسة (`Lens`)، والقزحية (`Iris`) بتفتح وتقفل تلقائياً عشان تتحكم في كمية النور اللي داخل للعين."
      ],
      "points": [
        {
          "term": "Our extremely complex visual system has all the components of a physical imaging system, such as a camera or a microscope.",
          "desc": "السطر الأول: عين الإنسان رغم تعقيدها الشديد فيها كل مكونات أي نظام تصوير فيزيائي زي الكاميرا أو الميكروسكوب."
        },
        {
          "term": "Light enters the eye through the lens and cornea.",
          "desc": "السطر الثاني: الضوء بيدخل للعين عن طريق القرنية (`Cornea`) والعدسة (`Lens`) اللي بيركّزوه على الشبكية."
        },
        {
          "term": "The iris opens and closes to adjust the amount of light entering the eye.",
          "desc": "السطر الثالث: القزحية (`Iris`) بتفتح وتقفل عشان تظبط كمية الضوء اللي داخل (زي فتحة العدسة `Aperture` في الكاميرا)."
        }
      ],
      "notebook": {
        "title": "Human Eye Optical Entry",
        "lines": [
          {
            "en": "Eye shares all parts of a physical camera.",
            "ar": "العين تحتوي على كل مكونات الكاميرا الفيزيائية."
          },
          {
            "en": "Light enters through the cornea and lens.",
            "ar": "يدخل الضوء عبر القرنية والعدسة للتركيز."
          },
          {
            "en": "Iris opens and closes to adjust light amount.",
            "ar": "القزحية تفتح وتغلق لضبط كمية الضوء الداخل."
          }
        ]
      },
      "depth": {
        "title": "مقارنة سريعة بين أجزاء العين وأجزاء الكاميرا",
        "paragraphs": [
          "القرنية والعدسة (`Cornea & Lens`) في العين بيقابلوا عدسة الكاميرا (`Camera Lens`) لتجميع وتركيز الضوء.",
          "القزحية (`Iris`) بتقابل فتحة العدسة (`Aperture`) للتحكم في كمية الضوء، والشبكية (`Retina`) بتقابل الفيلم أو الحساس (`Film / Sensor`) اللي بتتكوّن عليه الصورة، والعصب البصري (`Optic Nerve`) بيقابل الكابل اللي بينقل البيانات للمعالج (المخ)!"
        ]
      }
    },
    {
      "num": 53,
      "title": "الرسم التشريحي للعين البشرية",
      "enTitle": "The Human Visual System Diagram",
      "explanation": [
        "ده شرح سلايد 53: دي رسمة قطاع عرضي للعين البشرية بتوريك بالظبط ترتيب الأجزاء من برّه لجوه على مسار الضوء.",
        "الضوء يدخل من `Cornea` → يعدي من فتحة الـ `Iris` → يتركّز عبر الـ `Lens` → يسقط على الـ `Retina` (المليانة خلايا `Rods & Cones`) → وتتبعت الإشارة للمخ عن طريق الـ `Optic Nerve`."
      ],
      "points": [
        {
          "term": "Cornea → Iris → Lens",
          "desc": "الجزء الأمامي للعين: الضوء بيدخل من القرنية، ثم القزحية تظبط كميته، ثم العدسة تركّزه بدقة."
        },
        {
          "term": "Retina (with Rods and Cones)",
          "desc": "الجزء الخلفي: الشبكية اللي بتتكوّن عليها الصورة ثنائية الأبعاد ومبطّنة بمستشعرات الضوء (`Rods & Cones`)."
        },
        {
          "term": "Optic nerve",
          "desc": "العصب البصري اللي بينقل الإشارات العصبية من الشبكية للمخ عشان يترجمها ويعدل الصورة ويفهمها."
        }
      ],
      "notebook": {
        "title": "Human Eye Pathway",
        "lines": [
          {
            "en": "Front optical path: Cornea → Iris → Lens.",
            "ar": "المسار الأمامي: القرنية ← القزحية ← العدسة."
          },
          {
            "en": "Back sensing path: Retina → Optic nerve.",
            "ar": "المسار الخلفي: الشبكية ← العصب البصري للمخ."
          }
        ]
      },
      "depth": {
        "title": "إيه هي النقطة العمياء (Blind Spot) عند العصب البصري؟",
        "paragraphs": [
          "في المكان اللي بيخرج فيه العصب البصري (`Optic Nerve`) من ضهر الشبكية، مفيش فيه أي خلايا `Rods` ولا `Cones`، وعشان كده المكان ده اسمه النقطة العمياء (`Blind Spot`).",
          "ومع ذلك عمرك ما بتحس بيها لأن عينك التانية بتغطّيها وكمان المخ بيكمّل الفراغ الصغير ده أوتوماتيكياً من اللي حواليه!"
        ]
      }
    },
    {
      "num": 54,
      "title": "الشبكية والعصي والمخاريط (Rods vs Cones)",
      "enTitle": "Retina, Rods (Scotopic) & Cones (Photopic)",
      "explanation": [
        "ده شرح سلايد 54: سلايد في غاية الأهمية في الامتحانات ودايماً بتيجي في الـ MCQ! بتشرحلك إيه اللي بيحصل بالظبط على سطح الشبكية (`Retina`) في ضهر العين.",
        "الشبكية عليها نوعين من مستشعرات الضوء: العصي (`Rods`) للضوء الخافت والليل (`Scotopic vision`)، والمخاريط (`Cones`) للضوء العالي والألوان (`Photopic vision`) — وحجم الخلايا دي هو اللي بيحدد دقة رؤية عينينا (`Resolution`)."
      ],
      "points": [
        {
          "term": "The lens forms an image on a two-dimensional structure called the retina at the back of the eye.",
          "desc": "السطر الأول: العدسة بتكوّن صورة ثنائية الأبعاد (`2D`) على سطح في ضهر العين اسمه الشبكية (`Retina`) — زي الفيلم في الكاميرا."
        },
        {
          "term": "The rods and cones are light sensors and are located on the retina.",
          "desc": "السطر الثاني: مستشعرات الضوء اسمها `Rods` (عصي) و `Cones` (مخاريط) ومكانهم على الشبكية (`Retina`)."
        },
        {
          "term": "The sizes of the rods and cones determine the resolution of our visual systems.",
          "desc": "السطر الثالث: دقة الرؤية (`Resolution`) للنظام البصري البشري بتتحدد عن طريق حجم خلايا الـ `Rods` والـ `Cones`."
        },
        {
          "term": "Rods are responsible for vision at low light levels (scotopic vision). Cones are active at higher light levels (photopic vision).",
          "desc": "السطر الرابع (مهم جداً): الـ `Rods` مسؤولة عن الرؤية في الإضاءة المنخفضة (`Scotopic vision`)، أما الـ `Cones` فبتشتغل في الإضاءة العالية (`Photopic vision`) ورؤية الألوان."
        }
      ],
      "notebook": {
        "title": "Retina, Rods & Cones",
        "lines": [
          {
            "en": "Lens forms a 2D image on the retina.",
            "ar": "العدسة تكوّن صورة ثنائية الأبعاد على الشبكية."
          },
          {
            "en": "Sizes of rods and cones determine resolution.",
            "ar": "أحجام العصي والمخاريط تحدد دقة الرؤية."
          },
          {
            "isGroup": true,
            "en": "2 Retinal Photoreceptor Types:",
            "ar": "نوعا المستقبلات الضوئية في الشبكية:"
          },
          {
            "en": "Rods: low-light vision (scotopic vision).",
            "ar": "Rods: مسؤولة عن الرؤية بالضوء الضعيف (Scotopic)."
          },
          {
            "en": "Cones: bright-light and color vision (photopic).",
            "ar": "Cones: نشطة بالضوء القوي والألوان (Photopic)."
          }
        ]
      },
      "depth": {
        "title": "شفرة حفظ عشان متتلخبطش أبداً بين Rods و Cones",
        "paragraphs": [
          "احفظها بالربط السريع ده: حرف `C` في `Cones` يفكرك بـ `Color` (الألوان) وكلمة `Photo` في `Photopic` معناها نور وضوء عالي ← يبقى `Cones` = ضوء عالي + ألوان + `Photopic`.",
          "وعكسها على طول: الـ `Rods` = إضاءة خافتة / ليل + بدون ألوان واضحة + `Scotopic`. وجرب كده لما تدخل أوضة ضلمة بتشوف الأشكال رمادي من غير ألوان واضحة لأن الـ `Rods` بس هي اللي شغالة!"
        ]
      },
      "examSpot": {
        "tag": "Top Exam Favorite · MCQ",
        "items": [
          {
            "en": "Rods = Low light levels = Scotopic vision.",
            "ar": "سؤال بيتكرر دايماً: مين المسؤول عن الـ Scotopic vision؟ الإجابة Rods."
          },
          {
            "en": "Cones = Higher light levels = Photopic vision.",
            "ar": "ومين النشط في الـ Photopic vision؟ الإجابة Cones."
          },
          {
            "en": "What determines the resolution of the human visual system? → Sizes of rods and cones.",
            "ar": "ودي التريكة التالتة في السلايد — احفظها كويس!"
          }
        ]
      },
      "quiz": {
        "source": "Lecture 1 · Slide 54",
        "question": "Which light sensors on the retina are responsible for vision at low light levels (scotopic vision)?",
        "options": [
          "Cones",
          "Rods",
          "Iris",
          "Cornea"
        ],
        "correct": 1,
        "explanation": "الـ Rods هي المسؤولة عن الرؤية في الإضاءة المنخفضة (Scotopic vision)، بينما الـ Cones بتنشط في الإضاءة العالية (Photopic vision)."
      }
    },
    {
      "num": 55,
      "title": "واجهة المبرمج مقابل المستخدم العادي",
      "enTitle": "The Programmer’s Interface — User View",
      "explanation": [
        "ده شرح سلايد 55: بنبدأ هنا القسم السادس والأخير في المحاضرة: إزاي إحنا كمبرمجين بنبني برامج رسوميات؟",
        "السلايد بتبدأ بالمقارنة مع المستخدم العادي (`End User`): المستخدم بيفتح برنامج رسم جاهز ويضغط على قوائم وأيقونات بالماوس عشان يطلّع صور من غير ما يكتب سطر كود واحد — أما المبرمج فهو اللي بنى البرنامج ده من ورا الكواليس."
      ],
      "points": [
        {
          "term": "In a typical application, such as the painting program in the Figure, the user sees menus and icons that represent possible actions.",
          "desc": "السطر الأول: في أي تطبيق جاهز زي برنامج الرسم، المستخدم بيشوف قوائم (`Menus`) وأيقونات (`Icons`) بتمثل الأوامر المتاحة."
        },
        {
          "term": "By clicking on these items, the user guides the software and produces images without having to write programs.",
          "desc": "السطر الثاني: بالضغط على الأيقونات دي، المستخدم بيوجّه البرنامج ويطلع صور من غير ما يحتاج يكتب كود برمجي."
        }
      ],
      "notebook": {
        "title": "User View vs Programmer",
        "lines": [
          {
            "en": "Users click menus and icons without coding.",
            "ar": "المستخدم ينقر القوائم والأيقونات دون كتابة كود."
          },
          {
            "en": "Programmers build these apps using a graphics API.",
            "ar": "المبرمجون يبنون هذه البرامج عبر واجهة API."
          }
        ]
      }
    },
    {
      "num": 56,
      "title": "مثال لواجهة برنامج رسم (AutoCAD)",
      "enTitle": "Interface for a Painting / Drawing Program",
      "explanation": [
        "ده شرح سلايد 56: دي لقطة شاشة لبرنامج رسم هندسي (`AutoCAD`) فيها شريط القوائم والأيقونات وأدوات الرسم ومنطقة العمل.",
        "الغرض منها توضحلك الشكل اللي بيشوفه المستخدم قدامه، وتفكرك إن كل زرار وأيقونة في الشاشة دي مربوط ورا الكواليس بدوال جوه مكتبة رسومية (`Graphics API`) بناها المبرمج."
      ],
      "points": [
        {
          "term": "Interface for a painting program",
          "desc": "مثال بصري لواجهة مستخدم رسومية (`GUI`) مبنية فوق مكتبة دوال رسومية (`Graphics API`)."
        }
      ],
      "depth": {
        "title": "الفرق بين GUI و API في جملة واحدة",
        "paragraphs": [
          "الـ `GUI` (Graphical User Interface) هي الواجهة اللي بيتعامل معاها **الإنسان** (المستخدم العادي) بالعين والماوس.",
          "أما الـ `API` (Application Programming Interface) فهي الواجهة اللي بيتعامل معاها **الكود** (المبرمج) عن طريق استدعاء دوال برمجية."
        ]
      }
    },
    {
      "num": 57,
      "title": "واجهة برمجة التطبيقات الرسومية (API)",
      "enTitle": "Application Programming Interface (API)",
      "explanation": [
        "ده شرح سلايد 57: هنا بقى دورنا كمبرمجين — ودي سلايد جت نصاً في ميدتيرم 2025! إزاي الكود اللي بنكتبه بيكلم كارت الشاشة ونظام الرسوميات من غير ما نغرق في تفاصيل الهاردوير؟",
        "الحل هو مجموعة دوال قياسية جاهزة جوه مكتبة رسومية (`Graphics Library`)، والمجموعة دي بنسميها `API` (Application Programming Interface) زي OpenGL و DirectX و Vulkan."
      ],
      "points": [
        {
          "term": "The interface between an application program and a graphics system can be specified through a set of functions that resides in a graphics library.",
          "desc": "السطر الأول: الواجهة اللي بتربط برنامجك (`Application program`) بنظام الرسوميات (`Graphics system`) بتتحدد عن طريق مجموعة دوال موجودة جوه مكتبة رسومية (`Graphics library`)."
        },
        {
          "term": "These specifications are called the application programming interface (API).",
          "desc": "السطر الثاني: المواصفات والدوال دي بنسميها `API` (`Application Programming Interface`)."
        }
      ],
      "notebook": {
        "title": "Graphics API",
        "lines": [
          {
            "en": "API: interface between app and graphics system.",
            "ar": "API: الواجهة بين البرنامج ونظام الرسوميات."
          },
          {
            "en": "Defined as functions inside a graphics library.",
            "ar": "مجموعة دوال جاهزة داخل مكتبة رسومية."
          }
        ]
      },
      "depth": {
        "title": "ليه بنستخدم API زي OpenGL بدل ما نكلم الهاردوير مباشر؟",
        "paragraphs": [
          "لو كل مبرمج اضطر يكتب كود مخصوص لكارت `NVIDIA` وكود تاني لكارت `AMD` وكود تالت لكارت `Intel` وكود رابع للموبايل، تطوير الألعاب وبرامج الـ CAD هيبقى مستحيل!",
          "فوجود `API` قياسية زي `OpenGL` بيديك طبقة تجريد (`Hardware Abstraction`): تكتب كودك مرة واحدة بالدوال الموحّدة، وكل شركة كروت شاشة بتكتب `Driver` يترجم أوامر الـ API دي للغة الهاردوير بتاعها."
        ]
      },
      "examSpot": {
        "tag": "Mid 2025 AI · Q10",
        "items": [
          {
            "en": "Mid 2025 AI (Q10): \"In Computer Graphics, an ____ for interfacing with graphic system can contain hundreds of individual functions.\" → API",
            "ar": "جاء السؤال ده نصاً في ميدتيرم 2025 الذكاء الاصطناعي — احفظ تعريف واختصار API كويس!"
          }
        ]
      },
      "quiz": {
        "source": "Mid 2025 AI · Q10",
        "question": "In Computer Graphics, an _________ for interfacing with a graphics system consists of functions in a graphics library.",
        "options": [
          "Polygon",
          "Image / Raster",
          "API",
          "Depth"
        ],
        "correct": 2,
        "explanation": "الـ API (Application Programming Interface) هي الواجهة البرمجية اللي فيها دوال المكتبة الرسومية للربط بين التطبيق ونظام الرسوميات."
      }
    },
    {
      "num": 58,
      "title": "المكونات الأربعة لأي 3D API (نموذج الكاميرا الاصطناعية)",
      "enTitle": "Three-Dimensional APIs",
      "explanation": [
        "ده شرح سلايد 58 (آخر سلايد في المحاضرة الأولى!): دي الخلاصة الذهبية للمحاضرة كلها في 4 نقط مرتّبة.",
        "لو عايزين نصمّم `3D API` شغالة بنموذج الكاميرا الاصطناعية (`Synthetic-Camera Model`)، لازم الـ API توفر للمبرمج دوال يقدر يعرّف بيها 4 حاجات أساسية في المشهد: الأجسام، المشاهد (الكاميرا)، مصادر الضوء، وخصائص الخامات."
      ],
      "points": [
        {
          "term": "If we are to follow the synthetic-camera model, we need functions in the API to specify the following:",
          "desc": "مقدمة السلايد: عشان نطبّق نموذج الكاميرا الاصطناعية (`Synthetic-Camera Model`) جوه أي `3D API` محتاجين دوال تحدد الـ 4 عناصر دول:"
        },
        {
          "term": "1. Objects",
          "desc": "الأجسام الهندسية (`Primitives` زي النقط والخطوط والمضلعات) اللي عايزين نرسمها في المشهد."
        },
        {
          "term": "2. A viewer",
          "desc": "الكاميرا أو المشاهد (موقعه، اتجاهه، البُعد البؤري، ومستوى الفيلم)."
        },
        {
          "term": "3. Light sources",
          "desc": "مصادر الإضاءة (أماكنها وألوانها وشدتها) اللي هتنوّر المشهد."
        },
        {
          "term": "4. Material properties",
          "desc": "خصائص خامات الأسطح (لونها ولمعانها وخشونتها وانعكاسها للضوء)."
        }
      ],
      "notebook": {
        "title": "4 Requirements of a 3D API",
        "lines": [
          {
            "isGroup": true,
            "en": "4 Requirements of a 3D API:",
            "ar": "المتطلبات الأربعة لأي واجهة ثلاثية الأبعاد:"
          },
          {
            "en": "1. Objects (3D geometric primitives).",
            "ar": "1. الأجسام (الأشكال الهندسية ثلاثية الأبعاد)."
          },
          {
            "en": "2. A viewer (synthetic camera settings).",
            "ar": "2. المشاهد (إعدادات الكاميرا الاصطناعية)."
          },
          {
            "en": "3. Light sources (scene illumination).",
            "ar": "3. مصادر الضوء لإضاءة المشهد."
          },
          {
            "en": "4. Material properties (surface appearance).",
            "ar": "4. خصائص الخامات ومظهر الأسطح."
          }
        ]
      },
      "depth": {
        "title": "إزاي سلايد 58 بتربط المحاضرة الأولى كلها ببعض؟",
        "paragraphs": [
          "بص على الأربع نقط في سلايد 58 هتلاقيهم ملخّص النصف الثاني من المحاضرة بالكامل: أخدنا `Objects` و `Viewer` في سلايدات 39–40، وأخدنا `Light sources` و `Material properties` في سلايدات 41–44، وفهمنا رياضيات الكاميرا في سلايدات 46–51، والـ `API` في سلايد 57.",
          "والجميل إن نموذج الـ `Synthetic-Camera Model` ده هو بالظبط الأساس اللي مبنية عليه كل مكتبات الـ 3D الحديثة (OpenGL و Three.js و Unity و Unreal Engine)!"
        ]
      },
      "examSpot": {
        "tag": "Closing High Yield",
        "items": [
          {
            "en": "4 Things a 3D API must specify (Synthetic-Camera Model): Objects, Viewer, Light sources, Material properties.",
            "ar": "سؤال ختامي مشهور جداً في الـ MCQ والـ Complete — احفظ الأربعة كويس!"
          }
        ]
      }
    }
  ]
};
})(typeof window !== 'undefined' ? window : globalThis);
