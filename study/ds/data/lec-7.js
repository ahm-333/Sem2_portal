/* Data Structures (CS213 / CS200) — Lecture 7: Graphs */
(function (root) {
  'use strict';

  root.DS_SLIDE_LESSONS = root.DS_SLIDE_LESSONS || {};
  root.DS_SLIDE_LESSONS['7'] = {
    id: '7',
    courseId: 'data-structure',
    badgeCode: 'CS213 · LEC 07',
    kicker: 'DATA STRUCTURES · LECTURE 07',
    title: 'المحاضرة 7: الرسوم البيانية (Graphs)',
    subtitle: 'شرح تفصيلي سطر بسطر لكل سلايدات الرسوم البيانية: النظرة العامة، المصطلحات الأساسية، Directed Graphs (Digraphs)، التمثيل في الذاكرة (Adjacency Matrix & Adjacency List)، ومثال برمجي مع ملخص الكشكول ومواضع الامتحان.',
    sourceFile: 'DS_Lec07_Graphs.pdf',
    pdfPath: 'materials/ds/DS_Lec07_Graphs.pdf',
    slideBasePath: 'materials/slides/ds-lec7',
    sections: [
      { id: 'overview', title: '1. نظرة عامة على Graphs', from: 1, to: 7 },
      { id: 'terms', title: '2. مصطلحات أساسية', from: 8, to: 14 },
      { id: 'digraph', title: '3. Directed Graphs', from: 15, to: 21 },
      { id: 'rep', title: '4. تمثيل Graph في الذاكرة', from: 22, to: 29 },
      { id: 'example', title: '5. المثال البرمجي والختام', from: 30, to: 34 }
    ],
    slides: [
      {
        num: 1,
        title: 'مقدمة المحاضرة 7: الرسوم البيانية (Graphs)',
        enTitle: 'LECTURE 7 — Graphs',
        explanation: [
          'المحاضرة السابعة بتدخلنا في واحد من أهم الهياكل غير الخطية (**Non-Linear Data Structures**) وهو الـ **Graph**.',
          'على عكس الـ Tree اللي ليها جذر واحد (`root`) واتجاه هرمي من الأب للابن وممنوع فيها الدورات، الـ **Graph** مفيهوش قيد الجذر ولا التدرج الهرمي؛ أي عقدة تقدر تتوصل بأي عقدة تانية، عشان كده هو الشكل العام اللي بيمثل الخرائط، شبكات الإنترنت، شبكات التواصل، وأنظمة التوجيه.'
        ],
        notebook: {
          title: 'Lecture 7 Overview:',
          lines: [
            { en: 'Graphs are non-linear data structures G = (V, E).', ar: 'الرسوم البيانية هياكل غير خطية تتكون من عقد وحواف.' },
            { en: 'More general than trees: no single root, cycles allowed.', ar: 'أعم من الأشجار: لا يشترط جذر واحد وتسمح بالدورات.' }
          ]
        }
      },
      {
        num: 2,
        title: 'أجندة المحاضرة (Agenda)',
        enTitle: 'AGENDA',
        explanation: [
          'المحاضرة مقسمة إلى 5 أجزاء متدرجة من التعريف الرياضي والمصطلحات، لحد تخزين الـ Graph في الرام وتطبيق عملي بالـ C++.'
        ],
        points: [
          { term: '7.1 Graph Overview', desc: 'تعريف الـ Graph، ليه بنحتاجه في المشاكل الواقعية، الصيغة الرياضية `G = (V, E)`، والفرق بين Directed و Undirected.' },
          { term: '7.2 Graph Terminology', desc: 'المصطلحات الأساسية: adjacent, degree, isolated, regular, path, closed/simple path, connected, complete, cycle, clique, weighted, loop, multi-graph, size.' },
          { term: '7.3 Directed Graphs (Digraphs)', desc: 'مصطلحات الرسوم الموجهة بدقة: origin/destination, predecessor/successor, in/out-degree, pendant, cut vertex, source/sink, reachability, strongly/unilaterally/weakly connected.' },
          { term: '7.4 Graph Representations', desc: 'إزاي بنخزن الـ Graph في الذاكرة بطريقتين: Adjacency Matrix و Adjacency List (لغير الموجه والموجه والموزون).' },
          { term: '7.5 Programming Example', desc: 'مثال برمجي لإنشاء وطباعة وحذف Graph باستخدام Adjacency List مع شاشة المخرجات.' }
        ],
        notebook: {
          title: 'Agenda:',
          lines: [
            { en: 'Overview -> Terminology -> Digraphs -> Matrix/List -> Code Example.', ar: 'نظرة عامة ← مصطلحات ← موجهة ← تمثيل في الذاكرة ← مثال برمجي.' }
          ]
        }
      },
      {
        num: 3,
        title: 'نظرة عامة: ما هو الـ Graph؟',
        enTitle: '7.1 GRAPH OVERVIEW',
        explanation: [
          'الـ **Graph** ببساطة هو هيكل بيانات بيمثل **كيانات (`vertices/nodes`)** و**روابط أو علاقات (`edges`)** بين الكيانات دي، وقوته الأساسية بتظهر في حل مشاكل التوجيه والشبكات المعقدة.'
        ],
        points: [
          { term: 'Used to solve complex routing problems.', desc: 'الاستخدام الأشهر للـ Graphs هو حل مشاكل التوجيه المعقدة، زي إيجاد أقصر طريق بين مدينتين أو توجيه حزم البيانات (packets) في شبكات الإنترنت.' },
          { term: 'A graph G(V, E) is a collection of vertices (nodes) and edges that connect these vertices.', desc: 'رياضياً، الـ Graph يُكتب `G(V, E)` وهو عبارة عن مجموعتين: `V` مجموعة العقد (Vertices / Nodes)، و`E` مجموعة الحواف (Edges) اللي بتربط العقد ببعضها.' }
        ],
        notebook: {
          title: 'Graph Definition:',
          lines: [
            { en: 'G = (V, E): V = vertices (nodes), E = edges (connections).', ar: 'G=(V,E): مجموعة عقد وحواف تربط بينها.' },
            { en: 'Used to solve complex routing problems.', ar: 'يُستخدم لحل مشاكل التوجيه والمسارات المعقدة.' }
          ]
        }
      },
      {
        num: 4,
        title: 'ليه الـ Graphs مفيدة؟ (أمثلة واقعية)',
        enTitle: 'WHY ARE GRAPHS USEFUL?',
        explanation: [
          'أي مسألة في الواقع تقدر توصفها كـ "حاجات مرتبطة ببعضها في أزواج" (pairwise relationships)، تقدر تحولها فوراً إلى Graph وتطبق عليها خوارزميات جاهزة بدل ما تخترع حل من الصفر.'
        ],
        points: [
          { term: 'Graphs are used to model any situation where entities or things are related to each other in pairs.', desc: 'بنستخدم الـ Graphs لنمذجة أي موقف تكون فيه كيانات أو عناصر مرتبطة ببعضها في أزواج (مثلاً: شخصين أصدقاء، مدينتين بينهم طريق، جهازين بينهم كابل).' },
          { term: 'Family trees in which the member nodes have an edge from parent to each of their children.', desc: 'مثال 1 — شجرة العائلة: كل فرد هو Node، والحافة بتطلع من الأب/الأم (parent) رايحة لكل طفل (child).' },
          { term: 'Transportation networks in which nodes are airports, intersections, ports, etc. The edges can be airline flights, one-way roads, shipping routes, etc.', desc: 'مثال 2 — شبكات المواصلات: العقد هي المطارات أو التقاطعات أو الموانئ، والحواف هي رحلات الطيران أو الطرق اتجاه واحد أو خطوط الشحن البحري.' }
        ],
        notebook: {
          title: 'Why Graphs Are Useful:',
          lines: [
            { en: 'Model pairwise relationships between entities.', ar: 'تمثيل العلاقات الثنائية بين أي كيانات.' },
            { en: 'Examples: family trees, transportation networks (airports/flights, roads, shipping).', ar: 'أمثلة: شجرة العائلة، شبكات الطيران والطرق والشحن.' }
          ]
        }
      },
      {
        num: 5,
        title: 'التعريف الرياضي للـ Graph: الزوج المرتب (V, E)',
        enTitle: 'Formal Definition: Ordered Set (V, E)',
        explanation: [
          'في الامتحان غالباً بيديك رسمة Graph ويطلب منك تكتب مجموعة العقد `V(G)` ومجموعة الحواف `E(G)` وتحدد عدد كل واحدة فيهم.'
        ],
        points: [
          { term: 'A graph G is defined as an ordered set (V, E), where V(G) represents the set of vertices and E(G) represents the edges that connect these vertices.', desc: 'الـ Graph `G` يُعرّف كزوج مرتب `(V, E)`: الأول `V(G)` بيمثل مجموعة العقد، والتاني `E(G)` بيمثل مجموعة الحواف اللي بتوصل العقد دي ببعضها.' },
          { term: 'V(G) = {A, B, C, D and E}', desc: 'في المثال المرسوم على السلايد، مجموعة العقد تحتوي على 5 عقد بالاسم: `A, B, C, D, E`.' },
          { term: 'E(G) = {(A, B), (B, C), (A, D), (B, D), (D, E), (C, E)}.', desc: 'مجموعة الحواف في الرسمة تحتوي على 6 حواف، كل حافة بتتكتب كزوج من العقدتين اللي بتربطهم ببعض.' },
          { term: 'Note that there are five vertices or nodes and six edges in the graph.', desc: 'الخلاصة الرقمية للمثال: `|V| = 5` (خمس عقد) و `|E| = 6` (ست حواف).' }
        ],
        notebook: {
          title: 'Set Notation:',
          lines: [
            { en: 'G = (V, E), where V = vertices and E = edges.', ar: 'G = (V, E): العقد والحواف.' },
            { en: 'In slide example: |V| = 5 ({A,B,C,D,E}), |E| = 6 edges.', ar: 'في المثال: 5 عقد و6 حواف.' }
          ]
        }
      },
      {
        num: 6,
        title: 'الرسوم الموجهة: Directed Graph (Digraph)',
        enTitle: 'A GRAPH CAN BE DIRECTED OR UNDIRECTED — Directed graph (Digraph)',
        explanation: [
          'أول تصنيف أساسي للـ Graph هو من حيث وجود اتجاه (أسهم) على الحواف أم لا. في الـ **Directed Graph** (أو **Digraph**)، كل حافة ليها اتجاه واحد محدد بسهم.'
        ],
        points: [
          { term: 'A graph can be directed or undirected.', desc: 'أي Graph في الدنيا يا إما يكون موجّه (Directed) يا إما غير موجّه (Undirected).' },
          { term: 'In a directed graph, edges form an ordered pair.', desc: 'الحافة في الرسم الموجه عبارة عن **زوج مرتب** `(A, B)`؛ يعني الترتيب بيفرق تماماً: `(A, B) ≠ (B, A)`.' },
          { term: 'Edges represent a specific path from some vertex (A) to another vertex (B).', desc: 'الحافة `(A, B)` بتعني مسار محدد في اتجاه واحد من العقدة `A` إلى العقدة `B` (مش العكس إلا لو في سهم تاني راجع).' },
          { term: 'Node (A) is called initial node while node (B) is called terminal node.', desc: 'العقدة `A` اللي السهم طالع منها اسمها **initial node** (نقطة البداية)، والعقدة `B` اللي السهم داخل عليها اسمها **terminal node** (نقطة النهاية).' }
        ],
        examSpot: {
          tag: 'Important Terminology',
          items: [
            { en: 'In directed edge (A, B): A = initial node, B = terminal node.', ar: 'خلي بالك في الاختيارات: في الحافة `(A, B)`، البداية `A` هي `initial` والنهاية `B` هي `terminal`.' }
          ]
        },
        notebook: {
          title: 'Directed Graph (Digraph):',
          lines: [
            { en: 'Edges are ordered pairs (A, B): one-way A -> B.', ar: 'زوج مرتب: سهم اتجاه واحد من A إلى B.' },
            { en: 'A = initial node, B = terminal node.', ar: 'A نقطة البداية، B نقطة النهاية.' }
          ]
        }
      },
      {
        num: 7,
        title: 'الرسوم غير الموجهة: Undirected Graph',
        enTitle: 'UNDIRECTED GRAPH',
        explanation: [
          'عكس الموجه تماماً: في الـ **Undirected Graph** الحواف عبارة عن خطوط عادية بدون أسهم، فالعلاقة متبادلة بين الطرفين وتقدر تمشي في الاتجاهين.'
        ],
        points: [
          { term: 'In Undirected Graph, edges are not associated with the directions with them.', desc: 'الحواف في الرسم غير الموجه غير مرتبطة بأي اتجاه (مفيش أسهم على الخطوط).' },
          { term: 'If an edge exists between vertex (A) and (B) then the vertices can be traversed from (B) to (A) as well as A to B.', desc: 'لو في حافة بين `A` و`B`، تقدر تتحرك من `A` إلى `B` وكمان تقدر تتحرك من `B` إلى `A` بنفس الحافة (يعني الزوج غير مرتب: `(A, B)` هو نفسه `(B, A)`).' }
        ],
        notebook: {
          title: 'Undirected Graph:',
          lines: [
            { en: 'Edges have no direction.', ar: 'الحواف بدون اتجاه (لا توجد أسهم).' },
            { en: 'Edge (A, B) is traversable both A -> B and B -> A.', ar: 'الحركة متاحة في الاتجاهين: A إلى B و B إلى A.' }
          ]
        }
      },
      {
        num: 8,
        title: 'العقد المتجاورة (Adjacent) ودرجة العقدة (Degree)',
        enTitle: '7.2 GRAPH TERMINOLOGY: Adjacent nodes & Degree',
        explanation: [
          'بنبدأ هنا قسم المصطلحات الأساسية (`7.2`) اللي لازم تبقى حافظ تعريف كل واحد فيهم بدقة لأنها بتيجي أسئلة نظرية وMCQ مضمونة في الامتحان.'
        ],
        points: [
          { term: 'Adjacent nodes or neighbours: For every edge, e = (u, v) that connects nodes u and v, the nodes u and v are the end-points and are said to be the adjacent nodes or neighbours.', desc: 'لكل حافة `e = (u, v)` بتوصل العقدة `u` بالعقدة `v`: العقدتين `u` و`v` هما طرفا الحافة (`end-points`)، وبيتسموا **عقد متجاورة (adjacent nodes)** أو **جيران (neighbours)**.' },
          { term: 'Degree of a node: Degree of a node u, deg(u), is the total number of edges containing the node u.', desc: 'درجة العقدة `deg(u)` في الرسم غير الموجه هي إجمالي عدد الحواف المتصلة بالعقدة `u` (اللي بتحتوي على `u`).' },
          { term: 'If deg(u) = 0, it means that u does not belong to any edge and such a node is known as an isolated node.', desc: 'لو `deg(u) = 0`، ده معناه إن العقدة مش متصلة بأي حافة خالص (لوحدها في الرسم)، وساعتها بنسميها **isolated node** (عقدة معزولة).' }
        ],
        notebook: {
          title: 'Adjacent & Degree:',
          lines: [
            { en: 'e = (u, v) => u and v are adjacent (neighbours) and end-points.', ar: 'طرفا الحافة u و v يُسمّيان متجاورين أو جيران.' },
            { en: 'deg(u) = total edges incident to u. deg(u) = 0 => isolated node.', ar: 'درجة العقدة = عدد حوافها؛ لو 0 تبقى معزولة.' }
          ]
        }
      },
      {
        num: 9,
        title: 'الرسم المنتظم: Regular Graph (k-regular)',
        enTitle: 'Regular graph',
        explanation: [
          'الرسم البياني يكون **Regular (منتظم)** لما كل العقد اللي فيه تكون متساوية تماماً في عدد الجيران (نفس الدرجة).'
        ],
        points: [
          { term: 'It is a graph where each vertex has the same number of neighbours. That is, every node has the same degree.', desc: 'هو Graph كل عقدة فيه عندها نفس عدد الجيران، يعني كل العقد ليها نفس الـ `degree` بالظبط.' },
          { term: 'A regular graph with vertices of degree k is called a k–regular graph or a regular graph of degree k.', desc: 'لو كل عقدة في الرسم درجتها بتساوي `k`، بنسميه **k-regular graph** (زي مثلث: كل عقدة ليها جارين فهو `2-regular`، أو مربع بأقطاره `3-regular`).' }
        ],
        notebook: {
          title: 'Regular Graph:',
          lines: [
            { en: 'Every vertex has the exact same degree k => k-regular graph.', ar: 'كل العقد لها نفس الدرجة k فيُسمى k-regular.' }
          ]
        }
      },
      {
        num: 10,
        title: 'المسار (Path)، المغلق (Closed)، والبسيط (Simple Path)',
        enTitle: 'Path, Closed path & Simple path',
        explanation: [
          'السلايد دي بتفرق بين **أربع مصطلحات متشابهة** بتلخبط ناس كتير في الامتحان: `Path` و`Closed path` و`Simple path` و`Closed simple path`. احفظ الفرق بينهم بدقة:'
        ],
        points: [
          { term: 'Path: A path can be defined as the sequence of nodes that are followed in order to reach some terminal node V from the initial node U.', desc: 'المسار هو تسلسل العقد اللي بنمشي عليها ورا بعض عشان نوصل من عقدة البداية `U` لعقدة النهاية `V` (وطبعاً بين كل عقدتين متتاليتين لازم تكون في حافة).' },
          { term: 'Closed path: A path P is known as a closed path if the edge has the same end-points. That is, if v0 = vn.', desc: 'المسار `P` بيبقى **مغلق (closed path)** لو نقطة البداية هي نفسها نقطة النهاية، يعني `v0 = vn` (بدأت من `A` ولفيت ورجعت لـ `A`).' },
          { term: 'Simple path: A path P is known as a simple path if all the nodes in the path are distinct with an exception that v0 may be equal to vn.', desc: 'المسار بيبقى **بسيط (simple path)** لو كل العقد فيه **مختلفة بدون تكرار**، باستثناء إن البداية `v0` مسموح لها تساوي النهاية `vn`.' },
          { term: 'If v0 = vn, then the path is called a closed simple path.', desc: 'لو المسار حقق الشرطين مع بعض (مفيش تكرار في عقد النص، والبداية `v0` هي نفسها النهاية `vn`) بيتسمى **closed simple path**.' }
        ],
        examSpot: {
          tag: 'Common MCQ Trap',
          items: [
            { en: 'Simple path allows v0 = vn, but NO repeated intermediate vertices.', ar: 'انتبه: الـ Simple path يسمح إن البداية تساوي النهاية، لكن ممنوع أي عقدة في النص تتكرر!' }
          ]
        },
        notebook: {
          title: 'Path Types:',
          lines: [
            { en: 'Path: sequence of nodes from U to V.', ar: 'المسار: تسلسل عقد من U إلى V.' },
            { en: 'Closed path: v0 = vn.', ar: 'مغلق: البداية = النهاية.' },
            { en: 'Simple path: all nodes distinct (v0 may equal vn).', ar: 'بسيط: كل العقد مميزة دون تكرار في الوسط.' },
            { en: 'Closed simple path: simple AND v0 = vn.', ar: 'بسيط مغلق: بدون تكرار بالوسط + البداية = النهاية.' }
          ]
        }
      },
      {
        num: 11,
        title: 'الرسم المتصل (Connected) والرسم الكامل (Complete Graph)',
        enTitle: 'Connected graph & Complete graph',
        explanation: [
          'أكتر فرق بيجي في امتحانات الـ Data Structures: **Connected** غير **Complete**! الاتنين فيهم ارتباط، لكن Complete شرطه أقوى بكتير.'
        ],
        points: [
          { term: 'Connected graph: A graph is said to be connected if for any two vertices (u, v) in V there is a path from u to v.', desc: 'الرسم يكون **متصل (connected)** لو بين أي عقدتين `(u, v)` يوجد **مسار** (مش شرط حافة مباشرة، ممكن تمشي على عقد وسيطة في النص).' },
          { term: 'There are no isolated nodes in a connected graph.', desc: 'بالتالي مستحيل تلاقي أي عقدة معزولة (`isolated node` درجتها 0) داخل Connected graph (بافتراض وجود أكتر من عقدة).' },
          { term: 'Complete graph: A graph G is said to be complete if all its nodes are fully connected. There is a path from one node to every other node in the graph.', desc: 'في الـ **Complete graph (`K_n`)** كل العقد متوصلة ببعضها **بالكامل** (كل عقدة ليها حافة مباشرة لكل عقدة تانية في الرسم).' },
          { term: 'A complete graph has n(n–1)/2 edges, where n is the number of nodes in G.', desc: 'قانون حفظ للامتحان: عدد الحواف في الـ Complete graph غير الموجه اللي فيه `n` عقدة هو **`n(n - 1) / 2`**. مثال: لو `n = 5` يبقى عدد الحواف `5 × 4 / 2 = 10`.' }
        ],
        examSpot: {
          tag: 'High-Frequency MCQ',
          items: [
            { en: 'Edges in undirected Complete Graph K_n = n(n - 1) / 2.', ar: 'قانون مضمون في الامتحان: عدد حواف Complete Graph غير الموجه = `n(n - 1) / 2`.' }
          ]
        },
        quiz: {
          question: 'لو عندنا Undirected Complete Graph فيه 6 عقد (n = 6)، هيكون فيه كام حافة؟',
          options: [
            '12 حافة',
            '15 حافة',
            '30 حافة',
            '18 حافة'
          ],
          correct: 1,
          explain: 'بالتعويض في القانون `n(n-1)/2`: `6 × 5 / 2 = 15` حافة.'
        },
        notebook: {
          title: 'Connected vs Complete:',
          lines: [
            { en: 'Connected: path exists between every pair (no isolated nodes).', ar: 'متصل: يوجد مسار بين أي عقدتين، ولا توجد عقد معزولة.' },
            { en: 'Complete: every pair is directly connected; E = n(n - 1) / 2.', ar: 'كامل: كل عقدة مربوطة بالباقي؛ عدد الحواف n(n-1)/2.' }
          ]
        }
      },
      {
        num: 12,
        title: 'الدورة (Cycle) والعصبة (Clique)',
        enTitle: 'Cycle & Clique',
        explanation: [
          'السلايد دي بتعرف مفهومين مهمين جداً في نظرية الرسوم: **الدورة (`Cycle`)** و**الـ `Clique`** (اللي هو Complete Graph صغير مستخبي جوه Graph كبير).'
        ],
        points: [
          { term: 'Cycle: A path in which the first and the last vertices are same.', desc: 'الـ **Cycle** هي مسار أول عقدة فيه هي نفسها آخر عقدة (بتلف وترجع لنقطة البداية).' },
          { term: 'A simple cycle has no repeated edges or vertices (except the first and last vertices).', desc: 'الـ **Simple cycle** (الدورة البسيطة) ممنوع يتكرر فيها أي حافة أو أي عقدة ما عدا العقدة الأولى والأخيرة فقط.' },
          { term: 'Clique: In an undirected graph G = (V, E), clique is a subset of the vertex set C ⊆ V, such that for every two vertices in C, there is an edge that connects two vertices.', desc: 'في رسم غير موجه `G = (V, E)`، الـ **Clique** هي مجموعة جزئية من العقد `C ⊆ V` بحيث كل عقدتين جوا `C` بينهم حافة مباشرة (يعني `C` لوحدها عاملة Complete subgraph، زي 3 عقد عاملين مثلث جوه شبكة كبيرة).' }
        ],
        notebook: {
          title: 'Cycle & Clique:',
          lines: [
            { en: 'Cycle: first vertex == last vertex.', ar: 'الدورة: البداية = النهاية.' },
            { en: 'Simple cycle: no repeated edges or internal vertices.', ar: 'دورة بسيطة: بدون تكرار حواف أو عقد وسطية.' },
            { en: 'Clique C ⊆ V: every pair in C is connected by an edge.', ar: 'Clique: مجموعة جزئية من العقد كل زوج فيها متصل مباشرة.' }
          ]
        }
      },
      {
        num: 13,
        title: 'الرسم المعنون أو الموزون (Labelled / Weighted Graph)',
        enTitle: 'Labelled graph or weighted graph',
        explanation: [
          'في الواقع مش كل الطرق متساوية: طريق 5 كم غير طريق 100 كم. عشان كده بندي كل حافة قيمة رقمية (Label أو Weight) تعبّر عن التكلفة.'
        ],
        points: [
          { term: 'A graph is said to be labelled if every edge in the graph is assigned some data.', desc: 'الرسم بيتسمى **Labelled graph** لو كل حافة فيه مرتبطة ببيانات معينة (اسم طريق، رقم، علامة، إلخ).' },
          { term: 'In a weighted graph, the edges of the graph are assigned some weight or length.', desc: 'في الـ **Weighted graph**، الحواف بتاخد **وزن (weight)** أو **طول (length)** رقمي.' },
          { term: 'The weight of an edge denoted by w(e) is a positive value which indicates the cost of traversing the edge.', desc: 'الوزن يُكتب `w(e)` وبيكون (في تعريف المحاضرة هنا) قيمة موجبة بتعبر عن **تكلفة** العبور على الحافة دي (مسافة، زمن، فلوس، استهلاك طاقة).' }
        ],
        notebook: {
          title: 'Labelled / Weighted Graph:',
          lines: [
            { en: 'Labelled: edges carry data/labels.', ar: 'معنون: الحواف تحمل بيانات.' },
            { en: 'Weighted: edges carry positive weight w(e) = cost/length.', ar: 'موزون: الحواف تحمل وزناً موجباً w(e) يمثل التكلفة.' }
          ]
        }
      },
      {
        num: 14,
        title: 'الحلقة الذاتية (Loop)، Multi-graph، وحجم الرسم (Size)',
        enTitle: 'Loop, Multi-graph & Size of a graph',
        explanation: [
          'آخر 3 تعريفات في قسم المصطلحات العامة (`7.2`) قبل ما ندخل في تفاصيل الـ Directed Graphs:'
        ],
        points: [
          { term: 'Loop: An edge that has identical end-points is called a loop. That is, e = (u, u).', desc: 'الحلقة الذاتية (**Loop**) هي حافة بدايتها هي نفسها نهايتها: `e = (u, u)` (طالعة من العقدة وراجعة لنفس العقدة).' },
          { term: 'Multi-graph: A graph with multiple edges and/or loops is called a multi-graph.', desc: 'الـ **Multi-graph** هو رسم مسموح فيه بوجود حواف متعددة (**parallel / multiple edges**) بين نفس العقدتين و/أو حلقات ذاتية (**loops**).' },
          { term: 'Size of a graph: The size of a graph is the total number of edges in it.', desc: 'انتبه للتعريف ده: **حجم الرسم (`Size of a graph`)** في السلايد هو **إجمالي عدد الحواف `|E|`** الموجودة فيه (مش عدد العقد!).' }
        ],
        examSpot: {
          tag: 'Definition Check',
          items: [
            { en: 'Size of a graph = total number of edges |E|.', ar: 'في الامتحان: `Size of a graph` = عدد الحواف `|E|`، بينما `Order` (لو اتسألت بره) هو عدد العقد `|V|`.' }
          ]
        },
        notebook: {
          title: 'Loop, Multi-graph, Size:',
          lines: [
            { en: 'Loop: e = (u, u) (identical end-points).', ar: 'Loop: حافة من العقدة لنفسها.' },
            { en: 'Multi-graph: contains multiple edges and/or loops.', ar: 'Multi-graph: يحتوي حواف متعددة أو حلقات.' },
            { en: 'Size of a graph = total number of edges |E|.', ar: 'حجم الرسم = عدد الحواف الكلي.' }
          ]
        }
      },
      {
        num: 15,
        title: 'الرسوم الموجهة (Directed Graphs / Digraphs)',
        enTitle: '7.3 DIRECTED GRAPHS',
        explanation: [
          'هنا بنبدأ قسم `7.3` الخاص بالـ **Directed Graphs (Digraphs)** وبنحط المصطلحات الرسمية الدقيقة لكل حافة موجهة `(u, v)` ولسامي العقدتين `u` و`v` اللي في طرفيها.'
        ],
        points: [
          { term: 'A directed graph G, also known as a digraph, is a graph in which every edge has a direction assigned to it.', desc: 'الرسم الموجه `G` (وبيُختصر بكلمة **digraph**) هو Graph كل حافة فيه ليها **اتجاه محدد بسهم**.' },
          { term: 'An edge of a directed graph is given as an ordered pair (u, v) of nodes in G.', desc: 'كل حافة في الرسم الموجه بتتكتب كـ **زوج مرتب `(u, v)`** من عقد الرسم؛ الترتيب هنا أساسي لأن `(u, v)` عكس `(v, u)`.' },
          { term: 'For an edge (u, v): The edge begins at u and terminates at v.', desc: 'بالنسبة للحافة `(u, v)`: خط السهم **بيبدأ من عند `u`** و**بينتهي عند `v`** (`u → v`).' },
          { term: 'u is known as the origin or initial point of e. Correspondingly, v is known as the destination or terminal point of e.', desc: 'العقدة `u` ليها اسمين مترادفين: **origin** أو **initial point** (نقطة البداية / الأصل). وفي المقابل العقدة `v` اسمها **destination** أو **terminal point** (الوجهة / نقطة النهاية).' },
          { term: 'u is the predecessor of v. Correspondingly, v is the successor of u.', desc: 'بما إن السهم ماشي من `u` لـ `v`، بنسمي `u` **predecessor** (السابقة) لـ `v`، ونسمي `v` **successor** (التالية) لـ `u`.' },
          { term: 'Nodes u and v are adjacent to each other.', desc: 'وبرضو العقدتين `u` و`v` بيفضلوا **adjacent** (متجاورتين) طالما في حافة بتربط بينهم.' }
        ],
        examSpot: {
          tag: 'Vocabulary Match (MCQ)',
          items: [
            { en: 'Edge (u, v): u = origin / initial / predecessor | v = destination / terminal / successor.', ar: 'احفظ الجدول ده زي اسمك: في السهم `u → v` دايماً `u` (origin / initial / predecessor) و`v` (destination / terminal / successor).' }
          ]
        },
        notebook: {
          title: '7.3 Directed Graphs (Digraphs):',
          lines: [
            { en: 'Digraph: every edge has a direction, written as ordered pair (u, v).', ar: 'كل حافة لها اتجاه وتُكتب زوجاً مرتباً (u, v).' },
            { en: 'u: origin / initial point / predecessor.', ar: 'u: نقطة البداية / الأصل / السابقة.' },
            { en: 'v: destination / terminal point / successor.', ar: 'v: نقطة النهاية / الوجهة / التالية.' },
            { en: 'u and v are adjacent to each other.', ar: 'u و v متجاورتان.' }
          ]
        }
      },
      {
        num: 16,
        title: 'الدرجة الخارجة (Out-degree)، الداخلة (In-degree)، والكلية (Degree)',
        enTitle: 'TERMINOLOGY OF A DIRECTED GRAPH — In/Out-degree & Degree',
        explanation: [
          'في الرسم الموجه عشان الحواف ليها أسهم، مش بنعد الحواف وخلاص؛ بنفصل الأسهم اللي **طالعة** عن الأسهم اللي **داخلة**، وبعدين مجموعهم يدي الدرجة الكلية.'
        ],
        points: [
          { term: 'Out-degree of a node: The out-degree of a node u, written as outdeg(u), is the number of edges that originate at u.', desc: '`outdeg(u)` هو عدد الحواف (الأسهم) اللي **بتبدأ وتخرج من** العقدة `u`.' },
          { term: 'In-degree of a node: The in-degree of a node u, written as indeg(u), is the number of edges that terminate at u.', desc: '`indeg(u)` هو عدد الحواف (الأسهم) اللي **بتنتهي وتدخل على** العقدة `u`.' },
          { term: 'Degree of a node: The degree of a node, written as deg(u), is equal to the sum of indegree and out-degree of that node. Therefore, deg(u) = indeg(u) + outdeg(u).', desc: 'الدرجة الكلية للعقدة في الـ Digraph هي مجموع الداخلة + الخارجة: **`deg(u) = indeg(u) + outdeg(u)`**.' }
        ],
        examSpot: {
          tag: 'High-Frequency MCQ',
          items: [
            { en: 'deg(u) = indeg(u) + outdeg(u), and Σ indeg(u) = Σ outdeg(u) = |E|.', ar: 'القانون الذهبي في Digraph: درجة العقدة = `indeg + outdeg`، ومجموع كل الـ in-degrees = مجموع كل الـ out-degrees = عدد الحواف `|E|`.' }
          ]
        },
        notebook: {
          title: 'Directed Degrees:',
          lines: [
            { en: 'outdeg(u) = edges originating at u (leaving).', ar: 'الدرجة الخارجة: عدد الأسهم الخارجة من u.' },
            { en: 'indeg(u) = edges terminating at u (entering).', ar: 'الدرجة الداخلة: عدد الأسهم الداخلة على u.' },
            { en: 'deg(u) = indeg(u) + outdeg(u).', ar: 'الدرجة الكلية = الداخلة + الخارجة.' }
          ]
        }
      },
      {
        num: 17,
        title: 'العقدة المعزولة (Isolated)، الطرفية (Pendant)، والقاطعة (Cut Vertex)',
        enTitle: 'TERMINOLOGY OF A DIRECTED GRAPH — Isolated, Pendant & Cut Vertex',
        explanation: [
          'السلايد دي بتصنف 3 أنواع خاصة من العقد حسب درجتها أو دورها في ربط الرسم ببعضه.'
        ],
        points: [
          { term: 'Isolated vertex: A vertex with degree zero. Such a vertex is not an end-point of any edge.', desc: 'العقدة المعزولة (**Isolated vertex**) هي عقدة `deg = 0`، يعني مش طرف في أي حافة خالص.' },
          { term: 'Pendant vertex: A vertex with degree one (also known as leaf vertex).', desc: 'العقدة الطرفية (**Pendant vertex**) هي عقدة `deg = 1` (متصلة بحافة واحدة بس)، وبتُعرف برضو باسم **leaf vertex** (ورقة).' },
          { term: 'Cut vertex: A vertex which when deleted would disconnect the remaining graph.', desc: 'العقدة القاطعة (**Cut vertex**) هي نقطة وصل حرجة: لو حذفتها (هي وحوافها)، باقي الرسم هيتقطع وينفصل لأجزاء مش واصلة ببعضها (`disconnect`).' }
        ],
        notebook: {
          title: 'Special Vertices:',
          lines: [
            { en: 'Isolated: deg = 0 (no incident edges).', ar: 'معزولة: درجتها 0.' },
            { en: 'Pendant (leaf): deg = 1.', ar: 'طرفية: درجتها 1.' },
            { en: 'Cut vertex: deleting it disconnects the graph.', ar: 'قاطعة: حذفها يفصل باقي الرسم إلى أجزاء.' }
          ]
        }
      },
      {
        num: 18,
        title: 'المصدر (Source)، المصب (Sink)، والوصولية (Reachability)',
        enTitle: 'TERMINOLOGY OF A DIRECTED GRAPH — Source, Sink & Reachability',
        explanation: [
          'في الرسوم الموجهة (زي شبكات التدفق أو ترتيب المهام) بنحدد نقط البداية المطلقة (`Source`)، نقط النهاية المطلقة (`Sink`)، ومين يقدر يوصل لمين (`Reachability`).'
        ],
        points: [
          { term: 'Source: A node u is known as a source if it has a positive out-degree but a zero in-degree.', desc: 'العقدة `u` بتبقى **Source** (مصدر) لو `outdeg(u) > 0` و`indeg(u) = 0` — يعني أسهم طالعة منها بس ومفيش أي سهم داخل عليها.' },
          { term: 'Sink: A node u is known as a sink if it has a positive in-degree but a zero out-degree.', desc: 'العقدة `u` بتبقى **Sink** (مصب) لو `indeg(u) > 0` و`outdeg(u) = 0` — يعني أسهم داخلة عليها بس ومفيش أي سهم طالع منها.' },
          { term: 'Reachability: A node v is said to be reachable from node u, if and only if there exists a (directed) path from node u to node v.', desc: 'بنقول إن العقدة `v` **reachable** (يمكن الوصول إليها) من العقدة `u`، لو وفقط لو يوجد **مسار موجه** (مع احترام اتجاه الأسهم) يبدأ من `u` وينتهي عند `v`.' }
        ],
        quiz: {
          question: 'لو عقدة X عندها indeg(X) = 0 و outdeg(X) = 3، نسميها إيه؟',
          options: [
            'Sink',
            'Source',
            'Isolated',
            'Pendant'
          ],
          correct: 1,
          explain: 'بما إن `indeg = 0` و `outdeg > 0` (أسهم خارجة فقط) يبقى العقدة `Source`.'
        },
        notebook: {
          title: 'Source, Sink, Reachability:',
          lines: [
            { en: 'Source: outdeg > 0 and indeg = 0.', ar: 'المصدر: خارج > 0 وداخل = 0.' },
            { en: 'Sink: indeg > 0 and outdeg = 0.', ar: 'المصب: داخل > 0 وخارج = 0.' },
            { en: 'Reachable: v is reachable from u iff directed path u -> ... -> v exists.', ar: 'الوصولية: وجود مسار موجه من u إلى v.' }
          ]
        }
      },
      {
        num: 19,
        title: 'الاتصال القوي (Strongly Connected) والأحادي (Unilaterally Connected)',
        enTitle: 'TERMINOLOGY OF A DIRECTED GRAPH — Strongly & Unilaterally Connected',
        explanation: [
          'في الـ Undirected graph الاتصال نوع واحد بس (`Connected`)، لكن في الـ **Digraph** عشان فيه أسهم، الاتصال ليه 3 مستويات: **Strongly**، **Unilaterally**، و**Weakly** (في السلايد الجاية).'
        ],
        points: [
          { term: 'Strongly connected directed graph: A digraph is said to be strongly connected if and only if there exists a path between every pair of nodes in G. If there is a path from node u to v, then there must be a path from node v to u.', desc: 'يكون **Strongly connected** (متصل بقوة) لو وفقط لو بين أي زوج عقد `u, v` يوجد مسار موجه في **الاتجاهين**: من `u` لـ `v`، **وكمان** من `v` لـ `u` (أقوى مستوى اتصال).' },
          { term: 'Unilaterally connected graph: A digraph is said to be unilaterally connected if there exists a path between any pair of nodes u, v in G such that there is a path from u to v or a path from v to u, but not both.', desc: 'يكون **Unilaterally connected** (متصل من جهة واحدة) لو بين أي زوج عقد `u, v` يوجد مسار موجه من `u` لـ `v` **أو** من `v` لـ `u` (**ولكن ليس الاثنين معاً**).' }
        ],
        notebook: {
          title: 'Strongly vs Unilaterally:',
          lines: [
            { en: 'Strongly connected: path u->v AND v->u for every pair.', ar: 'قوي: مسار موجه في الاتجاهين بين كل زوج عقد.' },
            { en: 'Unilaterally connected: path u->v OR v->u (not both).', ar: 'أحادي: مسار موجه في اتجاه واحد فقط بين كل زوج.' }
          ]
        }
      },
      {
        num: 20,
        title: 'الاتصال الضعيف (Weakly Connected Digraph)',
        enTitle: 'TERMINOLOGY OF A DIRECTED GRAPH — Weakly connected digraph',
        explanation: [
          'ده أضعف مستوى من مستويات الاتصال في الرسوم الموجهة: لما نشيل الأسهم مؤقتاً ونشوف هل الرسم قطعة واحدة ولا لأ.'
        ],
        points: [
          { term: 'A directed graph is said to be weakly connected if it is connected by ignoring the direction of edges.', desc: 'الرسم الموجه يكون **Weakly connected** (متصل بشكل ضعيف) لو كان متصل لما **نتجاهل اتجاه الأسهم** (كأنه Undirected).' },
          { term: 'It is possible to reach any node from any other node by traversing edges in any direction (may not be in the direction they point).', desc: 'تقدر توصل من أي عقدة لأي عقدة تانية لو سمحت لنفسك تمشي على الحواف في أي اتجاه (حتى عكس اتجاه السهم).' },
          { term: 'The nodes in a weakly connected directed graph must have either out-degree or in-degree of at least 1.', desc: 'نتيجة طبيعية: مفيش عقدة معزولة، كل عقدة لازم يكون عندها يا إما `outdeg ≥ 1` أو `indeg ≥ 1`.' }
        ],
        notebook: {
          title: 'Weakly Connected:',
          lines: [
            { en: 'Connected when edge directions are ignored.', ar: 'متصل عند تجاهل اتجاه الأسهم.' },
            { en: 'Every node has indeg >= 1 or outdeg >= 1.', ar: 'كل عقدة لها درجة داخلة أو خارجة على الأقل 1.' }
          ]
        }
      },
      {
        num: 21,
        title: 'الرسم الموجه البسيط (Simple Directed Graph)',
        enTitle: 'TERMINOLOGY OF A DIRECTED GRAPH — Simple directed graph',
        explanation: [
          'آخر تعريف في قسم `7.3` للرسوم الموجهة.'
        ],
        points: [
          { term: 'A directed graph G is said to be a simple directed graph if and only if it has no parallel edges.', desc: 'الرسم الموجه `G` يكون **Simple directed graph** لو وفقط لو مفيش فيه **حواف متوازية (`parallel edges`)** — يعني مفيش سهمين مختلفين طالعين من نفس العقدة `u` ورايحين لنفس العقدة `v`.' }
        ],
        notebook: {
          title: 'Simple Directed Graph:',
          lines: [
            { en: 'Simple digraph <=> no parallel edges.', ar: 'رسم موجه بسيط = بدون حواف متوازية.' }
          ]
        }
      },
      {
        num: 22,
        title: 'تمثيل الـ Graph في الذاكرة',
        enTitle: '7.4 GRAPH REPRESENTATION',
        explanation: [
          'السؤال العملي الأهم: إزاي نخزن رسم بياني جوه ذاكرة الكمبيوتر (`RAM`)؟ عندنا طريقتين أساسيتين، وكل واحدة ليها مميزاتها حسب كثافة الحواف.'
        ],
        points: [
          { term: '1- Sequential Representation (Adjacency Matrix).', desc: 'التمثيل المتسلسل باستخدام مصفوفة ثنائية `2D Array` حجمها `N × N`. ممتاز في سرعة فحص وجود حافة `O(1)` ومناسب للـ **Dense graphs** (اللي فيها حواف كتير).' },
          { term: '2- Linked Representation (Adjacency List).', desc: 'التمثيل المترابط باستخدام مصفوفة من القوائم المتصلة (`Linked Lists`). بيوفر ذاكرة جداً في الـ **Sparse graphs** (اللي حوافها قليلة بالنسبة لعدد العقد).' }
        ],
        notebook: {
          title: 'Graph Representations:',
          lines: [
            { en: '1. Sequential: Adjacency Matrix (O(V²) space).', ar: 'متسلسل: مصفوفة المجاورة بمساحة O(V²).' },
            { en: '2. Linked: Adjacency List (O(V + E) space).', ar: 'مترابط: قائمة المجاورة بمساحة O(V + E).' }
          ]
        }
      },
      {
        num: 23,
        title: 'التمثيل المتسلسل: مصفوفة المجاورة (Adjacency Matrix)',
        enTitle: '1- SEQUENTIAL REPRESENTATION: MATRIX',
        explanation: [
          'فكرة الـ **Adjacency Matrix** بسيطة جداً: بنعمل جدول (مصفوفة مربعة) الصفوف والأعمدة فيه هما أسماء العقد، وكل خلية بتقول هل في حافة بين عقدة الصف وعقدة العمود ولا لأ.'
        ],
        points: [
          { term: 'In sequential representation, we use adjacency matrix to store the mapping represented by vertices and edges.', desc: 'بنستخدم **Adjacency Matrix** لتخزين خريطة الربط بين العقد والحواف في مواقع متجاورة في الذاكرة.' },
          { term: 'In adjacency matrix, the rows and columns are represented by the graph vertices. A graph having N vertices will have a dimension N × N.', desc: 'الصفوف والأعمدة هما عقد الـ Graph. لو الـ Graph فيه **`N`** عقدة، المصفوفة هيبقى مقاسها **`N × N`** بالظبط.' },
          { term: 'An entry M[i][j] in the adjacency matrix representation of an undirected graph G will be 1 if there exists an edge between Vi and Vj.', desc: 'الخلية **`M[i][j]`** بتساوي **`1`** لو في حافة بين العقدة `Vi` والعقدة `Vj`، وبتساوي **`0`** لو مفيش حافة.' }
        ],
        notebook: {
          title: 'Adjacency Matrix Rules:',
          lines: [
            { en: 'N vertices => N × N matrix.', ar: 'عدد العقد N يعني مصفوفة N × N.' },
            { en: 'M[i][j] = 1 if edge (Vi, Vj) exists, else 0.', ar: '1 إذا وجدت حافة، و0 إذا لم توجد.' }
          ]
        }
      },
      {
        num: 24,
        title: 'مثال: مصفوفة المجاورة لرسم غير موجه (متماثلة)',
        enTitle: 'Undirected Graph Adjacency Matrix',
        explanation: [
          'بص على الرسمة والمصفوفة في السلايد: العقد هي `A, B, C, D, E` (5 عقد ⇒ مصفوفة `5 × 5`).'
        ],
        points: [
          { term: 'An undirected graph and its adjacency matrix representation is shown in the figure.', desc: 'كل ما تلاقي خط بين عقدتين (مثلاً `A` و`B`) هتلاقي `1` في خانتين: صف `A` عمود `B` **و**صف `B` عمود `A`.' },
          { term: 'Symmetric mapping among vertices (A, B, C, D, E).', desc: 'لذلك مصفوفة الرسم غير الموجه دايماً **متماثلة (`Symmetric`)** حول القطر الرئيسي: `M[i][j] == M[j][i]`.' }
        ],
        notebook: {
          title: 'Undirected Matrix Property:',
          lines: [
            { en: 'Always symmetric: M[i][j] = M[j][i].', ar: 'مصفوفة الرسم غير الموجه دائماً متماثلة حول القطر.' }
          ]
        }
      },
      {
        num: 25,
        title: 'مثال: مصفوفة المجاورة لرسم موجه (Directed)',
        enTitle: 'Directed Graph Adjacency Matrix',
        explanation: [
          'في الرسم الموجه الترتيب مهم، فمفيش ضمان للتماثل (`symmetry`) حوالين القطر الرئيسي.'
        ],
        points: [
          { term: 'There exist different adjacency matrices for the directed and undirected graph.', desc: 'طريقة ملء المصفوفة بتختلف بين الموجه وغير الموجه.' },
          { term: 'In directed graph, an entry A[i][j] will be 1 only when there is an edge directed from Vi to Vj.', desc: 'الخلية **`A[i][j] = 1`** فقط لو في **سهم طالع من `Vi` رايح لـ `Vj`**. لو السهم رايح من `Vj` لـ `Vi` بس، يبقى `A[j][i] = 1` و `A[i][j] = 0`.' }
        ],
        notebook: {
          title: 'Directed Matrix Rule:',
          lines: [
            { en: 'A[i][j] = 1 ONLY if directed edge Vi -> Vj exists (not necessarily symmetric).', ar: '1 فقط للسهم الخارج من Vi إلى Vj، وليست متماثلة بالضرورة.' }
          ]
        }
      },
      {
        num: 26,
        title: 'مثال: مصفوفة المجاورة لرسم موجه وموزون (Weighted)',
        enTitle: 'Weighted Directed Graph Adjacency Matrix',
        explanation: [
          'لو الرسم موزون (`Weighted`)، مش منطقي نضيع قيمة الوزن ونكتب `1` وخلاص — بنحط الوزن نفسه جوه المصفوفة!'
        ],
        points: [
          { term: 'Representation of weighted directed graph is different.', desc: 'تمثيل الرسم الموجه الموزون بيختلف عن غير الموزون في القيمة اللي بنخزنها في الخانة.' },
          { term: 'Instead of filling the entry by 1, the non-zero entries of the adjacency matrix are represented by the weight of respective edges.', desc: 'بدل ما نحط `1` لما تكون في حافة، الخانات غير الصفرية بتتخزن فيها **قيمة وزن الحافة `w(e)`** نفسه (ولو مفيش حافة بتفضل `0` في نموذج السلايد).' }
        ],
        notebook: {
          title: 'Weighted Directed Matrix:',
          lines: [
            { en: 'Store edge weight w(Vi, Vj) instead of 1 at A[i][j].', ar: 'نخزن وزن الحافة بدل 1 في الخانة A[i][j].' }
          ]
        }
      },
      {
        num: 27,
        title: 'التمثيل المترابط: قائمة المجاورة (Adjacency List) لغير الموجه',
        enTitle: '2- LINKED REPRESENTATION: LIST (Undirected)',
        explanation: [
          'لو عندك 1000 عقدة وكل عقدة متصلة بـ 3 جيران بس، المصفوفة هتحجز مليون خانة معظمها أصفار! الحل الذكي هو الـ **Adjacency List**: لكل عقدة اعمل `Linked List` فيها جيرانها بس.'
        ],
        points: [
          { term: 'In the linked representation, an adjacency list is used to store the Graph into the computer\'s memory.', desc: 'في التمثيل المترابط بنستخدم **قائمة مجاورة (`Adjacency List`)** لتخزين الـ Graph في الذاكرة.' },
          { term: 'An adjacency list is maintained for each node present in the graph which stores the node value and a pointer to the next adjacent node to the respective node.', desc: 'لكل عقدة بنعمل Linked List مستقلة؛ كل نود فيها بتخزن قيمة الجار (`node value`) ومؤشر للجار اللي بعده (`next pointer`).' },
          { term: 'If all the adjacent nodes are traversed then store the NULL in the pointer field of last node of the list.', desc: 'آخر نود في قائمة الجيران بتخزن **`NULL`** في خانة المؤشر عشان نعرف إن القائمة خلصت.' },
          { term: 'The sum of the lengths of adjacency lists is equal to the twice of the number of edges present in an undirected graph.', desc: 'قانون مهم جداً للامتحان: في الـ **Undirected graph**، مجموع أطوال كل قوائم المجاورة = **`2 × |E|`** (ضعف عدد الحواف)، لأن كل حافة `(u, v)` بتتكتب مرتين: مرة في قائمة `u` ومرة في قائمة `v`.' }
        ],
        examSpot: {
          tag: 'High-Frequency MCQ',
          items: [
            { en: 'Total nodes in Adjacency List: Undirected = 2|E|, Directed = |E|.', ar: 'سؤال كلاسيكي في الامتحان: مجموع أطوال القوائم في غير الموجه **`2|E|`** وفي الموجه **`|E|`**.' }
          ]
        },
        notebook: {
          title: 'Undirected Adjacency List:',
          lines: [
            { en: 'Each node has a linked list of its neighbors ending with NULL.', ar: 'لكل عقدة قائمة متصلة بجيرانها وتنتهي بـ NULL.' },
            { en: 'Sum of list lengths = 2 × |E|.', ar: 'مجموع أطوال القوائم = ضعف عدد الحواف.' }
          ]
        }
      },
      {
        num: 28,
        title: 'قائمة المجاورة للرسم الموجه (Directed Adjacency List)',
        enTitle: 'Directed Graph Adjacency List',
        explanation: [
          'الفرق الجوهري هنا عن السلايد اللي فاتت هو **عدد العقد الإجمالي** في كل القوائم.'
        ],
        points: [
          { term: 'Consider the directed graph shown in the figure and check the adjacency list representation of the graph.', desc: 'في الرسم الموجه، لكل عقدة `u` بنضيف في قائمتها فقط العقد اللي **السهم طالع من `u` ورايح لها**.' },
          { term: 'In a directed graph, the sum of lengths of all the adjacency lists is equal to the number of edges present in the graph.', desc: 'لذلك مجموع أطوال كل قوائم المجاورة في الرسم الموجه = **`|E|`** (عدد الحواف بالظبط، لأن كل سهم بيتسجل مرة واحدة عند نقطة البداية فقط).' }
        ],
        notebook: {
          title: 'Directed Adjacency List:',
          lines: [
            { en: 'Sum of list lengths = |E| (each directed edge stored once).', ar: 'مجموع الأطوال = عدد الحواف |E|.' }
          ]
        }
      },
      {
        num: 29,
        title: 'قائمة المجاورة للرسم الموجه والموزون (Weighted)',
        enTitle: 'Weighted Directed Graph Adjacency List',
        explanation: [
          'بنفس البساطة اللي عدلنا بيها المصفوفة عشان تشيل الوزن، بنعدل الـ Node بتاعة الـ Linked List عشان تشيل حقل زيادة للوزن.'
        ],
        points: [
          { term: 'In the case of weighted directed graph, each node contains an extra field that is called the weight of the node.', desc: 'في حالة الرسم الموجه الموزون، كل عقدة في القائمة بتزيد عليها خانة إضافية (**extra field**) بتتخزن فيها قيمة **الوزن (`weight`)** بجانب قيمة العقدة المجاورة ومؤشر `next`.' }
        ],
        notebook: {
          title: 'Weighted Adjacency List:',
          lines: [
            { en: 'Each list node stores: (neighbor vertex, weight, next pointer).', ar: 'كل عقدة بالقائمة: (الجار، الوزن، المؤشر التالي).' }
          ]
        }
      },
      {
        num: 30,
        title: 'فاصل: مثال برمجي تطبيقي',
        enTitle: '7.5 PROGRAMMING EXAMPLE',
        explanation: [
          'خلصنا الجزء النظري كله في المحاضرة 7. القسم الأخير بيطبق اللي اتعلمناه في برنامج عملي لإنشاء وتمثيل `Graph` بـ `Adjacency List`.'
        ],
        notebook: {
          title: 'Section 7.5:',
          lines: [
            { en: 'Programming example: Adjacency List implementation.', ar: 'مثال برمجي لتطبيق قائمة المجاورة.' }
          ]
        }
      },
      {
        num: 31,
        title: 'نص المسألة البرمجية (Adjacency List)',
        enTitle: 'Problem Statement',
        explanation: [
          'السلايد بتحدد بالظبط الـ 3 عمليات المطلوبة من البرنامج.'
        ],
        points: [
          { term: 'Write a program to create a graph of n vertices using an adjacency list.', desc: '1. إنشاء `Graph` مكون من `n` عقد باستخدام مصفوفة من قوائم المجاورة (`Adjacency List`).' },
          { term: 'Also write the code to read and print its information', desc: '2. قراءة بيانات الجيران لكل عقدة ثم طباعة كل قائمة مجاورة بشكل منظم.' },
          { term: 'and finally to delete the graph.', desc: '3. تحرير وحذف كل العقد المحجوزة ديناميكياً في الذاكرة (`delete`) لمنع تسريب الذاكرة (`Memory Leak`).' }
        ],
        notebook: {
          title: 'Task Requirements:',
          lines: [
            { en: '1. Create graph of n vertices (adjacency list). 2. Read & print. 3. Delete/free memory.', ar: 'إنشاء ← قراءة وطباعة ← حذف وتحرير الذاكرة.' }
          ]
        }
      },
      {
        num: 32,
        title: 'الكود الكامل لإنشاء وطباعة وحذف Graph بـ C++',
        enTitle: 'Adjacency List Program Structure',
        explanation: [
          'السلايد دي في ملف الـ PDF عبارة عن صورة للكود؛ ده هيكل C++ القياسي المكافئ لإنشاء وطباعة وحذف `Adjacency List` بنفس الخطوات اللي في المسألة، مع شرح عربي مباشر جنب كل سطر.'
        ],
        code: {
          label: 'مثال قياسي لإنشاء وطباعة وحذف Adjacency List',
          lang: 'C++',
          code: 'struct Node { int vertex; Node* next; };\nvoid addEdge(Node* adj[], int u, int v) {\n  Node* node = new Node{v, adj[u]};\n  adj[u] = node;\n}\nvoid printGraph(Node* adj[], int n) {\n  for (int i = 0; i < n; i++) {\n    cout << i << ": ";\n    for (Node* t = adj[i]; t; t = t->next) cout << t->vertex << " ";\n    cout << endl;\n  }\n}\nvoid deleteGraph(Node* adj[], int n) {\n  for (int i = 0; i < n; i++) {\n    while (adj[i]) { Node* t = adj[i]; adj[i] = t->next; delete t; }\n  }\n}',
          lines: [
            { code: 'struct Node { int vertex; Node* next; };', desc: 'عقدة الجار: رقم العقدة ومؤشر للجار التالي' },
            { code: 'void addEdge(Node* adj[], int u, int v) {', desc: 'دالة إضافة حافة موجهة من u إلى v' },
            { code: 'Node* node = new Node{v, adj[u]};', desc: 'احجز عقدة جديدة واربطها بمقدمة قائمة u' },
            { code: 'adj[u] = node;', desc: 'حدّث رأس قائمة u ليشير إلى العقدة الجديدة' },
            { code: 'void printGraph(Node* adj[], int n) {', desc: 'دالة طباعة قوائم الجيران لكل عقدة' },
            { code: 'for (int i = 0; i < n; i++) {', desc: 'مر على كل عقدة من 0 إلى n-1' },
            { code: 'cout << i << ": ";', desc: 'اطبع رقم العقدة الحالية' },
            { code: 'for (Node* t = adj[i]; t; t = t->next) cout << t->vertex << " ";', desc: 'امشي بالمؤشر t واطبع كل جيران العقدة i' },
            { code: 'void deleteGraph(Node* adj[], int n) {', desc: 'دالة تحرير الذاكرة المحجوزة لمنع Memory Leak' },
            { code: 'for (int i = 0; i < n; i++) {', desc: 'مر على كل قوائم العقد من 0 إلى n-1' },
            { code: 'while (adj[i]) { Node* t = adj[i]; adj[i] = t->next; delete t; }', desc: 'احذف كل عقدة في قائمة العقدة i بالترتيب' }
          ],
          output: '0: 2 1\n1: 2\n2: '
        },
        notebook: {
          title: 'Graph Code Pattern:',
          lines: [
            { en: 'Array of head pointers Node* adj[n] initialized to nullptr.', ar: 'مصفوفة مؤشرات رؤوس القوائم تبدأ بـ nullptr.' },
            { en: 'Always free every node in every list during deletion.', ar: 'احرص على حذف كل عقدة في كل قائمة لمنع تسريب الذاكرة.' }
          ]
        }
      },
      {
        num: 33,
        title: 'مخرجات البرنامج (THE OUTPUT)',
        enTitle: 'THE OUT PUT',
        explanation: [
          'شاشة المخرجات اللي بتتأكد منها إن البرنامج قرأ عدد العقد، قرأ جيران كل عقدة بشكل سليم، وطبع قائمة المجاورة الكاملة لكل عقدة في الرسم.'
        ],
        notebook: {
          title: 'Output Verification:',
          lines: [
            { en: 'Check that each vertex prints exactly its adjacent neighbors.', ar: 'تأكد إن كل عقدة بتعرض جيرانها بالضبط.' }
          ]
        }
      },
      {
        num: 34,
        title: 'ختام المحاضرة السابعة (Thanks & Recap)',
        enTitle: 'THANKS — Lecture 7 Summary',
        explanation: [
          'ملخص عملي ومقارنة سريعة للمحاضرة السابعة بين **Adjacency Matrix** و**Adjacency List** (مهمة جداً لأسئلة المقارنة في الفاينال).'
        ],
        complexity: {
          items: [
            { op: 'Space Complexity', time: 'Matrix: O(V²)', space: 'List: O(V + E)' },
            { op: 'Check if edge (u, v) exists', time: 'Matrix: O(1)', space: 'List: O(deg(u))' },
            { op: 'Iterate all neighbors of u', time: 'Matrix: O(V)', space: 'List: O(deg(u))' },
            { op: 'Total list nodes (Undirected / Directed)', time: '—', space: '2|E| / |E|' }
          ],
          note: 'استخدم Adjacency Matrix مع الـ Dense Graphs (حواف كثيرة)، وAdjacency List مع الـ Sparse Graphs (حواف قليلة).'
        },
        notebook: {
          title: 'Lecture 7 Cheat Sheet:',
          lines: [
            { en: 'Complete graph edges = n(n-1)/2. Undirected Adj List = 2|E|, Directed = |E|.', ar: 'حواف الكامل n(n-1)/2؛ قائمة غير الموجه 2|E| والموجه |E|.' },
            { en: 'Dense -> Matrix O(V²). Sparse -> List O(V+E).', ar: 'كثيف ← مصفوفة، متفرق ← قائمة مجاورة.' }
          ]
        }
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
