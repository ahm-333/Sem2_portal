/* Data Structures (CS213 / CS200) — Lecture 1: Complete Slide-by-Slide Data */
(function (root) {
  'use strict';

  root.DS_SLIDE_LESSONS = root.DS_SLIDE_LESSONS || {};
  root.DS_SLIDE_LESSONS['1'] = {
  "id": "1",
  "courseId": "data-structure",
  "badgeCode": "CS213 · LEC 01",
  "kicker": "DATA STRUCTURES · LECTURE 01",
  "title": "المحاضرة 1: مقدمة هياكل البيانات والمصفوفات والقوالب",
  "subtitle": "شرح تفاعلي مبني من الصفر لكل سلايد: الفكرة بالعامية، ليه اتعملت، صورة الميموري، كل كلمة في السلايد، الكود خطوة بخطوة، ملخص الكشكول، وتريكات الامتحان.",
  "sourceFile": "DS_Lec01_Introduction.pdf",
  "pdfPath": "materials/ds/DS_Lec01_Introduction.pdf",
  "slideBasePath": "materials/slides/ds-lec1",
  "sections": [
    {
      "id": "intro-adt",
      "title": "1. المقدمة و ADT",
      "from": 1,
      "to": 7
    },
    {
      "id": "types",
      "title": "2. Primitive vs Non-Primitive",
      "from": 8,
      "to": 11
    },
    {
      "id": "linear-nl",
      "title": "3. Linear vs Non-Linear",
      "from": 12,
      "to": 16
    },
    {
      "id": "arr-1d",
      "title": "4. المصفوفة 1D Array",
      "from": 17,
      "to": 20
    },
    {
      "id": "arr-2d-basic",
      "title": "5. المصفوفة 2D Basics & Memory",
      "from": 21,
      "to": 32
    },
    {
      "id": "arr-2d-ops",
      "title": "6. عمليات 2D و Multi-D",
      "from": 33,
      "to": 40
    },
    {
      "id": "templates",
      "title": "7. القوالب C++ Templates",
      "from": 41,
      "to": 53
    }
  ],
  "slides": [
    {
      "num": 1,
      "title": "بداية رحلة هياكل البيانات (Data Structures)",
      "enTitle": "Data Structures — CS 200 Introduction",
      "explanation": [
        "دي أول سلايد في الكورس، بتعرّفك إننا داخلين على مادة `Data Structures` (هياكل البيانات)، وهي العمود الفقري لأي مبرمج شاطر وأي إنترفيو شغل.",
        "ببساطة شديدة: لحد دلوقتي إنت بتعرف تخزّن متغير واحد زي `int x = 5;` وتكتب `if` و `for`. هنا هنتعلم إزاي نرتّب **آلاف أو ملايين** البيانات في الرام (RAM) بطريقة تخلي برنامجك سريع ومرتّب وميستهلكش ميموري على الفاضي."
      ],
      "points": [
        {
          "term": "Data Structures",
          "desc": "علم وطرق تنظيم وتخزين البيانات جوه ذاكرة الكمبيوتر علشان نوصلها ونعدّل فيها بأسرع وأكفأ طريقة."
        },
        {
          "term": "CS 200",
          "desc": "كود المادة في السلايد الأصلية (مع ملاحظة إن كودها في البورتال CS213، والمحتوى واحد بالكامل)."
        },
        {
          "term": "Introduction",
          "desc": "المحاضرة التمهيدية اللي بتحط الأساس: يعني إيه DS و ADT، الفرق بين أنواع البيانات، الـ Arrays، والـ Templates في C++."
        },
        {
          "term": "Dr. Ahmed Abd-Elmotelb",
          "desc": "أستاذ المادة ومُعدّ سلايدات المحاضرة."
        }
      ],
      "notebook": {
        "title": "Lecture 1 — Course Kickoff",
        "lines": [
          {
            "en": "Data Structures: Core CS course for organizing data efficiently in memory",
            "ar": "المادة الأساسية اللي بتعلمك تنظم البيانات جوه الميموري بكفاءة."
          },
          {
            "en": "Focus: Speed (Time) + Memory efficiency (Space)",
            "ar": "الهدف دايماً حاجتين: سرعة التنفيذ وتوفير الرام."
          }
        ]
      }
    },
    {
      "num": 2,
      "title": "خريطة المحاضرة الأولى (AGENDA)",
      "enTitle": "AGENDA",
      "explanation": [
        "السلايد دي عبارة عن جدول محتويات المحاضرة — 8 مواضيع ماشيين ورا بعض بالترتيب المنطقي من النظري للعملي.",
        "هنبدأ بمفاهيم التأسيس (1 لحد 5) علشان تفهم الصورة الكبيرة، وبعدين ننزل على أرض الواقع بكود C++ في المصفوفات (`1D` و `Multi-D Array`) ونختم بالـ `Templates`."
      ],
      "notebook": {
        "title": "Lecture 1 Roadmap (8 Topics)",
        "lines": [
          {
            "en": "1. Definition of Data Structure",
            "ar": "تعريف هياكل البيانات."
          },
          {
            "en": "2. Abstract Data Type (ADT)",
            "ar": "نوع البيانات المجرد."
          },
          {
            "en": "3. Primitive Data Type",
            "ar": "الأنواع الأولية الجاهزة."
          },
          {
            "en": "4. Non-Primitive Data Type",
            "ar": "الأنواع غير الأولية المركبة."
          },
          {
            "en": "5. Linear DS vs Non-Linear DS",
            "ar": "الفرق بين الهياكل الخطية وغير الخطية."
          },
          {
            "en": "6. One-Dimension Array (1D)",
            "ar": "المصفوفة أحادية البعد."
          },
          {
            "en": "7. Multi-Dimension Array (2D / 3D+)",
            "ar": "المصفوفات متعددة الأبعاد."
          },
          {
            "en": "8. Templates in C++",
            "ar": "القوالب في لغة C++."
          }
        ]
      }
    },
    {
      "num": 3,
      "title": "تعريف هياكل البيانات (Data Structure)",
      "enTitle": "1.1. Definition of Data Structure",
      "explanation": [
        "هنا بنجاوب على أول سؤال أساسي: يعني إيه `Data Structure`؟",
        "بكل بساطة: هي **الطريقة** اللي بترتّب وتخزّن بيها الداتا جوه الكمبيوتر، علشان لما تحتاج تدور على حاجة (`access`) أو تعدّلها (`modify`) تلاقيها بسرعة ومن غير بهدلة."
      ],
      "easyGuide": {
        "title": "ليه أصلاً محتاجين Data Structures؟",
        "analogy": "لو عندك 10,000 سجل طالب في برنامج ومخزنين بعشوائية، البحث عن طالب واحد هياخد وقت طويل. لكن لو نظمتهم في هيكل مناسب (زي Array مرتبة أو Tree)، الوصول والتعديل بيكونوا أسرع بكتير.",
        "steps": [
          "الداتا وحدها (الأرقام/الأسماء) ملهاش لازمة لو متبعثرة.",
          "طريقة الترتيب بتحدد العلاقة بين العناصر (مين قبل مين ومين مربوط بمين).",
          "على حسب طريقة الترتيب، بتختار العمليات السريعة (بحث، إضافة، حذف)."
        ],
        "shortcut": "Data Structure = طريقة تخزين + علاقات بين العناصر + عمليات سريعة عليها."
      },
      "depth": {
        "title": "نظرة الميموري والأداء",
        "paragraphs": [
          "أي برنامج في الدنيا بيتقاس بحاجتين: الوقت (Time Complexity) والمساحة (Space Complexity).",
          "نفس البرنامج لو غيّرت الـ Data Structure بتاعته من Array غير مرتبة لـ Binary Search Tree أو Hash Table، ممكن البحث ينزل من **ثواني** لـ **أجزاء من الميكروثانية**!"
        ]
      },
      "points": [
        {
          "term": "Way of organizing and storing data",
          "desc": "مش بس تخزين، الأهم هو **التنظيم** عشان يسهل التعامل مع البيانات."
        },
        {
          "term": "Accessed and modified efficiently",
          "desc": "هدف التنظيم: إن الوصول (`access`) والتعديل (`modify`) يكونوا سريعين وبأقل استهلاك للرام."
        },
        {
          "term": "Relationship between data elements",
          "desc": "بتحدد إزاي العناصر مرتبطة ببعض (ورا بعض، ولا أب وابن، ولا شبكة علاقات)."
        },
        {
          "term": "Operations that can be performed",
          "desc": "العمليات اللي تقدر تعملها على البيانات زي الإضافة، الحذف، البحث، والتحديث."
        },
        {
          "term": "Examples",
          "desc": "`Arrays`, `Linked Lists`, `Stacks`, `Queues`, `Trees`, `Graphs` — وكل واحد فيهم له محاضرة كاملة في الكورس."
        }
      ],
      "notebook": {
        "title": "1.1 Data Structure Definition",
        "lines": [
          {
            "en": "Data Structure: A way of organizing & storing data for efficient access and modification",
            "ar": "طريقة تنظيم وتخزين البيانات لسهولة وسرعة الوصول والتعديل."
          },
          {
            "en": "Defines: Relationships between elements + Operations on them",
            "ar": "بتحدد العلاقة بين العناصر والعمليات المسموحة عليها."
          },
          {
            "en": "Examples of Data Structures:",
            "ar": "أمثلة على هياكل البيانات:",
            "isGroup": true
          },
          {
            "en": "1. Arrays",
            "ar": "المصفوفات."
          },
          {
            "en": "2. Linked Lists",
            "ar": "القوائم المتصلة."
          },
          {
            "en": "3. Stacks",
            "ar": "المكدسات."
          },
          {
            "en": "4. Queues",
            "ar": "الطوابير."
          },
          {
            "en": "5. Trees",
            "ar": "الأشجار."
          },
          {
            "en": "6. Graphs",
            "ar": "الرسوم البيانية.",
            "endGroup": true
          }
        ]
      },
      "examSpot": {
        "tag": "MCQ / Define",
        "items": [
          {
            "en": "Define Data Structure and list 4 examples.",
            "ar": "سؤال كلاسيكي في الميدتيرم — لازم تكتب الثلاث كلمات المفتاحية: **organizing**, **storing**, **efficiently** (for access & modification)."
          }
        ]
      }
    },
    {
      "num": 4,
      "title": "نوع البيانات المجرد (Abstract Data Type — ADT)",
      "enTitle": "1.2. Abstract Data Type (ADT)",
      "explanation": [
        "الكلمة اللي بتلخبط ناس كتير هنا هي `Abstract` (مجرّد) — معناها ببساطة: **\"متشغلش بالك بالتفاصيل الداخلية\"**.",
        "الـ `ADT` بيوصفلك **السلوك** (إيه العمليات اللي تقدر تعملها؟)، من غير ما يقولك **إنت كاتبها إزاي في الكود** ولا مخزنها في إيه."
      ],
      "easyGuide": {
        "title": "ليه بنفصل بين What و How؟",
        "analogy": "زي ما بتستخدم `std::stack` أو أي دالة جاهزة في مكتبة: إنت يهمك بس إنها بتوفر `push` و `pop` (`What`)، ومش مضطر تعرف هي متنفّذة جوه بـ Array ولا Linked List (`How`).",
        "steps": [
          "تحديد البيانات والعمليات المنطقية المطلوبة (`What`).",
          "إخفاء تفاصيل التنفيذ الداخلي عن المستخدم (`Hide How`).",
          "لو غيّرت الكود الداخلي بعدين عشان تخليه أسرع، الكود اللي بيستخدم الـ ADT مش هيبوظ!"
        ],
        "shortcut": "ADT = Focus on WHAT, hide HOW."
      },
      "depth": {
        "title": "الفرق الجوهري بين ADT و Data Structure",
        "paragraphs": [
          "الـ `ADT` هو **الموديل الرياضي/المنطقي** (فكرة على الورق بتوصف العمليات زي `push` و `pop`).",
          "الـ `Data Structure` هي **التنفيذ الفعلي** جوه الميموري (زي إنك تنفّذ الـ Stack باستخدام `Array` أو `Linked List`)."
        ]
      },
      "points": [
        {
          "term": "Mathematical model",
          "desc": "نموذج رياضي/منطقي بيوصف نوع معين من هياكل البيانات من غير كود تنفيذ."
        },
        {
          "term": "Specifies the behavior (operations)",
          "desc": "بيحدد إيه اللي يقدر الداتا تايب يعمله (السلوك والعمليات المسموحة)."
        },
        {
          "term": "Without specifying how it is implemented",
          "desc": "مش بيحدد الطريقة اللي هتتكتب بيها في C++ ولا مكانها في الميموري."
        },
        {
          "term": "What vs How",
          "desc": "أشهر جملة في الامتحان: ADT بيركز على **What** (إيه العمليات) مش **How** (بتتنفذ إزاي)."
        },
        {
          "term": "Logical description",
          "desc": "وصف منطقي للبيانات وللعمليات اللي بتحصل عليها."
        },
        {
          "term": "Examples",
          "desc": "`Stack`, `Queue`, `List`, `Deque`, `Priority Queue`, `Set`."
        }
      ],
      "notebook": {
        "title": "1.2 Abstract Data Type (ADT)",
        "lines": [
          {
            "en": "ADT: Mathematical/logical model specifying behavior (operations) without implementation details",
            "ar": "نموذج منطقي بيحدد العمليات والسلوك من غير ما يشرح طريقة التنفيذ."
          },
          {
            "en": "Key Rule: Focuses on WHAT operations are performed, NOT HOW they are implemented",
            "ar": "يركز على ماذا تفعل العمليات (What) وليس كيف تُنفّذ (How)."
          },
          {
            "en": "Common Examples of ADTs:",
            "ar": "أشهر أمثلة الـ ADT:",
            "isGroup": true
          },
          {
            "en": "1. Stack",
            "ar": "المكدس."
          },
          {
            "en": "2. Queue",
            "ar": "الطابور."
          },
          {
            "en": "3. List",
            "ar": "القائمة."
          },
          {
            "en": "4. Deque",
            "ar": "طابور مزدوج الطرفين."
          },
          {
            "en": "5. Priority Queue",
            "ar": "طابور الأولوية."
          },
          {
            "en": "6. Set",
            "ar": "المجموعة.",
            "endGroup": true
          }
        ]
      },
      "examSpot": {
        "tag": "True/False & MCQ",
        "items": [
          {
            "en": "ADT specifies how data is stored in memory. (False!)",
            "ar": "تريكة مشهورة جداً: لو قالك ADT بيحدد `how` أو `memory layout` تبقى **غلط (False)**."
          }
        ]
      },
      "quiz": {
        "question": "Which statement accurately describes an Abstract Data Type (ADT)?",
        "options": [
          "It focuses on HOW operations are implemented in RAM.",
          "It specifies WHAT operations are performed without specifying how they are implemented.",
          "It only works with primitive data types like int.",
          "It requires contiguous memory allocation."
        ],
        "correct": 1,
        "explanation": "الـ ADT هو نموذج منطقي بيركز على **What** (العمليات والسلوك) وبيخبي **How** (تفاصيل التنفيذ في الميموري)."
      }
    },
    {
      "num": 5,
      "title": "تكملة الـ ADT: العمليات وطرق التنفيذ",
      "enTitle": "1.2. Abstract Data Type (ADT) — Cont.",
      "explanation": [
        "السلايد دي بتكمّل فكرة الـ ADT وبتقولك حاجتين مهمين:",
        "الأولى: إيه أشهر 4 عمليات موجودة في أي ADT تقريباً؟ والتانية: نفس الـ ADT الواحد ممكن يتبرمج بأكتر من Data Structure مختلفة!"
      ],
      "depth": {
        "title": "ليه نفس الـ ADT ليه أكتر من تنفيذ؟",
        "paragraphs": [
          "مثال حي: لو هتعمل `Stack`، تقدر تنفّذه بـ **Array** (لو عارف الحد الأقصى للعناصر ومحتاج سرعة كاش عالية) أو بـ **Linked List** (لو مش عارف الحجم وهيكبر ويصغر براحته).",
          "بالنسبة للي بيستعمل الـ Stack، الاتنين شغالين نفس الشغل (`push`, `pop`) بنفس المفهوم!"
        ]
      },
      "points": [
        {
          "term": "Conceptual model",
          "desc": "نموذج مفاهيمي/فكري موجود في دماغنا وعلى الورق قبل ما نكتب كود."
        },
        {
          "term": "Hides the implementation details",
          "desc": "نفس فكرة الـ Encapsulation: بيخبي الكود الداخلي عن المستخدم."
        },
        {
          "term": "Insertion",
          "desc": "عملية إضافة عنصر جديد جوه الهيكل."
        },
        {
          "term": "Deletion",
          "desc": "عملية مسح/حذف عنصر موجود."
        },
        {
          "term": "Access / Retrieval",
          "desc": "عملية قراءة أو الوصول لقيمة عنصر معين."
        },
        {
          "term": "Update / Modification",
          "desc": "عملية تعديل قيمة عنصر موجود بالفعل."
        },
        {
          "term": "Implementation can vary",
          "desc": "نفس الـ ADT نقدر ننفذه بـ `Arrays` أو `Linked Lists` أو غيرها."
        }
      ],
      "notebook": {
        "title": "ADT — Operations & Implementations",
        "lines": [
          {
            "en": "ADT Operations:",
            "ar": "العمليات الأساسية على الـ ADT:",
            "isGroup": true
          },
          {
            "en": "1. Insertion",
            "ar": "إضافة عنصر جديد."
          },
          {
            "en": "2. Deletion",
            "ar": "حذف عنصر موجود."
          },
          {
            "en": "3. Access / Retrieval",
            "ar": "الوصول لعنصر أو قراءته."
          },
          {
            "en": "4. Update / Modification",
            "ar": "تعديل قيمة عنصر موجود.",
            "endGroup": true
          },
          {
            "en": "Implementation Can Vary:",
            "ar": "طرق التنفيذ الممكنة:",
            "isGroup": true
          },
          {
            "en": "1. Using Arrays",
            "ar": "باستخدام المصفوفات."
          },
          {
            "en": "2. Using Linked Lists",
            "ar": "باستخدام القوائم المتصلة."
          },
          {
            "en": "3. Using other Data Structures",
            "ar": "باستخدام هياكل بيانات أخرى.",
            "endGroup": true
          }
        ]
      }
    },
    {
      "num": 6,
      "title": "أشهر مثال للـ ADT: المكدس (Stack — LIFO)",
      "enTitle": "Common Examples of ADTs: Stack",
      "explanation": [
        "أول مثال عملي للـ ADT هو الـ `Stack` (الرصّة/المكدس).",
        "القاعدة الذهبية بتاعته اسمها `LIFO` — يعني **آخر واحد يدخل، هو أول واحد يخرج**."
      ],
      "easyGuide": {
        "title": "تخيل الـ Stack في ثانيتين",
        "analogy": "أقرب مثال برمجي هو `Ctrl + Z` (Undo) في أي برنامج: آخر تعديل عملته هو أول تعديل بيتراجع عنه لما تضغط Undo.",
        "steps": [
          "الدخول والخروج بيحصل من طرف **واحد فقط** اسمه `Top`.",
          "آخر عنصر دخل (`Last In`) هو أول عنصر يخرج (`First Out`).",
          "أشهر تطبيق ليه: زرار `Ctrl+Z` (Undo) و الـ Call Stack في البرمجة."
        ],
        "shortcut": "Stack = LIFO (Last In, First Out) — طرف واحد اسمه Top."
      },
      "points": [
        {
          "term": "Last In, First Out (LIFO)",
          "desc": "المبدأ الأساسي للـ Stack: آخر عنصر تضيفه هو أول عنصر يطلع."
        },
        {
          "term": "Operations",
          "desc": "في السلايد (غالباً مرسومة في الصورة): `push` (إضافة في الأعلى)، `pop` (حذف من الأعلى)، `peek/top` (قراءة الأعلى من غير حذف)، `isEmpty`."
        },
        {
          "term": "Implementation",
          "desc": "نقدر نبرمج الـ Stack باستخدام `Array` أو `Linked List`."
        }
      ],
      "notebook": {
        "title": "ADT Example 1 — Stack",
        "lines": [
          {
            "en": "Stack Principle: LIFO (Last In, First Out)",
            "ar": "آخر واحد يدخل هو أول واحد يخرج."
          },
          {
            "en": "Stack Operations:",
            "ar": "عمليات الـ Stack:",
            "isGroup": true
          },
          {
            "en": "1. Push (add to top)",
            "ar": "إضافة عنصر في الأعلى."
          },
          {
            "en": "2. Pop (remove from top)",
            "ar": "حذف العنصر العلوي."
          },
          {
            "en": "3. Peek / Top (view top)",
            "ar": "عرض العنصر العلوي بدون حذف."
          },
          {
            "en": "4. isEmpty (check if empty)",
            "ar": "التحقق هل المكدس فارغ أم لا.",
            "endGroup": true
          },
          {
            "en": "Implementation: Array or Linked List",
            "ar": "يتنفذ بمصفوفة أو قائمة متصلة."
          }
        ]
      },
      "examSpot": {
        "tag": "High Frequency",
        "items": [
          {
            "en": "Stack follows ____ principle? Answer: LIFO",
            "ar": "سؤال مضمون في كل امتحان — افتكر **S-L** (Stack → LIFO) متتلخبطش مع Queue!"
          }
        ]
      }
    },
    {
      "num": 7,
      "title": "تاني أشهر مثال للـ ADT: الطابور (Queue — FIFO)",
      "enTitle": "Common Examples of ADTs: Queue",
      "explanation": [
        "تاني مثال للـ ADT هو الـ `Queue` (الطابور)، وهو عكس الـ Stack بالظبط في الترتيب.",
        "القاعدة بتاعته اسمها `FIFO` — يعني **أول واحد ييجي، هو أول واحد يتخدم ويخرج**."
      ],
      "easyGuide": {
        "title": "تخيل الـ Queue",
        "analogy": "أقرب مثال عملي هو طابور الطباعة (`Printer Queue`): أول ملف يتبعت للطابعة هو أول ملف يطبع، وأي ملف جديد يتضاف في الآخر.",
        "steps": [
          "الإضافة (`Enqueue`) بتحصل من الخلف (`Rear`).",
          "الحذف/الخروج (`Dequeue`) بيحصل من الأمام (`Front`).",
          "أشهر تطبيق: طابور الطباعة (`Printer Queue`) وتنظيم مهام النظام."
        ],
        "shortcut": "Queue = FIFO (First In, First Out) — طرفين: Front للخروج و Rear للدخول."
      },
      "points": [
        {
          "term": "Rear",
          "desc": "آخر الطابور — المكان اللي بتضيف فيه عناصر جديدة."
        },
        {
          "term": "Front",
          "desc": "أول الطابور — المكان اللي بتسحب/تحذف منه العناصر."
        },
        {
          "term": "First In, First Out (FIFO)",
          "desc": "المبدأ الأساسي للـ Queue: اللي يدخل الأول يخرج الأول."
        },
        {
          "term": "Operations",
          "desc": "`Enqueue` (إضافة في Rear)، `Dequeue` (حذف من Front)، `Front/Peek` (قراءة الأول)، `isEmpty`."
        },
        {
          "term": "Example",
          "desc": "الناس الواقفة في طابور — أول شخص يوصل هو أول شخص يتخدم."
        }
      ],
      "notebook": {
        "title": "ADT Example 2 — Queue",
        "lines": [
          {
            "en": "Queue Principle: FIFO (First In, First Out)",
            "ar": "أول واحد يدخل هو أول واحد يخرج."
          },
          {
            "en": "Queue Operations:",
            "ar": "عمليات الـ Queue:",
            "isGroup": true
          },
          {
            "en": "1. Enqueue (add at REAR)",
            "ar": "إضافة عنصر في آخر الطابور."
          },
          {
            "en": "2. Dequeue (remove from FRONT)",
            "ar": "حذف عنصر من أول الطابور."
          },
          {
            "en": "3. Front / Peek (view first)",
            "ar": "عرض أول عنصر بدون حذف."
          },
          {
            "en": "4. isEmpty (check if empty)",
            "ar": "التحقق هل الطابور فارغ أم لا.",
            "endGroup": true
          },
          {
            "en": "Real-world example: People waiting in a line",
            "ar": "مثال: طابور انتظار (أول واصل أول مخدوم)."
          }
        ]
      },
      "examSpot": {
        "tag": "Compare",
        "items": [
          {
            "en": "Compare Stack vs Queue (Principle, Ends used).",
            "ar": "مقارنة أساسية: الـ Stack شغال `LIFO` ومن طرف واحد (`Top`)، والـ Queue شغال `FIFO` ومن طرفين (`Front` و `Rear`)."
          }
        ]
      }
    },
    {
      "num": 8,
      "title": "أنواع البيانات الأولية (Primitive Data Types)",
      "enTitle": "1.3. Primitive Data Types",
      "explanation": [
        "السلايد دي بتفكّرك بأساسيات اللغة: يعني إيه `Primitive Data Type`؟",
        "هي الأنواع **البسيطة الجاهزة** اللي لغة البرمجة بتديهالك على طول عشان تخزن بيها **قيمة واحدة بس** في المتغير."
      ],
      "depth": {
        "title": "إيه اللي بيحصل في الرام؟",
        "paragraphs": [
          "لما تكتب `int x = 10;` في C++، الكمبيوتر بيحجزلك مكان صغير وثابت في الرام (غالباً 4 بايت للـ `int`) ويحط الرقم `10` جواه **مباشرة**.",
          "عشان كده بتكون سريعة جداً وموفرة في الميموري (`Efficient in memory usage`)."
        ]
      },
      "points": [
        {
          "term": "Basic building blocks",
          "desc": "الطوب الأساسي اللي بنبني بيه أي برنامج أو أي Data Structure أكبر بعد كده."
        },
        {
          "term": "Predefined by the language",
          "desc": "معرّفة وجاهزة جوه اللغة نفسها — مش إنت اللي بتخترعها."
        },
        {
          "term": "Stores single values",
          "desc": "المتغير الواحد بيخزن قيمة واحدة فقط (رقم واحد، حرف واحد، `true/false`)."
        },
        {
          "term": "Efficient in memory usage",
          "desc": "حجمها ثابت وصغير ومفيش عليها أي Overhead زيادة."
        },
        {
          "term": "Examples (C++)",
          "desc": "`int`, `float`, `double`, `char`, `bool`."
        }
      ],
      "notebook": {
        "title": "1.3 Primitive Data Types",
        "lines": [
          {
            "en": "Predefined basic building blocks provided by the language",
            "ar": "الأنواع الأساسية الجاهزة في لغة البرمجة."
          },
          {
            "en": "Store SINGLE values directly & efficiently in memory",
            "ar": "تخزن قيمة واحدة فقط مباشرة وبكفاءة في الرام."
          },
          {
            "en": "Common Examples (C++):",
            "ar": "أشهر الأمثلة في C++:",
            "isGroup": true
          },
          {
            "en": "1. int",
            "ar": "عدد صحيح."
          },
          {
            "en": "2. float / double",
            "ar": "عدد عشري."
          },
          {
            "en": "3. char",
            "ar": "حرف واحد."
          },
          {
            "en": "4. bool",
            "ar": "قيمة منطقية (true / false).",
            "endGroup": true
          }
        ]
      }
    },
    {
      "num": 9,
      "title": "أنواع البيانات غير الأولية (Non-Primitive Data Types)",
      "enTitle": "1.4. Non-Primitive Data Types",
      "explanation": [
        "عكس الـ Primitive: دي الأنواع **الأكبر والأعقد** اللي بنبنيها إحنا (أو بنجيبها من مكتبات جاهزة زي STL) علشان تشيل **مجموعة قيم** أو بيانات متداخلة.",
        "مثلاً مش منطقي تعمل 100 متغير `int s1, s2, ... s100;` عشان درجات الطلاب — بنعمل `Array` أو `List` (Non-Primitive) يشيلهم كلهم!"
      ],
      "depth": {
        "title": "يعني إيه Reference Type في السلايد؟",
        "paragraphs": [
          "الكلمة دي مهمة جداً للامتحان: المتغير الـ Primitive بيشيل **القيمة نفسها** (زي الرقم `5`).",
          "إنما الـ Non-Primitive (خصوصاً في لغات زي Java أو الـ pointers في C++) غالباً بيشيل **عنوان في الميموري (Memory Address)** بيشاور على مكان البيانات الفعلي."
        ]
      },
      "points": [
        {
          "term": "Not predefined",
          "desc": "غالباً المبرمج هو اللي بيعرّفها أو بتيجي من مكتبات (مع استثناءات زي `String` في Java)."
        },
        {
          "term": "Can store collections of values",
          "desc": "بتقدر تخزن مجموعة قيم مع بعض (مصفوفة أرقام، كائن فيه اسم وعمر، شجرة...)."
        },
        {
          "term": "Manipulated with methods/functions",
          "desc": "بنتعامل معاها بدوال جاهزة زي `add()`, `sort()`, `size()`."
        },
        {
          "term": "Reference types",
          "desc": "بتخزن **عناوين ميموري** (`memory addresses`) تشير للبيانات الفعلية مش القيمة نفسها مباشرة."
        }
      ],
      "notebook": {
        "title": "1.4 Non-Primitive Data Types",
        "lines": [
          {
            "en": "Characteristics:",
            "ar": "الخصائص الأساسية:",
            "isGroup": true
          },
          {
            "en": "1. Created by programmer or libraries (not predefined)",
            "ar": "مبنية بواسطة المبرمج أو المكتبات."
          },
          {
            "en": "2. Store multiple values / complex structures",
            "ar": "تخزن أكثر من قيمة أو هياكل مركبة."
          },
          {
            "en": "3. Manipulated with methods / functions",
            "ar": "يُتعامل معها عبر دوال."
          },
          {
            "en": "4. Typically Reference Types (store memory addresses)",
            "ar": "غالباً أنواع مرجعية تخزن عنوان الذاكرة.",
            "endGroup": true
          },
          {
            "en": "Examples:",
            "ar": "أمثلة:",
            "isGroup": true
          },
          {
            "en": "1. Arrays",
            "ar": "المصفوفات."
          },
          {
            "en": "2. Linked Lists",
            "ar": "القوائم المتصلة."
          },
          {
            "en": "3. Stacks & Queues",
            "ar": "المكدسات والطوابير."
          },
          {
            "en": "4. Trees & Graphs",
            "ar": "الأشجار والرسوم البيانية.",
            "endGroup": true
          }
        ]
      },
      "examSpot": {
        "tag": "Compare / MCQ",
        "items": [
          {
            "en": "Primitive vs Non-Primitive (Value vs Reference, Single vs Multiple).",
            "ar": "مقارنة محورية: `Primitive` = قيمة واحدة، حجم ثابت، جاهز في اللغة. `Non-Primitive` = قيم متعددة، قابل للتعديل بدوال، غالباً Reference."
          }
        ]
      }
    },
    {
      "num": 10,
      "title": "تصنيف Non-Primitive Data Types (خريطة)",
      "enTitle": "1.4. Non-Primitive Data Types — Cont.",
      "explanation": [
        "السلايد دي عبارة عن صورة/رسمة شجرية بتوضحلك **التصنيف الكامل** لأنواع البيانات غير الأولية في الكورس كله.",
        "بص عليها كخريطة ذهنية: الـ Non-Primitive بتتقسم فرعين كبار: **Linear** (خطية) و **Non-Linear** (غير خطية)!"
      ],
      "notebook": {
        "title": "Non-Primitive DS Tree",
        "lines": [
          {
            "en": "Non-Primitive DS splits into 2 main families:",
            "ar": "تنقسم الأنواع غير الأولية لعيلتين كبار:"
          },
          {
            "en": "1. Linear DS: Array, Linked List, Stack, Queue",
            "ar": "خطية: صف واحد متتابع."
          },
          {
            "en": "2. Non-Linear DS: Trees, Graphs",
            "ar": "غير خطية: شجرة أو شبكة متفرعة."
          }
        ]
      }
    },
    {
      "num": 11,
      "title": "مقارنة بصرية: Primitive vs Non-Primitive",
      "enTitle": "Primitive vs Non-Primitive (Summary Visual)",
      "explanation": [
        "دي سلايد تلخيصية مصوّرة بتحط النوعين قصاد بعض عشان الفروقات تثبت في دماغك بمجرد النظر.",
        "خد بالك من 3 فروقات أساسية بتتكرر في الصح والغلط والاختياري: **مين بيعملها، بتشيل كام قيمة، وشكلها في الميموري إيه**."
      ],
      "points": [
        {
          "term": "Defined by",
          "desc": "الـ Primitive جاهزة من اللغة؛ الـ Non-Primitive من المبرمج أو المكتبات."
        },
        {
          "term": "Values stored",
          "desc": "الـ Primitive قيمة واحدة؛ الـ Non-Primitive مجموعة قيم."
        },
        {
          "term": "Memory",
          "desc": "الـ Primitive بتحط القيمة نفسها في الميموري بحجم ثابت؛ الـ Non-Primitive غالباً بتخزن مرجع/عنوان للمكان."
        },
        {
          "term": "Nullability / Methods",
          "desc": "الـ Primitive ملهاش دوال داخلية؛ الـ Non-Primitive ليها دوال/عمليات."
        }
      ],
      "notebook": {
        "title": "Quick Comparison: Primitive vs Non-Primitive",
        "lines": [
          {
            "en": "Primitive: Predefined, single value, fixed size, direct value, fast",
            "ar": "أولية: جاهزة، قيمة واحدة، حجم ثابت، تخزن القيمة مباشرة."
          },
          {
            "en": "Non-Primitive: User/library-defined, multiple values, methods, usually reference",
            "ar": "غير أولية: مركبة، عدة قيم، ليها دوال، غالباً تخزن عنوان."
          }
        ]
      }
    },
    {
      "num": 12,
      "title": "هياكل البيانات الخطية (Linear Data Structures)",
      "enTitle": "1.5. Linear Data Structures (LDS)",
      "explanation": [
        "تخيل العناصر واقفة طابور ورا بعض في خط مستقيم — ده بالظبط الـ `Linear Data Structure`.",
        "كل عنصر فيه ليه **جار واحد قبله** وجار **واحد بعده** (ما عدا أول عنصر ملوش قبل، وآخر عنصر ملوش بعد)."
      ],
      "depth": {
        "title": "ملاحظة مهمة عن الرام في الـ Linear DS",
        "paragraphs": [
          "كلمة **Linear** معناها الترتيب المنطقي (ورا بعض)، مش شرط إنهم يكونوا لازقين في بعض في الرام!",
          "في الـ **Array** بيكونوا لازقين في بعض فعلاً (`contiguous`). أما في الـ **Linked List** بيكونوا متفرقين في الرام ومربوطين بـ pointers (`linked`) — ومع ذلك الاتنين `Linear`!"
        ]
      },
      "points": [
        {
          "term": "Arranged sequentially",
          "desc": "العناصر مترتبة في تتابع ورا بعض."
        },
        {
          "term": "Previous and next element",
          "desc": "كل عنصر متصل باللي قبله واللي بعده (ما عدا الأول والأخير)."
        },
        {
          "term": "Single level organization",
          "desc": "مستوى واحد فقط (مفيش فروع فوق أو تحت زي الشجرة)."
        },
        {
          "term": "Traversal is simple",
          "desc": "إنك تلف عليهم كلهم سهل جداً: `for` loop واحدة من الأول للآخر."
        },
        {
          "term": "Contiguous or linked memory",
          "desc": "التخزين في الرام يا إما متجاور (`Array`) يا إما مترابط بمؤشرات (`Linked List`)."
        }
      ],
      "notebook": {
        "title": "1.5 Linear Data Structures (LDS)",
        "lines": [
          {
            "en": "Sequential, single-level arrangement (each element has prev & next, except first/last)",
            "ar": "ترتيب متتابع في مستوى واحد (ما عدا الأول والأخير)."
          },
          {
            "en": "Traversal: Simple (one pass, e.g., single loop)",
            "ar": "المرور على العناصر سهل بلفة واحدة."
          },
          {
            "en": "Memory: Contiguous (Arrays) OR Linked (Linked Lists)",
            "ar": "الرام: متجاورة (مصفوفة) أو مربوطة بمؤشرات (Linked List)."
          }
        ]
      },
      "examSpot": {
        "tag": "Trap",
        "items": [
          {
            "en": "All linear data structures are stored in contiguous memory. (False!)",
            "ar": "أشهر خدعة: الـ `Linked List` خطية (`Linear`) بس مش متجاورة في الميموري!"
          }
        ]
      }
    },
    {
      "num": 13,
      "title": "رسمة أمثلة الـ Linear Data Structures",
      "enTitle": "Linear Data Structures — Visual Examples",
      "explanation": [
        "السلايد دي صورة بصرية بتورّيك الأربعة الكبار في عيلة الـ Linear DS جنب بعض.",
        "بص على شكل الأسهم في كل واحدة: دايماً ماشية في **مستوى واحد** من غير تفرعات شجرية."
      ],
      "points": [
        {
          "term": "Array",
          "desc": "خانات لازقة في بعض في الرام، كل خانة ليها index."
        },
        {
          "term": "Linked List",
          "desc": "عُقَد (`nodes`) متفرقة في الرام وكل عقدة بتشاور على اللي بعدها."
        },
        {
          "term": "Stack",
          "desc": "رصّة عمودية، الدخول والخروج من القمة (`LIFO`)."
        },
        {
          "term": "Queue",
          "desc": "صف أفقي، الدخول من الخلف والخروج من الأمام (`FIFO`)."
        }
      ],
      "notebook": {
        "title": "4 Main Linear DS",
        "lines": [
          {
            "en": "Linear Data Structures:",
            "ar": "أشهر الهياكل الخطية (مستوى واحد):",
            "isGroup": true
          },
          {
            "en": "1. Array",
            "ar": "المصفوفة."
          },
          {
            "en": "2. Linked List",
            "ar": "القائمة المتصلة."
          },
          {
            "en": "3. Stack",
            "ar": "المكدس."
          },
          {
            "en": "4. Queue",
            "ar": "الطابور.",
            "endGroup": true
          }
        ]
      }
    },
    {
      "num": 14,
      "title": "هياكل البيانات غير الخطية (Non-Linear Data Structures)",
      "enTitle": "1.5. Non-Linear Data Structures (NLDS)",
      "explanation": [
        "هنا بنخرج برّه فكرة \"الصف الواحد\". في الـ `Non-Linear Data Structure`، العنصر الواحد ممكن يتوصل بـ **أكتر من عنصر تاني**!",
        "ده بيعملك شكل هرمي (`Hierarchy`) زي شجرة العيلة والفولدرات، أو شبكة (`Network`) زي خريطة الطرق والسوشيال ميديا."
      ],
      "depth": {
        "title": "ليه بنحتاج Non-Linear؟",
        "paragraphs": [
          "الحياة الواقعية مش كلها صفوف! فولدرات جهازك، علاقات الأصدقاء على فيسبوك، وخرايط Google Maps مستحيل تمثلها بسهولة كصف واحد.",
          "ولإنها متفرعة، مينفعش تلف عليها بـ `for` loop بسيطة — بنحتاج خوارزميات أذكى زي `Recursion`, `DFS`, `BFS`."
        ]
      },
      "points": [
        {
          "term": "Not arranged sequentially",
          "desc": "العناصر مش ورا بعض في خط مستقيم."
        },
        {
          "term": "Connect to multiple elements",
          "desc": "كل عنصر يقدر يرتبط بعنصرين أو تلاتة أو أكتر في نفس الوقت."
        },
        {
          "term": "Hierarchy or network",
          "desc": "شكل هرمي (`Tree`) أو شبكة متشابكة (`Graph`)."
        },
        {
          "term": "Multi-level organization",
          "desc": "أكتر من مستوى (`Levels`) فوق بعض."
        },
        {
          "term": "Complex traversal algorithms",
          "desc": "المرور عليها محتاج خوارزميات زي `Recursion`, `DFS`, `BFS`."
        },
        {
          "term": "Memory is usually dynamic",
          "desc": "غالباً بتتحجز ديناميكياً وقت التشغيل (`dynamic allocation`) لأن شكلها بيكبر ويتفرع."
        }
      ],
      "notebook": {
        "title": "1.5 Non-Linear Data Structures (NLDS)",
        "lines": [
          {
            "en": "Non-sequential, multi-level; one element connects to multiple elements",
            "ar": "غير متتابعة، متعددة المستويات، العنصر يتوصل بأكتر من عنصر."
          },
          {
            "en": "Forms Hierarchy (Trees) or Network (Graphs)",
            "ar": "تكوّن هرمية (أشجار) أو شبكة (Graphs)."
          },
          {
            "en": "Traversal requires Recursion, DFS, BFS; memory is usually dynamic",
            "ar": "المرور عليها يحتاج خوارزميات متقدمة والميموري غالباً ديناميكية."
          }
        ]
      },
      "examSpot": {
        "tag": "Compare",
        "items": [
          {
            "en": "Linear vs Non-Linear (Order, Levels, Traversal, Memory, Examples).",
            "ar": "أشهر جدول مقارنة في الميدتيرم — احفظ الـ 5 نقط دول مقارنة ببعض."
          }
        ]
      }
    },
    {
      "num": 15,
      "title": "رسمة أمثلة الـ Non-Linear DS (Tree & Graph)",
      "enTitle": "Non-Linear Data Structures — Visual Examples",
      "explanation": [
        "صورة بصرية لأشهر اتنين في الـ Non-Linear: الـ `Tree` (الشجرة) والـ `Graph` (الرسم البياني/الشبكة).",
        "بص على الفرق بينهم بسرعة: الشجرة ليها **جذر (Root)** فوق ومتفرعة لتحت ومفيهاش لفّات مقفولة (`Cycles`)، أما الـ Graph فمفيش فيه جذر ثابت وأي نقطة ممكن تتوصل بأي نقطة."
      ],
      "notebook": {
        "title": "2 Main Non-Linear DS",
        "lines": [
          {
            "en": "Non-Linear Data Structures:",
            "ar": "أشهر الهياكل غير الخطية:",
            "isGroup": true
          },
          {
            "en": "1. Tree (Hierarchical: root -> children)",
            "ar": "الشجرة (تنظيم هرمي)."
          },
          {
            "en": "2. Graph (Network: vertices + edges)",
            "ar": "الرسم البياني (شبكة نقاط وروابط).",
            "endGroup": true
          }
        ]
      }
    },
    {
      "num": 16,
      "title": "ملخص بصري: Linear vs Non-Linear",
      "enTitle": "Linear vs Non-Linear — Comparison Visual",
      "explanation": [
        "السلايد دي بتقفل الجزء النظري بتاع التصنيف بجدول/صورة مقارنة شاملة بين الخطي وغير الخطي.",
        "دي بالظبط النقط اللي بتجيلك في سؤال **Compare** في الامتحان."
      ],
      "points": [
        {
          "term": "Levels",
          "desc": "Linear: مستوى واحد (`Single level`) | Non-Linear: مستويات متعددة (`Multi-level`)."
        },
        {
          "term": "Traversal",
          "desc": "Linear: بلفة واحدة (`Single run`) | Non-Linear: يحتاج أكتر من مسار وخوارزميات زي `DFS/BFS`."
        },
        {
          "term": "Memory Utilization",
          "desc": "Non-Linear غالباً أحسن في استغلال الرام الديناميكية مع التفرع."
        },
        {
          "term": "Examples",
          "desc": "Linear: `Array, Linked List, Stack, Queue` | Non-Linear: `Tree, Graph`."
        }
      ],
      "notebook": {
        "title": "Linear vs Non-Linear Cheat Sheet",
        "lines": [
          {
            "en": "Linear: Single-level, simple loop, contiguous/linked (Array, List, Stack, Queue)",
            "ar": "خطية: مستوى واحد، لوب واحدة، متجاورة أو مترابطة."
          },
          {
            "en": "Non-Linear: Multi-level, DFS/BFS/Recursion, dynamic (Tree, Graph)",
            "ar": "غير خطية: عدة مستويات، DFS/BFS، ميموري ديناميكية."
          }
        ]
      }
    },
    {
      "num": 17,
      "title": "المصفوفة ذات البعد الواحد (1D Array)",
      "enTitle": "1.6. Array",
      "explanation": [
        "أهلاً بيك في أول **Data Structure فعلية** في الكود: الـ `Array` (المصفوفة)!",
        "ببساطة هي صف من العُلَب **كلها من نفس النوع** و **لازقة جنب بعض في الرام**، وكل علبة ليها رقم (Index) بيبدأ من `0` مش `1`!"
      ],
      "easyGuide": {
        "title": "ليه العد في C++ بيبدأ من 0؟",
        "analogy": "عنوان المصفوفة في الرام هو عنوان أول عنصر. الـ `index` مش رقم الترتيب، ده **\"عدد الخطوات اللي هتمشيها من البداية\"**: أول عنصر بتتحرك 0 خطوات، تاني عنصر خطوة واحدة!",
        "steps": [
          "كل عنصر لازم يكون من نفس النوع (`int` أو `double` أو `char`).",
          "الأماكن في الرام **متجاورة** (`contiguous`) — ده اللي بيخلي الوصول لأي عنصر في لحظة واحدة `O(1)`.",
          "آخر index صحيح دايماً هو `size - 1`."
        ],
        "shortcut": "Address of arr[i] = Base_Address + i × sizeof(type)."
      },
      "depth": {
        "title": "صورة الميموري الحقيقية للـ Array",
        "paragraphs": [
          "لو عرّفت `int arr[5];` والـ `int` حجمه 4 بايت، وأول عنصر اتحجز عند العنوان `1000`:",
          "يبقى `arr[0]` في `1000`، `arr[1]` في `1004`، `arr[2]` في `1008`، `arr[3]` في `1012`، `arr[4]` في `1016`! الكمبيوتر بيحسب عنوان أي عنصر بمعادلة ضرب وجمع واحدة."
        ],
        "formula": "Address(arr[i]) = Base + (i * sizeof(DataType))"
      },
      "code": [
        {
          "label": "مثال تعريف Array في C++",
          "lang": "C++",
          "code": "// Syntax:\n// data_type array_name[size];\n\n// Example:\nint arr[5];\n// Valid indices: arr[0], arr[1], arr[2], arr[3], arr[4]",
          "note": "السطر `int arr[5];` بيحجز 5 خانات متجاورة من نوع `int` (5 × 4 = 20 بايت). خلي بالك: `arr[5]` نفسه **برة حدود المصفوفة (Out of bounds)**!",
          "lines": [
            {
              "code": "data_type array_name[size];",
              "desc": "الصيغة العامة: نوع البيانات، ثم اسم المصفوفة، ثم عدد العناصر بين قوسين مربعين."
            },
            {
              "code": "int arr[5];",
              "desc": "يحجز مصفوفة اسمها `arr` فيها 5 خانات متجاورة من نوع `int` (بإجمالي 20 بايت). الأرقام الصحيحة للـ index هي من `0` لحد `4`."
            }
          ]
        }
      ],
      "complexity": [
        {
          "op": "Access by index arr[i]",
          "time": "O(1)",
          "space": "O(n)"
        }
      ],
      "notebook": {
        "title": "1.6 1D Array Basics",
        "lines": [
          {
            "en": "Array: Collection of same-type elements in CONTIGUOUS memory locations",
            "ar": "مجموعة عناصر من نفس النوع متجاورة في الرام."
          },
          {
            "en": "0-based indexing in C++ (valid indices: 0 to size - 1)",
            "ar": "الترقيم يبدأ من 0 وينتهي عند size - 1."
          },
          {
            "en": "Random Access is O(1) via address formula: Base + i * sizeof(type)",
            "ar": "الوصول المباشر لأي عنصر في زمن ثابت O(1)."
          }
        ]
      },
      "examSpot": {
        "tag": "Trap",
        "items": [
          {
            "en": "For int a[10], what is the last valid index? Answer: 9 (not 10).",
            "ar": "تريكة مشهورة: آخر index هو `size - 1` مش `size`!"
          }
        ]
      }
    },
    {
      "num": 18,
      "title": "تهيئة المصفوفة (Initializing an Array)",
      "enTitle": "1.6. Array — Initializing an Array",
      "explanation": [
        "بدل ما تحجز مصفوفة وتسيبها فيها قيم عشوائية (`garbage values`) من الرام، السلايد بتوريك إزاي تديها قيم أولية من لحظة ما تعرّفها.",
        "في C++ تقدر تكتب الحجم وتدي القيم، أو تسيب `[ ]` فاضية والـ compiler يعدهم لوحده، أو تدي قيم أقل والباقي يتصفّر أوتوماتيك."
      ],
      "code": [
        {
          "label": "طرق تهيئة الـ Array في C++",
          "lang": "C++",
          "code": "int a[5] = {10, 20, 30, 40, 50}; // Full\nint b[]  = {1, 2, 3};            // Size inferred = 3\nint c[5] = {1, 2};               // {1, 2, 0, 0, 0}\nint d[5] = {0};                  // All zeros: {0, 0, 0, 0, 0}",
          "note": "لو جالك في امتحان قيمة `c[3]` في `int c[5] = {1, 2};` — الإجابة **0** مش garbage!",
          "lines": [
            {
              "code": "int a[5] = {10, 20, 30, 40, 50};",
              "desc": "تهيئة كاملة: حجز 5 خانات ووضع الـ 5 قيم بالترتيب من `a[0]` لحد `a[4]`."
            },
            {
              "code": "int b[]  = {1, 2, 3};",
              "desc": "ترك الحجم فاضي: الكمبايلر يعد القيم اللي بين `{}` ويحجز الحجم `3` تلقائياً."
            },
            {
              "code": "int c[5] = {1, 2};",
              "desc": "تهيئة جزئية: `c[0] = 1` و `c[1] = 2`، وباقي الخانات (`c[2], c[3], c[4]`) بتتصفّر `0` تلقائياً."
            },
            {
              "code": "int d[5] = {0};",
              "desc": "طريقة سريعة لتصفير جميع عناصر المصفوفة: `d[0]` تاخد `0` والباقي يتصفّر تلقائياً."
            }
          ]
        }
      ],
      "notebook": {
        "title": "Array Initialization Rules",
        "lines": [
          {
            "en": "Initialization Forms:",
            "ar": "طرق تهيئة المصفوفة:",
            "isGroup": true
          },
          {
            "en": "1. Full: int a[5] = {1, 2, 3, 4, 5};",
            "ar": "تحديد الحجم وجميع القيم."
          },
          {
            "en": "2. Auto Size: int b[] = {1, 2, 3};",
            "ar": "ترك الحجم للكمبايلر."
          },
          {
            "en": "3. Partial: int c[5] = {1, 2}; -> rest = 0",
            "ar": "تهيئة جزئية والباقي يُصفّر تلقائياً."
          },
          {
            "en": "4. All Zeros: int d[5] = {0};",
            "ar": "تصفير كل عناصر المصفوفة.",
            "endGroup": true
          }
        ]
      }
    },
    {
      "num": 19,
      "title": "الوصول لعناصر المصفوفة (Accessing Array Elements)",
      "enTitle": "1.6. Array — Accessing Array Elements",
      "explanation": [
        "علشان تقرأ قيمة من المصفوفة أو تغيّر قيمتها، بتكتب اسم المصفوفة وجنبه رقم الخانة بين قوسين مربعين `[ ]`.",
        "العملية دي سريعة جداً (`O(1)`) لأن الكمبيوتر بينط على عنوان الخانة على طول من غير ما يعدّي على اللي قبلها."
      ],
      "code": [
        {
          "label": "الوصول لعناصر المصفوفة وتعديلها",
          "lang": "C++",
          "code": "int arr[5] = {10, 20, 30, 40, 50};\ncout << arr[0] << endl;\narr[2] = 100;\ncout << arr[2] << endl;",
          "trace": {
            "title": "تتبع التنفيذ (Dry-Run / Trace)",
            "cols": [
              "Step",
              "Statement",
              "arr[0]",
              "arr[2]",
              "Printed"
            ],
            "rows": [
              [
                "1",
                "int arr[5] = {10,20,30,40,50};",
                "10",
                "30",
                "-"
              ],
              [
                "2",
                "cout << arr[0] << endl;",
                "10",
                "30",
                "10"
              ],
              [
                "3",
                "arr[2] = 100;",
                "10",
                "100",
                "-"
              ],
              [
                "4",
                "cout << arr[2] << endl;",
                "10",
                "100",
                "100"
              ]
            ]
          },
          "output": "10\n100",
          "lines": [
            {
              "code": "int arr[5] = {10, 20, 30, 40, 50};",
              "desc": "تعريف مصفوفة من 5 أعداد صحيحة بالترتيب من index 0 لحد 4."
            },
            {
              "code": "cout << arr[0] << endl;",
              "desc": "قراءة وطباعة أول عنصر في المصفوفة (`10`) ثم نزول سطر جديد."
            },
            {
              "code": "arr[2] = 100;",
              "desc": "تعديل العنصر الثالث (index رقم `2`) من `30` إلى `100`."
            },
            {
              "code": "cout << arr[2] << endl;",
              "desc": "طباعة العنصر الثالث بعد التعديل (`100`) للتأكد من تغيير قيمته."
            }
          ]
        }
      ],
      "notebook": {
        "title": "Accessing Array Elements",
        "lines": [
          {
            "en": "Access syntax: arr[index] (read or write) — O(1) time",
            "ar": "الوصول أو التعديل عبر اسم المصفوفة ورقم الـ index في زمن O(1)."
          },
          {
            "en": "C++ does NOT auto-check bounds -> beware out-of-bounds bugs",
            "ar": "لغة C++ لا تتحقق تلقائياً من تجاوز حدود المصفوفة."
          }
        ]
      }
    },
    {
      "num": 20,
      "title": "المرور على عناصر المصفوفة (Traversing an Array)",
      "enTitle": "Array — Traversing an Array",
      "explanation": [
        "كلمة `Traversal` معناها **\"نلف على كل عنصر في المصفوفة مرة واحدة\"** — سواء عشان نطبعه، نجمعه، أو ندور على أكبر قيمة فيه.",
        "الطريقة الكلاسيكية في C++ هي `for` loop بتبدأ من `i = 0` وتقف عند `i < size` (أصغر من الحجم، مش أصغر من أو يساوي!)."
      ],
      "code": [
        {
          "label": "المرور على عناصر المصفوفة (Traversal)",
          "lang": "C++",
          "code": "int arr[5] = {10, 20, 30, 40, 50};\nfor (int i = 0; i < 5; i++) {\n    cout << arr[i] << \" \";\n}",
          "trace": {
            "title": "تتبع اللوب (Dry-Run / Trace)",
            "cols": [
              "Iteration",
              "i",
              "i < 5 ?",
              "arr[i]",
              "Printed"
            ],
            "rows": [
              [
                "1",
                "0",
                "true",
                "10",
                "10 "
              ],
              [
                "2",
                "1",
                "true",
                "20",
                "20 "
              ],
              [
                "3",
                "2",
                "true",
                "30",
                "30 "
              ],
              [
                "4",
                "3",
                "true",
                "40",
                "40 "
              ],
              [
                "5",
                "4",
                "true",
                "50",
                "50 "
              ],
              [
                "Stop",
                "5",
                "false",
                "-",
                "Loop ends"
              ]
            ]
          },
          "output": "10 20 30 40 50 ",
          "lines": [
            {
              "code": "int arr[5] = {10, 20, 30, 40, 50};",
              "desc": "تعريف مصفوفة من 5 عناصر."
            },
            {
              "code": "for (int i = 0; i < 5; i++) {",
              "desc": "حلقة تكرار تبدأ من أول index (`0`)، تستمر طالما `i < 5` (يعني آخر قيمة `4`)، وتزيد `i` بمقدار 1 كل لفة."
            },
            {
              "code": "    cout << arr[i] << \" \";",
              "desc": "طباعة العنصر الموجود عند الخانة رقم `i` ثم مسافة."
            },
            {
              "code": "}",
              "desc": "نهاية الحلقة بعد المرور على الـ 5 عناصر."
            }
          ]
        }
      ],
      "complexity": [
        {
          "op": "Traverse all n elements",
          "time": "O(n)",
          "space": "O(1)"
        }
      ],
      "notebook": {
        "title": "Array Traversal",
        "lines": [
          {
            "en": "Traversal: Visiting every element once using a loop (i = 0; i < n; i++)",
            "ar": "المرور على كل عنصر مرة واحدة بـ loop من 0 إلى n-1."
          },
          {
            "en": "Time Complexity: O(n)",
            "ar": "الزمن خطي O(n)."
          }
        ]
      },
      "examSpot": {
        "tag": "Off-by-one Bug",
        "items": [
          {
            "en": "for (int i = 0; i <= 5; i++) on int arr[5]",
            "ar": "غلط! دي هتلف 6 مرات وتدخل على `arr[5]` (برة الحدود). الصح `i < 5`."
          }
        ]
      }
    },
    {
      "num": 21,
      "title": "مقدمة المصفوفات متعددة الأبعاد (Multidimensional Arrays)",
      "enTitle": "1.7. Multidimensional Arrays",
      "explanation": [
        "بعد ما فهمنا المصفوفة `1D` (صف واحد)، هنا بننتقل لمستوى أعلى: إزاي نخزّن **أكتر من صف** أو جدول كامل أو حتى مكعّب ثلاثي الأبعاد؟",
        "فكّر فيها بكل بساطة كـ **مصفوفة جوه مصفوفة**!"
      ],
      "points": [
        {
          "term": "1D Array",
          "desc": "صف واحد من العناصر: `arr[i]`."
        },
        {
          "term": "2D Array",
          "desc": "جدول من صفوف وأعمدة: `arr[row][col]`."
        },
        {
          "term": "3D+ Array",
          "desc": "مكعب أو عدة جداول فوق بعض: `arr[x][y][z]`."
        }
      ],
      "notebook": {
        "title": "1.7 Multidimensional Arrays Intro",
        "lines": [
          {
            "en": "Multidimensional array = An array of arrays (2D = table, 3D = cube/layers)",
            "ar": "مصفوفة متعددة الأبعاد = مصفوفة من مصفوفات (جدول أو مكعب)."
          }
        ]
      }
    },
    {
      "num": 22,
      "title": "فاصل القسم: المصفوفة ثنائية الأبعاد (2D Arrays)",
      "enTitle": "1.7.1. Two-Dimensional Arrays",
      "explanation": [
        "دي سلايد عنوان بتبدأ بيها شرح **الـ 2D Array** — وأهم نوع هتتعامل معاه في الامتحانات والبرمجة بعد الـ 1D."
      ],
      "notebook": {
        "title": "1.7.1 2D Arrays Section",
        "lines": [
          {
            "en": "2D Array: Organized in Rows and Columns like a matrix/spreadsheet",
            "ar": "مصفوفة ثنائية الأبعاد مرتبة في صفوف وأعمدة زي الإكسل."
          }
        ]
      }
    },
    {
      "num": 23,
      "title": "تعريف المصفوفة ثنائية الأبعاد في C++",
      "enTitle": "1.7.1. Two-Dimensional Arrays — Definition",
      "explanation": [
        "لو عندك **4 طلاب** وكل طالب ليه **3 امتحانات**، بدل ما تعمل 4 مصفوفات 1D منفصلة، بنعمل **مصفوفة واحدة 2D** زي جدول إكسل بالظبط!",
        "بتكتب قوسين مربعين ورا بعض: **الأول دايماً للصفوف (`ROWS`)** و **التاني دايماً للأعمدة (`COLS`)**."
      ],
      "easyGuide": {
        "title": "ليه بنستخدم `const int` للحجم؟",
        "analogy": "لو احتجت تغيّر عدد الطلاب من 4 لـ 50، بتغيّر رقم واحد بس فوق (`const int ROWS = 50;`) بدل ما تلف تدور على كل رقم 4 في البرنامج كله.",
        "steps": [
          "أول قوس `[ROWS]` = عدد الصفوف (في المثال: 4).",
          "تاني قوس `[COLS]` = عدد الأعمدة (في المثال: 3).",
          "إجمالي عدد العناصر = `ROWS × COLS = 4 × 3 = 12` عنصر."
        ],
        "shortcut": "arr[ROWS][COLS] -> Row FIRST, Column SECOND."
      },
      "code": [
        {
          "label": "تعريف 2D Array — كود المحاضرة",
          "lang": "C++",
          "code": "const int ROWS = 4, COLS = 3;\nint exams[ROWS][COLS];",
          "note": "بيحجز `4 × 3 = 12` خانة من نوع `int` (48 بايت متجاورة في الرام).",
          "lines": [
            {
              "code": "const int ROWS = 4, COLS = 3;",
              "desc": "تعريف ثابتين (`const`) لا تتغير قيمتهم أثناء التشغيل: 4 صفوف و 3 أعمدة."
            },
            {
              "code": "int exams[ROWS][COLS];",
              "desc": "حجز مصفوفة ثنائية الأبعاد باسم `exams` فيها `4 × 3 = 12` خانة من نوع `int` (الأول للصفوف والثاني للأعمدة)."
            }
          ]
        }
      ],
      "notebook": {
        "title": "2D Array Definition",
        "lines": [
          {
            "en": "Syntax: type name[ROWS][COLS]; (First = rows, Second = columns)",
            "ar": "الأول للصفوف والثاني للأعمدة."
          },
          {
            "en": "Total elements = ROWS × COLS (4 × 3 = 12)",
            "ar": "إجمالي العناصر = الصفوف × الأعمدة."
          }
        ]
      }
    },
    {
      "num": 24,
      "title": "تمثيل الـ 2D Array والوصول لعناصرها",
      "enTitle": "1.7.1. Two-Dimensional Array Representation",
      "explanation": [
        "السلايد دي بترسم جدول الـ `exams[4][3]` كامل قدامك عشان تشوف كل خانة ليها رقمين (Row Index, Col Index).",
        "خد بالك إن **الصفوف** بتبدأ من `0` لـ `3` (4 صفوف)، و **الأعمدة** بتبدأ من `0` لـ `2` (3 أعمدة)."
      ],
      "matrices": [
        {
          "label": "خريطة Indices مصفوفة exams[4][3]",
          "parts": [
            {
              "caption": "4 Rows × 3 Cols",
              "cols": 3,
              "cells": [
                "[0][0]",
                "[0][1]",
                "[0][2]",
                "[1][0]",
                "[1][1]",
                "[1][2]",
                "[2][0]",
                "[2][1]",
                {
                  "t": "[2][2]=86",
                  "hl": "copper"
                },
                "[3][0]",
                "[3][1]",
                "[3][2]"
              ]
            }
          ],
          "note": "لاحظ إن `exams[2][2] = 86;` موجودة في **الصف التالت** (index 2) و **العمود التالت** (index 2)!"
        }
      ],
      "points": [
        {
          "term": "Two subscripts",
          "desc": "لازم تستخدم رقمين بين قوسين `[row][col]` عشان توصل لأي عنصر."
        },
        {
          "term": "exams[2][2] = 86",
          "desc": "بتخزن القيمة `86` في الصف رقم 2 والعمود رقم 2 (يعني الصف التالت والعمود التالت بالعد البشري)."
        },
        {
          "term": "Rows vs Columns",
          "desc": "السطور الأفقية هي الـ `rows`، والصفوف الرأسية هي الـ `columns`."
        }
      ],
      "notebook": {
        "title": "2D Array Indexing",
        "lines": [
          {
            "en": "Use two subscripts: name[row][col] (both 0-based)",
            "ar": "الوصول عبر رقمين يبدآن من صفر: [الصف][العمود]."
          },
          {
            "en": "exams[2][2] = 86 sets the 3rd row, 3rd column element to 86",
            "ar": "exams[2][2] تعني الصف الثالث، العمود الثالث."
          }
        ]
      }
    },
    {
      "num": 25,
      "title": "تخزين الـ 2D Array في الرام (Row-Major Order)",
      "enTitle": "2D Array Memory Representation (Visual)",
      "explanation": [
        "سؤال عبقري: إحنا بنتخيل الـ 2D Array جدول، بس **الرام أصلاً خط مستقيم واحد**! إزاي الكمبيوتر بيخزّن الجدول فيها؟",
        "في C++ (و C و Python)، الكمبيوتر بيحطهم **صف ورا صف** جنب بعض في خط مستقيم — وده اسمه `Row-Major Order`."
      ],
      "depth": {
        "title": "معادلة عنوان العنصر في Row-Major (مهمة جداً)",
        "paragraphs": [
          "لو المصفوفة `A[ROWS][COLS]` بتبدأ عند عنوان `Base`، وحجم العنصر الواحد `s` بايت:",
          "علشان توصل لـ `A[i][j]`، بتعدّي `i` صفوف كاملة (كل صف فيه `COLS` عنصر)، وبعدين تمشي `j` خطوات جوه الصف الحالي."
        ],
        "formula": "Address(A[i][j]) = Base + ((i * COLS) + j) * sizeof(type)"
      },
      "points": [
        {
          "term": "Linear RAM",
          "desc": "الذاكرة الفيزيائية أحادية البعد (صف واحد من العناوين)."
        },
        {
          "term": "Row-Major Order",
          "desc": "تخزين الصف الأول كله (`row 0`)، بعديه الصف التاني (`row 1`)، وهكذا."
        },
        {
          "term": "Contiguous layout",
          "desc": "جميع عناصر المصفوفة الـ 2D لازقة في بعض في الرام من غير فواصل."
        }
      ],
      "notebook": {
        "title": "Row-Major Order in C++",
        "lines": [
          {
            "en": "C++ stores 2D arrays in RAM row-by-row (Row-Major Order)",
            "ar": "لغة C++ تخزن المصفوفة 2D في الرام صفاً بعد صف."
          },
          {
            "en": "Formula: Base + (i * COLS + j) * sizeof(type)",
            "ar": "معادلة حساب العنوان الفعلي في الذاكرة."
          }
        ]
      },
      "examSpot": {
        "tag": "Calculation",
        "items": [
          {
            "en": "Find address of A[2][1] if Base=1000, COLS=3, sizeof(int)=4.",
            "ar": "التعويض: `1000 + ((2 × 3) + 1) × 4 = 1000 + 28 = 1028`."
          }
        ]
      }
    },
    {
      "num": 26,
      "title": "تكملة بصرية لتخزين الـ 2D Array في الذاكرة",
      "enTitle": "2D Array Memory Layout — Cont.",
      "explanation": [
        "السلايد دي بتأكّد بصرياً على فكرة إنك لما تمشي بالـ loop على **الصفوف برّه والأعمدة جوه**، إنت بتمشي في الرام بالترتيب الحقيقي ليها.",
        "وده السبب إن المشي **Row-by-Row** أسرع على الـ CPU Cache من المشي عمود عمود!"
      ],
      "points": [
        {
          "term": "Logical view",
          "desc": "الشكل اللي إحنا بنتخيله (جدول 2D صفوف وأعمدة)."
        },
        {
          "term": "Physical view",
          "desc": "الشكل الحقيقي جوه الرام (خط 1D متتابع من العناوين)."
        },
        {
          "term": "Cache friendliness",
          "desc": "المشي بالصفوف بيستغل الـ CPU Cache بكفاءة أعلى."
        }
      ],
      "notebook": {
        "title": "Logical vs Physical View",
        "lines": [
          {
            "en": "Logical view = Table (rows × cols); Physical view = 1D contiguous block in RAM",
            "ar": "منطقياً جدول، وفيزيائياً بلوك واحد متجاور في الرام."
          }
        ]
      }
    },
    {
      "num": 27,
      "title": "مثال بصري إضافي على الـ 2D Array",
      "enTitle": "2D Array Visual Example",
      "explanation": [
        "مثال تطبيقي مصوّر بيوضحلك إزاي نقرأ ونطبع كل صف وعمود في المصفوفة الـ 2D باستخدام `Nested Loops` (لوب جوه لوب)."
      ],
      "notebook": {
        "title": "Nested Loops for 2D Array",
        "lines": [
          {
            "en": "Outer loop = rows, Inner loop = columns -> visits all ROWS × COLS elements",
            "ar": "اللوب الخارجية للصفوف والداخلية للأعمدة."
          }
        ]
      }
    },
    {
      "num": 28,
      "title": "تهيئة المصفوفة ثنائية الأبعاد (2D Array Initialization)",
      "enTitle": "2D Array Initialization",
      "explanation": [
        "في C++ بنهيّئ المصفوفة الـ 2D **صف بصف (`row-by-row`)** باستخدام أقواس `{ }` داخلية لكل صف.",
        "وبرضه ينفع تشيل الأقواس الداخلية، أو تسيب بعض القيم فاضية والكمبيوتر هيحط مكانها `0` (أو `NULL`) أوتوماتيك."
      ],
      "matrices": [
        {
          "label": "مصفوفة exams[2][2] من السلايد",
          "parts": [
            {
              "caption": "exams[2][2]",
              "cols": 2,
              "cells": [
                "84",
                "78",
                "92",
                "97"
              ]
            }
          ],
          "note": "الصف 0: `{84, 78}` — الصف 1: `{92, 97}`."
        }
      ],
      "code": [
        {
          "label": "تهيئة 2D Array — كود المحاضرة",
          "lang": "C++",
          "code": "const int ROWS = 2, COLS = 2;\nint exams[ROWS][COLS] = {\n    { 84, 78 },\n    { 92, 97 }\n};",
          "note": "الصف 0 ياخد `{84, 78}` والصف 1 ياخد `{92, 97}`. لو نقصت قيمة تتصفّر تلقائياً.",
          "lines": [
            {
              "code": "const int ROWS = 2, COLS = 2;",
              "desc": "تعريف عدد الصفوف (2) وعدد الأعمدة (2) كثوابت."
            },
            {
              "code": "int exams[ROWS][COLS] = {",
              "desc": "بدء تعريف وتهيئة مصفوفة `exams` بحجم `2 × 2`."
            },
            {
              "code": "    { 84, 78 },",
              "desc": "قيم الصف الأول (`row 0`): `exams[0][0] = 84` و `exams[0][1] = 78`."
            },
            {
              "code": "    { 92, 97 }",
              "desc": "قيم الصف الثاني (`row 1`): `exams[1][0] = 92` و `exams[1][1] = 97`."
            },
            {
              "code": "};",
              "desc": "إغلاق أقواس التهيئة وإنهاء الجملة بفاصلة منقوطة `;`."
            }
          ]
        }
      ],
      "notebook": {
        "title": "2D Array Initialization",
        "lines": [
          {
            "en": "Initialized row-by-row: int a[2][2] = { {84, 78}, {92, 97} };",
            "ar": "التهيئة بتكون صف بصف."
          },
          {
            "en": "Inner braces { } can be omitted; omitted elements default to 0 / NULL",
            "ar": "يمكن حذف الأقواس الداخلية، وأي قيمة ناقصة تصبح 0."
          }
        ]
      }
    },
    {
      "num": 29,
      "title": "تمرير الـ 2D Array كـ Parameter لدالة",
      "enTitle": "Two-Dimensional Array as Parameter, Argument",
      "explanation": [
        "هنا فيه قاعدة ذهبية في C++ **لازم** تيجي في الامتحان:",
        "لما تبعت مصفوفة 2D لـ function، ينفع تسيب قوس **الصفوف `[ ]` فاضي**، بس **ممنوع** تسيب قوس **الأعمدة `[COLS]` فاضي**!"
      ],
      "easyGuide": {
        "title": "ليه C++ بتجبرك تكتب عدد الأعمدة [COLS]؟",
        "analogy": "ارجع لمعادلة الميموري: `Base + (i * COLS + j) * size`. الكمبيوتر يقدر ينط للصف التاني من غير ما يعرف **فيه كام صف**، بس مستحيل يعرف الصف الواحد عرضه كام بايت من غير ما يعرف **`COLS`**!",
        "steps": [
          "في نداء الدالة (call): بتكتب اسم المصفوفة بس `getExams(exams, 2);`.",
          "في تعريف الدالة (prototype / header): بتكتب `int exams[][COLS], int rows`.",
          "عدد الصفوف بتبعته كمتغير عادي `int rows`."
        ],
        "shortcut": "In 2D params: [ ] for rows is optional, [COLS] is MANDATORY!"
      },
      "code": [
        {
          "label": "تمرير 2D Array كـ Parameter — كود المحاضرة",
          "lang": "C++",
          "code": "const int COLS = 2;\n\n// Prototype\nvoid getExams(int [][COLS], int);\n\n// Header\nvoid getExams(int exams[][COLS], int rows) {\n    // function body\n}\n\n// Call\ngetExams(exams, 2);",
          "note": "البُعد الأول `[ ]` بيتساب فاضي، والبُعد التاني `[COLS]` إجباري يكون موجود.",
          "lines": [
            {
              "code": "const int COLS = 2;",
              "desc": "تعريف عدد الأعمدة كـ `const int` عشان نستخدمه في تعريف الدالة."
            },
            {
              "code": "void getExams(int [][COLS], int);",
              "desc": "الـ Prototype: نبلغ الكمبايلر إن فيه دالة اسمها `getExams` تاخد مصفوفة 2D (أول `[]` فاضي والتاني `[COLS]` إجباري) وعدد الصفوف `int`."
            },
            {
              "code": "void getExams(int exams[][COLS], int rows) {",
              "desc": "رأس الدالة (Header): يستقبل المصفوفة باسم `exams` وعدد صفوفها في `rows`."
            },
            {
              "code": "getExams(exams, 2);",
              "desc": "استدعاء الدالة: بنمرر اسم المصفوفة فقط بدون أقواس مربعة `exams` ثم عدد الصفوف `2`."
            }
          ]
        }
      ],
      "notebook": {
        "title": "Passing 2D Array to Function",
        "lines": [
          {
            "en": "Call: Pass array name only -> getExams(exams, 2);",
            "ar": "في النداء بنبعت اسم المصفوفة فقط."
          },
          {
            "en": "Prototype/Header: First [] empty, [COLS] MUST be specified",
            "ar": "القوس الأول فاضي، والتاني (الأعمدة) إجباري يتكتب."
          }
        ]
      },
      "examSpot": {
        "tag": "Must-Know Trap",
        "items": [
          {
            "en": "Which header is valid? void f(int a[][], int r) vs void f(int a[][3], int r)",
            "ar": "الصحيح فقط `void f(int a[][3], int r)` — البُعد التاني إجباري في C++!"
          }
        ]
      },
      "quiz": {
        "question": "When passing a 2D array to a C++ function, which dimension MUST be specified in the parameter list?",
        "options": [
          "Only the number of rows (first dimension)",
          "Only the number of columns (second dimension)",
          "Neither dimension is needed",
          "Both must be left empty"
        ],
        "correct": 1,
        "explanation": "لأن C++ بتخزن الـ 2D Array بطريقة `Row-Major` ومحتاجة `COLS` عشان تحسب عنوان الصفوف: `Base + (i * COLS + j) * size`."
      }
    },
    {
      "num": 30,
      "title": "توضيح إضافي لتمرير الـ 2D Array",
      "enTitle": "2D Array Parameter Passing (Diagram)",
      "explanation": [
        "السلايد دي صورة توضيحية بتربط بين **تعريف المصفوفة** في `main` وبين **إزاي الدالة بتستقبلها**.",
        "افتكر إن المصفوفة بتتبعت `Pass by Reference` تلقائياً (يعني الدالة بتشتغل على نفس المكان في الرام مش نسخة جديدة!)."
      ],
      "notebook": {
        "title": "2D Array Parameter Behavior",
        "lines": [
          {
            "en": "Arrays are passed by address (no full copy is made)",
            "ar": "المصفوفات تُمرَّر بالعنوان؛ التعديل بداخل الدالة يؤثر على الأصل."
          }
        ]
      }
    },
    {
      "num": 31,
      "title": "مثال عملي: دالة showArray",
      "enTitle": "Example: The showArray Function",
      "explanation": [
        "دي صورة مثال لكود دالة `showArray` اللي بتطبع عناصر مصفوفة 2D باستخدام **Nested for loops**.",
        "بص على هيكلها: لوب خارجية للصفوف `row` ولوب داخلية للأعمدة `col`، وبعد ما الصف يخلص بتطبع `endl` عشان تنزل سطر جديد."
      ],
      "code": [
        {
          "label": "نموذج دالة showArray لطباعة 2D Array",
          "lang": "C++",
          "code": "void showArray(const int nums[][COLS], int rows) {\n    for (int r = 0; r < rows; r++) {\n        for (int c = 0; c < COLS; c++) {\n            cout << nums[r][c] << \" \";\n        }\n        cout << endl;\n    }\n}",
          "note": "وجود `const` قبل النوع بيمنع الدالة من تعديل البيانات بالغلط (حماية للقراءة فقط!).\nالـ `cout << endl;` اللي برّه اللوب الداخلية هي اللي بتطبع كل صف في سطر لوحده.",
          "lines": [
            {
              "code": "void showArray(const int nums[][COLS], int rows) {",
              "desc": "دالة لطباعة المصفوفة. كلمة `const` تمنع الدالة من تعديل عناصر المصفوفة (قراءة فقط)."
            },
            {
              "code": "    for (int r = 0; r < rows; r++) {",
              "desc": "اللوب الخارجية: تمشي على كل صف من `r = 0` لحد `rows - 1`."
            },
            {
              "code": "        for (int c = 0; c < COLS; c++) {",
              "desc": "اللوب الداخلية: تمشي على كل عمود في الصف الحالي من `c = 0` لحد `COLS - 1`."
            },
            {
              "code": "            cout << nums[r][c] << \" \";",
              "desc": "طباعة العنصر في الصف `r` والعمود `c` ثم مسافة."
            },
            {
              "code": "        }",
              "desc": "نهاية طباعة عناصر الصف الواحد."
            },
            {
              "code": "        cout << endl;",
              "desc": "نزول سطر جديد بعد انتهاء الصف عشان يظهر الناتج كجدول."
            },
            {
              "code": "    }",
              "desc": "نهاية اللوب الخارجية."
            },
            {
              "code": "}",
              "desc": "نهاية الدالة."
            }
          ]
        }
      ],
      "notebook": {
        "title": "showArray Function Pattern",
        "lines": [
          {
            "en": "Use const if the function only reads/displays the array",
            "ar": "نستخدم const لو الدالة للطباعة والقراءة فقط."
          },
          {
            "en": "Put endl after the inner loop to print row-by-row",
            "ar": "نضع endl بعد اللوب الداخلية لطباعة كل صف في سطر."
          }
        ]
      }
    },
    {
      "num": 32,
      "title": "كيفية استدعاء دالة showArray",
      "enTitle": "How showArray Is Called",
      "explanation": [
        "السلايد دي بتورّيك منظر النداء جوه `main()` — إننا بننادي **نفس الدالة `showArray`** على أكتر من مصفوفة 2D ليهم نفس عدد الأعمدة `COLS` حتى لو عدد صفوفهم مختلف!"
      ],
      "code": [
        {
          "label": "مثال استدعاء showArray على مصفوفتين",
          "lang": "C++",
          "code": "int table1[3][COLS] = { ... };\nint table2[4][COLS] = { ... };\n\nshowArray(table1, 3); // 3 rows\nshowArray(table2, 4); // 4 rows",
          "note": "لاحظ الجمال: نفس الدالة اشتغلت مع `table1` (3 صفوف) ومع `table2` (4 صفوف) لأن المهم بس إن **`COLS` يكون واحد**!",
          "lines": [
            {
              "code": "int table1[3][COLS] = { ... };",
              "desc": "تعريف أول مصفوفة بـ 3 صفوف وعدد الأعمدة `COLS`."
            },
            {
              "code": "int table2[4][COLS] = { ... };",
              "desc": "تعريف تاني مصفوفة بـ 4 صفوف ونفس عدد الأعمدة `COLS`."
            },
            {
              "code": "showArray(table1, 3);",
              "desc": "استدعاء الدالة للمصفوفة الأولى وتمرير عدد صفوفها `3`."
            },
            {
              "code": "showArray(table2, 4);",
              "desc": "استدعاء نفس الدالة للمصفوفة التانية وتمرير عدد صفوفها `4` — يشتغل عادي لأن `COLS` واحد."
            }
          ]
        }
      ],
      "notebook": {
        "title": "Calling showArray",
        "lines": [
          {
            "en": "Same function can accept 2D arrays with different row counts as long as COLS matches",
            "ar": "نفس الدالة تقبل عدد صفوف مختلف طالما عدد الأعمدة متساوي."
          }
        ]
      }
    },
    {
      "num": 33,
      "title": "جمع كل عناصر مصفوفة 2D (التعريفات)",
      "enTitle": "Summing All Elements in a 2D Array — Setup",
      "explanation": [
        "دلوقتي هنطبق 3 أنماط مهمة جداً للامتحان على مصفوفات 2D: **(1) جمع الجدول كله، (2) جمع كل صف لوحده، (3) جمع كل عمود لوحده**.",
        "السلايد دي بتجهّز البيانات للنمط الأول: جدول `5 × 5` ومتغير `total = 0` (المجمّع / Accumulator)."
      ],
      "code": [
        {
          "label": "تعريف مصفوفة 5×5 — كود المحاضرة",
          "lang": "C++",
          "code": "const int NUM_ROWS = 5;   // Number of rows\nconst int NUM_COLS = 5;   // Number of columns\nint total = 0;            // Accumulator\nint numbers[NUM_ROWS][NUM_COLS] = {\n    { 2, 7, 9, 6, 4 },\n    { 6, 1, 8, 9, 4 },\n    { 4, 3, 7, 2, 9 },\n    { 9, 9, 0, 3, 1 },\n    { 6, 2, 7, 4, 1 }\n};",
          "lines": [
            {
              "code": "const int NUM_ROWS = 5;",
              "desc": "ثابت لعدد الصفوف (5 صفوف)."
            },
            {
              "code": "const int NUM_COLS = 5;",
              "desc": "ثابت لعدد الأعمدة (5 أعمدة)."
            },
            {
              "code": "int total = 0;",
              "desc": "متغير المجمّع (Accumulator) اللي هنجمع فيه الـ 25 عنصر؛ لازم يبدأ بـ `0` عشان نجمع عليه صح."
            },
            {
              "code": "int numbers[NUM_ROWS][NUM_COLS] = { ... };",
              "desc": "تعريف مصفوفة `5 × 5` (25 عنصر) وتعبئتها بالقيم صفاً بعد صف."
            }
          ]
        }
      ],
      "notebook": {
        "title": "Sum All Elements — Setup",
        "lines": [
          {
            "en": "Accumulator variable (total = 0) initialized BEFORE both loops",
            "ar": "المجمّع total يبدأ بـ 0 خارج اللوبين عند جمع كل العناصر."
          }
        ]
      }
    },
    {
      "num": 34,
      "title": "جمع كل عناصر مصفوفة 2D (الكود + الناتج)",
      "enTitle": "Summing All Elements in a 2D Array — Code",
      "explanation": [
        "هنا بنكتب الـ `Nested for loops` علشان نجمع الـ 25 رقم جوه `total` ونطبع الناتج النهائي."
      ],
      "code": [
        {
          "label": "جمع كل عناصر المصفوفة 2D — كود المحاضرة",
          "lang": "C++",
          "code": "// Sum the array elements.\nfor (int row = 0; row < NUM_ROWS; row++) {\n    for (int col = 0; col < NUM_COLS; col++)\n        total += numbers[row][col];\n}\n\n// Display the sum.\ncout << \"The total is \" << total << endl;",
          "trace": {
            "title": "تتبع جمع كل صف (Dry-Run / Trace)",
            "cols": [
              "row",
              "Values (col 0 → 4)",
              "Row Sum",
              "total after row"
            ],
            "rows": [
              [
                "0",
                "2 + 7 + 9 + 6 + 4",
                "28",
                "28"
              ],
              [
                "1",
                "6 + 1 + 8 + 9 + 4",
                "28",
                "56"
              ],
              [
                "2",
                "4 + 3 + 7 + 2 + 9",
                "25",
                "81"
              ],
              [
                "3",
                "9 + 9 + 0 + 3 + 1",
                "22",
                "103"
              ],
              [
                "4",
                "6 + 2 + 7 + 4 + 1",
                "20",
                "123"
              ]
            ]
          },
          "output": "The total is 123",
          "lines": [
            {
              "code": "for (int row = 0; row < NUM_ROWS; row++) {",
              "desc": "اللوب الخارجية: تثبت الصف الحالي من `0` لحد `4`."
            },
            {
              "code": "    for (int col = 0; col < NUM_COLS; col++)",
              "desc": "اللوب الداخلية: تلف على كل أعمدة الصف الحالي من `0` لحد `4`."
            },
            {
              "code": "        total += numbers[row][col];",
              "desc": "تضيف قيمة العنصر `numbers[row][col]` على المجموع التراكمي `total` (اختصار لـ `total = total + numbers[row][col];`)."
            },
            {
              "code": "}",
              "desc": "نهاية اللوب الخارجية بعد جمع الـ 25 عنصر كلهم."
            },
            {
              "code": "cout << \"The total is \" << total << endl;",
              "desc": "طباعة المجموع النهائي (`123`) ثم سطر جديد."
            }
          ]
        }
      ],
      "complexity": [
        {
          "op": "Sum all R × C elements",
          "time": "O(R × C)",
          "space": "O(1)"
        }
      ],
      "notebook": {
        "title": "Sum All Elements — Result",
        "lines": [
          {
            "en": "Nested loop visits all 25 elements; total = 28+28+25+22+20 = 123",
            "ar": "جمع كل الصفوف يعطي 123."
          },
          {
            "en": "Complexity: Time O(R × C), Space O(1)",
            "ar": "الزمن يتناسب مع عدد العناصر R×C."
          }
        ]
      }
    },
    {
      "num": 35,
      "title": "جمع كل صف لوحده (معدل كل طالب — التعريفات)",
      "enTitle": "Summing the Rows of a 2D Array — Setup",
      "explanation": [
        "دلوقتي غيّرنا المطلوب: مش عاوزين مجموع الجدول كله! عاوزين **متوسط درجات كل طالب لوحده**.",
        "عندنا **3 طلاب** (صفوف)، وكل طالب ليه **5 درجات** (أعمدة)."
      ],
      "code": [
        {
          "label": "تعريف مصفوفة الدرجات — كود المحاضرة",
          "lang": "C++",
          "code": "const int NUM_STUDENTS = 3;\nconst int NUM_SCORES = 5;\ndouble total;    // Accumulator\ndouble average;  // To hold average scores\ndouble scores[NUM_STUDENTS][NUM_SCORES] = {\n    { 88, 97, 79, 86, 94 },\n    { 86, 91, 78, 79, 84 },\n    { 82, 73, 77, 82, 89 }\n};",
          "lines": [
            {
              "code": "const int NUM_STUDENTS = 3;",
              "desc": "عدد الصفوف = 3 طلاب."
            },
            {
              "code": "const int NUM_SCORES = 5;",
              "desc": "عدد الأعمدة = 5 درجات لكل طالب."
            },
            {
              "code": "double total;",
              "desc": "مجمّع من نوع `double` عشان القسمة بعد كده تحافظ على الكسور العشرية."
            },
            {
              "code": "double average;",
              "desc": "متغير لتخزين متوسط درجات الطالب الواحد."
            },
            {
              "code": "double scores[NUM_STUDENTS][NUM_SCORES] = { ... };",
              "desc": "جدول `3 × 5` فيه درجات التلات طلاب، كل صف لطالب."
            }
          ]
        }
      ],
      "notebook": {
        "title": "Row Sum / Average — Setup",
        "lines": [
          {
            "en": "3 rows (students) × 5 cols (scores); use double to keep decimal averages",
            "ar": "3 صفوف × 5 أعمدة؛ نستخدم double للحفاظ على الكسور."
          }
        ]
      }
    },
    {
      "num": 36,
      "title": "جمع كل صف لوحده (الكود + الناتج)",
      "enTitle": "Summing the Rows of a 2D Array — Code",
      "explanation": [
        "لاحظ التريكة المهمة في السلايد دي: السطر **`total = 0;`** اتحط **جوه اللوب الخارجية** قبل اللوب الداخلية!",
        "لو نسيته برّه، الطالب التاني هيجمع درجاته فوق درجات الطالب الأول!"
      ],
      "code": [
        {
          "label": "متوسط كل طالب (Row-by-Row) — كود المحاضرة",
          "lang": "C++",
          "code": "// Get each student's average score.\nfor (int row = 0; row < NUM_STUDENTS; row++) {\n    // Set the accumulator.\n    total = 0;\n\n    // Sum a row.\n    for (int col = 0; col < NUM_SCORES; col++)\n        total += scores[row][col];\n\n    // Get the average\n    average = total / NUM_SCORES;\n\n    // Display the average.\n    cout << \"Score average for student \"\n         << (row + 1) << \" is \" << average << endl;\n}",
          "trace": {
            "title": "تتبع كل طالب (Dry-Run / Trace)",
            "cols": [
              "row",
              "Student #",
              "total reset",
              "Row Sum",
              "average (÷ 5)"
            ],
            "rows": [
              [
                "0",
                "1",
                "0",
                "88+97+79+86+94 = 444",
                "88.8"
              ],
              [
                "1",
                "2",
                "0",
                "86+91+78+79+84 = 418",
                "83.6"
              ],
              [
                "2",
                "3",
                "0",
                "82+73+77+82+89 = 403",
                "80.6"
              ]
            ]
          },
          "output": "Score average for student 1 is 88.8\nScore average for student 2 is 83.6\nScore average for student 3 is 80.6",
          "lines": [
            {
              "code": "for (int row = 0; row < NUM_STUDENTS; row++) {",
              "desc": "اللوب الخارجية: تمشي على كل طالب (صف من `0` لحد `2`)."
            },
            {
              "code": "    total = 0;",
              "desc": "**سطر مهم جداً:** نصفر المجموع مع بداية كل طالب جديد عشان الدرجات متتراكمش على الطالب اللي قبله."
            },
            {
              "code": "    for (int col = 0; col < NUM_SCORES; col++)",
              "desc": "اللوب الداخلية: تلف على الـ 5 درجات الخاصة بالطالب الحالي."
            },
            {
              "code": "        total += scores[row][col];",
              "desc": "تجمع كل درجة من درجات الطالب `row` جوه `total`."
            },
            {
              "code": "    average = total / NUM_SCORES;",
              "desc": "تحسب متوسط الطالب بقسمة مجموعه على عدد الاختبارات (`5`)."
            },
            {
              "code": "    cout << \"Score average for student \" << (row + 1) << \" is \" << average << endl;",
              "desc": "تطبع رقم الطالب (نضيف `+1` عشان يظهر 1, 2, 3 بدل 0, 1, 2) ومتوسطه."
            },
            {
              "code": "}",
              "desc": "نهاية اللوب بعد حساب متوسط التلات طلاب."
            }
          ]
        }
      ],
      "notebook": {
        "title": "Summing Rows (Rule)",
        "lines": [
          {
            "en": "Row Sum: Outer = row, reset total = 0 inside outer loop, Inner = col",
            "ar": "جمع الصفوف: الصف برّه، صفّر total جواه، والعمود جوه."
          },
          {
            "en": "Average = total / NUM_COLS (5) -> 88.8, 83.6, 80.6",
            "ar": "اقسم على عدد الأعمدة."
          }
        ]
      },
      "examSpot": {
        "tag": "Logic Bug",
        "items": [
          {
            "en": "Forgetting total = 0 inside the outer loop",
            "ar": "أشهر غلطة في كود الامتحانات — لو `total = 0` برّه، المجاميع هتتراكم على بعض!"
          }
        ]
      }
    },
    {
      "num": 37,
      "title": "جمع كل عمود لوحده (متوسط كل امتحان — التعريفات)",
      "enTitle": "Summing the Columns of a 2D Array — Setup",
      "explanation": [
        "نفس جدول الدرجات بتاع الـ 3 طلاب × 5 اختبارات، بس المرة دي عاوزين **متوسط الفصل في كل امتحان** (يعني نجمع **عمود عمود**!)."
      ],
      "points": [
        {
          "term": "Goal changed",
          "desc": "المرة دي بنثبت رقم الامتحان (`col`) ونجمع درجات كل الطلاب (`row`)."
        },
        {
          "term": "Same matrix",
          "desc": "نفس `scores[3][5]` بتاعت السلايد 35."
        }
      ],
      "notebook": {
        "title": "Column Sum — Setup",
        "lines": [
          {
            "en": "Class average per test = sum each COLUMN across all students (rows)",
            "ar": "متوسط الفصل في كل امتحان = جمع كل عمود عبر جميع الطلاب."
          }
        ]
      }
    },
    {
      "num": 38,
      "title": "جمع كل عمود لوحده (الكود + الفرق الجوهري)",
      "enTitle": "Summing the Columns of a 2D Array — Code",
      "explanation": [
        "علشان تجمع **عمود عمود** بدل صف صف، بنعمل حركة بسيطة جداً: **بنبدّل اللوبين**!",
        "الـ `col` تطلع **برّه**، والـ `row` تنزل **جوه** — وبنقسم على **`NUM_STUDENTS`** (عدد الصفوف = 3) مش 5."
      ],
      "code": [
        {
          "label": "متوسط كل امتحان (Column-by-Column) — كود المحاضرة",
          "lang": "C++",
          "code": "// Get the class average for each score.\nfor (int col = 0; col < NUM_SCORES; col++) {\n    // Reset the accumulator.\n    total = 0;\n\n    // Sum a column\n    for (int row = 0; row < NUM_STUDENTS; row++)\n        total += scores[row][col];\n\n    // Get the average\n    average = total / NUM_STUDENTS;\n\n    // Display the class average.\n    cout << \"Class average for test \"\n         << (col + 1) << \" is \" << average << endl;\n}",
          "trace": {
            "title": "تتبع كل عمود/امتحان (Dry-Run / Trace)",
            "cols": [
              "col",
              "Test #",
              "total reset",
              "Column Sum",
              "average (÷ 3)"
            ],
            "rows": [
              [
                "0",
                "1",
                "0",
                "88 + 86 + 82 = 256",
                "85.3333"
              ],
              [
                "1",
                "2",
                "0",
                "97 + 91 + 73 = 261",
                "87"
              ],
              [
                "2",
                "3",
                "0",
                "79 + 78 + 77 = 234",
                "78"
              ],
              [
                "3",
                "4",
                "0",
                "86 + 79 + 82 = 247",
                "82.3333"
              ],
              [
                "4",
                "5",
                "0",
                "94 + 84 + 89 = 267",
                "89"
              ]
            ]
          },
          "output": "Class average for test 1 is 85.3333\nClass average for test 2 is 87\nClass average for test 3 is 78\nClass average for test 4 is 82.3333\nClass average for test 5 is 89",
          "lines": [
            {
              "code": "for (int col = 0; col < NUM_SCORES; col++) {",
              "desc": "اللوب الخارجية بقت على **الأعمدة** (`col` من `0` لحد `4`) عشان نثبت امتحان واحد في كل لفة."
            },
            {
              "code": "    total = 0;",
              "desc": "نصفر `total` مع بداية كل امتحان (عمود) جديد."
            },
            {
              "code": "    for (int row = 0; row < NUM_STUDENTS; row++)",
              "desc": "اللوب الداخلية بقت على **الصفوف** (`row` من `0` لحد `2`) عشان نجمع درجات الـ 3 طلاب في الامتحان ده."
            },
            {
              "code": "        total += scores[row][col];",
              "desc": "نضيف درجة الطالب `row` في الامتحان `col` على `total`."
            },
            {
              "code": "    average = total / NUM_STUDENTS;",
              "desc": "نحسب متوسط الفصل في الامتحان بقسمة المجموع على **عدد الطلاب (`3`)** مش `5`."
            },
            {
              "code": "    cout << \"Class average for test \" << (col + 1) << \" is \" << average << endl;",
              "desc": "نطبع رقم الامتحان (`col + 1`) ومتوسط الفصل فيه."
            },
            {
              "code": "}",
              "desc": "نهاية اللوب بعد حساب متوسط الـ 5 امتحانات."
            }
          ]
        }
      ],
      "notebook": {
        "title": "Summing Columns (Rule)",
        "lines": [
          {
            "en": "Column Sum: Outer = col, reset total = 0 inside, Inner = row",
            "ar": "جمع الأعمدة: العمود برّه، صفّر total جواه، والصف جوه."
          },
          {
            "en": "Divide by NUM_ROWS (3) for column average",
            "ar": "اقسم على عدد الصفوف."
          }
        ]
      },
      "examSpot": {
        "tag": "Compare",
        "items": [
          {
            "en": "Row sum vs Column sum loop order",
            "ar": "جمع صفوف → `row` برّه و `col` جوه. جمع أعمدة → `col` برّه و `row` جوه!"
          }
        ]
      }
    },
    {
      "num": 39,
      "title": "فاصل: المصفوفات ذات 3 أبعاد أو أكثر",
      "enTitle": "Arrays with Three or More Dimensions",
      "explanation": [
        "سلايد عنوان بتدخلنا على آخر جزء في المصفوفات: هل ينفع نعمل 3D أو 4D Array في C++؟ أيوة طبعاً!"
      ],
      "notebook": {
        "title": "3D+ Arrays Intro",
        "lines": [
          {
            "en": "C++ allows arrays with 3, 4, or more dimensions",
            "ar": "C++ تدعم مصفوفات بـ 3 أو 4 أبعاد أو أكثر."
          }
        ]
      }
    },
    {
      "num": 40,
      "title": "تعريف وتمرير المصفوفات 3D و 4D",
      "enTitle": "Arrays with Three or More Dimensions — Syntax",
      "explanation": [
        "نفس قاعدة الـ 2D بالظبط لما بنمرّر مصفوفة 3D أو 4D لدالة: **البُعد الأول بس هو اللي بيتساب فاضي `[ ]`**، و **كل الأبعاد اللي بعده لازم تتكتب**!"
      ],
      "code": [
        {
          "label": "مصفوفات 3D و 4D — كود المحاضرة",
          "lang": "C++",
          "code": "short rectSolid[2][3][5];\ndouble timeGrid[3][4][3][4];\n\nvoid getRectSolid(short [][3][5]);",
          "trace": {
            "title": "حساب عدد العناصر والأبعاد المطلوبة",
            "cols": [
              "Array",
              "Dimensions",
              "Total Elements",
              "Parameter Form"
            ],
            "rows": [
              [
                "rectSolid",
                "2 × 3 × 5",
                "30",
                "short [][3][5]"
              ],
              [
                "timeGrid",
                "3 × 4 × 3 × 4",
                "144",
                "double [][4][3][4]"
              ]
            ]
          },
          "lines": [
            {
              "code": "short rectSolid[2][3][5];",
              "desc": "مصفوفة ثلاثية الأبعاد (3D) فيها `2 × 3 × 5 = 30` عنصر من نوع `short`."
            },
            {
              "code": "double timeGrid[3][4][3][4];",
              "desc": "مصفوفة رباعية الأبعاد (4D) فيها `3 × 4 × 3 × 4 = 144` عنصر من نوع `double`."
            },
            {
              "code": "void getRectSolid(short [][3][5]);",
              "desc": "بروتوتايب لدالة تستقبل الـ 3D array: نسيب البُعد الأول فقط فاضي `[]` ونكتب كل الأبعاد الباقية `[3][5]` إجباري."
            }
          ]
        }
      ],
      "notebook": {
        "title": "Multi-D Arrays Rule",
        "lines": [
          {
            "en": "Total elements = product of all dimensions (2×3×5 = 30, 3×4×3×4 = 144)",
            "ar": "إجمالي العناصر = حاصل ضرب جميع الأبعاد."
          },
          {
            "en": "As parameter: specify ALL dimensions EXCEPT the 1st -> short [][3][5]",
            "ar": "عند التمرير لدالة: اكتب جميع الأبعاد ما عدا الأول."
          }
        ]
      },
      "examSpot": {
        "tag": "General Rule",
        "items": [
          {
            "en": "void f(int a[][3][4]) is valid; void f(int a[][][4]) is INVALID.",
            "ar": "الأول بس اللي فاضي، كل اللي بعده إجباري!"
          }
        ]
      }
    },
    {
      "num": 41,
      "title": "فاصل القسم: القوالب في C++ (Templates)",
      "enTitle": "1.9. Template in C++",
      "explanation": [
        "آخر موضوع في المحاضرة الأولى — ومهم جداً في **الـ Data Structures** لأنك بعد كده لما تعمل `Stack` أو `Linked List` هتبقى عاوزها تشيل `int` أو `string` أو أي نوع من غير ما تعيد كتابة الكلاس من الأول!"
      ],
      "notebook": {
        "title": "1.9 C++ Templates Section",
        "lines": [
          {
            "en": "Templates enable generic programming in C++ (foundation of STL)",
            "ar": "القوالب أساس البرمجة العامة ومكتبة STL في C++."
          }
        ]
      }
    },
    {
      "num": 42,
      "title": "ما هي الـ Templates؟ (What Are Templates?)",
      "enTitle": "What Are Templates?",
      "explanation": [
        "فكّر في الـ `Template` كـ **قالب/إسطمبة**: بدل ما تكتب 3 دوال نفس المنطق واحدة للـ `int` وواحدة للـ `double` وواحدة للـ `char`، بتكتب **قالب واحد** فيه نوع وهمي اسمه `T`، والكومبايلر بيعوّض عن `T` بالنوع الحقيقي وقت الـ Compile!"
      ],
      "easyGuide": {
        "title": "ليه الفكرة دي عبقرية؟",
        "analogy": "بدل ما تكتب نفس الدالة `maximum` تلات مرات (مرة للـ `int` ومرة للـ `double` ومرة للـ `char`)، بتكتب قالب واحد عام بنوع `T` والكمبايلر بيولّد النسخة المطلوبة تلقائياً وقت الـ Compile.",
        "steps": [
          "تكتب الكود **مرة واحدة فقط** (`Write once`).",
          "الكمبايلر بيتأكد من أنواع البيانات وقت الترجمة (`Type safety`).",
          "مفيش أي بطء وقت التشغيل لأن التعويض بيحصل في الـ **Compile-time**!"
        ],
        "shortcut": "Templates = Write once, use with ANY data type (Compile-time!)."
      },
      "points": [
        {
          "term": "Generic and reusable code",
          "desc": "كود عام وقابل لإعادة الاستخدام مع أكتر من نوع بيانات."
        },
        {
          "term": "Function Templates",
          "desc": "النوع الأول: قالب لدالة واحدة."
        },
        {
          "term": "Class Templates",
          "desc": "النوع التاني: قالب لكلاس كامل (زي `vector<int>` و `stack<string>`)."
        },
        {
          "term": "Type safety",
          "desc": "الكمبايلر بيكشف أخطاء الأنواع وقت الـ Compile مش بعد ما البرنامج يشتغل."
        },
        {
          "term": "Compile-time resolution",
          "desc": "مفيش تكلفة إضافية وقت التشغيل (`Runtime overhead`)."
        }
      ],
      "notebook": {
        "title": "What Are Templates?",
        "lines": [
          {
            "en": "Definition: Generic, reusable code written once for multiple data types",
            "ar": "كتابة كود عام مرة واحدة يعمل مع أنواع بيانات مختلفة."
          },
          {
            "en": "Types of Templates:",
            "ar": "أنواع القوالب:",
            "isGroup": true
          },
          {
            "en": "1. Function Templates",
            "ar": "قوالب الدوال."
          },
          {
            "en": "2. Class Templates",
            "ar": "قوالب الكلاسات.",
            "endGroup": true
          },
          {
            "en": "Benefits:",
            "ar": "المميزات:",
            "isGroup": true
          },
          {
            "en": "1. Code reusability",
            "ar": "إعادة استخدام الكود بدون تكرار."
          },
          {
            "en": "2. Type safety",
            "ar": "التحقق من الأنواع وقت الترجمة."
          },
          {
            "en": "3. Performance (compile-time resolution)",
            "ar": "أداء عالٍ بدون بطء وقت التشغيل.",
            "endGroup": true
          }
        ]
      },
      "examSpot": {
        "tag": "MCQ",
        "items": [
          {
            "en": "Templates are resolved at ____ time? Answer: Compile-time",
            "ar": "تريكة كلاسيكية: الـ Templates بتتحل **Compile-time** مش Run-time!"
          }
        ]
      }
    },
    {
      "num": 43,
      "title": "ليه Templates مش Function Overloading؟",
      "enTitle": "Why Templates? (Overloading vs Template)",
      "explanation": [
        "السؤال الطبيعي: \"طب ما أنا كنت بعمل `Function Overloading` وأكتب نفس اسم الدالة كذا مرة لـ `int` و `double`!\"",
        "الرد: في الـ Overloading إنت **بتكرّر نفس الكود** بإيدك لكل نوع، فلو عندك 10 أنواع أو احتجت تعدّل سطر، هتعدّله في 10 أماكن! أما الـ Template بتكتبه **مرة واحدة**."
      ],
      "points": [
        {
          "term": "Function Overloading",
          "desc": "كتابة نسخ متعددة من الدالة بنفس الاسم لأنواع مختلفة — مناسب لما يكون **المنطق مختلف** لكل نوع."
        },
        {
          "term": "Template",
          "desc": "كتابة نسخة **واحدة** فقط — مناسب لما يكون **نفس المنطق بالظبط** لكن أنواع مختلفة."
        }
      ],
      "notebook": {
        "title": "Overloading vs Template",
        "lines": [
          {
            "en": "Overloading: Multiple functions written manually (good if logic differs)",
            "ar": "تكرار الدالة يدوياً لكل نوع (مناسب لو المنطق مختلف)."
          },
          {
            "en": "Template: ONE blueprint written once (best when logic is identical)",
            "ar": "قالب واحد فقط (الأفضل لو نفس المنطق لكل الأنواع)."
          }
        ]
      }
    },
    {
      "num": 44,
      "title": "مقارنة الكود: Overloading vs Template",
      "enTitle": "Overloading vs Template (Code Comparison)",
      "explanation": [
        "السلايد دي صورة مقارنة بين الطريقتين في الكود: على الشمال بتكتب دالة `add` لـ `int`، ودالة تانية لـ `double`، وتالتة لـ `float`... وعلى اليمين **قالب واحد** بيغنيك عنهم كلهم!"
      ],
      "code": [
        {
          "label": "الفرق العملي في حجم الكود",
          "lang": "C++",
          "code": "// Overloading (Repetitive)\nint add(int a, int b) { return a + b; }\ndouble add(double a, double b) { return a + b; }\n\n// Template (One Blueprint)\ntemplate <typename T>\nT add(T a, T b) { return a + b; }",
          "note": "الـ Template بيقلل التكرار ويمنع أخطاء الـ copy-paste ويخلي الكود سهل الصيانة جداً.",
          "lines": [
            {
              "code": "int add(int a, int b) { return a + b; }",
              "desc": "نسخة أولى بالـ Overloading شغالة على `int` فقط."
            },
            {
              "code": "double add(double a, double b) { return a + b; }",
              "desc": "نسخة ثانية مكررة لنفس المنطق بالضبط لكن لنوع `double`."
            },
            {
              "code": "template <typename T>",
              "desc": "بداية تعريف قالب عام بنوع متغير `T` بدل ما نكرر الكود."
            },
            {
              "code": "T add(T a, T b) { return a + b; }",
              "desc": "دالة واحدة تشتغل مع أي نوع `T` يقبل علامة الجمع `+`."
            }
          ]
        }
      ],
      "notebook": {
        "title": "Why Template Wins for Same Logic",
        "lines": [
          {
            "en": "Template eliminates duplicate functions when algorithm/logic is the same",
            "ar": "يلغي تكرار الدوال لما يكون المنطق نفسه متطابق."
          }
        ]
      }
    },
    {
      "num": 45,
      "title": "قوالب الدوال (Function Templates — الصيغة العامة)",
      "enTitle": "1.9.1. Function Templates",
      "explanation": [
        "ده القالب الأساسي لأي `Function Template` في C++: قبل ما تكتب الدالة، بتحط سطر **`template <typename T>`** كأنك بتقول للكومبايلر: **\"اعتبر إن `T` ده نوع بيانات لسه هتعرفه لما أنادي الدالة!\"**."
      ],
      "code": [
        {
          "label": "الصيغة العامة لـ Function Template — كود المحاضرة",
          "lang": "C++",
          "code": "template <typename T>\nreturn_type function_name(T parameter) {\n    // code\n}",
          "lines": [
            {
              "code": "template <typename T>",
              "desc": "يُعرّف للكمبايلر إن السطر اللي تحته قالب، وإن `T` اسم نوع عام هيتحدد وقت استدعاء الدالة."
            },
            {
              "code": "return_type function_name(T parameter) {",
              "desc": "توقيع الدالة: نوع الإرجاع، اسم الدالة، وباراميتر من النوع العام `T`."
            },
            {
              "code": "    // code",
              "desc": "جسم الدالة والمنطق اللي هيتطبق على أي نوع بيانات مكان `T`."
            },
            {
              "code": "}",
              "desc": "نهاية تعريف الدالة القالب."
            }
          ]
        }
      ],
      "notebook": {
        "title": "1.9.1 Function Template Syntax",
        "lines": [
          {
            "en": "Syntax: template <typename T> return_type func(T param) { ... }",
            "ar": "الصيغة العامة لقالب الدالة."
          },
          {
            "en": "Note: typename and class keywords are interchangeable here",
            "ar": "كلمتا typename و class متساويتان في تعريف القالب."
          }
        ]
      }
    },
    {
      "num": 46,
      "title": "مثال Function Template: دالة maximum",
      "enTitle": "1.9.1. Function Templates — maximum Example",
      "explanation": [
        "مثال بسيط وواضح جداً: دالة **`maximum`** بتاخد قيمتين من نفس النوع `T` وترجع الأكبر بينهم باستخدام `Ternary Operator` (`? :`)."
      ],
      "code": [
        {
          "label": "دالة maximum — كود المحاضرة",
          "lang": "C++",
          "code": "template <typename T>\nT maximum(T a, T b) {\n    return (a > b) ? a : b;\n}",
          "lines": [
            {
              "code": "template <typename T>",
              "desc": "الإعلان عن قالب بنوع واحد `T`."
            },
            {
              "code": "T maximum(T a, T b) {",
              "desc": "الدالة تاخد قيمتين `a` و `b` من نفس النوع `T` وترجع قيمة من نفس النوع `T`."
            },
            {
              "code": "    return (a > b) ? a : b;",
              "desc": "معامل شرطي (Ternary): لو `a > b` يرجّع `a`، ولو لأ يرجّع `b`."
            },
            {
              "code": "}",
              "desc": "نهاية الدالة."
            }
          ]
        }
      ],
      "notebook": {
        "title": "maximum(T a, T b) Template",
        "lines": [
          {
            "en": "template <typename T> T maximum(T a, T b) { return (a > b) ? a : b; }",
            "ar": "ترجع الأكبر بين قيمتين من نفس النوع T."
          },
          {
            "en": "Both arguments must deduce to the same type T (unless explicitly cast/specified)",
            "ar": "لازم القيمتين يكونوا من نفس النوع T."
          }
        ]
      },
      "examSpot": {
        "tag": "Trap",
        "items": [
          {
            "en": "maximum(5, 3.14) — Error!",
            "ar": "تريكة مشهورة: `5` نوعه `int` و `3.14` نوعه `double` — الكومبايلر هيتلخبط `T` تبقى إيه! الحل: `maximum<double>(5, 3.14)`."
          }
        ]
      }
    },
    {
      "num": 47,
      "title": "استخدام دالة maximum في main()",
      "enTitle": "1.9.1. Function Templates — Usage & Output",
      "explanation": [
        "هنا بننادي **`maximum`** 3 مرات بـ 3 أنواع مختلفة: `int` و `double` و `char` — والكمبايلر **بيستنتج نوع `T` أوتوماتيك** من غير ما نكتبه!"
      ],
      "code": [
        {
          "label": "استدعاء maximum — كود المحاضرة",
          "lang": "C++",
          "code": "// Usage\nint main() {\n    cout << maximum(5, 10) << endl;       // int\n    cout << maximum(3.14, 2.71) << endl;  // double\n    cout << maximum('a', 'z') << endl;    // char\n}",
          "trace": {
            "title": "تتبع استنتاج النوع والمقارنة (Dry-Run / Trace)",
            "cols": [
              "Call",
              "T deduced",
              "a > b ?",
              "Returned"
            ],
            "rows": [
              [
                "maximum(5, 10)",
                "int",
                "5 > 10 (false)",
                "10"
              ],
              [
                "maximum(3.14, 2.71)",
                "double",
                "3.14 > 2.71 (true)",
                "3.14"
              ],
              [
                "maximum('a', 'z')",
                "char",
                "97 > 122 (false)",
                "z"
              ]
            ]
          },
          "output": "10\n3.14\nz",
          "lines": [
            {
              "code": "int main() {",
              "desc": "نقطة بداية تنفيذ البرنامج."
            },
            {
              "code": "    cout << maximum(5, 10) << endl;",
              "desc": "الكمبايلر يستنتج `T = int`، يقارن `5` و `10`، ويطبع `10`."
            },
            {
              "code": "    cout << maximum(3.14, 2.71) << endl;",
              "desc": "الكمبايلر يستنتج `T = double`، يقارن `3.14` و `2.71`، ويطبع `3.14`."
            },
            {
              "code": "    cout << maximum('a', 'z') << endl;",
              "desc": "الكمبايلر يستنتج `T = char`، يقارنهم بجدول ASCII (`97` vs `122`)، ويطبع `'z'`."
            },
            {
              "code": "}",
              "desc": "نهاية `main()`."
            }
          ]
        }
      ],
      "notebook": {
        "title": "maximum() Calls & Output",
        "lines": [
          {
            "en": "1. maximum(5, 10) -> 10 (T = int)",
            "ar": "مقارنة عددين صحيحين."
          },
          {
            "en": "2. maximum(3.14, 2.71) -> 3.14 (T = double)",
            "ar": "مقارنة عددين عشريين."
          },
          {
            "en": "3. maximum('a', 'z') -> z (T = char, ASCII)",
            "ar": "مقارنة حرفين حسب ASCII."
          }
        ]
      }
    },
    {
      "num": 48,
      "title": "قوالب الكلاسات (Class Templates — الصيغة العامة)",
      "enTitle": "1.9.2. Class Templates",
      "explanation": [
        "نفس الفكرة بالظبط بس على مستوى **الكلاس كامل** مش دالة واحدة! كده نقدر نعمل كلاس `Box` أو `Stack` أو `LinkedList` يشيل أي نوع بيانات `T`."
      ],
      "code": [
        {
          "label": "الصيغة العامة لـ Class Template — كود المحاضرة",
          "lang": "C++",
          "code": "template <typename T>\nclass ClassName {\n    // members and methods using T\n};",
          "lines": [
            {
              "code": "template <typename T>",
              "desc": "الإعلان عن قالب بنوع عام `T` للكلاس اللي تحته."
            },
            {
              "code": "class ClassName {",
              "desc": "بداية تعريف الكلاس باسم `ClassName`."
            },
            {
              "code": "    // members and methods using T",
              "desc": "كل المتغيرات (data members) والدوال (methods) جوه الكلاس تقدر تستخدم النوع `T`."
            },
            {
              "code": "};",
              "desc": "إغلاق تعريف الكلاس — **مهم:** متنساش الفاصلة المنقوطة `;` في آخر الكلاس."
            }
          ]
        }
      ],
      "notebook": {
        "title": "1.9.2 Class Template Syntax",
        "lines": [
          {
            "en": "Syntax: template <typename T> class ClassName { ... };",
            "ar": "قالب كلاس كامل يستخدم T في خصائصه ودواله."
          },
          {
            "en": "Instantiation: ClassName<Type> obj(...);",
            "ar": "عند إنشاء كائن نحدد النوع بين علامتي < >."
          }
        ]
      }
    },
    {
      "num": 49,
      "title": "فاصل: مثال 1 على Class Template (Box)",
      "enTitle": "1.9.2. Class Templates — Code Example 1",
      "explanation": [
        "سلايد تقديم لأول مثال عملي على `Class Template` وهو كلاس `Box` (صندوق بيشيل قيمة واحدة من أي نوع)."
      ],
      "notebook": {
        "title": "Class Template Example 1",
        "lines": [
          {
            "en": "Example 1: Generic Box<T> class storing a single value of any type",
            "ar": "مثال 1: كلاس Box<T> يخزن قيمة واحدة من أي نوع."
          }
        ]
      }
    },
    {
      "num": 50,
      "title": "كود كلاس Box<T> كامل مع الـ Output",
      "enTitle": "Class Template Example 1 — Box<T> Code",
      "explanation": [
        "هنا بنبني كلاس **`Box<T>`** فيه متغير `value` من نوع `T` و `Constructor` بياخد القيمة ودالة `show()` تطبعها.",
        "وفي `main()` عملنا صندوقين من نفس الكلاس: واحد بيشيل `int` (`50`) وواحد بيشيل `string` (`\"Hello\"`)!"
      ],
      "code": [
        {
          "label": "كلاس Box<T> — كود المحاضرة",
          "lang": "C++",
          "code": "template <typename T>\nclass Box {\npublic:\n    T value;\n\n    Box(T v) {\n        value = v;\n    }\n\n    void show() {\n        cout << \"Value: \" << value << \"\\n\";\n    }\n};\n\nint main() {\n    Box<int> intBox(50);\n    Box<string> strBox(\"Hello\");\n    intBox.show();\n    strBox.show();\n    return 0;\n}",
          "trace": {
            "title": "تتبع إنشاء الكائنات (Dry-Run / Trace)",
            "cols": [
              "Object",
              "T",
              "value",
              "show() Output"
            ],
            "rows": [
              [
                "intBox",
                "int",
                "50",
                "Value: 50"
              ],
              [
                "strBox",
                "string",
                "\"Hello\"",
                "Value: Hello"
              ]
            ]
          },
          "output": "Value: 50\nValue: Hello",
          "lines": [
            {
              "code": "template <typename T>",
              "desc": "تعريف قالب عام بنوع واحد `T`."
            },
            {
              "code": "class Box {",
              "desc": "بداية كلاس `Box`."
            },
            {
              "code": "public:",
              "desc": "جعل الخصائص والدوال متاحة للوصول من برّه الكلاس."
            },
            {
              "code": "    T value;",
              "desc": "متغير عضو اسمه `value` نوعه `T` (يتحدد عند إنشاء كل object)."
            },
            {
              "code": "    Box(T v) { value = v; }",
              "desc": "الـ Constructor: يستقبل قيمة `v` من نفس النوع `T` ويخزنها جوه `value`."
            },
            {
              "code": "    void show() { cout << \"Value: \" << value << \"\\n\"; }",
              "desc": "دالة تطبع كلمة `Value: ` وبعدها قيمة `value` ثم سطر جديد."
            },
            {
              "code": "};",
              "desc": "نهاية تعريف كلاس `Box`."
            },
            {
              "code": "Box<int> intBox(50);",
              "desc": "إنشاء object اسمه `intBox` مع تحديد `T = int` وإعطاء `value = 50`."
            },
            {
              "code": "Box<string> strBox(\"Hello\");",
              "desc": "إنشاء object تاني اسمه `strBox` مع تحديد `T = string` وإعطاء `value = \"Hello\"`."
            },
            {
              "code": "intBox.show();",
              "desc": "استدعاء `show()` على `intBox` → يطبع `Value: 50`."
            },
            {
              "code": "strBox.show();",
              "desc": "استدعاء `show()` على `strBox` → يطبع `Value: Hello`."
            },
            {
              "code": "return 0;",
              "desc": "إرجاع `0` للنظام للدلالة على إنهاء البرنامج بنجاح."
            }
          ]
        }
      ],
      "notebook": {
        "title": "Box<T> Output",
        "lines": [
          {
            "en": "Box<int> intBox(50); Box<string> strBox(\"Hello\");",
            "ar": "إنشاء كائنين من نفس القالب بنوعين مختلفين."
          },
          {
            "en": "Output: Value: 50  /  Value: Hello",
            "ar": "الناتج يطبع 50 ثم Hello."
          }
        ]
      }
    },
    {
      "num": 51,
      "title": "فاصل: مثال 2 على Class Template (Pair)",
      "enTitle": "1.9.2. Class Templates — Code Example 2",
      "explanation": [
        "تحدي أعلى شوية: طب لو عاوز الكلاس ياخد **نوعين مختلفين مع بعض** (مثلاً اسم `string` + سن `int`)؟ ده اللي بيعمله كلاس **`Pair<T1, T2>`**!"
      ],
      "notebook": {
        "title": "Class Template Example 2",
        "lines": [
          {
            "en": "Example 2: Pair<T1, T2> accepts TWO different data types",
            "ar": "مثال 2: قالب يقبل نوعين مختلفين من البيانات معاً."
          }
        ]
      }
    },
    {
      "num": 52,
      "title": "كود كلاس Pair<T1, T2> كامل مع الـ Output",
      "enTitle": "Class Template Example 2 — Pair<T1, T2> Code",
      "explanation": [
        "بص على السطر الأول: `template <typename T1, typename T2>` — كده `first` هياخد النوع الأول `T1`، و `second` هياخد النوع التاني `T2`!",
        "في `main()` جربنا زوج `(string, int)` وزوج تاني `(int, double)`."
      ],
      "code": [
        {
          "label": "كلاس Pair<T1, T2> — كود المحاضرة",
          "lang": "C++",
          "code": "template <typename T1, typename T2>\nclass Pair {\npublic:\n    T1 first;\n    T2 second;\n\n    Pair(T1 a, T2 b) {\n        first = a;\n        second = b;\n    }\n\n    void display() {\n        cout << \"First: \" << first << \", Second: \" << second << \"\\n\";\n    }\n};\n\nint main() {\n    Pair<string, int> person(\"John\", 30);\n    Pair<int, double> score(51, 9.5);\n    person.display();\n    score.display();\n    return 0;\n}",
          "trace": {
            "title": "تتبع إنشاء الكائنات (Dry-Run / Trace)",
            "cols": [
              "Object",
              "T1",
              "T2",
              "first",
              "second"
            ],
            "rows": [
              [
                "person",
                "string",
                "int",
                "\"John\"",
                "30"
              ],
              [
                "score",
                "int",
                "double",
                "51",
                "9.5"
              ]
            ]
          },
          "output": "First: John, Second: 30\nFirst: 51, Second: 9.5",
          "lines": [
            {
              "code": "template <typename T1, typename T2>",
              "desc": "تعريف قالب يقبل **نوعين مختلفين** مع بعض: `T1` و `T2`."
            },
            {
              "code": "class Pair {",
              "desc": "بداية كلاس `Pair` اللي بيشيل زوج من القيم."
            },
            {
              "code": "public:",
              "desc": "جعل الأعضاء والدوال متاحة من برّه الكلاس."
            },
            {
              "code": "    T1 first;",
              "desc": "أول قيمة في الزوج، نوعها `T1`."
            },
            {
              "code": "    T2 second;",
              "desc": "تاني قيمة في الزوج، نوعها `T2`."
            },
            {
              "code": "    Pair(T1 a, T2 b) { first = a; second = b; }",
              "desc": "الـ Constructor: يستقبل `a` (من نوع `T1`) و `b` (من نوع `T2`) ويخزنهم في `first` و `second`."
            },
            {
              "code": "    void display() { cout << \"First: \" << first << \", Second: \" << second << \"\\n\"; }",
              "desc": "دالة تطبع القيمتين الأولى والتانية في سطر واحد منسق."
            },
            {
              "code": "};",
              "desc": "نهاية تعريف كلاس `Pair`."
            },
            {
              "code": "Pair<string, int> person(\"John\", 30);",
              "desc": "كائن `person`: ربط `T1 = string` (`\"John\"`) و `T2 = int` (`30`)."
            },
            {
              "code": "Pair<int, double> score(51, 9.5);",
              "desc": "كائن `score`: ربط `T1 = int` (`51`) و `T2 = double` (`9.5`)."
            },
            {
              "code": "person.display();",
              "desc": "يطبع `First: John, Second: 30`."
            },
            {
              "code": "score.display();",
              "desc": "يطبع `First: 51, Second: 9.5`."
            },
            {
              "code": "return 0;",
              "desc": "إنهاء البرنامج بنجاح."
            }
          ]
        }
      ],
      "notebook": {
        "title": "Pair<T1, T2> Output",
        "lines": [
          {
            "en": "Multiple template parameters: template <typename T1, typename T2>",
            "ar": "يمكن تمرير أكثر من نوع للقالب."
          },
          {
            "en": "Output: First: John, Second: 30  /  First: 51, Second: 9.5",
            "ar": "ناتج الكائنين person و score."
          }
        ]
      },
      "examSpot": {
        "tag": "Trace / Output",
        "items": [
          {
            "en": "Can a template have more than one typename parameter? Answer: Yes (e.g., Pair<T1, T2>).",
            "ar": "أيوه! وده بالظبط أساس `std::pair` و `std::map` في مكتبة STL."
          }
        ]
      },
      "quiz": {
        "question": "What is the output of Pair<int, double> score(51, 9.5); score.display();?",
        "options": [
          "First: 51, Second: 9",
          "First: 51, Second: 9.5",
          "Compile Error: mismatched types",
          "First: 9.5, Second: 51"
        ],
        "correct": 1,
        "explanation": "القالب فيه نوعين مستقلين (`T1 = int`, `T2 = double`)، فمفيش أي تعارض ولا قص للكسور — يطبع `First: 51, Second: 9.5`."
      }
    },
    {
      "num": 53,
      "title": "نهاية المحاضرة الأولى — مراجعة سريعة",
      "enTitle": "THANKS",
      "explanation": [
        "مبروك! كده خلصت **المحاضرة الأولى كاملة (53 سلايد)** في `Data Structures`.",
        "أهم 4 حاجات لازم تكون طالع بيهم من المحاضرة دي ومتمكّن منهم 100%: **(1)** الفرق بين `ADT` و `DS`، **(2)** `LIFO` vs `FIFO` و `Linear` vs `Non-Linear`، **(3)** معادلات الميموري واللوبس للـ `1D` و `2D Arrays` وقاعدة تمرير `[COLS]`، **(4)** إزاي تكتب `Function Template` و `Class Template`."
      ],
      "notebook": {
        "title": "Lecture 1 Final Recap",
        "lines": [
          {
            "en": "1. DS organizes data efficiently; ADT defines WHAT, not HOW (Stack=LIFO, Queue=FIFO)",
            "ar": "هياكل البيانات والـ ADT."
          },
          {
            "en": "2. Primitive (single, built-in) vs Non-Primitive (multi, Linear vs Non-Linear)",
            "ar": "تصنيف أنواع البيانات."
          },
          {
            "en": "3. Arrays: Contiguous, 0-based, O(1) access; 2D uses Row-Major & requires [COLS] param",
            "ar": "المصفوفات 1D و 2D وتمريرها للدوال."
          },
          {
            "en": "4. Templates: Generic compile-time code (Function & Class Templates, 1 or more T)",
            "ar": "القوالب في C++."
          }
        ]
      }
    }
  ]
};
})(typeof window !== 'undefined' ? window : globalThis);
