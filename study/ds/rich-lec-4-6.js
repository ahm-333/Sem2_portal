/* Deep CS200 study overlay for Lectures 4–6 (Stacks, Queues/PQ/STL, Trees & BST).
 * Explicitly notes that BST Deletion is NOT required this term in Lecture 6.
 */
(function () {
  'use strict';
  const R = (window.DSRichContent = window.DSRichContent || {});

  /* =========================================================================
   * LECTURE 4: Stacks (LIFO, Operations, Array Stack, Linked Stack) (7 groups)
   * ========================================================================= */
  R['4'] = {
    groups: [
      {
        explain: [
          'المكدّس (Stack) هو Linear ADT يعمل بمبدأ **LIFO (Last-In, First-Out)** — آخر عنصر يدخل هو أول عنصر يخرج. كل عمليات الإضافة (`push`) والحذف (`pop`) والقراءة (`peek/top`) تحصل من طرف واحد فقط هو الـ **top**.',
          'أهم تطبيقاته في علوم الحاسب: **Function Call Stack** (حفظ متغيرات وعناوين رجوع الدوال)، **Undo/Redo**، **Balanced Parentheses**، وتقييم/تحويل التعبيرات الحسابية (**Infix → Postfix**).'
        ],
        points: [
          { term: 'LIFO Principle', desc: 'Last-In, First-Out — الوصول مقصور على الطرف العلوي top فقط.' },
          { term: 'Single-End Access', desc: 'لا يمكن الوصول للعنصر السفلي مباشرة بدون عمل pop لكل ما فوقه.' },
          { term: 'Classic Applications', desc: 'Call Stack، Undo/Redo، Browser Back، فحص الأقواس المتوازنة، و Postfix Evaluation.' }
        ],
        easyGuide: {
          title: 'الـ Stack زي رصّة أطباق',
          analogy: 'بتحط الطبق الجديد فوق الرصّة (`push`)، ولما تيجي تاخد طبق بتاخد اللي فوق خالص (`pop`). لو سحبت من تحت الرصّة هتقع!',
          steps: [
            'push(3) → [3]، push(7) → [3, 7]، push(1) → [3, 7, 1].',
            'أول pop() يطلع 1 (آخر واحد دخل!).',
            'تاني pop() يطلع 7.'
          ],
          shortcut: 'Stack = LIFO | Single End (top) | All core ops = O(1).'
        },
        notebook: [
          { en: 'Stack is a LIFO linear ADT with restricted single-end access.', ar: 'المكدس ADT خطي بمبدأ LIFO والوصول فيه من طرف top فقط.' },
          { en: 'Used for call stack, undo/redo, syntax matching, and expression evaluation.', ar: 'يُستخدم في Call Stack والـ Undo وفحص الأقواس والتعبيرات.' }
        ],
        depth: {
          title: 'عمق الامتحان: تتبع سلسلة Push و Pop',
          paragraphs: [
            'سؤال شائع جداً: push(10), push(20), pop(), push(30), push(40), pop() — ما القيمة في top الآن؟ الإجابة: بعد pop(20) يبقى [10]، ثم نضيف 30 و 40، ثم نحذف 40 → إذن top = 30.',
            'تذكّر: الـ Stack مجرد ADT، ممكن يتنفّذ بـ Static Array أو Dynamic Array أو Linked List.'
          ],
          formula: 'LIFO: Sequence push(A), push(B), push(C) → pop order: C, B, A'
        },
        enPoints: ['Stack enforces Last-In, First-Out (LIFO) ordering at a single top end.', 'Core applications include function call stacks, undo history, and expression parsing.']
      },
      {
        explain: [
          'عمليات الـ Stack الخمس الأساسية كلها تعمل في زمن ثابت **O(1)**: `push(x)` للإضافة في القمة، `pop()` لإزالة القمة، `peek()/top()` لقراءة القمة بدون حذف، و `isEmpty()` و `isFull()` للحماية من **Underflow** و **Overflow**.',
          'الفرق الجوهري بين `pop()` و `peek()` إن `peek()` لا تغيّر حالة المكدس ولا تنقص حجمه، بينما `pop()` تزيل العنصر العلوي وتنقص `top` بمقدار 1.'
        ],
        points: [
          { term: 'Overflow vs Underflow', desc: 'Overflow: محاولة push لمكدس ممتلئ (Array). Underflow: محاولة pop/peek لمكدس فارغ.' },
          { term: 'peek() / top()', desc: 'قراءة القيمة العلوية دون تعديل الـ Stack؛ تكرارها يعطي نفس القيمة.' },
          { term: 'O(1) Time Guarantee', desc: 'push, pop, peek, isEmpty, isFull كلها O(1) في كلا التنفيذين (Array و Linked List).' }
        ],
        easyGuide: {
          title: 'احفظ ثنائية الخطر قبل أي عملية',
          analogy: 'قبل ما تحط طبق جديد بص السقف وصلناه ولا لأ (`isFull`)، وقبل ما تاخد طبق بص الترابيزة فاضية ولا لأ (`isEmpty`).',
          steps: [
            'قبل push → افحص isFull() (في Array Stack) لمنع Overflow.',
            'قبل pop أو peek → افحص isEmpty() لمنع Underflow.',
            'تذكّر: في Linked Stack مفيش حد ثابت (الامتلاء بس لو الـ RAM خلصت).'
          ],
          shortcut: 'push → check isFull (Overflow) | pop/peek → check isEmpty (Underflow).'
        },
        notebook: [
          { en: 'All 5 stack operations (push, pop, peek, isEmpty, isFull) are O(1).', ar: 'كل عمليات المكدس الخمس تعمل في زمن ثابت O(1).' },
          { en: 'peek reads without removing; pop removes the top element.', ar: 'peek يقرأ فقط دون حذف، بينما pop يزيل العنصر العلوي.' }
        ],
        depth: {
          title: 'عمق الامتحان: فرق std::stack::pop() عن التنفيذ التعليمي',
          paragraphs: [
            'في كود المحاضرة ممكن `pop()` ترجع القيمة أو تكون `void`، لكن في C++ STL (`std::stack`) دالة `pop()` نوعها **void** (تحذف فقط ولا ترجع القيمة)، ولازم تنادي `top()` قبلها لو عايز القيمة.'
          ],
          formula: 'STL Pattern: int x = s.top(); s.pop();  // pop() returns void in C++ STL'
        },
        enPoints: ['Overflow occurs on pushing to a full bounded stack; underflow occurs on popping/peeking an empty stack.', 'peek() is read-only and leaves stack size unchanged.']
      },
      {
        explain: [
          'في تنفيذ **Array-Based Stack** نستخدم مصفوفة بحجم ثابت `capacity` ومؤشر صحيح `top` يبدأ بالقيمة **`-1`** (للدلالة على إن المكدّس فاضي). بعد أول `push` يصبح `top = 0`.',
          'شرط الفراغ هو `top == -1`، وشرط الامتلاء هو `top == capacity - 1`، وعدد العناصر الحالي دايماً **`top + 1`**. عند `push(x)` نتحقق من `isFull()` ثم نكتب `arr[++top] = x;` (نزيد `top` أولاً ثم نخزّن!).'
        ],
        points: [
          { term: 'Initial top = -1', desc: 'لأن أول عنصر يُخزّن عند index 0؛ عدد العناصر الفعلي يساوي top + 1.' },
          { term: 'Full Condition', desc: 'top == capacity - 1 (وليس top == capacity!).' },
          { term: 'Pre-increment ++top', desc: 'arr[++top] = x يرفع top أولاً ثم يضع القيمة؛ لو استخدمت top++ وعملت arr[-1] هيحصل Crash!' }
        ],
        easyGuide: {
          title: 'معادلات الـ Array Stack الأربعة',
          analogy: 'الأسانسير واقف في البدروم (-1) لما يكون فاضي؛ أول عنصر يطلعه الدور الأرضي (0)، وآخر دور هو capacity - 1.',
          steps: [
            'Empty ⇔ top == -1.',
            'Full ⇔ top == capacity - 1.',
            'Count = top + 1 | Push: arr[++top] = x.'
          ],
          shortcut: 'Empty: -1 | Full: capacity-1 | Size: top+1 | Push: arr[++top]=x.'
        },
        notebook: [
          { en: 'Array stack starts at top = -1; full at top == capacity - 1.', ar: 'يبدأ top عند -1 ويمتلئ عند capacity - 1.' },
          { en: 'Push increments top BEFORE writing: arr[++top] = x.', ar: 'الإضافة تزيد top أولاً ثم تخزن القيمة لتفادي arr[-1].' }
        ],
        depth: {
          title: 'عمق الامتحان: فخ ++top مقابل top++',
          paragraphs: [
            'لو top = -1 وكتبت `arr[top++] = x;` هتكتب في `arr[-1]` (خارج حدود المصفوفة / Undefined Behavior)! الصح دايماً `++top` في push، و `arr[top--]` في pop (اقرأ القيمة الأول ثم نقص top).'
          ],
          formula: 'push: if(top < cap-1) arr[++top] = x;  |  size = top + 1'
        },
        midQuiz: {
          q: 'في Array Stack سعته capacity = 5 ويبدأ بـ top = -1، إذا نفّذنا 3 عمليات push متتالية، ما قيمة top وهل المكدس ممتلئ؟',
          options: ['top = 3، غير ممتلئ', 'top = 2، غير ممتلئ', 'top = 2، ممتلئ', 'top = 3، ممتلئ'],
          answer: 1,
          why: 'بعد 3 إضافات يكون عدد العناصر 3 (في الفهارس 0, 1, 2)، إذن top = 2، ويمتلئ فقط عند top == 4.'
        },
        enPoints: ['Array stack initializes top = -1 so valid indices span 0..capacity-1.', 'Push must pre-increment top before writing; count equals top + 1.']
      },
      {
        explain: [
          'في `pop()` لـ Array Stack: نفحص `isEmpty()` (`top == -1`)؛ لو مش فاضي نقرأ القيمة (لو الدالة بترجعها) وننقص `top--`. لاحظ إننا مش بنمسح القيمة من المصفوفة فعلياً — تقليل `top` وحده يكفي لأن أي `push` جديدة هتكتب فوقها (**Logical Deletion**).',
          'في `display()` نبدأ اللوب من `i = top` نزولاً حتى `0` عشان نعرض العناصر بنفس ترتيب خروجها (LIFO).'
        ],
        points: [
          { term: 'Logical Deletion', desc: 'الـ pop ينقص top-- فقط في O(1) ولا يحتاج تصفير المصفوفة؛ الـ push القادم يستبدل الخانة.' },
          { term: 'Post-decrement arr[top--]', desc: 'يقرأ arr[top] الحالية أولاً ثم ينقص top بواحد.' },
          { term: 'Display Order', desc: 'للعرض بترتيب LIFO نطبع من i = top إلى 0 تنازلياً (O(n)).' }
        ],
        easyGuide: {
          title: 'تذكّر ترتيب الـ ++ و الـ --',
          analogy: 'وأنت طالع السلم (push) ارفع رجلك الأول (`++top`) وبعدين دوس؛ وأنت نازل (pop) خد اللي في إيدك الأول (`arr[top--]`) وبعدين انزل درجة.',
          steps: [
            'Push: `arr[++top] = x` (زود ثم اكتب).',
            'Pop: `x = arr[top--]` (اقرأ ثم نقص).',
            'Peek: `return arr[top]` (اقرأ بدون تغيير top).'
          ],
          shortcut: 'Push = ++top | Pop = top-- | Peek = top (بدون تغيير).'
        },
        notebook: [
          { en: 'pop() performs logical deletion via top--; old slot is overwritten later.', ar: 'الحذف منطقي بتقليل top فقط دون مسح فيزيائي للخانة.' },
          { en: 'display() iterates from top down to 0 in O(n).', ar: 'العرض يمر من top نزولاً إلى 0 ليعكس ترتيب LIFO.' }
        ],
        depth: {
          title: 'عمق الامتحان: ماذا لو تكرر pop حتى فرغ المكدس؟',
          paragraphs: [
            'لو top = 0 وعملت pop()، يصبح top = -1 (فارغ). لو حاولت pop() مرة تانية بدون فحص `isEmpty()` هيحصل Underflow ويصبح top = -2 ويقرأ ذاكرة فاسدة.'
          ],
          formula: 'pop: if(top == -1) underflow; else return arr[top--];'
        },
        enPoints: ['Array pop decrements top logically without clearing underlying array storage.', 'Display traverses from top down to 0 to reflect LIFO removal order.']
      },
      {
        explain: [
          'تتبّع دالة `main()` على Array Stack مع سعة محدودة (مثلاً `capacity = 2`) يختبر فهمك لرفض العمليات غير القانونية: لو حاولت `push` والمكدس ممتلئ، العملية تُرفض والحالة (`top` والقيم) **لا تتغير أبداً**.',
          'نفس الشيء عند محاولة `pop` على مكدس فاضي: العملية تُرفض ويفضل `top == -1`.'
        ],
        points: [
          { term: 'State Preservation on Error', desc: 'العملية المرفوضة (Overflow/Underflow) تترك top والعناصر دون أي تغيير.' },
          { term: 'Trace Columns', desc: 'لتتبع أي main بدقة، اكتب جدولاً: العملية | المصفوفة | top | المخرجات.' }
        ],
        easyGuide: {
          title: 'كيف تتتبع main بدون أي غلطة؟',
          analogy: 'اعمل جدول صغير على جنب الورقة؛ كل سطر كود = صف في الجدول.',
          steps: [
            'ابدأ بـ top = -1 والمصفوفة فاضية.',
            'مع كل push تحقق هل top == cap - 1؟ لو آه اكتب Overflow ولا تغير شيئاً.',
            'مع كل pop تحقق هل top == -1؟ لو آه اكتب Underflow ولا تغير شيئاً.'
          ],
          shortcut: 'Rejected push/pop → State unchanged!'
        },
        notebook: [
          { en: 'Overflow/underflow guards keep stack state intact on rejected ops.', ar: 'فحوصات الامتلاء والفراغ تحفظ حالة المكدس عند رفض العملية.' }
        ],
        depth: {
          title: 'عمق الامتحان: تتبع مثال capacity = 2',
          paragraphs: [
            'push(4) → [4], top=0 | push(6) → [4,6], top=1 (Full) | push(8) → Overflow (يظل [4,6], top=1) | peek() → 6 | pop() → 6 (يبقى [4], top=0).'
          ],
          formula: 'cap=2: push(4), push(6), push(8)[FAIL] → top=1, arr[top]=6'
        },
        enPoints: ['Rejected overflow or underflow operations leave top and stored elements unchanged.']
      },
      {
        explain: [
          'في **Linked Stack** ننفّذ الـ Stack باستخدام Singly Linked List بحيث يكون مؤشر **`head` هو نفسه `top`**. ليه بنضيف ونحذف من `head` مش من `tail`؟ لأن الإضافة والحذف من `head` كلاهما **O(1)**، بينما الحذف من `tail` في Singly List بياخد O(n)!',
          'بالمقارنة مع Array Stack: الـ Linked Stack ديناميكي بدون `capacity` ثابت (لا يوجد Overflow إلا عند نفاد ذاكرة الجهاز)، لكنه يحتاج مؤشر `next` إضافي لكل عقدة وحجز/تحرير ديناميكي (`new`/`delete`).'
        ],
        points: [
          { term: 'top == head', desc: 'push = Insert at Head (O(1)) | pop = Delete First (O(1)).' },
          { term: 'No Fixed Capacity', desc: 'ينمو ديناميكياً حسب الحاجة؛ لا يوجد ثابت MAX_SIZE.' },
          { term: 'Memory Cleanup', desc: 'pop يجب أن يستدعي delete temp بعد نقل top = top->next لمنع Memory Leak.' }
        ],
        easyGuide: {
          title: 'الـ Linked Stack هو بالظبط Linked List من عند head',
          analogy: 'لو حافظت كود Insert at Head و Delete First من المحاضرة 2، فأنت بالفعل حافظ كود Linked Stack كامل!',
          steps: [
            'push(x): Node* n = new Node(x); n->next = top; top = n;',
            'pop(): if(!top) underflow; Node* t = top; top = top->next; delete t;',
            'العمليتان O(1) بدون أي Loop.'
          ],
          shortcut: 'Linked Stack: push = InsertHead O(1) | pop = DeleteHead O(1).'
        },
        notebook: [
          { en: 'Linked Stack maps top to head so both push and pop run in O(1).', ar: 'جعل top هو head يضمن تنفيذ push و pop في O(1).' },
          { en: 'No fixed capacity limit, at the cost of a next pointer per node.', ar: 'لا يوجد حد سعة ثابت مقابل ذاكرة مؤشر لكل عقدة.' }
        ],
        depth: {
          title: 'عمق الامتحان: ليه ما نستخدمش tail كـ top في Singly Linked Stack؟',
          paragraphs: [
            'سؤال ذكي بيجي كتير: لو خليت top عند tail، هتقدر تعمل push في O(1) لكن `pop()` هتضطر تلف من head لحد العقدة قبل الأخيرة عشان تعدّل tail وده هيخلي pop بـ **O(n)**! عشان كده `head` هو الاختيار الوحيد اللي بيحقق O(1) للاتنين.'
          ],
          formula: 'push: n->next = top; top = n;  |  pop: t = top; top = top->next; delete t;'
        },
        enPoints: ['Mapping stack top to list head guarantees O(1) push and O(1) pop.', 'Dynamic allocation eliminates fixed-capacity overflow at the cost of per-node pointer overhead.']
      },
      {
        explain: [
          'فحص الفراغ في Linked Stack هو `top == nullptr`، و `peek()` ترجع `top->data` بعد التأكد إنه غير فارغ. أما `display()` فتبدأ بمؤشر مؤقت `Node* curr = top;` وتطبع لحد `nullptr` بدون لمس `top` أبداً.',
          'لا تنسَ كتابة **Destructor** في كلاس Linked Stack يعمل `while (!isEmpty()) pop();` عشان يحرر كل العقد المحجوزة في الـ Heap عند انتهاء عمر الكائن.'
        ],
        points: [
          { term: 'isEmpty()', desc: 'return top == nullptr; — O(1).' },
          { term: 'Safe Display', desc: 'استخدم Node* curr = top; لا تحرّك top نفسه وإلا أفرغت المكدس وسببت Memory Leak.' },
          { term: 'Destructor', desc: '~LinkedStack() { while (top) pop(); } يمنع تسرب الذاكرة.' }
        ],
        easyGuide: {
          title: 'القاعدة الذهبية في display() لـ Linked Stack',
          analogy: 'دايماً استخدم نسخة مؤقتة (`curr = top`) للفرجة على العناصر؛ `top` نفسه ما يتحركش إلا في `push` و `pop` بس.',
          steps: [
            'isEmpty: top == nullptr.',
            'peek: افحص !isEmpty() ثم ارجع top->data.',
            'display: for(Node* c = top; c; c = c->next) cout << c->data;'
          ],
          shortcut: 'Never move top in display() — use curr = top!'
        },
        notebook: [
          { en: 'isEmpty() checks top == nullptr; display() uses a temporary curr pointer.', ar: 'الفراغ بـ top == nullptr والعرض بمؤشر curr مؤقت.' },
          { en: 'Destructor pops all remaining nodes to prevent heap leaks.', ar: 'الـ Destructor يحرر العقد المتبقية لمنع تسرب الذاكرة.' }
        ],
        depth: {
          title: 'عمق الامتحان: Array Stack vs Linked Stack في سطرين',
          paragraphs: [
            'اختار Array Stack لما الحجم الأقصى معروف ومحتاج سرعة Cache عالية بدون overhead مؤشرات. اختار Linked Stack لما الحجم متغير وغير متوقع وعايز تتجنب Overflow الثابت.'
          ],
          formula: 'Empty: (top == nullptr)  |  Destructor: while(top) pop();'
        },
        enPoints: ['Linked stack emptiness is top == nullptr; display must use a temporary iterator.', 'Destructors must free all remaining nodes via pop() loops.']
      }
    ],
    summary: {
      leadPoints: [
        'الـ Stack هو Linear ADT يعمل بمبدأ LIFO (آخر داخل أول خارج) من طرف واحد هو top، وجميع عملياته الأساسية O(1).',
        'في Array Stack: يبدأ top = -1، يمتلئ عند top == capacity - 1، الإضافة arr[++top] = x، والحذف arr[top--].',
        'في Linked Stack: نستخدم head كـ top لضمان O(1) لكل من push و pop، ولا يوجد حد سعة ثابت.',
        'في C++ STL (std::stack): دالة pop() ترجع void ولا ترجع القيمة؛ اقرأ بـ top() أولاً ثم pop().'
      ],
      comparisons: [
        {
          title: 'مقارنة شاملة: Array Stack vs Linked Stack vs Queue',
          headers: ['وجه المقارنة', 'Array Stack', 'Linked Stack', 'Queue (للمقارنة)'],
          rows: [
            ['المبدأ', 'LIFO (من top)', 'LIFO (من head)', 'FIFO (من front/rear)'],
            ['شرط الفراغ', 'top == -1', 'top == nullptr', 'front == -1 / nullptr'],
            ['شرط الامتلاء', 'top == capacity - 1', 'فقط عند نفاد الـ RAM', 'حسب النوع (Simple/Circular)'],
            ['تعقيد push / pop / peek', 'O(1) / O(1) / O(1)', 'O(1) / O(1) / O(1)', 'O(1) للـ enqueue/dequeue'],
            ['حجم الذاكرة', 'ثابت (قد يهدر مساحة)', 'ديناميكي + مؤشر next لكل عقدة', 'حسب التنفيذ'],
            ['الـ Cache Locality', 'ممتازة (متجاورة)', 'أقل (عقد متفرقة في الـ Heap)', 'حسب التنفيذ']
          ]
        }
      ],
      formulas: [
        {
          title: 'Array Stack الأساسي في C++',
          lines: [
            'bool isEmpty() { return top == -1; }   bool isFull() { return top == cap - 1; }',
            'void push(int x) { if (!isFull()) arr[++top] = x; }',
            'int pop() { if (!isEmpty()) return arr[top--]; throw underflow; }'
          ],
          steps: [
            'ابدأ top = -1 دائماً.',
            '++top قبل الكتابة في push، و top-- بعد القراءة في pop.'
          ]
        },
        {
          title: 'Linked Stack الأساسي في C++',
          lines: [
            'void push(int x) { Node* n = new Node(x); n->next = top; top = n; }',
            'void pop() { if (!top) return; Node* t = top; top = top->next; delete t; }'
          ],
          steps: [
            'اجعل head هو top دائماً ليظل الحذف O(1).',
            'احذف العقدة القديمة بـ delete بعد نقل top.'
          ]
        }
      ],
      traps: [
        { title: 'فخ 1: كتابة arr[top++] بدل arr[++top]', badge: 'Crash', points: ['عندما top = -1، arr[top++] يكتب في arr[-1] خارج حدود المصفوفة.', 'الصح دائماً: arr[++top] = x.'] },
        { title: 'فخ 2: شرط الامتلاء top == capacity', badge: 'Off-by-one', points: ['آخر فهرس صالح هو capacity - 1.', 'شرط الامتلاء الصحيح هو top == capacity - 1.'] },
        { title: 'فخ 3: ظنّ أن peek() تقلّل عدد العناصر', badge: 'فخ مفاهيمي', points: ['peek() / top() قراءة فقط لا تغيّر top ولا تحذف العنصر.', 'pop() فقط هي التي تزيل العنصر.'] },
        { title: 'فخ 4: استخدام tail كـ top في Singly Linked Stack', badge: 'فخ Big-O', points: ['يجعل pop() بـ O(n) بدلاً من O(1).', 'استخدم head دائماً كـ top.'] },
        { title: 'فخ 5: توقّع أن std::stack::pop() ترجع القيمة', badge: 'فخ STL', points: ['في C++ STL، دالة pop() نوعها void.', 'اقرأ القيمة بـ s.top() قبل استدعاء s.pop().'] }
      ]
    },
    quiz: [
      { q: 'ما المبدأ الذي يعمل به هيكل البيانات Stack؟', options: ['FIFO (First-In, First-Out)', 'LIFO (Last-In, First-Out)', 'Random Access', 'Priority-First'], answer: 1, whyPoints: ['الـ Stack يضيف ويحذف من طرف واحد (top)، فآخر عنصر دخل هو أول عنصر يخرج (LIFO).'] },
      { q: 'نُفِّذت العمليات التالية على Stack فارغ: push(5), push(9), push(2), pop(), push(7), peek(). ما ناتج peek() وما عدد العناصر الباقية؟', options: ['peek() = 2، والعدد 3', 'peek() = 7، والعدد 3', 'peek() = 7، والعدد 2', 'peek() = 9، والعدد 3'], answer: 1, whyPoints: ['بعد push 5,9,2 → [5,9,2]؛ pop يزيل 2 → [5,9]؛ push(7) → [5,9,7]؛ peek يقرأ 7 بدون حذف فيبقى 3 عناصر.'] },
      { q: 'في Array Stack يبدأ فيه top = -1 وسعته capacity = 4، ما شرط الامتلاء الصحيح؟', options: ['top == 4', 'top == 3', 'top == 0', 'top == -1'], answer: 1, whyPoints: ['الفهارس الصالحة هي 0, 1, 2, 3، إذن يمتلئ المكدس عند top == capacity - 1 == 3.'] },
      { q: 'ما الخطأ في تنفيذ push بالسطر arr[top++] = x; عندما يبدأ top = -1؟', options: ['سيخزّن العنصر في arr[1] ويتجاهل arr[0]', 'سيحاول الكتابة في arr[-1] مما يسبب Undefined Behavior', 'سيجعل العملية O(n)', 'لا يوجد خطأ؛ السطر صحيح تماماً'], answer: 1, whyPoints: ['Post-increment يقيّم top القديمة (-1) قبل الزيادة، فيكتب خارج حدود المصفوفة؛ الصحيح arr[++top] = x.'] },
      { q: 'إذا كان Array Stack يحتوي 4 عناصر (top يبدأ من -1)، ما قيمة top الحالية؟', options: ['4', '3', '5', '2'], answer: 1, whyPoints: ['العناصر في الفهارس 0, 1, 2, 3، لذا top = count - 1 = 3.'] },
      { q: 'ماذا يحدث في Array Stack سعته 2 عند تنفيذ push(10), push(20), push(30)؟', options: ['يستبدل 30 مكان 20', 'يُرفض push(30) بحالة Overflow وتظل 20 في top', 'يتضاعف حجم المصفوفة الثابتة تلقائياً', 'يخرج 10 تلقائياً ليدخل 30'], answer: 1, whyPoints: ['المصفوفة الثابتة لا تتوسع؛ عند الامتلاء يُرفض push(30) وتظل حالة المكدس دون تغيير.'] },
      { q: 'لماذا نختار head (وليس tail) ليكون top في Singly Linked Stack؟', options: ['لأن head أصغر في الذاكرة من tail', 'لأن الإضافة والحذف عند head كلاهما O(1)، بينما الحذف عند tail هو O(n)', 'لأن Singly Linked List لا يمكن أن يكون لها tail', 'لأن العرض يكون أسرع فقط'], answer: 1, whyPoints: ['في Singly List لا يوجد prev pointer، فحذف tail يحتاج مروراً كاملاً O(n)، أما عند head فكلا العمليتين O(1).'] },
      { q: 'ما التعقيد الزمني لعمليات push و pop و peek في Linked Stack؟', options: ['O(1), O(n), O(1)', 'O(n), O(1), O(1)', 'O(1), O(1), O(1)', 'O(log n), O(log n), O(1)'], answer: 2, whyPoints: ['تُنفّذ العمليات الثلاث مباشرة عند المؤشر top (head) في زمن ثابت O(1).'] },
      { q: 'ما نتيجة استدعاء peek() مرتين متتاليتين على Stack يحتوي [4, 8] (حيث 8 في القمة)؟', options: ['الأولى ترجع 8 والثانية ترجع 4', 'كلتاهما ترجعان 8 ويبقى عدد العناصر 2', 'الأولى ترجع 8 والثانية تعطي Underflow', 'كلتاهما ترجعان 4'], answer: 1, whyPoints: ['peek() عملية قراءة فقط لا تعدّل top ولا تحذف أي عنصر.'] },
      { q: 'أي تطبيق مما يلي يعتمد بشكل مباشر على هيكل البيانات Stack؟', options: ['طابور الطباعة في الطابعة (Print Spooler)', 'تتبع استدعاءات الدوال (Function Call Stack) وزر Undo', 'جدولة العمليات بـ Round-Robin', 'البحث بالعرض BFS'], answer: 1, whyPoints: ['Call Stack و Undo يعملان بمبدأ LIFO (آخر إجراء هو أول ما يُتراجع عنه)، بينما باقي الخيارات تعتمد على Queue.'] },
      { q: 'في C++ STL، كيف تقرأ وتحذف العنصر العلوي من std::stack<int> s بشكل صحيح؟', options: ['int x = s.pop();', 'int x = s.front(); s.pop();', 'int x = s.top(); s.pop();', 'int x = s.peek(); s.remove();'], answer: 2, whyPoints: ['std::stack توفر top() للقراءة و pop() للحذف (نوعها void).'] },
      { q: 'ما الخطر عند استخدام top نفسه كمتغير حركة داخل دالة display() في Linked Stack؟', options: ['تُطبع العناصر بالعكس', 'يصبح top == nullptr وتُفقد كل عقد المكدس (Memory Leak)', 'تعمل بشكل صحيح بدون مشكلة', 'يحدث Overflow'], answer: 1, whyPoints: ['تعديل top مباشرة يدمّر مؤشر القمة؛ يجب دائماً استخدام مؤشر مؤقت Node* curr = top.'] }
    ]
  };

  /* =========================================================================
   * LECTURE 5: Queues (Simple, Circular, Linked), Priority Queue & C++ STL (13 groups)
   * ========================================================================= */
  R['5'] = {
    groups: [
      {
        explain: [
          'الطابور (Queue) هو Linear ADT يعمل بمبدأ **FIFO (First-In, First-Out)** — أول عنصر يدخل هو أول عنصر يخرج. الإضافة (`enqueue`) تحصل من الخلف (`rear/back`)، والحذف (`dequeue`) والقراءة (`peek/front`) يحصلوا من الأمام (`front`).',
          'المحاضرة تغطي 4 عائلات: **Simple Queue**، **Circular Queue** (تعيد استخدام الخانات الفارغة في أول المصفوفة)، **Priority Queue** (الخروج حسب الأولوية لا وقت الدخول)، و **Deque** (إضافة وحذف من الطرفين).'
        ],
        points: [
          { term: 'FIFO Principle', desc: 'First-In, First-Out — مثل طابور البنك أو طابور الطباعة (Print Spooler).' },
          { term: 'Two Ends', desc: 'enqueue من rear، و dequeue/peek من front.' },
          { term: '4 Queue Variants', desc: 'Simple | Circular (wrap-around) | Priority (highest/lowest priority first) | Deque (double-ended).' }
        ],
        easyGuide: {
          title: 'الفرق الفوري بين Stack و Queue',
          analogy: 'الـ Stack زي رصّة أطباق (باب واحد للدخول والخروج)، أما الـ Queue فزي طابور الكاشير (الدخول من الآخر والخروج من الأول).',
          steps: [
            'enqueue(10), enqueue(3) → front عند 10 و rear عند 3.',
            'أول dequeue() يخرج 10 (الأقدم، حتى لو 3 أصغر!).',
            'في Priority Queue فقط تتغير القاعدة ليخرج صاحب أعلى أولوية.'
          ],
          shortcut: 'Queue = FIFO | Enqueue at Rear | Dequeue at Front.'
        },
        notebook: [
          { en: 'Queue is FIFO: enqueue at rear, dequeue/peek at front.', ar: 'الطابور يعمل بـ FIFO: الإضافة في rear والحذف والقراءة من front.' },
          { en: 'Variants: Simple, Circular, Priority Queue, and Deque.', ar: 'الأنواع: العادي، الدائري، ذو الأولوية، وثنائي الطرف.' }
        ],
        depth: {
          title: 'عمق الامتحان: مقارنة الأنواع الأربعة',
          paragraphs: [
            'سؤال تصنيف مضمون: لو قيل لك «هيكل يسمح بالإضافة والحذف من الطرفين» → Deque. «يعيد استغلال الخانات الفارغة بعد الحذف في مصفوفة ثابتة» → Circular Queue. «يخدم العنصر الأعلى أولوية بغض النظر عن وقت وصوله» → Priority Queue.'
          ],
          formula: 'FIFO: enqueue(A), enqueue(B), enqueue(C) → dequeue order: A, B, C'
        },
        enPoints: ['Queue enforces FIFO ordering using separate rear (enqueue) and front (dequeue) ends.', 'Circular, Priority, and Deque variants adapt storage reuse, ordering, or endpoint access.']
      },
      {
        explain: [
          'في **Simple Array Queue** نبدأ بـ `front = -1, rear = -1`. عند أول `enqueue` نضبط `front = 0` و `rear = 0`، وبعدها مع كل إضافة نزيد `rear++`.',
          'المشكلة الكبرى (False Overflow): بمجرد وصول `rear == capacity - 1` يعلن الطابور إنه ممتلئ حتى لو عملت عدة عمليات `dequeue` وفضيت خانات في بداية المصفوفة (`front > 0`)! الحل العملي للمشكلة دي هو **Circular Queue**.'
        ],
        points: [
          { term: 'First Element Rule', desc: 'عند الإضافة لطابور فارغ، لازم نضبط front = 0 (وليس rear فقط).' },
          { term: 'False Overflow', desc: 'عندما rear == capacity - 1 و front > 0: توجد خانات فارغة بالبداية لكن لا يمكن استغلالها.' },
          { term: 'O(1) Enqueue', desc: 'بدون Shifting، الإضافة O(1) لكن المساحة تهدر بعد الحذف.' }
        ],
        easyGuide: {
          title: 'ليه Simple Array Queue بيتقال عليه «مليان وهو فاضي»؟',
          analogy: 'طابور قدام شباك على كراسي ثابتة؛ كل ما واحد يمشي الباقي مش بيتحركوا لقدام، فالأخير يوصل لآخر كرسي رغم إن أول كرسيين فاضيين!',
          steps: [
            'capacity = 5: أضفنا 5 عناصر → front=0, rear=4.',
            'حذفنا عنصرين → front=2, rear=4 (الخانة 0 و 1 فاضيين!).',
            'حاول تضيف تاني → rear == 4 == cap-1 → Full (False Overflow)!'
          ],
          shortcut: 'Simple Array Queue defect = False Overflow → الحل: Circular Queue.'
        },
        notebook: [
          { en: 'Simple array queue suffers from false overflow when rear == cap-1 & front > 0.', ar: 'الطابور الخطي بالمصفوفة يعاني من امتلاء وهمي عند وصول rear للنهاية.' },
          { en: 'First enqueue sets both front = 0 and rear = 0.', ar: 'أول إضافة تضبط front و rear معاً إلى 0.' }
        ],
        depth: {
          title: 'عمق الامتحان: لماذا لا نعمل Shifting بعد كل dequeue؟',
          paragraphs: [
            'لو حاولت تحل False Overflow بإزاحة كل العناصر خطوة للشمال بعد كل `dequeue`، هتتحول تكلفة `dequeue` من O(1) إلى **O(n)**! عشان كده الـ Circular Queue هو الحل الصحيح لأنه يحافظ على O(1) ويستغل المساحة.'
          ],
          formula: 'Simple Full: (rear == capacity - 1)  |  Shifting Dequeue = O(n) (bad!)'
        },
        enPoints: ['Simple array queues cannot reuse vacated leading slots once rear reaches capacity-1.', 'Shifting elements on dequeue fixes space reuse but degrades dequeue to O(n).']
      },
      {
        explain: [
          'في `dequeue()` لـ Simple Array Queue: نفحص `isEmpty()` (`front == -1 || front > rear`). لو مش فاضي نقرأ `arr[front]` ونزيد `front++` (أو إذا كان `front == rear` — آخر عنصر — نرجّع الاثنين إلى `-1` لإعادة تصفير الطابور).',
          'انتبه: `peek()` تقرأ دائماً من `arr[front]` (أقدم عنصر سيخرج تالياً)، **وليس** من `arr[rear]`.'
        ],
        points: [
          { term: 'Empty Condition', desc: 'front == -1 || front > rear (أو إعادة الضبط لـ -1 عند حذف آخر عنصر).' },
          { term: 'peek() Reads front', desc: 'أقرب عنصر للخروج هو arr[front]، أما rear فآخر عنصر دخل.' },
          { term: 'Reset on Last Dequeue', desc: 'لو front == rear قبل الحذف، نعيد front = rear = -1.' }
        ],
        easyGuide: {
          title: 'حالتين للحذف في Simple Queue',
          analogy: 'لو لسه في ناس وراك في الطابور، الشباك ينادي اللي بعدك (`front++`). لو أنت آخر واحد في الطابور، الطابور كله يرجع فاضي (`front = rear = -1`).',
          steps: [
            'افحص الفراغ أولاً لمنع Underflow.',
            'لو front == rear → اجعل front = rear = -1.',
            'غير كده → front++.'
          ],
          shortcut: 'peek = arr[front] (NOT rear!) | Last item removed → reset to -1.'
        },
        notebook: [
          { en: 'dequeue advances front++; if front == rear, reset both to -1.', ar: 'الحذف يحرك front للأمام، وعند آخر عنصر يعيدهما لـ -1.' },
          { en: 'peek() returns arr[front], the next element to be served.', ar: 'peek تقرأ من front وليس rear.' }
        ],
        depth: {
          title: 'عمق الامتحان: تتبع سريع',
          paragraphs: [
            'enqueue(4), enqueue(8), enqueue(9) → front=0 (4), rear=2 (9). بعد dequeue() يخرج 4 ويصبح front=1 (8) → إذن peek() = 8.'
          ],
          formula: 'if (front == rear) front = rear = -1; else front++;'
        },
        enPoints: ['Dequeue increments front and resets both indices to -1 when removing the last item.', 'peek() always inspects front, never rear.']
      },
      {
        explain: [
          'في **Linked Queue** نحتفظ بمؤشرين: **`front`** (للرأس/الحذف) و **`rear`** (للذيل/الإضافة). بفضل وجود المؤشرين معاً تصبح `enqueue()` و `dequeue()` كلتاهما **O(1)** بدون أي حد سعة ثابت ولا False Overflow.',
          'أخطر فخ في كود Linked Queue: عند حذف **آخر عقدة** في الطابور (`front` يصبح `nullptr`)، **لازم** تخلي `rear = nullptr` كمان! لو نسيت السطر ده، `rear` هيفضل Dangling Pointer يشير لعقدة محذوفة ويسبب Crash في الـ `enqueue` اللي بعدها.'
        ],
        points: [
          { term: 'Two Pointers = O(1)', desc: 'enqueue يربط عند rear->next ويبقى O(1)؛ dequeue يحذف من front ويبقى O(1).' },
          { term: 'Empty Enqueue', desc: 'لو الطابور فاضي: front = rear = newNode;.' },
          { term: 'Last Dequeue Trap', desc: 'بعد front = front->next، لو front == nullptr لازم فوراً rear = nullptr;!' }
        ],
        easyGuide: {
          title: 'فخ الـ Dangling rear في Linked Queue',
          analogy: 'لو المحل فيه زبون واحد بس (فهو أول الطابور `front` وآخر الطابور `rear`) ومشي، لازم تشيل علامة `rear` كمان مش `front` بس!',
          steps: [
            'enqueue في الفاضي: front = rear = n.',
            'enqueue في المليان: rear->next = n; rear = n.',
            'dequeue: t = front; front = front->next; if (!front) rear = nullptr; delete t;'
          ],
          shortcut: 'if (front == nullptr) rear = nullptr; — أخطر سطر في Linked Queue!'
        },
        notebook: [
          { en: 'Linked Queue uses front and rear pointers for O(1) enqueue & dequeue.', ar: 'وجود front و rear يضمن O(1) للإضافة والحذف بدون False Overflow.' },
          { en: 'Deleting the last node MUST also set rear = nullptr.', ar: 'حذف آخر عقدة يوجب تصفير rear إلى nullptr لمنع Dangling Pointer.' }
        ],
        depth: {
          title: 'عمق الامتحان: ليه ما نحذفش من rear ونضيف من front؟',
          paragraphs: [
            'لو عكست الاتجاه وخليت الإضافة في `head` والحذف من `tail` في Singly Linked List، هيبقى `dequeue` بـ **O(n)** لأنك مش عارف تجيب العقدة قبل `tail`. التوجيه الصحيح دايماً: `front = head` (حذف O(1)) و `rear = tail` (إضافة O(1)).'
          ],
          formula: 'enqueue: rear->next=n; rear=n;  |  dequeue: t=front; front=front->next; if(!front) rear=nullptr; delete t;'
        },
        enPoints: ['Maintaining front (head) and rear (tail) yields O(1) enqueue and O(1) dequeue.', 'Removing the final node must reset rear = nullptr to avoid a dangling pointer.']
      },
      {
        explain: [
          'الـ **Circular Array Queue** يحل مشكلة False Overflow في O(1) باستخدام معامل باقي القسمة (**Modulo `% capacity`**) عشان `rear` و `front` يلفّوا ويرجعوا لـ `0` بعد `capacity - 1`.',
          'في تمثيل البداية بـ `-1`: شرط الفراغ `front == -1`، وشرط الامتلاء **`(rear + 1) % capacity == front`**. لاحظ إن في الحالة الملتفّة عادي جداً يكون **`front > rear`** (مثلاً `front = 3, rear = 1` في مصفوفة سعتها 5)!'
        ],
        points: [
          { term: 'Wrap-Around Formula', desc: 'rear = (rear + 1) % capacity — لو capacity=5 و rear=4 يصبح rear الجديد 0.' },
          { term: 'Full Condition', desc: '(rear + 1) % capacity == front — الموضع التالي لـ rear يصطدم بـ front.' },
          { term: 'front > rear is Valid', desc: 'في Circular Queue وجود front > rear طبيعي تماماً ويدل على حدوث التفاف (Wrap-around).' }
        ],
        easyGuide: {
          title: 'الـ Circular Queue زي عقرب الساعة',
          analogy: 'بعد الساعة 12 بترجع لـ 1؛ وهنا في مصفوفة سعتها 5، بعد الخانة 4 بترجع فوراً للخانة 0 باستخدام `% 5`.',
          steps: [
            'افحص الامتلاء: `(rear + 1) % cap == front`.',
            'لو فاضي (`front == -1`): اضبط `front = rear = 0`.',
            'غير كده: `rear = (rear + 1) % cap;` ثم خزّن `arr[rear] = x`.'
          ],
          shortcut: 'Next index = (idx + 1) % cap | Full: (rear + 1) % cap == front.'
        },
        notebook: [
          { en: 'Circular advance: rear = (rear + 1) % capacity.', ar: 'تقدم المؤشر الدائري يتم بباقي القسمة على السعة.' },
          { en: 'Full condition: (rear + 1) % capacity == front; front > rear is normal.', ar: 'الامتلاء عندما يسبق rear موقع front بخطوة، و front > rear حالة طبيعية.' }
        ],
        depth: {
          title: 'عمق الامتحان: حساب عدد العناصر في Circular Queue',
          paragraphs: [
            'لو سعتها `cap = 5` و `front = 3` و `rear = 1`، ما الفهارس المشغولة وكم عنصر؟ الفهارس هي: 3، 4، 0، 1 → أي 4 عناصر. المعادلة العامة لعدد العناصر (عندما لا يكون فارغاً): `((rear - front + cap) % cap) + 1` = `((1 - 3 + 5) % 5) + 1 = 4`.'
          ],
          formula: 'Count = (front == -1) ? 0 : ((rear - front + cap) % cap) + 1'
        },
        midQuiz: {
          q: 'في Circular Array Queue سعته capacity = 5، حالياً front = 3 و rear = 1 (غير فارغ). ما الفهارس المشغولة بالترتيب وكم عدد العناصر؟',
          options: ['3, 2, 1 (3 عناصر)', '3, 4, 0, 1 (4 عناصر)', '1, 2, 3 (3 عناصر)', 'الطابور في حالة خطأ لأن front > rear'],
          answer: 1,
          why: 'بالالتفاف الدائري نبدأ من front=3 → 4 → (4+1)%5=0 → 1 (rear)، بإجمالي 4 عناصر.'
        },
        enPoints: ['Modulo arithmetic wraps rear and front from capacity-1 back to 0 in O(1).', 'Queue is full when (rear + 1) % capacity == front; front > rear is completely valid.']
      },
      {
        explain: [
          'حذف عنصر في **Circular Array Queue** يحرّك `front` بالمعادلة `front = (front + 1) % capacity`، إلا لو كان الطابور فيه عنصر واحد فقط (`front == rear`) فساعتها نرجّع الاثنين إلى `-1` (فارغ).',
          'في `display()` نبدأ من `i = front` ونطبع ثم ننتقل بـ `i = (i + 1) % capacity` ونتوقف بعد طباعة `rear` (أسهل طريقة: `while (true) { print(arr[i]); if (i == rear) break; i = (i + 1) % cap; }`).'
        ],
        points: [
          { term: 'Circular Dequeue', desc: 'لو front == rear → front = rear = -1؛ وإلا front = (front + 1) % capacity.' },
          { term: 'Circular Display Trap', desc: 'لا تستخدم for(int i=front; i<=rear; i++) لأنها تفشل تماماً عندما front > rear!' },
          { term: 'O(1) Operations', desc: 'enqueue, dequeue, peek, isEmpty, isFull كلها O(1).' }
        ],
        easyGuide: {
          title: 'ليه for(i=front; i<=rear; i++) بتبوظ في Circular Queue؟',
          analogy: 'لو front=3 و rear=1، الشرط `3 <= 1` غلط من أول لحظة ومش هيطبع ولا عنصر! لازم تمشي بالـ `% cap` وتقف بعد ما تطبع `rear`.',
          steps: [
            'Dequeue: لو front == rear → ارجع لـ -1.',
            'غير كده: front = (front + 1) % cap.',
            'Display: ابدأ من front، اطبع، لو وصلت rear اخرج، وإلا i = (i + 1) % cap.'
          ],
          shortcut: 'Circular Dequeue = (front + 1) % cap | Display stops after i == rear.'
        },
        notebook: [
          { en: 'Circular dequeue: if (front==rear) front=rear=-1; else front=(front+1)%cap.', ar: 'الحذف الدائري يعيدهما لـ -1 عند آخر عنصر، وإلا يلتف بـ % cap.' },
          { en: 'Display must wrap using modulo, not i <= rear.', ar: 'العرض يستخدم الالتفاف بالـ modulo وليس i <= rear.' }
        ],
        depth: {
          title: 'عمق الامتحان: تتبع التفاف كامل',
          paragraphs: [
            'cap=4: enqueue(A,B,C,D) → f=0,r=3 (Full) | dequeue() → يخرج A, f=1,r=3 | enqueue(E) → r=(3+1)%4=0 → arr[0]=E, f=1,r=0 (Full تاني!).'
          ],
          formula: 'int i = front; while (true) { cout << arr[i]; if (i == rear) break; i = (i + 1) % cap; }'
        },
        enPoints: ['Circular dequeue resets front=rear=-1 on the final element, otherwise wraps via modulo.', 'Display must iterate with (i + 1) % cap until reaching rear.']
      },
      {
        explain: [
          'في **Circular Linked Queue** تشير آخر عقدة دائماً لأول عقدة (`rear->next == front`). الميزة إنك حتى لو احتفظت بـ `rear` فقط تقدر توصل لـ `front` عبر `rear->next` في O(1)، لكن سلايدات المحاضرة بتحافظ على `front` و `rear` معاً.',
          'الشرط الثابت (Invariant) في أي عملية إضافة أو حذف لطابور غير فارغ: حافظ دائماً على **`rear->next = front`**.'
        ],
        points: [
          { term: 'Circular Invariant', desc: 'دائماً rear->next == front في أي حالة غير فارغة.' },
          { term: 'Enqueue Update', desc: 'في الفاضي: front = rear = n; rear->next = front;. في المليان: rear->next = n; rear = n; rear->next = front;.' },
          { term: 'Dequeue Update', desc: 'في عنصر واحد: delete front; front = rear = nullptr;. في أكثر: front = front->next; rear->next = front; delete t;.' }
        ],
        easyGuide: {
          title: 'الرابطة السحرية اللي لازم تصلّحها بعد كل عملية',
          analogy: 'دايرة ماسكة إيدين بعض: لو شلت أول واحد (`front`)، لازم آخر واحد (`rear`) يمسك إيد الـ `front` الجديد عشان الدايرة ما تتفتحش!',
          steps: [
            'بعد كل enqueue → تأكد إن rear->next = front.',
            'بعد كل dequeue (لو لسه فيه عقد) → حدّث rear->next = front.',
            'في العرض: استخدم do-while وتوقف عند curr == front.'
          ],
          shortcut: 'Invariant: rear->next == front دائماً!'
        },
        notebook: [
          { en: 'Circular linked queue maintains rear->next == front across all updates.', ar: 'الطابور الدائري المرتبط يحافظ دائماً على rear->next == front.' },
          { en: 'Single-node dequeue frees the node and sets front = rear = nullptr.', ar: 'حذف العقدة الوحيدة يعيد front و rear إلى nullptr.' }
        ],
        depth: {
          title: 'عمق الامتحان: فخ نسيان rear->next = front بعد dequeue',
          paragraphs: [
            'لو حذفت أول عقدة وحرّكت `front = front->next` وعملت `delete temp` من غير ما تحدث `rear->next = front`، فـ `rear->next` هيبقى Dangling Pointer يشير للعقدة المحذوفة ويكسر الدائرية!'
          ],
          formula: 'dequeue (>1 node): Node* t = front; front = front->next; rear->next = front; delete t;'
        },
        enPoints: ['Every non-empty enqueue or dequeue must preserve the circular link rear->next == front.', 'Removing the only node clears both front and rear to nullptr.']
      },
      {
        explain: [
          'في **Priority Queue** كل عنصر له قيمة بيانات `data` ورقم أولوية `priority`، والخروج يكون دائماً لصاحب أعلى أولوية (حسب قاعدة النظام: إما الرقم الأكبر أولوية أعلى Max-PQ، أو الرقم الأصغر أولوية أعلى Min-PQ).',
          'في تنفيذ **Sorted Linked List** بالمحاضرة: بنرتّب العناصر وقت الإدراج بحيث يكون صاحب أعلى أولوية عند `head` دائماً — وبالتالي يصبح `dequeue()` بـ **O(1)** و `enqueue()` بـ **O(n)** (أما في Binary Heap فالاتنين O(log n)).'
        ],
        points: [
          { term: 'Sorted-List PQ Trade-off', desc: 'الإدراج في مكانه المرتب O(n)، والحذف/القراءة من head بـ O(1).' },
          { term: 'Tie-Breaking', desc: 'عند تساوي الأولوية، يُفضّل الحفاظ على FIFO (الأقدم يخرج أولاً) باستخدام مقارنة `<=` أو `>=` مناسبة.' },
          { term: 'Real Applications', desc: 'جدولة مهام نظام التشغيل (OS CPU Scheduling)، غرف الطوارئ، وخوارزميات الشبكات.' }
        ],
        easyGuide: {
          title: 'الـ Priority Queue زي طوارئ المستشفى',
          analogy: 'المريض اللي حالته خطيرة بيدخل قبل اللي جه بدري وعنده برد خفيف؛ ولو اتنين نفس الخطورة، اللي جه الأول يدخل الأول.',
          steps: [
            'اقرأ قاعدة السؤال كويس: هل الرقم الأكبر = أولوية أعلى، ولا الرقم الأصغر؟',
            'في Linked List المرتبة: امشي لحد ما تلاقي المكان الصح وأدرج (O(n)).',
            'الحذف دايماً من head في O(1).'
          ],
          shortcut: 'Sorted Linked PQ: enqueue O(n), dequeue O(1) | Heap PQ: both O(log n).'
        },
        notebook: [
          { en: 'Priority queue serves elements by priority rather than strict arrival order.', ar: 'يخدم الطابور ذو الأولوية حسب الأولوية لا مجرد ترتيب الوصول.' },
          { en: 'Sorted linked list implementation gives O(n) insert and O(1) extract.', ar: 'التنفيذ بقائمة مرتبة يعطي إدراجاً O(n) وحذفاً O(1).' }
        ],
        depth: {
          title: 'عمق الامتحان: مقارنة 3 طرق لتنفيذ Priority Queue',
          paragraphs: [
            '1) Unsorted List/Array: Insert O(1), Extract-Max O(n). 2) Sorted List (سلايد المحاضرة): Insert O(n), Extract-Max O(1). 3) Binary Heap (مثل C++ STL `std::priority_queue`): Insert O(log n), Extract-Max O(log n), Top O(1).'
          ],
          formula: 'Sorted List PQ: Enqueue=O(n), Dequeue=O(1) | STL Heap PQ: Push=O(log n), Pop=O(log n)'
        },
        enPoints: ['Priority queues dequeue by priority key rather than arrival time.', 'Sorted-list implementation trades O(n) insertion for O(1) front removal.']
      },
      {
        explain: [
          'مكتبة **C++ STL (Standard Template Library)** مبنية على 3 أركان رئيسية: **Containers** (تخزن البيانات)، **Iterators** (مؤشرات عامة للتنقل بين العناصر)، و **Algorithms** (دوال جاهزة مثل `sort`, `find` تعمل عبر Iterators).',
          'الـ Containers تتقسم لـ: **Sequence** (`vector`, `list`, `forward_list`, `deque`)، **Associative** (`set`, `map`)، و **Container Adapters** (`stack`, `queue`, `priority_queue`) التي تقيّد الواجهة ولا تدعم Iterators ولا الوصول العشوائي `[]`.'
        ],
        points: [
          { term: '3 Pillars of STL', desc: 'Containers + Iterators + Algorithms (مبنية بالكامل على Templates).' },
          { term: 'Container Adapters', desc: 'stack و queue و priority_queue هي Adapters مبنية فوق containers أخرى بواجهة مقيدة.' },
          { term: 'No [] on stack/queue', desc: 'لا يمكن كتابة q[0] أو s[1] على std::queue أو std::stack.' }
        ],
        easyGuide: {
          title: 'مثلث الـ STL في 10 ثواني',
          analogy: 'الـ Container هو المخزن، الـ Algorithm هو العامل، والـ Iterator هو العرباية اللي بتربط العامل بأي مخزن.',
          steps: [
            'عايز مصفوفة مرنة بـ []؟ → vector.',
            'عايز واجهة LIFO أو FIFO مقيدة؟ → stack / queue (Adapters).',
            'فخ: الـ Adapters ملهاش iterators (مفيش begin()/end()).'
          ],
          shortcut: 'STL = Containers + Iterators + Algorithms | Adapters have NO iterators/index[].'
        },
        notebook: [
          { en: 'STL consists of Containers, Iterators, and Algorithms.', ar: 'تتكون STL من الحاويات والمكررات والخوارزميات.' },
          { en: 'stack, queue, priority_queue are adapters with restricted interfaces.', ar: 'stack و queue و priority_queue هي Adapters بواجهة مقيدة بدون [].' }
        ],
        depth: {
          title: 'عمق الامتحان: الـ Underlying Container الافتراضي في STL',
          paragraphs: [
            'معلومة مهمة: `std::stack` و `std::queue` يستخدمان `std::deque` كحاوية داخلية افتراضية، بينما `std::priority_queue` يستخدم `std::vector` (مع خوارزمية Heap).'
          ],
          formula: 'stack/queue default base: std::deque  |  priority_queue default base: std::vector'
        },
        enPoints: ['STL separates storage (Containers), traversal (Iterators), and logic (Algorithms).', 'Container adapters (stack, queue, priority_queue) restrict access and omit iterators.']
      },
      {
        explain: [
          'مقارنة الـ API العملي في C++ STL: الـ `std::forward_list` هي Singly Linked List (`push_front`, `pop_front`, بدون `size()` ثابتة). الـ `std::stack` تستخدم `push()`, `pop()`, `top()`. أما `std::queue` فتستخدم **`front()`** و **`back()`**.',
          '**تصحيح مهم لسلايد 84**: في مثال `std::queue` بسلايد 84 كُتبت `q.top()` بالخطأ — `std::queue` لا تحتوي دالة `top()` أصلاً (Compile Error)، الصحيح تماماً هو **`q.front()`**!'
        ],
        points: [
          { term: 'Slide 84 Bug Fix', desc: 'std::queue تستخدم front() و back()؛ لا يوجد top() في std::queue!' },
          { term: 'API Cheat Sheet', desc: 'stack → top() | queue → front() & back() | priority_queue → top().' },
          { term: 'forward_list', desc: 'Singly Linked List في STL؛ الإضافة والحذف في البداية O(1) بـ push_front/pop_front.' }
        ],
        easyGuide: {
          title: 'اوعى تتلخبط بين top() و front() في STL!',
          analogy: 'الـ queue الوحيدة اللي ليها «قدّام ووراء» (`front` و `back`)؛ أما `stack` و `priority_queue` فليهم «قمة واحدة» (`top`).',
          steps: [
            'std::stack → s.top().',
            'std::queue → q.front() و q.back().',
            'std::priority_queue → pq.top().'
          ],
          shortcut: 'queue = front()/back() | stack & priority_queue = top().'
        },
        notebook: [
          { en: 'Correction (p.84): std::queue uses front()/back(), NOT top().', ar: 'تصحيح ص84: std::queue تستخدم front() وليس top().' },
          { en: 'forward_list models a singly linked list with O(1) push_front.', ar: 'forward_list تمثل قائمة مفردة بإضافة O(1) في البداية.' }
        ],
        depth: {
          title: 'عمق الامتحان: تتبع كود std::queue',
          paragraphs: [
            'queue<int> q; q.push(8); q.push(5); q.push(2); → q.front() = 8، و q.back() = 2. بعد q.pop(); يصبح q.front() = 5 و q.back() يظل 2.'
          ],
          formula: 'std::queue → push, pop, front, back, empty, size'
        },
        enPoints: ['std::queue exposes front() and back() — never top() (fixing the slide 84 typo).', 'std::forward_list implements a singly linked list supporting O(1) front operations.']
      },
      {
        explain: [
          'في C++ STL، الحاوية `std::priority_queue<int>` تكون **Max-Heap** افتراضياً (أكبر قيمة عند `top()`). لتحويلها إلى **Min-Priority Queue** (أصغر قيمة عند `top()`) نمرّر المقارن `greater<int>`: `priority_queue<int, vector<int>, greater<int>>`.',
          'وعند تخزين `struct` مخصص (مثل `Task` فيه `priority`)، نكتب Custom Comparator (`struct Cmp { bool operator()(const Task& a, const Task& b) { return a.priority < b.priority; } };`). لاحظ إن المقارن يرجّع `true` لما يكون `a` **أقل أولوية** من `b`!'
        ],
        points: [
          { term: 'Default = Max-PQ', desc: 'priority_queue<int> يضع أكبر عنصر عند top() باستخدام less<int> افتراضياً.' },
          { term: 'Min-PQ Syntax', desc: 'priority_queue<int, vector<int>, greater<int>> pq; يضع أصغر عنصر عند top().' },
          { term: 'Complexity', desc: 'push() و pop() بـ O(log n)، بينما top() بـ O(1).' }
        ],
        easyGuide: {
          title: 'تريكة عكس المقارن في priority_queue',
          analogy: 'افتكرها كده: `less` = Max-Heap (الكبير فوق)، و `greater` = Min-Heap (الصغير فوق) — عكس `std::sort`!',
          steps: [
            'أكبر قيمة فوق؟ اكتب priority_queue<int> pq;.',
            'أصغر قيمة فوق؟ اكتب priority_queue<int, vector<int>, greater<int>> pq;.',
            'مثال Min-PQ: أضفنا 30, 10, 50 → pq.top() يرجع 10.'
          ],
          shortcut: 'Default = Max-Heap | greater<int> = Min-Heap | push/pop = O(log n).'
        },
        notebook: [
          { en: 'std::priority_queue<int> is a max-heap by default.', ar: 'الأصل في std::priority_queue هو خروج الأكبر أولاً.' },
          { en: 'Use greater<int> with vector<int> for a min-priority queue.', ar: 'استخدم greater<int> للحصول على خروج الأصغر أولاً.' }
        ],
        depth: {
          title: 'عمق الامتحان: ليه لازم نكتب vector<int> في Min-PQ؟',
          paragraphs: [
            'لأن معامل القالب التالت هو الـ Comparator والتاني هو الـ Container! فما ينفعش تمرّر `greater<int>` كمعامل تاني؛ لازم تكتب التلاتة: `priority_queue<int, vector<int>, greater<int>>`.'
          ],
          formula: 'Min-PQ: std::priority_queue<int, std::vector<int>, std::greater<int>> pq;'
        },
        enPoints: ['std::priority_queue defaults to a max-heap using std::less.', 'Min-priority queues require specifying both container (vector<T>) and comparator (greater<T>).']
      },
      {
        explain: [
          'المصفوفة الديناميكية اليدوية في C++ تُحجز وقت التشغيل في الـ Heap بـ `int* a = new int[n];` ويجب تحريرها بـ **`delete[] a;`** (وليس `delete a;`) ثم ضبط `a = nullptr` لتجنب الـ Dangling Pointer.',
          'ميزة الـ Dynamic Array إنها تقبل حجماً `n` غير معروف وقت الـ Compile، لكنها بتحملك مسؤولية إدارة الذاكرة اليدوية (عكس `std::vector` الذي يديرها تلقائياً بـ RAII).'
        ],
        points: [
          { term: 'new[] ↔ delete[]', desc: 'كل حجز بـ new T[n] يجب أن يقابله delete[] ptr؛ استخدام delete فقط يسبب Undefined Behavior.' },
          { term: 'Memory Leak vs Dangling', desc: 'نسيان delete[] = Memory Leak | استخدام المؤشر بعد delete[] = Dangling Pointer.' },
          { term: 'Runtime Size', desc: 'بعكس Static Array، حجم new int[n] يمكن قراءته من المستخدم وقت التشغيل.' }
        ],
        easyGuide: {
          title: 'قاعدة الزوج المتطابق في الذاكرة',
          analogy: 'لو فتحت قوسين `[]` في `new`، لازم تقفلهم `[]` في `delete`!',
          steps: [
            'حجز عنصر واحد: `new int` ↔ `delete p;`.',
            'حجز مصفوفة: `new int[n]` ↔ `delete[] p;`.',
            'بعد التحرير: `p = nullptr;` أمان إضافي.'
          ],
          shortcut: 'new[] MUST match delete[] | prefer std::vector in modern C++.'
        },
        notebook: [
          { en: 'Always pair new T[n] with delete[] ptr to avoid undefined behavior.', ar: 'طابق دائماً new[] مع delete[] لتفادي السلوك غير المعرّف.' },
          { en: 'Set freed pointers to nullptr to prevent dangling pointer bugs.', ar: 'صفّر المؤشر بعد التحرير لمنع استخدامه مجدداً.' }
        ],
        depth: {
          title: 'عمق الامتحان: Stack Allocation vs Heap Allocation',
          paragraphs: [
            'المصفوفة العادية `int a[10];` تُحجز على الـ Stack وتتحرر تلقائياً بنهاية الـ Scope. أما `new int[n]` فتُحجز على الـ Heap وتظل محجوزة حتى تنادي `delete[]`.'
          ],
          formula: 'int* p = new int[n]; /* use p[i] */ delete[] p; p = nullptr;'
        },
        enPoints: ['Heap arrays allocated with new[] require matching delete[] deallocation.', 'Manual ownership risks memory leaks and dangling pointers, motivating std::vector.']
      },
      {
        explain: [
          'الحاوية `std::vector<T>` هي Dynamic Array ذكية تتوسع تلقائياً عند الامتلاء (غالباً بمضاعفة الـ `capacity`) وتدير الذاكرة أوتوماتيكياً. تفرّق دائماً بين **`size()`** (عدد العناصر الفعلية) و **`capacity()`** (المساحة المحجوزة قبل التوسّع القادم).',
          'العملية `push_back(x)` تكلفتها **Amortized O(1)** (و O(n) في أسوأ حالة عند إعادة الحجز والنسخ)، و `pop_back()` بـ **O(1)**، والوصول `v[i]` بـ **O(1)**، بينما `clear()` تجعل `size() == 0` مع إبقاء `capacity()` غالباً كما هي.'
        ],
        points: [
          { term: 'size() vs capacity()', desc: 'size = عدد العناصر الحالية | capacity = السعة المحجوزة حالياً (دائماً capacity >= size).' },
          { term: 'push_back / pop_back', desc: 'push_back = Amortized O(1) | pop_back = O(1) (لا تستدعيها على vector فارغ!).' },
          { term: 'v[i] vs v.at(i)', desc: 'v[i] بدون فحص حدود (أسرع)؛ v.at(i) يفحص الحدود ويرمي out_of_range عند الخطأ.' }
        ],
        easyGuide: {
          title: 'الفرق بين size و capacity زي شنطة السفر',
          analogy: 'الـ `capacity` هو عدد الهدوم اللي الشنطة تقدر تشيلها، والـ `size` هو عدد الهدوم اللي جواها فعلاً دلوقتي.',
          steps: [
            'v.push_back(5); v.push_back(9); → size=2.',
            'v.pop_back(); → يحذف 9 فيصبح size=1 والمتبقي [5].',
            'v.clear(); → size=0 لكن capacity غالباً تظل محجوزة.'
          ],
          shortcut: 'Always capacity >= size | push_back = Amortized O(1) | clear() keeps capacity.'
        },
        notebook: [
          { en: 'vector::size() is current count; capacity() is allocated storage (>= size).', ar: 'size عدد العناصر الفعلي، و capacity المساحة المحجوزة.' },
          { en: 'push_back is amortized O(1); pop_back and random access v[i] are O(1).', ar: 'الإضافة في النهاية O(1) متوسطة، والحذف من النهاية والوصول O(1).' }
        ],
        depth: {
          title: 'عمق الامتحان: لماذا push_back تكلفتها Amortized O(1)؟',
          paragraphs: [
            'معظم إضافات `push_back` تكتب مباشرة في الخانة الفارغة في O(1). نادراً لما `size == capacity`، يضاعف الـ `vector` السعة وينسخ العناصر في O(n)، لكن بتوزيع التكلفة على كل الإضافات يكون المتوسط O(1).'
          ],
          formula: 'v.size() <= v.capacity()  |  v.clear() → size=0, capacity unchanged'
        },
        enPoints: ['std::vector manages contiguous dynamic storage automatically with amortized O(1) push_back.', 'size() counts active elements while capacity() tracks allocated slots before reallocation.']
      }
    ],
    summary: {
      leadPoints: [
        'الـ Queue يعمل بـ FIFO (إضافة عند rear، حذف وقراءة عند front)؛ والـ Circular Queue يحل False Overflow باستخدام `% capacity`.',
        'في Linked Queue: احتفظ بـ front و rear معاً لضمان O(1)، وتذكّر تصفير rear = nullptr عند حذف آخر عقدة.',
        'في C++ STL: std::queue تستخدم front()/back() (تصحيح ص84: لا يوجد top()!)، و std::priority_queue هو Max-Heap افتراضياً.',
        'في std::vector: دائماً capacity >= size، و push_back بـ Amortized O(1)، ومع new[] نستخدم delete[] دائماً.'
      ],
      comparisons: [
        {
          title: 'مقارنة شاملة: Simple Queue vs Circular Queue vs Linked Queue vs Priority Queue',
          headers: ['وجه المقارنة', 'Simple Array', 'Circular Array', 'Linked Queue', 'Priority Queue (STL)'],
          rows: [
            ['قاعدة الخروج', 'FIFO', 'FIFO', 'FIFO', 'أعلى أولوية (Max افتراضياً)'],
            ['False Overflow', 'نعم (عند rear==cap-1)', 'لا (يلتف بـ % cap)', 'لا (ديناميكي)', 'لا (vector ديناميكي)'],
            ['تعقيد Enqueue/Push', 'O(1)', 'O(1)', 'O(1)', 'O(log n) (أو O(n) بقائمة مرتبة)'],
            ['تعقيد Dequeue/Pop', 'O(1)', 'O(1)', 'O(1)', 'O(log n) (أو O(1) بقائمة مرتبة)'],
            ['شرط الامتلاء', 'rear == cap - 1', '(rear+1)%cap == front', 'نفاد الـ RAM فقط', 'نفاد الـ RAM فقط'],
            ['دالة قراءة التالي (STL)', 'front()', 'front()', 'front()', 'top()']
          ]
        }
      ],
      formulas: [
        {
          title: 'معادلات Circular Array Queue (بداية -1)',
          lines: [
            'isEmpty(): front == -1',
            'isFull():  (rear + 1) % cap == front',
            'enqueue:   rear = (rear + 1) % cap; arr[rear] = x;',
            'dequeue:   if (front == rear) front = rear = -1; else front = (front + 1) % cap;'
          ],
          steps: [
            'في أول إضافة للطابور الفارغ اضبط front = rear = 0.',
            'عدد العناصر = ((rear - front + cap) % cap) + 1.'
          ]
        },
        {
          title: 'C++ STL Queue & Priority Queue & Vector',
          lines: [
            'std::queue<int> q; q.push(8); q.front(); q.back(); q.pop();',
            'std::priority_queue<int> maxPQ; // أكبر قيمة عند top()',
            'std::priority_queue<int, std::vector<int>, std::greater<int>> minPQ; // أصغر قيمة عند top()'
          ],
          steps: [
            'std::queue لا تملك top()؛ استخدم front().',
            'في Min-PQ يجب تمرير المعاملات الثلاثة بالترتيب.'
          ]
        }
      ],
      traps: [
        { title: 'فخ 1: قراءة q.top() في std::queue (خطأ سلايد 84)', badge: 'تصحيح مهم', points: ['std::queue لا تحتوي top() أصلاً.', 'الدالة الصحيحة هي q.front() و q.back().'] },
        { title: 'فخ 2: نسيان rear = nullptr عند حذف آخر عقدة في Linked Queue', badge: 'Dangling Pointer', points: ['إذا أصبح front == nullptr ولم تصفّر rear، سيشير rear لذاكرة محررة.', 'الصح: if (!front) rear = nullptr;.'] },
        { title: 'فخ 3: استخدام i <= rear لطباعة Circular Queue', badge: 'فخ Wrap-around', points: ['عندما يلتف الطابور يصبح front > rear، فتفشل الحلقة تماماً.', 'استخدم i = (i + 1) % cap وتوقف بعد طباعة rear.'] },
        { title: 'فخ 4: ظنّ أن std::priority_queue يخرج الأصغر افتراضياً', badge: 'فخ STL', points: ['الافتراضي في C++ هو Max-Heap (الأكبر فوق).', 'للأصغر فوق استخدم greater<int>.'] },
        { title: 'فخ 5: استخدام delete بدل delete[] لمصفوفة new[]', badge: 'Undefined Behavior', points: ['new int[n] يجب أن تُحرر بـ delete[] ptr.', 'في std::vector، clear() تصفّر size لكنها لا تقلّل capacity بالضرورة.'] }
      ]
    },
    quiz: [
      { q: 'إذا أضفنا 10 ثم 3 ثم 20 إلى Simple Queue (FIFO)، ما ترتيب الخروج؟', options: ['20 ثم 3 ثم 10', '3 ثم 10 ثم 20', '10 ثم 3 ثم 20', '20 ثم 10 ثم 3'], answer: 2, whyPoints: ['الطابور العادي يعمل بـ FIFO (أول داخل أول خارج) بغض النظر عن قيم العناصر.'] },
      { q: 'ما سبب مشكلة False Overflow في Simple Array Queue؟', options: ['تلف مؤشر front', 'وصول rear إلى capacity - 1 مع وجود خانات فارغة في البداية لا يمكن إعادة استخدامها', 'استخدام Modulo', 'زيادة عدد العقد في الـ Heap'], answer: 1, whyPoints: ['بعد عمليات dequeue تتقدم front وتترك خانات فارغة بالبداية، لكن rear لا يلتف فيتوقف الإدراج مبكراً.'] },
      { q: 'في Circular Array Queue سعته capacity = 6، إذا كان rear = 5 والطابور غير ممتلئ، ما قيمة rear بعد enqueue؟', options: ['6', '0', '1', '5'], answer: 1, whyPoints: ['rear = (5 + 1) % 6 = 0.'] },
      { q: 'في Circular Array Queue (بداية -1)، ما شرط الامتلاء الصحيح؟', options: ['rear == capacity - 1', 'front == rear', '(rear + 1) % capacity == front', 'front > rear'], answer: 2, whyPoints: ['يمتلئ الطابور الدائري عندما يكون الموضع الدائري التالي لـ rear هو نفسه front.'] },
      { q: 'في Circular Array Queue سعته 5، حالياً front = 4 و rear = 2 (غير فارغ). كم عدد العناصر في الطابور؟', options: ['2', '3', '4', '5'], answer: 2, whyPoints: ['الفهارس المشغولة هي: 4، 0، 1، 2 → أي 4 عناصر؛ وبالقانون: ((2 - 4 + 5) % 5) + 1 = 4.'] },
      { q: 'في Linked Queue، ماذا يجب أن نفعل بـ rear عند حذف العقدة الوحيدة في الطابور؟', options: ['نتركه كما هو', 'نضبط rear = nullptr مع front = nullptr', 'نضبط rear = head', 'نزيد rear بمقدار 1'], answer: 1, whyPoints: ['ترك rear يشير للعقدة المحذوفة يصنع Dangling Pointer ويسبب Crash عند الإضافة التالية.'] },
      { q: 'في Circular Linked Queue غير فارغ، أي علاقة يجب الحفاظ عليها دائماً بعد أي enqueue أو dequeue؟', options: ['front->next == nullptr', 'rear->next == nullptr', 'rear->next == front', 'front == rear'], answer: 2, whyPoints: ['في الطابور الدائري المرتبط، آخر عقدة يجب أن تشير دائماً لأول عقدة (rear->next == front).'] },
      { q: 'في Priority Queue مبنية على Sorted Linked List (أعلى أولوية عند head)، ما تعقيد enqueue و dequeue؟', options: ['enqueue O(1) و dequeue O(n)', 'enqueue O(n) و dequeue O(1)', 'كلاهما O(1)', 'كلاهما O(log n)'], answer: 1, whyPoints: ['الإدراج يبحث عن الموضع المرتب في O(n)، بينما الحذف يزيل head مباشرة في O(1).'] },
      { q: 'أي سطر C++ صحيح لقراءة أول عنصر سيخرج من std::queue<int> q؟', options: ['q.top()', 'q.peek()', 'q.front()', 'q[0]'], answer: 2, whyPoints: ['std::queue توفر front() و back() فقط؛ لا توجد top() (تصحيح خطأ سلايد 84) ولا فهرسة [].'] },
      { q: 'أضفنا 30 ثم 10 ثم 50 إلى std::priority_queue<int, vector<int>, greater<int>> pq;. ماذا يرجع pq.top()؟', options: ['50', '30', '10', '0'], answer: 2, whyPoints: ['المقارن greater<int> يحوّلها إلى Min-Priority Queue، فيكون أصغر عنصر (10) في القمة.'] },
      { q: 'ما الطريقة الصحيحة لتحرير مصفوفة حُجزت بـ int* a = new int[20];؟', options: ['delete a;', 'free(a);', 'delete[] a;', 'a.clear();'], answer: 2, whyPoints: ['كل حجز مصفوفة بـ new[] يجب تحريره بـ delete[] لتفادي Undefined Behavior.'] },
      { q: 'في std::vector<int> v، ما العلاقة الصحيحة دائماً بين v.size() و v.capacity()؟', options: ['size > capacity دائماً', 'capacity >= size دائماً', 'size == capacity دائماً', 'لا علاقة بينهما'], answer: 1, whyPoints: ['الـ capacity هي المساحة المحجوزة لاستيعاب العناصر الحالية والقادمة، لذا تكون دائماً أكبر من أو تساوي size.'] }
    ]
  };

  /* =========================================================================
   * LECTURE 6: Trees, Binary Trees, Traversals & BST (11 groups)
   * Explicitly notes: BST Deletion is NOT required this term.
   * ========================================================================= */
  R['6'] = {
    groups: [
      {
        explain: [
          'الشجرة (Tree) هي **Non-Linear Hierarchical Data Structure** تمثّل علاقات الأب والابن (Parent-Child) مثل هيكل الملفات والمجلدات، والهيكل الإداري للشركات، و DOM صفحات الويب.',
          'الشجرة العامة (General Tree) لا تقيّد عدد أبناء العقدة الواحدة، وتحتوي شجرة فيها `N` عقدة على **`N - 1` حافة (Edges)** بالضبط بدون أي دورات (Acyclic Connected Graph).'
        ],
        points: [
          { term: 'Hierarchical Non-Linear', desc: 'تمثّل التفرّع الطبيعي للعلاقات الهرمية بدلاً من التتابع الخطي.' },
          { term: 'N Nodes → N - 1 Edges', desc: 'قاعدة ذهبية: أي شجرة متصلة فيها N عقدة تحتوي دائماً N - 1 حافة، ولا تحتوي Cycles.' },
          { term: 'General vs Binary', desc: 'الشجرة العامة تسمح بأي عدد من الأطفال؛ الثنائية تقيّد كل عقدة بطفلين كحد أقصى.' }
        ],
        easyGuide: {
          title: 'الشجرة المقلوبة في علوم الحاسب',
          analogy: 'في البرمجة الشجرة مرسومة بالمقلوب: الجذر (`Root`) فوق خالص، والفروع والأوراق (`Leaves`) نازلة لتحت.',
          steps: [
            'ابدأ من عقدة واحدة فوق (Root) مالهاش أب.',
            'كل عقدة تانية ليها أب واحد بس (Unique Path from Root).',
            'عدّ الحواف: دايماً عدد العقد ناقص واحد (N - 1).'
          ],
          shortcut: 'Tree = Connected + Acyclic | Edges = N - 1 | Unique path from Root.'
        },
        notebook: [
          { en: 'A tree with N nodes always has exactly N - 1 edges and no cycles.', ar: 'الشجرة ذات N عقدة لها N - 1 حافة بالضبط بدون دورات.' },
          { en: 'General trees allow arbitrary branching; binary trees cap children at 2.', ar: 'الشجرة العامة لا تقيّد عدد الأطفال، والثنائية بحد أقصى طفلان.' }
        ],
        depth: {
          title: 'عمق الامتحان: متى لا يكون الشكل شجرة؟',
          paragraphs: [
            'أي شكل فيه دورة (Cycle)، أو عقدة لها أبَوان مختلفان، أو أجزاء منفصلة (Disconnected) لا يُعد شجرة. وجود مسار وحيد من الـ Root لكل عقدة هو التعريف المكافئ للشجرة المتجذرة.'
          ],
          formula: '|E| = |V| - 1   (for any non-empty Tree)'
        },
        enPoints: ['Trees model hierarchical parent-child relationships with no cycles.', 'An N-node tree always has exactly N - 1 edges and a unique path from root to every node.']
      },
      {
        explain: [
          'المصطلحات الأساسية في الشجرة: **Root** (أعلى عقدة، بلا أب)، **Parent & Child**، **Siblings** (إخوة لهم نفس الأب)، **Leaf / External Node** (عقدة بلا أطفال)، **Internal Node** (لها طفل واحد على الأقل)، **Ancestors & Descendants**، و **Subtree**.',
          'التعريف العودي للشجرة: كل عقدة في الشجرة هي نفسها Root لـ Subtree أصغر، وده السبب إن معظم خوارزميات الأشجار بتُكتب بـ Recursion في سطور قليلة.'
        ],
        points: [
          { term: 'Leaf vs Internal', desc: 'Leaf: عدد الأطفال = 0 | Internal: عدد الأطفال >= 1.' },
          { term: 'Siblings', desc: 'عقدتان تشتركان في نفس الـ Parent المباشر (وليس مجرد نفس المستوى!).' },
          { term: 'Ancestors & Descendants', desc: 'الأسلاف على المسار من العقدة صعوداً للجذر؛ الأحفاد كل العقد داخل الـ Subtree تحتها.' }
        ],
        easyGuide: {
          title: 'فخ الـ Siblings في الامتحان',
          analogy: 'أولاد العم في نفس الجيل (نفس الـ Level)، لكن مش إخوة (`Siblings`)! الإخوة لازم ليهم نفس الأب المباشر.',
          steps: [
            'ملهاش أب؟ → Root.',
            'ملهاش أطفال؟ → Leaf.',
            'نفس الأب المباشر؟ → Siblings.'
          ],
          shortcut: 'Siblings = Same Parent (NOT just same level!).'
        },
        notebook: [
          { en: 'Leaf has 0 children; internal node has >= 1 child.', ar: 'الورقة بلا أطفال، والعقدة الداخلية لها طفل على الأقل.' },
          { en: 'Siblings share the exact same parent node.', ar: 'الإخوة يشتركون في نفس الأب المباشر.' }
        ],
        depth: {
          title: 'عمق الامتحان: هل الـ Root ممكن يكون Leaf؟',
          paragraphs: [
            'نعم! في شجرة مكونة من عقدة واحدة فقط، الـ Root هو نفسه Leaf (لأنه بلا أطفال)، و depth = 0 و height = 0.'
          ],
          formula: 'Single-node tree: Root == Leaf, depth = 0, height = 0'
        },
        enPoints: ['Every non-root node has exactly one parent; leaves have zero children.', 'Siblings share the same parent, not merely the same depth.']
      },
      {
        explain: [
          'مقاييس الشجرة في سلايدات المحاضرة تُقاس **بعدد الحواف (Edges)** — ركّز جداً في الفرق ده! **Depth (عمق العقدة)** هو عدد الحواف من الـ Root نزولاً للعقدة (فـ `depth(root) = 0`).',
          '**Height (ارتفاع العقدة)** هو عدد الحواف على أطول مسار من العقدة نزولاً لأبعد ورقة تحتها (فـ `height(leaf) = 0`). أما **Degree العقدة** فهو عدد أطفالها المباشرين، و **Degree الشجرة** هو أكبر Degree بين عقدها.'
        ],
        points: [
          { term: 'Depth (Top-Down)', desc: 'عدد الحواف من الجذر إلى العقدة: depth(root) = 0.' },
          { term: 'Height (Bottom-Up)', desc: 'عدد الحواف لأبعد ورقة تحتها: height(leaf) = 0، و height(Tree) = height(root).' },
          { term: 'Degree', desc: 'درجة العقدة = عدد أطفالها المباشرين (الورقة درجتها 0).' }
        ],
        easyGuide: {
          title: 'عمرك ما تلخبط بين Depth و Height تاني',
          analogy: 'الـ **Depth** زي غطس في البحر (بتقيس من السطح/الجذر لتحت)، والـ **Height** زي طول عمارة (بتقيس من الأرض/الأوراق لفوق).',
          steps: [
            'مثال سلسلة: Root → A → B.',
            'depth: Root=0, A=1, B=2.',
            'height: B=0, A=1, Root=2.'
          ],
          shortcut: 'Depth from Root (root=0) | Height from Leaf (leaf=0) | Count EDGES!'
        },
        notebook: [
          { en: 'In CS200 slides, depth & height count edges: depth(root)=0, height(leaf)=0.', ar: 'العمق والارتفاع يُقاسان بعدد الحواف: عمق الجذر 0 وارتفاع الورقة 0.' },
          { en: 'Node degree = number of direct children; tree degree = max node degree.', ar: 'درجة العقدة عدد أطفالها، ودرجة الشجرة أكبر درجة بين العقد.' }
        ],
        depth: {
          title: 'عمق الامتحان: Height للشجرة الفارغة vs عقدة واحدة',
          paragraphs: [
            'بقياس الحواف: شجرة بها عقدة واحدة ارتفاعها `0`، والشجرة الفارغة ارتفاعها `-1` (عشان تظل المعادلة `height(node) = 1 + max(height(left), height(right))` شغالة صح!).'
          ],
          formula: 'height(null) = -1;  height(n) = 1 + max(height(n->left), height(n->right))'
        },
        enPoints: ['Depth counts edges downward from root (root=0); height counts edges to deepest leaf (leaf=0).', 'Node degree is its child count; tree degree is the maximum degree among all nodes.']
      },
      {
        explain: [
          'الـ **Binary Tree** هي شجرة فيها كل عقدة لها **طفلان بحد أقصى** (`left` و `right`)، والترتيب بين اليسار واليمين مهم (الطفل الأيسر يختلف عن الأيمن).',
          'فرق مصيري: **Binary Tree ≠ BST**! الـ Binary Tree قيد **شكلي فقط** (طفلان كحد أقصى) بدون أي شرط على القيم. أما الـ **BST** فهي Binary Tree مضاف إليها شرط ترتيب للقيم.'
        ],
        points: [
          { term: 'Node Structure', desc: 'struct Node { int data; Node* left; Node* right; };.' },
          { term: 'Binary Tree ≠ BST', desc: 'جذر 5 بيسار 20 ويمين 1 هي Binary Tree صالحة 100% لكنها ليست BST!' },
          { term: 'Max Nodes at Level L', desc: 'أقصى عدد عقد في المستوى L هو 2^L، وفي شجرة ارتفاعها h هو 2^(h+1) - 1.' }
        ],
        easyGuide: {
          title: 'الفرق بين Binary Tree و BST في جملة واحدة',
          analogy: 'كل BST هي Binary Tree، لكن مش كل Binary Tree هي BST (زي ما كل مربع مستطيل، بس مش كل مستطيل مربع).',
          steps: [
            'هل أي عقدة لها أكتر من طفلين؟ لو لأ → Binary Tree.',
            'هل كل اليسار أصغر من الأب وكل اليمين أكبر؟ لو آه → BST كمان.',
            'تمثيل C++: مؤشران left و right يبدآن بـ nullptr.'
          ],
          shortcut: 'Binary Tree = Shape (<= 2 children) | BST = Shape + Ordering.'
        },
        notebook: [
          { en: 'Binary tree limits each node to at most 2 children (left, right).', ar: 'الشجرة الثنائية تقيّد كل عقدة بطفلين كحد أقصى.' },
          { en: 'Max nodes at depth d is 2^d; total max for height h is 2^(h+1) - 1.', ar: 'أقصى عدد عقد عند عمق d هو 2^d والإجمالي 2^(h+1)-1.' }
        ],
        depth: {
          title: 'عمق الامتحان: أنواع خاصة للشجرة الثنائية',
          paragraphs: [
            'Full/Strict Binary Tree: كل عقدة لها 0 أو 2 طفل. Complete Binary Tree: كل المستويات ممتلئة ما عدا الأخير ويمتلئ من اليسار لليمين. Perfect Binary Tree: كل المستويات ممتلئة تماماً وعدد العقد = `2^(h+1) - 1`.'
          ],
          formula: 'Max nodes (level L) = 2^L  |  Max total nodes (height h) = 2^(h+1) - 1'
        },
        enPoints: ['Binary trees restrict child count to <= 2 without imposing value ordering.', 'Maximum nodes at depth L is 2^L, and 2^(h+1) - 1 across height h.']
      },
      {
        explain: [
          'مرور **Preorder (Root → Left → Right)** يزور الجذر أولاً (قبل فروعه)، ثم ينزل كامل الـ Left Subtree، ثم كامل الـ Right Subtree. الزمن **O(n)** لأن كل عقدة تُزار مرة واحدة بالضبط.',
          'ميزة Preorder العملية: يُستخدم لـ **نسخ شجرة (Cloning)** أو حفظها لإعادة بنائها، لأن الأب يظهر دائماً قبل أبنائه، كما يعطي **Prefix Expression** في أشجار التعبيرات.'
        ],
        points: [
          { term: 'Pre = Root First', desc: 'الترتيب: Visit(Root) → Preorder(Left) → Preorder(Right).' },
          { term: 'Base Case', desc: 'if (root == nullptr) return;.' },
          { term: 'Time & Space', desc: 'Time O(n) | Space O(h) على الـ Call Stack (O(log n) متوازنة، O(n) مائلة).' }
        ],
        easyGuide: {
          title: 'احفظ الثلاث مرّات من اسمهم الإنجليزي!',
          analogy: 'الكلمة كلها بتوصف «إمتى تزور الـ Root»: **Pre** = قبل، **In** = في النص، **Post** = بعد! والـ Left دايماً قبل الـ Right.',
          steps: [
            'Preorder: Root → Left → Right.',
            'أول عنصر في Preorder هو دائماً جذر الشجرة!',
            'مثال جذر A، يسار B، يمين C → A B C.'
          ],
          shortcut: 'Preorder = Root FIRST (Root-L-R) | First output = Root!'
        },
        notebook: [
          { en: 'Preorder (Root-Left-Right) visits parent before subtrees in O(n).', ar: 'Preorder يزور الجذر أولاً ثم اليسار ثم اليمين في O(n).' },
          { en: 'First element of preorder traversal is always the tree root.', ar: 'أول عنصر في ناتج Preorder هو دائماً جذر الشجرة.' }
        ],
        depth: {
          title: 'عمق الامتحان: كود Preorder في 4 سطور',
          paragraphs: [
            'تتبع Preorder على شجرة جذرها 50، يسارها 30 (بأطفال 20, 40)، ويمينها 70: 50 → 30 → 20 → 40 → 70.'
          ],
          formula: 'void preorder(Node* r){ if(!r) return; cout<<r->data; preorder(r->left); preorder(r->right); }'
        },
        enPoints: ['Preorder traverses Root → Left → Right in O(n) time and O(h) stack space.', 'The root always appears first in preorder output.']
      },
      {
        explain: [
          'مرور **Inorder (Left → Root → Right)** ينزل لأقصى اليسار أولاً، ثم يزور الجذر، ثم ينزل لليمين. الزمن **O(n)**.',
          'الخاصية الذهبية للامتحان: تطبيق **Inorder على أي BST صالحة يُخرج القيم مرتبة تصاعدياً (Ascending Sorted Order)** دائماً! أما على Binary Tree غير مرتبة فهو مجرد ترتيب زيارة.'
        ],
        points: [
          { term: 'In = Root in Middle', desc: 'الترتيب: Inorder(Left) → Visit(Root) → Inorder(Right).' },
          { term: 'BST Magic Property', desc: 'Inorder(BST) = Sorted Ascending! (وإذا عكست Right-Root-Left يعطي Descending).' },
          { term: 'Verification Tool', desc: 'للتأكد إن شجرة ما هي BST صالحة، افحص إن ناتج Inorder مرتّب تصاعدياً بلا تكرار.' }
        ],
        easyGuide: {
          title: 'Inorder على BST = ترتيب تصاعدي مضمون',
          analogy: 'لو معاك BST وعايز تتأكد من حلك في الامتحان، اكتب ناتج Inorder — لو طلع مترتب تصاعدي يبقى صح، لو فيه رقم مش في مكانه راجع حالاً!',
          steps: [
            'انزل شمال لحد ما توصل لـ nullptr.',
            'اطبع العقدة الحالية.',
            'انزل يمين وكرّر.'
          ],
          shortcut: 'Inorder = L-Root-R | Inorder(BST) = Sorted Ascending!'
        },
        notebook: [
          { en: 'Inorder (Left-Root-Right) yields ascending sorted order on any valid BST.', ar: 'مرور Inorder على BST يعطي القيم مرتبة تصاعدياً دائماً.' },
          { en: 'Time O(n), Call Stack Space O(h).', ar: 'التعقيد الزمني O(n) ومساحة الاستدعاء O(h).' }
        ],
        depth: {
          title: 'عمق الامتحان: كيف تحصل على ترتيب تنازلي من BST؟',
          paragraphs: [
            'بعكس Inorder إلى **Reverse Inorder (Right → Root → Left)**: نزور اليمين أولاً (الأكبر)، ثم الجذر، ثم اليسار (الأصغر).'
          ],
          formula: 'void inorder(Node* r){ if(!r) return; inorder(r->left); cout<<r->data; inorder(r->right); }'
        },
        enPoints: ['Inorder traverses Left → Root → Right in O(n) time.', 'On any valid BST, inorder traversal produces keys in strictly ascending order.']
      },
      {
        explain: [
          'مرور **Postorder (Left → Right → Root)** ينتظر الانتهاء من الفرعين قبل زيارة الجذر. لذلك آخر عنصر في Postorder هو دائماً **جذر الشجرة**! ويُستخدم عملياً في **حذف/تدمير الشجرة (Delete Tree)** (احذف الأبناء أولاً ثم الأب) وحساب **Postfix Expression**.',
          'بالمثل نكتب دالة عدّ العقد `node_count(r) = (!r) ? 0 : 1 + node_count(r->left) + node_count(r->right)` في **O(n)**، والبحث في Binary Tree عامة (غير مرتبة) قد يضطر لزيارة كل العقد في **O(n)**.'
        ],
        points: [
          { term: 'Post = Root Last', desc: 'الترتيب: Postorder(Left) → Postorder(Right) → Visit(Root).' },
          { term: 'Tree Deletion Use', desc: 'لا يمكنك delete root قبل حذف أبنائه، لذا Destructor الشجرة يستخدم Postorder.' },
          { term: 'Node Count Formula', desc: 'count(null) = 0 | count(r) = 1 + count(r->left) + count(r->right).' }
        ],
        easyGuide: {
          title: 'ليه حذف الشجرة لازم Postorder؟',
          analogy: 'لو قطعت غصن الشجرة من عند الجذر الأول، الأوراق هتقع وتضيع (Memory Leak)! لازم تحذف الأطفال الأول وبعدين الأب.',
          steps: [
            'Postorder: Left → Right → Root.',
            'آخر عنصر في Postorder هو الجذر دائماً.',
            'عدّ العقد: 1 + عدد اليسار + عدد اليمين.'
          ],
          shortcut: 'Postorder = L-R-Root | Last output = Root | Used for Tree Deletion!'
        },
        notebook: [
          { en: 'Postorder (Left-Right-Root) puts root last; ideal for freeing a tree.', ar: 'Postorder يضع الجذر أخيراً وهو الأنسب لتحرير الشجرة.' },
          { en: 'node_count(r) = r ? 1 + count(L) + count(R) : 0 in O(n).', ar: 'دالة عد العقد تجمع 1 مع عددي الفرعين في O(n).' }
        ],
        depth: {
          title: 'عمق الامتحان: مقارنة الأول والأخير في المرّات الثلاث',
          paragraphs: [
            'تذكّر: في Preorder الجذر **أول** عنصر. في Postorder الجذر **آخر** عنصر. في Inorder الجذر **بين** عناصر اليسار وعناصر اليمين.'
          ],
          formula: 'Pre: [Root, L..., R...] | In: [L..., Root, R...] | Post: [L..., R..., Root]'
        },
        enPoints: ['Postorder visits Left → Right → Root, placing the root last and enabling safe bottom-up deletion.', 'General binary tree search and node counting both require O(n) traversal.']
      },
      {
        explain: [
          'شجرة البحث الثنائية (**BST**) هي Binary Tree تحقق خاصية الترتيب في **كل عقدة**: جميع قيم الـ **Left Subtree** بالكامل أصغر من العقدة، وجميع قيم الـ **Right Subtree** بالكامل أكبر من العقدة (وفق قاعدة عدم التكرار في سلايدات المحاضرة).',
          '**تنبيه نطاق المنهج (هام للفاينل)**: سلايد 53 يذكر الحذف ضمن قائمة عمليات الـ BST، لكن **BST Deletion غير مطلوب هذا الترم** — ركّز طاقتك بالكامل على **BST Property, Search, Insert, والـ Traversals**.'
        ],
        points: [
          { term: 'Global Subtree Rule', desc: 'ليس فقط الابن المباشر! كل عقد الـ Left Subtree < Node، وكل عقد الـ Right Subtree > Node.' },
          { term: 'No Duplicates', desc: 'حسب السلايدات، القيم المكررة لا تُدرج في الـ BST.' },
          { term: 'Scope Note (BST Deletion)', desc: 'تنبيه: عملية BST Deletion غير مطلوبة في الفاينل هذا الترم؛ التركيز على Search و Insert و Traversals.' }
        ],
        easyGuide: {
          title: 'فخ الـ Subtree في التحقق من صحة BST',
          analogy: 'مش كفاية الابن الأيسر يكون أصغر من أبوه؛ لازم حفيد الابن الأيسر (حتى لو يمينه!) يفضل أصغر من الجد!',
          steps: [
            'مثال فخ: جذر 50، يساره 30، يمين الـ 30 هو 60.',
            'رغم إن 60 > 30، لكن 60 موجود في الـ Left Subtree لـ 50 وهو أكبر من 50 → ليست BST!',
            'أسرع فحص: اكتب Inorder — لو طلع 30, 60, 50 (غير مرتب) → ليست BST فوراً!'
          ],
          shortcut: 'ALL Left Subtree < Node < ALL Right Subtree | BST Deletion NOT required this term.'
        },
        notebook: [
          { en: 'BST invariant applies to entire left and right subtrees, not only direct children.', ar: 'شرط BST ينطبق على كامل الشجرة الفرعية اليسرى واليمنى وليس الابن المباشر فقط.' },
          { en: 'Note: BST deletion is NOT required this term; focus on search, insert, traversals.', ar: 'ملاحظة منهج: حذف عقد BST غير مطلوب هذا الترم.' }
        ],
        depth: {
          title: 'عمق الامتحان: بناء BST من التسلسل 50, 30, 70, 20, 40, 60, 80',
          paragraphs: [
            '50 جذر | 30 يسار 50 | 70 يمين 50 | 20 يسار 30 | 40 يمين 30 | 60 يسار 70 | 80 يمين 70. لو أضفنا 65: 65>50 (يمين) → 65<70 (يسار) → 65>60 (يمين 60).'
          ],
          formula: 'BST Valid ⇔ Inorder traversal is strictly increasing'
        },
        midQuiz: {
          q: 'في شجرة جذرها 50، الابن الأيسر 30، والابن الأيمن لـ 30 هو 55. هل هذه الشجرة BST صالحة؟',
          options: ['نعم، لأن 30 < 50 و 55 > 30', 'لا، لأن 55 يقع في الـ Left Subtree للجذر 50 رغم أن 55 > 50', 'نعم، بشرط عدم وجود ابن أيمن لـ 50', 'لا، لأن 50 عدد زوجي'],
          answer: 1,
          why: 'شرط الـ BST يشمل الـ Subtree بالكامل: كل عقدة على يسار 50 يجب أن تكون أصغر من 50، و 55 تكسر الشرط.'
        },
        enPoints: ['Every key in a node’s left subtree must be strictly less, and every key in its right subtree strictly greater.', 'Scope note: BST deletion is NOT required this term; master Search, Insert, and Traversals.']
      },
      {
        explain: [
          'البحث والإدراج في BST يبدآن من الـ Root وفي كل خطوة يستبعدان نصف الشجرة الآخر بمقارنة واحدة، لذا التعقيد الزمني هو **O(h)** حيث `h` هو ارتفاع الشجرة.',
          'انتبه للفخ القاتل: تعقيد BST **ليس O(log n) دائماً**! يكون **O(log n)** فقط إذا كانت الشجرة **متوازنة (Balanced)**، لكنه يتدهور إلى **O(n)** في أسوأ حالة (Skewed / Degenerate Tree) لو أُدخلت البيانات مرتبة (مثل `1, 2, 3, 4, 5`).'
        ],
        points: [
          { term: 'True Complexity = O(h)', desc: 'أفضل/متوسط حالة (Balanced): O(log n) | أسوأ حالة (Skewed): O(n).' },
          { term: 'Sorted Input Trap', desc: 'إدخال بيانات مرتبة تصاعدياً أو تنازلياً يحوّل BST العادية لسلسلة تشبه Linked List!' },
          { term: 'New Node Placement', desc: 'الإدراج في BST يضيف العقدة الجديدة دائماً كـ Leaf في أول موضع nullptr مناسب.' }
        ],
        easyGuide: {
          title: 'إمتى BST تبقى O(log n) وإمتى تبقى O(n)؟',
          analogy: 'لو الشجرة متفرعة يمين وشمال بالتساوي (Balanced)، كل خطوة ترمي نص البيانات (`O(log n)`). لو كلها مايلة على جنب واحد (Skewed)، بقت Linked List بالظبط (`O(n)`).',
          steps: [
            'اسأل نفسك: هل السؤال قال «Balanced BST»؟ → O(log n).',
            'هل قال «Worst-case BST» أو «Sorted input»؟ → O(n).',
            'الإجابة الأدق والأشمل دائماً: O(h).'
          ],
          shortcut: 'BST Search/Insert = O(h) → Balanced: O(log n) | Skewed (worst): O(n).'
        },
        notebook: [
          { en: 'BST search and insert run in O(h): O(log n) balanced, O(n) skewed worst case.', ar: 'تعقيد البحث والإدراج O(h): يكون O(log n) متوازنة و O(n) مائلة.' },
          { en: 'Inserting sorted keys builds a degenerate linear BST of height n - 1.', ar: 'إدخال قيم مرتبة يبني شجرة مائلة خطية بارتفاع n - 1.' }
        ],
        depth: {
          title: 'عمق الامتحان: مقارنة البحث في Binary Tree عامة vs BST',
          paragraphs: [
            'في Binary Tree عادية (غير مرتبة)، لازم تبحث في الفرعين (Left و Right) → دايماً O(n). في BST، تختار فرعاً واحداً فقط بناءً على المقارنة → O(h).'
          ],
          formula: 'Balanced h = O(log n)  |  Skewed h = n - 1 = O(n)'
        },
        enPoints: ['BST search and insertion take O(h), which is O(log n) when balanced and O(n) when skewed.', 'Inserting already-sorted input produces a degenerate O(n)-height tree.']
      },
      {
        explain: [
          'عند تتبع إدراج قيمة جديدة في BST (مثل إدراج `40` في شجرة جذرها `100` ويسارها `20` ويمينه `30`): نبدأ من الـ Root ونمشي مساراً واحداً فقط حسب المقارنة (`<` يسار، `>` يمين) حتى نصل لفرع `nullptr` فنربط العقدة الجديدة هناك.',
          'ملاحظة مهمة: الإدراج في BST العادية **لا يعيد ترتيب** العقد الموجودة؛ كل الروابط القديمة تظل كما هي، والعقدة الجديدة تصبح **Leaf**.'
        ],
        points: [
          { term: 'Trace 40 in (100→20→30)', desc: '40 < 100 (يسار) → 40 > 20 (يمين) → 40 > 30 (يمين فارغ) ⇒ ابن أيمن لـ 30.' },
          { term: 'Existing Links Unchanged', desc: 'الإدراج يضيف رابطة واحدة فقط عند الأب المباشر للـ Leaf الجديدة.' },
          { term: 'Order Sensitivity', desc: 'ترتيب إدخال نفس القيم يغيّر شكل الشجرة وارتفاعها (أول قيمة هي دائماً الجذر!).' }
        ],
        easyGuide: {
          title: 'قاعدة تتبع الإدراج في 3 خطوات',
          analogy: 'زي الكرة اللي بتدحرجها من فوق الجذر: أصغر روح شمال، أكبر روح يمين، وأول مكان فاضي اقف فيه.',
          steps: [
            'قارن القيمة بالجذر: أصغر → Left، أكبر → Right.',
            'كرّر عند كل عقدة تقابلها.',
            'أول ما تلاقي nullptr، اربط العقدة الجديدة هناك كـ Leaf.'
          ],
          shortcut: 'First inserted key = Root | Every newly inserted key starts as a Leaf.'
        },
        notebook: [
          { en: 'BST insertion always attaches the new key as a leaf at the first matching nullptr.', ar: 'الإدراج في BST يربط العقدة الجديدة دائماً كورقة في أول مكان فارغ مناسب.' },
          { en: 'Insertion order determines tree shape and height.', ar: 'ترتيب الإدخال يحدد شكل الشجرة وارتفاعها.' }
        ],
        depth: {
          title: 'عمق الامتحان: كيف تكتب Recursive BST Insert؟',
          paragraphs: [
            'الدالة تعيد `Node*`: إذا `root == nullptr` ترجع `new Node(val)`؛ إذا `val < root->data` تكتب `root->left = insert(root->left, val)`؛ وإذا `val > root->data` تكتب `root->right = insert(root->right, val)` ثم `return root;`.'
          ],
          formula: 'Node* insert(Node* r, int x){ if(!r) return new Node(x); if(x<r->data) r->left=insert(r->left,x); else if(x>r->data) r->right=insert(r->right,x); return r; }'
        },
        enPoints: ['BST insertion follows a single root-to-leaf path and attaches the new node as a leaf.', 'Existing links are never rearranged; input order governs resulting tree height.']
      },
      {
        explain: [
          'تطبيق الـ Traversals الثلاثة (`Preorder`, `Inorder`, `Postorder`) على BST هو أكثر سؤال عملي مضمون في الفاينل: يعطيك تسلسل أرقام، يطلب بناء الـ BST، ثم كتابة المخرجات الثلاثة.',
          'أفضل طريقة للمراجعة الذاتية في لجنة الامتحان: بعد ما تكتب الثلاث مخرجات، راجع 3 علامات: (1) أول رقم في Preorder هو الجذر، (2) آخر رقم في Postorder هو الجذر، (3) ناتج Inorder مرتّب تصاعدياً 100%.'
        ],
        points: [
          { term: '3-Point Self-Check', desc: 'Pre[0] == Root | Post[last] == Root | Inorder == Strictly Sorted Ascending.' },
          { term: 'All Same Count', desc: 'الثلاثة يطبعون نفس عدد العقد n بالظبط بدون تكرار أو نقصان.' },
          { term: 'Reconstructability Note', desc: 'Inorder + Preorder (أو Inorder + Postorder) يحددان الشجرة الثنائية بشكل وحيد.' }
        ],
        easyGuide: {
          title: 'اختبار التحقق السريع في اللجنة',
          analogy: 'قبل ما تنقل للسؤال اللي بعده، اعمل الـ 3 checks دول في 5 ثواني وتضمن الدرجة الكاملة.',
          steps: [
            'تأكد إن عدد الأرقام في Pre و In و Post متساوي.',
            'تأكد إن الجذر أول رقم في Pre وآخر رقم في Post.',
            'تأكد إن Inorder طالع مترتب تصاعدي من غير أي غلطة.'
          ],
          shortcut: 'Pre[0] = Root | Post[end] = Root | Inorder = Sorted!'
        },
        notebook: [
          { en: 'Cross-check: Preorder starts with root, Postorder ends with root, Inorder is sorted.', ar: 'تحقق: Preorder يبدأ بالجذر، Postorder ينتهي بالجذر، Inorder مرتب تصاعدياً.' }
        ],
        depth: {
          title: 'عمق الامتحان: مثال كامل (8, 3, 10, 1, 6, 14)',
          paragraphs: [
            'الشجرة: 8 جذر؛ يسار 3 (يساره 1، يمينه 6)؛ يمين 10 (يمينه 14).',
            'Preorder: 8, 3, 1, 6, 10, 14 | Inorder: 1, 3, 6, 8, 10, 14 (مرتب!) | Postorder: 1, 6, 3, 14, 10, 8.'
          ],
          formula: '8,3,10,1,6,14 → Pre: 8 3 1 6 10 14 | In: 1 3 6 8 10 14 | Post: 1 6 3 14 10 8'
        },
        enPoints: ['Verify BST traversal answers using root position in Pre/Post and sortedness in Inorder.']
      }
    ],
    summary: {
      leadPoints: [
        'الشجرة غير خطية وهرمية: N عقدة ↔ N - 1 حافة بلا دورات؛ والـ Depth (من الجذر=0) و Height (من الورقة=0) يُقاسان بالحواف.',
        'Preorder (Root-L-R) للنسخ، Inorder (L-Root-R) يعطي ترتيباً تصاعدياً في BST، و Postorder (L-R-Root) لحذف الشجرة.',
        'تعقيد البحث والإدراج في BST هو O(h): يكون O(log n) في الشجرة المتوازنة ويتدهور إلى O(n) في الشجرة المائلة (مدخلات مرتبة).',
        'تنبيه نطاق المنهج: BST Deletion غير مطلوب هذا الترم؛ ركّز على BST Property و Search و Insert و Traversals.'
      ],
      comparisons: [
        {
          title: 'مقارنة شاملة: Preorder vs Inorder vs Postorder & Binary Tree vs BST',
          headers: ['وجه المقارنة', 'Preorder', 'Inorder', 'Postorder'],
          rows: [
            ['ترتيب الزيارة', 'Root → Left → Right', 'Left → Root → Right', 'Left → Right → Root'],
            ['موقع الجذر في الناتج', 'أول عنصر دائماً', 'بين اليسار واليمين', 'آخر عنصر دائماً'],
            ['الاستخدام الأشهر', 'نسخ الشجرة / Prefix', 'ترتيب BST تصاعدياً / Infix', 'حذف الشجرة / Postfix'],
            ['التعقيد الزمني', 'O(n)', 'O(n)', 'O(n)'],
            ['مساحة الـ Call Stack', 'O(h) (O(log n)..O(n))', 'O(h) (O(log n)..O(n))', 'O(h) (O(log n)..O(n))']
          ]
        }
      ],
      formulas: [
        {
          title: 'BST Search و BST Insert و Traversals في C++',
          lines: [
            'bool search(Node* r, int k) { if (!r) return false; if (r->data == k) return true; return k < r->data ? search(r->left, k) : search(r->right, k); }',
            'Node* insert(Node* r, int k) { if (!r) return new Node(k); if (k < r->data) r->left = insert(r->left, k); else if (k > r->data) r->right = insert(r->right, k); return r; }',
            'int count(Node* r) { return !r ? 0 : 1 + count(r->left) + count(r->right); }'
          ],
          steps: [
            'في BST Search اختر فرعاً واحداً فقط (Left أو Right) لتحقيق O(h).',
            'الإدراج يربط العقدة الجديدة دائماً كـ Leaf عند أول nullptr.'
          ]
        }
      ],
      traps: [
        { title: 'فخ 1: «بحث BST دائماً O(log n)»', badge: 'فخ Big-O', points: ['غلط! التعقيد الحقيقي O(h).', 'مع مدخلات مرتبة تتحول لـ Skewed Tree ويصبح الزمن O(n).'] },
        { title: 'فخ 2: الخلط بين Binary Tree و BST', badge: 'فخ تعريفي', points: ['Binary Tree شرطها طفلان كحد أقصى فقط.', 'BST تضيف شرط الترتيب على كامل الـ Left و Right Subtrees.'] },
        { title: 'فخ 3: فحص الابن المباشر فقط في BST', badge: 'فخ شجرة', points: ['كل الـ Left Subtree يجب أن يكون أصغر من الجذر، وليس الابن المباشر فقط.', 'استخدم Inorder للتحقق الفوري.'] },
        { title: 'فخ 4: الخلط بين Depth و Height', badge: 'فخ قياس', points: ['Depth من الجذر لتحت (root=0) | Height من الورقة لفوق (leaf=0).', 'في سلايدات المادة القياس بعدد الحواف (Edges).'] },
        { title: 'فخ 5: BST Deletion في نطاق الفاينل', badge: 'تنبيه نطاق', points: ['BST Deletion غير مطلوب هذا الترم حسب التوجيهات.', 'ركّز على البناء والبحث والإدراج والمرّات الثلاث.'] }
      ]
    },
    quiz: [
      { q: 'كم عدد الحواف (Edges) في أي شجرة متصلة تحتوي على 15 عقدة؟', options: ['15', '14', '16', '30'], answer: 1, whyPoints: ['أي شجرة فيها N عقدة تحتوي بالضبط N - 1 حافة = 14 حافة.'] },
      { q: 'في سلسلة Root → A → B → C (بقياس الحواف في المحاضرة)، ما depth(A) و height(A)؟', options: ['depth=1, height=1', 'depth=1, height=2', 'depth=2, height=1', 'depth=0, height=3'], answer: 1, whyPoints: ['من Root إلى A حافة واحدة (depth=1)، ومن A إلى الورقة C حافتان (height=2).'] },
      { q: 'ما أقصى عدد عقد يمكن وجوده في شجرة ثنائية ارتفاعها h = 3 (بقياس الحواف، الجذر عند مستوى 0)؟', options: ['7', '8', '15', '16'], answer: 2, whyPoints: ['أقصى عدد عقد = 2^(h+1) - 1 = 2^4 - 1 = 15 (المستويات 1 + 2 + 4 + 8).'] },
      { q: 'أي عبارة صحيحة عن العلاقة بين Binary Tree و BST؟', options: ['كل Binary Tree هي BST', 'كل BST هي Binary Tree، وليس العكس', 'الـ BST تسمح بـ 3 أطفال للعقدة', 'لا علاقة بينهما'], answer: 1, whyPoints: ['الـ BST هي حالة خاصة من Binary Tree تضيف قيد ترتيب القيم على الـ Subtrees.'] },
      { q: 'أي مرور (Traversal) على BST صالحة يضمن إخراج القيم مرتبة تصاعدياً؟', options: ['Preorder', 'Inorder', 'Postorder', 'Level-order'], answer: 1, whyPoints: ['مرور Inorder (Left → Root → Right) يزور الأصغر ثم العقدة ثم الأكبر، فيعطي ترتيباً تصاعدياً.'] },
      { q: 'أي مرور يُستخدم لتحرير وحذف جميع عقد شجرة ديناميكية من الذاكرة بأمان؟', options: ['Preorder', 'Inorder', 'Postorder', 'أي مرور عشوائي'], answer: 2, whyPoints: ['Postorder (Left → Right → Root) يحذف الأطفال قبل حذف الأب، فيمنع فقدان مؤشرات الأطفال.'] },
      { q: 'أُدخلت القيم 50, 30, 70, 20, 40, 60, 80 بالترتيب في BST فارغة. أين تُدرج القيمة 65؟', options: ['الابن الأيسر لـ 60', 'الابن الأيمن لـ 60', 'الابن الأيسر لـ 80', 'الابن الأيمن لـ 40'], answer: 1, whyPoints: ['مسار المقارنة: 65>50 (يمين) → 65<70 (يسار) → 65>60 (يمين 60 الفارغ).'] },
      { q: 'لشجرة BST جذرها 8، يسارها 3 (بأطفال 1 و 6)، ويمينها 10. ما ناتج Postorder؟', options: ['8 3 1 6 10', '1 3 6 8 10', '1 6 3 10 8', '10 8 6 3 1'], answer: 2, whyPoints: ['Postorder (L-R-Root): يسار 3 هو 1، يمين 3 هو 6، ثم 3، ثم يمين 8 هو 10، وأخيراً الجذر 8 → 1 6 3 10 8.'] },
      { q: 'ما أسوأ تعقيد زمني للبحث في BST غير متوازنة (عند إدخال 1, 2, 3, ..., n بالترتيب)؟', options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'], answer: 2, whyPoints: ['الإدخال المرتب يحوّل BST إلى سلسلة خطية بارتفاع n - 1، فيصبح البحث O(n).'] },
      { q: 'ما التعقيد الزمني لدالة node_count(root) التي تعدّ جميع عقد شجرة ثنائية؟', options: ['O(1)', 'O(log n)', 'O(n)', 'O(n^2)'], answer: 2, whyPoints: ['يجب زيارة كل عقدة مرة واحدة بالضبط لعدّها، إذن الزمن O(n).'] },
      { q: 'في شجرة فيها جذر 20، ابنه الأيسر 10، وابن الـ 10 الأيمن هو 25. هل هي BST صالحة؟', options: ['نعم لأن 25 > 10', 'لا لأن 25 في الـ Left Subtree لـ 20 وهو أكبر من 20', 'نعم لأنها شجرة ثنائية', 'لا لأن 25 عدد فردي'], answer: 1, whyPoints: ['شرط BST يشمل كامل الشجرة الفرعية اليسرى؛ وجود 25 (>20) على يسار 20 يكسر خاصية BST.'] },
      { q: 'عند إدراج قيمة جديدة غير مكررة في BST، أين توضع العقدة الجديدة دائماً؟', options: ['كجذر جديد للشجرة', 'كـ Leaf في أول فرع nullptr مناسب على مسار البحث', 'دائماً كابن أيسر لأصغر عقدة', 'تعيد تدوير الشجرة بالكامل'], answer: 1, whyPoints: ['الإدراج في BST العادية لا يغيّر الروابط القائمة، بل يضيف العقدة الجديدة كـ Leaf في موضعها الصحيح.'] }
    ]
  };
})();
