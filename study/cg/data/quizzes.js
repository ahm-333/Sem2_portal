/* ============================================================================
   Real ZU-FCI Past-Exam Chapter Quizzes for Computer Graphics (CS222)
   115 Verified Questions from Official Midterms (2021–2025) & Finals (2023–2024)
   Organized across Chapters 1, 2, 3 (Part 1 Line, Part 2 Circle, Part 3 Ellipse)
   ============================================================================ */
(function (root) {
  'use strict';

  root.CG_QUIZ_ORDER = ['1', '2', '3', '4', '6', '7'];

  root.CG_CHAPTER_QUIZZES = {
    /* ========================================================================
       QUIZ 01 — CHAPTER 1: INTRODUCTION, ARCHITECTURE, FRAME BUFFER & CRT (25 Q)
       ======================================================================== */
    '1': {
      id: '1',
      badgeCode: 'CS222 · CH1 QUIZ',
      shortTab: 'الفصل 1 · المقدمة',
      shortTitle: 'كويز الفصل الأول — المقدمة ومعمارية النظام',
      kicker: 'كويز الفصل الأول (Chapter 1) — ميدتيرم + فاينل',
      title: 'مقدمة في الرسم بالحاسوب، مخزن الإطار، الشاشات وواجهات البرمجة',
      sourcesLabel: 'Midterms 2021–2025 + Finals 2023–2024',
      summaryUrl: 'summary.html?lecture=1',
      lessonUrl: 'lesson.html?lecture=1',
      questions: [
        {
          examKind: 'midterm',
          source: 'Midterm 2025 AI (Q6) · Mid 2022 (Q1) · Mid 2021 (Q3)',
          q: '_________, of the frame buffer, is defined as the number of bits that are used for each pixel.',
          options: ['The view', 'The GPU', 'The memory', 'The depth'],
          correct: 3,
          whyPoints: [
            'عمق مخزن الإطار (`The depth`) هو عدد البتّات المخصصة لكل بكسل (`bits per pixel`).',
            'تكرّر هذا السؤال بالنص في ثلاث سنوات امتحانية مختلفة!'
          ]
        },
        {
          examKind: 'final',
          source: 'Final 2024 (Q25) · Final 2023 (Q15)',
          q: '_________ is the part of the memory where the pixels are stored in.',
          options: ['Depth', 'Frame buffer', 'Resolution', 'Precision'],
          correct: 1,
          whyPoints: [
            'الجزء المخصص في الذاكرة لتخزين مصفوفة البكسلات هو **`Frame buffer`**.'
          ]
        },
        {
          examKind: 'final',
          source: 'Final 2024 (Q84) · Final 2023 (Q38) · Mid 2025 AI (Q10) · Mid Nov 2026 AI (Q6)',
          q: 'The interface between an application program and a graphics system can be specified through a set of functions that resides in a graphics library. These specifications are called the _________.',
          options: ['GUI', 'CAD', 'API', 'VLSI'],
          correct: 2,
          whyPoints: [
            'واجهة برمجة التطبيقات (`API` — مثل `OpenGL`) هي همزة الوصل بين برنامجك ونظام الرسوميات.'
          ]
        },
        {
          examKind: 'final',
          source: 'Final 2024 (Q83) · Final 2023 (Q37)',
          q: 'Design is an _________ process.',
          options: ['Iterative', 'Easy', 'Noisy', 'Modern'],
          correct: 0,
          whyPoints: [
            'التصميم الهندسي عملية تكرارية (`Iterative process`): تصمّم وتعاين وتعدّل لحد ما توصل لأفضل نتيجة.'
          ]
        },
        {
          examKind: 'final',
          source: 'Final 2024 (Q70)',
          q: 'Intensity levels in an 8-bit image are _________.',
          options: ['128', '255', '256', '512'],
          correct: 2,
          whyPoints: [
            'عدد مستويات الشدة في صورة `8-bit` يساوي `2^8 = 256` مستوى (من `0` إلى `255`).'
          ]
        },
        {
          examKind: 'final',
          source: 'Final 2024 (Q78)',
          q: 'Each single bit in a pixel represents _________.',
          options: ['One color', 'Two colors', 'Three colors', 'Four colors'],
          correct: 1,
          whyPoints: [
            'البت الواحد بياخد قيمتين (`0` أو `1`)، يعني يقدر يمثّل **`Two colors`** (`2^1 = 2`).'
          ]
        },
        {
          examKind: 'final',
          source: 'Final 2023 (Q56)',
          q: 'In _________ systems, there are 24 (or more) bits per pixel. Such systems can display sufficient colors to represent most images realistically.',
          options: ['Full-color', 'Gray', 'Vector drawing', 'Bitmap'],
          correct: 0,
          whyPoints: [
            'الأنظمة اللي فيها `24-bit` أو أكثر لكل بكسل (16.7 مليون لون) اسمها **`Full-color`** أو `True-color`.'
          ]
        },
        {
          examKind: 'final',
          source: 'Final 2023 (Q57) · Mid Nov 2026 AI (Q5)',
          q: '_________ has wavelengths in the range of 350 to 780 nanometers (nm).',
          options: ['Gamma ray', 'X-Ray', 'Radio wave', 'The visible spectrum'],
          correct: 3,
          whyPoints: [
            'الطيف المرئي للعين البشرية (`The visible spectrum`) يقع بين `350 nm` (أزرق/بنفسجي) و `780 nm` (أحمر).'
          ]
        },
        {
          examKind: 'final',
          source: 'Final 2024 (Q77)',
          q: 'CRT stands for _________.',
          options: ['Cathode ray tube', 'Common ray tube', 'Central ray tube', 'Color ray tube'],
          correct: 0,
          whyPoints: [
            'اختصار `CRT`: أنبوب أشعة الكاثود (`Cathode Ray Tube`).'
          ]
        },
        {
          examKind: 'final',
          source: 'Final 2024 (Q52) · Final 2023 (Q35)',
          q: 'Which of the following are the two main types of Computer Graphics?',
          options: ['Raster and Vector', 'Raster and Scalar', 'Scalar only', 'All of the above'],
          correct: 0,
          whyPoints: [
            'النوعان الرئيسيان للرسوميات هما: النقطية (`Raster`) والمتجهية (`Vector`).'
          ]
        },
        {
          examKind: 'final',
          source: 'Final 2024 (Q68)',
          q: 'The _________ allows the user to indicate a position on the screen and almost always incorporates one or more buttons to send signals or interrupts to the computer.',
          options: ['Input device', 'Pointing device', 'Design tools', 'Programming'],
          correct: 1,
          whyPoints: [
            'جهاز التأشير (`Pointing device` زي الماوس) هو اللي بيسمح للمستخدم بتحديد موضع على الشاشة وإرسال نقرات (`Interrupts`).'
          ]
        },
        {
          examKind: 'final',
          source: 'Final 2024 (Q37)',
          q: 'Graphics programs are those which create:',
          options: ['Image', 'Picture', 'Designs', 'All of the above'],
          correct: 3,
          whyPoints: [
            'برامج الرسوميات تُنشئ الصور والرسومات والتصميمات الهندسية كلها (`All of the above`).'
          ]
        },
        {
          examKind: 'final',
          source: 'Final 2024 (Q76)',
          q: 'The higher the number of pixels, _________ the image quality.',
          options: ['Bad', 'Better', 'Smaller', 'None of the above'],
          correct: 1,
          whyPoints: [
            'كل ما زاد عدد البكسلات (`Resolution`) زادت التفاصيل وكانت جودة الصورة أفضل (`Better`).'
          ]
        },
        {
          examKind: 'final',
          source: 'Final 2023 (Q18)',
          q: 'Which of the following options is NOT correct according to the definition of Computer Graphics?',
          options: [
            'Computer Graphics is used for animation purposes',
            'Computer graphics can be used to provide better user interface',
            'Computer graphics can improve the sound quality of a video',
            'None of the above'
          ],
          correct: 2,
          whyPoints: [
            'الرسم بالحاسوب يتعامل مع المرئيات والصور والواجهات والأنيميشن، ولا علاقة له بتحسين جودة الصوت (`Sound quality`).'
          ]
        },
        {
          examKind: 'final',
          source: 'Final 2023 (Q68 · صح/غلط)',
          q: 'True or False: The higher the resolution of an image, the smaller the file/memory size.',
          options: ['True', 'False'],
          correct: 1,
          whyPoints: [
            'خطأ (`False`): زيادة الدقة (`Resolution`) تعني عدد بكسلات أكثر، وبالتالي حجم ذاكرة **أكبر** وليس أصغر!'
          ]
        },
        {
          examKind: 'midterm',
          source: 'Midterm 2025 AI (Q15)',
          q: 'What is a "frame buffer" in computer graphics?',
          options: [
            'A temporary storage for video frames',
            'A section of the hard drive for storing animations',
            'A GPU feature for storing completed 3D models',
            'A compression algorithm for raster images'
          ],
          correct: 0,
          whyPoints: [
            'الـ `Frame Buffer` هي ذاكرة مخصصة مؤقتة بتخزّن بكسلات وإطارات الصورة المعروضة على الشاشة.'
          ]
        },
        {
          examKind: 'midterm',
          source: 'Midterm 2025 AI (Q17)',
          q: 'What role does computer graphics play in data visualization?',
          options: [
            'Creating physical prototypes',
            'Representing data in visual formats',
            'Simulating market trends',
            'Designing mobile applications'
          ],
          correct: 1,
          whyPoints: [
            'دور التصوير العلمي وعرض البيانات (`Data Visualization`) هو تمثيل البيانات الضخمة في أشكال بصرية واضحة للعين.'
          ]
        },
        {
          examKind: 'midterm',
          source: 'Midterm 2025 General (Q17 · صح/غلط)',
          q: 'True or False: CRT monitors use electron beams for display.',
          options: ['True', 'False'],
          correct: 0,
          whyPoints: [
            'صحيح (`True`): شاشة أنبوب أشعة الكاثود (`CRT`) تستخدم مدفع إلكترونات يطلق أشعة إلكترونية على طبقة الفسفور.'
          ]
        },
        {
          examKind: 'midterm',
          source: 'Midterm 2024 (Q1)',
          q: 'Which of the following is an example of a computer graphics application used in the field of education?',
          options: [
            'Virtual surgical simulations',
            '3D modeling for game development',
            'Financial market analysis',
            'Social media management'
          ],
          correct: 0,
          whyPoints: [
            'محاكاة العمليات الجراحية الافتراضية (`Virtual surgical simulations`) تطبيق تعليمي وتدريبي مباشر للرسوميات.'
          ]
        },
        {
          examKind: 'midterm',
          source: 'Midterm 2024 (Q2)',
          q: 'Which of the following is NOT a function of image editing software?',
          options: [
            'Color correction',
            '3D modeling',
            'Cropping and resizing',
            'Adding filters and effects'
          ],
          correct: 1,
          whyPoints: [
            'تصحيح الألوان والقص والفلاتر من مهام معالجة وتحرير الصور (`Image Editing`).',
            'أما بناء النماذج ثلاثية الأبعاد (`3D modeling`) فهو من مهام برامج التصميم ثلاثي الأبعاد.'
          ]
        },
        {
          examKind: 'midterm',
          source: 'Midterm 2024 (Q12) · Mid 2023 (Q12)',
          q: 'Color depth can be defined by _________ which can be displayed on a display unit.',
          options: ['Bits per pixel', 'Bytes per pixel', 'Megabyte per pixel', 'None of these'],
          correct: 0,
          whyPoints: [
            'عمق اللون (`Color Depth`) يُقاس دائماً بعدد البتّات لكل بكسل (`Bits per pixel — bpp`).'
          ]
        },
        {
          examKind: 'final',
          source: 'Final 2024 (Q19) · Final 2023 (Q3 & Q73) · Mid 2024 (Q16)',
          q: 'Raster graphics are composed of _________.',
          options: ['Paths', 'Palette', 'Pixels', 'None of these'],
          correct: 2,
          whyPoints: [
            'الرسوميات النقطية (`Raster Graphics`) مكوّنة من بكسلات (`Pixels`)، أما الـ `Vector Graphics` فمكوّنة من مسارات ومعادلات هندسية.'
          ]
        },
        {
          examKind: 'midterm',
          source: 'Midterm 2023 (Q10)',
          q: 'Display card is used for the purpose of _________.',
          options: [
            'Sending graphics data to input unit',
            'Sending graphics data to output unit',
            'Receiving graphics data from output unit',
            'None of these'
          ],
          correct: 1,
          whyPoints: [
            'كارت الشاشة (`Display Card`) مهمته إرسال بيانات الرسوميات والصورة لوحدة الإخراج (الشاشة).'
          ]
        },
        {
          examKind: 'midterm',
          source: 'Midterm 2021 AI (Q5)',
          q: 'Which of the following is a component of graphics systems?',
          options: ['Input devices', 'Graphics Processing Unit', 'Frame buffer', 'All of the above'],
          correct: 3,
          whyPoints: [
            'كل العناصر التلاتة (أجهزة الإدخال + `GPU` + `Frame Buffer`) مكونات أساسية في معمارية نظام الرسوميات.'
          ]
        },
        {
          examKind: 'midterm',
          source: 'Midterm 2021 AI (Q8)',
          q: '_________ is the smallest addressable screen element.',
          options: ['dots', 'point', 'pixels', 'spot'],
          correct: 2,
          whyPoints: [
            'البكسل (`Pixel — Picture Element`) هو أصغر وحدة قابلة للعنونة على شاشة العرض.'
          ]
        },
        {
          examKind: 'final',
          source: 'Final 2026 (Q1.16)',
          q: 'The visible spectrum ranges approximately from ______.',
          options: ['100–200 nm', '350–780 nm', '200–400 nm', '450–900 nm'],
          correct: 1,
          origin: 'الفصل 1 · سلايد 44 — الطيف المرئي للعين البشرية',
          whyPoints: [
            'المدى المعتمد للطيف المرئي في المحاضرة هو **`350–780 nm`** من البنفسجي حتى الأحمر.'
          ]
        },
        {
          examKind: 'final',
          source: 'Final 2026 (Q2.5 · أكمل)',
          type: 'essay',
          q: 'In scan conversion, the main memory area that stores pixel color values before being sent to the screen is called the ______.',
          promptAr: 'أكمل: منطقة الذاكرة الرئيسية التي تخزن ألوان البكسلات قبل عرضها على الشاشة تُسمّى ...',
          modelAnswerEn: ['Frame buffer (or Refresh buffer)'],
          origin: 'الفصل 1 · سلايد 28–29 — مخزن الإطار Frame Buffer',
          whyPoints: [
            'مخزن الإطار (**`Frame buffer`**) هو المنطقة المسؤولة عن حفظ قيم وألوان كل بكسل قبل إرسالها لجهاز العرض.'
          ]
        },
        {
          examKind: 'midterm',
          source: 'Midterm Nov 2026 AI (Q1)',
          q: 'The applications of computer graphics are many and varied; we can, however, divide them into .................. major areas.',
          options: ['Three', 'Four', 'Five', 'Six'],
          correct: 1,
          origin: 'الفصل 1 · سلايد 4–5 — المجالات الأربعة لتطبيقات الرسوم بالحاسوب',
          whyPoints: [
            'تنقسم تطبيقات الرسوم بالحاسوب إلى **4 (`Four`)** مجالات رئيسية: عرض المعلومات، التصميم، المحاكاة والتحريك، وواجهات المستخدم.'
          ]
        },
        {
          examKind: 'midterm',
          source: 'Midterm Nov 2026 AI (Q2)',
          q: 'The field of .................... provides graphical tools that help researchers to interpret the vast quantity of data that they generate.',
          options: ['Medicine', 'Biology', 'Scientific Visualization', 'Design'],
          correct: 2,
          origin: 'الفصل 1 · سلايد 6 — التصور العلمي للبيانات (Scientific Visualization)',
          whyPoints: [
            'مجال **`Scientific Visualization`** يوفر أدوات رسومية تساعد الباحثين على تفسير وتحليل الكميات الضخمة من البيانات.'
          ]
        },
        {
          examKind: 'midterm',
          source: 'Midterm Nov 2026 AI (Q3)',
          q: 'Based on Computer Graphics, and starting with a set of specifications, engineers and architects seek a ...................... solution that satisfies the specifications.',
          options: ['Cost-effective', 'Noisy', 'New', 'Modern'],
          correct: 0,
          origin: 'الفصل 1 · سلايد 7 — التصميم الهندسي والمعماري (CAD)',
          whyPoints: [
            'في التصميم يبحث المهندسون والمعماريون عن حل فعّال من حيث التكلفة (**`Cost-effective`**) يفي بالمواصفات المطلوبة.'
          ]
        },
        {
          examKind: 'midterm',
          source: 'Midterm Nov 2026 AI (Q4)',
          q: 'If there is no light source, the objects would be ............, and there would be nothing visible in our image.',
          options: ['Bright', 'Dark', 'Gray', 'Red'],
          correct: 1,
          origin: 'الفصل 1 · سلايد 39 — تكوين الصورة ومصادر الضوء',
          whyPoints: [
            'بدون مصدر ضوء تصبح الأجسام مظلمة (**`Dark`**) ولا يظهر أي شيء في الصورة.'
          ]
        }
      ]
    },

    /* ========================================================================
       QUIZ 02 — CHAPTER 2: BASIC CONCEPTS, 7 FUNCTION GROUPS & COLOR MODELS (27 Q)
       ======================================================================== */
    '2': {
      id: '2',
      badgeCode: 'CS222 · CH2 QUIZ',
      shortTab: 'الفصل 2 · المفاهيم والألوان',
      shortTitle: 'كويز الفصل الثاني — الدوال والبدائيات والألوان',
      kicker: 'كويز الفصل الثاني (Chapter 2) — ميدتيرم + فاينل',
      title: 'مجموعات الدوال السبعة، المضلعات، النصوص، ونظم الألوان (RGB / CMYK / Alpha)',
      sourcesLabel: 'Midterms 2021–2025 + Finals 2023–2024',
      summaryUrl: 'summary.html?lecture=2',
      lessonUrl: 'lesson.html?lecture=2',
      questions: [
        {
          examKind: 'final',
          source: 'Final 2024 (Q67) · Final 2023 (Q50) · Mid 2025 AI (Q9) · Mid Nov 2026 AI (Q11)',
          q: 'The _________ functions enable us to communicate with the window system, to initialize our programs, and to deal with any errors that take place during the execution of our programs.',
          options: ['Attribute', 'Control', 'Viewing', 'Input'],
          correct: 1,
          whyPoints: [
            'دوال التحكم (`Control Functions`) هي المسؤولة عن التواصل مع نظام النوافذ والتهيئة ومعالجة الأخطاء.',
            'من أكثر الأسئلة تكراراً في الميدتيرم والفاينل معاً!'
          ]
        },
        {
          examKind: 'final',
          source: 'Final 2024 (Q46) · Final 2023 (Q33) · Mid 2025 Gen (Q1) · Mid Nov 2026 AI (Q8)',
          q: 'The _________ functions define the low-level objects or atomic entities that our system can display including points, line segments, polygons, pixels, text, and curves.',
          options: ['Transformation', 'Attribute', 'Viewing', 'Primitive'],
          correct: 3,
          whyPoints: [
            'دوال البدائيات (`Primitive Functions`) هي اللي بتحدد **إيه** الأشكال الأساسية اللي هتترسم.'
          ]
        },
        {
          examKind: 'final',
          source: 'Final 2024 (Q66) · Mid 2025 Gen (Q5) · Mid Nov 2026 AI (Q9)',
          q: '_________ functions allow us to perform operations ranging from choosing the color with which we display a line segment, to picking a fill pattern for a polygon, to selecting a typeface for text.',
          options: ['Attribute', 'Control', 'Viewing', 'Input'],
          correct: 0,
          whyPoints: [
            'دوال الخصائص (`Attribute Functions`) بتحدد **إزاي** الشكل يظهر (اللون، نمط التعبئة، نوع الخط).'
          ]
        },
        {
          examKind: 'final',
          source: 'Final 2024 (Q55)',
          q: 'For interactive applications, an API must provide a set of _________ to allow us to deal with the diverse forms of input that characterize modern graphics systems.',
          options: ['Viewing functions', 'Input functions', 'Primitives functions', 'Query functions'],
          correct: 1,
          whyPoints: [
            'دوال الإدخال (`Input functions`) هي اللي بتربط التطبيق بالماوس والكيبورد وأجهزة التفاعل.'
          ]
        },
        {
          examKind: 'final',
          source: 'Final 2023 (Q61) · Mid Nov 2026 AI (Q10)',
          q: 'One of the characteristics of a good API is that it provides the user with a set of _________ to carry out rotation, translation, and scaling.',
          options: ['Primitive functions', 'Attribute functions', 'Transformation functions', 'Viewing functions'],
          correct: 2,
          whyPoints: [
            'الدوران والإزاحة والتكبير والتصغير تتبع مجموعة دوال التحويلات (`Transformation functions`).'
          ]
        },
        {
          examKind: 'final',
          source: 'Final 2024 (Q56 & Q82) · Final 2023 (Q1)',
          q: 'The process of starting with a list of vertices and generating a set of triangles consistent with the polygon defined by the list is called _________.',
          options: ['Transformation', 'Convexity', 'Approximation', 'Triangulation'],
          correct: 3,
          whyPoints: [
            'تقسيم المضلع لمجموعة مثلثات اسمه التثليث (**`Triangulation`**) لأن كل مثلث مضمون يكون بسيط ومحدّب ومسطّح.'
          ]
        },
        {
          examKind: 'final',
          source: 'Final 2024 (Q87) · Final 2023 (Q52)',
          q: 'In Computer Graphics, we usually reserve the name _________ for an object that has a border described by a line loop AND also has a well-defined interior.',
          options: ['Polygon', 'Image/Raster', 'Polyline', 'Depth'],
          correct: 0,
          whyPoints: [
            'لو الشكل حلقة مغلقة وله داخل مُعرّف (`well-defined interior`) اسمه **`Polygon`**، أما لو مجرد خطوط متصلة مفتوحة فاسمه `Polyline`.'
          ]
        },
        {
          examKind: 'final',
          source: 'Final 2024 (Q58)',
          q: 'In Computer Graphics, there are two forms of text: stroke and raster, where _________ is constructed as are other geometric objects.',
          options: ['Stroke text', 'Font', 'Polyline', 'Depth'],
          correct: 0,
          whyPoints: [
            'النص المتجهي (**`Stroke text`**) يُبنى من خطوط ومنحنيات هندسية زي باقي الكائنات الهندسية، ولذلك بيتكبر بنعومة.'
          ]
        },
        {
          examKind: 'final',
          source: 'Final 2024 (Q43) · Final 2023 (Q29)',
          q: 'The intersection of the three primary RGB colors produces _________.',
          options: ['White color', 'Black color', 'Magenta color', 'Blue color'],
          correct: 0,
          whyPoints: [
            'في نظام `RGB` الجمعي (الشاشات): دمج الأحمر + الأخضر + الأزرق يعطي **اللون الأبيض (`White color`)**.'
          ]
        },
        {
          examKind: 'final',
          source: 'Final 2023 (Q2)',
          q: 'The three primary colors define which of these color models?',
          options: ['CMY and HSV', 'RGB and HSV', 'RGB and CMY', 'HSV and HLS'],
          correct: 2,
          whyPoints: [
            'نظاما **`RGB` و `CMY`** كلاهما مبني على ثلاث قنوات ألوان أساسية (جمعية وطرحية).'
          ]
        },
        {
          examKind: 'final',
          source: 'Final 2023 (Q30)',
          q: 'CMYK color model is used for _________.',
          options: ['Computer display', 'Printing', 'Painting only', 'None of these'],
          correct: 1,
          whyPoints: [
            'نظام `CMY / CMYK` الطرحي مخصص للطباعة (`Printing`) والأحبار على الورق.'
          ]
        },
        {
          examKind: 'final',
          source: 'Final 2024 (Q71)',
          q: 'Black color in grayscale/image representation is usually represented by the intensity value _________.',
          options: ['0', '1', '255', '256'],
          correct: 0,
          whyPoints: [
            'القيمة **`0`** تعني غياب الضوء (أسود `Black`)، والقيمة `255` (في 8-bit) تعني أقصى سطوع (أبيض `White`).'
          ]
        },
        {
          examKind: 'midterm',
          source: 'Midterm 2025 General (Q2)',
          q: 'A color solid is a:',
          options: [
            '2D object',
            'Mathematical expression',
            'Polygon',
            '3D representation of a color model'
          ],
          correct: 3,
          whyPoints: [
            'المجسم اللوني (`Color Solid` — مثل مكعب `RGB`) هو تمثيل ثلاثي الأبعاد لنموذج الألوان.'
          ]
        },
        {
          examKind: 'midterm',
          source: 'Midterm 2025 General (Q3)',
          q: 'Polygons are important in computer graphics because:',
          options: [
            'They are colorful',
            'They can approximate surfaces and are rendered rapidly',
            'They are easy to draw manually',
            'They only use straight lines'
          ],
          correct: 1,
          whyPoints: [
            'المضلعات تقدر تقرّب أي سطح منحني وكارت الشاشة بيرسمها بسرعة عالية جداً.'
          ]
        },
        {
          examKind: 'midterm',
          source: 'Midterm 2025 General (Q4)',
          q: 'How many bits does each RGB component have in a 24-bit system?',
          options: ['2', '4', '8', '16'],
          correct: 2,
          whyPoints: [
            'النظام `24-bit` بيتقسّم بالتساوي على القنوات التلاتة: `24 / 3 = 8 bits` لكل لون (`8R + 8G + 8B`).'
          ]
        },
        {
          examKind: 'midterm',
          source: 'Midterm 2025 General (Q6)',
          q: 'What does A = 0.0 represent in transparency (RGBA)?',
          options: ['Fully transparent', 'Partially transparent', 'Fully opaque', 'Blurry'],
          correct: 0,
          whyPoints: [
            'في قناة `Alpha`: قيمة `A = 0.0` معناها شفاف تماماً (`Fully transparent`)، وقيمة `A = 1.0` معناها معتم تماماً (`Fully opaque`).'
          ]
        },
        {
          examKind: 'final',
          source: 'Final 2024 (Q18) · Final 2023 (Q8) · Mid 2025 AI (Q11)',
          q: 'RGB color model is used for _________.',
          options: ['Painting', 'Sketching', 'Printing', 'Computer display'],
          correct: 3,
          whyPoints: [
            'نظام `RGB` الجمعي مخصص لشاشات العرض (`Computer display`) ومصادر الضوء — سؤال ثابت في الميدتيرم والفاينل!'
          ]
        },
        {
          examKind: 'final',
          source: 'Final 2023 (Q9) · Mid 2025 AI (Q12) · Mid 2025 Gen (Q10)',
          q: 'The intersection of primary colors in the CMYK color model will generate the _________.',
          options: ['Green color', 'White color', 'Black color', 'Dark red'],
          correct: 2,
          whyPoints: [
            'في النظام الطرحي (`CMY / CMYK`) الأحبار بتمتص الضوء، فتقاطع الألوان الأساسية الثلاثة يولّد اللون **الأسود (`Black`)**.'
          ]
        },
        {
          examKind: 'midterm',
          source: 'Midterm 2025 AI (Q16) · Mid 2024 (Q20)',
          q: 'In _________ color systems, the primaries are usually complementary colors: cyan, magenta, and yellow.',
          options: ['Full', 'Additive', 'Subtractive', 'Solid'],
          correct: 2,
          whyPoints: [
            'النظام الطرحي (`Subtractive`) ألوانه الأساسية هي التكميلية: `Cyan, Magenta, Yellow`.'
          ]
        },
        {
          examKind: 'midterm',
          source: 'Midterm 2025 General (Q18 · صح/غلط)',
          q: 'True or False: Raster characters are stored as bit blocks.',
          options: ['True', 'False'],
          correct: 0,
          whyPoints: [
            'صحيح (`True`): النص النقطي (`Raster Text`) يُخزّن ككتل بكسلات (`Bit blocks`) وتُنسخ بسرعة عبر `BitBLT`.'
          ]
        },
        {
          examKind: 'midterm',
          source: 'Midterm 2025 General (Q19 · صح/غلط)',
          q: 'True or False: RGB is a subtractive color system.',
          options: ['True', 'False'],
          correct: 1,
          whyPoints: [
            'خطأ (`False`): نظام `RGB` هو نظام **جمعي (`Additive`)**، أما الـ `CMY / CMYK` فهو النظام الطرحي.'
          ]
        },
        {
          examKind: 'midterm',
          source: 'Midterm 2025 General (Q20 · صح/غلط)',
          q: 'True or False: Control functions are responsible for program startup and error handling.',
          options: ['True', 'False'],
          correct: 0,
          whyPoints: [
            'صحيح (`True`): دوال `Control` هي المسؤولة عن تهيئة البرنامج وبدء التشغيل والتعامل مع الأخطاء.'
          ]
        },
        {
          examKind: 'final',
          source: 'Final 2024 (Q72) · Mid 2024 (Q13)',
          q: 'If an object allows almost all light to pass through it, then it is _________.',
          options: ['transparent', 'opaque', 'translucent', 'clear'],
          correct: 0,
          whyPoints: [
            'الجسم اللي بيسمح لمعظم الضوء بالمرور خلاله بوضوح يُسمّى شفاف (`Transparent`).'
          ]
        },
        {
          examKind: 'midterm',
          source: 'Midterm 2021 AI (Q1)',
          q: 'In Computer Graphics, primitives could be separated into two classes: geometric primitives and _________ primitives.',
          options: ['Polygon', 'Image/Raster', 'Polyline', 'Depth'],
          correct: 1,
          whyPoints: [
            'البدائيات نوعين أساسيين: هندسية (`Geometric`) وصورية/نقطية (`Image / Raster`).'
          ]
        },
        {
          examKind: 'midterm',
          source: 'Midterm 2021 AI (Q2)',
          q: 'In Computer Graphics, if successive vertices (and line segments) are connected, this form is called _________.',
          options: ['Polygon', 'Image/Raster', 'Polyline', 'Depth'],
          correct: 2,
          whyPoints: [
            'سلسلة قطع مستقيمة متصلة برؤوس متتالية اسمها `Polyline`.'
          ]
        },
        {
          examKind: 'final',
          source: 'Final 2023 (Q70 · صح/غلط) · Mid 2021 AI (Q14)',
          q: 'True or False: Properties that describe how an object should be rendered are called attributes.',
          options: ['True', 'False'],
          correct: 0,
          whyPoints: [
            'صحيح (`True`): الخصائص اللي بتوصف إزاي الشكل يترسم اسمها **`Attributes`** (بينما لو قالك `Primitives` تبقى `False`).'
          ]
        },
        {
          examKind: 'midterm',
          source: 'Midterm 2021 AI (Q15 · صح/غلط)',
          q: 'True or False: Saturation, also called "Chroma," is a measure of the purity of a color or how sharp or dull the color appears.',
          options: ['True', 'False'],
          correct: 0,
          whyPoints: [
            'صحيح (`True`): التشبّع اللوني (`Saturation / Chroma`) يقيس نقاء اللون وحدّته.'
          ]
        },
        {
          examKind: 'final',
          source: 'Final 2026 (Q1.1)',
          q: 'Sphere approximation with quadrilateral means representing a sphere surface using many small ______ patches.',
          options: ['Quads', 'Triangles', 'Circles', 'Lines'],
          correct: 0,
          origin: 'الفصل 2 · سلايد 16 و 19 — تقريب الأسطح المنحنية بالمضلعات',
          whyPoints: [
            'كلمة `Quadrilateral` معناها شكل رباعي الأضلاع واختصارها في الجرافيكس هو **`Quads`**.'
          ]
        },
        {
          examKind: 'final',
          source: 'Final 2026 (Q1.10)',
          q: 'The color model is used for printing purposes is ______.',
          options: ['HSV', 'RGB', 'CMYK', 'HSL'],
          correct: 2,
          origin: 'الفصل 2 · سلايد 36–38 — الألوان الطرحية والطباعة',
          whyPoints: [
            'الطباعة تستخدم نظام الألوان الطرحي (**`CMYK`**)، بينما الشاشات تستخدم `RGB`.'
          ]
        },
        {
          examKind: 'final',
          source: 'Final 2026 (Q1.12)',
          q: '______ functions allow us to specify various views.',
          options: ['Transformation', 'Primitive', 'Attribute', 'Viewing'],
          correct: 3,
          origin: 'الفصل 2 · سلايد 9 — دوال الرؤية Viewing Functions',
          whyPoints: [
            'دوال الرؤية (**`Viewing`**) هي المسؤولة عن ضبط الكاميرا وزوايا المشاهدة المختلفة.'
          ]
        },
        {
          examKind: 'midterm',
          source: 'Midterm Nov 2026 AI (Q7)',
          q: 'The graphic functions divided into .................... major groups.',
          options: ['Four', 'Five', 'Six', 'Seven'],
          correct: 3,
          origin: 'الفصل 2 · سلايد 4–5 — مجموعات الدوال الرسومية السبع',
          whyPoints: [
            'تنقسم الدوال الرسومية في الـ `API` إلى **7 (`Seven`)** مجموعات رئيسية: `Primitive, Attribute, Viewing, Transformation, Input, Control, Query`.'
          ]
        },
        {
          examKind: 'midterm',
          source: 'Midterm Nov 2026 AI (Q12)',
          q: 'A ...................... can displayed as a single pixel or a small group of pixels.',
          options: ['Point', 'Circle', 'Straight Line', 'Polygon'],
          correct: 0,
          origin: 'الفصل 2 · سلايد 15 — النقطة (Point Primitive)',
          whyPoints: [
            'النقطة (**`Point`**) تُعرض كبكسل واحد أو مجموعة صغيرة من البكسلات.'
          ]
        }
      ]
    },

    /* ========================================================================
       QUIZ 03 — CHAPTER 3 PART 1: OUTPUT PRIMITIVES & BRESENHAM LINE (20 Q)
       ======================================================================== */
    '3': {
      id: '3',
      badgeCode: 'CS222 · CH3 #1 QUIZ',
      shortTab: 'الفصل 3 · الخط',
      shortTitle: 'كويز الفصل الثالث (1) — خوارزمية رسم الخط',
      kicker: 'كويز الفصل الثالث · الجزء 1 (Bresenham Line) — ميدتيرم + فاينل',
      title: 'أوليات الإخراج، معادلة الخط، وخوارزمية Bresenham لرسم الخط المستقيم',
      sourcesLabel: 'Midterms 2021–2025 + Finals 2023–2024',
      summaryUrl: 'summary.html?lecture=3',
      lessonUrl: 'lesson.html?lecture=3',
      masteryUrl: 'line-mastery.html',
      masteryLabel: 'افتح دليل مسائل Bresenham Line',
      questions: [
        {
          examKind: 'final',
          source: 'Final 2023 (Q11) · Mid 2025 AI (Q1)',
          q: 'The basic geometric structures that describe a scene on display are called: _________.',
          options: ['Attributes', 'Output primitive', 'Lines', 'Curves'],
          correct: 1,
          whyPoints: [
            'ده تعريف أوليات الإخراج (`Output Primitives`) بالنص وجاء في الميدتيرم والفاينل معاً!'
          ]
        },
        {
          examKind: 'final',
          source: 'Final 2024 (Q41) · Final 2023 (Q20) — مسألة فاينل!',
          q: 'What will be the value of initial decision parameter (p0 = 2Δy - Δx) if we intend to draw a line between A(3, 6) and B(4, 9) using Bresenham’s algorithm?',
          options: ['6', '5', '3', 'None of these'],
          correct: 1,
          whyPoints: [
            'نحسب `Δx = 4 - 3 = 1` و `Δy = 9 - 6 = 3`.',
            'بالتعويض المباشر في قانون `p0 = 2·Δy - Δx`: يطلع `2(3) - 1 = 6 - 1 = 5` (الإجابة المعتمدة في فاينل 2024).'
          ]
        },
        {
          examKind: 'final',
          source: 'Final 2024 (Q49)',
          q: 'When drawing a line, a computed line position of (10.51, 20.48) would be converted to pixel position _________.',
          options: ['(10.51, 20.48)', '(10, 20)', '(11, 20)', '(11, 21)'],
          correct: 2,
          whyPoints: [
            'بنقرّب لأقرب عدد صحيح (`round`): `10.51` تقرّب إلى `11`، و `20.48` تقرّب إلى `20` ← **`(11, 20)`**.'
          ]
        },
        {
          examKind: 'final',
          source: 'Final 2023 (Q55)',
          q: 'A computed line position of (10.48, 20.51), for example, would be converted to pixel position _________.',
          options: ['(11, 21)', '(10.5, 20.5)', '(10, 20)', '(10, 21)'],
          correct: 3,
          whyPoints: [
            '`10.48` تقرّب إلى `10`، و `20.51` تقرّب إلى `21` ← **`(10, 21)`**.'
          ]
        },
        {
          examKind: 'final',
          source: 'Final 2024 (Q57) · Final 2023 (Q54)',
          q: 'Line drawing is accomplished by calculating _________ positions along the line path between two specified endpoint positions.',
          options: ['Complete', 'Intermediate', 'Subset', 'Filling'],
          correct: 1,
          whyPoints: [
            'رسم الخط يتم بحساب المواضع البينية (`Intermediate positions`) بين نقطتي البداية والنهاية.'
          ]
        },
        {
          examKind: 'final',
          source: 'Final 2023 (Q58)',
          q: 'Digital devices display a _________ by plotting discrete points between the two endpoints.',
          options: ['Line segment', 'Polygons', 'Circumference', 'Y-Intercept'],
          correct: 0,
          whyPoints: [
            'الأجهزة الرقمية تعرض القطعة المستقيمة (`Line segment`) برسم نقط منفصلة (بكسلات) بين نقطتي النهاية.'
          ]
        },
        {
          examKind: 'midterm',
          source: 'Midterm 2025 AI (Q2) · Mid 2022 (Q4) · Mid 2021 (Q7)',
          q: 'What is the formula for calculating the slope "m" of a line?',
          options: ['m = dy / dx', 'm = dx / dy', 'y = mx + c', 'None of the above'],
          correct: 0,
          whyPoints: [
            'الميل دايماً التغير الرأسي على التغير الأفقي: `m = Δy / Δx` (انتبه من غلطة سلايد 22 المطبوع فيها العكس!).'
          ]
        },
        {
          examKind: 'midterm',
          source: 'Midterm 2025 AI (Q5) · Mid 2024 (Q3) · Mid 2023 (Q1)',
          q: 'In the equation of a line, y = mx + b, "b" is _________.',
          options: [
            'the height at which the line crosses the x-axis',
            'constant only',
            'the height at which the line crosses the y-axis',
            'slope of a line'
          ],
          correct: 2,
          whyPoints: [
            'المعامل `b` هو الجزء المقطوع من محور الصادات (`y-intercept`).'
          ]
        },
        {
          examKind: 'midterm',
          source: 'Midterm 2025 General (Q7)',
          q: 'The y-intercept "b" can be calculated using which formula?',
          options: ['y2 - y1', 'y1 - m * x1', 'x2 - x1', 'm * x2 - y2'],
          correct: 1,
          whyPoints: [
            'من المعادلة `y1 = m·x1 + b` ← ننقل `m·x1` للناحية التانية تطلع `b = y1 - m · x1`.'
          ]
        },
        {
          examKind: 'final',
          source: 'Final 2024 (Q35) · Mid 2025 AI (Q18) · Mid 2024 (Q9)',
          q: 'Slope of the line joining the points (1, 2) and (3, 4) is _________.',
          options: ['1', '2', '3', '4'],
          correct: 0,
          whyPoints: [
            '`m = (4 - 2) / (3 - 1) = 2 / 2 = 1`.'
          ]
        },
        {
          examKind: 'final',
          source: 'Final 2023 (Q65) · Mid 2025 AI (Q14) · Mid 2024 (Q7)',
          q: 'Equation of initial decision parameter for Bresenham’s line drawing algorithm (|m| < 1) is:',
          options: ['p0 = Δy - Δx', 'p0 = 2Δy - Δx', 'p0 = 2Δy - 2Δx', 'p0 = Δy - 2Δx'],
          correct: 1,
          whyPoints: [
            'القانون الأساسي للميل الخفيف (`|m| ≤ 1`): `p0 = 2·Δy - Δx`.'
          ]
        },
        {
          examKind: 'midterm',
          source: 'Midterm 2025 AI (Q20)',
          q: 'What is the primary input for Bresenham’s Line Algorithm?',
          options: [
            'Radius and center point',
            'Two endpoints of the line',
            'Major and minor axes',
            'Angle and distance'
          ],
          correct: 1,
          whyPoints: [
            'الخط المستقيم يتحدد بنقطتي بدايته ونهايته `(x1, y1)` و `(x2, y2)`.'
          ]
        },
        {
          examKind: 'midterm',
          source: 'Midterm 2025 AI (Q8) · Mid 2022 (Q9) — مسألة امتحان!',
          q: 'If a line is to be drawn from (2, 3) to (5, 8) using Bresenham’s line drawing algorithm, the THIRD point to be plotted is _______.',
          options: ['(3, 5)', '(3, 6)', '(4, 7)', '(4, 8)'],
          correct: 0,
          whyPoints: [
            '`Δx = 3`, `Δy = 5` ← لأن `Δy > Δx` يبقى الميل أكبر من 1 فنبدّل دور `x` و `y`!',
            '`p0 = 2(3) - 5 = 1`, `2Δx = 6`, `2Δx - 2Δy = -4`.',
            'النقطة 1: `(2, 3)` ← النقطة 2 (`k=0, p=1≥0`): `(3, 4)` و `p1 = -3` ← النقطة 3 (`k=1, p=-3<0`): **`(3, 5)`**!'
          ]
        },
        {
          examKind: 'midterm',
          source: 'Midterm 2025 General (Q8)',
          q: 'For the line from (20, 10) to (30, 18), how many pixels (iteration steps) are plotted using Bresenham’s algorithm?',
          options: ['7', '8', '9', '10'],
          correct: 3,
          whyPoints: [
            '`Δx = 30 - 20 = 10` و `Δy = 18 - 10 = 8` ← عدد خطوات الجدول (`k = 0` إلى `9`) يساوي `Δx = 10` خطوات.'
          ]
        },
        {
          examKind: 'midterm',
          source: 'Midterm 2025 General (Q13 · صح/غلط)',
          q: 'True or False: Bresenham’s algorithm uses floating-point arithmetic.',
          options: ['True', 'False'],
          correct: 1,
          whyPoints: [
            'خطأ (`False`): ميزة `Bresenham` الأساسية إنها بتستخدم **أعداد صحيحة فقط (`Integer arithmetic`)**.'
          ]
        },
        {
          examKind: 'midterm',
          source: 'Midterm 2025 General (Q15 · صح/غلط)',
          q: 'True or False: Jaggies are more visible at high resolution.',
          options: ['True', 'False'],
          correct: 1,
          whyPoints: [
            'خطأ (`False`): كل ما زادت الدقة (`High resolution`) صغر حجم البكسل وبقت الـ `Jaggies` **أقل (`less`)** وضوحاً!'
          ]
        },
        {
          examKind: 'midterm',
          source: 'Midterm 2025 General (Q16 · صح/غلط)',
          q: 'True or False: Bresenham’s algorithm selects between two nearest pixels at each step.',
          options: ['True', 'False'],
          correct: 0,
          whyPoints: [
            'صحيح (`True`): في كل خطوة بتقارن بين بكسلين مرشحين (`y_k` و `y_k + 1`) وتختار الأقرب للخط الحقيقي.'
          ]
        },
        {
          examKind: 'final',
          source: 'Final 2024 (Q48) · Final 2023 (Q34) · Mid 2024 (Q11)',
          q: 'In Computer Graphics, _________ is produced when a line is generated as a series of pixel positions.',
          options: ['Polygon', 'Stair-step effect', 'Polyline', 'Depth'],
          correct: 1,
          whyPoints: [
            'تأثير السلالم (`Stair-step effect / Jaggies`) بينتج لما بنرسم خط مايل على شبكة بكسلات منفصلة.'
          ]
        },
        {
          examKind: 'midterm',
          source: 'Midterm 2021 AI (Q6)',
          q: 'Which of the following is true with respect to Bresenham’s algorithm?',
          options: [
            'It produces smooth polygons',
            'The results of this algorithm are 100 percent accurate',
            'Due to integer operations, its complexity gets reduced',
            'All of the above'
          ],
          correct: 2,
          whyPoints: [
            'بسبب الاعتماد على عمليات الأعداد الصحيحة فقط، تعقيد الخوارزمية وزمن تنفيذها بيقل بشكل كبير.'
          ]
        },
        {
          examKind: 'final',
          source: 'Final 2023 (Q6) · Mid 2023 (Q2)',
          q: 'What are the fundamental attributes (characteristics) of a straight line segment?',
          options: ['Width', 'Color', 'Type', 'All of the mentioned above'],
          correct: 3,
          whyPoints: [
            'الخصائص الأساسية التلاتة لأي قطعة مستقيمة هي: النوع (`Type`)، السمك (`Width`)، واللون (`Color`).'
          ]
        },
        {
          examKind: 'final',
          source: 'Final 2026 (Q1.5)',
          q: 'If the decision parameter in Bresenham\'s line algorithm p_k >= 0, the next parameter p_{k+1} is ______.',
          options: ['p_k + 2 Δy - 2 Δx', 'p_k + 2 Δx', 'p_k + 2 Δy', 'p_k + 2 Δy + 2 Δx'],
          correct: 0,
          origin: 'الفصل 3 (الخط المستقيم) · سلايد 24 — تحديث معامل القرار في Bresenham',
          whyPoints: [
            'عندما `p_k >= 0` نختار البكسل العلوي `(x_k + 1, y_k + 1)` ويكون التحديث **`p_k + 2 Δy - 2 Δx`**.'
          ]
        },
        {
          examKind: 'final',
          source: 'Final 2026 (Q1.8)',
          q: 'Bresenham\'s line algorithm uses only ______.',
          options: ['Floating-point multiplication', 'Trigonometric functions', 'Integer addition', 'Division operations'],
          correct: 2,
          origin: 'الفصل 3 (الخط المستقيم) · سلايد 14 و 22 — ميزة Bresenham',
          whyPoints: [
            'خوارزمية `Bresenham` سريعة لأنها تعتمد فقط على عمليات الأعداد الصحيحة (**`Integer addition`**) بدون كسور أو قسمة.'
          ]
        },
        {
          examKind: 'final',
          source: 'Final 2026 (Q3.2 · مسألة مقالية)',
          type: 'essay',
          q: 'Use Bresenham\'s line algorithm to rasterize the line from P_1(2, 3) to P_2(10, 6). Calculate Δx, Δy, p_0, and generate all pixel positions.',
          promptAr: 'احسب Δx و Δy و p0 ثم استخرج جميع بكسلات الخط من (2, 3) إلى (10, 6) بخوارزمية Bresenham.',
          modelAnswerEn: [
            'Δx = 8, Δy = 3 (m = 3/8 < 1), p_0 = 2Δy - Δx = 6 - 8 = -2.',
            'Constants: +2Δy = +6 (if p_k < 0), 2Δy - 2Δx = -10 (if p_k >= 0).',
            'Pixels: (2,3), (3,3), (4,4), (5,4), (6,5), (7,5), (8,5), (9,6), (10,6).'
          ],
          modelAnswerTable: {
            headers: ['k', 'p_k', 'Next (x, y)', 'p_{k+1}'],
            rows: [
              ['0', '-2', '(3, 3)', '+4'],
              ['1', '+4', '(4, 4)', '-6'],
              ['2', '-6', '(5, 4)', '0'],
              ['3', '0', '(6, 5)', '-10'],
              ['4', '-10', '(7, 5)', '-4'],
              ['5', '-4', '(8, 5)', '+2'],
              ['6', '+2', '(9, 6)', '-8'],
              ['7', '-8', '(10, 6)', 'Done']
            ]
          },
          origin: 'الفصل 3 (الخط المستقيم) · سلايدات 24–29 — تتبع Bresenham الكامل',
          whyPoints: [
            'الميل `3/8` بين `0` و `1` فنزيد `x` بمقدار `1` في كل خطوة؛ انتبه عند `k = 3` لأن `p_3 = 0 >= 0` فنزود `y` إلى `(6, 5)`!'
          ]
        },
        {
          examKind: 'midterm',
          source: 'Midterm Nov 2026 AI (Q2 · مسألة مقالية 4 درجات)',
          type: 'essay',
          q: 'Digitize the line with endpoints (20, 10) and (30, 18) and draw the digited points. (4 Marks)',
          promptAr: 'احسب جميع البكسلات المرقمنة للخط من (20, 10) إلى (30, 18) بخوارزمية بريزنهام للخط وارسمها.',
          modelAnswerEn: [
            'Δx = 30 - 20 = 10, Δy = 18 - 10 = 8 (m = 0.8 < 1). Constants: 2Δy = 16, 2Δy - 2Δx = -4.',
            'Initial: (20, 10), p_0 = 2Δy - Δx = 16 - 10 = 6.',
            'Plotted pixels (k = 0..9): (20,10), (21,11), (22,12), (23,12), (24,13), (25,14), (26,15), (27,16), (28,16), (29,17), (30,18).'
          ],
          modelAnswerTable: {
            headers: ['k', 'p_k', '(x_{k+1}, y_{k+1})', 'p_{k+1}'],
            rows: [
              ['Init', '—', '(20, 10)', 'p_0 = 6'],
              ['0', '6', '(21, 11)', '2'],
              ['1', '2', '(22, 12)', '-2'],
              ['2', '-2', '(23, 12)', '14'],
              ['3', '14', '(24, 13)', '10'],
              ['4', '10', '(25, 14)', '6'],
              ['5', '6', '(26, 15)', '2'],
              ['6', '2', '(27, 16)', '-2'],
              ['7', '-2', '(28, 16)', '14'],
              ['8', '14', '(29, 17)', '10'],
              ['9', '10', '(30, 18)', 'Done']
            ]
          },
          origin: 'الفصل 3 (الخط المستقيم) · سلايد 24–29 — مثال Bresenham الرسمي',
          whyPoints: [
            'عند `p_k >= 0` نزيد `y` ونطرح `4`؛ وعند `p_k < 0` تظل `y` ثابتة ونجمع `16`!'
          ]
        }
      ]
    },

    /* ========================================================================
       QUIZ 04 — CHAPTER 3 PART 2: MIDPOINT / BRESENHAM CIRCLE ALGORITHM (23 Q)
       ======================================================================== */
    '4': {
      id: '4',
      badgeCode: 'CS222 · CH3 #2 QUIZ',
      shortTab: 'الفصل 3 · الدائرة',
      shortTitle: 'كويز الفصل الثالث (2) — خوارزمية رسم الدائرة',
      kicker: 'كويز الفصل الثالث · الجزء 2 (Midpoint Circle) — ميدتيرم + فاينل',
      title: 'معادلة الدائرة، التماثل الثماني، وتتبع مسألة r = 10 من الامتحانات السابقة',
      sourcesLabel: 'Midterms 2021–2025 + Finals 2023–2024',
      summaryUrl: 'summary.html?lecture=4',
      lessonUrl: 'lesson.html?lecture=4',
      masteryUrl: 'circle-mastery.html',
      masteryLabel: 'افتح دليل مسائل Midpoint Circle',
      questions: [
        {
          examKind: 'final',
          source: 'Final 2024 (Q1 & Q2 · 8-Point Symmetry)',
          q: 'In 8-point circle symmetry around the origin, given the point (3, -1) in the lower-right octant, what are its two symmetric points in the FIRST quadrant (Q1)?',
          options: ['(3, 1) and (1, 3)', '(-3, 1) and (-1, 3)', '(3, -1) and (1, -3)', '(-3, -1) and (-1, -3)'],
          correct: 0,
          whyPoints: [
            'في الربع الأول (`Q1`) كل من `x` و `y` موجبين: نعكس الإشارة السالبة فنحصل على **`(3, 1)`** ونبدّل الإحداثيين فنحصل على **`(1, 3)`**!'
          ]
        },
        {
          examKind: 'final',
          source: 'Final 2024 (Q5 & Q6 · 8-Point Symmetry)',
          q: 'In 8-point circle symmetry around the origin, given the point (3, -1), what are its two symmetric points in the THIRD quadrant (Q3)?',
          options: ['(3, 1) and (1, 3)', '(-3, 1) and (-1, 3)', '(-3, -1) and (-1, -3)', '(1, -3) and (3, -1)'],
          correct: 2,
          whyPoints: [
            'في الربع الثالث (`Q3`) كلا الإحداثيين سالبين: **`(-3, -1)`** و **`(-1, -3)`**.'
          ]
        },
        {
          examKind: 'final',
          source: 'Final 2023 (Q32)',
          q: '(2, 4) is a point on a circle that has its center at the origin. Which of the following points are also on the circle?',
          options: ['(2, -4)', '(-2, 4)', '(-4, -2)', 'All of the above'],
          correct: 3,
          whyPoints: [
            'طبقاً للتماثل الثماني (`±2, ±4` و `±4, ±2`)، النقط التلاتة كلها تقع على نفس الدائرة (`All of the above`).'
          ]
        },
        {
          examKind: 'final',
          source: 'Final 2023 (Q60)',
          q: 'The shape of _________ is similar in each quadrant.',
          options: ['Line segment', 'Circle', 'Triangle', 'Polyline'],
          correct: 1,
          whyPoints: [
            'الدائرة (`Circle`) لها نفس الشكل المتماثل تماماً في كل ربع من الأرباع الأربعة.'
          ]
        },
        {
          examKind: 'final',
          source: 'Final 2023 (Q71 · صح/غلط)',
          q: 'True or False: The circle follows the 8-symmetry property whereas the ellipse follows the 4-symmetry property.',
          options: ['True', 'False'],
          correct: 0,
          whyPoints: [
            'صحيح (`True`): الدائرة `8-Way Symmetry` والقطع الناقص `4-Way Symmetry`!'
          ]
        },
        {
          examKind: 'midterm',
          source: 'Midterm 2025 AI (Q7) · Mid 2022 (Q2) · Mid 2021 (Q12)',
          q: 'In circle drawing algorithm we use _________.',
          options: ['4-Symmetry', '2-Symmetry', '8-Symmetry', 'No Symmetry'],
          correct: 2,
          whyPoints: [
            'الدائرة فيها تماثل ثماني (`8-Symmetry`)، عكس القطع الناقص اللي فيه `4-Symmetry` بس!'
          ]
        },
        {
          examKind: 'midterm',
          source: 'Midterm 2025 AI (Q13) · Mid 2023 (Q7)',
          q: 'Which is the correct circle equation?',
          options: [
            '(x - xc) + (y - yc) = r²',
            '(x - xc)² + (y - yc)² = r²',
            '(x - xc)² + (y - yc)² = r',
            'None of these'
          ],
          correct: 1,
          whyPoints: [
            'المعادلة الديكارتية للدائرة (من فيثاغورس): `(x - xc)² + (y - yc)² = r²` — التربيع على كل الحدود التلاتة!'
          ]
        },
        {
          examKind: 'midterm',
          source: 'Midterm 2025 AI (Q19)',
          q: 'What is the main benefit of octant symmetry in the Midpoint Circle Algorithm?',
          options: [
            'Reduces computation by a factor of eight',
            'Simplifies the algorithm only',
            'Ensures higher accuracy',
            'Enhances visual quality'
          ],
          correct: 0,
          whyPoints: [
            'التماثل الثماني بيخلّينا نحسب ثُمن واحد بس ونعكسه، فبنوفر الحسابات بمقدار 8 أضعاف!'
          ]
        },
        {
          examKind: 'midterm',
          source: 'Midterm 2025 General (Q11 · صح/غلط)',
          q: 'True or False: In a circle, the point (x, y) maps to 7 other points using symmetry.',
          options: ['True', 'False'],
          correct: 0,
          whyPoints: [
            'صحيح (`True`): النقطة الأصلية + `7` نقط متماثلة تانية = `8` نقط إجمالاً!'
          ]
        },
        {
          examKind: 'midterm',
          source: 'Midterm 2025 General (Q14 · صح/غلط)',
          q: 'True or False: Only the first quadrant needs to be computed in Bresenham’s circle algorithm.',
          options: ['True', 'False'],
          correct: 1,
          whyPoints: [
            'خطأ (`False`): في الدائرة بنحتاج نحسب **الثُمن الأول فقط (`First Octant`)** مش الربع الأول (`Quadrant`)!'
          ]
        },
        {
          examKind: 'final',
          source: 'Final 2024 (Q22) · Final 2023 (Q16) · Mid 2023 (Q3)',
          q: 'During a circle creation using Bresenham’s algorithm, it is usually simple to generate a circle by:',
          options: [
            'One octant first and others by successive translation',
            'One octant first and others by successive reflection',
            'Both A and B',
            'None of the above'
          ],
          correct: 1,
          whyPoints: [
            'بنولّد الثُمن الأول وبعدين بنجيب الـ 7 أثمان التانية عن طريق الانعكاس المتتالي (`Successive reflection`).'
          ]
        },
        {
          examKind: 'final',
          source: 'Final 2024 (Q80) · Mid 2023 (Q13)',
          q: 'Initial decision parameter p0 in the Midpoint Circle drawing algorithm (integer radius R) is:',
          options: ['p0 = 1 - R', 'p0 = 1 - R²', 'p0 = 1 + R', 'p0 = 1 + R²'],
          correct: 0,
          whyPoints: [
            'القانون الدقيق هو `5/4 - R`، ولما `R` يكون عدد صحيح يُقرّب إلى **`p0 = 1 - R`**.'
          ]
        },
        {
          examKind: 'midterm',
          source: 'Midterm 2021 AI (Q11)',
          q: 'In Bresenham’s circle generation algorithm, if (x, y) is the current pixel position, then the y-value of the next pixel position is:',
          options: ['Y or Y + 1', 'Y alone', 'Y + 1 or Y - 1', 'Y or Y - 1'],
          correct: 3,
          whyPoints: [
            'إحنا نازلين من القمة `(0, r)` لخط الـ 45°، فإما `y` تثبت (`p < 0`) أو تنقص 1 (`p ≥ 0`): يعني `Y or Y - 1`.'
          ]
        },
        {
          examKind: 'final',
          source: 'Final 2024 (Q45) · Mid 2021 AI (Q13)',
          q: 'In Bresenham’s circle generation algorithm, if (x, y) is the current pixel position, then the x-value of the next pixel position is:',
          options: ['X', 'X - 1', 'X + 1', 'X + 2'],
          correct: 2,
          whyPoints: [
            'في الثمن الأول بنمشي دايماً خطوة واحدة لليمين في كل صف: **`X + 1`**.'
          ]
        },
        {
          examKind: 'midterm',
          source: 'Midterm 2022 Model 2B (Q11 · تتبع r = 10)',
          q: 'Midpoint Circle with r = 10 starting at (0, 10): For k = 0, the value of the decision parameter p0 is:',
          options: ['-9', '-6', '9', '6'],
          correct: 0,
          whyPoints: [
            '`p0 = 1 - r = 1 - 10 = -9`.'
          ]
        },
        {
          examKind: 'midterm',
          source: 'Midterm 2022 Model 2B (Q12 · تتبع r = 10)',
          q: 'Midpoint Circle with r = 10 starting at (0, 10): For k = 1, what is the generated pixel position?',
          options: ['(2, 12)', '(2, 10)', '(2, 11)', '(1, 11)'],
          correct: 1,
          whyPoints: [
            'صف `k = 0`: `p0 = -9 < 0` ← `(1, 10)`، ثم `p1 = -9 + 2(1) + 1 = -6`.',
            'صف `k = 1`: `p1 = -6 < 0` ← `y` تثبت، فالبكسل الجديد هو **`(2, 10)`**!'
          ]
        },
        {
          examKind: 'midterm',
          source: 'Midterm 2022 Model 2B (Q13 · تتبع r = 10)',
          q: 'Midpoint Circle with r = 10 starting at (0, 10): For k = 2, the value of the decision parameter p2 is:',
          options: ['-1', '-3', '6', '2'],
          correct: 0,
          whyPoints: [
            'من صف `k = 1`: معانا `p1 = -6` والبكسل `(2, 10)` (`2x = 4`).',
            '`p2 = -6 + 4 + 1 = -1`.'
          ]
        },
        {
          examKind: 'midterm',
          source: 'Midterm 2022 Model 2B (Q14 · تتبع r = 10)',
          q: 'Midpoint Circle with r = 10 starting at (0, 10): For k = 2, what is the generated pixel position?',
          options: ['(3, 12)', '(3, 11)', '(3, 10)', '(2, 13)'],
          correct: 2,
          whyPoints: [
            'لأن `p2 = -1 < 0` ← `y` تفضل ثابتة `10` و `x` تزيد 1 ← **`(3, 10)`**.'
          ]
        },
        {
          examKind: 'midterm',
          source: 'Midterm 2022 Model 2B (Q15 · تتبع r = 10)',
          q: 'Midpoint Circle with r = 10 starting at (0, 10): For k = 3, the value of the decision parameter p3 is:',
          options: ['5', '7', '6', '-6'],
          correct: 2,
          whyPoints: [
            'من صف `k = 2`: `p2 = -1` والبكسل `(3, 10)` (`2x = 6`).',
            '`p3 = -1 + 6 + 1 = +6`.'
          ]
        },
        {
          examKind: 'midterm',
          source: 'Midterm 2022 Model 2B (Q16 · تتبع r = 10)',
          q: 'Midpoint Circle with r = 10 starting at (0, 10): For k = 3, what is the generated pixel position?',
          options: ['(4, 10)', '(4, 8)', '(5, 9)', '(4, 9)'],
          correct: 3,
          whyPoints: [
            'لأن `p3 = +6 ≥ 0` ← `x` تزيد 1 و `y` تنقص 1 ← **`(4, 9)`**!'
          ]
        },
        {
          examKind: 'midterm',
          source: 'Midterm 2022 Model 2B (Q17 · تتبع r = 10)',
          q: 'Midpoint Circle with r = 10 starting at (0, 10): For k = 4, what is the generated pixel position?',
          options: ['(4, 10)', '(5, 9)', '(5, 8)', '(6, 9)'],
          correct: 1,
          whyPoints: [
            '`p4 = 6 + 2(4) + 1 - 2(9) = 6 + 8 + 1 - 18 = -3 < 0`.',
            'بما إن `p4` سالب ← `y` تثبت `9` و `x` تزيد 1 ← **`(5, 9)`**.'
          ]
        },
        {
          examKind: 'midterm',
          source: 'Midterm 2022 Model 2B (Q18 & Q19 · تتبع r = 10)',
          q: 'Midpoint Circle with r = 10 starting at (0, 10): For k = 5, what are p5 and the generated pixel position?',
          options: ['p5 = 7, (5, 8)', 'p5 = -8, (7, 7)', 'p5 = 8, (6, 8)', 'p5 = -6, (6, 7)'],
          correct: 2,
          whyPoints: [
            '`p5 = -3 + 2(5) + 1 = -3 + 10 + 1 = +8 ≥ 0`.',
            'لأنه موجب ← `x` تزيد 1 و `y` تنقص 1 ← **`(6, 8)`**.'
          ]
        },
        {
          examKind: 'midterm',
          source: 'Midterm 2022 Model 2B (Q20 · تتبع r = 10)',
          q: 'Midpoint Circle with r = 10 starting at (0, 10): For k = 6, the value of the decision parameter p6 is:',
          options: ['4', '3', '5', '6'],
          correct: 2,
          whyPoints: [
            '`p6 = 8 + 2(6) + 1 - 2(8) = 8 + 12 + 1 - 16 = +5`.',
            'وبعدها نرسم `(7, 7)` ونقف فوراً لأن `x ≥ y` (`7 ≥ 7`).'
          ]
        },
        {
          examKind: 'final',
          source: 'Final 2026 (Q1.2)',
          q: 'The midpoint circle algorithm reduces computation by drawing only ______.',
          options: ['One quadrant', 'One octant', 'One semicircle', 'Full circle directly'],
          correct: 1,
          origin: 'الفصل 3 (الدائرة) · سلايد 10–15 — التماثل الثماني',
          whyPoints: [
            'الدائرة تحتاج حساب تُمن واحد فقط (**`One octant`**) ثم نعكس كل نقطة لباقي الأثمان الـ 7.'
          ]
        },
        {
          examKind: 'final',
          source: 'Final 2026 (Q1.6)',
          q: 'Which symmetry is exploited in the Bresenham\'s circle drawing algorithm?',
          options: ['4-way symmetry', '8-way symmetry', '6-way symmetry', '2-way symmetry'],
          correct: 1,
          origin: 'الفصل 3 (الدائرة) · سلايد 12–13 — التماثل الثماني للدائرة',
          whyPoints: [
            'خوارزمية رسم الدائرة تستغل التماثل الثماني (**`8-way symmetry`**) بخلاف القطع الناقص الذي يستغل `4-way symmetry`.'
          ]
        },
        {
          examKind: 'midterm',
          source: 'Midterm Nov 2026 AI (Q3 · مسألة مقالية 5 درجات)',
          type: 'essay',
          q: 'Use 8-point symmetry in drawing the digited points on the circumference of the circle with radius 10. (5 Marks)',
          promptAr: 'استخدم التماثل الثماني وخوارزمية Midpoint للدائرة لحساب ورسم نقاط محيط دائرة نصف قطرها r = 10.',
          modelAnswerEn: [
            'Start: (x_0, y_0) = (0, 10), p_0 = 1 - r = -9.',
            'First octant (while x < y): (0,10), (1,10), (2,10), (3,10), (4,9), (5,9), (6,8), (7,7).',
            '8-Point Symmetry: replicate each (x, y) to (±x, ±y) and (±y, ±x) to plot the full circle.'
          ],
          modelAnswerTable: {
            headers: ['k', 'p_k', '(x_{k+1}, y_{k+1})', '2x_{k+1}', '2y_{k+1}'],
            rows: [
              ['Init', '—', '(0, 10)', '0', '20'],
              ['0', '-9', '(1, 10)', '2', '20'],
              ['1', '-6', '(2, 10)', '4', '20'],
              ['2', '-1', '(3, 10)', '6', '20'],
              ['3', '6', '(4, 9)', '8', '18'],
              ['4', '-3', '(5, 9)', '10', '18'],
              ['5', '8', '(6, 8)', '12', '16'],
              ['6', '5', '(7, 7)', '14', '14']
            ]
          },
          origin: 'الفصل 3 (الدائرة) · سلايد 21–27 — مسألة r = 10 والتماثل الثماني',
          whyPoints: [
            'المتوقف عند `(7, 7)` لأن `x >= y`، ثم نُطبّق التماثل الثماني `(±x, ±y)` و `(±y, ±x)` لإكمال الدائرة كاملة!'
          ]
        }
      ]
    },

    /* ========================================================================
       QUIZ 06 — CHAPTER 4: 2D TRANSFORMATIONS (24 VERIFIED QUESTIONS + ESSAYS)
       ======================================================================== */
    '6': {
      id: '6',
      badgeCode: 'CS222 · CH4 QUIZ',
      shortTab: 'الفصل 4 · التحويلات 2D',
      shortTitle: 'كويز الفصل الرابع — التحويلات ثنائية الأبعاد (2D Transformations)',
      kicker: 'كويز الفصل الرابع (Chapter 4) — فاينل 2020–2026 + المسائل المقالية',
      title: 'التحويلات الهندسية 2D: الإزاحة، الدوران، التحجيم، التركيب، والانعكاس',
      sourcesLabel: 'Finals 2020–2026 + All 6 Chapter 4 Lectures',
      summaryUrl: 'summary.html?lecture=6',
      lessonUrl: 'lesson.html?lecture=6',
      masteryUrl: 'transform-2d-mastery.html',
      masteryLabel: 'افتح دليل مسائل التحويلات 2D',
      questions: [
        {
          examKind: 'final',
          source: 'Final 2026 (Q1.3)',
          q: 'A 2D translation matrix in homogeneous coordinates is _________.',
          options: [
            '[[0, 1, tx], [1, 0, ty], [0, 0, 1]]',
            '[[tx, 0, 0], [0, ty, 0], [0, 0, 1]]',
            '[[1, 0, tx], [0, 1, ty], [0, 0, 1]]',
            '[[tx, 1, 0], [1, ty, 0], [0, 0, 1]]'
          ],
          correct: 2,
          origin: 'الفصل 4 (محاضرة 6 · سلايد 9) — مصفوفة الإزاحة المتجانسة 3×3',
          whyPoints: [
            'مصفوفة الإزاحة المتجانسة هي مصفوفة الوحدة مع وضع `tx` و `ty` في العمود الثالث: `[[1,0,tx],[0,1,ty],[0,0,1]]`.'
          ]
        },
        {
          examKind: 'final',
          source: 'Final 2026 (Q1.4)',
          q: 'Which transformation changes the size of an object?',
          options: ['Rotation', 'Translation', 'Reflection', 'Scaling'],
          correct: 3,
          origin: 'الفصل 4 (محاضرة 7) — التحجيم مقابل تحويلات الجسم الصلب',
          whyPoints: [
            'التحجيم (`Scaling`) هو التحويل الوحيد الذي يغيّر حجم الجسم، بينما الإزاحة والدوران والانعكاس تحافظ على المقاسات.'
          ]
        },
        {
          examKind: 'final',
          source: 'Final 2026 (Q1.7)',
          q: 'Composite transformation T · R means _________.',
          options: ['Scale then rotate', 'Translate then rotate', 'Rotate then translate', 'Rotate then scale'],
          correct: 2,
          origin: 'الفصل 4 (محاضرة 7) — ترتيب التحويلات المركّبة من اليمين لليسار',
          whyPoints: [
            'في نظام `Column Vectors` نطبّق المصفوفة الأقرب للنقطة (على اليمين) أولاً: `R` ثم `T` ← **Rotate then translate**!'
          ]
        },
        {
          examKind: 'final',
          source: 'Final 2026 (Q1.9)',
          q: 'Reflection about the y-axis maps (3, 4) to _________.',
          options: ['(-3, 4)', '(3, -4)', '(-3, -4)', '(4, 3)'],
          correct: 0,
          origin: 'الفصل 4 (محاضرة 7) — الانعكاس حول محور Y',
          whyPoints: [
            'الانعكاس حول محور `Y` يعكس إشارة `x` فقط ويثبّت `y`: `(3, 4)` ← `(-3, 4)`.'
          ]
        },
        {
          examKind: 'final',
          source: 'Final 2026 (Q1.11)',
          q: 'Expressing positions in homogeneous coordinates allows us to represent all geometric transformation equations as matrix _________.',
          options: ['subtraction', 'addition', 'multiplications', 'division'],
          correct: 2,
          origin: 'الفصل 4 (محاضرة 6 · سلايد 9) — فائدة الإحداثيات المتجانسة',
          whyPoints: [
            'الإحداثيات المتجانسة تحوّل الإزاحة من جمع إلى ضرب مصفوفات، فتصبح كل التحويلات `matrix multiplications`.'
          ]
        },
        {
          examKind: 'final',
          source: 'Final 2026 (Q1.13)',
          q: 'Translation by (3, -2) maps (1, 4) to _________.',
          options: ['(4, 2)', '(4, 6)', '(-2, 6)', '(4, -2)'],
          correct: 0,
          origin: 'الفصل 4 (محاضرة 6 · سلايد 5) — معادلات الإزاحة',
          whyPoints: [
            '`x\' = 1 + 3 = 4`، و `y\' = 4 + (-2) = 2` ← النقطة `(4, 2)`.'
          ]
        },
        {
          examKind: 'final',
          source: 'Final 2026 (Q1.14)',
          q: 'Rotation by 180° about the origin maps (5, -3) to _________.',
          options: ['(3, -5)', '(5, 3)', '(-5, -3)', '(-5, 3)'],
          correct: 3,
          origin: 'الفصل 4 (محاضرة 6 · سلايد 16) — دوران 180°',
          whyPoints: [
            'عند `θ = 180°` يكون `cos 180° = -1, sin 180° = 0`، إذن `(-x, -y) = (-5, 3)`.'
          ]
        },
        {
          examKind: 'final',
          source: 'Final 2026 (Q1.17)',
          q: 'Rotation with negative angles is called _________ rotation.',
          options: ['Clockwise', 'Radial', 'Counterclockwise', 'Polar'],
          correct: 0,
          origin: 'الفصل 4 (محاضرة 6 · سلايد 13) — اتجاه الزاوية السالبة',
          whyPoints: [
            'الزاوية الموجبة `+θ` عكس عقارب الساعة (`CCW`) والزاوية السالبة `-θ` مع عقارب الساعة (`Clockwise`).'
          ]
        },
        {
          examKind: 'final',
          source: 'Final 2026 (Q1.18)',
          q: 'A point (2, 3) is translated by T(-5, 4); the new point is _________.',
          options: ['(7, 7)', '(-3, 7)', '(-6, 8)', '(3, -1)'],
          correct: 1,
          origin: 'الفصل 4 (محاضرة 6 · سلايد 5) — تطبيق الإزاحة',
          whyPoints: [
            '`x\' = 2 - 5 = -3` و `y\' = 3 + 4 = 7` ← `(-3, 7)`.'
          ]
        },
        {
          examKind: 'final',
          source: 'Final 2026 (Q1.19)',
          q: 'Scaling by (2, 4) about the origin maps (3, 3) to _________.',
          options: ['(3, 3)', '(12, 6)', '(6, 12)', '(6, 6)'],
          correct: 2,
          origin: 'الفصل 4 (محاضرة 7) — التحجيم غير المنتظم',
          whyPoints: [
            '`x\' = 2 × 3 = 6` و `y\' = 4 × 3 = 12` ← `(6, 12)`.'
          ]
        },
        {
          examKind: 'final',
          source: 'Final 2026 (Q1.20)',
          q: 'Uniform scaling by factor 3 about the origin maps (2, -1) to _________.',
          options: ['(6, -1)', '(-6, 3)', '(2, -3)', '(6, -3)'],
          correct: 3,
          origin: 'الفصل 4 (محاضرة 7) — التحجيم المنتظم Uniform Scaling',
          whyPoints: [
            'التحجيم المنتظم يعني `sx = sy = 3`، إذن `(3 × 2, 3 × -1) = (6, -3)`.'
          ]
        },
        {
          examKind: 'final',
          source: 'Final 2026 (Q2.2)',
          q: 'The order of composite transformations is important because matrix multiplication is not _________.',
          options: ['associative', 'commutative', 'distributive', 'invertible'],
          correct: 1,
          origin: 'الفصل 4 (محاضرة 7) — عدم إبدالية ضرب المصفوفات',
          whyPoints: [
            'ضرب المصفوفات تجميعي (`associative`) لكنه غير إبدالي (`not commutative`): `M1 · M2 ≠ M2 · M1`.'
          ]
        },
        {
          examKind: 'final',
          source: 'Final 2026 (Q2.7)',
          q: 'Translation is a _________ that moves objects without deformation.',
          options: ['scaling operation', 'rigid-body transformation', 'shearing transformation', 'projection'],
          correct: 1,
          origin: 'الفصل 4 (محاضرة 6 · سلايد 6) — خاصية الجسم الصلب',
          whyPoints: [
            'الإزاحة تحويل جسم صلب (`rigid-body transformation`) يحفظ كل الأطوال والزوايا بدون تشويه.'
          ]
        },
        {
          examKind: 'final',
          source: 'Final 2026 (Q2.8)',
          q: 'Rotating an object by θ and then by -θ yields the _________ matrix.',
          options: ['Zero', 'Identity', 'Diagonal scaling', 'Reflection'],
          correct: 1,
          origin: 'الفصل 4 (محاضرة 6 · سلايد 19) — معكوس الدوران',
          whyPoints: [
            'لأن `R(-θ) = R⁻¹(θ)`، فحاصل الضرب يساوي مصفوفة الوحدة (`Identity matrix I`).'
          ]
        },
        {
          examKind: 'final',
          source: 'Final 2023 & 2021 (Pivot Rotation)',
          q: 'What is the correct composite matrix to rotate an object by θ about an arbitrary pivot point (xr, yr)?',
          options: [
            'T(-xr, -yr) · R(θ) · T(xr, yr)',
            'T(xr, yr) · R(θ) · T(-xr, -yr)',
            'R(θ) · T(-xr, -yr)',
            'T(xr, yr) · R(-θ) · T(xr, yr)'
          ],
          correct: 1,
          origin: 'الفصل 4 (محاضرة 7) — الدوران حول نقطة محورية',
          whyPoints: [
            'من اليمين لليسار: أولاً ننقل النقطة المحورية للأصل `T(-xr,-yr)`، ثم ندور `R(θ)`، ثم نرجّعها لمكانها `T(xr,yr)`.'
          ]
        },
        {
          examKind: 'final',
          source: 'Final 2024 & 2021 (Directional Scaling)',
          q: 'Which composite matrix performs directional scaling with factors (s1, s2) along axes rotated by θ?',
          options: [
            'R(-θ) · S(s1, s2) · R(θ)',
            'S(s1, s2) · T(s1, s2)',
            'T(θ) · S(s1, s2) · T(-θ)',
            'Ref_x · S(s1, s2) · Ref_y'
          ],
          correct: 0,
          origin: 'الفصل 4 (محاضرة 7) — التحجيم الاتجاهي Directional Scaling',
          whyPoints: [
            'ندوّر لمطابقة اتجاهات التحجيم مع المحاور (`R(θ)`)، نحجّم بـ `S(s1, s2)`، ثم نعيد التدوير بـ `R(-θ)`.'
          ]
        },
        {
          examKind: 'final',
          source: 'Lecture 8 (Slides 4–10)',
          q: 'Reflection about the diagonal line y = x maps point (7, 2) to _________ and has matrix:',
          options: [
            '(2, 7) with [[0, 1, 0], [1, 0, 0], [0, 0, 1]]',
            '(-2, -7) with [[0, -1, 0], [-1, 0, 0], [0, 0, 1]]',
            '(-7, 2) with [[-1, 0, 0], [0, 1, 0], [0, 0, 1]]',
            '(7, -2) with [[1, 0, 0], [0, -1, 0], [0, 0, 1]]'
          ],
          correct: 0,
          origin: 'الفصل 4 (محاضرة 8 · سلايد 6 و 13) — الانعكاس حول y = x',
          whyPoints: [
            'الانعكاس حول `y = x` يبدّل `x` و `y` مباشرة فتصبح `(7, 2)` ← `(2, 7)`.'
          ]
        },
        {
          examKind: 'final',
          source: 'Lecture 8 (Slide 10 Warning)',
          q: 'The two diagonal reflection compositions (aligning with Y-axis vs X-axis using ±θ) produce identical results:',
          options: [
            'For every angle θ',
            'Only when θ = 45°',
            'Only when θ = 90°',
            'Never'
          ],
          correct: 1,
          origin: 'الفصل 4 (محاضرة 8 · سلايد 10) — تحذير الزاوية 45°',
          whyPoints: [
            'الزاوية مع محور `Y` تساوي `90° - θ`، ولا تساوي `θ` إلا عند `θ = 45°` فقط!'
          ]
        },
        {
          examKind: 'final',
          source: 'Lecture 8 (Slides 21–27) & Final 2021',
          q: 'What is the correct 5-matrix composition for reflecting about an arbitrary line y = ax + b (with θ = tan⁻¹(a))?',
          options: [
            'T(0, b) · R(θ) · Ref_x · R(-θ) · T(0, -b)',
            'T(0, -b) · R(-θ) · Ref_x · R(θ) · T(0, b)',
            'T(0, b) · R(-θ) · Ref_x · R(θ) · T(0, b)',
            'R(θ) · T(0, b) · Ref_y · T(0, -b) · R(-θ)'
          ],
          correct: 0,
          origin: 'الفصل 4 (محاضرة 8 · سلايد 23) — الانعكاس حول خط عام',
          whyPoints: [
            'من اليمين لليسار: أولاً `T(0,-b)` ثم `R(-θ)` ثم `Ref_x` ثم `R(θ)` ثم `T(0,b)`.'
          ]
        },
        {
          examKind: 'practice',
          source: 'Lecture 7 — Successive Properties',
          q: 'Successive 2D translations and successive 2D rotations are _________, whereas successive 2D scalings are _________.',
          options: [
            'multiplicative ; additive',
            'additive ; multiplicative',
            'both subtractive',
            'always non-associative'
          ],
          correct: 1,
          origin: 'الفصل 4 (محاضرة 7) — خواص تتابع التحويلات',
          whyPoints: [
            '`T2·T1 = T(tx1+tx2, ty1+ty2)` و `R(θ2)·R(θ1) = R(θ1+θ2)` (تجميعية)، بينما `S2·S1 = S(sx1·sx2, sy1·sy2)` (ضربية).'
          ]
        },
        {
          examKind: 'practice',
          source: 'Lecture 7 — Fixed-Point Scaling',
          q: 'Scaling point (4, 5) by (sx = 2, sy = 3) about the fixed point (1, 1) yields:',
          options: ['(8, 15)', '(7, 13)', '(6, 12)', '(9, 14)'],
          correct: 1,
          origin: 'الفصل 4 (محاضرة 7) — التحجيم حول نقطة ثابتة',
          whyPoints: [
            '`x\' = 2(4) + 1(1 - 2) = 8 - 1 = 7`، و `y\' = 3(5) + 1(1 - 3) = 15 - 2 = 13` ← `(7, 13)`.'
          ]
        },
        {
          examKind: 'final',
          source: 'Final 2026 (Q4.1 · مسألة مقالية)',
          type: 'essay',
          q: 'Proof That Successive Rotations are Additive: R(θ2) · R(θ1) = R(θ1 + θ2).',
          promptAr: 'أثبت بضرب المصفوفات والمتطابقات المثلثية أن الدوران المتتالي تجميعي.',
          modelAnswerEn: [
            'Write R(θ2) = [[cos θ2, -sin θ2, 0], [sin θ2, cos θ2, 0], [0, 0, 1]] and R(θ1) similarly.',
            'Entry (1,1) = cos θ2 cos θ1 - sin θ2 sin θ1 = cos(θ1 + θ2).',
            'Entry (1,2) = -(cos θ2 sin θ1 + sin θ2 cos θ1) = -sin(θ1 + θ2).',
            'Entry (2,1) = sin θ2 cos θ1 + cos θ2 sin θ1 = sin(θ1 + θ2).',
            'Entry (2,2) = -sin θ2 sin θ1 + cos θ2 cos θ1 = cos(θ1 + θ2) -> equals R(θ1 + θ2).'
          ],
          origin: 'الفصل 4 (محاضرة 7) + فاينل يونيو 2026 (Q4.1 · 3 درجات)',
          whyPoints: [
            'إثبات مباشر بضرب مصفوفتي الدوران وتطبيق متطابقتي مجموع زاويتين.'
          ]
        },
        {
          examKind: 'final',
          source: 'Final 2026 (Q4.2 · مسألة مقالية)',
          type: 'essay',
          q: 'Derive the rotation matrix and calculate the new coordinates of point (2, 3) after a 45° clockwise rotation about the origin.',
          promptAr: 'اشتق مصفوفة الدوران ثم احسب إحداثيات (2, 3) بعد دوران 45° مع عقارب الساعة.',
          modelAnswerEn: [
            'Polar form: x = r cos φ, y = r sin φ -> x\' = x cos θ - y sin θ, y\' = x sin θ + y cos θ.',
            'Clockwise 45° means θ = -45°: cos(-45°) = 0.7071, sin(-45°) = -0.7071.',
            'x\' = 2(0.7071) - 3(-0.7071) = 5 × 0.7071 = 3.536.',
            'y\' = 2(-0.7071) + 3(0.7071) = 1 × 0.7071 = 0.707 -> P\'(3.536, 0.707).'
          ],
          origin: 'الفصل 4 (محاضرة 6 · سلايدات 15–18) + فاينل يونيو 2026 (Q4.2 · 5 درجات)',
          whyPoints: [
            'لا تنسَ إشارة السالب لـ `Clockwise` (`θ = -45°`)!'
          ]
        },
        {
          examKind: 'final',
          source: 'Final 2026 (Q4.3 · مسألة مقالية)',
          type: 'essay',
          q: 'Reflect the triangle A(1, 1), B(3, 1), C(2, 4) about the arbitrary line y = x + 1. (Write steps first.)',
          promptAr: 'اكتب الخطوات الخمس ثم احسب المصفوفة المركبة ورؤوس المثلث المعكوس حول y = x + 1.',
          modelAnswerEn: [
            'Steps: (1) T(0,-1), (2) R(-45°), (3) Ref_x, (4) R(+45°), (5) T(0,+1).',
            'M = T(0,1) · R(45°) · Ref_x · R(-45°) · T(0,-1) = [[0, 1, -1], [1, 0, 1], [0, 0, 1]].',
            'Formula: x\' = y - 1, y\' = x + 1 -> A\'(0, 2), B\'(0, 4), C\'(3, 3).'
          ],
          modelAnswerTable: {
            headers: ['Vertex', 'Original (x, y)', "x' = y - 1", "y' = x + 1", "Reflected (x', y')"],
            rows: [
              ['A', '(1, 1)', '1 - 1 = 0', '1 + 1 = 2', '(0, 2)'],
              ['B', '(3, 1)', '1 - 1 = 0', '3 + 1 = 4', '(0, 4)'],
              ['C', '(2, 4)', '4 - 1 = 3', '2 + 1 = 3', '(3, 3)']
            ]
          },
          origin: 'الفصل 4 (محاضرة 8 · سلايدات 21–27) + فاينل يونيو 2026 (Q4.3 · 7 درجات)',
          whyPoints: [
            'كل نقطة تحقق شرط المنتصف على الخط `y = x + 1` تماماً!'
          ]
        },
        {
          examKind: 'practice',
          source: 'Ch4 Lecture #3 (Slides 14–23 · House CW 45°)',
          q: 'Rotating the house vertex V1(5, 1) by 45° clockwise (θ = -45°) about the origin gives approximately:',
          options: ['(2.83, 4.24)', '(4.24, -2.83)', '(-4.24, 2.83)', '(3.54, 0.71)'],
          correct: 1,
          origin: 'الفصل 4 (محاضرة 11 / #3 · سلايد 18) — مثال دوران البيت 45° مع عقارب الساعة',
          whyPoints: [
            'مع عقارب الساعة تعني `θ = -45°`: `x\' = 0.7071(5 + 1) = 4.24` و `y\' = 0.7071(-5 + 1) = -2.83`.'
          ]
        },
        {
          examKind: 'practice',
          source: 'Ch4 Lecture #3 (Slides 8–13 · Non-Uniform Scaling)',
          q: 'When scaling triangle V1(2,2), V2(4,2), V3(3,4) by S(2, 1.5) about the origin, what are the new vertices and what side effect occurs?',
          options: [
            '(4,3), (8,3), (6,6) — the triangle both enlarges and moves farther from the origin',
            '(4,3), (8,3), (6,6) — the triangle stays centered at the same position',
            '(4,3.5), (6,3.5), (5,5.5) — pure translation occurs',
            '(1,1.33), (2,1.33), (1.5,2.67) — the triangle shrinks'
          ],
          correct: 0,
          origin: 'الفصل 4 (محاضرة 11 / #3 · سلايد 12) — مثال التحجيم غير المنتظم',
          whyPoints: [
            'نضرب كل `x` في `2` وكل `y` في `1.5` ← `(4,3), (8,3), (6,6)`، وبسبب التحجيم حول الأصل يبتعد الشكل عن `(0,0)`.'
          ]
        },
        {
          examKind: 'practice',
          source: 'Ch4 Lecture #4 (Slide 9 Exercise · Pivot (5,3))',
          q: 'If the diamond V1(5,1), V2(7,2), V3(5,3), V4(3,2) is rotated by 45° CCW about the pivot point (5, 3), which vertex remains unchanged?',
          options: ['V1(5, 1)', 'V2(7, 2)', 'V3(5, 3)', 'V4(3, 2)'],
          correct: 2,
          origin: 'الفصل 4 (محاضرة 12 / #4 · تمرين سلايد 9) — الدوران حول نقطة محورية',
          whyPoints: [
            'النقطة المحورية `(5, 3)` هي نفسها الرأس `V3`، لذا تظل ثابتة تماماً (`V3\' = (5, 3)`) بينما تدور باقي الرؤوس حولها.'
          ]
        },
        {
          examKind: 'practice',
          source: 'Ch4 Lecture #4 (Slides 22–28 · General Scaling Directions)',
          q: 'Applying General Scaling Directions M = R(-45°) · S(1, 2) · R(45°) to the unit square (0,0), (1,0), (1,1), (0,1) produces composite matrix _________ and maps (1, 1) to _________.',
          options: [
            '[[1, 0, 0], [0, 2, 0], [0, 0, 1]]  ;  (1, 2)',
            '[[3/2, 1/2, 0], [1/2, 3/2, 0], [0, 0, 1]]  ;  (2, 2)',
            '[[3/2, -1/2, 0], [-1/2, 3/2, 0], [0, 0, 1]]  ;  (1, 1)',
            '[[2, 1, 0], [1, 2, 0], [0, 0, 1]]  ;  (3, 3)'
          ],
          correct: 1,
          origin: 'الفصل 4 (محاضرة 12 / #4 · سلايدات 22–28) — التحجيم الاتجاهي على قطر 45°',
          whyPoints: [
            'بضرب `R(-45°)·S(1,2)·R(45°)` تنتج المصفوفة المتماثلة `[[1.5, 0.5, 0], [0.5, 1.5, 0], [0, 0, 1]]` فتتمدد `(1, 1)` إلى `(2, 2)` و `(1, 0)` إلى `(1.5, 0.5)`!'
          ]
        },
        {
          examKind: 'practice',
          source: 'Ch4 Lecture #5 (Slides 2–10 · Combined T·R·S)',
          q: 'To scale an object about its centroid (xc, yc), then rotate it about (xc, yc), and finally translate it by (tx, ty), the composite column-vector matrix is:',
          options: [
            'S(xc, yc, sx, sy) · R(xc, yc, θ) · T(tx, ty)',
            'T(tx, ty) · R(xc, yc, θ) · S(xc, yc, sx, sy)',
            'R(xc, yc, θ) · T(tx, ty) · S(xc, yc, sx, sy)',
            'T(tx, ty) + R(xc, yc, θ) + S(xc, yc, sx, sy)'
          ],
          correct: 1,
          origin: 'الفصل 4 (محاضرة 13 / #5 · سلايد 2 و 8) — التركيب الثلاثي المتسلسل',
          whyPoints: [
            'في نظام الأعمدة يُكتب أول تحويل على اليمين (`S`)، يليه الثاني (`R`)، ثم الأخير على اليسار (`T`): `M = T · R · S`.'
          ]
        },
        {
          examKind: 'practice',
          source: 'Ch4 Lecture #5 (Slides 11–18 · Origin Reflection)',
          q: 'Which statement about 2D Reflection about the origin Ref(0, 0) is TRUE?',
          options: [
            'Ref(x) · Ref(y) ≠ Ref(y) · Ref(x)',
            'Ref(0, 0) = Ref(x) · Ref(y) = Ref(y) · Ref(x) = R(180°)',
            'Ref(0, 0) equals R(90°)',
            'Ref(0, 0) maps (x, y) to (y, x)'
          ],
          correct: 1,
          origin: 'الفصل 4 (محاضرة 13 / #5 · سلايد 14–16) — إبدالية الانعكاس حول الأصل',
          whyPoints: [
            'ضرب `Ref(x)` و `Ref(y)` بأي ترتيب يعطي `diag(-1, -1, 1)` التي تكافئ تماماً دوراناً `R(180°)` حول الأصل!'
          ]
        },
        {
          examKind: 'practice',
          source: 'Ch4 Lecture #5 (Slide 25 Exercise · Point Reflection)',
          q: 'What is the composite 3×3 matrix for reflecting an object about an arbitrary point (3, 2), and where does V1(5, 1) map?',
          options: [
            '[[-1, 0, 3], [0, -1, 2], [0, 0, 1]]  ;  V1\'(-2, 1)',
            '[[-1, 0, 6], [0, -1, 4], [0, 0, 1]]  ;  V1\'(1, 3)',
            '[[1, 0, -6], [0, 1, -4], [0, 0, 1]]  ;  V1\'(-1, -3)',
            '[[-1, 0, -6], [0, -1, -4], [0, 0, 1]]  ;  V1\'(-11, -5)'
          ],
          correct: 1,
          origin: 'الفصل 4 (محاضرة 13 / #5 · تمرين سلايد 25) — الانعكاس حول نقطة عامة (3, 2)',
          whyPoints: [
            '`T(3,2)·Ref(0,0)·T(-3,-2) = [[-1, 0, 6], [0, -1, 4], [0, 0, 1]]` ← `(x\', y\') = (6 - x, 4 - y)` ← `V1(5, 1)` تصبح `(1, 3)` (والمنتصف `(3, 2)`!).'
          ]
        },
        {
          examKind: 'practice',
          source: 'Ch4 Lecture #5 (Slides 5, 7, 9 Slide-Typo Alert)',
          q: 'In the pivot-point rotation matrix R(xc, yc, θ) = T(xc, yc)·R(θ)·T(-xc, -yc), what are the CORRECT Row 1 Col 3 and Row 2 Col 3 entries?',
          options: [
            'Row 1: xc(1 - cosθ) + xc sinθ  ;  Row 2: yc(1 - cosθ) - yc sinθ',
            'Row 1: xc(1 - cosθ) + yc sinθ  ;  Row 2: yc(1 - cosθ) - xc sinθ',
            'Row 1: xc(1 - cosθ) - yc sinθ  ;  Row 2: yc(1 - cosθ) + xc sinθ',
            'Row 1: xc cosθ + yc sinθ  ;  Row 2: yc cosθ - xc sinθ'
          ],
          correct: 1,
          origin: 'الفصل 4 (محاضرة 13 / #5 · تصحيح سلايد 7 و 9، مؤكّد بسلايد 10)',
          whyPoints: [
            'سلايد 7 و 9 فيها خطأ مطبعي كتب `+xc sinθ` و `-yc sinθ`! الصحيح رياضياً (والمؤكّد في سلايد 10): **`+yc sinθ`** في صف 1 و **`-xc sinθ`** في صف 2.'
          ]
        },
        {
          examKind: 'practice',
          source: 'Ch4 Lecture #5 (Slide 25 · مسألة مقالية)',
          type: 'essay',
          q: 'Find the composite matrix to reflect the polygon V1(5,1), V2(7,2), V3(7,3), V4(6,3), V5(5,4) about the arbitrary point (3, 2) and calculate all 5 reflected vertices.',
          promptAr: 'اكتب خطوات الساندوتش الـ 3 ثم احسب المصفوفة المركبة للانعكاس حول النقطة (3, 2) وأوجد صور الرؤوس الخمسة مع التحقق بالمنتصف.',
          modelAnswerEn: [
            'Steps: (1) Translate center (3, 2) to origin: T(-3, -2). (2) Reflect about origin: Ref(0, 0) = diag(-1, -1, 1). (3) Translate back: T(3, 2).',
            'Composite Matrix: M = T(3, 2) · Ref(0, 0) · T(-3, -2) = [[-1, 0, 6], [0, -1, 4], [0, 0, 1]].',
            'General rule for arbitrary point (xp, yp): x\' = 2xp - x = 6 - x,  y\' = 2yp - y = 4 - y.'
          ],
          modelAnswerTable: {
            headers: ['Vertex', 'Original (x, y)', "x' = 6 - x", "y' = 4 - y", 'Midpoint Check'],
            rows: [
              ['V1', '(5, 1)', '1', '3', 'Mid = (3, 2) ✓'],
              ['V2', '(7, 2)', '-1', '2', 'Mid = (3, 2) ✓'],
              ['V3', '(7, 3)', '-1', '1', 'Mid = (3, 2) ✓'],
              ['V4', '(6, 3)', '0', '1', 'Mid = (3, 2) ✓'],
              ['V5', '(5, 4)', '1', '0', 'Mid = (3, 2) ✓']
            ]
          },
          origin: 'الفصل 4 (محاضرة 13 / #5 · تمرين سلايد 25)',
          whyPoints: [
            'نفس فكرة الساندوتش (`T·Ref(0,0)·T⁻¹`) ومكافئة تماماً لدوران `180°` حول النقطة `(3, 2)`!'
          ]
        }
      ]
    },

    /* ========================================================================
       QUIZ 07 — CHAPTER 5: 3D TRANSFORMATIONS (18 VERIFIED QUESTIONS + ESSAYS)
       ======================================================================== */
    '7': {
      id: '7',
      badgeCode: 'CS222 · CH5 QUIZ',
      shortTab: 'الفصل 5 · التحويلات 3D',
      shortTitle: 'كويز الفصل الخامس — التحويلات ثلاثية الأبعاد (3D Transformations)',
      kicker: 'كويز الفصل الخامس (Chapter 5) — محاضرة 9 و 10 + مسائل 4×4 والتركيب والقص',
      title: 'التحويلات الهندسية 3D: مصفوفات 4×4، دوران X/Y/Z، القص 3D Shear، والتركيب حول نقطة ثابتة',
      sourcesLabel: 'Lectures 9 & 10 (53 Slides) + 3D Exam Bank',
      summaryUrl: 'summary.html?lecture=10',
      lessonUrl: 'lesson.html?lecture=10',
      masteryUrl: 'transform-3d-mastery.html',
      masteryLabel: 'افتح دليل مسائل التحويلات 3D',
      questions: [
        {
          examKind: 'practice',
          source: 'Lecture 9 (Slide 4)',
          q: 'In 3D homogeneous coordinates, a point is represented as a _________ column vector and transformation matrices are _________.',
          options: ['3-element ; 3×3', '4-element ; 4×4', '2-element ; 2×2', '4-element ; 3×4'],
          correct: 1,
          origin: 'الفصل 5 (محاضرة 9 · سلايد 4) — الإحداثيات المتجانسة 3D',
          whyPoints: [
            'في 3D نكتب النقطة `[x, y, z, 1]^T` (4 عناصر) ومصفوفة التحويل مقاسها `4×4`.'
          ]
        },
        {
          examKind: 'practice',
          source: 'Lecture 9 (Slide 3–4)',
          q: 'In a Right-Handed 3D coordinate system with +X pointing right and +Y pointing up, the +Z axis points:',
          options: ['Into the screen', 'Out of the screen toward the viewer', 'Downward', 'Leftward'],
          correct: 1,
          origin: 'الفصل 5 (محاضرة 9 · سلايد 4) — قاعدة اليد اليمنى',
          whyPoints: [
            'بقاعدة اليد اليمنى، دوران الأصابع من `+X` إلى `+Y` يجعل الإبهام يشير للخارج نحو المشاهد (`+Z`).'
          ]
        },
        {
          examKind: 'practice',
          source: 'Lecture 9 (Slides 6–7)',
          q: 'In the 4×4 3D translation matrix T(tx, ty, tz), where are tx, ty, tz placed?',
          options: [
            'Along the main diagonal',
            'In the 4th column (rows 1, 2, 3)',
            'In the 4th row (columns 1, 2, 3)',
            'In the 1st column'
          ],
          correct: 1,
          origin: 'الفصل 5 (محاضرة 9 · سلايد 6) — مصفوفة الإزاحة 3D',
          whyPoints: [
            'في نظام متجهات الأعمدة (`Column Vectors`) توضع `(tx, ty, tz)` في العمود الرابع `col 4`.'
          ]
        },
        {
          examKind: 'practice',
          source: 'Lecture 9 (Slide 8)',
          q: 'What is the inverse of the 3D translation matrix T(tx, ty, tz)?',
          options: ['T(-tx, -ty, -tz)', 'T(1/tx, 1/ty, 1/tz)', 'T(ty, tx, tz)', 'Zero matrix'],
          correct: 0,
          origin: 'الفصل 5 (محاضرة 9 · سلايد 8) — معكوس الإزاحة 3D',
          whyPoints: [
            'نعكس إشارات مركبات الإزاحة الثلاثة: `T⁻¹(tx, ty, tz) = T(-tx, -ty, -tz)`.'
          ]
        },
        {
          examKind: 'practice',
          source: 'Lecture 9 (Slide 7)',
          q: 'Translating the 3D point P(2, -1, 4) by T(3, 5, -2) yields:',
          options: ['(5, 4, 2)', '(6, -5, -8)', '(-1, -6, 6)', '(5, 6, 2)'],
          correct: 0,
          origin: 'الفصل 5 (محاضرة 9 · سلايد 6) — تطبيق الإزاحة 3D',
          whyPoints: [
            'نجمع كل إحداثي: `(2+3, -1+5, 4-2) = (5, 4, 2)`.'
          ]
        },
        {
          examKind: 'practice',
          source: 'Lecture 9 (Slides 10–11)',
          q: 'In 3D scaling S(sx, sy, sz), values greater than 1 produce _________, while values between 0 and 1 produce _________.',
          options: ['reduction ; magnification', 'magnification ; reduction', 'rotation ; translation', 'reflection ; shear'],
          correct: 1,
          origin: 'الفصل 5 (محاضرة 9 · سلايد 10) — التكبير والتصغير 3D',
          whyPoints: [
            'المعاملات `> 1` تكبّر الجسم (`Magnification`) والمحصورة بين `0` و `1` تصغّره (`Reduction`).'
          ]
        },
        {
          examKind: 'practice',
          source: 'Lecture 9 (Slide 12)',
          q: 'What is the inverse of the 3D scaling matrix S(sx, sy, sz)?',
          options: ['S(-sx, -sy, -sz)', 'S(1/sx, 1/sy, 1/sz)', 'S(sx², sy², sz²)', 'Sᵀ(sx, sy, sz)'],
          correct: 1,
          origin: 'الفصل 5 (محاضرة 9 · سلايد 12) — معكوس التحجيم 3D',
          whyPoints: [
            'لإلغاء الضرب في `sx, sy, sz` نضرب في مقلوب كل معامل: `S(1/sx, 1/sy, 1/sz)`.'
          ]
        },
        {
          examKind: 'practice',
          source: 'Lecture 9 (Slide 13)',
          q: 'Scaling point P(3, 2, 4) by (2, 3, 2) about the fixed point (1, 1, 1) produces:',
          options: ['(6, 6, 8)', '(5, 4, 7)', '(4, 5, 6)', '(5, 6, 7)'],
          correct: 1,
          origin: 'الفصل 5 (محاضرة 9 · سلايد 13) — التحجيم حول نقطة ثابتة 3D',
          whyPoints: [
            '`x\' = 2(3)+1(1-2) = 5`، `y\' = 3(2)+1(1-3) = 4`، `z\' = 2(4)+1(1-2) = 7` ← `(5, 4, 7)`.'
          ]
        },
        {
          examKind: 'practice',
          source: 'Lecture 9 (Slide 15)',
          q: 'Which standard terms denote 3D rotations about the X, Y, and Z axes respectively?',
          options: ['Roll, Pitch, Yaw', 'Pitch, Yaw, Roll', 'Yaw, Roll, Pitch', 'Tilt, Pan, Shift'],
          correct: 1,
          origin: 'الفصل 5 (محاضرة 9 · سلايد 15) — مسميات الدوران ثلاثي الأبعاد',
          whyPoints: [
            'حول `X` = **Pitch**، حول `Y` = **Yaw**، حول `Z` = **Roll**.'
          ]
        },
        {
          examKind: 'practice',
          source: 'Lecture 9 (Slides 16–18)',
          q: 'Which coordinate stays completely unchanged during a 3D rotation about the X-axis (Rx)?',
          options: ['x', 'y', 'z', 'None'],
          correct: 0,
          origin: 'الفصل 5 (محاضرة 9 · سلايد 17) — الدوران حول X',
          whyPoints: [
            'عند الدوران حول محور `X` يظل `x\' = x` ثابتاً، وتدور فقط إحداثيات `y` و `z`.'
          ]
        },
        {
          examKind: 'practice',
          source: 'Lecture 9 (Slide 18)',
          q: 'Rotating point P(2, 3, 4) by 90° counterclockwise about the X-axis yields:',
          options: ['(2, -4, 3)', '(2, 4, -3)', '(-3, 2, 4)', '(4, 3, -2)'],
          correct: 0,
          origin: 'الفصل 5 (محاضرة 9 · سلايد 18) — حساب Rx(90°)',
          whyPoints: [
            'في `Rx(90°)`: `x\' = 2`، `y\' = 3(0) - 4(1) = -4`، `z\' = 3(1) + 4(0) = 3` ← `(2, -4, 3)`.'
          ]
        },
        {
          examKind: 'practice',
          source: 'Lecture 9 (Y-Axis Rotation Trap)',
          q: 'In the 4×4 Y-axis rotation matrix Ry(θ), what are the signs of the sine terms in Row 1 (col 3) and Row 3 (col 1)?',
          options: ['-sin θ in Row 1 and +sin θ in Row 3', '+sin θ in Row 1 and -sin θ in Row 3', 'Both +sin θ', 'Both -sin θ'],
          correct: 1,
          origin: 'الفصل 5 (محاضرة 9) — فخ إشارة محور Y (الترتيب الدوري)',
          whyPoints: [
            'طبقاً للترتيب الدوري `X → Y → Z → X`: في `Ry` يكون **`+sin θ`** في الصف الأول و **`-sin θ`** في الصف الثالث!'
          ]
        },
        {
          examKind: 'practice',
          source: 'Lecture 9 — Ry(90°) Calculation',
          q: 'Rotating point P(1, 2, 3) by 90° counterclockwise about the Y-axis yields:',
          options: ['(-3, 2, 1)', '(3, 2, -1)', '(1, -3, 2)', '(-2, 1, 3)'],
          correct: 1,
          origin: 'الفصل 5 (محاضرة 9) — تطبيق مصفوفة Ry',
          whyPoints: [
            'في `Ry(90°)`: `x\' = x(0) + z(1) = 3`، `y\' = 2`، `z\' = -x(1) + z(0) = -1` ← `(3, 2, -1)`.'
          ]
        },
        {
          examKind: 'practice',
          source: 'Lecture 9 — Rz(90°) Calculation',
          q: 'Rotating point P(2, 3, 4) by 90° counterclockwise about the Z-axis yields:',
          options: ['(-3, 2, 4)', '(3, -2, 4)', '(2, -4, 3)', '(4, 3, -2)'],
          correct: 0,
          origin: 'الفصل 5 (محاضرة 9) — الدوران حول محور Z (Roll)',
          whyPoints: [
            'الدوران حول `Z` يطابق الدوران 2D مع بقاء `z = 4`: `x\' = -y = -3`, `y\' = x = 2` ← `(-3, 2, 4)`.'
          ]
        },
        {
          examKind: 'practice',
          source: 'Lecture 9 (Slides 21–24)',
          q: 'Because 3D rotation matrices are orthogonal, the inverse of Rx(θ) is:',
          options: ['Rx(θ)', 'Rx(-θ) = Rxᵀ(θ)', 'Rx(1/θ)', '-Rx(θ)'],
          correct: 1,
          origin: 'الفصل 5 (محاضرة 9 · سلايد 22) — تعامد مصفوفات الدوران',
          whyPoints: [
            'كل مصفوفة دوران متعامدة (`Orthogonal`) فمعكوسها هو `R(-θ)` وهو نفسه المدوّر `Rᵀ(θ)`.'
          ]
        },
        {
          examKind: 'practice',
          source: 'Lecture 9 — Inverse of Composite 3D Matrix',
          q: 'What is the inverse of the composite 3D matrix M = S · Rz · T?',
          options: ['S⁻¹ · Rz⁻¹ · T⁻¹', 'T⁻¹ · Rz⁻¹ · S⁻¹', 'T · Rz · S', 'Rz⁻¹ · S⁻¹ · T⁻¹'],
          correct: 1,
          origin: 'الفصل 5 (محاضرة 9) — معكوس التحويل المركّب',
          whyPoints: [
            'معكوس حاصل ضرب مصفوفات يُعكس فيه الترتيب: `(A · B · C)⁻¹ = C⁻¹ · B⁻¹ · A⁻¹`.'
          ]
        },
        {
          examKind: 'practice',
          source: 'Lecture 9 (Worked 3D Essay)',
          type: 'essay',
          q: 'Write the 4×4 matrix for 3D rotation about the Y-axis by 90° CCW, apply it to P(1, 2, 3), and verify using Ry⁻¹.',
          promptAr: 'اكتب مصفوفة Ry(90°) بمقاس 4×4، طبّقها على (1, 2, 3)، وتحقق بالمعكوس Ryᵀ.',
          modelAnswerEn: [
            'Ry(90°) = [[0, 0, 1, 0], [0, 1, 0, 0], [-1, 0, 0, 0], [0, 0, 0, 1]] (since cos 90°=0, sin 90°=1).',
            'P\' = Ry(90°) · [1, 2, 3, 1]^T = [3, 2, -1, 1]^T -> P\'(3, 2, -1).',
            'Verify: Ry⁻¹(90°) = Ryᵀ = [[0,0,-1,0],[0,1,0,0],[1,0,0,0],[0,0,0,1]] -> maps (3,2,-1) back to (1,2,3).'
          ],
          origin: 'الفصل 5 (محاضرة 9) — الدوران حول محور Y والمعكوس المتعامد',
          whyPoints: [
            'لاحظ ثبات `y = 2` وانعكاس إشارة `sin θ` في `Ry`!'
          ]
        },
        {
          examKind: 'practice',
          source: 'Lecture 9 (Worked 3D Fixed-Point Scaling Essay)',
          type: 'essay',
          q: 'Derive the composite 4×4 matrix to scale a 3D object by (2, 3, 2) about the fixed point (1, 1, 1) and apply it to P(3, 2, 4).',
          promptAr: 'اكتب المصفوفة المركّبة 4×4 للتحجيم حول (1, 1, 1) بمعاملات (2, 3, 2) وطبّقها على (3, 2, 4).',
          modelAnswerEn: [
            'M = T(1,1,1) · S(2,3,2) · T(-1,-1,-1).',
            '4th column entries: xf(1-sx) = 1(1-2) = -1, yf(1-sy) = 1(1-3) = -2, zf(1-sz) = 1(1-2) = -1.',
            'M = [[2,0,0,-1], [0,3,0,-2], [0,0,2,-1], [0,0,0,1]].',
            'P\' = [2(3)-1, 3(2)-2, 2(4)-1, 1]^T = [5, 4, 7, 1]^T -> P\'(5, 4, 7).'
          ],
          origin: 'الفصل 5 (محاضرة 9 · سلايد 13) — التحجيم حول نقطة ثابتة 3D',
          whyPoints: [
            'للتحقق: بتطبيق `M` على النقطة الثابتة `(1, 1, 1)` نفسها تعطي `(2-1, 3-2, 2-1) = (1, 1, 1)` لم تتحرك!'
          ]
        },
        {
          examKind: 'practice',
          source: 'Lecture 10 (Slides 12–14)',
          q: 'In 3D x-shear H_x(θ), which coordinates remain unchanged and what is the equation for x\'?',
          options: [
            'x and y unchanged ; z\' = z + y cot θ',
            'y and z unchanged ; x\' = x + y cot θ',
            'y and z unchanged ; x\' = x + z sin θ',
            'x and z unchanged ; y\' = y + x cot θ'
          ],
          correct: 1,
          origin: 'الفصل 5 (محاضرة 10 · سلايد 14) — معادلات القص 3D Shear',
          whyPoints: [
            'في `3D x-shear` لا يتغير `y` ولا `z`، وتتغير `x` فقط بالمعادلة `x\' = x + y cot θ`.'
          ]
        },
        {
          examKind: 'practice',
          source: 'Lecture 10 (Slide 14)',
          q: 'In the 4×4 3D x-shear matrix H_x(θ), where is cot θ placed?',
          options: [
            'Row 2, Column 1',
            'Row 1, Column 2',
            'Row 1, Column 4',
            'Row 3, Column 2'
          ],
          correct: 1,
          origin: 'الفصل 5 (محاضرة 10 · سلايد 14) — مصفوفة H_x(θ)',
          whyPoints: [
            'مصفوفة `H_x(θ)` هي مصفوفة الوحدة `4×4` مع وضع `cot θ` في الصف 1 العمود 2 لتُضرب في `y` وتُضاف إلى `x`.'
          ]
        },
        {
          examKind: 'practice',
          source: 'Lecture 10 (Slide 14 Calculation)',
          q: 'Applying 3D x-shear with θ = 45° (cot 45° = 1) to point P(2, 3, 5) yields:',
          options: ['(2, 5, 5)', '(5, 3, 5)', '(2, 3, 8)', '(7, 3, 5)'],
          correct: 1,
          origin: 'الفصل 5 (محاضرة 10 · سلايد 14) — حساب القص 3D',
          whyPoints: [
            '`x\' = 2 + 3·cot(45°) = 2 + 3(1) = 5`، و `y\' = 3`، و `z\' = 5` ← `(5, 3, 5)`.'
          ]
        },
        {
          examKind: 'practice',
          source: 'Lecture 10 (Slide 15)',
          q: 'What is the inverse of the 3D x-shear matrix H_x(θ), and what does an x-shear followed by a z-shear represent?',
          options: [
            'H_x(1/θ) ; shear in the x-y plane',
            'H_x(-θ) ; shear in the x-z plane (y unchanged)',
            'H_x^T(θ) ; shear in the y-z plane',
            '-H_x(θ) ; rigid-body rotation'
          ],
          correct: 1,
          origin: 'الفصل 5 (محاضرة 10 · سلايد 15) — معكوس القص والقص في مستوى x-z',
          whyPoints: [
            'معكوس القص هو القص في الاتجاه المعاكس `H_x⁻¹(θ) = H_x(-θ)`، والقص في `x` ثم `z` يبقي `y` ثابتاً ويُعتبر قصاً في مستوى `x - z`.'
          ]
        },
        {
          examKind: 'practice',
          source: 'Lecture 10 (Slides 17–18)',
          q: 'When three successive 3D transformations A, then B, then C are applied to a column-vector point p, the resulting point q is:',
          options: ['q = A B C p', 'q = C B A p', 'q = B C A p', 'q = (A + B + C) p'],
          correct: 1,
          origin: 'الفصل 5 (محاضرة 10 · سلايد 18) — ترتيب تركيب التحويلات',
          whyPoints: [
            'في نظام المتجهات العمودية يُطبَّق التحويل الأقرب للنقطة (على اليمين) أولاً: `q = (C(B(Ap))) = C B A p`.'
          ]
        },
        {
          examKind: 'practice',
          source: 'Lecture 10 (Slide 20)',
          q: 'To rotate a 3D object about the z-axis passing through an arbitrary fixed point p_f, what is the composite 4×4 matrix?',
          options: [
            'M = T(-p_f) · R3_z(θ) · T(p_f)',
            'M = T(p_f) · R3_z(θ) · T(-p_f)',
            'M = R3_z(θ) · T(p_f) · T(-p_f)',
            'M = T(p_f) · T(-p_f) · R3_z(θ)'
          ],
          correct: 1,
          origin: 'الفصل 5 (محاضرة 10 · سلايد 20) — الدوران حول نقطة ثابتة',
          whyPoints: [
            'أولاً `T(-p_f)` لنقل النقطة للأصل (على اليمين)، ثم `R3_z(θ)`، ثم `T(p_f)` للإعادة (على اليسار).'
          ]
        },
        {
          examKind: 'practice',
          source: 'Lecture 10 (Slide 27)',
          q: 'In the composite matrix T(tx, ty, tz) · R3_z(θ) · T(-tx, -ty, -tz), what are the entries of Row 3?',
          options: ['[0, 1, 0, 0]', '[0, 0, 1, tz]', '[0, 0, 1, 0]', '[0, 0, 1, -tz]'],
          correct: 2,
          origin: 'الفصل 5 (محاضرة 10 · سلايد 27) — تصحيح خطأ سلايد 24',
          whyPoints: [
            'في دوران `Z` يظل `z` ثابتاً و `-tz + tz = 0`، لذا الصف 3 هو `[0, 0, 1, 0]` (سلايد 24 فيها خطأ مطبعي صُحّح في سلايد 27).'
          ]
        },
        {
          examKind: 'practice',
          source: 'Lecture 10 (Slides 28–29 Swap Alert)',
          q: 'In the composite 3D rotation matrix about the Y-axis through general point (xg, yg, zg), which row is [0, 1, 0, 0] and what is Row 1 Column 4?',
          options: [
            'Row 1 is [0, 1, 0, 0] ; Row 1 Col 4 is 0',
            'Row 2 is [0, 1, 0, 0] ; Row 1 Col 4 is -xg cos θ - zg sin θ + xg',
            'Row 2 is [0, 1, 0, 0] ; Row 1 Col 4 is -xg cos θ + zg sin θ + xg',
            'Row 3 is [0, 1, 0, 0] ; Row 1 Col 4 is -tx cos θ + ty sin θ + tx'
          ],
          correct: 1,
          origin: 'الفصل 5 (محاضرة 10 · سلايد 29) — فخ تبديل عنوان سلايد 28 و 29',
          whyPoints: [
            'في دوران `Y`: الصف 2 هو `[0, 1, 0, 0]` (`y` ثابتة)، والصف 1 من `R3_y` هو `[cos θ, 0, +sin θ]`، فعند الضرب في `[-xg, -yg, -zg, 1]^T` وإضافة `xg` ينتج `-xg cos θ - zg sin θ + xg`.'
          ]
        },
        {
          examKind: 'practice',
          source: 'Lecture 10 (Slide 25 Exercise — Full Essay)',
          type: 'essay',
          q: 'Derive the composite 4×4 matrices for 3D rotation about the x-axis and y-axis with general rotation point (a, b, c).',
          promptAr: 'حل تمرين سلايد 25: اشتق المصفوفتين المركّبتين 4×4 للدوران حول محور X وحول محور Y بالنسبة للنقطة العامة (a, b, c).',
          modelAnswerEn: [
            'Formula: M = T(a, b, c) · R3(θ) · T(-a, -b, -c). First multiply T(a,b,c) · R3(θ) (places a, b, c into col 4), then multiply by T(-a,-b,-c).',
            'X-axis M_x: Row1=[1, 0, 0, 0], Row2=[0, cosθ, -sinθ, -b cosθ + c sinθ + b], Row3=[0, sinθ, cosθ, -b sinθ - c cosθ + c], Row4=[0, 0, 0, 1].',
            'Y-axis M_y: Row1=[cosθ, 0, sinθ, -a cosθ - c sinθ + a], Row2=[0, 1, 0, 0], Row3=[-sinθ, 0, cosθ, a sinθ - c cosθ + c], Row4=[0, 0, 0, 1].'
          ],
          origin: 'الفصل 5 (محاضرة 10 · سلايد 25 و 28 و 29) — تمرين الاشتقاق المتوقع',
          whyPoints: [
            'تذكر تنبيه السلايدات: سلايد 28 فيها اشتقاق محور `X` وسلايد 29 فيها اشتقاق محور `Y` (العنوانان مبدّلان في الـ PDF)!'
          ]
        },
        {
          examKind: 'practice',
          source: 'Lecture 10 (Worked 3D Fixed-Point Z-Rotation & Shear Essay)',
          type: 'essay',
          q: 'Rotate point P(3, 1, 5) by 90° CCW about the z-axis passing through fixed point (1, 1, 2), then apply 3D x-shear H_x(45°) to the result.',
          promptAr: 'دوّر النقطة P(3, 1, 5) بزاوية 90° حول محور Z المار بالنقطة (1, 1, 2)، ثم طبّق على الناتج قص 3D في اتجاه X بزاوية 45°.',
          modelAnswerEn: [
            'Step 1 (Fixed-Point Z-Rotation at (1,1,2) with cos90°=0, sin90°=1): Col4 = [-1(0)+1(1)+1, -1(1)-1(0)+1, 0, 1]^T = [2, 0, 0, 1]^T.',
            'M_z = [[0,-1,0,2], [1,0,0,0], [0,0,1,0], [0,0,0,1]] -> P1 = M_z · [3,1,5,1]^T = [-1+2, 3, 5, 1]^T = (1, 3, 5).',
            'Step 2 (3D x-Shear H_x(45°), cot 45° = 1): x" = 1 + 3(1) = 4, y" = 3, z" = 5 -> P" = (4, 3, 5).'
          ],
          origin: 'الفصل 5 (محاضرة 10 · سلايدات 14 و 27) — مسألة مركّبة شاملة',
          whyPoints: [
            'لاحظ ثبات `z = 5` في الخطوتين لأن دوران `Z` والـ `x-shear` لا يغيّران قيمة `z`!'
          ]
        }
      ]
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
