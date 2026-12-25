/* Original per-page study cues for already public CS200 PDFs. */
window.DSSlidePages = {
 "1": [
  {
   "heading": "Course introduction",
   "caption": "الملف ده أول محاضرة CS200 للدكتور أحمد؛ فيها الأساس للمصفوفات والقوالب قبل دراسة كل هيكل لوحده."
  },
  {
   "heading": "Agenda",
   "caption": "رتّب مذاكرتك: معنى Data Structure وADT، التصنيفات، ثم 1D و2D arrays وقوالب C++."
  },
  {
   "heading": "Definition of data structure",
   "caption": "التنظيم مش مجرد تخزين قيم؛ طريقة التنظيم بتحدد سرعة الوصول والتعديل والعلاقة بين العناصر."
  },
  {
   "heading": "Abstract data type",
   "caption": "الـADT يحدد السلوك المسموح (مثل push/pop)، بعيدًا عن طريقة تخزين الهيكل."
  },
  {
   "heading": "ADT operations",
   "caption": "إضافة وحذف وقراءة وتعديل؛ نفس الخدمات ممكن ننفذها بمصفوفة أو قائمة مرتبطة."
  },
  {
   "heading": "Stack ADT",
   "caption": "تخيّل رصّة أطباق: آخر طبق اتحط هو أول واحد يتشال، بغض النظر عن التنفيذ."
  },
  {
   "heading": "Queue ADT",
   "caption": "اللي يقف في أول الطابور يتخدم الأول: أضف من rear واحذف من front."
  },
  {
   "heading": "Primitive types",
   "caption": "int وchar ونحوهم أدوات اللغة الأساسية؛ القيمة الواحدة مش مجموعة عقَد."
  },
  {
   "heading": "Non-primitive types",
   "caption": "الأنواع المركّبة ممكن تجمع قيمًا أو تبني هيكلًا كاملًا زي Array أو Class."
  },
  {
   "heading": "Non-primitive examples",
   "caption": "اقرأ جدول الأمثلة: String للنص، arrays للقيم من نفس النوع، classes/objects لأنواع مخصصة."
  },
  {
   "heading": "Primitive vs non-primitive",
   "caption": "الجدول يقارن شكل القيم والأحجام والطرق المتاحة. التفاصيل تعتمد على اللغة؛ متعممش مثال Java على C++."
  },
  {
   "heading": "Linear structures",
   "caption": "الترتيب هنا متسلسل؛ الوصول المنطقي له اتجاه حتى لو العناصر مش متجاورة في الذاكرة."
  },
  {
   "heading": "Linear examples",
   "caption": "الجدول يربط Array بالفهارس، Linked List بالروابط، Stack بـLIFO، وQueue بـFIFO."
  },
  {
   "heading": "Non-linear structure",
   "caption": "في الشجرة والرسم البياني، العنصر ممكن يرتبط بأكتر من عنصر مش بجار واحد فقط."
  },
  {
   "heading": "Tree and graph examples",
   "caption": "الشجرة بتمثل الهرم، والرسم البياني شبكة علاقات زي الطرق؛ الاتنين غير خطيين."
  },
  {
   "heading": "Linear vs non-linear table",
   "caption": "المقارنة في الترتيب والمستويات وطريقة المرور: خطي مباشر، وغير خطي يحتاج خوارزمية تناسب الروابط."
  },
  {
   "heading": "Array definition",
   "caption": "العناصر من نفس النوع ومتجاورة؛ أول خانة index=0. اكتب طولًا صالحًا وحدودًا صحيحة."
  },
  {
   "heading": "Initialization",
   "caption": "في مثال numbers تقدر تهيّئ عند التعريف أو تعيّن العناصر بعده بالـindex؛ الخانة الأولى رقمها صفر."
  },
  {
   "heading": "Access and modify",
   "caption": "المثال يقرأ العنصر الأول 10 والثالث 30، ثم يعدل العنصر الثاني ليصبح 25."
  },
  {
   "heading": "Traversing the array",
   "caption": "الحلقة تزور كل عنصر حسب i من صفر لحد قبل الطول. الشرط i<n يمنع قراءة خارج الحدود."
  },
  {
   "heading": "Multidimensional arrays",
   "caption": "ده بداية الانتقال من صف قيم واحد إلى أكثر من محور؛ حدد حجم كل محور منفصل."
  },
  {
   "heading": "Two-dimensional arrays",
   "caption": "المصفوفة 2D زي جدول صفوف وأعمدة؛ متخلطش بين عدد الصفوف وعدد الأعمدة."
  },
  {
   "heading": "Rows and columns",
   "caption": "exams[ROWS][COLS] هنا 4 صفوف × 3 أعمدة، يبقى 12 خانة."
  },
  {
   "heading": "Indexing a matrix",
   "caption": "exams[2][2]=86 يكتب في الصف الثالث والعمود الثالث؛ الفهرسة بتبدأ بصفر."
  },
  {
   "heading": "Program: company sales",
   "caption": "الكود بيجهز sales بثلاث إدارات وأربعة أرباع سنة، وجدول لتسجيل قيمة كل إدارة في كل ربع."
  },
  {
   "heading": "Nested input and summation",
   "caption": "حلقة الإدارات تحيط بحلقة الأرباع؛ الأولى للإدخال والثانية لجمع sales[div][qtr] في totalSales."
  },
  {
   "heading": "Program output",
   "caption": "الـConsole يمثل إدخال مبيعات الأرباع ثم طباعة الإجمالي؛ تتبّع مصدر كل مدخل بدل تخمينه."
  },
  {
   "heading": "2D initialization",
   "caption": "في جدول 2×2 القيم {84,78} للصف الأول و{92,97} للثاني؛ التهيئة الناقصة تتصفّر."
  },
  {
   "heading": "Matrix function parameter",
   "caption": "getExams يعرف COLS من تعريف الدالة، ويأخذ عدد الصفوف argument؛ لازم يعرف عرض الصف."
  },
  {
   "heading": "Address formula diagram",
   "caption": "الرسم يحسب عنوان arr[i][j] من البداية والإزاحة: (i×COLS+j)×sizeof(int)."
  },
  {
   "heading": "showArray definition",
   "caption": "دالة العرض فيها حلقتان متداخلتان، وsetw يظبط عرض الأعمدة أثناء الطباعة."
  },
  {
   "heading": "Calling showArray",
   "caption": "الدالة نفسها تعرض جدولين بأعداد صفوف مختلفة طالما COLS ثابت؛ كل استدعاء يمرر rows المناسبة."
  },
  {
   "heading": "Sum all elements: data",
   "caption": "في المثال numbers مصفوفة 5×5 وtotal يبدأ بصفر؛ استعد للمرور على 25 قيمة."
  },
  {
   "heading": "Sum all elements: code",
   "caption": "اجمع كل الخانات في متغير واحد؛ لا تصفّر total عند الانتقال بين الصفوف لو المطلوب مجموع الكل."
  },
  {
   "heading": "Row averages: data",
   "caption": "جدول scores فيه ثلاثة طلاب وخمس درجات لكل طالب، والمطلوب متوسط منفصل لكل صف."
  },
  {
   "heading": "Row averages: loop",
   "caption": "total يتصفّر لكل طالب قبل حلقة الدرجات؛ المتوسط هو مجموع صف واحد مقسوم على NUM_SCORES."
  },
  {
   "heading": "Column averages: data",
   "caption": "نفس درجات الطلاب، لكن المطلوب متوسط كل اختبار عبر الطلاب؛ بدل المحور اللي بتجمع عليه."
  },
  {
   "heading": "Column averages: loop",
   "caption": "خلي col في الحلقة الخارجية وrow في الداخلية؛ اقسم كل مجموع على NUM_STUDENTS."
  },
  {
   "heading": "Three or more dimensions",
   "caption": "المقطع ده بينقل نفس فكرة الفهارس لثلاثة أبعاد أو أكتر بدل الاكتفاء بجدول 2D."
  },
  {
   "heading": "3D array example",
   "caption": "rectSolid[2][3][5] فيها 30 عنصرًا؛ في باراميتر المصفوفة يلزم تحديد الأحجام بعد أول بُعد."
  },
  {
   "heading": "C++ templates",
   "caption": "السلايد عنوان انتقال: بدل كتابة نفس الدالة لكل نوع، هنستخدم معامل نوع عام."
  },
  {
   "heading": "Template definition",
   "caption": "Templates تسمح بإعادة استخدام الكود مع type محدد وقت الـcompile، مع اشتراط صلاحية العمليات لنوعه."
  },
  {
   "heading": "Overloading vs template",
   "caption": "المقارنة تعرض نسخًا لنفس منطق المقارنة بأنواع مختلفة؛ Template تختصر تكرار المنطق."
  },
  {
   "heading": "Template types",
   "caption": "الرسم يقسم قوالب C++ إلى Function Template وClass Template؛ ده تمهيد للأمثلة البعدية."
  },
  {
   "heading": "Function template syntax",
   "caption": "الأمر template<typename T> يجعل T اسم النوع العام؛ اكتب نوع الإرجاع والباراميترات على أساسه."
  },
  {
   "heading": "maximum template",
   "caption": "الدالة maximum تقارن a وb بعملية > وترجع الأكبر من نفس النوع T."
  },
  {
   "heading": "Template calls",
   "caption": "maximum تعمل على 5 و10، أو 3.14 و2.71، أو حرفين. النوع المستنتج يختلف حسب المدخل."
  },
  {
   "heading": "Class template syntax",
   "caption": "استخدم T في الأعضاء والـmethods وصرّح عن نوع الكلاس عند الإنشاء."
  },
  {
   "heading": "Box example divider",
   "caption": "بداية مثال Class Template لقيمة واحدة. راجع تنفيذ Box<T> في السلايد التالي."
  },
  {
   "heading": "Box class and calls",
   "caption": "Box<int> تخزن 50، وBox<string> تخزن Hello؛ الدالة show تستخدم نفس تعريف الكلاس."
  },
  {
   "heading": "Pair example divider",
   "caption": "تمهيد لمثال ثاني بمعاملين للنوع بدل T واحد؛ التنفيذ في السلايد التالي."
  },
  {
   "heading": "Pair class",
   "caption": "Pair<T1,T2> تخزن first وsecond بنوعين ممكن يختلفوا، مثل string مع int."
  },
  {
   "heading": "Lecture closing",
   "caption": "انتهت المحاضرة الأولى؛ اختبر الفهارس وحساب عنوان 2D والفرق بين Function/Class Template قبل الانتقال."
  }
 ],
 "2": [
  {
   "heading": "Linked lists introduction",
   "caption": "المحاضرة الثانية عن القوائم المرتبطة وتنفيذها بلغة C++؛ ركّز على المؤشرات."
  },
  {
   "heading": "Agenda",
   "caption": "تبدأ بفكرة Linked List وأنواعها، بعدين تنفيذ SLL والعمليات التطبيقية والتاسكات."
  },
  {
   "heading": "Learning outcomes",
   "caption": "الهدف إنك تعرف تبني Node وتنفذ عمليات القائمة بالرسم والكود، مش حفظ التعريف بس."
  },
  {
   "heading": "Linked list definition",
   "caption": "العقد مش لازم تكون جنب بعض؛ الـpointer يحدد العنوان التالي ويصنع الترتيب."
  },
  {
   "heading": "Core components",
   "caption": "Node فيها قيمة وعنوان، وHead هو مؤشر البداية وليس قيمة العنصر نفسه."
  },
  {
   "heading": "Memory representation",
   "caption": "الرسم يوضح عقدًا في أماكن متفرقة في الذاكرة وعناوين تربطها؛ الترتيب تحدده الوصلات."
  },
  {
   "heading": "Linked list types",
   "caption": "بداية أمثلة Singly وDoubly وCircular؛ لاحظ عدد المؤشرات واتجاه الحركة في كل نوع."
  },
  {
   "heading": "Singly linked list",
   "caption": "كل عقدة لها next واحد؛ المرور يبدأ من head باتجاه النهاية فقط."
  },
  {
   "heading": "Navigation example",
   "caption": "السلايد يضرب مثال سجل التنقل. عمليًا الرجوع للأمام والخلف بسهولة يناسب Doubly أكثر من Singly."
  },
  {
   "heading": "Doubly linked list",
   "caption": "وجود prev مع next يسمح بالمرور للأمام والخلف، لكن كل تعديل قد يغيّر رابطين."
  },
  {
   "heading": "Circular linked list",
   "caption": "آخر Node ترجع للأولى بدل null؛ لو بتعدي على العناصر لازم تعرف إمتى وصلت للبداية."
  },
  {
   "heading": "SLL implementation",
   "caption": "بداية تنفيذ القائمة أحادية الاتجاه؛ هنعرّف بنيتها ثم الإضافة والحذف."
  },
  {
   "heading": "Singly node anatomy",
   "caption": "العقدة فيها data قيمة العنصر، وnext عنوان التالية؛ null عند نهاية القائمة."
  },
  {
   "heading": "Node implementation",
   "caption": "حوّل الرسم لتعريف C++ فيه data وpointer لنفس نوع العقدة."
  },
  {
   "heading": "LinkedList class",
   "caption": "الـclass المعروض يحتفظ بـhead وtail ويهيئ الاتنين nullptr في constructor."
  },
  {
   "heading": "SLL operations overview",
   "caption": "تمهيد للدوال الأساسية: إدخال، حذف، عرض، بحث. ابدأ بتصور حالة كل مؤشر."
  },
  {
   "heading": "Operations on a one-way chain",
   "caption": "بما إن المرور اتجاه واحد، الوصول إلى عقدة سابقة يحتاج مؤشر سابق أو مرور من الرأس."
  },
  {
   "heading": "Insertion divider",
   "caption": "الآن هنفصل الإضافة أول القائمة وآخرها وفي موضع محدد."
  },
  {
   "heading": "Insert at beginning diagram",
   "caption": "العقدة الجديدة توصل next بــhead القديم قبل تحديث head عشان ما تفقدش السلسلة."
  },
  {
   "heading": "Insert at beginning code",
   "caption": "لو head فاضي، الجديد رأس وذيل معًا؛ غير كده الجديد يشير للرأس القديم ثم يتغير head."
  },
  {
   "heading": "Insert at end diagram",
   "caption": "لو عندك tail استخدمه مباشرة؛ لو head بس تمشي للآخر؛ نهاية القائمة الجديدة next=null."
  },
  {
   "heading": "Insert at end code",
   "caption": "افحص tail==nullptr للحالة الفاضية. غير كده صِل tail القديم بالجديد، وبعدها حدّث tail."
  },
  {
   "heading": "Insert at position diagram",
   "caption": "قف عند العقدة السابقة للموضع، خلي الجديد يشير للتالي القديم، ثم عدّل next للسابقة."
  },
  {
   "heading": "Insert at position code",
   "caption": "الكود يتعامل مع position=1 بشكل خاص، ويمشي للموضع السابق في الباقي؛ راجع حدود position وتحديث tail."
  },
  {
   "heading": "Deletion divider",
   "caption": "بداية الحذف: الأول، الأخير، أو مكان في النص، مع تحرير الذاكرة بعد تعديل الوصلات."
  },
  {
   "heading": "Delete first diagram",
   "caption": "احفظ عنوان الرأس مؤقتًا، ثم حرك head إلى next. مينفعش تستخدم القديم بعد delete."
  },
  {
   "heading": "Delete first code",
   "caption": "افحص الفاضي، خزّن temp، غيّر head، وحرّر temp. لو بتحتفظ بـtail، صفّره عند حذف العقدة الوحيدة."
  },
  {
   "heading": "Delete last steps",
   "caption": "لو Node واحدة احذفها؛ لو أكثر، امشِ لقبل الأخيرة قبل تحرير الأخيرة وتصفير next."
  },
  {
   "heading": "Delete last code",
   "caption": "while يبحث عن العقدة قبل الذيل: temp->next->next==nullptr شرط التوقف. حدّث tail لو محفوظ."
  },
  {
   "heading": "Delete specific position steps",
   "caption": "لو المطلوب الأول تعامل زي delete first، وإلا امشِ للعقدة السابقة واضبط next لتتخطى المحذوفة."
  },
  {
   "heading": "Delete specific position code",
   "caption": "الرسم والكود يختبران موقع الحذف، ويتركان السلسلة متصلة قبل delete. راجع حالة آخر عقدة وموضع غير صالح."
  },
  {
   "heading": "Traversal divider",
   "caption": "المرور مختلف عن الحذف؛ الهدف إنك تزور العقد كلها من غير كسر الارتباط."
  },
  {
   "heading": "Display all nodes",
   "caption": "مؤشر current يبدأ من head؛ زُر القيمة ثم current=current->next حتى null."
  },
  {
   "heading": "Search divider",
   "caption": "انتقل من المرور على الكل للبحث عن قيمة معينة؛ التوقف هنا عند العثور أو النهاية."
  },
  {
   "heading": "Find a node by value",
   "caption": "افحص data لكل Node بالتتابع؛ التطابق نجاح، ووصول null فشل."
  },
  {
   "heading": "Search implementation",
   "caption": "في الكود return يحصل فور التطابق؛ رسالة عدم العثور تأتي بعد استنفاد القائمة، مش بعد أول اختلاف."
  },
  {
   "heading": "Lecture tasks divider",
   "caption": "المهم دلوقتي تحول العمليات الصغيرة لمشكلة فيها عقد وبيانات حقيقية."
  },
  {
   "heading": "Train management task",
   "caption": "التاسك يستخدم تسلسل عربات القطار: اختر قيمة تعريف لكل عربة وعمليات تعديل القائمة حسب السيناريو."
  },
  {
   "heading": "Registration system task",
   "caption": "المثال تسجيل المواد والطلاب؛ فكر في Node تحتوي بيانات المادة وإمكانية البحث والإضافة والعرض."
  },
  {
   "heading": "Lecture closing",
   "caption": "قبل Recursion تأكد إنك تقدر ترسم حالة head/next بعد إدخال وحذف عقدة وحيدة أو وسط السلسلة."
  }
 ],
 "3": [
  {
   "heading": "Recursion introduction",
   "caption": "المحاضرة الثالثة عن الاستدعاء الذاتي؛ الأمثلة تتدرج من factorial للقوائم والـBacktracking."
  },
  {
   "heading": "Objectives",
   "caption": "المطلوب تميّز Base Case وGeneral Case، وتقرأ recursive function وتعرف تتبّعها."
  },
  {
   "heading": "Agenda",
   "caption": "تعريف recursion ثم الدوال والأمثلة الكلاسيكية والمقارنة بالـiteration والـ8-Queens."
  },
  {
   "heading": "Recursive definition",
   "caption": "factorial مثال: 5! = 5×4!، أي المشكلة الأصلية بتتقلص لمسألة من نفس النوع."
  },
  {
   "heading": "Base and general cases",
   "caption": "حالة التوقف جواب مباشر، والحالة العامة تربط المسألة بنسخة أصغر؛ لازم الاتنين."
  },
  {
   "heading": "Termination",
   "caption": "اختبر إن General Case توصل فعلاً للـBase Case؛ وجود شرط لوحده مش كفاية."
  },
  {
   "heading": "Factorial trace",
   "caption": "الرسم يبدأ fact(4) وينزل إلى fact(0)=1؛ بعدين القيم ترجع وتتضرب لحد 24."
  },
  {
   "heading": "Recursive call frames",
   "caption": "كل استدعاء له parameter وvariables بتوعه، ووقت العودة يكمل من المكان اللي استدعى الفرع."
  },
  {
   "heading": "Direct, indirect, tail",
   "caption": "Direct تنادي نفسها، Indirect تلف عبر دالة أخرى، وTail ينتهي النداء من غير عمل إضافي بعد الرجوع."
  },
  {
   "heading": "Infinite recursion",
   "caption": "لو الشرط مش قابل للوصول، الـcalls تتراكم والذاكرة محدودة؛ البرنامج مش هيستمر للأبد عمليًا."
  },
  {
   "heading": "Design checklist",
   "caption": "حدد المدخلات، إمتى المشكلة بسيطة، وإزاي تصغرها من غير ما تغيّر معناها."
  },
  {
   "heading": "Classic examples",
   "caption": "هنشوف نفس فكرة التقليل والتوقف في Fibonacci والمصفوفات والقوائم."
  },
  {
   "heading": "Fibonacci recurrence",
   "caption": "كل حد بعد أول حدّين هو مجموع الحدين السابقين؛ المحاضرة بتسمح ببذور مختلفة."
  },
  {
   "heading": "Building the sequence",
   "caption": "الثالث مجموع الأول والثاني، والرابع مجموع الثاني والثالث؛ اكتبهم يدوي قبل الكود."
  },
  {
   "heading": "Generic Fibonacci algorithm",
   "caption": "a وb قيم البداية، وn ترتيب المطلوب؛ لو n=1 أو 2 استخدم قيمة البداية المناسبة."
  },
  {
   "heading": "Recursive Fibonacci function",
   "caption": "الفرعين يشتغلوا على n-1 وn-2. توقّع حساب نفس الحد أكثر من مرة في الطريقة البسيطة."
  },
  {
   "heading": "Fibonacci call tree",
   "caption": "رسم rFibNum(2,3,4) يوضح الفرعين؛ القيم 2،3،5،8، فالجواب 8."
  },
  {
   "heading": "Recursion on arrays and lists",
   "caption": "نطبّق دلوقتي recursion على تراكيب فيها جزء متبقّي أصغر، مش مجرد عدد."
  },
  {
   "heading": "Largest element definition",
   "caption": "المجال [a,b] يشمل الطرفين. لو عنصر واحد فهو الأكبر، وإلا قارن الأول بأكبر الباقي."
  },
  {
   "heading": "Reduce array range",
   "caption": "كل استدعاء يحرّك البداية خانة ويترك النهاية ثابتة؛ طول المجال يقل واحدًا."
  },
  {
   "heading": "Largest pseudocode",
   "caption": "احفظ نتيجة largest للجزء بعد الأول في max ثم قارنها بالعنصر الحالي."
  },
  {
   "heading": "Largest C++ function",
   "caption": "لو lowerIndex==upperIndex رجّع القيمة، وإلا استدعِ الجزء الأصغر وقارن من غير فقد نتيجة النداء."
  },
  {
   "heading": "Largest sample invocation",
   "caption": "الاستدعاء largest(list,0,3) بفحص أربع خانات؛ اكتب lower/upper في كل مستوى."
  },
  {
   "heading": "Largest call-stack diagram",
   "caption": "اتبع الرسم حتى lower=upper ثم ارجع بالقيمة الأكبر بعد كل مقارنة؛ النتيجة المعروضة 12."
  },
  {
   "heading": "Print linked list in reverse",
   "caption": "Singly لا تسمح بالمشي للخلف؛ نخلي ترتيب الطباعة يعتمد على رجوع النداءات بدل تغيير next."
  },
  {
   "heading": "Reverse printing logic",
   "caption": "أجّل طباعة أول عقدة إلى ما بعد طباعة القائمة التي بعدها؛ كرّر مع كل tail أصغر."
  },
  {
   "heading": "Reverse print pseudocode",
   "caption": "دالة reversePrint تنادي current->next أولًا ثم تطبع current->data بعد الرجوع."
  },
  {
   "heading": "Reverse print template",
   "caption": "التنفيذ العام يخلي نفس فكرة الطباعة صالحة لقوائم نوع T مناسب لطباعة قيمه."
  },
  {
   "heading": "Reverse print execution",
   "caption": "الرسم يبيّن النزول عبر الـnext والعودة بالعكس؛ الطباعة تحدث بعد النداء مش قبله."
  },
  {
   "heading": "Reverse print method",
   "caption": "ربط reverse printing بـclass القائمة: الواجهة العامة تبدأ من first، والمساعد يتتبّع عقدة بعقدة."
  },
  {
   "heading": "Recursion vs iteration",
   "caption": "الاتنين ينفعوا لنفس المسألة أحيانًا؛ قارن سهولة المنطق بتكلفة call stack والوقت."
  },
  {
   "heading": "8-Queens puzzle",
   "caption": "المثال يطلب وضع ملكات بلا تعارض؛ ده تطبيق إضافي يوضّح قوة recursion."
  },
  {
   "heading": "Backtracking",
   "caption": "كوّن حلًا جزئيًا، جرّب اختيارًا، ولو خالف الشروط ارجع واختبر بديلًا."
  },
  {
   "heading": "Representing placements",
   "caption": "خزّن عمود كل ملكة داخل صفها، عشان اختبار الأعمدة والأقطار يبقى واضح."
  },
  {
   "heading": "4-Queens example",
   "caption": "السلايد يوضح نسخة أصغر من المسألة للتجربة قبل 8×8؛ راجع شروط عدم التعارض."
  },
  {
   "heading": "Backtracking tree",
   "caption": "كل فرع اختيار محتمل؛ قطع فرع غير صالح يوفر تجربة كل تكملاته."
  },
  {
   "heading": "Checking diagonals",
   "caption": "ملكتان على قطر واحد إذا تساوى فرق الصفوف المطلق وفرق الأعمدة المطلق."
  },
  {
   "heading": "Chessboard diagram",
   "caption": "راجع تمثيل لوحة 8×8 ومواقع الملكات؛ كل صف يُعالج مع الاختيارات السابقة."
  },
  {
   "heading": "canPlaceQueen",
   "caption": "الدالة تختبر تعارض المكان الجديد مع الملكات اللي اتحدد مكانها بالفعل."
  },
  {
   "heading": "Recursion summary",
   "caption": "الاستدعاء الذاتي يتطلب توقفًا ومسألة أصغر؛ فرّق بين المباشر وغير المباشر والـtail."
  },
  {
   "heading": "Closing visual",
   "caption": "السلايد الأخير لا يحتوي نصًا مقروءًا جديدًا؛ اختبر فهم factorial وFibonacci وreverse printing قبل ترك المحاضرة."
  }
 ],
 "4": [
  {
   "heading": "Stack introduction",
   "caption": "المحاضرة الرابعة عن Stack، عمليًا على Array أو Linked List."
  },
  {
   "heading": "Agenda",
   "caption": "معنى Stack والعمليات الأساسية، ثم طريقتا التنفيذ."
  },
  {
   "heading": "Remember visual",
   "caption": "سلايد تذكير قبل التعريف؛ راجع التصنيف في السلايد التالي بدل افتراض تفاصيل مش مكتوبة."
  },
  {
   "heading": "Structure classification",
   "caption": "الـStack ضمن Linear Structures بجانب Array وQueue وLinked List؛ مش شجرة أو Graph."
  },
  {
   "heading": "Stack section",
   "caption": "عنوان الجزء الأول؛ بعده تعريف وسلوك المكدّس."
  },
  {
   "heading": "Basic idea",
   "caption": "زي رصّة أطباق: الإضافة والحذف يتمان من أعلى الرصّة."
  },
  {
   "heading": "LIFO property",
   "caption": "آخر قيمة دخلت لازم تخرج أولاً؛ push وpop على نفس الطرف."
  },
  {
   "heading": "Stack representations",
   "caption": "المكدّس ممكن يكون ثابت السعة بمصفوفة أو ديناميكي باستخدام عقد وروابط."
  },
  {
   "heading": "Stack operations map",
   "caption": "الرسم يجمع push/pop/peek/check operations؛ peek لا يحذف العنصر."
  },
  {
   "heading": "Push and pop overview",
   "caption": "push تضيف على top، وpop تحذف القمة. تأكد من وجود عنصر قبل الحذف."
  },
  {
   "heading": "Two implementations",
   "caption": "الفرق في مكان حفظ top: index لمصفوفة أو pointer لعقدة."
  },
  {
   "heading": "Array stack section",
   "caption": "بداية تنفيذ Stack بمصفوفة ثابتة؛ هنحتاج حد للسعة ومتغير top."
  },
  {
   "heading": "Array representation",
   "caption": "top يشير إلى موقع آخر عنصر مدخل. الحالة الفارغة لا تشير لخانة صالحة."
  },
  {
   "heading": "Stack class skeleton",
   "caption": "الكود يعرّف MAX=5 وarr[MAX] وconstructor يهيّئ top=-1."
  },
  {
   "heading": "Push operation",
   "caption": "عند أول إضافة top ينتقل من -1 إلى 0؛ لا تكتب بعد آخر index."
  },
  {
   "heading": "Push implementation",
   "caption": "الدالة تفحص isFull أولاً؛ arr[++top]=value معناها زوّد top قبل تخزين القيمة."
  },
  {
   "heading": "isFull()",
   "caption": "في مصفوفة طولها MAX، الامتلاء عند top==MAX-1 لأن الفهرسة من صفر."
  },
  {
   "heading": "Pop operation",
   "caption": "لو فاضي، الحذف Underflow. لو موجود، اقرأ عنصر القمة ثم قلل top."
  },
  {
   "heading": "Pop implementation",
   "caption": "الكود يطبع arr[top--]؛ لاحظ ترتيب قراءة العنصر ثم decrement."
  },
  {
   "heading": "isEmpty()",
   "caption": "top==-1 يمثل الحالة الفاضية في تصميم المحاضرة؛ لا تخلطه مع top==0 (عنصر واحد)."
  },
  {
   "heading": "Peek implementation",
   "caption": "اقرأ arr[top] فقط لو مش فاضي؛ ممنوع إنقاص top أثناء peek."
  },
  {
   "heading": "Display implementation",
   "caption": "الحلقة تبدأ من top وتنزل إلى 0 عشان تعرض ترتيب القمة للقاع."
  },
  {
   "heading": "Array main demo",
   "caption": "المثال يضيف حتى 50 في سعة 5، ويحاول 60، ثم ينفذ pop وpeek."
  },
  {
   "heading": "Array console output",
   "caption": "محاولة إضافة 60 ترفض، وبعد حذف 50 و40 يصبح top element=30."
  },
  {
   "heading": "Linked stack section",
   "caption": "بداية التنفيذ الثاني؛ top هنا عنوان وليس رقم index."
  },
  {
   "heading": "Linked representation",
   "caption": "رأس Linked List هو القمة، فلا تحتاج المرور لآخر عنصر أثناء push/pop."
  },
  {
   "heading": "Templated Node",
   "caption": "الكود يعرّف class Node<T> فيها data من نوع T وnext، ويهيئ next=nullptr."
  },
  {
   "heading": "Templated Stack",
   "caption": "الـclass العامة تحتفظ بـNode<T>* top، وتهيّئ المؤشر null عند الإنشاء."
  },
  {
   "heading": "Linked push",
   "caption": "أنشئ عقدة، اربط next بالقمة القديمة، ثم حدّث top للجديد."
  },
  {
   "heading": "Linked pop",
   "caption": "احفظ top مؤقتًا؛ غير top إلى next وحرّر القديمة بعد فحص الفاضي."
  },
  {
   "heading": "Linked isEmpty()",
   "caption": "الفراغ يتم اختباره بالمؤشر top==nullptr، مش بقيمة -1."
  },
  {
   "heading": "Linked peek()",
   "caption": "اقرأ top->data بعد التأكد من وجود عقدة، من غير تغيير الروابط."
  },
  {
   "heading": "Linked display()",
   "caption": "استخدم temp=top وامشِ على next حتى null؛ لا تستخدم top نفسه كـiterator."
  },
  {
   "heading": "Templated main demo",
   "caption": "الكود يجرب Stack<int> ثم Stack<string> لإظهار أن نفس الكلاس يعمل بأنواع مختلفة."
  },
  {
   "heading": "Linked console output",
   "caption": "النتائج تثبت LIFO لكل نوع: بعد حذف القيمة الأخيرة تبقى القيمة التي سبقتها على القمة."
  },
  {
   "heading": "Lecture closing",
   "caption": "انتهى Stack؛ اختبر امتلاء Array وUnderflow وربط المؤشرات في Linked Stack."
  }
 ],
 "5": [
  {
   "heading": "Queues introduction",
   "caption": "المحاضرة الخامسة تجمع Queue بأنواعها وPriority Queue وعمليات STL في ملف واحد طويل."
  },
  {
   "heading": "Agenda",
   "caption": "مسار الدرس: العادي والدائري والقائم على الأولوية، ثم الـSTL والـvector."
  },
  {
   "heading": "A queue visual",
   "caption": "الرسم التمهيدي يوضح مفهوم طابور الانتظار؛ التفاصيل الفنية تبدأ في السلايد التالي."
  },
  {
   "heading": "Definition of queue",
   "caption": "الإضافة من طرف والحذف من الطرف التاني. rear للدخول وfront للخروج."
  },
  {
   "heading": "Front and rear visual",
   "caption": "لاحظ طرف front في الرسم؛ ده المكان اللي عنصر الخدمة التالي بيخرج منه."
  },
  {
   "heading": "FIFO principle",
   "caption": "أول قيمة دخلت هي أول قيمة تخرج في الطابور العادي؛ الأولوية لها سلوك مختلف."
  },
  {
   "heading": "Queue types divider",
   "caption": "بداية الأنواع الأربعة: Simple وCircular وPriority وDeque."
  },
  {
   "heading": "Simple queue",
   "caption": "النوع البسيط يحفظ الترتيب FIFO؛ الإضافة عند rear والحذف عند front."
  },
  {
   "heading": "Circular queue",
   "caption": "باستخدام الالتفاف، الأماكن اللي اتفرغت عند أول المصفوفة تصبح قابلة للاستخدام تاني."
  },
  {
   "heading": "Priority queue",
   "caption": "ترتيب الخروج يعتمد على priority الخاصة بكل عنصر، ومش بالضرورة على توقيت وصوله."
  },
  {
   "heading": "Deque",
   "caption": "الـDouble-Ended Queue تسمح بالإضافة والحذف من الطرفين؛ تختلف عن FIFO العادي."
  },
  {
   "heading": "Operations diagram",
   "caption": "تعرف على enqueue/dequeue/peek وفحوص empty/full؛ peek قراءة فقط."
  },
  {
   "heading": "Queue representation",
   "caption": "ممكن تنفيذ الطابور بمصفوفة أو قائمة مرتبطة، مع مؤشرات أو indices تمثل الطرفين."
  },
  {
   "heading": "Simple queue implementation",
   "caption": "هننفذ الـSimple Queue مرتين للمقارنة بين هياكل التخزين المختلفة."
  },
  {
   "heading": "Array queue section",
   "caption": "عنوان بداية التنفيذ بمصفوفة؛ لاحظ استخدام front وrear كـindices."
  },
  {
   "heading": "Simple queue visual",
   "caption": "الرسم يمهّد لشكل التخزين المتتابع قبل شرح حالات الامتلاء والفراغ."
  },
  {
   "heading": "Enqueue and dequeue",
   "caption": "الأسماء هنا enqueue للإضافة في آخر الطابور، dequeue للحذف من أوله."
  },
  {
   "heading": "Array class skeleton",
   "caption": "في class Queue المصفوفة items ومعها front وrear، وتهيئة الاثنين بقيمة -1."
  },
  {
   "heading": "Array enqueue condition",
   "caption": "لو rear وصل SIZE-1، الطريقة دي تعتبر الطابور ممتلئًا حتى لو أماكن قديمة فاضية في اليسار."
  },
  {
   "heading": "Array enqueue code",
   "caption": "افحص Full أولًا. عند إضافة أول عنصر front يصير صفرًا، ثم يتحرك rear ويُكتب العنصر."
  },
  {
   "heading": "Array isFull()",
   "caption": "شرط الامتلاء rear==SIZE-1 يخص هذا التنفيذ الخطي، مش شرط Queue في كل التمثيلات."
  },
  {
   "heading": "Array dequeue condition",
   "caption": "تلاحظ من الرسم والنص أن الفراغ ممثل بـfront==-1 أو front>rear. الحذف يتحرك ناحية اليمين."
  },
  {
   "heading": "Array dequeue code",
   "caption": "الدالة تطبع items[front] بعد فحص الفراغ ثم تزود front؛ لا تحرك عناصر المصفوفة."
  },
  {
   "heading": "Array isEmpty()",
   "caption": "الشرط يجمع عدم وجود إدخالات من البداية مع تجاوز front للـrear بعد الحذف."
  },
  {
   "heading": "Array peek()",
   "caption": "اقرأ items[front] لو موجود، بدون تعديل front أو rear."
  },
  {
   "heading": "Array display()",
   "caption": "اعرض من front لحد rear شاملًا؛ لا تطبع الأماكن اللي اتفرغت على شمال front."
  },
  {
   "heading": "Simple array main",
   "caption": "مثال البرنامج يدخل 10 ثم 20 ثم 30، يقرأ الـfront ويحذف أول عنصر."
  },
  {
   "heading": "Simple array output",
   "caption": "بعد حذف 10 تصبح القراءة من الأمام 20 والقيم المتبقية 20 و30."
  },
  {
   "heading": "Linked queue section",
   "caption": "انتقال لطابور باستخدام Linked List بدل السعة الثابتة للمصفوفة."
  },
  {
   "heading": "Linked queue idea",
   "caption": "قائمة مرتبطة بطرفين: ندخل من tail/rear ونحذف من head/front."
  },
  {
   "heading": "Linked class skeleton",
   "caption": "Node فيها data وnext، وQueue يحتفظ بمؤشرين front وrear مبدئيًا null."
  },
  {
   "heading": "Linked enqueue()",
   "caption": "احجز Node ودع next=null؛ إن كان الطابور فاضيًا الجديد هو الطرفين، وإلا أضفه بعد rear."
  },
  {
   "heading": "Linked dequeue()",
   "caption": "احفظ العقدة الأمامية، حرك front، وإذا أصبح null صفّر rear أيضًا ثم احذف العقدة."
  },
  {
   "heading": "Linked isEmpty()",
   "caption": "في قائمة مربوطة غير فارغة front يشير لعقدة؛ الشرط هنا front==nullptr."
  },
  {
   "heading": "Linked peek()",
   "caption": "اعرض front->data بشرط وجوده؛ لا تحذف ولا تغيّر ترتيب العناصر."
  },
  {
   "heading": "Linked display()",
   "caption": "ابدأ temp=front وامشِ إلى nullptr؛ كده تظهر القيم بترتيب FIFO."
  },
  {
   "heading": "Linked queue main",
   "caption": "تجربة إدخال القيم 10،20،30 ثم الحذف وإضافة 40 لبيان تحريك المؤشرين."
  },
  {
   "heading": "Linked queue output",
   "caption": "الحذف الأول 10 وبعده يصبح front=20؛ القيمة 40 تلحق آخر القائمة."
  },
  {
   "heading": "Circular queue section",
   "caption": "الآن نعالج مشكلة أماكن الذاكرة اللي اتفرغت في الطابور الخطي."
  },
  {
   "heading": "Circular layout",
   "caption": "الرسم يضع front وrear على حلقة بدل طرف ثابت؛ الحركة بتلف بعد آخر خانة."
  },
  {
   "heading": "Reusing free slots",
   "caption": "المكان اللي اتحذف منه عنصر مش ضايع؛ rear يلف بعد آخر موضع ويقدر يدخله لما يبقى متاح."
  },
  {
   "heading": "Circular empty distinction",
   "caption": "في الحلقة front>rear ممكن يكون فيه عناصر؛ متنسخش شرط الفراغ من الطابور الخطي."
  },
  {
   "heading": "Circular array section",
   "caption": "بداية تنفيذ الالتفاف بالـmodulo على مصفوفة ثابتة."
  },
  {
   "heading": "Circular array class",
   "caption": "const SIZE=5 في المثال، وfront/rear=-1 للتعبير عن الفراغ."
  },
  {
   "heading": "Circular enqueue()",
   "caption": "لو أول عنصر، الاثنين صفر. وإلا rear=(rear+1)%SIZE؛ افحص الامتلاء قبل الكتابة."
  },
  {
   "heading": "Circular isFull()",
   "caption": "الكود يعالج اجتماع أول وآخر index أو اقتراب rear من front؛ المعنى إن الموضع التالي مش فاضي."
  },
  {
   "heading": "Circular dequeue()",
   "caption": "لو بنحذف العقدة الوحيدة رجّع المؤشرين إلى -1؛ وإلا front=(front+1)%SIZE."
  },
  {
   "heading": "Circular isEmpty()",
   "caption": "في هذا التمثيل الفراغ عند front==-1 فقط، حتى لو front>rear في حالة الالتفاف."
  },
  {
   "heading": "Circular peek()",
   "caption": "اقرأ items[front]؛ اتأكد أولًا إن front لا يمثل الحالة الفاضية."
  },
  {
   "heading": "Circular display()",
   "caption": "ابدأ من front واستعمل (i+1)%SIZE؛ اخرج من الحلقة بعد طباعة rear."
  },
  {
   "heading": "Circular array main",
   "caption": "املأ الطابور 10..50، احذف 10 و20، ثم أدخل 60 و70 باستخدام الخانات المتاحة."
  },
  {
   "heading": "Circular array output",
   "caption": "النتيجة بعد الإضافتين تبدأ من 30 وتتبع FIFO إلى 70 حتى لو الفهارس ملتفة."
  },
  {
   "heading": "Circular linked section",
   "caption": "الآن نحول الحلقة إلى Linked List؛ الذيل يعرف الرأس عبر next."
  },
  {
   "heading": "Rear pointer representation",
   "caption": "الكود يحتفظ بمؤشر rear فقط ويستخرج front من rear->next؛ عند الفراغ rear=null."
  },
  {
   "heading": "Circular linked enqueue()",
   "caption": "أول عقدة تشير لنفسها. الإضافات بعد ذلك توصل الجديد بالرأس والذيل القديم قبل تحديث rear."
  },
  {
   "heading": "Circular linked dequeue()",
   "caption": "حدد front=rear->next؛ إذا كانت وحيدة صفّر rear، وإلا اجعل rear->next يشير للي بعدها."
  },
  {
   "heading": "Circular linked isEmpty()",
   "caption": "الشرط rear==nullptr، لأن المؤشر الوحيد المحفوظ في الكلاس هو rear."
  },
  {
   "heading": "Circular linked peek()",
   "caption": "في القائمة الدائرية front هو rear->next؛ اعرض data من هناك بشرط عدم الفراغ."
  },
  {
   "heading": "Circular linked display()",
   "caption": "استخدم do-while من front؛ توقف عندما تعود لنفس العقدة لا عندما تصل إلى null."
  },
  {
   "heading": "Circular linked main",
   "caption": "المثال يجرب الإضافة 10،20،30،40، حذف الأمام، ثم إضافة 50 و60 للتأكد من الحلقة."
  },
  {
   "heading": "Circular linked output",
   "caption": "تابع ترتيب الخروج في شاشة التنفيذ؛ إضافة 50 و60 لا تغير أن الأقدم يتخدم الأول."
  },
  {
   "heading": "Priority queue section",
   "caption": "بداية طابور مختلف: القيمة تُخزن مع مستوى أولوية."
  },
  {
   "heading": "Priority queue definition",
   "caption": "عنصر بأولوية مرتفعة يتقدم في الخدمة حتى لو دخل بعد عنصر أولوية أقل."
  },
  {
   "heading": "Priority enqueue illustrations",
   "caption": "الرسم يسجل بيانات وقيم أولوية منفصلة؛ اتبع ترتيب العقد بعد كل عملية enqueue."
  },
  {
   "heading": "Ordered insertion illustration",
   "caption": "في المثال المرئي، كل عنصر جديد يُوضع وسط العناصر طبقًا للأولوية بدل إضافته آليًا للآخر."
  },
  {
   "heading": "Priority dequeue illustration",
   "caption": "أول عنصر خارج هو الرأس المرتب حسب الأولوية؛ لاحظ بقاء الباقي بترتيبه عقب الإزالة."
  },
  {
   "heading": "PriorityQueue class",
   "caption": "كل Node تحمل data وpriority وnext، وfront يشير إلى الأعلى أولوية في تمثيل المحاضرة."
  },
  {
   "heading": "Priority enqueue code",
   "caption": "لو الجديد أعلى من الرأس يدخل أولًا، وإلا امشِ للموضع المناسب بين الأولويات ثم عدّل الوصلات."
  },
  {
   "heading": "Priority dequeue code",
   "caption": "لا تحتاج تبحث من جديد عن الأعلى؛ القائمة مرتبة بالفعل، فاحذف front بعد اختبار وجوده."
  },
  {
   "heading": "Priority peek()",
   "caption": "اعرض بيانات front وأولويتها معًا بلا حذف؛ الأولوية وحدها مش هي الـdata."
  },
  {
   "heading": "Priority display()",
   "caption": "الكود يعرض Data(priority) لكل Node، ويمر حتى nullptr؛ يوضح ترتيب التخزين الفعلي."
  },
  {
   "heading": "Priority queue main",
   "caption": "المثال يدخل عدة قيم مع أولويات مستقلة ثم يفحص الأعلى ويحذفه."
  },
  {
   "heading": "Priority console output",
   "caption": "الناتج يعرض 40(5) ثم30(4) ثم20(3) ثم10(2)؛ بعد حذف 40 يصبح أعلى عنصر 30."
  },
  {
   "heading": "STL section",
   "caption": "هنستخدم مكونات C++ القياسية بدل إعادة تنفيذ كل عقدة ومؤشر من الصفر."
  },
  {
   "heading": "What is STL?",
   "caption": "STL مجموعة أجزاء generic جاهزة تشتغل معًا؛ الهدف إعادة الاستخدام وتقليل التنفيذ اليدوي."
  },
  {
   "heading": "STL building blocks",
   "caption": "الكلاسات والدوال المساعدة، الـcontainers والـiterators والـalgorithms تكمل بعضها."
  },
  {
   "heading": "Generic programming benefits",
   "caption": "الكود العام يقلل التكرار ويخليك تركز على المسألة، لكن لازم تعرف شروط الـAPI."
  },
  {
   "heading": "Containers, iterators, algorithms",
   "caption": "الحاوية تخزن data، والـiterator يحدد موقعًا، والـalgorithm تنفذ عملية على نطاق."
  },
  {
   "heading": "Container overview",
   "caption": "نوع العناصر يتحدد وقت التعريف، ولكل Container واجهة مناسبة لطريقة الوصول ليه."
  },
  {
   "heading": "Container categories",
   "caption": "فرّق بين تسلسلية مثل vector/list، وترابطية مثل set/map، وadapters ذات واجهة مقيدة."
  },
  {
   "heading": "STL operations divider",
   "caption": "بداية أكواد الاستخدام الفعلي لمكونات STL، ركز على أسماء الدوال الصحيحة."
  },
  {
   "heading": "forward_list operations",
   "caption": "المثال يستخدم push_front لإضافة 30 ثم20 ثم10؛ آخر إضافة تصبح عند الرأس."
  },
  {
   "heading": "std::stack operations",
   "caption": "push(8),push(5),push(6) يجعل top=6. بعد pop تصبح القمة 5."
  },
  {
   "heading": "std::queue operations",
   "caption": "تصحيح للسلايد: std::queue تستخدم front() وليس top()؛ مع 8،5،6 أول قراءة 8."
  },
  {
   "heading": "std::priority_queue operations",
   "caption": "النوع الافتراضي max-priority، فمع {1,4,2,8,5,7} القيمة العليا 8."
  },
  {
   "heading": "Change default priority",
   "caption": "greater<int> يجعل الأقل قيمة فوق؛ مع 30 و10 و50 يصبح top=10."
  },
  {
   "heading": "Custom Task comparator",
   "caption": "الـstruct فيه name وpriority، والمقارن يحدد مين يظهر على قمة الطابور وفق الأولوية."
  },
  {
   "heading": "Custom comparator usage",
   "caption": "المثال يدخل Tasks بأولويات منفصلة؛ نتيجة top تعتمد على ComparePriority مش ترتيب الإدخال."
  },
  {
   "heading": "Vector section",
   "caption": "الجزء الأخير يمهد للمصفوفات الديناميكية ومكوّن vector القياسي."
  },
  {
   "heading": "Fixed array limitations",
   "caption": "الحجم الثابت محتاج تقدير مسبق؛ لو كبير يهدر مساحة ولو صغير مش هيكفي المدخلات."
  },
  {
   "heading": "Dynamic allocation",
   "caption": "new[] يسمح بحجز المصفوفة وقت التشغيل؛ ده تخصيص يدوي ولسه مش std::vector الفعلي."
  },
  {
   "heading": "Deleting dynamic arrays",
   "caption": "لما المصفوفة محجوزة بـnew[] لازم تتحرر بـdelete[] لتفادي تسريب الذاكرة."
  },
  {
   "heading": "Returning an array",
   "caption": "الدالة لا ترجع raw array بالطريقة المباشرة المعروضة؛ يمكن إرجاع pointer مع إدارة عمره بصورة صحيحة."
  },
  {
   "heading": "Need for destructors",
   "caption": "لو كلاس يملك مؤشرًا لمصفوفة محجوزة، انتهاء عمر المؤشر لوحده مش معناه تحرير المصفوفة."
  },
  {
   "heading": "Destructor role",
   "caption": "الـdestructor يعمل تلقائيًا عند انتهاء عمر الكائن؛ استخدم الملكية الآمنة وvector بدل raw allocation لو ممكن."
  },
  {
   "heading": "Introduction to vector",
   "caption": "std::vector يخزن عناصر من نوع مختار ويزيد المساحة عند الحاجة تلقائيًا."
  },
  {
   "heading": "Declaring vectors",
   "caption": "الـheader <vector> مطلوب؛ vector<int> فارغ من دون حجم، أو يبدأ بحجم محدد عند الإنشاء."
  },
  {
   "heading": "Adding elements",
   "caption": "push_back تضيف في آخر vector؛ الحجم size يزيد بمقدار العنصر المضاف."
  },
  {
   "heading": "Removing elements",
   "caption": "pop_back تحذف الأخير بشرط عدم الفراغ، وclear تخلي عدد العناصر صفرًا."
  },
  {
   "heading": "Priority queue with vector",
   "caption": "المثال يستخدم vector كـunderlying container؛ مع 30 و10 و50، الافتراضي يعيد الأكبر أولًا."
  },
  {
   "heading": "Lecture closing",
   "caption": "انتهت أطول محاضرة؛ جرّب كل نوع Queue وراجع فرق front/top وpriority comparator."
  }
 ],
 "6": [
  {
   "heading": "Trees introduction",
   "caption": "المحاضرة السادسة تغطي Trees وBinary Trees وBST؛ ركّز على الرسم والمرور والإضافة والبحث."
  },
  {
   "heading": "Agenda",
   "caption": "مقدمة، Binary Trees، Traversals، Tree Search، BST واستخداماتها."
  },
  {
   "heading": "Tree introduction",
   "caption": "بداية الشجرة العامة قبل فرض شرط طفلين في الشجرة الثنائية."
  },
  {
   "heading": "Types of data structures",
   "caption": "الرسم يقسّم الهياكل إلى Linear وNonlinear لتحديد موضع Trees."
  },
  {
   "heading": "Linear vs nonlinear",
   "caption": "الخطية تحفظ ترتيبًا متتابعًا؛ غير الخطية تسمح للعنصر بعلاقات متعددة."
  },
  {
   "heading": "Company records example",
   "caption": "تخيّل تنظيم بيانات شركة وأقسامها؛ المطلوب تخزين الهيكل التنظيمي مش تسلسل واحد."
  },
  {
   "heading": "Comparing list and tree",
   "caption": "الرسم يقارن قائمة عناصر بهيكل هرمي؛ الشجرة تخلي علاقات المجموعات والمراتب أوضح."
  },
  {
   "heading": "Tree data structure",
   "caption": "الشجرة تمثل مستويات parent/child، وقد يكون للعقدة أكثر من ابن."
  },
  {
   "heading": "What is a tree?",
   "caption": "شجرة الحاسب نموذج هرمي بعلاقات بين nodes؛ راجع استخدامات تنظيم الملفات أو التصنيف."
  },
  {
   "heading": "Recursive tree definition",
   "caption": "الشجرة العامة تتكون من root ومجموعة subtrees منفصلة؛ كل subtree شجرة في حد ذاتها."
  },
  {
   "heading": "Root, parent, children",
   "caption": "الجذر x هو بداية الشجرة، ولكل subtree جذر يمثل ابنًا مباشرًا لـx."
  },
  {
   "heading": "Leaf and internal nodes",
   "caption": "leaf بلا أطفال، internal لها طفل واحد على الأقل. لاحظ أن الجذر قد يكون leaf إذا كان وحيدًا."
  },
  {
   "heading": "Parent-child example",
   "caption": "في المثال n1 أب n2 وn3 وn4، وn2 أب n5 وn6. اقرأ العلاقة من الرسم لا من ترتيب الأسماء."
  },
  {
   "heading": "Connected tree",
   "caption": "لو بدأت بأي عقدة غير جذر واتبعت الأب مرارًا هتوصل للجذر؛ مفيش عقدة منفصلة."
  },
  {
   "heading": "Path and length",
   "caption": "طول المسار يُحسب بعدد الحواف بين العقد، مش بعدد العقد نفسها."
  },
  {
   "heading": "Path example",
   "caption": "المسار n1→n2→n6 فيه 3 عقد وحافتان، فطوله 2."
  },
  {
   "heading": "Height and depth",
   "caption": "depth عدد الحواف من root للعقدة، height أطول طريق منها لورقة. السلايد يعتمد leaf height=0."
  },
  {
   "heading": "Height/depth example",
   "caption": "في الشجرة المعروضة n1 ارتفاعها 2، n2 ارتفاعها 1؛ كل leaf ارتفاعها 0."
  },
  {
   "heading": "Size and degree",
   "caption": "حجم الشجرة عدد العقد، ودرجة العقدة عدد الفروع التابعة لها."
  },
  {
   "heading": "Node degree diagram",
   "caption": "حدد الأطفال المباشرين للعقدة في الرسم؛ الورقة degree=0 والعقدة ذات طفل واحد degree=1."
  },
  {
   "heading": "Maximum tree degree",
   "caption": "درجة الشجرة هي أعلى درجة لعقدة فيها؛ المثال أعلى قيمة 3."
  },
  {
   "heading": "Siblings example",
   "caption": "العقد 40 و50 و60 من نفس الأب؛ لذلك هم siblings، مش لمجرد تساوي المستوى."
  },
  {
   "heading": "Family tree terminology",
   "caption": "الرسم يربط مصطلحات root وsubtree وparent وleaf وedges بعائلة مسماة."
  },
  {
   "heading": "Root and leaf practice",
   "caption": "في مثال A الجذر، B وF عقد داخلية؛ C,D,E,G,H,I أوراق كما يوضح الرسم."
  },
  {
   "heading": "Subtrees diagram",
   "caption": "اختر أي Node جذرًا محليًا ومعها نسلها لتحديد subtree؛ الرسم يقسم الفروع المعلّمة."
  },
  {
   "heading": "Binary tree definition",
   "caption": "كل عقدة يمكن أن يكون لها 0 أو 1 أو 2 أطفال؛ ممنوع طفل ثالث."
  },
  {
   "heading": "Left and right child",
   "caption": "في Binary Tree اتجاهان متميزان left وright؛ وجود طفل واحد لا يلزم أن يكون يسارًا."
  },
  {
   "heading": "Binary tree labelled diagram",
   "caption": "تتبّع الرسم: 2 أب 4 و5؛ 4 ابن يساري و5 يميني. حدّد المسار والأوراق من العلامات."
  },
  {
   "heading": "Binary tree level diagram",
   "caption": "الـlevel يبدأ من 0 عند الجذر في الرسم، ويزداد كل حافة باتجاه الأسفل."
  },
  {
   "heading": "Node representation",
   "caption": "كل Node بها data ومؤشر left وآخر right؛ المؤشر null لو الفرع غير موجود."
  },
  {
   "heading": "C++ tree struct",
   "caption": "الـstruct node يحتوي البيانات وروابط الأبناء؛ tree pointer يبدأ من الجذر."
  },
  {
   "heading": "Left and right subtree diagram",
   "caption": "الرسم يميّز T1 وT2 تحت root=1؛ افصل أبناء كل subtree عند حل traversals."
  },
  {
   "heading": "Similar binary trees",
   "caption": "Similar تعني نفس البنية حتى لو القيم مختلفة؛ لا تخلطها مع تطابق المفاتيح."
  },
  {
   "heading": "Tree operations",
   "caption": "حدد أي عملية يطلبها السؤال: مرور، بحث، إدخال، حذف، عدد عقد أو ارتفاع."
  },
  {
   "heading": "Traversal overview",
   "caption": "المرور يزور كل عقدة مرة؛ الاختلاف في ترتيب زيارة الجذر والفروع."
  },
  {
   "heading": "Preorder rules",
   "caption": "Root أولاً ثم Left ثم Right. اكتب الجذر فور دخوله في الحل التعاودي."
  },
  {
   "heading": "Preorder diagram",
   "caption": "الرسم A ثم B,D,E ثم C,G,F؛ ترتيب الزيارة ناتج عن Root-Left-Right."
  },
  {
   "heading": "Recursive preorder code",
   "caption": "الدالة تطبع root->data قبل استدعاء left وright؛ null يوقف التنفيذ."
  },
  {
   "heading": "Inorder rules",
   "caption": "Left أولاً ثم Root ثم Right؛ تأجيل طباعة الجذر لما بعد الفرع الأيسر."
  },
  {
   "heading": "Inorder diagram",
   "caption": "من نفس الشجرة: D,B,E,A,G,C,F؛ لاحظ أن A يأتي بعد اكتمال اليسار."
  },
  {
   "heading": "Recursive inorder code",
   "caption": "الفرق عن preorder هو نقل أمر الطباعة بين الاستدعاءين، مش تغيير الشجرة."
  },
  {
   "heading": "Postorder rules",
   "caption": "زيارة Left ثم Right ثم Root؛ الجذر يأتي آخرًا."
  },
  {
   "heading": "Postorder diagram",
   "caption": "من الرسم: D,E,B,G,F,C,A. ابدأ بفروع لا تملك أبناء."
  },
  {
   "heading": "Recursive postorder code",
   "caption": "استدعِ الفرعين قبل طباعة root->data؛ ده سبب ظهور الجذر في آخر الناتج."
  },
  {
   "heading": "Node count",
   "caption": "الدالة تعيد 0 عند null وإلا 1+عدد اليسار+عدد اليمين؛ تحسب كل عقدة مرة."
  },
  {
   "heading": "General tree search",
   "caption": "الشجرة الثنائية غير المرتبة قد تتطلب فحص الفرعين؛ ده غير بحث BST الذي يستفيد من الترتيب."
  },
  {
   "heading": "BST section",
   "caption": "بداية Binary Search Tree، حيث الترتيب يضاف إلى شكل الشجرة الثنائية."
  },
  {
   "heading": "BST property",
   "caption": "الأصغر من الجذر في subtree اليسرى والأكبر في اليمنى؛ القيد يطبّق على جميع العقد التابعة."
  },
  {
   "heading": "Visual BST example",
   "caption": "في إدخالات 50،30،70،20،40،60،80؛ الجذر50 والفرعان مفصولان بالقيم."
  },
  {
   "heading": "BST construction question",
   "caption": "ابدأ 43 جذرًا ثم أدخل 10 و79 و90 و12 و54 و11 و9 و50 واحدًا واحدًا وفق المقارنة."
  },
  {
   "heading": "BST creation visual",
   "caption": "رسم/عرض إنشاء الشجرة. استعن بخطوات سؤال الصفحة السابقة لتتأكد من مكان كل عقدة."
  },
  {
   "heading": "Core BST operations",
   "caption": "البحث والمقارنة لتحديد الفرع، والإدخال عند أول موضع فارغ مناسب."
  },
  {
   "heading": "BST deletion and traversal",
   "caption": "ثلاث حالات للحذف: ورقة، طفل واحد، أو طفلان؛ الأخيرة تستعين بالـsuccessor/predecessor."
  },
  {
   "heading": "Search explanation",
   "caption": "استغل الخاصية: قارن مع root، ثم انزل للشمال للأصغر أو اليمين للأكبر."
  },
  {
   "heading": "BST search pseudocode",
   "caption": "الكود التكراري يمشي بمؤشر current لفرع واحد حتى التطابق أو null؛ O(h) حسب الارتفاع."
  },
  {
   "heading": "Insertion explanation",
   "caption": "العنصر الجديد يبقى عند وصلة null مناسبة، مع استمرار الخاصية لجميع الـsubtrees."
  },
  {
   "heading": "Recursive insertion pseudocode",
   "caption": "لو root فارغة احجز Node؛ غير كده حدّث root.left أو root.right بنتيجة استدعاء الإدخال."
  },
  {
   "heading": "Insertion trace: start",
   "caption": "إدخال 40: عند root=100 أصغر منه، فننزل للابن الأيسر 20."
  },
  {
   "heading": "Insertion trace: continue",
   "caption": "40 أكبر من 20 فنروح يمين 30، وأكبر من 30 فنحاول يمينه."
  },
  {
   "heading": "Insertion trace: attach",
   "caption": "لما المؤشر يوصل null بعد يمين 30، تُضاف Node بالقيمة 40 هناك."
  },
  {
   "heading": "BST traversal recap",
   "caption": "نفس ترتيب المرور على Binary Tree ينطبق هنا؛ Inorder له ميزة القيم المرتبة."
  },
  {
   "heading": "BST preorder rules",
   "caption": "زر الجذر قبل الفرعين؛ راجع القاعدة قبل المثال الثاني."
  },
  {
   "heading": "Preorder recap diagram",
   "caption": "نفس الرسم يوضّح A,B,D,E,C,G,F؛ جرّب تتبع الشجرة من غير حفظ الحروف."
  },
  {
   "heading": "BST inorder rules",
   "caption": "نزور اليسار ثم الجذر ثم اليمين؛ في BST المفاتيح تكون تصاعدية ما دامت الخاصية سليمة."
  },
  {
   "heading": "Inorder recap diagram",
   "caption": "المثال يُظهر D,B,E,A,G,C,F وفق شكل الشجرة التوضيحي."
  },
  {
   "heading": "BST postorder rules",
   "caption": "نزور اليسار واليمين ثم الجذر؛ اكتب الجذر في نهاية كل subtree."
  },
  {
   "heading": "Postorder recap diagram",
   "caption": "راجع D,E,B,G,F,C,A، وحدد لماذا A يأتي في الآخر."
  },
  {
   "heading": "Lecture closing",
   "caption": "قبل Graph تأكد من بناء BST، الفرق بين أنواع المرور، والبحث O(h) والحذف بثلاث حالاته."
  }
 ],
 "7": [
  {
   "heading": "Graphs introduction",
   "caption": "المحاضرة السابعة عن Graphs؛ نسخة الدرايف الحالية تحمل غلاف CS200، والمحتوى بعد الغلاف مطابق."
  },
  {
   "heading": "Agenda",
   "caption": "Graph overview والمصطلحات، directed graphs، تمثيلها بالمصفوفات والقوائم ثم مثال برمجي."
  },
  {
   "heading": "Graph overview",
   "caption": "G(V,E) اختصار لمجموعة vertices وعلاقات edges؛ تمثيل مفيد لمشكلات الطرق والروابط."
  },
  {
   "heading": "Why graphs are useful",
   "caption": "السلايد يربط المفهوم بشبكات النقل أو عائلة؛ عرّف الكيان كرأس والعلاقة كحافة."
  },
  {
   "heading": "Vertices and edges example",
   "caption": "في المثال V فيها A..E، وE مجموعة 6 حواف؛ الحجم هنا 6 حواف والرؤوس 5."
  },
  {
   "heading": "Directed graph",
   "caption": "الحافة A→B ذات اتجاه من initial node إلى terminal node، ومش لازم يرجع منها بالعكس."
  },
  {
   "heading": "Undirected graph",
   "caption": "الحافة A—B تمثل علاقة في الاتجاهين؛ عند التخزين كقائمة جوار تظهر عند الطرفين."
  },
  {
   "heading": "Adjacency and degree",
   "caption": "لو حافة بتوصل u وv فهما جاران. درجة الرأس عدد الحواف المتصلة به؛ صفر يعني معزول."
  },
  {
   "heading": "Regular graph",
   "caption": "k-regular معناها إن درجة كل رأس k. مش شرط يكون complete."
  },
  {
   "heading": "Paths",
   "caption": "المسار تسلسل رؤوس متصلة. Closed لو البداية والنهاية واحدة؛ Simple لو مفيش تكرار داخلي للرؤوس."
  },
  {
   "heading": "Connected vs complete",
   "caption": "Connected معناها يكفي طريق بين كل زوج، لكن Complete لازم حافة مباشرة لكل زوج مختلف."
  },
  {
   "heading": "Cycles and cliques",
   "caption": "Cycle ترجع للبداية، وClique مجموعة رؤوس كل زوج فيها بينه حافة؛ مش نفس المفهوم."
  },
  {
   "heading": "Weighted graphs",
   "caption": "الوزن على الحافة يعبر عن تكلفة أو طول. وجود الوزن يضيف معلومات فوق مجرد وجود العلاقة."
  },
  {
   "heading": "Loops and multigraphs",
   "caption": "الحافة اللي تبدأ وتنتهي في نفس الرأس loop. وجود حواف متعددة أو loops نموذج multigraph حسب التعريف."
  },
  {
   "heading": "Directed graph terminology",
   "caption": "في (u,v) يكون u المصدر المباشر للحافة وv الوجهة؛ u predecessor، وv successor."
  },
  {
   "heading": "In-degree and out-degree",
   "caption": "count الأسهم الداخلة والخارجة كل واحدة لوحدها؛ مجموعهم درجة الرأس في digraph."
  },
  {
   "heading": "Isolated, pendant, cut vertex",
   "caption": "معزول درجته صفر، pendant درجته 1، وcut vertex حذفه قد يقطع الاتصال."
  },
  {
   "heading": "Source, sink, reachability",
   "caption": "Source عنده خروج بلا دخول، Sink دخول بلا خروج. Reachability تتبع اتجاه الأسهم في كل خطوة."
  },
  {
   "heading": "Strongly and unilaterally connected",
   "caption": "Strong يحتاج الاتجاهين بين كل زوج. Unilateral يكفي وجود مسار في اتجاه واحد على الأقل؛ صياغات السلايد تضيق الحالة."
  },
  {
   "heading": "Weakly connected",
   "caption": "إذا تجاهلت اتجاه كل الحواف وطلع الرسم متصل، يبقى weakly connected حتى لو بعض المسارات الموجهة مستحيلة."
  },
  {
   "heading": "Simple digraph",
   "caption": "حسب تعريف السلايد، parallel edges غير موجودة؛ راجع هل الرسم فيه أكثر من حافة موجهة لنفس الزوج."
  },
  {
   "heading": "Graph representation choices",
   "caption": "ممكن تختار Adjacency Matrix أو Adjacency List؛ شكل التخزين يؤثر على المساحة والوصول."
  },
  {
   "heading": "Adjacency matrix",
   "caption": "صف وعمود لكل vertex؛ وجود حافة بين i وj يُعلَّم في الخانة M[i][j]."
  },
  {
   "heading": "Undirected matrix example",
   "caption": "اقرأ من الرسم جيران كل vertex ولاحظ أن M[i][j]=M[j][i] للحافة غير الموجهة."
  },
  {
   "heading": "Directed matrix example",
   "caption": "A[i][j] للحافة i→j فقط؛ مفيش شرط إن الخانة المعاكسة تساويها."
  },
  {
   "heading": "Weighted matrix example",
   "caption": "في الرسم المكتوب الوزن نفسه يأتي بدل 1؛ لو فيه وزن صفر فعلي لازم تمثيل مختلف لغياب الحافة."
  },
  {
   "heading": "Undirected adjacency list",
   "caption": "لكل رأس قائمة بجيرانه؛ كل حافة عادية تظهر مرتين في المجموع، مرة لكل طرف."
  },
  {
   "heading": "Directed adjacency list",
   "caption": "لكل رأس قائمة بالحواف الخارجة منه؛ إجمالي طول القوائم يساوي عدد الحواف."
  },
  {
   "heading": "Weighted adjacency list",
   "caption": "القائمة تحفظ الجار والوزن المرتبط بالحافة، مش اسم الجار وحده."
  },
  {
   "heading": "Programming example section",
   "caption": "الجزء الأخير يحوّل representation لقائمة جوار إلى كود إنشاء وعرض وحذف."
  },
  {
   "heading": "Graph program assignment",
   "caption": "المطلوب: إنشاء n vertices، إدخال معلومات الجوار، عرضها، ثم تحرير العقد."
  },
  {
   "heading": "Adjacency list C++ example",
   "caption": "الكود المصوَّر يبني قوائم الجوار ويمر عليها للطباعة؛ تابع تخصيص Node وروابطها مع كل إدخال."
  },
  {
   "heading": "Graph output",
   "caption": "شاشة التنفيذ تبين إدخال عدد الجيران لكل رأس وطباعة قائمتهم؛ لا تفترض أن كل الحواف غير موجهة."
  },
  {
   "heading": "Lecture closing",
   "caption": "اختبر تحويل الرسم إلى Matrix/List وحساب in/out-degree قبل الانتقال للبحث."
  }
 ],
 "8": [
  {
   "heading": "Search algorithms introduction",
   "caption": "المحاضرة الثامنة. مطلوب Sequential وBinary وBST في رسالة الدكتورة؛ الباقي إضافي."
  },
  {
   "heading": "Agenda",
   "caption": "الفصول 8.1–8.3 هي الأساس؛ Interpolation وJump موجودان لكن غير مذكورين في قائمة الفاينال."
  },
  {
   "heading": "Sequential search",
   "caption": "ابدأ من أول خانة وابحث حتى التطابق أو نهاية البيانات؛ مفيش شرط ترتيب."
  },
  {
   "heading": "LinSearch code — correction",
   "caption": "السلايد غلط بوضع else return false جوه الحلقة؛ لازم تكمّل حتى آخر عنصر قبل إرجاع false."
  },
  {
   "heading": "Average comparisons",
   "caption": "لو مواقع النجاح متساوية الاحتمال يبقى متوسط المقارنات (n+1)/2؛ الفشل يحتاج n."
  },
  {
   "heading": "Linear-search tradeoffs",
   "caption": "سهل وينفع بيانات عشوائية، لكنه O(n) في أسوأ حالة؛ متفترضش أنه أسرع لمجرد بساطة الكود."
  },
  {
   "heading": "Binary search principle",
   "caption": "يقسم المجال إلى نصفين كل مرة، فلا يبحث في الجزء المستبعد دون داعٍ."
  },
  {
   "heading": "Sorted array precondition",
   "caption": "الترتيب هو اللي يسمح تقرر من مقارنة واحدة مين النصف المستحيل؛ من غيره البحث الثنائي مش صحيح."
  },
  {
   "heading": "Binary search array diagram",
   "caption": "الرسم يوضح المصفوفة المترتبة وموضع mid؛ علّم النصف المستبعد في كل خطوة."
  },
  {
   "heading": "Middle element formula",
   "caption": "mid هو المتوسط الصحيح لـleft وright. الصيغة الآمنة left+(right-left)/2."
  },
  {
   "heading": "BinSearch implementation",
   "caption": "ابدأ left=0 وright=n-1، وحدث left=mid+1 أو right=mid-1. لو تطابق خزّن index وارجع true."
  },
  {
   "heading": "Binary search example: 89",
   "caption": "تتبّع الجدول للهدف 89: المنتصفات قيمها 39 ثم66 ثم89؛ اسجل الحدود والمقارنات."
  },
  {
   "heading": "Found vs not found call trace",
   "caption": "السلايد يقارن البحث عن cat الموجود بـzebra غير الموجود. النهاية عند تطابق أو تجاوز الحدود."
  },
  {
   "heading": "Binary search tradeoffs",
   "caption": "عدد المقارنات ينمو logarithmically؛ لكنه يحتاج عناصر مرتبة في هذا التنفيذ."
  },
  {
   "heading": "BST search code — correction",
   "caption": "صورة الكود تزور left ثم right لو مش لاقي، فده بحث شجرة عام O(n) ممكن. BST الصح تختار فرعًا واحدًا O(h)."
  },
  {
   "heading": "BST example diagram",
   "caption": "الشجرة توضح قيمًا أصغر يسار وأكبر يمين لكل Node؛ راجع الخاصية على كامل الفرع."
  },
  {
   "heading": "Balanced BST example",
   "caption": "في المثال root=42 وتوزيع الفروع المتوازن يجعل مسار البحث قصيرًا؛ غير المتوازنة قد تصبح سلسلة."
  },
  {
   "heading": "BST absent item trace",
   "caption": "المثال يبحث عن 50 غير الموجود؛ التتبع يذهب إلى الفروع المناسبة فقط ثم ينتهي بعد المقارنات."
  },
  {
   "heading": "Divide-and-conquer recap",
   "caption": "logarithmic لما كل مقارنة تستبعد نسبة كبيرة من المرشحين؛ في BST يتوقف على الارتفاع."
  },
  {
   "heading": "Interpolation search — extra",
   "caption": "تقريب موضع القيمة باستخدام نطاق القيم؛ يستفيد من توزيع شبه منتظم وترتيب البيانات."
  },
  {
   "heading": "Interpolation probing — extra",
   "caption": "يحدد probe جديد حسب القيمة المطلوبة وحدود المجال بدل اختيار المنتصف دائمًا."
  },
  {
   "heading": "Interpolation algorithm — extra",
   "caption": "اتبع خطوات تحديث موضع probe حتى التطابق أو نفاد المجال؛ مش مطلوب ضمن خوارزميات البحث المحددة."
  },
  {
   "heading": "Jump search — extra",
   "caption": "في بيانات مرتبة اقفز بمقدار block حتى تحدد القطاع، ثم ابحث فيه بالتتابع."
  },
  {
   "heading": "Jump example — extra",
   "caption": "المثال يقفز كل ثلاث خانات إلى أن يتجاوز 8، ثم يرجع يبحث داخل البلوك المناسب."
  },
  {
   "heading": "Closing visual",
   "caption": "لا يوجد نص جديد مستخرج في نهاية الملف؛ راجع الثلاثة المطلوبين ولا تبدأ الإضافات قبلهم."
  }
 ],
 "9": [
  {
   "heading": "Sorting algorithms introduction",
   "caption": "المحاضرة التاسعة: مطلوب Insertion وSelection وBubble فقط حسب رسالة الدكتورة."
  },
  {
   "heading": "Agenda",
   "caption": "ركز على 9.1–9.4 ثم مقارنة الثلاثة؛ باقي أنواع الفرز المعروضة إضافية."
  },
  {
   "heading": "Sorting definition",
   "caption": "الفرز يعيد ترتيب العناصر حسب معيار المقارنة تصاعدي أو تنازلي، ولا يغيّر قيمها."
  },
  {
   "heading": "Insertion sort",
   "caption": "زي ترتيب الكروت: خذ قيمة من الجزء غير المرتب وأدخلها في مكانها بين القيم المترتبة."
  },
  {
   "heading": "Insertion concept visual",
   "caption": "الشرح المرئي يشبه فرز أوراق اللعب. In-place يعني لا تحتاج مصفوفة إضافية كبيرة للحل."
  },
  {
   "heading": "Insertion complexity diagram",
   "caption": "أفضل حالة O(n) عند ترتيب القائمة مسبقًا، أسوأ O(n²)، والذاكرة الإضافية O(1) في النموذج."
  },
  {
   "heading": "Insertion step-by-step",
   "caption": "اعتبر أول عنصر sorted، ثم اختر أول unsorted وازح العناصر الأكبر لو الفرز تصاعدي."
  },
  {
   "heading": "Insertion C++ code",
   "caption": "احتفظ بـkey، وحرك العناصر المخالفة حتى الفجوة المناسبة. اتبع عامل المقارنة في الكود لتحديد الاتجاه."
  },
  {
   "heading": "Insertion main demo",
   "caption": "المصفوفة تحتوي 80،90،60،30،50،70،40. طولها يحسب بـsizeof(array)/sizeof(array[0])."
  },
  {
   "heading": "Insertion output",
   "caption": "راجع شاشة ناتج ترتيب المصفوفة، وتأكد أن اتجاه الترتيب يطابق المقارنة في كود السلايد."
  },
  {
   "heading": "Selection sort",
   "caption": "كل مرور يبحث عن عنصر أصغر من الباقي (أو أكبر للتنازلي)، ويضعه في بداية الجزء غير المرتب."
  },
  {
   "heading": "Selection steps — convention",
   "caption": "النص يذكر تبديل كلما لقيت أصغر أثناء المسح؛ النسخة القياسية تحدد min index ثم swap واحدة. اتبع الكود المطلوب."
  },
  {
   "heading": "Selection pass visual",
   "caption": "الرسم يبيّن المرور على عناصر الجزء غير المرتب وتحديث المرشح؛ افصل بين المقارنة والتبديل."
  },
  {
   "heading": "Selection C++ code",
   "caption": "تابع minIdx وتحديثه خلال الحلقة ثم swap بعد نهايتها. عامل المقارنة يحدد التصاعدي أو التنازلي."
  },
  {
   "heading": "Selection main program",
   "caption": "التجربة تبدأ مصفوفة تحتوي قيمًا سالبة وصفرًا وموجبة، وتطبع النتيجة بعد selectionSort."
  },
  {
   "heading": "Selection output",
   "caption": "الناتج الظاهر يمثل المصفوفة بعد الفرز؛ اختبر بالعين وجود كل العناصر واتجاه ترتيبها."
  },
  {
   "heading": "Bubble sort",
   "caption": "الخوارزمية تقارن زوجًا متجاورًا وتبدّل عند الخطأ في الترتيب؛ الكبير يتحرك ناحية النهاية في دليل الصعود."
  },
  {
   "heading": "Bubble first pass",
   "caption": "المثال [2,67,39,1] يوضح 67 يتحرك خلال الأزواج المتجاورة إلى آخر القائمة."
  },
  {
   "heading": "Bubble later passes",
   "caption": "اكمل على الجزء غير المرتب: 1 يتحرك ناحية مكانه، والمرور بلا تبديلات يعني توقف في النسخة المحسنة."
  },
  {
   "heading": "Bubble workings diagram",
   "caption": "الرسم الملون يتابع المقارنات والتبديلات داخل كل pass؛ دوّن حالة المصفوفة بعد نهاية المرور."
  },
  {
   "heading": "Bubble time complexity",
   "caption": "أسوأ ومتوسط O(n²)؛ أفضل O(n) بشرط فحص التبديلات والتوقف المبكر."
  },
  {
   "heading": "Bubble C++ code",
   "caption": "الحلقتان تقارنان arr[j] مع arr[j+1]؛ راجع شرط الحلقة الداخلية لتجنب الوصول خارج المصفوفة."
  },
  {
   "heading": "Bubble main program",
   "caption": "المثال يحسب n من حجم المصفوفة، ثم يشغل bubbleSort ويعرض العناصر."
  },
  {
   "heading": "Bubble output",
   "caption": "شاشة الناتج تثبت انتهاء المثال؛ الاتجاه يعتمد على المقارنة في الدالة السابقة."
  },
  {
   "heading": "Selection vs insertion",
   "caption": "الهدف هنا التفريق في كيفية الوصول للقيمة المرتبة: مرشح أصغر مقابل عنصر يُدرج بين مرتبات."
  },
  {
   "heading": "Comparison infographic",
   "caption": "Insertion ينقل key لموضعه في المقدمة المرتبة بإزاحات. Selection يحدد المرشح من الباقي ثم يبدّل."
  },
  {
   "heading": "Selection animation legend",
   "caption": "الألوان ترمز للمرشح الأصغر والعنصر الجاري فحصه والجزء المرتب؛ اقرأ معنى اللون قبل تتبع الحركة."
  },
  {
   "heading": "Insertion working visual",
   "caption": "الرسم يستخدم قيمًا مثل 6،5،3،1،8،7،2،4؛ تابع إدخال كل key في البادئة المرتبة."
  },
  {
   "heading": "Merge sort — extra",
   "caption": "تقسيم المصفوفة لنصفين، ترتيب كل نصف، ثم دمجهما؛ خارج الثلاثة المطلوبة في الإعلان."
  },
  {
   "heading": "Merge sort principle — extra",
   "caption": "فرز نصفين صغيرين ثم الدمج يستفيد من ترتيب القائمتين بدل المقارنة العشوائية."
  },
  {
   "heading": "Merge complexity — extra",
   "caption": "عدد المستويات لوغاريتمي والعمل في كل مستوى خطي تقريبًا، فيكون O(n log n)."
  },
  {
   "heading": "Quick sort — extra",
   "caption": "تختار pivot وتقسم باقي القيم حسب المقارنة؛ فرّق بين اختيار المحور والطريقة الأساسية."
  },
  {
   "heading": "Pivot example — extra",
   "caption": "المثال يختار 24 محورًا من الطرف الأيسر بدل قيمة عشوائية."
  },
  {
   "heading": "Partition example — extra",
   "caption": "بعد التقسيم، القيم الأصغر تقع قبل pivot والأكبر بعده وفق نموذج السلايد."
  },
  {
   "heading": "Recursive quick sort — extra",
   "caption": "كرر التقسيم على الأجزاء المتبقية حتى تصبح بأحجام بسيطة قابلة للترتيب."
  },
  {
   "heading": "Quick sort complexity — extra",
   "caption": "أفضل ومتوسط O(n log n)، وأسوأ O(n²) عند التقسيم شديد الاختلال."
  },
  {
   "heading": "Radix sort — extra",
   "caption": "يعتمد على رقم من المفتاح كل مرة بدل مقارنات الأزواج؛ يحتاج الحفاظ على ترتيب العناصر بالتساوي."
  },
  {
   "heading": "Units digit pass — extra",
   "caption": "المثال يفرز أولًا حسب رقم الآحاد في كل قيمة ويجمع محتويات الـbuckets."
  },
  {
   "heading": "Tens digit pass — extra",
   "caption": "استخدم ترتيب المرور السابق كمدخل للتوزيع حسب العشرات مع الحفاظ على الاستقرار."
  },
  {
   "heading": "Hundreds digit pass — extra",
   "caption": "المرور الثالث حسب المئات ينتج الترتيب النهائي للمثال ذي الأعداد من 3 أرقام."
  },
  {
   "heading": "Radix tradeoffs — extra",
   "caption": "مفيد لمفاتيح قصيرة ومناسبة للتقسيم حسب الأرقام؛ متطلبات المساحة تعتمد على التنفيذ."
  },
  {
   "heading": "Heap sort — extra",
   "caption": "Heap تستخدم خصائص الأولوية لتسهيل الحصول على العنصر الأكبر/الأصغر؛ يُبنى عليها Heap Sort."
  },
  {
   "heading": "Heap efficiency — extra",
   "caption": "Heap Sort عمومًا O(n log n) للفرز الكلي، مش O(log n) للمصفوفة كلها."
  },
  {
   "heading": "Shell sort — extra",
   "caption": "يشبه Insertion بفجوات أكبر من 1 لتنقل القيم البعيدة قبل تقليل الفجوة تدريجيًا."
  },
  {
   "heading": "Gap reduction — extra",
   "caption": "تقل قيمة h حتى تصبح 1؛ المرور النهائي شبيه Insertion العادي."
  },
  {
   "heading": "Tree sort — extra",
   "caption": "أنشئ BST من القيم ثم استخرجها بمرور inorder للحصول على ترتيب."
  },
  {
   "heading": "Tree sort complexity — extra",
   "caption": "البناء O(n log n) عندما تكون الشجرة مناسبة للتوازن؛ الأسوأ O(n²) للشجرة المنحرفة."
  },
  {
   "heading": "Comparison table",
   "caption": "راجع الثلاثة المطلوبين: Insertion يتأثر بالترتيب المبدئي، Selection مقارناته تربيعية، Bubble يحتاج early-exit لأفضل حالة خطية."
  },
  {
   "heading": "External sorting — extra",
   "caption": "يلزم لما البيانات أكبر من RAM، فيتم التعامل مع أجزاء على وسائط تخزين أبطأ."
  },
  {
   "heading": "External merge diagram — extra",
   "caption": "رسم الـbuffers يوضح عدة تدفقات input من Disk ثم دمجها في تدفق output."
  },
  {
   "heading": "External merge algorithm — extra",
   "caption": "قسّم البيانات إلى runs تناسب الذاكرة، رتب كل run ثم ادمجها على مراحل."
  },
  {
   "heading": "Lecture closing",
   "caption": "انتهت محاضرات الفاينال. اتأكد أنك تحل pass-by-pass للثلاثة المطلوبة دون خلط الخطوات."
  }
 ]
};
