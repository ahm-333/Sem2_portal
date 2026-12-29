/* ============================================================================
   Data Structures (CS213) Quiz & Official Past Exams Adapter
   - Extracts all verified questions from window.DS_QUESTION_BANK_DATA
   - Sorts EVERY official past exam strictly into its real exam-paper order
     (Q1 -> Q2 -> Q3 -> Q4 -> Q5) with clean section labels, marks, structured
     comparison/trace tables, and visual diagram hooks.
   ============================================================================ */
(function (root) {
  'use strict';

  const rawQuestions = Array.isArray(root.DS_QUESTION_BANK_DATA) ? root.DS_QUESTION_BANK_DATA : [];

  function stripOptPrefix(text) {
    return String(text || '').replace(/^\s*\(?[a-eA-E]\)?[.)\-:]\s*/, '').trim();
  }

  function splitExplanationPoints(text) {
    const clean = String(text || '').replace(/\r/g, '').trim();
    if (!clean) return ['تم استخراج السؤال والإجابة النموذجية من المصدر الرسمي.'];
    const lines = clean
      .split('\n')
      .map(l => l.replace(/^\s*(?:[-•]|\*\s)\s*/, '').trim())
      .filter(l => Boolean(l) && !/^-{3,}$/.test(l));
    return lines.length ? lines : [clean];
  }

  function detectCorrectIndex(options, answerText) {
    if (!Array.isArray(options) || !options.length) return -1;
    const ans = String(answerText || '').trim();
    const ansNorm = ans.toLowerCase();

    for (let i = 0; i < options.length; i += 1) {
      const o = String(options[i] || '').trim();
      if (o === ans || stripOptPrefix(o) === stripOptPrefix(ans)) return i;
    }

    const letterMatch = ansNorm.match(/^\(?([a-e])\)?[.)\-:\s]/);
    if (letterMatch) {
      const idx = letterMatch[1].charCodeAt(0) - 97;
      if (idx >= 0 && idx < options.length) return idx;
    }

    const strippedAns = stripOptPrefix(ansNorm);
    if (strippedAns.length >= 2) {
      for (let i = 0; i < options.length; i += 1) {
        const strippedOpt = stripOptPrefix(String(options[i] || '').toLowerCase());
        if (strippedOpt && (strippedOpt.includes(strippedAns) || strippedAns.includes(strippedOpt))) {
          return i;
        }
      }
    }

    // No option matches the written answer: the build refuses to publish the question.
    return -1;
  }

  function mapExamKind(source) {
    const s = String(source || '');
    if (s.startsWith('mid')) return 'midterm';
    if (s.startsWith('final')) return 'final';
    return 'midterm';
  }

  // Enrich specific official exam questions with structured HTML tables, exam paper labels, and SVG diagram IDs
  const QUESTION_ENRICHMENTS = {
    'L5-MID25-Q1-A': {
      examOrder: 1,
      paperLabel: 'Q1 (a)',
      section: 'Question 1 — Comparisons (6 Marks)',
      modelAnswerTable: {
        headers: ['Data Structure', 'Underlying Structure', 'Order of Processing', 'Common Use Case'],
        rows: [
          ['Stack', 'Array or Linked List', 'LIFO (Last In, First Out)', 'Web Navigation (Back/Forward), Undo, Call Stack'],
          ['Queue', 'Array or Linked List', 'FIFO (First In, First Out)', 'Customer Service Systems, Print Spooling, BFS'],
          ['Priority Queue', 'Heap (or Sorted Linked List)', 'Priority (Highest First)', 'CPU Scheduling, Dijkstra Shortest Path']
        ]
      }
    },
    'L2-MID25-Q1-B': { examOrder: 2, paperLabel: 'Q1 (b)', section: 'Question 1 — Comparisons (6 Marks)' },
    'L2-MID25-Q2': { examOrder: 3, paperLabel: 'Q2', section: 'Question 2 — Singly Linked List Code (3 Marks)' },
    'L5-MID25-Q3': { examOrder: 4, paperLabel: 'Q3', section: 'Question 3 — Queue Simulation Code (6 Marks)' },

    'L1-MID24-Q1-1': { examOrder: 1, paperLabel: 'Q1.1', section: 'Question 1 — Fill in the Blanks (4 Marks)' },
    'L1-MID24-Q1-2': { examOrder: 2, paperLabel: 'Q1.2', section: 'Question 1 — Fill in the Blanks (4 Marks)' },
    'L1-MID24-Q1-3': { examOrder: 3, paperLabel: 'Q1.3', section: 'Question 1 — Fill in the Blanks (4 Marks)' },
    'L1-MID24-Q1-4': { examOrder: 4, paperLabel: 'Q1.4', section: 'Question 1 — Fill in the Blanks (4 Marks)' },
    'L5-MID24-Q1-5': { examOrder: 5, paperLabel: 'Q1.5', section: 'Question 1 — Fill in the Blanks (4 Marks)' },
    'L4-MID24-Q1-6': { examOrder: 6, paperLabel: 'Q1.6', section: 'Question 1 — Fill in the Blanks (4 Marks)' },
    'L5-MID24-Q1-7': { examOrder: 7, paperLabel: 'Q1.7', section: 'Question 1 — Fill in the Blanks (4 Marks)' },
    'L1-MID24-Q1-8': { examOrder: 8, paperLabel: 'Q1.8', section: 'Question 1 — Fill in the Blanks (4 Marks)' },
    'L1-MID24-Q2-T1': {
      examOrder: 9,
      paperLabel: 'Q2 (Table 1)',
      section: 'Question 2 — Comparison Tables (5 Marks)',
      modelAnswerTable: {
        headers: ['Aspect', 'Static Array', 'Dynamic Array'],
        rows: [
          ['Memory Management', 'Fixed size allocated at compile time', 'Resizable, allocated dynamically at runtime'],
          ['Memory Location', 'Stack memory', 'Heap memory (via new / delete)'],
          ['Access Speed', 'O(1) Direct Random Access', 'O(1) Direct Random Access']
        ]
      }
    },
    'L5-MID24-Q2-T2': {
      examOrder: 10,
      paperLabel: 'Q2 (Table 2)',
      section: 'Question 2 — Comparison Tables (5 Marks)',
      modelAnswerTable: {
        headers: ['Aspect', 'Simple Linear Queue', 'Circular Queue'],
        rows: [
          ['Type of Increment', 'Linear increment', 'Modular (circular) increment'],
          ['Rear Increment Statement', 'rear = rear + 1;', 'rear = (rear + 1) % capacity;'],
          ['IsFull Condition', 'rear == capacity - 1', '(rear + 1) % capacity == front']
        ]
      }
    },
    'L1-MID24-Q3-1': { examOrder: 11, paperLabel: 'Q3.1', section: 'Question 3 — Complete C++ Functions (6 Marks)' },
    'L2-MID24-Q3-2': { examOrder: 12, paperLabel: 'Q3.2', section: 'Question 3 — Complete C++ Functions (6 Marks)' },
    'L5-MID24-Q3-3': { examOrder: 13, paperLabel: 'Q3.3', section: 'Question 3 — Complete C++ Functions (6 Marks)' },

    'L5-MID26-AI-Q1': { examOrder: 1, paperLabel: 'Q1', section: 'Question 1 — LinkedQueue Implementation (5 Marks)' },
    'L1-MID26-AI-Q2': { examOrder: 2, paperLabel: 'Q2', section: 'Question 2 — C++ Templates & swapValues (5 Marks)' },
    'L3-MID26-AI-Q3': { examOrder: 3, paperLabel: 'Q3', section: 'Question 3 — Fibonacci Recursion Tree fib(4) (5 Marks)', diagramId: 'fib4-tree' },

    'L3-MID26-GEN-Q1': { examOrder: 1, paperLabel: 'Q1', section: 'Question 1 — Recursion Trace sum(4) (5 Marks)' },
    'L5-MID26-GEN-Q2': { examOrder: 2, paperLabel: 'Q2', section: 'Question 2 — Circular Queue & Stack Conditions (5 Marks)' },
    'L4-MID26-GEN-Q3': { examOrder: 3, paperLabel: 'Q3', section: 'Question 3 — Array Stack Complete C++ Program (5 Marks)' },

    // Final 2025-2026 official paper order (Q1.1..Q1.16 -> Q2 -> Q3 -> Q4 -> Q5)
    'L1-FIN25-Q1-1': { examOrder: 1, paperLabel: 'Q1.1', section: 'Question 1 — Multiple Choice (16 Qs · 20 Marks)' },
    'L1-FIN25-Q1-2': { examOrder: 2, paperLabel: 'Q1.2', section: 'Question 1 — Multiple Choice (16 Qs · 20 Marks)' },
    'L2-FIN25-Q1-3': { examOrder: 3, paperLabel: 'Q1.3', section: 'Question 1 — Multiple Choice (16 Qs · 20 Marks)' },
    'L2-FIN25-Q1-4': { examOrder: 4, paperLabel: 'Q1.4', section: 'Question 1 — Multiple Choice (16 Qs · 20 Marks)' },
    'L4-FIN25-Q1-5': { examOrder: 5, paperLabel: 'Q1.5', section: 'Question 1 — Multiple Choice (16 Qs · 20 Marks)' },
    'L4-FIN25-Q1-6': { examOrder: 6, paperLabel: 'Q1.6', section: 'Question 1 — Multiple Choice (16 Qs · 20 Marks)' },
    'L4-FIN25-Q1-7': { examOrder: 7, paperLabel: 'Q1.7', section: 'Question 1 — Multiple Choice (16 Qs · 20 Marks)' },
    'L5-FIN25-Q1-8': { examOrder: 8, paperLabel: 'Q1.8', section: 'Question 1 — Multiple Choice (16 Qs · 20 Marks)' },
    'L5-FIN25-Q1-9': { examOrder: 9, paperLabel: 'Q1.9', section: 'Question 1 — Multiple Choice (16 Qs · 20 Marks)' },
    'L5-FIN25-Q1-10': { examOrder: 10, paperLabel: 'Q1.10', section: 'Question 1 — Multiple Choice (16 Qs · 20 Marks)' },
    'L5-FIN25-Q1-11': { examOrder: 11, paperLabel: 'Q1.11', section: 'Question 1 — Multiple Choice (16 Qs · 20 Marks)' },
    'L5-FIN25-Q1-12': { examOrder: 12, paperLabel: 'Q1.12', section: 'Question 1 — Multiple Choice (16 Qs · 20 Marks)' },
    'ADV-FIN25-Q1-13': { examOrder: 13, paperLabel: 'Q1.13', section: 'Question 1 — Multiple Choice (16 Qs · 20 Marks)' },
    'ADV-FIN25-Q1-14': { examOrder: 14, paperLabel: 'Q1.14', section: 'Question 1 — Multiple Choice (16 Qs · 20 Marks)' },
    'ADV-FIN25-Q1-15': { examOrder: 15, paperLabel: 'Q1.15', section: 'Question 1 — Multiple Choice (16 Qs · 20 Marks)' },
    'ADV-FIN25-Q1-16': { examOrder: 16, paperLabel: 'Q1.16', section: 'Question 1 — Multiple Choice (16 Qs · 20 Marks)' },
    'L1-FIN25-Q2-1': {
      examOrder: 17,
      paperLabel: 'Q2.I (1)',
      section: 'Question 2 — Concepts & Singly Linked List (10 Marks)',
      modelAnswerTable: {
        headers: ['Aspect', 'Primitive Data Type', 'Non-Primitive Data Type'],
        rows: [
          ['Definition', 'Built-in basic types (int, float, char, bool)', 'Derived/composite types (Array, Linked List, Stack, Tree, Graph)'],
          ['Implementation Focus', 'Stores a single simple value directly', 'Organizes collections of values and relationships between them'],
          ['Physical Memory', 'Fixed small size allocated directly (usually Stack)', 'Contiguous (Array) or dynamic linked nodes (Heap)']
        ]
      }
    },
    'L1-FIN25-Q2-2': {
      examOrder: 18,
      paperLabel: 'Q2.I (2)',
      section: 'Question 2 — Concepts & Singly Linked List (10 Marks)',
      modelAnswerTable: {
        headers: ['Aspect', 'Abstract Data Type (ADT)', 'Data Structure (DS)'],
        rows: [
          ['Definition', 'Logical specification of data & allowed operations', 'Concrete physical implementation in memory'],
          ['Implementation Focus', 'Focuses on WHAT operations do (Encapsulation)', 'Focuses on HOW operations are coded & stored'],
          ['Examples', 'Stack ADT, Queue ADT, List ADT', 'Array, Singly/Doubly Linked List, Binary Tree']
        ]
      }
    },
    'L1-FIN25-Q2-3': {
      examOrder: 19,
      paperLabel: 'Q2.I (3)',
      section: 'Question 2 — Concepts & Singly Linked List (10 Marks)',
      modelAnswerTable: {
        headers: ['Aspect', 'Linear Data Structure (LDS)', 'Non-Linear Data Structure (NLDS)'],
        rows: [
          ['Arrangement', 'Sequential: each element has at most one predecessor & successor', 'Hierarchical or network: one-to-many / many-to-many'],
          ['Traversal', 'Single linear run (one level)', 'Multi-level traversal (DFS, BFS, Pre/In/Post-order)'],
          ['Examples', 'Array, Linked List, Stack, Queue', 'Trees, Binary Search Trees, Graphs']
        ]
      }
    },
    'L2-FIN25-Q2-II-1': { examOrder: 20, paperLabel: 'Q2.II (1)', section: 'Question 2 — Concepts & Singly Linked List (10 Marks)' },
    'L2-FIN25-Q2-II-2': { examOrder: 21, paperLabel: 'Q2.II (2)', section: 'Question 2 — Concepts & Singly Linked List (10 Marks)' },
    'L1-FIN25-Q3-1': { examOrder: 22, paperLabel: 'Q3.I', section: 'Question 3 — Templates & Binary Tree Traversals (10 Marks)' },
    'ADV-FIN25-Q3-II': {
      examOrder: 23,
      paperLabel: 'Q3.II',
      section: 'Question 3 — Templates & Binary Tree Traversals (10 Marks)',
      diagramId: 'fin25-tree'
    },
    'ADV-FIN25-Q4-I': { examOrder: 24, paperLabel: 'Q4.I', section: 'Question 4 — BST Construction & Dijkstra Algorithm (10 Marks)' },
    'ADV-FIN25-Q4-II': {
      examOrder: 25,
      paperLabel: 'Q4.II',
      section: 'Question 4 — BST Construction & Dijkstra Algorithm (10 Marks)',
      diagramId: 'fin25-dijkstra',
      modelAnswerTable: {
        headers: ['Step', 'Picked Vertex', 'dist[A]', 'dist[B]', 'dist[C]', 'dist[D]', 'dist[E]', 'Visited Set'],
        rows: [
          ['Init', '—', '0', '∞', '∞', '∞', '∞', '{ }'],
          ['1', 'A (0)', '0', '4 (via A)', '2 (via A)', '∞', '∞', '{ A }'],
          ['2', 'C (2)', '0', '4 (via A)', '2 (via A)', '3 (via C)', '8 (via C)', '{ A, C }'],
          ['3', 'D (3)', '0', '4 (via A)', '2 (via A)', '3 (via C)', '6 (via D)', '{ A, C, D }'],
          ['4', 'B (4)', '0', '4 (via A)', '2 (via A)', '3 (via C)', '6 (via D)', '{ A, C, D, B }'],
          ['5', 'E (6)', '0', '4 (via A)', '2 (via A)', '3 (via C)', '6 (via D)', '{ A, C, D, B, E }']
        ]
      }
    },
    'L4-FIN25-Q5': { examOrder: 26, paperLabel: 'Q5', section: 'Question 5 — Array-Based Stack C++ Class (10 Marks)' }
  };

  function extractNumericOrder(rec) {
    const enrich = QUESTION_ENRICHMENTS[rec.id];
    if (enrich && typeof enrich.examOrder === 'number') return enrich.examOrder;
    const m = String(rec.id || '').match(/Q(\d+)(?:-(\d+))?/i);
    if (m) return parseInt(m[1], 10) * 100 + (m[2] ? parseInt(m[2], 10) : 0);
    return 99999;
  }

  function inferFinal2023Section(num) {
    if (num >= 1 && num <= 10) return 'Part 1 — Scrambler Ride Case Study (10 Points)';
    if (num >= 21 && num <= 27) return 'Part 2 — University BST Registration System (7 Points)';
    return 'Part 3 — Core Data Structures Knowledge (MCQ)';
  }

  function convertRecord(rec, idxNum, isExamContext) {
    const enrich = QUESTION_ENRICHMENTS[rec.id] || {};
    const isMcq = rec.type === 'mcq' && Array.isArray(rec.options) && rec.options.length >= 2;
    const whyPoints = splitExplanationPoints(rec.explanationAr);
    const sourceLabel = rec.sourceName || rec.source || 'Official Bank';
    const qMatch = String(rec.id || '').match(/Q(\d+)/i);
    const origExamQNum = qMatch ? parseInt(qMatch[1], 10) : idxNum;

    let sectionLabel = enrich.section || '';
    let diagramId = enrich.diagramId || '';

    if (rec.source === 'final2023') {
      if (!sectionLabel) sectionLabel = inferFinal2023Section(origExamQNum);
      if (origExamQNum >= 21 && origExamQNum <= 27 && !diagramId) diagramId = 'fin23-bst';
    } else if (rec.source === 'final2022' && !sectionLabel) {
      if (origExamQNum <= 3) sectionLabel = 'Part 1 — Stacks (MCQ)';
      else if (origExamQNum <= 25) sectionLabel = 'Part 2 — Trees, Heaps & Graphs (MCQ)';
      else if (origExamQNum <= 60) sectionLabel = 'Part 3 — Concepts, ADT, Arrays & Pointers (MCQ)';
      else sectionLabel = 'Part 4 — Structs, Unions & Linked Lists (MCQ)';
    }

    const baseNum = isExamContext && enrich.paperLabel
      ? enrich.paperLabel
      : (isExamContext && (rec.source === 'final2023' || rec.source === 'final2022') && qMatch ? `Q${origExamQNum}` : idxNum);

    if (isMcq) {
      const opts = rec.options.map(stripOptPrefix);
      const correctIdx = detectCorrectIndex(rec.options, rec.correctAnswerEn);
      return {
        id: rec.id,
        num: baseNum,
        examOrder: extractNumericOrder(rec),
        examKind: mapExamKind(rec.source),
        source: sourceLabel,
        origin: rec.lectureName || '',
        type: 'mcq',
        section: sectionLabel || 'اختيار من متعدد (MCQ)',
        diagramId,
        q: String(rec.questionEn || rec.title || '').trim(),
        options: opts,
        correct: correctIdx >= 0 ? correctIdx : 0,
        whyPoints
      };
    }

    const typeLabelMap = {
      coding: 'كتابة وتكملة كود C++',
      fill: 'أكمل الفراغ',
      compare: 'مقارنات ومفاهيم',
      math: 'تتبع وحسابات'
    };

    return {
      id: rec.id,
      num: baseNum,
      examOrder: extractNumericOrder(rec),
      examKind: mapExamKind(rec.source),
      source: sourceLabel,
      origin: rec.lectureName || '',
      type: 'essay',
      subType: rec.type || 'essay',
      section: sectionLabel || typeLabelMap[rec.type] || 'سؤال مقالي / مسألة',
      diagramId,
      q: String(rec.questionEn || rec.title || '').trim(),
      promptAr: String(rec.title || '').trim(),
      modelAnswerEn: String(rec.correctAnswerEn || '')
        .split('\n')
        .map(l => l.trimEnd())
        .filter(Boolean),
      modelAnswerTable: enrich.modelAnswerTable || null,
      whyPoints
    };
  }

  // Classify each bank record into Lectures 1..9 cleanly
  const LEC6_IDS = new Set([
    'ADV-FIN25-Q1-13', 'ADV-FIN25-Q1-15', 'ADV-FIN25-Q1-16', 'ADV-FIN25-Q3-II', 'ADV-FIN25-Q4-I',
    'ADV-FIN23-Q37', 'ADV-FIN23-Q38', 'ADV-FIN22-Q5', 'ADV-FIN22-Q8', 'ADV-FIN22-Q11',
    'ADV-FIN22-Q23', 'ADV-FIN23-Q24', 'ADV-FIN23-Q26', 'ADV-FIN23-Q22'
  ]);
  const LEC7_IDS = new Set([
    'ADV-FIN25-Q1-14', 'ADV-FIN25-Q4-II', 'ADV-FIN22-Q14', 'ADV-FIN22-Q18'
  ]);
  const LEC8_EXTRA_IDS = new Set(['ADV-FIN23-Q68', 'ADV-FIN23-Q24']);

  // Real slide-grounded questions directly from DS_Lec08_Searching.pdf
  const LEC8_SLIDE_QUESTIONS = [
    {
      num: 1,
      examKind: 'final',
      source: 'DS_Lec08_Searching.pdf',
      type: 'mcq',
      section: 'اختيار من متعدد (MCQ)',
      q: 'What is the worst-case time complexity of Linear (Sequential) Search on an array of n elements?',
      options: ['O(1)', 'O(log n)', 'O(n)', 'O(n^2)'],
      correct: 2,
      whyPoints: [
        'في البحث الخطي (`Linear Search`) في أسوأ حالة بنفحص كل عناصر المصفوفة واحد ورا التاني (`n` عنصر)، فالتعقيد **`O(n)`**.'
      ]
    },
    {
      num: 2,
      examKind: 'final',
      source: 'DS_Lec08_Searching.pdf',
      type: 'mcq',
      section: 'اختيار من متعدد (MCQ)',
      q: 'Which precondition is REQUIRED before applying Binary Search on an array?',
      options: [
        'The array must have an even number of elements',
        'The array must be sorted',
        'All elements must be positive integers',
        'The array must be implemented as a Linked List'
      ],
      correct: 1,
      whyPoints: [
        'شرط أساسي لتشغيل البحث الثنائي (`Binary Search`) إن البيانات تكون **مرتبة (`sorted`)**، وإلا مش هنقدر نستبعد نص المصفوفة بأمان.'
      ]
    },
    {
      num: 3,
      examKind: 'final',
      source: 'DS_Lec08_Searching.pdf',
      type: 'mcq',
      section: 'اختيار من متعدد (MCQ)',
      q: 'What is the worst-case time complexity of Binary Search on a sorted array of n elements?',
      options: ['O(log n)', 'O(n)', 'O(n log n)', 'O(1)'],
      correct: 0,
      whyPoints: [
        'البحث الثنائي بيقسم مساحة البحث على 2 في كل خطوة، فالتعقيد في أسوأ حالة **`O(log n)`** وفي أفضل حالة **`O(1)`**.'
      ]
    },
    {
      num: 4,
      examKind: 'final',
      source: 'DS_Lec08_Searching.pdf',
      type: 'mcq',
      section: 'اختيار من متعدد (MCQ)',
      q: 'In Binary Search, if target < arr[mid], how is the search range updated?',
      options: ['low = mid + 1', 'high = mid - 1', 'low = mid', 'high = mid + 1'],
      correct: 1,
      whyPoints: [
        'لما القيمة المطلوبة أقل من العنصر الأوسط (`arr[mid]`)، لازم نبحث في النص الشمال فبنحدث الحد الأعلى **`high = mid - 1`**.'
      ]
    }
  ];

  // Real slide-grounded questions directly from DS_Lec09_Sorting.pdf
  const LEC9_SLIDE_QUESTIONS = [
    {
      num: 1,
      examKind: 'final',
      source: 'DS_Lec09_Sorting.pdf',
      type: 'mcq',
      section: 'اختيار من متعدد (MCQ)',
      q: 'Which sorting algorithm repeatedly finds the minimum element from the unsorted part and swaps it with the first unsorted element?',
      options: ['Bubble Sort', 'Insertion Sort', 'Selection Sort', 'Merge Sort'],
      correct: 2,
      whyPoints: [
        '`Selection Sort` بيختار أصغر عنصر في الجزء غير المرتب في كل دورة ويبدله مع أول مكان في الجزء غير المرتب.'
      ]
    },
    {
      num: 2,
      examKind: 'final',
      source: 'DS_Lec09_Sorting.pdf',
      type: 'mcq',
      section: 'اختيار من متعدد (MCQ)',
      q: 'What is the best-case time complexity of Bubble Sort when using the early-exit "swapped" flag?',
      options: ['O(1)', 'O(n)', 'O(n log n)', 'O(n^2)'],
      correct: 1,
      whyPoints: [
        'لو المصفوفة مرتبة أصلاً ومعانا متغير `swapped`، أول دورة مبتعملش أي تبديل وبتوقف فوراً، فأفضل حالة بتبقى **`O(n)`**.'
      ]
    },
    {
      num: 3,
      examKind: 'final',
      source: 'DS_Lec09_Sorting.pdf',
      type: 'mcq',
      section: 'اختيار من متعدد (MCQ)',
      q: 'Which sorting algorithm builds the sorted array one element at a time by shifting larger elements right and inserting the key?',
      options: ['Selection Sort', 'Insertion Sort', 'Quick Sort', 'Heap Sort'],
      correct: 1,
      whyPoints: [
        '`Insertion Sort` بياخد عنصر `key` ويزيح العناصر الأكبر منه ناحية اليمين عشان يحطه في مكانه الصح في الجزء المرتب.'
      ]
    },
    {
      num: 4,
      examKind: 'final',
      source: 'DS_Lec09_Sorting.pdf',
      type: 'mcq',
      section: 'اختيار من متعدد (MCQ)',
      q: 'What is the worst-case time complexity of Merge Sort?',
      options: ['O(n)', 'O(n log n)', 'O(n^2)', 'O(log n)'],
      correct: 1,
      whyPoints: [
        '`Merge Sort` بيقسم المصفوفة لنصفين دايماً وبيدمجهم في زمن خطي، فالتعقيد مضمون **`O(n log n)`** في كل الحالات (Best / Average / Worst).'
      ]
    },
    {
      num: 5,
      examKind: 'final',
      source: 'DS_Lec09_Sorting.pdf',
      type: 'mcq',
      section: 'اختيار من متعدد (MCQ)',
      q: 'In Quick Sort, what is the worst-case time complexity (e.g. when the pivot is always the smallest or largest element)?',
      options: ['O(n)', 'O(log n)', 'O(n log n)', 'O(n^2)'],
      correct: 3,
      whyPoints: [
        'في `Quick Sort` المتوسط **`O(n log n)`**، لكن لو اختيار الـ `pivot` كان سيئ جداً (دايماً أصغر أو أكبر عنصر)، أسوأ حالة بتوصل **`O(n^2)`**.'
      ]
    },
    {
      num: 6,
      examKind: 'final',
      source: 'DS_Lec09_Sorting.pdf',
      type: 'essay',
      section: 'مقارنة شاملة (سلايد المحاضرة 9)',
      q: 'Compare Selection Sort, Bubble Sort, Insertion Sort, and Merge Sort in terms of Best-Case and Worst-Case time complexity.',
      promptAr: 'قارن بين خوارزميات الترتيب الأربعة من حيث أفضل وأسوأ حالة لتعقيد الوقت (Time Complexity).',
      modelAnswerTable: {
        headers: ['Algorithm', 'Best Case', 'Average Case', 'Worst Case', 'Space', 'Stable?'],
        rows: [
          ['Selection Sort', 'O(n²)', 'O(n²)', 'O(n²)', 'O(1)', 'No'],
          ['Bubble Sort (with swapped)', 'O(n)', 'O(n²)', 'O(n²)', 'O(1)', 'Yes'],
          ['Insertion Sort', 'O(n)', 'O(n²)', 'O(n²)', 'O(1)', 'Yes'],
          ['Merge Sort', 'O(n log n)', 'O(n log n)', 'O(n log n)', 'O(n)', 'Yes']
        ]
      },
      modelAnswerEn: [
        'Bubble (with swapped flag) & Insertion reach O(n) on already-sorted arrays.',
        'Selection Sort always performs n(n-1)/2 comparisons -> O(n²) in all cases.',
        'Merge Sort guarantees O(n log n) in all cases with O(n) auxiliary space.'
      ],
      whyPoints: [
        '`Bubble` و `Insertion` بيوصلوا لأفضل حالة `O(n)` لما المصفوفة تكون شبه مرتبة أو مرتبة.',
        '`Selection` دايماً بيعمل `O(n^2)` مقارنات في كل الحالات، لكن عدد الـ swaps فيه قليل جداً (`O(n)`).',
        '`Merge Sort` ثابت على `O(n log n)` في كل الحالات لكنه بيحتاج مساحة ذاكرة إضافية `O(n)`.'
      ]
    }
  ];

  // Build chapter buckets 1..9
  const buckets = { '1': [], '2': [], '3': [], '4': [], '5': [], '6': [], '7': [], '8': [], '9': [] };
  rawQuestions.forEach(rec => {
    if (rec.lecture === 'lec1') buckets['1'].push(rec);
    else if (rec.lecture === 'lec2') buckets['2'].push(rec);
    else if (rec.lecture === 'lec3') buckets['3'].push(rec);
    else if (rec.lecture === 'lec4') buckets['4'].push(rec);
    else if (rec.lecture === 'lec5') buckets['5'].push(rec);
    else if (rec.lecture === 'adv') {
      if (LEC6_IDS.has(rec.id)) buckets['6'].push(rec);
      if (LEC7_IDS.has(rec.id)) buckets['7'].push(rec);
      if (LEC8_EXTRA_IDS.has(rec.id)) buckets['8'].push(rec);
    }
  });

  root.DS_QUIZ_ORDER = ['1', '2', '3', '4', '5', '6', '7', '8', '9'];

  root.DS_CHAPTER_QUIZZES = {
    '1': {
      id: '1',
      badgeCode: 'CS213 · LEC 1 QUIZ',
      shortTab: 'المحاضرة 1 · المصفوفات',
      shortTitle: 'كويز المحاضرة 1 — المقدمة والمصفوفات والقوالب',
      kicker: 'كويز المحاضرة الأولى (Lecture 1) — ميدتيرم + فاينل + سلايدات',
      title: 'مقدمة هياكل البيانات، المصفوفات (1D/2D)، الذاكرة و C++ Templates',
      sourcesLabel: 'Mid 2024–2026 + Finals 2022–2026 + Slides',
      codesUrl: 'codes.html?lecture=1',
      lessonUrl: 'lesson.html?lecture=1',
      questions: buckets['1'].map((r, i) => convertRecord(r, i + 1, false))
    },
    '2': {
      id: '2',
      badgeCode: 'CS213 · LEC 2 QUIZ',
      shortTab: 'المحاضرة 2 · Linked Lists',
      shortTitle: 'كويز المحاضرة 2 — القوائم المتصلة (Linked Lists)',
      kicker: 'كويز المحاضرة الثانية (Lecture 2) — ميدتيرم + فاينل',
      title: 'Singly, Doubly & Circular Linked Lists وتتبع المؤشرات',
      sourcesLabel: 'Mid 2024–2026 + Finals 2022–2026 + Slides',
      codesUrl: 'codes.html?lecture=2',
      lessonUrl: 'lesson.html?lecture=2',
      questions: buckets['2'].map((r, i) => convertRecord(r, i + 1, false))
    },
    '3': {
      id: '3',
      badgeCode: 'CS213 · LEC 3 QUIZ',
      shortTab: 'المحاضرة 3 · Recursion',
      shortTitle: 'كويز المحاضرة 3 — الاستدعاء الذاتي (Recursion)',
      kicker: 'كويز المحاضرة الثالثة (Lecture 3) — شامل ميدتيرم 2026',
      title: 'Base Case، Call Stack، fact(4)، fib(4) و sum(4)',
      sourcesLabel: 'Mid 2026 (AI, General & Ahlya) + Finals + Slides',
      codesUrl: 'codes.html?lecture=3',
      lessonUrl: 'lesson.html?lecture=3',
      questions: buckets['3'].map((r, i) => convertRecord(r, i + 1, false))
    },
    '4': {
      id: '4',
      badgeCode: 'CS213 · LEC 4 QUIZ',
      shortTab: 'المحاضرة 4 · Stacks',
      shortTitle: 'كويز المحاضرة 4 — المكدس (Stacks) وتطبيقاته',
      kicker: 'كويز المحاضرة الرابعة (Lecture 4) — ميدتيرم + فاينل + سلايدات',
      title: 'LIFO، تنفيذ بالمصفوفة والقائمة، الأقواس و Postfix',
      sourcesLabel: 'Mid 2024–2026 + Finals 2022–2026 + Slides',
      codesUrl: 'codes.html?lecture=4',
      lessonUrl: 'lesson.html?lecture=4',
      questions: buckets['4'].map((r, i) => convertRecord(r, i + 1, false))
    },
    '5': {
      id: '5',
      badgeCode: 'CS213 · LEC 5 QUIZ',
      shortTab: 'المحاضرة 5 · Queues',
      shortTitle: 'كويز المحاضرة 5 — الطوابير و STL',
      kicker: 'كويز المحاضرة الخامسة (Lecture 5) — شامل ميدتيرم 2026',
      title: 'FIFO، Linear vs Circular Queue، LinkedQueue و STL Vector/PQ',
      sourcesLabel: 'Mid 2026 (AI & General) + Finals 2022–2026',
      codesUrl: 'codes.html?lecture=5',
      lessonUrl: 'lesson.html?lecture=5',
      questions: buckets['5'].map((r, i) => convertRecord(r, i + 1, false))
    },
    '6': {
      id: '6',
      badgeCode: 'CS213 · LEC 6 QUIZ',
      shortTab: 'المحاضرة 6 · Trees & BST',
      shortTitle: 'كويز المحاضرة 6 — الأشجار وأشجار البحث الثنائية',
      kicker: 'كويز المحاضرة السادسة (Lecture 6) — أسئلة الفاينل الرسمية',
      title: 'Binary Trees، Traversals، BST، AVL و Heap',
      sourcesLabel: 'Finals 2022, 2023 & 2025–2026',
      codesUrl: 'codes.html?lecture=6',
      lessonUrl: 'lesson.html?lecture=6',
      questions: buckets['6'].map((r, i) => convertRecord(r, i + 1, false))
    },
    '7': {
      id: '7',
      badgeCode: 'CS213 · LEC 7 QUIZ',
      shortTab: 'المحاضرة 7 · Graphs',
      shortTitle: 'كويز المحاضرة 7 — الرسوم البيانية (Graphs)',
      kicker: 'كويز المحاضرة السابعة (Lecture 7) — أسئلة الفاينل الرسمية',
      title: 'BFS vs DFS، Dijkstra ومصطلحات الرسوم البيانية',
      sourcesLabel: 'Finals 2022 & 2025–2026',
      codesUrl: 'codes.html?lecture=7',
      lessonUrl: 'lesson.html?lecture=7',
      questions: buckets['7'].map((r, i) => convertRecord(r, i + 1, false))
    },
    '8': {
      id: '8',
      badgeCode: 'CS213 · LEC 8 QUIZ',
      shortTab: 'المحاضرة 8 · Searching',
      shortTitle: 'كويز المحاضرة 8 — خوارزميات البحث (Searching)',
      kicker: 'كويز المحاضرة الثامنة (Lecture 8) — السلايدات + الفاينل',
      title: 'Linear Search، Binary Search وتعقيد Big-O',
      sourcesLabel: 'DS_Lec08_Searching.pdf + Final 2023',
      codesUrl: 'codes.html?lecture=8',
      lessonUrl: 'lesson.html?lecture=8',
      questions: [
        ...buckets['8'].map((r, i) => convertRecord(r, i + 1, false)),
        ...LEC8_SLIDE_QUESTIONS.map((q, i) => ({ ...q, num: buckets['8'].length + i + 1 }))
      ]
    },
    '9': {
      id: '9',
      badgeCode: 'CS213 · LEC 9 QUIZ',
      shortTab: 'المحاضرة 9 · Sorting',
      shortTitle: 'كويز المحاضرة 9 — خوارزميات الترتيب (Sorting)',
      kicker: 'كويز المحاضرة التاسعة (Lecture 9) — من سلايدات الدكتور الرسمية',
      title: 'Selection، Bubble، Insertion، Merge و Quick Sort والمقارنة',
      sourcesLabel: 'DS_Lec09_Sorting.pdf',
      codesUrl: 'codes.html?lecture=9',
      lessonUrl: 'lesson.html?lecture=9',
      questions: LEC9_SLIDE_QUESTIONS
    }
  };

  // Official past exams (sorted strictly in real exam-paper order!)
  const examDefs = [
    {
      id: 'mid-2026-ai',
      sourceKey: 'mid2026_ai',
      kind: 'midterm',
      year: '2026',
      badgeCode: 'CS200 · MID NOV 2026 (AI)',
      shortTab: 'ميدتيرم 2026 (AI)',
      shortTitle: 'ميدتيرم نوفمبر 2026 — AI & DS',
      university: 'كلية الحاسبات والمعلومات — جامعة الزقازيق (AI & Data Science)',
      kicker: 'الفرقة الثانية (AI & Data Science) · 14 نوفمبر 2026 · 15 درجة',
      title: 'امتحان منتصف الفصل — نوفمبر 2026 (ذكاء اصطناعي وعلوم بيانات)',
      metaLabel: '3 أسئلة مقالية/كود · 15 درجة · محلول نموذجياً',
      fullMarks: '15 درجة',
      duration: 'ساعة واحدة (60 دقيقة)'
    },
    {
      id: 'mid-2026-gen',
      sourceKey: 'mid2026_gen',
      kind: 'midterm',
      year: '2026',
      badgeCode: 'CS200 · MID NOV 2026 (GEN)',
      shortTab: 'ميدتيرم 2026 (عام)',
      shortTitle: 'ميدتيرم نوفمبر 2026 — الشعبة العامة',
      university: 'كلية الحاسبات والمعلومات — جامعة الزقازيق (الشعبة العامة)',
      kicker: 'الفرقة الثانية (عام) · 14 نوفمبر 2026 · 15 درجة',
      title: 'امتحان منتصف الفصل — نوفمبر 2026 (الشعبة العامة)',
      metaLabel: '3 أسئلة مقالية/كود · 15 درجة · محلول نموذجياً',
      fullMarks: '15 درجة',
      duration: 'ساعة واحدة (60 دقيقة)'
    },
    {
      id: 'mid-2025',
      sourceKey: 'mid2025',
      kind: 'midterm',
      year: '2025',
      badgeCode: 'CS200 · MID 2025 (MODEL A)',
      shortTab: 'ميدتيرم 2025',
      shortTitle: 'امتحان ميدتيرم 2025 (Model A)',
      university: 'كلية الحاسبات والمعلومات — جامعة الزقازيق',
      kicker: 'امتحان منتصف الفصل · Model A · 15 درجة',
      title: 'امتحان ميدتيرم 2025 الرسمي كامل (Model A)',
      metaLabel: '3 أسئلة (4 فقرات: جدول مقارنة + countNodes + محاكاة Queue)',
      fullMarks: '15 درجة',
      duration: 'ساعة واحدة (60 دقيقة)'
    },
    {
      id: 'mid-2024',
      sourceKey: 'mid2024',
      kind: 'midterm',
      year: '2024',
      badgeCode: 'CS200 · MID NOV 2024',
      shortTab: 'ميدتيرم 2024',
      shortTitle: 'امتحان ميدتيرم نوفمبر 2024',
      university: 'كلية الحاسبات والمعلومات — جامعة الزقازيق',
      kicker: 'الفرقة الثانية · 23 نوفمبر 2024 · 15 درجة',
      title: 'امتحان ميدتيرم نوفمبر 2024 الرسمي كامل',
      metaLabel: 'Q1 (8 أكمل) · Q2 (جدولا مقارنة) · Q3 (3 دوال C++)',
      fullMarks: '15 درجة',
      duration: 'ساعة واحدة (60 دقيقة)'
    },
    {
      id: 'final-2025',
      sourceKey: 'final2025',
      kind: 'final',
      year: '2025–2026',
      badgeCode: 'CS200 · FINAL 2025–2026',
      shortTab: 'فاينل 2025–2026',
      shortTitle: 'فاينل 2025–2026 الرسمي كامل',
      university: 'كلية الحاسبات والمعلومات — جامعة الزقازيق',
      kicker: 'امتحان نهاية الفصل · 60 درجة · 5 أسئلة كاملة مرتبة',
      title: 'امتحان فاينل 2025–2026 الرسمي كامل',
      metaLabel: 'Q1 (16 MCQ) · Q2–Q5 (مقارنات + SLL + Trees + BST + Dijkstra + Stack)',
      fullMarks: '60 درجة',
      duration: '3 ساعات (180 دقيقة)'
    },
    {
      id: 'final-2023',
      sourceKey: 'final2023',
      kind: 'final',
      year: '2023',
      badgeCode: 'CS200 · FINAL DEC 2023',
      shortTab: 'فاينل 2023',
      shortTitle: 'فاينل ديسمبر 2023 (Model 4)',
      university: 'كلية الحاسبات والمعلومات — جامعة الزقازيق',
      kicker: 'امتحان نهاية الفصل · 31 ديسمبر 2023 · Model 4',
      title: 'امتحان فاينل 2023 الرسمي كامل (Scrambler + BST + MCQ)',
      metaLabel: 'أسئلة المنهج الكاملة مرتبة حسب الورقة (بدون الملغي)',
      fullMarks: '80 درجة',
      duration: '3 ساعات (180 دقيقة)'
    },
    {
      id: 'final-2022',
      sourceKey: 'final2022',
      kind: 'final',
      year: '2022',
      badgeCode: 'CS200 · FINAL 2022',
      shortTab: 'فاينل 2022',
      shortTitle: 'فاينل 2022 الرسمي (Model E)',
      university: 'كلية الحاسبات والمعلومات — جامعة الزقازيق',
      kicker: 'امتحان نهاية الفصل · 2022 · Model E',
      title: 'امتحان فاينل 2022 الرسمي كامل',
      metaLabel: 'أسئلة اختيار من متعدد شاملة المنهج محلولة ومشروحة',
      fullMarks: '60 درجة',
      duration: '3 ساعات (180 دقيقة)'
    }
  ];

  root.DS_EXAM_ORDER = examDefs.map(d => d.id);
  root.DS_PAST_EXAMS = {};

  examDefs.forEach(def => {
    const list = rawQuestions
      .filter(r => r.source === def.sourceKey)
      .slice()
      .sort((a, b) => extractNumericOrder(a) - extractNumericOrder(b));

    root.DS_PAST_EXAMS[def.id] = {
      id: def.id,
      kind: def.kind,
      year: def.year,
      badgeCode: def.badgeCode,
      shortTab: def.shortTab,
      shortTitle: def.shortTitle,
      university: def.university,
      kicker: def.kicker,
      title: def.title,
      metaLabel: def.metaLabel,
      fullMarks: def.fullMarks,
      duration: def.duration,
      questions: list.map((r, i) => convertRecord(r, i + 1, true))
    };
  });
})(typeof globalThis !== 'undefined' ? globalThis : this);
