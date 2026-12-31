/**
 * ==============================================================================
 * بيانات المقررات للأدوات الذكية: الشرح التفاعلي + محاكي الميدتيرم
 * ==============================================================================
 */
(function () {
  'use strict';

  // بيانات الشرح التفاعلي ومحاكي الميدتيرم لكل مقرر
  const COURSE_POWER_DATA = {
    'data-structure': {
      interactiveHub: {
        mainUrl: '',
        mainLabel: '',
        desc: 'شرح سلايد بسلايد لجميع محاضرات هياكل البيانات (9 محاضرات · 450 سلايد) مع ملخص الكشكول المسطّر وتتبع كود C++ ومواضع الامتحان.',
        items: [
          {
            title: 'المحاضرة 1: مقدمة هياكل البيانات والمصفوفات والقوالب',
            sub: '53 سلايد · ADT، الـ Arrays (1D/2D)، و C++ Templates',
            code: 'LEC 01',
            tag: 'شرح تفاعلي',
            url: 'study/ds/lesson.html?lecture=1'
          },
          {
            title: 'المحاضرة 2: القوائم المتصلة (Linked Lists)',
            sub: '40 سلايد · SLL، DLL، CLL، الإضافة والحذف وتتبع المؤشرات',
            code: 'LEC 02',
            tag: 'شرح تفاعلي',
            url: 'study/ds/lesson.html?lecture=2'
          },
          {
            title: 'المحاضرة 3: الاستدعاء الذاتي (Recursion)',
            sub: '41 سلايد · Base Case، الـ Call Stack، المضروب، فيبوناتشي، و 8-Queens',
            code: 'LEC 03',
            tag: 'شرح تفاعلي',
            url: 'study/ds/lesson.html?lecture=3'
          },
          {
            title: 'المحاضرة 4: المكدس (Stacks) وتطبيقاته',
            sub: '36 سلايد · LIFO، تنفيذ بالمصفوفة والقائمة، الأقواس و Postfix',
            code: 'LEC 04',
            tag: 'شرح تفاعلي',
            url: 'study/ds/lesson.html?lecture=4'
          },
          {
            title: 'المحاضرة 5: الطوابير (Queues & PQ) وحاويات STL',
            sub: '101 سلايد · FIFO، Circular Queue، Priority Queue، و C++ STL',
            code: 'LEC 05',
            tag: 'شرح تفاعلي',
            url: 'study/ds/lesson.html?lecture=5'
          },
          {
            title: 'المحاضرة 6: الأشجار وأشجار البحث الثنائية (Trees & BST)',
            sub: '68 سلايد · Binary Trees، Traversals، وعمليات BST والحذف',
            code: 'LEC 06',
            tag: 'شرح تفاعلي',
            url: 'study/ds/lesson.html?lecture=6'
          },
          {
            title: 'المحاضرة 7: الرسوم البيانية (Graphs)',
            sub: '34 سلايد · Adjacency Matrix/List، ومرور BFS و DFS',
            code: 'LEC 07',
            tag: 'شرح تفاعلي',
            url: 'study/ds/lesson.html?lecture=7'
          },
          {
            title: 'المحاضرة 8: خوارزميات البحث (Searching Algorithms)',
            sub: '25 سلايد · Linear Search، Binary Search وتحليل التعقيد الزمني',
            code: 'LEC 08',
            tag: 'شرح تفاعلي',
            url: 'study/ds/lesson.html?lecture=8'
          },
          {
            title: 'المحاضرة 9: خوارزميات الترتيب (Sorting Algorithms)',
            sub: '52 سلايد · Selection، Bubble، Insertion، Merge، Quick Sort والمقارنة',
            code: 'LEC 09',
            tag: 'شرح تفاعلي',
            url: 'study/ds/lesson.html?lecture=9'
          }
        ],
        codeItems: [
          {
            title: 'الشابتر 1: مقدمة هياكل البيانات، المصفوفات (1D/2D/3D) و C++ Templates',
            sub: '5 أقسام تسلسلية · النظري الكامل (ADT و Linear/Non-Linear و Row-Major) + 22 كود C++ مشروح سطر بسطر',
            code: 'CH 01 · GUIDE',
            tag: '5 أقسام · 22 كود',
            icon: 'code-2',
            ctaLabel: 'افتح شرح الشابتر والأكواد',
            url: 'study/ds/codes.html?lecture=1'
          },
          {
            title: 'الشابتر 2: القوائم المتصلة (Linked Lists) وعملياتها الكاملة',
            sub: '6 أقسام تسلسلية · نظري SLL/DLL/CLL و Node/Head + كل أكواد الإدراج والحذف والمرور والبحث سطر بسطر',
            code: 'CH 02 · GUIDE',
            tag: '6 أقسام · 10 أكواد',
            icon: 'code-2',
            ctaLabel: 'افتح شرح الشابتر والأكواد',
            url: 'study/ds/codes.html?lecture=2'
          },
          {
            title: 'الشابتر 3: الاستدعاء الذاتي (Recursion)، Call Stack، و Backtracking',
            sub: '6 أقسام تسلسلية · Base/General Case والـ Call Stack وأنواع Recursion و N-Queens + 11 كود مشروح',
            code: 'CH 03 · GUIDE',
            tag: '6 أقسام · 11 كود',
            icon: 'code-2',
            ctaLabel: 'افتح شرح الشابتر والأكواد',
            url: 'study/ds/codes.html?lecture=3'
          },
          {
            title: 'الشابتر 4: المكدس (Stack ADT) وتنفيذه بالمصفوفة والقائمة المتصلة',
            sub: '4 أقسام تسلسلية · مبدأ LIFO والعمليات الستة و Overflow/Underflow + 18 كود لـ Array Stack و Stack<T>',
            code: 'CH 04 · GUIDE',
            tag: '4 أقسام · 18 كود',
            icon: 'code-2',
            ctaLabel: 'افتح شرح الشابتر والأكواد',
            url: 'study/ds/codes.html?lecture=4'
          },
          {
            title: 'الشابتر 5: الطوابير (Simple / Circular / Priority Queue)',
            sub: '6 أقسام تسلسلية · نظري FIFO وأنواع الطوابير (البسيط، الدائري، الأولوية) + 36 كود كامل مشروح سطر بسطر',
            code: 'CH 05 · GUIDE',
            tag: '6 أقسام · 36 كود',
            icon: 'code-2',
            ctaLabel: 'افتح شرح الشابتر والأكواد',
            url: 'study/ds/codes.html?lecture=5'
          },
          {
            title: 'الشابتر 6: الأشجار الثنائية، التجول، وأشجار البحث الثنائية (Trees & BST)',
            sub: '5 أقسام تسلسلية · كل مصطلحات الأشجار والرسومات وعمليات BST (بحث/إدراج/حذف) + 5 أكواد Traversals و count',
            code: 'CH 06 · GUIDE',
            tag: '5 أقسام · 5 أكواد',
            icon: 'code-2',
            ctaLabel: 'افتح شرح الشابتر والأكواد',
            url: 'study/ds/codes.html?lecture=6'
          },
          {
            title: 'الشابتر 7: الرسوم البيانية (Graphs) والتمثيل بالـ Matrix و Adjacency List',
            sub: '4 أقسام تسلسلية · كل مصطلحات Graphs و Digraphs و Matrix vs List بالرسومات + كود Adjacency List الكامل',
            code: 'CH 07 · GUIDE',
            tag: '4 أقسام · كود شامل',
            icon: 'code-2',
            ctaLabel: 'افتح شرح الشابتر والأكواد',
            url: 'study/ds/codes.html?lecture=7'
          },
          {
            title: 'الشابتر 8: خوارزميات البحث (Linear, Binary, BST, Interpolation, Jump)',
            sub: '5 أقسام تسلسلية · شرح كل خوارزميات البحث الخمسة والمقارنة الختامية + 3 أكواد مع تصحيح أخطاء السلايد',
            code: 'CH 08 · GUIDE',
            tag: '5 أقسام · 3 أكواد',
            icon: 'code-2',
            ctaLabel: 'افتح شرح الشابتر والأكواد',
            url: 'study/ds/codes.html?lecture=8'
          },
          {
            title: 'الشابتر 9: خوارزميات الترتيب (Insertion, Selection, Bubble, Merge, Quick, ...)',
            sub: '6 أقسام تسلسلية · شرح كل خوارزميات الترتيب الداخلية والخارجية والمقارنة الشاملة + 4 أكواد C++',
            code: 'CH 09 · GUIDE',
            tag: '6 أقسام · 4 أكواد',
            icon: 'code-2',
            ctaLabel: 'افتح شرح الشابتر والأكواد',
            url: 'study/ds/codes.html?lecture=9'
          }
        ],
        practiceBank: {
          title: 'بنك أسئلة وتدريبات هياكل البيانات الشامل (103 سؤالاً)',
          sub: 'تدريب تفاعلي شامل لجميع المحاضرات وأسئلة امتحانات الميدتيرم والفاينل',
          url: 'study/ds/question-bank.html',
          label: 'فتح بنك التدريبات الشامل'
        }
      },
      chapterQuizzes: [
        {
          id: '1',
          code: 'LEC 01',
          tag: '38 سؤال',
          title: 'كويز المحاضرة 1: المقدمة والمصفوفات والقوالب',
          sub: 'ADT، المصفوفات 1D/2D و Static/Dynamic، المؤشرات، struct/union، و C++ Templates',
          url: 'study/ds/quiz.html?chapter=1'
        },
        {
          id: '2',
          code: 'LEC 02',
          tag: '25 سؤال',
          title: 'كويز المحاضرة 2: القوائم المتصلة (Linked Lists)',
          sub: 'SLL، DLL، CLL، CDLL، deleteAtPosition، countNodes، Dummy Node وتتبع المؤشرات',
          url: 'study/ds/quiz.html?chapter=2'
        },
        {
          id: '3',
          code: 'LEC 03',
          tag: '9 أسئلة',
          title: 'كويز المحاضرة 3: الاستدعاء الذاتي (Recursion)',
          sub: 'Base Case، Call Stack، ورسوم تتبع fact(4) و fib(4) و fib(5) و sum(4)',
          url: 'study/ds/quiz.html?chapter=3'
        },
        {
          id: '4',
          code: 'LEC 04',
          tag: '17 سؤال',
          title: 'كويز المحاضرة 4: المكدس (Stacks) وتطبيقاته',
          sub: 'LIFO، Array/Linked Stack، top و Overflow/Underflow، الأقواس و Postfix',
          url: 'study/ds/quiz.html?chapter=4'
        },
        {
          id: '5',
          code: 'LEC 05',
          tag: '27 سؤال',
          title: 'كويز المحاضرة 5: الطوابير (Queues & PQ) و STL',
          sub: 'FIFO، Circular Queue، Deque، LinkedQueue، و Scrambler Ride Case Study',
          url: 'study/ds/quiz.html?chapter=5'
        },
        {
          id: '6',
          code: 'LEC 06',
          tag: '21 سؤال',
          title: 'كويز المحاضرة 6: الأشجار وأشجار البحث الثنائية (Trees & BST)',
          sub: 'Binary Trees بالرسم، Traversals، BST Insert/Delete، University BST، AVL و Heap',
          url: 'study/ds/quiz.html?chapter=6'
        },
        {
          id: '7',
          code: 'LEC 07',
          tag: '9 أسئلة',
          title: 'كويز المحاضرة 7: الرسوم البيانية (Graphs)',
          sub: 'Matrix vs List، BFS vs DFS، Dijkstra بالرسم وجدول الخطوات، و Strongly Connected',
          url: 'study/ds/quiz.html?chapter=7'
        },
        {
          id: '8',
          code: 'LEC 08',
          tag: '17 سؤال',
          title: 'كويز المحاضرة 8: خوارزميات البحث والتحليل (Searching & Big-O)',
          sub: 'Linear & Binary Search، Trace 37، Order of Growth، Time/Space Complexity',
          url: 'study/ds/quiz.html?chapter=8'
        },
        {
          id: '9',
          code: 'LEC 09',
          tag: '10 أسئلة',
          title: 'كويز المحاضرة 9: خوارزميات الترتيب (Sorting)',
          sub: 'جداول تتبع Insertion و Selection Sort + مقارنة شاملة مع Bubble/Merge/Quick + كود C++',
          url: 'study/ds/quiz.html?chapter=9'
        }
      ],
      pastExams: [
        {
          id: 'mid-2026-ai',
          kind: 'midterm',
          code: 'MID NOV 2026 · AI',
          tag: '3 أسئلة · 15 درجة',
          hasEssay: true,
          title: 'ميدتيرم نوفمبر 2026 — AI & DS (محلول نموذجياً)',
          sub: 'LinkedQueue (isEmpty/enqueue/dequeue) + C++ Templates swapValues + رسم شجرة fib(4)',
          url: 'study/ds/quiz.html?exam=mid-2026-ai'
        },
        {
          id: 'mid-2026-gen',
          kind: 'midterm',
          code: 'MID NOV 2026 · GEN',
          tag: '3 أسئلة · 15 درجة',
          hasEssay: true,
          title: 'ميدتيرم نوفمبر 2026 — الشعبة العامة (محلول نموذجياً)',
          sub: 'تتبع sum(4) + Linear vs Circular Queue & Stack Overflow/Underflow + كود Array Stack',
          url: 'study/ds/quiz.html?exam=mid-2026-gen'
        },
        {
          id: 'mid-2026-ahlya',
          kind: 'midterm',
          code: 'MID NOV 2026 · AHLYA',
          tag: '3 أسئلة · 15 درجة',
          hasEssay: true,
          title: 'ميدتيرم جامعة الزقازيق الأهلية — 5 نوفمبر 2026 (AI)',
          sub: 'Templates & Stack Overflow/Underflow + رسم تتبع fact(4) + كود ورسم deleteAtPosition',
          url: 'study/ds/quiz.html?exam=mid-2026-ahlya'
        },
        {
          id: 'mid-2025',
          kind: 'midterm',
          code: 'MID 2025 · MODEL A',
          tag: '4 أسئلة · 15 درجة',
          hasEssay: true,
          title: 'ميدتيرم 2025 الرسمي كامل (Model A)',
          sub: 'جدول مقارنة Stack/Queue/PQ + لماذا Linked List + كود countNodes + simulateCustomerService',
          url: 'study/ds/quiz.html?exam=mid-2025'
        },
        {
          id: 'mid-2024',
          kind: 'midterm',
          code: 'MID NOV 2024',
          tag: '13 سؤال · 15 درجة',
          hasEssay: true,
          title: 'ميدتيرم نوفمبر 2024 الرسمي كامل (Q1–Q3)',
          sub: 'Q1 (8 أكمل) + Q2 (جدولا مقارنة Arrays و Queues) + Q3 (3 دوال C++ كاملة)',
          url: 'study/ds/quiz.html?exam=mid-2024'
        },
        {
          id: 'final-2025',
          kind: 'final',
          code: 'FINAL 2025–2026',
          tag: '26 سؤال · 60 درجة',
          hasEssay: true,
          title: 'فاينل 2025–2026 الرسمي كامل (مرتب Q1–Q5)',
          sub: 'Q1 (16 MCQ) + Q2 (مقارنات و SLL) + Q3 (Templates ورسم Tree) + Q4 (BST ورسم Dijkstra) + Q5 (Stack)',
          url: 'study/ds/quiz.html?exam=final-2025'
        },
        {
          id: 'final-2023',
          kind: 'final',
          code: 'FINAL DEC 2023 · MODEL 4',
          tag: '60 سؤال · بدون الملغي',
          hasEssay: false,
          title: 'فاينل ديسمبر 2023 الرسمي كامل (Scrambler + BST + MCQ)',
          sub: 'الورقة الكاملة مرتبة Q1–Q80: دراسة حالة Scrambler Ride + University BST بالرسم + كل أسئلة المنهج',
          url: 'study/ds/quiz.html?exam=final-2023'
        },
        {
          id: 'final-2022',
          kind: 'final',
          code: 'FINAL 2022 · MODEL E',
          tag: '25 سؤال · MCQ',
          hasEssay: false,
          title: 'فاينل 2022 الرسمي كامل (Model E)',
          sub: 'Stacks + Trees/Heaps/Graphs + مفاهيم ADT والمصفوفات + Structs/Unions و Linked Lists/CDLL',
          url: 'study/ds/quiz.html?exam=final-2022'
        },
        {
          id: 'expected-2026',
          kind: 'final',
          code: 'EXPECTED 2026',
          tag: '11 سؤال · متوقع',
          hasEssay: true,
          title: 'حزمة الأسئلة المتوقعة للفاينل 2026 (مرتبة ومحلولة)',
          sub: 'Recursion + Graphs (Matrix vs List & BFS/DFS) + جدول تتبع Binary Search + جداول وكود Sorting',
          url: 'study/ds/quiz.html?exam=expected-2026'
        }
      ],
      midtermQuestions: [
        {
          id: 'ds-q1',
          lectureId: '0',
          lectureLabel: 'المحاضرة 0: Pointers & Memory',
          topic: 'Pointers & Dynamic Memory',
          question: 'What happens in C++ if a pointer pointing to dynamically allocated heap memory is reassigned without calling delete first?',
          options: [
            'A compilation error occurs immediately',
            'A Memory Leak occurs because the heap block loses its reference',
            'The operating system garbage collector frees it immediately',
            'A Stack Overflow exception is thrown'
          ],
          correct: 1,
          explanation: 'عند تغيير قيمة المؤشر دون عمل delete للمساحة المحجوزة بـ new على الـ Heap، تظل المساحة محجوزة بدون أي مؤشر يشير إليها، وهو ما يُعرف بـ Memory Leak.'
        },
        {
          id: 'ds-q2',
          lectureId: '0',
          lectureLabel: 'المحاضرة 0: Pointers & Memory',
          topic: 'Dangling Pointers',
          question: 'After executing "delete ptr;", what is "ptr" called if it is not set to nullptr?',
          options: [
            'Wild Pointer',
            'Null Reference',
            'Dangling Pointer',
            'Smart Pointer'
          ],
          correct: 2,
          explanation: 'المؤشر الذي لا يزال يحتفظ بعنوان ذاكرة تم تحريرها بـ delete يُسمى Dangling Pointer، وأفضل ممارسة هي تعيين ptr = nullptr فوراً بعد delete.'
        },
        {
          id: 'ds-q3',
          lectureId: '1',
          lectureLabel: 'المحاضرة 1: Arrays & Templates',
          topic: '2D Array Addressing',
          question: 'Given a 2D array int A[10][20] stored in Row-Major order with Base Address = 1000 and sizeof(int) = 4 bytes, what is the address of A[2][5]?',
          options: [
            '1180',
            '1100',
            '1208',
            '1028'
          ],
          correct: 0,
          explanation: 'في نظام Row-Major: Address(A[i][j]) = Base + (i * N + j) * size = 1000 + (2 * 20 + 5) * 4 = 1000 + 45 * 4 = 1180.'
        },
        {
          id: 'ds-q4',
          lectureId: '1',
          lectureLabel: 'المحاضرة 1: Arrays & Templates',
          topic: 'C++ Templates & ADTs',
          question: 'Which C++ feature allows writing a single class definition (such as DynamicStack<T>) that works with any data type?',
          options: [
            'Virtual Functions',
            'Class Templates (template <typename T>)',
            'Operator Overloading',
            'Friend Classes'
          ],
          correct: 1,
          explanation: 'القوالب (Templates) باستخدام template <typename T> تسمح بإنشاء هياكل بيانات عامة (Generic Data Structures) تعمل مع int أو double أو string دون تكرار الكود.'
        },
        {
          id: 'ds-q5',
          lectureId: '2',
          lectureLabel: 'المحاضرة 2: Linked Lists',
          topic: 'Singly Linked List Insertion',
          question: 'What is the time complexity of inserting a new node at the beginning (head) of a Singly Linked List?',
          options: [
            'O(1)',
            'O(log n)',
            'O(n)',
            'O(n log n)'
          ],
          correct: 0,
          explanation: 'الإضافة في بداية الـ Linked List تتطلب خطوتين ثابتتين فقط (newNode->next = head; head = newNode;)، وبالتالي تعقيدها الزمني O(1).'
        },
        {
          id: 'ds-q6',
          lectureId: '2',
          lectureLabel: 'المحاضرة 2: Linked Lists',
          topic: 'Pointer Order in Insertion',
          question: 'When inserting newNode right after node "curr" in a Singly Linked List, which statement order is correct?',
          options: [
            'curr->next = newNode; newNode->next = curr->next;',
            'newNode->next = curr->next; curr->next = newNode;',
            'newNode->next = head; head->next = curr;',
            'delete curr->next; curr->next = newNode;'
          ],
          correct: 1,
          explanation: 'يجب أولاً ربط newNode ببقية القائمة عبر newNode->next = curr->next ثم جعل curr يشير إلى newNode؛ عكس الترتيب يضيّع عنوان باقي القائمة!'
        },
        {
          id: 'ds-q7',
          lectureId: '2',
          lectureLabel: 'المحاضرة 2: Linked Lists',
          topic: 'Doubly Linked List',
          question: 'Compared to a Singly Linked List, what is the primary advantage of a Doubly Linked List?',
          options: [
            'It uses less memory per node',
            'It allows O(1) random access by index like an array',
            'It allows bidirectional traversal and O(1) deletion of a given node pointer without searching for its predecessor',
            'It does not require dynamic memory allocation'
          ],
          correct: 2,
          explanation: 'وجود مؤشر prev في الـ Doubly Linked List يسمح بالحركة في الاتجاهين وحذف أي عقدة بمعلومية مؤشرها مباشرة في O(1).'
        },
        {
          id: 'ds-q8',
          lectureId: '3',
          lectureLabel: 'المحاضرة 3: Recursion & Call Stack',
          topic: 'Recursion & Call Stack',
          question: 'Which data structure is used internally by the system to manage function calls and local variables during recursion?',
          options: [
            'Priority Queue',
            'System Call Stack (LIFO)',
            'Circular Linked List',
            'Hash Table'
          ],
          correct: 1,
          explanation: 'يستخدم النظام الـ Call Stack (الذي يعمل بمبدأ LIFO) لتخزين Activation Records (المعاملات، المتغيرات المحلية، وعنوان العودة) لكل استدعاء.'
        },
        {
          id: 'ds-q9',
          lectureId: '3',
          lectureLabel: 'المحاضرة 3: Recursion & Call Stack',
          topic: 'Base Case in Recursion',
          question: 'What happens if a recursive function lacks a reachable Base Case?',
          options: [
            'It automatically converts to an iterative loop',
            'It returns 0 by default',
            'It causes infinite recursion leading to a Stack Overflow runtime error',
            'It frees all heap memory'
          ],
          correct: 2,
          explanation: 'غياب الـ Base Case يؤدي إلى استمرار تراكم Stack Frames في الـ Call Stack حتى تمتلئ ذاكرة المكدس ويحدث خطأ Stack Overflow.'
        },
        {
          id: 'ds-q10',
          lectureId: '4',
          lectureLabel: 'المحاضرة 4: Stacks ADT',
          topic: 'Stack Postfix Evaluation',
          question: 'What is the value of the Postfix expression: "6 3 2 + * 4 -"?',
          options: [
            '26',
            '16',
            '34',
            '10'
          ],
          correct: 0,
          explanation: 'ندفع 6 ثم 3 ثم 2. عند (+) نجمع 3+2=5، ثم عند (*) نضرب 6*5=30، ثم ندفع 4، وعند (-) نطرح 30-4 = 26.'
        },
        {
          id: 'ds-q11',
          lectureId: '4',
          lectureLabel: 'المحاضرة 4: Stacks ADT',
          topic: 'DynamicStack Implementation',
          question: 'In an array-based Stack where top starts at -1, what is the condition for Stack Underflow?',
          options: [
            'top == capacity - 1',
            'top == 0',
            'top == -1',
            'top == capacity'
          ],
          correct: 2,
          explanation: 'عندما يبدأ المؤشر top من -1، فإن كون top == -1 يعني أن المكدس فارغ تماماً، ومحاولة عمل pop() أو peek() حينها تسبب Stack Underflow.'
        },
        {
          id: 'ds-q12',
          lectureId: '5',
          lectureLabel: 'المحاضرة 5: Queues & Priority Queues',
          topic: 'Circular Queue Arithmetic',
          question: 'In a Circular Queue of capacity 8, if rear is currently at index 7 and one element is enqueued (assuming space exists), what becomes the new value of rear?',
          options: [
            '8',
            '0',
            '1',
            '-1'
          ],
          correct: 1,
          explanation: 'طبقاً لمعادلة الطابور الدائري: rear = (rear + 1) % capacity = (7 + 1) % 8 = 0.'
        }
      ]
    },

    'computer-architecture': {
      interactiveHub: {
        mainUrl: 'study/arch/lesson.html?lecture=1', mainLabel: 'شرح الفصول', items: [
  {
    "title": "Chapter 1 · Basic Concepts and Computer Evolution",
    "lectureId": 1,
    "code": "CH 01",
    "tag": "شرح الفصل",
    "sub": "الفصل الأول كامل من 1.1 لحد 1.8.",
    "url": "study/arch/lesson.html?lecture=1"
  },
  {
    "title": "Chapter 3 · Computer Function and Interconnection",
    "lectureId": 2,
    "code": "CH 03",
    "tag": "شرح الفصل",
    "sub": "المقرر هو 3.1 لحد آخر 3.4 بس: سلايدات الشرح لحد سلايد 28، وفي الكتاب لحد ما يبدأ عنوان 3.5 في صفحة 102. الـPoint-to-Point وQPI وPCIe مش ضمن الشرح.",
    "url": "study/arch/lesson.html?lecture=2"
  },
  {
    "title": "Chapter 4 · Cache Memory",
    "lectureId": 3,
    "code": "CH 04",
    "tag": "شرح الفصل",
    "sub": "من أول 4.1 لآخر 4.3. نقف قبل Pentium 4 Cache Organization في 4.4. سلايدات الدكتور لحد 52 مرتبطة بالمقرر.",
    "url": "study/arch/lesson.html?lecture=3"
  },
  {
    "title": "Chapter 5 · Internal Memory",
    "lectureId": 4,
    "code": "CH 05",
    "tag": "شرح الفصل",
    "sub": "المقرر 5.1 بس، بما فيه شكل 5.3 والـChip Packaging والـInterleaving. بنقف قبل Error Correction. مش هندخل على DDR أو تفاصيل Flash في 5.4.",
    "url": "study/arch/lesson.html?lecture=4"
  },
  {
    "title": "Chapter 7 · Input/Output",
    "lectureId": 5,
    "code": "CH 07",
    "tag": "شرح الفصل",
    "sub": "من External Devices لحد نهاية DMA في 7.5، بما فيه مثال 8237A. بنقف قبل 7.6 Direct Cache Access؛ السلايدات 1–31 هي نطاق الشرح.",
    "url": "study/arch/lesson.html?lecture=5"
  },
  {
    "title": "Chapter 10 · Computer Arithmetic",
    "code": "CH 10 · §10.4 + Nov 7",
    "lectureId": 8,
    "tag": "شرح الفصل",
    "url": "study/arch/lesson.html?lecture=8",
    "sub": "10.4 Only، ومعاه بالقدر المطلوب سؤالا 10.10 و10.11 من تعليق محاضرة 7 نوفمبر. ملف ص350–360 فيه سياق إضافي، ومش كله مقرر."
  },
  {
    "title": "Chapter 14 · Processor Structure and Function",
    "lectureId": 6,
    "code": "CH 14",
    "tag": "شرح الفصل",
    "sub": "اقرأ من صفحة 489 لحد 514 من الجزء المرفق. أسئلة شيت 14 كلها موجودة، بما فيها طرق التعامل مع الـBranch ومسألة 14.7. مش بنفتح باقي الفصل كأنه مقرر.",
    "url": "study/arch/lesson.html?lecture=6"
  },
  {
    "title": "Chapter 20 · Control Unit Operation",
    "lectureId": 7,
    "code": "CH 20",
    "tag": "شرح الفصل",
    "sub": "المقرر من صفحة 708 لحد 720. أضفنا تعريف Hardwired Control المطلوب صراحة في شيت 20.8؛ ده مش معناه إن بقية الفصل كلها مطلوبة.",
    "url": "study/arch/lesson.html?lecture=7"
  }
]
      },
      chapterQuizzes: [
  {
    "title": "Chapter 1 · Basic Concepts and Computer Evolution",
    "lectureId": 1,
    "code": "CH 01",
    "sub": "شيت الدكتور، مراجعة المفاهيم، وتدريب مرتبط بالمقرر.",
    "url": "study/arch/quiz.html?chapter=1&set=doctor"
  },
  {
    "title": "Chapter 3 · Computer Function and Interconnection",
    "lectureId": 2,
    "code": "CH 03",
    "sub": "شيت الدكتور، مراجعة المفاهيم، وتدريب مرتبط بالمقرر.",
    "url": "study/arch/quiz.html?chapter=3&set=doctor"
  },
  {
    "title": "Chapter 4 · Cache Memory",
    "lectureId": 3,
    "code": "CH 04",
    "sub": "شيت الدكتور، مراجعة المفاهيم، وتدريب مرتبط بالمقرر.",
    "url": "study/arch/quiz.html?chapter=4&set=doctor"
  },
  {
    "title": "Chapter 5 · Internal Memory",
    "lectureId": 4,
    "code": "CH 05",
    "sub": "شيت الدكتور، مراجعة المفاهيم، وتدريب مرتبط بالمقرر.",
    "url": "study/arch/quiz.html?chapter=5&set=doctor"
  },
  {
    "title": "Chapter 7 · Input/Output",
    "lectureId": 5,
    "code": "CH 07",
    "sub": "شيت الدكتور، مراجعة المفاهيم، وتدريب مرتبط بالمقرر.",
    "url": "study/arch/quiz.html?chapter=7&set=doctor"
  },
  {
    "title": "Chapter 10 · Computer Arithmetic",
    "code": "CH 10 · §10.4 + Nov 7",
    "lectureId": 8,
    "tag": "كويز الفصل",
    "url": "study/arch/quiz.html?chapter=10&set=doctor",
    "sub": "أسئلة الدكتور الخمسة من تعليق 7 نوفمبر، مع أسئلة الامتحانات والتدريب في النطاق."
  },
  {
    "title": "Chapter 14 · Processor Structure and Function",
    "lectureId": 6,
    "code": "CH 14",
    "sub": "شيت الدكتور، مراجعة المفاهيم، وتدريب مرتبط بالمقرر.",
    "url": "study/arch/quiz.html?chapter=14&set=doctor"
  },
  {
    "title": "Chapter 20 · Control Unit Operation",
    "lectureId": 7,
    "code": "CH 20",
    "sub": "شيت الدكتور، مراجعة المفاهيم، وتدريب مرتبط بالمقرر.",
    "url": "study/arch/quiz.html?chapter=20&set=doctor"
  }
],
      pastExams: [
        {"title": "Midterm · November 2026", "kind": "midterm", "archivePaper": true, "tag": "كويز محلول", "sub": "15 بند تدريب · نفس ترتيب الورقة، مع تفسير الاختيارات وإجابات إنجليزية مقترحة. صور الأصل متاحة جوّه الكويز.", "url": "study/arch/quiz.html?exam=mid-2026"},
        {"title": "Final · 31 December 2025", "kind": "final", "archivePaper": true, "tag": "كويز محلول", "sub": "31 بند تدريب · نفس ترتيب الورقة، مع تفسير الاختيارات وإجابات إنجليزية مقترحة. صور الأصل متاحة جوّه الكويز.", "url": "study/arch/quiz.html?exam=final-dec-2025"},
        {
          "title": "Final 2025",
          "kind": "final",
          "year": "2025",
          "url": "materials/arch/COA_Past_Papers.pdf#page=1",
          "sub": "الورقة الأصلية · صفحات 1–5 في الأرشيف. مش كل أسئلة السنين اللي فاتت داخلة في مقرر السنة دي؛ الحلّ المشروح لسه مش منشور.",
          "archivePaper": true
        },
        {
          "title": "Mid 2024",
          "kind": "midterm",
          "year": "2024",
          "url": "materials/arch/COA_Past_Papers.pdf#page=6",
          "sub": "الورقة الأصلية · صفحات 6–6 في الأرشيف. مش كل أسئلة السنين اللي فاتت داخلة في مقرر السنة دي؛ الحلّ المشروح لسه مش منشور.",
          "archivePaper": true
        },
        {
          "title": "Final 2024",
          "kind": "final",
          "year": "2024",
          "url": "materials/arch/COA_Past_Papers.pdf#page=7",
          "sub": "الورقة الأصلية · صفحات 7–10 في الأرشيف. مش كل أسئلة السنين اللي فاتت داخلة في مقرر السنة دي؛ الحلّ المشروح لسه مش منشور.",
          "archivePaper": true
        },
        {
          "title": "Mid 2023",
          "kind": "midterm",
          "year": "2023",
          "url": "materials/arch/COA_Past_Papers.pdf#page=11",
          "sub": "الورقة الأصلية · صفحات 11–12 في الأرشيف. مش كل أسئلة السنين اللي فاتت داخلة في مقرر السنة دي؛ الحلّ المشروح لسه مش منشور.",
          "archivePaper": true
        },
        {
          "title": "Final 2023",
          "kind": "final",
          "year": "2023",
          "url": "materials/arch/COA_Past_Papers.pdf#page=13",
          "sub": "الورقة الأصلية · صفحات 13–16 في الأرشيف. مش كل أسئلة السنين اللي فاتت داخلة في مقرر السنة دي؛ الحلّ المشروح لسه مش منشور.",
          "archivePaper": true
        },
        {
          "title": "Mid 2022",
          "kind": "midterm",
          "year": "2022",
          "url": "materials/arch/COA_Past_Papers.pdf#page=17",
          "sub": "الورقة الأصلية · صفحات 17–18 في الأرشيف. مش كل أسئلة السنين اللي فاتت داخلة في مقرر السنة دي؛ الحلّ المشروح لسه مش منشور.",
          "archivePaper": true
        },
        {
          "title": "Final 2022",
          "kind": "final",
          "year": "2022",
          "url": "materials/arch/COA_Past_Papers.pdf#page=19",
          "sub": "الورقة الأصلية · صفحات 19–22 في الأرشيف. مش كل أسئلة السنين اللي فاتت داخلة في مقرر السنة دي؛ الحلّ المشروح لسه مش منشور.",
          "archivePaper": true
        },
        {
          "title": "Final 2021 - Model 5",
          "kind": "final",
          "year": "2021",
          "url": "materials/arch/COA_Past_Papers.pdf#page=23",
          "sub": "الورقة الأصلية · صفحات 23–26 في الأرشيف. مش كل أسئلة السنين اللي فاتت داخلة في مقرر السنة دي؛ الحلّ المشروح لسه مش منشور.",
          "archivePaper": true
        },
        {
          "title": "Final 2021 - Model 3",
          "kind": "final",
          "year": "2021",
          "url": "materials/arch/COA_Past_Papers.pdf#page=27",
          "sub": "الورقة الأصلية · صفحات 27–30 في الأرشيف. مش كل أسئلة السنين اللي فاتت داخلة في مقرر السنة دي؛ الحلّ المشروح لسه مش منشور.",
          "archivePaper": true
        }
      ],
      midtermQuestions: [
        {
          id: 'arch-q1',
          lectureId: '1',
          lectureLabel: 'Chapter 1 · Basic Concepts and Computer Evolution',
          topic: 'Architecture vs Organization',
          question: 'Which of the following is considered an attribute of Computer Architecture rather than Computer Organization?',
          options: [
            'Memory technology used (SRAM vs DRAM)',
            'Instruction Set and number of bits used to represent data types',
            'Control signals and hardware adder design',
            'Clock frequency and bus width'
          ],
          correct: 1,
          explanation: 'الـ Architecture تشمل كل ما يراه مبرمج لغة التجميع (Instruction Set، أنواع البيانات، عنونة الذاكرة)، بينما التكنولوجيا وإشارات التحكم تتبع الـ Organization.'
        },
        {
          id: 'arch-q2',
          lectureId: '1',
          lectureLabel: 'Chapter 1 · Basic Concepts and Computer Evolution',
          topic: 'IAS Computer Registers',
          question: 'In the von Neumann IAS computer, which register holds the address of the next instruction pair to be fetched from memory?',
          options: [
            'Instruction Register (IR)',
            'Memory Buffer Register (MBR)',
            'Program Counter (PC)',
            'Multiplier Quotient (MQ)'
          ],
          correct: 2,
          explanation: 'مسجل عداد البرنامج (Program Counter - PC) يحتفظ دائماً بعنوان التعليمة التالية المراد جلبها من الذاكرة.'
        },
        {
          id: 'arch-q3',
          lectureId: '2',
          lectureLabel: 'Chapter 3 · Computer Function and Interconnection',
          topic: 'System Bus Lines',
          question: 'If a system has a 16-bit address bus and each addressable memory location holds 1 byte, what is the maximum addressable memory capacity?',
          options: [
            '16 KB',
            '32 KB',
            '64 KB',
            '1 MB'
          ],
          correct: 2,
          explanation: 'عدد العناوين = 2^16 = 65,536 بايت = 64 KB.'
        },
        {
          id: 'arch-q4',
          lectureId: '2',
          lectureLabel: 'Chapter 3 · Computer Function and Interconnection',
          topic: 'Interrupts',
          question: 'At what point during the instruction cycle does the processor check for pending interrupts?',
          options: [
            'In the middle of decoding the opcode',
            'At the end of the Execute cycle before fetching the next instruction',
            'Only when the computer is rebooted',
            'Before fetching the operand address'
          ],
          correct: 1,
          explanation: 'يفحص المعالج وجود مقاطعات (Interrupts) بعد انتهاء دورة التنفيذ (Execute Cycle) للتعليمة الحالية وقبل بدء جلب التعليمة التالية.'
        },
        {
          id: 'arch-q5',
          lectureId: '3',
          lectureLabel: 'Chapter 4 · Cache Memory',
          topic: 'Direct Mapping Address Split',
          question: 'A system has 16 MB of byte-addressable main memory (24-bit address), a 64 KB direct-mapped cache, and a block size of 16 bytes. How many bits are in the Tag, Line, and Word fields respectively?',
          options: [
            'Tag: 8 bits, Line: 12 bits, Word: 4 bits',
            'Tag: 10 bits, Line: 10 bits, Word: 4 bits',
            'Tag: 12 bits, Line: 8 bits, Word: 4 bits',
            'Tag: 8 bits, Line: 14 bits, Word: 2 bits'
          ],
          correct: 0,
          explanation: 'حجم الكتلة = 16 = 2^4 بايت (إذن Word = 4 bits). عدد سطور الكاش = 64KB / 16B = 2^16 / 2^4 = 2^12 سطر (إذن Line = 12 bits). الباقي للـ Tag = 24 - (12 + 4) = 8 bits.'
        },
        {
          id: 'arch-q6',
          lectureId: '3',
          lectureLabel: 'Chapter 4 · Cache Memory',
          topic: 'Cache Replacement Algorithms',
          question: 'In which cache mapping technique is a replacement algorithm (such as LRU) NOT needed because each block has only one fixed line it can occupy?',
          options: [
            'Fully Associative Mapping',
            'Direct Mapping',
            '4-Way Set Associative Mapping',
            '2-Way Set Associative Mapping'
          ],
          correct: 1,
          explanation: 'في Direct Mapping كل كتلة من الذاكرة لها سطر وحيد محدد (i = j mod m)، فلا يوجد اختيار بين سطور متعددة عند الاستبدال.'
        },
        {
          id: 'arch-q7',
          lectureId: '3',
          lectureLabel: 'Chapter 4 · Cache Memory',
          topic: 'Cache Write Policies',
          question: 'Which cache write policy updates main memory only when a modified ("dirty") cache block is being replaced?',
          options: [
            'Write Through',
            'Write Back',
            'Write Around',
            'Read Broadcast'
          ],
          correct: 1,
          explanation: 'سياسة Write Back تكتب التعديل في الكاش فقط وتضع علامة Dirty Bit = 1، ولا تحدّث الذاكرة الرئيسية إلا عند طرد السطر من الكاش.'
        },
        {
          id: 'arch-q8',
          lectureId: '4',
          lectureLabel: 'Chapter 5 · Internal Memory',
          topic: 'SRAM vs DRAM',
          question: 'Which statement accurately compares SRAM and DRAM?',
          options: [
            'DRAM is faster than SRAM and is used for L1 Cache',
            'SRAM uses capacitors and requires periodic charge refreshing',
            'SRAM uses flip-flop latch circuitry, requires no refresh, and is faster than DRAM',
            'Both SRAM and DRAM are non-volatile memories'
          ],
          correct: 2,
          explanation: 'الـ SRAM تعتمد على بوابات Flip-Flops فلا تحتاج إنعاشاً وهي أسرع بكثير من الـ DRAM المعتمدة على المكثفات.'
        },
        {
          id: 'arch-q9',
          lectureId: '5',
          lectureLabel: 'Chapter 7 · Input/Output',
          topic: 'Direct Memory Access (DMA)',
          question: 'What is the main advantage of Direct Memory Access (DMA) over Interrupt-Driven I/O for transferring large blocks of data?',
          options: [
            'It eliminates the need for main memory',
            'The DMA controller transfers the entire block directly between I/O and memory without involving the CPU for every word',
            'It slows down the system bus to save power',
            'It uses the ALU registers to store disk files'
          ],
          correct: 1,
          explanation: 'وحدة الـ DMA تتولى نقل الكتلة كاملة بين الـ I/O والذاكرة ولا تقاطع المعالج إلا عند انتهاء النقل بالكامل.'
        },
        {
          id: 'arch-q10',
          lectureId: '5',
          lectureLabel: 'Chapter 7 · Input/Output',
          topic: 'RAID Levels',
          question: 'Which RAID level provides data striping without any redundancy or parity (meaning a single disk failure loses data)?',
          options: [
            'RAID 0',
            'RAID 1',
            'RAID 5',
            'RAID 6'
          ],
          correct: 0,
          explanation: 'مستوى RAID 0 يعتمد على التجزئة (Striping) فقط لرفع الأداء، لكنه لا يوفر أي نسخ احتياطي أو Parity.'
        }
      ]
    },

    'computer-graphics': {
      interactiveHub: {
        mainUrl: '',
        mainLabel: '',
        desc: 'شرح سلايد بسلايد مع ملخص الكشكول وأدلة حل المسائل.',
        items: [
          {
            title: 'المحاضرة 1: مقدمة في الرسم بالحاسوب',
            sub: '58 سلايد · التطبيقات، الـ Frame Buffer، والشاشات',
            code: 'LEC 01',
            tag: 'شرح تفاعلي',
            url: 'study/cg/lesson.html?lecture=1'
          },
          {
            title: 'المحاضرة 2: الدوال السبعة والألوان',
            sub: '42 سلايد · البدائيات، النصوص، و RGB/CMY',
            code: 'LEC 02',
            tag: 'شرح تفاعلي',
            url: 'study/cg/lesson.html?lecture=2'
          },
          {
            title: 'المحاضرة 3: رسم الخط (Bresenham)',
            sub: '30 سلايد · معادلة الخط وتتبع الخوارزمية',
            code: 'LEC 03',
            tag: 'شرح تفاعلي',
            url: 'study/cg/lesson.html?lecture=3'
          },
          {
            title: 'دليل مسائل رسم الخط (Bresenham)',
            sub: 'قوانين + 6 مسائل محلولة + حاسبة بكسلات',
            code: 'LEC 03 · LAB',
            tag: 'ورشة المسائل',
            ctaLabel: 'افتح مسائل الخط',
            icon: 'calculator',
            isCompanion: true,
            url: 'study/cg/line-mastery.html'
          },
          {
            title: 'المحاضرة 4: رسم الدائرة (Midpoint Circle)',
            sub: '27 سلايد · التماثل الثماني وتتبع r = 10',
            code: 'LEC 04',
            tag: 'شرح تفاعلي',
            url: 'study/cg/lesson.html?lecture=4'
          },
          {
            title: 'دليل مسائل الدائرة (Midpoint Circle)',
            sub: 'قوانين + 6 مسائل محلولة + حاسبة دائرة',
            code: 'LEC 04 · LAB',
            tag: 'ورشة المسائل',
            ctaLabel: 'افتح مسائل الدائرة',
            icon: 'calculator',
            isCompanion: true,
            url: 'study/cg/circle-mastery.html'
          },
          {
            title: 'المحاضرة 6: التحويلات 2D (الإزاحة والدوران)',
            sub: '19 سلايد · الإحداثيات المتجانسة 3×3',
            code: 'LEC 06',
            tag: 'شرح تفاعلي',
            url: 'study/cg/lesson.html?lecture=6'
          },
          {
            title: 'المحاضرة 7: التحويلات 2D (التحجيم والتركيب)',
            sub: '21 سلايد · Pivot و Fixed Point والانعكاس',
            code: 'LEC 07',
            tag: 'شرح تفاعلي',
            url: 'study/cg/lesson.html?lecture=7'
          },
          {
            title: 'الفصل 4 (#3): أمثلة رقمية وتمارين التحويلات 2D',
            sub: '24 سلايد · إزاحة وتحجيم المثلث، دوران البيت 45° CW، وتمارين المعين',
            code: 'CH4 · #3',
            tag: 'شرح تفاعلي',
            url: 'study/cg/lesson.html?lecture=11'
          },
          {
            title: 'الفصل 4 (#4): الدوران المحوري و General Scaling Directions',
            sub: '28 سلايد · تمرين المعين (5,3)، النقطة الثابتة، ومدّ المربع على قطر 45°',
            code: 'CH4 · #4',
            tag: 'شرح تفاعلي',
            url: 'study/cg/lesson.html?lecture=12'
          },
          {
            title: 'الفصل 4 (#5): التركيب T·R·S والانعكاس حول الأصل والنقطة (3,2)',
            sub: '25 سلايد · التركيب الثلاثي وتصحيح سلايد 5/7/9، انعكاس الأصل، وتمرين (3,2)',
            code: 'CH4 · #5',
            tag: 'شرح تفاعلي',
            url: 'study/cg/lesson.html?lecture=13'
          },
          {
            title: 'المحاضرة 8 (#6): أمثلة رقمية والانعكاس المائل',
            sub: '28 سلايد · الانعكاس حول y = x و y = ax + b',
            code: 'LEC 08',
            tag: 'شرح تفاعلي',
            url: 'study/cg/lesson.html?lecture=8'
          },
          {
            title: 'دليل مسائل التحويلات 2D',
            sub: '7 قوانين 3×3 + 9 مسائل محلولة + 20 سؤال + حاسبة ومخطط 2D',
            code: 'CH 04 · LAB',
            tag: 'ورشة المسائل',
            ctaLabel: 'افتح مسائل 2D',
            icon: 'calculator',
            isCompanion: true,
            url: 'study/cg/transform-2d-mastery.html'
          },
          {
            title: 'المحاضرة 9: التحويلات ثلاثية الأبعاد (3D · الجزء 1)',
            sub: '24 سلايد · مصفوفات 4×4، اليد اليمنى، الإزاحة، التحجيم ودوران X',
            code: 'LEC 09',
            tag: 'شرح تفاعلي',
            url: 'study/cg/lesson.html?lecture=9'
          },
          {
            title: 'المحاضرة 10: التحويلات 3D (دوران Y/Z، القص Shear والتركيب)',
            sub: '29 سلايد · R3_y و R3_z، قص cot θ، النقطة الثابتة وتصحيح 28/29',
            code: 'LEC 10',
            tag: 'شرح تفاعلي',
            url: 'study/cg/lesson.html?lecture=10'
          },
          {
            title: 'دليل مسائل التحويلات 3D',
            sub: '7 قوانين 4×4 + 8 مسائل محلولة + حاسبة 3D (محاضرتا 9 و 10)',
            code: 'CH 05 · LAB',
            tag: 'ورشة المسائل',
            ctaLabel: 'افتح مسائل 3D',
            icon: 'calculator',
            isCompanion: true,
            url: 'study/cg/transform-3d-mastery.html'
          }
        ]
      },
      chapterQuizzes: [
        {
          id: '1',
          code: 'CH 01',
          tag: '31 سؤال',
          title: 'كويز الفصل 1: المقدمة ونظم التصوير',
          sub: 'أسئلة ميدتيرم وفاينل 2021–2026 (شامل ميدتيرم نوفمبر 2026)',
          url: 'study/cg/quiz.html?chapter=1'
        },
        {
          id: '2',
          code: 'CH 02',
          tag: '32 سؤال',
          title: 'كويز الفصل 2: الدوال والمضلعات والألوان',
          sub: 'أسئلة ميدتيرم وفاينل 2021–2026 (شامل ميدتيرم نوفمبر 2026)',
          url: 'study/cg/quiz.html?chapter=2'
        },
        {
          id: '3',
          code: 'CH 03 · 1',
          tag: '24 سؤال',
          title: 'كويز الفصل 3 (1): رسم الخط (Bresenham)',
          sub: 'أسئلة ميدتيرم وفاينل + مسألتا خط مقاليّتان',
          url: 'study/cg/quiz.html?chapter=3'
        },
        {
          id: '4',
          code: 'CH 03 · 2',
          tag: '26 سؤال',
          title: 'كويز الفصل 3 (2): رسم الدائرة (Circle)',
          sub: 'تتبع r = 10 + التماثل الثماني + مسألة مقالية محلولة',
          url: 'study/cg/quiz.html?chapter=4'
        },
        {
          id: '6',
          code: 'CH 04',
          tag: '33 سؤال',
          title: 'كويز الفصل 4: التحويلات 2D',
          sub: 'أسئلة فاينل 2020–2026 + كل محاضرات الفصل 4 + 4 مسائل مقالية',
          url: 'study/cg/quiz.html?chapter=6'
        },
        {
          id: '7',
          code: 'CH 05',
          tag: '28 سؤال',
          title: 'كويز الفصل 5: التحويلات 3D (الجزء 1 و 2)',
          sub: 'مصفوفات 4×4، القص Shear، النقطة الثابتة + 4 مسائل مقالية',
          url: 'study/cg/quiz.html?chapter=7'
        }
      ],
      pastExams: [
        {
          id: 'mid-2026-ai',
          kind: 'midterm',
          code: 'MID NOV 2026 · AI',
          tag: '14 سؤال · بالمقالي',
          hasEssay: true,
          title: 'ميدتيرم نوفمبر 2026 — AI & DS',
          sub: '12 اختياري + خط Bresenham (20,10)→(30,18) + دائرة r = 10',
          url: 'study/cg/quiz.html?exam=mid-2026-ai'
        },
        {
          id: 'mid-2025-general',
          kind: 'midterm',
          code: 'MID 2025 · عام',
          tag: '21 سؤال · بالمقالي',
          hasEssay: true,
          title: 'ميدتيرم 2025 — عام',
          sub: 'اختياري + صح/غلط + مسألة الدائرة r = 5',
          url: 'study/cg/quiz.html?exam=mid-2025-general'
        },
        {
          id: 'mid-2025-ai',
          kind: 'midterm',
          code: 'MID 2025 · AI',
          tag: '21 سؤال · بالمقالي',
          hasEssay: true,
          title: 'ميدتيرم 2025 — ذكاء اصطناعي',
          sub: '20 اختياري + مسألة الدائرة r = 10',
          url: 'study/cg/quiz.html?exam=mid-2025-ai'
        },
        {
          id: 'mid-2024',
          kind: 'midterm',
          code: 'MID 2024',
          tag: '21 سؤال · بالمقالي',
          hasEssay: true,
          title: 'ميدتيرم 2024',
          sub: 'اختياري + صح/غلط + مسألة الدائرة r = 8',
          url: 'study/cg/quiz.html?exam=mid-2024'
        },
        {
          id: 'mid-2022-a',
          kind: 'midterm',
          code: 'MID 2022 · A',
          tag: '20 سؤال',
          hasEssay: false,
          title: 'ميدتيرم 2022 — نموذج A',
          sub: 'نظري + تتبع الدائرة r = 10',
          url: 'study/cg/quiz.html?exam=mid-2022-a'
        },
        {
          id: 'mid-2022-b',
          kind: 'midterm',
          code: 'MID 2022 · B',
          tag: '21 سؤال · بالمقالي',
          hasEssay: true,
          title: 'ميدتيرم 2022 — نموذج B',
          sub: 'اختياري + صح/غلط + مسألة خط Bresenham',
          url: 'study/cg/quiz.html?exam=mid-2022-b'
        },
        {
          id: 'mid-2021-ai',
          kind: 'midterm',
          code: 'MID 2021 · AI',
          tag: '15 سؤال',
          hasEssay: false,
          title: 'ميدتيرم نوفمبر 2021 — AI',
          sub: '13 اختياري + 2 صح/غلط',
          url: 'study/cg/quiz.html?exam=mid-2021-ai'
        },
        {
          id: 'final-2026',
          kind: 'final',
          code: 'FINAL 2026 · NEW',
          tag: '35 سؤال · بالمقالي',
          hasEssay: true,
          title: 'فاينل يونيو 2026 (د. ياسمين خضر)',
          sub: '20 اختياري + 10 أكمل + 5 مسائل مقالية',
          url: 'study/cg/quiz.html?exam=final-2026'
        },
        {
          id: 'final-2024',
          kind: 'final',
          code: 'FINAL 2024',
          tag: '90 سؤال',
          hasEssay: false,
          title: 'فاينل 2024',
          sub: '88 اختياري + 2 صح/غلط بالشرح',
          url: 'study/cg/quiz.html?exam=final-2024'
        },
        {
          id: 'final-2023',
          kind: 'final',
          code: 'FINAL 2023',
          tag: '75 سؤال',
          hasEssay: false,
          title: 'فاينل يونيو 2023',
          sub: '65 اختياري + 10 صح/غلط بالشرح',
          url: 'study/cg/quiz.html?exam=final-2023'
        },
        {
          id: 'final-2021-june',
          kind: 'final',
          code: 'FINAL JUN 2021',
          tag: '80 سؤال',
          hasEssay: false,
          title: 'فاينل يونيو 2021 — نموذج 2',
          sub: 'اختياري شامل بالمسائل والخطوات',
          url: 'study/cg/quiz.html?exam=final-2021-june'
        },
        {
          id: 'final-2021-march',
          kind: 'final',
          code: 'FINAL MAR 2021',
          tag: '90 سؤال',
          hasEssay: false,
          title: 'فاينل مارس 2021 — نموذج 1',
          sub: 'اختياري شامل بالمسائل والخطوات',
          url: 'study/cg/quiz.html?exam=final-2021-march'
        },
        {
          id: 'final-2020',
          kind: 'final',
          code: 'FINAL JAN 2020',
          tag: '90 سؤال',
          hasEssay: false,
          title: 'فاينل يناير 2020 — نموذج 4',
          sub: 'اختياري شامل + الكاميرا و Bézier',
          url: 'study/cg/quiz.html?exam=final-2020'
        }
      ],
      midtermQuestions: [
        {
          id: 'cg-q1',
          lectureId: '1',
          lectureLabel: 'المحاضرة 1: Graphics Pipeline',
          topic: 'Computer Graphics vs Image Processing',
          question: 'What is the fundamental difference between Computer Graphics and Image Processing?',
          options: [
            'Computer Graphics synthesizes images from geometric models, while Image Processing analyzes or transforms existing images',
            'Computer Graphics only works in 2D, while Image Processing works in 3D',
            'Image Processing creates 3D meshes from scratch',
            'They are completely identical processes'
          ],
          correct: 0,
          explanation: 'رسوميات الحاسوب (Computer Graphics) تبدأ من بيانات ونماذج هندسية لتوليد صورة، بينما معالجة الصور (Image Processing) تبدأ من صورة موجودة لتحسينها أو استخراج معلومات منها.'
        },
        {
          id: 'cg-q2',
          lectureId: '2',
          lectureLabel: 'المحاضرة 2: Displays & Frame Buffer',
          topic: 'Frame Buffer Calculation',
          question: 'How many megabytes (MB) are required for a Frame Buffer of resolution 1024 × 768 with 24 bits per pixel (True Color)?',
          options: [
            '1.5 MB',
            '2.25 MB',
            '3.0 MB',
            '6.0 MB'
          ],
          correct: 1,
          explanation: 'الحجم بالبايت = 1024 × 768 × (24 / 8) = 1024 × 768 × 3 بايت. بالقسمة على (1024 × 1024) = (768 × 3) / 1024 = 2.25 MB.'
        },
        {
          id: 'cg-q3',
          lectureId: '3',
          lectureLabel: 'المحاضرة 3: DDA & Bresenham Line',
          topic: 'DDA Algorithm',
          question: 'Using the DDA line algorithm to draw a line from (2, 3) to (12, 8), how many steps are required and what are (x_inc, y_inc)?',
          options: [
            'steps = 5, x_inc = 2, y_inc = 1',
            'steps = 10, x_inc = 1, y_inc = 0.5',
            'steps = 10, x_inc = 0.5, y_inc = 1',
            'steps = 12, x_inc = 1, y_inc = 1'
          ],
          correct: 1,
          explanation: 'dx = 12 - 2 = 10، و dy = 8 - 3 = 5. عدد الخطوات steps = max(|10|, |5|) = 10. إذن x_inc = 10/10 = 1، و y_inc = 5/10 = 0.5.'
        },
        {
          id: 'cg-q4',
          lectureId: '3',
          lectureLabel: 'المحاضرة 3: DDA & Bresenham Line',
          topic: 'Bresenham Initial Decision Parameter',
          question: 'In Bresenham\'s Line Drawing Algorithm for a line with dx = 10 and dy = 6 (where 0 < m < 1), what is the initial decision parameter P0?',
          options: [
            'P0 = 2',
            'P0 = 4',
            'P0 = -4',
            'P0 = 16'
          ],
          correct: 0,
          explanation: 'معادلة معامل القرار الابتدائي في Bresenham هي: P0 = 2*dy - dx = 2*(6) - 10 = 12 - 10 = 2.'
        },
        {
          id: 'cg-q5',
          lectureId: '3',
          lectureLabel: 'المحاضرة 3: DDA & Bresenham Line',
          topic: 'Bresenham Advantage',
          question: 'Why is Bresenham\'s line algorithm preferred over the DDA algorithm in hardware implementations?',
          options: [
            'It uses only integer addition, subtraction, and bit-shifting (multiplication by 2), avoiding floating-point arithmetic',
            'It can draw curves without segments',
            'It does not require a Frame Buffer',
            'It calculates square roots at every pixel'
          ],
          correct: 0,
          explanation: 'تتميز خوارزمية Bresenham بأنها تعتمد كلياً على الأعداد الصحيحة (Integer Arithmetic) دون قسمة أو تقريب عشري.'
        },
        {
          id: 'cg-q6',
          lectureId: '4',
          lectureLabel: 'المحاضرة 4: Midpoint Circle',
          topic: 'Midpoint Circle Symmetry',
          question: 'If the point (3, 7) lies on a circle centered at the origin (0, 0), how many symmetric points in total (including itself) are plotted using Circle Symmetry?',
          options: [
            '2 points',
            '4 points',
            '8 points',
            '16 points'
          ],
          correct: 2,
          explanation: 'تعتمد الدائرة على التماثل الثماني (8-Way Symmetry): (±3, ±7) و (±7, ±3) أي 8 نقاط.'
        },
        {
          id: 'cg-q7',
          lectureId: '4',
          lectureLabel: 'المحاضرة 4: Midpoint Circle',
          topic: 'Midpoint Circle Decision Parameter',
          question: 'For a circle of radius r = 10 centered at (0, 0), what is the integer initial decision parameter P0 = 1 - r at the starting point (0, 10)?',
          options: [
            '-9',
            '-10',
            '9',
            '-8'
          ],
          correct: 0,
          explanation: 'P0 = 1 - r = 1 - 10 = -9.'
        }
      ]
    },

    'database-systems': {
      interactiveHub: {
        mainUrl: 'study/db/index.html',
        mainLabel: 'فتح بوابة الشرح التفاعلي لقواعد البيانات',
        desc: 'شروحات تفاعلية شريحة بشريحة مع تفكيك المخططات المعمارية (Three-Schema & DBMS) وكويزات تفاعلية.',
        items: [
          { title: 'المحاضرة 2 (Chapter 1): Databases and Database Users', sub: 'شرح تفاعلي لـ 30 شريحة + كويز 20 سؤال', url: 'study/db/lesson.html?lecture=2' },
          { title: 'المحاضرة 3 (Chapter 2): Database System Concepts & Architecture', sub: 'شرح تفاعلي لـ 32 شريحة + كويز 30 سؤال', url: 'study/db/lesson.html?lecture=3' }
        ]
      },
      midtermQuestions: [
        {
          id: 'db-extra-1',
          lectureId: '5',
          lectureLabel: 'المحاضرة 4 و 5: ER Data Modeling',
          topic: 'ER Attributes',
          question: 'In ER modeling, how is an attribute like "Age" (which can be calculated automatically from "Birth_Date") classified and drawn?',
          options: [
            'Composite attribute in a double rectangle',
            'Derived attribute in a dashed oval',
            'Multivalued attribute in a double oval',
            'Key attribute with an underlined name'
          ],
          correct: 1,
          explanation: 'الخاصية التي تُحسب قيمتها من خاصية أخرى تُسمى Derived Attribute وتُرسم داخل شكل بيضاوي متقطع (Dashed Oval).'
        },
        {
          id: 'db-extra-2',
          lectureId: '5',
          lectureLabel: 'المحاضرة 4 و 5: ER Data Modeling',
          topic: 'Weak Entity Types',
          question: 'Which statement MUST be true for a Weak Entity Type in an ER diagram?',
          options: [
            'It has no attributes at all',
            'It has partial participation in its identifying relationship',
            'It has total participation in its identifying relationship with the owner entity type',
            'It cannot have a partial key (discriminator)'
          ],
          correct: 2,
          explanation: 'الكيان الضعيف لا يمكن أن يوجد بدون الكيان المالك له، لذلك تكون مشاركته في علاقة التعريف (Identifying Relationship) كلية دائماً (Total Participation — خط مزدوج).'
        }
      ]
    },

    'operating-system': {
      interactiveHub: {
        mainUrl: 'education-preview/os/index.html',
        mainLabel: 'فتح المنصة التفاعلية لنظم التشغيل (19 وحدة)',
        desc: 'رحلة تفاعلية كاملة تغطي الفصول الثلاثة الأولى بالرسوم المتحركة، مختبر الـ Kernel، و 107 سؤال تدريبي.',
        items: [
          { title: 'الفصل الأول: مقدمة نظم التشغيل والـ Dual-Mode', sub: 'وحدات العتاد، المقاطعات، والتخزين', url: 'education-preview/os/index.html?unit=os-01' },
          { title: 'الفصل الثاني: تراكيب نظم التشغيل والـ System Calls', sub: 'استدعاءات النظام وهياكل النواة', url: 'education-preview/os/index.html?unit=os-09' },
          { title: 'الفصل الثالث: العمليات (Processes, PCB & IPC)', sub: 'جدولة العمليات، الـ Context Switch، والـ fork()', url: 'education-preview/os/index.html?unit=os-13' }
        ]
      },
      midtermQuestions: [
        {
          id: 'os-q1',
          lectureId: '1',
          lectureLabel: 'الفصل 1: Introduction & Dual-Mode',
          topic: 'Dual-Mode Operation',
          question: 'What happens if a user application attempts to execute a privileged instruction while the processor is in User Mode (mode bit = 1)?',
          options: [
            'The processor silently ignores the instruction and continues',
            'The hardware traps to the operating system kernel as an illegal instruction',
            'The mode bit automatically changes to 0 and executes it without OS intervention',
            'The computer powers off immediately'
          ],
          correct: 1,
          explanation: 'عند محاولة تنفيذ تعليمة مميزة (Privileged Instruction) في User Mode، يرفضها العتاد ويولّد Trap إلى نظام التشغيل لإيقاف العملية المخالفة.'
        },
        {
          id: 'os-q2',
          lectureId: '1',
          lectureLabel: 'الفصل 1: Introduction & Dual-Mode',
          topic: 'Timer Interrupt',
          question: 'Why does an operating system use a hardware Timer that generates periodic interrupts?',
          options: [
            'To prevent a user program from getting stuck in an infinite loop and monopolizing the CPU',
            'To increase the size of main memory',
            'To replace the need for disk storage',
            'To compile C programs faster'
          ],
          correct: 0,
          explanation: 'المؤقت (Timer) يضمن استعادة نظام التشغيل للتحكم في المعالج بشكل دوري ومنع أي برنامج من احتكار الـ CPU للأبد.'
        },
        {
          id: 'os-q3',
          lectureId: '2',
          lectureLabel: 'الفصل 2: System Calls & OS Structures',
          topic: 'Microkernel Architecture',
          question: 'What is a primary benefit of a Microkernel operating system design?',
          options: [
            'All services run inside kernel space for zero context-switch overhead',
            'Easier extensibility and higher reliability since most services run as user-level processes',
            'It eliminates the need for interprocess communication (IPC)',
            'It does not use virtual memory'
          ],
          correct: 1,
          explanation: 'في تصميم الـ Microkernel تعمل معظم الخدمات في User Space، فإذا تعطلت خدمة مثل File Server لا تنهار النواة بالكامل.'
        },
        {
          id: 'os-q4',
          lectureId: '3',
          lectureLabel: 'الفصل 3: Processes & IPC',
          topic: 'fork() System Call',
          question: 'If a program executes 3 consecutive fork() calls without any conditionals, how many total processes (including the original parent) will exist?',
          options: [
            '3',
            '4',
            '6',
            '8'
          ],
          correct: 3,
          explanation: 'عدد العمليات الكلي بعد n من نداءات fork() المتتالية يساوي 2^n = 2^3 = 8 عمليات (الأب الأصلي + 7 عمليات أبناء).'
        },
        {
          id: 'os-q5',
          lectureId: '3',
          lectureLabel: 'الفصل 3: Processes & IPC',
          topic: 'Context Switch',
          question: 'During a Context Switch between Process P0 and Process P1, what must the operating system kernel do?',
          options: [
            'Delete P0 from disk and recompile P1',
            'Save the state of P0 into PCB0 and load the saved state of P1 from PCB1',
            'Format the cache memory and reboot the I/O bus',
            'Run both processes simultaneously on the same single register set without saving'
          ],
          correct: 1,
          explanation: 'أثناء الـ Context Switch يحفظ النظام حالة مسجلات المعالج للعملية الحالية في الـ PCB الخاص بها، ويحمّل حالة العملية الجديدة من الـ PCB الخاص بها.'
        },
        {
          id: 'os-q6',
          lectureId: '3',
          lectureLabel: 'الفصل 3: Processes & IPC',
          topic: 'Zombie vs Orphan Process',
          question: 'What is a Zombie process in UNIX/Linux systems?',
          options: [
            'A process whose parent has terminated while it is still running',
            'A process that has completed execution, but still has an entry in the process table because its parent has not yet called wait()',
            'A background daemon that manages network sockets',
            'A process blocked waiting for keyboard input'
          ],
          correct: 1,
          explanation: 'العملية الـ Zombie هي عملية أنهت تنفيذها، لكن سجلها في جدول العمليات لم يُحذف بعد لأن عملية الأب لم تقرأ حالة خروجها عبر wait().'
        }
      ]
    },

    'report-writing': {
      interactiveHub: {
        desc: 'شرح كل محاضرات كتابة التقارير: أهم النقط بالترتيب، وقواعد لو شوفت دي اختار دي، وفلاش كاردز، وأسئلة بتصحيح فوري.',
        items: [
          {
            title: 'المحاضرة 1: التواصل التقني ومدخل التقارير الفنية',
            sub: '12 جزء · التواصل التقني، معايير الجودة التسعة، والقارئ المتخيَّل',
            code: 'LEC 01',
            tag: 'شرح تفاعلي',
            url: 'study/rw/lesson.html?lecture=1'
          },
          {
            title: 'المحاضرة 2: التخطيط وتحليل المهمة وصياغة العنوان',
            sub: '10 جزء · مراحل التقرير، الأسئلة السبعة، وقواعد العنوان',
            code: 'LEC 02',
            tag: 'شرح تفاعلي',
            url: 'study/rw/lesson.html?lecture=2'
          },
          {
            title: 'المحاضرة 3: هيكل التقرير وترقيمه',
            sub: '10 جزء · الـ 4-point والـ 10-point structure، والترقيم والاتساق',
            code: 'LEC 03',
            tag: 'شرح تفاعلي',
            url: 'study/rw/lesson.html?lecture=3'
          },
          {
            title: 'المحاضرة 4: أجزاء التقرير التقني',
            sub: '10 جزء · الغلاف والفهرس وترقيم الصفحات والمراجع والملاحق',
            code: 'LEC 04',
            tag: 'شرح تفاعلي',
            url: 'study/rw/lesson.html?lecture=4'
          },
          {
            title: 'المحاضرة 5: جمع المادة العلمية وترتيبها',
            sub: '12 جزء · الأسئلة الثلاثة، كروت الملاحظات، وتسجيل المصادر',
            code: 'LEC 05',
            tag: 'شرح تفاعلي',
            url: 'study/rw/lesson.html?lecture=5'
          },
          {
            title: 'المحاضرة 6 و7: الجداول والأشكال والاستشهاد والمراجع',
            sub: '12 جزء · عناوين الجداول والأشكال، أنواع الرسوم، والتوثيق',
            code: 'LEC 06-07',
            tag: 'شرح تفاعلي',
            url: 'study/rw/lesson.html?lecture=6'
          }
        ]
      },
      chapterQuizzes: [
        {
          id: '1',
          code: 'LEC 01',
          tag: '40 سؤال',
          title: 'كويز المحاضرة 1: التواصل التقني ومدخل التقارير الفنية',
          sub: 'التواصل التقني، معايير الجودة التسعة، والقارئ المتخيَّل',
          url: 'study/rw/lesson.html?lecture=1&tab=questions'
        },
        {
          id: '2',
          code: 'LEC 02',
          tag: '40 سؤال',
          title: 'كويز المحاضرة 2: التخطيط وتحليل المهمة وصياغة العنوان',
          sub: 'مراحل التقرير، الأسئلة السبعة، وقواعد العنوان',
          url: 'study/rw/lesson.html?lecture=2&tab=questions'
        },
        {
          id: '3',
          code: 'LEC 03',
          tag: '40 سؤال',
          title: 'كويز المحاضرة 3: هيكل التقرير وترقيمه',
          sub: 'الـ 4-point والـ 10-point structure، والترقيم والاتساق',
          url: 'study/rw/lesson.html?lecture=3&tab=questions'
        },
        {
          id: '4',
          code: 'LEC 04',
          tag: '40 سؤال',
          title: 'كويز المحاضرة 4: أجزاء التقرير التقني',
          sub: 'الغلاف والفهرس وترقيم الصفحات والمراجع والملاحق',
          url: 'study/rw/lesson.html?lecture=4&tab=questions'
        },
        {
          id: '5',
          code: 'LEC 05',
          tag: '40 سؤال',
          title: 'كويز المحاضرة 5: جمع المادة العلمية وترتيبها',
          sub: 'الأسئلة الثلاثة، كروت الملاحظات، وتسجيل المصادر',
          url: 'study/rw/lesson.html?lecture=5&tab=questions'
        },
        {
          id: '6',
          code: 'LEC 06-07',
          tag: '40 سؤال',
          title: 'كويز المحاضرة 6 و7: الجداول والأشكال والاستشهاد والمراجع',
          sub: 'عناوين الجداول والأشكال، أنواع الرسوم، والتوثيق',
          url: 'study/rw/lesson.html?lecture=6&tab=questions'
        },
        {
          id: 'exam',
          code: 'ALL',
          tag: '122 سؤال',
          title: 'الاختبار الشامل على كل المحاضرات',
          sub: 'بنك الأسئلة 2027 وأسئلة من كل محاضرة، أو امتحان عشوائي من 30 سؤال',
          url: 'study/rw/lesson.html?lecture=exam'
        }
      ],
      // Shown in a place of their own, above the quizzes. url: the questions to solve; sourceFile: the file as the doctor sent it.
      doctorFiles: [
        {
          id: 'doctor-1',
          tag: '30 سؤال محلول',
          title: 'ملف الدكتور الأخير',
          sub: 'الأسئلة والإجابات زي ما هي في ملف الدكتور. حلّ هنا عشان تشوف شرح كل اختيار بالعربي، أو حمّل الملف الأصلي.',
          url: 'study/rw/lesson.html?lecture=doctor',
          sourceFile: 'materials/rw/RW_AI_30_Solved_MCQs.pdf'
        }
      ],
      midtermQuestions: [
        {
          id: 'rw-q1',
          lectureId: '1',
          lectureLabel: 'المحاضرة 1: Intro & Audience Analysis',
          topic: 'Technical Writing Purpose',
          question: 'What is the primary goal of Technical Report Writing compared to creative writing?',
          options: [
            'To entertain the reader using figurative metaphors and suspense',
            'To convey complex technical information clearly, concisely, and accurately to support decision-making',
            'To write as many pages as possible using complex vocabulary',
            'To hide experimental errors from management'
          ],
          correct: 1,
          explanation: 'الهدف الأساسي للكتابة الفنية هو نقل المعلومات التقنية بدقة ووضوح وإيجاز لمساعدة القارئ في الفهم واتخاذ القرار.'
        },
        {
          id: 'rw-q2',
          lectureId: '2',
          lectureLabel: 'المحاضرة 2: Report Structure & Tone',
          topic: 'Informative vs Descriptive Abstract',
          question: 'Which type of Abstract includes the actual key findings, numerical results, and main conclusions of the report?',
          options: [
            'Descriptive Abstract',
            'Informative Abstract',
            'Table of Contents',
            'Appendix Glossary'
          ],
          correct: 1,
          explanation: 'الملخص الإخباري (Informative Abstract) يلخص المشكلة والمنهجية وأهم النتائج الرقمية والاستنتاجات، بعكس الملخص الوصفي الذي يكتفي بذكر عناوين الموضوعات.'
        },
        {
          id: 'rw-q3',
          lectureId: '3',
          lectureLabel: 'المحاضرة 3: Visuals, Tables & Graphs',
          topic: 'Tables vs Figures Captions',
          question: 'According to standard technical writing conventions, where should captions be placed for Tables and Figures?',
          options: [
            'Table captions go ABOVE the table; Figure captions go BELOW the figure',
            'Both Table and Figure captions go inside the footer',
            'Table captions go BELOW the table; Figure captions go ABOVE the figure',
            'Captions are optional in engineering reports'
          ],
          correct: 0,
          explanation: 'معيار التوثيق الهندسي العالمي يضع عنوان الجدول (Table Caption) أعلى الجدول، وعنوان الشكل التوضيحي (Figure Caption) أسفل الشكل.'
        },
        {
          id: 'rw-q4',
          lectureId: '4',
          lectureLabel: 'المحاضرة 4: Citations (IEEE/APA)',
          topic: 'IEEE Citation Style',
          question: 'How are in-text citations formatted in the IEEE referencing style commonly used in Computer Science and Engineering?',
          options: [
            '(Author, Year) in alphabetical order',
            'Bracketed numbers like [1], [2] numbered in the order they first appear in the text',
            'Superscript Roman numerals at the end of the chapter',
            'Full URLs pasted inside every sentence'
          ],
          correct: 1,
          explanation: 'يعتمد نظام IEEE على وضع أرقام بين قوسين مربعين [1]، [2] مرتبة حسب أول ظهور للمرجع داخل النص.'
        }
      ]
    }
  };

  window.COURSE_POWER_DATA = COURSE_POWER_DATA;
})();
