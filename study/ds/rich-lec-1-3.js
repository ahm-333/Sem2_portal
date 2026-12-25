/* Deep CS200 study overlay for Lectures 1–3 (Arrays & Templates, Linked Lists, Recursion).
 * Loaded before native-data.js; preserves all 450 slide captions and 78 group boundaries.
 */
(function () {
  'use strict';
  const R = (window.DSRichContent = window.DSRichContent || {});

  /* =========================================================================
   * LECTURE 1: Introduction, ADT, Arrays (1D/2D/3D) & C++ Templates (9 groups)
   * ========================================================================= */
  R['1'] = {
    groups: [
      {
        explain: [
          'الـ Abstract Data Type (ADT) هو «عقد سلوكي» بيوصف البيانات والعمليات المسموحة عليها (زي push/pop في Stack أو enqueue/dequeue في Queue) من غير ما يفرض عليك هتخزنها إزاي في الذاكرة. الفصل ده بيسمّوه Encapsulation / Data Abstraction.',
          'نفس الـ ADT ممكن يتنفّذ بـ Array (ذاكرة متجاورة، حجم ثابت أو ديناميكي) أو بـ Linked List (عقد متفرقة مربوطة بمؤشرات). الكود اللي بيستخدم الـ ADT ما بيتغيرش طالما الـ Interface واحد، لكن الـ Time & Space Complexity هما اللي بيفرقوا.'
        ],
        points: [
          { term: 'ADT vs Data Structure', desc: 'الـ ADT يحدد «ماذا تفعل» (Logical View + Operations)، أما الـ Data Structure فيحدد «كيف تُخزَّن وتُنفَّذ» في الذاكرة (Implementation).' },
          { term: 'Implementation Independence', desc: 'تغيير التنفيذ الداخلي من Array إلى Linked List لا يغيّر منطق العمليات (مثل LIFO في Stack أو FIFO في Queue).' },
          { term: 'Efficiency Trade-off', desc: 'الـ Array يعطي Random Access في O(1) لكن الإدراج في الوسط O(n)؛ الـ Linked List يعطي إدراج في البداية O(1) لكن الوصول بالـ index بياخد O(n).' }
        ],
        easyGuide: {
          title: 'الفهم السريع: الـ ADT زي دركسيون العربية',
          analogy: 'أنت كسائق (مستخدم الـ ADT) بتتعامل مع الدركسيون والبنزين والفرامل (الـ Interface). مش فارق معاك الموتور بنزين ولا كهرباء (الـ Implementation) طالما نفس الدوسة بتدي نفس السلوك.',
          steps: [
            'اسأل نفسك: هل الجملة بتتكلم عن «سلوك ومنطق» (زي LIFO)؟ يبقى ده ADT.',
            'هل الجملة بتتكلم عن «مؤشرات أو مصفوفة وحجم ذاكرة»؟ يبقى ده Data Structure / Implementation.',
            'في الامتحان: لو قالك «Stack must be implemented using Array» الإجابة False فوراً.'
          ],
          shortcut: 'ADT = What (السلوك والعمليات) | Data Structure = How (التخزين والتنفيذ).'
        },
        notebook: [
          { en: 'ADT specifies data + operations, hiding memory representation.', ar: 'الـ ADT يحدد نوع البيانات والعمليات فقط ويخفي تفاصيل التخزين في الذاكرة.' },
          { en: 'One ADT → multiple possible implementations (Array, Linked List).', ar: 'الـ ADT الواحد له أكثر من تنفيذ ممكن بنفس الواجهة الخارجية.' }
        ],
        depth: {
          title: 'عمق الامتحان: ليه التفرقة بين ADT و Implementation بتيجي في T/F؟',
          paragraphs: [
            'أكتر فخ بيتكرر إن السؤال يربط نوع بيانات منطقي بطريقة تخزين واحدة (مثلاً: Queue لازم Array، أو Linked List مش Linear). القاعدة الذهبية: الـ ADT يصف السلوك فقط، والـ Data Structure هو الأداة اللي بتنفّذ السلوك ده في C++.',
            'اختبر فهمك: هل الـ Stack لازم يتنفّذ بمصفوفة؟ لأ، ممكن بـ Singly Linked List عن طريق الإضافة والحذف من head، والشرط الوحيد هو مبدأ LIFO.'
          ],
          formula: 'ADT = (Domain of Values, Set of Operations)  ≠  Physical Memory Layout'
        },
        enPoints: ['ADT defines logical behavior and allowed operations without fixing storage.', 'Same ADT can be implemented via Array or Linked List with different Big-O trade-offs.']
      },
      {
        explain: [
          'هياكل البيانات بتتقسم أولاً لـ Primitive (زي int, float, char, bool) و Non-Primitive. والـ Non-Primitive بتتقسم لـ Linear (عناصرها مرتبة في تسلسل منطقي واحد: Array, Linked List, Stack, Queue) و Non-Linear (علاقات هرمية أو شبكية: Trees, Graphs).',
          'الفرق الجوهري إن «Linear» معناها ترتيب منطقي (كل عنصر له سابق واحد وتالي واحد ما عدا الأول والأخير)، ومش شرط أبداً يكونوا جنب بعض في الـ RAM؛ عشان كده Linked List تُعتبر Linear رغم إن عقدها متفرقة في الـ Heap.'
        ],
        points: [
          { term: 'Primitive vs Non-Primitive', desc: 'الـ Primitive تخزّن قيمة واحدة أساسية مباشرة؛ الـ Non-Primitive تجمع عدة قيم بعلاقات محددة.' },
          { term: 'Linear Data Structures', desc: 'Array, Linked List, Stack, Queue — ترتيب منطقي متتابع، ومرور واحد (Single Run) يغطي كل العناصر.' },
          { term: 'Non-Linear Data Structures', desc: 'Trees (علاقة أب وابن هرمية) و Graphs (علاقة شبكية متعددة المسارات).' }
        ],
        easyGuide: {
          title: 'إزاي تصنّف أي Data Structure في 3 ثواني؟',
          analogy: 'الـ Linear زي طابور العيش أو قطر (عربة ورا عربة)، أما الـ Non-Linear فزي شجرة العيلة (Tree) أو خريطة المترو (Graph).',
          steps: [
            'هل كل عنصر مرتبط بعنصر واحد قبله وواحد بعده منطقياً؟ → Linear.',
            'هل العنصر الواحد ممكن يتفرع لأكتر من عنصر أو يعمل دورات؟ → Non-Linear.',
            'تذكّر: Static (حجم ثابت وقت Compile زي Array) vs Dynamic (يتغير وقت Runtime زي Linked List/Vector).'
          ],
          shortcut: 'Linked List = Linear + Dynamic | Array = Linear + Static (العادية) | Tree/Graph = Non-Linear.'
        },
        notebook: [
          { en: 'Linearity is a logical ordering property, not physical contiguity.', ar: 'الخطية خاصية ترتيب منطقي وليست شرط تجاور في الذاكرة الفيزيائية.' },
          { en: 'Static vs Dynamic: compile-time fixed size vs runtime growth.', ar: 'الثابت يُحدد حجمه وقت الترجمة، والديناميكي ينمو ويتقلص وقت التشغيل.' }
        ],
        depth: {
          title: 'عمق الامتحان: خريطة التصنيف الكاملة',
          paragraphs: [
            'انتبه للفخ المشهور: Linked List هي Linear Data Structure لأنها تتبع تسلسل منطقي عبر مؤشر next، حتى لو العناوين في الذاكرة غير متجاورة. في المقابل الـ Array خطية ومتجاورة معاً.',
            'اختبر فهمك: هل Tree تعتبر Linear؟ لأ، لأن العقدة الواحدة لها أكثر من طفل (تفرّع هرمي).'
          ],
          formula: 'Data Structures → Primitive (int, char, bool) | Non-Primitive → Linear (Array, List, Stack, Queue) + Non-Linear (Tree, Graph)'
        },
        enPoints: ['Primitive types hold atomic values; non-primitive structures organize collections.', 'Linear means sequential logical order (Array, List, Stack, Queue); non-linear means hierarchical/networked (Tree, Graph).']
      },
      {
        explain: [
          'المصفوفة أحادية البُعد (1D Array) في C++ بتحجز بلوك متجاور (Contiguous Memory) لعناصر من نفس النوع. الفهرسة بتبدأ من 0 وتنتهي عند n-1، وده بيخلي الوصول لأي عنصر a[i] يتم بمعادلة حسابية واحدة في O(1).',
          'C++ لا تفحص حدود المصفوفة تلقائياً (No Bounds Checking)، يعني الوصول لـ a[n] أو a[-1] مش بيطلع Compile Error لكنه بيعمل Undefined Behavior وبيقرأ أو يبوظ ذاكرة مجاورة.'
        ],
        points: [
          { term: '0-Based Indexing', desc: 'للمصفوفة int a[n] الفهارس الصالحة هي 0..n-1 فقط؛ a[n] خارج الحدود.' },
          { term: 'O(1) Direct Access', desc: 'حساب العنوان يتم بعملية ضرب وجمع واحدة: Address(a[i]) = Base + i × sizeof(type).' },
          { term: 'Access vs Search', desc: 'قراءة a[i] تكلفتها O(1)، لكن البحث عن قيمة معينة بدون معرفة الـ index تكلفته O(n).' }
        ],
        easyGuide: {
          title: 'قانون عنوان الـ 1D Array',
          analogy: 'تخيّل شقق في دور واحد أرقامها 0, 1, 2, 3 وكل شقة عرضها 4 متر؛ لو عارف بداية الدور فين، هتوصل لشقة رقم i بعملية حسابية واحدة من غير ما تخبط على الشقق اللي قبلها.',
          steps: [
            'حدّد Base Address (عنوان أول عنصر a[0]).',
            'اضرب الـ index المطلوب i في حجم العنصر بالبايت (مثلاً sizeof(int) = 4).',
            'اجمع الناتج على Base → ده عنوان a[i] المباشر في O(1).'
          ],
          shortcut: 'Address(a[i]) = Base + i * sizeof(T) | آخر index = n - 1.'
        },
        notebook: [
          { en: '1D Array stores homogeneous elements in contiguous memory.', ar: 'المصفوفة تخزّن عناصر من نفس النوع في مواقع ذاكرة متجاورة.' },
          { en: 'Address(a[i]) = Base + i * sizeof(T) → O(1) random access.', ar: 'حساب عنوان العنصر مباشر في زمن ثابت O(1).' }
        ],
        depth: {
          title: 'عمق الامتحان: حساب العنوان والـ Partial Initialization',
          paragraphs: [
            'لو عرّفت int a[5] = {9, 3}; في C++، باقي العناصر غير المذكورة بتتصفّر تلقائياً فتبقى {9, 3, 0, 0, 0}. أما لو عرّفت int a[5]; بدون تهيئة داخل دالة، فبتحتوي Garbage Values.',
            'لو Base = 1000 و sizeof(int) = 4، فعنوان a[3] هو 1000 + 3×4 = 1012.'
          ],
          formula: 'Loc(a[i]) = Base + i * W   (0 ≤ i ≤ n - 1,  W = sizeof(element))'
        },
        enPoints: ['Contiguous homogeneous memory enables O(1) indexed access.', 'Valid indices are 0..n-1; C++ does not perform automatic bounds checking.']
      },
      {
        explain: [
          'المصفوفة ثنائية الأبعاد int a[R][C] بتُمثَّل منطقياً كجدول من R صفوف و C أعمدة، لكنها في ذاكرة C++ بتتخزن خطياً بطريقة Row-Major Order (الصف 0 بالكامل، ثم الصف 1 بالكامل، وهكذا).',
          'عدد العناصر الكلي هو R × C، وأول عنصر a[0][0] وآخر عنصر a[R-1][C-1]. عند التهيئة الجزئية بقوائم متداخلة، أي خانة ناقصة في صف أو صفوف ناقصة بتاخد قيمة 0 تلقائياً.'
        ],
        points: [
          { term: 'Row-Major Order', desc: 'C++ تخزّن الصفوف متتالية في الذاكرة؛ كل صف يشغل C × sizeof(T) بايت.' },
          { term: '2D Address Formula', desc: 'Loc(a[i][j]) = Base + (i × COLS + j) × sizeof(T).' },
          { term: 'Total Elements', desc: 'إجمالي العناصر = ROWS × COLS، وآخر فهرس صالح هو [ROWS-1][COLS-1].' }
        ],
        easyGuide: {
          title: 'إزاي تحسب مكان a[i][j] في الذاكرة؟',
          analogy: 'عمارة فيها R أدوار وكل دور فيه C شقق. عشان توصل للشقة j في الدور i، بتعدّي i أدوار كاملة (i × C شقة) وتزود عليهم j.',
          steps: [
            'اضرب رقم الصف i في عدد الأعمدة COLS (مش عدد الصفوف!).',
            'اجمع رقم العمود j → ده الترتيب الخطي للعنصر (Flat Index).',
            'اضرب الناتج في sizeof(type) واجمعه على Base.'
          ],
          shortcut: 'Flat Index = i * COLS + j | دايماً اضرب الصف في عدد الأعمدة!'
        },
        notebook: [
          { en: 'C++ stores 2D arrays in Row-Major layout: row 0, then row 1...', ar: 'تخزّن C++ المصفوفة الثنائية صفاً تلو الآخر (Row-Major).' },
          { en: 'Loc(a[i][j]) = Base + (i * COLS + j) * sizeof(T).', ar: 'معادلة العنوان تعتمد على COLS (عرض الصف) وليس ROWS.' }
        ],
        depth: {
          title: 'عمق الامتحان: مثال رقمي على Row-Major',
          paragraphs: [
            'في مصفوفة int exams[4][3] (4 صفوف × 3 أعمدة = 12 عنصر)، لو Base = 2000 و sizeof(int) = 4، فموقع exams[2][1] هو: 2000 + (2×3 + 1)×4 = 2000 + 28 = 2028.',
            'فخ مشهور: لو كتبت int a[2][3] = {{1, 2}, {4}}; الناتج يكون الصف 0 = {1,2,0} والصف 1 = {4,0,0}.'
          ],
          formula: 'Loc(a[i][j]) = Base + (i * C + j) * W'
        },
        midQuiz: {
          q: 'في C++، للمصفوفة int m[4][5] بـ Base = 1000 و sizeof(int) = 4، ما عنوان m[2][3] باستخدام Row-Major؟',
          options: ['1044', '1052', '1032', '1060'],
          answer: 1,
          why: 'Flat index = 2 × 5 + 3 = 13، وبضربه في 4 بايت ينتج 52، إذن العنوان 1000 + 52 = 1052.'
        },
        enPoints: ['2D arrays are laid out contiguously in Row-Major order in C++.', 'Address calculation requires the column count COLS: Base + (i*COLS + j)*sizeof(T).']
      },
      {
        explain: [
          'عند تمرير 2D Array لدالة في C++، المصفوفة بتتحوّل لمؤشر لأول صف (Array Decay)، عشان كده لازم تكتب عدد الأعمدة COLS صراحةً في الباراميتر: void f(int a[][COLS], int rows).',
          'ليه COLS إجباري و ROWS اختياري؟ لأن الكومبايلر محتاج COLS عشان يحسب معادلة Row-Major (i * COLS + j) ويعرف يقفز كام بايت لما تتحرك من صف i لصف i+1.'
        ],
        points: [
          { term: 'Mandatory Column Size', desc: 'كتابة void f(int a[][3], int rows) صحيحة، أما void f(int a[][], int r, int c) فـ Compile Error.' },
          { term: 'Pass by Reference Semantics', desc: 'المصفوفات تُمرَّر كعنوان بداية (Pointer)، فأي تعديل داخل الدالة يغيّر المصفوفة الأصلية إلا لو استخدمت const.' },
          { term: 'const Protection', desc: 'استخدم const int a[][COLS] في دوال الطباعة والجمع لمنع تعديل القيم بالخطأ.' }
        ],
        easyGuide: {
          title: 'ليه الكومبايلر بيصرّ على عدد الأعمدة؟',
          analogy: 'لو اديتك شريط طويل من الشقق وقلتلك «روح الدور التالت الشقة التانية»، لازم تعرف الدور فيه كام شقة عشان تعرف تنطّ كام شقة لكل دور.',
          steps: [
            'البعد الأول (عدد الصفوف) ممكن يتساب فاضي [] وتبعته كـ int rows.',
            'البعد التاني (عدد الأعمدة) لازم يكون ثابت معلوم وقت الـ compile.',
            'تعديل a[i][j] جوا الدالة بيعدّل الأصل مباشرة (مش نسخة).'
          ],
          shortcut: 'الأول فاضي [] عادي، التاني [COLS] إجباري عشان حساب i * COLS + j.'
        },
        notebook: [
          { en: 'void print(const int a[][COLS], int rows); — COLS is mandatory.', ar: 'عدد الأعمدة إجباري في ترويسة الدالة لحساب قفزة الصف في الذاكرة.' },
          { en: 'Arrays decay to pointers; modifications affect the original array.', ar: 'تُمرر المصفوفة بالعنوان فتؤثر التعديلات على الأصل.' }
        ],
        depth: {
          title: 'عمق الامتحان: أخطاء الـ Compile الشائعة في تمرير 2D Array',
          paragraphs: [
            'من أكثر أسئلة الكود تكراراً: يديك void f(int a[][], int r, int c) ويسألك هل ده صح؟ الإجابة غلط (Syntax/Compile Error) لأن كل الأبعاد ما عدا الأول لازم تكون معروفة وقت الـ Compile.',
            'لما تستخدم const int a[][3] وتعمل a[0][0] = 5 جوا الدالة، الكومبايلر يرفض التعديل ويحمي بياناتك.'
          ],
          formula: 'Valid: void f(int a[][COLS], int rows)  |  Invalid: void f(int a[][], int r, int c)'
        },
        enPoints: ['All dimensions except the first must be compile-time constants in C++ function parameters.', 'Arrays decay to pointers, so functions mutate caller data unless marked const.']
      },
      {
        explain: [
          'التعامل مع 2D Array بالـ Nested Loops له 3 أنماط أساسية في الامتحان: جمع الكل (Grand Total)، جمع/متوسط كل صف (Row-wise)، وجمع/متوسط كل عمود (Column-wise).',
          'الفرق كله في حاجتين: ترتيب الـ Outer و Inner Loop، ومكان تصفير المتغير total = 0. لو نسيت تصفّر total جوا الـ Outer Loop في جمع الصفوف أو الأعمدة، الناتج هيبقى تراكمي غلط!'
        ],
        points: [
          { term: 'Grand Total', desc: 'تصفير total = 0 مرة واحدة قبل اللوبين؛ أي ترتيب للوبين يعطي نفس المجموع.' },
          { term: 'Row Sum / Average', desc: 'الـ Outer loop على الصفوف r، وتصفير total = 0 داخلها قبل الـ Inner loop على الأعمدة c.' },
          { term: 'Column Sum / Average', desc: 'الـ Outer loop على الأعمدة c، وتصفير total = 0 داخلها قبل الـ Inner loop على الصفوف r.' }
        ],
        easyGuide: {
          title: 'قاعدة تصفير المجموع في الـ Nested Loops',
          analogy: 'الـ Outer Loop هي الحاجة اللي عايز تطلع لها نتيجة مستقلة (صف أو عمود)، والـ Inner Loop هي اللي بتجمع عناصرها.',
          steps: [
            'مجموع الكل؟ صفّر total مرة واحدة برّه اللوبين.',
            'مجموع كل صف؟ Outer = row، صفّر total جواها، Inner = col.',
            'مجموع كل عمود؟ Outer = col، صفّر total جواها، Inner = row، واقرأ a[r][c] (الصف دايماً الأول!).'
          ],
          shortcut: 'صفّر total جوا الـ Outer Loop، ودايماً اكتب a[row][col] مش a[col][row]!'
        },
        notebook: [
          { en: 'Row avg: outer r, reset sum=0, inner c, divide by COLS.', ar: 'متوسط الصف: الحلقة الخارجية للصفوف، التصفير داخلها، والقسمة على عدد الأعمدة.' },
          { en: 'Col avg: outer c, reset sum=0, inner r, access a[r][c], divide by ROWS.', ar: 'متوسط العمود: الحلقة الخارجية للأعمدة، والوصول يظل a[r][c] والقسمة على عدد الصفوف.' }
        ],
        depth: {
          title: 'عمق الامتحان: فخ القسمة الصحيحة (Integer Division) وترتيب الفهارس',
          paragraphs: [
            'فخ شائع في C++: لو sum و COLS الاتنين int، فـ sum / COLS هيعمل Integer Division ويقصّ الكسر! لازم تكتب static_cast<double>(sum) / COLS أو تعرّف sum كـ double.',
            'وفخ تاني في Column-wise: بعض الطلاب يبدّلوا الفهارس لـ a[c][r] بدل a[r][c] وده يسبب Out-of-Bounds لو المصفوفة مش مربعة.'
          ],
          formula: 'Row Avg: for(r){ sum=0; for(c) sum+=a[r][c]; avg=sum/double(C); }'
        },
        enPoints: ['Accumulator reset placement determines grand vs per-row vs per-column aggregation.', 'Always index as a[row][col] even when iterating column-wise, and avoid integer division for averages.']
      },
      {
        explain: [
          'المصفوفة ثلاثية الأبعاد زي short rectSolid[2][3][5] بتُمثّل «مكعب بيانات»: 2 طبقات (Planes/Pages)، كل طبقة 3 صفوف × 5 أعمدة، بإجمالي 2 × 3 × 5 = 30 عنصر متجاور في الذاكرة.',
          'نفس قاعدة تمرير الدوال بتنطبق: أول بُعد فقط يمكن تركه فارغاً، وكل الأبعاد التالية لازم تكون ثوابت معروفة وقت الـ Compile: void f(short a[][3][5], int planes).'
        ],
        points: [
          { term: 'Element Count & Bytes', desc: 'عدد العناصر = D1 × D2 × D3، وحجم الذاكرة = العدد × sizeof(type).' },
          { term: '3D Parameter Rule', desc: 'البُعد الأول فقط اختياري؛ الثاني والثالث إجباريان في C++.' },
          { term: '3D Address Offset', desc: 'Flat index لـ a[p][r][c] = p*(R*C) + r*C + c.' }
        ],
        easyGuide: {
          title: 'تخيّل الـ 3D Array ككتاب',
          analogy: 'البُعد الأول رقم الصفحة (Layer)، التاني رقم السطر (Row)، والتالت رقم الكلمة في السطر (Col).',
          steps: [
            'إجمالي العناصر = حاصل ضرب الأبعاد الثلاثة.',
            'آخر عنصر صالح = [D1-1][D2-1][D3-1].',
            'في تعريف دالة: سيب أول قوسين فاضيين واكتب الباقي [D2][D3].'
          ],
          shortcut: '3D Size = D1 * D2 * D3 | Parameter = type a[][D2][D3].'
        },
        notebook: [
          { en: 'short rectSolid[2][3][5] → 30 elements, 60 bytes (if short=2B).', ar: 'المصفوفة تحجز 30 عنصراً متجاورين بحجم 60 بايت.' },
          { en: '3D traversal needs 3 nested loops: O(D1 * D2 * D3).', ar: 'المرور الكامل على مصفوفة ثلاثية يحتاج 3 حلقات متداخلة.' }
        ],
        depth: {
          title: 'عمق الامتحان: حساب الذاكرة في 3D Array',
          paragraphs: [
            'لو short حجمه 2 بايت، فـ short rectSolid[2][3][5] تحجز 2×3×5×2 = 60 بايت متجاورة. ولو طلب عنوان rectSolid[1][2][3] فالترتيب الخطي = 1×(3×5) + 2×5 + 3 = 15 + 10 + 3 = 28.'
          ],
          formula: 'Loc(a[p][r][c]) = Base + (p*R*C + r*C + c) * W'
        },
        enPoints: ['3D arrays extend row-major storage across layers (planes × rows × columns).', 'Only the outermost dimension may be omitted in function parameters.']
      },
      {
        explain: [
          'الـ Function Template في C++ بيسمحلك تكتب دالة عامة واحدة تشتغل مع أي نوع بيانات (int, double, char, string) بدل ما تكرر نفس الكود بـ Function Overloading.',
          'الكومبايلر بيستنتج النوع T تلقائياً وقت الترجمة (Compile-Time Type Deduction) ويولّد نسخة مخصصة لكل نوع مستخدم (Template Instantiation) — يعني مفيش Runtime Overhead، بس لازم النوع يدعم العمليات المستخدمة جوا الدالة زي `>`.'
        ],
        points: [
          { term: 'Syntax', desc: 'template <typename T> أو template <class T> (الاتنين متكافئين تماماً في الترويسة).' },
          { term: 'Compile-Time Instantiation', desc: 'الكومبايلر يولّد نسخة لكل نوع يُستدعى به القالب، بشرط دعم المشغلات مثل > أو +.' },
          { term: 'Type Mismatch Trap', desc: 'استدعاء maximum(3, 4.5) بـ template<typename T> واحد يعطي Compile Error لأن T مش قادر يكون int و double معاً (إلا بـ maximum<double>(3, 4.5)).' }
        ],
        easyGuide: {
          title: 'الـ Function Template زي قالب الكيك',
          analogy: 'القالب واحد (الكود)، لكن وقت الخبز (Compile Time) بتصب فيه شوكولاتة (int) أو فانيليا (double) فيطلعلك نسخة مخصصة لكل طعم.',
          steps: [
            'اكتب template <typename T> فوق الدالة مباشرة.',
            'استبدل النوع المتكرر بـ T في الباراميترات ونوع الإرجاع.',
            'تأكد إن كل الباراميترات من نوع T ليها نفس النوع وقت الاستدعاء، أو حدد النوع صراحةً بـ <double>.'
          ],
          shortcut: 'Template = Compile-time polymorphism (Zero runtime cost) | نفس T = نفس النوع.'
        },
        notebook: [
          { en: 'template <typename T> T maximum(T a, T b) { return (a > b) ? a : b; }', ar: 'دالة قالب عامة تعمل مع أي نوع يدعم المقارنة >.' },
          { en: 'maximum(3, 4.5) fails deduction unless written maximum<double>(3, 4.5).', ar: 'اختلاف النوعين لنفس T يوقف الاستنتاج التلقائي إلا بالتحديد الصريح.' }
        ],
        depth: {
          title: 'عمق الامتحان: Function Template vs Overloading',
          paragraphs: [
            'الفرق العملي: Overloading مناسب لما منطق الكود بيختلف حسب النوع، أما Template مناسب لما المنطق واحد بالظبط والنوع بس هو اللي بيتغير.',
            'فخ امتحان: لو استخدمت maximum مع struct مفيش ليه operator> معرّف، بيطلع Compile Error وقت الـ instantiation.'
          ],
          formula: 'template <typename T> T maxVal(T x, T y) { return (x > y) ? x : y; }'
        },
        enPoints: ['Function templates generate type-specific functions at compile time.', 'All arguments bound to a single T must agree in type unless explicitly specified.']
      },
      {
        explain: [
          'الـ Class Template زي Box<T> و Pair<T1, T2> هو الأساس اللي مبني عليه كل الـ Containers في C++ (زي vector<T>, stack<T>, Node<T>). بيسمحلك تبني هيكل بيانات عام يشيل أي نوع أو حتى نوعين مختلفين.',
          'عكس دوال القالب، في Class Template (قبل C++17) لازم تكتب النوع صراحةً بين <> وقت تعريف الكائن: Box<int> b(10); أو Pair<string, int> p("CS200", 60);.'
        ],
        points: [
          { term: 'Explicit Type Arguments', desc: 'عند إنشاء كائن من Class Template نحدد النوع صراحةً: Box<double> b;' },
          { term: 'Multiple Type Parameters', desc: 'template <typename T1, typename T2> يسمح بتخزين زوج من نوعين مختلفين مثل Pair<string, int>.' },
          { term: 'Out-of-Class Definition', desc: 'تعريف دالة عضو خارج الكلاس يحتاج تكرار template<typename T> وكتابة Box<T>::method().' }
        ],
        easyGuide: {
          title: 'الفرق بين Function Template و Class Template',
          analogy: 'الـ Class Template زي «صندوق مقاس عام»؛ لما تيجي تشتري صندوق فعلي لازم تحدد عايزه Box<int> ولا Box<string>.',
          steps: [
            'عرّف template <typename T> قبل class Box.',
            'استخدم T لنوع البيانات الداخلية ودوال get/set.',
            'لو عرّفت دالة برّه الكلاس، اكتب template<typename T> تاني واكتب Box<T>::.'
          ],
          shortcut: 'Box<int> و Box<double> هما نوعان منفصلان تماماً في C++!'
        },
        notebook: [
          { en: 'Box<int> and Box<double> are distinct compiled classes.', ar: 'كل instantiation للـ Class Template ينتج كلاساً مستقلاً وقت الترجمة.' },
          { en: 'Pair<T1, T2> generalizes key-value / heterogeneous pairs.', ar: 'يسمح بتمرير أكثر من معامل نوع في نفس القالب.' }
        ],
        depth: {
          title: 'عمق الامتحان: تعريف دوال الـ Class Template خارج الكلاس',
          paragraphs: [
            'سؤال كلاسيكي في الامتحان: ازاي تكتب تعريف getValue() خارج class Box<T>؟ لازم تبدأ بـ template <typename T> ثم نوع الإرجاع T ثم Box<T>::getValue(). نسيان <T> بعد اسم الكلاس بيعمل Compile Error.',
            'كمان تذكّر: الـ Templates بتتعرّف عادةً كاملةً في ملف الـ Header (.h) عشان الكومبايلر يشوف الكود وقت الـ instantiation.'
          ],
          formula: 'template <typename T>\nT Box<T>::getValue() const { return value; }'
        },
        enPoints: ['Class templates parameterize container types (e.g., Box<T>, Pair<T1, T2>).', 'Out-of-line member definitions require repeating template<typename T> and qualifying ClassName<T>::.']
      }
    ],
    summary: {
      leadPoints: [
        'الـ ADT يحدد السلوك والعمليات (What) بمعزل عن طريقة التخزين (How)، مما يسمح بتبديل التنفيذ بين Array و Linked List.',
        'المصفوفة في C++ متجاورة في الذاكرة (Row-Major في 2D/3D) وتعطي O(1) للوصول المباشر بالـ index، لكن بدون Bounds Checking.',
        'في تمرير 2D Array لدالة: عدد الأعمدة COLS إجباري وقت الـ Compile لحساب معادلة العنوان Base + (i*COLS + j)*sizeof(T).',
        'الـ Function و Class Templates توفّر كوداً عاماً وقت الـ Compile بدون Runtime Overhead، وهي أساس كل الـ STL Containers.'
      ],
      comparisons: [
        {
          title: 'مقارنة شاملة: Array vs Linked List vs Template Class',
          headers: ['وجه المقارنة', '1D/2D Array', 'Linked List', 'Template (Generic)'],
          rows: [
            ['تنظيم الذاكرة', 'متجاورة (Contiguous)', 'متفرقة في الـ Heap بمؤشرات', 'يعتمد على التنفيذ الداخلي'],
            ['الوصول لعنصر [i]', 'O(1) مباشر بحساب العنوان', 'O(n) مرور تسلسلي من head', 'حسب الهيكل المبني به'],
            ['الإدراج في البداية', 'O(n) بسبب الإزاحة (Shifting)', 'O(1) بتعديل مؤشر head', 'O(1) أو O(n) حسب التنفيذ'],
            ['مرونة الحجم', 'ثابت في Static Array', 'ديناميكي ينمو وقت التشغيل', 'يدعم أي نوع بيانات T'],
            ['الـ Memory Overhead', 'صفر (بيانات فقط)', 'مؤشر next (وprev) لكل عقدة', 'حجم كود لكل نوع مُولَّد'],
            ['فحص الحدود / النوع', 'لا يوجد Bounds Check', 'يتوقف عند nullptr', 'Type-safe وقت الـ Compile']
          ]
        }
      ],
      formulas: [
        {
          title: 'معادلات حساب العنوان في الذاكرة (1D / 2D / 3D Row-Major)',
          lines: [
            '1D: Loc(a[i])       = Base + i * sizeof(T)',
            '2D: Loc(a[i][j])    = Base + (i * COLS + j) * sizeof(T)',
            '3D: Loc(a[p][r][c]) = Base + (p * ROWS * COLS + r * COLS + c) * sizeof(T)'
          ],
          steps: [
            'تأكد إن الفهارس تبدأ من 0 (0-based indexing).',
            'في 2D اضرب الصف i في عدد الأعمدة COLS (ليس عدد الصفوف).',
            'اضرب الـ Flat Index في حجم النوع بالبايت واجمعه على Base.'
          ]
        },
        {
          title: 'تمرير 2D Array وحساب متوسط الصفوف والأعمدة في C++',
          lines: [
            'void rowColAvg(const int a[][3], int rows) {',
            '  for (int r = 0; r < rows; r++) { double sum = 0; for (int c = 0; c < 3; c++) sum += a[r][c]; /* avg = sum / 3 */ }',
            '  for (int c = 0; c < 3; c++) { double sum = 0; for (int r = 0; r < rows; r++) sum += a[r][c]; /* avg = sum / rows */ }',
            '}'
          ],
          steps: [
            'البُعد الثاني [3] إجباري؛ البُعد الأول [] يُترك فارغاً.',
            'صفّر sum داخل الـ Outer Loop لكل صف أو عمود.',
            'استخدم double لتفادي Integer Division وحافظ على a[r][c].'
          ]
        },
        {
          title: 'Function Template و Class Template في C++',
          lines: [
            'template <typename T> T maximum(T a, T b) { return (a > b) ? a : b; }',
            'template <typename T1, typename T2> class Pair { public: T1 first; T2 second; };'
          ],
          steps: [
            'الاستنتاج التلقائي يشترط تطابق نوع المعاملات لنفس T.',
            'في Class Template نحدد الأنواع صراحة: Pair<string, int> p;.'
          ]
        }
      ],
      traps: [
        { title: 'فخ 1: خلط الـ ADT بالتنفيذ', badge: 'فخ نظري', points: ['الـ Stack والـ Queue هما ADTs وليسوا Arrays بالضرورة.', 'يمكن تنفيذهم بـ Array أو Linked List بنفس السلوك المنطقي.'] },
        { title: 'فخ 2: Linked List مش Linear!', badge: 'فخ تصنيف', points: ['غلط! الـ Linked List هي Linear Data Structure لأن الترتيب منطقي بالـ next.', 'الخطية لا تشترط تجاور الذاكرة الفيزيائية.'] },
        { title: 'فخ 3: نسيان COLS في تمرير 2D Array', badge: 'فخ كود', points: ['void f(int a[][], int r, int c) يعطي Compile Error في C++.', 'لازم تكتب عدد الأعمدة الثابت: void f(int a[][COLS], int rows).'] },
        { title: 'فخ 4: الضرب في ROWS بدل COLS في Row-Major', badge: 'فخ حسابي', points: ['العنوان هو Base + (i * COLS + j) * W.', 'الضرب في ROWS يطلع عنواناً خاطئاً تماماً إلا في المصفوفة المربعة.'] },
        { title: 'فخ 5: اختلاف نوعين لنفس T في Function Template', badge: 'فخ Templates', points: ['maximum(5, 3.2) يسبب Compile Error لغموض استنتاج T.', 'الحل: maximum<double>(5, 3.2) أو استخدام <typename T1, typename T2>.'] }
      ]
    },
    quiz: [
      { q: 'أي عبارة تصف الفرق الصحيح بين Abstract Data Type (ADT) و Data Structure؟', options: ['الـ ADT يحدد العمليات والسلوك المنطقي، بينما الـ Data Structure هو التنفيذ الفعلي في الذاكرة', 'الـ ADT هو التنفيذ بـ Array والـ Data Structure هو التنفيذ بـ Linked List', 'الـ ADT يحدد حجم البايتات في الذاكرة والـ Data Structure يحدد واجهة المستخدم', 'لا يوجد فرق؛ المصطلحان مترادفان تماماً في C++'], answer: 0, whyPoints: ['الـ ADT يصف «ماذا تفعل» البيانات (Logical View + Operations) بغض النظر عن التخزين.', 'يمكن تنفيذ نفس الـ ADT بأكثر من Data Structure مثل Array أو Linked List.'] },
      { q: 'لماذا تُصنّف Linked List ضمن الـ Linear Data Structures رغم أن عقدها غير متجاورة في الذاكرة؟', options: ['لأنها تُحجز دائماً داخل الـ Stack Memory', 'لأن الترتيب بين عناصرها منطقي متتابع (سابق وتالٍ) عبر المؤشرات', 'لأن الوصول لأي عنصر فيها يتم في O(1)', 'لأن حجمها ثابت وقت الترجمة مثل المصفوفة'], answer: 1, whyPoints: ['تصنيف Linear يعني تسلسلاً منطقياً لعنصر تلو الآخر، ولا يشترط التجاور الفيزيائي في الـ RAM.', 'الوصول في Linked List هو O(n) وليس O(1)، وتُحجز ديناميكياً في الـ Heap.'] },
      { q: 'أي من الهياكل التالية يُعد Non-Linear Data Structure؟', options: ['Queue', 'Singly Linked List', 'Binary Tree', '1D Array'], answer: 2, whyPoints: ['الشجرة (Tree) والـ Graph يمثلان علاقات هرمية أو شبكية متعددة التفرعات، لذا هما Non-Linear.', 'باقي الخيارات (Queue, Linked List, Array) كلها Linear.'] },
      { q: 'في مصفوفة int a[5] = {10, 20}; داخل C++، ما قيمة a[4]؟ وماذا يحدث عند قراءة a[5]؟', options: ['a[4] = 0، و a[5] يسبب Undefined Behavior (خارج الحدود)', 'a[4] = Garbage، و a[5] = 0', 'a[4] = 20، و a[5] يعطي Compile Error', 'a[4] = 0، و a[5] يطبع 0 بأمان'], answer: 0, whyPoints: ['التهيئة الجزئية في C++ تصفّر بقية العناصر المتبقية في المصفوفة فتصبح a[4] = 0.', 'الفهارس الصالحة هي 0..4 فقط، و C++ لا تفحص الحدود تلقائياً فقراءة a[5] هي Undefined Behavior.'] },
      { q: 'لمصفوفة int m[4][3] تبدأ عند العنوان Base = 1000 مع sizeof(int) = 4 (Row-Major)، ما عنوان m[2][1]؟', options: ['1024', '1028', '1036', '1020'], answer: 1, whyPoints: ['Flat index = i × COLS + j = 2 × 3 + 1 = 7.', 'العنوان = 1000 + 7 × 4 = 1028.'] },
      { q: 'أي ترويسة دالة صحيحة في C++ لتمرير مصفوفة ثنائية عدد أعمدتها 4؟', options: ['void f(int a[][], int r, int c)', 'void f(int a[4][], int cols)', 'void f(int a[][4], int rows)', 'void f(int a, int rows, int cols)'], answer: 2, whyPoints: ['في C++ يجب تحديد عدد الأعمدة (البعد الثاني) كثابت وقت الترجمة لحساب قفزة الصف، بينما عدد الصفوف اختياري.', 'ترك البعدين فارغين أو ترك البعد الثاني فارغاً يسبب Compile Error.'] },
      { q: 'لحساب متوسط كل عمود في مصفوفة a[ROWS][COLS]، أين يجب تصفير المتغير sum = 0؟', options: ['مرة واحدة قبل الحلقتين', 'داخل الحلقة الخارجية للأعمدة وقبل الحلقة الداخلية للصفوف', 'داخل الحلقة الداخلية للصفوف في كل تكرار', 'بعد انتهاء الحلقتين'], answer: 1, whyPoints: ['لأن كل عمود له متوسط مستقل، نضع الحلقة الخارجية على الأعمدة c ونصفّر sum داخلها قبل جمع عناصر الصفوف r.', 'التصفير مرة واحدة قبل الحلقتين يحسب مجموعاً تراكمياً خاطئاً للأعمدة التالية.'] },
      { q: 'كم عدد العناصر في short cube[2][3][5] وما آخر فهرس صالح؟', options: ['10 عناصر، وآخر فهرس [2][3][5]', '30 عنصراً، وآخر فهرس [1][2][4]', '30 عنصراً، وآخر فهرس [2][3][5]', '60 عنصراً، وآخر فهرس [1][2][4]'], answer: 1, whyPoints: ['عدد العناصر = 2 × 3 × 5 = 30 عنصراً (حجمها 60 بايت لو short=2B، لكن عدد العناصر 30).', 'الفهارس الصالحة تبدأ من 0 فتنتهي عند [1][2][4].'] },
      { q: 'لدينا template <typename T> T maximum(T a, T b) { return a > b ? a : b; }. ماذا يحدث عند استدعاء maximum(10, 3.5)؟', options: ['يرجع 10.0 تلقائياً بعد تحويل ضمني', 'يسبب Compile Error بسبب تعارض استنتاج النوع T بين int و double', 'يرجع 10 كـ int', 'يعمل وقت التشغيل ثم يرمي Runtime Exception'], answer: 1, whyPoints: ['معامل القالب الواحد T لا يستطيع التطابق مع int و double معاً في استنتاج تلقائي واحد.', 'لحلها نكتب maximum<double>(10, 3.5) أو نستخدم معاملين <typename T1, typename T2>.'] },
      { q: 'ما الفرق بين template <class T> و template <typename T> في تعريف Function Template؟', options: ['class تقبل الكلاسات فقط بينما typename تقبل int و double', 'لا يوجد فرق وظيفي؛ الكلمتان متكافئتان تماماً في ترويسة القالب', 'typename تعمل وقت التشغيل بينما class وقت الترجمة', 'class أبطأ في الأداء من typename'], answer: 1, whyPoints: ['في قائمة معاملات القالب (Template Parameter List)، class و typename مترادفتان وتقبلان أي نوع primitive أو class.'] },
      { q: 'كيف نُعرّف دالة العضو get() خارج الكلاس template <typename T> class Box؟', options: ['T Box::get() { return val; }', 'template <typename T> T Box::get() { return val; }', 'template <typename T> T Box<T>::get() { return val; }', 'Box<T> T::get() { return val; }'], answer: 2, whyPoints: ['التعريف خارج الكلاس يتطلب تكرار template <typename T> وتأهيل اسم الكلاس بـ Box<T>::.', 'نسيان <T> بعد Box يسبب خطأ ترجمة.'] },
      { q: 'ما تعقيد الوصول المباشر a[k] مقارنةً بالبحث عن قيمة غير معروف مكانها في 1D Array غير مرتبة؟', options: ['كلاهما O(1)', 'الوصول O(1) والبحث O(n)', 'الوصول O(n) والبحث O(1)', 'كلاهما O(log n)'], answer: 1, whyPoints: ['الوصول بالفهرس يحسب العنوان مباشرة في O(1).', 'البحث عن قيمة في مصفوفة غير مرتبة يتطلب فحصاً تسلسلياً حتى n عنصر أي O(n).'] }
    ]
  };

  /* =========================================================================
   * LECTURE 2: Linked Lists (Singly, Doubly, Circular & Operations) (9 groups)
   * ========================================================================= */
  R['2'] = {
    groups: [
      {
        explain: [
          'الـ Linked List هي سلسلة من العقد (Nodes) محجوزة ديناميكياً في الـ Heap باستخدام `new`. كل Node بتحتوي على جزأين: البيانات `data` ومؤشر `next` يحمل عنوان العقدة التالية.',
          'المتغير `head` ليس عقدة ولا يحمل قيمة العنصر الأول؛ بل هو مجرد Pointer يحمل عنوان أول Node في القائمة. وعندما تكون القائمة فارغة تكون `head == nullptr`.'
        ],
        points: [
          { term: 'Node Anatomy', desc: 'تتكون من data + next pointer؛ آخر عقدة في القائمة غير الدائرية تشير إلى nullptr.' },
          { term: 'head Pointer', desc: 'بوابة الدخول الوحيدة للقائمة؛ لو ضيّعت head بدون نسخة احتياطية فقدت القائمة كلها (Memory Leak).' },
          { term: 'Dynamic Allocation', desc: 'لا تحتاج حجماً مسبقاً ولا ذاكرة متجاورة، لكنها تستهلك ذاكرة إضافية للمؤشرات.' }
        ],
        easyGuide: {
          title: 'تخيّل الـ Linked List زي لعبة البحث عن الكنز',
          analogy: 'معاك ورقة واحدة في إيدك (head) فيها عنوان أول صندوق. تروح الصندوق تلاقي فيه الكنز (data) وورقة تانية فيها عنوان الصندوق اللي بعده (next)، لحد ما تلاقي ورقة فاضية (nullptr).',
          steps: [
            'هل القائمة فاضية؟ افحص head == nullptr.',
            'عشان تقرأ أول قيمة: head->data (فقط بعد التأكد إن head مش null!).',
            'آخر عقدة دايماً تعرفها بشرط current->next == nullptr.'
          ],
          shortcut: 'head = عنوان أول عقدة | Empty = (head == nullptr) | Last node = (next == nullptr).'
        },
        notebook: [
          { en: 'head is a Node* pointer, not the first element value.', ar: 'head مؤشر لعنوان أول عقدة وليس قيمة أول عنصر.' },
          { en: 'Non-contiguous heap allocation avoids resizing & shifting costs.', ar: 'التخزين المتفرق يلغي تكلفة إعادة الحجز وإزاحة العناصر.' }
        ],
        depth: {
          title: 'عمق الامتحان: فخ Dereferencing nullptr',
          paragraphs: [
            'أشهر Runtime Crash في كود القوائم: تكتب head->data أو temp->next من غير ما تتأكد إن المؤشر مش nullptr. دايماً اكتب if (head == nullptr) return; في أول كل دالة حذف أو قراءة.',
            'اختبر فهمك: لو عندك مؤشر p لعقدة في وسط القائمة، هل تقدر ترجع للعقدة اللي قبلها في Singly Linked List؟ لأ، لازم تبدأ من head من جديد.'
          ],
          formula: 'struct Node { int data; Node* next; };  // Empty: head == nullptr'
        },
        enPoints: ['Each node pairs payload data with a next pointer in heap memory.', 'head stores the address of the first node; nullptr marks an empty list or list termination.']
      },
      {
        explain: [
          'القوائم المرتبطة لها 3 أنواع رئيسية: Singly (مؤشر `next` واحد فقط للأمام)، Doubly (مؤشران `prev` و `next` للحركة في الاتجاهين)، و Circular (آخر عقدة تشير لـ `head` بدل `nullptr`).',
          'اختيار النوع يعتمد على التطبيق: مثلاً Browser History (Back & Forward) أو Undo/Redo يناسبه Doubly Linked List لأنك محتاج ترجع للخلف في O(1)، بينما Round-Robin Scheduling يناسبه Circular.'
        ],
        points: [
          { term: 'Singly Linked List', desc: 'أقل ذاكرة (مؤشر واحد)، لكن المرور أحادي الاتجاه وحذف العقدة الأخيرة يحتاج مؤشر لسابقتها.' },
          { term: 'Doubly Linked List', desc: 'مؤشران prev و next: مرور ثنائي الاتجاه وحذف عقدة معلوم عنوانها في O(1) بضعف ذاكرة المؤشرات.' },
          { term: 'Circular Linked List', desc: 'لا تحتوي nullptr في النهاية؛ شرط التوقف في المرور هو العودة لـ head (غالباً بـ do-while).' }
        ],
        easyGuide: {
          title: 'إمتى تختار Singly ولا Doubly ولا Circular؟',
          analogy: 'Singly زي شارع اتجاه واحد، Doubly زي شارع رايح جاي، Circular زي صينية (دوار) بتلف وترجع لنقطة البداية.',
          steps: [
            'محتاج ترجع للخلف (Back/Prev)؟ اختار Doubly.',
            'محتاج تلف في دايرة مستمرة (Playlist Repeat / Round-Robin)؟ اختار Circular.',
            'تحذير في Circular: while(curr != nullptr) هتعمل Infinite Loop!'
          ],
          shortcut: 'Circular stop condition: curr != head (بعد خطوة أولى بـ do-while).'
        },
        notebook: [
          { en: 'Doubly list enables O(1) backward traversal at extra pointer cost.', ar: 'القائمة المزدوجة تسمح بالرجوع للخلف مقابل مؤشر إضافي لكل عقدة.' },
          { en: 'Circular list has no nullptr terminator; stop upon returning to head.', ar: 'القائمة الدائرية لا تنتهي بـ nullptr ويتوقف المرور بالعودة لـ head.' }
        ],
        depth: {
          title: 'عمق الامتحان: فخ شرط التوقف في Circular List',
          paragraphs: [
            'في Circular Linked List غير فارغة، لو كتبت while (curr != nullptr) curr = curr->next; البرنامج هيدخل في حلقة لا نهائية لأن مفيش أي عقدة next بتاعها nullptr.',
            'الصح: if (head != nullptr) { Node* curr = head; do { ... curr = curr->next; } while (curr != head); }.'
          ],
          formula: 'Singly: [data|next] | Doubly: [prev|data|next] | Circular: tail->next == head'
        },
        enPoints: ['Singly = forward only; Doubly = bidirectional with prev+next; Circular = tail links back to head.', 'Circular traversal must terminate on curr == head, not nullptr.']
      },
      {
        explain: [
          'في C++ بنبني الـ Singly Linked List بـ `struct Node` يحتوي على `data` و `Node* next` (وممكن constructor يهيئ `next = nullptr`)، وكلاس `LinkedList` يملك المؤشر `head` (واختيارياً `tail`).',
          'إدارة الذاكرة (Ownership) مسؤولية الكلاس: أي عقدة اتحجزت بـ `new Node(...)` لازم تتحرر بـ `delete` عند الحذف أو في الـ Destructor `~LinkedList()` لمنع الـ Memory Leaks.'
        ],
        points: [
          { term: 'Self-Referential Struct', desc: 'الـ Node تحتوي مؤشراً لنفس نوعها Node* next (مؤشر، وليس كائن Node كامل وإلا الحجم لا نهائي).' },
          { term: 'Constructor Initialization', desc: 'تهيئة head = nullptr في constructor الكلاس و next = nullptr في constructor العقدة تمنع الـ Dangling Pointers.' },
          { term: 'Destructor Cleanup', desc: 'تدمير القائمة يمر على العقد واحدة واحدة: احفظ next الأول ثم delete curr.' }
        ],
        easyGuide: {
          title: 'شكل الكود القياسي لـ Node في C++',
          analogy: 'زي الفورم المطبوع جاهز: بمجرد ما تنادي new Node(x)، بيتعبّى فيها x وبيتكتب في خانة next كلمة nullptr أوتوماتيك.',
          steps: [
            'عرّف struct Node { int data; Node* next; Node(int v): data(v), next(nullptr) {} };.',
            'في كلاس القائمة: ابدأ دايماً بـ Node* head = nullptr;.',
            'عند التدمير: اوعى تعمل delete curr قبل ما تحفظ Node* nxt = curr->next!.'
          ],
          shortcut: 'قاعدة الحذف الآمن: Save next → delete curr → curr = next.'
        },
        notebook: [
          { en: 'A struct holds Node* next (pointer), never a nested Node by value.', ar: 'العقدة تحتوي مؤشراً لنفس النوع وليس كائناً متداخلاً بالقيمة.' },
          { en: 'Last node in a linear singly list always has next == nullptr.', ar: 'آخر عقدة في القائمة الخطية يشير next فيها دائماً إلى nullptr.' }
        ],
        depth: {
          title: 'عمق الامتحان: ليه `Node next;` غلط و `Node* next;` صح؟',
          paragraphs: [
            'لو كتبت Node next; داخل struct Node، الكومبايلر مش هيعرف يحسب sizeof(Node) لأنها هتحتوي نفسها للأبد! أما Node* next فحجمه ثابت (4 أو 8 بايت حسب النظام) لأنه مجرد عنوان.',
            'كمان انتبه لترتيب التحرير في Destructor: بعد delete curr ممنوع تقرأ curr->next لأنه أصبح Dangling Pointer.'
          ],
          formula: 'while (head) { Node* tmp = head; head = head->next; delete tmp; }'
        },
        enPoints: ['Self-referential structs use Node* pointers because pointers have fixed size.', 'Proper destructors advance head/temp before calling delete to avoid use-after-free.']
      },
      {
        explain: [
          'الإدراج في بداية القائمة (Insert at Beginning / Head Insertion) هو أسرع عملية في الـ Linked List وتكلفته ثابتة **O(1)** بغض النظر عن طول القائمة، لأنك مش محتاج تلف على أي عقدة.',
          'الترتيب القاتل اللي بيجي في كل امتحان: لازم توصل `newNode->next = head;` **أولاً**، وبعدين تحدث `head = newNode;`. لو عكست السطرين، هتفقد عنوان القائمة القديمة للأبد!'
        ],
        points: [
          { term: 'Step 1 (Link First)', desc: 'newNode->next = head; — العقدة الجديدة تمسك في الرأس القديم (حتى لو كان nullptr).' },
          { term: 'Step 2 (Move Head)', desc: 'head = newNode; — الرأس ينتقل للعقدة الجديدة.' },
          { term: 'Empty List Bonus', desc: 'نفس السطرين يشتغلوا صح 100% حتى لو القائمة فاضية (head == nullptr) بدون if إضافية!' }
        ],
        easyGuide: {
          title: 'قاعدة «امسك الأول قبل ما تسيب»',
          analogy: 'زي ما تكون متعلق بحبل وعايز تمسك حبل تاني: لازم توصل العقدة الجديدة بالرأس القديم بإيدك اليمين الأول، قبل ما تحرّك إيدك الشمال (head) عليها.',
          steps: [
            'أنشئ العقدة: Node* n = new Node(val);',
            'وصّلها بالقديم: n->next = head;',
            'حرّك الرأس: head = n; (الزمن O(1)).'
          ],
          shortcut: '1) n->next = head  2) head = n  | عكسهم = ضياع القائمة + Memory Leak!'
        },
        notebook: [
          { en: 'Insert at head is O(1): link newNode->next = head BEFORE head = newNode.', ar: 'الإدراج في البداية O(1): اربط الجديدة بالرأس القديم قبل تحريك head.' },
          { en: 'Reversing the two assignments creates a self-loop and leaks the old list.', ar: 'عكس السطرين يصنع حلقة ذاتية ويضيّع بقية القائمة في الذاكرة.' }
        ],
        depth: {
          title: 'عمق الامتحان: ماذا يحدث بالظبط لو عكست السطرين؟',
          paragraphs: [
            'لو كتبت head = newNode; ثم newNode->next = head; فاللي هيحصل إن head هيشاور على newNode، وبعدها newNode->next هيشاور على newNode نفسها (Self-Loop)! والقائمة القديمة كلها هتضيع في الـ Heap.',
            'لو كان عندك tail pointer والقائمة كانت فاضية قبل الإدراج، لازم كمان تحدث tail = newNode.'
          ],
          formula: 'Node* n = new Node(x); n->next = head; head = n;  // O(1)'
        },
        enPoints: ['Head insertion runs in O(1) without traversal.', 'Always point newNode->next to old head before reassigning head.']
      },
      {
        explain: [
          'الإدراج في النهاية (Insert at End) يحتاج المرور من `head` لحد آخر عقدة (`while (curr->next != nullptr)`) بتكلفة **O(n)** لو معكش `tail` pointer، أو **O(1)** لو محتفظ بـ `tail`. ودايماً لازم تعالج حالة القائمة الفاضية (`head == nullptr`) كحالة خاصة.',
          'الإدراج في موضع وسط (Insert at Position / After `prev`) بيتبع نفس قاعدة الأمان: وصّل `newNode->next = prev->next;` الأول، وبعدين `prev->next = newNode;`. لو pos == 0 تحوّله لإدراج في البداية.'
        ],
        points: [
          { term: 'Insert at End Cost', desc: 'O(n) مع head فقط (للوصول لآخر عقدة)؛ O(1) لو حافظت على مؤشر tail.' },
          { term: 'Stopping Condition', desc: 'للوصول لآخر عقدة: while (curr->next != nullptr) مش while (curr != nullptr)!' },
          { term: 'Insert After prev', desc: 'newNode->next = prev->next ثم prev->next = newNode — الترتيب إجباري.' }
        ],
        easyGuide: {
          title: 'فرق الشرط بين «الطباعة» و «الوقوف عند آخر عقدة»',
          analogy: 'لو عايز تعدّي على كل المحطات (Print) امشي لحد ما تقع برّه القطر (`curr != nullptr`). لكن لو عايز تربط عربية جديدة في آخر القطر، اقف في آخر عربية نفسها (`curr->next != nullptr`).',
          steps: [
            'لو head == nullptr → خلي head = newNode وارجع.',
            'غير كده، لف while (curr->next != nullptr) curr = curr->next;.',
            'اربط آخر عقدة: curr->next = newNode;.'
          ],
          shortcut: 'Print: while(curr != nullptr) | Append: while(curr->next != nullptr).'
        },
        notebook: [
          { en: 'Insert at end: O(n) with head only, O(1) with tail pointer.', ar: 'الإدراج في النهاية O(n) مع head فقط، و O(1) مع وجود tail.' },
          { en: 'Middle insert: newNode->next = prev->next; prev->next = newNode;', ar: 'الإدراج في الوسط يربط الجديدة بالتالية أولاً قبل تعديل prev->next.' }
        ],
        depth: {
          title: 'عمق الامتحان: حالات الحافة في Insert at Position',
          paragraphs: [
            'لازم تختبر 3 حالات في أي دالة Insert by Position: (1) pos == 0 (تعديل head)، (2) pos في المنتصف (الوصول لـ pos-1)، (3) pos أكبر من طول القائمة (توقف آمن بدون Crash عند curr == nullptr).'
          ],
          formula: 'while (curr->next != nullptr) curr = curr->next;  curr->next = newNode;'
        },
        midQuiz: {
          q: 'في Singly Linked List فيها A → B → C، أردنا إدراج X بعد A. ما الترتيب الصحيح للسطرين؟',
          options: ['A->next = X; ثم X->next = A->next;', 'X->next = A->next; ثم A->next = X;', 'head = X; ثم X->next = A;', 'A->next = nullptr; ثم X->next = B;'],
          answer: 1,
          why: 'لازم نخزّن عنوان B داخل X->next الأول (X->next = A->next)، وبعدين نربط A بـ X. عكس السطرين يجعل X->next يشاور على X نفسها ويفقد B و C.'
        },
        enPoints: ['End insertion requires traversing to curr->next == nullptr unless a tail pointer is maintained.', 'Middle insertion saves prev->next in newNode->next before updating prev->next.']
      },
      {
        explain: [
          'حذف أول عقدة (Delete First) عملية **O(1)** بشرط خطوتين أمان: التأكد أولاً إن القائمة مش فاضية (`if (!head) return;`)، ثم حفظ عنوان العقدة الأولى في مؤشر مؤقت `temp = head` قبل تحريك `head = head->next`، وأخيراً `delete temp`.',
          'لو كانت القائمة فيها عقدة واحدة بس، `head->next` هيكون `nullptr`، فبعد الحذف `head` بيبقى `nullptr` تلقائياً (ولو عندك `tail` لازم تصفره كمان لـ `nullptr`).'
        ],
        points: [
          { term: 'Empty Guard', desc: 'فحص if (head == nullptr) return; يمنع الـ Crash في القائمة الفاضية.' },
          { term: '3-Line Pattern', desc: 'Node* temp = head; head = head->next; delete temp; — الزمن O(1).' },
          { term: 'Memory Leak Trap', desc: 'لو عملت head = head->next من غير delete للعقدة القديمة، العقدة تفضل محجوزة في الـ Heap (Memory Leak).' }
        ],
        easyGuide: {
          title: 'ثلاثية حذف الرأس في O(1)',
          analogy: 'امسك التذكرة القديمة في إيدك (`temp`)، انقل الطابور للي بعده (`head = head->next`)، وبعدين قطّع التذكرة القديمة (`delete temp`).',
          steps: [
            'افحص: لو head == nullptr ارجع.',
            'احفظ الرأس: Node* temp = head; ثم head = head->next;.',
            'حرّر الذاكرة: delete temp;.'
          ],
          shortcut: 'temp = head → head = head->next → delete temp (O(1)).'
        },
        notebook: [
          { en: 'Delete first is O(1); save old head in temp before advancing and deleting.', ar: 'حذف الأول O(1) بحفظ العنوان القديم ثم تحريك head ثم delete.' },
          { en: 'Single-node list becomes empty (head = nullptr; and tail = nullptr if used).', ar: 'حذف العقدة الوحيدة يرجع head (وtail) إلى nullptr.' }
        ],
        depth: {
          title: 'عمق الامتحان: ليه ما نعملش delete head ثم head = head->next؟',
          paragraphs: [
            'لأن بمجرد تنفيذ `delete head;` الذاكرة اللي فيها `head->next` أصبحت محرّرة (Undefined Behavior / Use-After-Free). لازم تقرأ `head->next` قبل ما تعمل `delete`.'
          ],
          formula: 'if (!head) return; Node* t = head; head = head->next; delete t;'
        },
        enPoints: ['Delete first executes in O(1) by advancing head and freeing the saved old node.', 'Calling delete before reading head->next is undefined behavior (use-after-free).']
      },
      {
        explain: [
          'حذف آخر عقدة في Singly Linked List تكلفته **O(n)** حتى لو معاك `tail` pointer! ليه؟ لأنك محتاج توصل للعقدة **قبل الأخيرة** (`prev`) عشان تخلي `prev->next = nullptr`، وفي Singly مفيش مؤشر للخلف.',
          'حذف عقدة محددة بقيمة معينة (Delete Specific) له 3 حالات: (1) القائمة فاضية، (2) القيمة في `head` نفسه (ننفّذ Delete First)، (3) القيمة في الوسط أو الآخر (نتحرك بـ `prev` و `curr` ونعمل Bypass: `prev->next = curr->next;` ثم `delete curr;`).'
        ],
        points: [
          { term: 'Why Delete Last is O(n)', desc: 'حتى مع وجود tail، في Singly List لا يوجد prev pointer للرجوع للعقدة قبل الأخيرة.' },
          { term: 'Single-Node Edge Case', desc: 'لو القائمة فيها عقدة واحدة (head->next == nullptr): احذف head واجعل head = nullptr (وtail = nullptr).' },
          { term: 'Bypass Before Delete', desc: 'في حذف الوسط: prev->next = curr->next ثم delete curr؛ لا تنسَ حالة العنصر غير الموجود.' }
        ],
        easyGuide: {
          title: 'سر الـ Two Pointers (prev و curr) في الحذف',
          analogy: 'عشان تشيل حلقة من سلسلة حديد، لازم إيد تمسك الحلقة اللي قبلها (`prev`) عشان تلحمها في اللي بعدها (`curr->next`) قبل ما ترمي الحلقة المحذوفة.',
          steps: [
            'لو القائمة فاضية → ارجع. لو الهدف عند head → نفّذ Delete First.',
            'امشي بـ prev و curr لحد ما تلاقي الهدف أو curr == nullptr.',
            'لو لقيته: prev->next = curr->next; delete curr;.'
          ],
          shortcut: 'Singly Delete Last = O(n) حتى بـ tail! | Doubly Delete Last بـ tail = O(1).'
        },
        notebook: [
          { en: 'Delete last in Singly List is O(n) even with a tail pointer.', ar: 'حذف الأخير في Singly List تكلفته O(n) حتى مع وجود tail.' },
          { en: 'Delete specific: bypass via prev->next = curr->next, then delete curr.', ar: 'حذف عقدة وسطى يتجاوزها عبر prev->next = curr->next ثم يحررها.' }
        ],
        depth: {
          title: 'عمق الامتحان: فخ Singly + tail في الحذف vs الإضافة',
          paragraphs: [
            'سؤال امتحان شهير جداً: وجود `tail` pointer في Singly Linked List يخلّي Insert at End في O(1)، لكن Delete at End يفضل **O(n)** لأنك لسه محتاج تجيب العقدة اللي قبل tail عشان تصفّر next بتاعها.',
            'عشان تخلي Delete at End في O(1)، محتاج Doubly Linked List مع tail.'
          ],
          formula: 'Singly+tail: Append=O(1), DeleteLast=O(n) | Doubly+tail: Append=O(1), DeleteLast=O(1)'
        },
        enPoints: ['Deleting the tail node in a singly list is O(n) because finding the predecessor requires traversal.', 'Specific deletion must handle empty list, head match, middle/tail match, and not-found cases.']
      },
      {
        explain: [
          'المرور على القائمة (Traversal) والبحث فيها (Search) كلاهما يبدأ بمؤشر مؤقت `Node* curr = head;` ويتحرك بـ `curr = curr->next;` لحد `nullptr`.',
          'القاعدة الذهبية: **ممنوع** تحرّك `head` نفسه أثناء الطباعة أو البحث! لو حرّكت `head` هينتهي بـ `nullptr` وتكون ضيّعت القائمة كلها. البحث في Linked List دايماً **Sequential Search O(n)** (ما ينفعش Binary Search بكفاءة لعدم وجود Random Access).'
        ],
        points: [
          { term: 'Never Mutate head', desc: 'استخدم مؤشراً مؤقتاً curr = head للطباعة والبحث حتى يظل head ثابتاً عند البداية.' },
          { term: 'Traversal vs Search', desc: 'المرور يزور جميع العقد دائماً O(n)؛ البحث يتوقف مبكراً عند أول تطابق (أفضل حالة O(1)، أسوأ O(n)).' },
          { term: 'No O(log n) Binary Search', desc: 'عدم وجود فهرسة مباشرة يجعل الوصول للمنتصف O(n)، لذا البحث الثنائي غير عملي على Linked List.' }
        ],
        easyGuide: {
          title: 'إزاي تتتبع البحث في القائمة؟',
          analogy: 'زي ما تدور على اسم في كشف ورقي من فوق لتحت: بتحط صباعك (`curr`) وتنزل سطر سطر من غير ما تقطع الصفحة.',
          steps: [
            'عرّف Node* curr = head;',
            'لف while (curr != nullptr): لو curr->data == key ارجع true.',
            'انقل curr = curr->next؛ لو خرجت من اللوب ارجع false.'
          ],
          shortcut: 'curr = head (مش head نفسه!) | Search: Best O(1), Worst O(n).'
        },
        notebook: [
          { en: 'Always traverse with a temporary pointer; never overwrite head.', ar: 'استخدم مؤشراً مؤقتاً للمرور ولا تغيّر head أبداً.' },
          { en: 'Linked list search is linear O(n); random access is unavailable.', ar: 'البحث في القائمة المرتبطة خطي O(n) لعدم توفر الوصول العشوائي.' }
        ],
        depth: {
          title: 'عمق الامتحان: عدد المقارنات في Linked List Search',
          paragraphs: [
            'في قائمة طولها n=5، لو العنصر في أول عقدة = مقارنة واحدة O(1)، ولو في آخر عقدة أو مش موجود أصلاً = 5 مقارنات O(n).',
            'خلي بالك: لو الدالة بتعمل return false جوا else داخل اللوب، هتقف من أول عقدة مش مطابقة وده bug شهير.'
          ],
          formula: 'for (Node* c = head; c; c = c->next) if (c->data == key) return true; return false;'
        },
        enPoints: ['Use a temporary iterator pointer so head remains intact.', 'Linear search is O(1) best case and O(n) worst/not-found case.']
      },
      {
        explain: [
          'تطبيقات المحاضرة (زي قطار عربات Train Cars أو قائمة مواد طالب Subjects) بتوضح إن `data` جوا الـ Node مش شرط تكون `int` واحد؛ ممكن تكون `struct` كامل فيه `id`, `name`, `credits` أو تكون Template `Node<T>`.',
          'عند حل أي مسألة برمجية على Linked List في الامتحان، اختبر كودك ذهنياً على 4 حالات حافة: قائمة فارغة، قائمة بعقدة واحدة، التعديل عند أول عقدة، والتعديل عند آخر عقدة.'
        ],
        points: [
          { term: 'Composite Payload', desc: 'يمكن للـ Node تخزين struct أو كائن كامل (مثل Subject فيه id و name) أو استخدام Template<T>.' },
          { term: '4 Mandatory Edge Tests', desc: 'Empty list | Single-node list | Head operation | Tail operation.' },
          { term: 'Real-World Fit', desc: 'مناسبة لما الإدراج والحذف المتكرر في البداية أو الوسط أهم من الوصول العشوائي بالفهرس.' }
        ],
        easyGuide: {
          title: 'قائمة فحص قبل تسليم أي كود Linked List في الامتحان',
          analogy: 'أي كود Linked List بيقع في الامتحان بيقع في واحدة من 4 مصايد ثابتة؛ راجعهم قبل ما تسلّم الورقة.',
          steps: [
            'هل عالجت head == nullptr؟',
            'هل عالجت حالة عقدة واحدة (head->next == nullptr)؟',
            'هل ربطت newNode->next قبل تعديل prev->next أو head؟ وهل عملت delete للعقدة المحذوفة؟'
          ],
          shortcut: '4 Edge Cases: Empty · 1-Node · Head · Tail.'
        },
        notebook: [
          { en: 'Nodes can store any struct/object payload or generic type T.', ar: 'العقدة تخزّن أي struct مركّب أو نوع عام T.' },
          { en: 'Always verify empty, single-node, head, and tail boundary cases.', ar: 'اختبر دائماً حالات الفارغة والعقدة الواحدة والرأس والذيل.' }
        ],
        depth: {
          title: 'عمق الامتحان: تصميم Node لمواد طالب (Subjects)',
          paragraphs: [
            'لو المسألة طلبت قائمة مواد لكل مادة `code` و `name` و `hours`: إما تحطهم مباشرة جوا `struct Node` أو تحطهم في `struct Subject` وتعمل `Node<Subject>`. عمليات الإضافة والحذف والبحث بالـ `code` بتتبع نفس القوالب بالظبط.'
          ],
          formula: 'struct Subject { string code, name; int hours; }; struct Node { Subject info; Node* next; };'
        },
        enPoints: ['Payloads can be rich structs or templated types, not just primitives.', 'Correctness depends on handling empty, single-node, head, and tail edge cases.']
      }
    ],
    summary: {
      leadPoints: [
        'الـ Linked List تخزّن عقداً متفرقة في الـ Heap مربوطة بمؤشرات؛ الإدراج والحذف في البداية O(1) والوصول والبحث O(n).',
        'الترتيب الذهبي في الإدراج: وصّل newNode->next أولاً قبل تعديل head أو prev->next وإلا فقدت باقي القائمة.',
        'في Singly Linked List، حذف آخر عقدة يظل O(n) حتى بوجود tail pointer لأنك تحتاج الوصول للعقدة السابقة.',
        'في Circular Linked List لا يوجد nullptr، لذا شرط التوقف في المرور هو العودة لـ head (عبر do-while).'
      ],
      comparisons: [
        {
          title: 'مقارنة شاملة: Singly vs Doubly vs Circular Linked List',
          headers: ['وجه المقارنة', 'Singly', 'Doubly', 'Circular (Singly)'],
          rows: [
            ['المؤشرات في العقدة', 'next فقط', 'prev و next', 'next فقط (آخرها يعود لـ head)'],
            ['اتجاه المرور', 'للأمام فقط', 'للأمام وللخلف', 'دائري للأمام بلا nullptr'],
            ['Insert at Head', 'O(1)', 'O(1)', 'O(1) مع tail (وإلا O(n) لتحديث آخر عقدة)'],
            ['Delete at Head', 'O(1)', 'O(1)', 'O(1) مع tail (تحديث tail->next)'],
            ['Delete at Tail (مع tail)', 'O(n) (لا يوجد prev)', 'O(1) عبر tail->prev', 'O(n) (لا يوجد prev)'],
            ['شرط نهاية المرور', 'curr == nullptr', 'curr == nullptr', 'curr == head (بعد أول خطوة)']
          ]
        }
      ],
      formulas: [
        {
          title: 'Insert at Beginning & Insert After prev (الترتيب الإجباري)',
          lines: [
            '// Insert at Head — O(1)',
            'Node* n = new Node(x);  n->next = head;  head = n;',
            '// Insert after prev — O(1) given prev',
            'Node* n = new Node(x);  n->next = prev->next;  prev->next = n;'
          ],
          steps: [
            'اربط العقدة الجديدة بالباقي أولاً (n->next = ...).',
            'عدّل المؤشر السابق ليشير للجديدة ثانياً.'
          ]
        },
        {
          title: 'Delete First & Delete Specific Value',
          lines: [
            'if (!head) return; Node* t = head; head = head->next; delete t;',
            '// Delete key in middle: while (curr && curr->data != key) { prev = curr; curr = curr->next; }',
            'if (curr) { prev->next = curr->next; delete curr; }'
          ],
          steps: [
            'افحص القائمة الفاضية وحالة كون الهدف عند head أولاً.',
            'تجاوز العقدة بـ prev->next = curr->next قبل استدعاء delete curr.'
          ]
        }
      ],
      traps: [
        { title: 'فخ 1: عكس سطري Insert at Head', badge: 'Memory Leak', points: ['كتابة head = n قبل n->next = head تضيّع القائمة القديمة وتعمل Self-Loop.', 'الصح دائماً: n->next = head ثم head = n.'] },
        { title: 'فخ 2: تحريك head نفسه أثناء الطباعة', badge: 'فخ شائع', points: ['لو كتبت while(head) head = head->next; فقدت القائمة بالكامل.', 'استخدم دائماً Node* curr = head.'] },
        { title: 'فخ 3: ظنّ أن tail يجعل Delete Last في O(1) لـ Singly', badge: 'فخ Big-O', points: ['في Singly List، حذف الآخر يحتاج تعديل next للعقدة قبل الأخيرة، وده O(n).', 'الـ tail يُسرّع Insert at End فقط إلى O(1).'] },
        { title: 'فخ 4: while(curr != nullptr) في Circular List', badge: 'Infinite Loop', points: ['القائمة الدائرية السليمة لا تحتوي nullptr أبداً.', 'استخدم do { ... curr = curr->next; } while (curr != head);.'] },
        { title: 'فخ 5: delete head قبل قراءة head->next', badge: 'Crash', points: ['قراءة ذاكرة بعد delete هي Undefined Behavior.', 'احفظ العقدة في temp، حرّك head، ثم delete temp.'] }
      ]
    },
    quiz: [
      { q: 'ماذا يمثل المتغير head في Singly Linked List؟', options: ['قيمة أول عنصر في القائمة', 'مؤشر يحمل عنوان أول عقدة (أو nullptr إذا كانت فارغة)', 'عدد العقد في القائمة', 'عنوان آخر عقدة في القائمة'], answer: 1, whyPoints: ['head هو Node* يحمل عنوان أول Node في الـ Heap.', 'عندما تكون القائمة فارغة يكون head == nullptr.'] },
      { q: 'ماذا يحدث إذا عكسنا سطري الإدراج في البداية وكتبنا head = newNode; ثم newNode->next = head;؟', options: ['تُدرج العقدة بشكل سليم في النهاية', 'تشير newNode إلى نفسها وتُفقد بقية القائمة (Memory Leak)', 'يعطي الكومبايلر Syntax Error', 'تُحذف آخر عقدة فقط'], answer: 1, whyPoints: ['بمجرد تنفيذ head = newNode نفقد عنوان الرأس القديم، ثم newNode->next = head يجعلها تشير لنفسها في حلقة لا نهائية.'] },
      { q: 'ما التعقيد الزمني لـ Insert at Beginning و Delete First في Singly Linked List؟', options: ['O(n) و O(n)', 'O(1) و O(n)', 'O(1) و O(1)', 'O(log n) و O(1)'], answer: 2, whyPoints: ['العمليتان تعدّلان مؤشر head ورابطة واحدة فقط بدون المرور على بقية العقد، لذا كلاهما O(1).'] },
      { q: 'في Singly Linked List تحتوي على head و tail معاً، ما تعقيد Insert at End و Delete at End؟', options: ['كلاهما O(1)', 'Insert at End = O(1) و Delete at End = O(n)', 'Insert at End = O(n) و Delete at End = O(1)', 'كلاهما O(n)'], answer: 1, whyPoints: ['بوجود tail نربط tail->next = newNode مباشرة في O(1).', 'لكن حذف tail يتطلب الوصول للعقدة التي تسبقه لتصفير next الخاص بها، ولا يوجد prev pointer في Singly لذا هو O(n).'] },
      { q: 'أي شرط توقف صحيح للوصول إلى آخر عقدة في Singly Linked List غير فارغة بغرض الإضافة بعدها؟', options: ['while (curr != nullptr)', 'while (curr->next != nullptr)', 'while (curr == head)', 'while (head != nullptr)'], answer: 1, whyPoints: ['while (curr->next != nullptr) يوقف curr عند آخر عقدة فعلية حتى نستطيع ربط curr->next = newNode.', 'أما while (curr != nullptr) فينهي الحلقة و curr == nullptr.'] },
      { q: 'أي نوع من القوائم هو الأنسب لتنفيذ زرّي Back و Forward في متصفح الويب بكفاءة O(1)؟', options: ['Singly Linked List', 'Doubly Linked List', 'Static 1D Array', 'Singly Circular Linked List'], answer: 1, whyPoints: ['Doubly Linked List توفر مؤشري prev و next، مما يسمح بالتحرك للخلف والأمام في O(1).'] },
      { q: 'في Circular Linked List سليمة وغير فارغة، ماذا يحدث لو نفذنا while (curr != nullptr) curr = curr->next;؟', options: ['يتوقف عند آخر عقدة', 'يدخل في حلقة لا نهائية (Infinite Loop)', 'يحذف القائمة', 'يرجع false فوراً'], answer: 1, whyPoints: ['في القائمة الدائرية يشير ذيل القائمة إلى head ولا يوجد nullptr، فيستمر الدوران للأبد.', 'الصحيح استخدام do-while والتوقف عند curr == head.'] },
      { q: 'في القائمة A → B → C، نريد حذف B ولدينا مؤشر prev على A ومؤشر curr على B. ما الترتيب الآمن؟', options: ['delete curr; ثم prev->next = curr->next;', 'prev->next = curr->next; ثم delete curr;', 'head = curr->next; ثم delete curr;', 'curr->next = prev; ثم delete curr;'], answer: 1, whyPoints: ['يجب قراءة curr->next وربطها بـ prev->next قبل استدعاء delete curr لتفادي Use-After-Free.'] },
      { q: 'لماذا لا يُفضَّل تطبيق Binary Search على Linked List مرتبة؟', options: ['لأن القيم في Linked List لا يمكن ترتيبها', 'لأن الوصول للعنصر الأوسط يتطلب O(n) لعدم وجود Random Access', 'لأن Linked List لا تدعم المقارنة <', 'لأن Binary Search يعمل على القوائم الدائرية فقط'], answer: 1, whyPoints: ['كفاءة Binary Search O(log n) تعتمد على الوصول للمنتصف a[mid] في O(1)، وهو غير متوفر في Linked List.'] },
      { q: 'إذا كانت القائمة تحتوي عقدة واحدة فقط (head -> [5|nullptr]) وحذفناها، ما القيمة الصحيحة لـ head؟', options: ['5', 'تظل على نفس العنوان المحذوف', 'nullptr', '0x1'], answer: 2, whyPoints: ['بعد نقل head = head->next تصبح head تساوي nullptr، ثم نحرر العقدة القديمة بـ delete.'] },
      { q: 'ما الخطأ في كتابة while (head != nullptr) { cout << head->data; head = head->next; } داخل دالة print() عضو في الكلاس؟', options: ['سيطبع العناصر بترتيب عكسي', 'سيُصفّر head ويضيّع مرجع القائمة الأصلية بالكامل', 'لن يطبع أول عنصر', 'سيسبب Compile Error'], answer: 1, whyPoints: ['تعديل head مباشرة داخل دالة عضو يغيّر عضو الكلاس نفسه ويترك القائمة مفقودة في الذاكرة؛ الصحيح استخدام Node* curr = head.'] },
      { q: 'في قائمة من 5 عقد، كم مقارنة يحتاجها البحث التسلسلي إذا كان العنصر المطلوب غير موجود؟', options: ['1 مقارنة', '3 مقارنات', '5 مقارنات', '6 مقارنات'], answer: 2, whyPoints: ['يمر البحث على كل العقد الخمس ويقارن كل واحدة حتى يصل إلى nullptr، بإجمالي n = 5 مقارنات.'] }
    ]
  };

  /* =========================================================================
   * LECTURE 3: Recursion, Call Stack, Fibonacci, Reverse Print & Backtracking (8 groups)
   * ========================================================================= */
  R['3'] = {
    groups: [
      {
        explain: [
          'الاستدعاء الذاتي (Recursion) هو أسلوب لحل مسألة عن طريق استدعاء الدالة لنفسها على نسخة أصغر من نفس المسألة. أي دالة Recursive سليمة لازم تتكوّن من ركنين: **Base Case** (شرط التوقف المباشر بدون استدعاء) و **General / Recursive Case** (الخطوة اللي بتقرّبنا من الـ Base Case).',
          'أشهر مثال هو المضروب: `fact(0) = 1` (Base Case)، و `fact(n) = n * fact(n-1)` للأعداد `n > 0` (General Case). لو غاب الـ Base Case أو الاستدعاء ما قرّبش منه، بيحصل **Infinite Recursion** وينتهي بـ **Stack Overflow**.'
        ],
        points: [
          { term: 'Base Case', desc: 'حالة بسيطة لها إجابة مباشرة بدون استدعاء ذاتي؛ هي التي توقف سلسلة الاستدعاءات.' },
          { term: 'General (Recursive) Case', desc: 'يُقسّم المسألة لنسخة أصغر تتجه حتماً نحو الـ Base Case.' },
          { term: 'Stack Overflow', desc: 'يحدث عند غياب Base Case أو عدم الاقتراب منه (مثل نداء fact(-1) بدون حماية).' }
        ],
        easyGuide: {
          title: 'الـ Recursion زي الدمية الروسية (Matryoshka)',
          analogy: 'بتفتح دمية كبيرة تلاقي جواها دمية أصغر، لحد ما توصل لأصغر دمية مقفولة (Base Case)؛ ساعتها تبدأ ترجع وتقفلهم بالترتيب العكسي.',
          steps: [
            'حدّد أصغر حالة تقدر تحلها فوراً → دي الـ Base Case.',
            'اكتب العلاقة بين f(n) و f(n-1) → دي الـ General Case.',
            'تأكد إن المعامل بيصغر فعلاً ناحية الـ Base Case (مش بيكبر أو بيثبت!).'
          ],
          shortcut: 'Recursion = Base Case + Smaller Subproblem → Convergence.'
        },
        notebook: [
          { en: 'Base case stops recursion; recursive case shrinks the problem toward it.', ar: 'حالة الأساس توقف الاستدعاء، والحالة العامة تصغّر المسألة نحوها.' },
          { en: 'Missing/unreachable base case causes Stack Overflow.', ar: 'غياب أو عدم الوصول لشرط التوقف يؤدي لنفاد Call Stack.' }
        ],
        depth: {
          title: 'عمق الامتحان: تتبع fact(4) نزولاً وصعوداً',
          paragraphs: [
            'مرحلة النزول (Winding): fact(4) → 4*fact(3) → 3*fact(2) → 2*fact(1) → 1*fact(0). عند fact(0) يرجع 1.',
            'مرحلة الصعود (Unwinding): fact(1)=1، fact(2)=2، fact(3)=6، fact(4)=24. إجمالي الاستدعاءات لـ fact(n) هو n + 1 استدعاء.'
          ],
          formula: 'fact(0) = 1;  fact(n) = n * fact(n - 1)   // Calls = n + 1, Space = O(n)'
        },
        enPoints: ['Every valid recursive function requires a reachable base case and a shrinking recursive step.', 'Unbounded recursion exhausts call-stack memory (Stack Overflow).']
      },
      {
        explain: [
          'كل استدعاء لدالة بيحجز **Activation Record (Stack Frame)** مستقل على الـ **Call Stack** فيه نسخة خاصة من الباراميترات والمتغيرات المحلية وعنوان الرجوع (Return Address). وعندما ينتهي النداء (LIFO)، يُزال الإطار وتُستأنف الدالة اللي نادته.',
          'أنواع الـ Recursion في المنهج: **Direct** (دالة تنادي نفسها مباشرة)، **Indirect** (A تنادي B و B تنادي A)، و **Tail Recursion** (الاستدعاء الذاتي هو آخر عملية بالكامل ولا يوجد أي حساب بعده، فيمكن تحويله بسهولة لـ Loop).'
        ],
        points: [
          { term: 'Call Stack (LIFO)', desc: 'آخر استدعاء يبدأ هو أول استدعاء ينتهي ويرجع قيمته؛ كل استدعاء له متغيراته المستقلة.' },
          { term: 'Direct vs Indirect', desc: 'Direct: f → f | Indirect (Mutual): f → g → f.' },
          { term: 'Tail Recursion', desc: 'لا توجد أي عملية بعد الاستدعاء الذاتي (عكس n * fact(n-1) التي تنتظر الضرب بعد الرجوع).' }
        ],
        easyGuide: {
          title: 'إزاي تعرف هل الدالة Tail Recursive ولا لأ؟',
          analogy: 'اسأل نفسك: لما النداء الداخلي يرجّع النتيجة، هل الدالة لسه هتعمل ضرب أو جمع أو طباعة بعده؟ لو أيوه → مش Tail! لو بترجع النتيجة كما هي فوراً → Tail.',
          steps: [
            'بص على سطر الـ recursive call في آخر الدالة.',
            'لو مكتوب return n * fact(n-1); → لسه فيه ضرب بعد الرجوع (Non-Tail).',
            'لو مكتوب return f(n-1, acc*n); → مفيش شغل بعده (Tail Recursive).'
          ],
          shortcut: 'fact(n) = n * fact(n-1) هي Non-Tail لأن الضرب يحصل وقت الرجوع!'
        },
        notebook: [
          { en: 'Each recursive call gets its own stack frame (params + locals + return addr).', ar: 'لكل استدعاء إطار مستقل على الـ Call Stack يحفظ متغيراته وعنوان رجوعه.' },
          { en: 'Tail recursion has no pending work after the recursive call.', ar: 'الـ Tail Recursion لا يحتوي أي عمليات معلّقة بعد الاستدعاء الذاتي.' }
        ],
        depth: {
          title: 'عمق الامتحان: فخ التتبع قبل وبعد النداء الذاتي',
          paragraphs: [
            'قارن بين طباعة `cout << n` قبل `f(n-1)` (تطبع تنازلياً: 3 2 1 في مرحلة النزول) وطباعتها بعد `f(n-1)` (تطبع تصاعدياً: 1 2 3 في مرحلة الرجوع). هذا السؤال من أكثر أسئلة الـ Output Tracing تكراراً.'
          ],
          formula: 'Print before call → Descending (Winding) | Print after call → Ascending (Unwinding)'
        },
        enPoints: ['Call stack frames store isolated local state in LIFO order.', 'Tail recursion performs no post-call work and converts cleanly into iteration.']
      },
      {
        explain: [
          'دالة Fibonacci في سلايدات المحاضرة `rFibNum(a, b, n)` معمّمة بحيث تقبل أي أول رقمين `a` و `b` مش بس 0 و 1! لما `n == 1` ترجع `a`، ولما `n == 2` ترجع `b`، وغير كده ترجع `rFibNum(a, b, n-1) + rFibNum(a, b, n-2)`.',
          'الاستدعاء هنا **Binary / Tree Recursion** (كل نداء يولّد نداءين)، وده بيسبب تكرار حساب نفس القيم مرات كتيرة جداً فالتعقيد الزمني بيكون أُسّي **O(2ⁿ)** رغم إن عمق الـ Stack هو **O(n)** فقط.'
        ],
        points: [
          { term: 'Two Base Cases', desc: 'n == 1 يرجع a، و n == 2 يرجع b — لازم حالتين أساس لأن الخطوة بتطرح 1 و 2.' },
          { term: 'Generalized Trace', desc: 'لـ rFibNum(2, 3, 4): الحد 1=2، الحد 2=3، الحد 3=5، الحد 4=8.' },
          { term: 'Exponential Time', desc: 'النسخة الـ Naive Recursive زمنها O(2^n) بسبب إعادة حساب نفس الفروع، بينما الـ Iterative زمنها O(n).' }
        ],
        easyGuide: {
          title: 'ارسم شجرة الاستدعاءات لـ Fibonacci',
          analogy: 'كل نداء بيخلف فرعين (شمال n-1 ويمين n-2)؛ اجمع قيم الأوراق (a و b) تطلع النتيجة.',
          steps: [
            'لـ rFibNum(2, 3, 4): اكتب الحدود بالتسلسل: 2, 3, 5, 8 (ده للتأكد السريع).',
            'ارسم الشجرة: f(4) → f(3) + f(2).',
            'فك f(3) → f(2) + f(1) = 3 + 2 = 5، اجمع عليها f(2)=3 → الناتج 8.'
          ],
          shortcut: 'rFibNum(a,b,n): Time = O(2^n), Stack Depth = O(n), Base Cases = 2.'
        },
        notebook: [
          { en: 'rFibNum(a, b, n) uses two base cases (n==1 → a, n==2 → b).', ar: 'الدالة تحتاج حالتي توقف لأنها تستدعي n-1 و n-2.' },
          { en: 'Naive recursive Fibonacci is O(2^n) time due to overlapping subproblems.', ar: 'النسخة العودية البسيطة زمنها أسي O(2^n) لتكرار حساب نفس القيم.' }
        ],
        depth: {
          title: 'عمق الامتحان: عدد الاستدعاءات في rFibNum(2, 3, 4)',
          paragraphs: [
            'استدعاءات rFibNum(2,3,4): نداء لـ 4 → ينادي 3 و 2 → والـ 3 تنادي 2 و 1. إذن إجمالي عدد النداءات = 5 نداءات (1 لـ 4، 1 لـ 3، 2 لـ 2، 1 لـ 1).',
            'لاحظ إن عمق الـ Call Stack في أي لحظة لا يتجاوز n = 4 (لأن الفرع الأيسر ينتهي ويفضّي إطاراته قبل ما الفرع الأيمن يبدأ).'
          ],
          formula: 'T(n) = T(n-1) + T(n-2) + O(1) ≈ O(2^n)  |  Space (Stack Depth) = O(n)'
        },
        midQuiz: {
          q: 'ما القيمة التي ترجعها rFibNum(2, 3, 5) حسب تعريف المحاضرة (الحد 1 = a، الحد 2 = b)؟',
          options: ['8', '11', '13', '15'],
          answer: 2,
          why: 'الحدود هي: 1→2، 2→3، 3→5، 4→8، 5→(8+5) = 13.'
        },
        enPoints: ['Two base cases are required because recursion steps back by both 1 and 2.', 'Tree recursion yields O(2^n) time complexity with O(n) maximum stack depth.']
      },
      {
        explain: [
          'دالة إيجاد أكبر عنصر في مصفوفة `largest(list, lower, upper)` في السلايدات بتستخدم مجالاً شاملاً `[lower, upper]`. حالة التوقف هي `lower == upper` (عنصر واحد فقط، إذن هو الأكبر).',
          'في الحالة العامة، نحسب `max = largest(list, lower + 1, upper)` ثم نقارن `list[lower]` مع `max` ونرجع الأكبر. التعقيد الزمني **O(n)** وعمق الـ Stack **O(n)**.'
        ],
        points: [
          { term: 'Inclusive Bounds', desc: 'المجال [lower, upper] شامل للطرفين؛ الاستدعاء الأول هو largest(a, 0, n-1).' },
          { term: 'Base Case', desc: 'عند lower == upper نرجع list[lower] مباشرة.' },
          { term: 'Complexity', desc: 'n استدعاءات و n-1 مقارنات → Time O(n) و Space O(n) على الـ Call Stack.' }
        ],
        easyGuide: {
          title: 'تتبع largest([4, 9, 2], 0, 2)',
          analogy: 'كل عنصر بيسأل باقي المصفوفة «مين أكبر واحد فيكم؟» وبعدين يقارن نفسه بالنتيجة.',
          steps: [
            'largest(0,2) يسأل largest(1,2) الذي يسأل largest(2,2).',
            'Base Case: largest(2,2) يرجع a[2] = 2.',
            'صعوداً: max(9, 2) = 9، ثم max(4, 9) = 9.'
          ],
          shortcut: 'Base: lower == upper → return list[lower] | Calls = n.'
        },
        notebook: [
          { en: 'largest(list, a, b): base a==b, else max(list[a], largest(list, a+1, b)).', ar: 'مقارنة أول عنصر مع أكبر عنصر في الباقي حتى مجال من عنصر واحد.' },
          { en: 'Runs in O(n) time and O(n) auxiliary stack space.', ar: 'التعقيد الزمني O(n) والذاكرة الإضافية O(n) للـ Call Stack.' }
        ],
        depth: {
          title: 'عمق الامتحان: فخ استدعاء largest(a, 0, n)',
          paragraphs: [
            'انتبه في الكود: لو المصفوفة حجمها n، الاستدعاء الصحيح هو `largest(a, 0, n - 1)` مش `n`، لأن المجال شامل، فلو بعت `n` هيقرأ `a[n]` خارج الحدود!'
          ],
          formula: 'largest(a, lo, hi) = (lo == hi) ? a[lo] : max(a[lo], largest(a, lo+1, hi))'
        },
        enPoints: ['Inclusive range [lower, upper] shrinks from lower+1 until lower == upper.', 'Performs n-1 comparisons in O(n) time and O(n) stack space.']
      },
      {
        explain: [
          'دالة `reversePrint(Node* curr)` تطبع عناصر Singly Linked List بالعكس من غير ما تحتاج `prev` pointer ولا تعدّل أي رابطة في القائمة! السر هو استخدام الـ **Call Stack** كـ Stack ضمني.',
          'بمجرد ما تكتب `reversePrint(curr->next)` **قبل** `cout << curr->data`، البرنامج ينزل لحد `nullptr`، وأثناء الرجوع (Unwinding) يطبع العقد من الآخر للأول.'
        ],
        points: [
          { term: 'Order of Lines', desc: 'النداء الذاتي أولاً ثم الطباعة = طباعة عكسية. الطباعة أولاً ثم النداء = طباعة طبيعية.' },
          { term: 'List Unmodified', desc: 'القائمة نفسها لا تتغير ولا تتعكس روابطها؛ الطباعة فقط هي المعكوسة.' },
          { term: 'Hidden Space Cost', desc: 'التعقيد الزمني O(n) والمكاني O(n) بسبب إطارات الـ Call Stack.' }
        ],
        easyGuide: {
          title: 'سحر سطرين في Linked List',
          analogy: 'زي ما تدخل نفق وتسجّل أسماء المحطات في دماغك، وأول ما توصل آخر النفق ترجع وتقولهم بالعكس.',
          steps: [
            'if (curr == nullptr) return; (شرط التوقف).',
            'reversePrint(curr->next); (انزل للآخر الأول).',
            'cout << curr->data << " "; (اطبع وأنت راجع).'
          ],
          shortcut: 'Call then Print = Reverse | Print then Call = Forward | الروابط لا تتغير!'
        },
        notebook: [
          { en: 'reversePrint uses the call stack as an implicit LIFO buffer.', ar: 'الطباعة العكسية تستغل الـ Call Stack كمكدس ضمني دون تعديل القائمة.' },
          { en: 'Time O(n), Stack Space O(n); original links remain intact.', ar: 'الزمن O(n) ومساحة الاستدعاء O(n) مع بقاء القائمة دون تغيير.' }
        ],
        depth: {
          title: 'عمق الامتحان: فرق reversePrint عن reverseList',
          paragraphs: [
            'انتبه لصيغة السؤال: `reversePrint` تطبع فقط بالعكس وتترك `head` والوصلات كما هي في O(n) space. أما عكس القائمة فعلياً (`reverseList`) فبيغيّر روابط `next` و `head`.'
          ],
          formula: 'void reversePrint(Node* c){ if(!c) return; reversePrint(c->next); cout<<c->data; }'
        },
        enPoints: ['Placing print after the recursive call outputs a singly list in reverse without mutating links.', 'Requires O(n) call-stack space, which can overflow on very long lists.']
      },
      {
        explain: [
          'نظرياً أي خوارزمية Recursive يمكن كتابتها بـ Iteration (Loop + Explicit Stack عند الحاجة) والعكس. لكن عملياً كل أسلوب له مكانه.',
          'الـ Iteration أسرع غالباً وبيوفر ذاكرة O(1) في المسائل الخطية (زي factorial و sum و Fibonacci) لأنه خالي من overhead إنشاء إطارات الدوال. أما الـ Recursion فأوضح وأقصر بكتير في الهياكل المتفرعة (Trees, Graphs, Backtracking).'
        ],
        points: [
          { term: 'Performance & Memory', desc: 'الـ Iteration يتفادى Function Call Overhead ومخاطر Stack Overflow.' },
          { term: 'Readability & Fit', desc: 'الـ Recursion طبيعي جداً مع Trees (Pre/In/Postorder) و Divide-and-Conquer و Backtracking.' },
          { term: 'Equivalence', desc: 'أي خوارزمية عودية يمكن تحويلها لحلقة باستخدام Stack صريح.' }
        ],
        easyGuide: {
          title: 'إمتى Recursion وإمتى Loop؟',
          analogy: 'لو المسألة خط مستقيم (Factorial, Array Sum) استخدم Loop. لو المسألة شجرة بتتفرع (BST, N-Queens) الـ Recursion يكتبها في 4 سطور بدل 40 سطر.',
          steps: [
            'هل المسألة خطية بسيطة؟ → Iteration أسرع وأوفر للذاكرة.',
            'هل المسألة شجرية أو فيها Backtracking؟ → Recursion أنظف بكتير.',
            'في الامتحان: «Recursion is always faster than iteration» → False دائماً!'
          ],
          shortcut: 'Iteration = Faster & O(1) space | Recursion = Cleaner for Trees & Backtracking.'
        },
        notebook: [
          { en: 'Recursion adds stack-frame overhead; it is rarely faster than iteration.', ar: 'الاستدعاء الذاتي يضيف عبء إطارات الـ Stack وليس أسرع عادةً من الحلقات.' },
          { en: 'Prefer recursion for naturally recursive structures like trees.', ar: 'يُفضّل الاستدعاء الذاتي للهياكل الشجرية والمتفرعة.' }
        ],
        depth: {
          title: 'عمق الامتحان: مقارنة Recursion vs Iteration',
          paragraphs: [
            'تذكّر الثلاث نقاط الأساسية للمقارنة في أسئلة المقالي أو T/F: (1) الزمن: الـ Recursion فيه Call Overhead، (2) الذاكرة: الـ Recursion يستهلك O(depth) على الـ Stack، (3) الخطر: اللوب اللانهائي يجمّد البرنامج لكن الـ Recursion اللانهائي يسبب Stack Overflow Crash.'
          ],
          formula: 'Infinite Loop → Hangs CPU  |  Infinite Recursion → Stack Overflow Crash'
        },
        enPoints: ['Iteration avoids function-call overhead and stack-space growth.', 'Recursion improves clarity for hierarchical/branching problems like trees and backtracking.']
      },
      {
        explain: [
          'مثال الـ **8-Queens (N-Queens)** يوضّح مفهوم **Backtracking** المبني على Recursion: نضع ملكة في كل صف بالتتابع، وقبل النزول للصف التالي نفحص إن الموضع آمن (لا يشارك أي ملكة سابقة نفس العمود أو نفس القطر).',
          'إذا وصلنا لطريق مسدود في صف معين (لا يوجد عمود آمن)، نرجع خطوة للخلف (Backtrack) للصف السابق ونحرّك ملكته للعمود التالي المتاح — هذا المثال إثرائي يوضح قوة Recursion في البحث بالتجربة والتراجع.'
        ],
        points: [
          { term: 'Conflict Check', desc: 'نفس العمود: c1 == c2 | نفس القطر: |r1 - r2| == |c1 - c2|.' },
          { term: 'Pruning', desc: 'رفض الموضع المتعارض مبكراً يوفر استكشاف آلاف الحالات الفاسدة.' },
          { term: 'Backtrack Step', desc: 'عند فشل كل الأعمدة في الصف r، نلغي الاختيار ونعود للصف r-1 لتجربة بديل.' }
        ],
        easyGuide: {
          title: 'شرط القطر السحري في 8-Queens',
          analogy: 'زي المتاهة: بتمشي في طريق، لو لقيته مسدود بترجع لآخر تقاطع وتجرب طريق تاني.',
          steps: [
            'اختبر العمود: هل c1 == c2؟ لو آه → تعارض.',
            'اختبر القطر: هل |r1 - r2| == |c1 - c2|؟ لو آه → تعارض.',
            'لو آمن → ضع الملكة وانزل لـ row + 1؛ لو فشل الباقي → شيل الملكة وجرّب العمود التالي.'
          ],
          shortcut: 'Diagonal conflict ⇔ |r1 - r2| == |c1 - c2|.'
        },
        notebook: [
          { en: 'Backtracking tries a choice, recurses, and undoes it upon conflict.', ar: 'التراجع يجرّب اختياراً ثم يستدعي ذاتياً ويلغيه عند الفشل.' },
          { en: 'Two queens share a diagonal iff |r1 - r2| == |c1 - c2|.', ar: 'ملكتان على نفس القطر إذا وفقط إذا تساوى فرق الصفوف مع فرق الأعمدة.' }
        ],
        depth: {
          title: 'عمق الامتحان: فحص تعارض ملكتين',
          paragraphs: [
            'مثال: ملكة في (1, 2) وملكة في (3, 4). فرق الصفوف |3-1| = 2، وفرق الأعمدة |4-2| = 2 → إذن هما على نفس القطر (تعارض!). أما (1, 2) و (3, 5) ففرق الصفوف 2 وفرق الأعمدة 3 → آمنتان.'
          ],
          formula: 'Safe(r, c) ⇔ ∀k < r: col[k] != c  AND  |r - k| != |c - col[k]|'
        },
        enPoints: ['Backtracking incrementally builds candidates and abandons branches violating constraints.', 'Diagonal attacks satisfy |r1 - r2| == |c1 - c2|.']
      },
      {
        explain: [
          'عند مواجهة أي مسألة Recursion جديدة في الامتحان (زي `sum(n)` أو `power(x, n)` أو عدّ الأرقام)، اتبع خطوات ثابتة: اكتب الـ Base Case، حدد خطوة التصغير، وتتبع التنفيذ في جدول بعمودين: النزول (Calls) والرجوع (Returns).',
          'الخطأ الأكثر شيوعاً في التتبع اليدوي هو نسيان العمليات اللي بعد الاستدعاء الذاتي أو نسيان استدعاء الـ Base Case عند عدّ إجمالي النداءات.'
        ],
        points: [
          { term: '3-Step Design', desc: '1) حدّد Base Case  2) اكتب Relation بين n و n-1  3) تحقق من الاقتراب من Base Case.' },
          { term: 'Trace Table', desc: 'اكتب كل نداء فوق بعضه (Stack) ثم ارجع من فوق لتحت وعوّض بالقيم.' },
          { term: 'Guard Negative Input', desc: 'في دوال مثل sum(n) و fact(n)، استخدام n <= 0 كـ Base Case يحمي من الأعداد السالبة.' }
        ],
        easyGuide: {
          title: 'وصفة سريعة لتتبع أي دالة Recursion في الامتحان',
          analogy: 'اكتب الاستدعاءات زي سلم نازل، وأول ما تخبط في الأرض (Base Case) اطلع السلم تاني وأنت بتعوض بالأرقام.',
          steps: [
            'عوّض بالقيمة الأولى واكتب السطر اللي بعده معلقاً.',
            'كرّر لحد ما توصل لـ Base Case وتاخد رقم صريح.',
            'ارجع عوّض بالرقم في السطر اللي قبله لحد أول استدعاء.'
          ],
          shortcut: 'sum(n) = n + sum(n-1), sum(0) = 0 → sum(4) = 10 في 5 استدعاءات.'
        },
        notebook: [
          { en: 'sum(n) = n + sum(n-1) with sum(0) = 0 makes n+1 calls.', ar: 'دالة المجموع تحتاج n+1 استدعاء وتعمل في O(n) زمناً وذاكرة.' },
          { en: 'Always trace both winding (descent) and unwinding (return) phases.', ar: 'تتبّع دائماً مرحلتي النزول والرجوع على الـ Call Stack.' }
        ],
        depth: {
          title: 'عمق الامتحان: تتبع سريع لـ power(2, 3)',
          paragraphs: [
            'power(2, 3) = 2 * power(2, 2) = 2 * (2 * power(2, 1)) = 2 * (2 * (2 * power(2, 0))) = 2 * 2 * 2 * 1 = 8. عدد الاستدعاءات = 4.'
          ],
          formula: 'power(x, 0) = 1;  power(x, n) = x * power(x, n - 1)'
        },
        enPoints: ['Verify termination by checking that every recursive branch strictly approaches the base case.', 'Trace both call descent and return unwinding to avoid off-by-one errors.']
      }
    ],
    summary: {
      leadPoints: [
        'أي دالة Recursion سليمة تحتاج Base Case قابل للوصول و Recursive Case يُصغّر المسألة نحوه، وإلا يحدث Stack Overflow.',
        'كل استدعاء يُنشئ Stack Frame مستقل على الـ Call Stack (LIFO)؛ ما قبل النداء يُنفّذ نزولاً وما بعده يُنفّذ صعوداً.',
        'rFibNum(a, b, n) تحتاج حالتي توقف (n==1 و n==2) وزمنها O(2^n) وعمق Stack O(n).',
        'reversePrint تطبع القائمة بالعكس في O(n) دون تعديل روابطها، و الـ Iteration أسرع عموماً في المسائل الخطية.'
      ],
      comparisons: [
        {
          title: 'مقارنة شاملة: Recursion vs Iteration',
          headers: ['وجه المقارنة', 'Recursion', 'Iteration (Loops)'],
          rows: [
            ['آلية التكرار', 'الدالة تستدعي نفسها', 'حلقات for / while'],
            ['شرط التوقف', 'Base Case (وإلا Stack Overflow)', 'شرط الحلقة (وإلا Infinite Loop)'],
            ['استهلاك الذاكرة', 'O(depth) على الـ Call Stack', 'O(1) غالباً (بدون إطارات إضافية)'],
            ['السرعة (Overhead)', 'أبطأ بسبب إنشاء/هدم Stack Frames', 'أسرع بدون Function Call Overhead'],
            ['الأنسب لـ', 'Trees, Graphs, Backtracking, D&C', 'المسائل الخطية: Factorial, Sum, Linear Search'],
            ['طول الكود ووضوحه', 'أقصر وأوضح في الهياكل المتفرعة', 'أطول في الهياكل الشجرية (يحتاج Stack صريح)']
          ]
        }
      ],
      formulas: [
        {
          title: 'قوالب الـ Recursion الأربعة في المحاضرة',
          lines: [
            'int fact(int n) { return (n <= 0) ? 1 : n * fact(n - 1); }',
            'int rFib(int a, int b, int n) { return (n==1)? a : (n==2)? b : rFib(a,b,n-1)+rFib(a,b,n-2); }',
            'int largest(int a[], int lo, int hi) { if (lo==hi) return a[lo]; int m=largest(a,lo+1,hi); return a[lo]>m?a[lo]:m; }',
            'void revPrint(Node* c) { if (!c) return; revPrint(c->next); cout << c->data << " "; }'
          ],
          steps: [
            'حدّد شرط التوقف في أول سطر دائماً.',
            'انتبه: في revPrint النداء قبل الطباعة لعكس الترتيب دون تغيير القائمة.'
          ]
        }
      ],
      traps: [
        { title: 'فخ 1: اعتبار fact(n) = n * fact(n-1) دالة Tail Recursive', badge: 'فخ مفاهيمي', points: ['ليست Tail Recursive لأن عملية الضرب `n *` تنتظر رجوع الاستدعاء.', 'الـ Tail Recursion لا يترك أي عملية معلّقة بعد النداء الذاتي.'] },
        { title: 'فخ 2: نسيان Base Case في عدّ الاستدعاءات', badge: 'فخ تتبع', points: ['fact(4) تقوم بـ 5 استدعاءات (4,3,2,1,0) وليس 4.', 'sum(4) تقوم بـ 5 استدعاءات أيضاً حتى sum(0).'] },
        { title: 'فخ 3: طباعة قبل النداء vs بعد النداء', badge: 'فخ Output', points: ['الطباعة قبل f(n-1) تطبع تنازلياً (نزولاً).', 'الطباعة بعد f(n-1) تطبع تصاعدياً (صعوداً).'] },
        { title: 'فخ 4: ظن أن reversePrint تعكس القائمة في الذاكرة', badge: 'فخ Linked List', points: ['reversePrint تطبع القيم بالعكس فقط وتبقي الروابط كما هي.', 'تكلفتها المكانية O(n) بسبب الـ Call Stack.'] },
        { title: 'فخ 5: «Recursion دائماً أسرع من Loops»', badge: 'فخ T/F', points: ['خاطئ تماماً! الـ Recursion غالباً أبطأ بسبب Call Stack Overhead.', 'ميزته الأساسية هي وضوح الكود في المسائل الشجرية والمتفرعة.'] }
      ]
    },
    quiz: [
      { q: 'ما الشرطان الأساسيان لصحة أي دالة Recursive؟', options: ['استخدام مؤشرات و Loops داخل الدالة', 'وجود Base Case قابل للوصول و General Case يصغّر المسألة نحوه', 'أن تكون الدالة من نوع void فقط', 'أن تكون البيانات مخزنة في Array'], answer: 1, whyPoints: ['بدون Base Case أو بدون تصغير المسألة نحوه، لا تتوقف الدالة ويحدث Stack Overflow.'] },
      { q: 'ماذا يحدث عملياً إذا استدعينا دالة Recursive بلا Base Case؟', options: ['يعطي Compile Error دائماً', 'يتوقف تلقائياً بعد 1000 نداء', 'يحدث Stack Overflow وينهار البرنامج وقت التشغيل', 'يرجع القيمة 0 تلقائياً'], answer: 2, whyPoints: ['كل استدعاء يستهلك إطاراً جديداً على الـ Call Stack حتى تمتلئ ذاكرة الـ Stack وينهار البرنامج.'] },
      { q: 'ما هيكل البيانات الذي يستخدمه نظام التشغيل لتتبع استدعاءات الدوال العودية (Activation Records)؟', options: ['Queue (FIFO)', 'Stack (LIFO)', 'Binary Search Tree', 'Adjacency Matrix'], answer: 1, whyPoints: ['الـ Call Stack يعمل بمبدأ LIFO: آخر دالة تم استدعاؤها هي أول دالة تنتهي وترجع لسابقتها.'] },
      { q: 'لماذا لا تُعدّ الدالة int fact(int n){ return n==0 ? 1 : n * fact(n-1); } من نوع Tail Recursion؟', options: ['لأنها تستدعي نفسها مباشرة', 'لأنها لا تزال تحتاج تنفيذ عملية الضرب (n *) بعد رجوع الاستدعاء الذاتي', 'لأنها تستخدم المعامل int', 'لأن لها Base Case واحد فقط'], answer: 1, whyPoints: ['الـ Tail Recursion يشترط ألا توجد أي عملية معلّقة بعد رجوع الاستدعاء الذاتي.'] },
      { q: 'عند استدعاء الدالة: void f(int n){ if(n==0) return; f(n-1); cout << n << " "; } بالقيمة f(3)، ما المخرجات؟', options: ['3 2 1', '1 2 3', '0 1 2 3', '3 2 1 0'], answer: 1, whyPoints: ['الطباعة تأتي بعد الاستدعاء الذاتي، فتنزل الدالة حتى 0 ثم تطبع أثناء الرجوع: 1 ثم 2 ثم 3.'] },
      { q: 'كم عدد الاستدعاءات الكلي للدالة fact(4) إذا كان شرط التوقف n == 0؟', options: ['3 استدعاءات', '4 استدعاءات', '5 استدعاءات', '6 استدعاءات'], answer: 2, whyPoints: ['تُستدعى الدالة للقيم: 4، 3، 2، 1، 0 — أي n + 1 = 5 استدعاءات.'] },
      { q: 'ما ناتج rFibNum(2, 3, 4) في تعريف المحاضرة (الحد الأول a=2 والثاني b=3)؟', options: ['5', '7', '8', '13'], answer: 2, whyPoints: ['الحدود بالترتيب: 2 (الأول)، 3 (الثاني)، 5 (الثالث)، 8 (الرابع).'] },
      { q: 'ما التعقيد الزمني لـ Naive Recursive Fibonacci مقارنةً بعمق الـ Call Stack الأقصى؟', options: ['الزمن O(n) والعمق O(1)', 'الزمن O(2^n) والعمق O(n)', 'الزمن O(n^2) والعمق O(n^2)', 'الزمن O(log n) والعمق O(log n)'], answer: 1, whyPoints: ['تفرّع كل استدعاء إلى فرعين يسبب زمناً أسياً O(2^n)، لكن أقصى عمق نشط على الـ Stack في أي لحظة هو O(n).'] },
      { q: 'عند استدعاء reversePrint(head) على قائمة 10 → 20 → 30، ما المخرجات وما حالة القائمة بعدها؟', options: ['تطبع 30 20 10 وتتغير القائمة لتصبح 30 → 20 → 10', 'تطبع 30 20 10 وتظل القائمة كما هي 10 → 20 → 30', 'تطبع 10 20 30 وتظل القائمة كما هي', 'تطبع 30 20 10 وتحذف العقد'], answer: 1, whyPoints: ['reversePrint تعتمد على الـ Call Stack للطباعة العكسية فقط ولا تعدّل أي مؤشر next أو head.'] },
      { q: 'في دالة largest(list, lower, upper) بالمجال الشامل، ما شرط التوقف الصحيح؟', options: ['lower > upper', 'lower == 0', 'lower == upper', 'upper == 0'], answer: 2, whyPoints: ['عندما يتساوى lower و upper يحتوي المجال على عنصر واحد فقط وهو الأكبر بالضرورة: return list[lower].'] },
      { q: 'في مسألة 8-Queens (مثال إضافي للـ Backtracking)، متى تكون ملكتان في (r1, c1) و (r2, c2) على نفس القطر؟', options: ['عندما r1 + r2 == c1 + c2', 'عندما |r1 - r2| == |c1 - c2|', 'عندما r1 == c2 فقط', 'عندما r1 * c1 == r2 * c2'], answer: 1, whyPoints: ['القطر يميل بزاوية 45 درجة، أي أن القيمة المطلقة لفرق الصفوف تساوي القيمة المطلقة لفرق الأعمدة.'] },
      { q: 'أي عبارة صحيحة عند المقارنة بين Recursion و Iteration؟', options: ['Recursion دائماً أسرع وأقل استهلاكاً للذاكرة', 'Iteration أسرع غالباً في المسائل الخطية، بينما Recursion أوضح للهياكل الشجرية', 'لا يمكن تحويل دالة Recursive إلى Iteration', 'Iteration يسبب Stack Overflow عند الخطأ في الشرط'], answer: 1, whyPoints: ['الحلقات تتجنب عبء Stack Frames، بينما الـ Recursion يتفوق في البساطة والوضوح مع الأشجار والـ Backtracking.'] }
    ]
  };
})();
