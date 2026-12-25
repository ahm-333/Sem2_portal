/* Data Structures (CS213 / CS200) — Lecture 10: Hash Tables */
(function (root) {
  'use strict';

  root.DS_SLIDE_LESSONS = root.DS_SLIDE_LESSONS || {};
  root.DS_SLIDE_LESSONS['10'] = {
    id: '10',
    courseId: 'data-structure',
    badgeCode: 'CS213 · LEC 10',
    kicker: 'DATA STRUCTURES · LECTURE 10',
    title: 'المحاضرة 10: جداول التجزئة (Hash Tables)',
    subtitle: 'شرح تفصيلي سطر بسطر لكل سلايدات Hashing: الأساسيات، معالجة التصادم (Replacement, Linear Probing, Chaining)، الإدراج، البحث، الحذف (Tombstones)، وتطبيق C++ كامل بـ Chaining.',
    sourceFile: 'DS_Lec10_Hashing.pdf',
    pdfPath: 'materials/ds/DS_Lec10_Hashing.pdf',
    slideBasePath: 'materials/slides/ds-lec10',
    sections: [
      { id: 'intro', title: '1. مقدمة وأساسيات Hashing', from: 1, to: 11 },
      { id: 'collision', title: '2. معالجة التصادم (Collisions)', from: 12, to: 22 },
      { id: 'insert', title: '3. الإدراج ودالة Hash', from: 23, to: 28 },
      { id: 'search', title: '4. البحث عن مفتاح', from: 29, to: 35 },
      { id: 'delete', title: '5. الحذف (Tombstone) والملخص', from: 36, to: 40 },
      { id: 'impl', title: '6. كود C++ الكامل بـ Chaining', from: 41, to: 45 }
    ],
    slides: [
      { num: 1, title: 'مقدمة المحاضرة 10: جداول التجزئة (Hash Tables)', enTitle: 'Data Structure CS 200 — Hash Tables', explanation: ['المحاضرة العاشرة بتجاوب على سؤال: إزاي نخزن ونبحث ونحذف في **`O(1)`** تقريباً؟ الإجابة هي **Hash Tables**!'], notebook: { title: 'Lecture 10 Overview:', lines: [{ en: 'Hash Tables enable near O(1) insert, search, and delete using a hash function.', ar: 'جداول التجزئة تحقق بحث وإدراج وحذف بسرعة تقارب O(1).' }] } },
      {
        num: 2, title: 'أجندة المحاضرة (Agenda)', enTitle: 'Agenda',
        explanation: ['سبعة محاور متدرجة من الفكرة لتطبيق C++ الكامل:'],
        points: [
          { term: '1. Introduction to Hash Tables', desc: 'ليه بنحتاج جداول التجزئة.' },
          { term: '2. Hashing Basics', desc: 'مصفوفة السجلات والمفتاح (`key`).' },
          { term: '3. Collision Resolution', desc: 'Replacement و Open Addressing (Linear/Quadratic) و Chaining.' },
          { term: '4. Inserting New Record', desc: 'تحويل المفتاح لفهرس باستخدام `key % size`.' },
          { term: '5. Searching in a Hash Table', desc: 'تتبع البحث حتى التطابق أو خانة فارغة.' },
          { term: '6. Deleting a Record', desc: 'ليه مينفعش نسيب المكان فاضي عادي (`Tombstone`).' },
          { term: '7. Implementation Example', desc: 'كلاس `Hash` كامل في C++ باستخدام Chaining (`list<int>`).' }
        ],
        notebook: { title: 'Agenda:', lines: [{ en: 'Basics -> Collisions -> Insert -> Search -> Delete -> C++ Chaining Code.', ar: 'أساسيات ← تصادم ← إدراج ← بحث ← حذف ← كود C++.' }] }
      },
      { num: 3, title: 'فاصل: 10.1 Introduction', enTitle: '10.1. Introduction', explanation: ['بداية مدخل جداول التجزئة (`Hash Tables`).'], notebook: { title: 'Section 10.1:', lines: [{ en: 'Introduction to Hash Tables.', ar: 'مقدمة جداول التجزئة.' }] } },
      { num: 4, title: 'دور جداول التجزئة في التخزين والبحث', enTitle: 'Hash Tables', explanation: ['جداول التجزئة من أشهر الطرق لحل مشكلة **التخزين والبحث السريع (`storing/searching problem`)** بدل ما نضطر ندور في مصفوفة كاملة.'], notebook: { title: 'Why Hash Tables:', lines: [{ en: 'Common fast approach to storing and searching records.', ar: 'طريقة شائعة وسريعة للتخزين والبحث.' }] } },
      { num: 5, title: 'العمليات الأربع: search, delete, insert, access', enTitle: 'Hashing Operations', explanation: ['الهدف الأساسي من الـ Hashing إن كل العمليات دي (**insert, search, delete, access**) تكون سريعة جداً — متوسطة **`O(1)`**.'], notebook: { title: 'Core Ops:', lines: [{ en: 'insert, search, delete, access — average O(1).', ar: 'إدراج، بحث، حذف، وصول في متوسط O(1).' }] } },
      { num: 6, title: 'فكرة دالة التجزئة (Hash Function)', enTitle: 'Hashing', explanation: ['دالة رياضية بتاخد **المفتاح (`key`)** وتحوّله مباشرة إلى **فهرس (`index`)** داخل المصفوفة.'], notebook: { title: 'Hash Function:', lines: [{ en: 'Maps key -> array index.', ar: 'تحوّل المفتاح إلى فهرس في المصفوفة.' }] } },
      { num: 7, title: 'فاصل: 10.2 أساسيات Hashing', enTitle: '10.2. Hashing Basics', explanation: ['إزاي بيتكون الـ Hash Table من جوه خطوة بخطوة.'], notebook: { title: 'Section 10.2:', lines: [{ en: 'Hashing Basics.', ar: 'أساسيات التجزئة.' }] } },
      { num: 8, title: 'ما هو الـ Hash Table؟ (مصفوفة سجلات)', enTitle: 'What is a Hash Table ? (1)', explanation: ['أبسط شكل للـ Hash Table هو **مصفوفة من السجلات (`array of records`)**. في مثال المحاضرة المصفوفة حجمها **`701`** خانة (`[0]` لحد `[700]`) — لاحظ إن **`701` عدد أولي (`prime`)** لتقليل التصادمات!'], notebook: { title: 'Table Structure:', lines: [{ en: 'Array of 701 records indexed [0..700].', ar: 'مصفوفة سجلات حجمها 701 (عدد أولي).' }] } },
      { num: 9, title: 'حقل المفتاح (Key Field)', enTitle: 'What is a Hash Table ? (2)', explanation: ['كل سجل (`record`) جوه الجدول بيكون ليه حقل مميز اسمه **`key`** — في المثال هو رقم طويل اسمه `Number` (مثل `506643548`).'], notebook: { title: 'Key Field:', lines: [{ en: 'Each record has a unique key (e.g., Number = 506643548).', ar: 'لكل سجل مفتاح مميز يُحسب منه الفهرس.' }] } },
      { num: 10, title: 'استخدام المفتاح (معرّف الشخص)', enTitle: 'What is a Hash Table ? (3)', explanation: ['المفتاح ده ممكن يكون الرقم القومي أو رقم الطالب، وباقي السجل بيحمل البيانات المرتبطة بالشخص (الاسم، العنوان، إلخ).'], notebook: { title: 'Key & Record:', lines: [{ en: 'Key identifies the person; rest of record holds their data.', ar: 'المفتاح يميز السجل وباقي الحقول تحمل البيانات.' }] } },
      { num: 11, title: 'الخانات المشغولة والفارغة', enTitle: 'What is a Hash Table ? (4)', explanation: ['أثناء تشغيل الجدول، بعض الخانات فيها سجلات صالحة (`valid records`) وبعض الخانات لسه **فاضية (`empty`)** جاهزة لاستقبال عناصر جديدة.'], notebook: { title: 'Active vs Empty:', lines: [{ en: 'Some slots hold valid records; others remain empty.', ar: 'خانات بها بيانات وخانات أخرى فارغة.' }] } },
      { num: 12, title: 'فاصل: 10.3 معالجة التصادم (Collision Resolution)', enTitle: '10.3. Collision Resolution', explanation: ['إيه اللي يحصل لو مفتاحين مختلفين طلع لهم **نفس الـ hash value**؟ ده اسمه **تصادم (`Collision`)**!'], notebook: { title: 'Section 10.3:', lines: [{ en: 'Collision: two different keys map to the same index.', ar: 'التصادم: مفتاحان ينتجان نفس الفهرس.' }] } },
      {
        num: 13, title: 'الطرق الثلاث لحل التصادم', enTitle: 'How to resolve collisions?',
        explanation: ['السلايد بتلخص 3 طرق أساسية للتعامل مع التصادم:'],
        points: [
          { term: '1. REPLACEMENT', desc: 'استبدال العنصر القديم بالجديد (بسيط لكن بيضيع البيانات القديمة!).' },
          { term: '2. OPEN ADDRESSING (Linear probing / Quadratic probing)', desc: 'البحث عن خانة فاضية تانية جوه نفس المصفوفة (خطي `+1` أو تربيعي `+i²`).' },
          { term: '3. CHAINING', desc: 'كل خانة في المصفوفة تكون **Linked List** تشيل كل العناصر اللي حصل لها نفس الـ hash.' }
        ],
        examSpot: { tag: 'High-Frequency MCQ', items: [{ en: 'Open Addressing: Linear (+1) & Quadratic (+i²) probing | Chaining: linked list per bucket.', ar: 'احفظ التقسيمة دي: `Open Addressing` (Linear / Quadratic) مقابل **`Chaining`** (Linked List).' }] },
        notebook: { title: '3 Collision Methods:', lines: [{ en: 'Replacement | Open Addressing (Linear/Quadratic) | Chaining.', ar: 'الاستبدال | العنونة المفتوحة | التسلسل بالقوائم.' }] }
      },
      { num: 14, title: 'مثال التصادم عند [2] — Replacement (قبل)', enTitle: 'Collisions — Replacement (Before)', explanation: ['سجل جديد `701466868` حسبنا له hash طلع **`[2]`**، لكن الخانة `[2]` مشغولة بالفعل بسجل قديم `281942902`!'], notebook: { title: 'Replacement (Before):', lines: [{ en: 'New record 701466868 hashes to occupied slot [2].', ar: 'السجل الجديد يقع على خانة مشغولة [2].' }] } },
      { num: 15, title: 'مثال التصادم عند [2] — Replacement (بعد)', enTitle: 'Collisions — Replacement (After)', explanation: ['في طريقة **Replacement**، السجل الجديد بيكتب فوق القديم و**بيمسحه** (وده طبعاً مش مناسب لمعظم قواعد البيانات الحقيقية).'], notebook: { title: 'Replacement (After):', lines: [{ en: 'Overwrites the old record (data loss!).', ar: 'يكتب فوق القديم مما يضيع البيانات.' }] } },
      { num: 16, title: 'مثال Linear Probing (الخطوة 1: تصادم عند [2])', enTitle: 'Linear Probing — Step 1', explanation: ['بنحاول ندخّل السجل `701466868` عند `[2]` بس لقينا الخانة مشغولة (`collision`).'], notebook: { title: 'Linear Probing 1:', lines: [{ en: 'Try index [2] -> occupied!', ar: 'المحاولة عند [2] ← مشغولة.' }] } },
      { num: 17, title: 'مثال Linear Probing (الخطوة 2: فحص [2] → تحرك)', enTitle: 'Linear Probing — Step 2', explanation: ['القاعدة في **Linear Probing**: لما يحصل تصادم، اتحرك خطوة واحدة للأمام (`+1`) لحد ما تلاقي خانة فاضية.'], notebook: { title: 'Linear Probing 2:', lines: [{ en: 'Move forward +1 when collision occurs.', ar: 'تحرك خانة للأمام عند التصادم.' }] } },
      { num: 18, title: 'مثال Linear Probing (الخطوة 3: فحص [3] مشغول)', enTitle: 'Linear Probing — Step 3', explanation: ['الخانة `[3]` مشغولة (`580625685`)، فبنكمل تحرك خطوة كمان للأمام.'], notebook: { title: 'Linear Probing 3:', lines: [{ en: 'Slot [3] occupied -> keep probing.', ar: '[3] مشغولة ← استمر.' }] } },
      { num: 19, title: 'مثال Linear Probing (الخطوة 4: فحص [4] مشغول)', enTitle: 'Linear Probing — Step 4', explanation: ['الخانة `[4]` كمان مشغولة (`155778322`)، فنتحرك للخانة `[5]`.'], notebook: { title: 'Linear Probing 4:', lines: [{ en: 'Slot [4] occupied -> check [5].', ar: '[4] مشغولة ← افحص [5].' }] } },
      { num: 20, title: 'مثال Linear Probing (الخطوة 5: التخزين في [5]!)', enTitle: 'Linear Probing — Step 5', explanation: ['أخيراً الخانة **`[5]`** فاضية! بنخزّن فيها السجل الجديد `701466868`. (عيب الطريقة دي هو **Primary Clustering**: تكتّل العناصر جنب بعض).'], notebook: { title: 'Linear Probing 5:', lines: [{ en: 'First empty slot [5] stores the new record.', ar: 'تم التخزين في أول خانة فارغة [5].' }] } },
      { num: 21, title: 'مثال Chaining (الخطوة 1: تصادم عند [2])', enTitle: 'Chaining — Step 1', explanation: ['نفس السجل `701466868` طلع hash value بتاعه `[2]` المشغولة مسبقاً.'], notebook: { title: 'Chaining 1:', lines: [{ en: 'Hash value is [2], which already has a record.', ar: 'التصادم عند الخانة [2].' }] } },
      { num: 22, title: 'مثال Chaining (الخطوة 2: الربط كـ Linked List)', enTitle: 'Chaining — Step 2', explanation: ['بدل ما ندور على خانة تانية في المصفوفة، **Chaining** بتربط السجل الجديد `701466868` كعقدة جديدة جوه الـ Linked List اللي عند الخانة `[2]`.'], notebook: { title: 'Chaining 2:', lines: [{ en: 'Append colliding record to the linked list at bucket [2].', ar: 'إضافة السجل للقائمة المتصلة في الخانة [2].' }] } },
      { num: 23, title: 'فاصل: 10.4 إدراج سجل جديد (Inserting)', enTitle: '10.4. Inserting a New Record', explanation: ['الخطوات العملية لتحويل `key` إلى فهرس وإدراج السجل في الجدول.'], notebook: { title: 'Section 10.4:', lines: [{ en: 'Converting key to array index via hash function.', ar: 'تحويل المفتاح لفهرس وإدراج السجل.' }] } },
      { num: 24, title: 'تحويل المفتاح إلى Hash Value', enTitle: 'Inserting a New Record (1)', explanation: ['عشان تدرج أي سجل جديد، لازم نحوّل المفتاح (`key`) لفهرس داخل حدود المصفوفة — الرقم الناتج اسمه **`hash value`**.'], notebook: { title: 'Hash Value:', lines: [{ en: 'hash value = array index computed from the key.', ar: 'قيمة التجزئة هي فهرس التخزين في المصفوفة.' }] } },
      { num: 25, title: 'دالة باقي القسمة (Modulo): key mod 701', enTitle: 'Inserting — Modulo Hash Function', explanation: ['أشهر طريقة هي باقي القسمة على حجم الجدول: **`Number mod 701`**. السؤال: كام ناتج `580625685 mod 701`؟'], notebook: { title: 'Modulo Formula:', lines: [{ en: 'index = key % tableSize (guarantees 0..size-1).', ar: 'الفهرس = باقي القسمة على حجم الجدول.' }] } },
      { num: 26, title: 'نتيجة الحساب: 580625685 mod 701 = 3', enTitle: 'Inserting — Computed Index', explanation: ['ناتج باقي القسمة هو **`3`** بالظبط! يبقى مكان السجل المفترض هو **`[3]`**.'], notebook: { title: 'Example Hash:', lines: [{ en: '580625685 % 701 = 3.', ar: 'ناتج المثال = 3.' }] } },
      { num: 27, title: 'توجيه السجل إلى الخانة [3]', enTitle: 'Inserting — Placing Record', explanation: ['النظام بيتوجه مباشرة للخانة `[3]` في زمن `O(1)` بدون أي بحث!'], notebook: { title: 'Direct Indexing:', lines: [{ en: 'Jump directly to slot [3] in O(1).', ar: 'انتقال مباشر للخانة [3] في O(1).' }] } },
      { num: 28, title: 'اكتمال الإدراج في [3]', enTitle: 'Inserting — Completed', explanation: ['تم تخزين `580625685` بنجاح داخل `[3]`.'], notebook: { title: 'Insert Complete:', lines: [{ en: 'Record stored at table[3].', ar: 'تم التخزين في [3].' }] } },
      { num: 29, title: 'فاصل: 10.5 البحث عن مفتاح (Searching)', enTitle: '10.5. Searching for a Key', explanation: ['إزاي نلاقي سجل عن طريق مفتاحه حتى لو كان اتحرك بسبب تصادم (`Linear Probing`).'], notebook: { title: 'Section 10.5:', lines: [{ en: 'Searching with linear probing.', ar: 'البحث داخل جدول التجزئة.' }] } },
      { num: 30, title: 'سرعة البحث في Hash Table', enTitle: 'Searching Overview', explanation: ['الميزة الكبرى إننا مش بنفحص الجدول من `0` لـ `700`؛ بنبدأ من الـ hash value مباشرة!'], notebook: { title: 'Fast Lookup:', lines: [{ en: 'Start at hash(key) instead of index 0.', ar: 'نبدأ مباشرة من hash(key).' }] } },
      { num: 31, title: 'البحث الخطوة 1: احسب hash(701466868) = [2]', enTitle: 'Searching — Step 1', explanation: ['حسبنا `hash(701466868) = [2]`؛ فحصنا `[2]` لقينا سجل تاني (`Not me.`).'], notebook: { title: 'Search Step 1:', lines: [{ en: 'Check [2] -> mismatch -> move forward.', ar: 'فحص [2] ← غير مطابق ← تحرك.' }] } },
      { num: 32, title: 'البحث الخطوة 2: فحص [3] → Not me', enTitle: 'Searching — Step 2', explanation: ['نكمّل لقدام للخانة `[3]`؛ مش هو السجل المطلوب (`Not me.`).'], notebook: { title: 'Search Step 2:', lines: [{ en: 'Check [3] -> mismatch.', ar: 'فحص [3] ← غير مطابق.' }] } },
      { num: 33, title: 'البحث الخطوة 3: فحص [4] → Not me', enTitle: 'Searching — Step 3', explanation: ['نكمّل لقدام للخانة `[4]`؛ برضو مش هو (`Not me.`).'], notebook: { title: 'Search Step 3:', lines: [{ en: 'Check [4] -> mismatch.', ar: 'فحص [4] ← غير مطابق.' }] } },
      { num: 34, title: 'البحث الخطوة 4: فحص [5] → Yes!', enTitle: 'Searching — Step 4', explanation: ['في الخانة **`[5]`** لقينا السجل **`701466868`** بالظبط! (`Yes!`). ولو كنا قابلنا خانة فاضية تماماً قبل ما نلاقيه، كنا هنوقف ونرجع `Not Found`.'], notebook: { title: 'Search Step 4:', lines: [{ en: 'Found at [5]! Stop if you hit a never-used empty spot.', ar: 'تم إيجاده في [5].' }] } },
      { num: 35, title: 'إرجاع/نسخ بيانات السجل بعد إيجاده', enTitle: 'Searching — Result Copied', explanation: ['لما نلاقي السجل المطلوب، بننسخ بياناته أو نرجعها للبرنامج فوراً.'], notebook: { title: 'Return Record:', lines: [{ en: 'Copy/return matched record data.', ar: 'إرجاع بيانات السجل المطابق.' }] } },
      { num: 36, title: 'فاصل: 10.6 حذف سجل (Deleting a Record)', enTitle: '10.6. Deleting a record', explanation: ['أهم فكرة امتحان في محاضرة الـ Hashing كلها: **إزاي نحذف من جدول بيستخدم Open Addressing من غير ما نبوظ البحث!**'], notebook: { title: 'Section 10.6:', lines: [{ en: 'Safe deletion in open-addressed hash tables.', ar: 'الحذف الآمن في جداول العنونة المفتوحة.' }] } },
      { num: 37, title: 'الحذف — طلب حذف سجل من وسط سلسلة تصادم', enTitle: 'Deleting a Record (1)', explanation: ['افترض عايزين نحذف السجل اللي في `[3]` بينما في سجل تاني (`701466868`) كان محطوط في `[5]` بعد ما عدّى على `[3]`.'], notebook: { title: 'Delete Request:', lines: [{ en: 'Deleting a slot that lies on another key’s probe chain.', ar: 'حذف عنصر يقع على مسار بحث عنصر آخر.' }] } },
      { num: 38, title: 'تحذير خطير: لا تترك الخانة كـ Empty عادية!', enTitle: 'Deleting a Record (2)', explanation: ['لو مسحنا `[3]` وخليناها **خانة فاضية عادية (`empty`)**، لما حد يبحث عن `701466868` هيبدأ عند `[2]` ← يروح `[3]` ← يلاقيها فاضية فيفتكر إن العنصر **مش موجود** رغم إنه قاعد في `[5]`!'], notebook: { title: 'Never Leave Ordinary Empty:', lines: [{ en: 'Leaving an ordinary empty spot breaks future searches!', ar: 'تركها فارغة عادية يكسر البحث عن العناصر اللاحقة.' }] } },
      {
        num: 39, title: 'الحل: علامة خاصة (Tombstone / Deleted Marker)', enTitle: 'Deleting a Record (3)',
        explanation: ['بنحط علامة خاصة (`previously used / deleted / Tombstone`) في الخانة المحذوفة!'],
        points: [
          { term: 'The location must be marked in some special way so that a search can tell that the spot used to have something in it.', desc: 'لما البحث يشوف العلامة دي: **بيعدّيها ويكمّل** (مش بيوقف كأنها فاضية)! ولما الإدراج يشوفها: **يقدر يعيد استخدامها**.' }
        ],
        examSpot: { tag: 'Exam Classic!', items: [{ en: 'Mark deleted slots with a special marker (Tombstone) so searches don’t stop prematurely.', ar: 'سؤال نظري مضمون: ليه بنعلم الخانة المحذوفة بعلامة خاصة؟ عشان البحث ميكسرش ويكمّل فحص اللي بعدها!' }] },
        notebook: { title: 'Tombstone Marker:', lines: [{ en: 'Mark deleted slot as "previously used" so search continues.', ar: 'علّم الخانة المحذوفة كـ "كانت مستخدمة" ليكمل البحث.' }] }
      },
      {
        num: 40, title: 'ملخص المحاضرة العاشرة (Summary)', enTitle: 'Summary',
        explanation: ['الخمس قواعد الأساسية اللي السلايد جمعتهم قبل الكود:'],
        points: [
          { term: 'Hash tables store a collection of records with keys.', desc: 'جداول التجزئة تخزن سجلات بمفاتيح.' },
          { term: 'The location of a record depends on the hash value of the key.', desc: 'موقع السجل يُحدد من `hash(key)`.' },
          { term: 'When a collision occurs, the next available location is used.', desc: 'عند التصادم في Linear Probing نستخدم الخانة المتاحة التالية.' },
          { term: 'Searching for a particular key is generally quick.', desc: 'البحث سريع جداً عموماً (`O(1)` في المتوسط).' },
          { term: 'When an item is deleted, mark the location specially so searches know it used to be used.', desc: 'عند الحذف نضع علامة خاصة (`Tombstone`).' }
        ],
        notebook: { title: 'Lecture 10 Summary:', lines: [{ en: 'Hash -> Collision handling -> Fast search -> Tombstone delete.', ar: 'ملخص خطوات Hash Table.' }] }
      },
      { num: 41, title: 'فاصل: 10.7 تطبيق عملي بـ C++ (Chaining)', enTitle: '10.7. Implementation Example', explanation: ['كلاس `Hash` كامل في C++ بيستخدم **`Chaining`** عن طريق مصفوفة من `std::list<int>`.'], notebook: { title: 'Section 10.7:', lines: [{ en: 'Complete C++ Hash Table with Separate Chaining.', ar: 'تطبيق C++ كامل بطريقة Chaining.' }] } },
      {
        num: 42, title: 'كود كلاس Hash والـ Constructor', enTitle: 'Hash Class & Constructor',
        explanation: ['الجزء الأول من الكود الحرفي في السلايد: تعريف الكلاس ودالة التجزئة `x % BUCKET` والـ Constructor.'],
        code: {
          label: 'كود السلايد (1/3) — class Hash',
          lang: 'C++',
          code: '#include<bits/stdc++.h>\nusing namespace std;\nclass Hash {\n  int BUCKET;\n  list<int>* table;\npublic:\n  Hash(int V);\n  void insertItem(int x);\n  void deleteItem(int key);\n  int hashFunction(int x) { return (x % BUCKET); }\n  void displayHash();\n};\nHash::Hash(int b) {\n  this->BUCKET = b;\n  table = new list<int>[BUCKET];\n}',
          lines: [
            { code: 'int BUCKET;', desc: 'عدد الخانات (buckets) في الجدول' },
            { code: 'list<int>* table;', desc: 'مؤشر لمصفوفة من Linked Lists (Chaining)' },
            { code: 'int hashFunction(int x) { return (x % BUCKET); }', desc: 'دالة التجزئة: باقي قسمة المفتاح على BUCKET' },
            { code: 'table = new list<int>[BUCKET];', desc: 'حجز BUCKET قائمة متصلة في الذاكرة' }
          ]
        },
        notebook: { title: 'Hash Class:', lines: [{ en: 'Array of list<int> buckets indexed by x % BUCKET.', ar: 'مصفوفة قوائم مفهرسة بـ x % BUCKET.' }] }
      },
      {
        num: 43, title: 'كود دوال insertItem و deleteItem و displayHash', enTitle: 'Hash Methods Implementation',
        explanation: ['الجزء التاني من الكود الحرفي: الإدراج بـ `push_back`، الحذف بالبحث بـ iterator ثم `erase`، والعرض بـ `-->`.'],
        code: {
          label: 'كود السلايد (2/3) — العمليات الثلاث',
          lang: 'C++',
          code: 'void Hash::insertItem(int key) {\n  int index = hashFunction(key);\n  table[index].push_back(key);\n}\nvoid Hash::deleteItem(int key) {\n  int index = hashFunction(key);\n  list<int>::iterator i;\n  for (i = table[index].begin(); i != table[index].end(); i++) {\n    if (*i == key) break;\n  }\n  if (i != table[index].end()) table[index].erase(i);\n}\nvoid Hash::displayHash() {\n  for (int i = 0; i < BUCKET; i++) {\n    cout << i;\n    for (auto x : table[i]) cout << " --> " << x;\n    cout << endl;\n  }\n}',
          lines: [
            { code: 'int index = hashFunction(key);', desc: 'احسب رقم الـ bucket الخاص بالمفتاح' },
            { code: 'table[index].push_back(key);', desc: 'أضف المفتاح في نهاية القائمة الخاصة بهذا الـ bucket' },
            { code: 'for (i = table[index].begin(); i != table[index].end(); i++) {', desc: 'ابحث عن المفتاح جوه قائمة الـ bucket' },
            { code: 'if (*i == key) break;', desc: 'توقف أول ما تلاقي المفتاح' },
            { code: 'if (i != table[index].end()) table[index].erase(i);', desc: 'لو موجود امسحه من القائمة' },
            { code: 'for (auto x : table[i]) cout << " --> " << x;', desc: 'اطبع كل عناصر القائمة بفاصل -->' }
          ]
        },
        notebook: { title: 'Chaining Methods:', lines: [{ en: 'Insert: push_back O(1). Delete: find in list & erase.', ar: 'الإدراج push_back والحذف erase بعد البحث في القائمة.' }] }
      },
      {
        num: 44, title: 'الدالة main() وتشغيل المثال {15, 11, 27, 8, 12}', enTitle: 'Hash Table main()',
        explanation: ['تجربة عملية بحجم **`BUCKET = 7`** وإدراج **`{15, 11, 27, 8, 12}`** ثم حذف **`12`** (وموجود **محاكي تفاعلي خطوة بخطوة** بالأسفل!).'],
        code: {
          label: 'كود السلايد (3/3) — main()',
          lang: 'C++',
          code: 'int main() {\n  int a[] = {15, 11, 27, 8, 12};\n  int n = sizeof(a) / sizeof(a[0]);\n  Hash h(7);\n  for (int i = 0; i < n; i++)\n    h.insertItem(a[i]);\n  h.deleteItem(12);\n  h.displayHash();\n  return 0;\n}',
          lines: [
            { code: 'int a[] = {15, 11, 27, 8, 12};', desc: 'المفاتيح: 15%7=1، 11%7=4، 27%7=6، 8%7=1 (تصادم!)، 12%7=5' },
            { code: 'Hash h(7);', desc: 'إنشاء جدول بـ 7 خانات (0..6)' },
            { code: 'h.insertItem(a[i]);', desc: 'إدراج الخمسة عناصر (15 و8 هيتشاركوا bucket 1)' },
            { code: 'h.deleteItem(12);', desc: 'حذف العنصر 12 من bucket 5' },
            { code: 'h.displayHash();', desc: 'طباعة الجدول النهائي بعد الحذف' }
          ],
          output: '0\n1 --> 15 --> 8\n2\n3\n4 --> 11\n5\n6 --> 27'
        },
        notebook: { title: 'Hash Trace Output:', lines: [{ en: 'Bucket 1: 15 --> 8 | Bucket 4: 11 | Bucket 5: empty (12 deleted) | Bucket 6: 27.', ar: '15 و8 تصادما في bucket 1؛ و12 اتحذف من bucket 5.' }] }
      },
      { num: 45, title: 'مخرجات البرنامج وختام المقرر', enTitle: 'Output — End of Course', explanation: ['صورة شاشة المخرجات النهائية (`1 --> 15 --> 8`, `4 --> 11`, `6 --> 27`). مبروك كده خلصت **كل الـ 10 محاضرات** في مادة Data Structures بالكامل!'], notebook: { title: 'Course Complete:', lines: [{ en: 'All 10 lectures of CS213 / CS200 covered completely!', ar: 'تم تغطية جميع المحاضرات العشر بالكامل.' }] } }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
