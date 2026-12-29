/* Latest additions, newest first.
 *
 * An id is saved in the student's browser once the news was read, so it is never reused.
 * isArchived: no longer shown, for example because the course does not show that section now.
 */
(function () {
  'use strict';

  // Opens the course at one lecture, section, video or other item.
  const itemAddress = (courseId, type, id) => (
    `subject.html?id=${courseId}&item=${encodeURIComponent(JSON.stringify([courseId, type, String(id)]))}`
  );

  window.PORTAL_NOTIFICATIONS = [
    {
      id: 'notif-rw-all-lectures',
      dateLabel: 'أحدث إضافة 🔥',
      courseId: 'report-writing',
      courseName: 'كتابة التقارير (Report Writing)',
      typeLabel: 'شرح 6 محاضرات + 240 سؤال',
      title: 'شرح كل محاضرات كتابة التقارير مع اختبار شامل',
      desc: 'كل محاضرة فيها أهم النقط بالترتيب، وقواعد لو شوفت دي اختار دي، وفلاش كاردز، و40 سؤال بتصحيح فوري. ومعاهم اختبار شامل من 122 سؤال على المادة كلها.',
      url: 'study/rw/lesson.html?lecture=1'
    },
    {
      id: 'notif-ds-interactive-redesign',
      dateLabel: 'أحدث إضافة 🔥',
      courseId: 'data-structure',
      courseName: 'هياكل البيانات (Data Structures)',
      typeLabel: 'تحديث شامل للمحاضرات 1 و 2 و 3',
      title: 'واجهة قراءة موحدة ومطورة لمحاضرات هياكل البيانات (Arrays, Linked Lists, Recursion)',
      desc: 'تحديث شامل يشمل فهرساً جانبياً للتنقل، محاكي تفاعلي للذاكرة والمؤشرات للـ Linked Lists، كويزات تدريبية، وضبطاً كاملاً لتباين القراءة في الوضع الليلي.',
      url: 'study/ds/index.html'
    },
    {
      id: 'notif-db-chapter-2-lesson',
      isArchived: true,
      dateLabel: 'جديد ✨',
      courseId: 'database-systems',
      courseName: 'نظم قواعد البيانات (Database Systems)',
      typeLabel: 'المحاضرة 3 + 82 سؤال تدريبي',
      title: 'المحاضرة الثالثة (Database Architecture & Concepts) في بيئة الدروس الموحدة',
      desc: 'دمج كامل للمحاضرة 3 بـ 32 سلايداً تفاعلياً، ومخططات ASCII الرسمية، وأمثلة الـ COMPANY Schema، مع 82 سؤالاً تدريبياً موثقاً.',
      url: 'study/db/lesson.html?lecture=3'
    },
    {
      id: 'notif-studio-continue-summaries',
      isArchived: true,
      dateLabel: 'ميزة جديدة ⚡',
      courseId: 'database-systems',
      courseName: 'نظم قواعد البيانات (Database Systems)',
      typeLabel: 'إحصائيات إنجاز + استئناف ذكي',
      title: 'ملخصات إنجاز المقررات وزر استئناف المذاكرة التلقائي في الاستوديو',
      desc: 'عرض نسب الإنجاز والمحاضرات المتبقية مباشرة على كروت المواد، مع استئناف ذكي لآخر مصدر تمت مذاكرته وحفظ كامل لتاريخ التعلم.',
      url: 'index.html#study'
    },
    {
      id: 'notif-db-lesson-workspace',
      isArchived: true,
      dateLabel: 'مضاف حديثاً 📌',
      courseId: 'database-systems',
      courseName: 'نظم قواعد البيانات (Database Systems)',
      typeLabel: 'بيئة دروس موحدة + 166 سؤال تدريبي',
      title: 'بيئة الدروس التفاعلية (المحاضرات 2 و 3) وبنك التدريبات الشامل',
      desc: 'إطلاق مساحة المذاكرة الموحدة لمحاضرات قواعد البيانات بالشرح التفاعلي للسلايدات وتفكيك الرسوم، مع 166 سؤالاً تدريبياً موثقاً وكويزات رسمية ومحاكاة للامتحانات.',
      url: 'study/db/lesson.html?lecture=2'
    },
    {
      id: 'notif-study-progress-tracker',
      isArchived: true,
      dateLabel: 'مضاف حديثاً 📌',
      courseId: 'database-systems',
      courseName: 'نظم قواعد البيانات (Database Systems)',
      typeLabel: 'تتبع الإنجاز الشخصي',
      title: 'نظام تتبع تقدم المذاكرة والإنجاز حسب سكشنك ومعيدك',
      desc: 'شريط تقدم مئوي يوضح إنجازك الفعلي في المنهج المتاح مع إمكانية تعليم المحاضرات والسكاشن المكتملة يدوياً بضغطة زر واحدة ومزامنتها فورياً.',
      url: 'subject.html?id=database-systems'
    },
    {
      id: 'notif-studio-search-ranking',
      isArchived: true,
      dateLabel: 'مضاف حديثاً 📌',
      courseId: 'data-structure',
      courseName: 'هياكل البيانات (Data Structures)',
      typeLabel: 'بحث ذكي + فلتر إنجاز',
      title: 'ترتيب ذكي لنتائج البحث وفلترة المحاضرات بحالة المذاكرة',
      desc: 'تطوير محرك البحث في مكتبة المصادر لترتيب النتائج حسب الأهمية، ودعم فائق للهمزات والكلمات العربية، مع إمكانية فرز المصادر بالمكتمل وقيد المذاكرة.',
      url: 'index.html#study'
    },
    {
      id: 'notif-ds-sec4-stack',
      isArchived: true,
      dateLabel: 'مضاف حديثاً 📌',
      courseId: 'data-structure',
      courseName: 'هياكل البيانات (Data Structures)',
      typeLabel: 'سكشن عملي + 3 فيديوهات + كود C++',
      title: 'السكشن الرابع (الأجزاء 1، 2، 3): تطبيق DynamicStack ودالة Resize',
      desc: 'تمت إضافة فيديوهات الشرح المسجلة (3 أجزاء) والكود البرمجي الكامل لبناء المكدس الديناميكي باستخدام القوالب (Templates) من إعداد م.م. أحمد حسام.',
      url: itemAddress('data-structure', 'section', 6)
    },
    {
      id: 'notif-ds-lec5-queue',
      isArchived: true,
      dateLabel: 'مضاف حديثاً 📌',
      courseId: 'data-structure',
      courseName: 'هياكل البيانات (Data Structures)',
      typeLabel: 'محاضرة 5 + سكشن 5',
      title: 'المحاضرة 5 والسكشن 5: هيكل الطابور (Queue ADT & Circular Queue)',
      desc: 'سلايدات المحاضرة الخامسة الرسمية (Queue & Priority Queues) وسلايدات السكشن الخامس من إعداد م. فاطمة محمود.',
      url: itemAddress('data-structure', 'lecture', 5)
    },
    {
      id: 'notif-ds-interactive',
      dateLabel: 'مضاف حديثاً 📌',
      courseId: 'data-structure',
      courseName: 'هياكل البيانات (Data Structures)',
      typeLabel: 'بوابة الشرح التفاعلي',
      title: 'الشرح التفاعلي الشامل لمحاضرات المصفوفات، Linked Lists (6 أجزاء)، والـ Recursion',
      desc: 'تتبع بصري للمؤشرات والذاكرة والـ Call Stack خطوة بخطوة مع كويزات تدريبية.',
      url: 'study/ds/index.html'
    },
    {
      id: 'notif-db-lec45-er',
      isArchived: true,
      dateLabel: 'مضاف حديثاً 📌',
      courseId: 'database-systems',
      courseName: 'نظم قواعد البيانات (Database Systems)',
      typeLabel: 'محاضرة 4 و 5 + شرح تفاعلي',
      title: 'المحاضرة 4 و 5: نمذجة البيانات ومخططات الكيانات والعلاقات (ER Model)',
      desc: 'سلايدات المحاضرتين 4 و 5 (أ.م.د. نبيل مصطفى - د. أحمد سامي) بالإضافة للشرح التفاعلي الكامل للمحاضرتين 2 و 3.',
      url: itemAddress('database-systems', 'lecture', 5)
    },
    {
      id: 'notif-arch-lec5-io',
      isArchived: true,
      dateLabel: 'مضاف حديثاً 📌',
      courseId: 'computer-architecture',
      courseName: 'معمارية الحاسوب (Computer Architecture)',
      typeLabel: 'محاضرة 5 + شرح تفاعلي',
      title: 'المحاضرة 5 (External Memory & I/O) والشرح التفاعلي لشابتر 7 (I/O & DMA)',
      desc: 'سلايدات المحاضرة الخامسة الرسمية (أ.د. نبيل لاشين) وبوابة الشرح التفاعلي لفصل الـ Input/Output والـ DMA.',
      url: 'study/arch/chapter-7.html'
    },
    {
      id: 'notif-os-interactive',
      isArchived: true,
      dateLabel: 'مضاف حديثاً 📌',
      courseId: 'operating-system',
      courseName: 'نظم التشغيل (Operating Systems)',
      typeLabel: '19 وحدة تفاعلية',
      title: 'المنصة التفاعلية الكاملة لنظم التشغيل (الفصول 1 و 2 و 3)',
      desc: 'شرح تفاعلي بالرسوم المتحركة لـ Dual-Mode، الـ System Calls، والـ Processes & PCB مع 107 سؤال تدريبي.',
      url: 'education-preview/os/index.html'
    }
  ];
})();
