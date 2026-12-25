/* Data Structures (CS213 / CS200) — Lecture 8: Searching Algorithms */
(function (root) {
  'use strict';

  root.DS_SLIDE_LESSONS = root.DS_SLIDE_LESSONS || {};
  root.DS_SLIDE_LESSONS['8'] = {
    id: '8',
    courseId: 'data-structure',
    badgeCode: 'CS213 · LEC 08',
    kicker: 'DATA STRUCTURES · LECTURE 08',
    title: 'المحاضرة 8: خوارزميات البحث (Search Algorithms)',
    subtitle: 'شرح تفصيلي سطر بسطر لكل سلايدات البحث: Sequential Search، Binary Search، البحث في BST، Interpolation Search، و Jump Search مع كشف الأخطاء البرمجية الحقيقية في السلايدات.',
    sourceFile: 'DS_Lec08_Searching.pdf',
    pdfPath: 'materials/ds/DS_Lec08_Searching.pdf',
    slideBasePath: 'materials/slides/ds-lec8',
    sections: [
      { id: 'seq', title: '1. Sequential Search', from: 1, to: 6 },
      { id: 'bin', title: '2. Binary Search', from: 7, to: 14 },
      { id: 'bst', title: '3. Binary Search Tree', from: 15, to: 19 },
      { id: 'interp', title: '4. Interpolation Search', from: 20, to: 22 },
      { id: 'jump', title: '5. Jump Search', from: 23, to: 25 }
    ],
    slides: [
      { num: 1, title: 'مقدمة المحاضرة 8: خوارزميات البحث', enTitle: 'Data structure CS 200 — Lecture 8: Search algorithms', explanation: ['المحاضرة الثامنة بتعرض 5 خوارزميات للبحث عن عنصر داخل مصفوفة أو شجرة، من الأبسط `O(n)` للأسرع `O(log n)` و`O(√n)`.'], notebook: { title: 'Lecture 8 Overview:', lines: [{ en: '5 searching algorithms: Sequential, Binary, BST, Interpolation, Jump.', ar: '5 خوارزميات بحث مرتبة حسب الأداء والشروط.' }] } },
      {
        num: 2, title: 'أجندة المحاضرة (Agenda)', enTitle: 'AGENDA',
        explanation: ['خمسة محاور مرتبة من البحث الخطي لحد البحث بالقفز:'],
        points: [
          { term: '8.1 Sequential Search', desc: 'بحث خطي `O(n)` يشتغل على مصفوفة مرتبة أو غير مرتبة.' },
          { term: '8.2 Binary Search', desc: 'بحث ثنائي `O(log₂ n)` — بيشترط مصفوفة مرتبة.' },
          { term: '8.3 Binary Search Tree (BST)', desc: 'البحث داخل شجرة بحث ثنائية.' },
          { term: '8.4 Interpolation Search', desc: 'نسخة محسّنة من Binary Search للبيانات الموزّعة بانتظام.' },
          { term: '8.5 Jump Search', desc: 'البحث بالقفز بحجم كتلة `B` على مصفوفة مرتبة.' }
        ],
        notebook: { title: 'Agenda:', lines: [{ en: 'Sequential -> Binary -> BST -> Interpolation -> Jump.', ar: 'تسلسلي ← ثنائي ← BST ← استيفاء ← قفز.' }] }
      },
      {
        num: 3, title: 'البحث التسلسلي (8.1 Sequential Search — O(N))', enTitle: '8.1 SEQUENTIAL SEARCH O(N)',
        explanation: ['أبسط خوارزمية بحث: بتبدأ من أول عنصر وتمشي واحد ورا التاني لحد ما تلاقي العنصر أو تخلص المصفوفة كلها.'],
        points: [
          { term: 'Begins at the beginning of the list/array and continues until the item is found or the entire list/array has been searched.', desc: 'تبدأ من البداية وتستمر حتى إيجاد العنصر أو انتهاء المصفوفة بالكامل — ميزتها إنها **مش بتشترط ترتيب البيانات**.' }
        ],
        notebook: { title: 'Sequential Search:', lines: [{ en: 'Linear scan from index 0; works on unsorted arrays; O(n).', ar: 'مسح خطي من البداية؛ يعمل على غير المرتب؛ التعقيد O(n).' }] }
      },
      {
        num: 4, title: 'كود LinSearch — احذر الخطأ البرمجي في السلايد!', enTitle: 'Sequential Search Code (Bug Alert!)',
        explanation: ['**فخ امتحان حقيقي في السلايد!** الكود حاطط `else return false;` **جوه** حلقة الـ `for`! ده معناه لو `x[0] != item` الدالة هتطلع فوراً بـ `false` ومش هتفحص باقي العناصر أصلاً! الصواب إنك تشيل سطر `else return false;` وتسيب `return false;` اللي بعد القفلة بتاعة الـ `for`.'],
        code: {
          label: 'كود السلايد الحرفي — لاحظ خطأ else return false',
          lang: 'C++',
          code: 'bool LinSearch(double x[], int n, double item) {\n  for (int i = 0; i < n; i++) {\n    if (x[i] == item) return true;\n    else return false; // BUG in slide! Remove this line\n  }\n  return false;\n}',
          lines: [
            { code: 'bool LinSearch(double x[], int n, double item) {', desc: 'دالة بحث خطي ترجع true لو العنصر موجود' },
            { code: 'for (int i = 0; i < n; i++) {', desc: 'مرّ على كل عناصر المصفوفة من 0 إلى n-1' },
            { code: 'if (x[i] == item) return true;', desc: 'لو لقيت العنصر ارجع true فوراً' },
            { code: 'else return false; // BUG in slide! Remove this line', desc: 'خطأ قاتل! يوقف البحث بعد أول عنصر فقط — احذف هذا السطر' },
            { code: 'return false;', desc: 'الصواب: ترجع false فقط بعد انتهاء الحلقة بالكامل دون إيجاد العنصر' }
          ]
        },
        examSpot: { tag: 'Real Code Bug!', items: [{ en: 'Removing "else return false;" inside the loop fixes LinSearch.', ar: 'سؤال كشف الأخطاء المضمون: وجود `else return false;` جوه الـ `for` بيخلي الدالة تفحص `x[0]` بس!' }] },
        notebook: { title: 'LinSearch Bug:', lines: [{ en: 'Bug: else return false inside loop exits at i=0!', ar: 'خطأ السلايد: else return false داخل الحلقة!' }] }
      },
      {
        num: 5, title: 'متوسط عدد المقارنات في Sequential Search', enTitle: 'Average Comparisons — Sequential Search',
        explanation: ['إثبات رياضي بسيط ومهم في الامتحان: في حالة وجود العنصر (Successful Search) لو كل الأماكن ليها نفس الاحتمال `1/n`:'],
        points: [
          { term: 'Sum of 1 + 2 + ... + n = n(n + 1) / 2', desc: 'مجموع الأعداد من `1` لـ `n` بيساوي `n(n + 1) / 2`.' },
          { term: 'Average comparisons (successful case) = (n + 1) / 2', desc: 'لما نقسم على `n` يطلع متوسط المقارنات **`(n + 1) / 2`** (يعني تقريباً نص المصفوفة ⇒ `O(n)`).' }
        ],
        examSpot: { tag: 'High-Frequency MCQ', items: [{ en: 'Sequential Search successful average = (n + 1) / 2 comparisons.', ar: 'احفظ القانون: متوسط المقارنات الناجحة = **`(n + 1) / 2`**.' }] },
        notebook: { title: 'Average Comparisons:', lines: [{ en: 'Successful avg = (n+1)/2; Unsuccessful = n comparisons.', ar: 'الناجح (n+1)/2، الفاشل n مقارنة.' }] }
      },
      { num: 6, title: 'ملخص بصري للبحث التسلسلي', enTitle: 'Sequential Search Summary', explanation: ['صورة توضح المقارنة العنصر تلو الآخر حتى إيجاد الهدف أو الوصول لنهاية المصفوفة.'], notebook: { title: 'Sequential Recap:', lines: [{ en: 'Best: O(1) (at index 0). Avg & Worst: O(n).', ar: 'الأفضل O(1)، المتوسط والأسوأ O(n).' }] } },
      {
        num: 7, title: 'البحث الثنائي (8.2 Binary Search — O(log₂ N))', enTitle: '8.2. BINARY SEARCH O(LOG2 N)',
        explanation: ['**أسرع بكتير** من البحث التسلسلي لما البيانات تكون **مرتبة**:'],
        points: [
          { term: 'A binary search looks for an item in a list using a divide-and-conquer strategy.', desc: 'استراتيجية **فرّق تسد (`Divide and Conquer`)** بتستبعد **نص المصفوفة** في كل مقارنة واحدة!' }
        ],
        notebook: { title: 'Binary Search Idea:', lines: [{ en: 'Divide-and-conquer search in O(log₂ n).', ar: 'استراتيجية فرّق تسد بتعقيد O(log₂ n).' }] }
      },
      {
        num: 8, title: 'شروط وخطوات Binary Search', enTitle: 'Binary Search Rules',
        explanation: ['أهم 5 قواعد في Binary Search (أول قاعدة هي الشرط الإجباري!):'],
        points: [
          { term: 'Assumes that the items in the array being searched are sorted.', desc: '**شرط إجباري:** المصفوفة لازم تكون **مرتبة (`sorted`)**!' },
          { term: 'Begins at the middle of the array.', desc: 'ابدأ بفحص العنصر اللي في **النص (`mid`)**.' },
          { term: 'If item < middle, the item won’t be in the second half.', desc: 'لو الهدف **أصغر** من `mid` ← استبعد النص اليمين كله.' },
          { term: 'Once again we examine the "middle" element.', desc: 'احسب `mid` جديد للنص المتبقي وافحصه.' },
          { term: 'Each comparison cuts in half the remaining portion of the array.', desc: 'كل مقارنة بتقسم نطاق البحث للنص بالظبط ⇒ **`O(log₂ n)`**.' }
        ],
        notebook: { title: 'Binary Search Precondition:', lines: [{ en: 'Array MUST be sorted! Cuts search space in half each step.', ar: 'لا بد أن تكون المصفوفة مرتبة؛ يقسم النطاق لنصفين كل خطوة.' }] }
      },
      { num: 9, title: 'مخطط توضيحي لـ Binary Search', enTitle: 'BINARY SEARCH Diagram', explanation: ['صورة توضح تقسيم المصفوفة عند `mid` وتجاهل نصفها في كل خطوة.'], notebook: { title: 'Binary Search Visual:', lines: [{ en: 'Discard half of remaining array after each comparison.', ar: 'استبعاد نصف النطاق بعد كل مقارنة.' }] } },
      {
        num: 10, title: 'معادلة حساب العنصر الأوسط (mid)', enTitle: 'BINARY SEARCH: MIDDLE ELEMENT',
        explanation: ['المعادلة المستخدمة لحساب الفهرس الأوسط بين `left` و`right`:'],
        points: [
          { term: 'mid = (left + right) / 2', desc: 'مؤشر الوسط بالقسمة الصحيحة. (وعملياً لتجنب overflow في الأرقام الضخمة: `left + (right - left) / 2`).' }
        ],
        notebook: { title: 'Mid Formula:', lines: [{ en: 'mid = (left + right) / 2.', ar: 'الوسط = (اليسار + اليمين) / 2.' }] }
      },
      {
        num: 11, title: 'كود دالة BinSearch بـ C++', enTitle: 'BINARY SEARCH Implementation',
        explanation: ['الكود الحرفي من السلايد مع شرح عربي جنب كل سطر (وموجود **محاكي تفاعلي خطوة بخطوة** تحت السلايد!).'],
        code: {
          label: 'كود السلايد — BinSearch',
          lang: 'C++',
          code: 'bool BinSearch(double list[], int n, double item, int& index) {\n  int left = 0;\n  int right = n - 1;\n  int mid;\n  while (left <= right) {\n    mid = (left + right) / 2;\n    if (item > list[mid]) { left = mid + 1; }\n    else if (item < list[mid]) { right = mid - 1; }\n    else {\n      item = list[mid];\n      index = mid;\n      return true;\n    }\n  }\n  return false;\n}',
          lines: [
            { code: 'int left = 0;', desc: 'بداية نطاق البحث (أول عنصر)' },
            { code: 'int right = n - 1;', desc: 'نهاية نطاق البحث (آخر عنصر)' },
            { code: 'while (left <= right) {', desc: 'استمر ما دام نطاق البحث لم ينتهِ' },
            { code: 'mid = (left + right) / 2;', desc: 'احسب موقع العنصر الأوسط' },
            { code: 'if (item > list[mid]) { left = mid + 1; }', desc: 'الهدف أكبر ← ابحث في النصف الأيمن فقط' },
            { code: 'else if (item < list[mid]) { right = mid - 1; }', desc: 'الهدف أصغر ← ابحث في النصف الأيسر فقط' },
            { code: 'index = mid;', desc: 'سجّل موقع العنصر في index (مرّر بالمرجع &)' },
            { code: 'return true;', desc: 'تم إيجاد العنصر بنجاح' },
            { code: 'return false;', desc: 'انتهى النطاق ولم نجد العنصر' }
          ],
          output: 'found at index = mid'
        },
        notebook: { title: 'BinSearch Pattern:', lines: [{ en: 'Loop while left <= right; update left=mid+1 or right=mid-1.', ar: 'استمر حتى left > right؛ حدّث الحدود حول mid.' }] }
      },
      { num: 12, title: 'مثال تتبع Binary Search (1)', enTitle: 'BINARY SEARCH: EXAMPLE', explanation: ['خطوة حساب `mid` الأول ومقارنة الهدف بالقيمة الوسطى.'], notebook: { title: 'BS Example 1:', lines: [{ en: 'Compute initial mid and compare target.', ar: 'حساب أول mid والمقارنة.' }] } },
      { num: 13, title: 'مثال تتبع Binary Search (2)', enTitle: 'BINARY SEARCH (CONT.)', explanation: ['تحديث `left = mid + 1` أو `right = mid - 1` لتقليص النطاق للنصف.'], notebook: { title: 'BS Example 2:', lines: [{ en: 'Shrink interval to remaining half.', ar: 'تقليص النطاق للنصف المتبقي.' }] } },
      { num: 14, title: 'مثال تتبع Binary Search (3)', enTitle: 'BINARY SEARCH (END)', explanation: ['الوصول للهدف أو انتهاء النطاق عندما `left > right`.'], notebook: { title: 'BS Example 3:', lines: [{ en: 'Stop on match or when left > right.', ar: 'التوقف عند التطابق أو انتهاء النطاق.' }] } },
      {
        num: 15, title: 'البحث في BST (8.3) — تنبيه خطأ كفاءة في السلايد!', enTitle: '8.3. BINARY SEARCH TREE O(LOG2 N)',
        explanation: ['**ملاحظة مهمة جداً:** رغم إن عنوان السلايد بيقول `O(log₂ n)`، الكود المكتوب جوه السلايد **لا يستفيد من خاصية الـ BST** (`<` و`>`)! هو بيعمل بحث شامل في **اليسار واليمين الاتنين** فكفاءته **`O(n)`**! الصواب إنك تقارن `if (id < root->data)` روح يسار فقط، و`else` روح يمين فقط.'],
        code: {
          label: 'كود السلايد الحرفي (يبحث في الفرعين O(n)!)',
          lang: 'C++',
          code: 'bool search(Node* root, int id) {\n  bool found = false;\n  if (root == NULL) return false;\n  if (root->data == id) {\n    cout << " The node is found " << endl;\n    found = true;\n  }\n  if (!found) found = search(root->left, id);\n  if (!found) found = search(root->right, id);\n  return found;\n}',
          lines: [
            { code: 'if (root == NULL) return false;', desc: 'حالة الإيقاف: وصلنا لفرع فارغ' },
            { code: 'if (root->data == id) {', desc: 'لو قيمة العقدة الحالية تساوي id المطلوب' },
            { code: 'found = true;', desc: 'سجّل إننا لقيناه' },
            { code: 'if (!found) found = search(root->left, id);', desc: 'يبحث يساراً بدون شرط (id < root->data)!' },
            { code: 'if (!found) found = search(root->right, id);', desc: 'يبحث يميناً أيضاً → التعقيد الفعلي O(n)!' }
          ]
        },
        examSpot: { tag: 'Code Critique', items: [{ en: 'Slide code visits both subtrees O(n) instead of using id < root->data for O(log n).', ar: 'كشف دقة: الكود ده `O(n)` مش `O(log n)` لأنه لم يختبر `id < root->data`!' }] },
        notebook: { title: 'BST Search Caveat:', lines: [{ en: 'True BST search checks id < root->data to skip half the tree.', ar: 'البحث الصحيح في BST يختار فرعاً واحداً فقط.' }] }
      },
      { num: 16, title: 'مخطط البحث في BST (1)', enTitle: 'BINARY SEARCH TREE (1)', explanation: ['صورة بداية البحث عند الجذر ومقارنة القيمة المطلوبة بـ `root->data`.'], notebook: { title: 'BST Visual 1:', lines: [{ en: 'Start at root.', ar: 'البداية من الجذر.' }] } },
      { num: 17, title: 'مخطط البحث في BST (2)', enTitle: 'BINARY SEARCH TREE (2)', explanation: ['صورة الانتقال للفرع الأيسر أو الأيمن حسب نتيجة المقارنة.'], notebook: { title: 'BST Visual 2:', lines: [{ en: 'Branch left if smaller, right if larger.', ar: 'التفرع يساراً أو يميناً.' }] } },
      { num: 18, title: 'مخطط البحث في BST (3)', enTitle: 'BINARY SEARCH TREE (3)', explanation: ['صورة تضييق نطاق البحث مستوى بمستوى.'], notebook: { title: 'BST Visual 3:', lines: [{ en: 'One step down per comparison.', ar: 'مستوى لأسفل كل مقارنة.' }] } },
      { num: 19, title: 'مخطط البحث في BST (4)', enTitle: 'BINARY SEARCH TREE (4)', explanation: ['صورة إيجاد العقدة المطلوبة أو الوصول إلى `NULL`.'], notebook: { title: 'BST Visual 4:', lines: [{ en: 'Found or hit NULL.', ar: 'إيجاد القيمة أو الوصول لـ NULL.' }] } },
      {
        num: 20, title: 'بحث الاستيفاء (8.4 Interpolation Search)', enTitle: '8.4. INTERPOLATION SEARCH',
        explanation: ['تطوير ذكي للـ Binary Search لما تكون البيانات **مرتبة** و**موزعة بانتظام (`equally distributed`)** — زي ما بتدور في القاموس على كلمة تبدأ بحرف "Z" فبتفتح آخره مش نصه!'],
        points: [
          { term: 'Improved variant of binary search that works on the probing position of the required value.', desc: 'نسخة محسّنة من Binary Search بتتوقع **مكان العنصر (`probe position`)** بدل ما تقسم من النص دايماً.' },
          { term: 'For this algorithm to work properly, the data collection should be sorted and equally distributed.', desc: '**شرطين للعمل بكفاءة:** البيانات تكون **مرتبة** و**موزعة بالتساوي/بانتظام** (`O(log log n)` في المتوسط).' }
        ],
        notebook: { title: 'Interpolation Search:', lines: [{ en: 'Requires sorted + uniformly distributed data. Probes estimated position.', ar: 'يتطلب ترتيباً وتوزيعاً منتظماً لتقدير موقع العنصر.' }] }
      },
      {
        num: 21, title: 'حساب موقع التوقع (Position Probing)', enTitle: 'POSITION PROBING IN INTERPOLATION SEARCH',
        explanation: ['بدل `mid = (low + high) / 2`، بنستخدم معادلة الاستيفاء الخطي لتقدير `pos` القريب من `target`:'],
        points: [
          { term: 'Finds a particular item by computing the probe position.', desc: 'بتحسب الموقع التقديري `pos` بنسبة بُعد `target` عن `arr[low]` مقارنة بالمدى الكلي `arr[high] - arr[low]`.' },
          { term: 'pos = low + ((high - low) / (arr[high] - arr[low])) * (target - arr[low])', desc: 'لو `target` قريب من البداية، `pos` بيطلع قريب من `low` فوراً.' }
        ],
        notebook: { title: 'Probe Formula:', lines: [{ en: 'pos = low + ((high-low)/(a[high]-a[low])) * (target-a[low]).', ar: 'معادلة الاستيفاء لتحديد pos.' }] }
      },
      {
        num: 22, title: 'خطوات خوارزمية Interpolation Search', enTitle: 'ALGORITHM — Interpolation Search',
        explanation: ['مواصلة حساب `pos` وتحديث `low` أو `high` لحد إيجاد `target` أو انتهاء النطاق.'],
        points: [
          { term: 'Mentioning the steps to search the target data value index using position probing.', desc: '1) احسب `pos`. 2) لو `arr[pos] == target` ارجع `pos`. 3) لو أصغر حدّث `low = pos + 1`، ولو أكبر حدّث `high = pos - 1`.' }
        ],
        notebook: { title: 'Interpolation Steps:', lines: [{ en: 'Probe pos -> match / shrink low or high -> repeat.', ar: 'توقع ← مقارنة ← تقليص النطاق.' }] }
      },
      {
        num: 23, title: 'البحث بالقفز (8.5 Jump Search)', enTitle: '8.5. JUMP SEARCH',
        explanation: ['حل وسط ممتاز بين Linear Search (`O(n)`) وBinary Search (`O(log n)`): بتقفز بخطوة **`B = √N`** وبعدين تعمل Linear Search جوه الكتلة الواحدة بس (`O(√N)`).'],
        points: [
          { term: 'Definition: Efficient algorithm to search for a value when we have an already sorted list.', desc: 'بيشترط قائمة **مرتبة** (`sorted`)!' },
          { term: 'Block size: B and list size: N. Step 1: Start from index 1.', desc: 'ابدأ من البداية واقفز بكتل حجمها `B` (الأمثل `B = √N`).' },
          { term: 'Step 2: Jump ahead by B elements: current = current + B (clamp to last position).', desc: 'اقفز `B` عناصر للأمام في كل مرة (ولو عديت الآخر ثبّت عند آخر عنصر).' },
          { term: 'Step 3: If element >= target, do Linear Search in [current - B .. current]; else jump again.', desc: 'ملاحظة: السلايد فيها خطأ مطبعي كاتب `<` بدل **`>=` / `>`** — زي ما السلايد 24 بتوضح صح، أول ما تلاقي عنصر **أكبر من أو يساوي** الهدف ارجع اعمل Linear Search في الكتلة دي!' },
          { term: 'Step 4: Exit. Element not found.', desc: 'لو وصلت للآخر وملقيتش العنصر، ارجع غير موجود.' }
        ],
        notebook: { title: 'Jump Search:', lines: [{ en: 'Requires sorted list. Optimal block B = √N => O(√N).', ar: 'قائمة مرتبة، حجم القفزة الأمثل √N والتعقيد O(√N).' }] }
      },
      {
        num: 24, title: 'مثال تتبع Jump Search على {1..9} للبحث عن 8', enTitle: 'Jump Search Example',
        explanation: ['التتبع الكامل من السلايد (`N = 9`, `B = √9 = 3`, الهدف = **`8`** — وموجود **محاكي تفاعلي خطوة بخطوة** بالأسفل!):'],
        points: [
          { term: 'Step 1: First 3 elements checked. Since 3 < 8, jump ahead.', desc: 'القفزة 1 عند `3`: بما إن `3 < 8` كمّل قفز.' },
          { term: 'Step 2: Next 3 elements checked. Since 6 < 8, jump ahead.', desc: 'القفزة 2 عند `6`: بما إن `6 < 8` كمّل قفز.' },
          { term: 'Step 3: Next 3 elements checked. Since 9 > 8, target lies in current boundary [7, 8, 9].', desc: 'القفزة 3 عند `9`: بما إن **`9 > 8`** ارجع اعمل Linear Search في `{7, 8, 9}` وتلاقي **`8`**!' }
        ],
        notebook: { title: 'Jump Example (target=8):', lines: [{ en: '3 < 8 (jump) -> 6 < 8 (jump) -> 9 > 8 (linear scan 7,8,9 => found 8!).', ar: 'اقفز 3 ← 6 ← 9 ثم ابحث خطياً في 7, 8, 9.' }] }
      },
      {
        num: 25, title: 'مقارنة ختامية بين خوارزميات البحث الخمسة', enTitle: 'Searching Algorithms Summary',
        explanation: ['جدول سريع يجمع كل خوارزميات المحاضرة الثامنة مع شرط الترتيب والتعقيد الزمني:'],
        complexity: {
          items: [
            { op: 'Sequential Search (unsorted ok)', time: 'Avg/Worst: O(n)', space: 'O(1)' },
            { op: 'Binary Search (sorted)', time: 'Worst: O(log₂ n)', space: 'O(1)' },
            { op: 'BST Search (balanced)', time: 'Avg: O(log₂ n)', space: 'Worst: O(n)' },
            { op: 'Interpolation Search (sorted+uniform)', time: 'Avg: O(log log n)', space: 'Worst: O(n)' },
            { op: 'Jump Search (sorted, B=√n)', time: 'Worst: O(√n)', space: 'O(1)' }
          ],
          note: 'الوحيدة اللي بتشتغل على بيانات **غير مرتبة** هي Sequential Search.'
        },
        notebook: { title: 'Lecture 8 Cheat Sheet:', lines: [{ en: 'Unsorted => Sequential O(n). Sorted => Binary O(log n), Jump O(√n).', ar: 'غير مرتب: تسلسلي. مرتب: ثنائي أو قفز أو استيفاء.' }] }
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
