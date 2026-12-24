/* Deep CS200 study overlay for Lectures 7–9 (Graphs, Searching, Sorting — TOP EXAM PRIORITIES).
 * Scope rules strictly respected:
 * - Lec 7: Core = Graph basics, Directed/Undirected, Degrees, Connectivity, Adj Matrix vs Adj List.
 *          BFS / DFS / Dijkstra clearly marked Supplementary.
 * - Lec 8: Core = Sequential, Binary, BST Search (including Slide 4 & Slide 15 bug fixes).
 *          Interpolation & Jump Search clearly marked Supplementary.
 * - Lec 9: Core = Insertion, Selection (standard vs Slide 12 variant), Bubble Sort.
 *          Merge / Quick / Radix / Heap / Shell / Tree / External Sort clearly marked Supplementary.
 */
(function () {
  'use strict';
  const R = (window.DSRichContent = window.DSRichContent || {});

  /* =========================================================================
   * LECTURE 7: Graphs (Types, Degrees, Connectivity, Adj Matrix & List) (7 groups)
   * ========================================================================= */
  R['7'] = {
    groups: [
      {
        explain: [
          'الرسم البياني (**Graph**) هو **Non-Linear Data Structure** يُعرّف كزوج `G = (V, E)` حيث `V` مجموعة الرؤوس (**Vertices / Nodes**) و `E` مجموعة الحواف (**Edges**) التي تربط بينها. بخلاف الشجرة، الـ Graph يسمح بوجود دورات (Cycles) ومسارات متعددة بين نفس الرأسين، ولا يشترط وجود Root واحد.',
          'الفرق الجوهري بين النوعين الأساسيين: في **Directed Graph (Digraph)** الحافة زوج مرتب `(u, v)` لها اتجاه من `u` إلى `v` فقط (وجود `A → B` لا يعني وجود `B → A`)؛ أما في **Undirected Graph** فالحافة غير مرتبة `{u, v}` والعلاقة متبادلة في الاتجاهين.'
        ],
        points: [
          { term: 'G = (V, E)', desc: 'V = مجموعة الرؤوس (غير فارغة عادةً) | E = مجموعة الحواف الرابطة بين أزواج من V.' },
          { term: 'Directed vs Undirected', desc: 'Directed: أسهم باتجاه محدد (u → v) | Undirected: خطوط بلا اتجاه (متماثلة).' },
          { term: 'Tree is a Special Graph', desc: 'كل شجرة هي Graph متصل بلا دورات، لكن ليس كل Graph شجرة.' }
        ],
        easyGuide: {
          title: 'تخيّل الـ Graph زي خريطة شوارع',
          analogy: 'الميادين هي الرؤوس (`V`)، والشوارع هي الحواف (`E`). الشارع اتجاه واحد = **Directed Edge**، والشارع رايح جاي = **Undirected Edge**.',
          steps: [
            'هل الحواف عليها أسهم؟ → Directed Graph (Digraph).',
            'مفيش أسهم؟ → Undirected Graph.',
            'في Directed: وجود سهم A → B لا يضمن أبداً إمكانية الرجوع من B إلى A.'
          ],
          shortcut: 'Graph = (V, E) | Directed: (u,v) ≠ (v,u) | Undirected: {u,v} == {v,u}.'
        },
        notebook: [
          { en: 'Graph G=(V,E) generalizes trees by allowing cycles and multiple paths.', ar: 'الرسم البياني يعمم الشجرة ويسمح بالدورات وتعدد المسارات.' },
          { en: 'In a digraph, edge A→B does not imply B→A.', ar: 'في الرسم الموجه وجود حافة A→B لا يضمن وجود B→A.' }
        ],
        depth: {
          title: 'عمق الامتحان: أقصى عدد حواف في Simple Graph (بلا Self-Loops أو حواف مكررة)',
          paragraphs: [
            'سؤال عددي مضمون في امتحانات الـ Graphs: إذا كان لدينا `V` رأس بدون Self-Loops أو Parallel Edges:',
            'في **Undirected Simple Graph** أقصى عدد حواف = `V(V - 1) / 2`. وفي **Directed Simple Graph** أقصى عدد حواف = `V(V - 1)` (الضعف لأن u→v تختلف عن v→u).'
          ],
          formula: 'Max Edges (Simple): Undirected = V(V-1)/2  |  Directed = V(V-1)'
        },
        enPoints: ['A graph G=(V,E) models arbitrary many-to-many relationships, allowing cycles.', 'Directed edges are ordered pairs (u,v); undirected edges are symmetric unordered pairs {u,v}.']
      },
      {
        explain: [
          'مصطلحات أساسية لازم تتقنها للامتحان: **Degree** (في Undirected: عدد الحواف المتصلة بالرأس)، **Path** (تسلسل رؤوس متصلة بحواف)، **Cycle** (مسار مغلق يبدأ وينتهي بنفس الرأس)، **Connected** (يوجد مسار بين كل زوج رؤوس)، و **Complete Graph** (كل زوج رؤوس بينه حافة مباشرة!).',
          'أنواع إضافية: **Weighted Graph** (كل حافة لها وزن/تكلفة مثل المسافة)، **Self-Loop** (حافة من الرأس لنفسه)، و **Multigraph** (أكثر من حافة متوازية بين نفس الرأسين). **مجموع الدرجات** في أي Undirected Graph يساوي دائماً **`2|E|`** (Handshaking Lemma).'
        ],
        points: [
          { term: 'Connected vs Complete', desc: 'Connected: يكفي وجود مسار (ولو غير مباشر) | Complete: حافة مباشرة بين كل زوج (عدد الحواف V(V-1)/2).' },
          { term: 'Handshaking Lemma', desc: 'في أي Undirected Graph: مجموع درجات جميع الرؤوس = 2 × عدد الحواف (دائماً عدد زوجي!).' },
          { term: 'Weighted & Multigraph', desc: 'Weighted تخزّن وزناً على الحافة؛ Multigraph تسمح بحواف متعددة بين نفس الزوج.' }
        ],
        easyGuide: {
          title: 'الفرق الذهبي بين Connected و Complete',
          analogy: 'لو القاهرة متصلة بالزقازيق والزقازيق متصلة بالإسكندرية (`A—B—C`): الشبكة **Connected** (تقدر تروح من A لـ C عبر B)، لكنها **ليست Complete** لأنه مفيش طريق مباشر بين A و C!',
          steps: [
            'كل Complete Graph هو Connected بالضرورة، والعكس غير صحيح.',
            'عدد حواف Complete Undirected Graph من 5 رؤوس = 5×4/2 = 10 حواف.',
            'مجموع الدرجات في Undirected = 2|E| دائماً.'
          ],
          shortcut: 'Complete ⇒ Connected (not vice versa) | Σ deg(v) = 2|E|.'
        },
        notebook: [
          { en: 'Connected requires a path between every pair; complete requires a direct edge.', ar: 'المتصل يكفي فيه مسار، والكامل يشترط حافة مباشرة بين كل زوج.' },
          { en: 'Handshaking theorem: sum of all degrees in an undirected graph equals 2|E|.', ar: 'مجموع درجات الرؤوس في رسم غير موجه يساوي دائماً ضعف عدد الحواف 2|E|.' }
        ],
        depth: {
          title: 'عمق الامتحان: فحص السلسلة A—B—C',
          paragraphs: [
            'في A—B—C (3 رؤوس، حافتان): deg(A)=1, deg(B)=2, deg(C)=1 → المجموع = 4 = 2×2. الرسم Connected، Acyclic (بلا دورات)، وليس Complete (تنقصه الحافة A—C).'
          ],
          formula: 'Σ deg(v) = 2|E|  |  Complete K_n has n(n-1)/2 edges'
        },
        enPoints: ['Complete graphs contain direct edges between every pair; connected graphs only require paths.', 'Sum of vertex degrees in an undirected graph always equals 2|E|.']
      },
      {
        explain: [
          'في **Directed Graph (Digraph)**، درجة كل رأس تنقسم لاثنين: **In-degree** (عدد الأسهم **الداخلة** إلى الرأس) و **Out-degree** (عدد الأسهم **الخارجة** منه).',
          'تسميات مهمة في الامتحان: الرأس الذي `in-degree == 0` و `out-degree > 0` يُسمى **Source (مصدر)**، والرأس الذي `out-degree == 0` و `in-degree > 0` يُسمى **Sink (مصب)**، والرأس الذي كلاهما 0 يُسمى **Isolated**. وفي أي Digraph: **`Σ in-degree = Σ out-degree = |E|`**.'
        ],
        points: [
          { term: 'In-degree & Out-degree', desc: 'In-degree = الأسهم الداخلة (مجموع العمود في المصفوفة) | Out-degree = الأسهم الخارجة (مجموع الصف).' },
          { term: 'Source vs Sink', desc: 'Source: دخول 0 وخروج > 0 | Sink: دخول > 0 وخروج 0.' },
          { term: 'Digraph Degree Sum', desc: 'مجموع كل in-degrees = مجموع كل out-degrees = عدد الحواف |E| بالضبط.' }
        ],
        easyGuide: {
          title: 'قانون الصف والعمود لدرجات الـ Digraph',
          analogy: 'في مصفوفة التجاور (Adjacency Matrix): اجمع **الصف** يطلعلك **Out-degree** (اللي خارج من الرأس)، واجمع **العمود** يطلعلك **In-degree** (اللي داخل للرأس)!',
          steps: [
            'مثال: A→B, A→C, B→C.',
            'A: داخل 0، خارج 2 → Source.',
            'C: داخل 2، خارج 0 → Sink | المجموع: 0+1+2 = 3 حواف.'
          ],
          shortcut: 'Row Sum = Out-degree | Col Sum = In-degree | Σin = Σout = |E|.'
        },
        notebook: [
          { en: 'In a digraph: Σ in-degree(v) = Σ out-degree(v) = |E|.', ar: 'في الرسم الموجه: مجموع الدرجات الداخلة = مجموع الخارجة = عدد الحواف.' },
          { en: 'Source has in=0 (out>0); Sink has out=0 (in>0).', ar: 'المصدر بلا أسهم داخلة، والمصب بلا أسهم خارجة.' }
        ],
        depth: {
          title: 'عمق الامتحان: استخراج الدرجات من Adjacency Matrix بسرعة',
          paragraphs: [
            'في مصفوفة `M[i][j] = 1` للحافة `i → j`: صف الرأس `i` يخبرك بكل الجيران اللي `i` رايح لهم (إذن مجموع صف `i` = `out-degree(i)`). وعمود الرأس `j` يخبرك بكل الرؤوس اللي داخلة لـ `j` (إذن مجموع عمود `j` = `in-degree(j)`).'
          ],
          formula: 'out-deg(u) = Σ_v M[u][v]   |   in-deg(v) = Σ_u M[u][v]'
        },
        enPoints: ['Directed vertices separate in-degree (incoming edges) and out-degree (outgoing edges).', 'Sum of all in-degrees equals sum of all out-degrees equals |E|.']
      },
      {
        explain: [
          'الاتصال في **Directed Graph** له 3 مستويات متدرجة القوة لازم تحفظ الفرق بينها زي اسمك: **Strongly Connected** (بين كل زوج `(u, v)` يوجد مسار موجه من `u` إلى `v` **و** مسار موجه من `v` إلى `u` في الاتجاهين).',
          '**Unilaterally Connected** (بين كل زوج يوجد مسار موجه في **اتجاه واحد على الأقل**: إما `u→...→v` أو `v→...→u`). أما **Weakly Connected** فمعناه لو شلنا الأسهم (حوّلناه لـ Undirected) يطلع متصل، حتى لو فيه زوج مفيش بينهم أي مسار موجه.'
        ],
        points: [
          { term: 'Strongly Connected', desc: 'مسار موجه في الاتجاهين بين كل زوج رؤوس (مثل دورة A→B→C→A).' },
          { term: 'Unilaterally Connected', desc: 'مسار موجه في اتجاه واحد على الأقل بين كل زوج (مثل سلسلة A→B→C).' },
          { term: 'Weakly Connected', desc: 'متصل فقط عند تجاهل اتجاهات الأسهم (مثل A→B←C: لا يوجد مسار موجه بين A و C).' }
        ],
        easyGuide: {
          title: 'هرم الاتصال في الـ Digraph (3 أمثلة تحفظهم)',
          analogy: 'Strong أقوى حاجة (كل Strong هو Unilateral و Weak تلقائياً)، ثم Unilateral، ثم Weak.',
          steps: [
            'دورة A→B→C→A: كل واحد يوصل للتاني رايح جاي → Strongly Connected.',
            'سلسلة A→B→C: A توصل لـ B و C، و B توصل لـ C، بس مفيش رجوع → Unilaterally Connected (و Weak).',
            'حرف V مقلوب A→B←C: لا A تقدر توصل لـ C ولا C تقدر توصل لـ A → Weakly Connected فقط!'
          ],
          shortcut: 'Strong (Both ways) ⊂ Unilateral (At least 1 way) ⊂ Weak (Ignore arrows).'
        },
        notebook: [
          { en: 'Strong ⇒ Unilateral ⇒ Weak (strict hierarchy of digraph connectivity).', ar: 'التدرج الصارم: القوي أقوى من الأحادي والأحادي أقوى من الضعيف.' },
          { en: 'A→B←C is weakly connected only (no directed path between A and C).', ar: 'A→B←C متصل ضعيفاً فقط لعدم وجود أي مسار موجه بين A و C.' }
        ],
        depth: {
          title: 'عمق الامتحان: كيف تختبر نوع الاتصال في 15 ثانية؟',
          paragraphs: [
            '1) لو فيه Source أو Sink (أو أي رأس مفيش طريق يرجع له) → استبعد Strongly فوراً! 2) لو لقيت زوج رؤوس لا الأول يوصل للتاني ولا التاني يوصل للأول (زي A و C في A→B←C) → استبعد Unilateral فوراً! 3) شيل الأسهم، لو طلع كتلة واحدة → Weakly Connected.'
          ],
          formula: 'Cycle (A→B→C→A): Strong | Chain (A→B→C): Unilateral | Fan-in (A→B←C): Weak'
        },
        midQuiz: {
          q: 'في الرسم الموجه بالحواف A → B و C → B فقط، كيف يُصنَّف اتصاله؟',
          options: ['Strongly Connected', 'Unilaterally Connected فقط', 'Weakly Connected فقط', 'Disconnected (غير متصل)'],
          answer: 2,
          why: 'لا يوجد مسار موجه من A إلى C ولا من C إلى A (فليس Strong ولا Unilateral)، لكن بتجاهل الأسهم يصبح A—B—C متصلاً، لذا هو Weakly Connected فقط.'
        },
        enPoints: ['Strongly connected requires bidirectional directed paths between all pairs; unilaterally requires at least one direction.', 'Weakly connected means the underlying undirected graph is connected.']
      },
      {
        explain: [
          '**Adjacency Matrix** هي مصفوفة مربعة بحجم **`V × V`** حيث `M[i][j] = 1` إذا وجدت حافة `i → j` و `0` بخلاف ذلك (أو قيمة الوزن `w` في Weighted Graph مع `0` أو `∞` لعدم وجود حافة).',
          'في **Simple Undirected Graph** تكون المصفوفة **متماثلة (Symmetric: `M[i][j] == M[j][i]`)** والقطر الرئيسي كله أصفار (لعدم وجود Self-Loops). ميزتها الكبرى فحص وجود حافة `(u, v)` في **O(1)**، وعيبها استهلاك ذاكرة **O(V²)** دائماً حتى لو الحواف قليلة جداً.'
        ],
        points: [
          { term: 'Space = O(V²)', desc: 'مناسبة للرسوم الكثيفة (Dense Graphs)؛ مُهدِرة للذاكرة في الرسوم قليلة الحواف (Sparse).' },
          { term: 'Edge Lookup = O(1)', desc: 'السؤال «هل توجد حافة u→v؟» يُجاب مباشرة بقراءة M[u][v] في O(1).' },
          { term: 'Undirected Symmetry', desc: 'في Undirected Graph: M[i][j] == M[j][i]، وعدد الوحايد في المصفوفة = 2|E|.' }
        ],
        easyGuide: {
          title: 'إمتى تستخدم Adjacency Matrix؟',
          analogy: 'زي جدول المسافات بين كل مدينتين: تبص في تقاطع الصف والعمود تعرف فوراً فيه طريق ولا لأ (`O(1)`), بس لو عندك 10,000 مدينة وطرق قليلة الجدول هيبقى أغلبه أصفار!',
          steps: [
            'رسم كثيف (Dense: حواف كتيرة) أو محتاج فحص حافة في O(1) → Matrix.',
            'رسم غير موجه: المصفوفة Symmetric حول القطر الرئيسي.',
            'مجموع صف u = out-degree(u)، ومجموع عمود v = in-degree(v).'
          ],
          shortcut: 'Adj Matrix: Space O(V²) | Check edge O(1) | Find all neighbors O(V).'
        },
        notebook: [
          { en: 'Adjacency Matrix uses O(V²) space and answers edge queries M[u][v] in O(1).', ar: 'مصفوفة التجاور تستهلك O(V²) وتفحص وجود الحافة في O(1).' },
          { en: 'Undirected simple graph produces a symmetric matrix with zeros on diagonal.', ar: 'الرسم غير الموجه البسيط يعطي مصفوفة متماثلة وأصفاراً على القطر.' }
        ],
        depth: {
          title: 'عمق الامتحان: إيجاد كل جيران رأس في Adjacency Matrix',
          paragraphs: [
            'رغم إن فحص حافة واحدة `M[u][v]` هو O(1)، لكن استخراج **جميع جيران** رأس `u` يتطلب مسح صف كامل طوله `V` أي **O(V)** حتى لو للرأس جار واحد فقط!'
          ],
          formula: 'Matrix: Space O(V²) | Check (u,v): O(1) | List neighbors(u): O(V)'
        },
        enPoints: ['Adjacency matrix offers O(1) edge lookup at O(V²) space cost.', 'For simple undirected graphs, the matrix is symmetric with a zero diagonal.']
      },
      {
        explain: [
          '**Adjacency List** تخزّن لكل رأس قائمة (Linked List أو `std::vector`) تحتوي فقط على جيرانه المباشرين (الحواف الخارجة منه في Digraph).',
          'ميزتها الكبرى توفير الذاكرة للرسوم قليلة الحواف (**Sparse Graphs**) بمساحة **`O(V + E)`** وسرعة المرور على جيران الرأس في `O(deg(u))`. وعيبها إن فحص وجود حافة معينة `(u, v)` يستغرق `O(deg(u))` بدل `O(1)`.'
        ],
        points: [
          { term: 'Space = O(V + E)', desc: 'مثالية للرسوم المتفرقة (Sparse Graphs) — لا تخزن أصفاراً للحواف غير الموجودة.' },
          { term: 'Total List Entries', desc: 'في Undirected Graph عدد العقد في كل القوائم = 2|E| | في Directed Graph = |E|.' },
          { term: 'Neighbors vs Lookup', desc: 'المرور على جيران u بـ O(deg(u))؛ وفحص وجود (u, v) بـ O(deg(u)).' }
        ],
        easyGuide: {
          title: 'Matrix vs List في سطر واحد',
          analogy: 'الـ Matrix زي جدول حضور لكل طلاب الجامعة حتى الغايبين (`V×V`)، أما الـ List فزي قائمة بأسماء الحاضرين بس (`V + E`).',
          steps: [
            'رسم Sparse (حواف قليلة بالنسبة لـ V²) → Adjacency List (O(V+E)).',
            'رسم Dense (حواف قريبة من V²) → Adjacency Matrix (O(V²)).',
            'تذكّر: في Undirected كل حافة u—v تُضاف مرتين (v في قائمة u، و u في قائمة v).'
          ],
          shortcut: 'Adj List: Space O(V+E) | Undirected entries = 2|E| | Directed entries = |E|.'
        },
        notebook: [
          { en: 'Adjacency List uses O(V + E) space: ideal for sparse graphs.', ar: 'قائمة التجاور تستهلك O(V + E) وهي المثالية للرسوم المتفرقة.' },
          { en: 'Undirected lists store 2|E| entries; directed lists store |E| entries.', ar: 'تخزن القوائم 2|E| عنصراً في غير الموجه و |E| في الموجه.' }
        ],
        depth: {
          title: 'عمق الامتحان: إثراء (Supplementary) — لمحة BFS و DFS و Dijkstra',
          paragraphs: [
            '**ملاحظة نطاق (إثراء / Supplementary)**: خوارزميات **BFS** (تستخدم **Queue** وتمشي مستوى بمستوى لإيجاد أقصر مسار في Unweighted Graph في `O(V+E)`) و **DFS** (تستخدم **Stack/Recursion** وتمشي في العمق في `O(V+E)`) و **Dijkstra** (أقصر مسار بأوزان غير سالبة بـ Priority Queue) غير مذكورة كبنود مستقلة في قائمة الفاينل الرسمية لكنها مفيدة كإثراء وتطبيق مباشر على Adjacency List.'
          ],
          formula: '[Supplementary] BFS (Queue) & DFS (Stack/Rec) = O(V + E) with Adj List'
        },
        enPoints: ['Adjacency lists consume O(V + E) space and iterate neighbors in O(deg(u)).', '[Supplementary] BFS (Queue) and DFS (Stack/Recursion) both run in O(V + E) on adjacency lists.']
      },
      {
        explain: [
          'برمجة الرسم البياني في C++ باستخدام Adjacency List (سلايد 30–34): ننشئ مصفوفة من `n` قوائم (إما `vector<vector<int>> adj(n)` أو مصفوفة مؤشرات `Node* adj[n]`)، ثم دالة `addEdge(u, v)` التي تضيف `v` في قائمة `u` فقط (لو Directed)، وتضيف `u` في قائمة `v` أيضاً (لو Undirected).',
          'في حالة التنفيذ اليدوي بـ Linked Lists، يجب تحرير كل العقد في جميع القوائم ثم المصفوفة عند حذف الرسم لمنع Memory Leaks.'
        ],
        points: [
          { term: 'addEdge Directed vs Undirected', desc: 'Directed: adj[u].push_back(v) فقط | Undirected: adj[u].push_back(v) و adj[v].push_back(u).' },
          { term: 'Isolated Vertex', desc: 'رأس بلا حواف يظل موجوداً بقائمة فارغة (درجته 0) ولا يُحذف.' },
          { term: 'Edge Count Check', desc: 'لرسم غير موجه فيه m حافة (بدون loops)، إجمالي العناصر في كل القوائم = 2m.' }
        ],
        easyGuide: {
          title: 'أهم اختبارين لكود Graph في C++',
          analogy: 'زي ما بنختبر Linked List بالفاضي، اختبر كود الـ Graph برأس معزول وبإضافة حافة موجهة vs غير موجهة.',
          steps: [
            'هل الرسم موجه؟ أضف v في قائمة u بس.',
            'غير موجه؟ أضف في الاتجاهين u→v و v→u.',
            'عند الطباعة: اطبع كل رأس حتى لو قائمته فاضية (رأس معزول).'
          ],
          shortcut: 'Undirected addEdge = 2 pushes (Total 2m) | Directed addEdge = 1 push (Total m).'
        },
        notebook: [
          { en: 'Undirected addEdge inserts at both endpoints; directed inserts at source only.', ar: 'إضافة حافة غير موجهة تُدرج عند الطرفين، والموجهة عند البداية فقط.' },
          { en: 'Freeing manual linked adjacency lists deletes every node in every row.', ar: 'تحرير القوائم اليدوية يحذف كل عقدة في كل صف قبل حذف مصفوفة الرؤوس.' }
        ],
        depth: {
          title: 'عمق الامتحان: حساب عدد العناصر في قائمة التجاور',
          paragraphs: [
            'لو عندك Undirected Simple Graph فيه 6 رؤوس و 8 حواف، فإجمالي عناصر القوائم = `2 × 8 = 16` عنصراً. ولو كان Directed فيه 8 حواف فالإجمالي = `8` عناصر فقط.'
          ],
          formula: 'Total Adj-List Nodes: Undirected = 2|E|  |  Directed = |E|'
        },
        enPoints: ['Directed addEdge updates adj[u] only; undirected updates both adj[u] and adj[v].', 'Isolated vertices remain valid entries with empty neighbor lists.']
      }
    ],
    summary: {
      leadPoints: [
        'الـ Graph G=(V,E) هيكل غير خطي يسمح بالدورات؛ أقصى عدد حواف لـ Simple Graph هو V(V-1)/2 (غير موجه) و V(V-1) (موجه).',
        'في Undirected: Σ deg(v) = 2|E|؛ وفي Directed: Σ in-deg = Σ out-deg = |E| (Row Sum = Out-degree، Col Sum = In-degree).',
        'تدرّج الاتصال في Digraph: Strongly (الاتجاهان) ⊂ Unilaterally (اتجاه واحد على الأقل) ⊂ Weakly (عند تجاهل الأسهم).',
        'Adjacency Matrix تستهلك O(V²) وفحص الحافة O(1) (للـ Dense)؛ Adjacency List تستهلك O(V+E) وفحص الحافة O(deg) (للـ Sparse). [إثراء: BFS/DFS/Dijkstra خارج البنود الأساسية للفاينل].'
      ],
      comparisons: [
        {
          title: 'مقارنة شاملة: Adjacency Matrix vs Adjacency List',
          headers: ['وجه المقارنة', 'Adjacency Matrix', 'Adjacency List'],
          rows: [
            ['استهلاك الذاكرة', 'O(V²) دائماً', 'O(V + E)'],
            ['الأنسب لـ', 'Dense Graphs (حواف كثيرة)', 'Sparse Graphs (حواف قليلة)'],
            ['فحص وجود حافة (u, v)', 'O(1) مباشر (M[u][v])', 'O(deg(u)) بحث في قائمة u'],
            ['عرض كل جيران الرأس u', 'O(V) (مسح صف كامل)', 'O(deg(u)) (المرور على قائمته)'],
            ['إضافة حافة جديدة', 'O(1)', 'O(1) (إضافة في بداية/نهاية القائمة)'],
            ['حجم التمثيل لـ Undirected', 'مصفوفة متماثلة V×V (2|E| وحايد)', 'مصفوفة V + إجمالي 2|E| عقدة']
          ]
        }
      ],
      formulas: [
        {
          title: 'قوانين الـ Graph الأساسية للحساب السريع في الامتحان',
          lines: [
            'Undirected Simple Max Edges = V * (V - 1) / 2   |   Σ deg(v) = 2|E|',
            'Directed Simple Max Edges   = V * (V - 1)       |   Σ in-deg(v) = Σ out-deg(v) = |E|',
            'Matrix Row Sum(u) = out-deg(u)                  |   Matrix Col Sum(v) = in-deg(v)'
          ],
          steps: [
            'تأكد أولاً: هل الرسم Directed أم Undirected؟',
            'تأكد: هل مسموح بـ Self-Loops أم Simple Graph؟'
          ]
        },
        {
          title: 'بناء Adjacency List في C++ (Directed vs Undirected)',
          lines: [
            'vector<vector<int>> adj(V);',
            'void addDirected(int u, int v)   { adj[u].push_back(v); }',
            'void addUndirected(int u, int v) { adj[u].push_back(v); adj[v].push_back(u); }'
          ],
          steps: [
            'الموجه يضيف عند u فقط (إجمالي |E| عنصر).',
            'غير الموجه يضيف عند الطرفين (إجمالي 2|E| عنصر).'
          ]
        }
      ],
      traps: [
        { title: 'فخ 1: الخلط بين Connected و Complete', badge: 'فخ تعريفي', points: ['A—B—C متصل (Connected) لكنه ليس كاملاً (Complete) لغياب A—C.', 'كل Complete هو Connected وليس العكس.'] },
        { title: 'فخ 2: عكس الصف والعمود في In-degree و Out-degree', badge: 'فخ مصفوفة', points: ['مجموع الصف u = Out-degree(u) (الخارج من u).', 'مجموع العمود v = In-degree(v) (الداخل إلى v).'] },
        { title: 'فخ 3: اعتبار A→B←C متصلاً أحادياً (Unilateral)', badge: 'فخ اتصال', points: ['لا يوجد مسار موجه بين A و C في أي اتجاه!', 'إذن هو Weakly Connected فقط.'] },
        { title: 'فخ 4: عدّ عناصر Adjacency List في Undirected بـ |E| بدل 2|E|', badge: 'فخ حسابي', points: ['في الرسم غير الموجه، كل حافة تظهر في قائمتي طرفيها، فالإجمالي 2|E|.', 'في الموجه الإجمالي |E| فقط.'] },
        { title: 'فخ 5: نطاق BFS / DFS / Dijkstra', badge: 'ملاحظة نطاق', points: ['تركيز الفاينل الرسمي في Lec 7 على الأنواع والدرجات والاتصال و Matrix vs List.', 'BFS (Queue) و DFS (Stack/Recursion) و Dijkstra محتوى إثرائي (Supplementary).'] }
      ]
    },
    quiz: [
      { q: 'ما أقصى عدد حواف في Simple Undirected Graph يحتوي على 6 رؤوس (بلا Self-Loops أو حواف مكررة)؟', options: ['12', '15', '30', '36'], answer: 1, whyPoints: ['بالقانون V(V-1)/2 = 6 × 5 / 2 = 15 حافة.'] },
      { q: 'ما أقصى عدد حواف في Simple Directed Graph يحتوي على 5 رؤوس؟', options: ['10', '20', '25', '15'], answer: 1, whyPoints: ['في الرسم الموجه (u,v) تختلف عن (v,u)، لذا أقصى عدد = V(V-1) = 5 × 4 = 20 حافة.'] },
      { q: 'في Undirected Graph فيه 9 حواف، ما مجموع درجات جميع الرؤوس (Σ deg(v))؟', options: ['9', '18', '81', '10'], answer: 1, whyPoints: ['بحسب Handshaking Lemma، كل حافة تضيف 1 لدرجة كل من طرفيها، إذن المجموع = 2|E| = 18.'] },
      { q: 'في Directed Graph بالحواف: A→B, A→C, B→C, B→D. أي رأس يُعد Source وأيها يُعد Sink؟', options: ['A Source و D فقط Sink', 'A Source و C, D كلاهما Sink', 'B Source و A Sink', 'لا يوجد Source أو Sink'], answer: 1, whyPoints: ['A له in=0, out=2 (Source). كل من C (in=2, out=0) و D (in=1, out=0) لهما out=0 و in>0 فكلاهما Sink.'] },
      { q: 'في Adjacency Matrix لرسم موجّه، كيف نحسب Out-degree للرأس u و In-degree للرأس v؟', options: ['Out-degree = مجموع العمود u، و In-degree = مجموع الصف v', 'Out-degree = مجموع الصف u، و In-degree = مجموع العمود v', 'كلاهما مجموع القطر الرئيسي', 'لا يمكن حسابهما من المصفوفة'], answer: 1, whyPoints: ['الخانة M[u][v] تعني حافة خارجة من u وداخلة لـ v؛ إذن الصف يعطي الخروج (out) والعمود يعطي الدخول (in).'] },
      { q: 'كيف يُصنَّف اتصال الرسم الموجه A → B → C؟', options: ['Strongly Connected', 'Unilaterally Connected (وليس Strongly)', 'Weakly Connected فقط (وليس Unilaterally)', 'Disconnected'], answer: 1, whyPoints: ['بين كل زوج يوجد مسار في اتجاه واحد (A→B, A→C, B→C) لكن لا يوجد رجوع من C إلى A، لذا هو Unilaterally Connected (وهو أيضاً Weakly).'] },
      { q: 'كيف يُصنَّف اتصال الرسم الموجه A → B و C → B (حافتان فقط)؟', options: ['Strongly Connected', 'Unilaterally Connected', 'Weakly Connected فقط', 'Complete Graph'], answer: 2, whyPoints: ['لا يوجد مسار موجه من A إلى C ولا من C إلى A؛ لكن بتجاهل الاتجاهات يصبح متصلاً، فهو Weakly Connected فقط.'] },
      { q: 'ما التعقيد المكاني لكل من Adjacency Matrix و Adjacency List؟', options: ['O(V+E) و O(V²)', 'O(V²) و O(V+E)', 'O(V) و O(E)', 'O(E²) و O(V)'], answer: 1, whyPoints: ['المصفوفة تحجز V×V دائماً أي O(V²)، بينما قائمة التجاور تحجز الرؤوس والحواف الموجودة فقط O(V+E).'] },
      { q: 'في رسم كثيف جداً (Dense Graph) نحتاج فيه فحص وجود الحافة (u, v) في O(1)، أي تمثيل نختار؟', options: ['Adjacency List', 'Adjacency Matrix', 'Singly Linked List واحدة', 'Stack'], answer: 1, whyPoints: ['Adjacency Matrix تعطي Edge Lookup في O(1) عبر M[u][v]، وتكون كفؤة مكانياً في الرسوم الكثيفة.'] },
      { q: 'في Adjacency List لرسم غير موجه بسيط فيه 5 رؤوس و 7 حواف، ما إجمالي عدد العقد داخل جميع قوائم الجيران؟', options: ['7', '12', '14', '25'], answer: 2, whyPoints: ['كل حافة غير موجهة تُخزن عند طرفيها الاثنين، فإجمالي عناصر القوائم = 2|E| = 14.'] },
      { q: 'لرسم موجه برأسين A و B وحافة واحدة A → B فقط، ما مصفوفة التجاور (ترتيب A ثم B)؟', options: ['[[0,1],[1,0]]', '[[0,1],[0,0]]', '[[1,0],[0,1]]', '[[0,0],[1,0]]'], answer: 1, whyPoints: ['الصف A العمود B يساوي 1 (للحافة A→B)، وبقية الخانات أصفار لأن B→A غير موجودة.'] },
      { q: '[إثراء / Supplementary] أي هيكل بيانات يُستخدم أساساً في BFS وأيها في DFS عند التنفيذ التكراري؟', options: ['BFS يستخدم Stack و DFS يستخدم Queue', 'BFS يستخدم Queue و DFS يستخدم Stack (أو Recursion)', 'كلاهما يستخدم Priority Queue فقط', 'كلاهما يستخدم Array فقط'], answer: 1, whyPoints: ['BFS يستكشف مستوى بمستوى (FIFO → Queue)، بينما DFS يتعمق فرعاً بفرع (LIFO → Stack/Recursion). (محتوى إثرائي خارج بنود الفاينل الأساسية).'] }
    ]
  };

  /* =========================================================================
   * LECTURE 8: Searching (Sequential, Binary, BST + Supplementary Interpolation/Jump) (5 groups)
   * ========================================================================= */
  R['8'] = {
    groups: [
      {
        explain: [
          'البحث التسلسلي (**Sequential / Linear Search**) يمشي على العناصر واحداً تلو الآخر من index `0` حتى يجد الهدف أو ينتهي من المصفوفة. ميزته إنه **لا يشترط أن تكون البيانات مرتّبة** ويشتغل على Array و Linked List.',
          'التعقيد: أفضل حالة **O(1)** (أول عنصر = مقارنة واحدة)، أسوأ حالة **O(n)** (آخر عنصر أو غير موجود = `n` مقارنات)، ومتوسط البحث الناجح **`(n + 1) / 2`** مقارنة. **تصحيح حاسم لسلايد 4**: كتابة `else return false;` داخل الـ `for` loop خطأ منطقي قاتل (يقف عند أول عنصر غير مطابق!) — يجب أن يكون `return false;` **خارج اللوب** بعد انتهاء فحص كل العناصر.'
        ],
        points: [
          { term: 'No Sorting Required', desc: 'يعمل على أي مصفوفة أو Linked List سواء كانت مرتّبة أو غير مرتّبة.' },
          { term: 'Exact Comparisons', desc: 'Best: 1 (O(1)) | Average (found): (n+1)/2 (O(n)) | Worst/Not found: n (O(n)).' },
          { term: 'Slide 4 Bug Fix!', desc: 'ممنوع وضع else return false; داخل الحلقة؛ اكتب return false; بعد انتهاء الحلقة كاملة.' }
        ],
        easyGuide: {
          title: 'أكبر فخ كود في Lecture 8 (سلايد 4)',
          analogy: 'لو بتدور على مفتاحك في 5 أدراج، ما ينفعش تفتح أول درج وتلاقيه فاضي فتقول «المفتاح مش موجود في البيت» وتقفل! لازم تفتح كل الأدراج الأول.',
          steps: [
            'لف من i = 0 لـ n - 1.',
            'لو a[i] == key → return i (أو true) فوراً.',
            'بعد ما اللوب يخلص تماماً بدون نجاح → return -1 (أو false).'
          ],
          shortcut: 'Sequential: Unsorted OK | Best 1, Avg (n+1)/2, Worst n | return false AFTER loop!'
        },
        notebook: [
          { en: 'Linear search requires no sorting: Best O(1), Avg (n+1)/2, Worst O(n).', ar: 'البحث التسلسلي لا يشترط الترتيب: أفضل 1، متوسط (n+1)/2، أسوأ n.' },
          { en: 'Correction (p.4): return false MUST be outside the loop, never in an else branch.', ar: 'تصحيح ص4: return false تكون بعد الحلقة لا داخل else.' }
        ],
        depth: {
          title: 'عمق الامتحان: مقارنة الكود الخاطئ والكود الصحيح لسلايد 4',
          paragraphs: [
            'خاطئ (ص4): `for(int i=0;i<n;i++){ if(a[i]==key) return true; else return false; }` — لو `[2, 9]` والهدف `9` هيرجع `false` من أول عنصر `2`!',
            'صحيح: `for(int i=0;i<n;i++) if(a[i]==key) return true; return false;` — يفحص `2` ثم `9` ويرجع `true`.'
          ],
          formula: 'Linear Search Comparisons: Best = 1 | Avg = (n+1)/2 | Worst = n'
        },
        enPoints: ['Sequential search works on unsorted arrays and linked lists in O(n) worst-case time.', 'Slide 4 bug fix: placing return false in an else branch aborts after checking index 0 only.']
      },
      {
        explain: [
          'البحث الثنائي (**Binary Search**) يشترط شرطين أساسيين: (1) **البيانات مرتّبة (Sorted)**، و (2) **Random Access في O(1)** (مثل Array/Vector وليس Linked List).',
          'نبدأ بـ `left = 0` و `right = n - 1`، وفي كل دورة نحسب `mid = left + (right - left) / 2` (النسخة الآمنة من Integer Overflow مقارنةً بـ `(left + right) / 2`). إذا `a[mid] == key` وجدناه؛ إذا `key < a[mid]` نضبط `right = mid - 1`؛ وإذا `key > a[mid]` نضبط **`left = mid + 1`** (استبعاد `mid` نفسه ضروري لتفادي Infinite Loop!).'
        ],
        points: [
          { term: 'Precondition = Sorted Array', desc: 'لو المصفوفة غير مرتّبة، Binary Search يعطي نتائج خاطئة تماماً!' },
          { term: 'Exclude mid (±1)', desc: 'نكتب left = mid + 1 أو right = mid - 1؛ كتابة left = mid قد تسبب Infinite Loop.' },
          { term: 'Overflow-Safe mid', desc: 'mid = left + (right - left) / 2 يعطي نفس القيمة بدون Overflow للأرقام الضخمة.' }
        ],
        easyGuide: {
          title: 'Binary Search زي البحث في القاموس',
          analogy: 'بتفتح القاموس من النص (`mid`): لو الكلمة أصغر بترمي النص اليمين كله (`right = mid - 1`)، ولو أكبر بترمي النص الشمال كله (`left = mid + 1`).',
          steps: [
            'تأكد إن المصفوفة مرتّبة تصاعدياً.',
            'شرط اللوب: `while (left <= right)` (انتبه لـ `<=` مش `<`!).',
            'كل خطوة تقسم نطاق البحث لنصّه → التعقيد O(log₂ n).'
          ],
          shortcut: 'Binary: Sorted + O(1) access | while(lo <= hi) | lo=mid+1 / hi=mid-1 | O(log n).'
        },
        notebook: [
          { en: 'Binary search requires sorted random-access data and runs in O(log n).', ar: 'البحث الثنائي يشترط مصفوفة مرتبة ويعمل في O(log n).' },
          { en: 'Always use while(left <= right) and exclude mid (mid+1 / mid-1).', ar: 'استخدم left <= right واستبعد mid دائماً لمنع الحلقة اللانهائية.' }
        ],
        depth: {
          title: 'عمق الامتحان: لماذا `while (left <= right)` وليس `left < right`؟',
          paragraphs: [
            'لأنه لما يتبقى عنصر واحد بس في النطاق، بيكون `left == right == mid`! لو استخدمت `<` هتخرج من اللوب وتفوّت فحص آخر عنصر وتقول «مش موجود» مع إنه موجود!'
          ],
          formula: 'mid = lo + (hi - lo) / 2  |  Worst Comparisons = floor(log₂ n) + 1 = O(log n)'
        },
        midQuiz: {
          q: 'في المصفوفة المرتبة [2, 4, 7, 9, 11, 15, 20] نبحث بـ Binary Search عن 15. ما قيم mid (الفهارس) التي تُفحص بالترتيب؟',
          options: ['3 ثم 5', '3 ثم 4 ثم 5', '2 ثم 5', '3 ثم 6 ثم 5'],
          answer: 0,
          why: 'أولاً lo=0, hi=6 → mid=3 (القيمة 9 < 15) ⇒ lo=4, hi=6 → mid=5 (القيمة 15 == الهدف)! مقارنتان فقط.'
        },
        enPoints: ['Binary search halves the search interval every step, achieving O(log n) time.', 'Loop condition must be left <= right and updates must exclude mid (mid+1 / mid-1).']
      },
      {
        explain: [
          'تتبّع Binary Search عندما يكون العنصر **غير موجود**: يستمر تشطير النطاق حتى يتقاطع الحدان ويصبح **`left > right`**، وعندها يتوقف اللوب ويرجع `-1` (أو `false`).',
          'في أسوأ حالة (العنصر غير موجود أو في آخر خطوة)، عدد المقارنات هو **`⌊log₂ n⌋ + 1`** — يعني في مصفوفة من 1024 عنصر، يحتاج Binary Search على الأكثر **11 مقارنة فقط** بينما Sequential يحتاج 1024 مقارنة!'
        ],
        points: [
          { term: 'Not-Found Condition', desc: 'يتوقف البحث عند left > right (انعدام النطاق المتبقي) ويرجع -1.' },
          { term: 'Logarithmic Power', desc: 'لـ n = 16: أقصى مقارنات = 5 | لـ n = 1000: أقصى مقارنات = 10.' },
          { term: 'Iterative vs Recursive', desc: 'Iterative Binary Search ذاكرته O(1)؛ Recursive Binary Search ذاكرته O(log n) للـ Call Stack.' }
        ],
        easyGuide: {
          title: 'تتبع جدول Binary Search خطوة بخطوة',
          analogy: 'ارسم 4 أعمدة: `lo | hi | mid | a[mid]`؛ في كل خطوة اعمل مقارنة واحدة وحدّث `lo` أو `hi` لحد ما `lo > hi`.',
          steps: [
            'مثال [1, 3, 5, 7] والهدف 4:',
            '1) lo=0, hi=3 → mid=1 (a[1]=3 < 4) ⇒ lo=2.',
            '2) lo=2, hi=3 → mid=2 (a[2]=5 > 4) ⇒ hi=1 → الآن lo=2 > hi=1 ⇒ غير موجود!'
          ],
          shortcut: 'Stop when lo > hi | Iterative Space O(1) vs Recursive Space O(log n).'
        },
        notebook: [
          { en: 'Search fails cleanly once left > right after at most floor(log2 n) + 1 probes.', ar: 'ينتهي البحث بعدم الوجود عند left > right بأقصى عدد مقارنات floor(log2 n) + 1.' },
          { en: 'Iterative binary search uses O(1) space; recursive uses O(log n) stack.', ar: 'التنفيذ التكراري يستهلك O(1) ذاكرة، والعودي O(log n).' }
        ],
        depth: {
          title: 'عمق الامتحان: مقارنة Iterative vs Recursive Binary Search',
          paragraphs: [
            'كلاهما له نفس التعقيد الزمني **O(log n)** (وأفضل حالة **O(1)** لو الهدف عند أول `mid`). الفرق الوحيد في الـ Space Complexity: التكراري **O(1)**، والعودي **O(log n)** بسبب الـ Call Stack.'
          ],
          formula: 'Binary Search: Best = O(1) | Worst = O(log n) | Space = O(1) iter / O(log n) rec'
        },
        enPoints: ['Unsuccessful binary search terminates when left > right.', 'Iterative binary search uses O(1) auxiliary space versus O(log n) for the recursive version.']
      },
      {
        explain: [
          'البحث في **BST** يستفيد من خاصية الترتيب للنزول في **فرع واحد فقط** عند كل عقدة: إذا `target == node->data` وجدناه، إذا `target < node->data` نبحث في `left` **فقط**، وإذا أكبر نبحث في `right` **فقط**.',
          '**تصحيح مهم لسلايد 15**: الكود في سلايد 15 يبحث في `left` ثم لو لم يجده يبحث في `right` — هذا **General Binary Tree Search** وزمنه دائماً **O(n)** حتى لو الشجرة BST متوازنة! لتحقيق **O(h)** الحقيقي في BST يجب اختيار فرع واحد فقط.'
        ],
        points: [
          { term: 'Slide 15 Bug Fix!', desc: 'البحث في الفرعين معاً O(n) (شجرة ثنائية عامة)؛ بحث BST الصحيح يختار فرعاً واحداً فقط O(h).' },
          { term: 'Balanced vs Skewed', desc: 'BST متوازنة: O(log n) | BST مائلة (Skewed): O(n).' },
          { term: 'Why BST over Sorted Array?', desc: 'المصفوفة المرتبة تعطي Binary Search O(log n) لكن الإدراج فيها O(n)؛ BST المتوازنة تعطي بحثاً وإدراجاً O(log n).' }
        ],
        easyGuide: {
          title: 'فخ سلايد 15: ليه ما نبحثش في اليمين والشمال سوا؟',
          analogy: 'لو بتدور على 70 ووقفت عند الجذر 50، مستحيل 70 تكون على الشمال في BST صالحة! لو دورت شمال يبقى ضيعت ميزة الـ BST كلها.',
          steps: [
            'if (!root) return false;',
            'if (key == root->data) return true;',
            'return (key < root->data) ? search(root->left, key) : search(root->right, key);'
          ],
          shortcut: 'BST Search = ONE branch only → O(h) (Balanced O(log n), Skewed O(n)).'
        },
        notebook: [
          { en: 'Correction (p.15): searching both subtrees is O(n); true BST search branches one way in O(h).', ar: 'تصحيح ص15: البحث في الفرعين O(n)؛ بحث BST الصحيح يتفرع لجهة واحدة في O(h).' },
          { en: 'BST enables dynamic O(h) insert/search without array shifting.', ar: 'تتفوق BST على المصفوفة المرتبة بإدراج ديناميكي دون إزاحة.' }
        ],
        depth: {
          title: 'عمق الامتحان: مقارنة Sorted Array Binary Search vs BST Search',
          paragraphs: [
            'في Sorted Array: البحث **مضمون O(log n)** دائماً، لكن الإدراج **O(n)** بسبب الإزاحة. في BST غير المتوازنة: البحث والإدراج **O(h)** (ممكن O(log n) لو متوازنة وممكن O(n) لو مائلة).'
          ],
          formula: 'BST Search: return key < r->data ? search(r->left, key) : search(r->right, key);'
        },
        enPoints: ['True BST search inspects only one child per level, achieving O(h) time.', 'Slide 15 explores both subtrees (general binary-tree search), degrading to O(n).']
      },
      {
        explain: [
          '**ملاحظة نطاق (محتوى إثرائي / Supplementary)**: السلايدات 20–25 تعرض خوارزميتين إضافيتين هما **Interpolation Search** و **Jump Search** (خارج القائمة الأساسية للفاينل التي حددتها الدكتورة: Sequential و Binary و BST فقط).',
          'للفهم السريع: **Interpolation Search** يقدّر موضع الهدف نسبياً حسب قيمته (مثل فتح دليل الهاتف عند حرف Z قرب الآخر) فيحقق **O(log log n)** على البيانات المرتبة **والموزعة بانتظام** (و O(n) في أسوأ حالة). أما **Jump Search** فيقفز بلوكات بحجم **`√n`** ثم يعمل بحثاً تسلسلياً داخل البلوك بزمن **`O(√n)`**.'
        ],
        points: [
          { term: '[Supplementary] Interpolation', desc: 'يشترط بيانات مرتّبة + توزيع منتظم؛ متوسط O(log log n) وأسوأ حالة O(n).' },
          { term: '[Supplementary] Jump Search', desc: 'يشترط بيانات مرتّبة؛ يقفز خطوة √n ثم بحث خطي → O(√n).' },
          { term: 'Exam Priority Rule', desc: 'الأولوية القصوى للفاينل: Sequential و Binary و BST Search.' }
        ],
        easyGuide: {
          title: 'الخلاصة السريعة للإثراء (لو جت نقطة سريعة)',
          analogy: 'Interpolation بيخمّن الصفحة حسب الحرف، و Jump بيقلّب 10 صفحات 10 صفحات وبعدين يرجع يدور سطر سطر.',
          steps: [
            'الاتنين يشترطوا مصفوفة مرتّبة زي Binary Search.',
            'Jump step الأمثل = √n → الزمن O(√n).',
            'Interpolation ممتاز لو التوزيع Uniform → O(log log n)، لكنه يقع لـ O(n) لو التوزيع غير منتظم.'
          ],
          shortcut: '[Supplementary] Jump = O(√n) | Interpolation = O(log log n) uniform, O(n) worst.'
        },
        notebook: [
          { en: '[Supplementary] Interpolation: sorted + uniform → avg O(log log n), worst O(n).', ar: '[إثراء] Interpolation: مرتب ومنتظم → O(log log n) متوسط، O(n) أسوأ.' },
          { en: '[Supplementary] Jump search: sorted array, step √n → O(√n).', ar: '[إثراء] Jump: مصفوفة مرتبة، قفزة √n → زمن O(√n).' }
        ],
        depth: {
          title: 'عمق الامتحان: ترتيب سرعة الخوارزميات على بيانات مرتّبة ومنتظمة',
          paragraphs: [
            'من الأسرع للأبطأ في المتوسط (بيانات مرتبة ومنتظمة): `O(log log n)` [Interpolation] < `O(log n)` [Binary / Balanced BST] < `O(√n)` [Jump] < `O(n)` [Sequential].'
          ],
          formula: 'O(1) < O(log log n) < O(log n) < O(√n) < O(n)'
        },
        enPoints: ['[Supplementary] Interpolation estimates probe position in O(log log n) on uniform sorted data (O(n) worst).', '[Supplementary] Jump search hops by √n blocks and linearly scans the target block in O(√n).']
      }
    ],
    summary: {
      leadPoints: [
        'Sequential Search يعمل على أي بيانات (مرتبة أو لا): Best O(1)، Avg (n+1)/2، Worst O(n). تصحيح ص4: return false خارج اللوب!',
        'Binary Search يشترط مصفوفة مرتّبة و Random Access: Best O(1)، Worst O(log n) (بحد أقصى floor(log2 n)+1 مقارنات).',
        'BST Search الصحيح يختار فرعاً واحداً فقط في O(h): O(log n) متوازنة و O(n) مائلة (تصحيح ص15: البحث في الفرعين O(n)).',
        '[إثراء / Supplementary]: Jump Search O(√n) و Interpolation Search O(log log n) على بيانات مرتبة ومنتظمة — خارج بنود الفاينل الأساسية.'
      ],
      comparisons: [
        {
          title: 'مقارنة شاملة: خوارزميات البحث في المحاضرة 8',
          headers: ['الخوارزمية', 'شرط الترتيب', 'أفضل حالة', 'متوسط / أسوأ حالة', 'ملاحظة مهمة'],
          rows: [
            ['Sequential (Linear)', 'غير مطلوب', 'O(1) (1 مقارنة)', 'Avg (n+1)/2 | Worst O(n)', 'يعمل على Array و Linked List'],
            ['Binary Search', 'مطلوب (مصفوفة)', 'O(1) (أول mid)', 'O(log n) دائماً', 'Space O(1) تكراري / O(log n) عودي'],
            ['BST Search', 'خاصية BST', 'O(1) (الجذر)', 'O(log n) متوازنة | O(n) مائلة', 'التعقيد الدقيق O(h)'],
            ['Jump Search [إثراء]', 'مطلوب (مصفوفة)', 'O(1)', 'O(√n)', 'خطوة القفز المثلى √n'],
            ['Interpolation [إثراء]', 'مرتب + منتظم', 'O(1)', 'Avg O(log log n) | Worst O(n)', 'يتدهور إذا كان التوزيع غير منتظم']
          ]
        }
      ],
      formulas: [
        {
          title: 'الكود الصحيح لـ Linear و Binary و BST Search في C++',
          lines: [
            'int linear(int a[], int n, int k) { for (int i=0; i<n; i++) if (a[i]==k) return i; return -1; }',
            'int binary(int a[], int n, int k) { int l=0, r=n-1; while (l<=r) { int m=l+(r-l)/2; if (a[m]==k) return m; if (a[m]<k) l=m+1; else r=m-1; } return -1; }',
            'bool bstSearch(Node* r, int k) { while (r) { if (r->data==k) return true; r = (k < r->data) ? r->left : r->right; } return false; }'
          ],
          steps: [
            'Linear: return -1 بعد انتهاء اللوب.',
            'Binary: while(l <= r) مع تحديث l=m+1 و r=m-1.',
            'BST: اختيار جهة واحدة فقط لتحقيق O(h).'
          ]
        }
      ],
      traps: [
        { title: 'فخ 1: else return false جوا لوب Sequential (خطأ سلايد 4)', badge: 'تصحيح ص4', points: ['تخرج الدالة من أول عنصر غير مطابق ولا تكمل البحث!', 'الصح: return false بعد نهاية الـ for loop.'] },
        { title: 'فخ 2: تطبيق Binary Search على مصفوفة غير مرتّبة أو Linked List', badge: 'فخ شرط', points: ['يعطي إجابة خاطئة على مصفوفة غير مرتّبة.', 'وعلى Linked List يفقد O(log n) لعدم وجود Random Access.'] },
        { title: 'فخ 3: استخدام while(left < right) بدل <= في Binary Search', badge: 'Off-by-one', points: ['يفوّت فحص الحالة عندما يتبقى عنصر واحد (left == right).', 'استخدم دائماً while (left <= right).'] },
        { title: 'فخ 4: البحث في الفرعين معاً في BST (خطأ سلايد 15)', badge: 'تصحيح ص15', points: ['يحوّل بحث BST من O(h) إلى O(n) كشجرة ثنائية عادية.', 'قارن الهدف مع العقدة واذهب إما يساراً أو يميناً فقط.'] },
        { title: 'فخ 5: نسيان +1 / -1 في تحديث حدود Binary Search', badge: 'Infinite Loop', points: ['كتابة left = mid أو right = mid قد توقع الكود في حلقة لا نهائية.', 'استبعد mid دائماً: left = mid + 1 و right = mid - 1.'] }
      ]
    },
    quiz: [
      { q: 'ما الخطأ في كود البحث التسلسلي بسلايد 4: for(int i=0;i<n;i++){ if(a[i]==k) return true; else return false; }؟', options: ['لا يفحص آخر عنصر فقط', 'يرجع false فوراً من أول عنصر إذا لم يطابق الهدف دون فحص الباقي', 'يسبب Overflow', 'لا يعمل على الأعداد السالبة'], answer: 1, whyPoints: ['وجود else return false داخل الحلقة ينهي الدالة في التكرار الأول i=0؛ الصحيح وضع return false بعد انتهاء الحلقة.'] },
      { q: 'في مصفوفة غير مرتبة فيها 20 عنصراً، ما عدد المقارنات في أسوأ حالة للبحث التسلسلي؟ وما المتوسط للبحث الناجح؟', options: ['الأسوأ 20 والمتوسط 10.5', 'الأسوأ 19 والمتوسط 10', 'الأسوأ 5 والمتوسط 3', 'الأسوأ 40 والمتوسط 20'], answer: 0, whyPoints: ['الأسوأ n = 20 مقارنة، والمتوسط عند تساوي الاحتمالات هو (n+1)/2 = 21/2 = 10.5 مقارنة.'] },
      { q: 'أي شرط يجب تحققه قبل تشغيل Binary Search على مصفوفة؟', options: ['أن يكون طول المصفوفة عدداً زوجياً', 'أن تكون عناصر المصفوفة مرتّبة', 'أن تكون كل العناصر موجبة', 'أن تكون مخزّنة في Linked List'], answer: 1, whyPoints: ['Binary Search يعتمد على الترتيب لاستبعاد نصف النطاق في كل خطوة.'] },
      { q: 'في المصفوفة المرتبة [2, 4, 7, 9, 11]، نبحث عن 9 بـ Binary Search. ما أول قيمة mid (الفهرس) وما التالي؟', options: ['mid=2 ثم mid=3', 'mid=1 ثم mid=3', 'mid=2 ثم mid=4', 'mid=3 مباشرة'], answer: 0, whyPoints: ['أولاً lo=0, hi=4 → mid=2 (a[2]=7 < 9) ⇒ lo=3, hi=4 → mid=3 (a[3]=9 == الهدف).'] },
      { q: 'في المصفوفة [1, 3, 5, 7]، نبحث عن 4 بـ Binary Search. ما قيم mid (الفهارس) التي تُفحص قبل التوقف؟', options: ['1 ثم 2 ثم يتوقف (lo=2 > hi=1)', '2 ثم 1 ثم يتوقف', '0 ثم 1 ثم 2 ثم 3', '1 فقط ثم يتوقف'], answer: 0, whyPoints: ['lo=0,hi=3 → mid=1 (3<4) ⇒ lo=2,hi=3 → mid=2 (5>4) ⇒ hi=1 ⇒ lo > hi فيتوقف ويعود غير موجود.'] },
      { q: 'لماذا نفضّل mid = left + (right - left) / 2 على (left + right) / 2؟', options: ['لأنها أسرع بزمن O(1) مقابل O(n)', 'لتفادي Integer Overflow عندما تكون left و right كبيرتين جداً', 'لأنها تعمل على المصفوفات غير المرتبة', 'لتقريب الناتج للأعلى'], answer: 1, whyPoints: ['جمع left + right قد يتجاوز INT_MAX؛ طرح right - left أولاً يمنع Overflow ويعطي نفس الناتج الرياضي.'] },
      { q: 'في مصفوفة مرتبة تحتوي 1024 عنصراً، ما أقصى عدد مقارنات يحتاجه Binary Search في أسوأ حالة؟', options: ['1024', '512', '11 (أي floor(log2 1024) + 1)', '32'], answer: 2, whyPoints: ['log2(1024) = 10، وبإضافة المقارنة النهائية يكون الحد الأقصى 11 مقارنة فقط!'] },
      { q: 'ما الفرق في التعقيد المكاني (Space Complexity) بين Iterative Binary Search و Recursive Binary Search؟', options: ['كلاهما O(1)', 'التكراري O(1) والعودي O(log n)', 'التكراري O(log n) والعودي O(1)', 'كلاهما O(n)'], answer: 1, whyPoints: ['التكراري يستخدم 3 متغيرات فقط O(1)، بينما العودي يكدّس حتى O(log n) إطار على الـ Call Stack.'] },
      { q: 'لماذا يُعد البحث في اليسار ثم اليمين (كما في سلايد 15) غير أمثل على BST؟', options: ['لأنه يعطي إجابة خاطئة دائماً', 'لأنه يتحول إلى General Binary Tree Search بزمن O(n) بدلاً من O(h)', 'لأنه لا يعمل مع الأرقام السالبة', 'لأنه يغيّر شكل الشجرة'], answer: 1, whyPoints: ['ميزة BST هي استبعاد فرع كامل بمقارنة واحدة؛ زيارة الفرعين معاً تهدر الخاصية وتصبح O(n).'] },
      { q: 'ما التعقيد الزمني الصحيح لـ BST Search في أفضل/متوسط حالة (متوازنة) وأسوأ حالة (مائلة)؟', options: ['O(1) و O(log n)', 'O(log n) و O(n)', 'O(log n) و O(log n)', 'O(n) و O(n^2)'], answer: 1, whyPoints: ['التعقيد العام O(h): يكون O(log n) عند التوازن و O(n) عندما تتحول لسلسلة مائلة.'] },
      { q: '[إثراء / Supplementary] ما الشرط الإضافي الذي يجعل Interpolation Search يحقق O(log log n)؟', options: ['أن تكون البيانات في Linked List', 'أن تكون البيانات مرتبة وموزّعة بانتظام نسبياً (Uniformly Distributed)', 'أن تكون البيانات غير مرتبة', 'أن تكون كل القيم أعداداً أولية'], answer: 1, whyPoints: ['التوزيع المنتظم يجعل معادلة التخمين الخطي تقترب من الموضع الصحيح بسرعة فائقة O(log log n).'] },
      { q: '[إثراء / Supplementary] ما حجم القفزة الأمثل والتعقيد الزمني لـ Jump Search على مصفوفة مرتبة طولها n؟', options: ['قفزة n/2 وزمن O(log n)', 'قفزة √n وزمن O(√n)', 'قفزة 2 وزمن O(n)', 'قفزة 1 وزمن O(1)'], answer: 1, whyPoints: ['القفز بحجم √n يوازن بين عدد القفزات (≤ √n) والبحث الخطي داخل البلوك (≤ √n) فيكون الإجمالي O(√n).'] }
    ]
  };

  /* =========================================================================
   * LECTURE 9: Sorting (Insertion, Selection, Bubble + Supplementary Advanced Sorts) (9 groups)
   * ========================================================================= */
  R['9'] = {
    groups: [
      {
        explain: [
          'الفرز (**Sorting**) هو إعادة ترتيب عناصر مجموعة وفق علاقة مقارنة (تصاعدياً **Ascending** أو تنازلياً **Descending**) دون حذف أي عنصر أو تغيير قيمته (القيم المكررة تبقى كما هي).',
          'مفهومان مهمان للامتحان: **In-place Sort** (يرتّب داخل نفس المصفوفة بذاكرة إضافية O(1)) و **Stable Sort** (يحافظ على الترتيب النسبي الأصلي للعناصر المتساوية في المفتاح). **نطاق الفاينل الرسمي**: ركّز على **Insertion و Selection و Bubble Sort** أولاً؛ باقي الخوارزميات (Merge, Quick, Radix, Heap, Shell, Tree, External) محتوى إثرائي (Supplementary).'
        ],
        points: [
          { term: 'In-place vs Out-of-place', desc: 'In-place يستخدم O(1) ذاكرة إضافية (مثل Insertion, Selection, Bubble)؛ Merge Sort يحتاج O(n).' },
          { term: 'Stability', desc: 'الخوارزمية المستقرة تبقي ترتيب العناصر المتساوية كما كان قبل الفرز (مهم عند الفرز بمفتاحين).' },
          { term: 'Core Exam Scope', desc: 'المطلوب أساساً للفاينل: Insertion Sort، Selection Sort، و Bubble Sort.' }
        ],
        easyGuide: {
          title: 'يعني إيه Stable Sort في 5 ثواني؟',
          analogy: 'لو عندك طالبين جابوا نفس الدرجة 90 — «أحمد» كان قبل «علي» في الكشف — الـ Stable Sort تفضل مخليّة «أحمد» قبل «علي» بعد الترتيب بالدرجة.',
          steps: [
            'Insertion و Bubble (بشرط `>` مش `>=`) هما **Stable**.',
            'Selection Sort القياسي (بسبب التبديل البعيد) **Unstable**.',
            'التلاتة الأساسية (Insertion, Selection, Bubble) كلهم **In-place O(1) space**.'
          ],
          shortcut: 'Core 3 = All In-place O(1) | Insertion & Bubble = Stable | Selection = Unstable.'
        },
        notebook: [
          { en: 'Sorting reorders elements without dropping duplicates.', ar: 'الترتيب يعيد تنظيم العناصر مع بقاء القيم المكررة كاملة.' },
          { en: 'Core exam algorithms: Insertion, Selection, Bubble (all in-place O(1) space).', ar: 'الخوارزميات الأساسية للامتحان: Insertion و Selection و Bubble.' }
        ],
        depth: {
          title: 'عمق الامتحان: لماذا تُعد Stability مهمة عملياً؟',
          paragraphs: [
            'لو رتّبت جدول موظفين بالاسم ثم رتّبته بالقسم بخوارزمية Stable، هيظل الموظفون داخل كل قسم مرتّبين بالاسم! أما لو كانت Unstable فممكن تبوّظ الترتيب السابق للعناصر المتساوية.'
          ],
          formula: 'Stable: Insertion, Bubble, Merge, Radix  |  Unstable: Selection, Quick, Heap'
        },
        enPoints: ['Sorting preserves all elements (including duplicates) in ascending or descending order.', 'Core final scope covers Insertion, Selection, and Bubble Sort (all O(1) auxiliary space).']
      },
      {
        explain: [
          'خوارزمية **Insertion Sort** تقسّم المصفوفة لجزأين: جزء يسار **مرتّب** (يبدأ بأول عنصر `a[0]`) وجزء يمين غير مرتّب. في كل دورة `i = 1..n-1` نأخذ `key = a[i]`، ونزيح (**Shift** — وليس Swap!) العناصر الأكبر منه في الجزء المرتب خطوة لليمين، ثم ندرج `key` في الفجوة.',
          'التعقيد: **Best Case = O(n)** (مصفوفة مرتبة بالفعل: `n-1` مقارنات وصفر إزاحات)، **Worst/Average = O(n²)** (مرتبة عكسياً). وهي **Stable** (طالما الشرط `a[j] > key` وليس `>=`) و **In-place O(1)** وممتازة جداً للمصفوفات الصغيرة أو شبه المرتبة (**Nearly Sorted**).'
        ],
        points: [
          { term: 'Shifts, Not Swaps', desc: 'تحفظ key وتزيح العناصر الأكبر لليمين بـ a[j+1] = a[j] ثم تضع key في a[j+1].' },
          { term: 'Best O(n) — Adaptive', desc: 'إذا كانت المصفوفة مرتّبة مسبقاً، تدخل while صفر مرة وتنتهي في O(n)!' },
          { term: 'Stable Condition', desc: 'استخدام a[j] > key (صارم) يحافظ على الاستقرار؛ >= يكسره.' }
        ],
        easyGuide: {
          title: 'Insertion Sort زي ترتيب ورق الكوتشينة في إيدك',
          analogy: 'بتسحب كارت جديد (`key`) وتدخّله في مكانه الصح وسط الكروت المرتّبة في إيدك الشمال بعد ما تزحزح الأكبر منه يمين.',
          steps: [
            'مثال [4, 1, 3, 2]:',
            'Pass 1 (i=1, key=1): نزيح 4 يمين → [1, 4, 3, 2].',
            'Pass 2 (i=2, key=3): نزيح 4 يمين → [1, 3, 4, 2].',
            'Pass 3 (i=3, key=2): نزيح 4 ثم 3 → [1, 2, 3, 4].'
          ],
          shortcut: 'Insertion: Best O(n), Worst O(n²), Stable, In-place, Shifts!'
        },
        notebook: [
          { en: 'Insertion sort shifts larger elements right and inserts key: Best O(n), Worst O(n²).', ar: 'Insertion تزيح العناصر الأكبر وتدرج key: أفضل O(n)، أسوأ O(n²).' },
          { en: 'Adaptive and stable when using strict inequality a[j] > key.', ar: 'تكيفية ومستقرة عند استخدام المقارنة الصارمة a[j] > key.' }
        ],
        depth: {
          title: 'عمق الامتحان: عدد المقارنات في أفضل وأسوأ حالة لـ Insertion Sort',
          paragraphs: [
            'أفضل حالة (مرتبة): `n - 1` مقارنات و `0` إزاحات → O(n). أسوأ حالة (معكوسة): `1 + 2 + ... + (n-1) = n(n-1)/2` مقارنات وإزاحات → O(n²).'
          ],
          formula: 'for(i=1; i<n; i++){ key=a[i]; j=i-1; while(j>=0 && a[j]>key){ a[j+1]=a[j]; j--; } a[j+1]=key; }'
        },
        enPoints: ['Insertion sort grows a sorted prefix by shifting larger items right and placing key.', 'Best case is O(n) on already-sorted data; worst/average is O(n²); stable and in-place.']
      },
      {
        explain: [
          'خوارزمية **Selection Sort القياسية**: في كل دورة `i = 0..n-2` نمسح الجزء غير المرتب `i..n-1` للعثور على فهرس **أصغر عنصر `minIdx`**، وبعد انتهاء الحلقة الداخلية نعمل **تبديلاً واحداً فقط (`swap(a[i], a[minIdx])`)**.',
          '**تنبيه مهم لسلايد 12**: السلايد 12 يعرض نسخة بديلة تبدّل فوراً كل ما تلاقي عنصراً أصغر داخل الحلقة الداخلية — لو السؤال عطاك كوداً بعينه اتبع كوده، أما السؤال النظري القياسي فـ Selection Sort تقوم دائماً بـ **`n(n-1)/2` مقارنات (O(n²) في أفضل ومتوسط وأسوأ حالة!)** وبحد أقصى **`n - 1` تبديلات (O(n) swaps)**، وهي **Unstable**.'
        ],
        points: [
          { term: 'Always O(n²) Comparisons', desc: 'حتى لو المصفوفة مرتّبة تماماً، Selection Sort تمسح الباقي بالكامل → Best = Avg = Worst = O(n²).' },
          { term: 'Minimal Swaps: O(n)', desc: 'بحد أقصى n - 1 تبديل (تبديل واحد لكل دورة) — الأفضل عندما تكون عملية الكتابة/التبديل مكلفة.' },
          { term: 'Unstable + Slide 12 Note', desc: 'النسخة القياسية Unstable وتبدّل مرة في نهاية الدور؛ انتبه لنسخة سلايد 12 إذا ورد كودها.' }
        ],
        easyGuide: {
          title: 'علامة Selection Sort المميزة في الامتحان',
          analogy: 'بتبص بعينك على كل اللي فاضل وتختار أصغر واحد (`minIdx`)، وبعد ما تخلص مسح تنقله في أول مكان بتبديلة واحدة بس.',
          steps: [
            'مثال [5, 3, 4, 1]:',
            'Pass 1 (i=0): أصغر عنصر هو 1 (index 3) → بدّل a[0] مع a[3] ⇒ [1, 3, 4, 5].',
            'Pass 2 (i=1): أصغر عنصر هو 3 (index 1) → لا تبديل (في مكانه).',
            'المقارنات ثابتة دائماً = n(n-1)/2.'
          ],
          shortcut: 'Selection: ALWAYS O(n²) comparisons | O(n) swaps | Unstable | In-place.'
        },
        notebook: [
          { en: 'Standard Selection Sort: O(n²) comparisons in ALL cases, at most n-1 swaps.', ar: 'Selection القياسية: O(n²) مقارنات في كل الحالات وبحد أقصى n-1 تبديل.' },
          { en: 'Unstable due to long-distance swaps; check code if Slide 12 immediate-swap variant appears.', ar: 'غير مستقرة بسبب التبديل البعيد؛ راجع كود السؤال إن طُبقت نسخة ص12.' }
        ],
        depth: {
          title: 'عمق الامتحان: لماذا Selection Sort غير مستقرة (Unstable)؟',
          paragraphs: [
            'مثال مضاد صغير: `[4a, 4b, 1]`. في أول pass نختار `1` ونبدّله مع `4a` → يصبح الناتج `[1, 4b, 4a]`! انعكس ترتيب `4a` و `4b` المتساويين.'
          ],
          formula: 'Comparisons = n(n-1)/2 (ALWAYS)  |  Swaps ≤ n - 1  |  Space = O(1)'
        },
        midQuiz: {
          q: 'في Selection Sort القياسية على مصفوفة مرتّبة مسبقاً من 6 عناصر [1, 2, 3, 4, 5, 6]، كم عدد المقارنات؟',
          options: ['5 مقارنات (O(n))', '15 مقارنة (n(n-1)/2 — O(n²))', '0 مقارنات', '36 مقارنة'],
          answer: 1,
          why: 'Selection Sort ليست Adaptive؛ تمسح الجزء المتبقي بالكامل في كل دورة، فتجري 5+4+3+2+1 = 15 مقارنة حتى على مصفوفة مرتبة.'
        },
        enPoints: ['Standard Selection Sort performs n(n-1)/2 comparisons in all cases but at most n-1 swaps.', 'It is in-place O(1) and unstable; note Slide 12 shows an immediate-swap variant.']
      },
      {
        explain: [
          'خوارزمية **Bubble Sort** تقارن كل زوج **متجاور** (`a[j]` و `a[j+1]`) وتبدّلهما إذا كان `a[j] > a[j+1]`. بعد كل دورة كاملة من اليسار لليمين، يطفو **أكبر عنصر متبقٍ** ليستقر في موضعه النهائي على اليمين (`a[n-1-i]`).',
          'الفرق الجوهري بين النسختين: **بدون `swapped` flag** يكون الزمن **O(n²) دائماً** (حتى لو مرتّبة). أما **النسخة المحسّنة بـ `swapped` flag** فتتوقف فوراً بعد أول دورة بلا تبديلات فيصبح **Best Case = O(n)** (و Worst = O(n²)). وهي **Stable** و **In-place O(1)**.'
        ],
        points: [
          { term: 'Adjacent Comparisons', desc: 'تقارن وتبدّل المتجاورين فقط؛ كل pass تثبت أكبر عنصر متبقٍ في آخر المصفوفة.' },
          { term: 'Early-Stop Optimization', desc: 'بوجود bool swapped: Best Case = O(n). بدون swapped flag: Best Case = O(n²)!' },
          { term: 'Stable & In-place', desc: 'مستقرة (بشرط > الصارم) وتعمل في O(1) ذاكرة إضافية.' }
        ],
        easyGuide: {
          title: 'تتبع مثال السلايدات [2, 67, 39, 1] في Bubble Sort',
          analogy: 'زي فقاعة هوا كبيرة بتطلع لفوق؛ في كل دورة أكبر رقم بيطفو خطوة بخطوة لحد ما يوصل أقصى اليمين.',
          steps: [
            'البداية: [2, 67, 39, 1].',
            'قارن (2,67) لا تبديل → (67,39) بدّل [2,39,67,1] → (67,1) بدّل [2,39,1,67].',
            'انتهى Pass 1 واستقر 67 في مكانه النهائي على اليمين!'
          ],
          shortcut: 'Bubble: Adjacent swaps | Optimized Best O(n), Unoptimized Best O(n²) | Stable.'
        },
        notebook: [
          { en: 'Bubble sort swaps adjacent out-of-order pairs, bubbling the max to the end each pass.', ar: 'Bubble تبدّل المتجاورين ليرتفع الأكبر للنهاية في كل دورة.' },
          { en: 'Best case is O(n) ONLY with an early-exit swapped flag; otherwise O(n²).', ar: 'أفضل حالة O(n) فقط مع وجود swapped flag للتوقف المبكر، وإلا O(n²).' }
        ],
        depth: {
          title: 'عمق الامتحان: سؤال الفخ على أفضل حالة لـ Bubble Sort',
          paragraphs: [
            'لو سُئلت: «هل أفضل حالة لـ Bubble Sort هي O(n)؟» — نعم **للنسخة المحسّنة (مع `swapped` flag)** لأنها تعمل `n-1` مقارنات وصفر تبديلات وتخرج. أما النسخة البسيطة بدون flag فتستمر O(n²).'
          ],
          formula: 'Optimized Bubble: Best = O(n) (with swapped flag) | Worst = O(n²) | Stable'
        },
        enPoints: ['Bubble sort repeatedly swaps adjacent out-of-order elements, settling the largest remaining value at the right end each pass.', 'Achieves O(n) best case only when an early-termination swapped flag is used.']
      },
      {
        explain: [
          'أهم مهارة في Lecture 9 هي التمييز العملي بين **أول Pass** لكل من الخوارزميات الثلاث على نفس المصفوفة — ده من أكتر الأسئلة اللي بتفرّق بين الطالب الفاهم والحافظ!',
          'جرّب على `[4, 3, 2, 1]`: في **Insertion** (ندرج `3` قبل `4`): `[3, 4, 2, 1]`. في **Selection** (أصغر عنصر `1` يتبدّل مع `4`): `[1, 3, 2, 4]`. في **Bubble** (`4` يطفو للأخير بالتبديلات المتجاورة): `[3, 2, 1, 4]`.'
        ],
        points: [
          { term: 'Insertion Pass 1', desc: 'يثبت أول عنصرين مرتّبين فقط (يُدرج a[1] بالنسبة لـ a[0]): [4,3,2,1] → [3,4,2,1].' },
          { term: 'Selection Pass 1', desc: 'يثبت أصغر عنصر في index 0 بتبديلة واحدة: [4,3,2,1] → [1,3,2,4].' },
          { term: 'Bubble Pass 1', desc: 'يثبت أكبر عنصر في آخر index بتبديلات متجاورة: [4,3,2,1] → [3,2,1,4].' }
        ],
        easyGuide: {
          title: 'كيف تميّز الثلاث خوارزميات من أول Pass فقط؟',
          analogy: 'بص على أول وآخر عنصر بعد Pass 1 وهتعرف الخوارزمية في ثانية!',
          steps: [
            'أصغر عنصر قفز لأول خانة بضربة واحدة؟ → Selection Sort.',
            'أكبر عنصر وصل لآخر خانة والباقي اتزح شمال؟ → Bubble Sort.',
            'أول عنصرين بس اترتبوا والباقي ماتلمسش؟ → Insertion Sort.'
          ],
          shortcut: '[4,3,2,1] after Pass 1 → Ins:[3,4,2,1] | Sel:[1,3,2,4] | Bub:[3,2,1,4].'
        },
        notebook: [
          { en: 'Pass-1 fingerprint on [4,3,2,1]: Ins=[3,4,2,1], Sel=[1,3,2,4], Bub=[3,2,1,4].', ar: 'بصمة أول دورة على [4,3,2,1] تميّز كل خوارزمية فوراً.' }
        ],
        depth: {
          title: 'عمق الامتحان: متى تختار كل واحدة من الثلاثة؟',
          paragraphs: [
            '1) بيانات شبه مرتّبة أو صغيرة: **Insertion Sort** (الأسرع عملياً بـ O(n) قريب). 2) عدد التبديلات/الكتابة في الذاكرة مكلف جداً (مثل Flash/EEPROM): **Selection Sort** (أقصى تبديلات n-1). 3) تعليمي/فحص سريع إذا مرتّبة: **Optimized Bubble**.'
          ],
          formula: 'Best choice: Nearly sorted → Insertion | Min writes → Selection'
        },
        enPoints: ['Each of the three core sorts leaves a distinct Pass-1 state on the same input array.', 'Insertion excels on nearly sorted data; Selection minimizes total swaps to O(n).']
      },
      {
        explain: [
          '**محتوى إثرائي (Supplementary — خارج بنود الفاينل الأساسية)**: خوارزميتا Divide & Conquer الأشهر هما **Merge Sort** و **Quick Sort**.',
          '**Merge Sort** يقسم المصفوفة لنصفين ثم يدمجهما مرتبين: مضمون **O(n log n)** في كل الحالات (Best/Avg/Worst) و **Stable**، لكنه يحتاج ذاكرة إضافية **O(n)**. أما **Quick Sort** فيختار **Pivot** ويعمل **Partition**: متوسطه **O(n log n)** و **In-place** (O(log n) stack)، لكن أسوأ حالته **O(n²)** (عند اختيار أسوأ pivot كأول عنصر في مصفوفة مرتّبة) وهو **Unstable**.'
        ],
        points: [
          { term: '[Supplementary] Merge Sort', desc: 'Always O(n log n) | Stable | Extra Space O(n) (NOT in-place).' },
          { term: '[Supplementary] Quick Sort', desc: 'Avg O(n log n), Worst O(n²) | Unstable | Partition around Pivot.' }
        ],
        easyGuide: {
          title: 'الفرق السريع بين Merge و Quick (إثراء)',
          analogy: 'Merge مضمون دايماً O(n log n) بس بياخد مصفوفة مساعدة O(n)؛ Quick أسرع في المتوسط ومش بياخد مصفوفة مساعدة بس ممكن يقع لـ O(n²) مع Pivot وحش.',
          steps: [
            'Merge: Divide → Sort halves → Merge (O(n log n) always, O(n) space).',
            'Quick: Pick Pivot → Partition (أصغر شمال، أكبر يمين) → Recurse.'
          ],
          shortcut: '[Supplementary] Merge: O(n log n) always, O(n) space | Quick: Avg O(n log n), Worst O(n²).'
        },
        notebook: [
          { en: '[Supplementary] Merge Sort: guaranteed O(n log n), stable, O(n) extra space.', ar: '[إثراء] Merge Sort: مضمون O(n log n)، مستقر، مساحة إضافية O(n).' },
          { en: '[Supplementary] Quick Sort: partitions around a pivot; avg O(n log n), worst O(n²).', ar: '[إثراء] Quick Sort: تقسيم حول pivot؛ متوسط O(n log n) وأسوأ O(n²).' }
        ],
        depth: {
          title: 'عمق الإثراء: متى تقع Quick Sort في O(n²)؟',
          paragraphs: [
            'عندما تكون المصفوفة مرتبة بالفعل ونختار أول أو آخر عنصر كـ Pivot في كل خطوة، ينقسم النطاق لـ `0` و `n-1` فتتدهور إلى O(n²).'
          ],
          formula: '[Supplementary] Merge: T(n)=2T(n/2)+O(n)=O(n log n) | Quick worst: O(n²)'
        },
        enPoints: ['[Supplementary] Merge Sort guarantees O(n log n) and stability using O(n) auxiliary space.', '[Supplementary] Quick Sort averages O(n log n) via pivot partitioning but degrades to O(n²) in worst case.']
      },
      {
        explain: [
          '**محتوى إثرائي (Supplementary)**: **Radix Sort** هي خوارزمية فرز **غير معتمدة على المقارنات (Non-Comparison Sort)**؛ تفرز الأرقام خانة بخانة من الأقل أهمية للأعلى (**LSD**: الآحاد ثم العشرات ثم المئات) باستخدام فرز داخلي **مستقر (Stable)** مثل Counting Sort.',
          'التعقيد الزمني هو **`O(d × (n + k))`** حيث `d` عدد الخانات و `k` الأساس (10 للعشري)، وهي **Stable** وتحتاج ذاكرة إضافية `O(n + k)`.'
        ],
        points: [
          { term: '[Supplementary] Non-Comparison', desc: 'تعتمد على توزيع المفاتيح حسب الخانات لا على مقارنة أزواج العناصر.' },
          { term: '[Supplementary] Stability Required', desc: 'يجب أن يكون الفرز في كل خانة Stable وإلا خُرّب ترتيب الخانات السابقة.' }
        ],
        easyGuide: {
          title: 'فكرة Radix Sort في سطرين (إثراء)',
          analogy: 'رتّب الأرقام حسب رقم الآحاد الأول، ثم حسب العشرات (مع الحفاظ على الترتيب السابق)، ثم حسب المئات → تطلع مترتبة بالكامل!',
          steps: [
            'لا تستخدم `<` بين القيم الكاملة؛ توزع في Buckets 0..9.',
            'الزمن O(d(n + k)) — خطي تقريباً لما d صغير وثابت.'
          ],
          shortcut: '[Supplementary] Radix Sort = Non-comparison | LSD digit-by-digit | Stable | O(d(n+k)).'
        },
        notebook: [
          { en: '[Supplementary] Radix Sort sorts digit-by-digit (LSD) using a stable sub-sort in O(d(n+k)).', ar: '[إثراء] Radix Sort يفرز خانة بخانة دون مقارنات في O(d(n+k)).' }
        ],
        depth: {
          title: 'عمق الإثراء: ليه Radix يتجاوز حاجز O(n log n)؟',
          paragraphs: [
            'الحد الأدنى `Ω(n log n)` ينطبق على خوارزميات الفرز المعتمدة على المقارنات (Comparison-Based Sorts) فقط؛ Radix Sort يستغل بنية الخانات الرقمية بدلاً من المقارنات.'
          ],
          formula: '[Supplementary] Radix Sort Time = O(d * (n + k))'
        },
        enPoints: ['[Supplementary] Radix Sort is non-comparison-based, sorting digit by digit with a stable pass in O(d(n+k)).']
      },
      {
        explain: [
          '**محتوى إثرائي (Supplementary)**: ثلاث خوارزميات إضافية في السلايدات 42–47: **Heap Sort** (تبني Max-Heap وتستخرج الأكبر في **O(n log n)** دائماً و In-place و Unstable)، **Shell Sort** (تعميم لـ Insertion Sort بفجوات `gap` تتناقص حتى `1`)، و **Tree Sort** (تبني BST ثم تنفّذ **Inorder Traversal** — O(n log n) متوازنة و O(n²) مائلة).'
        ],
        points: [
          { term: '[Supplementary] Heap Sort', desc: 'Always O(n log n) | In-place O(1) | Unstable.' },
          { term: '[Supplementary] Shell Sort', desc: 'Insertion Sort بفجوات متناقصة (gap → 1) | In-place | Unstable.' },
          { term: '[Supplementary] Tree Sort', desc: 'إدراج في BST + Inorder Traversal | Avg O(n log n), Worst O(n²) لو الشجرة مائلة.' }
        ],
        easyGuide: {
          title: 'ملخص الـ 3 خوارزميات الإثرائية في 3 كلمات',
          analogy: 'Heap = Max-Heap extract | Shell = Insertion بـ Gaps | Tree = BST + Inorder.',
          steps: [
            'Heap Sort: O(n log n) مضمون و O(1) space.',
            'Tree Sort: يربط Lec 6 بـ Lec 9 عبر Inorder(BST)!'
          ],
          shortcut: '[Supplementary] Heap: O(n log n) O(1) | Shell: gapped Insertion | Tree: BST + Inorder.'
        },
        notebook: [
          { en: '[Supplementary] Heap: O(n log n) in-place; Shell: gapped insertion; Tree: BST + inorder.', ar: '[إثراء] Heap: O(n log n)؛ Shell: Insertion بفجوات؛ Tree: BST مع Inorder.' }
        ],
        depth: {
          title: 'عمق الإثراء: ربط Tree Sort بمحاضرة 6',
          paragraphs: [
            'إذا أُدخلت بيانات مرتبة في Tree Sort (على BST عادية غير متوازنة)، تصبح الشجرة مائلة بارتفاع `n-1` ويتدهور الفرز إلى `O(n²)`.'
          ],
          formula: '[Supplementary] Tree Sort = n × BST_Insert + Inorder(BST)'
        },
        enPoints: ['[Supplementary] Heap Sort is guaranteed O(n log n) in-place; Shell Sort uses diminishing gaps; Tree Sort relies on BST + Inorder.']
      },
      {
        explain: [
          '**محتوى إثرائي (Supplementary)**: **External Sorting** يُستخدم عندما يكون حجم البيانات أكبر من سعة الـ **RAM** (تخزين على القرص الصلب). الفكرة الأساسية: نقسم البيانات إلى أجزاء (Chunks/Runs) تسع الـ RAM، نرتّب كل جزء داخلياً، ثم ندمج الأجزاء المرتّبة باستخدام **K-way Merge** (مشابه لـ Merge Sort).',
          'للتركيز الذكي قبل الفاينل: أتقن تماماً جدول مقارنة الثلاثي الأساسي (**Insertion, Selection, Bubble**) — الزمن في الحالات الثلاث، عدد التبديلات، الاستقرار، وتتبّع أول Pass و Pass 2 باليد.'
        ],
        points: [
          { term: '[Supplementary] External Sorting', desc: 'للبيانات الأكبر من الـ RAM: تقسيم Chunks → فرز داخلي → دمج (Merge).' },
          { term: 'Final Exam Focus', desc: 'تأكّد من إتقان Insertion و Selection و Bubble (التعقيد + الاستقرار + التتبع اليدوي).' }
        ],
        easyGuide: {
          title: 'مراجعة أخيرة للثلاثي المطلوب للفاينل',
          analogy: 'الجدول الصغير ده بيلخص 90% من أسئلة MCQ على Lecture 9.',
          steps: [
            'Insertion: Best O(n), Worst O(n²), Stable, Shifts.',
            'Selection: Best O(n²), Worst O(n²), Unstable, O(n) Swaps.',
            'Bubble (opt): Best O(n), Worst O(n²), Stable, Adjacent Swaps.'
          ],
          shortcut: 'Core 3 Space = O(1) | Only Selection is O(n²) Best & Unstable!'
        },
        notebook: [
          { en: '[Supplementary] External sort handles data exceeding RAM via chunking + merging.', ar: '[إثراء] الفرز الخارجي يعالج بيانات أكبر من RAM بالتقسيم ثم الدمج.' },
          { en: 'Core-3 quick check: Insertion & opt-Bubble have O(n) best; Selection is always O(n²).', ar: 'الخلاصة الأساسية: Insertion و Bubble المحسّن O(n) أفضل حالة، و Selection دائماً O(n²).' }
        ],
        depth: {
          title: 'عمق الامتحان: سؤال المقارنة الشامل بين الثلاثي الأساسي',
          paragraphs: [
            'لو طُلب منك «أفضل خوارزمية من الثلاثة لبيانات شبه مرتبة» → **Insertion Sort**. «أقل عدد تبديلات ممكن» → **Selection Sort (≤ n-1)**. «تبدّل المتجاورين فقط» → **Bubble Sort**.'
          ],
          formula: 'Core 3 Summary: Ins (O(n)/O(n²)/Stable) | Sel (O(n²)/O(n²)/Unstable) | Opt-Bub (O(n)/O(n²)/Stable)'
        },
        enPoints: ['[Supplementary] External sorting sorts RAM-sized chunks and merges them from disk.', 'Core final mastery centers on Insertion, Selection, and Bubble complexities, stability, and pass traces.']
      }
    ],
    summary: {
      leadPoints: [
        'الثلاثي الأساسي للفاينل (Insertion, Selection, Bubble) كلهم In-place بذاكرة O(1) وزمن أسوأ حالة O(n²).',
        'Insertion Sort (Stable) و Bubble المحسّن بـ swapped flag (Stable) يحققان O(n) في أفضل حالة؛ أما Selection Sort (Unstable) فدائماً O(n²) مقارنات مع O(n) تبديلات فقط.',
        'بصمة Pass 1 على [4,3,2,1]: Insertion → [3,4,2,1] | Selection → [1,3,2,4] | Bubble → [3,2,1,4].',
        '[إثراء / Supplementary]: Merge O(n log n) بذاكرة O(n)، Quick متوسط O(n log n) وأسوأ O(n²)، Radix غير مقارن، Heap/Shell/Tree/External خارج البنود الأساسية للفاينل.'
      ],
      comparisons: [
        {
          title: 'مقارنة شاملة: الثلاثي الأساسي للفاينل (+ الإثراء المميز بوضوح)',
          headers: ['الخوارزمية', 'Best', 'Worst', 'Space / Stable', 'الميزة / الحركة'],
          rows: [
            ['Insertion Sort (أساسي)', 'O(n)', 'O(n²)', 'O(1) / Stable', 'إزاحات؛ ممتازة لـ Nearly Sorted'],
            ['Selection Sort (أساسي)', 'O(n²)', 'O(n²)', 'O(1) / Unstable', 'أقل تبديلات (≤ n-1 swaps)'],
            ['Bubble Sort (أساسي)', 'O(n)* / O(n²)', 'O(n²)', 'O(1) / Stable', 'تبديل المتجاورين (*مع swapped flag)'],
            ['Merge Sort [إثراء]', 'O(n log n)', 'O(n log n)', 'O(n) / Stable', 'تقسيم ودمج مضمون السرعة'],
            ['Quick Sort [إثراء]', 'O(n log n)', 'O(n²)', 'O(log n) / Unstable', 'Partition حول Pivot'],
            ['Heap Sort [إثراء]', 'O(n log n)', 'O(n log n)', 'O(1) / Unstable', 'يستخدم Max-Heap']
          ]
        }
      ],
      formulas: [
        {
          title: 'أكواد الثلاثي الأساسي في C++ (Insertion / Selection / Optimized Bubble)',
          lines: [
            '// Insertion: for(i=1;i<n;i++){ key=a[i]; j=i-1; while(j>=0&&a[j]>key){a[j+1]=a[j];j--;} a[j+1]=key; }',
            '// Selection: for(i=0;i<n-1;i++){ m=i; for(j=i+1;j<n;j++) if(a[j]<a[m]) m=j; swap(a[i],a[m]); }',
            '// Bubble(opt): for(i=0;i<n-1;i++){ bool sw=0; for(j=0;j<n-1-i;j++) if(a[j]>a[j+1]){swap(a[j],a[j+1]);sw=1;} if(!sw) break; }'
          ],
          steps: [
            'Insertion يستخدم إزاحة (Shift) لا تبديل.',
            'Selection يبدّل مرة واحدة خارج الحلقة الداخلية.',
            'Bubble يتوقف مبكراً في O(n) فقط عند وجود sw flag.'
          ]
        }
      ],
      traps: [
        { title: 'فخ 1: ظنّ أن أفضل حالة لـ Selection Sort هي O(n)', badge: 'فخ Big-O', points: ['Selection Sort دائماً O(n²) مقارنات حتى لو المصفوفة مرتبة تماماً.', 'الميزة الوحيدة فيه هي تقليل التبديلات إلى O(n).'] },
        { title: 'فخ 2: Bubble بدون swapped flag ليس O(n) في أفضل حالة', badge: 'فخ Optimization', points: ['بدون flag يكمل كل الدورات بـ O(n²).', 'فقط مع early-exit flag يصبح Best Case = O(n).'] },
        { title: 'فخ 3: خلط Pass 1 بين Insertion و Selection و Bubble', badge: 'فخ تتبع', points: ['على [4,3,2,1]: Insertion [3,4,2,1]، Selection [1,3,2,4]، Bubble [3,2,1,4].', 'تحقق دائماً أي طرف يثبت في أول دورة!'] },
        { title: 'فخ 4: نسخة Selection الفورية في سلايد 12', badge: 'ملاحظة سلايد', points: ['سلايد 12 يبدّل داخل الحلقة الداخلية مباشرة؛ لو أُعطي كوده اتبعه حرفياً.', 'النسخة القياسية تحفظ minIdx وتبدّل مرة واحدة بعد الحلقة.'] },
        { title: 'فخ 5: استقرار Selection Sort', badge: 'فخ Stability', points: ['Selection Sort القياسية Unstable (مثال: [4a, 4b, 1] → [1, 4b, 4a]).', 'Insertion و Bubble (مع > الصارم) Stable.'] }
      ]
    },
    quiz: [
      { q: 'على المصفوفة [4, 3, 2, 1]، ما شكل المصفوفة بعد أول Pass في Insertion Sort؟', options: ['[1, 3, 2, 4]', '[3, 4, 2, 1]', '[3, 2, 1, 4]', '[1, 2, 3, 4]'], answer: 1, whyPoints: ['في Pass 1 (i=1) نأخذ key=3 ونزيح 4 لليمين فيصبح أول عنصرين مرتبين [3, 4] والباقي لم يُلمس: [3, 4, 2, 1].'] },
      { q: 'على المصفوفة [4, 3, 2, 1]، ما شكل المصفوفة بعد أول Pass في Selection Sort القياسية؟', options: ['[3, 4, 2, 1]', '[1, 3, 2, 4]', '[3, 2, 1, 4]', '[2, 3, 4, 1]'], answer: 1, whyPoints: ['Selection يجد أصغر عنصر (1 عند index 3) ويبدّله مع a[0] (4) بتبديلة واحدة → [1, 3, 2, 4].'] },
      { q: 'على المصفوفة [2, 67, 39, 1] (مثال السلايدات)، ما الناتج بعد أول Pass كاملة في Bubble Sort من اليسار لليمين؟', options: ['[1, 67, 39, 2]', '[2, 39, 1, 67]', '[2, 39, 67, 1]', '[1, 2, 39, 67]'], answer: 1, whyPoints: ['(2,67) ثابت → (67,39) يُبدّل [2,39,67,1] → (67,1) يُبدّل [2,39,1,67]؛ يطفو 67 لنهاية المصفوفة.'] },
      { q: 'أي خوارزمية من الثلاثي الأساسي يكون تعقيدها O(n²) في جميع الحالات (Best و Average و Worst)؟', options: ['Insertion Sort', 'Selection Sort', 'Optimized Bubble Sort', 'لا شيء مما سبق'], answer: 1, whyPoints: ['Selection Sort تمسح الجزء غير المرتب بالكامل في كل دورة بغض النظر عن الترتيب المسبق، فتجري n(n-1)/2 مقارنات دائماً.'] },
      { q: 'أي خوارزمية من الثلاثي الأساسي تقوم بأقل عدد تبديلات (Swaps) في أسوأ حالة (بحد أقصى n - 1 تبديل)؟', options: ['Bubble Sort', 'Selection Sort القياسية', 'Insertion Sort', 'جميعها متساوية'], answer: 1, whyPoints: ['Selection Sort القياسية تنفذ تبديلاً واحداً كحد أقصى في كل دورة خارجية (O(n) swaps)، بينما Bubble قد يجري O(n²) swaps.'] },
      { q: 'متى يحقق Bubble Sort تعقيداً زمنياً O(n) في أفضل حالة (مصفوفة مرتّبة مسبقاً)؟', options: ['دائماً حتى بدون أي تعديل', 'فقط عند استخدام متغير swapped flag للتوقف المبكر إذا لم يحدث أي تبديل', 'فقط عندما يكون n عدداً زوجياً', 'لا يمكن أن يحقق O(n) أبداً'], answer: 1, whyPoints: ['بدون swapped flag يكمل Bubble كل الدورات في O(n²)؛ الـ flag يوقفه بعد أول مرور نظيف في O(n).'] },
      { q: 'أي خوارزمية من الثلاثي الأساسي تُعد الأنسب لفرز مصفوفة صغيرة أو شبه مرتّبة (Nearly Sorted)؟', options: ['Selection Sort', 'Insertion Sort', 'Unoptimized Bubble Sort', 'External Sort'], answer: 1, whyPoints: ['Insertion Sort تكيفية (Adaptive) وتقترب من O(n) عندما تكون العناصر قريبة من مواقعها الصحيحة.'] },
      { q: 'أي من الخوارزميات التالية تُعد Unstable (غير مستقرة) في صورتها القياسية؟', options: ['Insertion Sort', 'Bubble Sort', 'Selection Sort', 'Merge Sort'], answer: 2, whyPoints: ['التبديل البعيد في Selection Sort قد يبدّل ترتيب عناصر متساوية (مثل [4a, 4b, 1] → [1, 4b, 4a]).'] },
      { q: 'ما التعقيد المكاني (Auxiliary Space) لكل من Insertion و Selection و Bubble Sort؟', options: ['O(n)', 'O(log n)', 'O(1) (جميعها In-place)', 'O(n²)'], answer: 2, whyPoints: ['تعتمد الثلاثة على متغيرات مؤقتة قليلة فقط داخل نفس المصفوفة، لذا جميعها In-place بمساحة O(1).'] },
      { q: '[إثراء / Supplementary] ما التعقيد الزمني والمكاني لـ Merge Sort في أسوأ حالة؟', options: ['زمن O(n²) وذاكرة O(1)', 'زمن O(n log n) وذاكرة O(n)', 'زمن O(n log n) وذاكرة O(1)', 'زمن O(n) وذاكرة O(n)'], answer: 1, whyPoints: ['Merge Sort مضمون O(n log n) في كل الحالات لكنه يحتاج مصفوفة مساعدة بحجم O(n) أثناء الدمج.'] },
      { q: '[إثراء / Supplementary] ما الفكرة الأساسية التي يعتمد عليها Radix Sort؟', options: ['مقارنة كل عنصرين متجاورين', 'توزيع المفاتيح حسب الخانات (آحاد، عشرات، مئات) بفرز داخلي مستقر بدون مقارنات', 'تقسيم المصفوفة حول Pivot', 'بناء Max-Heap'], answer: 1, whyPoints: ['Radix Sort غير معتمد على المقارنات، بل يفرز خانة بخانة (LSD) مع الحفاظ على الاستقرار في كل مرحلة.'] },
      { q: '[إثراء / Supplementary] متى نلجأ إلى External Sorting؟', options: ['عندما تكون المصفوفة أقل من 10 عناصر', 'عندما يكون حجم البيانات أكبر من سعة الـ RAM فيُقسّم لأجزاء تُفرز ثم تُدمج', 'عندما تكون البيانات مرتبة بالفعل', 'لفرز الأرقام السالبة فقط'], answer: 1, whyPoints: ['الفرز الخارجي يفرز Chunks تسع الذاكرة الرئيسية ثم يدمجها من القرص الصلب.'] }
    ]
  };
})();
