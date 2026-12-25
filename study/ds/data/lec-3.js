(function (global) {
  global.DS_SLIDE_LESSONS = global.DS_SLIDE_LESSONS || {};
  global.DS_SLIDE_LESSONS["3"] = {
  "id": "3",
  "courseId": "data-structure",
  "badgeCode": "CS213 · LEC 03",
  "kicker": "المحاضرة الثالثة · هياكل البيانات والخوارزميات (CS213)",
  "title": "الاستدعاء الذاتي وتتبع الذاكرة (Recursion & Call Stack Tracing)",
  "subtitle": "شرح تفصيلي لـ 41 سلايد بالعامية مع المصطلحات الإنجليزية، تتبع الـ Call Stack خطوة بخطوة، كود C++، ملخص الكشكول المسطّر، ومواضع أسئلة الامتحان.",
  "sourceFile": "DS_Lec03_Recursion.pdf",
  "pdfPath": "materials/ds/DS_Lec03_Recursion.pdf",
  "slideBasePath": "materials/slides/ds-lec3",
  "sections": [
    {
      "id": "intro-definitions",
      "title": "مقدمة الاستدعاء الذاتي والتعريفات (Recursive Definitions)",
      "from": 1,
      "to": 6
    },
    {
      "id": "recursive-functions",
      "title": "الدوال العودية، الأنواع، الـ Call Stack والتصميم",
      "from": 7,
      "to": 11
    },
    {
      "id": "fibonacci",
      "title": "المثال الكلاسيكي الأول: متتالية فيبوناتشي (Fibonacci)",
      "from": 12,
      "to": 17
    },
    {
      "id": "largest-in-array",
      "title": "المثال الثاني: أكبر عنصر في المصفوفة (Largest in Array)",
      "from": 18,
      "to": 24
    },
    {
      "id": "reverse-linked-list",
      "title": "المثال الثالث: طباعة Linked List بالعكس (reversePrint)",
      "from": 25,
      "to": 30
    },
    {
      "id": "recursion-vs-iteration",
      "title": "المقارنة: الاستدعاء الذاتي أم التكرار؟ (Recursion vs. Iteration)",
      "from": 31,
      "to": 31
    },
    {
      "id": "backtracking-queens",
      "title": "التراجع ولغز الملكات الثماني (Backtracking & 8-Queens)",
      "from": 32,
      "to": 39
    },
    {
      "id": "summary",
      "title": "ملخص المحاضرة والختام (Summary)",
      "from": 40,
      "to": 41
    }
  ],
  "slides": [
    {
      "num": 1,
      "title": "غلاف المحاضرة الثالثة — الاستدعاء الذاتي (Recursion)",
      "enTitle": "Data Structures CS 200 — Lecture 3: Recursion",
      "explanation": [
        "ده شرح سلايد 1: دي صفحة البداية للمحاضرة الثالثة في مادة هياكل البيانات (Data Structures) بعنوان `Recursion` (الاستدعاء الذاتي)، إعداد د. أحمد عبد المطلب.",
        "الـ `Recursion` من أهم وأقوى طرق التفكير في البرمجة وهياكل البيانات، لأننا هنحتاجها طول الترم لما ندخل في الأشجار (`Trees`)، الرسوم البيانية (`Graphs`)، وخوارزميات الترتيب المتقدمة زي `Merge Sort` و `Quick Sort`.",
        "امشي معايا سلايد بسلايد: هنفهم المفهوم الرياضي الأول، وبعدين نتتبع الـ `Call Stack` في الذاكرة خطوة بخطوة، ونطبق على أمثلة عملية بالـ `C++` لحد ما نوصل لخوارزمية الـ `Backtracking` ولغز الـ `8-Queens`."
      ],
      "points": [
        {
          "term": "Data Structures CS 200 — Lecture 3: Recursion",
          "desc": "عنوان المحاضرة: الاستدعاء الذاتي كأداة أساسية لتفكيك المسائل الكبيرة لمسائل أصغر من نفس النوع."
        },
        {
          "term": "Prepared by Dr. Ahmed Abd-Elmotelb",
          "desc": "المحاضرة مبنية على المنهج المرجعي لكتاب D.S. Malik (الفصل السادس: Recursion) مع التركيز على كود الـ `C++` وتتبع التنفيذ."
        }
      ],
      "notebook": {
        "title": "Lecture 3 Overview — Recursion:",
        "lines": [
          {
            "en": "Topic: Recursion, Call Stack Tracing, and Backtracking.",
            "ar": "الموضوع: الاستدعاء الذاتي، تتبع الذاكرة، وخوارزمية التراجع."
          },
          {
            "en": "Core idea: Solve a problem by reducing it to smaller versions of itself.",
            "ar": "الفكرة الجوهرية: حل المسألة بتصغيرها لنسخ أصغر من نفسها."
          }
        ]
      }
    },
    {
      "num": 2,
      "title": "أهداف المحاضرة (Lecture Objectives)",
      "enTitle": "Objectives of Lecture 3",
      "explanation": [
        "ده شرح سلايد 2: الدكتور بيحدد لنا هنا الأهداف الخمسة اللي لازم نطلع فاهمينها ومطبقين عليها بنهاية المحاضرة دي.",
        "أول هدفين بيركزوا على الجانب النظري: إزاي نكتب تعريف عودي (`Recursive Definition`) ونفرق بدقة بين حالة التوقف (`Base Case`) والحالة العامة (`General Case`).",
        "التلات أهداف التانيين بينقلونا للجانب العملي: إزاي نصمم خوارزمية عودية (`Recursive Algorithm`) ونحولها لدالة برمجية (`Recursive Function`) بلغة `C++` (ملحوظة صغيرة: آخر كلمة في النقطة الخامسة على السلايد الأصلية مقصوصة بصرياً والمقصود بها `implement recursive algorithms`)."
      ],
      "points": [
        {
          "term": "Learn about recursive definitions",
          "desc": "فهم معنى التعريف العودي اللي بيعرّف الدالة الرياضية بدلالة نسخة أصغر من نفسها (زي `n!` و `Fibonacci`)."
        },
        {
          "term": "Explore the base case and the general case of a recursive definition",
          "desc": "التمييز بين الـ `Base Case` (اللي بتوقف الاستدعاء) والـ `General Case` (اللي بتصغّر المشكلة خطوة)."
        },
        {
          "term": "Learn about recursive algorithm & recursive functions",
          "desc": "تحويل التعريف الرياضي لخطوات منطقية (`Pseudocode`) ثم لكود `C++` فيه دالة بتنده نفسها."
        },
        {
          "term": "Explore how to use recursive functions to implement recursive [algorithms]",
          "desc": "التطبيق العملي على المصفوفات (`Arrays`) والقوائم المتصلة (`Linked Lists`) ولغز الملكات (`8-Queens`)."
        }
      ],
      "notebook": {
        "title": "Lecture 3 Learning Objectives:",
        "lines": [
          {
            "en": "Understand recursive definitions (Base Case vs. General Case).",
            "ar": "فهم التعريف العودي (حالة الأساس مقابل الحالة العامة)."
          },
          {
            "en": "Design recursive algorithms and implement them as C++ functions.",
            "ar": "تصميم خوارزميات عودية وتنفيذها كدوال بلغة C++."
          }
        ]
      }
    },
    {
      "num": 3,
      "title": "خريطة موضوعات المحاضرة (Lecture Agenda)",
      "enTitle": "Agenda — Sections 3.1 to 3.5",
      "explanation": [
        "ده شرح سلايد 3: دي خريطة الطريق بتاعتنا النهارده، والمحاضرة مقسّمة لـ 5 أقسام متسلسلة من السهل للأعمق.",
        "هنبدأ بـ `3.1` المقدمة والتعريفات، ثم `3.2` الدوال العودية وأنواعها (المباشر وغير المباشر واللانهائي)، وبعدين `3.3` الأمثلة الكلاسيكية (فيبوناتشي، أكبر عنصر في مصفوفة، وطباعة Linked List بالعكس).",
        "وفي النهاية في `3.4` هنعمل مقارنة حاسمة بين الـ `Recursion` والـ `Iteration` (الـ loops)، ونختم في `3.5` بأقوى تطبيق عملي وهو الـ `Backtracking` من خلال لغز الـ `8-Queens`."
      ],
      "points": [
        {
          "term": "3.1 Introduction to Recursion & 3.2 Recursive Functions",
          "desc": "الأساس النظري، قواعد الاستدعاء الذاتي، الـ `Call Stack`، والـ `Direct / Indirect / Tail / Infinite Recursion`."
        },
        {
          "term": "3.3 Classic Recursive Examples",
          "desc": "تطبيقات عملية مشهورة: `Fibonacci Number`، `Largest Element in an Array`، و `Reverse Print Linked List`."
        },
        {
          "term": "3.4 Recursion vs. Iteration",
          "desc": "إمتى نستخدم الـ `Recursion` وإمتى نستخدم الـ `Loops` من ناحية الأداء والذاكرة ووقت المبرمج."
        },
        {
          "term": "3.5 Backtracking (8-Queens Puzzle)",
          "desc": "استخدام الاستدعاء الذاتي في البحث والتراجع لحل مسائل القيود زي وضع 8 ملكات على رقعة شطرنج."
        }
      ],
      "notebook": {
        "title": "Lecture 3 Agenda:",
        "lines": [
          {
            "en": "3.1 Intro & Definitions -> 3.2 Recursive Functions & Types.",
            "ar": "المقدمة والتعريفات ثم الدوال العودية وأنواعها."
          },
          {
            "en": "3.3 Classic Examples: Fibonacci, Array Max, Reverse Linked List.",
            "ar": "أمثلة: فيبوناتشي، أكبر عنصر بمصفوفة، طباعة قائمة متصلة بالعكس."
          },
          {
            "en": "3.4 Recursion vs. Iteration -> 3.5 Backtracking (8-Queens).",
            "ar": "المقارنة مع التكرار ثم خوارزمية التراجع ولغز الملكات الـ 8."
          }
        ]
      }
    },
    {
      "num": 4,
      "title": "التعريف العودي ومثال المضروب (Recursive Definitions — Factorial)",
      "enTitle": "3.1 Recursive Definitions — The Factorial Problem",
      "explanation": [
        "ده شرح سلايد 4: هنا بنبدأ أول قسم فعلي وهو تعريف الـ `Recursion`: هي عملية حل مشكلة معينة عن طريق تصغيرها لنسخ أصغر من نفس المشكلة (`smaller versions of itself`).",
        "أبسط وأشهر مثال يفهمك الفكرة هو المضروب (`Factorial`): لما نقول `5!` معناها `5 × 4 × 3 × 2 × 1 = 120`. لاحظ إن `4 × 3 × 2 × 1` دي أصلاً هي `4!`، يعني نقدر نكتب `5! = 5 × 4!`.",
        "وعلشان كده لأي عدد صحيح غير سالب `n >= 0`، بنكتب التعريف الرياضي العودي بمعادلتين مهمين جداً في السلايد: المعادلة `(Equation 6-1)` هي `0! = 1`، والمعادلة `(Equation 6-2)` هي `n! = n × (n - 1)!` بشرط `n > 0`."
      ],
      "points": [
        {
          "term": "Recursion",
          "desc": "عملية حل المشكلة عن طريق اختزالها لنسخ أصغر من نفس المشكلة لحد ما نوصل لأبسط حالة نعرف حلها فوراً."
        },
        {
          "term": "Equation 6-1: 0! = 1",
          "desc": "حالة الأساس (`Base Case`): الحل المباشر بدون أي علامة مضروب في الطرف اليمين."
        },
        {
          "term": "Equation 6-2: n! = n × (n - 1)! if n > 0",
          "desc": "الحالة العامة (`General Case`): بتعرّف مضروب `n` بدلالة مضروب الرقم اللي قبله `(n - 1)!`."
        }
      ],
      "easyGuide": {
        "title": "ببساطة — إزاي المضروب بيصغّر نفسه؟",
        "analogy": "تخيل إنك سألت صاحبك \"كام `5!`؟\" فقالك: \"اضرب `5` في إجابة `4!`\". رحت تسأل اللي بعده عن `4!` وهكذا لحد ما توصل لصاحبك الأخير اللي حافظ إن `0! = 1`، فتبدأ ترجع بالنتايج وتضربها!",
        "steps": [
          "`5! = 5 × 4!` (صغّرنا المشكلة من 5 لـ 4)",
          "`4! = 4 × 3!`, `3! = 3 × 2!`, `2! = 2 × 1!`, `1! = 1 × 0!`",
          "وصلنا لـ `0! = 1` (توقفنا!). دلوقتي نرجع نضرب لفوق: `1×1=1` ← `2×1=2` ← `3×2=6` ← `4×6=24` ← `5×24=120`."
        ],
        "shortcut": "المضروب = (الرقم الحالي × مضروب اللي قبله) لحد ما نوصل لـ `0! = 1`."
      },
      "notebook": {
        "title": "Recursive Definition of Factorial (n!):",
        "lines": [
          {
            "en": "Recursion: Solving a problem by reducing it to smaller versions of itself.",
            "ar": "الاستدعاء الذاتي: حل المشكلة بتقليصها لنسخ أصغر من نفسها."
          },
          {
            "en": "Base case (Eq 6-1): 0! = 1",
            "ar": "حالة الأساس (حل مباشر): مضروب الصفر = 1."
          },
          {
            "en": "General case (Eq 6-2): n! = n * (n - 1)!  for n > 0",
            "ar": "الحالة العامة (استدعاء عودي): n في مضروب (n - 1)."
          }
        ]
      },
      "examSpot": {
        "tag": "Definition & Formula",
        "items": [
          {
            "en": "Factorial recursive definition requires n >= 0 (nonnegative integer).",
            "ar": "شرط المضروب إن `n` يكون عدد صحيح غير سالب (`n >= 0`)، ولو دخل رقم سالب هيحصل Infinite Recursion."
          },
          {
            "en": "Eq 6-1 (0! = 1) is the Base Case; Eq 6-2 (n! = n*(n-1)!) is the General Case.",
            "ar": "سؤال كلاسيكي في الـ MCQ: يطلب تحديد مين الـ Base Case ومين الـ General Case."
          }
        ]
      }
    },
    {
      "num": 5,
      "title": "المصطلحات الأربعة الأساسية في التعريف العودي",
      "enTitle": "3.1 Recursive Definitions (Cont.) — Base Case vs. General Case",
      "explanation": [
        "ده شرح سلايد 5: السلايد دي بتحط تعريفات دقيقة ومهمة جداً لأربع مصطلحات هيتكرروا معانا في كل مسألة `Recursion` طول الكورس.",
        "بص على المعادلة `(Equation 6-1)` اللي هي `0! = 1`: الطرف اليمين فيها مفيهوش أي علامة مضروب (`!`)، وعلشان كده بنسميها `Direct Solution` أو `Base Case` (حالة الأساس اللي بنجيب حلها مباشرة من غير لف ولا دوران).",
        "أما المعادلة `(Equation 6-2)` اللي هي `n! = n × (n - 1)!` فبتجيب الحل بشكل غير مباشر باستخدام الاستدعاء الذاتي، ودي بنسميها `General Case` (الحالة العامة أو `Recursive Case`)."
      ],
      "points": [
        {
          "term": "Direct solution (Equation 6-1)",
          "desc": "حل مباشر لا يحتوي الطرف الأيمن فيه على أي علامة مضروب (`!`) أو استدعاء جديد."
        },
        {
          "term": "Recursive definition",
          "desc": "تعريف يُعرّف فيه الشيء بدلالة نسخة أصغر من نفسه (`in terms of a smaller version of itself`)."
        },
        {
          "term": "Base case (Equation 6-1)",
          "desc": "الحالة التي نحصل فيها على الحل مباشرة (`obtained directly`) وهي اللي بتنهي الاستدعاء."
        },
        {
          "term": "General case (Equation 6-2)",
          "desc": "الحالة التي نحصل فيها على الحل بشكل غير مباشر (`obtained indirectly`) باستخدام الـ `Recursion`."
        }
      ],
      "notebook": {
        "title": "Core Terms in Recursive Definitions:",
        "lines": [
          {
            "en": "Base Case: Case whose solution is obtained directly (stops recursion).",
            "ar": "حالة الأساس: يُحسب حلها مباشرة وتوقف الاستدعاء."
          },
          {
            "en": "General Case: Case whose solution is obtained indirectly via recursion.",
            "ar": "الحالة العامة: يُحسب حلها بشكل غير مباشر عبر استدعاء أصغر."
          },
          {
            "en": "Direct Solution: Right-hand side contains no recursive notation.",
            "ar": "الحل المباشر: الطرف الأيمن خالٍ من أي استدعاء ذاتي."
          }
        ]
      },
      "examSpot": {
        "tag": "Terminology MCQ",
        "items": [
          {
            "en": "Direct solution <-> Base Case | Indirect solution <-> General Case.",
            "ar": "فرق مهم في أسئلة صح وغلط والاختياري: الـ Base Case حلها مباشر (`directly`)، والـ General Case حلها غير مباشر (`indirectly`)."
          }
        ]
      },
      "quiz": {
        "question": "In a recursive definition, which case provides a direct solution without calling itself?",
        "options": [
          "General case",
          "Base case",
          "Infinite case",
          "Indirect case"
        ],
        "correct": 1,
        "explanation": "الـ `Base Case` هي الحالة اللي بنجيب حلها بشكل مباشر (`direct solution`) بدون أي استدعاء ذاتي، ودي اللي بتوقف الـ Recursion."
      }
    },
    {
      "num": 6,
      "title": "القواعد الذهبية الثلاثة للـ Recursion وتعريف الدالة العودية",
      "enTitle": "3.1 Recursive Definitions (Cont.) — Key Insights",
      "explanation": [
        "ده شرح سلايد 6: بعد ما شوفنا مثال المضروب، الدكتور بيلخّص لنا القواعد الذهبية اللي لازم تتوفر في أي `Recursive Definition` سليم وإلا الكود هيعمل crash.",
        "القاعدة الأولى: لازم يكون عندك `Base Case` واحد على الأقل (وممكن أكتر من واحد زي ما هنشوف في `Fibonacci` عنده اتنين). القاعدة التانية: لازم الـ `General Case` يصغّر المشكلة فعلاً لحد ما يوصل في النهاية للـ `Base Case`. القاعدة التالتة: الـ `Base Case` هو الفرامل اللي بتوقف الـ `Recursion`.",
        "وفي الجزء التاني من السلايد بيفرق بين حاجتين: الـ `Recursive Algorithm` (الفكرة والخطوات اللي بتصغر المشكلة) والـ `Recursive Function` (الدالة البرمجية اللي بتنده على نفسها جوه الكود)."
      ],
      "points": [
        {
          "term": "Every recursive definition must have one (or more) base cases",
          "desc": "وجود حالة أساس واحدة أو أكثر شرط إلزامي عشان الدالة متفضلش تنده نفسها للأبد."
        },
        {
          "term": "General case must eventually reduce to a base case",
          "desc": "لازم في كل استدعاء نقرّب خطوة من حالة التوقف (مثلاً ننقص `n` بـ 1 عشان نوصل لـ 0)."
        },
        {
          "term": "Base case stops recursion",
          "desc": "بمجرد تحقق شرط الـ `Base Case`، الدالة بترجع قيمة مباشرة وتبدأ سلسلة الرجوع."
        },
        {
          "term": "Recursive algorithm vs. Recursive function",
          "desc": [
            "`Recursive Algorithm`: خوارزمية بتحل المشكلة بتقليصها لنسخ أصغر من نفسها.",
            "`Recursive Function`: دالة برمجية تقوم باستدعاء نفسها (`Function that calls itself`)."
          ]
        }
      ],
      "notebook": {
        "title": "3 Golden Rules of Recursion:",
        "lines": [
          {
            "en": "1. Must have at least one Base Case.",
            "ar": "1. لازم وجود حالة أساس واحدة على الأقل."
          },
          {
            "en": "2. General Case must eventually reduce to a Base Case.",
            "ar": "2. الحالة العامة لازم تصغر وتوصل في الآخر لحالة الأساس."
          },
          {
            "en": "3. Base Case stops recursion.",
            "ar": "3. حالة الأساس هي اللي بتوقف الاستدعاء الذاتي."
          },
          {
            "en": "Recursive Function: A function that calls itself.",
            "ar": "الدالة العودية: دالة تستدعي نفسها."
          }
        ]
      },
      "examSpot": {
        "tag": "Must-Memorize Rules",
        "items": [
          {
            "en": "Can a recursive function have MORE than one base case? YES! (e.g., Fibonacci has n==1 and n==2).",
            "ar": "خد بالك من فخ \"only one base case\" في الامتحان — الصح هو `one or more base cases`."
          }
        ]
      },
      "quiz": {
        "question": "Which statement is TRUE about a valid recursive definition?",
        "options": [
          "It must have strictly one base case and no more",
          "The base case calls the general case repeatedly",
          "It must have one or more base cases, and the general case must eventually reduce to a base case",
          "A base case is optional if the general case uses a loop"
        ],
        "correct": 2,
        "explanation": "أي تعريف عودي صحيح لازم يحتوي على `Base Case` واحد أو أكثر، ولازم الـ `General Case` يتقارب ويوصل للـ `Base Case` عشان يوقف الاستدعاء."
      }
    },
    {
      "num": 7,
      "title": "كود دالة المضروب بـ C++ وتتبع التنفيذ (fact)",
      "enTitle": "3.2 Recursive Function — Implementing Factorial & Tracing",
      "explanation": [
        "ده شرح سلايد 7: هنا بنحوّل معادلة المضروب لأول دالة `C++` حقيقية اسمها `fact(int num)` وبنتتبع اللي بيحصل جوه الذاكرة خطوة بخطوة!",
        "الكود مباشر جداً وبيرجم المعادلتين حرفياً: لو `num == 0` ارجع `1` (دي الـ `Base Case`)، غير كده `else` ارجع `num * fact(num - 1)` (دي الـ `General Case`).",
        "بص على الرسمة اللي على يمين السلايد: العنوان تحتها مكتوب `Execution of fact(4)` (ده خطأ مطبعي شهير منقول من سلايدات كتاب Malik)، لكن الرسمة نفسها بتتبع تنفيذ `fact(3)`! بتبدأ من `fact(3)` وتنزل لحد `fact(0)` (مرحلة النزول `Winding`) وبعدين ترجع تضرب النتايج لفوق `1 -> 1 -> 2 -> 6` (مرحلة الرجوع `Unwinding`)."
      ],
      "code": {
        "label": "دالة المضروب العودية في السلايد (Factorial in C++)",
        "lang": "C++",
        "code": "int fact(int num)\n{\n    if (num == 0)\n        return 1;\n    else\n        return num * fact(num - 1);\n}",
        "note": "لاحظ إن الضرب `num * ...` بيحصل في مرحلة الرجوع (`Unwinding`) بعد ما `fact(num - 1)` ترجع قيمتها، مش قبلها!",
        "lines": [
          {
            "code": "int fact(int num)",
            "desc": "دالة بتستقبل عدد صحيح num وترجع مضروبه int"
          },
          {
            "code": "if (num == 0)",
            "desc": "حالة التوقف (Base Case): هل وصلنا للصفر؟"
          },
          {
            "code": "return 1;",
            "desc": "مضروب 0 = 1، نوقف الاستدعاء ونبدأ نرجّع القيم"
          },
          {
            "code": "else",
            "desc": "الحالة العامة (General Case): num أكبر من 0"
          },
          {
            "code": "return num * fact(num - 1);",
            "desc": "نضرب num في مضروب (num - 1) لحد ما نوصل لـ 0"
          }
        ],
        "trace": {
          "cols": [
            "الاستدعاء",
            "الشرط num == 0",
            "القيمة المرجعة"
          ],
          "rows": [
            [
              "fact(4)",
              "false",
              "4 * fact(3) = 4 * 6 = 24"
            ],
            [
              "fact(3)",
              "false",
              "3 * fact(2) = 3 * 2 = 6"
            ],
            [
              "fact(2)",
              "false",
              "2 * fact(1) = 2 * 1 = 2"
            ],
            [
              "fact(1)",
              "false",
              "1 * fact(0) = 1 * 1 = 1"
            ],
            [
              "fact(0)",
              "true (Base Case)",
              "1"
            ]
          ]
        },
        "output": "fact(4) = 24\nfact(0) = 1"
      },
      "easyGuide": {
        "title": "تتبع الـ Call Stack خطوة بخطوة لـ fact(3)",
        "analogy": "اتخيل كل استدعاء كأنه طبق بنحطه فوق التاني في مكدس (`Stack`)، ومينفعش نضرب ونخلص الطبق اللي تحت غير لما نشيل الطبق اللي فوقه الأول (LIFO).",
        "steps": [
          "**النزول (Winding — Push):** `fact(3)` مستنية `3 * fact(2)` ← `fact(2)` مستنية `2 * fact(1)` ← `fact(1)` مستنية `1 * fact(0)`.",
          "**الوصول للأساس (Base Case):** `fact(0)` بتلاقي `num == 0` فترجع `1` فوراً.",
          "**الرجوع (Unwinding — Pop):** `fact(1)` تحسب `1 * 1 = 1` وترجعها ← `fact(2)` تحسب `2 * 1 = 2` وترجعها ← `fact(3)` تحسب `3 * 2 = 6` وترجع `6`."
        ],
        "shortcut": "لحساب `fact(n)` بيتعمل `n + 1` استدعاء (من `n` لحد `0`)، يعني `fact(3)` بيعمل 4 استدعاءات و `fact(4)` بيعمل 5 استدعاءات."
      },
      "complexity": {
        "items": [
          {
            "op": "Recursive fact(n)",
            "time": "O(n)",
            "space": "O(n)"
          }
        ],
        "note": "الوقت `O(n)` لأننا بنعمل `n + 1` استدعاء وكل استدعاء فيه عملية ضرب واحدة `O(1)`، والذاكرة `O(n)` بسبب وجود `n + 1` Stack Frames مفتوحين مع بعض في الـ `Call Stack`."
      },
      "notebook": {
        "title": "C++ Factorial Function & Trace:",
        "lines": [
          {
            "en": "if (num == 0) return 1; else return num * fact(num - 1);",
            "ar": "كود دالة المضروب العودية بـ C++."
          },
          {
            "en": "fact(n) makes (n + 1) total function calls (down to 0).",
            "ar": "استدعاء fact(n) ينشئ (n + 1) إطار في الذاكرة."
          },
          {
            "en": "Time = O(n), Auxiliary Stack Space = O(n).",
            "ar": "التعقيد الزمني O(n) والمساحة في الـ Call Stack هي O(n)."
          }
        ]
      },
      "examSpot": {
        "tag": "Code & Trace",
        "items": [
          {
            "en": "How many calls to fact() are made when calling fact(4)? Answer: 5 calls (4, 3, 2, 1, 0).",
            "ar": "سؤال امتحان متكرر جداً: عدد الاستدعاءات لـ `fact(n)` هو `n + 1` مش `n`!"
          },
          {
            "en": "What happens if you call fact(-1)? Infinite recursion -> Stack Overflow.",
            "ar": "لو مررنا رقم سالب، الشرط `num == 0` عمره ما هيتحقق فالدالة هتدخل في Infinite Recursion."
          }
        ]
      },
      "quiz": {
        "question": "How many total activations (calls) of fact() occur when evaluating fact(5)?",
        "options": [
          "4 calls",
          "5 calls",
          "6 calls",
          "120 calls"
        ],
        "correct": 2,
        "explanation": "الاستدعاءات هي: `fact(5)` ← `fact(4)` ← `fact(3)` ← `fact(2)` ← `fact(1)` ← `fact(0)`، يعني المجموع `5 + 1 = 6` استدعاءات."
      }
    },
    {
      "num": 8,
      "title": "كيف تعمل الدالة العودية في الذاكرة؟ (ملاحظات مهمة جداً)",
      "enTitle": "Recursive Function Notable Comments — Memory & Control Flow",
      "explanation": [
        "ده شرح سلايد 8: كتير من الطلبة بتتلخبط وتقول: \"إزاي المتغير `num` قيمته بتتغير من 3 لـ 2 لـ 1 وفي نفس الوقت لما بنرجع بنلاقيه لسه 3 زي ما هو؟\" السلايد دي بتحل اللغز ده بالكامل!",
        "منطقياً (`logically`)، الدالة العودية كأن عندها عدد لا نهائي من النسخ المستقلة من نفسها. كل استدعاء (`call`) بيتحجزله مساحة خاصة بيه في الـ `Call Stack` (اسمها `Activation Record` أو `Stack Frame`) فيها الكود، والـ `parameters` الخاصة بيه، والـ `local variables` الخاصة بيه لوحده!",
        "لما الاستدعاء الحالي يخلص شغله بالكامل (`must execute completely`)، التحكم (`control`) بيرجع للبيئة اللي نادته (`calling environment` / الاستدعاء السابق)، وبيكمل تنفيذ من النقطة اللي بعد الاستدعاء العودي مباشرة (`immediately following the recursive call`)."
      ],
      "points": [
        {
          "term": "Unlimited number of copies of itself (logically)",
          "desc": "منطقياً بنتخيل إن كل استدعاء بيتعامل مع نسخة جديدة مستقلة تماماً من الدالة، علشان التغيير في استدعاء ميخربش قيم الاستدعاء اللي قبله."
        },
        {
          "term": "Every call has its own: Code, set of parameters, local variables",
          "desc": "كل استدعاء ليه `Stack Frame` خاص بيه في الذاكرة يحفظ قيم الـ `parameters` والمتغيرات المحلية بتاعته وعنوان الرجوع (`Return Address`)."
        },
        {
          "term": "Control goes back to calling environment (previous call)",
          "desc": "الاستدعاء الداخلي لازم يخلص تماماً قبل ما نرجع للي نداه، والرجوع بيكون للسطر التالي مباشرة للاستدعاء العودي."
        }
      ],
      "easyGuide": {
        "title": "إزاي الـ RAM بتفصل بين استدعاءات نفس الدالة؟",
        "analogy": "تخيل عندك كتاب واحد (كود الدالة)، لكن في 4 طلبة بيقرأوه، كل طالب معاه كراسة خاصة بيه (`Stack Frame`) بيكتب فيها أرقامه وعلامة وصل لصفحة كام (`Return Address`).",
        "steps": [
          "كل ما الدالة تنده نفسها، نظام التشغيل بيعمل `Push` لـ `Stack Frame` جديد في الـ `Call Stack`.",
          "الـ Frame الجديد فيه نسخ منفصلة من الـ `parameters` والـ `local variables` — مش مشتركة مع الاستدعاء القديم.",
          "أول ما الاستدعاء ينفذ `return`، الـ Frame بتاعه بيتمسح (`Pop`)، والبرنامج يكمّل في الـ Frame اللي تحته من مكان ما وقف بالظبط."
        ],
        "shortcut": "كل استدعاء = كراسة مستقلة في الـ `Call Stack` (Parameters + Local Vars + Return Address)."
      },
      "depth": {
        "title": "تصحيح معماري مهم: الكود نفسه بيتنسخ في الذاكرة؟",
        "paragraphs": [
          "لاحظ إن السلايد قالت `(logically)` — يعني \"منطقياً\" عشان تسهّل الفهم والتتبع على الورق بنتخيل إن كل استدعاء معاه نسخة من الكود والمتغيرات.",
          "فعلياً في الذاكرة (`Physically`)، كود الدالة (`Machine Code`) بيتخزن مرة واحدة بس في منطقة الـ `Code/Text Segment`، واللي بيتكرر فعلاً مع كل استدعاء في الـ `Call Stack` هو البيانات فقط: الـ `Parameters` والـ `Local Variables` والـ `Return Address`!"
        ]
      },
      "notebook": {
        "title": "How Recursive Calls Work in Memory:",
        "lines": [
          {
            "en": "Logically, a recursive function has unlimited copies of itself.",
            "ar": "منطقياً للدالة العودية عدد غير محدود من النسخ."
          },
          {
            "en": "Each call has its own parameters, local variables, and return info.",
            "ar": "كل استدعاء يملك معاملاته ومتغيراته المحلية المستقلة."
          },
          {
            "en": "Control resumes in the previous call immediately after the recursive call.",
            "ar": "يعود التنفيذ للاستدعاء السابق مباشرة بعد سطر الاستدعاء العودي."
          }
        ]
      },
      "examSpot": {
        "tag": "Memory Model · True/False",
        "items": [
          {
            "en": "Every recursive call has its own set of parameters and local variables.",
            "ar": "نقطة أساسية في الصح والغلط: المتغيرات المحلية والـ parameters مش مشتركة بين الاستدعاءات!"
          },
          {
            "en": "Execution in previous call resumes immediately following the recursive call.",
            "ar": "مفتاح حل مسائل تتبع الطباعة (زي طباعة قبل وبعد الاستدعاء العودي)."
          }
        ]
      }
    },
    {
      "num": 9,
      "title": "أنواع الاستدعاء الذاتي: المباشر، غير المباشر، والذيل (Direct, Indirect & Tail)",
      "enTitle": "3.2.1 Direct, Indirect, and Tail Recursion",
      "explanation": [
        "ده شرح سلايد 9: مش كل الـ `Recursion` شكل واحد! السلايد دي بتعرفنا على 3 تصنيفات أساسية للدوال العودية لازم تفرق بينهم كويس جداً.",
        "أول نوع هو `Direct Recursion` (الاستدعاء المباشر): الدالة `A` بتنده على نفسها `A` مباشرة زي دالة `fact()`. تاني نوع هو `Indirect Recursion` (الاستدعاء غير المباشر): الدالة `A` بتنده الدالة `B`، والدالة `B` بتنده الدالة `A` (أو عبر سلسلة دوال `A -> B -> C -> A`). ده محتاج نفس التحليل وتحديد الـ `Base Cases` لكن تتبعه أصعب وممل شوية (`Tracing can be tedious`).",
        "تالت نوع مهم جداً في الامتحانات والـ Compilers هو `Tail Recursive Function` (الاستدعاء الذيل): وده لما يكون الاستدعاء العودي هو آخر جملة تتنفذ في الدالة (`Last statement executed: the recursive call`) بدون أي عمليات حسابية معلّقة بعده!"
      ],
      "code": {
        "label": "مثال توضيحي بـ C++ للفرق بين Direct و Indirect و Tail Recursion",
        "lang": "C++",
        "code": "// 1. Direct (NOT tail, because multiplication happens AFTER return)\nint fact(int n) {\n    if (n == 0) return 1;\n    return n * fact(n - 1);\n}\n\n// 2. Tail Recursive (last executed statement IS the recursive call)\nvoid printDown(int n) {\n    if (n == 0) return;\n    cout << n << \" \";\n    printDown(n - 1); // nothing left to do after this!\n}\n\n// 3. Indirect Recursion (funcA <-> funcB)\nvoid funcA(int n) { if (n > 0) funcB(n - 1); }\nvoid funcB(int n) { if (n > 0) funcA(n - 1); }",
        "note": "خد بالك: دالة `fact(n)` اللي في سلايد 7 **ليست** `Tail Recursive` لأن بعد ما `fact(n - 1)` بترجع، لسه فاضل عملية الضرب `n *`!",
        "lines": [
          {
            "code": "int fact(int n) {",
            "desc": "استدعاء مباشر (Direct): الدالة بتنادي نفسها، لكن الضرب بيحصل بعد ما ترجع"
          },
          {
            "code": "if (n == 0) return 1;",
            "desc": "حالة التوقف عند n == 0"
          },
          {
            "code": "return n * fact(n - 1);",
            "desc": "ليست Tail لأن الضرب في n لسه مستني نتيجة fact(n-1)"
          },
          {
            "code": "void printDown(int n) {",
            "desc": "استدعاء ذيلي (Tail Recursive): آخر عملية هي النداء نفسه"
          },
          {
            "code": "if (n == 0) return;",
            "desc": "شرط التوقف لما n توصل لصفر"
          },
          {
            "code": "cout << n << \" \";",
            "desc": "اطبع الرقم الأول قبل الاستدعاء"
          },
          {
            "code": "printDown(n - 1); // nothing left to do after this!",
            "desc": "مفيش أي عملية بعد النداء، فالمترجم يقدر يحسنها لحلقة"
          },
          {
            "code": "void funcA(int n) { if (n > 0) funcB(n - 1); }",
            "desc": "استدعاء غير مباشر (Indirect): A بتنادي B"
          },
          {
            "code": "void funcB(int n) { if (n > 0) funcA(n - 1); }",
            "desc": "و B بترجع تنادي A لحد ما n تبقى 0"
          }
        ]
      },
      "easyGuide": {
        "title": "الاختبار السريع لـ Tail Recursion",
        "analogy": "اسأل نفسك: \"هل الاستدعاء العودي لو خلّص، الدالة الحالية عندها أي شغل تاني تعمله ولا هتعمل `return` فوراً؟\"",
        "steps": [
          "بص على السطر اللي فيه الاستدعاء العودي: لو مكتوب `return f(n - 1);` لوحدها ← ده `Tail Recursion`.",
          "لو مكتوب `return n * f(n - 1);` أو `return f(n - 1) + f(n - 2);` ← ده **مش** `Tail` لأن لسه في ضرب أو جمع بعد الرجوع!",
          "لو في `cout << x;` بعد الاستدعاء العودي (زي `reversePrint`) ← ده **مش** `Tail` لأن لسه في طباعة بعد الرجوع!"
        ],
        "shortcut": "`Tail Recursive` = الاستدعاء الذاتي هو آخر حاجة بتتنفذ حرفياً بدون أي عمليات معلّقة بعده."
      },
      "notebook": {
        "title": "Types of Recursion (3.2.1):",
        "lines": [
          {
            "en": "Direct Recursion: Function calls itself directly.",
            "ar": "مباشر: الدالة تستدعي نفسها مباشرة."
          },
          {
            "en": "Indirect Recursion: Function calls another function that eventually calls the original.",
            "ar": "غير مباشر: دالة تستدعي أخرى وتعود السلسلة لاستدعاء الأولى."
          },
          {
            "en": "Tail Recursion: The recursive call is the very last statement executed.",
            "ar": "الذيل: الاستدعاء العودي هو آخر جملة تُنفذ فعلياً في الدالة."
          }
        ]
      },
      "examSpot": {
        "tag": "High Yield · Exam Trap",
        "items": [
          {
            "en": "Is fact(n) = n * fact(n-1) tail recursive? NO! Multiplication executes after the recursive call.",
            "ar": "أشهر فخ في الامتحانات: `return n * fact(n-1)` مش Tail Recursion لأن الضرب هو آخر عملية بتتنفذ!"
          },
          {
            "en": "Tail recursion can easily be converted into a simple loop (or optimized by compiler TCO).",
            "ar": "ميزة الـ Tail Recursion إنه سهل جداً تحويله لـ `while` loop بدون ما يحتاج `Stack` إضافي."
          }
        ]
      },
      "quiz": {
        "question": "Which of the following correctly describes a Tail Recursive function?",
        "options": [
          "A function that calls another function which calls it back",
          "A function that has no base case",
          "A function in which the recursive call is the last statement executed",
          "A function that makes two recursive calls in one return statement"
        ],
        "correct": 2,
        "explanation": "الـ `Tail Recursive Function` هي الدالة اللي بيكون فيها الاستدعاء العودي هو آخر جملة تُنفذ فعلياً بدون أي عمليات حسابية أو طباعة بعد رجوعه."
      }
    },
    {
      "num": 10,
      "title": "الاستدعاء اللانهائي وامتلاء الذاكرة (Infinite Recursion)",
      "enTitle": "3.2.2 Infinite Recursion & Stack Overflow",
      "explanation": [
        "ده شرح سلايد 10: إيه اللي يحصل لو نسيت تحط `Base Case`، أو كتبت الـ `General Case` غلط بحيث عمره ما يوصل للـ `Base Case` (زي إنك تنادي `fact(-5)` أو تكتب `fact(num + 1)` بدل `num - 1`)؟ هنا بنقع في كارثة اسمها `Infinite Recursion`!",
        "نظرياً (`in theory`) الدالة دي المفروض تفضل شغالة للأبد لأن كل استدعاء بيولّد استدعاء تاني بلا توقف. لكن عملياً الكلام ده مستحيل يحصل على جهاز كمبيوتر حقيقي!",
        "ليه؟ لأن كل استدعاء بيستهلك مساحة من ذاكرة النظام (`System Memory`) لحفظ المتغيرات المحلية والـ `formal parameters` ومعلومات الرجوع للـ `caller`. وبما إن ذاكرة الجهاز محدودة (`Finite system memory`)، البرنامج هيفضل يملى الـ `Call Stack` لحد ما الذاكرة تخلص ويحصل إنهاء غير طبيعي للبرنامج (`Abnormal termination` / `Stack Overflow`)."
      ],
      "points": [
        {
          "term": "Occurs if every recursive call results in another recursive call",
          "desc": "يحدث عند غياب الـ `Base Case` أو عدم وصول الـ `General Case` إليه أبداً."
        },
        {
          "term": "Call requirements for recursive functions",
          "desc": [
            "حجز مساحة من الـ `System Memory` للمتغيرات المحلية (`local variables`) والمعاملات (`formal parameters`).",
            "حفظ معلومات العودة (`Return Address`) لنقل التحكم مرة أخرى للاستدعاء الصحيح."
          ]
        },
        {
          "term": "Finite system memory -> Abnormal termination",
          "desc": "على عكس الـ `Infinite Loop` اللي ممكن تلف للأبد من غير ما تملى الذاكرة، الـ `Infinite Recursion` بيخلص الذاكرة ويعمل Crash (`Stack Overflow`)."
        }
      ],
      "easyGuide": {
        "title": "الفرق بين Infinite Loop و Infinite Recursion",
        "analogy": "الـ `Infinite Loop` زي واحد بيلف في مكانه مش بيشيل شنط زيادة، إنما الـ `Infinite Recursion` زي واحد كل لفة بيشيل شنطة جديدة فوق كتفه لحد ما يقع على الأرض!",
        "steps": [
          "في الـ `Infinite Loop` (`while(true)`): مش بنحجز Stack Frames جديدة، فالجهاز بيعلق بس مش بيخلص الـ Stack.",
          "في الـ `Infinite Recursion`: كل استدعاء بيحجز Frame جديد في الـ `Call Stack`.",
          "النتيجة الحتمية: امتلاء الـ Stack (`Stack Overflow`) وتوقف البرنامج بشكل غير طبيعي (`Abnormal Termination`)."
        ],
        "shortcut": "`Infinite Recursion` = استهلاك مستمر للـ `Call Stack` ← نفاد الذاكرة ← `Abnormal Termination`."
      },
      "notebook": {
        "title": "Infinite Recursion (3.2.2):",
        "lines": [
          {
            "en": "Occurs when every recursive call triggers another recursive call.",
            "ar": "يحدث عندما يؤدي كل استدعاء عودي لاستدعاء جديد بلا توقف."
          },
          {
            "en": "Each call uses memory for local vars, parameters, and return info.",
            "ar": "كل استدعاء يستهلك ذاكرة للمتغيرات والمعاملات ومعلومات الرجوع."
          },
          {
            "en": "Because memory is finite, it terminates abnormally (Stack Overflow).",
            "ar": "بسبب محدودية الذاكرة ينتهي البرنامج بشكل غير طبيعي (Stack Overflow)."
          }
        ]
      },
      "examSpot": {
        "tag": "Concept & Runtime Error",
        "items": [
          {
            "en": "Does an infinite recursive function really run forever on a computer? NO — it runs until memory runs out, causing abnormal termination.",
            "ar": "سؤال نظري وصح وغلط مشهور: نظرياً للأبد، لكن عملياً بيتوقف بـ Abnormal Termination لما الذاكرة تخلص."
          }
        ]
      },
      "quiz": {
        "question": "What actually happens when an infinite recursive function executes on a computer with finite memory?",
        "options": [
          "It executes forever without consuming additional memory",
          "The compiler automatically inserts a base case at runtime",
          "It runs until the system runs out of memory and terminates abnormally",
          "It automatically converts into a while loop"
        ],
        "correct": 2,
        "explanation": "بسبب إن كل استدعاء بيحجز مساحة في الـ `Call Stack` والذاكرة محدودة (`Finite memory`)، الاستدعاء اللانهائي بيفضل يستهلك الذاكرة لحد ما تخلص ويحصل `Abnormal Termination` (`Stack Overflow`)."
      }
    },
    {
      "num": 11,
      "title": "الخطوات الأربع لتصميم أي دالة عودية (Design Requirements)",
      "enTitle": "3.2.3 Requirements to Design a Recursive Function",
      "explanation": [
        "ده شرح سلايد 11: لو جالك في الامتحان أو الشغل مسألة وقالك \"اكتب دالة عودية تحل المشكلة دي\"، تبدأ تفكر إزاي من غير ما تتوه؟ السلايد دي بتديك الوصفة الجاهزة في 4 خطوات مرتبين.",
        "أولاً افهم المطلوب من المشكلة كويس (`Understand problem requirements`). ثانياً حدد الشروط الحدية (`Determine limiting conditions`) زي حجم المصفوفة أو إن الرقم ميكونش سالب أو إن القائمة متكونش فاضية.",
        "تالتاً حدد حالات الأساس (`Base Cases`) واكتب الحل المباشر لكل واحدة منهم. رابعاً صيغ الحالة العامة (`General Cases`) بحيث تصغّر المشكلة لنسخة أصغر من نفسها وتضمن إنك هتوصل للـ `Base Case`."
      ],
      "points": [
        {
          "term": "1. Understand problem requirements",
          "desc": "فهم المدخلات (`Inputs`) والمخرجات (`Outputs`) والهدف الدقيق من المسألة قبل كتابة أي سطر كود."
        },
        {
          "term": "2. Determine limiting conditions",
          "desc": "تحديد الحدود والقيود (زي `n >= 0` في المضروب، أو `lowerIndex <= upperIndex` في المصفوفة، أو `current != NULL` في القائمة المتصلة)."
        },
        {
          "term": "3. Identify base cases, providing direct solution to each base case",
          "desc": "تحديد أبسط حالة (أو حالات) للمشكلة وإعطاء إجابتها المباشرة بدون استدعاء ذاتي."
        },
        {
          "term": "4. Identify general cases, providing solution in terms of smaller versions",
          "desc": "تقليص حجم المشكلة في كل خطوة (مثلاً `n - 1` أو `lowerIndex + 1` أو `current->link`) حتى تصل حتماً للـ `Base Case`."
        }
      ],
      "notebook": {
        "title": "4 Steps to Design a Recursive Function:",
        "lines": [
          {
            "en": "1. Understand problem requirements.",
            "ar": "1. فهم متطلبات المشكلة."
          },
          {
            "en": "2. Determine limiting conditions.",
            "ar": "2. تحديد الشروط والقيود الحدية."
          },
          {
            "en": "3. Identify base cases with direct solutions.",
            "ar": "3. تحديد حالات الأساس وحلولها المباشرة."
          },
          {
            "en": "4. Identify general cases in terms of smaller versions.",
            "ar": "4. صياغة الحالات العامة بدلالة نسخ أصغر من المشكلة."
          }
        ]
      },
      "examSpot": {
        "tag": "Written Question",
        "items": [
          {
            "en": "Q: List the requirements (steps) to design a recursive function.",
            "ar": "سؤال مقالي/تعداد مباشر جداً من السلايد — احفظ الأربع خطوات بالترتيب."
          }
        ]
      }
    },
    {
      "num": 12,
      "title": "فاصل: الأمثلة الكلاسيكية على الاستدعاء الذاتي",
      "enTitle": "3.3 Classic Recursive Examples",
      "explanation": [
        "ده شرح سلايد 12: دي سلايد فاصل بتفتح القسم الثالث والأمتع في المحاضرة: `3.3 Classic Recursive Examples`.",
        "في القسم ده هنطبق القواعد الأربع اللي لسه متعلمينها على 3 أمثلة مشهورة جداً وبتيجي دايماً في امتحانات هياكل البيانات: متتالية فيبوناتشي (`Fibonacci Number`)، إيجاد أكبر عنصر في مصفوفة (`Largest Element in an Array`)، وطباعة قائمة متصلة بالعكس (`Print a Linked List in Reverse Order`)."
      ],
      "points": [
        {
          "term": "3.3 Classic Recursive Examples",
          "desc": "بداية التطبيقات العملية على الاستدعاء الذاتي: من الأرقام الرياضية إلى هياكل البيانات (`Arrays` و `Linked Lists`)."
        }
      ],
      "notebook": {
        "title": "Section 3.3 Roadmap — Classic Examples:",
        "lines": [
          {
            "en": "3.3.1 Fibonacci Number (rFibNum) — Multiple recursive calls.",
            "ar": "فيبوناتشي: مثال على استدعاء عودي مزدوج (شجرة استدعاءات)."
          },
          {
            "en": "3.3.2 Largest Element in an Array — Recursion on arrays.",
            "ar": "أكبر عنصر في مصفوفة: تطبيق الاستدعاء على المصفوفات."
          },
          {
            "en": "3.3.3 Reverse Print Linked List — Unwinding order magic.",
            "ar": "طباعة Linked List بالعكس: استغلال ترتيب الرجوع من الـ Stack."
          }
        ]
      }
    },
    {
      "num": 13,
      "title": "المثال الأول: متتالية فيبوناتشي ودالة rFibNum",
      "enTitle": "3.3.1 Fibonacci Number — Problem Definition",
      "explanation": [
        "ده شرح سلايد 13: بنبدأ بأشهر متتالية في الرياضيات وعلوم الحاسب وهي متتالية فيبوناتشي (`Fibonacci Sequence`): `1, 1, 2, 3, 5, 8, 13, 21, 34, ...`.",
        "القاعدة بتاعتها بسيطة جداً: بنديك أول رقمين (`a1` و `a2`)، وأي رقم بعد كده (لما `n >= 3`) بيساوي مجموع الرقمين اللي قبله مباشرة: `a_n = a_{n-1} + a_{n-2}`.",
        "السلايد هنا بتقدم نسخة أعم وأذكى شوية (دالة `rFibNum`): بدل ما تثبّت أول رقمين على `1, 1` بس، الدالة بتستقبل 3 معاملات (`Parameters`): الرقم الأول `a`، الرقم الثاني `b`، ورقم الترتيب المطلوب `n`، وبترجعلك الرقم رقم `n` في المتتالية اللي بتبدأ بـ `a` و `b`!"
      ],
      "points": [
        {
          "term": "Sequence: 1, 1, 2, 3, 5, 8, 13, 21, 34 ...",
          "desc": "كل عنصر بدءاً من العنصر الثالث يساوي مجموع العنصرين السابقين له (`1+1=2`, `1+2=3`, `2+3=5`, ...)."
        },
        {
          "term": "an = an-1 + an-2 (for n >= 3)",
          "desc": "العلاقة التكرارية (`Recurrence Relation`) لفيبوناتشي: بتعتمد على خطوتين لورا، وعلشان كده هنحتاج **حالتين أساس** (`n == 1` و `n == 2`)."
        },
        {
          "term": "Recursive function: rFibNum(a, b, n)",
          "desc": "دالة عامة بتاخد 3 معاملات: أول عددين في المتتالية (`a`, `b`) والرتبة المطلوبة `n`، وبترجع العنصر رقم `n`."
        }
      ],
      "notebook": {
        "title": "Fibonacci Sequence & rFibNum Parameters:",
        "lines": [
          {
            "en": "Standard sequence: 1, 1, 2, 3, 5, 8, 13, 21, 34...",
            "ar": "المتتالية القياسية تبدأ بـ 1 و 1 وكل حد = مجموع السابقين."
          },
          {
            "en": "Formula: a_n = a_(n-1) + a_(n-2) for n >= 3.",
            "ar": "القانون العام لأي حد بدءاً من الثالث."
          },
          {
            "en": "rFibNum(a, b, n) takes first two terms (a, b) and desired position n.",
            "ar": "الدالة rFibNum تستقبل أول حدين (a, b) والترتيب المطلوب n."
          }
        ]
      },
      "examSpot": {
        "tag": "Parameters & Base Cases",
        "items": [
          {
            "en": "Why does rFibNum need TWO base cases (n == 1 and n == 2)? Because a_n depends on both (n-1) and (n-2).",
            "ar": "لو كان فيه Base Case واحد بس (`n == 1`)، لما نحسب `n == 2` هينادي `n - 2 = 0` ويكمل للسالب للأبد!"
          }
        ]
      },
      "quiz": {
        "question": "In a generalized Fibonacci sequence starting with a = 2 and b = 3, what is the 5th number in the sequence?",
        "options": [
          "5",
          "8",
          "11",
          "13"
        ],
        "correct": 3,
        "explanation": "نحسب الحدود بالترتيب: الأول `2`، الثاني `3`، الثالث `2+3=5`، الرابع `3+5=8`، الخامس `5+8=13`."
      }
    },
    {
      "num": 14,
      "title": "بناء منطق حساب حدود فيبوناتشي خطوة بخطوة",
      "enTitle": "3.3.1 Fibonacci Number (Cont.) — Step-by-Step Intuition",
      "explanation": [
        "ده شرح سلايد 14: هنا السلايد بتمهّد لنا للخوارزمية عن طريق توضيح إزاي بنبني الحد التالت والرابع بشكل عودي.",
        "الحد الثالث (`Third Fibonacci number`) هو ببساطة مجموع أول حدين (`First + Second`)، ودول إحنا عارفينهم مباشرة (`a` و `b`).",
        "أما الحد الرابع (`Fourth Fibonacci number`) فهو مجموع الحد الثاني والحد الثالث؛ وعشان نجيب الحد الرابع، بنجيب الثاني مباشرة (`b`)، وبنجيب الثالث بالقاعدة اللي قبلها (الأول + الثاني)، وبعدين نجمعهم مع بعض."
      ],
      "points": [
        {
          "term": "Third Fibonacci number = Sum of first two Fibonacci numbers",
          "desc": "الحد رقم 3 = الحد رقم 2 + الحد رقم 1 (`a3 = a2 + a1`)."
        },
        {
          "term": "Fourth Fibonacci number = Sum of second and third Fibonacci numbers",
          "desc": "الحد رقم 4 = الحد رقم 3 + الحد رقم 2 (`a4 = a3 + a2`)."
        }
      ],
      "easyGuide": {
        "title": "مثال بالأرقام على بداية (a=2, b=3)",
        "analogy": "زي ما تكون بتبني سلم كل درجة فيه بتساوي مجموع الدرجتين اللي تحتها مباشرة.",
        "steps": [
          "الحد 1 = `2` (مباشرة `a`)، الحد 2 = `3` (مباشرة `b`).",
          "الحد 3 = الحد 2 + الحد 1 = `3 + 2 = 5`.",
          "الحد 4 = الحد 3 + الحد 2 = `5 + 3 = 8`."
        ],
        "shortcut": "كل حد يعتمد على جمع الناتجين اللي قبله مباشرة (`n-1` و `n-2`)."
      },
      "notebook": {
        "title": "Building Fibonacci Terms:",
        "lines": [
          {
            "en": "3rd term = 2nd term + 1st term.",
            "ar": "الحد الثالث = الثاني + الأول."
          },
          {
            "en": "4th term = 3rd term + 2nd term.",
            "ar": "الحد الرابع = الثالث + الثاني."
          }
        ]
      }
    },
    {
      "num": 15,
      "title": "المعادلة العودية الرسمية لـ rFibNum (Equation 6-3)",
      "enTitle": "3.3.1 Fibonacci Number (Cont.) — Recursive Algorithm (Eq. 6-3)",
      "explanation": [
        "ده شرح سلايد 15: هنا بنكتب الصيغة الرياضية الكاملة (`Equation 6-3`) اللي بتلخّص خوارزمية `rFibNum(a, b, n)` في 3 فروع واضحة.",
        "الفرع الأول (`Base Case 1`): لو `n = 1` الناتج هو `a` (أول رقم). الفرع الثاني (`Base Case 2`): لو `n = 2` الناتج هو `b` (تاني رقم).",
        "الفرع الثالث (`General Case`): لو `n > 2`، الناتج هو `rFibNum(a, b, n - 1) + rFibNum(a, b, n - 2)`. لاحظ إن هنا في **استدعاءين عوديين** في نفس السطر (`Binary / Tree Recursion`)، وده اللي هيخلي تتبع التنفيذ على شكل شجرة مش خط مستقيم زي المضروب!"
      ],
      "points": [
        {
          "term": "a denotes first Fibonacci number, b denotes second, n denotes nth",
          "desc": "معاني المعاملات التلاتة: `a` و `b` بيفضلوا ثابتين في كل الاستدعاءات، واللي بيصغر بس هو `n`."
        },
        {
          "term": "Equation 6-3: Base Cases (n = 1 -> a, n = 2 -> b)",
          "desc": "وجود حالتين أساس بيضمن إن لا `n - 1` ولا `n - 2` يعدّوا الصفر أبداً طول ما `n >= 1`."
        },
        {
          "term": "Equation 6-3: General Case (n > 2)",
          "desc": "`rFibNum(a, b, n - 1) + rFibNum(a, b, n - 2)` — استدعاء مزدوج (`Two recursive calls`)."
        }
      ],
      "depth": {
        "title": "ليه a و b مش بيتغيروا في المعادلة دي؟",
        "paragraphs": [
          "في النسخة دي من الدالة (`rFibNum(a, b, n)`), المتغيرين `a` و `b` بيمثلوا \"بذرة المتتالية\" (الحد الأول والثاني)، فبنفضل نمررهم زي ما هم عشان لما الشجرة تنزل للأوراق (`n == 1` أو `n == 2`) تلاقي قيم `a` و `b` جاهزة وترجعها.",
          "طبعاً ده بيخلي نفس القيم تتحسب أكتر من مرة (زي ما هنشوف في سلايد 17 إن `rFibNum(2, 3, 2)` بتتحسب مرتين!)، وده سبب بطء النسخة العودية الساذجة لفيبوناتشي."
        ],
        "formula": "rFibNum(a, b, n) = a (n=1) | b (n=2) | rFibNum(a,b,n-1) + rFibNum(a,b,n-2) (n>2)"
      },
      "notebook": {
        "title": "Recursive Definition of rFibNum (Eq. 6-3):",
        "lines": [
          {
            "en": "If n == 1 -> return a  (Base Case 1).",
            "ar": "لو n = 1 يرجع a (حالة الأساس الأولى)."
          },
          {
            "en": "If n == 2 -> return b  (Base Case 2).",
            "ar": "لو n = 2 يرجع b (حالة الأساس الثانية)."
          },
          {
            "en": "If n > 2 -> return rFibNum(a, b, n-1) + rFibNum(a, b, n-2).",
            "ar": "لو n > 2 يجمع استدعاء (n-1) واستدعاء (n-2)."
          }
        ]
      },
      "examSpot": {
        "tag": "Equation 6-3",
        "items": [
          {
            "en": "rFibNum uses TWO base cases (n == 1 and n == 2) and TWO recursive calls in the general case.",
            "ar": "احفظ الصيغة الرياضية `Equation 6-3` كويس لأنها بتيجي كتابة أو تكملة كود."
          }
        ]
      }
    },
    {
      "num": 16,
      "title": "كود دالة فيبوناتشي بـ C++ (rFibNum) وتحليل تعقيدها",
      "enTitle": "3.3.1 Fibonacci Number (Cont.) — C++ Implementation",
      "explanation": [
        "ده شرح سلايد 16: هنا بنحوّل `Equation 6-3` مباشرة لكود `C++` واضح ونضيف (الموجود في الكتاب صفحة 368).",
        "بص على هيكل الـ `if / else if / else`: أول شرط `if (n == 1) return a;`، تاني شرط `else if (n == 2) return b;`، وآخر فرع `else return rFibNum(a, b, n - 1) + rFibNum(a, b, n - 2);`.",
        "الكود شكله قصير وجميل جداً في القراءة، لكن فيه عيب خطير في الأداء لازم تكون فاهمه كطالب هياكل بيانات: لأن كل استدعاء بيتفرع لاثنين، عدد الاستدعاءات بيكبر بشكل أُسّي `O(2^n)`!"
      ],
      "code": {
        "label": "دالة فيبوناتشي العودية في السلايد (rFibNum in C++)",
        "lang": "C++",
        "code": "int rFibNum(int a, int b, int n)\n{\n    if (n == 1)\n        return a;\n    else if (n == 2)\n        return b;\n    else\n        return rFibNum(a, b, n - 1) + rFibNum(a, b, n - 2);\n}",
        "note": "خد بالك: الدالة دي **ليست** `Tail Recursive` لأن عملية الجمع `+` بتتم بعد انتهاء الاستدعاءين العوديين.",
        "lines": [
          {
            "code": "int rFibNum(int a, int b, int n)",
            "desc": "دالة فيبوناتشي: a أول حد، b تاني حد، n ترتيب الحد المطلوب"
          },
          {
            "code": "if (n == 1)",
            "desc": "حالة التوقف الأولى: لو مطلوب أول حد"
          },
          {
            "code": "return a;",
            "desc": "ارجع القيمة الأولى a مباشرة"
          },
          {
            "code": "else if (n == 2)",
            "desc": "حالة التوقف الثانية: لو مطلوب تاني حد"
          },
          {
            "code": "return b;",
            "desc": "ارجع القيمة الثانية b مباشرة"
          },
          {
            "code": "else",
            "desc": "الحالة العامة لأي n >= 3"
          },
          {
            "code": "return rFibNum(a, b, n - 1) + rFibNum(a, b, n - 2);",
            "desc": "فرعين استدعاء لكل خطوة (تعقيد أسي O(2^n))"
          }
        ],
        "trace": {
          "cols": [
            "الاستدعاء",
            "يتفك إلى",
            "الناتج"
          ],
          "rows": [
            [
              "rFibNum(2, 5, 1)",
              "Base Case (n == 1)",
              "2"
            ],
            [
              "rFibNum(2, 5, 2)",
              "Base Case (n == 2)",
              "5"
            ],
            [
              "rFibNum(2, 5, 3)",
              "fib(2) + fib(1) = 5 + 2",
              "7"
            ],
            [
              "rFibNum(2, 5, 4)",
              "fib(3) + fib(2) = 7 + 5",
              "12"
            ]
          ]
        },
        "output": "rFibNum(2, 5, 4) = 12"
      },
      "complexity": {
        "items": [
          {
            "op": "Naive Recursive rFibNum(a, b, n)",
            "time": "O(2^n)",
            "space": "O(n)"
          },
          {
            "op": "Iterative Fibonacci (for comparison)",
            "time": "O(n)",
            "space": "O(1)"
          }
        ],
        "note": "رغم إن عدد الاستدعاءات أُسّي `O(2^n)` بسبب تكرار الحسابات، أقصى عمق للـ `Call Stack` في أي لحظة هو `O(n)` فقط (لأن الفرع الشمال بيخلص ويتعمله `Pop` قبل ما الفرع اليمين يبدأ!)."
      },
      "notebook": {
        "title": "rFibNum C++ Code & Complexity:",
        "lines": [
          {
            "en": "Base cases: n==1 returns a; n==2 returns b.",
            "ar": "حالات الأساس: n==1 ترجع a، و n==2 ترجع b."
          },
          {
            "en": "Time Complexity: O(2^n) due to redundant recomputations.",
            "ar": "الوقت O(2^n) بسبب إعادة حساب نفس القيم مراراً."
          },
          {
            "en": "Space Complexity: O(n) maximum recursion stack depth.",
            "ar": "الذاكرة O(n) وهي أقصى عمق في الـ Call Stack."
          }
        ]
      },
      "examSpot": {
        "tag": "Complexity Favorite",
        "items": [
          {
            "en": "Naive recursive Fibonacci takes O(2^n) time and O(n) stack space.",
            "ar": "سؤال امتحان كلاسيكي جداً: فرق بين الوقت `O(2^n)` والـ Space اللي هو `O(n)` مش `O(2^n)`!"
          }
        ]
      },
      "quiz": {
        "question": "What are the time and space complexities of the naive recursive function rFibNum(a, b, n)?",
        "options": [
          "Time O(n), Space O(1)",
          "Time O(n), Space O(n)",
          "Time O(2^n), Space O(n)",
          "Time O(2^n), Space O(2^n)"
        ],
        "correct": 2,
        "explanation": "الوقت أُسّي `O(2^n)` لأن كل استدعاء بيتفرع لاتنين، لكن المساحة في الـ `Call Stack` هي أقصى عمق للشجرة في لحظة واحدة وهو `O(n)`."
      }
    },
    {
      "num": 17,
      "title": "تتبع شجرة التنفيذ لـ rFibNum(2, 3, 4)",
      "enTitle": "3.3.1 Fibonacci Number (Cont.) — Execution of rFibNum(2, 3, 4)",
      "explanation": [
        "ده شرح سلايد 17: السلايد دي بتورينا رسمة تتبع كاملة (`Recursion Tree`) لتنفيذ الاستدعاء `rFibNum(2, 3, 4)`. هنا أول رقم `a = 2` وتاني رقم `b = 3` ومحتاجين الرقم الرابع (`n = 4`).",
        "بص على الشجرة من فوق لتحت: `rFibNum(2, 3, 4)` بتحتاج تجمع حاجتين: الشمال `rFibNum(2, 3, 3)` واليمين `rFibNum(2, 3, 2)`. أول حاجة بتتنفذ هي الفرع الشمال `rFibNum(2, 3, 3)`، اللي بدوره بيتفرع لـ `rFibNum(2, 3, 2)` (يرجع `b = 3`) + `rFibNum(2, 3, 1)` (يرجع `a = 2`)، فيرجع مجموعهم `5`.",
        "بعدها بيتنفذ الفرع اليمين من الجذر وهو `rFibNum(2, 3, 2)` وده `Base Case` بيرجع `b = 3`. أخيراً الجذر بيجمع `5 + 3` ويرجع الناتج النهائي `8`! عدّ الصناديق في الرسمة: هتلاقيهم 5 استدعاءات بالظبط."
      ],
      "points": [
        {
          "term": "Root Call: rFibNum(2, 3, 4)",
          "desc": "ينقسم إلى `rFibNum(2, 3, 3) + rFibNum(2, 3, 2)`."
        },
        {
          "term": "Left Subtree: rFibNum(2, 3, 3)",
          "desc": "ينقسم إلى `rFibNum(2, 3, 2)` (ترجع `3`) + `rFibNum(2, 3, 1)` (ترجع `2`) ← يرجع `3 + 2 = 5`."
        },
        {
          "term": "Right Subtree: rFibNum(2, 3, 2)",
          "desc": "حالة أساس مباشرة (`n == 2`) ← يرجع `b = 3`. ولاحظ إنها اتحسبت للمرة التانية!"
        },
        {
          "term": "Final Result & Total Calls",
          "desc": "الجذر يرجع `5 + 3 = 8`، بإجمالي **5 استدعاءات** (منهم 3 حالات أساس و 2 استدعاءين عامين)."
        }
      ],
      "easyGuide": {
        "title": "خطوات تتبع rFibNum(2, 3, 4) على الورق في الامتحان",
        "analogy": "دايماً خلّص الفرع الشمال للآخر قبل ما تروح للفرع اليمين (Depth-First Left-to-Right).",
        "steps": [
          "ابدأ بـ `rFibNum(2,3,4)` ← ادخل شمال على `rFibNum(2,3,3)`.",
          "من `rFibNum(2,3,3)` ← ادخل شمال على `rFibNum(2,3,2)` (ترجع `3`) ثم يمين على `rFibNum(2,3,1)` (ترجع `2`).",
          "ارجع لـ `rFibNum(2,3,3)`: اجمع `3 + 2 = 5` وارجعها للجذر.",
          "من الجذر `rFibNum(2,3,4)` ← ادخل يمين على `rFibNum(2,3,2)` (ترجع `3`).",
          "أخيراً الجذر يجمع `5 + 3 = 8` ويرجع `8`."
        ],
        "shortcut": "الناتج = `8` | عدد الصناديق (الاستدعاءات) = `5` | الاستدعاء المتكرر هو `rFibNum(2, 3, 2)` (مرتين)."
      },
      "notebook": {
        "title": "Trace of rFibNum(2, 3, 4):",
        "lines": [
          {
            "en": "rFibNum(2,3,4) = rFibNum(2,3,3) + rFibNum(2,3,2)",
            "ar": "تقسيم الجذر إلى فرعين."
          },
          {
            "en": "rFibNum(2,3,3) = 3 + 2 = 5; right rFibNum(2,3,2) = 3.",
            "ar": "الفرع الأيسر يرجع 5 والفرع الأيمن يرجع 3."
          },
          {
            "en": "Final return = 5 + 3 = 8 (Total calls = 5).",
            "ar": "الناتج النهائي 8 بإجمالي 5 استدعاءات."
          }
        ]
      },
      "examSpot": {
        "tag": "Trace Question",
        "items": [
          {
            "en": "Trace rFibNum(2, 3, 4): Result = 8, Total calls = 5, rFibNum(2,3,2) is called twice.",
            "ar": "في الامتحان ممكن يطلب ترسم الشجرة دي أو يسألك \"كم مرة تم استدعاء rFibNum(2,3,2)؟\" الإجابة: مرتين!"
          }
        ]
      },
      "quiz": {
        "question": "When executing rFibNum(2, 3, 4), how many total calls are made and what value is returned?",
        "options": [
          "4 calls, returns 5",
          "5 calls, returns 8",
          "6 calls, returns 8",
          "5 calls, returns 13"
        ],
        "correct": 1,
        "explanation": "الشجرة فيها 5 عقد: `rFibNum(2,3,4)` و `rFibNum(2,3,3)` و `rFibNum(2,3,2)` (مرتين) و `rFibNum(2,3,1)`، والقيمة المرجعة هي `5 + 3 = 8`."
      }
    },
    {
      "num": 18,
      "title": "فاصل: تطبيق الاستدعاء الذاتي على هياكل البيانات (Arrays & Lists)",
      "enTitle": "Recursion on Data Structures — Arrays and List",
      "explanation": [
        "ده شرح سلايد 18: بعد ما شفنا الـ `Recursion` على المسائل الرياضية (المضروب وفيبوناتشي)، بننتقل دلوقتي لتطبيقه على هياكل البيانات الحقيقية اللي درسناها في المحاضرتين الأولى والتانية!",
        "هنشوف مثالين عمليين في منتهى الأهمية: الأول على المصفوفات (`Arrays`) وهو إيجاد أكبر عنصر باستخدام حدود الـ indices، والتاني على القوائم المتصلة (`Linked Lists`) وهو طباعة القائمة بالعكس بدون أي تعديل في المؤشرات."
      ],
      "points": [
        {
          "term": "Arrays",
          "desc": "بنصغّر المشكلة عن طريق تحريك الـ index (مثلاً من `lowerIndex` إلى `lowerIndex + 1`) لحد ما يتبقى عنصر واحد."
        },
        {
          "term": "Lists (Linked Lists)",
          "desc": "بنصغّر المشكلة عن طريق التقدم للمؤشر التالي (`current->link`) لحد ما نوصل لـ `NULL`."
        }
      ],
      "notebook": {
        "title": "Recursion on Data Structures:",
        "lines": [
          {
            "en": "On Arrays: shrink range via index (lowerIndex + 1 ... upperIndex).",
            "ar": "في المصفوفات: تقليص النطاق بزيادة الفهرس الابتدائي."
          },
          {
            "en": "On Linked Lists: shrink list via pointer (current->link until NULL).",
            "ar": "في القوائم المتصلة: تقليص القائمة بالانتقال عبر المؤشر حتى NULL."
          }
        ]
      }
    },
    {
      "num": 19,
      "title": "المثال الثاني: فكرة إيجاد أكبر عنصر في مصفوفة (Largest Element)",
      "enTitle": "3.3.2 Largest Element in an Array — Recursive Idea",
      "explanation": [
        "ده شرح سلايد 19: عايزين نلاقي أكبر رقم جوه مصفوفة اسمها `list` باستخدام الـ `Recursion`. بص على الرسمة اللي فوق على اليمين في السلايد: المصفوفة فيها 6 عناصر هي `[5, 8, 2, 10, 9, 4]` في الخانات من `[0]` لحد `[5]` (والخانة `[6]` فاضية).",
        "الرمز `list[a]...list[b]` معناه الجزء من المصفوفة اللي بيبدأ من الـ index `a` وبينتهي عند الـ index `b`.",
        "الفكرة العودية ذكية جداً: لو طول الجزء ده بيساوي `1` (يعني `a == b`)، مفيش غير عنصر واحد فهو أكيد الأكبر (دي الـ `Base Case`). أما لو الطول أكبر من `1`، فأكبر عنصر في المصفوفة هو الأكبر ما بين أول عنصر `list[a]` وبين أكبر عنصر في باقي المصفوفة `largest(list[a + 1]...list[b])`!"
      ],
      "points": [
        {
          "term": "list with six elements: [0]=5, [1]=8, [2]=2, [3]=10, [4]=9, [5]=4",
          "desc": "المصفوفة المعروضة في السلايد، وأكبر عنصر فيها هو `10` عند الـ index `3`."
        },
        {
          "term": "Base Case: list length = 1",
          "desc": "لو النطاق فيه عنصر واحد بس (`a == b`)، العنصر ده هو الأكبر مباشرة بدون مقارنة."
        },
        {
          "term": "General Case: list length > 1",
          "desc": "`maximum(list[a], largest(list[a + 1]...list[b]))` — بنقارن أول عنصر بأكبر عنصر في باقي القائمة الفرعية."
        }
      ],
      "notebook": {
        "title": "Largest Element in Array — Definition:",
        "lines": [
          {
            "en": "Sublist notation: list[a]...list[b].",
            "ar": "الجزء الفرعي من المصفوفة من الفهرس a إلى b."
          },
          {
            "en": "Base case (length == 1, i.e., a == b): largest is list[a].",
            "ar": "حالة الأساس (عنصر واحد): الأكبر هو العنصر نفسه."
          },
          {
            "en": "General case: maximum(list[a], largest(list[a+1]...list[b])).",
            "ar": "الحالة العامة: الأكبر بين list[a] وأكبر عنصر في الباقي."
          }
        ]
      },
      "examSpot": {
        "tag": "Recursive Formulation",
        "items": [
          {
            "en": "How is the array size reduced in largest()? By incrementing the starting index from a to a + 1.",
            "ar": "طريقة تقليص المصفوفة في كل استدعاء هي زيادة الـ `lowerIndex` بمقدار 1 مع تثبيت الـ `upperIndex`."
          }
        ]
      }
    },
    {
      "num": 20,
      "title": "تقليص القائمة الفرعية خطوة بخطوة (Sublist Reduction)",
      "enTitle": "3.3.2 Largest Element in an Array (Cont.) — Reducing Sublist Size",
      "explanation": [
        "ده شرح سلايد 20: السلايد دي بتوضح إزاي القانون اللي كتبناه في سلايد 19 بيشتغل فعلياً على المصفوفة اللي طولها 6 (`list[0]...list[5]`).",
        "في أول خطوة بنقول: الأكبر هو `maximum(list[0], largest(list[1]...list[5]))`. كده طلعنا `list[0]` على جنب وبقى عندنا قائمة فرعية طولها 5 بدل 6!",
        "في الخطوة اللي بعدها بنكرر نفس الفكرة: `maximum(list[1], largest(list[2]...list[5]))` (طولها 4)، وهكذا كل مرة طول القائمة الفرعية بينقص بـ 1 لحد ما نوصل لقائمة طولها `1` وهي `list[5]` وهنا الاستدعاء بيقف!"
      ],
      "points": [
        {
          "term": "maximum(list[0], largest(list[1]...list[5]))",
          "desc": "الخطوة الأولى: فصل أول عنصر وتقليل طول القائمة الفرعية من 6 إلى 5."
        },
        {
          "term": "maximum(list[1], largest(list[2]...list[5])), etc.",
          "desc": "استمرار التقليص: `[2..5]` ثم `[3..5]` ثم `[4..5]` حتى نصل للعنصر الأخير `[5..5]`."
        },
        {
          "term": "Length of sublist in next call reduced by one",
          "desc": "ده اللي بيضمن تحقق القاعدة الذهبية الثانية: المشكلة بتصغر فعلاً وهتوصل حتماً للـ `Base Case` (طول = 1)."
        }
      ],
      "easyGuide": {
        "title": "شوفها كأنك بتشيل عنصر من الشمال كل خطوة",
        "analogy": "عندك 6 كروت مرصوصين: بتشيل الكارت الأول في إيدك وتقول لصاحبك \"هاتلي أكبر كارت في الـ 5 الباقيين\"، وبعدين تقارنه بالكارت اللي في إيدك!",
        "steps": [
          "`[5, 8, 2, 10, 9, 4]` ← قارن `5` بأكبر عنصر في `[8, 2, 10, 9, 4]`.",
          "`[8, 2, 10, 9, 4]` ← قارن `8` بأكبر عنصر في `[2, 10, 9, 4]`.",
          "وهكذا لحد `[4]` (عنصر واحد = `4`)، وبعدين نرجع نقارن من اليمين للشمال فيطلع `10`!"
        ],
        "shortcut": "كل استدعاء بيقلل حجم القائمة الفرعية بـ 1 (`lowerIndex + 1`) لحد ما توصل لـ `lowerIndex == upperIndex`."
      },
      "notebook": {
        "title": "Sublist Reduction Pattern:",
        "lines": [
          {
            "en": "Each recursive call reduces sublist length by 1.",
            "ar": "كل استدعاء عودي يقلل طول القائمة الفرعية بمقدار 1."
          },
          {
            "en": "Stops when only 1 element remains (list[5]...list[5]).",
            "ar": "يتوقف الاستدعاء عند بقاء عنصر واحد فقط."
          }
        ]
      }
    },
    {
      "num": 21,
      "title": "خوارزمية أكبر عنصر بالـ Pseudocode",
      "enTitle": "3.3.2 Largest Element in an Array (Cont.) — Pseudocode",
      "explanation": [
        "ده شرح سلايد 21: قبل ما نكتب كود الـ `C++`، السلايد بتعرضلنا الخوارزمية مكتوبة بـ `Pseudocode` منظم ومقسّم بوضوح لـ `Base Case` و `General Case`.",
        "في الـ `Base Case`: لما حجم القائمة يساوي `1`، العنصر الوحيد فيها هو أكبر عنصر. في الـ `General Case`: لما حجم القائمة أكبر من `1`، بنعمل خطوتين بالترتيب.",
        "الخطوة 1: نلاقي أكبر عنصر في باقي المصفوفة `list[a + 1]...list[b]` ونخزن ناتجه في متغير محلي اسمه `max`. الخطوة 2: نقارن `list[a]` بـ `max`؛ لو `list[a] >= max` نرجع `list[a]`، غير كده نرجع `max`."
      ],
      "code": {
        "label": "الخوارزمية بالـ Pseudocode كما وردت في السلايد",
        "lang": "Pseudocode",
        "code": "Base Case: The size of the list is 1\n    The only element in the list is the largest element\n\nGeneral Case: The size of the list is greater than 1\n    To find the largest element in list[a]...list[b]\n    1. Find the largest element in list[a + 1]...list[b]\n       and call it max\n    2. Compare the elements list[a] and max\n       if (list[a] >= max)\n           the largest element in list[a]...list[b] is list[a]\n       otherwise\n           the largest element in list[a]...list[b] is max",
        "note": "لاحظ إن حفظ الناتج في متغير `max` مهم جداً عشان منعملش الاستدعاء العودي مرتين! لو استدعيناه مرتين جوه الـ `if` التعقيد كان هيضرب لـ `O(2^n)`!",
        "lines": [
          {
            "code": "Base Case: The size of the list is 1",
            "desc": "لو القائمة فيها عنصر واحد بس (a == b)"
          },
          {
            "code": "The only element in the list is the largest element",
            "desc": "العنصر الوحيد ده هو أكبر عنصر تلقائياً"
          },
          {
            "code": "General Case: The size of the list is greater than 1",
            "desc": "لو فيها أكتر من عنصر (a < b)"
          },
          {
            "code": "To find the largest element in list[a]...list[b]",
            "desc": "الهدف: أكبر عنصر في النطاق من a إلى b"
          },
          {
            "code": "1. Find the largest element in list[a + 1]...list[b]",
            "desc": "احسب أكبر عنصر في باقي المصفوفة من a+1 لحد b"
          },
          {
            "code": "and call it max",
            "desc": "خزّن النتيجة دي في متغير اسمه max"
          },
          {
            "code": "2. Compare the elements list[a] and max",
            "desc": "قارن العنصر الأول list[a] مع max اللي رجع"
          },
          {
            "code": "if (list[a] >= max)",
            "desc": "لو العنصر الحالي أكبر أو يساوي max"
          },
          {
            "code": "the largest element in list[a]...list[b] is list[a]",
            "desc": "يبقى الأكبر هو list[a]"
          },
          {
            "code": "otherwise",
            "desc": "لو max أكبر من list[a]"
          },
          {
            "code": "the largest element in list[a]...list[b] is max",
            "desc": "يبقى الأكبر هو max"
          }
        ]
      },
      "notebook": {
        "title": "Pseudocode — Largest Element:",
        "lines": [
          {
            "en": "Base: size == 1 -> return the single element.",
            "ar": "الأساس: الحجم 1 -> ارجع العنصر الوحيد."
          },
          {
            "en": "General: max = largest(rest); return (list[a] >= max) ? list[a] : max.",
            "ar": "العام: احسب max للباقي ثم قارنه بـ list[a] وارجع الأكبر."
          }
        ]
      }
    },
    {
      "num": 22,
      "title": "كود دالة أكبر عنصر في المصفوفة بـ C++ (largest)",
      "enTitle": "3.3.2 Largest Element in an Array (Cont.) — C++ Function",
      "explanation": [
        "ده شرح سلايد 22: هنا بنترجم الـ `Pseudocode` اللي في سلايد 21 لدالة `C++` كاملة باسم `largest(const int list[], int lowerIndex, int upperIndex)`.",
        "بص على التوقيع (`Signature`): مررنا المصفوفة كـ `const int list[]` عشان نضمن إنها للقراءة فقط ومحدش يعدل عناصرها بالغلط، ومررنا بداية النطاق `lowerIndex` ونهايته `upperIndex`.",
        "جوه الدالة: بنعرف متغير محلي `int max;` (فاكر سلايد 8؟ كل استدعاء هيبقى ليه `max` مستقل خاص بيه في الـ `Call Stack`!). لو `lowerIndex == upperIndex` يبقى النطاق فيه عنصر واحد ونرجع `list[lowerIndex]`، غير كده ننده `max = largest(list, lowerIndex + 1, upperIndex);` ولما ترجع القيمة نقارن `list[lowerIndex] >= max` ونرجع الأكبر."
      ],
      "code": {
        "label": "دالة إيجاد أكبر عنصر في مصفوفة بـ C++ (كما في السلايد)",
        "lang": "C++",
        "code": "int largest(const int list[], int lowerIndex, int upperIndex)\n{\n    int max;\n\n    if (lowerIndex == upperIndex) //size of the sublist is one\n        return list[lowerIndex];\n    else\n    {\n        max = largest(list, lowerIndex + 1, upperIndex);\n\n        if (list[lowerIndex] >= max)\n            return list[lowerIndex];\n        else\n            return max;\n    }\n}",
        "note": "خد بالك: الدالة دي **ليست** `Tail Recursive` لأن بعد استدعاء `largest(...)` لسه بننفذ التعيين `max = ...` وبعده جملة الـ `if` للمقارنة!",
        "lines": [
          {
            "code": "int largest(const int list[], int lowerIndex, int upperIndex)",
            "desc": "const يمنع تعديل المصفوفة؛ ونمرر بداية ونهاية الجزء المطلوب"
          },
          {
            "code": "int max;",
            "desc": "متغير لحفظ أكبر عنصر في الجزء الأيمن"
          },
          {
            "code": "if (lowerIndex == upperIndex) //size of the sublist is one",
            "desc": "Base Case: الجزء فيه عنصر واحد بس"
          },
          {
            "code": "return list[lowerIndex];",
            "desc": "ارجع العنصر الوحيد ده مباشرة"
          },
          {
            "code": "else",
            "desc": "General Case: لسه فيه أكتر من عنصر"
          },
          {
            "code": "max = largest(list, lowerIndex + 1, upperIndex);",
            "desc": "استدعاء ذاتي يمشي من lowerIndex+1 لحد النهاية"
          },
          {
            "code": "if (list[lowerIndex] >= max)",
            "desc": "قارن العنصر الحالي مع أكبر عنصر في الباقي"
          },
          {
            "code": "return list[lowerIndex];",
            "desc": "لو الحالي أكبر أو يساوي، ارجعه هو"
          },
          {
            "code": "else",
            "desc": "وإلا"
          },
          {
            "code": "return max;",
            "desc": "ارجع max اللي جاي من الجزء الأيمن"
          }
        ],
        "trace": {
          "cols": [
            "الاستدعاء",
            "العنصر الحالي",
            "max الراجع",
            "المُرجع"
          ],
          "rows": [
            [
              "largest(list, 3, 3)",
              "list[3] = 8",
              "Base Case",
              "8"
            ],
            [
              "largest(list, 2, 3)",
              "list[2] = 12",
              "8",
              "12"
            ],
            [
              "largest(list, 1, 3)",
              "list[1] = 10",
              "12",
              "12"
            ],
            [
              "largest(list, 0, 3)",
              "list[0] = 5",
              "12",
              "12"
            ]
          ]
        },
        "output": "12"
      },
      "complexity": {
        "items": [
          {
            "op": "Recursive largest(list, 0, n-1)",
            "time": "O(n)",
            "space": "O(n)"
          },
          {
            "op": "Iterative max scan (for loop)",
            "time": "O(n)",
            "space": "O(1)"
          }
        ],
        "note": "الدالة بتعمل `n` استدعاء بالظبط (من `0` لـ `n-1`) و `n - 1` مقارنة، فوقتها خطي `O(n)` لكنها تستهلك `O(n)` مساحة في الـ `Call Stack`."
      },
      "notebook": {
        "title": "C++ Function largest():",
        "lines": [
          {
            "en": "Base case: if (lowerIndex == upperIndex) return list[lowerIndex];",
            "ar": "حالة الأساس: تساوي الفهرسين يعني بقاء عنصر واحد."
          },
          {
            "en": "Recursive step: max = largest(list, lowerIndex + 1, upperIndex);",
            "ar": "الخطوة العودية: نحسب أكبر عنصر في الباقي ونخزنه في max."
          },
          {
            "en": "Time = O(n), Stack Space = O(n).",
            "ar": "الوقت O(n) والمساحة في الـ Stack هي O(n)."
          }
        ]
      },
      "examSpot": {
        "tag": "Code & Edge Cases",
        "items": [
          {
            "en": "What is the base case condition of largest(list, lowerIndex, upperIndex)? lowerIndex == upperIndex.",
            "ar": "سؤال أكمل و MCQ مشهور: شرط التوقف هو `lowerIndex == upperIndex` (مش `lowerIndex == 0`)."
          },
          {
            "en": "If list has n elements, largest(list, 0, n-1) makes n calls total.",
            "ar": "عدد الاستدعاءات لمصفوفة فيها `n` عنصر هو `n` استدعاء (عكس `fact(n)` اللي كانت `n + 1`)."
          }
        ]
      },
      "quiz": {
        "question": "In largest(const int list[], int lowerIndex, int upperIndex), what is the base case condition?",
        "options": [
          "lowerIndex == 0",
          "upperIndex == 0",
          "lowerIndex == upperIndex",
          "list[lowerIndex] == 0"
        ],
        "correct": 2,
        "explanation": "لما `lowerIndex == upperIndex` ده معناه إن القائمة الفرعية فيها عنصر واحد بس، وده شرط الـ `Base Case` اللي بيرجع `list[lowerIndex]` مباشرة."
      }
    },
    {
      "num": 23,
      "title": "تجهيز مثال التتبع على مصفوفة من 4 عناصر",
      "enTitle": "3.3.2 Largest Element in an Array (Cont.) — Tracing Setup",
      "explanation": [
        "ده شرح سلايد 23: السلايد دي بتجهز لنا مثال عملي صغير عشان نتتبع كود دالة `largest` جوه الـ `Call Stack` في السلايد اللي بعدها مباشرة.",
        "بص على الرسمة في السلايد: عندنا مصفوفة اسمها `list` فيها 4 عناصر بالظبط: `list[0] = 5`, `list[1] = 10`, `list[2] = 12`, `list[3] = 8`.",
        "والمطلوب تتبع تنفيذ جملة الطباعة: `cout << largest(list, 0, 3) << endl;` — لاحظ إن أول index هو `0` وآخر index هو `3` (مش `4`، لأن الترقيم بيبدأ من الصفر)."
      ],
      "code": {
        "label": "جملة الاستدعاء المطلوب تتبعها في السلايد",
        "lang": "C++",
        "code": "int list[4] = {5, 10, 12, 8};\ncout << largest(list, 0, 3) << endl; // Output: 12",
        "note": "دائماً مرّر `upperIndex = size - 1` (هنا `4 - 1 = 3`) عشان متقرأش خارج حدود المصفوفة (`Out-of-bounds`).",
        "lines": [
          {
            "code": "int list[4] = {5, 10, 12, 8};",
            "desc": "مصفوفة من 4 عناصر (فهارسها من 0 إلى 3)"
          },
          {
            "code": "cout << largest(list, 0, 3) << endl; // Output: 12",
            "desc": "استدعاء الدالة على المصفوفة كلها من 0 لـ 3 والنتيجة 12"
          }
        ]
      },
      "notebook": {
        "title": "Trace Input for largest():",
        "lines": [
          {
            "en": "Array list = {5, 10, 12, 8} (indices 0 to 3).",
            "ar": "المصفوفة فيها 4 عناصر من الفهرس 0 إلى 3."
          },
          {
            "en": "Call: cout << largest(list, 0, 3) << endl; -> prints 12.",
            "ar": "الاستدعاء يرجع ويطبع 12."
          }
        ]
      }
    },
    {
      "num": 24,
      "title": "تتبع الـ Call Stack الكامل لـ largest(list, 0, 3)",
      "enTitle": "3.3.2 Largest Element in an Array (Cont.) — Execution of largest(list, 0, 3)",
      "explanation": [
        "ده شرح سلايد 24: بص على الرسمة الرائعة دي اللي بتفصّل كل `Stack Frame` بيتفتح أثناء تنفيذ `largest(list, 0, 3)` على المصفوفة `{5, 10, 12, 8}`!",
        "في مرحلة النزول (`Winding`): الاستدعاء `(0, 3)` بيلاقي `0 != 3` فالمتغير `max` بتاعه بيفضل فاضي وينادي `(1, 3)`. والاستدعاء `(1, 3)` ينادي `(2, 3)`، و `(2, 3)` ينادي `(3, 3)`. هنا في `(3, 3)` بيتحقق الشرط `lowerIndex == upperIndex` فبيرجع `list[3]` اللي هو `8`!",
        "في مرحلة الرجوع (`Unwinding`): القيمة `8` بترجع وتتحط في `max` بتاع الاستدعاء `(2, 3)`. هنا نقارن `list[2]` (`12`) مع `max` (`8`) ← بما إن `12 > 8` يرجع `12`! توصل `12` لـ `max` في `(1, 3)`، نقارن `list[1]` (`10`) مع `12` ← `10 < 12` فيرجع `12`! وأخيراً في `(0, 3)` نقارن `list[0]` (`5`) مع `12` ← `5 < 12` فيرجع الناتج النهائي `12`!"
      ],
      "points": [
        {
          "term": "Call 1: largest(list, 0, 3) -> calls largest(list, 1, 3)",
          "desc": "`lowerIndex = 0, upperIndex = 3`, `max` فارغ حتى يرجع الاستدعاء الداخلي."
        },
        {
          "term": "Call 2 -> Call 3 -> Call 4: largest(list, 3, 3) [Base Case]",
          "desc": "عند `(3, 3)` يتحقق `lowerIndex == upperIndex` فيرجع `list[3] = 8` وتبدأ رحلة الرجوع."
        },
        {
          "term": "Unwinding Comparisons (Bottom-Up)",
          "desc": [
            "في `(2, 3)`: `max = 8`, وبما إن `list[2] (12) > max (8)` ← `return list[2]` (`12`).",
            "في `(1, 3)`: `max = 12`, وبما إن `list[1] (10) < max (12)` ← `return max` (`12`).",
            "في `(0, 3)`: `max = 12`, وبما إن `list[0] (5) < max (12)` ← `return max` (`12`)."
          ]
        }
      ],
      "easyGuide": {
        "title": "تتبع largest({5, 10, 12, 8}, 0, 3) في 4 خطوات",
        "analogy": "إحنا بننزل لآخر المصفوفة من غير ما نقارن أي حاجة، والمقارنات كلها بتحصل وإحنا راجعين من آخر عنصر لأول عنصر!",
        "steps": [
          "**النزول:** `(0,3)` ← `(1,3)` ← `(2,3)` ← `(3,3)` (وصلنا للـ Base Case!).",
          "**رجوع 1:** `(3,3)` يرجع `8` إلى `(2,3)` ← قارن `12` و `8` ← الأكبر `12`.",
          "**رجوع 2:** `(2,3)` يرجع `12` إلى `(1,3)` ← قارن `10` و `12` ← الأكبر `12`.",
          "**رجوع 3:** `(1,3)` يرجع `12` إلى `(0,3)` ← قارن `5` و `12` ← الناتج النهائي `12`."
        ],
        "shortcut": "أول قيمة ترجع دايماً هي **آخر عنصر في المصفوفة** (`list[upperIndex]`)، وبعدها بتتقارن بكل عنصر وإحنا راجعين للـ `0`."
      },
      "notebook": {
        "title": "Trace of largest({5, 10, 12, 8}, 0, 3):",
        "lines": [
          {
            "en": "Calls: (0,3) -> (1,3) -> (2,3) -> (3,3) [4 total calls].",
            "ar": "4 استدعاءات متتالية حتى نصل لـ (3, 3)."
          },
          {
            "en": "Base case (3,3) returns list[3] = 8.",
            "ar": "حالة الأساس ترجع آخر عنصر وهو 8."
          },
          {
            "en": "Unwind: max(12,8)=12 -> max(10,12)=12 -> max(5,12)=12.",
            "ar": "المقارنات أثناء الرجوع تنتهي بالقيمة 12."
          }
        ]
      },
      "examSpot": {
        "tag": "Call Stack Trace",
        "items": [
          {
            "en": "Which value is returned FIRST by the base case in largest(list, 0, 3)? list[3] (8), NOT the final max (12)!",
            "ar": "سؤال ذكي جداً في الامتحان: إيه أول قيمة بترجع من الـ Base Case؟ آخر عنصر `list[3] = 8` مش `12`!"
          }
        ]
      },
      "quiz": {
        "question": "Given list = {5, 10, 12, 8}, what value does the base case of largest(list, 0, 3) return first?",
        "options": [
          "5",
          "10",
          "12",
          "8"
        ],
        "correct": 3,
        "explanation": "الدالة بتنزل لحد `lowerIndex == upperIndex == 3`، فحالة الأساس بترجع `list[3]` اللي قيمته `8`، وبعدها بتبدأ المقارنات أثناء الرجوع فتطلع `12`."
      }
    },
    {
      "num": 25,
      "title": "المثال الثالث: طباعة Linked List بالعكس (reversePrint)",
      "enTitle": "3.3.3 Print a Linked List in Reverse Order — The Challenge",
      "explanation": [
        "ده شرح سلايد 25: دلوقتي بندخل على مثال عبقري بيورّيك القوة الحقيقية للـ `Recursion` مع القوائم المتصلة الأحادية (`Singly Linked Lists`)!",
        "بص على الرسمة في السلايد: عندنا `Linked List` بيبدأ بمؤشر `first` بيشاور على العقدة `5` ← ثم `10` ← ثم `15` ← ثم `NULL`. والمطلوب إننا نطبع العناصر بالعكس (`15 10 5`).",
        "إيه المشكلة في الـ `Singly Linked List`؟ إن الروابط (`Links`) ماشية في اتجاه واحد بس للأمام (`one direction`)! يعني من العقدة `15` مقدرش أرجع للعقدة `10` بمؤشر لأن مفيش `prev` pointer! الحل الأنظف والأسهل هو استغلال الـ `Call Stack` بتاع الـ `Recursion` عشان يخزّن لنا طريق الرجوع تلقائياً!"
      ],
      "points": [
        {
          "term": "Function reversePrint",
          "desc": "دالة بتستقبل مؤشر لبداية القائمة وتطبع كل عناصرها بترتيب عكسي (من الآخر للأول) دون تعديل القائمة."
        },
        {
          "term": "Linked List Diagram: first -> [5] -> [10] -> [15] -> NULL",
          "desc": "المثال المرسوم في السلايد: 3 عقد قيمهم `5` و `10` و `15`، والطباعة المطلوبة هي `15` ثم `10` ثم `5`."
        },
        {
          "term": "Links in one direction — Cannot traverse backward",
          "desc": "لأن القائمة أحادية الاتجاه (`Singly Linked List`)، مينفعش نبدأ من آخر عقدة ونمشي لورا، فبنستخدم الـ `Recursion`."
        }
      ],
      "notebook": {
        "title": "Reverse Print Singly Linked List:",
        "lines": [
          {
            "en": "Problem: Singly linked list links go forward only (cannot walk backward).",
            "ar": "المشكلة: الروابط في اتجاه واحد فقط ولا يمكن الرجوع للخلف."
          },
          {
            "en": "Example list: first -> 5 -> 10 -> 15 -> NULL => Output: 15 10 5.",
            "ar": "مثال السلايد: القائمة 5 -> 10 -> 15 تُطبع 15 10 5."
          }
        ]
      }
    },
    {
      "num": 26,
      "title": "منطق طباعة الذيل أولاً ثم العقدة الحالية",
      "enTitle": "3.3.3 Print a Linked List in Reverse Order (Cont.) — Recursive Logic",
      "explanation": [
        "ده شرح سلايد 26: عشان نطبع القائمة `5 -> 10 -> 15` بالعكس، لازم نأجّل طباعة العقدة الأولى `5` لحد ما نطبع باقي القائمة (`remainder / tail`: `10 -> 15`) بالعكس الأول!",
        "ونفس الكلام عند العقدة التانية `10`: مينفعش نطبعها غير لما نطبع الذيل بتاعها (`15`) الأول. وعند العقدة `15`: مينفعش نطبعها غير لما نطبع ذيلها (اللي هو فاضي `NULL`)!",
        "كل مرة بننقل على ذيل العقدة (`current->link`)، حجم القائمة بينقص بـ `1`، لحد ما الحجم يوصل لصفر (`current == NULL`)، وساعتها الـ `Recursion` بيقف ويبدأ يرجع يطبع العقد بالعكس واحدة ورا التانية!"
      ],
      "points": [
        {
          "term": "Cannot print first node info until remainder of list printed",
          "desc": "ترتيب الخطوات حاسم: استدعِ الدالة على باقي القائمة **قبل** ما تنفذ جملة الطباعة `cout`!"
        },
        {
          "term": "Every time tail of a node considered, list size reduced by one",
          "desc": "الانتقال إلى `current->link` يقلّص القائمة بمقدار عقدة واحدة في كل استدعاء."
        },
        {
          "term": "Eventually list size reduced to zero -> Recursion stops",
          "desc": "لما نوصل لـ `current == NULL` القائمة بقت فاضية (حجمها 0) فحالة الأساس بتوقف الاستدعاء."
        }
      ],
      "easyGuide": {
        "title": "السر كله في مكان جملة cout!",
        "analogy": "لو دخلت أوضة ورا أوضة وقلت \"مش هسجّل اسم الأوضة غير وأنا خارج\"، طبيعي إن آخر أوضة دخلتها هي أول أوضة هتسجّل اسمها وأنت راجع!",
        "steps": [
          "لو كتبت `cout` **قبل** الاستدعاء العودي ← تطبع القائمة بالترتيب العادي (`5 10 15`).",
          "لو كتبت `cout` **بعد** الاستدعاء العودي ← بتأجّل الطباعة لمرحلة الـ `Unwinding` فتطبع بالعكس (`15 10 5`)!",
          "بمجرد تبديل سطرين بس في الكود بيتعكس اتجاه الطباعة بالكامل!"
        ],
        "shortcut": "`Call` ثم `Print` = طباعة بالعكس (`Reverse`) | `Print` ثم `Call` = طباعة بالترتيب العادي (`Forward`)."
      },
      "notebook": {
        "title": "Logic of reversePrint:",
        "lines": [
          {
            "en": "Delay printing current node until its tail (rest of list) is printed.",
            "ar": "أجّل طباعة العقدة الحالية حتى يُطبع باقي القائمة."
          },
          {
            "en": "List shrinks by 1 node each call until size == 0 (NULL).",
            "ar": "يتقلص حجم القائمة عقدة كل مرة حتى نصل لـ NULL."
          }
        ]
      }
    },
    {
      "num": 27,
      "title": "خوارزمية reversePrint بالـ Pseudocode وكود C++",
      "enTitle": "3.3.3 Print a Linked List in Reverse Order (Cont.) — Pseudocode & C++",
      "explanation": [
        "ده شرح سلايد 27: السلايد دي بتجمع لنا جمال البساطة في سطرين بس! الأول بتعرض الخوارزمية بالـ `Pseudocode`، وتحتها مباشرة كود الـ `C++`.",
        "في الـ `Pseudocode`: حالة الأساس (`Base Case`) هي لما القائمة تكون فاضية (`List is empty`) وساعتها بنعمل `no action` (ولا حاجة — بنرجع فوراً). والحالة العامة (`General Case`) لما القائمة مش فاضية: خطوة 1 اطبع الذيل (`Print the tail`)، خطوة 2 اطبع العنصر الحالي (`Print the element`).",
        "وبص على كود الـ `C++` العبقري: مفيش حتى `else`! لأن لو `current == NULL` الشرط `if (current != NULL)` مش بيتحقق والدالة بتنتهي وترجع تلقائياً (`implicit base case`). ولو `current != NULL`، بتنده `reversePrint(current->link);` الأول وبعدين تطبع `cout << current->info << endl;`."
      ],
      "code": [
        {
          "label": "الـ Pseudocode في السلايد",
          "lang": "Pseudocode",
          "code": "Base Case: List is empty: no action\nGeneral Case: List is nonempty\n    1. Print the tail\n    2. Print the element",
          "lines": [
            {
              "code": "Base Case: List is empty: no action",
              "desc": "لما نوصل لآخر القائمة (NULL) منعملش أي حاجة ونرجع"
            },
            {
              "code": "General Case: List is nonempty",
              "desc": "طالما العقدة الحالية مش NULL"
            },
            {
              "code": "1. Print the tail",
              "desc": "اطبع باقي القائمة (العقد اللي بعدها) الأول عن طريق الاستدعاء"
            },
            {
              "code": "2. Print the element",
              "desc": "وبعد ما ترجع من الاستدعاء، اطبع العقدة الحالية"
            }
          ]
        },
        {
          "label": "الجزء الأساسي بكود C++ في السلايد",
          "lang": "C++",
          "code": "if (current != NULL)\n{\n    reversePrint(current->link);   //print the tail\n    cout << current->info << endl; //print the node\n}",
          "lines": [
            {
              "code": "if (current != NULL)",
              "desc": "شرط الاستمرار (الحالة العامة): طول ما العقدة الحالية مش NULL؛ ولو كانت NULL الدالة بترجع تلقائياً بدون عمل أي شيء (Base Case ضمني)"
            },
            {
              "code": "reversePrint(current->link);   //print the tail",
              "desc": "استدعاء ذاتي للعقدة التالية (الذيل) أولاً قبل الطباعة — عشان نوصل لآخر القائمة الأول"
            },
            {
              "code": "cout << current->info << endl; //print the node",
              "desc": "طباعة بيانات العقدة الحالية في مرحلة الرجوع (Unwinding) فتطلع العناصر معكوسة من الآخر للأول"
            }
          ],
          "note": "لو عكست السطرين دول وحطيت `cout` قبل `reversePrint`، الكود هيطبع القائمة بالترتيب العادي (`5 10 15`) مش بالعكس!"
        }
      ],
      "notebook": {
        "title": "reversePrint Pseudocode & Core C++:",
        "lines": [
          {
            "en": "Base case: current == NULL (do nothing / return).",
            "ar": "حالة الأساس: المؤشر NULL (لا تفعل شيئاً وارجع)."
          },
          {
            "en": "if (current != NULL) { reversePrint(current->link); cout << current->info; }",
            "ar": "نداء الذيل أولاً ثم طباعة بيانات العقدة الحالية."
          }
        ]
      },
      "examSpot": {
        "tag": "Super Common Exam Trick",
        "items": [
          {
            "en": "Swapping the two lines inside if(current != NULL) changes output from Reverse (15 10 5) to Normal (5 10 15)!",
            "ar": "أشهر سؤال في الامتحانات: يجيبلك الكود ده ويبدل السطرين ويسألك إيه الـ Output!"
          },
          {
            "en": "Is reversePrint tail recursive? NO! Because cout executes AFTER the recursive call returns.",
            "ar": "هل `reversePrint` تعتبر `Tail Recursive`؟ لأ! لأن جملة `cout` هي آخر جملة بتتنفذ بعد رجوع الاستدعاء."
          }
        ]
      },
      "quiz": {
        "question": "In reversePrint(current), what happens if you place `cout << current->info;` BEFORE `reversePrint(current->link);`?",
        "options": [
          "It causes infinite recursion",
          "It prints the linked list in forward (normal) order instead of reverse order",
          "It prints only the last element",
          "It causes a compile error"
        ],
        "correct": 1,
        "explanation": "لما تكتب `cout` قبل الاستدعاء العودي، كل عقدة بتتطبع وإحنا نازلين من `first` لحد `NULL`، فبتتطبع القائمة بالترتيب العادي (`5 10 15`) بدل العكسي."
      }
    },
    {
      "num": 28,
      "title": "تنفيذ دالة reversePrint كـ Function Template داخل كلاس linkedListType",
      "enTitle": "3.3.3 Print a Linked List in Reverse Order (Cont.) — Function Template",
      "explanation": [
        "ده شرح سلايد 28: هنا بنحط المنطق اللي في سلايد 27 جوه قالب دالة (`Function Template`) عضو في الكلاس `linkedListType<Type>` علشان تشتغل مع أي نوع بيانات (`int`, `double`, `string`, إلخ) زي ما اتعلمنا في المحاضرتين الأولى والتانية!",
        "بص على تفاصيل التوقيع في `C++`: `template <class Type>`، نوع الإرجاع `void`، والـ Scope Resolution `linkedListType<Type>::reversePrint(nodeType<Type> *current) const`.",
        "لاحظ كلمة `const` في آخر السطر: معناها إن الدالة دي للقراءة والطباعة فقط وممنوع تعدّل على أي متغير عضو في الكلاس (لا بتغير `first` ولا بتقلب الـ links!). وكمان لاحظ إنه هنا طبع مسافة `\" \"` بدل `endl` عشان العناصر تتطبع جنب بعض على سطر واحد."
      ],
      "code": {
        "label": "دالة القالب reversePrint في كلاس linkedListType (كما في السلايد)",
        "lang": "C++",
        "code": "template <class Type>\nvoid linkedListType<Type>::reversePrint\n                        (nodeType<Type> *current) const\n{\n    if (current != NULL)\n    {\n        reversePrint(current->link);   //print the tail\n        cout << current->info << \" \";  //print the node\n    }\n}",
        "note": "عادةً بنخلي `reversePrint` دالة `private` (مساعدة) جوه الكلاس، ونعملها دالة `public` اسمها `printListReverse()` تناديها بـ `first` زي ما هنشوف في سلايد 30!",
        "lines": [
          {
            "code": "template <class Type>",
            "desc": "دالة قالب تشتغل مع أي نوع بيانات داخل القائمة"
          },
          {
            "code": "void linkedListType<Type>::reversePrint",
            "desc": "تنتمي لكلاس linkedListType وترجع void"
          },
          {
            "code": "(nodeType<Type> *current) const",
            "desc": "تستقبل مؤشر للعقدة الحالية، و const يعني لا تعدل القائمة"
          },
          {
            "code": "if (current != NULL)",
            "desc": "طول ما لسه ما وصلناش لنهاية القائمة"
          },
          {
            "code": "reversePrint(current->link);   //print the tail",
            "desc": "انزل الأول للعقدة التالية قبل ما تطبع أي حاجة"
          },
          {
            "code": "cout << current->info << \" \";  //print the node",
            "desc": "الطباعة في مرحلة الرجوع (Unwinding) فتطلع معكوسة"
          }
        ],
        "trace": {
          "cols": [
            "المرحلة",
            "current->info",
            "الحدث"
          ],
          "rows": [
            [
              "نزول 1",
              "5",
              "ينادي reversePrint(10)"
            ],
            [
              "نزول 2",
              "10",
              "ينادي reversePrint(15)"
            ],
            [
              "نزول 3",
              "15",
              "ينادي reversePrint(NULL)"
            ],
            [
              "Base Case",
              "NULL",
              "يتوقف ويبدأ الرجوع"
            ],
            [
              "رجوع",
              "15 ثم 10 ثم 5",
              "يطبع: 15 10 5"
            ]
          ]
        },
        "output": "15 10 5 "
      },
      "complexity": {
        "items": [
          {
            "op": "reversePrint(first) for n nodes",
            "time": "O(n)",
            "space": "O(n)"
          }
        ],
        "note": "بنزور كل عقدة مرة واحدة (`O(n)` وقت)، وبنعمل `n + 1` استدعاء مفتوح في الـ `Call Stack` (الـ `n` عقد + استدعاء `NULL`)، فالمساحة الإضافية `O(n)`."
      },
      "notebook": {
        "title": "Template Method reversePrint:",
        "lines": [
          {
            "en": "Marked const because it only reads nodes without modifying the list.",
            "ar": "موسومة بـ const لأنها تطبع فقط دون تعديل القائمة."
          },
          {
            "en": "Total calls for n nodes = n + 1 (including the NULL call).",
            "ar": "عدد الاستدعاءات لقائمة بها n عقدة هو (n + 1) شامل استدعاء NULL."
          },
          {
            "en": "Time = O(n), Auxiliary Stack Space = O(n).",
            "ar": "الوقت O(n) والمساحة في الـ Stack هي O(n)."
          }
        ]
      }
    },
    {
      "num": 29,
      "title": "تتبع تنفيذ reversePrint(first) على القائمة 5 -> 10 -> 15",
      "enTitle": "3.3.3 Print a Linked List in Reverse Order (Cont.) — Execution Trace",
      "explanation": [
        "ده شرح سلايد 29: دي رسمة التتبع الكاملة في الـ `Call Stack` لتنفيذ `reversePrint(first);` على القائمة `5 -> 10 -> 15 -> NULL` — ركز في الأسهم اللي نازلة والأسهم اللي طالعة!",
        "في مرحلة النزول (`Winding`): الاستدعاء 1 (`current->5`) بينادي `reversePrint(current->link)` عشان يروح لـ `10`. الاستدعاء 2 (`current->10`) بينادي الاستدعاء 3 (`current->15`). الاستدعاء 3 بينادي الاستدعاء 4 اللي بيكون فيه `current is NULL`.",
        "في الاستدعاء 4 (`current is NULL`): شرط الـ `if` بيفشل (`the if statement fails`) فالتحكم بيرجع فوراً للاستدعاء 3! هنا تبدأ مرحلة الرجوع (`Unwinding`): الاستدعاء 3 ينفذ السطر اللي كان مستنيه وهو `cout << current->info` فيطبع `15` ويرجع للاستدعاء 2 ← يطبع `10` ويرجع للاستدعاء 1 ← يطبع `5` ويرجع للـ caller! الناتج النهائي: `15 10 5`."
      ],
      "points": [
        {
          "term": "Descending (Winding): 4 Stack Frames pushed",
          "desc": "`current->5` ← `current->10` ← `current->15` ← `current is NULL`. مفيش أي حاجة اتطبعت على الشاشة لحد اللحظة دي!"
        },
        {
          "term": "Base Case hit: current is NULL",
          "desc": "شرط `if (current != NULL)` بيفشل، فتنتهي الدالة ويعود التحكم للاستدعاء السابق (`current->15`)."
        },
        {
          "term": "Ascending (Unwinding): Printing in Reverse",
          "desc": [
            "العودة إلى `current->15`: ينفذ `cout << current->info;` ← يطبع **15**.",
            "العودة إلى `current->10`: ينفذ `cout << current->info;` ← يطبع **10**.",
            "العودة إلى `current->5`: ينفذ `cout << current->info;` ← يطبع **5** ثم يرجع للـ caller."
          ]
        }
      ],
      "easyGuide": {
        "title": "تتبع الـ Call Stack لـ reversePrint(first) على (5 -> 10 -> 15)",
        "analogy": "إحنا بننزل سلم من 3 أدوار لحد البدروم (`NULL`) ومش بننطق بكلمة وإحنا نازلين، وأول ما نرجع نطلع بننادي رقم كل دور وإحنا معديين عليه: 15، ثم 10، ثم 5!",
        "steps": [
          "**Push 1:** `current -> 5` (متوقف قبل `cout`، ينادي على `10`).",
          "**Push 2:** `current -> 10` (متوقف قبل `cout`، ينادي على `15`).",
          "**Push 3:** `current -> 15` (متوقف قبل `cout`، ينادي على `NULL`).",
          "**Push 4 (Base):** `current == NULL` ← الشرط يفشل ← **Pop** ويرجع لـ `15`.",
          "**Unwind:** `15` يطبع `15` و **Pop** ← `10` يطبع `10` و **Pop** ← `5` يطبع `5` و **Pop**."
        ],
        "shortcut": "الطباعة بتبدأ **فقط** بعد الوصول لـ `NULL` وأثناء فك الـ `Call Stack` (LIFO)."
      },
      "notebook": {
        "title": "Trace of reversePrint(first) [5 -> 10 -> 15]:",
        "lines": [
          {
            "en": "Winding: calls on 5 -> 10 -> 15 -> NULL (nothing printed yet).",
            "ar": "النزول: 4 استدعاءات حتى NULL بدون أي طباعة."
          },
          {
            "en": "Unwinding: prints 15, then 10, then 5.",
            "ar": "الرجوع: يطبع 15 ثم 10 ثم 5."
          }
        ]
      },
      "examSpot": {
        "tag": "Call Stack Behavior",
        "items": [
          {
            "en": "For a linked list with 3 nodes (5, 10, 15), how many times is reversePrint called? 4 times (including NULL).",
            "ar": "لا تنسى استدعاء الـ `NULL` الأخير! عدد الاستدعاءات لـ 3 عقد هو 4."
          }
        ]
      },
      "quiz": {
        "question": "For the linked list 5 -> 10 -> 15 -> NULL, how many total calls to reversePrint() occur when calling reversePrint(first)?",
        "options": [
          "2 calls",
          "3 calls",
          "4 calls",
          "6 calls"
        ],
        "correct": 2,
        "explanation": "بيتم استدعاء الدالة للعقدة `5`، ثم `10`، ثم `15`، ثم استدعاء رابع عند `NULL` عشان يوقف الـ Recursion — الإجمالي `3 + 1 = 4` استدعاءات."
      }
    },
    {
      "num": 30,
      "title": "الدالة المغلِّفة printListReverse (Wrapper Function)",
      "enTitle": "3.3.3 Print a Linked List in Reverse Order (Cont.) — printListReverse",
      "explanation": [
        "ده شرح سلايد 30: ليه محتاجين دالة تانية اسمها `printListReverse()` مع إننا لسه كاتبين `reversePrint(current)`؟ دي فكرة هندسية نضيفة جداً في الـ OOP اسمها `Wrapper Function` (الدالة المغلِّفة)!",
        "السبب إن المؤشر `first` جوه كلاس `linkedListType` بيكون `protected` أو `private` (مخفي عن المستخدم بتاع الكلاس عملاً بمبدأ الـ `Encapsulation`). فالمستخدم في `main()` مش هيقدر يكتب `myList.reversePrint(myList.first)`!",
        "علشان كده بنعمل دالة `public` بدون معاملات اسمها `printListReverse() const`؛ المستخدم بيناديها بكل بساطة `myList.printListReverse();`، وهي من جوه الكلاس بتقدر توصل لـ `first` فبتنادي `reversePrint(first);` وبعد ما الطباعة تخلص بتنزل سطر جديد بـ `cout << endl;`."
      ],
      "code": {
        "label": "الدالة المغلّفة printListReverse في السلايد",
        "lang": "C++",
        "code": "template <class Type>\nvoid linkedListType<Type>::printListReverse() const\n{\n    reversePrint(first);\n    cout << endl;\n}",
        "note": "ده نمط متكرر جداً في هياكل البيانات (هتشوفه تاني في الأشجار `Trees` مع `inorder(root)`): دالة عامة بدون معاملات بتنده على دالة خاصة عودية بتاخد المؤشر.",
        "lines": [
          {
            "code": "template <class Type>",
            "desc": "دالة قالب مطابقة لنوع الكلاس"
          },
          {
            "code": "void linkedListType<Type>::printListReverse() const",
            "desc": "دالة عامة (public) يناديها المستخدم بدون تمرير مؤشرات"
          },
          {
            "code": "reversePrint(first);",
            "desc": "تبدأ الاستدعاء الذاتي الداخلي من أول عقدة first"
          },
          {
            "code": "cout << endl;",
            "desc": "سطر جديد بعد انتهاء طباعة القائمة بالعكس"
          }
        ]
      },
      "notebook": {
        "title": "Public Wrapper — printListReverse():",
        "lines": [
          {
            "en": "User calls printListReverse() without needing direct access to first.",
            "ar": "المستخدم يستدعيها مباشرة دون الوصول للمؤشر الخاص first."
          },
          {
            "en": "Calls private helper reversePrint(first), then prints endl.",
            "ar": "تستدعي الدالة العودية المساعدة بـ first ثم تنزل سطراً جديداً."
          }
        ]
      }
    },
    {
      "num": 31,
      "title": "المقارنة الحاسمة: الاستدعاء الذاتي أم التكرار؟ (Recursion vs. Iteration)",
      "enTitle": "3.4 Recursion or Iteration?",
      "explanation": [
        "ده شرح سلايد 31: سؤال جوهري بيدور في دماغ كل مبرمج: \"لو أي مسألة بالـ `Recursion` ينفع تتكتب بالـ `Iteration` (`for / while loops`)، طب ليه نوجع دماغنا بالـ `Recursion` أصلاً؟ وإمتى نختار ده وإمتى نختار ده؟\"",
        "السلايد بتجاوب بوضوح تام: الاختيار بيعتمد على عاملين: طبيعة الحل (`nature of the solution`) والكفاءة (`efficiency`). من ناحية الكفاءة البحتة، الدوال العودية ليها عبء إضافي (`Overhead`) في وقت التنفيذ واستهلاك الذاكرة بسبب فتح وإغلاق الـ `Stack Frames` مع كل استدعاء.",
        "لكن مع سرعة الأجهزة الحديثة وكبر حجم الذاكرة النهارده، بقينا نقدر نعتمد أكتر على \"إزاي المبرمج متصوّر الحل\" وعلى توفير وقت المبرمج (`Use of programmer's time`) وسهولة قراءة وصيانة الكود! وفي الحالات اللي المشكلة فيها أصلاً متفرعة زي الأشجار والـ `Backtracking`، الـ `Recursion` بيكون أنظف بكتير؛ أما في الحالات البسيطة زي المضروب أو فيبوناتشي فالتكرار أسرع بكتير."
      ],
      "points": [
        {
          "term": "Dependent upon nature of the solution and efficiency",
          "desc": "المفاضلة ليست مطلقة: بتختار حسب طبيعة المشكلة (خطية vs شجرية) ومتطلبات السرعة والذاكرة."
        },
        {
          "term": "Overhead of recursive function: execution time and memory usage",
          "desc": "تكلفة الـ `Recursion`: وقت استدعاء الدوال (`function call overhead`) واستهلاك ذاكرة الـ `Call Stack` لكل استدعاء."
        },
        {
          "term": "Modern computers & programmer's time",
          "desc": "بسبب قوة أجهزة اليوم، وضوح الكود وسرعة كتابته وصيانته بقوا عامل مهم جداً في اختيار الـ `Recursion` للمسائل الطبيعية له."
        },
        {
          "term": "Any program that can be written recursively can also be written iteratively",
          "desc": "قاعدة نظرية أساسية في علوم الحاسب: الـ `Recursion` والـ `Iteration` متكافئان في القدرة الحسابية (باستخدام `Stack` صريح لو لزم الأمر)."
        }
      ],
      "complexity": {
        "items": [
          {
            "op": "Recursion (General)",
            "time": "Function-call overhead",
            "space": "O(depth) Stack"
          },
          {
            "op": "Iteration (Loops)",
            "time": "Faster (no call overhead)",
            "space": "O(1) usually"
          }
        ],
        "note": "في مثال فيبوناتشي مثلاً: الـ `Recursion` الساذج بياخد `O(2^n)` وقت و `O(n)` ذاكرة، بينما الـ `Iteration` بياخد `O(n)` وقت و `O(1)` ذاكرة — فرق فلكي!"
      },
      "notebook": {
        "title": "Recursion vs. Iteration (3.4):",
        "lines": [
          {
            "en": "Choice depends on: (1) Nature of solution, (2) Efficiency.",
            "ar": "الاختيار يعتمد على طبيعة الحل ومتطلبات الكفاءة."
          },
          {
            "en": "Recursion overhead: extra execution time + Call Stack memory.",
            "ar": "عبء الاستدعاء الذاتي: وقت إضافي واستهلاك ذاكرة الـ Stack."
          },
          {
            "en": "Recursion advantage: cleaner code, saves programmer time on naturally recursive problems.",
            "ar": "ميزة الاستدعاء الذاتي: كود أوضح وتوفير وقت المبرمج في المسائل العودية بطبيعتها."
          },
          {
            "en": "Rule: Any recursive program can also be written iteratively.",
            "ar": "قاعدة: أي برنامج عودي يمكن كتابته تكرارياً."
          }
        ]
      },
      "examSpot": {
        "tag": "Compare & True/False",
        "items": [
          {
            "en": "True/False: Any program that can be written recursively can also be written iteratively. -> TRUE!",
            "ar": "جملة مشهورة جداً في صح وغلط — الإجابة صح 100%."
          },
          {
            "en": "What are the two main overheads of recursion? Execution time and memory usage.",
            "ar": "أهم عيبين في الـ `Recursion` مقارنة بالـ `Iteration`: الوقت (`execution time`) والذاكرة (`memory usage`)."
          }
        ]
      },
      "quiz": {
        "question": "Which of the following statements about Recursion vs. Iteration is TRUE?",
        "options": [
          "Some recursive programs can never be written iteratively",
          "Recursive functions always use less memory than iterative functions",
          "Recursive functions incur execution time and memory overhead, and any recursive program can be written iteratively",
          "Iteration is always easier for programmers to write for tree and backtracking problems"
        ],
        "correct": 2,
        "explanation": "الـ `Recursion` ليه عبء إضافي في الوقت والذاكرة (`Call Stack`)، وأي برنامج عودي يمكن تحويله نظرياً وعملياً لبرنامج تكراري (`Iterative`)."
      }
    },
    {
      "num": 32,
      "title": "مقدمة الـ Backtracking ولغز الملكات الثماني (8-Queens Puzzle)",
      "enTitle": "3.5 Recursion and Backtracking: 8-Queens Puzzle",
      "explanation": [
        "ده شرح سلايد 32: بنوصل لأقوى وأشهر تطبيق للـ `Recursion` في المحاضرة وهو الـ `Backtracking` (خوارزمية التراجع)، وبندرسها من خلال لغز الشطرنج الكلاسيكي: `8-Queens Puzzle`!",
        "قواعد اللغز بسيطة جداً: عندك رقعة شطرنج `8 × 8` وعندك `8` ملكات (`Queens`). المطلوب تحط الـ 8 ملكات على الرقعة بحيث ولا ملكتين يقدروا يضربوا بعض (`No two queens can attack each other`).",
        "في الشطرنج، الملكة بتضرب في 3 اتجاهات: أي خانة في نفس الصف (`same row`)، أي خانة في نفس العمود (`same column`)، أو أي خانة على نفس القطرين (`same diagonals`). بص على الرسمة تحت في السلايد: دي بتعرض حل سليم فعلاً للـ 8 ملكات، مفيش ولا اتنين فيه بيهددوا بعض (لو قرأنا أعمدة الملكات صف بصف من 1 لـ 8 هنلاقيهم: `4, 6, 8, 2, 7, 1, 3, 5`)."
      ],
      "points": [
        {
          "term": "8-queens puzzle",
          "desc": "وضع 8 ملكات على رقعة شطرنج `8 × 8` بحيث لا تهاجم أي ملكة ملكة أخرى."
        },
        {
          "term": "Nonattacking queens condition",
          "desc": "لا يمكن لملكتين أن تكونا في: (1) نفس الصف (`same row`)، (2) نفس العمود (`same column`)، أو (3) نفس القطر (`same diagonals`)."
        },
        {
          "term": "Board Diagram in Slide",
          "desc": "حل صحيح للـ 8 ملكات: الصف 1 عمود 4، الصف 2 عمود 6، الصف 3 عمود 8، الصف 4 عمود 2، الصف 5 عمود 7، الصف 6 عمود 1، الصف 7 عمود 3، الصف 8 عمود 5."
        }
      ],
      "notebook": {
        "title": "8-Queens Puzzle Rules:",
        "lines": [
          {
            "en": "Place 8 queens on an 8x8 chessboard so none attack each other.",
            "ar": "وضع 8 ملكات على رقعة 8×8 دون أن تهاجم إحداهن الأخرى."
          },
          {
            "en": "Nonattacking constraint: No two queens share a row, column, or diagonal.",
            "ar": "شرط الأمان: لا تشترك ملكتان في صف أو عمود أو قطر."
          }
        ]
      },
      "examSpot": {
        "tag": "Problem Constraints",
        "items": [
          {
            "en": "Three attack constraints for queens: same row, same column, same diagonals.",
            "ar": "أثناء التصميم بنحط ملكة واحدة في كل صف تلقائياً، فبيبقى باقي لنا نفحص العمود والقطرين بس!"
          }
        ]
      }
    },
    {
      "num": 33,
      "title": "كيف تعمل خوارزمية التراجع؟ (Backtracking Algorithm)",
      "enTitle": "3.5 Recursion and Backtracking (Cont.) — How Backtracking Works",
      "explanation": [
        "ده شرح سلايد 33: هنا بنفهم الفلسفة العامة لخوارزمية الـ `Backtracking` (مش للـ 8-Queens بس، دي تقنية عامة بتحل السودوكو والمتاهات ومسائل القيود!).",
        "الـ `Backtracking` بتبني الحل خطوة بخطوة على شكل \"حلول جزئية\" (`partial solutions`): تحط ملكة في الصف الأول، تتأكد إنها مبتخالفش الشروط (`does not violate requirements`)، وبعدين توسّع الحل الجزئي وتروح تحط ملكة في الصف التاني، وهكذا لحد ما يكتمل الحل.",
        "طب إيه اللي يحصل لو وصلنا لصف ومفيش فيه ولا خانة آمنة نحط فيها الملكة (يعني طريق مسدود `dead end`)؟ هنا بيحصل السحر اللي اتسمت الخوارزمية عشانه: الخوارزمية بترجع خطوة لورا (`backs up`)، تشيل آخر جزء ضافته (`removes most recently added part`)، وتجرب احتمال تاني مكانها!"
      ],
      "points": [
        {
          "term": "Construct partial solutions & check requirements",
          "desc": "بناء الحل تدريجياً جزء بجزء مع التأكد عند كل خطوة إن الحل الجزئي سليم ولا يخالف القيود."
        },
        {
          "term": "Extend partial solution toward completion",
          "desc": "لو الخطوة الحالية آمنة، نستدعي الدالة عودياً لإضافة الخطوة التالية نحو إكمال الحل."
        },
        {
          "term": "Dead end -> Back up, remove most recent part, try other possibilities",
          "desc": "عند الوصول لطريق مسدود: نتراجع خطوة (عن طريق رجوع الـ Recursion)، نلغي آخر اختيار، ونجرب العمود التالي المتاح."
        }
      ],
      "easyGuide": {
        "title": "الـ Backtracking كأنك بتحل متاهة!",
        "analogy": "لو ماشي في متاهة ومعاك طباشير: بتمشي في أول ممر، ولو لقيته مسدود بتعمل Backtrack لأقرب مفترق طرق وتجرب الممر اللي بعده!",
        "steps": [
          "**جرّب (Choose):** حط ملكة في أول خانة آمنة في الصف الحالي.",
          "**استكشف (Explore):** انزل عودياً للصف اللي بعده (`k + 1`).",
          "**تراجع (Unchoose / Backtrack):** لو الصف اللي بعده مفيهوش ولا حل (طريق مسدود)، ارجع وشيل الملكة وجرب العمود اللي بعده!"
        ],
        "shortcut": "`Backtracking` = بناء حل جزئي ← فحص القيود ← لو طريق مسدود ارجع وشيل آخر خطوة وجرب غيرها."
      },
      "notebook": {
        "title": "Backtracking Algorithm Steps:",
        "lines": [
          {
            "en": "Builds solutions incrementally via valid partial solutions.",
            "ar": "يبني الحل تدريجياً عبر حلول جزئية صالحة."
          },
          {
            "en": "On dead end: back up, undo the most recent choice, try alternatives.",
            "ar": "عند الطريق المسدود: تراجع، احذف آخر اختيار، وجرب بدائل أخرى."
          }
        ]
      },
      "examSpot": {
        "tag": "Definition Question",
        "items": [
          {
            "en": "Q: What does a backtracking algorithm do when a partial solution hits a dead end?",
            "ar": "الإجابة النموذجية من السلايد: `Backs up, removes the most recently added part, and tries other possibilities`."
          }
        ]
      }
    },
    {
      "num": 34,
      "title": "تمثيل حل n-Queens كـ n-tuple وحجم فضاء البحث",
      "enTitle": "3.5 Recursion and Backtracking (Cont.) — n-Tuple Representation",
      "explanation": [
        "ده شرح سلايد 34: بدل ما نخزن رقعة كاملة `8 × 8` في الذاكرة (مصفوفة ثنائية فيها 64 خانة)، السلايد بتقدم تمثيل ذكي ومختصر جداً للحل اسمه `n-tuple`: `(x1, x2, ..., xn)`!",
        "بما إننا متأكدين إن كل صف هيبقى فيه ملكة واحدة بس، فكل اللي محتاجين نخزنه لكل صف `i` هو رقم العمود `xi` اللي اتحطت فيه الملكة رقم `i` (حيث `1 <= xi <= n`). وبكده حل الرسمة بتاعة سلايد 32 بيتكتب في سطر واحد بس: `(4, 6, 8, 2, 7, 1, 3, 5)`!",
        "كمان لاحظ المعلومة الرياضية في آخر السلايد: بما إن ولا ملكتين ينفع يكونوا في نفس العمود، فالقيم `(x1, ..., x8)` لازم تكون تبديلة (`permutation`) للأرقام من 1 لـ 8 بدون تكرار؛ يعني عدد الـ `8-tuples` المرشحة (اللي بتحقق شرط الصف والعمود ولسه محتاجة فحص الأقطار) هو `8! = 40,320` (بدل `8^8 = 16,777,216`!)."
      ],
      "points": [
        {
          "term": "n-tuple (x1, x2, ..., xn) where 1 <= xi <= n",
          "desc": "العنصر `xi` يحدد رقم العمود الذي توضع فيه الملكة الموجودة في الصف رقم `i`."
        },
        {
          "term": "Solution example for Figure 6-11: (4, 6, 8, 2, 7, 1, 3, 5)",
          "desc": "الملكة في الصف 1 عند العمود 4، في الصف 2 عند العمود 6، وهكذا لحد الصف 8 عند العمود 5 (مطابق تماماً لرسمة سلايد 32)."
        },
        {
          "term": "Number of 8-tuples representing candidate solutions: 8!",
          "desc": "عدد التبديلات الممكنة بدون تكرار صفوف أو أعمدة هو `8! = 40,320` (ومنهم 92 حلاً صحيحاً فقط بعد استبعاد تعارض الأقطار)."
        }
      ],
      "complexity": {
        "items": [
          {
            "op": "Brute-force (any cell per row)",
            "time": "O(n^n)",
            "space": "O(n)"
          },
          {
            "op": "Permutation / Backtracking worst bound",
            "time": "O(n!)",
            "space": "O(n)"
          }
        ],
        "note": "استخدام التمثيل بـ 1D array (`n-tuple`) بيقلل المساحة من `O(n^2)` لـ `O(n)`، والـ `Backtracking` بيقص فروع كتير بدري (`Pruning`) فعملياً بيجرب عدد أقل بكتير من `8!`."
      },
      "notebook": {
        "title": "n-Queens Tuple Representation:",
        "lines": [
          {
            "en": "Represented as n-tuple (x1, x2, ..., xn), 1 <= xi <= n.",
            "ar": "يُُمثل الحل بمتجه من n عنصر، حيث xi هو عمود ملكة الصف i."
          },
          {
            "en": "Example 8-queens solution: (4, 6, 8, 2, 7, 1, 3, 5).",
            "ar": "مثال حل صحيح للوحة 8×8."
          },
          {
            "en": "Total distinct column permutations for 8-queens = 8! = 40,320.",
            "ar": "عدد التبديلات المرشحة بدون تكرار صف/عمود هو 8!."
          }
        ]
      },
      "examSpot": {
        "tag": "Representation & Math",
        "items": [
          {
            "en": "What does xi mean in the n-tuple (x1, x2, ..., xn)? Column number of the ith queen in the ith row.",
            "ar": "سؤال مهم جداً: الترتيب `i` يمثل الصف (`row`)، والقيمة `xi` تمثل العمود (`column`)."
          },
          {
            "en": "Number of candidate 8-tuples (no two in same row or column) = 8!.",
            "ar": "احفظ الرقم `8!` (المضروب، مش `8^2` ولا `8^8`) لأنه مذكور نصاً في السلايد."
          }
        ]
      },
      "quiz": {
        "question": "In the n-Queens n-tuple representation (x1, x2, ..., xn), what does xi represent?",
        "options": [
          "The row number of the queen placed in column i",
          "The column number where the ith queen is placed in the ith row",
          "The number of attacks on the ith queen",
          "The diagonal index of the ith queen"
        ],
        "correct": 1,
        "explanation": "الـ index `i` بيحدد رقم الصف، والقيمة `xi` بتحدد رقم العمود اللي اتحطت فيه الملكة في الصف `i`."
      }
    },
    {
      "num": 35,
      "title": "تطبيق عملي مصوّر: حل لغز 4-Queens خطوة بخطوة",
      "enTitle": "3.5 Recursion and Backtracking (Cont.) — 4-Queens Visual Walkthrough",
      "explanation": [
        "ده شرح سلايد 35: عشان نفهم الـ `Backtracking` بعنينا من غير ما نتوه في رقعة `8 × 8` كبيرة، الدكتور بيصغّر اللغز لرقعة `4 × 4` (`4-Queens Puzzle`) وبيورينا المحاولات في 3 صفوف من الرسومات!",
        "بص على الصف الأوسط (`Finding a solution to the 4-queens puzzle`): في (a) حطينا أول ملكة في الصف 0 والعمود 0، فكل الخانات اللي عليها علامة `X` بقت محجوزة وممنوعة! في (b) حطينا الملكة التانية في الصف 1 والعمود 2 ← ده قفل الصف التالت كله بـ `X` (طريق مسدود)! فعملنا **Backtrack** في (c) وحركنا الملكة التانية للعمود 3 ← في (d) حطينا الملكة التالتة في الصف 2 والعمود 1 ← ده قفل الصف الرابع كله بـ `X` (طريق مسدود تاني!).",
        "فبما إن بدء الصف الأول بالعمود 0 فشل في كل الاحتمالات، عملنا **Backtrack** لحد الصف الأول نفسه! بص على الصف الأخير (`A solution to the 4-queens puzzle`): في (a) حركنا الملكة الأولى للعمود 1، ثم (b) التانية في الصف 1 العمود 3، ثم (c) التالتة في الصف 2 العمود 0، وأخيراً (d) الرابعة في الصف 3 العمود 2 — ومبروك، لقينا حل كامل وسليم `(1, 3, 0, 2)`!"
      ],
      "points": [
        {
          "term": "Top Figure: Square board for the 4-queens puzzle",
          "desc": "رقعة `4 × 4` فاضية (الصفوف والأعمدة مرقمة من 0 إلى 3)."
        },
        {
          "term": "Middle Figure (a-d): Dead ends when Q1 is at column 0",
          "desc": [
            "(a) `Q` في `(0,0)` → (b) `Q` في `(1,2)` تقفل الصف 2 بالكامل (Dead end!).",
            "(c) تراجع وجرّب `Q` في `(1,3)` → (d) `Q` في `(2,1)` تقفل الصف 3 بالكامل (Dead end!). إذن لا يوجد أي حل يبدأ بـ `(0,0)`."
          ]
        },
        {
          "term": "Bottom Figure (a-d): Valid solution when Q1 moves to column 1",
          "desc": "المواقع الناجحة بالترتيب: `(0,1)` ثم `(1,3)` ثم `(2,0)` ثم `(3,2)` — تمثل الـ 4-tuple `(1, 3, 0, 2)`."
        }
      ],
      "easyGuide": {
        "title": "إزاي تقرأ رسومات الـ 4-Queens في سلايد 35",
        "analogy": "كل علامة `X` في الرسمة معناها \"الخانة دي مهددة من ملكة فوق، ممنوع تحط هنا\". لو صف كامل بقى كله `X` يبقى لازم ترجع خطوة لورا!",
        "steps": [
          "المحاولة الأولى (`Q1` في العمود 0): جربنا العمود 2 في الصف التاني (فشل)، رجعنا وجربنا العمود 3 ثم العمود 1 في الصف التالت (فشل في الصف الرابع).",
          "تراجع كامل للصف الأول: نقلنا `Q1` للعمود 1.",
          "كملنا بدون تعارض: الصف 0 عمود `1` ← الصف 1 عمود `3` ← الصف 2 عمود `0` ← الصف 3 عمود `2`."
        ],
        "shortcut": "أول حل للـ `4-Queens` بترقيم 0..3 هو `(1, 3, 0, 2)` (وبترقيم 1..4 هو `(2, 4, 1, 3)`)."
      },
      "notebook": {
        "title": "4-Queens Walkthrough:",
        "lines": [
          {
            "en": "Starting at (0,0) leads to dead ends -> triggers full backtrack.",
            "ar": "البدء عند (0,0) يؤدي لطرق مسدودة فيلزم التراجع للصف الأول."
          },
          {
            "en": "Valid 0-indexed 4-Queens solution: (1, 3, 0, 2).",
            "ar": "الحل السليم بترقيم يبدأ من الصفر: (1, 3, 0, 2)."
          }
        ]
      }
    },
    {
      "num": 36,
      "title": "شجرة البحث والتراجع للغز 4-Queens (Backtracking State-Space Tree)",
      "enTitle": "3.5 Recursion and Backtracking (Cont.) — 4-Queens Tree",
      "explanation": [
        "ده شرح سلايد 36: كل محاولة وتراجع شوفناها على الرقعة في سلايد 35، بنرسمها هنا كـ شجرة (`State-Space Tree`) مرقمة بترتيب الزيارة من العقدة `1` لحد العقدة `14` (والصفوف والأعمدة هنا مرقمة من `0` إلى `3`).",
        "اتبع أرقام العقد من `1` لـ `14`: الجذر `1` بيجرب الأول `x1 = 0` (العقدة `2`: الحل الجزئي `(0)`). منها بنجرب `x2 = 1` (العقدة `3`: تعارض قطري!)، ثم `x2 = 2` (العقدة `4`: طريق مسدود)، ثم `x2 = 3` (العقدة `5`: `(0, 3)`). من `5` نجرب `x3 = 1` (العقدة `6`: `(0, 3, 1)`) فتؤدي لطريق مسدود عند العقدة `7`، ونرجع للعقدة `5` ونجرب `8` (طريق مسدود)!",
        "بما إن فرع `x1 = 0` كله خلص بدون حل، الخوارزمية بترجع للجذر `1` وتفتح فرع `x1 = 1` (العقدة `9`: `(1)`). منها `x2 = 0` (العقدة `10`: فشل)، `x2 = 2` (العقدة `11`: فشل)، `x2 = 3` (العقدة `12`: `(1, 3)` نجاح!). ومن `12` نروح لـ `x3 = 0` (العقدة `13`: `(1, 3, 0)`)، ومنها `x4 = 2` (العقدة `14`: `(1, 3, 0, 2)` — **solution**!)."
      ],
      "points": [
        {
          "term": "Rows and columns numbered zero to three (0..3)",
          "desc": "الترقيم في الشجرة وفي كود `C++` القادم يبدأ من `0` إلى `3` (وللـ 8 ملكات من `0` إلى `7`)."
        },
        {
          "term": "Left Branch (Nodes 2 -> 8): Exploring x1 = 0",
          "desc": "الفرع الأيسر يختبر كل التمديدات الممكنة لـ `(0)`، ويصل لطرق مسدودة عند `3, 4, 7, 8` فيتراجع للجذر `1`."
        },
        {
          "term": "Right Branch (Nodes 9 -> 14): Finding Solution (1, 3, 0, 2)",
          "desc": "المسار الفائز: `1 -> 9 (1) -> 12 (1,3) -> 13 (1,3,0) -> 14 (1,3,0,2) [solution]`."
        }
      ],
      "easyGuide": {
        "title": "كيف تقرأ شجرة الـ 4-Queens (العقد 1 إلى 14)",
        "analogy": "الشجرة دي بتتسجل بترتيب الـ `DFS` (العمق أولاً من الشمال لليمين) — كل ما نوصل لورقة مسدودة نطلع للأب ونكمل الفرع اللي بعده.",
        "steps": [
          "كل مستوى في الشجرة بيمثل صف من الرقعة: المستوى 1 = `x1` (الصف 0)، المستوى 2 = `x2` (الصف 1)، المستوى 3 = `x3` (الصف 2)، المستوى 4 = `x4` (الصف 3).",
          "الفرع `x1 = 0` زار العقد `2, 3, 4, 5, 6, 7, 8` ولم يجد حلاً.",
          "الفرع `x1 = 1` زار `9, 10, 11, 12, 13, 14` ووجد الحل `(1, 3, 0, 2)` عند العقدة `14`!"
        ],
        "shortcut": "الـ `Backtracking` = بحث بالعمق (`Depth-First Search`) على شجرة الحلول مع قص الفروع المرفوضة (`Pruning`)."
      },
      "notebook": {
        "title": "4-Queens Backtracking Tree:",
        "lines": [
          {
            "en": "Backtracking can be visualized as a search tree (levels = rows).",
            "ar": "يمكن تمثيل التراجع كشجرة بحث يمثل كل مستوى فيها صفاً."
          },
          {
            "en": "Left subtree (x1=0) fails completely -> backtracks to root.",
            "ar": "الفرع الأيسر (x1=0) يفشل بالكامل فيعود للجذر."
          },
          {
            "en": "Winning path: (1) -> (1,3) -> (1,3,0) -> (1,3,0,2) at node 14.",
            "ar": "المسار الناجح يصل للحل (1,3,0,2) عند العقدة 14."
          }
        ]
      }
    },
    {
      "num": 37,
      "title": "شرط القطر الرياضي ومصفوفة queensInRow",
      "enTitle": "3.5 Recursion and Backtracking (Cont.) — Diagonal Formula & queensInRow",
      "explanation": [
        "ده شرح سلايد 37: دلوقتي عايزين نحول فكرة \"ممنوع ملكتين يضربوا بعض\" لمعادلة رياضية نكتبها في كود `C++`! الصف والعمود سهلين جداً: كل صف بنحط فيه ملكة واحدة، وفحص العمود مجرد مساواة `col1 == col2`. لكن إزاي نعرف برمجياً إن ملكتين على نفس القطر؟",
        "بص على المعادلة الذهبية في السلايد: لو عندنا ملكة في الخانة `(i, j)` (صف `i`، عمود `j`)، وملكة تانية في الخانة `(k, l)` (صف `k`، عمود `l`)، فالملكتين يكونوا على نفس القطر (سواء القطر الرئيسي أو القطر العكسي) إذا وفقط إذا كان: `|j - l| == |i - k|`!",
        "ليه؟ لأن أي خط مائل بزاوية 45 درجة (قطر في مربع)، الفرق الرأسي بين أي نقطتين عليه (`|i - k|`) بيساوي دايماً الفرق الأفقي بينهما (`|j - l|`)! ولتخزين مواقع الملكات، السلايد بتعرف مصفوفة أحادية اسمها `queensInRow` حجمها `8`، بحيث `queensInRow[k]` تخزن رقم العمود للملكة الموجودة في الصف `k`."
      ],
      "points": [
        {
          "term": "Same Diagonal Condition: |j - l| == |i - k|",
          "desc": "الفرق المطلق بين العمودين يساوي الفرق المطلق بين الصفين — معادلة واحدة بتكشف القطرين (اليمين والشمال) في نفس الوقت!"
        },
        {
          "term": "Array queensInRow of size 8",
          "desc": "`queensInRow[k]` يحدد رقم العمود الذي تقف فيه الملكة في الصف رقم `k` (ترقيم `0..7`)."
        }
      ],
      "easyGuide": {
        "title": "جرّب معادلة القطر بالأرقام في 5 ثواني!",
        "analogy": "على رقعة الشطرنج، عشان تتحرك خطوة قطرية لازم تمشي خطوة في الصف وخطوة في العمود مع بعض (نفس عدد الخطوات).",
        "steps": [
          "هل `(1, 5)` و `(3, 7)` على نفس القطر؟ احسب: `|1 - 3| = 2` و `|5 - 7| = 2` ← متساويين (`2 == 2`) ← **نعم على نفس القطر!**",
          "هل `(1, 5)` و `(4, 2)` على نفس القطر (القطر العكسي)؟ احسب: `|1 - 4| = 3` و `|5 - 2| = 3` ← متساويين (`3 == 3`) ← **نعم على نفس القطر!**",
          "هل `(1, 5)` و `(3, 6)` على نفس القطر؟ احسب: `|1 - 3| = 2` و `|5 - 6| = 1` ← غير متساويين (`2 != 1`) ← **لأ، آمنة!**"
        ],
        "shortcut": "نفس القطر ⇔ `abs(row1 - row2) == abs(col1 - col2)`."
      },
      "depth": {
        "title": "ليه القيمة المطلقة (abs) بتكفي القطرين مع بعض؟",
        "paragraphs": [
          "لأن ميل القطر الرئيسي يساوي `+1` يعني `(j - l) = +(i - k)`، وميل القطر الفرعي يساوي `-1` يعني `(j - l) = -(i - k)`.",
          "ولما ناخد القيمة المطلقة للطرفين `|j - l| = |i - k|`، المعادلتين بيندمجوا في شرط واحد نظيف وسريع جداً في `C++` باستخدام الدالة `abs()` من مكتبة `<cmath>` أو `<cstdlib>`!"
        ],
        "formula": "Same Diagonal  <=>  |j - l| == |i - k|"
      },
      "notebook": {
        "title": "Diagonal Check & Array Representation:",
        "lines": [
          {
            "en": "Queens at (i, j) and (k, l) share a diagonal iff |j - l| == |i - k|.",
            "ar": "ملكتان في (i,j) و (k,l) على نفس القطر إذا تساوى فرق الأعمدة وفرق الصفوف."
          },
          {
            "en": "queensInRow[k] = column position of the queen in row k (size 8).",
            "ar": "المصفوفة queensInRow[k] تخزن رقم عمود ملكة الصف k."
          }
        ]
      },
      "examSpot": {
        "tag": "Formula Must-Know",
        "items": [
          {
            "en": "Exact diagonal formula: |j - l| == |i - k| (in C++: abs(queensInRow[j] - i) == abs(j - k)).",
            "ar": "أهم معادلة في جزء الـ 8-Queens وبتيجي دايماً في الـ MCQ وإكمال الكود!"
          }
        ]
      },
      "quiz": {
        "question": "Two queens are placed at squares (i, j) and (k, l) on a chessboard. When are they on the same diagonal?",
        "options": [
          "When i + j == k - l",
          "When |j - l| == |i - k|",
          "When i * l == j * k",
          "When j == l and i != k"
        ],
        "correct": 1,
        "explanation": "يكونان على نفس القطر (سواء الرئيسي أو العكسي) إذا وفقط إذا تساوى الفرق المطلق بين الصفين مع الفرق المطلق بين العمودين: `|j - l| == |i - k|`."
      }
    },
    {
      "num": 38,
      "title": "توضيح الأقطار على لوحة الإحداثيات 8×8",
      "enTitle": "3.5 Recursion and Backtracking (Cont.) — 8 x 8 Square Board Coordinates",
      "explanation": [
        "ده شرح سلايد 38: السلايد دي بتقدملك إثبات بصري مباشر للمعادلة اللي لسه دارسينها في سلايد 37 على لوحة إحداثيات كاملة `8 × 8` من `(0, 0)` لحد `(7, 7)`.",
        "بص على السهمين المتقاطعين في اللوحة: نقطة تقاطعهم هي الخانة `(1, 5)` (الصف `1` والعمود `5`).",
        "اتبع السهم النازل لليمين (القطر الأول): بيمر على `(0, 4)`, `(1, 5)`, `(2, 6)`, `(3, 7)` — لاحظ إن في كل خانة منهم `|row - 1| == |col - 5|`! واتبع السهم النازل للشمال (القطر التاني): بيمر على `(0, 6)`, `(1, 5)`, `(2, 4)`, `(3, 3)`, `(4, 2)`, `(5, 1)`, `(6, 0)` — وبردو في كل خانة منهم `|row - 1| == |col - 5|`!"
      ],
      "points": [
        {
          "term": "Intersection Square: (1, 5)",
          "desc": "الخانة المركزية في الرسمة التي يتقاطع عندها القطران."
        },
        {
          "term": "Main Diagonal Arrow through (1, 5)",
          "desc": "يمر بالخانات `(0,4), (1,5), (2,6), (3,7)` — مثال: عند `(3,7)` نجد `|3-1| = 2` و `|7-5| = 2`."
        },
        {
          "term": "Anti-Diagonal Arrow through (1, 5)",
          "desc": "يمر بالخانات `(0,6), (1,5), (2,4), (3,3), (4,2), (5,1), (6,0)` — مثال: عند `(6,0)` نجد `|6-1| = 5` و `|0-5| = 5`."
        }
      ],
      "notebook": {
        "title": "Visual Verification on 8x8 Grid:",
        "lines": [
          {
            "en": "Grid coordinates run from (0,0) top-left to (7,7) bottom-right.",
            "ar": "إحداثيات الرقعة من (0,0) أعلى اليسار إلى (7,7) أسفل اليمين."
          },
          {
            "en": "Both diagonals through (1,5) satisfy |row - 1| == |col - 5|.",
            "ar": "كلا القطرين المارين بـ (1,5) يحققان معادلة القيمة المطلقة."
          }
        ]
      }
    },
    {
      "num": 39,
      "title": "كود دالة الفحص canPlaceQueen(k, i) بـ C++",
      "enTitle": "3.5 Recursion and Backtracking (Cont.) — Algorithm for canPlaceQueen(k, i)",
      "explanation": [
        "ده شرح سلايد 39: هنا بنشوف الكود الفعلي بـ `C++` لأهم دالة مساعدة في حل لغز الـ 8 ملكات، وهي `canPlaceQueen(k, i)` اللي بترجع `true` أو `false` عشان تجاوب على السؤال: \"هل أمان أحط ملكة جديدة في الصف `k` والعمود `i`؟\"",
        "خد بالك من حدود الـ `for` loop: `for (int j = 0; j < k; j++)` — ليه وقفنا عند `j < k` ومكملناش لحد `8`؟ لأننا بنبني الحل صف بصف من فوق لتحت، فالملكات اللي اتحطت فعلاً لحد دلوقتي موجودة في الصفوف السابقة `0` لحد `k - 1` بس! والصفوف اللي تحت لسه فاضية.",
        "جوه الـ loop بنفحص شرطين بعلامة أو (`||`) مع كل ملكة سابقة في الصف `j` (وموقعها `(j, queensInRow[j])`): أول شرط `queensInRow[j] == i` (هل في ملكة فوق في نفس العمود `i`؟)، وتاني شرط `abs(queensInRow[j] - i) == abs(j - k)` (هل في ملكة فوق على نفس القطر؟). لو أي شرط تحقق نرجع `false` فوراً؛ ولو الـ loop خلصت بسلام بدون أي تعارض نرجع `true`!"
      ],
      "code": {
        "label": "كود دالة canPlaceQueen(k, i) في السلايد (C++)",
        "lang": "C++",
        "code": "for (int j = 0; j < k; j++)\n    if ((queensInRow[j] == i) //there is already a queen in column i\n        || (abs(queensInRow[j] - i) == abs(j - k))) //there is already\n                                                    //a queen in one of the diagonals\n                                                    //on which square (k, i) lies\n        return false;\n\nreturn true;",
        "note": "لاحظ إننا مش محتاجين نفحص \"نفس الصف\" لأننا أصلاً بنحط ملكة واحدة بس في كل صف `k`!",
        "lines": [
          {
            "code": "for (int j = 0; j < k; j++)",
            "desc": "اختبر كل الملكات الموضوعة في الصفوف السابقة من 0 إلى k-1"
          },
          {
            "code": "if ((queensInRow[j] == i) //there is already a queen in column i",
            "desc": "هل فيه ملكة تانية في نفس العمود i؟"
          },
          {
            "code": "|| (abs(queensInRow[j] - i) == abs(j - k))) //there is already",
            "desc": "أو على نفس القطر؟ (فرق الأعمدة = فرق الصفوف)"
          },
          {
            "code": "return false;",
            "desc": "لو فيه تعارض، الخانة (k, i) غير آمنة — ارجع false فوراً"
          },
          {
            "code": "return true;",
            "desc": "لو عدينا على كل الملكات بدون تعارض، الخانة آمنة"
          }
        ]
      },
      "easyGuide": {
        "title": "افهم متغيرات canPlaceQueen(k, i) عشان متتلخبطش",
        "analogy": "إنت واقف عند الصف `k` وبتختبر العمود `i`، فبتبص لفوق على كل صف قديم `j` (`0 .. k-1`) وتشوف ملكته واقفة فين.",
        "steps": [
          "`k`: رقم الصف الحالي اللي عايز تحط فيه الملكة الجديدة.",
          "`i`: رقم العمود المقترح للملكة الجديدة (الخانة المقترحة هي `(k, i)`).",
          "`j`: عدّاد بيلف على الصفوف السابقة (`0` لحد `k - 1`)، والملكة القديمة في الصف `j` مكانها `(j, queensInRow[j])`.",
          "لو `queensInRow[j] == i` (نفس العمود) أو `abs(queensInRow[j] - i) == abs(j - k)` (نفس القطر) ← `return false;`!"
        ],
        "shortcut": "افحص كل صف سابق `j < k`: لو نفس العمود أو نفس القطر ارجع `false`، وإلا بعد الـ loop ارجع `true`."
      },
      "complexity": {
        "items": [
          {
            "op": "canPlaceQueen(k, i)",
            "time": "O(k) = O(n)",
            "space": "O(1)"
          }
        ],
        "note": "الدالة بتلف على `k` صف سابق فقط في أسوأ حالة، ولا تحجز أي ذاكرة إضافية."
      },
      "notebook": {
        "title": "canPlaceQueen(k, i) Logic:",
        "lines": [
          {
            "en": "Checks only previous rows j = 0 .. k - 1 (no row check needed).",
            "ar": "تفحص الصفوف السابقة فقط من 0 إلى k-1 (لا حاجة لفحص الصف)."
          },
          {
            "en": "Conflict if queensInRow[j] == i OR abs(queensInRow[j] - i) == abs(j - k).",
            "ar": "يوجد تعارض إذا تطابق العمود أو تحققت معادلة القطر."
          },
          {
            "en": "Returns false on first conflict; returns true if loop completes.",
            "ar": "ترجع false عند أول تعارض، و true إذا انتهت الحلقة بسلام."
          }
        ]
      },
      "examSpot": {
        "tag": "Code Analysis · High Yield",
        "items": [
          {
            "en": "Why does the loop stop at j < k (not j < 8)? Because queens have only been placed in rows 0 through k - 1 so far.",
            "ar": "سؤال فهم ممتاز في الامتحان: ليه `j < k`؟ عشان الصفوف من `k` لـ `7` لسه محطناش فيها ملكات."
          },
          {
            "en": "Why is there no check for two queens in the same row? Because each row k gets at most one queen.",
            "ar": "التمثيل بـ `queensInRow[k]` بيضمن تلقائياً وجود ملكة واحدة بس في كل صف."
          }
        ]
      },
      "quiz": {
        "question": "In canPlaceQueen(k, i), why does the for loop run only for `int j = 0; j < k; j++`?",
        "options": [
          "Because rows k through 7 are never allowed to contain queens",
          "Because queens have only been placed in previous rows 0 through k - 1 so far",
          "Because the board only has k columns",
          "Because the diagonal check only works for j < k"
        ],
        "correct": 1,
        "explanation": "لأن الخوارزمية بتضع الملكات صفاً تلو الآخر من الصف `0` حتى `k - 1`، فالملكات الموجودة فعلياً على الرقعة قبل وضع ملكة الصف `k` تقع في الصفوف `0` إلى `k - 1` فقط."
      }
    },
    {
      "num": 40,
      "title": "ملخص المحاضرة الثالثة (Lecture Summary)",
      "enTitle": "Summary — Key Takeaways from Lecture 3",
      "explanation": [
        "ده شرح سلايد 40: وصلنا لصفحة الملخص الشامل اللي بتلم لك كل المحاور الأساسية في المحاضرة الثالثة في نقاط مركّزة تراجع منها ليلة الامتحان!",
        "اتعلمنا إن الـ `Recursion` هو حل المشكلة بتقليصها لنسخ أصغر من نفسها، وإننا بننفذ الخوارزميات العودية بدوال عودية (`Recursive Functions`) لازم تحتوي على `Base Case` يوقفها و `General Case` يقرّبها من التوقف.",
        "فرقنا بين الأنواع (`Direct`, `Indirect`, `Tail`, `Infinite Recursion`)، وطبقنا على أمثلة حقيقية (`Factorial`, `Fibonacci`, `Largest in Array`, `Reverse Linked List`)، وعرفنا إزاي نوازن بين الـ `Recursion` والـ `Iteration` حسب طبيعة الحل والكفاءة، واختتمنا بتقنية الـ `Backtracking` اللي بتبني الحلول جزئياً وتتراجع عند الطرق المسدودة."
      ],
      "points": [
        {
          "term": "Recursion & Recursive Functions",
          "desc": "حل المشكلة بتقليصها لنسخ أصغر من نفسها وتنفيذها بدوال تستدعي نفسها."
        },
        {
          "term": "Direct, Indirect, and Infinite Recursion",
          "desc": "الاستدعاء المباشر (`A->A`)، غير المباشر (`A->B->A`)، واللانهائي (اللي بيؤدي لنفاد الذاكرة و `Abnormal Termination`)."
        },
        {
          "term": "Choosing between Recursion and Iteration",
          "desc": "القرار يعتمد على طبيعة الحل (`nature of solution`) ومتطلبات الكفاءة (`efficiency requirements`)."
        },
        {
          "term": "Backtracking",
          "desc": "تقنية تصميم لحل المشكلات ببناء حلول جزئية والتراجع عند الطرق المسدودة (كما في لغز `8-Queens`)."
        }
      ],
      "notebook": {
        "title": "Lecture 3 Complete Summary Checklist:",
        "lines": [
          {
            "en": "Recursion = Base Case(s) + General Case reducing toward base.",
            "ar": "الاستدعاء الذاتي = حالة أساس + حالة عامة تصغّر المشكلة."
          },
          {
            "en": "Types: Direct, Indirect, Tail, Infinite (Stack Overflow).",
            "ar": "الأنواع: مباشر، غير مباشر، ذيلي، ولانهائي."
          },
          {
            "en": "Examples: fact O(n), rFibNum O(2^n), largest O(n), reversePrint O(n).",
            "ar": "الأمثلة وتعقيدها الزمني: المضروب، فيبوناتشي، أكبر عنصر، طباعة القائمة بالعكس."
          },
          {
            "en": "Recursion vs. Iteration: trade-off between clarity and time/memory overhead.",
            "ar": "المقارنة: توازن بين وضوح الكود وعبء الوقت والذاكرة."
          },
          {
            "en": "Backtracking (8-Queens): n-tuple, |j-l|==|i-k|, canPlaceQueen(k,i).",
            "ar": "التراجع ولغز الملكات: تمثيل n-tuple ومعادلة القطر ودالة الفحص."
          }
        ]
      }
    },
    {
      "num": 41,
      "title": "ختام المحاضرة الثالثة — شكراً لك!",
      "enTitle": "Thank You — End of Lecture 3",
      "explanation": [
        "ده شرح سلايد 41: شريحة الختام (`Thank You`) لنهاية المحاضرة الثالثة في هياكل البيانات (`Recursion`).",
        "برافو عليك إنك كملت الـ 41 سلايد بالكامل! قبل ما تقفل، راجع سريعاً وضع الكشكول (`Notebook`) وحل الكويزات التفاعلية على السلايدات عشان تتأكد إنك متمكن من تتبع الـ `Call Stack` لـ `fact` و `rFibNum` و `largest` و `reversePrint` ومعادلة الـ `8-Queens` قبل ما ندخل المحاضرة الرابعة (`Stacks`)!"
      ],
      "points": [
        {
          "term": "Thank You — Ready for Lecture 4 (Stacks)",
          "desc": "اللي فهمته النهارده عن الـ `Call Stack` في الذاكرة هيبقى هو نفسه الأساس اللي هنبني عليه هيكل البيانات `Stack` في المحاضرة الرابعة!"
        }
      ],
      "notebook": {
        "title": "Next Step After Lecture 3:",
        "lines": [
          {
            "en": "Master tracing: fact(3), rFibNum(2,3,4), largest(list,0,3), reversePrint(first).",
            "ar": "أتقن تتبع الأمثلة الأربعة بالورقة والقلم."
          },
          {
            "en": "Next Lecture: Stacks (LIFO) — the exact structure behind recursion!",
            "ar": "المحاضرة القادمة: المكدس (Stacks) — الهيكل الذي يقوم عليه الاستدعاء الذاتي!"
          }
        ]
      }
    }
  ]
};
})(typeof window !== 'undefined' ? window : globalThis);
