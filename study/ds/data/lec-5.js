/* Data Structures (CS213 / CS200) — Lecture 5: Queues, Priority Queues & STL */
(function (root) {
  'use strict';

  root.DS_SLIDE_LESSONS = root.DS_SLIDE_LESSONS || {};
  root.DS_SLIDE_LESSONS['5'] = {
    id: '5',
    courseId: 'data-structure',
    badgeCode: 'CS213 · LEC 05',
    kicker: 'DATA STRUCTURES · LECTURE 05',
    title: 'المحاضرة 5: الطوابير و Priority Queue و STL',
    subtitle: 'شرح كامل لكل سلايدات المحاضرة الخامسة (101 سلايد): Simple Queue, Circular Queue, Priority Queue, Deque، ومكتبة STL و Vector مع أكواد C++ حرفية ومواضع الامتحان.',
    sourceFile: 'DS_Lec05_Queues_PQ_STL.pdf',
    pdfPath: 'materials/ds/DS_Lec05_Queues_PQ_STL.pdf',
    slideBasePath: 'materials/slides/ds-lec5',
    sections: [
      { id: 'intro', title: '1. مقدمة وأنواع Queues', from: 1, to: 13 },
      { id: 'simple', title: '2. Simple Queue (Array & LL)', from: 14, to: 38 },
      { id: 'circular', title: '3. Circular Queue (Array & LL)', from: 39, to: 61 },
      { id: 'pq', title: '4. Priority Queue', from: 62, to: 73 },
      { id: 'stl', title: '5. مقدمة STL وأكوادها', from: 74, to: 88 },
      { id: 'vector', title: '6. STL Vector والذاكرة الديناميكية', from: 89, to: 101 }
    ],
    slides: [
      { num: 1, title: 'مقدمة المحاضرة 5: الطوابير (Queues)', enTitle: 'Data structures CS 200 — Lecture 5: Queues', explanation: ['المحاضرة الخامسة بتغطي **الطابور (`Queue`)** بأنواعه الأربعة، وبعدين بتدخلنا في **مكتبة القوالب القياسية في C++ (`STL`)** و**`Vector`** والذاكرة الديناميكية.'], notebook: { title: 'Lecture 5 Overview:', lines: [{ en: 'Queues (Simple, Circular, Priority, Deque) + C++ STL + Dynamic Arrays/Vector.', ar: 'الطوابير بأنواعها + STL + المصفوفات الديناميكية Vector.' }] } },
      {
        num: 2, title: 'أجندة المحاضرة (Agenda)', enTitle: 'AGENDA',
        explanation: ['خريطة المحاضرة مقسمة إلى 8 أقسام متدرجة من تعريف الطابور لحد `STL Vector`:'],
        points: [
          { term: '5.1 What is a Queue?', desc: 'تعريف الطابور ومبدأ FIFO.' },
          { term: '5.2 Types of Queues', desc: 'Simple, Circular, Priority, Deque.' },
          { term: '5.3 Simple Queue Implementation', desc: 'التنفيذ باستخدام Array و Linked List.' },
          { term: '5.4 Circular Queue Implementation', desc: 'حل مشكلة المساحة المهدرة بالزيادة الدائرية.' },
          { term: '5.5 Priority Queue Implementation', desc: 'ترتيب العناصر حسب الأولوية وليس وقت الوصول.' },
          { term: '5.6 Introduction to STL', desc: 'Containers, Iterators, Algorithms.' },
          { term: '5.7 STL Operations', desc: 'أكواد C++ جاهزة لـ `forward_list`, `stack`, `queue`, `priority_queue`.' },
          { term: '5.8 STL Vector (Dynamic Arrays)', desc: 'المصفوفات الديناميكية `new/delete[]`, destructors, و `std::vector`.' }
        ],
        notebook: { title: 'Agenda:', lines: [{ en: 'Queues -> Simple -> Circular -> Priority -> STL -> Vector.', ar: 'الطوابير ← البسيط ← الدائري ← الأولوية ← STL ← Vector.' }] }
      },
      { num: 3, title: 'مدخل بصري: A QUEUE', enTitle: 'A QUEUE', explanation: ['صورة توضيحية بتعرف فكرة الطابور: اللي يدخل الأول يطلع الأول (**FIFO**).'], notebook: { title: 'Queue Idea:', lines: [{ en: 'First In, First Out (FIFO).', ar: 'الداخل أولاً يخرج أولاً.' }] } },
      {
        num: 4, title: 'ما هو الطابور؟ (5.1 What is a Queue?)', enTitle: '5.1. WHAT IS A QUEUE?',
        explanation: ['عكس الـ Stack اللي كان الإدخال والحذف من طرف واحد (`top`)، الطابور شغال على **طرفين مختلفين**:'],
        points: [
          { term: 'Queue is a linear data structure in which the insertion and deletion operations are performed at two different ends.', desc: 'الطابور هيكل بيانات **خطي** الإدخال والحذف فيه بيحصلوا عند **طرفين مختلفين**.' },
          { term: 'The insertion operation is performed at a position known as "rear".', desc: 'الإضافة (**insertion / enqueue**) بتحصل من الطرف الخلفي واسمه **`rear`**.' },
          { term: 'The deletion operation is performed at a position known as "front".', desc: 'الحذف (**deletion / dequeue**) بيحصل من الطرف الأمامي واسمه **`front`**.' }
        ],
        notebook: { title: 'Queue Ends:', lines: [{ en: 'Insert at rear; Delete from front.', ar: 'الإضافة من rear والحذف من front.' }] }
      },
      { num: 5, title: 'مخطط طرفي الطابور (Front & Rear)', enTitle: 'A QUEUE', explanation: ['رسمة بتثبّت أماكن `front` (مخرج البيانات) و`rear` (مدخل البيانات).'], notebook: { title: 'Front vs Rear:', lines: [{ en: 'front = exit (dequeue), rear = entry (enqueue).', ar: 'front للخروج و rear للدخول.' }] } },
      {
        num: 6, title: 'مبدأ الطابور: FIFO (First In First Out)', enTitle: 'PRINCIPLE',
        explanation: ['القاعدة الذهبية اللي بتميّز أي Queue عن أي Stack:'],
        points: [
          { term: 'FIFO (First In First Out) principle.', desc: 'أول عنصر يدخل الطابور هو أول عنصر يخرج منه — عكس الـ Stack اللي كان **LIFO**.' }
        ],
        examSpot: { tag: 'Compare with Stack', items: [{ en: 'Stack = LIFO (1 end: top) | Queue = FIFO (2 ends: front & rear).', ar: 'مقارنة أساسية: `Stack` طرف واحد **`LIFO`**، و`Queue` طرفين **`FIFO`**!' }] },
        notebook: { title: 'FIFO Principle:', lines: [{ en: 'First In First Out (FIFO).', ar: 'الداخل أولاً يخرج أولاً.' }] }
      },
      { num: 7, title: 'فاصل: أنواع الطوابير (5.2 Types of Queues)', enTitle: '5.2. TYPES OF THE QUEUES', explanation: ['أربعة أنواع رئيسية للـ Queue هنتعرف على كل واحد فيهم بالتفصيل في السلايدات الجاية.'], notebook: { title: 'Section 5.2:', lines: [{ en: '4 types: Simple, Circular, Priority, Deque.', ar: '4 أنواع: بسيط، دائري، أولوية، مزدوج الطرفين.' }] } },
      {
        num: 8, title: '1. الطابور البسيط (Simple Queue)', enTitle: '1. Simple Queue',
        explanation: ['أبسط صور الطابور:'],
        points: [
          { term: 'Operates on FIFO principle: elements added to the rear and removed from the front.', desc: 'الإضافة من `rear` والحذف من `front` بمبدأ FIFO.' },
          { term: 'Most basic form of a queue used for sequential data processing.', desc: 'أبسط شكل للطابور لمعالجة البيانات بالتسلسل.' }
        ],
        notebook: { title: 'Simple Queue:', lines: [{ en: 'Basic FIFO: enqueue at rear, dequeue at front.', ar: 'طابور خطي بسيط FIFO.' }] }
      },
      {
        num: 9, title: '2. الطابور الدائري (Circular Queue)', enTitle: '2. Circular Queue',
        explanation: ['حل مشكلة المساحات الفاضية الضائعة في الطابور البسيط:'],
        points: [
          { term: 'More efficient version of the simple queue; uses a circular structure to utilize memory optimally.', desc: 'نسخة أكتر كفاءة بتستغل الذاكرة بشكل أمثل بدل ما تسيب خانات فاضية في الأول.' },
          { term: 'When rear reaches the end of the array and there is space at the beginning, it can wrap around and use this space.', desc: 'لما `rear` يوصل آخر المصفوفة وفي مكان فاضي في الأول، بيلف (**wrap around**) ويكمل تخزين من البداية.' }
        ],
        notebook: { title: 'Circular Queue:', lines: [{ en: 'Wraps around when rear hits end to reuse freed front slots.', ar: 'يلتف للبداية لاستغلال الخانات الفارغة.' }] }
      },
      {
        num: 10, title: '3. طابور الأولوية (Priority Queue)', enTitle: '3. Priority Queue',
        explanation: ['مش دايماً اللي جه الأول هو الأهم!'],
        points: [
          { term: 'Elements are not necessarily dequeued in the order they were enqueued.', desc: 'العناصر مش بتخرج بالضرورة حسب ترتيب دخولها.' },
          { term: 'Each element is associated with a priority, and the element with the highest priority is dequeued first.', desc: 'كل عنصر ليه **أولوية (`priority`)**، والأعلى أولوية هو اللي بيخرج الأول.' },
          { term: 'Often implemented using heaps to allow efficient priority-based retrieval.', desc: 'غالباً بتتبني باستخدام **Heaps** عشان السحب والإضافة يبقوا سريعين (`O(log n)`).' }
        ],
        notebook: { title: 'Priority Queue:', lines: [{ en: 'Highest priority leaves first; often backed by a Heap.', ar: 'الأعلى أولوية يخرج أولاً؛ يُبنى غالباً بـ Heap.' }] }
      },
      {
        num: 11, title: '4. الطابور مزدوج الطرفين (Double-Ended Queue / Deque)', enTitle: '4. Double-Ended Queue (Deque)',
        explanation: ['الـ **Deque** (تُنطق *ديك*) بيديك مرونة كاملة من الطرفين:'],
        points: [
          { term: 'Allows insertion and removal of elements from both the front and the rear of the queue.', desc: 'يسمح بالإضافة والحذف من **`front` و `rear` معاً**.' },
          { term: 'Example: A list of recently used documents or applications where you can add/remove from either end.', desc: 'مثال: قائمة الملفات أو التطبيقات المفتوحة مؤخراً.' }
        ],
        notebook: { title: 'Deque:', lines: [{ en: 'Insert and remove from BOTH front and rear.', ar: 'إضافة وحذف من الطرفين.' }] }
      },
      {
        num: 12, title: 'العمليات الأساسية على الطابور (Operations on a Queue)', enTitle: 'OPERATIONS ON A QUEUE',
        explanation: ['العمليات السبعة الأساسية اللي بتتكتب لأي Queue:'],
        points: [
          { term: 'create / enqueue / dequeue', desc: 'إنشاء الطابور، إضافة عنصر في `rear`، حذف عنصر من `front`.' },
          { term: 'isfull / isempty / peek', desc: 'فحص الامتلاء، فحص الفراغ، ومعاينة العنصر الأمامي من غير حذفه.' }
        ],
        notebook: { title: 'Queue Operations:', lines: [{ en: 'create, enqueue, dequeue, peek, isEmpty, isFull.', ar: 'العمليات الست الأساسية للطابور.' }] }
      },
      {
        num: 13, title: 'طرق تمثيل الطابور (Queue Representation)', enTitle: 'QUEUE REPRESENTATION',
        explanation: ['زي الـ Stack بالظبط، تقدر تنفّذ الطابور بأكتر من هيكل أساسي:'],
        points: [
          { term: 'Can be implemented using Arrays, Linked-lists, Pointers and Structures.', desc: 'ممكن يتعمل باستخدام **Arrays** (حجم ثابت) أو **Linked Lists / Pointers / Structs** (حجم مرن ديناميكي).' }
        ],
        notebook: { title: 'Representation:', lines: [{ en: 'Arrays or Linked Lists (pointers & structs).', ar: 'مصفوفات أو قوائم متصلة.' }] }
      },
      { num: 14, title: 'فاصل: 5.3 Simple Queue Implementation', enTitle: '5.3. SIMPLE QUEUE IMPLEMENTATION', explanation: ['بننفّذ الطابور البسيط بطريقتين: بـ `Array` (ثابت) ثم بـ `Linked List` (ديناميكي).'], notebook: { title: 'Section 5.3:', lines: [{ en: 'Simple Queue via Array and via Linked List.', ar: 'تنفيذ الطابور البسيط بمصفوفة وقائمة متصلة.' }] } },
      { num: 15, title: '5.3.1 Simple Queue باستخدام Array', enTitle: '5.3.1. SIMPLE QUEUE USING ARRAY', explanation: ['هنا هنستخدم مصفوفة ثابتة الحجم ومؤشرين رقميين `front` و`rear` بيبدأوا عند `-1`.'], notebook: { title: 'Array Queue Init:', lines: [{ en: 'Initially front = -1, rear = -1.', ar: 'البداية: front = -1 و rear = -1.' }] } },
      { num: 16, title: 'توضيح: Simple Queue', enTitle: '1. Simple Queue', explanation: ['رسمة بتوضح إن الإدراج من الخلف والحذف من الأمام في المصفوفة.'], notebook: { title: 'Simple Queue:', lines: [{ en: 'FIFO order inside a fixed-size array.', ar: 'ترتيب FIFO داخل مصفوفة ثابتة.' }] } },
      {
        num: 17, title: 'العمليتان الأساسيتان: Enqueue و Dequeue', enTitle: 'Basic Operations of Queue',
        explanation: ['المصطلحين الرسميين للإضافة والحذف في الطابور (وموجود **محاكي تفاعلي خطوة بخطوة** تحت السلايد دي!):'],
        points: [
          { term: 'Enqueue: Add an element to the end (rear) of the queue.', desc: 'إضافة عنصر في نهاية الطابور عند `rear`.' },
          { term: 'Dequeue: Remove an element from the front of the queue.', desc: 'إزالة عنصر من مقدمة الطابور عند `front`.' }
        ],
        notebook: { title: 'Enqueue / Dequeue:', lines: [{ en: 'enqueue = insert at rear | dequeue = remove from front.', ar: 'enqueue للإضافة، dequeue للحذف.' }] }
      },
      {
        num: 18, title: 'بنية كلاس Simple Queue بـ Array', enTitle: 'SIMPLE QUEUE IMPLEMENTATION',
        explanation: ['صورة كود تعرض تعريف الكلاس: المصفوفة `items[SIZE]`، السعة الثابتة `SIZE = 5`، والمؤشرين `front` و`rear` مبدئياً `-1` للدلالة إن الطابور فاضي.'],
        code: {
          label: 'كود السلايد — كلاس Simple Queue (Array)',
          lang: 'C++',
          code: '#include <iostream>\nusing namespace std;\n\nconst int SIZE = 5; // Maximum size of the queue\n\nclass Queue {\nprivate:\n    int items[SIZE];\n    int front, rear;\n\npublic:\n    Queue() {\n        front = -1;\n        rear = -1;\n    }',
          lines: [
            { code: 'const int SIZE = 5;', desc: 'تحديد الحد الأقصى الثابت لعدد عناصر الطابور في المصفوفة (5 خانات)' },
            { code: 'int items[SIZE];', desc: 'المصفوفة التي تخزن عناصر الطابور بشكل متجاور في الذاكرة' },
            { code: 'int front, rear;', desc: 'مؤشر البداية front (للحذف) ومؤشر النهاية rear (للإضافة)' },
            { code: 'Queue() { front = -1; rear = -1; }', desc: 'الـ Constructor: يضبط front و rear على -1 كعلامة إن الطابور فارغ في البداية' }
          ]
        },
        notebook: { title: 'Array Queue Class:', lines: [{ en: 'Fields: items[SIZE], front = -1, rear = -1.', ar: 'الحقول: المصفوفة، السعة، والمؤشرين بقيمة مبدئية -1.' }] }
      },
      {
        num: 19, title: 'شرط الامتلاء عند Enqueue', enTitle: 'Basic Operations — Enqueue Condition',
        explanation: ['قبل ما نضيف أي عنصر لازم نتأكد إن المصفوفة مش مليانة:'],
        points: [
          { term: 'Full condition: rear == SIZE - 1', desc: 'لو **`rear == SIZE - 1`** يبقى وصلنا لآخر خانة ومفيش مكان (**Overflow**).' }
        ],
        notebook: { title: 'Simple Queue Full:', lines: [{ en: 'isFull <=> rear == SIZE - 1.', ar: 'شرط الامتلاء: rear == SIZE - 1.' }] }
      },
      {
        num: 20, title: 'كود Enqueue (Array Simple Queue)', enTitle: 'ENQUEUE IMPLEMENTATION',
        explanation: ['إضافة عنصر جديد في نهاية الطابور: لو الطابور ممتلئ نطبع رسالة خطأ، ولو ده أول عنصر نضبط `front = 0`، وبعدين نزوّد `rear++` ونخزّن العنصر في `items[rear]`.'],
        code: {
          label: 'كود السلايد — enqueue() (Array Simple Queue)',
          lang: 'C++',
          code: '// Add an element to the queue\nvoid enqueue(int element) {\n    if (isFull()) {\n        cout << "Queue is full! Cannot enqueue " << element << endl;\n    }\n    else {\n        if (front == -1) front = 0; // first element\n        rear++;\n        items[rear] = element;\n        cout << "Enqueued: " << element << endl;\n    }\n}',
          lines: [
            { code: 'if (isFull()) {', desc: 'نفحص أولاً هل وصلنا لآخر خانة في المصفوفة (حالة Overflow)' },
            { code: 'cout << "Queue is full! ...";', desc: 'لو ممتلئ نطبع رسالة تنبيه ولا نضيف العنصر' },
            { code: 'if (front == -1) front = 0;', desc: 'لو ده أول عنصر يدخل الطابور، نحرّك front من -1 إلى 0' },
            { code: 'rear++;', desc: 'نحرك مؤشر النهاية rear خطوة للأمام للخانة الفارغة التالية' },
            { code: 'items[rear] = element;', desc: 'نخزن العنصر الجديد في الخانة التي يشير إليها rear' },
            { code: 'cout << "Enqueued: " << element << endl;', desc: 'نطبع تأكيد بإضافة العنصر بنجاح' }
          ]
        },
        notebook: { title: 'Array enqueue():', lines: [{ en: 'If full return; if front==-1 set front=0; items[++rear] = element.', ar: 'فحص الامتلاء ← ضبط front إن كان فارغاً ← زيادة rear والإضافة.' }] }
      },
      {
        num: 21, title: 'كود isFull() (Array Simple Queue)', enTitle: 'ISFULL() IMPLEMENTATION',
        explanation: ['فحص هل الطابور ممتلئ في زمن `O(1)` بمقارنة `rear` بآخر فهرس `SIZE - 1`.'],
        code: {
          label: 'كود السلايد — isFull() (Array Simple Queue)',
          lang: 'C++',
          code: '// Check if the queue is full\nbool isFull() {\n    return rear == SIZE - 1;\n}',
          lines: [
            { code: 'bool isFull() {', desc: 'دالة ترجع true إذا امتلأت المصفوفة و false غير ذلك' },
            { code: 'return rear == SIZE - 1;', desc: 'لو rear وصل لآخر خانة (SIZE - 1) يعتبر الطابور ممتلئاً (في زمن O(1))' }
          ]
        },
        notebook: { title: 'isFull():', lines: [{ en: 'return rear == SIZE - 1;', ar: 'الامتلاء عند وصول rear للحد الأقصى.' }] }
      },
      {
        num: 22, title: 'شرط الفراغ عند Dequeue', enTitle: 'Basic Operations — Dequeue Condition',
        explanation: ['قبل ما تحذف عنصر، لازم تتأكد إن الطابور مش فاضي!'],
        points: [
          { term: 'Empty condition: front == -1 || front > rear', desc: 'الطابور فاضي لو **`front == -1`** (لسه مفيش إضافة) **أو** **`front > rear`** (كل العناصر اتحذفت!).' }
        ],
        examSpot: { tag: 'Compare Simple vs Circular', items: [{ en: 'Simple Queue empty: front == -1 || front > rear (NOT valid for Circular Queue!).', ar: 'خلي بالك: `front > rear` شغّال في البسيط فقط — في الدائري غلط!' }] },
        notebook: { title: 'Simple Queue Empty:', lines: [{ en: 'isEmpty <=> front == -1 || front > rear.', ar: 'شرط الفراغ في الطابور البسيط.' }] }
      },
      {
        num: 23, title: 'كود Dequeue (Array Simple Queue)', enTitle: 'DEQUEUE IMPLEMENTATION',
        explanation: ['حذف أقدم عنصر من مقدمة الطابور: نفحص `isEmpty()` أولاً، ولو فيه عناصر نطبع `items[front]` ثم نزوّد `front++` في `O(1)`.'],
        code: {
          label: 'كود السلايد — dequeue() (Array Simple Queue)',
          lang: 'C++',
          code: '// Remove an element from the queue\nvoid dequeue() {\n    if (isEmpty()) {\n        cout << "Queue is empty! Nothing to dequeue." << endl;\n    }\n    else {\n        cout << "Dequeued: " << items[front] << endl;\n        front++;\n    }\n}',
          lines: [
            { code: 'if (isEmpty()) {', desc: 'نفحص أولاً هل الطابور فارغ لتجنب حالة Underflow' },
            { code: 'cout << "Queue is empty! ...";', desc: 'لو فارغ نطبع رسالة تنبيه ولا نحذف شيئاً' },
            { code: 'cout << "Dequeued: " << items[front] << endl;', desc: 'نطبع العنصر الموجود في المقدمة (أول عنصر دخل FIFO)' },
            { code: 'front++;', desc: 'نقدّم مؤشر front خطوة للأمام ليصبح العنصر التالي هو المقدمة الجديدة' }
          ]
        },
        notebook: { title: 'Array dequeue():', lines: [{ en: 'If empty return; print items[front]; front++;', ar: 'سحب العنصر الأمامي وتقديم front.' }] }
      },
      {
        num: 24, title: 'كود isEmpty() (Array Simple Queue)', enTitle: 'ISEMPTY() IMPLEMENTATION',
        explanation: ['فحص هل الطابور البسيط فارغ: إما لم يُضف فيه شيء (`front == -1`) أو تم سحب كل عناصره (`front > rear`).'],
        code: {
          label: 'كود السلايد — isEmpty() (Array Simple Queue)',
          lang: 'C++',
          code: '// Check if the queue is empty\nbool isEmpty() {\n    return (front == -1 || front > rear);\n}',
          lines: [
            { code: 'bool isEmpty() {', desc: 'دالة تفحص فراغ الطابور في زمن ثابت O(1)' },
            { code: 'return (front == -1 || front > rear);', desc: 'فارغ لو لم تتم أي إضافة بعد (front == -1) أو لو front تخطّى rear بعد حذف كل العناصر' }
          ]
        },
        notebook: { title: 'isEmpty():', lines: [{ en: 'return front == -1 || front > rear;', ar: 'فحص الفراغ في O(1).' }] }
      },
      {
        num: 25, title: 'كود Peek (Array Simple Queue)', enTitle: 'PEEK IMPLEMENTATION',
        explanation: ['معاينة العنصر الأمامي `items[front]` بدون حذفه أو تغيير قيمة `front`.'],
        code: {
          label: 'كود السلايد — peek() (Array Simple Queue)',
          lang: 'C++',
          code: '// peek() function - show front element without removing it\nvoid peek() {\n    if (isEmpty()) {\n        cout << "Queue is empty! Nothing to peek." << endl;\n    }\n    else {\n        cout << "Front element: " << items[front] << endl;\n    }\n}',
          lines: [
            { code: 'if (isEmpty()) {', desc: 'نتأكد إن الطابور مش فاضي قبل قراءة items[front]' },
            { code: 'cout << "Queue is empty! ...";', desc: 'لو فاضي نطبع رسالة إن مفيش عنصر للمعاينة' },
            { code: 'cout << "Front element: " << items[front] << endl;', desc: 'نطبع العنصر الأمامي فقط بدون تعديل front أو حذف العنصر' }
          ]
        },
        notebook: { title: 'peek():', lines: [{ en: 'Read items[front] without modifying front.', ar: 'معاينة الأمام بدون حذف.' }] }
      },
      {
        num: 26, title: 'كود Display (Array Simple Queue)', enTitle: 'DISPLAY IMPLEMENTATION',
        explanation: ['طباعة كل عناصر الطابور الحالية بالترتيب من `front` حتى `rear` باستخدام حلقة `for`.'],
        code: {
          label: 'كود السلايد — display() (Array Simple Queue)',
          lang: 'C++',
          code: 'void display() {\n    if (isEmpty()) {\n        cout << "Queue is empty!" << endl;\n    }\n    else {\n        cout << "Queue elements: ";\n        for (int i = front; i <= rear; i++) {\n            cout << items[i] << " ";\n        }\n        cout << endl;\n    }\n}\n};',
          lines: [
            { code: 'if (isEmpty()) {', desc: 'فحص هل الطابور فارغ قبل الطباعة' },
            { code: 'for (int i = front; i <= rear; i++) {', desc: 'حلقة تبدأ من مؤشر البداية front وتمشي حتى النهاية rear (زمن O(n))' },
            { code: 'cout << items[i] << " ";', desc: 'طباعة كل عنصر في الطابور بالترتيب' },
            { code: '};', desc: 'نهاية تعريف كلاس Queue' }
          ]
        },
        notebook: { title: 'display():', lines: [{ en: 'Loop i from front to rear and print items[i].', ar: 'طباعة العناصر من front حتى rear.' }] }
      },
      {
        num: 27, title: 'الاستخدام داخل main() (1)', enTitle: 'USAGE "MAIN()"',
        explanation: ['تجربة كلاس Simple Queue (Array) داخل `main()`: إضافة 10 و20 و30 ثم عرض ومعاينة وحذف أول عنصر (10) والتأكد إن المقدمة الجديدة بقت 20.'],
        code: {
          label: 'كود السلايد — main() (Array Simple Queue)',
          lang: 'C++',
          code: 'int main() {\n    Queue q;\n\n    q.enqueue(10);\n    q.enqueue(20);\n    q.enqueue(30);\n    q.display();\n\n    q.peek();    // show front element\n\n    q.dequeue();\n    q.peek();    // show new front element after dequeue\n\n    q.display();\n\n    return 0;\n}',
          lines: [
            { code: 'Queue q;', desc: 'إنشاء كائن طابور فارغ (front = -1, rear = -1)' },
            { code: 'q.enqueue(10); q.enqueue(20); q.enqueue(30);', desc: 'إضافة 10 ثم 20 ثم 30 بالترتيب في نهاية الطابور' },
            { code: 'q.display();', desc: 'طباعة العناصر: 10 20 30' },
            { code: 'q.peek();', desc: 'معاينة الأمام ← 10 (بدون حذف)' },
            { code: 'q.dequeue();', desc: 'حذف العنصر الأمامي 10 (أول من دخل يخرج أولاً FIFO)' },
            { code: 'q.peek(); q.display();', desc: 'المقدمة الجديدة أصبحت 20، والعناصر المتبقية 20 30' }
          ],
          output: 'Enqueued: 10\nEnqueued: 20\nEnqueued: 30\nQueue elements: 10 20 30\nFront element: 10\nDequeued: 10\nFront element: 20\nQueue elements: 20 30'
        },
        notebook: { title: 'main() Part 1:', lines: [{ en: 'Create queue and test enqueue, peek, dequeue, display.', ar: 'إنشاء الطابور واختبار كل العمليات.' }] }
      },
      { num: 28, title: 'الاستخدام داخل main() (2)', enTitle: 'USAGE "MAIN()" (CONT.)', explanation: ['صورة مخرجات تنفيذ `main()`: توضّح خروج `10` أولاً (مبدأ FIFO) وبقاء `20 30`.'], notebook: { title: 'main() Output:', lines: [{ en: 'FIFO verified: 10 dequeued first, leaving 20 30.', ar: 'التحقق من FIFO: خروج 10 أولاً وبقاء 20 30.' }] } },
      { num: 29, title: 'فاصل: 5.3.2 Simple Queue باستخدام Linked List', enTitle: '5.3.2. SIMPLE QUEUE USING LINKED LIST', explanation: ['ليه بنعمل الطابور بـ Linked List؟ عشان نتخلص من قيد الحجم الثابت للـ Array ويبقى `isFull()` مش مطلوب نظرياً.'], notebook: { title: 'Section 5.3.2:', lines: [{ en: 'Linked-list queue grows dynamically (no fixed capacity).', ar: 'طابور ديناميكي بلا حد أقصى ثابت.' }] } },
      {
        num: 30, title: 'الفكرة الأساسية لـ Queue بـ Linked List', enTitle: 'BASIC IDEA',
        explanation: ['بنحافظ على مؤشرين بالظبط عشان الإضافة والحذف الاتنين يبقوا `O(1)`!'],
        points: [
          { term: 'Create a linked list to which items are added to one end and deleted from the other end.', desc: 'الإضافة من طرف والحذف من الطرف التاني.' },
          { term: 'Front pointer: pointing to the beginning of the list (deletion end).', desc: 'مؤشر **`front`** يشاور على البداية (منه بيتم الحذف **`dequeue`**).' },
          { term: 'Rear pointer: pointing to the end of the list (insertion end).', desc: 'مؤشر **`rear`** يشاور على النهاية (عنده بيتم الإضافة **`enqueue`**).' }
        ],
        notebook: { title: 'Linked Queue Pointers:', lines: [{ en: 'front = head (deletion), rear = tail (insertion). Both O(1)!', ar: 'front عند البداية للحذف و rear عند النهاية للإضافة.' }] }
      },
      {
        num: 31, title: 'بنية كلاس Linked List Queue', enTitle: 'QUEUE IMPLEMENTATION',
        explanation: ['تعريف العقدة `Node` (فيها `data` و`next`) وكلاس `Queue` بمؤشري `front` و`rear` مبدئياً `nullptr` — حجم مرن بلا حد أقصى ثابت.'],
        code: {
          label: 'كود السلايد — كلاس Linked List Queue',
          lang: 'C++',
          code: '#include <iostream>\nusing namespace std;\n\n// Node structure\nstruct Node {\n    int data;\n    Node* next;\n};\n\n// Queue class\nclass Queue {\nprivate:\n    Node* front;\n    Node* rear;\n\npublic:\n    Queue() {\n        front = rear = nullptr;\n    }',
          lines: [
            { code: 'struct Node { int data; Node* next; };', desc: 'بنية العقدة: تخزن القيمة data ومؤشر للعقدة التالية next' },
            { code: 'Node* front;', desc: 'مؤشر يشير لأول عقدة في الطابور (نقطة الحذف dequeue)' },
            { code: 'Node* rear;', desc: 'مؤشر يشير لآخر عقدة في الطابور (نقطة الإضافة enqueue)' },
            { code: 'Queue() { front = rear = nullptr; }', desc: 'الـ Constructor يبدأ الطابور فارغاً بضبط المؤشرين على nullptr' }
          ]
        },
        notebook: { title: 'LL Queue Class:', lines: [{ en: 'Two pointers: front and rear, initialized to nullptr.', ar: 'مؤشرا البداية والنهاية بقيمة مبدئية nullptr.' }] }
      },
      {
        num: 32, title: 'كود Enqueue (Linked List)', enTitle: 'ENQUEUE IMPLEMENTATION',
        explanation: ['إضافة عقدة جديدة في نهاية القائمة المتصلة في زمن `O(1)` بدون أي Loop لأن عندنا مؤشر `rear` جاهز على آخر عقدة!'],
        code: {
          label: 'كود السلايد — enqueue() (Linked List Queue)',
          lang: 'C++',
          code: '// Enqueue: Add element at the end\nvoid enqueue(int value) {\n    Node* newNode = new Node();\n    newNode->data = value;\n    newNode->next = nullptr;\n\n    if (rear == nullptr) { // Queue is empty\n        front = rear = newNode;\n    }\n    else {\n        rear->next = newNode;\n        rear = newNode;\n    }\n\n    cout << "Enqueued: " << value << endl;\n}',
          lines: [
            { code: 'Node* newNode = new Node();', desc: 'حجز عقدة جديدة ديناميكياً في الـ Heap' },
            { code: 'newNode->data = value; newNode->next = nullptr;', desc: 'تخزين القيمة وضبط next على nullptr لأنها آخر عقدة' },
            { code: 'if (rear == nullptr) { front = rear = newNode; }', desc: 'لو الطابور فاضي، العقدة الجديدة تصبح هي front و rear معاً' },
            { code: 'rear->next = newNode;', desc: 'لو مش فاضي، نربط آخر عقدة حالية بالعقدة الجديدة' },
            { code: 'rear = newNode;', desc: 'نحرّك مؤشر rear ليشير للعقدة الجديدة كآخر عقدة في الطابور' },
            { code: 'cout << "Enqueued: " << value << endl;', desc: 'طباعة تأكيد الإضافة (العملية كلها O(1))' }
          ]
        },
        notebook: { title: 'LL enqueue():', lines: [{ en: 'Empty: front=rear=n. Non-empty: rear->next=n; rear=n.', ar: 'إضافة في النهاية في O(1).' }] }
      },
      {
        num: 33, title: 'كود Dequeue (Linked List)', enTitle: 'DEQUEUE IMPLEMENTATION',
        explanation: ['حذف أول عقدة (`front`) وتحرير ذاكرتها بـ `delete temp` في `O(1)` — مع الانتباه لحالة حذف آخر عقدة وضبط `rear = nullptr` لمنع Dangling Pointer!'],
        code: {
          label: 'كود السلايد — dequeue() (Linked List Queue)',
          lang: 'C++',
          code: '// Dequeue: Remove element from the front\nvoid dequeue() {\n    if (isEmpty()) {\n        cout << "Queue is empty! Nothing to dequeue." << endl;\n        return;\n    }\n\n    Node* temp = front;\n    cout << "Dequeued: " << front->data << endl;\n\n    front = front->next;\n    if (front == nullptr) // If queue becomes empty\n        rear = nullptr;\n\n    delete temp;\n}',
          lines: [
            { code: 'if (isEmpty()) { ... return; }', desc: 'فحص الفراغ أولاً قبل الحذف لمنع Underflow' },
            { code: 'Node* temp = front;', desc: 'نحفظ عنوان أول عقدة في temp حتى نستطيع تحريرها بـ delete' },
            { code: 'cout << "Dequeued: " << front->data << endl;', desc: 'طباعة القيمة التي سيتم حذفها من المقدمة' },
            { code: 'front = front->next;', desc: 'تحريك front للعقدة التالية لتصبح المقدمة الجديدة' },
            { code: 'if (front == nullptr) rear = nullptr;', desc: 'حالة حرجة: لو كانت آخر عقدة وأصبح front فارغاً لازم نصفّر rear أيضاً!' },
            { code: 'delete temp;', desc: 'تحرير ذاكرة العقدة المحذوفة من الـ Heap لمنع Memory Leak' }
          ]
        },
        notebook: { title: 'LL dequeue():', lines: [{ en: 'Move front forward, reset rear=nullptr if empty, delete temp.', ar: 'حذف الأمام مع ضبط rear إن فرغ الطابور.' }] }
      },
      {
        num: 34, title: 'كود isEmpty() (Linked List)', enTitle: 'ISEMPTY() IMPLEMENTATION',
        explanation: ['فحص فراغ طابور القائمة المتصلة في سطر واحد: يكفي التأكد هل `front == nullptr`.'],
        code: {
          label: 'كود السلايد — isEmpty() (Linked List Queue)',
          lang: 'C++',
          code: '// Check if queue is empty\nbool isEmpty() {\n    return front == nullptr;\n}',
          lines: [
            { code: 'bool isEmpty() {', desc: 'دالة فحص الفراغ في زمن O(1)' },
            { code: 'return front == nullptr;', desc: 'ترجع true إذا كان مؤشر البداية لا يشير لأي عقدة' }
          ]
        },
        notebook: { title: 'LL isEmpty():', lines: [{ en: 'return front == nullptr;', ar: 'فحص الفراغ بمؤشر front.' }] }
      },
      {
        num: 35, title: 'كود Peek (Linked List)', enTitle: 'PEEK IMPLEMENTATION',
        explanation: ['معاينة قيمة أول عقدة `front->data` بدون حذفها أو تحريك المؤشر.'],
        code: {
          label: 'كود السلايد — peek() (Linked List Queue)',
          lang: 'C++',
          code: '// Peek: See front element without removing it\nvoid peek() {\n    if (isEmpty()) {\n        cout << "Queue is empty! Nothing to peek." << endl;\n    }\n    else {\n        cout << "Front element: " << front->data << endl;\n    }\n}',
          lines: [
            { code: 'if (isEmpty()) {', desc: 'نتأكد إن front ليس nullptr قبل الوصول إلى front->data' },
            { code: 'cout << "Front element: " << front->data << endl;', desc: 'نقرأ قيمة العقدة الأمامية فقط بدون تعديل القائمة' }
          ]
        },
        notebook: { title: 'LL peek():', lines: [{ en: 'Return front->data without deleting.', ar: 'معاينة أول قيمة.' }] }
      },
      {
        num: 36, title: 'كود Display (Linked List)', enTitle: 'DISPLAY IMPLEMENTATION',
        explanation: ['المرور على كل عقد الطابور بمؤشر مؤقت `temp` من `front` حتى `nullptr` بدون تحريك `front` الأصلي!'],
        code: {
          label: 'كود السلايد — display() (Linked List Queue)',
          lang: 'C++',
          code: '// Display: Show all elements\nvoid display() {\n    if (isEmpty()) {\n        cout << "Queue is empty!" << endl;\n    }\n    else {\n        cout << "Queue elements: ";\n        Node* temp = front;\n        while (temp != nullptr) {\n            cout << temp->data << " ";\n            temp = temp->next;\n        }\n        cout << endl;\n    }\n}',
          lines: [
            { code: 'if (isEmpty()) {', desc: 'فحص الفراغ قبل المرور' },
            { code: 'Node* temp = front;', desc: 'مؤشر مؤقت يبدأ من front حتى لا نفقد بداية الطابور' },
            { code: 'while (temp != nullptr) {', desc: 'تكرار طالما لم نصل لنهاية القائمة' },
            { code: 'cout << temp->data << " ";', desc: 'طباعة قيمة العقدة الحالية' },
            { code: 'temp = temp->next;', desc: 'الانتقال للعقدة التالية في القائمة' }
          ]
        },
        notebook: { title: 'LL display():', lines: [{ en: 'Traverse temp = front until nullptr.', ar: 'المشي من front حتى النهاية للطباعة.' }] }
      },
      {
        num: 37, title: 'استخدام Linked List Queue في main() (1)', enTitle: 'USAGE "MAIN()"',
        explanation: ['تجربة طابور القائمة المتصلة في `main()`: إضافة 10 و20 و30، حذف 10، ثم إضافة 40 للتأكد من العمل الديناميكي بدون حد ثابت.'],
        code: {
          label: 'كود السلايد — main() (Linked List Queue)',
          lang: 'C++',
          code: '// Main function\nint main() {\n    Queue q;\n\n    q.enqueue(10);\n    q.enqueue(20);\n    q.enqueue(30);\n    q.display();\n\n    q.peek();\n\n    q.dequeue();\n    q.display();\n\n    q.peek();\n\n    q.enqueue(40);\n    q.display();\n\n    return 0;\n}',
          lines: [
            { code: 'Queue q;', desc: 'إنشاء طابور قائمة متصلة فارغ' },
            { code: 'q.enqueue(10); q.enqueue(20); q.enqueue(30);', desc: 'إضافة ثلاث عقد: 10 -> 20 -> 30' },
            { code: 'q.display(); q.peek();', desc: 'عرض 10 20 30 ومعاينة المقدمة 10' },
            { code: 'q.dequeue(); q.display(); q.peek();', desc: 'حذف 10، المتبقي 20 30، والمقدمة الجديدة 20' },
            { code: 'q.enqueue(40); q.display();', desc: 'إضافة 40 في النهاية فتصبح العناصر: 20 30 40' }
          ],
          output: 'Enqueued: 10\nEnqueued: 20\nEnqueued: 30\nQueue elements: 10 20 30\nFront element: 10\nDequeued: 10\nQueue elements: 20 30\nFront element: 20\nEnqueued: 40\nQueue elements: 20 30 40'
        },
        notebook: { title: 'LL main() 1:', lines: [{ en: 'Instantiate, enqueue, dequeue, and verify dynamic growth.', ar: 'إنشاء واختبار الطابور الديناميكي.' }] }
      },
      { num: 38, title: 'استخدام Linked List Queue في main() (2)', enTitle: 'USAGE "MAIN()" (CONT.)', explanation: ['صورة مخرجات تنفيذ `main()` للـ Linked List Queue.'], notebook: { title: 'LL main() 2:', lines: [{ en: 'Verify FIFO output of Linked List Queue.', ar: 'التحقق من مخرجات الطابور الديناميكي.' }] } },
      { num: 39, title: 'فاصل: 5.4 الطابور الدائري (Circular Queue)', enTitle: '5.4. Circular Queue implementation', explanation: ['بنحل هنا العيب الأكبر للـ Simple Queue المعتمد على Array: ضياع الخانات الفارغة اللي اتحذفت من الأول!'], notebook: { title: 'Section 5.4:', lines: [{ en: 'Circular Queue solves wasted space in simple array queues.', ar: 'حل مشكلة المساحة المهدرة.' }] } },
      { num: 40, title: 'مخطط التفاف الطابور الدائري', enTitle: 'Circular Queue Ring', explanation: ['رسمة بتوضح إن بعد آخر خانة `SIZE - 1` المؤشر بيرجع للخانة `0` كحلقة متصلة.'], notebook: { title: 'Circular Ring:', lines: [{ en: 'Last slot wraps directly back to index 0.', ar: 'آخر خانة تتصل بأول خانة 0.' }] } },
      {
        num: 41, title: 'فكرة الزيادة الدائرية بالـ Modulo (%)', enTitle: 'Circular Increment Formula',
        explanation: ['المعادلة السحرية للـ Circular Queue (وموجود **محاكي تفاعلي خطوة بخطوة** تحت السلايد دي!):'],
        points: [
          { term: 'Solves the major limitation of the normal queue: non-usable empty space after insertion and deletion.', desc: 'بيحل مشكلة إن `rear` يوصل الآخر ومش عارف يستخدم الأماكن اللي فضيت في الأول.' },
          { term: 'Circular increment is performed by modulo division: rear = (rear + 1) % SIZE;', desc: 'بدل `rear++` بنستخدم باقي القسمة: **`rear = (rear + 1) % SIZE;`** (وكذلك `front = (front + 1) % SIZE;`).' }
        ],
        examSpot: { tag: 'Must-Know Formula', items: [{ en: 'rear = (rear + 1) % SIZE; | isFull: (rear + 1) % SIZE == front', ar: 'احفظ المعادلتين دول لأنهم أهم حاجة في الطابور الدائري!' }] },
        notebook: { title: 'Circular Increment:', lines: [{ en: 'rear = (rear + 1) % SIZE; front = (front + 1) % SIZE;', ar: 'الالتفاف الدائري بمعامل باقي القسمة %.' }] }
      },
      {
        num: 42, title: 'تنبيه مهم جداً: front > rear في الدائري!', enTitle: 'Important Note — Empty Indicator',
        explanation: ['ملاحظة امتحان ذهبية مكتوبة على السلايد:'],
        points: [
          { term: 'Note: front > rear is NOT an indicator for empty circular queue like simple queue.', desc: 'في الطابور الدائري ممكن `rear` يلف ويرجع لأول المصفوفة فيبقى `rear < front` والطابور **مليان** عادي جداً!' }
        ],
        examSpot: { tag: 'True/False Trap', items: [{ en: 'In a Circular Queue, front > rear does NOT mean empty!', ar: 'سؤال صح وغلط شهير جداً: في Circular Queue الشرط `front > rear` **لا يعني** إن الطابور فاضي!' }] },
        notebook: { title: 'Circular Empty Trap:', lines: [{ en: 'front > rear can happen when non-empty in circular queue.', ar: 'لا تستخدم front > rear كشرط فراغ في الدائري.' }] }
      },
      { num: 43, title: 'فاصل: 5.4.1 Circular Queue باستخدام Array', enTitle: '5.4.1. CIRCULAR QUEUE USING ARRAY', explanation: ['تطبيق معادلة الـ `%` على كل عمليات المصفوفة الدائرية.'], notebook: { title: 'Section 5.4.1:', lines: [{ en: 'Array-based circular queue implementation.', ar: 'تنفيذ الطابور الدائري بمصفوفة.' }] } },
      {
        num: 44, title: 'بنية كلاس Circular Queue (Array)', enTitle: 'CIRCULAR QUEUE IMPLEMENTATION',
        explanation: ['تعريف كلاس `CircularQueue`: نفس الحقول (`items[SIZE]`, `front = -1`, `rear = -1`) لكن الحركة داخله ستكون دائرية باستخدام `% SIZE`.'],
        code: {
          label: 'كود السلايد — كلاس CircularQueue (Array)',
          lang: 'C++',
          code: '#include <iostream>\nusing namespace std;\n\nconst int SIZE = 5; // Maximum size of the circular queue\n\nclass CircularQueue {\nprivate:\n    int items[SIZE];\n    int front, rear;\n\npublic:\n    CircularQueue() {\n        front = -1;\n        rear = -1;\n    }',
          lines: [
            { code: 'const int SIZE = 5;', desc: 'حجم المصفوفة الدائرية (5 خانات من 0 إلى 4)' },
            { code: 'int items[SIZE]; int front, rear;', desc: 'المصفوفة ومؤشرا البداية والنهاية' },
            { code: 'CircularQueue() { front = -1; rear = -1; }', desc: 'تهيئة الطابور الدائري فارغاً بقيمة -1 للمؤشرين' }
          ]
        },
        notebook: { title: 'Circular Class:', lines: [{ en: 'Same fields as simple queue, modulo arithmetic added.', ar: 'نفس الحقول مع حساب %.' }] }
      },
      {
        num: 45, title: 'كود Enqueue (Circular Array)', enTitle: 'ENQUEUE IMPLEMENTATION',
        explanation: ['الإضافة في الطابور الدائري: لو فاضي نضبط `front = rear = 0`، غير كده نلف بـ `rear = (rear + 1) % SIZE` عشان نستغل الخانات الفاضية في بداية المصفوفة!'],
        code: {
          label: 'كود السلايد — enqueue() (Circular Array)',
          lang: 'C++',
          code: '// Add an element\nvoid enqueue(int element) {\n    if (isFull()) {\n        cout << "Queue is full! Cannot enqueue " << element << endl;\n        return;\n    }\n\n    if (isEmpty()) {\n        front = rear = 0;\n    }\n    else {\n        rear = (rear + 1) % SIZE; // Move rear circularly\n    }\n\n    items[rear] = element;\n    cout << "Enqueued: " << element << endl;\n}',
          lines: [
            { code: 'if (isFull()) { ... return; }', desc: 'فحص الامتلاء أولاً قبل الإضافة' },
            { code: 'if (isEmpty()) { front = rear = 0; }', desc: 'لو كان الطابور فارغاً، أول عنصر يُوضع في الخانة 0' },
            { code: 'rear = (rear + 1) % SIZE;', desc: 'الحركة الدائرية: بعد آخر خانة (4) يرجع rear تلقائياً إلى 0!' },
            { code: 'items[rear] = element;', desc: 'تخزين العنصر في الموضع الجديد لـ rear' },
            { code: 'cout << "Enqueued: " << element << endl;', desc: 'طباعة تأكيد الإضافة' }
          ]
        },
        notebook: { title: 'Circular enqueue():', lines: [{ en: 'If full return; rear = (rear + 1) % SIZE; items[rear] = element.', ar: 'تحديث rear دائرياً ثم الإضافة.' }] }
      },
      {
        num: 46, title: 'كود isFull() (Circular Array)', enTitle: 'ISFULL() IMPLEMENTATION',
        explanation: ['شرط الامتلاء في الطابور الدائري: إما `front == 0 && rear == SIZE - 1` (ممتلئ من الأول للآخر) أو `rear + 1 == front` (لفّ `rear` ولحق بـ `front` من الخلف).'],
        code: {
          label: 'كود السلايد — isFull() (Circular Array)',
          lang: 'C++',
          code: '// Check if the queue is full\nbool isFull() {\n    return (front == 0 && rear == SIZE - 1) || (rear + 1 == front);\n}',
          lines: [
            { code: '(front == 0 && rear == SIZE - 1)', desc: 'الحالة الأولى: البداية عند 0 والنهاية وصلت آخر خانة — المصفوفة ممتلئة كلها' },
            { code: '(rear + 1 == front)', desc: 'الحالة الثانية: بعد الالتفاف أصبح rear قبل front مباشرة، ولا توجد خانة فارغة (تكافئ (rear + 1) % SIZE == front)' }
          ]
        },
        notebook: { title: 'Circular isFull():', lines: [{ en: 'return (front == 0 && rear == SIZE - 1) || (rear + 1 == front);', ar: 'يمتلئ عندما يلحق rear بـ front.' }] }
      },
      {
        num: 47, title: 'كود Dequeue (Circular Array)', enTitle: 'DEQUEUE IMPLEMENTATION',
        explanation: ['الحذف في الطابور الدائري: لو ده آخر عنصر (`front == rear`) نرجّع الاتنين لـ `-1`، غير كده نحرّك `front` دائرياً بـ `(front + 1) % SIZE`.'],
        code: {
          label: 'كود السلايد — dequeue() (Circular Array)',
          lang: 'C++',
          code: '// Remove an element\nvoid dequeue() {\n    if (isEmpty()) {\n        cout << "Queue is empty! Nothing to dequeue." << endl;\n        return;\n    }\n\n    cout << "Dequeued: " << items[front] << endl;\n\n    if (front == rear) {\n        // Queue becomes empty\n        front = rear = -1;\n    }\n    else {\n        front = (front + 1) % SIZE; // Move front circularly\n    }\n}',
          lines: [
            { code: 'if (isEmpty()) { ... return; }', desc: 'فحص الفراغ قبل الحذف لمنع Underflow' },
            { code: 'cout << "Dequeued: " << items[front] << endl;', desc: 'طباعة العنصر المحذوف من المقدمة' },
            { code: 'if (front == rear) { front = rear = -1; }', desc: 'لو كان العنصر الوحيد المتبقي في الطابور، نعيد ضبط الطابور لحالة الفراغ (-1)' },
            { code: 'front = (front + 1) % SIZE;', desc: 'غير ذلك نحرّك front خطوة للأمام بشكل دائري (يلف من آخر خانة إلى 0)' }
          ]
        },
        notebook: { title: 'Circular dequeue():', lines: [{ en: 'If front==rear set both -1; else front = (front + 1) % SIZE.', ar: 'لو آخر عنصر تصفير، غير ذلك تقديم دائري.' }] }
      },
      {
        num: 48, title: 'كود isEmpty() (Circular Array)', enTitle: 'ISEMPTY() IMPLEMENTATION',
        explanation: ['فحص الفراغ في الطابور الدائري يعتمد على `front == -1` فقط (لأن `front > rear` يحدث بشكل طبيعي بعد الالتفاف!).'],
        code: {
          label: 'كود السلايد — isEmpty() (Circular Array)',
          lang: 'C++',
          code: '// Check if the queue is empty\nbool isEmpty() {\n    return front == -1;\n}',
          lines: [
            { code: 'return front == -1;', desc: 'الشرط الوحيد الصحيح للفراغ في الطابور الدائري (بدون front > rear!)' }
          ]
        },
        notebook: { title: 'Circular isEmpty():', lines: [{ en: 'return front == -1;', ar: 'الفراغ فقط عندما front == -1.' }] }
      },
      {
        num: 49, title: 'كود Peek (Circular Array)', enTitle: 'PEEK IMPLEMENTATION',
        explanation: ['معاينة العنصر الأمامي في الطابور الدائري بدون حذف.'],
        code: {
          label: 'كود السلايد — peek() (Circular Array)',
          lang: 'C++',
          code: '// Peek: show the front element\nvoid peek() {\n    if (isEmpty()) {\n        cout << "Queue is empty! Nothing to peek." << endl;\n    }\n    else {\n        cout << "Front element: " << items[front] << endl;\n    }\n}',
          lines: [
            { code: 'if (isEmpty())', desc: 'التأكد أن الطابور ليس فارغاً' },
            { code: 'cout << "Front element: " << items[front] << endl;', desc: 'طباعة العنصر عند front بدون حذفه' }
          ]
        },
        notebook: { title: 'Circular peek():', lines: [{ en: 'Return items[front].', ar: 'قراءة الأمام فقط.' }] }
      },
      {
        num: 50, title: 'كود Display (Circular Array)', enTitle: 'DISPLAY IMPLEMENTATION',
        explanation: ['طباعة الطابور الدائري بحلقة تبدأ من `front` وتتقدم دائرياً `i = (i + 1) % SIZE` وتتوقف بعد طباعة `rear`.'],
        code: {
          label: 'كود السلايد — display() (Circular Array)',
          lang: 'C++',
          code: '// Display all elements\nvoid display() {\n    if (isEmpty()) {\n        cout << "Queue is empty!" << endl;\n        return;\n    }\n\n    cout << "Queue elements: ";\n    int i = front;\n    while (true) {\n        cout << items[i] << " ";\n        if (i == rear) break;\n        i = (i + 1) % SIZE;\n    }\n    cout << endl;\n}',
          lines: [
            { code: 'if (isEmpty()) { ... return; }', desc: 'فحص الفراغ قبل الطباعة' },
            { code: 'int i = front;', desc: 'نبدأ الفهرس i من مقدمة الطابور' },
            { code: 'cout << items[i] << " ";', desc: 'نطبع العنصر الحالي أولاً (حتى لو كان عنصر واحد front == rear)' },
            { code: 'if (i == rear) break;', desc: 'نتوقف فوراً بعد طباعة آخر عنصر (rear)' },
            { code: 'i = (i + 1) % SIZE;', desc: 'نتقدم للخانة التالية بشكل دائري حول المصفوفة' }
          ]
        },
        notebook: { title: 'Circular display():', lines: [{ en: 'Loop i = (i + 1) % SIZE until i == rear.', ar: 'الطباعة بالزيادة الدائرية حتى rear.' }] }
      },
      {
        num: 51, title: 'استخدام Circular Queue في main() (1)', enTitle: 'USAGE "MAIN()"',
        explanation: ['تجربة الطابور الدائري: ملء الخانات الخمس (10..50)، حذف أول عنصرين، ثم إضافة 60 و70 لإثبات الالتفاف (Wrap-around) واستغلال الخانتين 0 و1!'],
        code: {
          label: 'كود السلايد — main() (Circular Array)',
          lang: 'C++',
          code: 'int main() {\n    CircularQueue q;\n    q.enqueue(10);\n    q.enqueue(20);\n    q.enqueue(30);\n    q.enqueue(40);\n    q.enqueue(50); // Queue full now\n    q.display();\n    q.dequeue();\n    q.dequeue();\n    q.display();\n    q.enqueue(60);\n    q.enqueue(70); // Wrap-around happens here\n\n    q.display();\n\n    q.peek();\n\n    return 0;\n}',
          lines: [
            { code: 'q.enqueue(10) .. q.enqueue(50);', desc: 'ملء المصفوفة بالكامل (5 عناصر: front = 0, rear = 4)' },
            { code: 'q.dequeue(); q.dequeue();', desc: 'حذف 10 و20 فتفرغ الخانتان 0 و1 ويصبح front = 2' },
            { code: 'q.enqueue(60); q.enqueue(70);', desc: 'يلتف rear دائرياً إلى 0 (60) ثم 1 (70) دون Overflow!' },
            { code: 'q.display(); q.peek();', desc: 'تُطبع العناصر بالترتيب 30 40 50 60 70 والمقدمة 30' }
          ],
          output: 'Queue elements: 10 20 30 40 50\nDequeued: 10\nDequeued: 20\nQueue elements: 30 40 50\nEnqueued: 60\nEnqueued: 70\nQueue elements: 30 40 50 60 70\nFront element: 30'
        },
        notebook: { title: 'Circular main():', lines: [{ en: 'Fill 5, dequeue 2, enqueue 60 & 70 to prove wrap-around.', ar: 'إثبات التفاف rear لاستغلال مكان محذوف.' }] }
      },
      { num: 52, title: 'استخدام Circular Queue في main() (2)', enTitle: 'USAGE "MAIN()" (CONT.)', explanation: ['صورة مخرجات تنفيذ `CircularQueue`: تثبت نجاح إضافة 60 و70 في الأماكن المحذوفة!'], notebook: { title: 'Circular Output:', lines: [{ en: 'Output confirms wrap-around reuse without false overflow.', ar: 'المخرجات تؤكد إعادة استخدام الخانات بدون Overflow كاذب.' }] } },
      { num: 53, title: 'فاصل: 5.4.2 Circular Queue باستخدام Linked List', enTitle: '5.4.2. CIRCULAR QUEUE USING LINKED LIST', explanation: ['في الـ Circular Linked List Queue بنكتفي بمؤشر واحد فقط هو **`rear`** لأن **`rear->next`** بيشاور دايماً على **`front`**!'], notebook: { title: 'Section 5.4.2:', lines: [{ en: 'Single pointer rear is enough: front is always rear->next.', ar: 'مؤشر rear واحد يكفي لأن front هو دائماً rear->next.' }] } },
      {
        num: 54, title: 'بنية كلاس Circular Linked Queue', enTitle: 'QUEUE IMPLEMENTATION',
        explanation: ['ذكية جداً في السلايد: بدل مؤشرين (`front` و`rear`) بنخزّن مؤشر `rear` فقط، ولأن القائمة دائرية نقدر نوصل للمقدمة في `O(1)` عبر `rear->next`!'],
        code: {
          label: 'كود السلايد — كلاس Circular Linked Queue',
          lang: 'C++',
          code: '#include <iostream>\nusing namespace std;\n\n// Node structure\nstruct Node {\n    int data;\n    Node* next;\n};\n\n// Circular Queue class\nclass CircularQueue {\nprivate:\n    Node* rear; // rear pointer (we can reach front via rear->next)\n\npublic:\n    CircularQueue() {\n        rear = nullptr;\n    }',
          lines: [
            { code: 'struct Node { int data; Node* next; };', desc: 'بنية العقدة الأساسية في القائمة المتصلة الدائرية' },
            { code: 'Node* rear;', desc: 'مؤشر واحد فقط على آخر عقدة — ويمكن الوصول لأول عقدة (front) مباشرة عبر rear->next!' },
            { code: 'CircularQueue() { rear = nullptr; }', desc: 'البداية بقائمة دائرية فارغة (rear = nullptr)' }
          ]
        },
        notebook: { title: 'Circular LL Class:', lines: [{ en: 'Only Node* rear needed; front = rear->next.', ar: 'مؤشر rear فقط والوصول للأمام عبر rear->next.' }] }
      },
      {
        num: 55, title: 'كود Enqueue (Circular LL)', enTitle: 'ENQUEUE IMPLEMENTATION',
        explanation: ['إضافة عقدة في الطابور الدائري المتصل: لو فارغ العقدة تشاور على نفسها (`newNode->next = newNode`)؛ غير كده نربطها بـ `rear->next` (الأمام) ونحدّث `rear`.'],
        code: {
          label: 'كود السلايد — enqueue() (Circular Linked Queue)',
          lang: 'C++',
          code: '// Enqueue: Add an element to the rear\nvoid enqueue(int value) {\n    Node* newNode = new Node();\n    newNode->data = value;\n\n    if (isEmpty()) {\n        newNode->next = newNode; // first node points to itself\n        rear = newNode;\n    }\n    else {\n        newNode->next = rear->next; // new node points to front\n        rear->next = newNode;       // old rear points to new node\n        rear = newNode;             // move rear to the new node\n    }\n\n    cout << "Enqueued: " << value << endl;\n}',
          lines: [
            { code: 'Node* newNode = new Node(); newNode->data = value;', desc: 'إنشاء العقدة الجديدة وتعبئة قيمتها' },
            { code: 'if (isEmpty()) { newNode->next = newNode; rear = newNode; }', desc: 'لو أول عقدة: تشير لنفسها لإغلاق الحلقة وتصبح هي rear' },
            { code: 'newNode->next = rear->next;', desc: 'نربط العقدة الجديدة لتشير إلى front الحالي (وهو rear->next)' },
            { code: 'rear->next = newNode;', desc: 'نجعل آخر عقدة قديمة تشير للعقدة الجديدة' },
            { code: 'rear = newNode;', desc: 'نحرّك مؤشر rear ليقف على العقدة الجديدة (الترتيب هنا حرج!)' }
          ]
        },
        notebook: { title: 'CLL enqueue():', lines: [{ en: 'newNode->next = rear->next; rear->next = newNode; rear = newNode;', ar: 'ربط الجديدة بالأمام ← ربط rear القديم بالجديدة ← تحديث rear.' }] }
      },
      {
        num: 56, title: 'كود Dequeue (Circular LL)', enTitle: 'DEQUEUE IMPLEMENTATION',
        explanation: ['حذف العقدة الأمامية `front = rear->next`: لو عقدة واحدة (`rear == front`) نصفّر `rear = nullptr`، غير كده نجعل `rear->next` يتخطاها إلى `front->next` ثم `delete front`.'],
        code: {
          label: 'كود السلايد — dequeue() (Circular Linked Queue)',
          lang: 'C++',
          code: '// Dequeue: Remove an element from the front\nvoid dequeue() {\n    if (isEmpty()) {\n        cout << "Queue is empty! Nothing to dequeue." << endl;\n        return;\n    }\n\n    Node* front = rear->next;\n\n    // If only one node in queue\n    if (rear == front) {\n        cout << "Dequeued: " << front->data << endl;\n        rear = nullptr;\n    }\n    else {\n        cout << "Dequeued: " << front->data << endl;\n        rear->next = front->next; // rear now skips the front node\n    }\n\n    delete front;\n}',
          lines: [
            { code: 'if (isEmpty()) { ... return; }', desc: 'فحص الفراغ قبل الحذف' },
            { code: 'Node* front = rear->next;', desc: 'الوصول لأول عقدة في الطابور الدائري عبر rear->next' },
            { code: 'if (rear == front) { ... rear = nullptr; }', desc: 'لو توجد عقدة واحدة فقط في الحلقة، يصبح الطابور فارغاً' },
            { code: 'rear->next = front->next;', desc: 'لو أكثر من عقدة: نربط rear بالعقدة الثانية لتخطّي front وإبقاء الحلقة مغلقة' },
            { code: 'delete front;', desc: 'تحرير ذاكرة العقدة المحذوفة من الـ Heap' }
          ]
        },
        notebook: { title: 'CLL dequeue():', lines: [{ en: 'front = rear->next; rear->next = front->next; delete front;', ar: 'تخطي front وإبقاء الحلقة مغلقة ثم تحرير الذاكرة.' }] }
      },
      {
        num: 57, title: 'كود isEmpty() (Circular LL)', enTitle: 'ISEMPTY() IMPLEMENTATION',
        explanation: ['فحص فراغ الطابور الدائري المتصل في `O(1)` بفحص `rear == nullptr`.'],
        code: {
          label: 'كود السلايد — isEmpty() (Circular Linked Queue)',
          lang: 'C++',
          code: '// Check if queue is empty\nbool isEmpty() {\n    return rear == nullptr;\n}',
          lines: [
            { code: 'return rear == nullptr;', desc: 'القائمة الدائرية فارغة فقط عندما يكون مؤشر rear فارغاً' }
          ]
        },
        notebook: { title: 'CLL isEmpty():', lines: [{ en: 'return rear == nullptr;', ar: 'فحص الفراغ عبر rear.' }] }
      },
      {
        num: 58, title: 'كود Peek (Circular LL)', enTitle: 'PEEK IMPLEMENTATION',
        explanation: ['معاينة العنصر الأمامي في `O(1)` مباشرة عبر `rear->next->data`.'],
        code: {
          label: 'كود السلايد — peek() (Circular Linked Queue)',
          lang: 'C++',
          code: '// Peek: Show the front element\nvoid peek() {\n    if (isEmpty()) {\n        cout << "Queue is empty! Nothing to peek." << endl;\n    }\n    else {\n        cout << "Front element: " << rear->next->data << endl;\n    }\n}',
          lines: [
            { code: 'if (isEmpty())', desc: 'فحص الفراغ قبل الوصول للمؤشر' },
            { code: 'cout << "Front element: " << rear->next->data << endl;', desc: 'بما أن rear->next هو front، نقرأ قيمته مباشرة في O(1)' }
          ]
        },
        notebook: { title: 'CLL peek():', lines: [{ en: 'Print rear->next->data.', ar: 'معاينة الأمام عبر rear->next->data.' }] }
      },
      {
        num: 59, title: 'كود Display (Circular LL)', enTitle: 'DISPLAY IMPLEMENTATION',
        explanation: ['طباعة الحلقة الدائرية باستخدام `do ... while (temp != rear->next)` لأننا نبدأ من `rear->next` فلازم نطبع أول عقدة قبل فحص شرط الرجوع لنفس النقطة!'],
        code: {
          label: 'كود السلايد — display() (Circular Linked Queue)',
          lang: 'C++',
          code: '// Display: Show all elements in the circular queue\nvoid display() {\n    if (isEmpty()) {\n        cout << "Queue is empty!" << endl;\n        return;\n    }\n\n    cout << "Queue elements: ";\n    Node* temp = rear->next; // start from front\n    do {\n        cout << temp->data << " ";\n        temp = temp->next;\n    } while (temp != rear->next); // stop when we reach front again\n    cout << endl;\n}',
          lines: [
            { code: 'Node* temp = rear->next;', desc: 'نبدأ المرور من أول عقدة (front)' },
            { code: 'do { ... }', desc: 'نستخدم do-while حتى ندخل الحلقة مرة واحدة على الأقل قبل فحص شرط التوقف' },
            { code: 'cout << temp->data << " "; temp = temp->next;', desc: 'نطبع العقدة الحالية ونتقدم للتالية في الدائرة' },
            { code: 'while (temp != rear->next);', desc: 'نتوقف فور العودة لنقطة البداية (front) لتجنب حلقة لا نهائية!' }
          ]
        },
        notebook: { title: 'CLL display():', lines: [{ en: 'Use do-while (temp != rear->next) to print circle once.', ar: 'do-while للتوقف عند العودة إلى البداية.' }] }
      },
      {
        num: 60, title: 'استخدام Circular LL Queue في main() (1)', enTitle: 'USAGE "MAIN()"',
        explanation: ['تشغيل الطابور الدائري المتصل في `main()` للتأكد من الإضافة والحذف والمعاينة والطباعة الدائرية.'],
        code: {
          label: 'كود السلايد — main() (Circular Linked Queue)',
          lang: 'C++',
          code: 'int main() {\n    CircularQueue q;\n\n    q.enqueue(10);\n    q.enqueue(20);\n    q.enqueue(30);\n    q.enqueue(40);\n    q.display();\n\n    q.peek();\n\n    q.dequeue();\n    q.display();\n\n    q.enqueue(50);\n    q.enqueue(60);\n    q.display();\n\n    q.peek();\n\n    return 0;\n}',
          lines: [
            { code: 'q.enqueue(10) .. q.enqueue(40); q.display();', desc: 'إضافة 10، 20، 30، 40 وعرضها' },
            { code: 'q.peek(); q.dequeue(); q.display();', desc: 'معاينة 10 ثم حذفها، والمتبقي 20 30 40' },
            { code: 'q.enqueue(50); q.enqueue(60); q.display(); q.peek();', desc: 'إضافة 50 و60 وعرض 20 30 40 50 60 والمقدمة 20' }
          ],
          output: 'Queue elements: 10 20 30 40\nFront element: 10\nDequeued: 10\nQueue elements: 20 30 40\nQueue elements: 20 30 40 50 60\nFront element: 20'
        },
        notebook: { title: 'CLL main():', lines: [{ en: 'Test enqueue, peek, dequeue, and circular display.', ar: 'اختبار كل عمليات الطابور الدائري المتصل.' }] }
      },
      { num: 61, title: 'استخدام Circular LL Queue في main() (2)', enTitle: 'USAGE "MAIN()" (CONT.)', explanation: ['صورة مخرجات تنفيذ `main()` للتحقق من بقاء الحلقة سليمة بعد الحذف والإضافة.'], notebook: { title: 'CLL Output:', lines: [{ en: 'Verify circular linked queue output.', ar: 'التحقق من سلامة الحلقة.' }] } },
      { num: 62, title: 'فاصل: 5.5 Priority Queue Implementation', enTitle: '5.5. PRIORITY QUEUE IMPLEMENTATION', explanation: ['تنفيذ طابور الأولوية باستخدام **Sorted Linked List** بحيث أعلى أولوية تبقى دايماً في `front`.'], notebook: { title: 'Section 5.5:', lines: [{ en: 'Sorted linked list implementation of Priority Queue.', ar: 'طابور أولوية بقائمة متصلة مرتبة.' }] } },
      {
        num: 63, title: 'فكرة تنفيذ Priority Queue بقائمة مرتبة', enTitle: 'Priority Queue Concept',
        explanation: ['ليه بنرتبها أثناء الإدراج (`enqueue`)؟ عشان السحب (`dequeue`) يبقى فوري `O(1)`!'],
        points: [
          { term: 'Each element has a priority assigned to it; higher priority is processed before lower priority.', desc: 'الأعلى أولوية بيخرج الأول قبل الأقل.' },
          { term: 'A Priority Queue using a Linked List can be implemented by maintaining the list in sorted order based on priority.', desc: 'بنحافظ على الـ Linked List **مرتبة حسب الأولوية**.' },
          { term: 'Insertion traverses the list to find the right position so highest priority is always at the front.', desc: 'الإدراج بيدوّر على المكان الصحيح (`O(n)`)، عشان أعلى أولوية تفضل دايماً في الأول.' }
        ],
        notebook: { title: 'Sorted LL Priority Queue:', lines: [{ en: 'Enqueue: O(n) sorted insert | Dequeue/Peek: O(1) at front.', ar: 'الإدراج O(n)، السحب والمعاينة O(1).' }] }
      },
      { num: 64, title: 'مخطط Priority Queue (1)', enTitle: 'Priority Queue Diagram 1', explanation: ['صورة توضيحية لمقارنة أولوية العنصر الجديد مع العقد الموجودة.'], notebook: { title: 'PQ Visual 1:', lines: [{ en: 'Compare priority with existing nodes.', ar: 'مقارنة الأولوية.' }] } },
      { num: 65, title: 'مخطط Priority Queue (2)', enTitle: 'Priority Queue Diagram 2', explanation: ['صورة إدراج العنصر في منتصف القائمة حسب أولويته.'], notebook: { title: 'PQ Visual 2:', lines: [{ en: 'Insert in sorted priority position.', ar: 'الإدراج في الموضع المرتب.' }] } },
      { num: 66, title: 'مخطط Priority Queue (3)', enTitle: 'Priority Queue Diagram 3', explanation: ['صورة سحب أعلى أولوية دايماً من `front`.'], notebook: { title: 'PQ Visual 3:', lines: [{ en: 'Dequeue always removes from front.', ar: 'السحب دائماً من front.' }] } },
      {
        num: 67, title: 'بنية كلاس Priority Queue', enTitle: 'PRIORITY QUEUE IMPLEMENTATION',
        explanation: ['كل عقدة هنا تحتوي على حقل إضافي اسمه `priority` بجانب `data` و`next`، ونحتفظ بمؤشر `front` يشير دائماً لأعلى أولوية.'],
        code: {
          label: 'كود السلايد — كلاس PriorityQueue',
          lang: 'C++',
          code: '#include <iostream>\nusing namespace std;\n\nstruct Node {\n    int data;\n    int priority;\n    Node* next;\n};\n\nclass PriorityQueue {\nprivate:\n    Node* front;\n\npublic:\n    PriorityQueue() {\n        front = nullptr;\n    }',
          lines: [
            { code: 'int data; int priority; Node* next;', desc: 'العقدة تخزن القيمة + رقم الأولوية (الأكبر = أولوية أعلى) + مؤشر التالي' },
            { code: 'Node* front;', desc: 'يشير دائماً للعنصر صاحب أعلى أولوية في مقدمة الطابور' },
            { code: 'PriorityQueue() { front = nullptr; }', desc: 'بداية طابور الأولوية فارغاً' }
          ]
        },
        notebook: { title: 'PQ Class:', lines: [{ en: 'Node fields: data, priority, next; front = nullptr.', ar: 'حقول العقدة: القيمة، الأولوية، التالي.' }] }
      },
      {
        num: 68, title: 'كود Enqueue (Priority Queue)', enTitle: 'ENQUEUE IMPLEMENTATION',
        explanation: ['إدراج مرتّب حسب الأولوية (`O(n)`): لو الطابور فارغ أو أولوية الجديد أكبر من `front->priority` يدخل في المقدمة، غير كده نمشي بـ `temp` حتى نجد الموضع الصحيح.'],
        code: {
          label: 'كود السلايد — enqueue() (Priority Queue)',
          lang: 'C++',
          code: 'void enqueue(int data, int priority) {\n    Node* newNode = new Node();\n    newNode->data = data;\n    newNode->priority = priority;\n    newNode->next = nullptr;\n\n    // If queue is empty OR new node has higher priority\n    if (front == nullptr || priority > front->priority) {\n        newNode->next = front;\n        front = newNode;\n    }\n    else {\n        Node* temp = front;\n        while (temp->next != nullptr &&\n               temp->next->priority >= priority) {\n            temp = temp->next;\n        }\n        newNode->next = temp->next;\n        temp->next = newNode;\n    }\n}',
          lines: [
            { code: 'Node* newNode = new Node(); ...', desc: 'إنشاء عقدة جديدة وتخزين data و priority وضبط next = nullptr' },
            { code: 'if (front == nullptr || priority > front->priority)', desc: 'لو القائمة فارغة أو العنصر الجديد أولويته أكبر من المقدمة: يُدرج في البداية مباشرة' },
            { code: 'newNode->next = front; front = newNode;', desc: 'ربط العقدة الجديدة قبل front وتحديث front' },
            { code: 'while (temp->next != nullptr && temp->next->priority >= priority)', desc: 'نمشي في القائمة طالما العقدة التالية لها أولوية أكبر أو مساوية (للحفاظ على FIFO عند تساوي الأولوية!)' },
            { code: 'newNode->next = temp->next; temp->next = newNode;', desc: 'إدراج العقدة الجديدة في مكانها المرتب بين temp و temp->next' }
          ]
        },
        notebook: { title: 'PQ enqueue():', lines: [{ en: 'Traverse while next->priority >= priority, then splice in.', ar: 'الإدراج في الموضع المرتب حسب الأولوية.' }] }
      },
      {
        num: 69, title: 'كود Dequeue (Priority Queue)', enTitle: 'DEQUEUE IMPLEMENTATION',
        explanation: ['بما إن القائمة مرتّبة دائماً، فأعلى أولوية موجودة في `front` — لذلك السحب يتم في `O(1)` فوراً!'],
        code: {
          label: 'كود السلايد — dequeue() (Priority Queue)',
          lang: 'C++',
          code: '// Remove highest priority element and print it\nvoid dequeue() {\n    if (front == nullptr) {\n        cout << "Priority Queue is empty!" << endl;\n    }\n    else {\n        Node* temp = front;\n        cout << "Dequeued -> Data: " << temp->data\n             << " | Priority: " << temp->priority << endl;\n        front = front->next;\n        delete temp;\n    }\n}',
          lines: [
            { code: 'if (front == nullptr)', desc: 'فحص الفراغ قبل السحب' },
            { code: 'Node* temp = front;', desc: 'حفظ عنوان العقدة الأعلى أولوية لتحرير ذاكرتها' },
            { code: 'cout << "Dequeued -> Data: " << temp->data << ...;', desc: 'طباعة بيانات وأولوية العنصر المسحوب' },
            { code: 'front = front->next; delete temp;', desc: 'تقديم front للعقدة التالية وحذف العقدة القديمة من الـ Heap في O(1)' }
          ]
        },
        notebook: { title: 'PQ dequeue():', lines: [{ en: 'Remove front node in O(1).', ar: 'حذف الأول في O(1).' }] }
      },
      {
        num: 70, title: 'كود Peek (Priority Queue)', enTitle: 'PEEK IMPLEMENTATION',
        explanation: ['معاينة العنصر صاحب أعلى أولوية (`front`) في `O(1)` بدون حذفه.'],
        code: {
          label: 'كود السلايد — peek() (Priority Queue)',
          lang: 'C++',
          code: '// Peek highest priority element\nvoid peek() {\n    if (front == nullptr) {\n        cout << "Priority Queue is empty!" << endl;\n    }\n    else {\n        cout << "Peek -> Data: " << front->data\n             << " | Priority: " << front->priority << endl;\n    }\n}',
          lines: [
            { code: 'if (front == nullptr)', desc: 'فحص الفراغ أولاً' },
            { code: 'cout << "Peek -> Data: " << front->data << ...;', desc: 'طباعة قيمة وأولوية أعلى عنصر بدون حذفه' }
          ]
        },
        notebook: { title: 'PQ peek():', lines: [{ en: 'Print front->data and front->priority.', ar: 'معاينة أعلى أولوية.' }] }
      },
      {
        num: 71, title: 'كود Display (Priority Queue)', enTitle: 'DISPLAY IMPLEMENTATION',
        explanation: ['عرض كل العناصر مرتبة حسب الأولوية من الأعلى للأقل بصيغة `data(priority) -> ... -> NULL`.'],
        code: {
          label: 'كود السلايد — display() (Priority Queue)',
          lang: 'C++',
          code: '// Display the queue\nvoid display() {\n    if (front == nullptr) {\n        cout << "Priority Queue is empty!" << endl;\n        return;\n    }\n    Node* temp = front;\n    cout << "Data(priority): ";\n    while (temp != nullptr) {\n        cout << temp->data << "(" << temp->priority << ") -> ";\n        temp = temp->next;\n    }\n    cout << "NULL" << endl;\n}',
          lines: [
            { code: 'if (front == nullptr) { ... return; }', desc: 'التأكد أن الطابور غير فارغ' },
            { code: 'Node* temp = front;', desc: 'مؤشر مؤقت يبدأ من أعلى أولوية' },
            { code: 'while (temp != nullptr)', desc: 'المرور على كل العقد حتى نهاية القائمة' },
            { code: 'cout << temp->data << "(" << temp->priority << ") -> ";', desc: 'طباعة القيمة وبجانبها رقم الأولوية بين قوسين' },
            { code: 'cout << "NULL" << endl;', desc: 'طباعة نهاية القائمة المتصلة' }
          ]
        },
        notebook: { title: 'PQ display():', lines: [{ en: 'Print data(priority) from front to NULL.', ar: 'طباعة القيم وأولوياتها حتى NULL.' }] }
      },
      {
        num: 72, title: 'استخدام Priority Queue في main() (1)', enTitle: 'USAGE "MAIN()"',
        explanation: ['تجربة إدراج 4 عناصر بأولويات غير مرتبة (2 ثم 4 ثم 3 ثم 5) ومشاهدة خروج `40(5)` أولاً ثم `30(4)` بغض النظر عن ترتيب الإدخال!'],
        code: {
          label: 'كود السلايد — main() (Priority Queue)',
          lang: 'C++',
          code: 'int main() {\n    PriorityQueue pq;\n\n    pq.enqueue(10, 2);\n    pq.enqueue(30, 4);\n    pq.enqueue(20, 3);\n    pq.enqueue(40, 5);\n\n    pq.display();\n    pq.peek();\n\n    pq.dequeue();\n    pq.display();\n    pq.peek();\n\n    return 0;\n}',
          lines: [
            { code: 'pq.enqueue(10, 2); pq.enqueue(30, 4); pq.enqueue(20, 3); pq.enqueue(40, 5);', desc: 'إدراج 4 عناصر فتترتب تلقائياً تنازلياً: 40(5) -> 30(4) -> 20(3) -> 10(2)' },
            { code: 'pq.display(); pq.peek();', desc: 'عرض الترتيب المرتّب ومعاينة 40 صاحب أعلى أولوية (5)' },
            { code: 'pq.dequeue(); pq.display(); pq.peek();', desc: 'سحب 40(5) أولاً فيصبح 30(4) هو المقدمة الجديدة' }
          ],
          output: 'Data(priority): 40(5) -> 30(4) -> 20(3) -> 10(2) -> NULL\nPeek -> Data: 40 | Priority: 5\nDequeued -> Data: 40 | Priority: 5\nData(priority): 30(4) -> 20(3) -> 10(2) -> NULL\nPeek -> Data: 30 | Priority: 4'
        },
        notebook: { title: 'PQ main():', lines: [{ en: 'Insert unsorted priorities and verify highest priority exits first.', ar: 'التحقق من خروج الأعلى أولوية أولاً.' }] }
      },
      { num: 73, title: 'استخدام Priority Queue في main() (2)', enTitle: 'USAGE "MAIN()" (CONT.)', explanation: ['صورة مخرجات تنفيذ `PriorityQueue` التي تؤكد خروج `40(5)` أولاً ثم `30(4)`.'], notebook: { title: 'PQ Output:', lines: [{ en: 'Verify dequeue order matches priority.', ar: 'التحقق من خروج الأعلى أولوية أولاً.' }] } },
      { num: 74, title: 'فاصل: 5.6 مكتبة القوالب القياسية (STL)', enTitle: '5.6. STANDARD TEMPLATE LIBRARY (STL)', explanation: ['ندخل دلوقتي في **C++ STL** — بدل ما تكتب Stack وQueue وLinked List من الصفر كل مرة، C++ بتديك نسخ جاهزة ومختبرة وسريعة!'], notebook: { title: 'Section 5.6:', lines: [{ en: 'Standard Template Library (STL): ready-made generic C++ components.', ar: 'مكتبة القوالب القياسية في C++.' }] } },
      {
        num: 75, title: 'ما هي الـ STL؟ (5.6.1 What is STL?)', enTitle: '5.6.1. WHAT IS STL?',
        explanation: ['تعريف مبتكري المكتبة (`Alexander Stepanov & Meng Lee`):'],
        points: [
          { term: 'The Standard Template Library provides a set of well structured generic C++ components that work together in a seamless way.', desc: 'مجموعة مكونات C++ عامة (**generic templates**) منظمة جداً وتشتغل مع بعضها بسلاسة تامة.' }
        ],
        notebook: { title: 'What is STL:', lines: [{ en: 'Structured generic C++ components working seamlessly together.', ar: 'مكونات عامة جاهزة تعمل معاً بسلاسة.' }] }
      },
      {
        num: 76, title: 'مكونات الـ STL والبرمجة العامة', enTitle: 'WHAT IS STL (CONT.) ?',
        explanation: ['الـ STL مبنية من قوالب كلاسات ودوال قابلة للتركيب مع بعضها (`composable`):'],
        points: [
          { term: 'Helper class & function templates: operators, pair', desc: 'قوالب مساعدة زي `pair` وعوامل المقارنة.' },
          { term: 'Container & iterator class templates', desc: 'الحاويات (`Containers`) والمؤشرات التكرارية (`Iterators`).' },
          { term: 'Generic algorithms that operate over iterators', desc: 'خوارزميات عامة (زي `sort`, `find`) بتشتغل على الـ iterators.' },
          { term: 'Function objects & Adaptors', desc: 'دوال الكائنات (`functors`) والمحولات (`stack`, `queue`, `priority_queue`).' },
          { term: 'Enables generic programming & extensible.', desc: 'بتحقق البرمجة العامة وقابلة للتوسعة.' }
        ],
        notebook: { title: 'STL Pieces:', lines: [{ en: 'Helpers, Containers, Iterators, Algorithms, Functors, Adaptors.', ar: 'مكونات STL الستة.' }] }
      },
      {
        num: 77, title: 'ليه نستخدم STL؟ (Reuse, Flexibility, Efficiency)', enTitle: '5.6.2. GENERIC PROGRAMMING: WHY USE STL?',
        explanation: ['تلات أسباب رئيسية بتخلي أي مبرمج C++ يعتمد على الـ STL:'],
        points: [
          { term: 'Reuse: "write less, do more"', desc: 'إعادة الاستخدام: اكتب كود أقل وتنجز أكتر، وآمنة للأنواع (**type-safe**).' },
          { term: 'Flexibility: Iterators decouple algorithms from containers', desc: 'المرونة: الـ Iterators بتفصل الخوارزمية عن نوع الحاوية.' },
          { term: 'Efficiency: Templates avoid virtual function overhead; strict time complexity', desc: 'الكفاءة: القوالب بتتجنب تكلفة الدوال الافتراضية وملتزمة بتعقيد زمني صارم.' }
        ],
        notebook: { title: 'Why STL:', lines: [{ en: 'Reuse, Flexibility, Efficiency.', ar: 'إعادة الاستخدام، المرونة، والكفاءة.' }] }
      },
      {
        num: 78, title: 'مميزات STL: Containers, Iterators & Algorithms', enTitle: '5.6.3. STL FEATURES',
        explanation: ['التقسيم الثلاثي الشهير لمكتبة STL:'],
        points: [
          { term: 'Containers — Sequential: vector, deque, list', desc: 'حاويات تسلسلية.' },
          { term: 'Containers — Associative: set, multiset, map, multimap', desc: 'حاويات ترابطية (مبنية على أشجار متوازنة).' },
          { term: 'Containers — Adapters: stack, queue, priority_queue', desc: 'محولات مبنية فوق حاويات تانية.' },
          { term: 'Iterators: input, output, forward, bidirectional, random access', desc: '5 أنواع للمؤشرات التكرارية.' },
          { term: 'Generic Algorithms: mutating, non-mutating, sorting, numeric', desc: 'خوارزميات عامة للتعديل والبحث والترتيب والحسابات.' }
        ],
        notebook: { title: 'STL 3 Pillars:', lines: [{ en: 'Containers (Sequential/Associative/Adapters), Iterators, Algorithms.', ar: 'حاويات + تكرارات + خوارزميات.' }] }
      },
      {
        num: 79, title: 'نظرة عامة على حاويات STL', enTitle: '5.6.4. STL CONTAINER OVERVIEW',
        explanation: ['كل حاويات STL بتشترك في خصائص ثابتة:'],
        points: [
          { term: 'STL containers are Abstract Data Types (ADTs), parameterized by the type(s) they contain.', desc: 'كل حاوية هي `ADT` بتقبل نوع البيانات بين `< >` (مثلاً `vector<int>`).' },
          { term: 'begin()/end() for front-to-back; rbegin()/rend() for back-to-front.', desc: 'دوال إنشاء الـ iterators: `begin()/end()` للأمام و`rbegin()/rend()` بالعكس.' }
        ],
        notebook: { title: 'STL Iterators:', lines: [{ en: 'begin()/end() forward; rbegin()/rend() reverse.', ar: 'بداية/نهاية للأمام والعكس.' }] }
      },
      {
        num: 80, title: 'أنواع حاويات STL الثلاثة', enTitle: '5.6.5. TYPES OF STL CONTAINERS',
        explanation: ['مقارنة سريعة بين الـ 3 فئات (مهمة جداً في أسئلة الـ MCQ):'],
        points: [
          { term: 'Sequential containers: linear order independent of value (similar to arrays, not always contiguous).', desc: 'تسلسلية: الترتيب حسب الإدخال مش القيمة (`vector, deque, list`).' },
          { term: 'Associative containers: ordered by operator<, implemented as balanced binary trees.', desc: 'ترابطية: مرتبة بالمفتاح `<` ومبنية على **balanced binary trees** (`set, map`).' },
          { term: 'Adapters: provide restricted access interface (stack, queue, priority_queue).', desc: 'محولات: بتفرض واجهة وصول محددة فوق حاوية تانية.' }
        ],
        notebook: { title: 'Container Types:', lines: [{ en: 'Sequential (linear), Associative (balanced trees), Adapters (stack/queue/pq).', ar: 'تسلسلية، ترابطية، ومحولات.' }] }
      },
      { num: 81, title: 'فاصل: 5.7 عمليات STL العملية (أكواد C++)', enTitle: '5.7. STL OPERATIONS', explanation: ['السلايدات الجاية فيها أكواد C++ حرفية جاهزة لكل حاوية مع شرح عربي جنب كل سطر.'], notebook: { title: 'Section 5.7:', lines: [{ en: 'Practical STL C++ examples.', ar: 'أمثلة عملية لـ STL.' }] } },
      {
        num: 82, title: '5.7.1 عمليات القائمة المفردة (forward_list)', enTitle: '5.7.1. SINGLY LINKED LIST OPERATIONS',
        explanation: ['استخدام `std::forward_list` في C++ لإضافة عناصر من المقدمة وطباعتها بـ iterator.'],
        code: {
          label: 'كود السلايد — forward_list',
          lang: 'C++',
          code: '#include <forward_list>\nint main() {\n  forward_list<int> flist;\n  flist.push_front(30);\n  flist.push_front(20);\n  flist.push_front(10);\n  cout << "Elements: ";\n  for (forward_list<int>::iterator it = flist.begin(); it != flist.end(); ++it) {\n    cout << *it << " ";\n  }\n  cout << endl;\n  return 0;\n}',
          lines: [
            { code: '#include <forward_list>', desc: 'تضمين مكتبة القائمة المفردة القياسية' },
            { code: 'forward_list<int> flist;', desc: 'إنشاء قائمة أعداد صحيحة فارغة' },
            { code: 'flist.push_front(30);', desc: 'أضف 30 في المقدمة ← [30]' },
            { code: 'flist.push_front(20);', desc: 'أضف 20 في المقدمة ← [20, 30]' },
            { code: 'flist.push_front(10);', desc: 'أضف 10 في المقدمة ← [10, 20, 30]' },
            { code: 'for (forward_list<int>::iterator it = flist.begin(); it != flist.end(); ++it) {', desc: 'مرّ على القائمة بـ iterator من البداية للنهاية' },
            { code: 'cout << *it << " ";', desc: 'اطبع القيمة التي يشير إليها it' }
          ],
          output: 'Elements: 10 20 30'
        },
        notebook: { title: 'forward_list:', lines: [{ en: 'push_front(30,20,10) -> Elements: 10 20 30.', ar: 'الإضافة من الأمام تعكس ترتيب الإدخال.' }] }
      },
      {
        num: 83, title: '5.7.2 عمليات المكدس (stack)', enTitle: '5.7.2. STACK OPERATIONS',
        explanation: ['استخدام `std::stack` بمبدأ **LIFO** (`push`, `top`, `pop`).'],
        code: {
          label: 'كود السلايد — stack',
          lang: 'C++',
          code: '#include <stack>\nint main() {\n  stack<int> s;\n  s.push(8);\n  s.push(5);\n  s.push(6);\n  cout << s.top() << endl;\n  s.pop();\n  cout << s.top() << endl;\n}',
          lines: [
            { code: '#include <stack>', desc: 'تضمين مكتبة المكدس' },
            { code: 'stack<int> s;', desc: 'إنشاء مكدس أعداد صحيحة' },
            { code: 's.push(8);', desc: 'إدخال 8' },
            { code: 's.push(5);', desc: 'إدخال 5 فوق 8' },
            { code: 's.push(6);', desc: 'إدخال 6 فوق 5 (على القمة)' },
            { code: 'cout << s.top() << endl;', desc: 'اطبع القمة ← 6' },
            { code: 's.pop();', desc: 'احذف القمة (6)' },
            { code: 'cout << s.top() << endl;', desc: 'اطبع القمة الجديدة ← 5' }
          ],
          output: '6\n5'
        },
        notebook: { title: 'std::stack:', lines: [{ en: 'LIFO: push 8,5,6 -> top()=6, pop(), top()=5.', ar: 'آخر عنصر دخل (6) يخرج أولاً.' }] }
      },
      {
        num: 84, title: '5.7.3 عمليات الطابور (queue) — تنبيه خطأ في السلايد!', enTitle: '5.7.3. QUEUE OPERATIONS',
        explanation: ['**انتبه جداً لغلطة في كود السلايد!** السلايد كاتبة `q.top()` وده **خطأ Compile Error في C++** — في **`std::queue`** الدالة الصحيحة هي **`q.front()`** (بينما `top()` لـ `stack` و`priority_queue` فقط).'],
        code: {
          label: 'كود السلايد الحرفي (لاحظ q.top() خطأ — الصواب q.front())',
          lang: 'C++',
          code: '#include <queue>\nint main() {\n  queue<int> q;\n  q.push(8);\n  q.push(5);\n  q.push(6);\n  cout << q.top() << endl; // BUG in slide! Use q.front()\n  q.pop();\n  cout << q.top() << endl; // BUG in slide! Use q.front()\n}',
          lines: [
            { code: '#include <queue>', desc: 'تضمين مكتبة الطابور' },
            { code: 'queue<int> q;', desc: 'إنشاء طابور FIFO' },
            { code: 'q.push(8);', desc: 'إضافة 8 (في الأول)' },
            { code: 'q.push(5);', desc: 'إضافة 5' },
            { code: 'q.push(6);', desc: 'إضافة 6 (في الآخر)' },
            { code: 'cout << q.top() << endl; // BUG in slide! Use q.front()', desc: 'خطأ في السلايد! الصواب q.front() ← يطبع 8' },
            { code: 'q.pop();', desc: 'يحذف أول عنصر (8)' },
            { code: 'cout << q.top() << endl; // BUG in slide! Use q.front()', desc: 'خطأ في السلايد! الصواب q.front() ← يطبع 5' }
          ],
          output: '8\n5'
        },
        examSpot: { tag: 'Real Slide Bug!', items: [{ en: 'std::queue uses q.front(), NOT q.top()!', ar: 'نقطة ذهبية: `std::queue` مفيش فيه `top()` أصلاً — الدالة الصحيحة هي **`q.front()`**!' }] },
        notebook: { title: 'std::queue Bug Fix:', lines: [{ en: 'Use q.front(), NOT q.top(). FIFO output: 8 then 5.', ar: 'استخدم q.front() وليس q.top().' }] }
      },
      {
        num: 85, title: '5.7.4 عمليات طابور الأولوية (priority_queue)', enTitle: '5.7.4. PRIORITY_QUEUE OPERATIONS',
        explanation: ['بشكل افتراضي، **`std::priority_queue`** في C++ هو **Max-Heap** (أكبر رقم يخرج الأول!). جرب المحاكي التفاعلي تحت السلايد!'],
        code: {
          label: 'كود السلايد — priority_queue (Max-Heap افتراضي)',
          lang: 'C++',
          code: '#include <queue>\nint main() {\n  priority_queue<int> pq;\n  int ary[6] = {1, 4, 2, 8, 5, 7};\n  for (int i = 0; i < 6; pq.push(ary[i++]));\n  while (!pq.empty()) {\n    cout << pq.top() << " ";\n    pq.pop();\n  }\n}',
          lines: [
            { code: 'priority_queue<int> pq;', desc: 'افتراضياً Max-Heap: الأكبر له أعلى أولوية' },
            { code: 'int ary[6] = {1, 4, 2, 8, 5, 7};', desc: 'مصفوفة بيانات غير مرتبة' },
            { code: 'for (int i = 0; i < 6; pq.push(ary[i++]));', desc: 'أدخل كل العناصر الستة في طابور الأولوية' },
            { code: 'while (!pq.empty()) {', desc: 'كرر طالما الطابور غير فارغ' },
            { code: 'cout << pq.top() << " ";', desc: 'اطبع أكبر عنصر حالي' },
            { code: 'pq.pop();', desc: 'احذف أكبر عنصر حالي' }
          ],
          output: '8 7 5 4 2 1'
        },
        notebook: { title: 'Default priority_queue:', lines: [{ en: 'Default = Max-Heap => outputs descending: 8 7 5 4 2 1.', ar: 'افتراضياً Max-Heap: يطبع من الأكبر للأصغر.' }] }
      },
      {
        num: 86, title: 'تحويل priority_queue إلى Min-Heap باستخدام greater<int>', enTitle: 'CHANGING DEFAULT PRIORITY (Min-Heap)',
        explanation: ['لو عايز الأصغر هو اللي يخرج الأول، مرر `greater<int>` كمعامل تالت:'],
        code: {
          label: 'كود السلايد — Min priority_queue',
          lang: 'C++',
          code: '#include <queue>\n#include <deque>\nint main() {\n  priority_queue<int, deque<int>, greater<int>> pq;\n  pq.push(30);\n  pq.push(10);\n  pq.push(50);\n  pq.push(20);\n  cout << "Priority Queue elements (min first): ";\n  while (!pq.empty()) {\n    cout << pq.top() << " ";\n    pq.pop();\n  }\n}',
          lines: [
            { code: 'priority_queue<int, deque<int>, greater<int>> pq;', desc: 'Min-Heap: الأصغر له أعلى أولوية بفضل greater<int>' },
            { code: 'pq.push(30);', desc: 'إدخال 30' },
            { code: 'pq.push(10);', desc: 'إدخال 10' },
            { code: 'pq.push(50);', desc: 'إدخال 50' },
            { code: 'pq.push(20);', desc: 'إدخال 20' },
            { code: 'cout << pq.top() << " ";', desc: 'يطبع الأصغر أولاً ← 10 20 30 50' },
            { code: 'pq.pop();', desc: 'احذف الأصغر' }
          ],
          output: 'Priority Queue elements (min first): 10 20 30 50'
        },
        notebook: { title: 'Min-Heap PQ:', lines: [{ en: 'Use greater<int> to pop smallest element first.', ar: 'استخدم greater<int> لإخراج الأصغر أولاً.' }] }
      },
      {
        num: 87, title: 'أولوية مخصصة مع struct Task و ComparePriority', enTitle: 'CUSTOM PRIORITY COMPARATOR',
        explanation: ['لما يكون عندك `struct` فيه أكتر من حقل (اسم المهمة وأولويتها)، بتكتب Comparator مخصص بـ `operator()`.'],
        code: {
          label: 'كود السلايد — Task & ComparePriority',
          lang: 'C++',
          code: 'struct Task {\n  string name;\n  int priority;\n};\nstruct ComparePriority {\n  bool operator()(Task const& t1, Task const& t2) {\n    return t1.priority < t2.priority;\n  }\n};',
          lines: [
            { code: 'struct Task {', desc: 'تمثيل مهمة لها اسم وأولوية رقمية' },
            { code: 'string name;', desc: 'اسم المهمة' },
            { code: 'int priority;', desc: 'قيمة الأولوية' },
            { code: 'struct ComparePriority {', desc: 'مقارِن مخصص لتحديد ترتيب الأولوية' },
            { code: 'bool operator()(Task const& t1, Task const& t2) {', desc: 'دالة المقارنة بين مهمتين' },
            { code: 'return t1.priority < t2.priority;', desc: 'الأولوية الأكبر رقمياً تخرج أولاً' }
          ]
        },
        notebook: { title: 'Custom Comparator:', lines: [{ en: 't1.priority < t2.priority puts highest number on top.', ar: 'يرتب المهمة ذات الرقم الأعلى في القمة.' }] }
      },
      {
        num: 88, title: 'تشغيل ComparePriority داخل main()', enTitle: 'CUSTOM PRIORITY — MAIN()',
        explanation: ['اختبار إدخال 3 مهام بأولويات مختلفة وطباعتهم بترتيب الأولوية (5 ← 3 ← 1):'],
        code: {
          label: 'كود السلايد — تشغيل priority_queue<Task>',
          lang: 'C++',
          code: 'int main() {\n  priority_queue<Task, deque<Task>, ComparePriority> pq;\n  pq.push({"Task A", 3});\n  pq.push({"Task B", 1});\n  pq.push({"Task C", 5});\n  while (!pq.empty()) {\n    cout << pq.top().name << " with priority " << pq.top().priority << endl;\n    pq.pop();\n  }\n}',
          lines: [
            { code: 'priority_queue<Task, deque<Task>, ComparePriority> pq;', desc: 'طابور أولوية للمهام باستخدام المقارن المخصص' },
            { code: 'pq.push({"Task A", 3});', desc: 'إضافة Task A بأولوية 3' },
            { code: 'pq.push({"Task B", 1});', desc: 'إضافة Task B بأولوية 1' },
            { code: 'pq.push({"Task C", 5});', desc: 'إضافة Task C بأولوية 5 (الأعلى)' },
            { code: 'cout << pq.top().name << " with priority " << pq.top().priority << endl;', desc: 'اطبع المهمة الأعلى أولوية' },
            { code: 'pq.pop();', desc: 'احذفها للانتقال للتالية' }
          ],
          output: 'Task C with priority 5\nTask A with priority 3\nTask B with priority 1'
        },
        notebook: { title: 'Task PQ Output:', lines: [{ en: 'Task C (5) -> Task A (3) -> Task B (1).', ar: 'ترتيب الخروج من الأعلى أولوية للأدنى.' }] }
      },
      { num: 89, title: 'فاصل: 5.8 STL Vector والمصفوفات الديناميكية', enTitle: '5.8. STL VECTOR', explanation: ['القسم الأخير: ليه المصفوفة العادية مش كفاية، إزاي بنحجز مصفوفة ديناميكية بـ `new/delete[]`، وليه `std::vector` بيريحك من كل ده.'], notebook: { title: 'Section 5.8:', lines: [{ en: 'Dynamic arrays (new/delete[]) and std::vector.', ar: 'المصفوفات الديناميكية و std::vector.' }] } },
      {
        num: 90, title: 'قيود المصفوفة العادية مقابل Dynamic Arrays', enTitle: 'VECTOR (DYNAMIC ARRAYS)',
        explanation: ['ليه بنحتاج مصفوفات ديناميكية؟'],
        points: [
          { term: 'Array limitations: Must specify size first; may not know until runtime; must estimate max size; wastes memory.', desc: 'لازم تحدد الحجم وقت الكتابة، وده بيضطرنا نخمن حجم كبير يضيّع الذاكرة.' },
          { term: 'Dynamic arrays: Can grow and shrink as needed.', desc: 'المصفوفة الديناميكية بتكبر وتصغر وقت التشغيل حسب الحاجة.' }
        ],
        notebook: { title: 'Static vs Dynamic Array:', lines: [{ en: 'Static: fixed size (wastes memory). Dynamic: grows/shrinks at runtime.', ar: 'الثابتة محددة الحجم؛ الديناميكية مرنة وقت التشغيل.' }] }
      },
      {
        num: 91, title: 'إنشاء مصفوفة ديناميكية بـ new', enTitle: 'CREATING VECTOR (DYNAMIC ARRAYS)',
        explanation: ['باستخدام `new` ومؤشر بنحجز حجم المصفوفة وقت التشغيل (`runtime`):'],
        points: [
          { term: 'Use new operator with a pointer variable: DoublePtr d = new double[10];', desc: 'بتحجز 10 عناصر من نوع `double` في الـ Heap وتتعامل مع `d` زي أي مصفوفة عادية `d[i]`.' }
        ],
        notebook: { title: 'Dynamic Allocation:', lines: [{ en: 'd = new double[10]; allocates 10 doubles at runtime.', ar: 'حجز 10 عناصر ديناميكياً باستخدام new.' }] }
      },
      {
        num: 92, title: 'حذف المصفوفة الديناميكية بـ delete[]', enTitle: 'DELETING VECTOR (DYNAMIC ARRAYS)',
        explanation: ['كل حاجة تتحجز بـ `new[]` لازم تتمسح بـ `delete[]`:'],
        points: [
          { term: 'delete [] d; — De-allocates all memory for dynamic array (brackets indicate array).', desc: 'الأقواس `[]` ضرورية عشان تمسح المصفوفة كلها مش أول عنصر بس.' },
          { term: 'Recall: d still points there! Should set d = NULL;', desc: 'بعد الحذف `d` بيفضل **dangling pointer**، فلازم تصفره **`d = NULL;`**.' }
        ],
        notebook: { title: 'Freeing Dynamic Array:', lines: [{ en: 'Always use delete[] d; then set d = NULL;', ar: 'استخدم delete[] ثم صفّر المؤشر لتجنب dangling pointer.' }] }
      },
      {
        num: 93, title: 'دالة ترجع مصفوفة (Function Returning Array)', enTitle: 'FUNCTION THAT RETURNS AN ARRAY',
        explanation: ['قاعدة C++ مهمة في الامتحانات:'],
        points: [
          { term: 'int[] someFunction(); // ILLEGAL!', desc: 'ممنوع في C++ تحط `int[]` كنوع إرجاع لدالة.' },
          { term: 'int* someFunction(); // LEGAL!', desc: 'الصواب ترجع **مؤشر (`int*`)** لبداية المصفوفة.' }
        ],
        notebook: { title: 'Returning Arrays:', lines: [{ en: 'Return int*, never int[].', ar: 'رجّع مؤشر int* وليس int[].' }] }
      },
      {
        num: 94, title: 'ليه بنحتاج Destructor؟', enTitle: 'DESTRUCTOR NEED',
        explanation: ['لو كلاس بيحجز ذاكرة ديناميكية جوه الـ `constructor`، لازم يتحرر لما الكائن ينتهي!'],
        points: [
          { term: 'Dynamically-allocated variables do not go away until deleted.', desc: 'متغيرات الـ Heap مش بتتمسح لوحدها تلقائياً.' },
          { term: 'Must have means to deallocate when object is destroyed -> Answer: destructor!', desc: 'الحل هو كتابة **`destructor`** ينفّذ `delete[]` تلقائياً وقت تدمير الكائن.' }
        ],
        notebook: { title: 'Need for Destructor:', lines: [{ en: 'Free dynamic memory automatically when an object goes out of scope.', ar: 'تحرير الذاكرة الديناميكية تلقائياً عند انتهاء الكائن.' }] }
      },
      {
        num: 95, title: 'تعريف الـ Destructor (`~MyClass`)', enTitle: 'DESTRUCTORS',
        explanation: ['شكل وقواعد كتابة الـ Destructor:'],
        points: [
          { term: 'Opposite of constructor; automatically called when object is out-of-scope.', desc: 'عكس الـ Constructor، وبيتنده لوحده لما الكائن يطلع بره الـ scope.' },
          { term: 'Default version only removes ordinary variables, not dynamic variables.', desc: 'النسخة الافتراضية مش بتمسح حجز الـ `new`.' },
          { term: 'Defined like constructor, just add ~ : MyClass::~MyClass() { /* delete[] */ }', desc: 'نفس اسم الكلاس وقبله علامة **`~`** (بدون return type وبدون parameters).' }
        ],
        notebook: { title: 'Destructor Syntax:', lines: [{ en: '~ClassName() — auto-called on scope exit to clean up heap memory.', ar: 'يُكتب بعلامة ~ ويُستدعى تلقائياً عند انتهاء النطاق.' }] }
      },
      {
        num: 96, title: 'مقدمة إلى std::vector', enTitle: 'INTRODUCTION TO THE STL VECTOR',
        explanation: ['بدل وجع دماغ `new`/`delete[]`، استخدم **`std::vector`**:'],
        points: [
          { term: 'Can hold values of any type: vector<int> scores;', desc: 'بيخزن أي نوع بيانات.' },
          { term: 'Automatically adds space as more is needed; can use [] to access elements.', desc: 'بيوسّع مساحته تلقائياً، وتقدر توصل للعناصر بـ `[]` زي المصفوفة العادية.' }
        ],
        notebook: { title: 'std::vector:', lines: [{ en: 'Auto-resizing dynamic array with [] indexing.', ar: 'مصفوفة ديناميكية تلقائية التوسع.' }] }
      },
      {
        num: 97, title: 'طرق تعريف الـ Vector', enTitle: 'DECLARING VECTORS',
        explanation: ['أربع صيغ أساسية لتعريف `vector` (متنساش `#include <vector>`):'],
        points: [
          { term: 'vector<int> scores;', desc: 'vector فاضي.' },
          { term: 'vector<int> scores(30);', desc: 'حجم مبدئي 30 عنصر.' },
          { term: 'vector<int> scores(30, 0);', desc: '30 عنصر وكلهم متصفرين بقيمة `0`.' },
          { term: 'vector<int> finals(scores);', desc: 'نسخة مطابقة لحجم ومحتوى `scores`.' }
        ],
        notebook: { title: 'Vector Declarations:', lines: [{ en: 'empty | (n) | (n, initVal) | (otherVec).', ar: '4 صيغ لتعريف vector.' }] }
      },
      {
        num: 98, title: 'الإضافة ومعرفة الحجم: push_back() و size()', enTitle: 'ADDING ELEMENTS TO A VECTOR',
        explanation: ['الدالتين الأشهر للإضافة والاستعلام عن الطول:'],
        points: [
          { term: 'scores.push_back(75);', desc: 'إضافة عنصر في آخر الـ vector وتوسيعه تلقائياً عند الحاجة.' },
          { term: 'howbig = scores.size();', desc: 'إرجاع عدد العناصر المخزنة حالياً.' }
        ],
        notebook: { title: 'Vector Add & Size:', lines: [{ en: 'push_back(x) adds at end; size() returns count.', ar: 'push_back للإضافة و size للطول.' }] }
      },
      {
        num: 99, title: 'الحذف والفحص: pop_back(), clear(), empty()', enTitle: 'REMOVING VECTOR ELEMENTS',
        explanation: ['تلات دوال أساسية للحذف وفحص الفراغ:'],
        points: [
          { term: 'scores.pop_back();', desc: 'يحذف آخر عنصر في الـ vector.' },
          { term: 'scores.clear();', desc: 'يمسح كل عناصر الـ vector مرة واحدة.' },
          { term: 'while (!scores.empty()) ...', desc: 'يتحقق هل الـ vector فاضي ولا لأ.' }
        ],
        notebook: { title: 'Vector Remove & Check:', lines: [{ en: 'pop_back(), clear(), empty().', ar: 'حذف الأخير، مسح الكل، فحص الفراغ.' }] }
      },
      {
        num: 100, title: 'Priority Queue باستخدام Vector', enTitle: 'PRIORITY QUEUE USING VECTOR',
        explanation: ['استخدام `vector<int>` كحاوية داخلية (`underlying container`) لـ `priority_queue`:'],
        code: {
          label: 'كود السلايد — priority_queue<int, vector<int>>',
          lang: 'C++',
          code: '#include <queue>\n#include <vector>\nint main() {\n  priority_queue<int, vector<int>> pq;\n  pq.push(30);\n  pq.push(10);\n  pq.push(50);\n  pq.push(20);\n  cout << "Priority Queue elements (max first): ";\n  while (!pq.empty()) {\n    cout << pq.top() << " ";\n    pq.pop();\n  }\n}',
          lines: [
            { code: 'priority_queue<int, vector<int>> pq;', desc: 'Max-Heap باستخدام vector كحاوية داخلية' },
            { code: 'pq.push(30);', desc: 'إضافة 30' },
            { code: 'pq.push(10);', desc: 'إضافة 10' },
            { code: 'pq.push(50);', desc: 'إضافة 50' },
            { code: 'pq.push(20);', desc: 'إضافة 20' },
            { code: 'cout << pq.top() << " ";', desc: 'يطبع الأكبر أولاً ← 50 30 20 10' },
            { code: 'pq.pop();', desc: 'احذف الأكبر' }
          ],
          output: 'Priority Queue elements (max first): 50 30 20 10'
        },
        notebook: { title: 'PQ with Vector:', lines: [{ en: 'Outputs max first: 50 30 20 10.', ar: 'يخرج الأكبر أولاً.' }] }
      },
      { num: 101, title: 'ختام المحاضرة الخامسة (Thanks)', enTitle: 'THANKS', explanation: ['كده خلصنا كل 101 سلايد في المحاضرة الخامسة. ركّز قبل الامتحان على: `FIFO` مقابل `LIFO`، معادلة `(rear + 1) % capacity` وتنبيه `front > rear` في الدائري، وغلطة `q.top()` في سلايد 84 (`std::queue` بيستخدم `q.front()`).'], notebook: { title: 'Lecture 5 Cheat Sheet:', lines: [{ en: 'Circular: (rear+1)%cap. std::queue uses front(), NOT top().', ar: 'ملخص أهم نقاط الامتحان.' }] } }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
