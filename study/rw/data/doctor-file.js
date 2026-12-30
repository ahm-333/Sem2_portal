/* The questions that the doctor of Report Writing handed out last: materials/rw/RW_AI_30_Solved_MCQs.pdf.
 * Questions, options and answers are those of the file, word for word. The Arabic explanations are study notes.
 * The page is lesson.html?lecture=doctor. */
(window.RW_LESSONS ??= {}).doctor = {
  name: 'ملف الدكتور الأخير',
  title: 'Solved MCQ Test Bank — AI',
  file: '../../materials/rw/RW_AI_30_Solved_MCQs.pdf',

  questions: [
    {
      id: 'DR1-1',
      tag: 'Q1',
      text: 'What should an author do before presenting a bulleted list immediately after a heading?',
      options: [
        'Explain what the list summarizes and why',
        'Move the list without describing its purpose',
        'Insert another heading instead of an explanation',
        'Repeat the heading without adding any context'
      ],
      answer: 0,
      explanation: 'العنوان بيسمّي الموضوع، لكن القارئ محتاج جملة تمهّد للنقط وتوضّح هدفها. مثلًا: «الخطوات الجاية بتوضّح إزاي نراجع الطلب عشان نكتشف أي بيانات ناقصة».',
      whyNot: {
        B: 'نقل القائمة لمكان تاني مش هيعرّف القارئ الغرض منها.',
        C: 'عنوان إضافي ممكن يقسّم الموضوع، لكنه مش بديل لجملة تربط القائمة بالكلام اللي قبلها.',
        D: 'تكرار العنوان مش بيضيف معلومة عن اللي النقط بتلخّصه أو أهميته.'
      }
    },
    {
      id: 'DR1-2',
      tag: 'Q2',
      text: 'Which institution-related information is normally provided on the report cover?',
      options: [
        'The database and programming language version numbers',
        'The university and faculty or department names',
        'The software and equipment or machine names',
        'The publisher and article or journal titles'
      ],
      answer: 1,
      explanation: 'السؤال عن الجهة الأكاديمية اللي بيتبعها صاحب التقرير. اسم الجامعة بيحدّد المؤسسة، واسم الكلية أو القسم بيوضّح هو تابع لأنهي جهة جوّاها.',
      whyNot: {
        A: 'أرقام إصدارات البرامج بتوصف بيئة تنفيذ المشروع، مش الجهة الأكاديمية.',
        C: 'أسماء البرامج والأجهزة بتجاوب عن «استخدمت إيه؟» مش «تابع لأنهي مؤسسة؟».',
        D: 'اسم الناشر وعنوان المقال أو المجلة من بيانات المراجع، مش بيانات الجامعة على الغلاف.'
      }
    },
    {
      id: 'DR1-3',
      tag: 'Q3',
      text: 'Which statement correctly describes the role of the four-point structure?',
      options: [
        'It includes every detail before defining the topic',
        'It replaces the need to organize chapter contents',
        'It establishes a broad outline before adding detail',
        'It determines final pagination before writing the text'
      ],
      answer: 2,
      explanation: 'بعد ما تحدّد الموضوع، قسّمه لتلات أو أربع أفكار كبيرة عشان تشوف شكل التقرير كله. بعد كده فكّك كل فكرة لعناوين أصغر، زي تقسيم «التنفيذ والاختبار» لقسمين.',
      whyNot: {
        A: 'من غير موضوع محدّد مش هتعرف تختار التفاصيل اللي تخدمه. البداية بتكون بالفكرة العامة.',
        B: 'التقسيم المبدئي بيساعدك تنظّم الفصول، لكن لسه محتاج ترتّب الأفكار جوّه كل فصل.',
        D: 'أرقام الصفحات بتتحدّد مع تنسيق النص النهائي وبتظهر في الفهرس، مش في خطة الكتابة.'
      }
    },
    {
      id: 'DR1-4',
      tag: 'Q4',
      text: 'A student stores extracts from computer vision papers for use in several report chapters. Which note-card format best supports later organization?',
      options: [
        'Paper title, publication length, and number of illustrations.',
        'Relevant topic, extracted information, and complete source details.',
        'Journal title, document filename, and preferred text format.',
        'Publication date, article length, and original page layout.'
      ],
      answer: 1,
      explanation: 'اكتب على كل كارت الموضوع عشان تعرف تحطّه في أنهي فصل، والمعلومة نفسها عشان تستخدمها، وبيانات المصدر ورقم الصفحة عشان تقدر تراجعها وتوثّقها.',
      whyNot: {
        A: 'عنوان الورقة وطولها وعدد الصور مش بيوضّحوا أنهي معلومة اخترتها منها ولا هتستخدمها فين.',
        C: 'اسم الملف ممكن يساعدك تفتحه، لكن اسم المجلة وتنسيق النص مش كفاية لتحديد المقتطف ومصدره بدقة.',
        D: 'تاريخ النشر مفيد للتوثيق، لكن طول المقال وشكل الصفحة مش هيساعدوك تجمع الأفكار المتعلّقة بنفس الموضوع.'
      }
    },
    {
      id: 'DR1-5',
      tag: 'Q5',
      text: 'A researcher creates a new chart using numerical data published in another paper. How should the source be acknowledged?',
      options: [
        'Cite the software used to generate the new chart.',
        'List the chart title without acknowledging the published data.',
        'Cite the published data source in the figure caption.',
        'Credit the author only for the new chart design.'
      ],
      answer: 2,
      explanation: 'أنت رسمت الشكل، لكن الأرقام جاية من ورقة تانية. اذكر مرجع الورقة في التعليق تحت الشكل، مثلًا «بناءً على بيانات من…»، عشان القارئ يقدر يراجع الأرقام الأصلية.',
      whyNot: {
        A: 'اسم البرنامج بيقول رسمت الشكل بإيه، مش جبت الأرقام منين.',
        B: 'عنوان الرسم بيوضّح موضوعه، لكنه مش بيدلّ القارئ على الورقة اللي نشرت البيانات.',
        D: 'حتى لو كتبت مين صمّم الرسم، القارئ لسه مش عارف مين نشر البيانات اللي اتبنى عليها.'
      }
    },
    {
      id: 'DR1-6',
      tag: 'Q6',
      text: 'Which figure type best simplifies the steps in an automated registration process?',
      options: [
        'A histogram showing unrelated registration data frequencies',
        'A pie chart displaying registration step proportions',
        'A flowchart describing the registration workflow',
        'A scatter plot comparing random registration values'
      ],
      answer: 2,
      explanation: 'مخطط الانسياب بيورّيك ترتيب الخطوات وإيه اللي بيحصل عند كل قرار. مثلًا، لو البيانات سليمة التسجيل بيتم، ولو فيها خطأ المستخدم بيرجع يصحّحها.',
      whyNot: {
        A: 'المدرج التكراري بيعرض توزيع القيم، زي عدد الطلبات اللي تسجيلها أخد أقل من دقيقة أو من دقيقة لدقيقتين، مش ترتيب الخطوات.',
        B: 'الرسم الدائري بيقارن نسب من إجمالي واحد، لكنه مش بيبيّن أنهي خطوة بتيجي بعد التانية.',
        D: 'رسم التشتت بيوضّح العلاقة بين متغيرين، زي عدد المستخدمين وزمن الانتظار، مش مسار التسجيل.'
      }
    },
    {
      id: 'DR1-7',
      tag: 'Q7',
      text: 'Which practice creates a consistent reference list?',
      options: [
        'Choose punctuation separately for each cited source',
        'Apply the required style to every entry',
        'Alternate citation styles for different source topics',
        'Arrange sources without following the selected style'
      ],
      answer: 1,
      explanation: 'استخدم نظام التوثيق المطلوب في القائمة كلها. النظام نفسه بيحدّد ترتيب البيانات وعلامات الترقيم لكل نوع مصدر، فالقارئ يعرف يلاقي اسم المؤلف والسنة بسهولة.',
      whyNot: {
        A: 'اختيار علامات الترقيم من جديد لكل مرجع هيخلّي حتى المراجع من نفس النوع شكلها مختلف.',
        C: 'اختلاف موضوع المصادر مش سبب لتغيير نظام التوثيق في نفس التقرير.',
        D: 'ترتيب المراجع جزء من قواعد النظام، سواء كان أبجدي أو حسب ظهورها في النص.'
      }
    },
    {
      id: 'DR1-8',
      tag: 'Q8',
      text: 'A report presents a table of test outcomes but says nothing about the failed cases. What should be added after the table?',
      options: [
        'A list of citations without interpreting results',
        'An interpretation of failures and their implications',
        'An unrelated paragraph describing cover page design',
        'A repetition of numbers without discussing implications'
      ],
      answer: 1,
      explanation: 'الجدول بيقول إيه اللي فشل، والمطلوب بعده تفسير معنى الفشل وأثره. مثلًا، لو كل الإخفاقات حصلت وقت الضغط العالي، يبقى لازم نختبر قدرة النظام على تحمّل عدد أكبر من الطلبات.',
      whyNot: {
        A: 'المراجع بتدلّ على مصادر المعلومات، لكنها لوحدها مش بتفسّر الحالات اللي فشلت في الاختبار ده.',
        C: 'تصميم الغلاف موضوع منفصل، ومش هيساعد القارئ يفهم نتيجة الاختبار.',
        D: 'القارئ شايف الأرقام في الجدول بالفعل. تكرارها مش هيوضّح تأثير الفشل على استخدام النظام.'
      }
    },
    {
      id: 'DR1-9',
      tag: 'Q9',
      text: 'A graph presents validation accuracy curves from three neural networks. What should the legend identify?',
      options: [
        'The section numbers where the networks were first discussed.',
        'The page numbers assigned to the corresponding training results.',
        'The report chapters explaining the general evaluation procedure.',
        'The network names corresponding to the individual plotted curves.'
      ],
      answer: 3,
      explanation: 'مفتاح الرسم بيربط لون أو نمط كل خط باسم الشبكة اللي بيمثّلها. من غيره ممكن تعرف إن خط أعلى من التاني، لكن مش هتعرف أنهي شبكة حقّقت الدقة الأعلى.',
      whyNot: {
        A: 'أرقام الأقسام بتساعدك ترجع لشرح الشبكات، مش تميّز خطوطها على الرسم.',
        B: 'أرقام صفحات نتائج التدريب مش بتحدّد كل منحنى من منحنيات التحقق يخص أنهي شبكة.',
        C: 'فصول التقييم بتشرح إزاي اتقاست الدقة، لكن مش بتربط لون الخط باسم الشبكة.'
      }
    },
    {
      id: 'DR1-10',
      tag: 'Q10',
      text: 'An AI report repeats the same dataset description in several chapters. What is the best revision to improve organization?',
      options: [
        'Describe the dataset once and cross-reference that section.',
        'Keep each description but change the order of details.',
        'Repeat the description and remove the dataset section heading.',
        'Move each repeated description to a separate numbered appendix.'
      ],
      answer: 0,
      explanation: 'اكتب وصف مجموعة البيانات مرة واحدة، وفي باقي الفصول اكتب إحالة زي «راجع قسم إعداد البيانات». كده لو عدد العينات اتغيّر هتعدّله في مكان واحد ومش هتتعارض الأرقام.',
      whyNot: {
        B: 'إعادة ترتيب الجمل بتغيّر طريقة العرض، لكن لسه فيه نُسخ كتير من نفس الوصف.',
        C: 'حذف العنوان بيسيب التكرار زي ما هو وبيصعّب الوصول للوصف الأساسي.',
        D: 'ملحق واحد ممكن ينفع لو التفاصيل طويلة، لكن ملحق لكل نسخة بينقل التكرار بدل ما يحلّه.'
      }
    },
    {
      id: 'DR1-11',
      tag: 'Q11',
      text: 'A report inserts Table 2 far from the only paragraph discussing it. Which improvement is preferable?',
      options: [
        'Move the table near its textual reference',
        'Repeat the table without explaining its purpose',
        'Move the table into an unrelated chapter',
        'Keep the table and omit its reference'
      ],
      answer: 0,
      explanation: 'حطّ الجدول قريب من الفقرة اللي بتشير له، ويفضّل بعد ما تقدّمه في النص. كده القارئ يقدر يقارن كلامك بالأرقام من غير ما يقلّب بين صفحات بعيدة.',
      whyNot: {
        B: 'نسخة تانية من الجدول بتزود التكرار ومش بتوضّح للقارئ يركّز على إيه.',
        C: 'نقله لفصل مش مرتبط بالنتائج بيفصل الدليل أكتر عن الكلام اللي بيشرحه.',
        D: 'لو شلت الإشارة الوحيدة للجدول، القارئ مش هيعرف إمتى يرجع له ولا علاقته بالفقرة.'
      }
    },
    {
      id: 'DR1-12',
      tag: 'Q12',
      text: 'Which group violates the parallel-structure principle under Database Design?',
      options: [
        'Data modeling, normalization, constraints, schema validation',
        'Entity identification, relationships, constraints, normalization',
        'Schema design, conclusion, acknowledgements, bibliography',
        'Table design, key selection, relationships, indexing'
      ],
      answer: 2,
      explanation: 'خد بالك إن المطلوب هو المجموعة اللي بتخالف القاعدة. العناوين في نفس المستوى لازم تكون أجزاء من نفس الموضوع. تصميم المخطط جزء من تصميم قاعدة البيانات، لكن الخاتمة والشكر والمراجع أجزاء من التقرير ككل.',
      whyNot: {
        A: 'نمذجة البيانات والتطبيع والقيود والتحقق من المخطط كلها مهام تخص تصميم قاعدة البيانات، فالمجموعة سليمة.',
        B: 'تحديد الكيانات والعلاقات والقيود والتطبيع كلها بتوصف إزاي ننظّم البيانات، فمفيش خروج عن العنوان.',
        D: 'الجداول والمفاتيح والعلاقات والفهارس كلها قرارات تصميم جوّه قاعدة البيانات، فالمجموعة مش مخالفة.'
      }
    },
    {
      id: 'DR1-13',
      tag: 'Q13',
      text: 'Which approach best guides the initial design of a professional cover page?',
      options: [
        'Organize required details into clear information groups',
        'Prioritize decorative features over required project details',
        'Give every information item exactly the same prominence',
        'Make the report type the dominant visual element'
      ],
      answer: 0,
      explanation: 'ابدأ بتجميع البيانات المرتبطة ببعض: الجامعة والكلية، ثم عنوان التقرير ونوعه، ثم بيانات الطالب. كده تقدر تجرّب أكتر من تصميم من غير ما تنسى معلومة أساسية.',
      whyNot: {
        B: 'الزخرفة ممكن تتضاف بعدين، لكنها مش هتعوّض اسم جهة أو عنوان ناقص.',
        C: 'لو كل البيانات بنفس البروز، عين القارئ مش هتميّز عنوان التقرير بسرعة.',
        D: 'عبارة زي «تقرير مشروع» بتحدّد النوع بس. عنوان المشروع نفسه أهم لأنه بيعرّف القارئ بالموضوع.'
      }
    },
    {
      id: 'DR1-14',
      tag: 'Q14',
      text: 'An AI team reports both experimental accuracy and assumed future improvements. Which practice helps readers evaluate the evidence correctly?',
      options: [
        'Separate measured results from assumptions about future performance.',
        'Combine measured results with assumptions in a single estimate.',
        'Present all expected improvements as established experimental results.',
        'Report only the assumptions without including experimental measurements.'
      ],
      answer: 0,
      explanation: 'فرّق بين «النموذج حقّق الدقة دي في الاختبار» و«نتوقّع الدقة تتحسّن مع بيانات أكتر». الأولى نتيجة قابلة للمراجعة، والتانية لسه محتاجة تجربة تثبتها.',
      whyNot: {
        B: 'دمج القياس والتوقّع في رقم واحد بيخلّي القارئ مش عارف أنهي أداء اتحقّق فعلًا.',
        C: 'عرض التحسّن المتوقّع كأنه نتيجة تجربة بيدي القارئ ثقة في أداء لسه ما اتقاسش.',
        D: 'من غير القياسات الفعلية مفيش نقطة بداية يقدر القارئ يقارن بيها التحسّن المتوقّع.'
      }
    },
    {
      id: 'DR1-15',
      tag: 'Q15',
      text: "A university's thesis template requires a specific extra section. What should the student do?",
      options: [
        'Follow a generic report template instead of requirements',
        'Follow the required university format for that section',
        'Follow a previous project regardless of institutional format',
        "Follow personal preferences for the section's placement"
      ],
      answer: 1,
      explanation: 'لما الجامعة تطلب قسم إضافي في قالب الرسالة، القالب ده هو المرجع. ضيف القسم في المكان وبالتنسيق اللي حدّدته الجامعة حتى لو مش موجود في النموذج العام.',
      whyNot: {
        A: 'القالب العام نقطة بداية، لكنه ممكن يكون ناقص شرط الجامعة المحدّد في السؤال.',
        C: 'مشروع قديم ممكن يكون اتكتب قبل تحديث القواعد أو لقسم مختلف. المرجع هو القالب المطلوب حاليًا.',
        D: 'اختيارك الشخصي ينفع في التفاصيل اللي الجامعة سايباها مفتوحة، مش في موضع حدّدته في القالب.'
      }
    },
    {
      id: 'DR1-16',
      tag: 'Q16',
      text: 'How can a subtitle improve a concise technical report title?',
      options: [
        'By introducing unrelated methods without changing the topic',
        'By repeating every keyword without providing new context',
        'By exaggerating promised findings beyond the documented scope',
        'By specifying additional context without obscuring the topic'
      ],
      answer: 3,
      explanation: 'العنوان الرئيسي بيوضّح الفكرة باختصار، والفرعي بيحدّد نطاقها. مثلًا «التنبؤ بأداء الطلاب» يعرّفك بالموضوع، و«دراسة على طلاب السنة الأولى» يحدّد مين شملتهم الدراسة.',
      whyNot: {
        A: 'ذكر طرق مالهاش علاقة بالدراسة بيوجّه القارئ لموضوع مش هيلاقيه في التقرير.',
        B: 'تكرار كلمات العنوان الرئيسي بيطوّل العنوان من غير ما يوضّح النطاق أو السياق.',
        C: 'الوعد بنتائج أكبر من اللي الدراسة أثبتتها بيخلّي العنوان مضلّل.'
      }
    },
    {
      id: 'DR1-17',
      tag: 'Q17',
      text: 'A section lists the memory, processor, storage, and software needed to deploy a trained AI model. Which heading describes it most precisely?',
      options: [
        'Evaluation of Model Prediction Accuracy',
        'Overview of Model Training Results',
        'Hardware and Software Deployment Requirements',
        'Analysis of Model Classification Errors'
      ],
      answer: 2,
      explanation: 'القسم بيجاوب عن «محتاج إيه عشان أشغّل النموذج بعد التدريب؟». العنوان لازم يشمل الأجهزة زي المعالج والذاكرة والتخزين، وكمان البرمجيات زي نظام التشغيل والمكتبات المطلوبة.',
      whyNot: {
        A: 'تقييم دقة التنبؤ محتاج مقارنة التوقعات بالنتائج الفعلية، مش قائمة بمواصفات الأجهزة.',
        B: 'نتائج التدريب بتوصف اللي حصل أثناء تدريب النموذج. القائمة هنا بتخص تشغيله بعد ما اتدرّب.',
        D: 'تحليل أخطاء التصنيف محتاج أمثلة لحالات اتصنّفت غلط، ودي مش محتويات القسم.'
      }
    },
    {
      id: 'DR1-18',
      tag: 'Q18',
      text: 'An AI report separates the experimental methodology from the evaluation results. Which content belongs primarily in the methodology section?',
      options: [
        'Comparison of measured accuracy across the tested classifiers.',
        'Description of the dataset preparation and experimental settings.',
        'Interpretation of differences among the measured evaluation scores.',
        'Discussion of the observed strengths and limitations of classifiers.'
      ],
      answer: 1,
      explanation: 'المنهجية بتجاوب عن «عملنا التجربة إزاي؟». لما توضّح إزاي جهّزت البيانات وقسّمتها وإيه الإعدادات اللي استخدمتها، باحث تاني يقدر يعيد التجربة بنفس الشروط.',
      whyNot: {
        A: 'مقارنة الدقة اللي حقّقها كل نموذج بتقول وصلنا لإيه، فمكانها قسم النتائج.',
        C: 'تفسير سبب اختلاف الدرجات بين النماذج بييجي في المناقشة بعد ما تعرض النتائج.',
        D: 'الحكم على نقاط القوة والقصور استنتاج من أداء النماذج، مش وصف لخطوات التجربة.'
      }
    },
    {
      id: 'DR1-19',
      tag: 'Q19',
      text: 'When should bibliographic data be recorded during technical report preparation?',
      options: [
        'After editing and proofreading the final report',
        'Only when all text and figures are printed',
        'Only when the examiner checks the final report',
        'While collecting and examining each information source'
      ],
      answer: 3,
      explanation: 'سجّل بيانات المرجع وإنت بتاخد المعلومة منه. مثلًا، لو نقلت رقم من بحث، اكتب معاه المؤلف والسنة والعنوان ورقم الصفحة فورًا، عشان تقدر ترجع له حتى لو جمعت أبحاث كتير.',
      whyNot: {
        A: 'وقت المراجعة النهائية ممكن تكون نسيت أنهي مصدر أو صفحة أخدت منها المعلومة.',
        B: 'بعد الطباعة، أي مرجع ناقص هيجبرك ترجع تعدّل النص والقائمة وتطبع تاني.',
        C: 'الممتحن بيراجع الأدلة اللي قدّمتها، فلازم تكون وثّقت المصادر قبل ما التقرير يوصله.'
      }
    },
    {
      id: 'DR1-20',
      tag: 'Q20',
      text: 'Why should automatic table numbering be used in a technical report?',
      options: [
        'It fixes inconsistent formatting within numerical cells',
        'It remains consistent when tables are rearranged',
        'It ensures table captions are always informative',
        'It determines whether the table needs a citation'
      ],
      answer: 1,
      explanation: 'لو ضفت جدول جديد قبل الجدول التاني، التاني هيبقى التالت. مع الترقيم التلقائي، تحديث الأرقام بيرتّبها حسب مكان الجداول بدل ما تغيّر كل رقم بإيدك وتنسى واحد.',
      whyNot: {
        A: 'تنسيق القيم جوّه الخلايا، زي توحيد المنازل العشرية، إعداد منفصل عن رقم الجدول.',
        C: 'الأداة بتولّد الرقم، لكن إنت اللي بتكتب عنوان يشرح البيانات المعروضة.',
        D: 'اللي بيحدّد ضرورة التوثيق هو مصدر البيانات أو الجدول، مش طريقة ترقيمه.'
      }
    },
    {
      id: 'DR1-21',
      tag: 'Q21',
      text: 'Why should systematic organization begin early in the project?',
      options: [
        'It improves the logic of report development',
        'It eliminates the need to check report accuracy',
        'It prevents the writer from updating report content',
        'It removes the need to analyze report readers'
      ],
      answer: 0,
      explanation: 'لما ترتّب شغلك بدري بتعرف كل جزء محتاج إيه قبله. مثلًا، لازم تحدّد متطلبات النظام قبل ما تشرح تصميمه، وتشرح الاختبار قبل ما تعرض نتايجه، فالقارئ يقدر يتابع الفكرة.',
      whyNot: {
        B: 'ممكن التقرير يكون مترتّب وفيه رقم غلط، عشان كده مراجعة الدقة لسه ضرورية.',
        C: 'الخطة بتساعدك تعرف تعدّل فين لما تظهر معلومات جديدة، مش بتمنع التعديل.',
        D: 'لازم تعرف مين هيقرأ التقرير عشان تقرّر تبدأ بإيه وقد إيه من التفاصيل محتاج شرح.'
      }
    },
    {
      id: 'DR1-22',
      tag: 'Q22',
      text: "A laboratory's testing equipment is available only next week. What should task analysis identify about the equipment?",
      options: [
        'It is a time-critical project resource',
        'It is a final report distribution requirement',
        'It is a secondary bibliographic source detail',
        'It is an optional report layout feature'
      ],
      answer: 0,
      explanation: 'عبارة «الأسبوع الجاي بس» هي المفتاح. جهاز المعمل مورد متاح لفترة محدودة، ولو فاتتك مش هتقدر تعمل الاختبار في ميعاده، فحدّد الفترة دي وإنت بتحلّل المهمة.',
      whyNot: {
        B: 'توزيع التقرير يخص تسليم النسخ بعد الكتابة، لكن الجهاز مطلوب قبلها لجمع النتائج.',
        C: 'المصدر الثانوي ممكن يكون بحث منشور بتراجعه. الجهاز أداة بتستخدمها لإجراء الاختبار بنفسك.',
        D: 'الجهاز بيأثّر على إمكانية تنفيذ التجربة، مش على شكل الصفحات أو تنسيقها.'
      }
    },
    {
      id: 'DR1-23',
      tag: 'Q23',
      text: 'A comparison table reports training time, prediction accuracy, and memory use for several models. Which layout is easiest to interpret?',
      options: [
        'Place the model names and all metrics in one column.',
        'Use a model-name column and separate clearly labelled metric columns.',
        'Repeat the model names in each individual table heading.',
        'Combine all metric values into a single unlabelled numerical column.'
      ],
      answer: 1,
      explanation: 'خلّي لكل نموذج صف، ولكل مقياس عمود بعنوان ووحدة واضحة: زمن التدريب بالثواني، والدقة بالنسبة المئوية، واستهلاك الذاكرة بالميجابايت. كده تقدر تعرف أنهي نموذج اتدرّب أسرع من عمود الزمن بس.',
      whyNot: {
        A: 'لو الأسماء وكل القياسات في عمود واحد، هتدوّر على زمن كل نموذج وسط قيم من أنواع مختلفة.',
        C: 'تكرار أسماء النماذج في العناوين مش بيميّز بين مقاييس الزمن والدقة والذاكرة.',
        D: 'رقم من غير عنوان أو وحدة ممكن يكون زمن أو نسبة دقة أو حجم ذاكرة، فالمقارنة هتبقى ملتبسة.'
      }
    },
    {
      id: 'DR1-24',
      tag: 'Q24',
      text: 'A model evaluation requires GPU access next week, but the final report is due later. Which planning action best protects the testing schedule?',
      options: [
        'Complete the report layout before scheduling model experiments.',
        'Postpone the model experiments until the submission deadline.',
        'Prepare the reference list before arranging the testing equipment.',
        'Schedule the model experiments during the available GPU period.'
      ],
      answer: 3,
      explanation: 'ميعاد تسليم التقرير غير ميعاد إتاحة معالج الرسوميات. احجز وقت التجارب الأسبوع الجاي وجهّز البيانات والكود قبله، لأنك تقدر تكتب النتائج بعدين لكن مش هتقدر تقيسها من غير المعالج المطلوب.',
      whyNot: {
        A: 'تنسيق التقرير مش شرط لتشغيل التجربة، ولو استنيت تخلّصه الأول ممكن يضيع وقت الحجز.',
        B: 'تأجيل التجارب ليوم التسليم بيفترض إن المعالج هيكون متاح وقتها، وده مش مضمون.',
        C: 'تجهيز المراجع مهم، لكنه مش بيضمن لك وقت على الجهاز اللي الاختبار متوقّف عليه.'
      }
    },
    {
      id: 'DR1-25',
      tag: 'Q25',
      text: 'Why is structure called the backbone of a technical report?',
      options: [
        'It connects cover details in a decorative layout',
        'It connects figure dimensions in a numbered sequence',
        'It connects source titles in an alphabetical list',
        'It connects major ideas in a logical order'
      ],
      answer: 3,
      explanation: 'هيكل التقرير هو العمود الفقري لأنه بيربط الأفكار ببعض. القارئ بيفهم المشكلة، وبعدها ليه اخترت الحل ده، وإزاي اختبرته، وهل النتائج بتدعم استنتاجك.',
      whyNot: {
        A: 'تنسيق الغلاف بينظّم بيانات أول صفحة بس، مش تسلسل الأفكار في الفصول.',
        B: 'أبعاد الأشكال وترقيمها بتخص عرض الرسومات، مش العلاقة بين المشكلة والحل والنتائج.',
        C: 'الترتيب الأبجدي ممكن ينظّم قائمة مراجع، لكنه مش طريقة تشرح بيها منطق التقرير كله.'
      }
    },
    {
      id: 'DR1-26',
      tag: 'Q26',
      text: 'Which two factors should be identified before developing technical communication?',
      options: [
        'The expected page count and paper size',
        'The available illustrations and binding type',
        'The intended audience and communication purpose',
        'The preferred font and printing method'
      ],
      answer: 2,
      explanation: 'قبل ما تكتب اسأل «بكلّم مين؟ وعايزه يعمل إيه بعد ما يقرأ؟». مثلًا، المدير اللي هياخد قرار محتاج خلاصة وتوصية، والمهندس اللي هيكرّر التجربة محتاج الخطوات بالتفصيل.',
      whyNot: {
        A: 'عدد الصفحات وحجم الورق قيود على شكل المستند، لكن مش بيحدّدوا الرسالة اللي عايز توصلها.',
        B: 'بتختار الرسومات اللي تخدم القارئ بعد ما تعرف احتياجه، والتجليد من تفاصيل التسليم.',
        D: 'نوع الخط وطريقة الطباعة بيأثّروا على العرض، مش على هدف التواصل أو مستوى الشرح المناسب.'
      }
    },
    {
      id: 'DR1-27',
      tag: 'Q27',
      text: 'A draft technical report contains several unfamiliar acronyms and unexplained results. What editing approach best improves clarity?',
      options: [
        'Define unfamiliar terms and interpret key findings',
        'Remove important results and increase technical complexity',
        'Add unfamiliar terms and expand unrelated paragraphs',
        'Retain unexplained results and enlarge figure captions'
      ],
      answer: 0,
      explanation: 'فيه مشكلتين: مصطلحات القارئ مش عارفها ونتائج مش فاهم معناها. اكتب الاسم الكامل للاختصار أول مرة، وبعد كل نتيجة مهمة وضّح دلالتها، زي هل زمن الاستجابة مناسب للمستخدم ولا لأ.',
      whyNot: {
        B: 'حذف النتائج بيشيل الدليل، وزيادة التعقيد بتخلّي المصطلحات أصعب بدل ما توضّحها.',
        C: 'إضافة مصطلحات جديدة وفقرات بعيدة عن الموضوع بتزود اللي القارئ محتاج يفهمه من غير ما تحلّ الغموض.',
        D: 'تكبير التعليق على الرسم ممكن يسهّل قراءته، لكنه مش تعريف للاختصارات ولا تفسير للنتائج.'
      }
    },
    {
      id: 'DR1-28',
      tag: 'Q28',
      text: 'A student uses a technical documentation webpage that may be updated after the report is submitted. Which source record best supports later verification?',
      options: [
        'Page title, browser name, and screen display resolution.',
        'Website color scheme, page headings, and document format.',
        'Website name, printing date, and number of illustrations.',
        'Page title, full web address, and date accessed.'
      ],
      answer: 3,
      explanation: 'العنوان بيحدّد الصفحة، والرابط الكامل بيوصّل القارئ ليها، وتاريخ الاطّلاع بيوضّح إمتى قرأت المعلومة. ده مهم لو التوثيق اتحدّث بعد التسليم وبقى النص مختلف.',
      whyNot: {
        A: 'اسم المتصفح ودقة الشاشة بيوصفوا طريقة العرض عندك، مش مكان الصفحة أو وقت الاطّلاع عليها.',
        B: 'ألوان الموقع وتنسيقه ممكن يتغيّروا، وممكن كمان يبقوا نفسهم في عشرات الصفحات.',
        C: 'اسم الموقع مش رابط الصفحة المحدّدة، وتاريخ الطباعة مش بالضرورة اليوم اللي رجعت فيه للمعلومة.'
      }
    },
    {
      id: 'DR1-29',
      tag: 'Q29',
      text: 'Which set includes typical information needed for a journal article reference?',
      options: [
        'Authors, journal, chapter title, edition and city',
        'Authors, year, journal name, browser and website',
        'Authors, year, article title, journal and pages',
        'Authors, year, article title, publisher and edition'
      ],
      answer: 2,
      explanation: 'عشان تلاقي مقال علمي، محتاج تعرف مين كتبه وإمتى، عنوانه إيه، واتنشر في أنهي مجلة وعلى أنهي صفحات. وممكن تضيف المجلد والعدد حسب نظام التوثيق المطلوب.',
      whyNot: {
        A: 'عنوان الفصل والطبعة والمدينة أقرب لبيانات كتاب، والاختيار ناقصه عنوان المقال وسنة نشره.',
        B: 'اسم المتصفح مش من بيانات نشر المقال، واسم المجلة لوحده مش هيحدّد أنهي مقال من غير عنوانه.',
        D: 'الناشر والطبعة شائعين في توثيق الكتب، ومش بديل لاسم المجلة اللي نشرت المقال والصفحات اللي فيها.'
      }
    },
    {
      id: 'DR1-30',
      tag: 'Q30',
      text: 'A software team measures response times by running its own controlled experiments. What kind of research is this?',
      options: [
        'Secondary research reviewing published evidence',
        'Primary research summarizing published studies',
        'Secondary research interpreting existing articles',
        'Primary research producing new evidence'
      ],
      answer: 3,
      explanation: 'ده بحث أولي لأن الفريق شغّل التجارب بنفسه وقاس زمن الاستجابة، فطلّع بيانات جديدة. لو كان اعتمد على قياسات منشورة لفرق تانية، كان هيبقى بحث ثانوي.',
      whyNot: {
        A: 'مراجعة أدلة منشورة فعلًا بحث ثانوي، لكن الفريق هنا هو اللي جمع القياسات.',
        B: 'كلمة «أولي» مناسبة، لكن تلخيص دراسات منشورة مش هو التجربة اللي عملها الفريق بنفسه.',
        C: 'تفسير مقالات موجودة بيعتمد على بيانات سابقة، وفي السؤال أزمنة الاستجابة طالعة من اختبارات جديدة.'
      }
    }
  ]
};
