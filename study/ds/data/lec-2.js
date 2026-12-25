/* Data Structures (CS213 / CS200) — Lecture 2: Linked Lists (Complete 40-Slide Data) */
(function (root) {
  'use strict';

  root.DS_SLIDE_LESSONS = root.DS_SLIDE_LESSONS || {};
  root.DS_SLIDE_LESSONS['2'] = {
  "id": "2",
  "courseId": "data-structure",
  "badgeCode": "CS213 · LEC 02",
  "kicker": "DATA STRUCTURES · LECTURE 02",
  "title": "المحاضرة 2: القوائم المتصلة (Linked Lists)",
  "subtitle": "شرح تفاعلي مبني من الصفر لـ 40 سلايد: الفكرة بالعامية، ليه اتعملت، صورة الرام، كل كلمة في السلايد، الكود سطر بسطر مع Trace و Output، ملخص الكشكول، وتريكات الامتحان.",
  "sourceFile": "DS_Lec02_Linked_Lists.pdf",
  "pdfPath": "materials/ds/DS_Lec02_Linked_Lists.pdf",
  "slideBasePath": "materials/slides/ds-lec2",
  "sections": [
    {
      "id": "intro",
      "title": "1. المقدمة ومكونات القائمة",
      "from": 1,
      "to": 6
    },
    {
      "id": "types",
      "title": "2. الأنواع (SLL · DLL · CLL)",
      "from": 7,
      "to": 11
    },
    {
      "id": "sll-impl",
      "title": "3. بناء SLL في C++",
      "from": 12,
      "to": 15
    },
    {
      "id": "sll-insert",
      "title": "4. الإدراج (Insertion)",
      "from": 16,
      "to": 24
    },
    {
      "id": "sll-delete",
      "title": "5. الحذف (Deletion)",
      "from": 25,
      "to": 31
    },
    {
      "id": "sll-traverse-search",
      "title": "6. المرور والبحث",
      "from": 32,
      "to": 36
    },
    {
      "id": "tasks",
      "title": "7. تاسكات المحاضرة",
      "from": 37,
      "to": 40
    }
  ],
  "slides": [
    {
      "num": 1,
      "title": "غلاف المحاضرة الثانية: القوائم المتصلة (Linked Lists)",
      "enTitle": "Data Structures CS 200 — Lecture 2: Linked Lists",
      "explanation": [
        "المحاضرة التانية بتدخلنا في واحد من أهم هياكل البيانات الأساسية في علوم الحاسب: **القوائم المتصلة (`Linked Lists`)**.",
        "في المحاضرة الأولى اشتغلنا بالـ `Array` وشوفنا ميزتها في الوصول السريع بالـ index (`O(1)`)، لكن فيها عيبين جوهريين: حجمها ثابت في الذاكرة (`Fixed Size`)، والإضافة أو الحذف في البداية أو الوسط بيجبرك تعمل Shifting لكل العناصر اللي بعدها. الـ `Linked List` بتحل المشكلتين دول باستخدام **المؤشرات (`Pointers`)**."
      ],
      "points": [
        {
          "term": "Data Structures CS 200",
          "desc": "كود المادة في سلايدات الدكتور (وفي البورتال CS213، نفس المحتوى بالكامل)."
        },
        {
          "term": "LECTURE 2: Linked Lists",
          "desc": "موضوع المحاضرة: بناء القوائم المتصلة وأنواعها وعملياتها الأساسية بـ C++."
        },
        {
          "term": "Dr. Ahmed abd-elmotelb",
          "desc": "أستاذ المادة ومُعدّ السلايدات."
        }
      ],
      "notebook": {
        "title": "Lecture 2 — Linked Lists (Overview)",
        "lines": [
          {
            "en": "Topic: Linked Lists (Dynamic, pointer-based linear data structure).",
            "ar": "الموضوع: القوائم المتصلة — هيكل خطي ديناميكي يعتمد على المؤشرات."
          },
          {
            "en": "Core Problem Solved: Fixed size & costly shifting in static Arrays.",
            "ar": "المشكلة الأساسية التي تحلها: ثبات الحجم وتكلفة الإزاحة في المصفوفات."
          }
        ]
      }
    },
    {
      "num": 2,
      "title": "أجندة المحاضرة (Agenda)",
      "enTitle": "AGENDA — Lecture 2 Roadmap",
      "explanation": [
        "السلايد دي بتلخص خريطة المحاضرة بالكامل في 5 محاور مترتبة منطقيًا: من التعريف والفكرة، للأنواع، للبناء بـ `C++`، للعمليات الأساسية بالكود، وأخيرًا التاسكات العملية."
      ],
      "notebook": {
        "title": "Lecture 2 Agenda",
        "lines": [
          {
            "en": "Lecture 2 Sections:",
            "ar": "محاور المحاضرة الثانية:",
            "isGroup": true
          },
          {
            "en": "1. Introduction (Node & Head)",
            "ar": "مقدمة وتعريف الـ Node والـ Head."
          },
          {
            "en": "2. Types: SLL, DLL, CLL",
            "ar": "أنواع القوائم المتصلة التلاتة."
          },
          {
            "en": "3. SLL Implementation in C++",
            "ar": "بناء القائمة الأحادية بلغة C++."
          },
          {
            "en": "4. Operations: Insert, Delete, Traverse, Search",
            "ar": "العمليات الأساسية بالكود."
          },
          {
            "en": "5. Lecture Tasks",
            "ar": "تطبيقات وتمارين المحاضرة.",
            "endGroup": true
          }
        ]
      }
    },
    {
      "num": 3,
      "title": "أهداف التعلم (Learning Objectives)",
      "enTitle": "Learning Objectives",
      "explanation": [
        "قبل ما نبدأ، دي النتيجتين العمليتين اللي المفروض تطلع بيهم من المحاضرة: تعرف تبني `Node` و `Linked List` في `C++`، وتعرف ترسم وتنفذ عمليات الإضافة والحذف والمرور بنفسك."
      ],
      "notebook": {
        "title": "Learning Objectives",
        "lines": [
          {
            "en": "By the end of Lecture 2:",
            "ar": "بنهاية المحاضرة تكون قادر على:",
            "isGroup": true
          },
          {
            "en": "1. Define Node & Linked List in C++.",
            "ar": "تعريف الـ Node و الـ Linked List في C++."
          },
          {
            "en": "2. Visualize & implement Insert, Delete, Traverse.",
            "ar": "رسم وتنفيذ الإضافة والحذف والمرور.",
            "endGroup": true
          }
        ]
      }
    },
    {
      "num": 4,
      "title": "مقدمة: ما هي القائمة المتصلة؟ (What is a Linked List?)",
      "enTitle": "2.1 Introduction: What is a Linked List?",
      "explanation": [
        "القائمة المتصلة (`Linked List`) هي هيكل بيانات **خطي (`Linear`)**، يعني العناصر مرتبة ورا بعضها منطقيًا في تسلسل واحد — زي الـ `Array` من حيث الترتيب المنطقي.",
        "الفرق الجوهري في الـ **RAM**: في الـ `Array` العناصر لازم تتحجز **جنب بعض** في الذاكرة (`Contiguous`). أما في الـ `Linked List`، كل عنصر (`Node`) بيتحجز في أي مكان فاضي في الـ **Heap** (`new Node`) ومربوط باللي بعده عن طريق **Pointer** شايل عنوانه."
      ],
      "easyGuide": {
        "title": "ليه عملنا الـ Linked List طالما عندنا Array؟",
        "text": "في الـ `Array` لو عايز تضيف عنصر في الأول أو تحجز مكان إضافي بعد ما المصفوفة تتملي، بتضطر تنقل عناصر كتير أو تحجز مصفوفة جديدة أكبر وتنسخ كل حاجة. في الـ `Linked List`، بتحجز `Node` جديدة في أي مكان فاضي وتعدّل `pointer` واحد أو اتنين في زمن `O(1)` من غير أي Shifting."
      },
      "depth": {
        "title": "صورة الرام: Array vs Linked List",
        "items": [
          "**الـ Array:** محجوزة كبلوك واحد متصل (مثلاً `0x100, 0x104, 0x108`) -> الوصول بالـ index زمنه `O(1)` باستخدام المعادلة `Base + i * size`.",
          "**الـ Linked List:** كل `Node` في عنوان عشوائي في الـ Heap (مثلاً `0x520 -> 0x1A0 -> 0x8F4`) -> مفيش index، لو عايز توصل للعنصر رقم `i` لازم تمشي من `head` خطوة بخطوة (`O(n)`).",
          "**التكلفة في الميموري:** الـ `Linked List` بتحتاج ميموري إضافية لكل عنصر لتخزين المؤشر (`next pointer` — عادة 4 أو 8 بايت)."
        ]
      },
      "points": [
        {
          "term": "Linear data structure",
          "desc": "كل عنصر ليه عنصر واحد قبله وواحد بعده (باستثناء الأول والأخير)."
        },
        {
          "term": "Not stored in contiguous memory",
          "desc": "الـ Nodes متفرقة في الذاكرة ومش شرط تكون ورا بعض في العناوين."
        },
        {
          "term": "Linked using Pointers",
          "desc": "الرابط الوحيد اللي بيجمع العناصر هو عنوان الـ Node اللي بعده."
        }
      ],
      "notebook": {
        "title": "2.1 What is a Linked List?",
        "lines": [
          {
            "en": "Definition: Linear DS where Nodes are NOT contiguous in memory.",
            "ar": "التعريف: هيكل بيانات خطي، عُقده غير متجاورة في الذاكرة."
          },
          {
            "en": "Connection: Linked together using Pointers.",
            "ar": "الربط: العناصر مربوطة ببعض باستخدام المؤشرات."
          },
          {
            "en": "Trade-off vs Array:",
            "ar": "المقارنة السريعة مع الـ Array:",
            "isGroup": true
          },
          {
            "en": "1. Dynamic size (no fixed capacity).",
            "ar": "حجم ديناميكي بيتوسع وقت التشغيل."
          },
          {
            "en": "2. Fast Insert/Delete at head: O(1).",
            "ar": "إضافة وحذف سريعة في البداية."
          },
          {
            "en": "3. No random access (Search/Access: O(n)).",
            "ar": "مفيش وصول مباشر بالـ index.",
            "endGroup": true
          }
        ]
      },
      "examSpot": "سؤال MCQ كلاسيكي: الفرق الأساسي بين الـ Array والـ Linked List في التخزين إن الـ Array `contiguous` بينما الـ Linked List `non-contiguous` ومرتبطة بـ `pointers`.",
      "quiz": {
        "question": "أي جملة بتوصف تخزين الـ Linked List في الذاكرة بشكل صحيح؟",
        "options": [
          "العناصر لازم تكون جنب بعض في الرام (Contiguous)",
          "العناصر متفرقة في الذاكرة ومرتبطة ببعض عن طريق Pointers",
          "بنوصل لأي عنصر مباشرة بالـ index في زمن O(1)",
          "حجمها ثابت ولازم يتحدد وقت الـ Compile"
        ],
        "answer": 1,
        "explanation": "الـ Linked List بتحجز كل Node ديناميكيًا في الـ Heap وممكن تكون في أي عنوان متاح، وبيربطها ببعض مؤشر `next`."
      }
    },
    {
      "num": 5,
      "title": "المكونات الأساسية (Core Components: Node & Head)",
      "enTitle": "Core Components: Node & Head",
      "explanation": [
        "أي قائمة متصلة في الدنيا — مهما كبرت — مبنية من حاجتين أساسيتين فقط: **الـ `Node`** و**الـ `Head`**."
      ],
      "easyGuide": {
        "title": "إيه خطورة إننا نضيّع مؤشر الـ head؟",
        "text": "الـ `head` هو الخيط الوحيد اللي ماسك أول عنصر في القائمة. لو غيّرت قيمة `head` بالخطأ من غير ما تحفظ عنوانها في مؤشر تاني (زي `temp`)، كل الـ Nodes اللي كانت مربوطة بيها بتضيع من برنامجك ومبتعرفش توصلها تاني (Memory Leak)."
      },
      "points": [
        {
          "term": "Node",
          "desc": "الوحدة الأساسية للقائمة، بتتكون من جزئين: **`data`** (القيمة اللي بنخزنها) و **`next`** (مؤشر لعنوان الـ Node اللي بعدها)."
        },
        {
          "term": "Head",
          "desc": "مؤشر (`Node* head`) بيشاور على **أول `Node`** في القائمة وبيحدد بدايتها. لو القائمة فاضية بيكون `head = NULL`."
        }
      ],
      "notebook": {
        "title": "Core Components of Linked List",
        "lines": [
          {
            "en": "Main Components:",
            "ar": "المكونات الأساسية للقائمة المتصلة:",
            "isGroup": true
          },
          {
            "en": "1. Node = Data + Next Pointer",
            "ar": "العقدة: تحتوي على البيانات + مؤشر للعقدة التالية."
          },
          {
            "en": "2. Head = Pointer to the first Node",
            "ar": "مؤشر يشير لأول عقدة (يساوي NULL لو فاضية).",
            "endGroup": true
          }
        ]
      }
    },
    {
      "num": 6,
      "title": "مخطط بصري للقائمة المتصلة (Linked List Diagram)",
      "enTitle": "Visual Structure of a Linked List",
      "explanation": [
        "السلايد دي عبارة عن رسمة توضيحية بتوريك شكل الـ `Linked List` فعليًا: مؤشر الـ `head` بيشاور على أول `Node`، وكل `Node` مقسومة لجزئين (`Data | Next`)، وسهم `Next` بيشاور على الـ `Node` اللي بعدها، لحد ما نوصل لآخر `Node` واللي الـ `Next` بتاعها بيساوي **`NULL`**."
      ],
      "depth": {
        "title": "أهم 3 حاجات تركز عليها في أي رسمة Linked List",
        "items": [
          "**البداية (`head`):** ده pointer خارجي بيشاور على أول `Node` ومش شايل data بنفسه.",
          "**كل سهم (`->`):** عبارة عن عنوان ميموري (`Address`) للـ `Node` اللي بعدها.",
          "**النهاية (`NULL`):** لازم آخر `Node` تشاور على `NULL` (أو `nullptr` في C++ الحديث) عشان أي `while` loop تعرف فين تقف ومتدخلش في infinite loop أو crash."
        ]
      },
      "points": [
        {
          "term": "head",
          "desc": "نقطة الدخول الوحيدة للقائمة."
        },
        {
          "term": "Data | Next",
          "desc": "شكل الـ Node الواحدة في الرسمة."
        },
        {
          "term": "NULL",
          "desc": "علامة نهاية القائمة (مفيش Node بعد دي)."
        }
      ],
      "notebook": {
        "title": "Linked List Chain Pattern",
        "lines": [
          {
            "en": "head -> [Data | Next] -> [Data | Next] -> [Data | NULL]",
            "ar": "الشكل العام: البداية head، وكل Node بتشاور على اللي بعدها، وآخر واحدة NULL."
          },
          {
            "en": "Empty List Condition: head == NULL",
            "ar": "شرط إن القائمة فاضية: الـ head يساوي NULL."
          }
        ]
      }
    },
    {
      "num": 7,
      "title": "القسم 2.2: أنواع القوائم المتصلة (Linked Lists Types)",
      "enTitle": "2.2 LINKED LISTS",
      "explanation": [
        "هنا بنبدأ القسم التاني من المحاضرة، وهنشوف فيه الـ 3 أنواع الرئيسية للـ `Linked List` والفرق بين كل نوع في عدد المؤشرات واتجاه الحركة."
      ],
      "notebook": {
        "title": "2.2 Types of Linked Lists",
        "lines": [
          {
            "en": "Linked List Types:",
            "ar": "أنواع القوائم المتصلة:",
            "isGroup": true
          },
          {
            "en": "1. Singly Linked List (SLL) — 1 pointer (next)",
            "ar": "أحادية: حركة للأمام فقط."
          },
          {
            "en": "2. Doubly Linked List (DLL) — 2 pointers (prev, next)",
            "ar": "ثنائية: حركة للأمام وللخلف."
          },
          {
            "en": "3. Circular Linked List (CLL) — last points to first",
            "ar": "دائرية: آخر عقدة بتشاور على الأولى.",
            "endGroup": true
          }
        ]
      }
    },
    {
      "num": 8,
      "title": "القائمة الأحادية (Singly Linked List — SLL)",
      "enTitle": "2.2.1 Singly Linked List",
      "explanation": [
        "الـ `Singly Linked List` هي أبسط نوع وأكتر نوع هنشتغل عليه بالكود النهارده. كل `Node` فيها حاجتين بس: `data` و **`next`** (مؤشر للـ `Node` اللي بعدها فقط).",
        "بسبب إن مفيش مؤشر للخلف (`prev`)، المرور (`Traversal`) بيكون **في اتجاه واحد فقط (`one-directional`)** من الـ `head` لحد `NULL`."
      ],
      "points": [
        {
          "term": "Data + next reference",
          "desc": "كل عقدة شايلة قيمتها ومؤشر واحد بس يشاور على اللي بعدها."
        },
        {
          "term": "One-directional traversal",
          "desc": "تقدر تمشي لقدام بس؛ لو عدّيت Node وعايز ترجعلها لازم تبدأ تاني من `head`."
        },
        {
          "term": "Adding / removing",
          "desc": "الإضافة والحذف بتتعمل عن طريق تعديل مؤشر `next` بتاع الـ Node السابقة للـ position المطلوب."
        }
      ],
      "notebook": {
        "title": "2.2.1 Singly Linked List (SLL)",
        "lines": [
          {
            "en": "Node: [data | next]",
            "ar": "العقدة تحتوي على بيانات ومؤشر واحد للتالي."
          },
          {
            "en": "Traversal: One-directional (head -> tail -> NULL).",
            "ar": "المرور في اتجاه واحد فقط من البداية للنهاية."
          },
          {
            "en": "Pros: Less memory per node & simpler implementation.",
            "ar": "الميزة: استهلاك ذاكرة أقل وكود أبسط."
          }
        ]
      }
    },
    {
      "num": 9,
      "title": "مثال عملي على القائمة الأحادية (Example: Browser History)",
      "enTitle": "Example of Singly Linked List — Web Browser Navigation History",
      "explanation": [
        "السلايد بتطرح تاريخ تصفح المتصفح (`Web Browser Navigation History`) كمثال من الواقع على القائمة المتصلة، حيث الصفحات مرتبطة ورا بعضها في تسلسل زمني."
      ],
      "easyGuide": {
        "title": "ملاحظة هندسية مهمة (على الهامش)",
        "text": "في المحاضرة الدكتور كاتبها كمثال على الـ `Singly Linked List` فلو جتلك في الامتحان اختارها عادي زي ما هي في السلايد. لكن عمليًا في البراوزر الحقيقي (زي Chrome) زرار الـ Back والـ Forward بيحتاجوا حركة في الاتجاهين، فبيتعمل بـ **Doubly Linked List** أو اتنين Stacks."
      },
      "notebook": {
        "title": "Example — Browser Navigation History",
        "lines": [
          {
            "en": "Slide Example: Web Browser Navigation History.",
            "ar": "مثال السلايد: سجل التنقل في متصفح الويب."
          },
          {
            "en": "Engineering Note: Real Back/Forward typically uses DLL or 2 Stacks.",
            "ar": "ملاحظة عملية: الرجوع والتقدم الحقيقي بيحتاج DLL أو 2 Stacks."
          }
        ]
      },
      "examSpot": "احفظ مثال السلايد (`Web Browser Navigation History`) لو جالك سؤال نصي من المحاضرة، وافهم الفرق العملي بين SLL (اتجاه واحد) و DLL (اتجاهين Back/Forward)."
    },
    {
      "num": 10,
      "title": "القائمة الثنائية (Doubly Linked List — DLL)",
      "enTitle": "2.2.2 Doubly Linked List",
      "explanation": [
        "الـ `Doubly Linked List` بتعالج قيد الحركة الواحدة في الـ `SLL` عن طريق إضافة **مؤشر تاني** جوه كل `Node`.",
        "يعني كل `Node` بقى فيها 3 حاجات: **`prev`** (يشاور على اللي قبلها)، **`data`** (القيمة)، و**`next`** (يشاور على اللي بعدها)."
      ],
      "depth": {
        "title": "التكلفة vs الفائدة في DLL",
        "items": [
          "**الميزة:** تقدر تمشي **forward و backward** بسهولة، وحذف `Node` معينة بيكون أسرع لو معاك مؤشر عليها مباشرة من غير ما تدور على اللي قبلها.",
          "**التكلفة:** ذاكرة إضافية لكل `Node` (علشان مؤشر `prev`)، وتعديل **مؤشرين** بدل واحد في كل عملية إضافة أو حذف (كود أطول سنة وأكثر عرضة للـ pointer bugs)."
        ]
      },
      "points": [
        {
          "term": "Two references: next & previous",
          "desc": "كل `Node` مربوطة باللي قبلها واللي بعدها في نفس الوقت."
        },
        {
          "term": "Forward & Backward traversal",
          "desc": "تقدر تبدأ من `head` وتمشي لقدام، أو من `tail` وتمشي لورا."
        }
      ],
      "notebook": {
        "title": "2.2.2 Doubly Linked List (DLL)",
        "lines": [
          {
            "en": "Node: [prev | data | next]",
            "ar": "العقدة: مؤشر للسابق + بيانات + مؤشر للتالي."
          },
          {
            "en": "Traversal: Bidirectional (Forward & Backward).",
            "ar": "المرور في الاتجاهين (للأمام وللخلف)."
          },
          {
            "en": "Trade-off: Extra memory (prev) + more pointer updates.",
            "ar": "المقابل: ذاكرة إضافية وتحديث مؤشرين عند التعديل."
          }
        ]
      },
      "quiz": {
        "question": "ما الذي يميّز الـ Doubly Linked List عن الـ Singly Linked List؟",
        "options": [
          "العناصر متجاورة في الذاكرة",
          "كل Node فيها مؤشرين: next و previous للحركة في الاتجاهين",
          "آخر Node بتشاور على أول Node",
          "بتستهلك ذاكرة أقل من الـ SLL"
        ],
        "answer": 1,
        "explanation": "وجود مؤشر `prev` مع `next` بيسمح بالحركة للأمام والخلف، لكن على حساب مساحة إضافية لمؤشر تاني."
      }
    },
    {
      "num": 11,
      "title": "القائمة الدائرية (Circular Linked List — CLL)",
      "enTitle": "2.2.3 Circular Linked List",
      "explanation": [
        "في الـ `Circular Linked List`، مفيش `NULL` في آخر القائمة! آخر `Node` بتلف وترجع تشاور بـ `next` بتاعها على **أول `Node` (`head`)**، فبتعمل حلقة مقفولة."
      ],
      "easyGuide": {
        "title": "فين بنستخدم الـ CLL في الواقع؟",
        "text": "في أنظمة التشغيل (`OS Round-Robin CPU Scheduling`) لما البروسيسور يدي كل عملية `time slice` وبمجرد ما يخلص آخر عملية يرجع للأولى تلقائيًا، أو في الـ `Multiplayer turn-based games` لتدوير الأدوار على اللاعبين."
      },
      "points": [
        {
          "term": "Last node points back to first",
          "desc": "بدل `last->next = NULL`، بيكون `last->next = head`."
        },
        {
          "term": "Endless cycle traversal",
          "desc": "تقدر تلف على العناصر في دايرة لا نهائية، وعشان كده شرط التوقف في اللوب لازم يكون `temp != head` مش `temp != NULL`!"
        }
      ],
      "notebook": {
        "title": "2.2.3 Circular Linked List (CLL)",
        "lines": [
          {
            "en": "Structure: Last node's next points back to head.",
            "ar": "الشكل: مؤشر آخر عقدة يرجع يشاور على البداية (head)."
          },
          {
            "en": "No NULL terminator at the end.",
            "ar": "لا توجد قيمة NULL في النهاية."
          },
          {
            "en": "Use Case: Round-Robin scheduling, cyclic playlists.",
            "ar": "الاستخدام: جدولة المهام Round-Robin وقوائم التشغيل المتكررة."
          }
        ]
      },
      "examSpot": "غلطة امتحان مشهورة: في الـ Circular Linked List لو كتبت `while (temp != NULL)` اللوب هتدخل في **Infinite Loop** لأن مفيش `NULL` أصلاً! بتستخدم `do { ... } while (temp != head);`."
    },
    {
      "num": 12,
      "title": "القسم 2.3: بناء القائمة الأحادية في C++ (SLL)",
      "enTitle": "2.3 SINGLE LINKED LIST (SLL)",
      "explanation": [
        "من أول هنا هننزل على الكود الحقيقي! في القسم ده هنبني الـ `Singly Linked List` بـ `C++` من الصفر: أول حاجة تعريف الـ `Node`، وتاني حاجة تعريف كلاس الـ `LinkedList`."
      ],
      "notebook": {
        "title": "2.3 Single Linked List (SLL) in C++",
        "lines": [
          {
            "en": "Step 1: Define struct Node (data + Node* next).",
            "ar": "الخطوة 1: تعريف الـ Node (بيانات + مؤشر next)."
          },
          {
            "en": "Step 2: Define class LinkedList (holds Node* head).",
            "ar": "الخطوة 2: تعريف كلاس القائمة (يحفظ مؤشر head)."
          }
        ]
      }
    },
    {
      "num": 13,
      "title": "تفاصيل القائمة الأحادية (Singly Linked List Recap)",
      "enTitle": "Single Linked List — Structure",
      "explanation": [
        "تأكيد سريع قبل كتابة الكود: الـ `Single Linked List` هيكل خطي، كل عنصر فيه مربوط باللي بعده بـ pointer، وكل `Node` فيها جزئين فقط: `Data` و `Next`."
      ],
      "notebook": {
        "title": "SLL Node Anatomy",
        "lines": [
          {
            "en": "Each Node contains 2 parts:",
            "ar": "كل Node تحتوي على جزئين:",
            "isGroup": true
          },
          {
            "en": "1. Data: the stored value.",
            "ar": "البيانات: القيمة المخزنة."
          },
          {
            "en": "2. Next: pointer to next Node (Node*).",
            "ar": "المؤشر: عنوان العقدة التالية.",
            "endGroup": true
          }
        ]
      }
    },
    {
      "num": 14,
      "title": "تمثيل وبناء الـ Node في C++ (Node Implementation)",
      "enTitle": "How is the node implemented and represented?",
      "explanation": [
        "السلايد دي بتوريك إزاي بنكتب الـ `Node` فعليًا في `C++`. بنستخدم **`struct`** (أو `class`) جواه متغير للبيانات `int data;` ومؤشر من **نفس نوع الـ struct** اسمه `Node* next;`.",
        "الحركة دي في البرمجة اسمها **Self-Referential Struct** — يعني الهيكل جواه مؤشر بيشاور على كائن تاني من نفس نوعه."
      ],
      "code": [
        {
          "label": "تعريف الـ Node في C++ (Self-Referential Struct)",
          "lang": "C++",
          "code": "struct Node {\n    int data;\n    Node* next;\n};",
          "lines": [
            {
              "code": "struct Node {",
              "desc": "بنعرّف نوع بيانات جديد مجمّع اسمه `Node` يمثل العقدة الواحدة في القائمة."
            },
            {
              "code": "    int data;",
              "desc": "الجزء الأول في العقدة: متغير من نوع `int` لتخزين القيمة."
            },
            {
              "code": "    Node* next;",
              "desc": "الجزء الثاني: مؤشر (`pointer`) من نفس نوع `Node` لتخزين عنوان العقدة التالية في الذاكرة."
            },
            {
              "code": "};",
              "desc": "قفل تعريف الـ `struct` (لا تنس الفاصلة المنقوطة `;` في نهاية الـ struct في C++!)."
            }
          ]
        }
      ],
      "notebook": {
        "title": "Node Implementation in C++",
        "lines": [
          {
            "en": "Define Node (self-referential struct):",
            "ar": "تعريف العقدة الواحدة في C++ (تحتوي بيانات + مؤشر لنفس النوع):",
            "isGroup": true
          },
          {
            "en": "1. struct Node {",
            "ar": "بداية تعريف هيكل العقدة."
          },
          {
            "en": "2. int data;",
            "ar": "الجزء الأول: لتخزين القيمة."
          },
          {
            "en": "3. Node* next;",
            "ar": "الجزء الثاني: مؤشر يشاور على العقدة التالية."
          },
          {
            "en": "4. };",
            "ar": "نهاية التعريف مع الفاصلة المنقوطة.",
            "endGroup": true
          }
        ]
      },
      "examSpot": "ليه بنكتب `Node* next;` مش `Node next;`؟ لأن `Node next;` هتسبب Infinite Size Recursion والكمبايلر هيرفضها! المؤشر (`Node*`) حجمه ثابت (4 أو 8 بايت)."
    },
    {
      "num": 15,
      "title": "بناء كلاس القائمة المتصلة (LinkedList Class Implementation)",
      "enTitle": "How to implement the linked list",
      "explanation": [
        "بعد ما عرّفنا الـ `Node`، بنبني كلاس اسمه **`LinkedList`** يدير القائمة كلها. أهم حاجة جواه هي مؤشر `Node* head;` اللي بيشاور على بداية القائمة.",
        "وأول ما نعمل `object` جديد من الكلاس، الـ **Constructor** بيحط **`head = NULL;`** عشان نضمن إن القائمة بتبدأ فاضية ومفيهاش Garbage Address."
      ],
      "code": [
        {
          "label": "بناء كلاس Singly Linked List في C++",
          "lang": "C++",
          "code": "class LinkedList {\nprivate:\n    Node* head;\n\npublic:\n    LinkedList() {\n        head = NULL;\n    }\n};",
          "lines": [
            {
              "code": "class LinkedList {",
              "desc": "بنعرّف كلاس لإدارة جميع عمليات القائمة المتصلة في مكان واحد."
            },
            {
              "code": "private:",
              "desc": "تحديد البيانات الداخلية المحمية التي لا يُسمح بتعديلها مباشرة من خارج الكلاس."
            },
            {
              "code": "    Node* head;",
              "desc": "المؤشر الرئيسي الذي يحمل عنوان أول Node في القائمة."
            },
            {
              "code": "public:",
              "desc": "بداية الدوال والـ Constructor المتاحة للاستخدام من `main()`."
            },
            {
              "code": "    LinkedList() {",
              "desc": "الـ Constructor الذي يتنفذ تلقائيًا عند إنشاء كائن من `LinkedList`."
            },
            {
              "code": "        head = NULL;",
              "desc": "تهيئة القائمة بحيث تكون فارغة (لا تشير لأي Node بعد)."
            },
            {
              "code": "    }",
              "desc": "قفل الـ Constructor."
            },
            {
              "code": "};",
              "desc": "قفل تعريف الكلاس مع الفاصلة المنقوطة `;`."
            }
          ]
        }
      ],
      "notebook": {
        "title": "LinkedList Class Implementation",
        "lines": [
          {
            "en": "LinkedList Class Setup:",
            "ar": "بناء كلاس القائمة المتصلة وبداية مؤشر head:",
            "isGroup": true
          },
          {
            "en": "1. private: Node* head;",
            "ar": "مؤشر البداية خاص بالكلاس لحمايته."
          },
          {
            "en": "2. public: LinkedList() {",
            "ar": "الـ Constructor يتنفذ تلقائيًا عند إنشاء القائمة."
          },
          {
            "en": "3. head = NULL;",
            "ar": "تبدأ القائمة فاضية بدون Garbage Address."
          },
          {
            "en": "4. }",
            "ar": "نهاية الـ Constructor.",
            "endGroup": true
          }
        ]
      }
    },
    {
      "num": 16,
      "title": "القسم 2.4: عمليات القائمة الأحادية (SLL Operations)",
      "enTitle": "2.4 SLL operations",
      "explanation": [
        "ده قلب المحاضرة والجزء اللي بيجي عليه معظم أسئلة العملي والفاينل: الـ 4 عمليات الأساسية على الـ `Singly Linked List`."
      ],
      "notebook": {
        "title": "2.4 Main SLL Operations",
        "lines": [
          {
            "en": "SLL Core Operations:",
            "ar": "العمليات الأساسية على SLL:",
            "isGroup": true
          },
          {
            "en": "1. Insertion (Beginning, End, Position)",
            "ar": "الإضافة في البداية أو النهاية أو موضع معين."
          },
          {
            "en": "2. Deletion (Beginning, End, Position)",
            "ar": "الحذف من البداية أو النهاية أو موضع معين."
          },
          {
            "en": "3. Traversal (Display all nodes)",
            "ar": "المرور وطباعة جميع العقد."
          },
          {
            "en": "4. Search (Find node by value)",
            "ar": "البحث عن قيمة محددة.",
            "endGroup": true
          }
        ]
      }
    },
    {
      "num": 17,
      "title": "طبيعة القائمة الأحادية (One-Way List / Chain)",
      "enTitle": "2.4 SLL operations — One-way chain",
      "explanation": [
        "ليه بنسمي الـ `Singly Linked List` **قائمة باتجاه واحد (`one-way list / chain`)**؟ لأنك دايمًا بتبدأ من `head` وتتحرك لقدام بس ناحية النهاية.",
        "المعنى العملي للكلام ده في الكود: أي عملية محتاجة تعرف العنصر **اللي قبل** الـ `Node` المطلوبة، لازم تلف من `head` لحد ما توقف قبله بخطوة."
      ],
      "notebook": {
        "title": "Why SLL is a One-Way Chain",
        "lines": [
          {
            "en": "SLL behaves like a one-way chain (head -> ... -> NULL).",
            "ar": "الـ SLL تعمل كسلسلة باتجاه واحد من البداية للنهاية."
          },
          {
            "en": "Never move head itself during traversal — always use a temp pointer!",
            "ar": "لا تحرّك head نفسه أثناء المرور — استخدم دايمًا مؤشر مؤقت temp."
          }
        ]
      }
    },
    {
      "num": 18,
      "title": "القسم 2.4.1: الإدراج في القائمة (Insertion)",
      "enTitle": "2.4.1 Insertion",
      "explanation": [
        "عندنا 3 أماكن نقدر نضيف فيهم `Node` جديدة جوه الـ `Singly Linked List`: في الأول، في الآخر، أو في النص (`position` معين). وهنشوف خطوات وكود كل واحدة بالترتيب."
      ],
      "notebook": {
        "title": "2.4.1 Insertion Cases & Complexity",
        "lines": [
          {
            "en": "Insertion Cases (without tail pointer):",
            "ar": "حالات الإضافة وتعقيدها الزمني:",
            "isGroup": true
          },
          {
            "en": "1. Beginning: O(1)",
            "ar": "في البداية — ثابتة ومباشرة."
          },
          {
            "en": "2. End: O(n)",
            "ar": "في النهاية — مرور حتى آخر Node."
          },
          {
            "en": "3. Specific Position: O(n)",
            "ar": "في موضع معين — مرور لما قبل الموضع.",
            "endGroup": true
          }
        ]
      }
    },
    {
      "num": 19,
      "title": "خطوات الإضافة في البداية (Insert at the Beginning — Steps)",
      "enTitle": "2.4.1.1 Insertion (1. Insert at the beginning)",
      "explanation": [
        "الإضافة في بداية القائمة هي أسهل وأسرع عملية في الـ `Linked List` (`O(1)`). بتتعمل في **3 خطوات** لازم يتنفذوا **بالترتيب**:"
      ],
      "easyGuide": {
        "title": "ليه الخطوة 2 قبل الخطوة 3؟",
        "text": "لو نفذت `head = newNode;` الأول قبل ما تخلي `newNode->next = head;`، كده ضيّعت عنوان القائمة القديمة للأبد ومؤشر `newNode->next` هيشاور على نفسه (Infinite loop)!"
      },
      "points": [
        {
          "term": "1. Create a new node",
          "desc": "حجز `Node` جديدة في الـ Heap باستخدام `new Node` وتخزين القيمة في `data`."
        },
        {
          "term": "2. Point its next to current head",
          "desc": "نربط العقدة الجديدة بأول القائمة الحالية: `newNode->next = head;`."
        },
        {
          "term": "3. Update head to this new node",
          "desc": "نخلي `head` يشاور على العقدة الجديدة: `head = newNode;`."
        }
      ],
      "notebook": {
        "title": "Insert at Beginning — Steps",
        "lines": [
          {
            "en": "Steps (O(1)):",
            "ar": "خطوات الإضافة في البداية:",
            "isGroup": true
          },
          {
            "en": "1. Create a new node.",
            "ar": "إنشاء Node جديدة وتخزين القيمة."
          },
          {
            "en": "2. newNode->next = head;",
            "ar": "ربطها بأول القائمة الحالية."
          },
          {
            "en": "3. head = newNode;",
            "ar": "تحديث الـ head ليصبح العقدة الجديدة.",
            "endGroup": true
          }
        ]
      },
      "examSpot": "ترتيب السطرين `newNode->next = head;` ثم `head = newNode;` سؤال امتحان شهير — عكس الترتيب بيدمّر القائمة!"
    },
    {
      "num": 20,
      "title": "كود الإضافة في البداية (Insert at Beginning — C++ Code)",
      "enTitle": "2.4.1.1 Insertion (1. Insert at the beginning) cont..",
      "explanation": [
        "ده تطبيق الـ 3 خطوات بالكود جوه كلاس `LinkedList`. لاحظ إن الكود ده شغال صح حتى لو القائمة فاضية (`head == NULL`)، لأن ساعتها `newNode->next` هياخد `NULL` وبعدين `head` يشاور على `newNode`."
      ],
      "code": [
        {
          "label": "دالة الإضافة في البداية — insertAtBeginning",
          "lang": "C++",
          "code": "void insertAtBeginning(int value) {\n    Node* newNode = new Node();\n    newNode->data = value;\n    newNode->next = head;\n    head = newNode;\n}",
          "lines": [
            {
              "code": "void insertAtBeginning(int value) {",
              "desc": "تعريف الدالة اللي بتستقبل القيمة `value` المراد إضافتها في أول القائمة."
            },
            {
              "code": "    Node* newNode = new Node();",
              "desc": "حجز `Node` جديدة ديناميكيًا في الـ Heap وحفظ عنوانها في المؤشر `newNode`."
            },
            {
              "code": "    newNode->data = value;",
              "desc": "تخزين القيمة `value` جوه حقل `data` بتاع العقدة الجديدة."
            },
            {
              "code": "    newNode->next = head;",
              "desc": "ربط مؤشر `next` بتاع العقدة الجديدة ليشاور على أول عقدة حالية (أو `NULL` لو فاضية)."
            },
            {
              "code": "    head = newNode;",
              "desc": "تحديث مؤشر البداية `head` ليشاور على العقدة الجديدة، فتصبح هي الأولى."
            },
            {
              "code": "}",
              "desc": "نهاية الدالة."
            }
          ],
          "trace": {
            "title": "تتبع التنفيذ: قائمة فيها [20 -> 30 -> NULL] وهننادي insertAtBeginning(10)",
            "cols": [
              "Step",
              "Statement",
              "newNode",
              "head points to",
              "List State"
            ],
            "rows": [
              [
                "0",
                "Before call",
                "-",
                "20",
                "20 -> 30 -> NULL"
              ],
              [
                "1",
                "Node* newNode = new Node();",
                "[? | ?]",
                "20",
                "20 -> 30 -> NULL"
              ],
              [
                "2",
                "newNode->data = 10;",
                "[10 | ?]",
                "20",
                "20 -> 30 -> NULL"
              ],
              [
                "3",
                "newNode->next = head;",
                "[10 | ->20]",
                "20",
                "newNode -> 20 -> 30 -> NULL"
              ],
              [
                "4",
                "head = newNode;",
                "[10 | ->20]",
                "10",
                "10 -> 20 -> 30 -> NULL"
              ]
            ]
          }
        }
      ],
      "notebook": {
        "title": "Insert at Beginning — Code Steps",
        "lines": [
          {
            "en": "Insert at Beginning (O(1)):",
            "ar": "الإضافة في بداية القائمة (خطوة بخطوة):",
            "isGroup": true
          },
          {
            "en": "1. Node* newNode = new Node();",
            "ar": "حجز عقدة جديدة في الـ Heap."
          },
          {
            "en": "2. newNode->data = value;",
            "ar": "وضع القيمة جوه العقدة الجديدة."
          },
          {
            "en": "3. newNode->next = head;",
            "ar": "ربط الجديدة بأول عقدة حالية (أو NULL لو فاضية)."
          },
          {
            "en": "4. head = newNode;",
            "ar": "تحديث head ليشاور على العقدة الجديدة.",
            "endGroup": true
          },
          {
            "en": "Note: Works cleanly even if list is empty (head == NULL).",
            "ar": "يعمل بنفس الكود لو القائمة فاضية تمامًا."
          }
        ]
      },
      "quiz": {
        "question": "ما هو التعقيد الزمني (Time Complexity) لعملية Insert at Beginning في Singly Linked List؟",
        "options": [
          "O(1)",
          "O(log n)",
          "O(n)",
          "O(n²)"
        ],
        "answer": 0,
        "explanation": "مفيش أي loop أو مرور على العناصر — فقط بنعدّل مؤشرين مباشرة في زمن ثابت `O(1)`."
      }
    },
    {
      "num": 21,
      "title": "خطوات الإضافة في النهاية (Insert at the End — Steps)",
      "enTitle": "2.4.1.2 Insertion (2. Insert at the end)",
      "explanation": [
        "علشان تضيف `Node` جديدة في آخر القائمة (ومعكش مؤشر `tail`)، لازم تمشي بمؤشر مؤقت `temp` من أول `head` لحد ما توصل لـ **آخر عقدة** (اللي الـ `next` بتاعها بيساوي `NULL`).",
        "بعد ما توصل لآخر عقدة، بتربطها بالـ `newNode` وتضمن إن `newNode->next = NULL;`."
      ],
      "points": [
        {
          "term": "Traverse to the last node",
          "desc": "الشرط الصحيح للوقوف عند آخر عقدة هو `while (temp->next != NULL)` — **مش** `while (temp != NULL)`!"
        },
        {
          "term": "Point its next to the new node",
          "desc": "تحديث مؤشر آخر عقدة: `temp->next = newNode;`."
        },
        {
          "term": "newNode->next = NULL",
          "desc": "عشان العقدة الجديدة هي اللي بقت آخر القائمة."
        }
      ],
      "notebook": {
        "title": "Insert at End — Steps",
        "lines": [
          {
            "en": "Steps (O(n) without tail pointer):",
            "ar": "خطوات الإضافة في النهاية:",
            "isGroup": true
          },
          {
            "en": "1. Create newNode with next = NULL.",
            "ar": "إنشاء العقدة الجديدة و next = NULL."
          },
          {
            "en": "2. If head == NULL -> head = newNode.",
            "ar": "حالة القائمة الفاضية: تصبح هي الـ head."
          },
          {
            "en": "3. Traverse while (temp->next != NULL).",
            "ar": "التحرك حتى الوصول لآخر عقدة."
          },
          {
            "en": "4. temp->next = newNode;",
            "ar": "ربط آخر عقدة بالعقدة الجديدة.",
            "endGroup": true
          }
        ]
      },
      "examSpot": "غلطة امتحان كلاسيكية: لو كتبت `while (temp != NULL)` اللوب هتخرج و `temp` بـ `NULL`، ولما تعمل بعدها `temp->next = newNode;` البرنامج هيضرب **Segmentation Fault / Crash**!"
    },
    {
      "num": 22,
      "title": "كود الإضافة في النهاية (Insert at End — C++ Code)",
      "enTitle": "2.4.1.2 Insertion (2. Insert at the end) cont..",
      "explanation": [
        "ده الكود الكامل لدالة `insertAtEnd(int value)` شاملة حالة القائمة الفاضية (`if (head == NULL)`) وحالة وجود عناصر بالفعل."
      ],
      "code": [
        {
          "label": "دالة الإضافة في النهاية — insertAtEnd",
          "lang": "C++",
          "code": "void insertAtEnd(int value) {\n    Node* newNode = new Node();\n    newNode->data = value;\n    newNode->next = NULL;\n\n    if (head == NULL) {\n        head = newNode;\n        return;\n    }\n\n    Node* temp = head;\n    while (temp->next != NULL) {\n        temp = temp->next;\n    }\n    temp->next = newNode;\n}",
          "lines": [
            {
              "code": "void insertAtEnd(int value) {",
              "desc": "تعريف الدالة اللي بتستقبل القيمة المطلوب إضافتها في آخر القائمة."
            },
            {
              "code": "    Node* newNode = new Node();",
              "desc": "حجز `Node` جديدة ديناميكيًا في الـ Heap."
            },
            {
              "code": "    newNode->data = value;",
              "desc": "تخزين القيمة داخل العقدة الجديدة."
            },
            {
              "code": "    newNode->next = NULL;",
              "desc": "تحديد إن العقدة الجديدة ملهاش عقدة بعدها لأنها هتكون الأخيرة."
            },
            {
              "code": "    if (head == NULL) {",
              "desc": "فحص حالة استثنائية مهمة: هل القائمة فاضية أصلاً؟"
            },
            {
              "code": "        head = newNode;",
              "desc": "لو فاضية، تبقى العقدة الجديدة هي أول وآخر عقدة (`head`)."
            },
            {
              "code": "        return;",
              "desc": "نخرج من الدالة فورًا ومندخلش على الـ `while`."
            },
            {
              "code": "    }",
              "desc": "قفل جملة `if`."
            },
            {
              "code": "    Node* temp = head;",
              "desc": "نعمل مؤشر مؤقت `temp` يبدأ من `head` عشان نتحرك بيه من غير ما نحرّك `head`."
            },
            {
              "code": "    while (temp->next != NULL) {",
              "desc": "طول ما العقدة الحالية مش هي الأخيرة، كمّل مشي لقدام."
            },
            {
              "code": "        temp = temp->next;",
              "desc": "نقل المؤشر `temp` للعقدة اللي بعدها خطوة واحدة."
            },
            {
              "code": "    }",
              "desc": "عند الخروج من اللوب، `temp` بيشاور بالظبط على آخر عقدة."
            },
            {
              "code": "    temp->next = newNode;",
              "desc": "ربط آخر عقدة بالعقدة الجديدة وبكده انتهت الإضافة."
            },
            {
              "code": "}",
              "desc": "نهاية الدالة."
            }
          ],
          "trace": {
            "title": "تتبع التنفيذ: قائمة فيها [10 -> 20 -> NULL] وهننادي insertAtEnd(30)",
            "cols": [
              "Step",
              "Condition / Statement",
              "temp",
              "List State"
            ],
            "rows": [
              [
                "1",
                "newNode = [30 | NULL]",
                "-",
                "10 -> 20 -> NULL"
              ],
              [
                "2",
                "head == NULL ? False",
                "-",
                "10 -> 20 -> NULL"
              ],
              [
                "3",
                "Node* temp = head;",
                "10",
                "10 -> 20 -> NULL"
              ],
              [
                "4",
                "temp->next != NULL (20 != NULL) -> True",
                "10 -> 20",
                "10 -> 20 -> NULL"
              ],
              [
                "5",
                "temp->next != NULL (NULL != NULL) -> False",
                "20",
                "10 -> 20 -> NULL"
              ],
              [
                "6",
                "temp->next = newNode;",
                "20",
                "10 -> 20 -> 30 -> NULL"
              ]
            ]
          }
        }
      ],
      "notebook": {
        "title": "Insert at End — Code Steps",
        "lines": [
          {
            "en": "Insert at End (O(n) without tail):",
            "ar": "الإضافة في نهاية القائمة (خطوة بخطوة):",
            "isGroup": true
          },
          {
            "en": "1. Node* newNode = new Node();",
            "ar": "حجز عقدة جديدة في الـ Heap."
          },
          {
            "en": "2. newNode->data = value;",
            "ar": "وضع القيمة جوه العقدة الجديدة."
          },
          {
            "en": "3. newNode->next = NULL;",
            "ar": "لأنها هتكون آخر عقدة في القائمة."
          },
          {
            "en": "4. if (head == NULL) { head = newNode; return; }",
            "ar": "حالة القائمة الفاضية: تصبح هي البداية وتخرج."
          },
          {
            "en": "5. Node* temp = head;",
            "ar": "مؤشر مؤقت يبدأ من البداية لحماية head."
          },
          {
            "en": "6. while (temp->next != NULL) temp = temp->next;",
            "ar": "التحرك حتى الوقوف على آخر عقدة."
          },
          {
            "en": "7. temp->next = newNode;",
            "ar": "ربط آخر عقدة بالعقدة الجديدة.",
            "endGroup": true
          }
        ]
      }
    },
    {
      "num": 23,
      "title": "خطوات الإضافة في موضع محدد (Insert at a Position — Steps)",
      "enTitle": "2.4.1.3 Insertion (3. Insert at a position)",
      "explanation": [
        "لو عايز تدخل `Node` جديدة في النص عند موضع `pos` محدد (مثلاً `pos = 3`، مع اعتبار البداية `1-based`)، بتحتاج تقف عند العقدة **اللي قبل الموضع المطلوب** (`pos - 1`) عشان تغيّر مؤشر `next` بتاعها."
      ],
      "easyGuide": {
        "title": "القاعدة الذهبية لترتيب الأسهم في الإضافة بالوسط",
        "text": "دايمًا **اربط العقدة الجديدة بالباقي الأول** (`newNode->next = temp->next;`) وبعدين **اربط اللي قبلها بالجديدة** (`temp->next = newNode;`). لو عكست السطرين، الجزء التاني من القائمة هيضيع!"
      },
      "points": [
        {
          "term": "1. Create a new node",
          "desc": "حجز `newNode` وتخزين `value` فيها."
        },
        {
          "term": "2. Traverse to node before position",
          "desc": "التحرك بـ `temp` لحد `pos - 1` (لو `pos == 1` بنضيف في البداية مباشرة)."
        },
        {
          "term": "3. newNode->next = temp->next",
          "desc": "ربط الجديدة بالعقدة اللي كانت في المكان ده."
        },
        {
          "term": "4. temp->next = newNode",
          "desc": "تحويل مؤشر السابقة عشان يشاور على الجديدة."
        }
      ],
      "notebook": {
        "title": "Insert at Position — 4 Steps",
        "lines": [
          {
            "en": "Steps (O(n)):",
            "ar": "خطوات الإضافة في موضع محدد:",
            "isGroup": true
          },
          {
            "en": "1. Create newNode.",
            "ar": "إنشاء العقدة الجديدة."
          },
          {
            "en": "2. Traverse temp to (pos - 1).",
            "ar": "التحرك للعقدة قبل الموضع المطلوب."
          },
          {
            "en": "3. newNode->next = temp->next;",
            "ar": "ربط الجديدة بباقي القائمة (الأول!)."
          },
          {
            "en": "4. temp->next = newNode;",
            "ar": "ربط السابقة بالجديدة.",
            "endGroup": true
          }
        ]
      },
      "examSpot": "سؤال كلاسيكي في الميدتيرم والفاينل: ليه بنكتب `newNode->next = temp->next;` قبل `temp->next = newNode;`؟ عشان منضيعش عنوان باقي القائمة!"
    },
    {
      "num": 24,
      "title": "كود الإضافة في موضع محدد (Insert at Position — C++ Code)",
      "enTitle": "2.4.1.3 Insertion (3. Insert at a position) cont..",
      "explanation": [
        "ده تطبيق الكود الكامل لدالة `insertAtPosition(int value, int pos)` (بنستخدم `1-based indexing` حيث `pos = 1` يعني البداية)."
      ],
      "code": [
        {
          "label": "دالة الإضافة في موضع محدد — insertAtPosition",
          "lang": "C++",
          "code": "void insertAtPosition(int value, int pos) {\n    if (pos == 1) {\n        insertAtBeginning(value);\n        return;\n    }\n\n    Node* newNode = new Node();\n    newNode->data = value;\n\n    Node* temp = head;\n    for (int i = 1; i < pos - 1 && temp != NULL; i++) {\n        temp = temp->next;\n    }\n\n    if (temp == NULL) {\n        cout << \"Position out of range\" << endl;\n        delete newNode;\n        return;\n    }\n\n    newNode->next = temp->next;\n    temp->next = newNode;\n}",
          "lines": [
            {
              "code": "void insertAtPosition(int value, int pos) {",
              "desc": "تعريف الدالة اللي بتستقبل القيمة والموضع المطلوب `pos`."
            },
            {
              "code": "    if (pos == 1) {",
              "desc": "لو الموضع هو الأول (1)، نستخدم دالة الإضافة في البداية مباشرة."
            },
            {
              "code": "        insertAtBeginning(value);",
              "desc": "إضافة العقدة كأول عنصر وتحديث `head`."
            },
            {
              "code": "        return;",
              "desc": "نخرج من الدالة بعد التنفيذ."
            },
            {
              "code": "    }",
              "desc": "قفل جملة `if`."
            },
            {
              "code": "    Node* newNode = new Node();",
              "desc": "حجز `Node` جديدة في الـ Heap."
            },
            {
              "code": "    newNode->data = value;",
              "desc": "تخزين القيمة داخل العقدة الجديدة."
            },
            {
              "code": "    Node* temp = head;",
              "desc": "مؤشر مؤقت للتحرك من البداية."
            },
            {
              "code": "    for (int i = 1; i < pos - 1 && temp != NULL; i++) {",
              "desc": "لوب بتتحرك `pos - 2` خطوة للوقوف عند العقدة `pos - 1` مع حماية من `NULL`."
            },
            {
              "code": "        temp = temp->next;",
              "desc": "التقدم عقدة واحدة للأمام في كل لفة."
            },
            {
              "code": "    }",
              "desc": "نهاية اللوب — الآن `temp` عند العقدة السابقة للموضع المطلوب."
            },
            {
              "code": "    if (temp == NULL) {",
              "desc": "لو `temp` بـ `NULL` يبقى `pos` أكبر من طول القائمة + 1."
            },
            {
              "code": "        cout << \"Position out of range\" << endl;",
              "desc": "طباعة رسالة خطأ واضحة."
            },
            {
              "code": "        delete newNode;",
              "desc": "تحرير الـ `newNode` اللي حجزناها عشان ميحصلش Memory Leak."
            },
            {
              "code": "        return;",
              "desc": "الخروج من الدالة بأمان."
            },
            {
              "code": "    }",
              "desc": "قفل جملة `if`."
            },
            {
              "code": "    newNode->next = temp->next;",
              "desc": "أولاً: ربط العقدة الجديدة بالعقدة اللي كانت بعد `temp`."
            },
            {
              "code": "    temp->next = newNode;",
              "desc": "ثانيًا: ربط `temp` بالعقدة الجديدة لإتمام الإدخال."
            },
            {
              "code": "}",
              "desc": "نهاية الدالة."
            }
          ],
          "trace": {
            "title": "تتبع التنفيذ: قائمة [10 -> 20 -> 40 -> NULL] وهننادي insertAtPosition(30, 3)",
            "cols": [
              "Step",
              "Statement / i",
              "temp",
              "newNode->next",
              "List State"
            ],
            "rows": [
              [
                "1",
                "pos == 1 ? False; newNode = [30 | ?]",
                "10",
                "-",
                "10 -> 20 -> 40 -> NULL"
              ],
              [
                "2",
                "for: i = 1 < 2 -> True; temp = temp->next",
                "20",
                "-",
                "10 -> 20 -> 40 -> NULL"
              ],
              [
                "3",
                "for: i = 2 < 2 -> False (loop stops)",
                "20",
                "-",
                "10 -> 20 -> 40 -> NULL"
              ],
              [
                "4",
                "newNode->next = temp->next;",
                "20",
                "40",
                "10 -> 20 -> 40 (30 -> 40)"
              ],
              [
                "5",
                "temp->next = newNode;",
                "20",
                "40",
                "10 -> 20 -> 30 -> 40 -> NULL"
              ]
            ]
          }
        }
      ],
      "notebook": {
        "title": "Insert at Position — Code Steps",
        "lines": [
          {
            "en": "Insert at Position (O(n)):",
            "ar": "الإضافة في موضع محدد (خطوة بخطوة):",
            "isGroup": true
          },
          {
            "en": "1. if (pos == 1) { insertAtBeginning(value); return; }",
            "ar": "لو الموضع الأول نستخدم دالة البداية مباشرة."
          },
          {
            "en": "2. Node* newNode = new Node();",
            "ar": "حجز العقدة الجديدة."
          },
          {
            "en": "3. newNode->data = value;",
            "ar": "تخزين القيمة فيها."
          },
          {
            "en": "4. Node* temp = head;",
            "ar": "مؤشر مؤقت يبدأ من البداية."
          },
          {
            "en": "5. for (i = 1; i < pos - 1 && temp != NULL; i++) temp = temp->next;",
            "ar": "الوقوف عند العقدة قبل الموضع المطلوب."
          },
          {
            "en": "6. if (temp == NULL) { delete newNode; return; }",
            "ar": "حماية لو الموضع خارج حدود القائمة."
          },
          {
            "en": "7. newNode->next = temp->next;",
            "ar": "أولاً: اربط الجديدة بالجزء اللي بعدها."
          },
          {
            "en": "8. temp->next = newNode;",
            "ar": "ثانيًا: اربط السابقة بالعقدة الجديدة.",
            "endGroup": true
          }
        ]
      },
      "quiz": {
        "question": "لو عندك قائمة `10 -> 20 -> 40` وبتضيف `30` بعد `20` (اللي بيشاور عليها `temp`)، إيه اللي يحصل لو كتبت `temp->next = newNode;` قبل `newNode->next = temp->next;`؟",
        "options": [
          "الكود هيشتغل طبيعي",
          "العقدة 40 هتضيع و `newNode->next` هيشاور على `newNode` نفسه",
          "هتتمسح العقدة 10",
          "الكمبايلر هيطلع Syntax Error"
        ],
        "answer": 1,
        "explanation": "بمجرد تغيير `temp->next` ليشاور على `newNode`، بنفقد عنوان `40`، والسطر التاني بيخلي `newNode->next` يشاور على نفسه (cycle)."
      }
    },
    {
      "num": 25,
      "title": "القسم 2.4.2: الحذف من القائمة (Deletion)",
      "enTitle": "2.4.2 Deletion",
      "explanation": [
        "زي ما شفنا 3 حالات للإضافة، عندنا 3 حالات للحذف في الـ `Singly Linked List`: من البداية، من النهاية، أو من موضع محدد.",
        "وأهم مبدأ في أي عملية حذف في `C++`: بعد ما تفك ربط الـ `Node` من القائمة، لازم تعمل **`delete`** لتحرير مساحتها من الـ Heap وإلا هيحصل **Memory Leak**."
      ],
      "notebook": {
        "title": "2.4.2 Deletion Cases",
        "lines": [
          {
            "en": "Deletion Cases:",
            "ar": "حالات الحذف وتعقيدها الزمني:",
            "isGroup": true
          },
          {
            "en": "1. Beginning: O(1)",
            "ar": "حذف أول عقدة."
          },
          {
            "en": "2. End: O(n)",
            "ar": "حذف آخر عقدة (نحتاج ما قبل الأخيرة)."
          },
          {
            "en": "3. Specific Location: O(n)",
            "ar": "حذف عقدة بموضع محدد.",
            "endGroup": true
          },
          {
            "en": "Rule: Always free memory using delete!",
            "ar": "قاعدة: حرر الذاكرة دايمًا باستخدام delete."
          }
        ]
      }
    },
    {
      "num": 26,
      "title": "خطوات الحذف من البداية (Delete from the Beginning — Steps)",
      "enTitle": "2.4.2.1 Deletion (1. delete from the beginning)",
      "explanation": [
        "أسهل وأسرع عملية حذف (`O(1)`): بتحفظ عنوان أول `Node` في مؤشر مؤقت `temp`، تنقل `head` للعقدة اللي بعدها، وبعدين تحرر `temp` بـ **`delete`**."
      ],
      "points": [
        {
          "term": "Check empty list",
          "desc": "لو `head == NULL` مفيش حاجة تتمسح، نخرج فورًا."
        },
        {
          "term": "Save & Move head",
          "desc": "`Node* temp = head; head = head->next;`"
        },
        {
          "term": "Free memory",
          "desc": "`delete temp;` لتحرير المساحة من الـ Heap."
        }
      ],
      "notebook": {
        "title": "Delete from Beginning — Steps",
        "lines": [
          {
            "en": "Steps (O(1)):",
            "ar": "خطوات الحذف من البداية:",
            "isGroup": true
          },
          {
            "en": "1. If head == NULL, return.",
            "ar": "لو القائمة فاضية، اخرج."
          },
          {
            "en": "2. Node* temp = head;",
            "ar": "حفظ عنوان أول عقدة."
          },
          {
            "en": "3. head = head->next;",
            "ar": "تحريك head للعقدة التالية."
          },
          {
            "en": "4. delete temp;",
            "ar": "مسح العقدة القديمة من الذاكرة.",
            "endGroup": true
          }
        ]
      }
    },
    {
      "num": 27,
      "title": "كود الحذف من البداية (Delete from Beginning — C++ Code)",
      "enTitle": "Deletion (1. delete from the beginning) cont..",
      "explanation": [
        "لاحظ إن الكود ده شغال صح حتى لو القائمة فيها **عنصر واحد بس**؛ ساعتها `head = head->next;` هيخلي `head = NULL`، وبعدها `delete temp;` يمسح العنصر الوحيد."
      ],
      "code": [
        {
          "label": "دالة الحذف من البداية — deleteFromBeginning",
          "lang": "C++",
          "code": "void deleteFromBeginning() {\n    if (head == NULL) {\n        cout << \"List is empty\" << endl;\n        return;\n    }\n    Node* temp = head;\n    head = head->next;\n    delete temp;\n}",
          "lines": [
            {
              "code": "void deleteFromBeginning() {",
              "desc": "تعريف دالة حذف أول عقدة في القائمة."
            },
            {
              "code": "    if (head == NULL) {",
              "desc": "التأكد إن القائمة مش فاضية قبل محاولة الوصول لـ `head->next`."
            },
            {
              "code": "        cout << \"List is empty\" << endl;",
              "desc": "رسالة توضيحية لو القائمة فاضية."
            },
            {
              "code": "        return;",
              "desc": "الخروج من الدالة لمنع crash."
            },
            {
              "code": "    }",
              "desc": "قفل جملة `if`."
            },
            {
              "code": "    Node* temp = head;",
              "desc": "حفظ عنوان العقدة الأولى في `temp` علشان نقدر نمسحها بعد ما نحرّك `head`."
            },
            {
              "code": "    head = head->next;",
              "desc": "نقل بداية القائمة للعقدة التانية (أو `NULL` لو كانت واحدة فقط)."
            },
            {
              "code": "    delete temp;",
              "desc": "تحرير الذاكرة المحجوزة للعقدة المحذوفة (منع Memory Leak)."
            },
            {
              "code": "}",
              "desc": "نهاية الدالة."
            }
          ],
          "trace": {
            "title": "تتبع التنفيذ: قائمة [10 -> 20 -> 30 -> NULL]",
            "cols": [
              "Step",
              "Statement",
              "temp",
              "head",
              "List State"
            ],
            "rows": [
              [
                "0",
                "Before call",
                "-",
                "10",
                "10 -> 20 -> 30 -> NULL"
              ],
              [
                "1",
                "head == NULL ? False",
                "-",
                "10",
                "10 -> 20 -> 30 -> NULL"
              ],
              [
                "2",
                "Node* temp = head;",
                "10",
                "10",
                "10 -> 20 -> 30 -> NULL"
              ],
              [
                "3",
                "head = head->next;",
                "10",
                "20",
                "20 -> 30 -> NULL (10 isolated)"
              ],
              [
                "4",
                "delete temp;",
                "freed",
                "20",
                "20 -> 30 -> NULL"
              ]
            ]
          }
        }
      ],
      "notebook": {
        "title": "Delete from Beginning — Code Steps",
        "lines": [
          {
            "en": "Delete from Beginning (O(1)):",
            "ar": "الحذف من بداية القائمة (خطوة بخطوة):",
            "isGroup": true
          },
          {
            "en": "1. if (head == NULL) return;",
            "ar": "لو القائمة فاضية اخرج بأمان."
          },
          {
            "en": "2. Node* temp = head;",
            "ar": "حفظ عنوان أول عقدة عشان نمسحها."
          },
          {
            "en": "3. head = head->next;",
            "ar": "تحريك head للعقدة التالية."
          },
          {
            "en": "4. delete temp;",
            "ar": "تحرير ذاكرة العقدة القديمة لمنع Memory Leak.",
            "endGroup": true
          }
        ]
      }
    },
    {
      "num": 28,
      "title": "خطوات الحذف من النهاية (Delete from the End — Steps)",
      "enTitle": "2.4.2.2 Deletion (2. Delete from the end)",
      "explanation": [
        "في الـ `Singly Linked List`، عشان تمسح آخر عقدة لازم توصل للعقدة **قبل الأخيرة (`second-to-last`)** لأنك محتاج تعدّل `next` بتاعها وتخليه `NULL`.",
        "هنا في **حالتين خاصتين** لازم تهندلهم الأول: (1) القائمة فاضية (`head == NULL`)، و(2) القائمة فيها **عنصر واحد بس** (`head->next == NULL`)."
      ],
      "points": [
        {
          "term": "Case 1: Empty list",
          "desc": "لو `head == NULL` -> اطبع رسالة واخرج."
        },
        {
          "term": "Case 2: Single node",
          "desc": "لو `head->next == NULL` -> `delete head; head = NULL;` واخرج."
        },
        {
          "term": "Case 3: 2+ nodes",
          "desc": "اتحرك بشرط **`while (temp->next->next != NULL)`** عشان تقف عند قبل الأخيرة، ثم امسح `temp->next` وحط `temp->next = NULL`."
        }
      ],
      "notebook": {
        "title": "Delete from End — 3 Cases",
        "lines": [
          {
            "en": "Delete from End Cases (O(n)):",
            "ar": "حالات الحذف من النهاية:",
            "isGroup": true
          },
          {
            "en": "1. Empty (head == NULL): return.",
            "ar": "لو فاضية: اخرج."
          },
          {
            "en": "2. 1 Node (head->next == NULL): delete head; head = NULL.",
            "ar": "لو عقدة واحدة: امسحها وصفّر head."
          },
          {
            "en": "3. 2+ Nodes: while (temp->next->next != NULL).",
            "ar": "اقف عند قبل الأخيرة وامسح الأخيرة.",
            "endGroup": true
          }
        ]
      },
      "examSpot": "الشرط `temp->next->next != NULL` من أشهر أسئلة الفاينل — لو القائمة فيها عنصر واحد ومنستش تفحص `head->next == NULL`، الشرط ده هيضرب **Crash**!"
    },
    {
      "num": 29,
      "title": "كود الحذف من النهاية (Delete from End — C++ Code)",
      "enTitle": "Deletion (2. Delete from the end) cont..",
      "explanation": [
        "تطبيق الحالات التلاتة بالكود في دالة `deleteFromEnd()` بأمان كامل وبدون Memory Leak."
      ],
      "code": [
        {
          "label": "دالة الحذف من النهاية — deleteFromEnd",
          "lang": "C++",
          "code": "void deleteFromEnd() {\n    if (head == NULL) {\n        cout << \"List is empty\" << endl;\n        return;\n    }\n    if (head->next == NULL) {\n        delete head;\n        head = NULL;\n        return;\n    }\n    Node* temp = head;\n    while (temp->next->next != NULL) {\n        temp = temp->next;\n    }\n    delete temp->next;\n    temp->next = NULL;\n}",
          "lines": [
            {
              "code": "void deleteFromEnd() {",
              "desc": "تعريف دالة حذف آخر عقدة في القائمة."
            },
            {
              "code": "    if (head == NULL) {",
              "desc": "الحالة 1: القائمة فاضية."
            },
            {
              "code": "        cout << \"List is empty\" << endl;",
              "desc": "طباعة رسالة إن القائمة فاضية."
            },
            {
              "code": "        return;",
              "desc": "الخروج من الدالة."
            },
            {
              "code": "    }",
              "desc": "قفل جملة `if`."
            },
            {
              "code": "    if (head->next == NULL) {",
              "desc": "الحالة 2: القائمة فيها عنصر واحد فقط."
            },
            {
              "code": "        delete head;",
              "desc": "تحرير العقدة الوحيدة من الذاكرة."
            },
            {
              "code": "        head = NULL;",
              "desc": "تصفير `head` حتى لا يصبح Dangling Pointer."
            },
            {
              "code": "        return;",
              "desc": "الخروج من الدالة."
            },
            {
              "code": "    }",
              "desc": "قفل جملة `if`."
            },
            {
              "code": "    Node* temp = head;",
              "desc": "مؤشر مؤقت يبدأ من البداية."
            },
            {
              "code": "    while (temp->next->next != NULL) {",
              "desc": "التحرك طالما إن العقدة اللي بعد اللي بعدنا مش `NULL` (الوقوف عند قبل الأخيرة)."
            },
            {
              "code": "        temp = temp->next;",
              "desc": "تقدم خطوة للأمام."
            },
            {
              "code": "    }",
              "desc": "الآن `temp` بيشاور على العقدة قبل الأخيرة."
            },
            {
              "code": "    delete temp->next;",
              "desc": "حذف آخر عقدة من الـ Heap."
            },
            {
              "code": "    temp->next = NULL;",
              "desc": "تعيين `NULL` كـ `next` للعقدة الجديدة الأخيرة لمنع Dangling Pointer."
            },
            {
              "code": "}",
              "desc": "نهاية الدالة."
            }
          ],
          "trace": {
            "title": "تتبع التنفيذ: قائمة [10 -> 20 -> 30 -> NULL]",
            "cols": [
              "Step",
              "Condition / Statement",
              "temp",
              "temp->next",
              "List State"
            ],
            "rows": [
              [
                "1",
                "head == NULL? False; head->next == NULL? False",
                "10",
                "20",
                "10 -> 20 -> 30 -> NULL"
              ],
              [
                "2",
                "temp->next->next != NULL (30 != NULL) -> True",
                "10 -> 20",
                "30",
                "10 -> 20 -> 30 -> NULL"
              ],
              [
                "3",
                "temp->next->next != NULL (NULL != NULL) -> False",
                "20",
                "30",
                "10 -> 20 -> 30 -> NULL"
              ],
              [
                "4",
                "delete temp->next;",
                "20",
                "freed",
                "10 -> 20 -> (dangling)"
              ],
              [
                "5",
                "temp->next = NULL;",
                "20",
                "NULL",
                "10 -> 20 -> NULL"
              ]
            ]
          }
        }
      ],
      "notebook": {
        "title": "Delete from End — Code Steps",
        "lines": [
          {
            "en": "Delete from End (O(n)):",
            "ar": "الحذف من نهاية القائمة (خطوة بخطوة):",
            "isGroup": true
          },
          {
            "en": "1. if (head == NULL) return;",
            "ar": "الحالة 1: القائمة فاضية."
          },
          {
            "en": "2. if (head->next == NULL) { delete head; head = NULL; return; }",
            "ar": "الحالة 2: عنصر واحد فقط."
          },
          {
            "en": "3. Node* temp = head;",
            "ar": "مؤشر مؤقت يبدأ من البداية."
          },
          {
            "en": "4. while (temp->next->next != NULL) temp = temp->next;",
            "ar": "الوقوف عند العقدة قبل الأخيرة."
          },
          {
            "en": "5. delete temp->next;",
            "ar": "مسح آخر عقدة من الذاكرة."
          },
          {
            "en": "6. temp->next = NULL;",
            "ar": "تصفير مؤشر العقدة الجديدة الأخيرة.",
            "endGroup": true
          }
        ]
      }
    },
    {
      "num": 30,
      "title": "خطوات الحذف من موضع محدد (Delete from Specific Location — Steps)",
      "enTitle": "2.4.2.3 Deletion (3. Delete from specific location)",
      "explanation": [
        "لحذف عقدة في موضع `pos` محدد (مثلاً `pos = 2`): بنقف عند العقدة **`pos - 1`**، نحفظ العقدة المطلوب حذفها في `toDelete = temp->next`، نوصّل `temp->next` باللي بعدها مباشرة (`toDelete->next`)، وبعدين نعمل `delete toDelete;`."
      ],
      "points": [
        {
          "term": "Empty list or invalid pos",
          "desc": "لو `head == NULL` أو `pos < 1` اخرج برسالة خطأ."
        },
        {
          "term": "If pos == 1",
          "desc": "استدعِ `deleteFromBeginning()` مباشرة."
        },
        {
          "term": "Bypass & Free",
          "desc": "`Node* toDelete = temp->next; temp->next = toDelete->next; delete toDelete;`"
        }
      ],
      "notebook": {
        "title": "Delete at Position — Steps",
        "lines": [
          {
            "en": "Steps (O(n)):",
            "ar": "خطوات الحذف من موضع محدد:",
            "isGroup": true
          },
          {
            "en": "1. If pos == 1 -> deleteFromBeginning().",
            "ar": "لو الموضع الأول استدعِ دالة البداية."
          },
          {
            "en": "2. Traverse temp to (pos - 1).",
            "ar": "التحرك للعقدة قبل الموضع المطلوب."
          },
          {
            "en": "3. toDelete = temp->next;",
            "ar": "حفظ العقدة المراد حذفها."
          },
          {
            "en": "4. temp->next = toDelete->next; delete toDelete;",
            "ar": "تخطي العقدة ثم مسحها.",
            "endGroup": true
          }
        ]
      }
    },
    {
      "num": 31,
      "title": "كود الحذف من موضع محدد (Delete at Position — C++ Code)",
      "enTitle": "2.4.2.3 DELETION (3. DELETE FROM SPECIFIC LOCATION) CONT..",
      "explanation": [
        "ده الكود الكامل لدالة `deleteAtPosition(int pos)` مع التحقق من جميع الحالات الحدية (`head == NULL`، `pos == 1`، و `pos` خارج حدود القائمة)."
      ],
      "code": [
        {
          "label": "دالة الحذف من موضع محدد — deleteAtPosition",
          "lang": "C++",
          "code": "void deleteAtPosition(int pos) {\n    if (head == NULL) {\n        cout << \"List is empty\" << endl;\n        return;\n    }\n    if (pos == 1) {\n        deleteFromBeginning();\n        return;\n    }\n    Node* temp = head;\n    for (int i = 1; i < pos - 1 && temp != NULL; i++) {\n        temp = temp->next;\n    }\n    if (temp == NULL || temp->next == NULL) {\n        cout << \"Position out of range\" << endl;\n        return;\n    }\n    Node* toDelete = temp->next;\n    temp->next = toDelete->next;\n    delete toDelete;\n}",
          "lines": [
            {
              "code": "void deleteAtPosition(int pos) {",
              "desc": "تعريف دالة الحذف من الموضع `pos`."
            },
            {
              "code": "    if (head == NULL) {",
              "desc": "لو القائمة فاضية، مفيش حاجة تتمسح."
            },
            {
              "code": "        cout << \"List is empty\" << endl;",
              "desc": "رسالة توضيحية."
            },
            {
              "code": "        return;",
              "desc": "الخروج من الدالة."
            },
            {
              "code": "    }",
              "desc": "قفل جملة `if`."
            },
            {
              "code": "    if (pos == 1) {",
              "desc": "لو المطلوب حذف أول عنصر."
            },
            {
              "code": "        deleteFromBeginning();",
              "desc": "استدعاء دالة الحذف من البداية وتحديث `head`."
            },
            {
              "code": "        return;",
              "desc": "الخروج من الدالة."
            },
            {
              "code": "    }",
              "desc": "قفل جملة `if`."
            },
            {
              "code": "    Node* temp = head;",
              "desc": "مؤشر مؤقت للتحرك من `head`."
            },
            {
              "code": "    for (int i = 1; i < pos - 1 && temp != NULL; i++) {",
              "desc": "الوقوف عند العقدة السابقة للموضع المطلوب (`pos - 1`)."
            },
            {
              "code": "        temp = temp->next;",
              "desc": "الانتقال خطوة للأمام."
            },
            {
              "code": "    }",
              "desc": "نهاية اللوب."
            },
            {
              "code": "    if (temp == NULL || temp->next == NULL) {",
              "desc": "التأكد إن العقدة المطلوب حذفها موجودة فعلاً."
            },
            {
              "code": "        cout << \"Position out of range\" << endl;",
              "desc": "رسالة خطأ لو الموضع أكبر من طول القائمة."
            },
            {
              "code": "        return;",
              "desc": "الخروج بأمان."
            },
            {
              "code": "    }",
              "desc": "قفل جملة `if`."
            },
            {
              "code": "    Node* toDelete = temp->next;",
              "desc": "حفظ عنوان العقدة المطلوب حذفها في مؤشر مؤقت `toDelete`."
            },
            {
              "code": "    temp->next = toDelete->next;",
              "desc": "تخطي العقدة المحذوفة وربط `temp` بالعقدة اللي بعدها."
            },
            {
              "code": "    delete toDelete;",
              "desc": "تحرير ذاكرة العقدة المحذوفة من الـ Heap."
            },
            {
              "code": "}",
              "desc": "نهاية الدالة."
            }
          ],
          "trace": {
            "title": "تتبع التنفيذ: قائمة [10 -> 20 -> 30 -> 40 -> NULL] وهننادي deleteAtPosition(3)",
            "cols": [
              "Step",
              "Statement",
              "temp",
              "toDelete",
              "List State"
            ],
            "rows": [
              [
                "1",
                "for: i = 1 < 2 -> temp = temp->next",
                "20",
                "-",
                "10 -> 20 -> 30 -> 40 -> NULL"
              ],
              [
                "2",
                "temp->next != NULL (30 exists)",
                "20",
                "-",
                "10 -> 20 -> 30 -> 40 -> NULL"
              ],
              [
                "3",
                "Node* toDelete = temp->next;",
                "20",
                "30",
                "10 -> 20 -> 30 -> 40 -> NULL"
              ],
              [
                "4",
                "temp->next = toDelete->next;",
                "20",
                "30",
                "10 -> 20 -> 40 -> NULL"
              ],
              [
                "5",
                "delete toDelete;",
                "20",
                "freed",
                "10 -> 20 -> 40 -> NULL"
              ]
            ]
          }
        }
      ],
      "notebook": {
        "title": "Delete at Position — Code Steps",
        "lines": [
          {
            "en": "Delete at Position (O(n)):",
            "ar": "الحذف من موضع محدد (خطوة بخطوة):",
            "isGroup": true
          },
          {
            "en": "1. if (head == NULL) return;",
            "ar": "لو القائمة فاضية اخرج."
          },
          {
            "en": "2. if (pos == 1) { deleteFromBeginning(); return; }",
            "ar": "لو الموضع الأول استدعِ دالة البداية."
          },
          {
            "en": "3. Node* temp = head;",
            "ar": "مؤشر مؤقت يبدأ من البداية."
          },
          {
            "en": "4. for (i = 1; i < pos - 1 && temp != NULL; i++) temp = temp->next;",
            "ar": "الوقوف عند العقدة قبل المطلوب حذفها."
          },
          {
            "en": "5. if (temp == NULL || temp->next == NULL) return;",
            "ar": "التأكد إن العقدة موجودة فعلاً."
          },
          {
            "en": "6. Node* toDelete = temp->next;",
            "ar": "حفظ العقدة المطلوب حذفها."
          },
          {
            "en": "7. temp->next = toDelete->next;",
            "ar": "تخطي العقدة وربط السابقة باللي بعدها."
          },
          {
            "en": "8. delete toDelete;",
            "ar": "مسح العقدة من الذاكرة.",
            "endGroup": true
          }
        ]
      }
    },
    {
      "num": 32,
      "title": "القسم 2.4.3: المرور على القائمة (Traversal)",
      "enTitle": "2.4.3 Traversal",
      "explanation": [
        "الـ `Traversal` ببساطة معناه إنك **تعدّي على كل `Node` في القائمة مرة واحدة بالظبط** من البداية (`head`) لحد النهاية (`NULL`) — وأشهر استخدام ليه هو طباعة محتويات القائمة (`display`)."
      ],
      "notebook": {
        "title": "2.4.3 Traversal",
        "lines": [
          {
            "en": "Traversal = Visit every node exactly once (head -> NULL).",
            "ar": "المرور: زيارة كل عقدة مرة واحدة من البداية للنهاية."
          },
          {
            "en": "Time Complexity: O(n).",
            "ar": "التعقيد الزمني: O(n)."
          }
        ]
      }
    },
    {
      "num": 33,
      "title": "خطوات وكود المرور وطباعة العناصر (Traversal — Steps & C++ Code)",
      "enTitle": "2.4.3 Traversal (displaying all nodes)",
      "explanation": [
        "السلايد بتلخص المرور في 6 خطوات واضحة. أهم ملحوظة: **اوعى تحرّك `head`**! دايمًا اعمل `Node* temp = head;` وحرّك `temp`."
      ],
      "code": [
        {
          "label": "دالة المرور وطباعة القائمة — display",
          "lang": "C++",
          "code": "void display() {\n    if (head == NULL) {\n        cout << \"List is empty\" << endl;\n        return;\n    }\n    Node* temp = head;\n    while (temp != NULL) {\n        cout << temp->data << \" -> \";\n        temp = temp->next;\n    }\n    cout << \"NULL\" << endl;\n}",
          "lines": [
            {
              "code": "void display() {",
              "desc": "تعريف دالة المرور وطباعة جميع عناصر القائمة."
            },
            {
              "code": "    if (head == NULL) {",
              "desc": "فحص لو القائمة فاضية."
            },
            {
              "code": "        cout << \"List is empty\" << endl;",
              "desc": "طباعة رسالة إن القائمة فاضية."
            },
            {
              "code": "        return;",
              "desc": "الخروج من الدالة."
            },
            {
              "code": "    }",
              "desc": "قفل جملة `if`."
            },
            {
              "code": "    Node* temp = head;",
              "desc": "مؤشر مؤقت يبدأ من `head` لحماية `head` الأصلي."
            },
            {
              "code": "    while (temp != NULL) {",
              "desc": "الاستمرار طالما لم نصل لنهاية القائمة (`NULL`)."
            },
            {
              "code": "        cout << temp->data << \" -> \";",
              "desc": "زيارة العقدة الحالية وطباعة قيمتها متبوعة بسهم."
            },
            {
              "code": "        temp = temp->next;",
              "desc": "الانتقال للعقدة التالية."
            },
            {
              "code": "    }",
              "desc": "نهاية اللوب عند `temp == NULL`."
            },
            {
              "code": "    cout << \"NULL\" << endl;",
              "desc": "طباعة `NULL` للدلالة على نهاية القائمة."
            },
            {
              "code": "}",
              "desc": "نهاية الدالة."
            }
          ],
          "trace": {
            "title": "تتبع التنفيذ: قائمة [10 -> 20 -> 30 -> NULL]",
            "cols": [
              "Iteration",
              "temp",
              "temp != NULL",
              "Printed"
            ],
            "rows": [
              [
                "1",
                "10",
                "True",
                "10 -> "
              ],
              [
                "2",
                "20",
                "True",
                "20 -> "
              ],
              [
                "3",
                "30",
                "True",
                "30 -> "
              ],
              [
                "4",
                "NULL",
                "False (stop)",
                "NULL"
              ]
            ]
          },
          "output": "10 -> 20 -> 30 -> NULL"
        }
      ],
      "notebook": {
        "title": "Traversal (Display) — Code Steps",
        "lines": [
          {
            "en": "Display All Nodes (O(n)):",
            "ar": "المرور وطباعة جميع العقد (خطوة بخطوة):",
            "isGroup": true
          },
          {
            "en": "1. if (head == NULL) return;",
            "ar": "لو القائمة فاضية اطبع رسالة واخرج."
          },
          {
            "en": "2. Node* temp = head;",
            "ar": "مؤشر مؤقت لحماية head الأصلي."
          },
          {
            "en": "3. while (temp != NULL) {",
            "ar": "استمر لحد ما توصل لنهاية القائمة."
          },
          {
            "en": "4. cout << temp->data << \" -> \";",
            "ar": "طباعة قيمة العقدة الحالية."
          },
          {
            "en": "5. temp = temp->next;",
            "ar": "التقدم للعقدة التالية."
          },
          {
            "en": "6. }",
            "ar": "نهاية اللوب عند NULL.",
            "endGroup": true
          }
        ]
      },
      "quiz": {
        "question": "لو استخدمنا `head = head->next;` بدل `temp = temp->next;` في دالة `display()`، إيه اللي هيحصل؟",
        "options": [
          "الدالة هتكون أسرع",
          "بعد ما الدالة تخلص، `head` هيبقى `NULL` وهنضيع القائمة كلها!",
          "هيطبع العناصر بالعكس",
          "مفيش أي فرق"
        ],
        "answer": 1,
        "explanation": "تحريك `head` نفسه بيفقد عنوان بداية القائمة نهائيًا بمجرد ما اللوب تخلص ويصل `head` إلى `NULL`."
      }
    },
    {
      "num": 34,
      "title": "القسم 2.4.4: البحث في القائمة (Search)",
      "enTitle": "2.4.4 Search",
      "explanation": [
        "آخر عملية أساسية في المحاضرة هي **`Search`**: بندور على قيمة (`key`) معينة جوه القائمة ونشوف هل هي موجودة ولا لأ."
      ],
      "notebook": {
        "title": "2.4.4 Search",
        "lines": [
          {
            "en": "Search in SLL is always Linear Search: O(n).",
            "ar": "البحث في SLL دايمًا خطي (O(n)) لعدم وجود index."
          }
        ]
      }
    },
    {
      "num": 35,
      "title": "خطوات وحالات البحث (Search — Successful vs Unsuccessful)",
      "enTitle": "2.4.4 Search (find any node by value)",
      "explanation": [
        "البحث ليه نتيجتين محتملتين: **بحث ناجح (`Successful search`)** لو القيمة موجودة، أو **غير ناجح (`Unsuccessful search`)** لو لفينا لحد `NULL` وملقيناهاش."
      ],
      "points": [
        {
          "term": "Successful search",
          "desc": "لما `temp->data == key` — بنوقف فورًا ونرجع `true` (أو الموضع)."
        },
        {
          "term": "Unsuccessful search",
          "desc": "لما نخلص اللوب (`temp == NULL`) من غير ما نلاقي `key` — بنرجع `false`."
        },
        {
          "term": "Steps (1 to 7)",
          "desc": "ابدأ بـ `temp = head` -> افحص لو فاضية -> قارن `temp->data` بـ `key` -> لو متساويين ارجع نجاح -> وإلا `temp = temp->next` -> كرر لحد `NULL` -> لو وصلت للآخر ارجع فشل."
        }
      ],
      "notebook": {
        "title": "Search Outcomes & Steps",
        "lines": [
          {
            "en": "2 Possible Outcomes:",
            "ar": "نتيجتا البحث:",
            "isGroup": true
          },
          {
            "en": "1. Successful search (value found -> return true).",
            "ar": "بحث ناجح عند وجود القيمة."
          },
          {
            "en": "2. Unsuccessful search (reached NULL -> return false).",
            "ar": "بحث غير ناجح عند الوصول لـ NULL.",
            "endGroup": true
          },
          {
            "en": "Time Complexity: Best O(1), Worst O(n).",
            "ar": "أفضل حالة O(1) لو في البداية، وأسوأ حالة O(n)."
          }
        ]
      }
    },
    {
      "num": 36,
      "title": "كود البحث في القائمة (Search — C++ Code)",
      "enTitle": "2.4.4 Search (find any node by value) cont..",
      "explanation": [
        "ده كود دالة `search(int key)` اللي بترجع `true` لو القيمة موجودة و `false` لو غير موجودة (وتقدر بسهولة تعدّلها عشان تطبع رقم الموضع `pos`)."
      ],
      "code": [
        {
          "label": "دالة البحث في القائمة — search",
          "lang": "C++",
          "code": "bool search(int key) {\n    Node* temp = head;\n    while (temp != NULL) {\n        if (temp->data == key) {\n            return true;\n        }\n        temp = temp->next;\n    }\n    return false;\n}",
          "lines": [
            {
              "code": "bool search(int key) {",
              "desc": "تعريف دالة البحث اللي بتستقبل القيمة `key` وبترجع `bool`."
            },
            {
              "code": "    Node* temp = head;",
              "desc": "مؤشر مؤقت يبدأ من أول عقدة (`head`)."
            },
            {
              "code": "    while (temp != NULL) {",
              "desc": "لوب بتمر على كل العقد طالما لم نصل إلى `NULL`."
            },
            {
              "code": "        if (temp->data == key) {",
              "desc": "مقارنة بيانات العقدة الحالية مع القيمة المطلوبة `key`."
            },
            {
              "code": "            return true;",
              "desc": "لو لقيناها، نرجع `true` فورًا ونخرج من الدالة."
            },
            {
              "code": "        }",
              "desc": "قفل جملة `if`."
            },
            {
              "code": "        temp = temp->next;",
              "desc": "لو مش هي، ننتقل للعقدة التالية."
            },
            {
              "code": "    }",
              "desc": "لو اللوب خلصت يبقى لفينا القائمة كلها وملقيناش `key`."
            },
            {
              "code": "    return false;",
              "desc": "نرجع `false` (بحث غير ناجح)."
            },
            {
              "code": "}",
              "desc": "نهاية الدالة."
            }
          ],
          "trace": {
            "title": "تتبع التنفيذ: قائمة [10 -> 20 -> 30 -> NULL] وهننادي search(20)",
            "cols": [
              "Iteration",
              "temp->data",
              "temp->data == 20",
              "Action"
            ],
            "rows": [
              [
                "1",
                "10",
                "False",
                "temp = temp->next (20)"
              ],
              [
                "2",
                "20",
                "True",
                "return true (found!)"
              ]
            ]
          },
          "output": "1 (true — Element found)"
        }
      ],
      "notebook": {
        "title": "Search by Value — Code Steps",
        "lines": [
          {
            "en": "Search for Key (Best O(1), Worst O(n)):",
            "ar": "البحث عن قيمة داخل القائمة (خطوة بخطوة):",
            "isGroup": true
          },
          {
            "en": "1. Node* temp = head;",
            "ar": "مؤشر مؤقت يبدأ من البداية."
          },
          {
            "en": "2. while (temp != NULL) {",
            "ar": "المرور على العقد لحد النهاية."
          },
          {
            "en": "3. if (temp->data == key) return true;",
            "ar": "لو القيمة موجودة ارجع true فورًا."
          },
          {
            "en": "4. temp = temp->next;",
            "ar": "وإلا انتقل للعقدة التالية."
          },
          {
            "en": "5. }",
            "ar": "انتهت القائمة بدون وجود القيمة."
          },
          {
            "en": "6. return false;",
            "ar": "رجّع false (بحث غير ناجح).",
            "endGroup": true
          }
        ]
      }
    },
    {
      "num": 37,
      "title": "القسم 2.5: تمارين ومهام المحاضرة (Lecture Tasks)",
      "enTitle": "2.5 LECTURE TASKS",
      "explanation": [
        "آخر قسم في المحاضرة عبارة عن مسألتين تطبيقيين (Tasks) عشان تربط بين فكرة الـ `Linked List` وتصميم الأنظمة البرمجية الحقيقية."
      ],
      "notebook": {
        "title": "2.5 Lecture Tasks",
        "lines": [
          {
            "en": "Applied Tasks:",
            "ar": "المهام التطبيقية للمحاضرة:",
            "isGroup": true
          },
          {
            "en": "1. Train Derailment Emergency System",
            "ar": "نظام طوارئ انحراف عربات القطار."
          },
          {
            "en": "2. University Subject Registration System",
            "ar": "نظام تسجيل المواد الجامعية.",
            "endGroup": true
          }
        ]
      }
    },
    {
      "num": 38,
      "title": "المهمة 1: نظام طوارئ انحراف عربات القطار (Task 1)",
      "enTitle": "2.5.1 Lecture Task 1 — Train Derailment Emergency System",
      "explanation": [
        "السيناريو هنا بيطلب تصميم نظام إدارة طوارئ لحادث انحراف عربة أو أكتر من قطار عن القضبان. كل عربة بتتمثل كـ **`Node`** جوه **`Linked List`** (فيها رقم العربة، عدد الركاب، وحالتها `isDerailed`).",
        "السبب إن الـ `Linked List` مناسبة هنا إننا نقدر **نفصل أي عربة معطّلة** (`Deletion`) ونعيد **ربط باقي العربات السليمة** بتعديل مؤشرات `next` فقط من غير نقل كل العربات!"
      ],
      "points": [
        {
          "term": "1. Identify derailed cars",
          "desc": "استخدام **`Traversal / Search`** لاكتشاف كل `Node` حالتها `isDerailed == true`."
        },
        {
          "term": "2. Safely evacuate passengers",
          "desc": "تحديث بيانات العربة (تصفير عدد الركاب وتحديث سجل الإخلاء)."
        },
        {
          "term": "3. Separate derailed cars",
          "desc": "استخدام **`Deletion`** لفصل العربات المنحرفة عن القائمة التشغيلية."
        },
        {
          "term": "4. Reorganize remaining train",
          "desc": "إعادة ربط مؤشرات `next` للعربات السليمة وتحديث `head` لو الأولى اتشالت."
        },
        {
          "term": "5. Emergency response & safety records",
          "desc": "حفظ سجل بالعربات المفصولة والركاب اللي تم إخلاؤهم في قائمة منفصلة."
        }
      ],
      "notebook": {
        "title": "Task 1 — Train Derailment System Mapping",
        "lines": [
          {
            "en": "Data Structure Mapping:",
            "ar": "ربط متطلبات النظام بعمليات الـ Linked List:",
            "isGroup": true
          },
          {
            "en": "1. Identify derailed cars -> Traversal / Search",
            "ar": "فحص حالة كل عربة."
          },
          {
            "en": "2. Evacuate passengers -> Update Node data",
            "ar": "تعديل بيانات العربة وسجل الركاب."
          },
          {
            "en": "3. Separate derailed cars -> Delete Node",
            "ar": "حذف وفصل العربة المنحرفة."
          },
          {
            "en": "4. Reorganize train -> Re-link pointers",
            "ar": "إعادة ربط العربات السليمة."
          },
          {
            "en": "5. Safety records -> Separate log list",
            "ar": "تخزين سجل الاستجابة والأمان.",
            "endGroup": true
          }
        ]
      }
    },
    {
      "num": 39,
      "title": "المهمة 2: نظام تسجيل المواد الجامعية (Task 2)",
      "enTitle": "2.5.2 Lecture Task 2 — University Subject Registration System",
      "explanation": [
        "المسألة التانية بتطلب نظام بسيط لتسجيل الطلاب للمواد في الجامعة. هنا تقدر تمثّل قائمة المواد المتاحة كـ **`Linked List`** (كل `Node`: كود المادة، اسمها، وعدد المسجلين/قائمة الطلاب)."
      ],
      "points": [
        {
          "term": "1. Adding new subjects to catalog",
          "desc": "`insertAtEnd` أو `insertAtBeginning` في قائمة المواد."
        },
        {
          "term": "2. Student registration for subjects",
          "desc": "البحث عن المادة (`Search`) ثم إضافة الطالب في قائمة مسجليها."
        },
        {
          "term": "3. Tracking registrations per subject",
          "desc": "عداد `count` أو قائمة طلاب داخل كل `Subject Node`."
        },
        {
          "term": "4. Displaying available subjects",
          "desc": "`Traversal` لطباعة جميع المواد المتاحة."
        },
        {
          "term": "5. Checking student's registered subjects",
          "desc": "البحث بالـ `studentID` لعرض المواد اللي سجل فيها."
        }
      ],
      "notebook": {
        "title": "Task 2 — Subject Registration Mapping",
        "lines": [
          {
            "en": "System Requirements -> Operations:",
            "ar": "متطلبات النظام وعملياتها:",
            "isGroup": true
          },
          {
            "en": "1. Add new subjects -> Insert Node",
            "ar": "إضافة مادة جديدة للكتالوج."
          },
          {
            "en": "2. Register student -> Search + Insert",
            "ar": "البحث عن المادة ثم تسجيل الطالب."
          },
          {
            "en": "3. Track registrations -> Counter / Sub-list",
            "ar": "متابعة عدد وأسماء المسجلين."
          },
          {
            "en": "4. Display subjects -> Traverse",
            "ar": "عرض كل المواد المتاحة."
          },
          {
            "en": "5. Student's subjects -> Search by ID",
            "ar": "عرض المواد المسجلة لطالب معين.",
            "endGroup": true
          }
        ]
      }
    },
    {
      "num": 40,
      "title": "ختام المحاضرة الثانية (Thanks & Recap)",
      "enTitle": "Thanks",
      "explanation": [
        "كده خلصت الـ 40 سلايد بتوع المحاضرة التانية (**Linked Lists**). أهم 3 حاجات تطلع بيهم وإنت بتراجع قبل الامتحان: فرق الذاكرة بين `Array` و `Linked List`، ترتيب المؤشرات في الإضافة والحذف عشان متضيعش القائمة أو تعمل crash، وإنك دايمًا تعمل `delete` بعد الحذف."
      ],
      "notebook": {
        "title": "Lecture 2 Final Cheat Sheet",
        "lines": [
          {
            "en": "SLL Time Complexities (no tail):",
            "ar": "ملخص التعقيد الزمني لـ SLL:",
            "isGroup": true
          },
          {
            "en": "1. Insert / Delete at Beginning: O(1)",
            "ar": "البداية ثابتة ومباشرة."
          },
          {
            "en": "2. Insert / Delete at End: O(n)",
            "ar": "النهاية بتحتاج مرور لآخر عقدة."
          },
          {
            "en": "3. Insert / Delete at Position: O(n)",
            "ar": "الموضع المحدد بيحتاج مرور لـ pos-1."
          },
          {
            "en": "4. Traversal & Search: O(n)",
            "ar": "المرور والبحث خطي دايمًا.",
            "endGroup": true
          }
        ]
      }
    }
  ]
};
})(typeof window !== 'undefined' ? window : globalThis);
