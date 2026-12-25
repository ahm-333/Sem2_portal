/* ============================================================================
   Data Structures (CS213 / CS200) — Complete Verified Extra Exams & Questions
   - Adds official Midterm 2026 (Zagazig National University - AI, 5/11/2026)
   - Completes Final 2023 (Model 4 — all 60 in-syllabus Qs sorted Q1..Q80, zero
     canceled Hashing Qs, zero duplicates)
   - Adds missing unique Final 2022 questions (zero duplicates)
   - Registers Expected Final 2026 pack with structured trace & comparison tables
   - Enforces automatic duplicate prevention on every exam and chapter quiz
   ============================================================================ */
(function (root) {
  'use strict';

  function normalizeQuestionKey(qText) {
    return String(qText || '')
      .toLowerCase()
      .replace(/```[\s\S]*?```/g, ' ')
      .replace(/[^a-z0-9\u0600-\u06ff]+/g, ' ')
      .trim()
      .slice(0, 140);
  }

  function hasDuplicate(list, candidate) {
    if (!Array.isArray(list) || !candidate) return false;
    const candId = candidate.id ? String(candidate.id) : '';
    const candKey = normalizeQuestionKey(candidate.q);
    return list.some(existing => {
      if (candId && existing.id && String(existing.id) === candId) return true;
      const exKey = normalizeQuestionKey(existing.q);
      return Boolean(candKey && exKey && candKey === exKey);
    });
  }

  function inferFinal2023Section(num) {
    if (num >= 1 && num <= 10) return 'Part 1 — Scrambler Ride Case Study (10 Points)';
    if (num >= 21 && num <= 27) return 'Part 2 — University BST Registration System (7 Points)';
    return 'Part 3 — Core Data Structures Knowledge (MCQ)';
  }

  /* --------------------------------------------------------------------------
     1) Official Missing Exam: Zagazig National University — Midterm 5/11/2026
        Source: ميد الاهلية 2026.pdf (CS200 · AI Program · 15 Marks · 3 Qs)
     -------------------------------------------------------------------------- */
  const MID_2026_AHLYA_QUESTIONS = [
    {
      id: 'MID26-AHLYA-Q1',
      num: 'Q1',
      examOrder: 1,
      examKind: 'midterm',
      source: 'Midterm Nov 2026 (Zagazig National Univ — AI)',
      origin: 'المحاضرة 1 (Templates) + المحاضرة 4 (Array Stack)',
      type: 'essay',
      subType: 'compare',
      section: 'Question 1 — C++ Templates & Array Stack Conditions (5 Marks)',
      lecTargets: ['1', '4'],
      q: 'a. Define what a Template is in C++ and state one primary benefit of using templates in programming. (2 Marks)\nb. When implementing a stack using an array, a variable called `top` is used. Explain what the `top` variable represents. Furthermore, state the specific conditions that cause a Stack Overflow and a Stack Underflow. (3 Marks)',
      promptAr: 'عرف القالب (Template) في C++ واذكر فائدة رئيسية له، ثم اشرح دور المتغير top في Array Stack وحدد شرطي Stack Overflow و Stack Underflow.',
      modelAnswerEn: [
        '(a) C++ Template Definition & Benefit:',
        'A Template is a blueprint/generic feature in C++ that allows writing functions or classes that work with any data type (using type parameters like template <typename T>) without rewriting code for each type.',
        'Primary Benefit: Code Reusability & Type Safety — write once and instantiate cleanly for int, double, string, or custom structs.',
        '',
        '(b) Array-Based Stack (top, Overflow & Underflow):',
        '- `top` represents the index of the topmost (most recently pushed) element in the array. Initially `top = -1` when the stack is empty.',
        '- Stack Overflow Condition: `top == MAX_SIZE - 1` (occurs when calling push() on a full stack).',
        '- Stack Underflow Condition: `top == -1` (occurs when calling pop() or peek() on an empty stack).'
      ],
      modelAnswerTable: {
        headers: ['Concept', 'Exact Meaning / Condition', 'When It Happens'],
        rows: [
          ['top variable', 'Index of the current top element (-1 when empty)', 'Increments on push (++top), decrements on pop (top--)'],
          ['Stack Overflow', 'top == MAX_SIZE - 1 (or capacity - 1)', 'Attempting push() when the array is completely full'],
          ['Stack Underflow', 'top == -1', 'Attempting pop() or peek() when the stack is empty']
        ]
      },
      whyPoints: [
        'الـ **Template** هو قالب عام (`template <typename T>`) بيخلي نفس الدالة أو الكلاس تشتغل مع أي نوع بيانات، وأهم فائدة ليه هي **Code Reusability** مع الحفاظ على الـ Type Safety.',
        'في المكدس المبني على مصفوفة، المتغير `top` بيبدأ بـ `-1` (يعني المكدس فاضي)، ويزيد `1` مع كل `push` وينقص `1` مع كل `pop`.',
        'شرط **Overflow** هو `top == MAX_SIZE - 1` (المصفوفة اتملت)، وشرط **Underflow** هو `top == -1` (المكدس فاضي).'
      ]
    },
    {
      id: 'MID26-AHLYA-Q2',
      num: 'Q2',
      examOrder: 2,
      examKind: 'midterm',
      source: 'Midterm Nov 2026 (Zagazig National Univ — AI)',
      origin: 'المحاضرة 3 — Recursion (Factorial Trace)',
      type: 'essay',
      subType: 'math',
      section: 'Question 2 — Recursion Analysis & Trace fact(4) (5 Marks)',
      diagramId: 'fact4-tree',
      lecTargets: ['3'],
      q: 'Consider the following recursive C++ function:\n```cpp\nint fact(int num) {\n    if (num == 0)\n        return 1;\n    else\n        return num * fact(num - 1);\n}\n```\na) Identify the base case and the general case for this function. (1 Mark)\nb) Draw the recursion tree (execution trace) for the function call `fact(4)`. Show clearly how the values are returned back up the tree. (3 Marks)\nc) What is the final returned value of `fact(4)`? (1 Mark)',
      promptAr: 'حدد الـ Base Case والـ General Case لدالة المضروب fact(num)، وارسم شجرة تتبع الاستدعاء الذاتي لـ fact(4) موضحاً قيم الرجوع والنتيجة النهائية.',
      modelAnswerEn: [
        '(a) Base Case & General Case:',
        '- Base Case: `if (num == 0) return 1;` (stops recursion).',
        '- General (Recursive) Case: `return num * fact(num - 1);` (reduces problem size toward 0).',
        '',
        '(b) Winding (Calls Down) & Unwinding (Returns Up):',
        'fact(4) -> 4 * fact(3)',
        '  fact(3) -> 3 * fact(2)',
        '    fact(2) -> 2 * fact(1)',
        '      fact(1) -> 1 * fact(0)',
        '        fact(0) returns 1  [Base Case]',
        '      fact(1) returns 1 * 1 = 1',
        '    fact(2) returns 2 * 1 = 2',
        '  fact(3) returns 3 * 2 = 6',
        'fact(4) returns 4 * 6 = 24',
        '',
        '(c) Final Returned Value: 24'
      ],
      whyPoints: [
        'الـ **Base Case** هنا هو `num == 0` وبيرجع `1` عشان يوقف الاستدعاء قبل ما ينزل للأرقام السالبة، والـ **General Case** هو `num * fact(num - 1)`.',
        'في مرحلة النزول (Winding) بيتفتح 5 استدعاءات من `fact(4)` لحد `fact(0)` على الـ Call Stack.',
        'في مرحلة الرجوع (Unwinding) القيم بتتضرب بالعكس من تحت لفوق: `1 -> 1 -> 2 -> 6 -> 24`، فالقيمة النهائية لـ `fact(4)` هي **`24`**.'
      ]
    },
    {
      id: 'MID26-AHLYA-Q3',
      num: 'Q3',
      examOrder: 3,
      examKind: 'midterm',
      source: 'Midterm Nov 2026 (Zagazig National Univ — AI)',
      origin: 'المحاضرة 2 — Singly Linked List (Delete at Position)',
      type: 'essay',
      subType: 'coding',
      section: 'Question 3 — Singly Linked List: deleteAtPosition (5 Marks)',
      diagramId: 'ahlya-sll-delete',
      lecTargets: ['2'],
      q: 'For a Singly Linked List, you are asked to implement the operation to delete a node from a specific position.\na) Write the step-by-step algorithm (logic/steps) required to delete a node at a given position (pos). Ensure you handle edge cases such as an empty list, deleting the head (position 1), and an out-of-bounds position. (1.5 Marks)\nb) Write the C++ code for the function `void deleteAtPosition(int pos)` to perform this operation. (2 Marks)\nc) Draw a diagram (graph) showing the linked list before and after deleting a node at position 2. Assume the list currently has four nodes: `10 -> 20 -> 30 -> 40`. (1.5 Marks)',
      promptAr: 'اكتب خوارزمية وكود C++ لدالة حذف عقدة عند موضع معين deleteAtPosition(int pos) في Singly Linked List مع معالجة الحالات الخاصة ورسم القائمة قبل وبعد حذف الموضع 2.',
      modelAnswerEn: [
        '// (a) Algorithm (1-based position):',
        '// 1. If head == nullptr or pos < 1 -> list empty or invalid position; return.',
        '// 2. If pos == 1 -> save temp = head, move head = head->next, delete temp, return.',
        '// 3. Traverse with prev starting at head for (pos - 2) steps while prev != nullptr.',
        '// 4. If prev == nullptr || prev->next == nullptr -> pos is out of bounds; return.',
        '// 5. Save target = prev->next, link prev->next = target->next, then delete target.',
        '',
        'void deleteAtPosition(int pos) {',
        '    if (head == nullptr || pos < 1) {',
        '        cout << "List is empty or invalid position." << endl;',
        '        return;',
        '    }',
        '    if (pos == 1) {',
        '        Node* temp = head;',
        '        head = head->next;',
        '        delete temp;',
        '        return;',
        '    }',
        '    Node* prev = head;',
        '    for (int i = 1; i < pos - 1 && prev != nullptr; i++) {',
        '        prev = prev->next;',
        '    }',
        '    if (prev == nullptr || prev->next == nullptr) {',
        '        cout << "Position out of bounds." << endl;',
        '        return;',
        '    }',
        '    Node* toDelete = prev->next;',
        '    prev->next = toDelete->next;',
        '    delete toDelete;',
        '}',
        '',
        '// (c) Before (pos = 2): head -> [10] -> [20] -> [30] -> [40] -> NULL',
        '//     After  (pos = 2): head -> [10] -> [30] -> [40] -> NULL  (node 20 deleted)'
      ],
      whyPoints: [
        'لازم تتحقق من 3 حالات خاصة (Edge Cases) عشان الكود ميعملش Crash: القائمة فاضية (`head == nullptr`) أو `pos < 1`، حذف أول عقدة (`pos == 1`) بتحريك `head`، والموضع أكبر من طول القائمة (`prev == nullptr || prev->next == nullptr`).',
        'عشان تحذف العقدة في الموضع `pos`، بنقف بالمؤشر `prev` عند العقدة السابقة (`pos - 1`)، نربط `prev->next = toDelete->next` الأول، وبعدين نعمل `delete toDelete` عشان منعملش Memory Leak.',
        'في الرسم التوضيحي فوق: قبل الحذف `10 -> 20 -> 30 -> 40 -> NULL`، وبعد حذف الموضع 2 (`20`) بتتحول القائمة إلى `10 -> 30 -> 40 -> NULL`.'
      ]
    }
  ];

  /* --------------------------------------------------------------------------
     2) Missing Verified In-Syllabus MCQs from Final 2023 (Model 4 — 31/12/2023)
        Strictly verified against Final 2023 - DS.pdf & Final 2023 Solution - DS.pdf
        (All 20 canceled Hashing questions are intentionally excluded!)
     -------------------------------------------------------------------------- */
  const EXTRA_FINAL_2023 = [
    // Part 1 — Scrambler Ride Case Study (missing Q4, Q5, Q6, Q10)
    {
      id: 'L5-FIN23-Q4',
      num: 'Q4',
      examOrder: 400,
      examKind: 'final',
      source: 'Final 2023 (Model 4 · Q4)',
      origin: 'المحاضرة 5 — Scrambler Ride Case Study',
      type: 'mcq',
      section: inferFinal2023Section(4),
      lecTargets: ['5'],
      q: 'Scrambler Ride Case Study: If a `CancelReservation` operation is performed when the reservation system with N arms is full, what will be the state of the system?',
      options: [
        'All chairs in all arms will be free',
        'Only one chair in the first arm will be free',
        'No change; the system remains full',
        'Only one chair in the last arm will be free',
        'One chair will be free in the arm from where the reservation was removed'
      ],
      correct: 4,
      whyPoints: [
        'إلغاء حجز واحد (`CancelReservation`) بيفرغ كرسي واحد فقط في الذراع التي تم الإلغاء منها (`One chair will be free in the arm from where the reservation was removed`).'
      ]
    },
    {
      id: 'L5-FIN23-Q5',
      num: 'Q5',
      examOrder: 500,
      examKind: 'final',
      source: 'Final 2023 (Model 4 · Q5)',
      origin: 'المحاضرة 5 — Scrambler Ride Case Study',
      type: 'mcq',
      section: inferFinal2023Section(5),
      lecTargets: ['5'],
      q: 'Scrambler Ride Case Study: Which operation is responsible for removing a reservation from a chair while maintaining balance across the arms?',
      options: [
        'CancelReservation',
        'ReserveChair',
        'ClearArm',
        'ReleaseChair'
      ],
      correct: 0,
      whyPoints: [
        'العملية المخصصة لحذف حجز من كرسي مع الحفاظ على التوازن بين الأذرع في دراسة الحالة هي `CancelReservation`.'
      ]
    },
    {
      id: 'L5-FIN23-Q6',
      num: 'Q6',
      examOrder: 600,
      examKind: 'final',
      source: 'Final 2023 (Model 4 · Q6)',
      origin: 'المحاضرة 5 — Scrambler Ride Case Study',
      type: 'mcq',
      section: inferFinal2023Section(6),
      lecTargets: ['5'],
      q: 'Scrambler Ride Case Study: What is the time complexity of the `CancelReservation` operation in the balanced reservation system with N arms?',
      options: [
        'O(N)',
        'O(K)',
        'O(log N)',
        'O(1)'
      ],
      correct: 0,
      whyPoints: [
        'لإلغاء حجز مع الحفاظ على التوازن عبر الأذرع الـ `N` بنحتاج نفحص الأذرع أو نحدد الذراع المناسبة، فالحل الرسمي في نموذج إجابة Final 2023 هو `O(N)`.'
      ]
    },
    {
      id: 'L5-FIN23-Q10',
      num: 'Q10',
      examOrder: 1000,
      examKind: 'final',
      source: 'Final 2023 (Model 4 · Q10)',
      origin: 'المحاضرة 5 — Scrambler Ride Case Study',
      type: 'mcq',
      section: inferFinal2023Section(10),
      lecTargets: ['5'],
      q: 'Scrambler Ride Case Study: In a scenario where a malfunction requires clearing all reservations from one specific arm, what would be the most efficient way to handle this in the reservation system?',
      options: [
        'Individual cancel operations for each chair',
        'Resetting the entire system',
        'Waiting for reservations to expire',
        'Bulk removal for the specified arm'
      ],
      correct: 3,
      whyPoints: [
        'بما إن كل ذراع ممثلة بـ `Queue` مستقل جوه المصفوفة، أسرع طريقة لتفريغ ذراع واحدة بالكامل هي `Bulk removal for the specified arm` (تصفير الـ Queue الخاص بالذراع دي مباشرة).'
      ]
    },

    // Part 2 — University BST Registration System (missing Q21, Q23, Q25, Q27)
    {
      id: 'ADV-FIN23-Q21',
      num: 'Q21',
      examOrder: 2100,
      examKind: 'final',
      source: 'Final 2023 (Model 4 · Q21)',
      origin: 'المحاضرة 6 — Binary Search Tree Deletion',
      type: 'mcq',
      section: inferFinal2023Section(21),
      diagramId: 'fin23-bst',
      lecTargets: ['6'],
      q: 'University BST {210, 105, 315, 70, 180, 250, 400}: What is the Pre-order traversal of the BST AFTER removing course 210 (root) using its In-order Successor?',
      options: [
        '105, 70, 315, 180, 250, 400',
        '180, 105, 70, 315, 250, 400',
        '250, 105, 70, 180, 315, 400',
        '315, 105, 70, 180, 250, 400'
      ],
      correct: 2,
      whyPoints: [
        'العقدة `210` لها ابنان، فبنستبدلها بالـ In-order Successor (أصغر عقدة في الفرع الأيمن وهي `250`) ثم نحذف `250` من مكانها القديم.',
        'بعدها نمر بترتيب **Pre-order (Root → Left → Right)**: `250, 105, 70, 180, 315, 400`.'
      ]
    },
    {
      id: 'ADV-FIN23-Q23',
      num: 'Q23',
      examOrder: 2300,
      examKind: 'final',
      source: 'Final 2023 (Model 4 · Q23)',
      origin: 'المحاضرة 6 — Tree Terminology (Depth)',
      type: 'mcq',
      section: inferFinal2023Section(23),
      diagramId: 'fin23-bst',
      lecTargets: ['6'],
      q: 'In the University BST (root 210, left child 105, right child 315), what is the depth of Node 105?',
      options: ['1', '3', '2', '4'],
      correct: 0,
      whyPoints: [
        'عمق الجذر `210` يساوي `0`، والعقدة `105` ابن مباشر للجذر (على بعد حافة واحدة)، إذن عمقها = **`1`**.'
      ]
    },
    {
      id: 'ADV-FIN23-Q25',
      num: 'Q25',
      examOrder: 2500,
      examKind: 'final',
      source: 'Final 2023 (Model 4 · Q25)',
      origin: 'المحاضرة 6 — BST Pre-order Traversal',
      type: 'mcq',
      section: inferFinal2023Section(25),
      diagramId: 'fin23-bst',
      lecTargets: ['6'],
      q: 'University BST {210, 105, 315, 70, 180, 250, 400}: What is the Pre-order traversal of the initial BST?',
      options: [
        '70, 105, 180, 210, 250, 315, 400',
        '70, 180, 105, 250, 400, 315, 210',
        '210, 105, 315, 70, 180, 250, 400',
        '210, 105, 70, 180, 315, 250, 400'
      ],
      correct: 3,
      whyPoints: [
        'في **Pre-order** بنزور الجذر الأول، ثم كل الفرع الأيسر، ثم كل الفرع الأيمن: `210 -> (105, 70, 180) -> (315, 250, 400)`.'
      ]
    },
    {
      id: 'ADV-FIN23-Q27',
      num: 'Q27',
      examOrder: 2700,
      examKind: 'final',
      source: 'Final 2023 (Model 4 · Q27)',
      origin: 'المحاضرة 6 — Binary Search Tree Deletion',
      type: 'mcq',
      section: inferFinal2023Section(27),
      diagramId: 'fin23-bst',
      lecTargets: ['6'],
      q: 'University BST {210, 105, 315, 70, 180, 250, 400}: What is the Pre-order traversal AFTER removing course 105?',
      options: [
        '210, 70, 105, 180, 315, 250, 400',
        '210, 105, 70, 315, 250, 400',
        '210, 70, 180, 315, 250, 400',
        '210, 180, 70, 315, 250, 400'
      ],
      correct: 3,
      whyPoints: [
        'عند حذف العقدة `105` (لها ابنان `70` و `180`)، بنستبدلها بالـ In-order Successor وهو `180`، فتصبح الشجرة الفرعية اليسرى `180` وابنها الأيسر `70`.',
        'وبالتالي الـ Pre-order هو **`210, 180, 70, 315, 250, 400`** (المطابق تماماً لنموذج إجابة Final 2023).'
      ]
    },

    // Part 3 — Core Data Structures Knowledge (verified in-syllabus MCQs from Final 2023)
    {
      id: 'L2-FIN23-Q32',
      num: 'Q32',
      examOrder: 3200,
      examKind: 'final',
      source: 'Final 2023 (Model 4 · Q32)',
      origin: 'المحاضرة 2 — Linked List Node Structure',
      type: 'mcq',
      section: inferFinal2023Section(32),
      lecTargets: ['2'],
      q: 'In a linked list, what does the `next` member of a node typically point to?',
      options: [
        'The data value of the current node.',
        'The next node in the list.',
        'The previous node in the list.',
        'The memory address of the linked list itself.'
      ],
      correct: 1,
      whyPoints: [
        'المؤشر `next` داخل كل عقدة في الـ Linked List يخزن عنوان العقدة التالية في القائمة (أو `nullptr` إذا كانت آخر عقدة).'
      ]
    },
    {
      id: 'L2-FIN23-Q35',
      num: 'Q35',
      examOrder: 3500,
      examKind: 'final',
      source: 'Final 2023 (Model 4 · Q35)',
      origin: 'المحاضرة 2 — Linked List Advanced Node',
      type: 'mcq',
      section: inferFinal2023Section(35),
      lecTargets: ['2'],
      q: 'Consider the following C++ struct definition:\n```cpp\nstruct AdvancedNode {\n    int value;\n    AdvancedNode *next;\n    AdvancedNode *random;\n};\n```\nWhat is the purpose of the `random` member in the `AdvancedNode` struct?',
      options: [
        'It represents a random number associated with the node.',
        'It points to the previous node in the linked list.',
        'It points to the next node in the linked list.',
        'It points to a node selected randomly during program execution.'
      ],
      correct: 3,
      whyPoints: [
        'في نموذج إجابة Final 2023، المؤشر الإضافي `random` يشير إلى أي عقدة عشوائية في القائمة (`a node selected randomly during program execution`) بجانب مؤشر `next` التسلسلي.'
      ]
    },
    {
      id: 'L1-FIN23-Q39',
      num: 'Q39',
      examOrder: 3900,
      examKind: 'final',
      source: 'Final 2023 (Model 4 · Q39)',
      origin: 'المحاضرة 1 — Arrays Fundamentals',
      type: 'mcq',
      section: inferFinal2023Section(39),
      lecTargets: ['1'],
      q: 'What is an array?',
      options: [
        'A type of pointer',
        'A dynamic memory allocation technique',
        'A collection of unrelated data elements',
        'An ordered collection of elements of the same data type'
      ],
      correct: 3,
      whyPoints: [
        'المصفوفة (`Array`) هي مجموعة مرتبة ومتجاورة في الذاكرة من عناصر من نفس نوع البيانات (`same data type`).'
      ]
    },
    {
      id: 'L1-FIN23-Q40',
      num: 'Q40',
      examOrder: 4000,
      examKind: 'final',
      source: 'Final 2023 (Model 4 · Q40)',
      origin: 'المحاضرة 1 & 2 — Pointers Basics',
      type: 'mcq',
      section: inferFinal2023Section(40),
      lecTargets: ['1'],
      q: 'What is a pointer?',
      options: [
        'A type of loop in C++',
        'A variable that stores memory addresses',
        'A fixed-size data structure',
        'An arithmetic operator'
      ],
      correct: 1,
      whyPoints: [
        'المؤشر (`Pointer`) هو متغير وظيفته الأساسية تخزين عنوان في الذاكرة (`memory address`) يشير إلى متغير أو كائن آخر.'
      ]
    },
    {
      id: 'L1-FIN23-Q41',
      num: 'Q41',
      examOrder: 4100,
      examKind: 'final',
      source: 'Final 2023 (Model 4 · Q41)',
      origin: 'المحاضرة 1 — Static vs Dynamic Arrays',
      type: 'mcq',
      section: inferFinal2023Section(41),
      lecTargets: ['1'],
      q: 'What is a dynamic array?',
      options: [
        'An array with fixed size',
        'An array with random values',
        'An array whose size can be adjusted dynamically based on needs',
        'An array that cannot be modified'
      ],
      correct: 2,
      whyPoints: [
        'المصفوفة الديناميكية (`Dynamic Array`) تُحجز في الـ Heap وقت التشغيل ويمكن تغيير حجمها (توسيعها أو تقليصها) حسب الحاجة.'
      ]
    },
    {
      id: 'L2-FIN23-Q42',
      num: 'Q42',
      examOrder: 4200,
      examKind: 'final',
      source: 'Final 2023 (Model 4 · Q42)',
      origin: 'المحاضرة 2 — Doubly Linked List (Dummy/Sentinel Node)',
      type: 'mcq',
      section: inferFinal2023Section(42),
      lecTargets: ['2'],
      q: 'How does the use of a dummy (sentinel) node simplify operations in a Doubly Linked List?',
      options: [
        'It eliminates the need for pointers.',
        'It allows direct access to elements.',
        'It serves as a placeholder, ensuring a uniform structure and simplifying edge cases.',
        'It reduces the overall memory footprint.'
      ],
      correct: 2,
      whyPoints: [
        'الـ **Dummy Node** تعمل كعقدة حارسة (`placeholder`) عند الطرف فتمنع الحالات الخاصة عند الإضافة/الحذف في البداية أو النهاية أو القائمة الفارغة.'
      ]
    },
    {
      id: 'ADV-FIN23-Q43',
      num: 'Q43',
      examOrder: 4300,
      examKind: 'final',
      source: 'Final 2023 (Model 4 · Q43)',
      origin: 'المحاضرة 8 — Complexity & Order of Growth',
      type: 'mcq',
      section: inferFinal2023Section(43),
      lecTargets: ['8'],
      q: 'What does "order of growth" refer to in algorithm analysis?',
      options: [
        'The number of operations an algorithm performs',
        'The rate at which the algorithm\'s performance grows with input size',
        'The specific programming language used for implementation',
        'The physical size of the computer\'s memory'
      ],
      correct: 1,
      whyPoints: [
        'مصطلح **Order of Growth** يعبر عن معدل زيادة وقت/ذاكرة الخوارزمية كلما كبر حجم المدخلات `N`.'
      ]
    },
    {
      id: 'ADV-FIN23-Q44',
      num: 'Q44',
      examOrder: 4400,
      examKind: 'final',
      source: 'Final 2023 (Model 4 · Q44)',
      origin: 'المحاضرة 8 — Asymptotic Analysis',
      type: 'mcq',
      section: inferFinal2023Section(44),
      lecTargets: ['8'],
      q: 'Why is understanding asymptotic order of growth important?',
      options: [
        'To compare the efficiency of different algorithms',
        'To determine the exact execution time of an algorithm',
        'To ignore the impact of input size on performance',
        'To choose the most aesthetically pleasing algorithm'
      ],
      correct: 0,
      whyPoints: [
        'فهم التحليل المقارب (`Asymptotic Order of Growth`) يسمح بمقارنة كفاءة الخوارزميات المختلفة بشكل مستقل عن سرعة الجهاز أو لغة البرمجة.'
      ]
    },
    {
      id: 'L1-FIN23-Q45',
      num: 'Q45',
      examOrder: 4500,
      examKind: 'final',
      source: 'Final 2023 (Model 4 · Q45)',
      origin: 'المحاضرة 1 — Importance of Data Structures',
      type: 'mcq',
      section: inferFinal2023Section(45),
      lecTargets: ['1'],
      q: 'What is the primary importance of data structures in computer science?',
      options: [
        'To make programming languages more complex',
        'To organize and manage data for efficient access and modification',
        'To restrict the amount of data a computer can store',
        'To confuse programmers'
      ],
      correct: 1,
      whyPoints: [
        'الهدف الأساسي لهياكل البيانات هو تنظيم وإدارة البيانات في الذاكرة لتسهيل الوصول إليها وتعديلها بأعلى كفاءة.'
      ]
    },
    {
      id: 'ADV-FIN23-Q46',
      num: 'Q46',
      examOrder: 4600,
      examKind: 'final',
      source: 'Final 2023 (Model 4 · Q46)',
      origin: 'المحاضرة 8 — Dominant Term in Big-O',
      type: 'mcq',
      section: inferFinal2023Section(46),
      lecTargets: ['8'],
      q: 'For an algorithm with a time complexity of `O(3N² + 2N + 5)`, what is the dominant term that determines its growth rate for large inputs?',
      options: ['5', '3N²', 'N²', '2N'],
      correct: 2,
      whyPoints: [
        'في تحليل Big-O بنحذف المعاملات الثابتة والحدود الأقل نمواً لما `N` تكبر، فالحد المسيطر القياسي هو **`N²`** (ملاحظة: في ورقة الحل المطبوعة كانت الإشارة على `3N²` كحد أكبر قبل إسقاط المعامل، لكن في Big-O القياسي يُكتب `N²`).'
      ]
    },
    {
      id: 'L4-FIN23-Q47',
      num: 'Q47',
      examOrder: 4700,
      examKind: 'final',
      source: 'Final 2023 (Model 4 · Q47)',
      origin: 'المحاضرة 4 — Stack LIFO Principle',
      type: 'mcq',
      section: inferFinal2023Section(47),
      lecTargets: ['4'],
      q: 'What does LIFO (Last In, First Out) mean in the context of a stack?',
      options: [
        'Elements are added and removed in alphabetical order.',
        'Elements are added to the bottom and removed from the top.',
        'Elements are added to the top and removed from the top.',
        'Elements are added to the front and removed from the rear.'
      ],
      correct: 2,
      whyPoints: [
        'مبدأ **LIFO** يعني أن الإضافة (`push`) والحذف (`pop`) كلاهما يتم من نفس الطرف العلوي (`top`)، فآخر عنصر يدخل هو أول عنصر يخرج.'
      ]
    },
    {
      id: 'ADV-FIN23-Q48',
      num: 'Q48',
      examOrder: 4800,
      examKind: 'final',
      source: 'Final 2023 (Model 4 · Q48)',
      origin: 'المحاضرة 8 — Time Complexity Analysis',
      type: 'mcq',
      section: inferFinal2023Section(48),
      lecTargets: ['8'],
      q: 'What is the primary purpose of analyzing time complexity in algorithms?',
      options: [
        'To measure the exact execution time of an algorithm',
        'To determine the number of lines of code in an algorithm',
        'To identify the programming language used in an algorithm',
        'To compare the performance of different algorithms'
      ],
      correct: 3,
      whyPoints: [
        'تحليل التعقيد الزمني لا يقيس عدد الثواني الحرفي، بل يهدف إلى مقارنة أداء الخوارزميات المختلفة مع زيادة حجم البيانات.'
      ]
    },
    {
      id: 'ADV-FIN23-Q49',
      num: 'Q49',
      examOrder: 4900,
      examKind: 'final',
      source: 'Final 2023 (Model 4 · Q49)',
      origin: 'المحاضرة 1 & 8 — Algorithm Analysis Significance',
      type: 'mcq',
      section: inferFinal2023Section(49),
      lecTargets: ['8'],
      q: 'What is the significance of algorithm analysis in data structures?',
      options: [
        'To make algorithms more complicated',
        'To ensure algorithms are written in a specific programming language',
        'To guarantee that algorithms have no errors',
        'To evaluate the efficiency of algorithms in terms of time and space'
      ],
      correct: 3,
      whyPoints: [
        'أهمية تحليل الخوارزميات هي تقييم كفاءتها بدقة من ناحية الوقت (`Time Complexity`) والذاكرة (`Space Complexity`).'
      ]
    },
    {
      id: 'L5-FIN23-Q50',
      num: 'Q50',
      examOrder: 5000,
      examKind: 'final',
      source: 'Final 2023 (Model 4 · Q50)',
      origin: 'المحاضرة 5 — Queue Enqueue Position',
      type: 'mcq',
      section: inferFinal2023Section(50),
      lecTargets: ['5'],
      q: 'How are elements added to a queue?',
      options: [
        'At the front.',
        'At the middle.',
        'At the rear.',
        'Randomly.'
      ],
      correct: 2,
      whyPoints: [
        'في الطابور (`Queue`) تتم الإضافة (`enqueue`) دائماً من الخلف (`rear`)، بينما يتم الحذف (`dequeue`) من الأمام (`front`).'
      ]
    },
    {
      id: 'L5-FIN23-Q51',
      num: 'Q51',
      examOrder: 5100,
      examKind: 'final',
      source: 'Final 2023 (Model 4 · Q51)',
      origin: 'المحاضرة 5 — Double-Ended Queue (Deque)',
      type: 'mcq',
      section: inferFinal2023Section(51),
      lecTargets: ['5'],
      q: 'What is a deque (double-ended queue)?',
      options: [
        'A queue with a fixed size.',
        'A queue that allows insertion only at the front.',
        'A queue with elements arranged in descending order.',
        'A versatile data structure allowing insertion and deletion from both ends.'
      ],
      correct: 3,
      whyPoints: [
        'الـ **Deque** اختصار لـ Double-Ended Queue، وهو هيكل مرن يسمح بالإضافة والحذف من الطرفين (`front` و `rear`).'
      ]
    },
    {
      id: 'L4-FIN23-Q54',
      num: 'Q54',
      examOrder: 5400,
      examKind: 'final',
      source: 'Final 2023 (Model 4 · Q54)',
      origin: 'المحاضرة 4 — Stack Push Purpose',
      type: 'mcq',
      section: inferFinal2023Section(54),
      lecTargets: ['4'],
      q: 'What is the primary purpose of the `push` operation in a stack?',
      options: [
        'Remove the top element.',
        'Retrieve the bottom element.',
        'Access an element at a specific index.',
        'Add an element to the top.'
      ],
      correct: 3,
      whyPoints: [
        'العملية `push` تضيف عنصراً جديداً أعلى قمة المكدس (`top`).'
      ]
    },
    {
      id: 'L4-FIN23-Q55',
      num: 'Q55',
      examOrder: 5500,
      examKind: 'final',
      source: 'Final 2023 (Model 4 · Q55)',
      origin: 'المحاضرة 4 — Array Stack Push Complexity',
      type: 'mcq',
      section: inferFinal2023Section(55),
      lecTargets: ['4'],
      q: 'What is the time complexity of the `push` operation in an array-based stack?',
      options: ['O(n)', 'O(1)', 'O(log n)', 'O(n²)'],
      correct: 1,
      whyPoints: [
        'الإضافة في Array-based Stack مجرد خطوتين ثابتتين (`arr[++top] = x`) بدون أي حلقات، فتعقيدها الزمني **`O(1)`**.'
      ]
    },
    {
      id: 'L5-FIN23-Q57',
      num: 'Q57',
      examOrder: 5700,
      examKind: 'final',
      source: 'Final 2023 (Model 4 · Q57)',
      origin: 'المحاضرة 5 — Queue FIFO Principle',
      type: 'mcq',
      section: inferFinal2023Section(57),
      lecTargets: ['5'],
      q: 'What principle does a queue follow in terms of element removal?',
      options: [
        'Last In, First Out (LIFO)',
        'Random Access',
        'First In, First Out (FIFO)',
        'Priority-based'
      ],
      correct: 2,
      whyPoints: [
        'الطابور العادي يتبع مبدأ **FIFO (First In, First Out)** — أول عنصر يدخل هو أول عنصر يخرج.'
      ]
    },
    {
      id: 'ADV-FIN23-Q62',
      num: 'Q62',
      examOrder: 6200,
      examKind: 'final',
      source: 'Final 2023 (Model 4 · Q62)',
      origin: 'المحاضرة 6 — AVL Trees Balance Property',
      type: 'mcq',
      section: inferFinal2023Section(62),
      lecTargets: ['6'],
      q: 'What characterizes AVL trees in terms of balance?',
      options: [
        'AVL trees ensure that the heights of their left and right subtrees differ by at most one.',
        'AVL trees have no restrictions on the balance of their subtrees.',
        'AVL trees only allow balance adjustments during deletion operations.',
        'AVL trees require a specific order of insertion to maintain balance.'
      ],
      correct: 0,
      whyPoints: [
        'شجرة **AVL** شجرة بحث ثنائية ذاتية التوازن تضمن أن الفرق بين ارتفاع الفرع الأيسر والأيمن لأي عقدة لا يتجاوز `1` (`|BF| <= 1`).'
      ]
    },
    {
      id: 'ADV-FIN23-Q63',
      num: 'Q63',
      examOrder: 6300,
      examKind: 'final',
      source: 'Final 2023 (Model 4 · Q63)',
      origin: 'المحاضرة 6 — AVL Balance Factor',
      type: 'mcq',
      section: inferFinal2023Section(63),
      lecTargets: ['6'],
      q: 'What is the balance factor of a node in an AVL tree?',
      options: [
        'The number of children the node has.',
        'The sum of the heights of its left and right subtrees.',
        'The number of levels from the root to the node.',
        'The difference between the height of its left subtree and the height of its right subtree.'
      ],
      correct: 3,
      whyPoints: [
        'معامل التوازن (**Balance Factor**) لأي عقدة = `height(left) - height(right)`، ويجب أن يكون قيمته `-1` أو `0` أو `+1`.'
      ]
    },
    {
      id: 'L2-FIN23-Q65',
      num: 'Q65',
      examOrder: 6500,
      examKind: 'final',
      source: 'Final 2023 (Model 4 · Q65)',
      origin: 'المحاضرة 2 — Arrays vs Linked Lists Space Efficiency',
      type: 'mcq',
      section: inferFinal2023Section(65),
      lecTargets: ['2'],
      q: 'How do arrays and linked lists compare in terms of space efficiency?',
      options: [
        'Arrays and linked lists have the same space efficiency',
        'Arrays always have higher memory overhead than linked lists',
        'Linked lists have minimal memory overhead',
        'Arrays have minimal memory overhead, while linked lists have higher overhead'
      ],
      correct: 3,
      whyPoints: [
        'المصفوفة تخزن البيانات فقط بدون مؤشرات إضافية (`minimal overhead`)، بينما كل عقدة في الـ Linked List تستهلك مساحة إضافية لتخزين مؤشر `next` (أو `next` و `prev`).'
      ]
    },
    {
      id: 'ADV-FIN23-Q69',
      num: 'Q69',
      examOrder: 6900,
      examKind: 'final',
      source: 'Final 2023 (Model 4 · Q69)',
      origin: 'المحاضرة 8 & 9 — Big-O Complexity Classes',
      type: 'mcq',
      section: inferFinal2023Section(69),
      lecTargets: ['8'],
      q: 'What does `O(N²)` represent in Big-O notation?',
      options: ['Constant time', 'Linear time', 'Quadratic time', 'Logarithmic time'],
      correct: 2,
      whyPoints: [
        '`O(N²)` يمثل الزمن التربيعي (**Quadratic time**)، كما في الحلقات المتداخلة (`Bubble / Selection / Insertion Sort` في أسوأ حالة).'
      ]
    },
    {
      id: 'ADV-FIN23-Q70',
      num: 'Q70',
      examOrder: 7000,
      examKind: 'final',
      source: 'Final 2023 (Model 4 · Q70)',
      origin: 'المحاضرة 8 — Space Complexity Definition',
      type: 'mcq',
      section: inferFinal2023Section(70),
      lecTargets: ['8'],
      q: 'What does "space complexity" refer to in algorithm analysis?',
      options: [
        'The time an algorithm takes to execute',
        'The amount of memory an algorithm uses',
        'The number of operations an algorithm performs',
        'The complexity of the problem being solved'
      ],
      correct: 1,
      whyPoints: [
        'الـ **Space Complexity** يقيس مقدار الذاكرة الإضافية التي تستهلكها الخوارزمية أثناء التشغيل كدالة في حجم المدخلات.'
      ]
    },
    {
      id: 'ADV-FIN23-Q71',
      num: 'Q71',
      examOrder: 7100,
      examKind: 'final',
      source: 'Final 2023 (Model 4 · Q71)',
      origin: 'المحاضرة 3 & 8 — Exponential Time Complexity',
      type: 'mcq',
      section: inferFinal2023Section(71),
      lecTargets: ['8'],
      q: 'Which of the following is an example of an algorithm with exponential time complexity?',
      options: ['O(log N)', 'O(N log N)', 'O(2^N)', 'O(N)'],
      correct: 2,
      whyPoints: [
        '`O(2^N)` هو التعقيد الأسي (**Exponential time**)، ومثاله الشهير دالة فيبوناتشي العودية المباشرة `fib(n)` بدون Memoization.'
      ]
    },
    {
      id: 'L1-FIN23-Q74',
      num: 'Q74',
      examOrder: 7400,
      examKind: 'final',
      source: 'Final 2023 (Model 4 · Q74)',
      origin: 'المحاضرة 1 — Static vs Dynamic Arrays',
      type: 'mcq',
      section: inferFinal2023Section(74),
      lecTargets: ['1'],
      q: 'What is the main limitation of static arrays that dynamic arrays address?',
      options: [
        'Lack of random access.',
        'Inefficient memory allocation.',
        'Fixed size.',
        'Difficulty in iteration.'
      ],
      correct: 2,
      whyPoints: [
        'المشكلة الأساسية في Static Arrays هي الحجم الثابت (`Fixed size`) وقت الترجمة، وده اللي بتحله Dynamic Arrays.'
      ]
    },
    {
      id: 'L1-FIN23-Q75',
      num: 'Q75',
      examOrder: 7500,
      examKind: 'final',
      source: 'Final 2023 (Model 4 · Q75)',
      origin: 'المحاضرة 1 — Dynamic Arrays Advantages',
      type: 'mcq',
      section: inferFinal2023Section(75),
      lecTargets: ['1'],
      q: 'What is the primary advantage of dynamic arrays over static arrays?',
      options: [
        'Constant-time access to elements.',
        'Simpler syntax.',
        'Adaptability to changing data size.',
        'Higher memory efficiency.'
      ],
      correct: 2,
      whyPoints: [
        'الميزة الرئيسية للمصفوفة الديناميكية هي المرونة والتكيف مع تغير حجم البيانات (`Adaptability to changing data size`).'
      ]
    },
    {
      id: 'L1-FIN23-Q76',
      num: 'Q76',
      examOrder: 7600,
      examKind: 'final',
      source: 'Final 2023 (Model 4 · Q76)',
      origin: 'المحاضرة 1 — Dynamic Arrays Overhead',
      type: 'mcq',
      section: inferFinal2023Section(76),
      lecTargets: ['1'],
      q: 'What overhead is associated with dynamic arrays?',
      options: [
        'Constant-time access.',
        'Fixed size.',
        'Simplicity of implementation.',
        'Resizing overhead.'
      ],
      correct: 3,
      whyPoints: [
        'عندما تمتليء المصفوفة الديناميكية نحتاج لحجز مساحة جديدة ونسخ كل العناصر القديمة، وهذا يسمى `Resizing overhead`.'
      ]
    },
    {
      id: 'L1-FIN23-Q77',
      num: 'Q77',
      examOrder: 7700,
      examKind: 'final',
      source: 'Final 2023 (Model 4 · Q77)',
      origin: 'المحاضرة 1 — Dynamic Arrays Reallocation',
      type: 'mcq',
      section: inferFinal2023Section(77),
      lecTargets: ['1'],
      q: 'In what scenario do dynamic arrays require memory reallocation?',
      options: [
        'When accessing elements.',
        'When they need to expand or shrink.',
        'When iterating through elements.',
        'When their size is fixed.'
      ],
      correct: 1,
      whyPoints: [
        'تحتاج المصفوفة الديناميكية لإعادة حجز الذاكرة (`Reallocation`) فقط عند التوسيع (`expand`) أو التقليص (`shrink`).'
      ]
    },
    {
      id: 'L1-FIN23-Q78',
      num: 'Q78',
      examOrder: 7800,
      examKind: 'final',
      source: 'Final 2023 (Model 4 · Q78)',
      origin: 'المحاضرة 1 — Dynamic Arrays Insertion/Removal',
      type: 'mcq',
      section: inferFinal2023Section(78),
      lecTargets: ['1'],
      q: 'What is a disadvantage of dynamic arrays in terms of element insertion and removal?',
      options: [
        'Constant-time complexity for insertion and removal.',
        'Minimal memory overhead.',
        'Shifting a significant number of elements during certain operations.',
        'Inefficient iteration.'
      ],
      correct: 2,
      whyPoints: [
        'الإضافة أو الحذف في بداية أو وسط المصفوفة يتطلب إزاحة (`Shifting`) عدد كبير من العناصر بتعقيد `O(n)` للحفاظ على تجاورها في الذاكرة.'
      ]
    },
    {
      id: 'L1-FIN23-Q79',
      num: 'Q79',
      examOrder: 7900,
      examKind: 'final',
      source: 'Final 2023 (Model 4 · Q79)',
      origin: 'المحاضرة 1 — Random Access in Arrays',
      type: 'mcq',
      section: inferFinal2023Section(79),
      lecTargets: ['1'],
      q: 'What is the primary reason dynamic arrays have constant-time `O(1)` access to elements?',
      options: [
        'Dynamic arrays always have a fixed size.',
        'Array elements can be directly accessed regardless of their position within the array.',
        'Dynamic arrays do not support element insertion or removal.',
        'Dynamic arrays use linked lists for storage.'
      ],
      correct: 1,
      whyPoints: [
        'لأن عناصر المصفوفة مخزنة في عناوين متجاورة (`contiguous memory`)، يمكن حساب عنوان أي عنصر مباشرة بالمعادلة `Base + i * sizeof(T)` في زمن ثابت `O(1)`.'
      ]
    },
    {
      id: 'L1-FIN23-Q80',
      num: 'Q80',
      examOrder: 8000,
      examKind: 'final',
      source: 'Final 2023 (Model 4 · Q80)',
      origin: 'المحاضرة 1 — Dynamic vs Static Memory Allocation',
      type: 'mcq',
      section: inferFinal2023Section(80),
      lecTargets: ['1'],
      q: 'How do dynamic arrays compare to static arrays in terms of memory allocation?',
      options: [
        'Static arrays always use less memory.',
        'Dynamic arrays have fixed memory allocation.',
        'Dynamic arrays adjust their memory footprint dynamically based on needs.',
        'Static arrays have higher memory overhead.'
      ],
      correct: 2,
      whyPoints: [
        'المصفوفة الديناميكية تضبط حجم الذاكرة المحجوزة لها ديناميكياً وقت التشغيل حسب الحاجة الفعلية للبيانات.'
      ]
    }
  ];

  /* --------------------------------------------------------------------------
     3) Missing Unique Verified MCQs from Final 2022 (Model E — zero duplicates)
     -------------------------------------------------------------------------- */
  const EXTRA_FINAL_2022 = [
    {
      id: 'ADV-FIN22-EX1',
      num: 'Q15',
      examOrder: 1500,
      examKind: 'final',
      source: 'Final 2022 (Model E)',
      origin: 'المحاضرة 7 — Complete Undirected Graph',
      type: 'mcq',
      section: 'Part 2 — Trees, Heaps & Graphs (MCQ)',
      lecTargets: ['7'],
      q: 'A complete undirected graph that has `n` nodes contains _______ edges.',
      options: ['n(n+1)/2', 'n(n-1)/2', '(n-1)/2', 'n/2'],
      correct: 1,
      whyPoints: [
        'في Complete Undirected Graph كل عقدة متصلة بـ `n - 1` عقدة أخرى، وبقسمة المجموع على `2` نحصل على **`n(n-1)/2`**.'
      ]
    },
    {
      id: 'ADV-FIN22-EX2',
      num: 'Q16',
      examOrder: 1600,
      examKind: 'final',
      source: 'Final 2022 (Model E)',
      origin: 'المحاضرة 7 — Directed Graphs Connectivity',
      type: 'mcq',
      section: 'Part 2 — Trees, Heaps & Graphs (MCQ)',
      lecTargets: ['7'],
      q: 'A digraph G is said to be _______ if and only if there exists a directed path between every pair of nodes in G.',
      options: ['strong', 'connected', 'strongly connected', 'directed'],
      correct: 2,
      whyPoints: [
        'الرسم البياني الموجه (`Digraph`) الذي يوجد فيه مسار موجه بين كل زوج من العقد يسمى **`strongly connected`**.'
      ]
    },
    {
      id: 'ADV-FIN22-EX3',
      num: 'Q17',
      examOrder: 1700,
      examKind: 'final',
      source: 'Final 2022 (Model E)',
      origin: 'المحاضرة 6 & 7 — Trees vs Graphs Relationship',
      type: 'mcq',
      section: 'Part 2 — Trees, Heaps & Graphs (MCQ)',
      lecTargets: ['7', '6'],
      q: 'The _______ is a special case of the _______.',
      options: [
        'graph and tree',
        'tree and graph',
        'linked list and array',
        'stack and queue'
      ],
      correct: 1,
      whyPoints: [
        'الشجرة (`Tree`) هي حالة خاصة من الرسم البياني (`Graph`): تحديداً هي Connected Acyclic Graph (متصل وبدون دورات).'
      ]
    },
    {
      id: 'L2-FIN22-EX4',
      num: 'Q70',
      examOrder: 7000,
      examKind: 'final',
      source: 'Final 2022 (Model E)',
      origin: 'المحاضرة 2 — Circular Doubly Linked List',
      type: 'mcq',
      section: 'Part 4 — Structs, Unions & Linked Lists (MCQ)',
      lecTargets: ['2'],
      q: 'In a non-empty Circular Doubly Linked List (CDLL) with `head` and `tail` pointers, what do `head->prev` and `tail->next` point to?',
      options: [
        'Both point to nullptr',
        'head->prev points to head; tail->next points to tail',
        'head->prev points to tail; tail->next points to head',
        'head->prev points to nullptr; tail->next points to head'
      ],
      correct: 2,
      whyPoints: [
        'في الـ **Circular Doubly Linked List** مفيش `nullptr` في الأطراف: `tail->next == head` و `head->prev == tail`.'
      ]
    }
  ];

  /* --------------------------------------------------------------------------
     4) Curated Expected Final 2026 Pack (Lec 3, 7, 8, 9 — with Clean Tables)
     -------------------------------------------------------------------------- */
  const EXPECTED_2026 = [
    {
      id: 'EXP26-Q1',
      num: 'Q1',
      examOrder: 1,
      examKind: 'final',
      source: 'Expected 2026 (Lec 3)',
      origin: 'المحاضرة 3 — Recursion & Call Stack',
      type: 'mcq',
      section: 'Part 1 — Recursion (Lec 3)',
      lecTargets: ['3'],
      q: 'What happens at runtime if a recursive function lacks a base case (or its recursive call never moves toward the base case)?',
      options: [
        'The compiler automatically stops it after 100 calls.',
        'It returns 0 immediately.',
        'Infinite recursion occurs, causing a Stack Overflow (runtime crash).',
        'It converts automatically into an iterative loop.'
      ],
      correct: 2,
      whyPoints: [
        'كل استدعاء دالة بيحجز Stack Frame جديد في الـ Call Stack. لو مفيش Base Case، الـ Call Stack بيتملي ويحصل **Stack Overflow**.'
      ]
    },
    {
      id: 'EXP26-Q2',
      num: 'Q2',
      examOrder: 2,
      examKind: 'final',
      source: 'Expected 2026 (Lec 3)',
      origin: 'المحاضرة 3 — Recursion Trace',
      type: 'essay',
      subType: 'math',
      section: 'Part 1 — Recursion (Lec 3)',
      lecTargets: ['3'],
      q: 'Trace `fact(4)` and `fib(5)` where `fib(0)=0`, `fib(1)=1`, `fib(n)=fib(n-1)+fib(n-2)`. Give the return value AND total number of function calls for each.',
      promptAr: 'تتبع fact(4) و fib(5) مع ذكر القيمة المرجعة وعدد استدعاءات الدالة الكلي لكل منها.',
      modelAnswerTable: {
        headers: ['Function Call', 'Return Value', 'Total Calls', 'Time Complexity'],
        rows: [
          ['fact(4) [base: n==1 or 0]', '24', '4 calls (or 5 if base n==0)', 'O(n)'],
          ['fib(5) [base: n<=1]', '5', '15 calls (overlapping subproblems)', 'O(2^n)']
        ]
      },
      modelAnswerEn: [
        'fact(4) = 4 * 3 * 2 * 1 = 24',
        'fib(5) = fib(4) + fib(3) = 3 + 2 = 5 (total 15 recursive calls)'
      ],
      whyPoints: [
        'في `fact(4)`: القيمة `24` بعد 4 استدعاءات (أو 5 لو شرط التوقف `n == 0`).',
        'في `fib(5)`: بيرجع `5` بعد **15 استدعاء** بالظبط لأنه بيعيد حساب `fib(2)` و `fib(3)` أكتر من مرة.'
      ]
    },
    {
      id: 'EXP26-Q3',
      num: 'Q3',
      examOrder: 3,
      examKind: 'final',
      source: 'Expected 2026 (Lec 7)',
      origin: 'المحاضرة 7 — Graph Representations',
      type: 'essay',
      subType: 'compare',
      section: 'Part 2 — Graphs (Lec 7)',
      lecTargets: ['7'],
      q: 'Compare **Adjacency Matrix** vs **Adjacency List** in terms of Space Complexity, edge lookup time, and when to prefer each.',
      promptAr: 'قارن بين مصفوفة التجاور (Adjacency Matrix) وقائمة التجاور (Adjacency List).',
      modelAnswerTable: {
        headers: ['Criteria', 'Adjacency Matrix', 'Adjacency List'],
        rows: [
          ['Space Complexity', 'O(V²)', 'O(V + E)'],
          ['Check Edge (u, v)', 'O(1) direct index lookup', 'O(deg(u)) list scan'],
          ['List Neighbors of u', 'O(V)', 'O(deg(u))'],
          ['Best Used For', 'Dense Graphs (many edges)', 'Sparse Graphs (few edges)']
        ]
      },
      modelAnswerEn: [
        'Adjacency Matrix uses a V×V 2D array: fast O(1) edge check, wastes memory on sparse graphs.',
        'Adjacency List stores only existing edges per vertex: memory-efficient O(V + E) for sparse graphs.'
      ],
      whyPoints: [
        '`Adjacency Matrix` بتحجز `V×V` فممتازة للـ Dense Graphs والفحص السريع `O(1)`.',
        '`Adjacency List` مساحتها `O(V + E)` وموفرة جداً للـ Sparse Graphs.'
      ]
    },
    {
      id: 'EXP26-Q4',
      num: 'Q4',
      examOrder: 4,
      examKind: 'final',
      source: 'Expected 2026 (Lec 7)',
      origin: 'المحاضرة 7 — BFS & DFS Traversals',
      type: 'essay',
      subType: 'math',
      section: 'Part 2 — Graphs (Lec 7)',
      lecTargets: ['7'],
      q: 'Given an undirected graph with adjacency lists:\n`A: [B, C]` · `B: [A, D, E]` · `C: [A, F]` · `D: [B]` · `E: [B]` · `F: [C]`\nGive both the **BFS** and **DFS** traversal order starting from `A` (visiting neighbors in alphabetical order).',
      promptAr: 'أوجد ترتيب المرور باستخدام BFS و DFS بداية من العقدة A.',
      modelAnswerTable: {
        headers: ['Traversal', 'Data Structure', 'Exact Visit Order Starting from A'],
        rows: [
          ['BFS (Breadth-First)', 'Queue (FIFO)', 'A -> B -> C -> D -> E -> F'],
          ['DFS (Depth-First)', 'Stack / Recursion (LIFO)', 'A -> B -> D -> E -> C -> F']
        ]
      },
      modelAnswerEn: [
        'BFS (Level-by-level): A, B, C, D, E, F',
        'DFS (Deepest branch first): A, B, D, E, C, F'
      ],
      whyPoints: [
        'في **BFS (Queue)** بنزور مستوى بمستوى: `A -> B, C -> D, E, F`.',
        'في **DFS (Stack/Recursion)** بننزل لأعمق فرع الأول: `A -> B -> D -> E -> C -> F`.'
      ]
    },
    {
      id: 'EXP26-Q5',
      num: 'Q5',
      examOrder: 5,
      examKind: 'final',
      source: 'Expected 2026 (Lec 8)',
      origin: 'المحاضرة 8 — Binary Search Complexity',
      type: 'mcq',
      section: 'Part 3 — Searching Algorithms (Lec 8)',
      lecTargets: ['8'],
      q: 'What is the mandatory prerequisite for Binary Search, and what are its Best, Average, and Worst-case time complexities?',
      options: [
        'Unsorted array; Best O(1), Avg O(n), Worst O(n)',
        'Sorted array; Best O(1), Avg O(log n), Worst O(log n)',
        'Sorted linked list; Best O(1), Avg O(log n), Worst O(log n)',
        'Sorted array; Best O(log n), Avg O(log n), Worst O(n)'
      ],
      correct: 1,
      whyPoints: [
        'الشرط الأساسي لـ Binary Search إن البيانات تكون **Sorted + Random Access (Array مش Linked List!)**، والتعقيد Best `O(1)` و Average/Worst `O(log n)`.'
      ]
    },
    {
      id: 'EXP26-Q6',
      num: 'Q6',
      examOrder: 6,
      examKind: 'final',
      source: 'Expected 2026 (Lec 8)',
      origin: 'المحاضرة 8 — Binary Search Trace',
      type: 'essay',
      subType: 'math',
      section: 'Part 3 — Searching Algorithms (Lec 8)',
      lecTargets: ['8'],
      q: 'Trace **Binary Search** to find `target = 37` in sorted array `arr = [5, 12, 18, 24, 31, 37, 45, 52]` (indices `0..7`). Show `(low, high, mid, arr[mid])` at each step.',
      promptAr: 'تتبع البحث الثنائي (Binary Search) للعثور على القيمة 37 مع كتابة جدول القيم في كل خطوة.',
      modelAnswerTable: {
        headers: ['Step', 'low', 'high', 'mid = (low+high)/2', 'arr[mid]', 'Decision'],
        rows: [
          ['1', '0', '7', '3', '24', '24 < 37 => search right half (low = mid + 1 = 4)'],
          ['2', '4', '7', '5', '37', '37 == 37 => FOUND at index 5 (2 comparisons)']
        ]
      },
      modelAnswerEn: [
        'Result: Target 37 found at index 5 in 2 comparisons.'
      ],
      whyPoints: [
        'في الخطوة 1: `mid = (0+7)/2 = 3` و `arr[3] = 24 < 37` فبنحرك `low = mid + 1 = 4`.',
        'في الخطوة 2: `mid = (4+7)/2 = 5` و `arr[5] = 37` → وجدناه عند index `5`.'
      ]
    },
    {
      id: 'EXP26-Q7',
      num: 'Q7',
      examOrder: 7,
      examKind: 'final',
      source: 'Expected 2026 (Lec 8)',
      origin: 'المحاضرة 8 — Linear Search vs Unbalanced BST',
      type: 'mcq',
      section: 'Part 3 — Searching Algorithms (Lec 8)',
      lecTargets: ['8'],
      q: 'What is the Worst-case time complexity of searching in a Sequential (Linear) Search versus an unbalanced Binary Search Tree (BST)?',
      options: [
        'Linear: O(n), BST worst-case: O(log n)',
        'Linear: O(n), BST worst-case: O(n)',
        'Linear: O(log n), BST worst-case: O(n)',
        'Linear: O(n), BST worst-case: O(1)'
      ],
      correct: 1,
      whyPoints: [
        'في Linear Search أسوأ حالة `O(n)`، وفي الـ BST غير المتوازنة لو دخلت الأرقام مترتبة بتتحول لـ Skewed BST شبه Linked List وبيكون أسوأ حالة برضه `O(n)`.'
      ]
    },
    {
      id: 'EXP26-Q8',
      num: 'Q8',
      examOrder: 8,
      examKind: 'final',
      source: 'Expected 2026 (Lec 9)',
      origin: 'المحاضرة 9 — Insertion Sort Trace',
      type: 'essay',
      subType: 'math',
      section: 'Part 4 — Sorting Algorithms (Lec 9)',
      lecTargets: ['9'],
      q: 'Perform a pass-by-pass trace of **Insertion Sort** on `arr = [12, 11, 13, 5, 6]`. Show the array after each pass (`i = 1` to `4`).',
      promptAr: 'تتبع خوارزمية Insertion Sort خطوة بخطوة على المصفوفة [12, 11, 13, 5, 6].',
      modelAnswerTable: {
        headers: ['Pass (i)', 'key = arr[i]', 'Shifts Performed', 'Array After Pass'],
        rows: [
          ['Init', '—', '—', '[12, 11, 13, 5, 6]'],
          ['Pass 1 (i=1)', '11', 'Shift 12 right', '[11, 12, 13, 5, 6]'],
          ['Pass 2 (i=2)', '13', '0 shifts (already >= 12)', '[11, 12, 13, 5, 6]'],
          ['Pass 3 (i=3)', '5', 'Shift 13, 12, 11 right', '[5, 11, 12, 13, 6]'],
          ['Pass 4 (i=4)', '6', 'Shift 13, 12, 11 right', '[5, 6, 11, 12, 13]']
        ]
      },
      modelAnswerEn: [
        'Final Sorted Array: [5, 6, 11, 12, 13]'
      ],
      whyPoints: [
        'في Pass 2 الـ `13` أصلاً `>= 12` فمبيحصلش أي shift، وده سبب إن Best Case = `O(n)`.'
      ]
    },
    {
      id: 'EXP26-Q9',
      num: 'Q9',
      examOrder: 9,
      examKind: 'final',
      source: 'Expected 2026 (Lec 9)',
      origin: 'المحاضرة 9 — Selection Sort Trace',
      type: 'essay',
      subType: 'math',
      section: 'Part 4 — Sorting Algorithms (Lec 9)',
      lecTargets: ['9'],
      q: 'Trace **Selection Sort** pass-by-pass on `arr = [64, 25, 12, 22, 11]`, and state total comparisons and actual swaps performed.',
      promptAr: 'تتبع Selection Sort على المصفوفة [64, 25, 12, 22, 11] مع حساب عدد المقارنات والتبديلات.',
      modelAnswerTable: {
        headers: ['Pass (i)', 'Min Found (idx)', 'Swap Performed', 'Array After Pass'],
        rows: [
          ['Init', '—', '—', '[64, 25, 12, 22, 11]'],
          ['Pass 1 (i=0)', '11 (idx 4)', 'swap(64, 11)', '[11, 25, 12, 22, 64]'],
          ['Pass 2 (i=1)', '12 (idx 2)', 'swap(25, 12)', '[11, 12, 25, 22, 64]'],
          ['Pass 3 (i=2)', '22 (idx 3)', 'swap(25, 22)', '[11, 12, 22, 25, 64]'],
          ['Pass 4 (i=3)', '25 (idx 3)', 'No swap needed', '[11, 12, 22, 25, 64]']
        ]
      },
      modelAnswerEn: [
        'Total Comparisons = n(n-1)/2 = 5*4/2 = 10 | Actual Swaps = 3'
      ],
      whyPoints: [
        'عدد المقارنات في Selection Sort ثابت دايماً `n(n-1)/2 = 10` في كل الحالات، وعدد الـ swaps بحد أقصى `n - 1`.'
      ]
    },
    {
      id: 'EXP26-Q10',
      num: 'Q10',
      examOrder: 10,
      examKind: 'final',
      source: 'Expected 2026 (Lec 9)',
      origin: 'المحاضرة 9 — Sorting Algorithms Comparison',
      type: 'mcq',
      section: 'Part 4 — Sorting Algorithms (Lec 9)',
      lecTargets: ['9'],
      q: 'Which statement is TRUE comparing Bubble Sort (optimized with a `swapped` flag), Insertion Sort, and Selection Sort?',
      options: [
        'All three are stable and have O(n) best-case time complexity.',
        'Bubble Sort and Insertion Sort are stable with O(n) best case; Selection Sort is NOT stable and is always O(n²).',
        'Selection Sort is stable with O(n) best case; Bubble Sort is unstable.',
        'Insertion Sort uses O(n) extra space, while Bubble Sort is in-place.'
      ],
      correct: 1,
      whyPoints: [
        'Bubble (مع `swapped`) و Insertion الاتنين **Stable** و Best Case = `O(n)`. أما Selection Sort فهو **Unstable** ودايماً `O(n²)`. والتلاتة In-place (`O(1)` space).'
      ]
    },
    {
      id: 'EXP26-Q11',
      num: 'Q11',
      examOrder: 11,
      examKind: 'final',
      source: 'Expected 2026 (Lec 9)',
      origin: 'المحاضرة 9 — Insertion Sort C++ Code',
      type: 'essay',
      subType: 'coding',
      section: 'Part 4 — Sorting Algorithms (Lec 9)',
      lecTargets: ['9'],
      q: 'Write a clean, complete C++ function `void insertionSort(int arr[], int n)` that sorts an array in ascending order.',
      promptAr: 'اكتب دالة C++ كاملة لخوارزمية Insertion Sort للترتيب التصاعدي.',
      modelAnswerEn: [
        'void insertionSort(int arr[], int n) {',
        '    for (int i = 1; i < n; i++) {',
        '        int key = arr[i];',
        '        int j = i - 1;',
        '        while (j >= 0 && arr[j] > key) {',
        '            arr[j + 1] = arr[j];',
        '            j--;',
        '        }',
        '        arr[j + 1] = key;',
        '    }',
        '}'
      ],
      whyPoints: [
        'لازم تكتب `j >= 0` الأول قبل `arr[j] > key` عشان Short-circuiting متعملش Out-of-bounds read عند `arr[-1]`.'
      ]
    }
  ];

  function mergeIntoExam(examId, items) {
    const exam = root.DS_PAST_EXAMS && root.DS_PAST_EXAMS[examId];
    if (!exam || !Array.isArray(exam.questions)) return;
    items.forEach(item => {
      if (hasDuplicate(exam.questions, item)) return;
      const copy = Object.assign({}, item);
      delete copy.lecTargets;
      exam.questions.push(copy);
    });
    exam.questions.sort((a, b) => (a.examOrder ?? 99999) - (b.examOrder ?? 99999));
  }

  function mergeIntoChapters(items) {
    const chapters = root.DS_CHAPTER_QUIZZES;
    if (!chapters) return;
    items.forEach(item => {
      const targets = Array.isArray(item.lecTargets) ? item.lecTargets : [];
      targets.forEach(lecId => {
        const ch = chapters[String(lecId)];
        if (!ch || !Array.isArray(ch.questions)) return;
        if (hasDuplicate(ch.questions, item)) return;
        const copy = Object.assign({}, item, { num: ch.questions.length + 1 });
        delete copy.lecTargets;
        ch.questions.push(copy);
      });
    });
  }

  // Merge missing unique questions into existing exams & chapters
  mergeIntoExam('final-2023', EXTRA_FINAL_2023);
  mergeIntoExam('final-2022', EXTRA_FINAL_2022);
  mergeIntoChapters([
    ...MID_2026_AHLYA_QUESTIONS,
    ...EXTRA_FINAL_2023,
    ...EXTRA_FINAL_2022,
    ...EXPECTED_2026
  ]);

  // Register official Midterm 2026 (Zagazig National University - AI) & Expected 2026
  if (root.DS_PAST_EXAMS && Array.isArray(root.DS_EXAM_ORDER)) {
    root.DS_PAST_EXAMS['mid-2026-ahlya'] = {
      id: 'mid-2026-ahlya',
      kind: 'midterm',
      year: '2026',
      badgeCode: 'CS200 · MID NOV 2026 (AHLYA)',
      shortTab: 'ميدتيرم الأهلية 2026',
      shortTitle: 'ميدتيرم جامعة الزقازيق الأهلية — 5 نوفمبر 2026 (AI)',
      university: 'جامعة الزقازيق الأهلية — القطاع الهندسي (برنامج الذكاء الاصطناعي)',
      kicker: 'الفرقة الثانية (AI) · 5 نوفمبر 2026 · 15 درجة · 3 أسئلة كاملة',
      title: 'امتحان منتصف الفصل — جامعة الزقازيق الأهلية (5 نوفمبر 2026)',
      metaLabel: '3 أسئلة كاملة · Templates + Stack + fact(4) + deleteAtPosition',
      fullMarks: '15 درجة',
      duration: 'ساعة واحدة (60 دقيقة)',
      questions: MID_2026_AHLYA_QUESTIONS.map(item => {
        const copy = Object.assign({}, item);
        delete copy.lecTargets;
        return copy;
      })
    };

    root.DS_PAST_EXAMS['expected-2026'] = {
      id: 'expected-2026',
      kind: 'final',
      year: '2026',
      badgeCode: 'CS213 · EXPECTED 2026',
      shortTab: 'الأسئلة المتوقعة 2026',
      shortTitle: 'أسئلة فاينل متوقعة 2026 (Lec 3, 7, 8, 9)',
      university: 'تجميع مركّز للامتحان النهائي — هياكل البيانات',
      kicker: 'أسئلة عالية التكرار · Recursion · Graphs · Searching · Sorting',
      title: 'حزمة الأسئلة المتوقعة لامتحان الفاينل 2026',
      metaLabel: '11 سؤالاً · جداول تتبع + مقارنات + كود C++ + MCQ',
      fullMarks: 'تدريب شامل',
      duration: '45 دقيقة',
      questions: EXPECTED_2026.map(item => {
        const copy = Object.assign({}, item);
        delete copy.lecTargets;
        return copy;
      })
    };

    // Enforce clean chronological order: Midterms (newest->oldest) then Finals (newest->oldest)
    root.DS_EXAM_ORDER = [
      'mid-2026-ai',
      'mid-2026-gen',
      'mid-2026-ahlya',
      'mid-2025',
      'mid-2024',
      'final-2025',
      'final-2023',
      'final-2022',
      'expected-2026'
    ].filter(id => Boolean(root.DS_PAST_EXAMS[id]));
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);
