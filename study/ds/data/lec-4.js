(function (global) {
  global.DS_SLIDE_LESSONS = global.DS_SLIDE_LESSONS || {};
  global.DS_SLIDE_LESSONS["4"] = {
  "id": "4",
  "courseId": "data-structure",
  "badgeCode": "CS213 · LEC 04",
  "kicker": "المحاضرة الرابعة · هياكل البيانات والخوارزميات (CS213)",
  "title": "المكدس وتطبيقاته البرمجية (Stacks ADT & Applications)",
  "subtitle": "شرح تفصيلي لـ 36 سلايد بالعامية مع المصطلحات الإنجليزية، كود التنفيذ بالمصفوفة والقائمة المتصلة باستخدام Templates، تتبع العمليات والمخرجات، وملخص الكشكول المسطّر.",
  "sourceFile": "DS_Lec04_Stacks.pdf",
  "pdfPath": "materials/ds/DS_Lec04_Stacks.pdf",
  "slideBasePath": "materials/slides/ds-lec4",
  "sections": [
    {
      "id": "intro",
      "title": "المقدمة ومفهوم المكدس (Stack & LIFO)",
      "from": 1,
      "to": 8
    },
    {
      "id": "ops",
      "title": "عمليات المكدس وطرق التنفيذ (Stack Operations)",
      "from": 9,
      "to": 11
    },
    {
      "id": "array-impl",
      "title": "تنفيذ المكدس بالمصفوفة (Stack Using Array)",
      "from": 12,
      "to": 24
    },
    {
      "id": "ll-impl",
      "title": "تنفيذ المكدس بالقائمة المتصلة والقوالب (Stack Using Linked List)",
      "from": 25,
      "to": 36
    }
  ],
  "slides": [
    {
      "num": 1,
      "title": "غلاف المحاضرة الرابعة — المكدس (Stacks)",
      "enTitle": "Data Structures CS 200 — Lecture 4: Stacks",
      "explanation": [
        "ده شرح سلايد 1: دي صفحة البداية للمحاضرة الرابعة في مادة هياكل البيانات (`Data Structures`) بعنوان المكدس (`Stacks`) من إعداد د. أحمد عبدالمطلب.",
        "المكدس (`Stack`) واحد من أهم وأبسط هياكل البيانات الخطية اللي هتقابلها في علوم الحاسب كلها؛ لأنه مش مجرد هيكل بيانات نظري، ده العمود الفقري لحاجات شغالة قدامك كل ثانية زي زر `Undo`، وسجل المتصفح `Back`، وإدارة استدعاء الدوال (`Function Call Stack`) في الذاكرة.",
        "في المحاضرة دي هنفهم الفكرة المجردة للـ `Stack` وقاعدة `LIFO`، وبعدها هنبنيه عملياً بلغة `C++` بطريقتين كاملتين: مرة باستخدام مصفوفة (`Array`) بحجم ثابت، ومرة باستخدام قائمة متصلة (`Linked List`) ديناميكية ومعاها `Templates` عشان تشيل أي نوع بيانات."
      ],
      "points": [
        {
          "term": "DATA STRUCTURES CS 200 — LECTURE 4: STACKS",
          "desc": [
            "المحاضرة بتغطي هيكل بيانات `Stack` من البداية للنهاية: المفهوم، العمليات الأساسية، والتنفيذ العملي الكامل بلغة `C++`.",
            "بتعتمد على اللي درسناه قبل كده في الـ `Arrays` والـ `Linked Lists` والـ `Templates` عشان توظّفهم في بناء `Abstract Data Type (ADT)` منظم."
          ]
        },
        {
          "term": "Prepared By: Dr. Ahmed Abd-Elmotelb",
          "desc": "مرجع السلايدات الرسمي للمحاضرة الرابعة، وكل الأكواد المشروحة فيه مكتوبة بـ `C++` ومجرّبة على `Microsoft Visual Studio`."
        }
      ],
      "notebook": {
        "title": "Lecture 4 Overview — Stacks:",
        "lines": [
          {
            "en": "Topic: Stack Abstract Data Type (ADT) and LIFO principle.",
            "ar": "الموضوع: نوع البيانات المجرد Stack ومبدأ LIFO."
          },
          {
            "en": "Two C++ implementations: Array-based (fixed) and Linked List-based (dynamic template).",
            "ar": "طريقتا تنفيذ بـ C++: بالمصفوفة (حجم ثابت) وبالقائمة المتصلة الديناميكية مع القوالب."
          }
        ]
      }
    },
    {
      "num": 2,
      "title": "أجندة المحاضرة الرابعة (Agenda)",
      "enTitle": "Agenda — Lecture 4 Roadmap",
      "explanation": [
        "ده شرح سلايد 2: الدكتور هنا بيعرضلنا خريطة المحاضرة في أربع محطات واضحة ومرتبة بتبني على بعضها خطوة بخطوة.",
        "أول محطتين (`4.1` و `4.2`) بيبنوا الفهم النظري: يعني إيه `Stack` وإيه العمليات اللي بيسمح بيها؟ وتاني محطتين (`4.3` و `4.4`) بينقلونا للكود العملي بـ `C++`، ونقارن بين التنفيذ بالـ `Array` والتنفيذ بالـ `Linked List`."
      ],
      "points": [
        {
          "term": "4.1 What is a Stack?",
          "desc": "تعريف المكدس كـ `Linear Data Structure` و `ADT`، مبدأ `LIFO`، وأمثلة من الواقع ودوره في إدارة الدوال."
        },
        {
          "term": "4.2 Stack Operations",
          "desc": "العمليات الأساسية الستة على المكدس: `create`، `push`، `pop`، `peek`، `isEmpty`، و `isFull`."
        },
        {
          "term": "4.3 Stack Implementation as an Array",
          "desc": "بناء كلاس `Stack` باستخدام مصفوفة ثابتة الحجم `arr[MAX]` ومؤشر صحيح `top` ومعالجة `Overflow` و `Underflow`."
        },
        {
          "term": "4.4 Stack Implementation as a Linked List",
          "desc": "بناء كلاس `Stack<T>` ديناميكي باستخدام عقد (`Node<T>`) ومؤشر `top` بيقف عند بداية القائمة (`Front of Linked List`)."
        }
      ],
      "notebook": {
        "title": "Lecture 4 Agenda:",
        "lines": [
          {
            "en": "4.1 What is a Stack? (Concept, ADT, LIFO).",
            "ar": "تعريف المكدس ومفهوم الـ ADT وقاعدة LIFO."
          },
          {
            "en": "4.2 Stack Operations (push, pop, peek, isEmpty, isFull, create).",
            "ar": "عمليات المكدس الأساسية والتحقق من حالته."
          },
          {
            "en": "4.3 Array Implementation & 4.4 Linked List Implementation.",
            "ar": "التنفيذ العملي بالمصفوفة ثم بالقائمة المتصلة."
          }
        ]
      }
    },
    {
      "num": 3,
      "title": "تذكير سريع قبل البداية (Remember!)",
      "enTitle": "Remember! — Quick Refresher Cue",
      "explanation": [
        "ده شرح سلايد 3: دي سلايد انتقالية بصرية فيها ورقة ملاحظات مكتوب عليها `REMEMBER!` عشان الدكتور يوقفنا ثانية ويفكّرنا بمكان الـ `Stack` وسط خريطة هياكل البيانات اللي درسناها في المحاضرة الأولى.",
        "الربط ده مهم جداً عشان متذاكرش كل هيكل بيانات كأنه جزيرة معزولة؛ لازم تكون عارف إن الـ `Stack` أخو الـ `Array` والـ `Queue` والـ `Linked List` في عيلة الـ `Linear Data Structures`."
      ],
      "points": [
        {
          "term": "REMEMBER! (Visual Checkpoint)",
          "desc": "وقفة تذكير بصرية تمهّد للشريحة التالية (تصنيف هياكل البيانات) عشان تربط بين اللي اتعلمته قبل كده وبين الـ `Stack`."
        },
        {
          "term": "Why Review Classification First?",
          "desc": "لأن تصنيف الـ `Stack` كـ `Linear Data Structure` بيحدد طريقة ترتيب العناصر فيه (عنصر ورا عنصر في تسلسل خطي واحد) بخلاف الأشجار والرسوم البيانية."
        }
      ],
      "notebook": {
        "title": "Pre-Stack Refresher:",
        "lines": [
          {
            "en": "Always place each new structure within the Data Structures hierarchy.",
            "ar": "دايماً اربط كل هيكل بيانات جديد بمكانه في تصنيف هياكل البيانات."
          }
        ]
      }
    },
    {
      "num": 4,
      "title": "تصنيف هياكل البيانات (Classification of Data Structure)",
      "enTitle": "Classification of Data Structure",
      "explanation": [
        "ده شرح سلايد 4: هنا الشجرة التصنيفية الشهيرة لهياكل البيانات (`Classification of Data Structure`)، واللي بتقسم عالم هياكل البيانات كله لفرعين كبار: هياكل خطية (`Linear`) وهياكل غير خطية (`Non-linear`).",
        "في الهياكل الخطية (`Linear Data Structure`) العناصر بتكون مترتبة ورا بعضها في خط واحد متسلسل (كل عنصر ليه سابق وتالي)، وبتضم أربعة هياكل أساسية: `Array`، `Stack`، `Queue`، و `Linked-list`.",
        "أما الهياكل غير الخطية (`Non-linear Data Structure`) فالعناصر فيها بتكون متشعبة أو متشابكة زي الـ `Trees` (هيكل هرمي) والـ `Graphs` (شبكة علاقات)، ودول هنتعمق فيهم في المحاضرات الجاية."
      ],
      "points": [
        {
          "term": "Linear Data Structure → Array, Stack, Queue, Linked-list",
          "desc": [
            "العناصر مرتبة بتسلسل خطي (`Sequential order`) على مستوى واحد.",
            "الـ `Stack` والـ `Queue` يُعتبروا هياكل خطية مقيّدة (`Restricted Linear Structures`) لأن الإضافة والحذف فيهم بيتموا من أطراف محددة مش من أي مكان."
          ]
        },
        {
          "term": "Non-linear Data Structure → Graphs, Trees",
          "desc": "العناصر ليست في خط واحد؛ ممكن عنصر واحد يرتبط بأكثر من عنصر تالي، زي علاقات الهرم (`Trees`) أو الشبكات (`Graphs`)."
        }
      ],
      "easyGuide": {
        "title": "الفرق السريع بين Linear و Non-linear",
        "analogy": "تخيّل الـ `Linear` زي طابور أو رصة أطباق ماشية في خط واحد، إنما الـ `Non-linear` زي شجرة العيلة (`Tree`) أو خريطة طرق بين المدن (`Graph`).",
        "steps": [
          "اسأل نفسك: هل العناصر مترتبة في خط واحد متسلسل؟ لو آه ← `Linear` (`Array`, `Stack`, `Queue`, `Linked-list`).",
          "لو العنصر الواحد ممكن يتفرع منه أكتر من مسار أو يرتبط بأكتر من عنصر ← `Non-linear` (`Trees`, `Graphs`)."
        ],
        "shortcut": "الـ `Stack` دائماً `Linear Data Structure` مش `Non-linear`!"
      },
      "notebook": {
        "title": "Classification of Data Structures:",
        "lines": [
          {
            "en": "Linear Data Structures: Array, Stack, Queue, Linked-list.",
            "ar": "الهياكل الخطية: المصفوفة، المكدس، الطابور، والقائمة المتصلة."
          },
          {
            "en": "Non-linear Data Structures: Trees, Graphs.",
            "ar": "الهياكل غير الخطية: الأشجار والرسوم البيانية."
          }
        ]
      },
      "examSpot": {
        "tag": "MCQ Favorite",
        "items": [
          {
            "en": "Classify Stack as Linear vs. Non-linear Data Structure.",
            "ar": "سؤال كلاسيكي في الامتحان: الـ `Stack` بيتصنف ضمن الـ `Linear Data Structures` مع الـ `Array` و `Queue` و `Linked-list`."
          }
        ]
      },
      "quiz": {
        "question": "Which of the following groups contains ONLY Linear Data Structures according to the classification diagram?",
        "options": [
          "Array, Stack, Queue, Linked-list",
          "Stack, Queue, Trees, Array",
          "Graphs, Trees, Stack, Queue",
          "Array, Linked-list, Graphs, Trees"
        ],
        "correct": 0,
        "explanation": "وفقاً لشجرة التصنيف في سلايد 4، الهياكل الخطية (`Linear`) هي الأربعة: `Array`, `Stack`, `Queue`, `Linked-list`، بينما `Trees` و `Graphs` هما `Non-linear`."
      }
    },
    {
      "num": 5,
      "title": "بداية موضوع المكدس (Stack — Visual Metaphor)",
      "enTitle": "STACK — Section Introduction",
      "explanation": [
        "ده شرح سلايد 5: هنا بنبدأ رسمياً موضوع الـ `STACK` بصورة معبّرة جداً لأحجار مرصوصة فوق بعضها بتوازن (`Stacked Stones`).",
        "بص على رصة الأحجار دي وفكّر: لو عايز تحط حجر جديد هتحطه فين؟ فوق القمة بس! ولو عايز تشيل حجر من غير ما الرصة كلها تقع هتشيل أنهي واحد؟ الحجر اللي فوق خالص اللي لسه حاطّه آخر واحد!"
      ],
      "points": [
        {
          "term": "STACK (Real-World Vertical Pile)",
          "desc": "أي إضافة (`Insertion`) أو إزالة (`Deletion`) بتحصل عند طرف واحد بس وهو القمة (`Top`)، وممنوع تسحب عنصر من النص أو القاع مباشرة."
        }
      ],
      "notebook": {
        "title": "Stack Mental Model:",
        "lines": [
          {
            "en": "A stack is a vertical pile accessed strictly from one end (the Top).",
            "ar": "المكدس رصة رأسية يتم التعامل معها من طرف واحد فقط هو القمة (Top)."
          }
        ]
      }
    },
    {
      "num": 6,
      "title": "الفكرة الأساسية للمكدس كـ ADT (Basic Idea)",
      "enTitle": "Basic Idea — Stack as an Abstract Data Type (ADT)",
      "explanation": [
        "ده شرح سلايد 6: هنا السلايد بتعرفنا إن المكدس (`Stack`) هو `Abstract Data Type (ADT)` — يعني نوع بيانات مجرّد بيحددلك \"إيه العمليات المسموحة\" (`push`, `pop`, `peek`) وسلوكها، بغض النظر عن إزاي متخزّن جوه الذاكرة.",
        "واتسمى `Stack` لأنه بيتصرف بالظبط زي أي كومة في حياتنا اليومية، والسلايد بتضربلك مثالين مشهورين جداً ومعاهم صورهم: كوتشينة ورق مرصوصة فوق بعضها (`deck of cards`)، وكومة أطباق فوق بعضها (`pile of plates`)."
      ],
      "points": [
        {
          "term": "A stack is an Abstract Data Type (ADT), commonly used in most programming languages.",
          "desc": "الـ `ADT` معناه إننا بنوصف الواجهة والسلوك المنطقي (إزاي نتعامل مع المكدس) مفصولاً عن تفاصيل التنفيذ الداخلي (هل جواه `Array` ولا `Linked List`)."
        },
        {
          "term": "Behaves like a real-world stack: a deck of cards or a pile of plates.",
          "desc": "لما تغسل طبق وتحطه فوق كومة الأطباق، أول طبق هتسحبه للأكل هو آخر طبق اتحط فوق؛ ونفس الكلام لما تسحب ورقة من أعلى كوتشينة."
        }
      ],
      "easyGuide": {
        "title": "يعني إيه ADT ببساطة؟",
        "analogy": "فكّر في دريكسيون ودواسات العربية: إنت عارف إن البنزين بيسرّع والفرامل بتوقف (ده الـ `ADT`)، ومش فارق معاك هل الموتور بنزين ولا كهربا جوه الكبوت (ده الـ `Implementation`).",
        "steps": [
          "الـ `Stack ADT` بيقولك: عندك `push` للإضافة فوق، و `pop` للحذف من فوق، و `peek` للنظر لأعلى عنصر.",
          "تحت الغطاء بقى، المبرمج ممكن يبني نفس الـ `Stack` ده بـ `Array` أو بـ `Linked List`، والمستخدم هيستعمل نفس العمليات بالظبط."
        ],
        "shortcut": "`ADT` = ماذا يفعل الهيكل (`What`) | `Implementation` = كيف تم برمجته (`How`)."
      },
      "depth": {
        "title": "ليه فصل الـ ADT عن الـ Implementation مفيد هندسياً؟",
        "paragraphs": [
          "لما تكتب كود في برنامج كبير بيستخدم `Stack` عن طريق دواله العامة (`push`, `pop`, `peek`, `isEmpty`)، تقدر بعدين تغيّر التنفيذ الداخلي من `Array` لـ `Linked List` من غير ما تعدّل سطر واحد في بقية البرنامج!",
          "ده مبدأ أساسي في الـ `Object-Oriented Programming` اسمه التغليف (`Encapsulation`) والتجريد (`Abstraction`)، وعشان كده في سلايد 14 وسلايد 28 هتلاقي `arr` و `top` معمولين `private`."
        ]
      },
      "notebook": {
        "title": "Basic Idea of Stack:",
        "lines": [
          {
            "en": "Stack is an Abstract Data Type (ADT) widely used in programming.",
            "ar": "المكدس نوع بيانات مجرد (ADT) شائع الاستخدام في معظم لغات البرمجة."
          },
          {
            "en": "Real-world analogies: a deck of cards, a pile of plates.",
            "ar": "أمثلة واقعية: كوتشينة الورق وكومة الأطباق."
          }
        ]
      },
      "examSpot": {
        "tag": "Definition",
        "items": [
          {
            "en": "What is a Stack ADT and give two real-world examples.",
            "ar": "لو اتسألت عن تعريف المكدس وأمثلته من الواقع: اذكر إنه `Abstract Data Type (ADT)` والأمثلة هي `deck of cards` و `pile of plates`."
          }
        ]
      },
      "quiz": {
        "question": "Why is a Stack described as an Abstract Data Type (ADT)?",
        "options": [
          "Because it can only store abstract classes in C++",
          "Because it defines the logical behavior and operations independently of how it is implemented in memory",
          "Because it can only be implemented using a fixed-size array",
          "Because elements can be removed from any random index"
        ],
        "correct": 1,
        "explanation": "الـ `ADT` يعرّف السلوك المنطقي والعمليات المسموحة (`push`, `pop`, `peek`) بشكل مستقل عن طريقة التخزين الفعلية (`Array` أو `Linked List`)."
      }
    },
    {
      "num": 7,
      "title": "ما هو المكدس ومبدأ LIFO واستدعاء الدوال (What is a Stack?)",
      "enTitle": "4.1. What is a Stack? — LIFO & Function Calls",
      "explanation": [
        "ده شرح سلايد 7: هنا التعريف الأكاديمي الدقيق للـ `Stack` في هياكل البيانات: هو مجموعة خطية من العناصر (`linear collection of elements`) بتتبع ترتيب محدد جداً في الإضافة والحذف.",
        "الترتيب ده اسمه المشهور عالمياً `Last In, First Out (LIFO)` — يعني \"اللي دخل آخر واحد هو اللي يخرج أول واحد\" (وأحياناً بيتسمى `FILO`: `First In, Last Out`، ونفس المعنى بالظبط).",
        "والسلايد بتفكّرنا بأهم تطبيق حقيقي للـ `Stack` في كل بيئات البرمجة تقريباً: إدارة استدعاء الدوال (`Managing Function Calls`)، اللي بنسميه الـ `Call Stack`."
      ],
      "points": [
        {
          "term": "Linear collection of elements following a particular order for addition and removal.",
          "desc": "المكدس هيكل بيانات خطي مقيّد بترتيب صارم لعمليتي الإضافة والإزالة."
        },
        {
          "term": "\"Last In, First Out\" (LIFO)",
          "desc": "آخر عنصر تم إدخاله إلى المكدس (`Last In`) هو أول عنصر يتم إخراجه منه (`First Out`)."
        },
        {
          "term": "Crucial for managing function calls in almost all programming environments.",
          "desc": [
            "لما دالة `main()` تنادي `funcA()`، و `funcA()` تنادي `funcB()`، الجهاز بيحط إطار (`Stack Frame`) لكل دالة فوق التانية في الـ `Call Stack`.",
            "أول دالة تخلص وترجع للّي نادتها هي `funcB()` (آخر دالة دخلت)، وبعدها `funcA()`، وأخيراً `main()` — وده `LIFO` حرفياً!"
          ]
        }
      ],
      "easyGuide": {
        "title": "تتبع سريع لقاعدة LIFO + استدعاء الدوال",
        "analogy": "تخيّل إنك بتقرأ كتاب (`main`)، فوقفت عشان تفتح قاموس (`funcA`)، وجوه القاموس فتحت ملاحظة على موبايلك (`funcB`). لما تخلص، بتقفل الموبايل الأول، بعدين القاموس، بعدين ترجع للكتاب!",
        "steps": [
          "ندخل `10` ثم `20` ثم `30` في الـ `Stack` ← القمة الآن عند `30`.",
          "نعمل أول `pop` ← يخرج `30` (آخر واحد دخل).",
          "نعمل تاني `pop` ← يخرج `20`، وبعده `10` (أول واحد دخل خرج آخر واحد)."
        ],
        "shortcut": "`LIFO` = آخر ضيف يدخل الأسانسير الضيق هو أول واحد ينزل منه!"
      },
      "depth": {
        "title": "أشهر تطبيقات الـ Stack في علوم الحاسب (للفهم العميق والامتحانات)",
        "paragraphs": [
          "غير الـ `Function Call Stack` والـ `Recursion` اللي السلايد ذكرتهم، الـ `Stack` هو الأساس في: `Undo / Redo` في المحررات، زر `Back` في المتصفح، وفحص توازن الأقواس (`Balanced Parentheses`) زي `({[]})` لأن آخر قوس اتفتح لازم يتقفل أول واحد.",
          "كمان الـ `Compilers` بتعتمد عليه في تحويل التعبيرات الحسابية من `Infix` زي `A + B * C` إلى `Postfix` زي `A B C * +` وتقييمها، وكمان في عكس النصوص (`String Reversal`)."
        ]
      },
      "notebook": {
        "title": "4.1 What is a Stack?:",
        "lines": [
          {
            "en": "Linear collection of elements with restricted insertion/removal order.",
            "ar": "مجموعة خطية من العناصر بترتيب محدد للإضافة والحذف."
          },
          {
            "en": "Follows LIFO (Last In, First Out): last added is first removed.",
            "ar": "يتبع مبدأ LIFO: آخر عنصر يدخل هو أول عنصر يخرج."
          },
          {
            "en": "Key application: Managing function calls (Call Stack) and recursion.",
            "ar": "تطبيق محوري: إدارة استدعاء الدوال في الذاكرة والاستدعاء الذاتي."
          }
        ]
      },
      "examSpot": {
        "tag": "Core Exam Question",
        "items": [
          {
            "en": "Stack follows LIFO (Last In, First Out) — contrast with Queue which follows FIFO.",
            "ar": "أكتر نقطة بتيجي صح وغلط واختياري: الـ `Stack` يتبع `LIFO` (أما الـ `Queue` في المحاضرة الجاية يتبع `FIFO`)."
          },
          {
            "en": "Which data structure manages function calls / recursion in memory?",
            "ar": "إجابة ثابتة في الامتحانات: `Stack` (تحديداً الـ `Call Stack`)."
          }
        ]
      },
      "quiz": {
        "question": "If elements A, B, C, D are pushed onto an empty stack in that order, what is the order in which they will be popped?",
        "options": [
          "A, B, C, D",
          "D, C, B, A",
          "B, A, D, C",
          "A, D, C, B"
        ],
        "correct": 1,
        "explanation": "بسبب قاعدة `LIFO` (`Last In, First Out`)، آخر عنصر دخل هو `D` فيخرج أولاً، ثم `C`، ثم `B`، وأخيراً `A`."
      }
    },
    {
      "num": 8,
      "title": "تمثيل المكدس وطرق بنائه (Stack Representation)",
      "enTitle": "Stack Representation — Push/Pop Diagram & Storage Options",
      "explanation": [
        "ده شرح سلايد 8: الرسمة اللي قدامك بتلخص روح الـ `Stack` في ثانية واحدة: صندوق مفتوح من فوق بس؛ سهم `Push` بيدخّل عنصر جديد (`Data Element`) من القمة، وسهم `Pop` بيطلّع العنصر اللي على القمة، وتحتهم مكتوب `Last In - First Out`.",
        "وتحت الرسمة نقطتين مهمين جداً عن التمثيل في الذاكرة: تقدر تبني الـ `Stack` باستخدام `Array` أو `Structure` أو `Pointers` أو `Linked List`، وبناءً على اختيارك هيكون المكدس يا إما ثابت الحجم (`fixed size`) يا إما ديناميكي (`dynamic`)."
      ],
      "points": [
        {
          "term": "Visual Diagram: Push (into top) & Pop (out of top) — Last In - First Out",
          "desc": "الوعاء مغلق من القاع والجوانب ومفتوح من أعلى فقط؛ كل عمليات الإدخال (`Push`) والإخراج (`Pop`) بتمر عبر الفتحة العلوية الواحدة."
        },
        {
          "term": "Can be implemented by means of Array, Structure, Pointers and Linked List.",
          "desc": "في `C/C++` بنستخدم مصفوفة جوه `class/struct` للتنفيذ الثابت، أو `Node` ومؤشرات (`Pointers`) على هيئة `Linked List` للتنفيذ الديناميكي."
        },
        {
          "term": "Stack can either be a fixed size or dynamic.",
          "desc": [
            "`Fixed size`: زي المصفوفة العادية `int arr[MAX]` — حجمها محدد مسبقاً وممكن يحصل فيها `Overflow`.",
            "`Dynamic`: زي الـ `Linked List` — بتكبر وتصغر وقت التشغيل (`Runtime`) حسب الحاجة لحد ما ذاكرة الجهاز (`Heap`) تخلص."
          ]
        }
      ],
      "easyGuide": {
        "title": "إمتى يكون المكدس Fixed وإمتى Dynamic؟",
        "analogy": "الـ `Fixed-size Stack` زي علبة شيبسي برينجلز ليها سعة محددة من الشرائح، أما الـ `Dynamic Stack` زي سلسلة مغناطيسات تقدر تزوّد عليها قطع جديدة طول ما عندك مساحة على الترابيزة.",
        "steps": [
          "استخدمت `Array` ثابتة (`arr[MAX]`) ← حجم ثابت (`Fixed Size`) وفيه خطر `Stack Overflow`.",
          "استخدمت `Linked List` مع `new` و `delete` ← حجم ديناميكي (`Dynamic Size`) بيتوسع مع كل `push`."
        ],
        "shortcut": "`Array` = Fixed Size | `Linked List` = Dynamic Size."
      },
      "notebook": {
        "title": "Stack Representation:",
        "lines": [
          {
            "en": "Push inserts a data element at the top; Pop removes from the top.",
            "ar": "عملية Push تدخل عنصراً للقمة و Pop تخرج عنصراً من القمة."
          },
          {
            "en": "Implementable via Array, Structure, Pointers, or Linked List.",
            "ar": "يمكن تنفيذه بالمصفوفة أو الهيكل أو المؤشرات أو القائمة المتصلة."
          },
          {
            "en": "Size can be Fixed (Array) or Dynamic (Linked List).",
            "ar": "الحجم قد يكون ثابتاً (مصفوفة) أو ديناميكياً (قائمة متصلة)."
          }
        ]
      },
      "examSpot": {
        "tag": "True / False",
        "items": [
          {
            "en": "A stack can ONLY be of fixed size. (FALSE — it can be either fixed size or dynamic).",
            "ar": "فخ مشهور في صح وغلط: لو قالك الـ `Stack` دايماً حجمه ثابت تبقى العبارة غلط، لأنه ممكن يكون `fixed size` (بالمصفوفة) أو `dynamic` (بالقائمة المتصلة)."
          }
        ]
      }
    },
    {
      "num": 9,
      "title": "عمليات المكدس الستة (Stack Operations Overview)",
      "enTitle": "4.2. Stack Operations — Core Interface",
      "explanation": [
        "ده شرح سلايد 9: السلايد بتعرضلنا الواجهة الكاملة (`Interface`) لأي `Stack` في شكل بيضاوي في النص مكتوب عليه `STACK` وداخل له 6 أسهم حمراء بتمثل العمليات الستة الأساسية اللي بنحتاجها عشان ندير المكدس بأمان.",
        "بعض العمليات دي بتغيّر محتوى المكدس (`create`, `push`, `pop`)، وبعضها عمليات فحص وقراءة فقط (`isEmpty`, `isFull`, `peek`) من غير ما تعدّل في العناصر."
      ],
      "points": [
        {
          "term": "create",
          "desc": "إنشاء مكدس جديد فاضي وتهيئة `top` (في الـ `C++` بنعملها جوه الـ `Constructor`: `top = -1` للمصفوفة أو `top = nullptr` للقائمة)."
        },
        {
          "term": "push",
          "desc": "إضافة عنصر جديد إلى قمة المكدس (`Top`) بعد التأكد إنه مش ممتلئ (في حالة المصفوفة)."
        },
        {
          "term": "pop",
          "desc": "إزالة العنصر الموجود في قمة المكدس (`Top`) بعد التأكد إنه مش فاضي."
        },
        {
          "term": "isempty",
          "desc": "ترجع `true` لو المكدس فاضي و `false` لو فيه عناصر — ضرورية قبل `pop` و `peek` لتجنب `Underflow`."
        },
        {
          "term": "isfull",
          "desc": "ترجع `true` لو المكدس وصل لأقصى سعة — ضرورية في تنفيذ المصفوفة قبل `push` لتجنب `Overflow`."
        },
        {
          "term": "peek",
          "desc": "تعرض أو ترجع قيمة العنصر اللي على القمة (`Top`) **من غير ما تحذفه** من المكدس!"
        }
      ],
      "notebook": {
        "title": "4.2 Core Stack Operations:",
        "lines": [
          {
            "en": "create: Initialize an empty stack (Constructor).",
            "ar": "إنشاء وتهيئة مكدس فارغ."
          },
          {
            "en": "push / pop: Add to top / Remove from top.",
            "ar": "الإضافة للقمة / الحذف من القمة."
          },
          {
            "en": "peek: Read top element WITHOUT removing it.",
            "ar": "قراءة عنصر القمة بدون حذفه."
          },
          {
            "en": "isEmpty / isFull: Check empty or full state before pop/push.",
            "ar": "فحص الفراغ أو الامتلاء لحماية العمليات."
          }
        ]
      },
      "examSpot": {
        "tag": "Difference Question",
        "items": [
          {
            "en": "Difference between pop() and peek() (also called top()):",
            "ar": "سؤال مضمون: `pop()` تحذف عنصر القمة وتنقص حجم المكدس، أما `peek()` تقرأ عنصر القمة فقط بدون تعديل `top` أو حذف العنصر."
          }
        ]
      },
      "quiz": {
        "question": "Which stack operation returns or displays the top element WITHOUT removing it from the stack?",
        "options": [
          "pop()",
          "push()",
          "peek()",
          "isEmpty()"
        ],
        "correct": 2,
        "explanation": "دالة `peek()` بتبص على العنصر الأعلى (`Top`) وترجعه أو تطبعه من غير ما تمسحه ولا تغيّر قيمة `top`."
      }
    },
    {
      "num": 10,
      "title": "تفصيل عمليتي Push و Pop ومؤشر Top (Stack Operations Cont.)",
      "enTitle": "4.2. Stack Operations (Cont.) — Top, Push & Pop",
      "explanation": [
        "ده شرح سلايد 10: هنا الدكتور بيركّز على قلب المكدس كله: رغم إن فيه 6 عمليات مساعدة، إلا إن الـ `Stack` بيتحكم فيه عمليتان رئيسيتان بس هما `push` و `pop`.",
        "السر كله إن العمليتين دول بيحصلوا عند **طرف واحد فقط** اسمه `top`، والمتغير أو المؤشر `top` بيفضل دايماً مشاور على الموضع العلوي الحالي في المكدس، وبكده العمليتين مع بعض بيحققوا مبدأ `LIFO` بشكل طبيعي وتلقائي."
      ],
      "points": [
        {
          "term": "As stack is a linear data structure, it is controlled by two main operations: push and pop.",
          "desc": "المكدس هيكل خطي تُدار بياناته بشكل رئيسي عبر عمليتي الإدخال (`push`) والإزالة (`pop`)."
        },
        {
          "term": "Both operations take place from one end of the stack, usually called top.",
          "desc": "على عكس الـ `Queue` اللي ليه طرفين (`front` و `rear`)، الـ `Stack` ليه بوابة واحدة بس اسمها `top` للدخول والخروج."
        },
        {
          "term": "Top points to the current top position of the stack.",
          "desc": "في المصفوفة بيكون `top` رقم فهرس (`index`)، وفي القائمة المتصلة بيكون `top` مؤشر (`Node*`) بيشاور على أول عقدة."
        },
        {
          "term": "Push adds an element to the top; Pop removes an element from the top — implementing LIFO.",
          "desc": "بما إن الإضافة والحذف من نفس الطرف (`top`)، فأي عنصر لسه مضاف فوراً بيبقى هو أول عنصر متاح للحذف، وده عين مبدأ `LIFO`."
        }
      ],
      "easyGuide": {
        "title": "تتبع حركة `top` مع Push و Pop",
        "analogy": "تخيّل `top` إنه صباعك اللي مشاور دايماً على أعلى طبق في الرصة.",
        "steps": [
          "كل `push` بيطلع صباعك خطوة لفوق ويحط العنصر الجديد مكانه.",
          "كل `pop` بيشيل العنصر اللي صباعك عنده وينزّل صباعك خطوة لتحت.",
          "بما إننا مش بنلف على باقي العناصر أبداً، العمليتين بيخلصوا في خطوة واحدة ثابتة `O(1)`!"
        ],
        "shortcut": "بوابة واحدة (`top`) + دخول وخروج منها = `LIFO` وزمن `O(1)`."
      },
      "complexity": {
        "items": [
          {
            "op": "push() — الإضافة للقمة",
            "time": "O(1)",
            "space": "O(1)"
          },
          {
            "op": "pop() — الحذف من القمة",
            "time": "O(1)",
            "space": "O(1)"
          },
          {
            "op": "peek() / isEmpty() / isFull()",
            "time": "O(1)",
            "space": "O(1)"
          }
        ],
        "note": "كل عمليات الـ `Stack` الأساسية بتشتغل في زمن ثابت `O(1)` لأنها بتتعامل مباشرة مع `top` فقط بدون أي `loop`."
      },
      "notebook": {
        "title": "Main Operations & Top Pointer:",
        "lines": [
          {
            "en": "Two main operations: push (add to top) and pop (remove from top).",
            "ar": "العمليتان الرئيسيتان: push للإضافة للقمة و pop للحذف من القمة."
          },
          {
            "en": "Both happen at ONE end called top, which enforces LIFO.",
            "ar": "كلاهما يتم من طرف واحد هو top، وهو ما يحقق قاعدة LIFO."
          },
          {
            "en": "Time complexity of push, pop, peek, isEmpty, isFull is O(1).",
            "ar": "التعقيد الزمني لكل العمليات الأساسية ثابت O(1)."
          }
        ]
      },
      "examSpot": {
        "tag": "Complexity & Concept",
        "items": [
          {
            "en": "Both push and pop occur at one end (top) in O(1) time.",
            "ar": "نقطة امتحان ذهبية: كل عمليات الـ `Stack` الأساسية (`push`, `pop`, `peek`) تعقيدها `O(1)` لأن التعامل مع طرف واحد هو `top`."
          }
        ]
      },
      "quiz": {
        "question": "What is the time complexity of push() and pop() operations in a properly implemented Stack?",
        "options": [
          "O(n) for both",
          "O(1) for push and O(n) for pop",
          "O(1) for both",
          "O(log n) for both"
        ],
        "correct": 2,
        "explanation": "لأن كلتا العمليتين بتتعامل مباشرة مع طرف واحد هو `top` من غير لف على بقية العناصر، فزمن التنفيذ ثابت `O(1)`."
      }
    },
    {
      "num": 11,
      "title": "طريقتا تنفيذ المكدس (Stack Implementation Ways)",
      "enTitle": "Stack Implementation — Array vs. Linked List",
      "explanation": [
        "ده شرح سلايد 11: بعد ما فهمنا الـ `Stack` كمفهوم وعمليات، دلوقتي بندخل على الجزء التطبيقي! السلايد بتلخص إننا نقدر ننفذ المكدس بطريقتين أساسيتين في الكود.",
        "الطريقة الأولى كمصفوفة (`As an Array`) ودي بسيطة جداً وسريعة في الـ `Cache` لكن حجمها ثابت (`Static`)، والطريقة التانية كقائمة متصلة (`As a Linked List`) ودي مرنة وديناميكية الحجم (`Dynamic`) لكن بتحتاج ذاكرة إضافية للمؤشرات (`next`)."
      ],
      "points": [
        {
          "term": "1. As an Array",
          "desc": "تخزين العناصر في مواقع متجاورة في الذاكرة (`Contiguous Memory`) مع متغير صحيح `top`؛ سهلة وسريعة لكن محدودة بـ `MAX` وقد يحدث `Overflow`."
        },
        {
          "term": "2. As a Linked List",
          "desc": "تخزين كل عنصر في `Node` ديناميكية في الـ `Heap`؛ لا يوجد حد ثابت للحجم، لكن كل عقدة تستهلك مساحة إضافية لمؤشر `next`."
        }
      ],
      "depth": {
        "title": "مقارنة سريعة: إمتى تختار Array وإمتى تختار Linked List؟",
        "paragraphs": [
          "اختار `Array` لما تكون عارف الحد الأقصى لعدد العناصر مقدماً وعايز أقصى سرعة وأقل استهلاك إضافي للذاكرة (لأن مفيش مؤشرات `next` ولا استدعاءات `new`/`delete`).",
          "واختار `Linked List` لما عدد العناصر يكون غير معروف أو متغيّر جداً وعايز المكدس يكبر ويصغر بحرية من غير ما تهدر مساحة محجوزة على الفاضي أو تتفاجئ بـ `Stack Overflow`."
        ]
      },
      "notebook": {
        "title": "Two Ways to Implement a Stack:",
        "lines": [
          {
            "en": "1. Array-based: Fixed capacity (MAX), contiguous memory, possible Overflow.",
            "ar": "بالمصفوفة: سعة ثابتة، ذاكرة متجاورة، واحتمال Overflow."
          },
          {
            "en": "2. Linked List-based: Dynamic size, no fixed limit, extra pointer overhead.",
            "ar": "بالقائمة المتصلة: حجم ديناميكي بلا حد ثابت، مع مساحة إضافية للمؤشر."
          }
        ]
      },
      "examSpot": {
        "tag": "Comparison Question",
        "items": [
          {
            "en": "Compare Array-based vs. Linked List-based Stack implementations.",
            "ar": "سؤال مقالي مشهور جداً: قارن من حيث الحجم (`Fixed` مقابل `Dynamic`)، الـ `Overflow`، استهلاك الذاكرة (المؤشرات)، وسهولة التنفيذ."
          }
        ]
      }
    },
    {
      "num": 12,
      "title": "القسم الثالث: تنفيذ المكدس بالمصفوفة (4.3 Stack Using Array)",
      "enTitle": "4.3. Stack Using Array — Section Header",
      "explanation": [
        "ده شرح سلايد 12: دي سلايد فاصل للقسم الثالث من المحاضرة (`4.3 Stack Using Array`)، واللي هنبني فيه مكدس كامل شغال بلغة `C++` باستخدام مصفوفة ثابتة الحجم.",
        "من أول السلايد الجاية لحد سلايد 24 هنمشي دالة دالة في الكلاس (`Constructor`, `push`, `isFull`, `pop`, `isEmpty`, `peek`, `display`) وبعدها نختبرهم في `main()` ونشوف المخرجات الفعلية على الشاشة."
      ],
      "points": [
        {
          "term": "4.3. STACK USING ARRAY",
          "desc": "التنفيذ الأول للمكدس باستخدام مصفوفة أحادية البُعد `int arr[MAX]` ومتغير فهرس `int top`."
        }
      ],
      "notebook": {
        "title": "Section 4.3 — Array Stack:",
        "lines": [
          {
            "en": "Implementing Stack ADT using a static C++ array and an integer top index.",
            "ar": "تنفيذ المكدس باستخدام مصفوفة C++ ثابتة وفهرس صحيح top."
          }
        ]
      }
    },
    {
      "num": 13,
      "title": "بنية المكدس كمصفوفة ومفهوم الفهرس Top (Stack as an Array)",
      "enTitle": "Stack as an Array — Structure & Top Index Diagram",
      "explanation": [
        "ده شرح سلايد 13: عشان نبني `Stack` باستخدام مصفوفة، بنحتاج حاجتين بس جوه الكلاس: المصفوفة نفسها لتخزين القيم، ومتغير صحيح (`integer`) اسمه `top` بيحمل رقم الفهرس (`index`) بتاع أعلى عنصر ممتلئ في المصفوفة.",
        "بص على الرسمة اللي على اليمين في السلايد: عندنا مصفوفة من 5 خانات (فهارس `0, 1, 2, 3, 4`). الخانة `0` فيها `10`، الخانة `1` فيها `20`، والخانة `2` فيها `30`، وفوقها خانتين فاضيين (`3` و `4`). علشان كده المربع الأخضر بتاع `top` قيمته `2` وبيشاور على `30`!"
      ],
      "points": [
        {
          "term": "An array to store data",
          "desc": "مصفوفة من نوع البيانات المطلوب (في مثالنا `int arr[5]`) لتخزين عناصر المكدس من أسفل (فهرس `0`) لأعلى (فهرس `MAX - 1`)."
        },
        {
          "term": "An integer type variable usually called top, which points to the top of the stack.",
          "desc": "متغير صحيح `int top` مش `Pointer` هنا، ده مجرد رقم `index` في المصفوفة!"
        },
        {
          "term": "NOTE: The variable top contains the index number of the top most filled element of the array.",
          "desc": [
            "في الرسمة: فيه 3 عناصر (`10, 20, 30`) عند الفهارس `0, 1, 2`، إذن `top = 2` (دايماً أقل من عدد العناصر بواحد).",
            "يعني عدد العناصر الحالي في المكدس بيساوي دايماً `top + 1`!"
          ]
        }
      ],
      "easyGuide": {
        "title": "قاعدة الفهرس `top` في المصفوفة (0-Based Indexing)",
        "analogy": "تخيّل عمارة أدوارها مترقمة من الدور `0` (الأرضي) للدور `4`. لو مفيش حد في العمارة يبقى مؤشرك تحت الأرض (`-1`). أول ساكن يدخل الدور `0`، التاني الدور `1`، التالت الدور `2`.",
        "steps": [
          "المكدس فاضي (0 عناصر) ← `top = -1`.",
          "أدخلنا `10` ← `arr[0] = 10` و `top = 0`.",
          "أدخلنا `20` ← `arr[1] = 20` و `top = 1`.",
          "أدخلنا `30` ← `arr[2] = 30` و `top = 2` (نفس حالة الرسمة في السلايد!)."
        ],
        "shortcut": "عدد العناصر = `top + 1` | أعلى عنصر = `arr[top]` | فاضي لما `top == -1`."
      },
      "notebook": {
        "title": "Stack as an Array Components:",
        "lines": [
          {
            "en": "Uses: (1) an array to store data, (2) an int variable top.",
            "ar": "يستخدم: (1) مصفوفة لتخزين البيانات، (2) متغير صحيح top."
          },
          {
            "en": "top holds the index of the topmost filled element (number of items = top + 1).",
            "ar": "يحمل top فهرس أعلى عنصر ممتلئ (وعدد العناصر = top + 1)."
          }
        ]
      },
      "examSpot": {
        "tag": "Index Trap",
        "items": [
          {
            "en": "If an array-based stack has 3 elements (0-indexed), what is the value of top? Answer: 2.",
            "ar": "فخ امتحاني شائع: لو المكدس فيه `k` عناصر و `top` بدأ من `-1`، فقيمة `top` بتكون `k - 1` مش `k`!"
          }
        ]
      },
      "quiz": {
        "question": "In an array-based stack initialized with top = -1, if 3 elements (10, 20, 30) are pushed, what is the value of top?",
        "options": [
          "3",
          "2",
          "1",
          "0"
        ],
        "correct": 1,
        "explanation": "العناصر اتخزنت في الفهارس `0` (`10`) و `1` (`20`) و `2` (`30`)، وبالتالي `top` بيشاور على أعلى عنصر ممتلئ وهو الفهرس `2`."
      }
    },
    {
      "num": 14,
      "title": "تعريف كلاس Stack بالمصفوفة والـ Constructor (Stack Implementation)",
      "enTitle": "Array Stack Class Declaration & Constructor",
      "explanation": [
        "ده شرح سلايد 14: هنا أول لقطة كود عملية من `Visual Studio` لتنفيذ المكدس بالمصفوفة بلغة `C++`. بنعرّف ثابت عام `const int MAX = 5;` يحدد أقصى سعة للمكدس بـ 5 عناصر.",
        "بعدين بنعرّف `class Stack` وجواه قسم `private` فيه المصفوفة `int arr[MAX];` والفهرس `int top;` عشان نحميهم من أي تعديل عشوائي من برّه الكلاس (`Encapsulation`).",
        "وفي القسم `public` بنبدأ بالـ `Constructor` اللي اسمه `Stack()` ومهمته الوحيدة إنه يضبط `top = -1;` أول ما نعمل كائن من الكلاس، كدليل إن المكدس فاضي تماماً."
      ],
      "code": {
        "label": "تعريف كلاس Stack بالمصفوفة والـ Constructor (سلايد 14)",
        "lang": "C++",
        "code": "#include <iostream>\nusing namespace std;\n\nconst int MAX = 5;  // Maximum size of the stack\n\nclass Stack {\nprivate:\n    int arr[MAX];   // Array to store stack elements\n    int top;        // Index of the top element\n\npublic:\n    Stack() {\n        top = -1;   // Stack is initially empty\n    }\n    // ... stack methods follow on next slides",
        "note": "لاحظ إن `top` يبدأ بـ `-1` مش `0`؛ لأن الفهرس `0` يعني إن فيه فعلاً عنصر موجود في أول خانة `arr[0]`!",
        "lines": [
          {
            "code": "#include <iostream>",
            "desc": "مكتبة الإدخال والإخراج القياسية"
          },
          {
            "code": "using namespace std;",
            "desc": "استخدام cout و endl مباشرة بدون std::"
          },
          {
            "code": "const int MAX = 5;  // Maximum size of the stack",
            "desc": "أقصى سعة ثابتة للمكدس (فهارسه من 0 إلى 4)"
          },
          {
            "code": "class Stack {",
            "desc": "تعريف كلاس المكدس باستخدام المصفوفة"
          },
          {
            "code": "private:",
            "desc": "أعضاء داخلية لحماية بيانات المكدس"
          },
          {
            "code": "int arr[MAX];   // Array to store stack elements",
            "desc": "المصفوفة التي تخزّن عناصر المكدس"
          },
          {
            "code": "int top;        // Index of the top element",
            "desc": "فهرس آخر عنصر على قمة المكدس"
          },
          {
            "code": "public:",
            "desc": "واجهة الدوال المتاحة للمستخدم"
          },
          {
            "code": "Stack() {",
            "desc": "الـ Constructor يتنفذ تلقائياً عند إنشاء المكدس"
          },
          {
            "code": "top = -1;   // Stack is initially empty",
            "desc": "القيمة -1 علامة قاطعة إن المكدس فاضي"
          }
        ]
      },
      "complexity": {
        "items": [
          {
            "op": "Stack() Constructor",
            "time": "O(1)",
            "space": "O(MAX)"
          }
        ],
        "note": "المصفوفة تحجز مساحة ثابتة `O(MAX)` في الذاكرة فور إنشاء الكائن، بغض النظر عن عدد العناصر المضافة فعلياً."
      },
      "depth": {
        "title": "إيه اللي يحصل لو نسينا تهيئة `top = -1`؟",
        "paragraphs": [
          "في `C++` المتغيرات العضوية البدائية (`int top`) مش بتتصفر تلقائياً؛ هيبقى جواها قيمة عشوائية (`Garbage Value`) زي `32765` أو `-858993460`!",
          "ساعتها أول `push` هيحاول يكتب في عنوان خارج المصفوفة ويحصل `Undefined Behavior` أو كراش للبرنامج (`Access Violation`). عشان كده الـ `Constructor` أساسي لا غنى عنه."
        ]
      },
      "notebook": {
        "title": "Array Stack Class Setup (C++):",
        "lines": [
          {
            "en": "const int MAX = 5 defines the fixed capacity of the array.",
            "ar": "الثابت MAX يحدد السعة القصوى الثابتة للمصفوفة."
          },
          {
            "en": "Private members: int arr[MAX] and int top (encapsulation).",
            "ar": "أعضاء خاصة: المصفوفة arr[MAX] والفهرس top لحماية البيانات."
          },
          {
            "en": "Constructor initializes top = -1 to represent an empty stack.",
            "ar": "الباني يضبط top = -1 للدلالة على أن المكدس فارغ في البداية."
          }
        ]
      }
    },
    {
      "num": 15,
      "title": "آلية عملية الإدخال Push وحالة Overflow (Push Operation)",
      "enTitle": "Push Operation — Logic & Data Overflow",
      "explanation": [
        "ده شرح سلايد 15: هنا بنفهم المنطق النظري لعملية `push` قبل ما نكتب كودها في السلايد الجاية. لما المكدس يكون فاضي في الأول، `TOP` بياخد قيمة خارج نطاق الفهارس الصالحة للمصفوفة وهي `-1`.",
        "أول عنصر نضيفه بيروح للموضع رقم `0` ووقتها `top` بيتحول من `-1` إلى `0`. وبعد كده مع كل `push` جديد، بنزود `top` بمقدار `1` الأول، وبعدين نحط القيمة الجديدة في `arr[top]`.",
        "لكن عشان المصفوفة طولها ثابت (`fixed in length`)، لو المكدس اتملى على آخره (`top == MAX - 1`) وحاولنا نعمل `push` لعنصر زيادة، بتحصل حالة خطأ شهيرة اسمها `Data Overflow` (أو `Stack Overflow`)."
      ],
      "points": [
        {
          "term": "Initially when empty, TOP = -1 (not a valid array index).",
          "desc": "بما إن فهارس المصفوفة تبدأ من `0`، فالقيمة `-1` علامة قاطعة إن مفيش ولا عنصر جوه المكدس."
        },
        {
          "term": "First element goes to index 0 and TOP becomes 0.",
          "desc": "الانتقال من `-1` إلى `0` بيجي طبيعياً من الزيادة المسبقة `++top`."
        },
        {
          "term": "Every push increments TOP by 1 and inserts new data at arr[TOP].",
          "desc": "الترتيب حرج جداً: زوّد `top` الأول (`top = top + 1`) ثم خزّن القيمة (`arr[top] = value`) عشان متمسحش العنصر القديم اللي كان على القمة!"
        },
        {
          "term": "Pushing beyond maximum array size results in \"data overflow\".",
          "desc": "حالة `Stack Overflow` تحصل عند محاولة الإضافة في مكدس ممتلئ (`top == MAX - 1`)."
        }
      ],
      "easyGuide": {
        "title": "ليه بنزوّد `top` الأول قبل التخزين؟",
        "analogy": "لو إنت واقف عند الطبق رقم `1` (`top = 1`) وعايز تحط طبق جديد فوقه، لازم ترفع إيدك للخانة `2` الأول وبعدين تحط الطبق، وإلا هتكسر الطبق اللي في `1`!",
        "steps": [
          "تحقق أولاً: هل المكدس ممتلئ (`top == MAX - 1`)؟ لو آه ← اطبع `Stack Overflow` واخرج.",
          "لو فيه مكان ← زوّد `top` بواحد (`top++`).",
          "خزّن القيمة الجديدة في `arr[top] = value`."
        ],
        "shortcut": "في الـ `push`: افحص `isFull()` ← زوّد `top` ← خزّن (`arr[++top] = value`)."
      },
      "notebook": {
        "title": "Push Operation Rules (Array):",
        "lines": [
          {
            "en": "Empty stack starts at TOP = -1; first push sets TOP = 0.",
            "ar": "المكدس الفارغ يبدأ بـ TOP = -1 وأول إضافة تجعله 0."
          },
          {
            "en": "Push steps: check overflow, increment TOP by 1, insert at arr[TOP].",
            "ar": "خطوات Push: فحص الامتلاء، زيادة TOP بـ 1، ثم التخزين في arr[TOP]."
          },
          {
            "en": "Data Overflow occurs when pushing into a full fixed-size stack.",
            "ar": "يحدث Data Overflow عند محاولة الإضافة لمكدس ممتلئ."
          }
        ]
      },
      "examSpot": {
        "tag": "Critical Concept",
        "items": [
          {
            "en": "Define Stack Overflow and state when it happens.",
            "ar": "مصطلح امتحاني أساسي: `Stack Overflow` يحدث عند محاولة `push` في مكدس ممتلئ (`top == MAX - 1`) في التنفيذ بالمصفوفة."
          }
        ]
      },
      "quiz": {
        "question": "What condition occurs if you try to push an element onto a full array-based stack?",
        "options": [
          "Stack Underflow",
          "Stack Overflow",
          "Null Pointer Exception",
          "Memory Leak"
        ],
        "correct": 1,
        "explanation": "محاولة الإضافة في مكدس ممتلئ (تجاوز الحد الأقصى للمصفوفة) بتنتج حالة `Stack Overflow` (أو `Data Overflow`)."
      }
    },
    {
      "num": 16,
      "title": "كود دالة الإدخال push() في المصفوفة (Push Implementation)",
      "enTitle": "Push Implementation (Array-Based C++)",
      "explanation": [
        "ده شرح سلايد 16: هنا الكود الفعلي لدالة `void push(int value)` من مشروع `Visual Studio`. أول سطر جوه الدالة هو حارس الأمان: `if (isFull())`، لو المكدس ممتلئ بتطبع رسالة خطأ `\"Stack Overflow! Cannot push \"` ومعاها القيمة ومبتعدلش في المصفوفة.",
        "أما في حالة `else` (يعني لسه فيه مكان فاضي)، السطر العبقري `arr[++top] = value;` بيعمل خطوتين في سطر واحد باستخدام الـ `Pre-increment` (`++top`): بيزود `top` بـ 1 الأول، وبعدين يحط `value` في الخانة الجديدة، ويطبع رسالة تأكيد."
      ],
      "code": {
        "label": "كود دالة push() بالمصفوفة (سلايد 16)",
        "lang": "C++",
        "code": "// Function to add an element to the stack\nvoid push(int value) {\n    if (isFull()) {\n        cout << \"Stack Overflow! Cannot push \" << value << endl;\n    }\n    else {\n        arr[++top] = value;\n        cout << value << \" pushed into stack.\" << endl;\n    }\n}",
        "note": "انتبه للفرق الجوهري: في `push` بنستخدم `arr[++top]` (زيادة قبل الوصول)، بينما في `pop` بنستخدم `arr[top--]` (وصول قبل النقصان).",
        "lines": [
          {
            "code": "void push(int value) {",
            "desc": "دالة إضافة عنصر جديد value فوق القمة"
          },
          {
            "code": "if (isFull()) {",
            "desc": "حارس الأمان: افحص لو المكدس ممتلئ الأول"
          },
          {
            "code": "cout << \"Stack Overflow! Cannot push \" << value << endl;",
            "desc": "خطأ امتلاء (Overflow): ممنوع نكتب بره حدود المصفوفة"
          },
          {
            "code": "else {",
            "desc": "لسه فيه مكان فاضي في المصفوفة"
          },
          {
            "code": "arr[++top] = value;",
            "desc": "زوّد top الأول (Pre-increment) ثم خزّن القيمة في الخانة الجديدة"
          },
          {
            "code": "cout << value << \" pushed into stack.\" << endl;",
            "desc": "رسالة تأكيد بإضافة العنصر بنجاح"
          }
        ],
        "output": "10 pushed into stack.\n20 pushed into stack."
      },
      "easyGuide": {
        "title": "تتبع `arr[++top] = value` خطوة بخطوة",
        "analogy": "الـ `++` قبل المتغير (`++top`) معناها: \"اطلع السلمة الأول، وبعدين حط الصندوق\".",
        "steps": [
          "البداية: `top = -1`. استدعينا `push(10)`.",
          "`isFull()` ترجع `false` (لأن `-1 != 4`).",
          "`++top` تخلي `top` يصبح `0` أولاً، ثم ينفذ `arr[0] = 10`.",
          "استدعينا `push(20)` ← `++top` يخلي `top = 1`، ثم `arr[1] = 20`."
        ],
        "shortcut": "`push` دائماً `++top` (`Pre-increment`)!"
      },
      "complexity": {
        "items": [
          {
            "op": "push(int value)",
            "time": "O(1)",
            "space": "O(1)"
          }
        ],
        "note": "مجرد فحص شرط واحد + زيادة `top` + تعيين قيمة في مصفوفة؛ زمن ثابت `O(1)`."
      },
      "depth": {
        "title": "مقارنة بين `arr[++top] = value` والكتابة على سطرين",
        "paragraphs": [
          "السطر `arr[++top] = value;` يكافئ تماماً السطرين: `top = top + 1;` متبوعاً بـ `arr[top] = value;`.",
          "في الامتحانات العملية أو الورقية، لو خايف تتلخبط بين `++top` و `top++`، اكتبها على سطرين منفصلين (`top++; arr[top] = value;`) وهتضمن إنك مستحيل تغلط في الترتيب!"
        ]
      },
      "notebook": {
        "title": "Array push() Implementation:",
        "lines": [
          {
            "en": "Check if (isFull()) first -> print Stack Overflow.",
            "ar": "افحص الامتلاء أولاً لتجنب Stack Overflow."
          },
          {
            "en": "Else execute arr[++top] = value (pre-increment top, then store).",
            "ar": "وإلا نفّذ arr[++top] = value (زيادة مسبقة ثم تخزين)."
          }
        ]
      },
      "examSpot": {
        "tag": "Code Bug Trap",
        "items": [
          {
            "en": "arr[++top] = value vs. arr[top++] = value",
            "ar": "أشهر سؤال تصحيح كود (`Find the Bug`): كتابة `arr[top++] = value` مع `top = -1` تسبب الكتابة في `arr[-1]`! الصحيح هو `arr[++top] = value`."
          }
        ]
      },
      "quiz": {
        "question": "When top is initialized to -1, why must push(value) use arr[++top] = value instead of arr[top++] = value?",
        "options": [
          "Because post-increment is slower in C++",
          "Because arr[top++] would try to write at arr[-1] on the first push",
          "Because arr[++top] automatically checks for overflow",
          "Because top++ decreases the value of top"
        ],
        "correct": 1,
        "explanation": "في أول `push` بتكون `top = -1`؛ لو استخدمنا `arr[top++]` هيستخدم القيمة القديمة `-1` ويحاول يكتب في `arr[-1]` (خارج حدود المصفوفة)!"
      }
    },
    {
      "num": 17,
      "title": "كود دالة التحقق من الامتلاء isFull() (isFull Implementation)",
      "enTitle": "isFull() Implementation (Array-Based C++)",
      "explanation": [
        "ده شرح سلايد 17: دالة صغيرة جداً من سطر واحد لكنها حجر الأساس في منع الـ `Stack Overflow`: دالة `bool isFull()`.",
        "بما إن سعة المصفوفة هي `MAX` وفهارسها تبدأ من `0`، فآخر خانة صالحة في المصفوفة هي الفهرس `MAX - 1` (يعني لو `MAX = 5` فآخر خانة هي `4`). ولذلك المكدس بيكون ممتلئ بالظبط لما `top == MAX - 1`."
      ],
      "code": {
        "label": "كود دالة isFull() (سلايد 17)",
        "lang": "C++",
        "code": "// Check if stack is full\nbool isFull() {\n    return (top == MAX - 1);\n}",
        "note": "احذر من الخطأ الشائع `top == MAX`! لأن المصفوفة بتنتهي عند الفهرس `MAX - 1`.",
        "lines": [
          {
            "code": "bool isFull() {",
            "desc": "دالة ترجع true لو المكدس وصل لآخر خانة"
          },
          {
            "code": "return (top == MAX - 1);",
            "desc": "مع MAX = 5 آخر فهرس هو 4، فالمكدس ممتلئ عند top == 4"
          }
        ]
      },
      "complexity": {
        "items": [
          {
            "op": "isFull()",
            "time": "O(1)",
            "space": "O(1)"
          }
        ],
        "note": "مقارنة حسابية واحدة في زمن ثابت `O(1)`."
      },
      "notebook": {
        "title": "isFull() Condition (Array Stack):",
        "lines": [
          {
            "en": "bool isFull() returns (top == MAX - 1).",
            "ar": "ترجع true عندما يساوي top القيمة MAX - 1."
          },
          {
            "en": "For MAX = 5, valid indices are 0..4, so stack is full when top == 4.",
            "ar": "عند MAX = 5 الفهارس من 0 إلى 4، فيمتلئ المكدس عند top == 4."
          }
        ]
      },
      "examSpot": {
        "tag": "Off-By-One Trap",
        "items": [
          {
            "en": "Full condition is (top == MAX - 1), NOT (top == MAX).",
            "ar": "سؤال متكرر جداً في الاختياري: شرط الامتلاء في مصفوفة 0-indexed هو `top == MAX - 1` مش `top == MAX`."
          }
        ]
      },
      "quiz": {
        "question": "For an array-based stack with const int MAX = 5 (0-based indexing), which condition correctly checks if the stack is full?",
        "options": [
          "top == 5",
          "top == 4 (i.e., top == MAX - 1)",
          "top == -1",
          "top == 0"
        ],
        "correct": 1,
        "explanation": "المصفوفة فيها 5 خانات فهارسها `0, 1, 2, 3, 4`؛ إذن لما `top` يوصل لـ `4` (`MAX - 1`) بتكون كل الخانات ممتلئة."
      }
    },
    {
      "num": 18,
      "title": "آلية عملية الحذف Pop وحالة Underflow (Pop Operation)",
      "enTitle": "Pop Operation — Logic & Data Underflow",
      "explanation": [
        "ده شرح سلايد 18: هنا بننتقل للعملية المقابلة وهي الحذف `pop`. دالة `pop` بتحذف أحدث عنصر دخل المكدس (اللي واقف عند `TOP`).",
        "وزي ما فيه خطر `Overflow` عند الإضافة في مكدس ممتلئ، فيه خطر معاكس عند الحذف من مكدس فاضي اسمه `Data Underflow` (أو `Stack Underflow`).",
        "والملاحظة الجميلة في تنفيذ المصفوفة إن عملية الحذف مش بتمسح البايتات فيزيائياً من الرام؛ كل اللي بنعمله إننا ننقص قيمة `TOP` بمقدار `1` (`top--`)، فالخانة القديمة بتخرج برّه نطاق المكدس المنطقي وهيتكتب فوقها في أقرب `push` جاي!"
      ],
      "points": [
        {
          "term": "The pop operation deletes the most recently entered item from the stack.",
          "desc": "تحذف أحدث عنصر دخل (العنصر الموجود عند `arr[top]`) تطبيقاً لقاعدة `LIFO`."
        },
        {
          "term": "Any attempt to delete from an empty stack results in \"data underflow\" condition.",
          "desc": "حالة `Stack Underflow` تحصل لما نستدعي `pop()` ويكون المكدس فاضي (`top == -1`)."
        },
        {
          "term": "Each time pop is performed, the TOP variable is decremented by 1.",
          "desc": "مجرد إنقاص `top` بـ 1 (`Logical Deletion`) يكفي لإلغاء العنصر الأعلى من المكدس بسرعة `O(1)`."
        }
      ],
      "easyGuide": {
        "title": "الفرق بين Overflow و Underflow في سطر واحد",
        "analogy": "كوباية مليانة على آخرها وبتصب فيها تاني ← بتدلّق (`Overflow`). كوباية فاضية وبتحاول تشرب منها ← مفيش حاجة (`Underflow`).",
        "steps": [
          "افحص أولاً: هل المكدس فاضي (`isEmpty()`)؟ لو آه ← `Stack Underflow`.",
          "لو فيه عناصر ← اقرأ أو اطبع `arr[top]`.",
          "نقص `top` بـ 1 (`top--`) عشان القمة تنزل للعنصر اللي تحته."
        ],
        "shortcut": "`Overflow` = Push على ممتلئ | `Underflow` = Pop من فاضي."
      },
      "notebook": {
        "title": "Pop Operation Rules (Array):",
        "lines": [
          {
            "en": "Pop removes the most recently pushed item (at index TOP).",
            "ar": "تحذف pop أحدث عنصر تم إدخاله عند الفهرس TOP."
          },
          {
            "en": "Data Underflow occurs when popping from an empty stack (TOP == -1).",
            "ar": "يحدث Data Underflow عند محاولة الحذف من مكدس فارغ."
          },
          {
            "en": "Pop simply decrements TOP by 1 (logical removal in O(1)).",
            "ar": "الحذف في المصفوفة ينقص TOP بـ 1 فقط (حذف منطقي في O(1))."
          }
        ]
      },
      "examSpot": {
        "tag": "Terminology",
        "items": [
          {
            "en": "Stack Underflow vs. Stack Overflow.",
            "ar": "تأكد من التمييز التام: `Underflow` مع `pop()` على مكدس فاضي، و `Overflow` مع `push()` على مكدس ممتلئ."
          }
        ]
      }
    },
    {
      "num": 19,
      "title": "كود دالة الحذف pop() في المصفوفة (Pop Implementation)",
      "enTitle": "Pop Implementation (Array-Based C++)",
      "explanation": [
        "ده شرح سلايد 19: هنا كود دالة `void pop()` من `Visual Studio`. تماماً زي ما `push` بتبدأ بفحص `isFull()`، دالة `pop` بتبدأ بفحص `if (isEmpty())` عشان لو المكدس فاضي تطبع `\"Stack Underflow! Cannot pop.\"` ومتنقصش `top` لأقل من `-1`.",
        "وفي فرع `else`، بص على السطر الذكي: `cout << arr[top--] << \" popped from stack.\" << endl;`. هنا استخدمنا الـ `Post-decrement` (`top--`) عشان يطبع قيمة `arr[top]` الحالية الأول، وبعدها ينقّص `top` بـ 1!"
      ],
      "code": {
        "label": "كود دالة pop() بالمصفوفة (سلايد 19)",
        "lang": "C++",
        "code": "// Function to remove the top element\nvoid pop() {\n    if (isEmpty()) {\n        cout << \"Stack Underflow! Cannot pop.\" << endl;\n    }\n    else {\n        cout << arr[top--] << \" popped from stack.\" << endl;\n    }\n}",
        "note": "قارن دايماً بين الثنائي الذهبي: `arr[++top] = value;` في `push` مقابل `arr[top--]` في `pop`!",
        "lines": [
          {
            "code": "void pop() {",
            "desc": "دالة حذف العنصر الأعلى من المكدس"
          },
          {
            "code": "if (isEmpty()) {",
            "desc": "حارس الأمان: افحص لو المكدس فاضي الأول"
          },
          {
            "code": "cout << \"Stack Underflow! Cannot pop.\" << endl;",
            "desc": "خطأ تفريغ (Underflow): مفيش عناصر عشان نحذفها"
          },
          {
            "code": "else {",
            "desc": "المكدس فيه عنصر واحد على الأقل"
          },
          {
            "code": "cout << arr[top--] << \" popped from stack.\" << endl;",
            "desc": "اقرأ واطبع arr[top] الأول ثم نقّص top بـ 1 (Post-decrement)"
          }
        ],
        "output": "50 popped from stack.\n40 popped from stack."
      },
      "easyGuide": {
        "title": "تتبع `arr[top--]` مقارنة بـ `arr[++top]`",
        "analogy": "في `push`: اطلع الدرجة الأول وبعدين حط الصندوق (`++top`). في `pop`: خد الصندوق اللي واقف عنده الأول وبعدين انزل الدرجة (`top--`).",
        "steps": [
          "افترض المكدس فيه `10, 20, 30`، إذن `top = 2` و `arr[2] = 30`.",
          "استدعينا `pop()`: `isEmpty()` ترجع `false`.",
          "`arr[top--]` تقرأ `arr[2]` (اللي هي `30`) وتطبع `\"30 popped from stack.\"`.",
          "بعد القراءة مباشرة `top` ينقص ويصبح `1` (بيشاور دلوقتي على `20`)."
        ],
        "shortcut": "`push` ← `++top` (قبل) | `pop` ← `top--` (بعد)."
      },
      "complexity": {
        "items": [
          {
            "op": "pop()",
            "time": "O(1)",
            "space": "O(1)"
          }
        ],
        "note": "فحص شرط واحد + قراءة عنصر + إنقاص `top`؛ زمن ثابت `O(1)`."
      },
      "depth": {
        "title": "ليه السطرين `cout << arr[top]; top--;` أأمن في الكتابة اليدوية؟",
        "paragraphs": [
          "السطر `cout << arr[top--]` ممتاز ومختصر، لكن في الامتحان الورقي كتير من الطلبة بيتلخبطوا بين `--top` و `top--`.",
          "فخليك فاهم إن `arr[top--]` معناها بالظبط: اقرأ `arr[top]` الأول ثم نفّذ `top = top - 1;`. ولاحظ إن القيمة `30` لسه موجودة في الذاكرة في `arr[2]` لكن المكدس مبقتش شايفها لأن `top` بقى `1`."
        ]
      },
      "notebook": {
        "title": "Array pop() Implementation:",
        "lines": [
          {
            "en": "Check if (isEmpty()) first -> print Stack Underflow.",
            "ar": "افحص الفراغ أولاً لتجنب Stack Underflow."
          },
          {
            "en": "Else print arr[top--] (post-decrement: read current top, then decrement).",
            "ar": "وإلا اطبع arr[top--] (اقرأ القمة الحالية ثم أنقص top بـ 1)."
          }
        ]
      },
      "examSpot": {
        "tag": "Code Bug Trap",
        "items": [
          {
            "en": "arr[top--] (correct in pop) vs. arr[--top] (wrong — skips top element!).",
            "ar": "فخ امتحاني متكرر: في `pop()` لازم نستخدم `top--` (`Post-decrement`) مش `--top`، وإلا هيفوّت العنصر الأعلى ويطبع اللي تحته!"
          }
        ]
      },
      "quiz": {
        "question": "Suppose an array stack contains [10, 20, 30] with top = 2. What does arr[top--] output and what is top immediately afterward?",
        "options": [
          "Outputs 20, top becomes 1",
          "Outputs 30, top becomes 1",
          "Outputs 30, top remains 2",
          "Outputs 20, top becomes 0"
        ],
        "correct": 1,
        "explanation": "عامل `top--` (`Post-decrement`) يستخدم القيمة الحالية `top = 2` أولاً فيطبع `arr[2]` وهي `30`، ثم ينقّص `top` لتصبح `1`."
      }
    },
    {
      "num": 20,
      "title": "كود دالة التحقق من الفراغ isEmpty() (isEmpty Implementation)",
      "enTitle": "isEmpty() Implementation (Array-Based C++)",
      "explanation": [
        "ده شرح سلايد 20: هنا الدالة التوأم لـ `isFull()` وهي `bool isEmpty()`. مهمتها إنها تجاوب على سؤال بسيط: هل المكدس فاضي دلوقتي ولا فيه عناصر؟",
        "وبما إننا اتفقنا في الـ `Constructor` إن المكدس الفاضي معناه `top = -1`، وكل عنصر بيدخل بيخلي `top >= 0`، فببساطة بنرجع نتيجة المقارنة `(top == -1)`. الدالة دي بنستخدمها كحماية في 3 دوال: `pop()` و `peek()` و `display()`."
      ],
      "code": {
        "label": "كود دالة isEmpty() في المصفوفة (سلايد 20)",
        "lang": "C++",
        "code": "// Check if stack is empty\nbool isEmpty() {\n    return (top == -1);\n}",
        "note": "خد بالك: لما يكون فيه عنصر واحد بس في المكدس بتكون `top == 0`، يعني المكدس **مش فاضي**! الفاضي دايماً `top == -1`.",
        "lines": [
          {
            "code": "bool isEmpty() {",
            "desc": "دالة ترجع true لو المكدس فاضي"
          },
          {
            "code": "return (top == -1);",
            "desc": "لو top == -1 يبقى مفيش ولا عنصر داخل المكدس"
          }
        ]
      },
      "complexity": {
        "items": [
          {
            "op": "isEmpty()",
            "time": "O(1)",
            "space": "O(1)"
          }
        ],
        "note": "مقارنة واحدة ثابتة في `O(1)`."
      },
      "notebook": {
        "title": "isEmpty() Condition (Array Stack):",
        "lines": [
          {
            "en": "bool isEmpty() returns (top == -1).",
            "ar": "ترجع true إذا كان top يساوي -1."
          },
          {
            "en": "Note: top == 0 means 1 element exists (NOT empty).",
            "ar": "انتبه: top == 0 تعني وجود عنصر واحد وليس مكدساً فارغاً."
          }
        ]
      },
      "examSpot": {
        "tag": "Empty Condition",
        "items": [
          {
            "en": "Empty condition in Array Stack: (top == -1) vs. Linked List Stack: (top == nullptr).",
            "ar": "مقارنة ممتازة للامتحان: في المصفوفة شرط الفراغ `top == -1`، وفي القائمة المتصلة (سلايد 31) شرط الفراغ `top == nullptr`."
          }
        ]
      }
    },
    {
      "num": 21,
      "title": "كود دالة معاينة القمة peek() في المصفوفة (Peek Implementation)",
      "enTitle": "Peek Implementation (Array-Based C++)",
      "explanation": [
        "ده شرح سلايد 21: دالة `peek()` بتخلينا نلقي نظرة سريعة على العنصر اللي على القمة (`Top element`) من غير ما نلمس محتوى المكدس ولا نحذف منه حاجة.",
        "أولاً بتفحص `if (isEmpty())` عشان لو المكدس فاضي تطبع `\"Stack is empty.\"` بدل ما تقرأ `arr[-1]`. وفي حالة `else` بتطبع `arr[top]` — ولاحظ كويس إنها كتبت `arr[top]` من غير `++` ولا `--` عشان `top` يفضل ثابت في مكانه!"
      ],
      "code": {
        "label": "كود دالة peek() بالمصفوفة (سلايد 21)",
        "lang": "C++",
        "code": "// Function to get the top element\nvoid peek() {\n    if (isEmpty()) {\n        cout << \"Stack is empty.\" << endl;\n    }\n    else {\n        cout << \"Top element is: \" << arr[top] << endl;\n    }\n}",
        "note": "لو احتجت الدالة ترجع القيمة في حساباتك بدل الطباعة، بنخلي نوعها `int peek()` ونعمل `return arr[top];`.",
        "lines": [
          {
            "code": "void peek() {",
            "desc": "دالة لمعاينة العنصر الأعلى بدون حذفه"
          },
          {
            "code": "if (isEmpty()) {",
            "desc": "تأكد إن المكدس مش فاضي عشان متقرأش arr[-1]"
          },
          {
            "code": "cout << \"Stack is empty.\" << endl;",
            "desc": "رسالة في حالة فراغ المكدس"
          },
          {
            "code": "else {",
            "desc": "لو فيه عناصر"
          },
          {
            "code": "cout << \"Top element is: \" << arr[top] << endl;",
            "desc": "اطبع القمة arr[top] بدون ما تغيّر قيمة top"
          }
        ],
        "output": "Top element is: 30"
      },
      "complexity": {
        "items": [
          {
            "op": "peek()",
            "time": "O(1)",
            "space": "O(1)"
          }
        ],
        "note": "وصول مباشر لعنصر في مصفوفة عبر فهرسه `arr[top]` في زمن ثابت `O(1)`."
      },
      "notebook": {
        "title": "Array peek() Implementation:",
        "lines": [
          {
            "en": "If isEmpty() -> print \"Stack is empty.\"",
            "ar": "إذا كان المكدس فارغاً نطبع رسالة بذلك."
          },
          {
            "en": "Else print arr[top] without modifying top.",
            "ar": "وإلا نطبع arr[top] بدون تغيير قيمة top."
          }
        ]
      }
    },
    {
      "num": 22,
      "title": "كود دالة طباعة العناصر display() بالمصفوفة (Display Implementation)",
      "enTitle": "Display Implementation (Array-Based C++)",
      "explanation": [
        "ده شرح سلايد 22: هنا آخر دالة جوه كلاس `Stack` بالمصفوفة (ولاحظ قفلة الكلاس `};` في سطر 74!). دالة `void display()` بتطبع كل عناصر المكدس من القمة إلى القاع (`top to bottom`).",
        "بص على حلقة الـ `for` كويس: بتبدأ من `int i = top` وتنزل تنازلياً `i--` لحد ما توصل للصفر (`i >= 0`). ليه نزلنا من `top` لـ `0` وممشيناش من `0` لـ `top`؟ عشان الطباعة تعكس ترتيب الـ `Stack` الحقيقي (القمة أولاً ثم العناصر اللي تحتها)!"
      ],
      "code": {
        "label": "كود دالة display() ونهاية كلاس Stack (سلايد 22)",
        "lang": "C++",
        "code": "// Display all elements in stack\nvoid display() {\n    if (isEmpty()) {\n        cout << \"Stack is empty.\" << endl;\n    }\n    else {\n        cout << \"Stack elements (top to bottom): \";\n        for (int i = top; i >= 0; i--) {\n            cout << arr[i] << \" \";\n        }\n        cout << endl;\n    }\n}\n};",
        "note": "على عكس `push` و `pop` و `peek` اللي زمنهم `O(1)`، دالة `display()` بتمر على كل العناصر الـ `n` وبالتالي زمنها `O(n)`!",
        "lines": [
          {
            "code": "void display() {",
            "desc": "دالة عرض كل عناصر المكدس من القمة للقاع"
          },
          {
            "code": "if (isEmpty()) {",
            "desc": "لو المكدس فاضي مفيش حاجة تتطبع"
          },
          {
            "code": "cout << \"Stack is empty.\" << endl;",
            "desc": "رسالة إن المكدس فاضي"
          },
          {
            "code": "else {",
            "desc": "لو فيه عناصر"
          },
          {
            "code": "cout << \"Stack elements (top to bottom): \";",
            "desc": "عنوان العرض من أعلى لأسفل"
          },
          {
            "code": "for (int i = top; i >= 0; i--) {",
            "desc": "حلقة تبدأ من top وتنزل لحد القاع 0"
          },
          {
            "code": "cout << arr[i] << \" \";",
            "desc": "اطبع كل عنصر بمسافة"
          },
          {
            "code": "cout << endl;",
            "desc": "سطر جديد بعد انتهاء الطباعة"
          }
        ]
      },
      "complexity": {
        "items": [
          {
            "op": "display() — طباعة كل العناصر",
            "time": "O(n)",
            "space": "O(1)"
          }
        ],
        "note": "تمر الحلقة على جميع العناصر من `top` حتى `0` (إجمالي `n = top + 1` عنصر)، إذن التعقيد الزمني خطي `O(n)`."
      },
      "depth": {
        "title": "ليه مينفعش نعمل `while (top >= 0)` وننقص `top` جوه `display()`؟",
        "paragraphs": [
          "لو غيّرنا `top` نفسه جوه `display()` عشان نطبع العناصر، بمجرد ما الطباعة تخلص هيبقى `top = -1` وهنكون دمّرنا المكدس وفضّيناه بالكامل من غير ما نقصد!",
          "علشان كده القاعدة الذهبية في أي دالة قراءة/عرض (`Traversal`) هي استخدام متغير مؤقت (`int i = top` في المصفوفة، أو `Node<T>* temp = top` في القائمة المتصلة) يمشي على العناصر ويسيب `top` سليم في مكانه."
        ]
      },
      "notebook": {
        "title": "Array display() Implementation:",
        "lines": [
          {
            "en": "Uses a loop from i = top down to i >= 0 (top to bottom order).",
            "ar": "تستخدم حلقة تنازلية من i = top حتى 0 للطباعة من القمة للقاع."
          },
          {
            "en": "Never modify top inside display(); use temporary index i.",
            "ar": "لا تعدّل top أبداً داخل display؛ استخدم متغيراً مؤقتاً i."
          },
          {
            "en": "Time complexity of display() is O(n) where n = top + 1.",
            "ar": "التعقيد الزمني لدالة العرض هو O(n)."
          }
        ]
      },
      "examSpot": {
        "tag": "Complexity & Loop Bounds",
        "items": [
          {
            "en": "display() runs in O(n) time, looping from i = top down to i >= 0.",
            "ar": "انتبه في الامتحان: `display()` تعقيدها `O(n)` مش `O(1)`، وشرط توقفها `i >= 0` عشان `arr[0]` يتطبع!"
          }
        ]
      },
      "quiz": {
        "question": "What is the time complexity of the display() method in an array-based Stack containing n elements?",
        "options": [
          "O(1)",
          "O(log n)",
          "O(n)",
          "O(n^2)"
        ],
        "correct": 2,
        "explanation": "دالة `display()` بتنفذ حلقة `for (int i = top; i >= 0; i--)` بتزور كل عنصر من الـ `n` عناصر مرة واحدة، وبالتالي تعقيدها الزمني هو `O(n)`."
      }
    },
    {
      "num": 23,
      "title": "استخدام كلاس Stack بالمصفوفة في main() (Usage main())",
      "enTitle": "Usage — main() Driver Code for Array Stack",
      "explanation": [
        "ده شرح سلايد 23: دلوقتي جه وقت اختبار الكلاس اللي بنيناه! في دالة `main()` بنعمل كائن `Stack s;` (فيشتغل الـ `Constructor` ويخلي `top = -1` والمصفوفة سعتها `MAX = 5`).",
        "بعدين بنعمل 6 عمليات `push` متتالية: `10, 20, 30, 40, 50, 60`. أول 5 قيم هيمَلوا المصفوفة تماماً (`top` هيوصل `4`)، والقيمة السادسة `60` متعمدين نحطها عشان نشوف حماية `Stack Overflow` وهي بتشتغل!",
        "بعد كده بنعرض المكدس (`s.display()`)، وبعدين نحذف عنصرين بـ `s.pop()` مرتين (هيخرج `50` ثم `40`)، وأخيراً نشوف القمة الجديدة بـ `s.peek()` (هتكون `30`) ونعرض اللي اتبقى بـ `s.display()`."
      ],
      "code": {
        "label": "دالة main() لتجربة Array Stack (سلايد 23)",
        "lang": "C++",
        "code": "int main() {\n    Stack s;\n\n    s.push(10);\n    s.push(20);\n    s.push(30);\n    s.push(40);\n    s.push(50);\n    s.push(60);   // Overflow\n\n    s.display();\n\n    s.pop();\n    s.pop();\n\n    s.peek();\n    s.display();\n\n    return 0;\n}",
        "note": "تتبع قيمة `top` بنفسك قبل ما تروح للسلايد الجاية (سلايد 24) وتقارن توقعك بمخرجات الشاشة!",
        "lines": [
          {
            "code": "int main() {",
            "desc": "نقطة بداية تشغيل البرنامج"
          },
          {
            "code": "Stack s;",
            "desc": "إنشاء مكدس s يبدأ فارغاً (top = -1)"
          },
          {
            "code": "s.push(10);",
            "desc": "top = 0، arr[0] = 10"
          },
          {
            "code": "s.push(20);",
            "desc": "top = 1، arr[1] = 20"
          },
          {
            "code": "s.push(30);",
            "desc": "top = 2، arr[2] = 30"
          },
          {
            "code": "s.push(40);",
            "desc": "top = 3، arr[3] = 40"
          },
          {
            "code": "s.push(50);",
            "desc": "top = 4، arr[4] = 50 (المكدس اكتمل!)"
          },
          {
            "code": "s.push(60);   // Overflow",
            "desc": "isFull() ترجع true ← Stack Overflow"
          },
          {
            "code": "s.display();",
            "desc": "يطبع: 50 40 30 20 10"
          },
          {
            "code": "s.pop();",
            "desc": "يحذف 50 وتبقى top = 3"
          },
          {
            "code": "s.peek();",
            "desc": "يعرض القمة الجديدة: 30 (بدون حذف)"
          },
          {
            "code": "return 0;",
            "desc": "نهاية البرنامج بنجاح"
          }
        ],
        "output": "10 pushed into stack.\n20 pushed into stack.\n30 pushed into stack.\n40 pushed into stack.\n50 pushed into stack.\nStack Overflow! Cannot push 60\nStack elements (top to bottom): 50 40 30 20 10\n50 popped from stack.\n40 popped from stack.\nTop element is: 30\nStack elements (top to bottom): 30 20 10"
      },
      "easyGuide": {
        "title": "تتبع جدول حالة المكدس لـ `main()` (سلايد 23)",
        "analogy": "خلينا نلعب دور الـ `Compiler` ونمشي سطر بسطر على `top` ومحتوى `arr`:",
        "steps": [
          "بعد `Stack s;` ← `top = -1`، المكدس فاضي `[]`.",
          "بعد `push(10..50)` ← `top = 4`، المكدس `[10, 20, 30, 40, 50]` (القمة `50`).",
          "عند `push(60)` ← `isFull()` صح! يطبع `Overflow` وتفضل `top = 4`.",
          "عند `display()` ← يطبع من `4` لـ `0`: `50 40 30 20 10`.",
          "بعد `pop()` مرتين ← يطير `50` ثم `40`، وتبقى `top = 2` والمكدس `[10, 20, 30]`.",
          "عند `peek()` ← يطبع `30` (و `top` يفضل `2`)، وعند `display()` ← يطبع `30 20 10`."
        ],
        "shortcut": "5 إضافات ناجحة + 1 مرفوضة (`Overflow`) − 2 حذف (`50, 40`) = يتبقى `30 20 10`!"
      },
      "notebook": {
        "title": "Array Stack main() Trace:",
        "lines": [
          {
            "en": "Push 10, 20, 30, 40, 50 fills the stack (MAX = 5, top = 4).",
            "ar": "إضافة 5 عناصر تملأ المصفوفة تماماً (top = 4)."
          },
          {
            "en": "push(60) triggers Stack Overflow because top == MAX - 1.",
            "ar": "إضافة 60 تطلق Stack Overflow لامتلاء المكدس."
          },
          {
            "en": "Two pop() calls remove 50 then 40; peek() shows 30.",
            "ar": "استدعاء pop مرتين يحذف 50 ثم 40 فتصبح القمة 30."
          }
        ]
      }
    },
    {
      "num": 24,
      "title": "مخرجات تنفيذ برنامج Array Stack (Usage main() Output)",
      "enTitle": "Usage — Console Output of Array Stack Program",
      "explanation": [
        "ده شرح سلايد 24: دي لقطة شاشة الـ `Console` الحقيقية من `Microsoft Visual Studio` بعد تشغيل كود سلايد 23. كل سطر ظاهر هنا بيطابق التتبع اليدوي بتاعنا بالحرف الواحد!",
        "شوف إزاي أول 5 سطور أكدوا دخول `10` إلى `50`، والسطر السادس أعلن `\"Stack Overflow! Cannot push 60\"`، والسطر السابع طبع العناصر معكوسة من القمة للقاع (`50 40 30 20 10`) لأن ده ترتيب الـ `LIFO`.",
        "وبعدها عمليتي الـ `pop` أخرجوا `50` ثم `40`، و `peek()` أكدت إن `\"Top element is: 30\"` من غير ما تحذف `30`، والدليل إن آخر سطر `display()` طبع `30 20 10` ولسه `30` موجودة!"
      ],
      "code": {
        "label": "المخرجات الفعلية على شاشة التنفيذ (سلايد 24)",
        "lang": "Output",
        "code": "10 pushed into stack.\n20 pushed into stack.\n30 pushed into stack.\n40 pushed into stack.\n50 pushed into stack.\nStack Overflow! Cannot push 60\nStack elements (top to bottom): 50 40 30 20 10\n50 popped from stack.\n40 popped from stack.\nTop element is: 30\nStack elements (top to bottom): 30 20 10",
        "note": "تدرّب دايماً على سؤال \"Trace the Output\" في الامتحان بإنك ترسم صندوق المكدس على جنب الورقة وتحدّث قيمة `top` مع كل سطر.",
        "lines": [
          {
            "code": "10 pushed into stack.",
            "desc": "أول إضافة: top انتقل من -1 إلى 0"
          },
          {
            "code": "50 pushed into stack.",
            "desc": "خامس إضافة: top = 4 (MAX - 1)، المكدس ممتلئ"
          },
          {
            "code": "Stack Overflow! Cannot push 60",
            "desc": "حماية isFull() منعت تجاوز سعة المصفوفة"
          },
          {
            "code": "Stack elements (top to bottom): 50 40 30 20 10",
            "desc": "عرض العناصر بترتيب LIFO من الأحدث للأقدم"
          },
          {
            "code": "50 popped from stack.",
            "desc": "أول pop يحذف آخر عنصر دخل (50)"
          },
          {
            "code": "40 popped from stack.",
            "desc": "تاني pop يحذف العنصر اللي بعده (40)"
          },
          {
            "code": "Top element is: 30",
            "desc": "peek يعرض القمة الجديدة 30 بدون حذفها"
          },
          {
            "code": "Stack elements (top to bottom): 30 20 10",
            "desc": "المكدس بعد عمليتي الحذف"
          }
        ]
      },
      "easyGuide": {
        "title": "إزاي تحل سؤال \"What is the output?\" في الامتحان من غير غلطة",
        "analogy": "ارسم عمود فاضي على الهامش، كل `push` اكتب الرقم فوق، كل `pop` اشطب الرقم اللي فوق، كل `peek` بص عليه من غير شطب.",
        "steps": [
          "انتبه لقيمة `MAX` أول حاجة في الكود (`MAX = 5`).",
          "تأكد إن الـ `display()` بتمشي `top to bottom` (من آخر رقم دخل لأول رقم دخل).",
          "افتكر إن `peek()` **مبتشطبش** الرقم اللي فوق!"
        ],
        "shortcut": "ارسم المكدس على الهامش ← أي سؤال Output هيتحل صح 100%!"
      },
      "notebook": {
        "title": "Expected Console Output (Array Stack):",
        "lines": [
          {
            "en": "10..50 pushed; 60 rejected with Stack Overflow.",
            "ar": "دخلت القيم 10..50 ورُفضت 60 بسبب Stack Overflow."
          },
          {
            "en": "display() prints 50 40 30 20 10; after two pops, peek() is 30 and display() is 30 20 10.",
            "ar": "العرض الأول 50 40 30 20 10؛ وبعد حذف 50 و 40 تصبح القمة 30 والعرض 30 20 10."
          }
        ]
      },
      "examSpot": {
        "tag": "Output Trace Question",
        "items": [
          {
            "en": "Trace push/pop/peek/display sequences on a bounded stack (MAX = 5).",
            "ar": "سؤال شائع جداً في العملي والنظري: يديلك كود زي سلايد 23 ويطلب منك تكتب الـ `Output` بالظبط بما فيه سطر `Stack Overflow`."
          }
        ]
      }
    },
    {
      "num": 25,
      "title": "القسم الرابع: تنفيذ المكدس بالقائمة المتصلة (4.4 Stack Using Linked List)",
      "enTitle": "4.4. Stack Using Linked List — Section Header",
      "explanation": [
        "ده شرح سلايد 25: بعد ما خلصنا التنفيذ بالمصفوفة وشفنا مشكلته الأساسية (السعة الثابتة `MAX` واحتمال الـ `Overflow`)، بننتقل للقسم الرابع والأخير: `4.4 Stack Using Linked List`.",
        "في القسم ده مش بس هنحل مشكلة الحجم الثابت ونخلي المكدس ديناميكي، ده الدكتور كمان هيطوّر الكود ويستخدم الـ `C++ Templates` (`template <class T>`) عشان نفس الكلاس يشتغل مع `int` و `string` وأي نوع بيانات تاني!"
      ],
      "points": [
        {
          "term": "4.4. STACK USING LINKED LIST",
          "desc": "تنفيذ ديناميكي للمكدس بدون حد أقصى ثابت (`No fixed MAX`) مع استخدام القوالب (`Templates`) في `C++`."
        }
      ],
      "notebook": {
        "title": "Section 4.4 — Linked List Stack:",
        "lines": [
          {
            "en": "Dynamic Stack implementation using Singly Linked List and C++ Templates.",
            "ar": "تنفيذ ديناميكي للمكدس بالقائمة المتصلة الأحادية وقوالب C++."
          }
        ]
      }
    },
    {
      "num": 26,
      "title": "فكرة تمثيل المكدس بقائمة متصلة (Top = Front of Linked List)",
      "enTitle": "Implementation by Linked Lists — Top = Head/Front",
      "explanation": [
        "ده شرح سلايد 26: دي أهم فكرة تصميمية في القسم الرابع كله! الرسمة بتوريك `StackLL` جواها قائمة متصلة (`LinkedList`) فيها عقد `a1 -> a2 -> a3 -> a4 -> NULL` ومؤشر `head` بيشاور على أول عقدة `a1`.",
        "السؤال الذهبي اللي مكتوب بالأخضر العريض في السلايد: فين نخلي قمة المكدس (`Top of Stack`)؟ الإجابة القاطعة: `Top of Stack = Front of Linked-List` (يعني عند `head`)!",
        "ليه اخترنا البداية (`Front / Head`) ومخترناش نهاية القائمة (`Tail`)؟ لأن الإضافة والحذف في بداية `Singly Linked List` بياخدوا زمن ثابت `O(1)`، أما الحذف من نهاية قائمة متصلة أحادية بيحتاج تلف على القائمة كلها عشان توصل للعقدة اللي قبل الأخيرة فتبقى `O(n)`!"
      ],
      "points": [
        {
          "term": "Can use a Linked List as implementation of stack.",
          "desc": "كل عنصر في المكدس يُخزّن في عقدة (`Node`) تحتوي على البيانات `data` ومؤشر `next` يشير للعقدة التي أسفلها."
        },
        {
          "term": "Top of Stack = Front of Linked-List (head → a1 → a2 → a3 → a4 → NULL)",
          "desc": [
            "أحدث عنصر دخل المكدس هو دايماً العقدة الأولى `a1` اللي بيشاور عليها `head` (أو `top`).",
            "أقدم عنصر دخل المكدس هو آخر عقدة `a4` واللي مؤشرها `next` بيساوي `nullptr` (المربع المشطوب بخط مائل في الرسمة)."
          ]
        }
      ],
      "easyGuide": {
        "title": "ليه `Top = Front` مش `Back` في القائمة المتصلة؟",
        "analogy": "تخيّل قطر عربياته مربوطة بسهم لقدام بس (`a1 -> a2 -> a3 -> a4`) وأنت واقف عند القاطرة الأولى (`head`).",
        "steps": [
          "عند المقدمة (`Front`): تحط عربية جديدة قدام `a1` في خطوتين (`O(1)`), وتشيل `a1` في خطوتين (`O(1)`).",
          "عند المؤخرة (`Back`): لو عايز تشيل `a4`، محتاج تمشي على كل العربيات عشان توصل لـ `a3` وتفك الرابط بتاعها (`O(n)`) — بطيء جداً!",
          "علشان كده دايماً نخلي `top` هو نفسه `head` (مقدمة القائمة)."
        ],
        "shortcut": "`Top = Front (head)` ← `push` و `pop` الاتنين في `O(1)`!"
      },
      "complexity": {
        "items": [
          {
            "op": "push() عند المقدمة (Front)",
            "time": "O(1)",
            "space": "O(1)"
          },
          {
            "op": "pop() من المقدمة (Front)",
            "time": "O(1)",
            "space": "O(1)"
          },
          {
            "op": "لو كان pop() من النهاية (Tail)",
            "time": "O(n) — غير كفء!",
            "space": "O(1)"
          }
        ],
        "note": "اختيار `Front of Linked List` كـ `Top` هو السر اللي بيحافظ على كفاءة المكدس `O(1)` في كل من `push` و `pop`."
      },
      "depth": {
        "title": "ليه مفيش دالة `isFull()` في Linked List Stack؟",
        "paragraphs": [
          "لاحظ إن في المصفوفة كان عندنا `isFull()` لأن السعة محجوزة مسبقاً بـ `MAX = 5`. لكن في القائمة المتصلة بنحجز كل عقدة جديدة وقت الحاجة من الـ `Heap` باستخدام `new Node<T>(value)`.",
          "وبالتالي نظرياً المكدس لا يمتلئ أبداً (`No fixed capacity`)، ولا يحصل `Overflow` إلا في حالة نادرة جداً وهي نفاذ ذاكرة النظام (`RAM / Heap`) بالكامل!"
        ]
      },
      "notebook": {
        "title": "Linked List Stack Design:",
        "lines": [
          {
            "en": "Top of Stack = Front (head) of the Singly Linked List.",
            "ar": "قمة المكدس تساوي مقدمة (head) القائمة المتصلة الأحادية."
          },
          {
            "en": "Why Front? Both insert-front (push) and delete-front (pop) take O(1) time.",
            "ar": "لماذا المقدمة؟ لأن الإضافة والحذف من المقدمة يستغرقان زمناً ثابتاً O(1)."
          },
          {
            "en": "Bottom element (oldest) points to nullptr; no isFull() needed.",
            "ar": "أقدم عنصر في القاع يشير لـ nullptr ولا نحتاج دالة isFull."
          }
        ]
      },
      "examSpot": {
        "tag": "Top Exam Question",
        "items": [
          {
            "en": "Why is the top of a linked-list stack placed at the head (front) rather than the tail?",
            "ar": "سؤال \"علل\" (`Why`) مشهور جداً: عشان عمليتي `push` (إضافة في البداية) و `pop` (حذف من البداية) يتموا في زمن ثابت `O(1)` بدون الحاجة للبحث عن العقدة قبل الأخيرة (`O(n)`)."
          }
        ]
      },
      "quiz": {
        "question": "When implementing a Stack with a Singly Linked List, where should the Top of the stack be located to keep both push() and pop() in O(1) time?",
        "options": [
          "At the middle of the linked list",
          "At the tail (end) of the linked list",
          "At the head (front) of the linked list",
          "At any random node"
        ],
        "correct": 2,
        "explanation": "وضع قمة المكدس عند `head` (مقدمة القائمة) بيخلي الإضافة والحذف الاتنين يتموا في خطوات ثابتة `O(1)`، أما الحذف من النهاية فبياخد `O(n)`."
      }
    },
    {
      "num": 27,
      "title": "تعريف كلاس العقدة Node<T> باستخدام القوالب (Stack Implementation)",
      "enTitle": "Linked List Stack — Generic Node<T> Class",
      "explanation": [
        "ده شرح سلايد 27: بنبدأ كتابة كود الـ `Linked List Stack` بلقطة `Visual Studio` لتعريف العقدة `Node`. والجميل هنا إن الدكتور استخدم `template <class T>` عشان العقدة متبقاش محصورة على `int` بس زي ما عملنا في المصفوفة، بل تشتغل مع `int`, `double`, `char`, `string` أو أي كلاس!",
        "كل `Node` فيها حقلين `public`: الأول `T data;` لتخزين القيمة أياً كان نوعها، والتاني `Node* next;` مؤشر بيشاور على العقدة اللي تحتها في المكدس. والـ `Constructor` بيستقبل `T value` ويحط `data = value;` و `next = nullptr;`."
      ],
      "code": {
        "label": "تعريف كلاس العقدة Node<T> (سلايد 27)",
        "lang": "C++",
        "code": "#include <iostream>\nusing namespace std;\n\n// Node structure\ntemplate <class T>\nclass Node {\npublic:\n    T data;\n    Node* next;\n    Node(T value) {\n        data = value;\n        next = nullptr;\n    }\n};",
        "note": "داخل تعريف كلاس قالب `Node<T>`، لغة `C++` بتسمح تكتب `Node* next;` كاختصار لـ `Node<T>* next;`.",
        "lines": [
          {
            "code": "#include <iostream>",
            "desc": "مكتبة الإدخال والإخراج القياسية"
          },
          {
            "code": "using namespace std;",
            "desc": "استخدام cout و endl مباشرة"
          },
          {
            "code": "template <class T>",
            "desc": "قالب يسمح بتخزين أي نوع بيانات (int, string, ...)"
          },
          {
            "code": "class Node {",
            "desc": "تعريف عقدة واحدة في القائمة المتصلة"
          },
          {
            "code": "T data;",
            "desc": "البيانات المخزنة داخل العقدة"
          },
          {
            "code": "Node* next;",
            "desc": "مؤشر يشاور على العقدة اللي تحتها"
          },
          {
            "code": "Node(T value) {",
            "desc": "Constructor لتهيئة العقدة الجديدة"
          },
          {
            "code": "data = value;",
            "desc": "تخزين القيمة الممررة داخل data"
          },
          {
            "code": "next = nullptr;",
            "desc": "مبدئياً العقدة مش مربوطة بأي عقدة تانية"
          }
        ]
      },
      "depth": {
        "title": "إيه ميزة `nullptr` عن `NULL` في C++ الحديث؟",
        "paragraphs": [
          "في `C++11` وما بعدها، `nullptr` لها نوع خاص بالمؤشرات (`std::nullptr_t`) بعكس `NULL` اللي هي مجرد ماكرو للرقم `0`.",
          "استخدام `nullptr` بيمنع أخطاء التداخل بين الدوال (`Function Overloading`) وبيخلي الكود أوضح وأكثر أماناً، وهو الأسلوب المعتمد في سلايدات الدكتور هنا."
        ]
      },
      "notebook": {
        "title": "Generic Node<T> Definition:",
        "lines": [
          {
            "en": "template <class T> allows storing any data type (int, string, etc.).",
            "ar": "القالب template <class T> يسمح بتخزين أي نوع بيانات."
          },
          {
            "en": "Node contains T data, Node* next, and constructor setting next = nullptr.",
            "ar": "تحتوي العقدة على data ومؤشر next وباني يضبط next = nullptr."
          }
        ]
      }
    },
    {
      "num": 28,
      "title": "تعريف كلاس Stack<T> ومؤشر القمة top (Stack Implementation Cont.)",
      "enTitle": "Linked List Stack — Stack<T> Class & Constructor",
      "explanation": [
        "ده شرح سلايد 28: بعد ما جهزنا العقدة `Node<T>`، بنعرّف كلاس المكدس نفسه `template <class T> class Stack`.",
        "بص على الفرق البسيط والأنيق عن كلاس المصفوفة (سلايد 14): بدل `int arr[MAX];` و `int top;` بقى عندنا عضو واحد بس في الـ `private` هو `Node<T>* top;` — مؤشر بيشاور على العقدة العلوية (`Top Node`).",
        "وفي الـ `Constructor` `Stack()`، بنهيئ `top = nullptr;` (بدل `top = -1` في المصفوفة) عشان نعلن إن المكدس فاضي ومفيش ولا عقدة محجوزة حالياً."
      ],
      "code": {
        "label": "تعريف كلاس Stack<T> والـ Constructor (سلايد 28)",
        "lang": "C++",
        "code": "// Stack class using Linked List\ntemplate <class T>\nclass Stack {\nprivate:\n    Node<T>* top;  // Pointer to top node\n\npublic:\n    Stack() {\n        top = nullptr;\n    }\n    // ... stack methods follow on next slides",
        "note": "مفيش هنا `const int MAX` لأن الحجم ديناميكي بيتحدد بعدد العقد اللي بتتحجز في الـ `Heap`.",
        "lines": [
          {
            "code": "template <class T>",
            "desc": "كلاس عام يشتغل مع أي نوع T"
          },
          {
            "code": "class Stack {",
            "desc": "تعريف كلاس المكدس المبني بـ Linked List"
          },
          {
            "code": "Node<T>* top;  // Pointer to top node",
            "desc": "مؤشر القمة (هو نفسه head القائمة المتصلة)"
          },
          {
            "code": "Stack() {",
            "desc": "الـ Constructor يبدأ المكدس فاضي"
          },
          {
            "code": "top = nullptr;",
            "desc": "في القائمة المتصلة: الفراغ معناه top == nullptr"
          }
        ]
      },
      "notebook": {
        "title": "Linked List Stack<T> Header:",
        "lines": [
          {
            "en": "Private member: Node<T>* top (pointer to the top/front node).",
            "ar": "عضو خاص وحيد: مؤشر Node<T>* top يشير للعقدة العلوية."
          },
          {
            "en": "Constructor sets top = nullptr (empty stack).",
            "ar": "الباني يضبط top = nullptr للدلالة على الفراغ."
          }
        ]
      }
    },
    {
      "num": 29,
      "title": "كود دالة الإدخال push() بالقائمة المتصلة (Push Implementation)",
      "enTitle": "Push Implementation (Linked List C++)",
      "explanation": [
        "ده شرح سلايد 29: هنا كود `void push(T value)` في المكدس المبني على قائمة متصلة — تلات سطور مؤشرات في منتهى الروعة والنظافة، والجميل إننا مش محتاجين شرط `isFull()` ولا حتى حالة خاصة لو المكدس فاضي!",
        "أول سطر بيحجز عقدة جديدة في الـ `Heap`: `Node<T>* newNode = new Node<T>(value);`. تاني سطر بيخلي العقدة الجديدة تشاور على القمة القديمة: `newNode->next = top;`. تالت سطر بيحرك مؤشر القمة `top` عشان يشاور على العقدة الجديدة: `top = newNode;`.",
        "لاحظ المعجزة الصغيرة هنا: الكود ده شغال صح 100% حتى لو المكدس كان فاضي (`top == nullptr`)! لأن وقتها `newNode->next` هياخد `nullptr`، وبعدها `top` هيشاور على `newNode` فتبقى أول عقدة في المكدس!"
      ],
      "code": {
        "label": "كود دالة push() بالقائمة المتصلة (سلايد 29)",
        "lang": "C++",
        "code": "// Push operation\nvoid push(T value) {\n    Node<T>* newNode = new Node<T>(value);\n    newNode->next = top;\n    top = newNode;\n    cout << value << \" pushed into stack.\" << endl;\n}",
        "note": "تحذير قاتل: لو عكست السطرين 30 و 31 وكتبت `top = newNode;` قبل `newNode->next = top;`، العقدة الجديدة هتشاور على نفسها (`Infinite Loop`) وهتضيع باقي المكدس كله (`Memory Leak`)!",
        "lines": [
          {
            "code": "void push(T value) {",
            "desc": "إضافة عنصر جديد عند مقدمة القائمة في O(1)"
          },
          {
            "code": "Node<T>* newNode = new Node<T>(value);",
            "desc": "احجز عقدة جديدة في الـ Heap وخزّن فيها value"
          },
          {
            "code": "newNode->next = top;",
            "desc": "خلّي العقدة الجديدة تشاور على القمة القديمة"
          },
          {
            "code": "top = newNode;",
            "desc": "حرّك مؤشر top عشان يشاور على العقدة الجديدة"
          },
          {
            "code": "cout << value << \" pushed into stack.\" << endl;",
            "desc": "رسالة تأكيد بإضافة العنصر"
          }
        ],
        "output": "10 pushed into stack.\n20 pushed into stack.\n30 pushed into stack."
      },
      "easyGuide": {
        "title": "تتبع ربط المؤشرات في Linked List `push` (بالأرقام)",
        "analogy": "تخيّل سلسلة متسلّقين جبل ماسكين في بعض، وجه متسلّق جديد فوقهم: لازم الجديد يمسك في حبل المتسلّق اللي تحته الأول (`newNode->next = top`) قبل ما نعتبره هو القائد الجديد (`top = newNode`)!",
        "steps": [
          "المكدس فاضي (`top = nullptr`). نعمل `push(10)`: `newNode(10)->next = nullptr` ثم `top = [10]`.",
          "نعمل `push(20)`: `newNode(20)->next = [10]` ثم `top = [20]`. السلسلة الآن: `top -> [20] -> [10] -> nullptr`.",
          "نعمل `push(30)`: `newNode(30)->next = [20]` ثم `top = [30]`. السلسلة الآن: `top -> [30] -> [20] -> [10] -> nullptr`."
        ],
        "shortcut": "اربط الجديد بالقديم الأول (`newNode->next = top`) ثم انقل القمة (`top = newNode`)!"
      },
      "complexity": {
        "items": [
          {
            "op": "push(T value) — Linked List",
            "time": "O(1)",
            "space": "O(1)"
          }
        ],
        "note": "إنشاء عقدة واحدة وتعديل مؤشرين فقط بدون أي حلقة؛ زمن ثابت `O(1)`."
      },
      "depth": {
        "title": "ماذا لو عكسنا ترتيب السطرين 30 و 31؟",
        "paragraphs": [
          "لو كتبنا `top = newNode;` أولاً ثم `newNode->next = top;`، هتحصل كارثتان في نفس اللحظة: أولاً هنفقد عنوان السلسلة القديمة كلها في الذاكرة ويحصل `Memory Leak`.",
          "ثانياً `newNode->next` هيساوي `newNode` نفسها (دائرة مغلقة `Self-loop`)، فلو ناديت `display()` هيدخل البرنامج في `Infinite Loop` يطبع نفس القيمة للأبد!"
        ]
      },
      "notebook": {
        "title": "Linked List push() Steps:",
        "lines": [
          {
            "en": "1. Allocate newNode = new Node<T>(value).",
            "ar": "احجز عقدة جديدة بالقيمة value."
          },
          {
            "en": "2. Link newNode->next = top (MUST come before moving top).",
            "ar": "اربط العقدة الجديدة بالقمة القديمة أولاً."
          },
          {
            "en": "3. Update top = newNode (works even when stack is empty, O(1)).",
            "ar": "حرّك top للعقدة الجديدة (تعمل حتى لو المكدس فارغ في O(1))."
          }
        ]
      },
      "examSpot": {
        "tag": "Pointer Order Trap",
        "items": [
          {
            "en": "Order of statements in Linked List push(): newNode->next = top; MUST precede top = newNode;",
            "ar": "من أشهر أسئلة الامتحان في المؤشرات: لو عكس السطرين بيبقى فيه `Memory Leak` + `Self-loop`!"
          }
        ]
      },
      "quiz": {
        "question": "In a Linked List Stack push(value), what happens if you accidentally write top = newNode; BEFORE newNode->next = top;?",
        "options": [
          "The stack works normally in reverse order",
          "It causes a syntax error at compile time",
          "The old stack nodes are lost (memory leak) and newNode->next points to itself",
          "It automatically triggers Stack Underflow"
        ],
        "correct": 2,
        "explanation": "بمجرد تنفيذ `top = newNode;` بنخسر العنوان القديم للسلسلة (`Memory Leak`)، ولما ننفذ بعدها `newNode->next = top;` بتشاور العقدة الجديدة على نفسها!"
      }
    },
    {
      "num": 30,
      "title": "كود دالة الحذف pop() بالقائمة المتصلة وتحرير الذاكرة (Pop Implementation)",
      "enTitle": "Pop Implementation (Linked List C++)",
      "explanation": [
        "ده شرح سلايد 30: هنا كود `void pop()` في المكدس بالقائمة المتصلة. أولاً بنفحص `if (isEmpty())` عشان لو المكدس فاضي نطبع `\"Stack Underflow! Cannot pop.\"` ونمنع خطأ `Null Pointer Dereference` لو حاولنا نقرأ `top->data`.",
        "في فرع `else` بنعمل 4 خطوات مرتبة بدقة جراحية: نطبع `top->data`، ونحفظ عنوان العقدة العلوية في مؤشر مؤقت `Node<T>* temp = top;`، وبعدين نحرك `top` للعقدة اللي تحتها (`top = top->next;`)، وأخيراً نحرر الذاكرة بـ `delete temp;`!"
      ],
      "code": {
        "label": "كود دالة pop() بالقائمة المتصلة (سلايد 30)",
        "lang": "C++",
        "code": "// Pop operation\nvoid pop() {\n    if (isEmpty()) {\n        cout << \"Stack Underflow! Cannot pop.\" << endl;\n    }\n    else {\n        cout << top->data << \" popped from stack.\" << endl;\n        Node<T>* temp = top;\n        top = top->next;\n        delete temp;\n    }\n}",
        "note": "إياك تعمل `delete top;` قبل `top = top->next;`! وإلا هتكون مسحت العقدة قبل ما تقرأ `top->next` منها (`Dangling Pointer`).",
        "lines": [
          {
            "code": "void pop() {",
            "desc": "حذف القمة وتحرير ذاكرتها من الـ Heap في O(1)"
          },
          {
            "code": "if (isEmpty()) {",
            "desc": "لو top == nullptr ممنوع نعمل pop"
          },
          {
            "code": "cout << \"Stack Underflow! Cannot pop.\" << endl;",
            "desc": "رسالة خطأ تفريغ المكدس"
          },
          {
            "code": "cout << top->data << \" popped from stack.\" << endl;",
            "desc": "اطبع قيمة القمة قبل حذفها"
          },
          {
            "code": "Node<T>* temp = top;",
            "desc": "احفظ عنوان العقدة القديمة مؤقتاً عشان نحررها"
          },
          {
            "code": "top = top->next;",
            "desc": "انقل top للعقدة اللي تحتها"
          },
          {
            "code": "delete temp;",
            "desc": "حرّر العقدة القديمة من الـ Heap لمنع Memory Leak"
          }
        ],
        "output": "30 popped from stack."
      },
      "easyGuide": {
        "title": "الخطوات الثلاثية الآمنة لحذف عقدة القمة",
        "analogy": "عايز تفك أول عربة في القطر وترميها في الخردة من غير ما القطر يضيع منك:",
        "steps": [
          "امسك العربة الأولى بإيدك الشمال: `Node<T>* temp = top;`",
          "انقل لافتة \"مقدمة القطر\" للعربة التانية: `top = top->next;`",
          "ارمي العربة اللي في إيدك الشمال بأمان: `delete temp;`"
        ],
        "shortcut": "احفظ (`temp = top`) ← انقل (`top = top->next`) ← امسح (`delete temp`)!"
      },
      "complexity": {
        "items": [
          {
            "op": "pop() — Linked List",
            "time": "O(1)",
            "space": "O(1)"
          }
        ],
        "note": "إعادة توجيه مؤشر واحد وتحرير عقدة واحدة في زمن ثابت `O(1)`."
      },
      "depth": {
        "title": "ليه `delete temp;` مهم جداً في C++؟",
        "paragraphs": [
          "لغة `C++` مفيهاش `Garbage Collector` تلقائي زي `Java` أو `Python`؛ أي عقدة اتحجزت بـ `new` بتفضل محجوزة في الـ `Heap` للأبد لحد ما تحررها بـ `delete`.",
          "لو حذفنا السطر `delete temp;`، الكود هيشتغل ويطبع صح ظاهرياً، لكن كل `pop()` هتسيب عقدة يتيمة في الذاكرة (`Memory Leak`) وتستهلك الرام بالتدريج!"
        ]
      },
      "notebook": {
        "title": "Linked List pop() Steps:",
        "lines": [
          {
            "en": "Check if (isEmpty()) -> print Stack Underflow.",
            "ar": "افحص الفراغ أولاً لمنع Underflow والوصول لـ nullptr."
          },
          {
            "en": "Save Node<T>* temp = top, advance top = top->next, then delete temp.",
            "ar": "احفظ القمة في temp، انقل top للتالي، ثم احذف temp لتحرير الذاكرة."
          },
          {
            "en": "Time complexity: O(1) and prevents memory leaks.",
            "ar": "التعقيد الزمني O(1) ويمنع تسرب الذاكرة."
          }
        ]
      },
      "examSpot": {
        "tag": "Memory Management",
        "items": [
          {
            "en": "Why do we need temp = top before top = top->next and delete temp?",
            "ar": "سؤال كلاسيكي: لو حركت `top` بدون `temp` مش هتعرف تمسح العقدة القديمة (`Memory Leak`)، ولو عملت `delete top` قبل النقل هتقرأ من ذاكرة محررة (`Dangling Pointer`)."
          }
        ]
      },
      "quiz": {
        "question": "Why do we store top in a temporary pointer (Node<T>* temp = top;) before moving top = top->next; in Linked List pop()?",
        "options": [
          "To reverse the linked list",
          "So we can safely free (delete) the old top node after updating top, avoiding a memory leak",
          "Because C++ does not allow top = top->next directly",
          "To make pop() run in O(n) time"
        ],
        "correct": 1,
        "explanation": "لو نقلنا `top = top->next` من غير ما نحفظ العنوان القديم في `temp` مش هنقدر نعمل `delete` للعقدة المحذوفة وهيحصل `Memory Leak`."
      }
    },
    {
      "num": 31,
      "title": "كود دالة isEmpty() بالقائمة المتصلة (isEmpty Implementation)",
      "enTitle": "isEmpty() Implementation (Linked List C++)",
      "explanation": [
        "ده شرح سلايد 31: دالة `bool isEmpty()` في القائمة المتصلة بنفس البساطة والوضوح بتاع المصفوفة، بس بدل ما نفحص الفهرس `top == -1` بنفحص المؤشر `top == nullptr`.",
        "أول ما المكدس يتنشئ بيكون `top = nullptr`، ولما نعمل `pop` لآخر عقدة في المكدس (`top = top->next`)، ولأن `next` بتاع آخر عقدة هو `nullptr`، بيرجع `top` يساوي `nullptr` تلقائياً!"
      ],
      "code": {
        "label": "كود دالة isEmpty() بالقائمة المتصلة (سلايد 31)",
        "lang": "C++",
        "code": "// Check if stack is empty\nbool isEmpty() {\n    return (top == nullptr);\n}",
        "note": "تذكر: مفيش دالة `isFull()` في كلاس القائمة المتصلة لأننا بنحجز العقد ديناميكياً وقت التشغيل.",
        "lines": [
          {
            "code": "bool isEmpty() {",
            "desc": "فحص هل المكدس فاضي"
          },
          {
            "code": "return (top == nullptr);",
            "desc": "فاضي لما مؤشر القمة يكون nullptr"
          }
        ]
      },
      "complexity": {
        "items": [
          {
            "op": "isEmpty() — Linked List",
            "time": "O(1)",
            "space": "O(1)"
          }
        ],
        "note": "مقارنة مؤشر واحدة في زمن ثابت `O(1)`."
      },
      "notebook": {
        "title": "Linked List isEmpty():",
        "lines": [
          {
            "en": "bool isEmpty() returns (top == nullptr) in O(1) time.",
            "ar": "ترجع true إذا كان مؤشر القمة top يساوي nullptr في O(1)."
          },
          {
            "en": "No isFull() function is needed because size grows dynamically.",
            "ar": "لا توجد حاجة لدالة isFull لأن الحجم ينمو ديناميكياً."
          }
        ]
      },
      "examSpot": {
        "tag": "Compare Array vs LL",
        "items": [
          {
            "en": "Array Stack isEmpty: (top == -1) | Linked List Stack isEmpty: (top == nullptr).",
            "ar": "مقارنة سريعة مضمونة في الاختياري: `top == -1` للمصفوفة، و `top == nullptr` للقائمة المتصلة."
          }
        ]
      }
    },
    {
      "num": 32,
      "title": "كود دالة معاينة القمة peek() بالقائمة المتصلة (Peek Implementation)",
      "enTitle": "Peek Implementation (Linked List C++)",
      "explanation": [
        "ده شرح سلايد 32: هنا دالة `void peek()` للـ `Linked List Stack`. نفس المنطق بالظبط بتاع سلايد 21 مع تغيير واحد فقط: بدل `arr[top]` بنكتب `top->data`.",
        "بنتأكد الأول `if (isEmpty())` عشان لو `top == nullptr` نطبع `\"Stack is empty.\"` ومتحصلش كارثة قراءة `nullptr->data`! وإلا نطبع `\"Top element is: \" << top->data << endl;` من غير ما نعدّل `top` ولا نحذف العقدة."
      ],
      "code": {
        "label": "كود دالة peek() بالقائمة المتصلة (سلايد 32)",
        "lang": "C++",
        "code": "// Peek (top element)\nvoid peek() {\n    if (isEmpty()) {\n        cout << \"Stack is empty.\" << endl;\n    }\n    else {\n        cout << \"Top element is: \" << top->data << endl;\n    }\n}",
        "note": "لاحظ إن `top->data` هنا تشتغل مع أي نوع `T` (سواء `int` زي `20` أو `string` زي `\"Ethics\"`) بفضل القوالب!",
        "lines": [
          {
            "code": "void peek() {",
            "desc": "معاينة القمة بدون حذف العقدة"
          },
          {
            "code": "if (isEmpty()) {",
            "desc": "حماية تمنع عمل nullptr->data"
          },
          {
            "code": "cout << \"Stack is empty.\" << endl;",
            "desc": "رسالة لو المكدس فاضي"
          },
          {
            "code": "cout << \"Top element is: \" << top->data << endl;",
            "desc": "اطبع بيانات القمة مباشرة في O(1)"
          }
        ],
        "output": "Top element is: 20"
      },
      "complexity": {
        "items": [
          {
            "op": "peek() — Linked List",
            "time": "O(1)",
            "space": "O(1)"
          }
        ],
        "note": "قراءة مباشرة من العقدة التي يشير إليها `top` في `O(1)`."
      },
      "notebook": {
        "title": "Linked List peek():",
        "lines": [
          {
            "en": "Checks isEmpty() first to prevent dereferencing nullptr.",
            "ar": "تفحص الفراغ أولاً لمنع الوصول لمؤشر nullptr."
          },
          {
            "en": "Prints top->data in O(1) time without removing the node.",
            "ar": "تطبع top->data في O(1) بدون حذف العقدة."
          }
        ]
      }
    },
    {
      "num": 33,
      "title": "كود دالة عرض العناصر display() بالقائمة المتصلة (Display Implementation)",
      "enTitle": "Display Implementation (Linked List C++)",
      "explanation": [
        "ده شرح سلايد 33: دالة `void display()` بتطبع كل عناصر الـ `Linked List Stack` من القمة إلى القاع (`top to bottom`).",
        "بما إننا خزّنا القمة عند مقدمة القائمة (`top`) وكل عقدة بتشاور على اللي تحتها عبر `next`، فالمشي الطبيعي من `top` لحد `nullptr` بيطلع العناصر بالترتيب المطلوب بالظبط (من القمة للقاع)!",
        "وكالعادة بنستخدم مؤشر مؤقت `Node<T>* temp = top;` يلف جوه حلقة `while (temp != nullptr)` ويطبع `temp->data` ويتحرك `temp = temp->next;`، عشان نسيب مؤشر `top` الأصلي ثابت في مكانه."
      ],
      "code": {
        "label": "كود دالة display() بالقائمة المتصلة (سلايد 33)",
        "lang": "C++",
        "code": "// Display all elements\nvoid display() {\n    if (isEmpty()) {\n        cout << \"Stack is empty.\" << endl;\n    }\n    else {\n        cout << \"Stack elements (top to bottom): \";\n        Node<T>* temp = top;\n        while (temp != nullptr) {\n            cout << temp->data << \" \";\n            temp = temp->next;\n        }\n        cout << endl;\n    }\n}",
        "note": "لاحظ أرقام الأسطر في Visual Studio: `display()` انتهت عند سطر 78، و `main()` في سلايد 34 بدأت عند سطر 88 — في السطور 79–86 كان موجود الـ `Destructor ~Stack()` اللي هنكتشف أثره في سلايد 35!",
        "lines": [
          {
            "code": "void display() {",
            "desc": "عرض كل عناصر المكدس من القمة للقاع"
          },
          {
            "code": "if (isEmpty()) {",
            "desc": "تأكد الأول إن المكدس مش فاضي"
          },
          {
            "code": "cout << \"Stack is empty.\" << endl;",
            "desc": "رسالة الفراغ"
          },
          {
            "code": "cout << \"Stack elements (top to bottom): \";",
            "desc": "عنوان العرض"
          },
          {
            "code": "Node<T>* temp = top;",
            "desc": "مؤشر مؤقت يلف عشان نسيب top ثابت مكانه"
          },
          {
            "code": "while (temp != nullptr) {",
            "desc": "استمر لحد ما نوصل لنهاية القائمة"
          },
          {
            "code": "cout << temp->data << \" \";",
            "desc": "اطبع قيمة العقدة الحالية"
          },
          {
            "code": "temp = temp->next;",
            "desc": "انتقل للعقدة التي أسفلها"
          },
          {
            "code": "cout << endl;",
            "desc": "سطر جديد في النهاية"
          }
        ]
      },
      "complexity": {
        "items": [
          {
            "op": "display() — Linked List",
            "time": "O(n)",
            "space": "O(1)"
          }
        ],
        "note": "يمر المؤشر `temp` على جميع العقد الـ `n` مرة واحدة بزمن `O(n)` وبمساحة إضافية ثابتة `O(1)` لمؤشر واحد."
      },
      "notebook": {
        "title": "Linked List display():",
        "lines": [
          {
            "en": "Traverses from temp = top while (temp != nullptr), moving temp = temp->next.",
            "ar": "يتحرك مؤشر مؤقت من top حتى nullptr عبر temp = temp->next."
          },
          {
            "en": "Naturally prints top to bottom in O(n) time without altering top.",
            "ar": "تطبع تلقائياً من القمة للقاع في O(n) بدون تعديل top."
          }
        ]
      }
    },
    {
      "num": 34,
      "title": "استخدام Stack<int> و Stack<string> في main() (Usage main())",
      "enTitle": "Usage — main() Testing Templates with int & string",
      "explanation": [
        "ده شرح سلايد 34: هنا بتظهر قوة الـ `C++ Templates` بأوضح صورة ممكنة! بنفس الكلاس الواحد `Stack<T>` عملنا مكدسين من نوعين مختلفين تماماً في نفس دالة `main()`.",
        "الأول `Stack<int> s1;` للأرقام الصحيحة: أضفنا `10`، `20`، `30`، وعرضناهم (`30 20 10`)، ثم حذفنا `30` بـ `pop()`، وعملنا `peek()` فالقمة الجديدة هي `20`.",
        "والتاني `Stack<string> s2;` للنصوص: أضفنا `\"AI\"`، `\"Ethics\"`، `\"Data\"`، وعرضناهم (`Data Ethics AI`)، ثم حذفنا `\"Data\"` بـ `pop()`، وعملنا `peek()` فالقمة الجديدة هي `\"Ethics\"`!"
      ],
      "code": {
        "label": "دالة main() لتجربة Stack<int> و Stack<string> (سلايد 34)",
        "lang": "C++",
        "code": "int main() {\n    cout << \"Stack of Integers:\\n\";\n    Stack<int> s1;\n    s1.push(10);\n    s1.push(20);\n    s1.push(30);\n    s1.display();\n    s1.pop();\n    s1.peek();\n\n    cout << \"\\nStack of Strings:\\n\";\n    Stack<string> s2;\n    s2.push(\"AI\");\n    s2.push(\"Ethics\");\n    s2.push(\"Data\");\n    s2.display();\n    s2.pop();\n    s2.peek();\n\n    return 0;\n}",
        "note": "خد بالك إن `Stack<string>` بيحتاج `#include <string>` (في Visual Studio بتيجي أحياناً ضمنياً مع `<iostream>` لكن الأفضل كتابتها صراحةً).",
        "lines": [
          {
            "code": "cout << \"Stack of Integers:\\n\";",
            "desc": "عنوان اختبار مكدس الأعداد الصحيحة"
          },
          {
            "code": "Stack<int> s1;",
            "desc": "إنشاء مكدس أعداد صحيحة باستخدام القالب"
          },
          {
            "code": "s1.push(10);",
            "desc": "أضف 10 في s1"
          },
          {
            "code": "s1.push(20);",
            "desc": "أضف 20 فوق 10"
          },
          {
            "code": "s1.push(30);",
            "desc": "أضف 30 على القمة"
          },
          {
            "code": "s1.display();",
            "desc": "يعرض: 30 20 10"
          },
          {
            "code": "s1.pop();",
            "desc": "يحذف 30 وتبقى القمة 20"
          },
          {
            "code": "s1.peek();",
            "desc": "يعرض القمة: 20"
          },
          {
            "code": "cout << \"\\nStack of Strings:\\n\";",
            "desc": "عنوان اختبار مكدس النصوص"
          },
          {
            "code": "Stack<string> s2;",
            "desc": "إنشاء مكدس نصوص من نفس الكلاس Stack<T>"
          },
          {
            "code": "s2.push(\"AI\");",
            "desc": "أضف \"AI\" في s2"
          },
          {
            "code": "s2.push(\"Ethics\");",
            "desc": "أضف \"Ethics\" فوقها"
          },
          {
            "code": "s2.push(\"Data\");",
            "desc": "أضف \"Data\" على القمة"
          },
          {
            "code": "s2.display();",
            "desc": "يعرض: Data Ethics AI"
          },
          {
            "code": "s2.pop();",
            "desc": "يحذف \"Data\" وتبقى القمة \"Ethics\""
          },
          {
            "code": "s2.peek();",
            "desc": "يعرض القمة: Ethics"
          },
          {
            "code": "return 0;",
            "desc": "عند الخروج: ~Stack() يدمّر s2 ثم s1 تلقائياً (LIFO)"
          }
        ],
        "output": "Stack of Integers:\n10 pushed into stack.\n20 pushed into stack.\n30 pushed into stack.\nStack elements (top to bottom): 30 20 10\n30 popped from stack.\nTop element is: 20\n\nStack of Strings:\nAI pushed into stack.\nEthics pushed into stack.\nData pushed into stack.\nStack elements (top to bottom): Data Ethics AI\nData popped from stack.\nTop element is: Ethics\nEthics popped from stack.\nAI popped from stack.\n20 popped from stack.\n10 popped from stack."
      },
      "easyGuide": {
        "title": "تتبع سريع لحالة `s1` و `s2` قبل `return 0;`",
        "analogy": "عندك صندوقين منفصلين تماماً: صندوق للأرقام `s1` وصندوق للكلمات `s2`.",
        "steps": [
          "في `s1`: دخل `10` ← `20` ← `30`. طبعنا `30 20 10`. حذفنا `30`. `peek` طبع `20`. الباقي جوه `s1`: `[20 -> 10]`.",
          "في `s2`: دخل `\"AI\"` ← `\"Ethics\"` ← `\"Data\"`. طبعنا `Data Ethics AI`. حذفنا `\"Data\"`. `peek` طبع `Ethics`. الباقي جوه `s2`: `[Ethics -> AI]`.",
          "عند `return 0;`: استعد للمفاجأة الرهيبة في سلايد 35 لما الـ `Destructor` ينضّف الباقي في `s2` ثم `s1`!"
        ],
        "shortcut": "نفس كلاس `Stack<T>` اشتغل على `int` و `string` من غير ما نعيد كتابة سطر واحد!"
      },
      "notebook": {
        "title": "Template Stack main() Usage:",
        "lines": [
          {
            "en": "Stack<int> s1 pushes 10, 20, 30 -> pops 30 -> peek is 20.",
            "ar": "مكدس الأعداد s1 يدخل 10، 20، 30 ثم يحذف 30 فتبقى القمة 20."
          },
          {
            "en": "Stack<string> s2 pushes \"AI\", \"Ethics\", \"Data\" -> pops \"Data\" -> peek is \"Ethics\".",
            "ar": "مكدس النصوص s2 يدخل AI، Ethics، Data ثم يحذف Data فتبقى القمة Ethics."
          }
        ]
      }
    },
    {
      "num": 35,
      "title": "مخرجات تنفيذ Linked List Stack وسر آخر 4 سطور (Destructor LIFO)",
      "enTitle": "Usage — Console Output & Automatic Destructor Cleanup",
      "explanation": [
        "ده شرح سلايد 35: هنا شاشة الـ `Console` بعد تشغيل كود سلايد 34. أول جزء بيطبع نتائج `Stack of Integers` (`s1`)، وتاني جزء بيطبع نتائج `Stack of Strings` (`s2`) زي ما توقعنا بالظبط.",
        "لكن استنى لحظة وركّز بعينك الصقر على **آخر 4 سطور** في الشاشة! بعد `Top element is: Ethics`، لقينا 4 عمليات `pop` إضافية ظهرت لوحدها: `Ethics popped` ثم `AI popped` ثم `20 popped` ثم `10 popped`! إزاي دول اتطبعوا رغم إن `main()` مفيهاش `pop()` تاني؟",
        "السر العبقري: كلاس `Stack<T>` في المشروع فيه `Destructor` (`~Stack()`) مكتوب في السطور 79–86 فيه `while (!isEmpty()) { pop(); }` عشان ينضّف الذاكرة المحجوزة في الـ `Heap` قبل ما البرنامج يقفل! ولأن الـ `Call Stack` بتاع `C++` بيدمّر المتغيرات المحلية بترتيب `LIFO`، الكائن `s2` (اللي اتعرف آخر واحد) اتدمّر الأول ففضّى `Ethics` و `AI`، وبعده `s1` اتدمّر ففضّى `20` و `10`!"
      ],
      "code": {
        "label": "المخرجات الفعلية على شاشة التنفيذ (سلايد 35)",
        "lang": "Output",
        "code": "Stack of Integers:\n10 pushed into stack.\n20 pushed into stack.\n30 pushed into stack.\nStack elements (top to bottom): 30 20 10\n30 popped from stack.\nTop element is: 20\n\nStack of Strings:\nAI pushed into stack.\nEthics pushed into stack.\nData pushed into stack.\nStack elements (top to bottom): Data Ethics AI\nData popped from stack.\nTop element is: Ethics\nEthics popped from stack.\nAI popped from stack.\n20 popped from stack.\n10 popped from stack.",
        "note": "الـ `Destructor` الموجود في الكلاس (السطور 79–86) صورته هي: `~Stack() { while (!isEmpty()) pop(); }` — وهو اللي أنتج آخر 4 سطور تلقائياً!",
        "lines": [
          {
            "code": "Stack elements (top to bottom): 30 20 10",
            "desc": "مخرجات عرض s1 بترتيب LIFO"
          },
          {
            "code": "Top element is: 20",
            "desc": "القمة بعد حذف 30 من s1"
          },
          {
            "code": "Stack elements (top to bottom): Data Ethics AI",
            "desc": "مخرجات عرض s2 بترتيب LIFO"
          },
          {
            "code": "Top element is: Ethics",
            "desc": "القمة بعد حذف Data من s2"
          },
          {
            "code": "Ethics popped from stack.",
            "desc": "الهادم ~Stack() ينضّف s2 أولاً (LIFO destruction)"
          },
          {
            "code": "AI popped from stack.",
            "desc": "تفريغ آخر عقدة في s2"
          },
          {
            "code": "20 popped from stack.",
            "desc": "بعد s2، الهادم ~Stack() ينضّف s1"
          },
          {
            "code": "10 popped from stack.",
            "desc": "تفريغ آخر عقدة في s1 لمنع Memory Leak"
          }
        ]
      },
      "easyGuide": {
        "title": "ليه `s2` اتفضّى قبل `s1` في آخر 4 سطور؟",
        "analogy": "تخيّل نفسك لبست قميص (`s1`) وبعدين لبست فوقه جاكيت (`s2`). لما ترجع البيت وتقلع (`return 0;`)، لازم تقلع الجاكيت (`s2`) الأول وبعدين القميص (`s1`)!",
        "steps": [
          "ترتيب الإنشاء في `main()`: `s1` أولاً ← ثم `s2` ثانياً.",
          "عند `return 0;`، `C++` تنادي الـ `Destructor` بترتيب عكسي (`LIFO`): `~Stack()` لـ `s2` أولاً.",
          "`~Stack()` بتاع `s2` بيعمل `pop()` لحد ما يفضى: `Ethics` ثم `AI`.",
          "بعدها `~Stack()` بتاع `s1` بيعمل `pop()` لحد ما يفضى: `20` ثم `10`."
        ],
        "shortcut": "إنشاء `s1` ثم `s2` ← تدمير `s2` ثم `s1` (حتى C++ نفسه شغال `LIFO`!)."
      },
      "depth": {
        "title": "كود الـ Destructor ~Stack() وأهميته لمنع Memory Leak",
        "paragraphs": [
          "لما تبني `Stack` بـ `Linked List` وتستخدم `new`، لازم دايماً تضيف `Destructor` للكلاس: `~Stack() { while (!isEmpty()) { pop(); } }`.",
          "من غير الـ `Destructor` ده، لو الكائن `s1` خرج من نطاق الدالة ولسه جواه عقد محجوزة في الـ `Heap`، المؤشر `top` هيتدمر والعقد هتفضل عالقة في الذاكرة للأبد (`Memory Leak`)! فإضافة الـ `Destructor` هي علامة المبرمج المحترف في `C++`."
        ]
      },
      "notebook": {
        "title": "Linked List Stack Output & Destructor:",
        "lines": [
          {
            "en": "s1 displays 30 20 10, pops 30, peeks 20; s2 displays Data Ethics AI, pops Data, peeks Ethics.",
            "ar": "مخرجات s1 و s2 تطابق قاعدة LIFO لنوعي int و string."
          },
          {
            "en": "Destructor ~Stack() automatically pops remaining nodes on exit to prevent memory leaks.",
            "ar": "الهادم ~Stack() يحذف العقد المتبقية تلقائياً عند الخروج لمنع تسرب الذاكرة."
          },
          {
            "en": "Destruction order is LIFO: s2 is destroyed (Ethics, AI) before s1 (20, 10).",
            "ar": "ترتيب التدمير نفسه LIFO: يُدمّر s2 قبل s1."
          }
        ]
      },
      "examSpot": {
        "tag": "Bonus Insight / Practical",
        "items": [
          {
            "en": "Always write a Destructor (~Stack) in Linked List Stack to free all remaining nodes with delete.",
            "ar": "نقطة تميّزك في العملي والامتحان: كتابة `~Stack() { while (!isEmpty()) pop(); }` تمنع الـ `Memory Leak` وتفسر آخر 4 سطور في سلايد 35."
          }
        ]
      },
      "quiz": {
        "question": "In Slide 35, why are \"Ethics\" and \"AI\" popped BEFORE \"20\" and \"10\" at the very end of the program output?",
        "options": [
          "Because strings are always deleted before integers in C++",
          "Because s2 was created after s1, so its destructor ~Stack() runs first (LIFO destruction order)",
          "Because s1 had a Stack Overflow error",
          "Because display() automatically pops elements"
        ],
        "correct": 1,
        "explanation": "في `C++` يتم استدعاء الـ `Destructor` للكائنات المحلية بالترتيب العكسي لإنشائها (`LIFO`)؛ وبما أن `s2` أُنشئ بعد `s1`، يُستدعى `~Stack()` لـ `s2` أولاً (فيحذف `Ethics` و `AI`) ثم لـ `s1` (فيحذف `20` و `10`)."
      }
    },
    {
      "num": 36,
      "title": "ختام المحاضرة وملخص المقارنة الشامل (Thanks & Final Recap)",
      "enTitle": "Thanks — Lecture 4 Summary & Array vs. Linked List Comparison",
      "explanation": [
        "ده شرح سلايد 36: دي سلايد الختام (`THANKS`) وبنستغلها عشان نربط كل خيوط المحاضرة الرابعة في كبسولة مراجعة واحدة سريعة تضمنلك الدرجة النهائية في أي سؤال عن الـ `Stacks`.",
        "اتعلمنا في المحاضرة إن الـ `Stack` هيكل خطي (`Linear`) و `ADT` بيتبع قاعدة `LIFO`، كل عملياته الأساسية (`push`, `pop`, `peek`, `isEmpty`, `isFull`) بتحصل عند طرف واحد هو `top` بزمن ثابت `O(1)`، بينما `display()` بتاخد `O(n)`.",
        "وبنيناه كامل بـ `C++` بطريقتين: المصفوفة الثابتة (`top = -1`، فيها `isFull()` وخطر `Overflow`)، والقائمة المتصلة الديناميكية مع الـ `Templates` (`top = nullptr` عند المقدمة، بدون `isFull()`، مع `delete` و `Destructor` لمنع `Memory Leak`)."
      ],
      "points": [
        {
          "term": "Array Stack vs. Linked List Stack — Key Comparison",
          "desc": [
            "الحجم: المصفوفة ثابتة (`Fixed: MAX`) معرضة لـ `Overflow`، أما القائمة المتصلة ديناميكية (`Dynamic`) بلا حد ثابت.",
            "شرط الفراغ: في المصفوفة `top == -1`، وفي القائمة المتصلة `top == nullptr`.",
            "الذاكرة: المصفوفة متجاورة بدون مؤشرات إضافية (`Cache-friendly`)، والقائمة تستهلك مساحة إضافية لمؤشر `next` وتحتاج `delete`."
          ]
        },
        {
          "term": "Classic Real-World & Exam Applications of Stacks",
          "desc": [
            "إدارة استدعاء الدوال والاستدعاء الذاتي (`Function Call Stack & Recursion`).",
            "ميزة التراجع (`Undo / Redo`) وتاريخ المتصفح (`Back Button`).",
            "فحص توازن الأقواس (`Balanced Parentheses`)، عكس السلاسل (`String Reversal`)، وتحويل وتقييم التعبيرات الحسابية (`Infix to Postfix` / `Postfix Evaluation`)."
          ]
        }
      ],
      "complexity": {
        "items": [
          {
            "op": "push / pop / peek / isEmpty / isFull (Array & LL)",
            "time": "O(1)",
            "space": "O(1)"
          },
          {
            "op": "display() (Array & LL)",
            "time": "O(n)",
            "space": "O(1)"
          },
          {
            "op": "إجمالي مساحة المكدس في الذاكرة",
            "time": "—",
            "space": "Array: O(MAX) | LL: O(n)"
          }
        ],
        "note": "الطريقتان متطابقتان تماماً في التعقيد الزمني (`O(1)` للعمليات الأساسية و `O(n)` للعرض)، والفرق الأساسي بينهما في مرونة الحجم وإدارة الذاكرة."
      },
      "depth": {
        "title": "كيف تعمل تطبيقات الأقواس و Postfix باستخدام Stack؟ (لربط المفاهيم)",
        "paragraphs": [
          "في فحص توازن الأقواس (`Balanced Parentheses`) زي `([{}])`: كل قوس فتح بنعمله `push`، وكل قوس إغلاق بنقارنه مع `peek()`؛ لو مطابق نعمل `pop`، ولو خلصنا والمكدس `isEmpty()` تبقى الأقواس متوازنة!",
          "وفي تقييم `Postfix` زي `5 3 + 2 *`: كل رقم بنعمله `push`، ولما نقابل عملية زي `+` أو `*` بنعمل `pop` لآخر رقمين، نحسب النتيجة، ونعملها `push` تاني — وفي النهاية الناتج الوحيد الباقي على القمة هو `16`!"
        ]
      },
      "notebook": {
        "title": "Lecture 4 Final Cheat Sheet (Stacks):",
        "lines": [
          {
            "en": "Stack = Linear ADT following LIFO; single access point (top).",
            "ar": "المكدس = هيكل خطي ADT يتبع LIFO بنقطة وصول واحدة (top)."
          },
          {
            "en": "Array Stack: top = -1 (empty), top == MAX - 1 (full), arr[++top] push, arr[top--] pop.",
            "ar": "مكدس المصفوفة: الفراغ -1، الامتلاء MAX-1، الإضافة ++top، الحذف top--."
          },
          {
            "en": "Linked List Stack: top = head (front), empty when top == nullptr, dynamic with Templates & Destructor.",
            "ar": "مكدس القائمة: القمة عند المقدمة، الفراغ nullptr، ديناميكي مع Templates و Destructor."
          },
          {
            "en": "All core operations (push, pop, peek, isEmpty, isFull) are O(1); display() is O(n).",
            "ar": "كل العمليات الأساسية O(1) ودالة العرض O(n)."
          }
        ]
      }
    }
  ]
};
})(typeof window !== 'undefined' ? window : globalThis);
