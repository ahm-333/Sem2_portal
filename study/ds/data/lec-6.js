/* Data Structures (CS213 / CS200) — Lecture 6: Trees & Binary Search Trees (BST) */
(function (root) {
  'use strict';

  root.DS_SLIDE_LESSONS = root.DS_SLIDE_LESSONS || {};
  root.DS_SLIDE_LESSONS['6'] = {
    id: '6',
    courseId: 'data-structure',
    badgeCode: 'CS213 · LEC 06',
    kicker: 'DATA STRUCTURES · LECTURE 06',
    title: 'المحاضرة 6: الأشجار وأشجار البحث الثنائية (Trees & BST)',
    subtitle: 'شرح تفصيلي سطر بسطر لكل سلايدات الأشجار: المصطلحات، Binary Trees، طرق التجول (Pre/In/Post-order) مع محاكاة تفاعلية، Tree Search (DFS/BFS)، و BST (بحث، إدراج، حذف، وتجول).',
    sourceFile: 'DS_Lec06_Trees_BST.pdf',
    pdfPath: 'materials/ds/DS_Lec06_Trees_BST.pdf',
    slideBasePath: 'materials/slides/ds-lec6',
    sections: [
      { id: 'intro', title: '1. مقدمة ومصطلحات الأشجار', from: 1, to: 25 },
      { id: 'bt', title: '2. Binary Trees وتمثيلها', from: 26, to: 34 },
      { id: 'trav', title: '3. التجول (Traversals) و node_count', from: 35, to: 45 },
      { id: 'search', title: '4. البحث في الأشجار (DFS / BFS)', from: 46, to: 46 },
      { id: 'bst', title: '5. Binary Search Tree (BST)', from: 47, to: 68 }
    ],
    slides: [
      {
        num: 1,
        title: 'مقدمة المحاضرة 6: الأشجار (Trees)',
        enTitle: 'Data structures CS 200 — Lecture 6: Trees',
        explanation: [
          'المحاضرة السادسة بتبدأ معانا **الهياكل غير الخطية (`Non-Linear Data Structures`)** من خلال **الشجرة (`Tree`)** و**شجرة البحث الثنائية (`Binary Search Tree / BST`)**.',
          'على عكس Array وLinked List وStack وQueue اللي العناصر فيها ورا بعض في خط واحد، الشجرة بتمثل علاقات **هرمية (`hierarchical`)** زي المجلدات في الويندوز، والهيكل الإداري للشركات، وتصنيف الكلاسات في البرمجة.'
        ],
        notebook: { title: 'Lecture 6 Overview:', lines: [{ en: 'Trees: non-linear hierarchical data structures & Binary Search Trees (BST).', ar: 'الأشجار: هياكل غير خطية هرمية وأشجار البحث الثنائية.' }] }
      },
      {
        num: 2,
        title: 'أجندة المحاضرة (Agenda)',
        enTitle: 'Agenda',
        explanation: ['6 محاور متدرجة من تعريف الشجرة ومصطلحاتها لحد عمليات BST بالكامل.'],
        points: [
          { term: '6.1 Introduction', desc: 'الفرق بين Linear و Non-linear، ومصطلحات الشجرة الأساسية (root, parent, child, leaf, height, depth, degree, siblings).' },
          { term: '6.2 Binary Trees', desc: 'الشجرة الثنائية وتمثيلها في الذاكرة بـ struct فيه data و left و right.' },
          { term: '6.3 Binary Tree Traversals', desc: 'التجول العودي: Pre-order و In-order و Post-order وحساب node_count.' },
          { term: '6.4 Tree Search', desc: 'البحث بالعمق (DFS) والبحث بالعرض (BFS).' },
          { term: '6.5 Binary Search Tree (BST)', desc: 'قاعدة الترتيب (Left < Root < Right)، الإدراج، البحث، الحذف (3 حالات)، والتجول.' },
          { term: '6.6 Applications of Trees', desc: 'التطبيقات العملية للأشجار في علوم الحاسب.' }
        ],
        notebook: { title: 'Agenda:', lines: [{ en: 'Intro -> Binary Trees -> Traversals -> DFS/BFS -> BST -> Applications.', ar: 'مقدمة ← شجرة ثنائية ← تجول ← بحث ← BST ← تطبيقات.' }] }
      },
      {
        num: 3,
        title: 'فاصل: 6.1 Introduction',
        enTitle: '6.1. Introduction',
        explanation: ['بداية القسم الأول: فهم الفرق بين الهياكل الخطية وغير الخطية ومدخل إلى الأشجار.'],
        notebook: { title: 'Section 6.1:', lines: [{ en: 'Introduction to non-linear structures and trees.', ar: 'مقدمة الهياكل غير الخطية والأشجار.' }] }
      },
      {
        num: 4,
        title: 'أنواع هياكل البيانات (Types of Data Structure)',
        enTitle: '6.1.1 Types of data structure',
        explanation: ['المخطط على السلايد بيقسم هياكل البيانات لفرعين رئيسيين: **Linear** (زي Array, Linked List, Stack, Queue) و**Non-Linear** (زي Trees و Graphs).'],
        notebook: { title: 'Types of DS:', lines: [{ en: 'Linear (sequential) vs Non-linear (hierarchical / networked).', ar: 'خطية (متتالية) مقابل غير خطية (هرمية/شبكية).' }] }
      },
      {
        num: 5,
        title: 'الفرق الجوهري بين Linear و Non-linear',
        enTitle: 'Difference',
        explanation: ['السلايد دي بتلخص الفرق في طريقة تنظيم العناصر جوه الذاكرة والعلاقات بينها:'],
        points: [
          { term: 'Main difference between linear and nonlinear data structures lies in the way they organize data elements.', desc: 'الفرق الأساسي هو **طريقة تنظيم العناصر** جوه الهيكل.' },
          { term: 'In linear data structures, data elements are organized sequentially and therefore they are easy to implement in the computer’s memory.', desc: 'في الهياكل **الخطية**، العناصر بتتنظم بالتسلسل ورا بعض (سهل تمثيلها في الميموري).' },
          { term: 'In nonlinear data structures, a data element can be attached to several other data elements to represent specific relationships that exist among them.', desc: 'في الهياكل **غير الخطية**، العنصر الواحد يقدر يتصل بعدة عناصر أخرى لتمثيل علاقات محددة (زي علاقة أب بأبناء).' }
        ],
        notebook: { title: 'Linear vs Non-linear:', lines: [{ en: 'Linear: sequential. Non-linear: one element connects to multiple elements.', ar: 'خطي: تسلسلي. غير خطي: عنصر مرتبط بعدة عناصر.' }] }
      },
      {
        num: 6,
        title: 'مثال عملي: قاعدة بيانات موظفي شركة XYZ',
        enTitle: 'A SPECIFIC EXAMPLE',
        explanation: ['ليه بنحتاج شجرة أصلاً بدل ما نحط كل حاجة في List وخلاص؟'],
        points: [
          { term: 'Imagine that you are hired by company XYZ to organize all of their records into a computer database.', desc: 'تخيّل إن شركة XYZ طلبت منك تنظم كل سجلات الموظفين في قاعدة بيانات.' },
          { term: 'The first thing you are asked to do is create a database of names with all the company\'s management and employees.', desc: 'المطلوب تخزين أسماء كل الإدارة والموظفين ومناصبهم.' },
          { term: 'To start your work, you make a list of everyone in the company along with their position and other details.', desc: 'في البداية عملت قائمة (`list`) فيها كل شخص ومنصبه وتفاصيله.' }
        ],
        notebook: { title: 'Company XYZ Example:', lines: [{ en: 'A flat list stores names and titles, but hides the management hierarchy.', ar: 'القائمة المسطحة تخزن الأسماء لكنها تخفي الهيكل الإداري.' }] }
      },
      {
        num: 7,
        title: 'مقارنة القائمة (List) بالشجرة (Tree) في مثال الشركة',
        enTitle: 'Comparison',
        explanation: ['هنا بيظهر إمتى تختار `List` وإمتى تختار `Tree`:'],
        points: [
          { term: 'In one of the data structures, your data is organized into a list. This is very useful for keeping the names of the employees in alphabetical order so that we can locate the employee\'s record very quickly.', desc: 'الـ **List** ممتازة لو عايز ترتب الأسماء أبجدياً وتوصل لسجل موظف بسرعة.' },
          { term: 'However, this structure is not very useful for showing the relationships between employees.', desc: 'لكنها ضعيفة جداً في إظهار **مين مدير مين** وعلاقات التبعية بين الموظفين.' },
          { term: 'A tree structure is much better suited for this purpose.', desc: 'الـ **Tree** هي الأنسب لإظهار الهيكل الهرمي والعلاقات الإدارية.' }
        ],
        notebook: { title: 'List vs Tree:', lines: [{ en: 'List: alphabetical lookup. Tree: parent-child / manager-employee hierarchy.', ar: 'القائمة للترتيب الخطي؛ الشجرة لإظهار العلاقات الهرمية.' }] }
      },
      {
        num: 8,
        title: 'تعريف هيكل البيانات الشجري (Tree Data Structure)',
        enTitle: 'Tree data structure',
        explanation: ['التعريف الرسمي للشجرة وخصائصها الأساسية في علوم الحاسب:'],
        points: [
          { term: 'A Tree is a nonlinear data structure that models a hierarchical organization.', desc: 'الشجرة هيكل بيانات **غير خطي** بيمثّل تنظيماً هرمياً.' },
          { term: 'Each element may have several successors (called its "children")', desc: 'كل عنصر ممكن يكون ليه أكتر من عنصر تالي بيتسموا أبناؤه (**children**).' },
          { term: 'and every element except one (called the "root") has a unique predecessor (called its "parent").', desc: 'وكل عنصر ما عدا عنصر واحد بس اسمه الجذر (**root**) ليه أب وحيد (**unique parent**).' },
          { term: 'Computer file systems are trees, the inheritance structure for C++/Java classes is a tree.', desc: 'أمثلة مشهورة: نظام الملفات والمجلدات، وشجرة الوراثة في C++ وJava.' }
        ],
        notebook: { title: 'Tree Characteristics:', lines: [{ en: 'Each node: many children, exactly 1 parent (except root which has 0).', ar: 'لكل عقدة عدة أبناء وأب واحد فقط (ما عدا الجذر).' }] }
      },
      {
        num: 9,
        title: 'ما هي الشجرة وتطبيقاتها؟',
        enTitle: 'What is a tree ?',
        explanation: ['ملخص مركز للتعريف وتطبيقات الأشجار:'],
        points: [
          { term: 'An abstract model of a hierarchical structure.', desc: 'نموذج مجرد لأي بنية هرمية.' },
          { term: 'A tree consists of nodes with a parent-child relation.', desc: 'تتكون من عقد (**nodes**) بينها علاقة أب-ابن (**parent-child**).' },
          { term: 'Applications: Organization Charts, File Systems, Programming Environment.', desc: 'التطبيقات: الهياكل التنظيمية، أنظمة الملفات، وبيئات البرمجة (Syntax/Parse Trees).' }
        ],
        notebook: { title: 'Tree Applications:', lines: [{ en: 'Org charts, file systems, programming environments (parse trees).', ar: 'الهياكل التنظيمية، أنظمة الملفات، بيئات البرمجة.' }] }
      },
      {
        num: 10,
        title: 'التعريف العودي للشجرة: T = (r, S)',
        enTitle: 'Tree definition',
        explanation: ['التعريف الرياضي/العودي (`recursive definition`) للشجرة غير المرتبة:'],
        points: [
          { term: 'A tree is a pair (r, S), where r is a node and S is a set of disjoint trees, none of which contains r.', desc: 'الشجرة عبارة عن زوج `(r, S)`: عقدة `r`، ومجموعة `S` من أشجار منفصلة (**disjoint**) مفيش ولا واحدة منها بتحتوي `r`.' },
          { term: 'The node r is called the root of the tree T, and the elements of the set S are called its subtrees.', desc: 'العقدة `r` اسمها **root** (جذر الشجرة)، وعناصر المجموعة `S` اسمها **subtrees** (أشجار فرعية).' },
          { term: 'The set S, of course, may be empty. The elements of a tree are called its nodes.', desc: 'المجموعة `S` ممكن تكون فاضية (شجرة فيها جذر بس)، وعناصر الشجرة عموماً اسمها **nodes**.' }
        ],
        notebook: { title: 'Recursive Definition:', lines: [{ en: 'T = (r, S): r = root, S = set of disjoint subtrees (may be empty).', ar: 'الشجرة زوج (r, S): الجذر ومجموعة أشجار فرعية منفصلة.' }] }
      },
      {
        num: 11,
        title: 'الجذر (Root)، الأب (Parent)، والأبناء (Children)',
        enTitle: 'Root, parent and children',
        explanation: ['توضيح العلاقة بين الجذر وجذور الأشجار الفرعية:'],
        points: [
          { term: 'If T = (x, S) is a tree, then x is the root of T and S is its set of subtrees S = {T1, T2, T3, ..., Tn}.', desc: 'الشجرة `T = (x, S)` جذرها `x` وأشجارها الفرعية `{T1, T2, ..., Tn}`.' },
          { term: 'Each subtree Tj is itself a tree with its own root rj.', desc: 'كل شجرة فرعية `Tj` هي نفسها شجرة مستقلة ليها جذرها الخاص `rj`.' },
          { term: 'We call the node r the parent of each node rj, and we call the rj the children of r.', desc: 'بالتالي بنسمي `r` **parent** لكل `rj`، وبنسمي `rj` **children** للعقدة `r`.' }
        ],
        notebook: { title: 'Parent & Children:', lines: [{ en: 'Root r is the parent of every subtree root rj.', ar: 'الجذر r هو أب لكل جذور الأشجار الفرعية.' }] }
      },
      {
        num: 12,
        title: 'المصطلحات الأساسية (Leaf, Internal, Parent, Child)',
        enTitle: 'Basic terminology',
        explanation: ['أربعة تعريفات أساسية مضمونة في أي سؤال نظري عن الأشجار:'],
        points: [
          { term: '01: A node with no children is called a leaf. A node with at least one child is called an internal node.', desc: 'العقدة اللي **ملهاش أي أبناء** اسمها **leaf** (ورقة). واللي عندها **ابن واحد على الأقل** اسمها **internal node** (عقدة داخلية).' },
          { term: '02: The node having further sub-branches is called parent node.', desc: 'العقدة اللي متفرع منها فروع أخرى اسمها **parent node** (عقدة أب).' },
          { term: '03: Every node c other than the root is connected by an edge to some one other node p called the parent of c.', desc: 'كل عقدة `c` ما عدا الجذر متصلة بحافة واحدة بأب وحيد اسمه `p`.' },
          { term: '04: We also call c a child of p.', desc: 'ونسمي `c` ابناً (**child**) للعقدة `p`.' }
        ],
        notebook: { title: 'Basic Tree Terms:', lines: [{ en: 'Leaf: 0 children. Internal: >= 1 child.', ar: 'الورقة: بدون أبناء. الداخلية: لها ابن واحد على الأقل.' }] }
      },
      {
        num: 13,
        title: 'مثال تطبيقي على الأب والأبناء',
        enTitle: 'An example',
        explanation: ['تطبيق التعريفات السابقة على الشجرة المرسومة:'],
        points: [
          { term: 'n1 is the parent of n2, n3 and n4, while n2 is the parent of n5 and n6.', desc: 'العقدة `n1` أب لـ `n2, n3, n4`، والعقدة `n2` أب لـ `n5, n6`.' },
          { term: 'n2, n3, and n4 are children of n1, while n5 and n6 are children of n2.', desc: 'وبالمقابل `n2, n3, n4` أبناء `n1`، و`n5, n6` أبناء `n2`.' }
        ],
        notebook: { title: 'Example Mapping:', lines: [{ en: 'n1 -> {n2, n3, n4}; n2 -> {n5, n6}.', ar: 'قراءة العلاقات من الشجرة المرسومة.' }] }
      },
      {
        num: 14,
        title: 'اتصال الشجرة (Connected Tree)',
        enTitle: 'Connected tree',
        explanation: ['ليه الشجرة دايماً متصلة؟'],
        points: [
          { term: 'If we start at any node n other than the root, move to the parent of n, to the parent of the parent of n, and so on, we eventually reach the root of the tree.', desc: 'لو بدأت من أي عقدة غير الجذر وطلعت للأب ثم أب الأب، لازم في النهاية توصل للجذر (**root**).' },
          { term: 'For instance, starting at n7, we move to its parent, n4, and from there to n4’s parent, which is the root, n1.', desc: 'مثال: من `n7` ← نطلع لأبوها `n4` ← نطلع لأبوه الجذر `n1`.' }
        ],
        notebook: { title: 'Connected Tree:', lines: [{ en: 'Following parent links from any node always reaches the root.', ar: 'تتبع مؤشرات الأب من أي عقدة يصل دائماً للجذر.' }] }
      },
      {
        num: 15,
        title: 'المسار وطول المسار (Path and Path Length)',
        enTitle: 'Path and path length',
        explanation: ['خلي بالك من قانون **`k - 1`** في طول المسار لأنه سؤال امتحان كلاسيكي:'],
        points: [
          { term: 'Suppose m1, m2, ..., mk is a sequence of nodes such that m1 is the parent of m2, ..., down to mk-1 parent of mk.', desc: 'تسلسل العقد من أب لابن `m1 → m2 → ... → mk` يُسمى **مسار (`path`)** من `m1` إلى `mk`.' },
          { term: 'The path length or length of the path is k − 1, one less than the number of nodes on the path.', desc: '**طول المسار (`path length`) = `k - 1`** (يعني **عدد الحواف**، أقل بواحد من عدد العقد على المسار!).' }
        ],
        examSpot: { tag: 'High-Frequency MCQ', items: [{ en: 'Path length = number of edges = k - 1 (NOT k).', ar: 'احفظها: لو المسار فيه `k` عقد، يبقى طوله **`k - 1`** حافة!' }] },
        notebook: { title: 'Path Length:', lines: [{ en: 'Path of k nodes has length k - 1 (count of edges).', ar: 'طول المسار = عدد الحواف = k - 1.' }] }
      },
      {
        num: 16,
        title: 'مثال على طول المسار',
        enTitle: 'In our example (Path)',
        explanation: ['تطبيق مباشر على قانون `k - 1`:'],
        points: [
          { term: 'n1, n2, n6 is a path of length 2 from the root n1 to the node n6.', desc: 'المسار `n1, n2, n6` فيه **3 عقد**، فطول المسار = `3 - 1 = 2` (حافتين).' }
        ],
        notebook: { title: 'Path Example:', lines: [{ en: 'n1 -> n2 -> n6: 3 nodes => path length = 2.', ar: '3 عقد تعني طول مسار 2.' }] }
      },
      {
        num: 17,
        title: 'الارتفاع (Height) والعمق / المستوى (Depth / Level)',
        enTitle: 'Height and depth',
        explanation: ['أشهر اتنين بيتعكسوا في الامتحان! احفظ الاتجاه بتاع كل واحد: **Height من تحت لفوق**، و**Depth من فوق لتحت**:'],
        points: [
          { term: 'The height of a node n is the length of a longest path from n to a leaf.', desc: '**ارتفاع العقدة (`height`)** هو طول أطول مسار من العقدة `n` نزولاً إلى أبعد **ورقة (`leaf`)**.' },
          { term: 'The height of the tree is the height of the root.', desc: '**ارتفاع الشجرة** هو نفسه ارتفاع الجذر (`root`).' },
          { term: 'The depth, or level, of a node n is the length of the path from the root to n.', desc: '**عمق أو مستوى العقدة (`depth / level`)** هو طول المسار من **الجذر (`root`)** لحد العقدة `n`.' }
        ],
        examSpot: { tag: 'Exam Classic', items: [{ en: 'Leaf height = 0. Root depth = 0. Tree height = height(root).', ar: 'الورقة `height = 0`، والجذر `depth = 0`!' }] },
        notebook: { title: 'Height vs Depth:', lines: [{ en: 'Height: longest path down to a leaf. Depth (level): path down from root.', ar: 'Height لأسفل نحو أبعد ورقة؛ Depth من الجذر للعقدة.' }] }
      },
      {
        num: 18,
        title: 'مثال تطبيقي على Height و Depth',
        enTitle: 'In our example (Height & Depth)',
        explanation: ['أرقام المثال المرسوم على السلايد بالظبط:'],
        points: [
          { term: 'node n1 has height 2, n2 has height 1, and leaf n3 has height 0. Any leaf has height 0.', desc: 'الارتفاعات: `height(n1) = 2`، `height(n2) = 1`، والورقة `height(n3) = 0` (وأي ورقة ارتفاعها 0).' },
          { term: 'The height of the tree is 2.', desc: 'بما إن الجذر `n1` ارتفاعه 2، يبقى **ارتفاع الشجرة = 2**.' },
          { term: 'The depth of n1 is 0, the depth of n2 is 1, and the depth of n5 is 2.', desc: 'الأعماق: `depth(n1) = 0`، `depth(n2) = 1`، `depth(n5) = 2`.' }
        ],
        notebook: { title: 'Height/Depth Example:', lines: [{ en: 'h(n1)=2, h(n2)=1, h(leaf)=0 | d(n1)=0, d(n2)=1, d(n5)=2.', ar: 'أرقام الارتفاع والعمق من المثال.' }] }
      },
      {
        num: 19,
        title: 'مصطلحات الشجرة: Size, Degree, Siblings',
        enTitle: 'Tree terms',
        explanation: ['أربعة مصطلحات قصيرة بتيجي كتير في التعريفات والـ MCQ:'],
        points: [
          { term: 'The size of a tree is the number of nodes it contains.', desc: '**حجم الشجرة (`size`)** هو إجمالي عدد العقد اللي فيها.' },
          { term: 'The total number of subtrees attached to that node is called the degree of the node.', desc: '**درجة العقدة (`degree of node`)** هو عدد الأشجار الفرعية (يعني عدد الأبناء المباشرين) المرتبطة بيها.' },
          { term: 'Degree of the Tree is the maximum degree in the tree.', desc: '**درجة الشجرة (`degree of tree`)** هي **أكبر درجة** موجودة في أي عقدة داخل الشجرة.' },
          { term: 'The nodes with common parent are called siblings or brothers.', desc: 'العقد اللي ليها نفس الأب اسمها **siblings** أو **brothers** (إخوة).' }
        ],
        notebook: { title: 'Size, Degree, Siblings:', lines: [{ en: 'Size = #nodes. Node degree = #children. Tree degree = max degree. Siblings = same parent.', ar: 'الحجم = عدد العقد؛ الدرجة = عدد الأبناء؛ الإخوة = نفس الأب.' }] }
      },
      {
        num: 20,
        title: 'توضيح مصور: درجة العقدة (Degree)',
        enTitle: 'Degree',
        explanation: ['السلايد دي صورة بتوضح عدّ عدد الأبناء المباشرين لكل عقدة لحساب درجتها.'],
        notebook: { title: 'Node Degree Visual:', lines: [{ en: 'Count direct children of each node.', ar: 'عد الأبناء المباشرين لكل عقدة.' }] }
      },
      {
        num: 21,
        title: 'توضيح مصور: درجة الشجرة (Degree of the Tree)',
        enTitle: 'Degree of the tree',
        explanation: ['صورة توضح اختيار **أعلى درجة** وسط كل عقد الشجرة باعتبارها درجة الشجرة كلها.'],
        notebook: { title: 'Tree Degree Visual:', lines: [{ en: 'Maximum node degree across the whole tree.', ar: 'أعلى درجة عقدة في الشجرة.' }] }
      },
      {
        num: 22,
        title: 'توضيح مصور: العقد الإخوة (Siblings)',
        enTitle: 'Siblings',
        explanation: ['صورة بتحدد العقد اللي بتشترك في نفس الـ parent (`siblings`).'],
        notebook: { title: 'Siblings Visual:', lines: [{ en: 'Nodes sharing the exact same parent.', ar: 'العقد ذات الأب الواحد.' }] }
      },
      {
        num: 23,
        title: 'ملخص بصري لمصطلحات الشجرة',
        enTitle: 'Terminology explained',
        explanation: ['مخطط جامع على شجرة واحدة بيحدد الجذر، الأوراق، العقد الداخلية، المستوى، والارتفاع.'],
        notebook: { title: 'Terminology Diagram:', lines: [{ en: 'Review root, internal, leaf, edge, level, and height on one diagram.', ar: 'مراجعة كل المصطلحات على رسم واحد.' }] }
      },
      {
        num: 24,
        title: 'مثال إضافي على مصطلحات الشجرة',
        enTitle: 'Another example',
        explanation: ['صورة تدريبية تانية لتطبيق نفس المصطلحات على شجرة مختلفة.'],
        notebook: { title: 'Extra Example:', lines: [{ en: 'Practice identifying root, leaves, siblings, height, depth.', ar: 'تدريب عملي على تحديد المصطلحات.' }] }
      },
      {
        num: 25,
        title: 'الأشجار الفرعية (Subtrees)',
        enTitle: 'Subtrees',
        explanation: ['صورة بتفصل الأشجار الفرعية اللي خارجة من أبناء الجذر عشان تبان الفكرة العودية (`recursive`).'],
        notebook: { title: 'Subtrees Visual:', lines: [{ en: 'Every child of a node is the root of its own subtree.', ar: 'كل ابن هو جذر لشجرة فرعية مستقلة.' }] }
      },
      {
        num: 26,
        title: 'الشجرة الثنائية (6.2 Binary Tree)',
        enTitle: '6.2. Binary tree',
        explanation: ['بندخل هنا النوع الأهم في المقرر كله: **الشجرة الثنائية (`Binary Tree`)**.'],
        points: [
          { term: 'A binary tree is a tree in which no node can have more than two subtrees. In other words, a node can have zero, one or two subtrees.', desc: 'مفيش أي عقدة مسموح لها يكون عندها أكتر من **شجرتين فرعيتين** (يعني `0` أو `1` أو `2` ابن كحد أقصى).' }
        ],
        notebook: { title: '6.2 Binary Tree:', lines: [{ en: 'Each node has at most 2 subtrees (0, 1, or 2 children).', ar: 'لكل عقدة 0 أو 1 أو 2 ابن كحد أقصى.' }] }
      },
      {
        num: 27,
        title: 'تعريف Binary Tree: الابن الأيسر والأيمن',
        enTitle: 'BINARY TREE: DEFINITION',
        explanation: ['في الشجرة الثنائية، ترتيب الأبناء مهم جداً (يمين ≠ شمال):'],
        points: [
          { term: 'Binary Tree is a non-linear and hierarchical data structure, where each node has at most two children referred to as the left child and the right child.', desc: 'كل عقدة ليها بحد أقصى ابنين مميزين بالاسم: **left child** (الأيسر) و**right child** (الأيمن).' },
          { term: 'The topmost node in a binary tree is called the root, and the bottom-most nodes are called leaves.', desc: 'أعلى عقدة اسمها **root**، وأدنى عقد (ملهاش أبناء) اسمها **leaves**.' }
        ],
        notebook: { title: 'Binary Tree Structure:', lines: [{ en: 'Ordered children: left child and right child.', ar: 'أبناء مميزون: ابن أيسر وابن أيمن.' }] }
      },
      {
        num: 28,
        title: 'مثال مصور على شجرة ثنائية',
        enTitle: 'Binary Tree Illustration',
        explanation: ['رسمة بتوضح شكل الشجرة الثنائية وتفرع كل عقدة إلى فرع أيسر وأيمن.'],
        notebook: { title: 'BT Diagram:', lines: [{ en: 'Visual hierarchy of left and right children.', ar: 'توزيع الأبناء يميناً ويساراً.' }] }
      },
      {
        num: 29,
        title: 'مصطلحات الشجرة الثنائية (Terminologies)',
        enTitle: 'Binary Tree: Terminologies',
        explanation: ['صورة تلخص المصطلحات الأساسية للشجرة الثنائية (root, parent, left/right child, leaf, edge, subtree).'],
        notebook: { title: 'BT Terminologies:', lines: [{ en: 'Root, left/right child, edge, leaf, subtree.', ar: 'مصطلحات الشجرة الثنائية الأساسية.' }] }
      },
      {
        num: 30,
        title: 'تمثيل عقدة الشجرة الثنائية (3 أجزاء)',
        enTitle: 'Binary tree: representation',
        explanation: ['عقدة الشجرة الثنائية عبارة عن صندوق مقسوم 3 أجزاء:'],
        points: [
          { term: 'Data', desc: 'قيمة البيانات المخزنة في العقدة.' },
          { term: 'pointer to the left child', desc: 'مؤشر **`left`** يشير إلى الابن الأيسر (أو `NULL`).' },
          { term: 'pointer to the right child', desc: 'مؤشر **`right`** يشير إلى الابن الأيمن (أو `NULL`).' }
        ],
        notebook: { title: 'Node Anatomy:', lines: [{ en: '[ left | data | right ].', ar: 'ثلاثة أجزاء: مؤشر أيسر، البيانات، مؤشر أيمن.' }] }
      },
      {
        num: 31,
        title: 'كود تمثيل عقدة الشجرة باستخدام struct',
        enTitle: 'Tree representation (struct node)',
        explanation: ['ده كود تعريف عقدة الشجرة الثنائية بـ C/C++ كما في السلايد، مع شرح عربي مباشر جنب كل سطر.'],
        code: {
          label: 'كود السلايد — struct node',
          lang: 'C++',
          code: 'struct node {\n  int data;\n  struct node* left;\n  struct node* right;\n};',
          lines: [
            { code: 'struct node {', desc: 'تعريف هيكل العقدة الواحدة في الشجرة' },
            { code: 'int data;', desc: 'حقل البيانات المخزنة داخل العقدة' },
            { code: 'struct node* left;', desc: 'مؤشر للشجرة الفرعية اليسرى (الابن الأيسر)' },
            { code: 'struct node* right;', desc: 'مؤشر للشجرة الفرعية اليمنى (الابن الأيمن)' },
            { code: '};', desc: 'نهاية تعريف الـ struct (والشجرة كلها تُمثَّل بمؤشر الجذر root)' }
          ]
        },
        notebook: { title: 'Node Struct:', lines: [{ en: 'A tree is represented by a pointer to its root node.', ar: 'تمثل الشجرة بالكامل من خلال مؤشر الجذر root.' }] }
      },
      {
        num: 32,
        title: 'مثال كامل: شجرة جذرها 1 وأشجارها الفرعية T1 و T2',
        enTitle: 'Binary Trees (R, T1, T2)',
        explanation: ['توضيح تفصيلي لعقدة الجذر، الشجرة الفرعية اليسرى، اليمنى، وحالة الشجرة الفارغة:'],
        points: [
          { term: 'R – Root node (node 1), T1 – left sub-tree (2, 4, 5, 8, 9), T2 – right sub-tree (3, 6, 7, 10, 11, 12).', desc: 'الجذر هو `1`، الشجرة اليسرى `T1` فيها 5 عقد، واليمنى `T2` فيها 6 عقد.' },
          { term: 'The root element is pointed by a "root" pointer.', desc: 'مؤشر واحد اسمه `root` بيحدد بداية الشجرة كلها.' },
          { term: 'If root = NULL, then it means the tree is empty.', desc: 'شرط الشجرة الفاضية: **`root == NULL`**.' }
        ],
        notebook: { title: 'Empty Tree Check:', lines: [{ en: 'root == NULL means the binary tree is empty.', ar: 'إذا كان root == NULL فالشجرة فارغة.' }] }
      },
      {
        num: 33,
        title: 'الأشجار المتشابهة (Similar) والمتطابقة (Copies)',
        enTitle: 'Binary Trees — Key Terms',
        explanation: ['فرق نظري مهم جداً في الامتحان بين كلمتين:'],
        points: [
          { term: 'Similar binary trees: same structure.', desc: '**متشابهتان (`Similar`):** نفس **الشكل/الهيكل** بس (عدد العقد وأماكن اليمين واليسار)، مش شرط نفس القيم.' },
          { term: 'Copies of binary trees: similar structure AND same content at corresponding nodes.', desc: '**نسختان متطابقتان (`Copies`):** نفس الشكل **وكمان نفس القيم** في كل عقدة مقابلة.' }
        ],
        notebook: { title: 'Similar vs Copies:', lines: [{ en: 'Similar = same shape. Copies = same shape + same values.', ar: 'متشابهة: نفس الشكل. متطابقة: نفس الشكل ونفس البيانات.' }] }
      },
      {
        num: 34,
        title: 'العمليات الأساسية على الأشجار (Tree Operations)',
        enTitle: 'Tree operations',
        explanation: ['قائمة العمليات التي تُنفّذ عادةً على أي Tree:'],
        points: [
          { term: 'Tree traversal, display, print, ...', desc: 'التجول وزيارة كل العقد وطباعتها.' },
          { term: 'Tree search, Insert node, Delete node, Clean tree', desc: 'البحث عن قيمة، إضافة عقدة، حذف عقدة، ومسح الشجرة كلها.' },
          { term: 'Node count, tree height, leaf count, ...', desc: 'حساب عدد العقد، ارتفاع الشجرة، وعدد الأوراق.' }
        ],
        notebook: { title: 'Core Tree Ops:', lines: [{ en: 'Traversal, search, insert, delete, clean, node/leaf count, height.', ar: 'تجول، بحث، إدراج، حذف، تنظيف، وحسابات العقد والارتفاع.' }] }
      },
      {
        num: 35,
        title: 'التجول في الشجرة الثنائية (6.3 Traversing)',
        enTitle: '6.3. Binary Tree Traversing',
        explanation: ['لأن الشجرة مش خطية، مفيش طريقة واحدة بس للمشي على عناصرها! عندنا 3 طرق عودية شهيرة (بتختلف بس في **مكان زيارة الجذر `Root`**):'],
        points: [
          { term: 'Traversing a binary tree is the process of visiting each node in the tree exactly once in a systematic way.', desc: 'التجول معناه زيارة **كل عقدة مرة واحدة بالظبط** بنظام ثابت.' },
          { term: 'Pre-order / In-order / Post-order', desc: 'الفرق الوحيد: `Pre` الجذر **أولاً**، `In` الجذر **في النص**، `Post` الجذر **آخراً**.' }
        ],
        notebook: { title: '6.3 Traversals:', lines: [{ en: 'Pre: Root-L-R | In: L-Root-R | Post: L-R-Root.', ar: 'Pre الجذر أولاً، In وسطاً، Post أخيراً.' }] }
      },
      {
        num: 36,
        title: 'التجول المسبق (6.3.1 Pre-order)',
        enTitle: '6.3.1. Pre-order',
        explanation: ['ترتيب الزيارة في **Pre-order** هو **`Root → Left → Right`**:'],
        points: [
          { term: '1. Visiting the root node', desc: 'ابدأ بطباعة/زيارة الجذر الحالي.' },
          { term: '2. Traversing the left subtree', desc: 'ثم ادخل عودياً على الشجرة الفرعية اليسرى.' },
          { term: '3. Traversing the right subtree', desc: 'ثم ادخل عودياً على الشجرة الفرعية اليمنى.' },
          { term: 'Implemented by recursive function.', desc: 'تُنفّذ بدالة عودية (`recursion`).' }
        ],
        notebook: { title: 'Pre-order Rule:', lines: [{ en: 'Visit Root -> Traverse Left -> Traverse Right.', ar: 'الجذر ← اليسار ← اليمين.' }] }
      },
      {
        num: 37,
        title: 'مثال Pre-order على شجرة (A..G)',
        enTitle: 'Pre-order Example',
        explanation: ['بتطبيق **`Root → Left → Right`** على الشجرة المرسومة، الناتج الحرفي هو: **`A, B, D, E, C, G, F`**.'],
        notebook: { title: 'Pre-order Result:', lines: [{ en: 'A, B, D, E, C, G, F.', ar: 'ابدأ بالجذر A ثم فرعه الأيسر B,D,E ثم الأيمن C,G,F.' }] }
      },
      {
        num: 38,
        title: 'كود دالة print_preorder العودية',
        enTitle: 'Pre-order Implementation',
        explanation: ['الكود الحرفي من السلايد مع شرح عربي جنب كل سطر ومحاكي تفاعلي بالأسفل.'],
        code: {
          label: 'كود السلايد — print_preorder',
          lang: 'C++',
          code: 'void print_preorder(node *root) {\n  if (root) {\n    printf("%d ", root->data);\n    print_preorder(root->left);\n    print_preorder(root->right);\n  }\n}',
          lines: [
            { code: 'void print_preorder(node *root) {', desc: 'دالة عودية تستقبل مؤشر الجذر الحالي' },
            { code: 'if (root) {', desc: 'شرط التوقف: لو العقدة مش NULL كمّل' },
            { code: 'printf("%d ", root->data);', desc: '1. اطبع الجذر أولاً (Pre)' },
            { code: 'print_preorder(root->left);', desc: '2. ثم نفّذ على الفرع الأيسر بالكامل' },
            { code: 'print_preorder(root->right);', desc: '3. ثم نفّذ على الفرع الأيمن بالكامل' }
          ],
          output: 'A B D E C G F'
        },
        notebook: { title: 'Pre-order Code:', lines: [{ en: 'Print BEFORE left and right recursive calls.', ar: 'الطباعة قبل استدعاء اليسار واليمين.' }] }
      },
      {
        num: 39,
        title: 'التجول الوسطي (6.3.2 In-order)',
        enTitle: '6.3.2. In-order',
        explanation: ['ترتيب الزيارة في **In-order** هو **`Left → Root → Right`**:'],
        points: [
          { term: '1. Traversing the left subtree', desc: 'ادخل عودياً على الشجرة اليسرى أولاً.' },
          { term: '2. Visiting the root node', desc: 'ثم اطبع/زُر الجذر في المنتصف.' },
          { term: '3. Traversing the right subtree', desc: 'ثم ادخل عودياً على الشجرة اليمنى.' }
        ],
        notebook: { title: 'In-order Rule:', lines: [{ en: 'Left -> Root -> Right (yields SORTED output in BST!).', ar: 'اليسار ← الجذر ← اليمين (يعطي ترتيب تصاعدي في BST!).' }] }
      },
      {
        num: 40,
        title: 'مثال In-order على شجرة (A..G)',
        enTitle: 'In-order Example',
        explanation: ['بتطبيق **`Left → Root → Right`** على نفس الشجرة، الناتج هو: **`D, B, E, A, G, C, F`**.'],
        notebook: { title: 'In-order Result:', lines: [{ en: 'D, B, E, A, G, C, F.', ar: 'الفرع الأيسر D,B,E ثم الجذر A ثم الأيمن G,C,F.' }] }
      },
      {
        num: 41,
        title: 'كود دالة print_inorder العودية',
        enTitle: 'In-order Implementation',
        explanation: ['لاحظ إن السطر الوحيد اللي اتغير مكانه هو **`printf`** (بقى في النص بين `left` و`right`).'],
        code: {
          label: 'كود السلايد — print_inorder',
          lang: 'C++',
          code: 'void print_inorder(node *root) {\n  if (root) {\n    print_inorder(root->left);\n    printf("%d ", root->data);\n    print_inorder(root->right);\n  }\n}',
          lines: [
            { code: 'void print_inorder(node *root) {', desc: 'دالة عودية للتجول الوسطي' },
            { code: 'if (root) {', desc: 'استمر ما دامت العقدة غير فارغة' },
            { code: 'print_inorder(root->left);', desc: '1. الفرع الأيسر أولاً' },
            { code: 'printf("%d ", root->data);', desc: '2. اطبع الجذر في المنتصف (In)' },
            { code: 'print_inorder(root->right);', desc: '3. الفرع الأيمن أخيراً' }
          ],
          output: 'D B E A G C F'
        },
        notebook: { title: 'In-order Code:', lines: [{ en: 'Print BETWEEN left and right calls.', ar: 'الطباعة بين استدعاء اليسار واليمين.' }] }
      },
      {
        num: 42,
        title: 'التجول اللاحق (6.3.3 Post-order)',
        enTitle: '6.3.3. Post-order',
        explanation: ['ترتيب الزيارة في **Post-order** هو **`Left → Right → Root`** (ممتاز عند **حذف** الشجرة لأنك بتمسح الأبناء قبل الأب):'],
        points: [
          { term: '1. Traversing the left subtree', desc: 'ادخل عودياً على الشجرة اليسرى.' },
          { term: '2. Traversing the right subtree', desc: 'ثم ادخل عودياً على الشجرة اليمنى.' },
          { term: '3. Visiting the root node', desc: 'واطبع/زُر الجذر في الآخر خالص.' }
        ],
        notebook: { title: 'Post-order Rule:', lines: [{ en: 'Left -> Right -> Root (ideal for deleting a tree).', ar: 'اليسار ← اليمين ← الجذر (ممتاز لحذف الشجرة).' }] }
      },
      {
        num: 43,
        title: 'مثال Post-order على شجرة (A..G)',
        enTitle: 'Post-order Example',
        explanation: ['بتطبيق **`Left → Right → Root`** على نفس الشجرة، الناتج هو: **`D, E, B, G, F, C, A`** (الجذر `A` آخر حاجة!).'],
        notebook: { title: 'Post-order Result:', lines: [{ en: 'D, E, B, G, F, C, A.', ar: 'الجذر A يُطبع أخيراً.' }] }
      },
      {
        num: 44,
        title: 'كود دالة print_postorder والتعقيد الزمني والمكاني',
        enTitle: 'Post-order Implementation',
        explanation: ['السلايد بتسأل في آخر سطر: **time complexity? space complexity?** — الإجابة: الزمن **`O(n)`** لأننا بنزور كل عقدة مرة واحدة، والمساحة **`O(h)`** حسب عمق الـ Call Stack (وفي أسوأ حالة مائلة `O(n)`).'],
        code: {
          label: 'كود السلايد — print_postorder',
          lang: 'C++',
          code: 'void print_postorder(node *root) {\n  if (root) {\n    print_postorder(root->left);\n    print_postorder(root->right);\n    printf("%d ", root->data);\n  }\n}',
          lines: [
            { code: 'void print_postorder(node *root) {', desc: 'دالة عودية للتجول اللاحق' },
            { code: 'if (root) {', desc: 'استمر ما دامت العقدة ليست NULL' },
            { code: 'print_postorder(root->left);', desc: '1. الفرع الأيسر أولاً' },
            { code: 'print_postorder(root->right);', desc: '2. الفرع الأيمن ثانياً' },
            { code: 'printf("%d ", root->data);', desc: '3. اطبع الجذر في النهاية (Post)' }
          ],
          output: 'D E B G F C A'
        },
        examSpot: { tag: 'Asked on Slide!', items: [{ en: 'Time Complexity = O(n) | Space Complexity = O(h), worst case O(n).', ar: 'إجابة سؤال السلايد: الزمن **`O(n)`** والمساحة **`O(h)`** (وأسوأ حالة `O(n)` لو الشجرة مائلة).' }] },
        notebook: { title: 'Post-order Complexity:', lines: [{ en: 'Time: O(n), Space: O(h) recursion stack.', ar: 'الزمن O(n)، المساحة O(h).' }] }
      },
      {
        num: 45,
        title: 'حساب عدد العقد (Node Count — Divide & Conquer)',
        enTitle: 'Node count',
        explanation: ['تطبيق جميل لـ **Divide and Conquer**: عدد عقد أي شجرة = `1` (الجذر نفسه) + عدد عقد اليسار + عدد عقد اليمين.'],
        code: {
          label: 'كود السلايد — node_count',
          lang: 'C++',
          code: 'int node_count(node *root) {\n  if (root == NULL) return 0;\n  return 1 + node_count(root->left) + node_count(root->right);\n}',
          lines: [
            { code: 'int node_count(node *root) {', desc: 'دالة عودية ترجع عدد العقد في الشجرة' },
            { code: 'if (root == NULL) return 0;', desc: 'حالة الإيقاف: الشجرة الفاضية فيها 0 عقد' },
            { code: 'return 1 + node_count(root->left) + node_count(root->right);', desc: 'عدّ الجذر (1) + عقد اليسار + عقد اليمين' }
          ]
        },
        notebook: { title: 'Node Count Formula:', lines: [{ en: 'count(root) = 1 + count(left) + count(right); base NULL => 0.', ar: '1 + عدد اليسار + عدد اليمين.' }] }
      },
      {
        num: 46,
        title: 'البحث في الأشجار (6.4 Tree Search: DFS vs BFS)',
        enTitle: '6.4. Tree search',
        explanation: ['طريقتين أساسيتين للبحث عن قيمة معينة جوه شجرة عامة:'],
        points: [
          { term: 'Search tree is to find a node with matched key value.', desc: 'الهدف هو إيجاد العقدة اللي مفتاحها يطابق القيمة المطلوبة.' },
          { term: 'Depth-first search (DFS): deepened search as much as possible on each child before going to the next sibling.', desc: '**DFS (بالعمق):** انزل لأعمق نقطة في فرع واحد الأول قبل ما تروح للأخ اللي جنبه.' },
          { term: 'DFS uses traversal algorithms (pre-order, in-order, post-order) and is implemented by recursive function.', desc: 'الـ DFS بيستخدم `pre/in/post-order` وبيتكتب بـ **Recursion** (أو Stack).' },
          { term: 'Breadth-first search (BFS): visit every node on a level before going to a lower level.', desc: '**BFS (بالعرض):** زُر كل العقد اللي في **نفس المستوى (`level`)** قبل ما تنزل للمستوى اللي تحته.' },
          { term: 'BFS is implemented by queue data structure.', desc: 'الـ BFS بيتنفّذ باستخدام **Queue** (طابور).' }
        ],
        examSpot: { tag: 'High-Frequency MCQ', items: [{ en: 'DFS uses Stack / Recursion | BFS uses Queue.', ar: 'أشهر سؤال مقارنة: **`DFS`** بيستخدم Stack/Recursion، و**`BFS`** بيستخدم **Queue**!' }] },
        notebook: { title: 'DFS vs BFS:', lines: [{ en: 'DFS: go deep (recursion/stack). BFS: level-by-level (queue).', ar: 'DFS بالعمق (مكدس/عودية)؛ BFS بالعرض (طابور).' }] }
      },
      {
        num: 47,
        title: 'فاصل: 6.5 شجرة البحث الثنائية (Binary Search Tree)',
        enTitle: '6.5. BINARY SEARCH TREE',
        explanation: ['ندخل دلوقتي في **BST** — أهم نوع شجرة ثنائية في المقرر عشان البحث فيها سريع جداً زي Binary Search!'],
        notebook: { title: 'Section 6.5:', lines: [{ en: 'Binary Search Tree (BST) properties and operations.', ar: 'خصائص وعمليات شجرة البحث الثنائية.' }] }
      },
      {
        num: 48,
        title: 'ما هي شجرة البحث الثنائية (BST)؟',
        enTitle: 'What is a binary search tree?',
        explanation: ['الـ **BST** هي شجرة ثنائية عليها شرط ترتيب ذهبي:'],
        points: [
          { term: 'Binary Tree Structure: Each node has at most two children (left child and right child).', desc: 'كل عقدة ليها بحد أقصى ابنين: أيسر وأيمن.' },
          { term: 'All values in its left subtree are less than the node\'s value.', desc: '**كل** القيم في الشجرة الفرعية اليسرى **أصغر** من قيمة العقدة.' },
          { term: 'All values in its right subtree are greater than the node\'s value.', desc: '**كل** القيم في الشجرة الفرعية اليمنى **أكبر** من قيمة العقدة.' },
          { term: 'All values are unique (or duplicates must be consistently placed on one side).', desc: 'القيم عادةً فريدة (ولو في تكرار لازم يوضع دايماً في نفس الجهة بثبات).' }
        ],
        notebook: { title: 'BST Ordering Property:', lines: [{ en: 'Left subtree < Node < Right subtree (recursively).', ar: 'كل اليسار أصغر من العقدة وكل اليمين أكبر.' }] }
      },
      {
        num: 49,
        title: 'مثال بصري لبناء BST: 50, 30, 70, 20, 40, 60, 80',
        enTitle: 'VISUAL EXAMPLE',
        explanation: ['تطبيق قاعدة `Left < Node < Right` بشكل متكرر:'],
        points: [
          { term: 'The root is 50.', desc: 'أول رقم يدخل (`50`) بيبقى هو الجذر.' },
          { term: 'Entire left subtree (30, 20, 40) < 50; entire right subtree (70, 60, 80) > 50.', desc: 'كل أرقام اليسار أقل من 50، وكل أرقام اليمين أكبر من 50.' },
          { term: 'Property holds recursively: node 30 has left child 20 (<30) and right child 40 (>30).', desc: 'والقاعدة بتتحقق عند كل عقدة: تحت `30`، الشمال `20` واليمين `40`.' }
        ],
        notebook: { title: 'BST Visual Example:', lines: [{ en: 'Root 50 -> Left(30: 20,40) | Right(70: 60,80).', ar: 'القاعدة تنطبق عند الجذر وعند كل عقدة فرعية.' }] }
      },
      {
        num: 50,
        title: 'سؤال بناء BST: 43, 10, 79, 90, 12, 54, 11, 9, 50',
        enTitle: 'Create BST Exercise',
        explanation: ['مسألة امتحان كلاسيكية بتطبق فيها خطوات الإدراج التلاتة (وموجود ليها محاكي تفاعلي خطوة بخطوة تحت!):'],
        points: [
          { term: '1. Insert 43 into the tree as the root of the tree.', desc: '1. أول عنصر (`43`) يُدرج كجذر للشجرة.' },
          { term: '2. Read the next element; if it is lesser than the root node element, insert it into the left subtree.', desc: '2. لو العنصر التالي **أصغر** من العقدة الحالية ← امشي **يساراً**.' },
          { term: '3. Otherwise, insert it into the right subtree.', desc: '3. لو **أكبر** ← امشي **يميناً** لحد ما تلاقي مكان `NULL`.' }
        ],
        notebook: { title: 'BST Build Steps:', lines: [{ en: 'Compare from root: < go left, > go right, insert at NULL.', ar: 'ابدأ من الجذر: أصغر يساراً، أكبر يميناً، وأدرج عند NULL.' }] }
      },
      {
        num: 51,
        title: 'الشكل النهائي لشجرة BST للمثال السابق',
        enTitle: 'BST Result Diagram',
        explanation: ['الصورة النهائية بعد إدراج `43, 10, 79, 90, 12, 54, 11, 9, 50` بالترتيب.'],
        notebook: { title: 'BST Result:', lines: [{ en: 'Inorder traversal of this BST: 9, 10, 11, 12, 43, 50, 54, 79, 90.', ar: 'المرور الوسطي In-order يطلعها مرتبة تصاعدياً!' }] }
      },
      {
        num: 52,
        title: 'عمليات BST الأساسية: Search و Insertion',
        enTitle: '6.5.2. Binary search tree operations (1)',
        explanation: ['أول عمليتين أساسيتين على BST:'],
        points: [
          { term: '1. Search — Purpose: Find if a value exists. Approach: Start at root, go left if smaller, right if larger.', desc: 'البحث: ابدأ من الجذر، أصغر روح شمال، أكبر روح يمين لحد ما تلاقي القيمة أو توصل `NULL`.' },
          { term: '2. Insertion — Purpose: Add new value while maintaining BST properties. Approach: Find correct position (like search), insert at null location.', desc: 'الإدراج: نفس خطوات البحث بالظبط، ولما توصل لـ `NULL` ضيف العقدة الجديدة هناك.' }
        ],
        notebook: { title: 'BST Search & Insert:', lines: [{ en: 'Both follow < left, > right from root; insert attaches at NULL.', ar: 'الاثنان يتبعان قاعدة أصغر يسار وأكبر يمين.' }] }
      },
      {
        num: 53,
        title: 'عمليات BST: Deletion (3 حالات) و Traversals',
        enTitle: '6.5.2. Binary search tree operations (2)',
        explanation: ['**حذف عقدة من BST** من أهم أسئلة الامتحانات — احفظ الـ 3 حالات بالظبط:'],
        points: [
          { term: 'Deletion Case 1 — No children: Simply remove node.', desc: '**ورقة (0 أبناء):** احذفها ببساطة مباشرة.' },
          { term: 'Deletion Case 2 — One child: Replace node with its child.', desc: '**ابن واحد:** بدّل العقدة بابنها الوحيد واربطه بأبوها.' },
          { term: 'Deletion Case 3 — Two children: Replace with inorder successor/predecessor.', desc: '**ابنين:** بدّل قيمتها بـ **inorder successor** (أصغر قيمة في اليمين) أو **inorder predecessor** (أكبر قيمة في اليسار) ثم احذف البديل.' },
          { term: '4. In-order (L -> Root -> R): returns sorted order | 5. Pre-order (Root -> L -> R) | 6. Post-order (L -> R -> Root).', desc: 'أهم ميزة: **`In-order`** على BST بيرجع الأرقام **مرتبة تصاعدياً**.' }
        ],
        examSpot: { tag: 'Must-Know 3 Cases', items: [{ en: 'Delete in BST: 0 children -> remove | 1 child -> bypass | 2 children -> swap with inorder successor/predecessor.', ar: 'احفظ 3 حالات الحذف في BST لأنها سؤال امتحان شبه مضمون!' }] },
        notebook: { title: 'BST Delete (3 Cases):', lines: [{ en: '0 children: delete | 1 child: promote child | 2 children: replace with inorder successor/predecessor.', ar: '0: حذف | 1: ترقية الابن | 2: البديل الوسطي.' }] }
      },
      {
        num: 54,
        title: 'تفصيل عملية البحث (1. SEARCH)',
        enTitle: '1. SEARCH',
        explanation: ['ليه البحث في BST المتوازنة سريع (`O(log n)`)؟'],
        points: [
          { term: 'Left subtree contains smaller values; Right subtree contains larger values.', desc: 'اليسار أصغر واليمين أكبر.' },
          { term: 'This allows us to eliminate half of the remaining tree at each step, making search very efficient.', desc: 'كل مقارنة بتستبعد **نص الشجرة المتبقية** فوراً (نفس فكرة Binary Search!).' }
        ],
        notebook: { title: 'Why BST Search is Fast:', lines: [{ en: 'Eliminates ~half the tree per step => O(log n) if balanced, O(n) if skewed.', ar: 'تستبعد نصف الشجرة كل خطوة: O(log n) للمتوازنة.' }] }
      },
      {
        num: 55,
        title: 'مثال بصري على البحث في BST',
        enTitle: 'BST Search Trace Diagram',
        explanation: ['تتبع خطوات المقارنة يمين ويسار أثناء البحث عن قيمة داخل BST.'],
        notebook: { title: 'Search Trace:', lines: [{ en: 'Follow one single path from root downwards.', ar: 'نتبع مساراً واحداً فقط من الجذر لأسفل.' }] }
      },
      {
        num: 56,
        title: 'تفصيل عملية الإدراج (2. INSERTION)',
        enTitle: '2. INSERTION',
        explanation: ['قاعدتين ثابتتين في إدراج BST:'],
        points: [
          { term: 'Left child < Parent < Right child.', desc: 'الحفاظ على خاصية الترتيب عند كل خطوة.' },
          { term: 'The new node is always inserted as a leaf node.', desc: '**العقدة الجديدة دايماً بتتدرج كـ `leaf node`** (في آخر المسار عند `NULL`).' }
        ],
        notebook: { title: 'BST Insertion Rule:', lines: [{ en: 'New nodes are always inserted as leaf nodes.', ar: 'أي عقدة جديدة في BST تُضاف دائماً كورقة.' }] }
      },
      { num: 57, title: 'مثال بصري لإدراج عنصر جديد في BST (1)', enTitle: 'BST Insertion Diagram 1', explanation: ['خطوة مقارنة العنصر الجديد بالجذر لتحديد اتجاه النزول (يمين أم يسار).'], notebook: { title: 'Insert Step 1:', lines: [{ en: 'Compare with root to pick branch.', ar: 'المقارنة مع الجذر لاختيار الفرع.' }] } },
      { num: 58, title: 'مثال بصري لإدراج عنصر جديد في BST (2)', enTitle: 'BST Insertion Diagram 2', explanation: ['مواصلة النزول ومقارنة العقدة التالية لحد الوصول إلى موضع `NULL`.'], notebook: { title: 'Insert Step 2:', lines: [{ en: 'Keep descending until a NULL pointer is reached.', ar: 'استمر بالنزول حتى مكان فارغ NULL.' }] } },
      { num: 59, title: 'مثال بصري على حالات الحذف في BST (1)', enTitle: 'BST Deletion Diagram 1', explanation: ['توضيح بصري لحذف عقدة ورقة (`0 children`) أو عقدة ليها ابن واحد (`1 child`).'], notebook: { title: 'Delete Visual 1:', lines: [{ en: 'Leaf removal and single-child bypass.', ar: 'حذف الورقة وربط الابن الوحيد بالأب.' }] } },
      { num: 60, title: 'مثال بصري على حالات الحذف في BST (2)', enTitle: 'BST Deletion Diagram 2', explanation: ['توضيح بصري لحذف عقدة ليها ابنين (`2 children`) باستبدالها بالـ `inorder successor`.'], notebook: { title: 'Delete Visual 2:', lines: [{ en: 'Two-children deletion using inorder successor.', ar: 'الحذف بابنين عبر البديل الوسطي.' }] } },
      { num: 61, title: 'مراجعة التجول في BST (4. Traversing a BST)', enTitle: '4. Traversing a BST', explanation: ['نفس طرق التجول الثلاث (`Pre-order`, `In-order`, `Post-order`) بتتطبق على الـ BST بنفس الكود العودي.'], notebook: { title: 'BST Traversal Recap:', lines: [{ en: 'Same 3 traversals: Pre, In (sorted!), Post.', ar: 'نفس الثلاث طرق، وIn-order يخرجها مرتبة.' }] } },
      { num: 62, title: 'مراجعة Pre-order', enTitle: 'Pre-order (BST Recap)', explanation: ['الترتيب: **`Root → Left → Right`** — ممتاز لنسخ شكل الشجرة (`clone`).'], notebook: { title: 'Pre-order:', lines: [{ en: 'Root -> Left -> Right.', ar: 'الجذر ← يسار ← يمين.' }] } },
      { num: 63, title: 'مثال Pre-order (مراجعة)', enTitle: 'Pre-order Example (Recap)', explanation: ['الناتج على شجرة `A..G`: **`A, B, D, E, C, G, F`**.'], notebook: { title: 'Pre-order Result:', lines: [{ en: 'A, B, D, E, C, G, F.', ar: 'الجذر أولاً.' }] } },
      { num: 64, title: 'مراجعة In-order', enTitle: 'In-order (BST Recap)', explanation: ['الترتيب: **`Left → Root → Right`** — بيطلع عناصر الـ BST مرتبة تصاعدياً!'], notebook: { title: 'In-order:', lines: [{ en: 'Left -> Root -> Right (sorted for BST).', ar: 'يسار ← الجذر ← يمين (مرتب في BST).' }] } },
      { num: 65, title: 'مثال In-order (مراجعة)', enTitle: 'In-order Example (Recap)', explanation: ['الناتج على شجرة `A..G`: **`D, B, E, A, G, C, F`**.'], notebook: { title: 'In-order Result:', lines: [{ en: 'D, B, E, A, G, C, F.', ar: 'الجذر في المنتصف.' }] } },
      { num: 66, title: 'مراجعة Post-order', enTitle: 'Post-order (BST Recap)', explanation: ['الترتيب: **`Left → Right → Root`** — ممتاز لحذف الشجرة بالكامل بأمان.'], notebook: { title: 'Post-order:', lines: [{ en: 'Left -> Right -> Root.', ar: 'يسار ← يمين ← الجذر.' }] } },
      { num: 67, title: 'مثال Post-order (مراجعة)', enTitle: 'Post-order Example (Recap)', explanation: ['الناتج على شجرة `A..G`: **`D, E, B, G, F, C, A`**.'], notebook: { title: 'Post-order Result:', lines: [{ en: 'D, E, B, G, F, C, A.', ar: 'الجذر في النهاية.' }] } },
      {
        num: 68,
        title: 'ختام المحاضرة السادسة (Thanks)',
        enTitle: 'THANKS',
        explanation: ['كده خلصنا المحاضرة السادسة بالكامل. راجع 3 حاجات للامتحان: حساب `height / depth / path length`، ناتج `Pre / In / Post-order`، وحالات الحذف الـ 3 في الـ BST.'],
        notebook: { title: 'Lecture 6 Cheat Sheet:', lines: [{ en: 'Leaf height=0, root depth=0, path length=k-1, BST inorder=sorted.', ar: 'ملخص القوانين الأساسية للأشجار.' }] }
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
