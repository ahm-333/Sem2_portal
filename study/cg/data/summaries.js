/* ============================================================================
   Comprehensive Eye-Comfort Summaries for Computer Graphics (CS222)
   Every single topic across Lectures 1–5 (186 Slides) + Midterm 2025
   Strictly structured as clean, airy, stacked vertical points — ZERO clumping
   ============================================================================ */
(function (root) {
  'use strict';

  root.CG_SUMMARY_ORDER = ['1', '2', '3', '4', '6', '7', '11', '12', '13', '8', '9', '10'];

  root.CG_SUMMARIES = {
    /* ========================================================================
       SUMMARY 1 — CHAPTER 1: INTRODUCTION & IMAGING SYSTEMS (58 SLIDES)
       ======================================================================== */
    '1': {
      id: '1',
      badgeCode: 'CS222 · CH1 SUMMARY',
      shortTab: 'الفصل 1 · المقدمة',
      shortTitle: 'ملخص الفصل الأول — مقدمة في الرسم بالحاسوب',
      kicker: 'الملخص الشامل للمحاضرة الأولى (Chapter 1)',
      title: 'مقدمة في الرسم بالحاسوب، نظام الرسوميات، الكاميرا والعين البشرية',
      leadPoints: [
        'يغطي كل أفكار الـ 58 سلايد سطر بسطر من غير أي اختصار مخل.',
        'يشمل التطبيقات الأربعة، مشاكل التصميم، نموذج `WIMP`، ومعمارية نظام الرسوميات والـ `Frame Buffer`.',
        'يشمل شاشات `CRT`، الضوء والطيف المرئي، الكاميرا المثقوبة، العين البشرية، وواجهات البرمجة ثلاثية الأبعاد (`3D APIs`).'
      ],
      slidesCount: '58 سلايد',
      readTime: '8 دقائق',
      lessonUrl: 'lesson.html?lecture=1',
      roadmap: [
        {
          title: 'تطبيقات الرسم بالحاسوب الأربعة (Slides 3–25)',
          points: [
            '1) عرض المعلومات (`Display of Information`): الخرائط، الأشعة الطبية، والتصوير العلمي (`Scientific Visualization`).',
            '2) التصميم الهندسي (`Design / CAD`): عملية تكرارية (`Iterative`) بتتعامل مع مشاكل `Overdetermined` و `Underdetermined`.',
            '3) المحاكاة والرسوم المتحركة (`Simulation & Animation`): محاكي الطيران، الألعاب في الزمن الحقيقي، وأفلام المؤثرات.',
            '4) واجهات المستخدم (`User Interfaces / GUI`): نموذج `WIMP` وأنواع الأيقونات الخمسة ومتصفحات الإنترنت.'
          ]
        },
        {
          title: 'معمارية نظام الرسوميات والبكسلات (Slides 26–37)',
          points: [
            'النظام بيتكون من 6 عناصر أساسية: الإدخال، المعالج (`CPU`)، معالج الرسوميات (`GPU`)، الذاكرة، مخزن الإطار (`Frame Buffer`)، وأجهزة الإخراج.',
            'الصورة بتتخزّن كمصفوفة بكسلات (`Pixels`) بدقة (`Resolution`) وعمق لون (`Depth`) من `1-bit` لحد `24-bit True Color`.',
            'أجهزة الإخراج مثل شاشات الـ `CRT` (المسح المتشابك مقابل المتتابع) وأجهزة الإدخال الفيزيائية.'
          ]
        },
        {
          title: 'تكوين الصورة والضوء والطيف الكهرومغناطيسي (Slides 38–44)',
          points: [
            'الصورة الفيزيائية والاصطناعية محتاجة كيانين أساسيين: الجسم (`Object`) والمشاهد (`Viewer`)، ومعاهم مصدر ضوء (`Light Source`).',
            'الضوء هو جزء صغير من الطيف الكهرومغناطيسي يقع بين `350 nm` و `780 nm`.'
          ]
        },
        {
          title: 'الكاميرا المثقوبة والعين البشرية (Slides 45–54)',
          points: [
            'الكاميرا المثقوبة بتكوّن صورة مقلوبة وعمق مجال لا نهائي (`Infinite Depth of Field`)، وتُعرّف بـ 4 مواصفات.',
            'العين البشرية شغّالة ككاميرا طبيعية: فيها `Rods` للرؤية الليلية (أبيض وأسود) و `Cones` لـ 3 ألوان (`R, G, B`).'
          ]
        },
        {
          title: 'نموذج الكاميرا الاصطناعية وواجهات البرمجة (Slides 55–58)',
          points: [
            'في الكمبيوتر بنحط مستوى الصورة قدام مركز الإسقاط عشان الصورة تطلع معدولة.',
            'أي مكتبة `3D API` (مثل `OpenGL`) بتوصف المشهد بـ 4 عناصر: الأجسام، المشاهد، الإضاءة، وخواص الخامات.'
          ]
        }
      ],
      concepts: [
        {
          term: '1. Computer Graphics vs Image Processing',
          tag: 'Slide 3 · أساسي',
          enPoints: [
            'Computer Graphics: deals with all aspects of creating/synthesizing images with a computer from geometric models.',
            'Image Processing: takes existing images as input to analyze, enhance, or extract information from them.',
            'They are opposite directions: Models -> Image (CG) vs Image -> Enhanced Image / Data (IP).'
          ],
          arPoints: [
            'الرسم بالحاسوب (`Computer Graphics`): تبدأ بأرقام ومعادلات هندسية وتطلّع صورة جديدة.',
            'معالجة الصور (`Image Processing`): تبدأ بصورة موجودة بالفعل وتحسّنها أو تستخرج منها معلومات.',
            'افتكرهم دايماً: الاتنين عكس بعض تماماً في المدخلات والمخرجات.'
          ]
        },
        {
          term: '2. The 4 Application Areas of Computer Graphics',
          tag: 'Slides 4–25 · سؤال كلاسيكي',
          enPoints: [
            '1) Display of Information: maps, charts, medical imaging (CT/MRI), and Scientific Visualization.',
            '2) Design (CAD): architecture, mechanical parts, VLSI circuits — an iterative process.',
            '3) Simulation & Animation: real-time flight simulators, virtual reality (VR), video games, movies.',
            '4) User Interfaces (GUI): graphical windows, icons, menus, pointers (WIMP), web browsers.'
          ],
          arPoints: [
            'عرض المعلومات والتصوير العلمي: تحويل البيانات والخرائط والأشعة الطبية لرسوم واضحة للعين.',
            'التصميم الهندسي (`CAD`): تصميم المباني والقطع الميكانيكية وشرائح الكمبيوتر بعملية تكرارية (`Iterative`).',
            'المحاكاة والأنيميشن: محاكيات الطيران والألعاب والأفلام؛ بتزود الأمان وتقلل تكلفة التدريب.',
            'واجهات المستخدم (`GUI`): النوافذ والأيقونات والقوائم والماوس (`WIMP`) ومتصفحات الإنترنت.'
          ]
        },
        {
          term: '3. Design Problems: Overdetermined vs Underdetermined',
          tag: 'Slide 10 · موضع امتحان',
          enPoints: [
            'Overdetermined problem: has too many constraints -> NO solution exists.',
            'Underdetermined problem: has too few constraints -> INFINITE (many) solutions exist.',
            'Real-world design problems are usually underdetermined, so designers iterate visually to pick the best design.'
          ],
          arPoints: [
            'القيود والشروط كتيرة ومتعارضة لدرجة إن **مفيش ولا حل** يرضيهم كلهم (صفر حلول).',
            'القيود مرنة ففي **حلول كتير جداً** تنفع تحقق المطلوب.',
            'عشان أغلب مشاكل الواقع `Underdetermined`، المهندس بيجرّب كذا تصميم ويختار أحسن وأوفر واحد.'
          ]
        },
        {
          term: '4. WIMP Model & The 5 Types of GUI Icons',
          tag: 'Slides 18–25 · موضع امتحان',
          enPoints: [
            'WIMP stands for: Windows, Icons, Menus, and Pointing device (mouse/touchpad).',
            '5 Icon Types: (1) Program, (2) Object, (3) Menu, (4) Check-Box, (5) Spinner.'
          ],
          arPoints: [
            'اختصار `WIMP`: نوافذ (`Windows`) + أيقونات (`Icons`) + قوائم (`Menus`) + جهاز تأشير (`Pointing device`).',
            'أنواع الأيقونات الخمسة في السلايد: `Program` (تفتح برنامج)، `Object` (ملف/فولدر)، `Menu` (قائمة أوامر)، `Check-Box` (صح/غلط)، و `Spinner` (أسهم لتزويد وتقليل الأرقام).'
          ]
        },
        {
          term: '5. Graphics System Elements (CPU, GPU & Frame Buffer)',
          tag: 'Slides 27–33 · هام جداً',
          enPoints: [
            'Main Elements: Input devices, Central Processing Unit (CPU), Graphics Processing Unit (GPU), Memory, Frame Buffer, Output devices.',
            'Frame Buffer: dedicated memory storing the 2D array of Pixels (Picture Elements) displayed on screen.',
            'Resolution: number of pixels in the frame buffer (Width × Height).',
            'Depth (Precision): number of bits stored per pixel — determines how many colors can be displayed.',
            'Rasterization (Scan Conversion): converting geometric primitives into discrete pixels in the frame buffer.'
          ],
          arPoints: [
            'المكونات الستة لأي نظام رسوميات: أجهزة إدخال + `CPU` + `GPU` + ذاكرة + `Frame Buffer` + شاشة إخراج.',
            'مخزن الإطار (`Frame Buffer`): ذاكرة مخصوصة بتخزّن شبكة البكسلات اللي هتظهر على الشاشة.',
            'الدقة (`Resolution`): عدد البكسلات الكلي في الشاشة (العرض × الارتفاع).',
            'عمق اللون (`Depth`): عدد البتات لكل بكسل — `1-bit` يدي لونين، `8-bit` يدي 256، و `24-bit` يدي 16.7 مليون لون.',
            'عملية الـ `Rasterization`: تحويل الأشكال الهندسية (خطوط ومضلعات) لبكسلات متلوّنة جوه الـ `Frame Buffer`.'
          ]
        },
        {
          term: '6. Output Devices (CRT) & Input Devices',
          tag: 'Slides 34–36 · الشاشات',
          enPoints: [
            'CRT (Cathode-Ray Tube): electron gun shoots beams through deflection coils onto a phosphor-coated screen.',
            'Refresh Rate: must be ≥ 60 Hz (typically 60–85 Hz) so the human eye sees a steady image without flicker.',
            'Non-Interlaced (Progressive): scans every line sequentially; Interlaced: scans odd lines then even lines.',
            'Color CRT uses 3 electron guns (R, G, B), RGB phosphor triads, and a Shadow Mask.',
            'Input devices: Mouse, Keyboard, Joystick, Trackball, Data Tablet, Light Pen, Scanner.'
          ],
          arPoints: [
            'شاشة الـ `CRT`: مدفع إلكتروني بيطلق شعاع يتوجّه بملفات انحراف ويخبط في الفسفور فالشاشة تنوّر.',
            'معدل التحديث (`Refresh Rate`): لازم يكون `60 Hz` على الأقل عشان الصورة تثبت وما ترعشّش (`Flicker`).',
            'المسح المتتابع (`Progressive`) بيمسح كل السطور ورا بعض، أما المتشابك (`Interlaced`) فيمسح الفردي ثم الزوجي.',
            'الـ `CRT` الملوّنة فيها 3 مدافع (`R, G, B`) وقناع ظل (`Shadow Mask`) عشان كل لون يخبط في الفسفور بتاعه بس.',
            'أجهزة الإدخال زي الماوس والكيبورد والجويستيك والتراك بول ولوح الرسم لتحديد الأماكن على الشاشة.'
          ]
        },
        {
          term: '7. Image Formation, Light & Visible Spectrum',
          tag: 'Slides 38–44 · الفيزياء',
          enPoints: [
            'Two independent entities in image formation: Objects (exist in 3D space) and Viewer (camera/eye forming a 2D image).',
            'Light sources illuminate objects; surface material properties determine reflection, absorption, and color.',
            'Light is electromagnetic radiation with wavelengths between 350 nm (violet/blue) and 780 nm (red).'
          ],
          arPoints: [
            'أي صورة بتحتاج كيانين مستقلين: الجسم (`Object`) في الفراغ + المشاهد (`Viewer`) اللي بيشوفه.',
            'مصدر الضوء بينوّر الجسم، وخامة السطح هي اللي بتحدد قد إيه ضوء هينعكس وقد إيه هيمتص.',
            'الضوء المرئي للعين البشرية مدى ضيق جداً من الطيف: من `350 nm` (البنفسجي) لحد `780 nm` (الأحمر).'
          ]
        },
        {
          term: '8. Pinhole Camera & The 4 Camera Specifications',
          tag: 'Slides 46–51 · موضع امتحان',
          enPoints: [
            'Pinhole Camera: light-tight box with a tiny aperture (Center of Projection — COP).',
            'Properties: image is INVERTED on the back film plane; Infinite Depth of Field (everything is in focus); very dim light.',
            '4 Camera Specifications: (1) Position (COP), (2) Orientation (direction & up vector), (3) Focal length d, (4) Film plane size (w × h).'
          ],
          arPoints: [
            'في الكاميرا المثقوبة الصورة بتطلع **مقلوبة**، وكل الأجسام القريبة والبعيدة بتطلع في الفوكاس (`Infinite Depth of Field`).',
            'عيبها الوحيد إن الثقب صغير جداً فبيدخّل ضوء قليل، ولو وسّعناه الصورة بتغبّش (`Blur`).',
            'احفظ الـ 4 مواصفات للكاميرا: الموضع (`Position`)، الاتجاه (`Orientation`)، البعد البؤري (`d`)، وحجم الفيلم (`w × h`).'
          ]
        },
        {
          term: '9. Human Visual System (Rods vs Cones)',
          tag: 'Slides 52–54 · موضع امتحان',
          enPoints: [
            'The eye acts like a camera: Lens focuses light onto the Retina at the back.',
            'Rods: monochromatic (black & white), sensitive to low-level light (night vision).',
            'Cones: color vision in bright light; 3 types sensitive to Short (Blue), Medium (Green), and Long (Red) wavelengths.',
            'Trichromatic theory: 3 cone types explain why 3 primary colors (R, G, B) suffice for computer displays.'
          ],
          arPoints: [
            'العين شغالة زي الكاميرا بالظبط: العدسة بتجمّع الضوء وتكوّن الصورة على الشبكية (`Retina`).',
            'العصي (`Rods`): مسؤولة عن الرؤية الليلية والإضاءة الضعيفة وبتشوف أبيض وأسود بس.',
            'المخاريط (`Cones`): مسؤولة عن الألوان في النور، وفيه منها 3 أنواع للأحمر والأخضر والأزرق.',
            'عشان عندنا 3 أنواع مخاريط بس، أي شاشة كمبيوتر بتكتفي بـ 3 ألوان أساسية (`R, G, B`) لتوليد كل الألوان!'
          ]
        },
        {
          term: '10. Synthetic Camera Model & 3D Graphics API',
          tag: 'Slides 55–58 · موضع امتحان',
          enPoints: [
            'Synthetic Camera places the projection plane IN FRONT of the Center of Projection so the image is UPRIGHT (not inverted).',
            'Uses a Clipping Window (rectangle) on the projection plane to limit what is visible.',
            'Any 3D API (e.g. OpenGL) specifies 4 elements: (1) Objects, (2) Viewer, (3) Light Sources, (4) Material Properties.'
          ],
          arPoints: [
            'في الكاميرا الاصطناعية بنحط مستوى الصورة قدام نقطة الإسقاط عشان الصورة تطلع **معدولة** مش مقلوبة.',
            'بنستخدم نافذة قص (`Clipping Window`) عشان نحدد إيه الجزء اللي هيبان من المشهد ونرمي الباقي.',
            'أي مكتبة `3D API` (زي `OpenGL`) بتوصف المشهد بـ 4 حاجات: الأجسام، المشاهد، الإضاءة، وخامة السطح.'
          ]
        }
      ],
      comparisons: [
        {
          title: 'مقارنة شاملة: Computer Graphics مقابل Image Processing',
          headers: ['وجه المقارنة', 'Computer Graphics', 'Image Processing'],
          rows: [
            ['المدخلات', ['نماذج هندسية ومعادلات (`3D/2D Models`)'], ['صورة رقمية موجودة بالفعل']],
            ['المخرجات', ['صورة جديدة مولّدة (`Synthesized Image`)'], ['صورة محسّنة أو معلومات مستخرجة']],
            ['الهدف', ['بناء وتوليد الصور (`Synthesis`)'], ['تحليل وتحسين الصور (`Analysis`)']]
          ]
        },
        {
          title: 'مقارنة شاملة: خلايا العين Rods مقابل Cones',
          headers: ['وجه المقارنة', 'Rods (العصوية)', 'Cones (المخروطية)'],
          rows: [
            ['الألوان', 'أحادي اللون (أبيض وأسود)', 'رؤية الألوان (`Red, Green, Blue`)'],
            ['الإضاءة', 'الضوء الخافت (الرؤية الليلية)', 'الضوء الساطع (الرؤية النهارية)'],
            ['الأنواع', 'نوع واحد فقط', '3 أنواع (`S / Blue`, `M / Green`, `L / Red`)']
          ]
        },
        {
          title: 'مقارنة شاملة: Pinhole Camera مقابل Synthetic Camera',
          headers: ['وجه المقارنة', 'Pinhole Camera (الفيزيائية)', 'Synthetic Camera (الحاسوبية)'],
          rows: [
            ['موضع مستوى الصورة', 'خلف مركز الإسقاط (`z = -d`)', 'أمام مركز الإسقاط (`z = +d`)'],
            ['اتجاه الصورة الناتجة', 'مقلوبة (`Inverted`)', 'معدولة (`Upright`)'],
            ['حدود الرؤية', 'جدران الصندوق الخلفية (`w × h`)', 'نافذة القص (`Clipping Window`)']
          ]
        }
      ],
      formulas: [
        {
          title: '1. حساب حجم مخزن الإطار (Frame Buffer Size)',
          lines: [
            'Size (bits)  = Width × Height × Depth',
            'Size (bytes) = Width × Height × (Depth / 8)',
            'Size (MB)    = Size (bytes) / (1024 × 1024)'
          ],
          steps: [
            'الخطوة 1: اضرب العرض (`Width`) في الارتفاع (`Height`) عشان تجيب إجمالي عدد البكسلات.',
            'الخطوة 2: حوّل عمق اللون من `bits` لـ `bytes` بالقسمة على `8` (مثلاً `24-bit = 3 bytes`).',
            'الخطوة 3: اقسم على `1024 × 1024` عشان تحوّل لـ `MB`.',
            'مثال محلول: شاشة `1024 × 768` بعمق `24-bit` ← `1024 × 768 × 3 / (1024 × 1024) = (768 × 3) / 1024 = 2.25 MB`.'
          ]
        },
        {
          title: '2. عدد الألوان المتاحة حسب عمق البت (Bit Depth)',
          lines: [
            'Number of Colors = 2^k   (where k = bits per pixel)',
            '1-bit  -> 2^1  = 2 colors (Black & White)',
            '8-bit  -> 2^8  = 256 colors',
            '24-bit -> 2^24 = 16,777,216 colors (Full / True Color: 8R + 8G + 8B)'
          ],
          steps: [
            'كل ما تزوّد `1 bit` للبكسل، عدد الألوان بيتضاعف (`× 2`).',
            'نظام `24-bit` بيخصص `1 byte` للأحمر، `1 byte` للأخضر، و `1 byte` للأزرق.'
          ]
        },
        {
          title: '3. معادلات إسقاط الكاميرا المثقوبة وزاوية الرؤية (Pinhole Projection & FOV)',
          lines: [
            'x_p = -x / (z / d) = -(x · d) / z',
            'y_p = -y / (z / d) = -(y · d) / z',
            'z_p = -d',
            'Field of View (θ) = 2 · tan⁻¹(h / 2d)'
          ],
          steps: [
            'الإشارة السالبة في `x_p` و `y_p` معناها إن الصورة بتطلع مقلوبة.',
            'القسمة على `z` هي سبب إن الأجسام الأبعد تبان أصغر (`Perspective Foreshortening`).',
            'لو كبّرت البعد البؤري `d` زاوية الرؤية `θ` بتضيق (زي الزووم `Zoom In`).'
          ]
        },
        {
          title: '4. مدى الطيف المرئي للعين البشرية',
          lines: [
            'Visible Spectrum: 350 nm (Violet/Blue) ---> 780 nm (Red)',
            'Blue ≈ 450 nm   |   Green ≈ 550 nm   |   Red ≈ 650 nm'
          ],
          steps: [
            'الرقم ده موضع سؤال اختيارات مضمون: `350 nm` إلى `780 nm`.',
            'الأحمر أطول موجة مرئية وأقل طاقة فوتون؛ الأزرق/البنفسجي أقصر موجة وأعلى طاقة فوتون.'
          ]
        }
      ],
      traps: [
        {
          title: 'فخ التحويل من Bit إلى Byte في مسائل Frame Buffer',
          badge: 'فخ حسابي',
          points: [
            'الغلطة الشائعة: ضرب `Width × Height × 24` مباشرة واعتبار الناتج بالـ `Bytes`!',
            'الصحيح: اقسم `24 / 8 = 3 Bytes` الأول، وبعدين اقسم على `1024 × 1024` عشان تجيب الـ `MB`.'
          ]
        },
        {
          title: 'خطأ مطبعي في سلايد 47 (معادلة الكاميرا المثقوبة)',
          badge: 'تصحيح سلايد 47',
          points: [
            'في بعض نسخ سلايد 47 معادلة `y_p` بتتكتب ناقصة إشارة السالب أو مكتوبة `x` بدل `y`.',
            'الصحيح رياضياً من تشابه المثلثات: `x_p = -x / (z/d)` و `y_p = -y / (z/d)` و `z_p = -d`.'
          ]
        },
        {
          title: 'فخ Overdetermined مقابل Underdetermined',
          badge: 'فخ نظري',
          points: [
            '`Overdetermined` = قيود زيادة عن اللزوم ← **لا يوجد حل** (`No solution`).',
            '`Underdetermined` = قيود قليلة ← **حلول لا نهائية** (`Infinite solutions`)، وده حال أغلب مشاكل التصميم.'
          ]
        },
        {
          title: 'فخ سبب استخدام 3 ألوان أساسية فقط',
          badge: 'سؤال ذكي',
          points: [
            'السبب مش إن الضوء مكون من 3 ألوان بس — الضوء طيف متصل!',
            'السبب الحقيقي هو إن شبكية العين البشرية فيها **3 أنواع فقط من الخلايا المخروطية (`Cones`)**.'
          ]
        }
      ],
      examQA: [
        {
          source: 'سؤال كلاسيكي مضمون',
          q: 'List the four major application areas of Computer Graphics.',
          answer: '1) Display of Information, 2) Design (CAD), 3) Simulation and Animation, 4) User Interfaces (GUI).',
          whyPoints: [
            'دي العناوين الرئيسية الأربعة اللي مبنية عليها المحاضرة الأولى بالكامل.',
            'احفظ أسماءهم بالإنجليزي لأنها بتيجي سؤال عدّد أو اختيارات.'
          ]
        },
        {
          source: 'سؤال تصميم متكرر',
          q: 'What is the difference between an overdetermined and an underdetermined design problem?',
          answer: 'Overdetermined has too many constraints (no solution); Underdetermined has too few constraints (infinite solutions).',
          whyPoints: [
            'مشاكل التصميم الهندسي عادةً `Underdetermined`، ولذلك نحتاج عملية تصميم تكرارية (`Iterative`).'
          ]
        },
        {
          source: 'سؤال واجهات WIMP',
          q: 'What does the acronym WIMP stand for in graphical user interfaces?',
          answer: 'Windows, Icons, Menus, and Pointing devices (Pointers).',
          whyPoints: [
            'ده النموذج القياسي اللي مبنية عليه أنظمة التشغيل الحديثة زي ويندوز وماك.'
          ]
        },
        {
          source: 'سؤال حسابي مضمون',
          q: 'Calculate the size in MB of a 1024 × 768 Frame Buffer with 24-bit True Color depth.',
          answer: '2.25 MB',
          whyPoints: [
            'العمق بالبايت = `24 / 8 = 3 bytes`.',
            'الحجم بالبايت = `1024 × 768 × 3`.',
            'بالقسمة على `1024 × 1024` يطلع `(768 × 3) / 1024 = 2.25 MB`.'
          ]
        },
        {
          source: 'سؤال العين البشرية',
          q: 'Which photoreceptors in the human retina are responsible for color vision, and which are responsible for night/low-light vision?',
          answer: 'Cones (3 types: R, G, B) for color vision in bright light; Rods (monochromatic) for low-light/night vision.',
          whyPoints: [
            'اربطها بسهولة: `Cones` تبدأ بحرف `C` زي `Color`!'
          ]
        },
        {
          source: 'سؤال واجهات 3D API',
          q: 'What are the four basic elements specified in a 3D graphics API (such as OpenGL)?',
          answer: 'Objects, Viewer (Camera), Light Sources, and Material Properties.',
          whyPoints: [
            'المكونات الأربعة دي هي ترجمة نموذج الكاميرا الاصطناعية (`Synthetic Camera Model`) إلى دوال برمجية.'
          ]
        }
      ]
    },

    /* ========================================================================
       SUMMARY 2 — CHAPTER 2: BASIC CONCEPTS & COLOR MODELS (42 SLIDES)
       ======================================================================== */
    '2': {
      id: '2',
      badgeCode: 'CS222 · CH2 SUMMARY',
      shortTab: 'الفصل 2 · المفاهيم والألوان',
      shortTitle: 'ملخص الفصل الثاني — المفاهيم الأساسية والألوان',
      kicker: 'الملخص الشامل للمحاضرة الثانية (Chapter 2)',
      title: 'مجموعات الدوال السبعة، البدائيات والمضلعات، النصوص، ونظم الألوان',
      leadPoints: [
        'يغطي كل الـ 42 سلايد بتفصيل واضح وسطور منفصلة تحت بعضها.',
        'يشمل فكرة الصندوق الأسود (`Black Box`) ومجموعات الدوال السبعة بالكامل مع الفرق بين `What` و `How`.',
        'يشمل تصنيف البدائيات، المضلعات البسيطة والمحدبة والتثليث (`Triangulation`)، النصوص (`Stroke` و `Raster`)، المنحنيات، ونظم الألوان (`RGB`, `CMY/CMYK`, `Alpha`) وأسئلة ميدتيرم 2025.'
      ],
      slidesCount: '42 سلايد',
      readTime: '8 دقائق',
      lessonUrl: 'lesson.html?lecture=2',
      roadmap: [
        {
          title: 'نظام الرسوميات كصندوق أسود ومجموعات الدوال السبعة (Slides 3–11)',
          points: [
            'نظام الرسوميات بيتعامل كـ `Black Box`: بتديله مدخلات (دوال + إحداثيات + مدخلات مستخدم) فيطلعلك صورة.',
            'دوال أي مكتبة رسوميات متقسمة لـ 7 مجموعات رئيسية: `Primitive`, `Attribute`, `Viewing`, `Transformation`, `Input`, `Control`, `Query`.'
          ]
        },
        {
          title: 'البدائيات والمضلعات والتثليث (Slides 12–23)',
          points: [
            'البدائيات نوعين: هندسية (`Geometric`: نقط وخطوط ومضلعات) ونقطية (`Raster`: مصفوفات بكسلات و `Bitmaps`).',
            'المضلع عشان يترسم صح لازم يكون بسيط (`Simple`) ومحدب (`Convex`) ومسطح (`Flat`) — وأضمن حل هو التثليث (`Triangulation`).'
          ]
        },
        {
          title: 'النصوص والمنحنيات والخصائص (Slides 24–31)',
          points: [
            'النصوص نوعين: متجهي (`Stroke / PostScript`) بيتكبر بنعومة، ونقطي (`Raster / Bitmap`) سريع بالـ `BitBLT` لكنه يبكسل بالـ `Pixel Replication`.',
            'الكائنات المنحنية بتترسم بطريقتين: معادلات رياضية دقيقة أو تقريبها بمضلعات صغيرة (`Tessellation`).',
            'الخصائص (`Attributes`) بتحدد شكل الرسم: اللون، سمك الخط، النمط المتقطع، ونمط التعبئة.'
          ]
        },
        {
          title: 'الألوان، RGB، CMY/CMYK، وشفافية Alpha (Slides 32–42)',
          points: [
            'الشاشات تستخدم `RGB` الجمعي (`Additive`: تقاطعهم أبيض) وبتتخزن في `3 Buffers` منفصلة (`24-bit = 16.7M colors`).',
            'الطابعات تستخدم `CMY/CMYK` الطرحي (`Subtractive`: تقاطعهم أسود) كنظام مزدوج (`Dual`) للـ `RGB`.',
            'قناة `Alpha` الرابعة (`RGBA`) بتتحكم في العتامة (`α = 1`) والشفافية (`α = 0`) ودمج الألوان (`Blending`).'
          ]
        }
      ],
      concepts: [
        {
          term: '1. Graphics System as a Black Box',
          tag: 'Slides 3–4',
          enPoints: [
            'A graphics system is viewed as a Black Box defined by its API (Application Programming Interface).',
            'Inputs: Function calls (primitives, attributes, camera, transforms) + User input devices.',
            'Output: Rendered 2D image on the display device.'
          ],
          arPoints: [
            'المبرمج بيتعامل مع نظام الرسوميات كصندوق أسود عبر الـ `API` من غير ما يشغل باله بتفاصيل الهاردوير.',
            'المدخلات: استدعاءات الدوال (أشكال، ألوان، كاميرا، تحويلات) + مدخلات المستخدم من الماوس والكيبورد.',
            'المخرج النهائي: صورة `2D` مرسومة وجاهزة للعرض على الشاشة.'
          ]
        },
        {
          term: '2. The 7 Groups of Graphics Functions',
          tag: 'Slides 5–11 · ميدتيرم 2025 Q9',
          enPoints: [
            '1) Primitive Functions: define WHAT low-level objects the system can display (points, lines, polygons).',
            '2) Attribute Functions: govern HOW primitives appear (color, line style, fill pattern).',
            '3) Viewing Functions: specify camera position, orientation, lens, and clipping.',
            '4) Transformation Functions: move, rotate, and scale objects (Translate, Rotate, Scale).',
            '5) Input Functions: read interactive devices (mouse, keyboard, joystick).',
            '6) Control Functions: communicate with the window system, initialize displays, and handle errors.',
            '7) Query Functions: retrieve information about hardware capabilities and current system state.'
          ],
          arPoints: [
            'دوال البدائيات (`Primitive`): بتحدد **إيه** اللي هيترسم (`WHAT`) زي النقط والخطوط والمضلعات.',
            'دوال الخصائص (`Attribute`): بتحدد الشكل هيظهر **إزاي** (`HOW`) زي اللون والسمك والنمط.',
            'دوال الرؤية (`Viewing`): بتحدد مكان الكاميرا وزاوية المشاهدة والقص.',
            'دوال التحويلات (`Transformation`): بتحرك الأجسام وتدوّرها وتكبّرها أو تصغّرها.',
            'دوال الإدخال (`Input`): بتقرأ تفاعل المستخدم من الماوس والكيبورد والجويستيك.',
            'دوال التحكم (`Control`): بتتواصل مع نظام النوافذ وتهيّئ البرنامج وتعالج الأخطاء (سؤال ميدتيرم 2025!).',
            'دوال الاستعلام (`Query`): بتسأل النظام عن إمكانيات الجهاز وحالة الـ `Frame Buffer`.'
          ]
        },
        {
          term: '3. Geometric Primitives vs Raster Primitives',
          tag: 'Slides 12–15',
          enPoints: [
            'Geometric Primitives: defined by vertices in 2D/3D space (Points, Line Segments, Polylines, Polygons) — pass through the geometric pipeline.',
            'Raster Primitives: arrays of pixels (Bitmaps / Pixel Maps) copied directly into the Frame Buffer.',
            'Minimal graphics system must at least provide Primitive + Attribute functions.'
          ],
          arPoints: [
            'البدائيات الهندسية (`Geometric`): مبنية من رؤوس ونقط في الفراغ وتعدّي على التحويلات والكاميرا.',
            'البدائيات النقطية (`Raster`): مصفوفة بكسلات جاهزة بتتنسخ مباشرة جوه الـ `Frame Buffer`.',
            'أقل نظام رسوميات لازم يوفّر على الأقل دوال `Primitive` مع دوال `Attribute`.'
          ]
        },
        {
          term: '4. Polygons: Display Modes & Validity Rules',
          tag: 'Slides 16–19 · هام جداً',
          enPoints: [
            '3 ways to display a polygon: (1) Edges only (Wireframe), (2) Filled Interior (Default in OpenGL), (3) Vertices only.',
            'Simple Polygon: no two non-adjacent edges cross each other (clearly defined inside & outside).',
            'Convex Polygon: the line segment joining ANY two interior points lies completely inside the polygon.',
            'Flat (Planar) Polygon: all vertices lie in the same single geometric plane.'
          ],
          arPoints: [
            'طرق عرض المضلع التلاتة: حواف بس (`Wireframe`)، مملوء من جوه (الافتراضي)، أو رؤوس فقط.',
            'المضلع البسيط (`Simple`): أضلاعه غير المتجاورة ما تتقاطعش أبداً فله داخل وخارج واضح.',
            'المضلع المحدّب (`Convex`): أي خط توصل بيه نقطتين جواه يفضل كله جوه المضلع ما يطلعش برّه.',
            'المضلع المسطّح (`Flat`): كل رؤوسه تقع في نفس المستوى الهندسي الواحد.'
          ]
        },
        {
          term: '5. Triangulation & Recursive Triangulation',
          tag: 'Slides 20–23 · موضع امتحان',
          enPoints: [
            'Any 3 non-collinear points ALWAYS form a triangle that is guaranteed to be Simple, Convex, and Flat.',
            'Triangulation (Tessellation): subdividing complex polygons or curved surfaces (like a sphere) into triangles.',
            'Recursive Triangulation: splits a convex polygon by cutting off triangles step by step.',
            'Spheres can also be approximated using Quadrilaterals (Quads) or Triangle meshes.'
          ],
          arPoints: [
            'أي 3 نقط مش على استقامة واحدة بيعملوا مثلث بيضمن التلات شروط معاً (`Simple + Convex + Flat`)!',
            'التثليث (`Triangulation`): تقسيم أي مضلع معقد أو سطح منحني (زي الكرة) لشبكة مثلثات صغيرة.',
            'التثليث التكراري (`Recursive`): بيقص مثلث واحد كل خطوة من المضلع المحدب لحد ما يتقسم كله.',
            'ممكن كمان نقرّب سطح الكرة بمضلعات رباعية (`Quads`) أو شبكات مثلثات.'
          ]
        },
        {
          term: '6. Text Representations: Stroke vs Raster Text',
          tag: 'Slides 24–28 · مقارنة هامة',
          enPoints: [
            'Stroke Text (Vector / PostScript): characters are constructed from geometric primitives (lines and curves).',
            'Stroke Advantage: can be scaled, rotated, and transformed smoothly without quality loss.',
            'Raster Text (Bitmap Fonts): characters are stored as rectangular blocks of pixels (bitmaps).',
            'Raster Advantage: very fast rendering using Bit-Block Transfer (BitBLT) directly into the frame buffer.',
            'Raster Disadvantage: scaling up uses Pixel Replication, causing blocky/jagged distortion.'
          ],
          arPoints: [
            'النص المتجهي (`Stroke Text`): الحروف مبنية من خطوط ومنحنيات هندسية زي باقي الأشكال.',
            'ميزته: تكبّره وتدوّره براحتك ويفضل ناعم جداً من غير ما يبكسل أو يفقد جودته.',
            'النص النقطي (`Raster Text`): كل حرف متخزّن كمستطيل بكسلات جاهز (`Bitmap`).',
            'ميزته: سريع جداً في الرسم لأنه بيتنسخ ككتلة واحدة (`BitBLT`) مباشرة في الـ `Frame Buffer`.',
            'عيبه: لما تكبّره بيعمل تكرار للبكسلات (`Pixel Replication`) فبيبان مشرشر ومبكسل.'
          ]
        },
        {
          term: '7. Curved Objects & Attributes',
          tag: 'Slides 29–31',
          enPoints: [
            'Two approaches to draw curved objects: (1) Exact mathematical definitions (circles, Bezier/NURBS curves), or (2) Tessellation (approximating with many tiny line segments/triangles).',
            'Attributes depend on the primitive: Points (color, size), Lines (color, width, solid/dashed/dotted), Polygons (fill color, pattern, edge style).'
          ],
          arPoints: [
            'عشان نرسم منحنيات أو كرات عندنا طريقين: إما نرسمها بمعادلتها الرياضية الدقيقة، أو نقرّبها بقطع مستقيمة ومثلثات صغيرة جداً (`Tessellation`).',
            'الخصائص (`Attributes`) بتختلف حسب نوع الشكل اللي بترسمه (نقطة، خط، مضلع، أو نص).'
          ]
        },
        {
          term: '8. Additive Color (RGB) vs Subtractive Color (CMY / CMYK)',
          tag: 'Slides 32–40 · ميدتيرم 2025 Q11, Q12, Q16',
          enPoints: [
            'Color distribution C(λ) spans visible wavelengths 350–780 nm; matched by 3 human cone types.',
            'Additive Color (RGB): used in monitors/projectors; primaries are Red, Green, Blue; sum of all three = White.',
            'Subtractive Color (CMY/CMYK): used in printing/paper; primaries are complementary colors Cyan, Magenta, Yellow (+ Black K); sum = Black.',
            'Color Solid: 3D RGB cube where (0,0,0)=Black, (1,1,1)=White, and corners represent primary/secondary colors.',
            'Memory Storage: 3 separate color buffers (R, G, B); 8 bits per channel = 24-bit True Color ≈ 16.7 million colors.'
          ],
          arPoints: [
            'الطيف المرئي من `350` لـ `780 nm` بيتطابق مع الـ 3 أنواع مخاريط في العين البشرية.',
            'النظام الجمعي (`RGB`): للشاشات — ألوانه أحمر وأخضر وأزرق، ومجموعهم مع بعض يدي **أبيض**.',
            'النظام الطرحي (`CMY/CMYK`): للطباعة — ألوانه التكميلية سماوي وأرجواني وأصفر، ومجموعهم يدي **أسود**.',
            'المجسّم اللوني (`Color Solid`): مكعب `RGB` ثلاثي الأبعاد يبدأ من الأسود `(0,0,0)` لحد الأبيض `(1,1,1)`.',
            'في الذاكرة بيتخزّن في 3 قنوات منفصلة (`8 bits` لكل قناة) = `24-bit True Color` (حوالي `16.7` مليون لون).'
          ]
        },
        {
          term: '9. Alpha Channel (Opacity vs Transparency)',
          tag: 'Slide 41 · فخ قيم Alpha',
          enPoints: [
            'RGBA adds a 4th component α (Alpha) in range [0, 1].',
            'α = 1.0 -> Fully Opaque (completely solid, blocks everything behind it).',
            'α = 0.0 -> Fully Transparent (completely invisible).',
            '0 < α < 1 -> Semi-transparent blending (compositing glass, water, fog).'
          ],
          arPoints: [
            'نظام `RGBA` بيزوّد قناة رابعة اسمها ألفا (`α`) قيمتها بين `0` و `1` لقياس العتامة.',
            'عند `α = 1.0`: الجسم معتم بالكامل (`Fully Opaque`) وبيحجب كل اللي وراه.',
            'عند `α = 0.0`: الجسم شفاف بالكامل (`Fully Transparent`) ومش بيبان.',
            'عند `0 < α < 1`: شفافية جزئية لمزج الألوان زي الإزاز والميّة والضباب.'
          ]
        }
      ],
      comparisons: [
        {
          title: 'ملخص مجموعات دوال الرسوميات السبعة (7 Function Groups)',
          headers: ['المجموعة', 'الوظيفة الأساسية', 'كلمة مفتاحية للامتحان'],
          rows: [
            ['`Primitive`', 'تحدد **إيه** اللي هيترسم (نقط، خطوط، مضلعات)', '`WHAT` to draw'],
            ['`Attribute`', 'تحدد **إزاي** الشكل يظهر (اللون، السمك، النمط)', '`HOW` it appears'],
            ['`Viewing`', 'موضع الكاميرا واتجاهها والعدسة والقص', 'Camera & Projection'],
            ['`Transformation`', 'الإزاحة والدوران والتكبير والتصغير', 'Translate / Rotate / Scale'],
            ['`Input`', 'التعامل مع الماوس والكيبورد وأجهزة الإدخال', 'Interactive devices'],
            ['`Control`', 'التواصل مع نظام النوافذ والتهيئة ومعالجة الأخطاء', 'Windows, Init, Errors (Q9!)'],
            ['`Query`', 'قراءة خصائص وحالة الهاردوير والنظام', 'Device capabilities']
          ]
        },
        {
          title: 'مقارنة شاملة: Additive (RGB) مقابل Subtractive (CMY / CMYK)',
          headers: ['وجه المقارنة', 'Additive (RGB)', 'Subtractive (CMY / CMYK)'],
          rows: [
            ['التطبيق والأجهزة', 'الشاشات والبروجيكتور (مصادر ضوء)', 'الطابعات والورق (أسطح عاكسة تمتص الضوء)'],
            ['الألوان الأساسية', '`Red, Green, Blue`', '`Cyan, Magenta, Yellow` (+ `Black K`)'],
            ['دمج الثلاثة معاً', 'أبيض (`White`)', 'أسود (`Black`)'],
            ['غياب الثلاثة', 'أسود (`Black`)', 'أبيض (`لون الورقة`)']
          ]
        },
        {
          title: 'مقارنة شاملة: Stroke Text مقابل Raster Text',
          headers: ['وجه المقارنة', 'Stroke (Vector) Text', 'Raster (Bitmap) Text'],
          rows: [
            ['التمثيل الداخلي', 'خطوط ومنحنيات هندسية (`Primitives`)', 'مصفوفة بكسلات جاهزة (`Bitmaps`)'],
            ['عند التكبير والدوران', 'ناعم جداً ومثالي (`Scalable`)', 'يبكسل ويشوّه بسبب `Pixel Replication`'],
            ['السرعة', 'أبطأ نسبياً (يمر بمسار الهندسة)', 'سريع جداً باستخدام `BitBLT`']
          ]
        }
      ],
      formulas: [
        {
          title: '1. علاقة الازدواج بين RGB و CMY (Dual Relationship)',
          lines: [
            'C = 1 - R',
            'M = 1 - G',
            'Y = 1 - B',
            '(All values normalized between 0 and 1)'
          ],
          steps: [
            'مثال 1: اللون الأحمر الخالص `(R=1, G=0, B=0)` ← يقابله `(C=0, M=1, Y=1)`.',
            'مثال 2: اللون الأبيض `(R=1, G=1, B=1)` ← يقابله `(C=0, M=0, Y=0)` (يعني بدون حبر على الورق!).',
            'مثال 3: اللون الأسود `(R=0, G=0, B=0)` ← يقابله `(C=1, M=1, Y=1)` (كل الأحبار معاً).'
          ]
        },
        {
          title: '2. خلط الألوان الأساسية في نظام RGB',
          lines: [
            'Red   + Green = Yellow',
            'Red   + Blue  = Magenta',
            'Green + Blue  = Cyan',
            'Red + Green + Blue = White'
          ],
          steps: [
            'كل لونين في `RGB` بينتجوا واحد من الألوان التكميلية الأساسية في نظام `CMY`!'
          ]
        },
        {
          title: '3. معادلة دمج الشفافية (Alpha Blending)',
          lines: [
            'C_out = α · C_source + (1 - α) · C_destination',
            'α = 1 -> Opaque (معتم)   |   α = 0 -> Transparent (شفاف)'
          ],
          steps: [
            'مثال: لو جسم لونه أحمر `C_src = (1, 0, 0)` وشفافيته `α = 0.5` قدام خلفية زرقاء `C_dst = (0, 0, 1)`.',
            'النتيجة: `C_out = 0.5(1,0,0) + 0.5(0,0,1) = (0.5, 0, 0.5)` (بنفسجي شفاف).'
          ]
        }
      ],
      traps: [
        {
          title: 'فخ Control Functions مقابل Query Functions',
          badge: 'ميدتيرم 2025 Q9',
          points: [
            '`Control Functions` هي اللي بتتعامل مع نظام النوافذ وتهيئة العرض ومعالجة الأخطاء (جت بالنص في ميدتيرم 2025 Q9!).',
            '`Query Functions` هي اللي بتستعلم وتقرأ إمكانيات وحالة الهاردوير.'
          ]
        },
        {
          title: 'فخ قيمة Alpha = 1 مقابل Alpha = 0',
          badge: 'فخ عكس المعنى',
          points: [
            'ناس كتير بتفتكر `α = 1` يعني شفاف 100% — ده **غلط**!',
            'الصحيح: `α` بتقيس العتامة (`Opacity`)، فـ `α = 1` = **معتم تماماً (`Opaque`)** و `α = 0` = **شفاف تماماً (`Transparent`)**.'
          ]
        },
        {
          title: 'فخ الوضع الافتراضي لعرض المضلع',
          badge: 'سلايد 19',
          points: [
            'الوضع الافتراضي (`Default`) لعرض المضلعات والمثلثات هو تعبئة الداخل (`Filled Interior`) وليس الإطار السلكي (`Edges only`).'
          ]
        },
        {
          title: 'فخ الألوان التكميلية (Complementary Primaries)',
          badge: 'ميدتيرم 2025 Q12 & Q16',
          points: [
            'أول ما تشوف كلمة `Subtractive` أو `Complementary colors` أو `Printing` ← اختار `Cyan, Magenta, Yellow (CMY)` فوراً.',
            'أول ما تشوف `Additive` أو `Monitors` أو `Light sources` ← اختار `Red, Green, Blue (RGB)`.'
          ]
        }
      ],
      examQA: [
        {
          source: 'Midterm 2025 · Q9',
          q: 'Which group of graphics functions enables communication with the window system, initialization, and error handling?',
          answer: 'Control Functions.',
          whyPoints: [
            'جاءت بالنص من سلايد 10 في الفصل الثاني.',
            'دوال التحكم (`Control`) هي المسؤولة عن فتح النوافذ والتهيئة والتعامل مع الأخطاء.'
          ]
        },
        {
          source: 'Midterm 2025 · Q11',
          q: 'In an additive color system (such as a CRT/LCD monitor), what are the three primary colors and what does combining all three produce?',
          answer: 'Red, Green, and Blue (RGB); combining all three produces White.',
          whyPoints: [
            'النظام الجمعي بيجمع أشعة الضوء، فمجموع التلاتة بيدي ضوء أبيض.'
          ]
        },
        {
          source: 'Midterm 2025 · Q12 & Q16',
          q: 'In a subtractive color system (printing), what are the primary complementary colors and what does combining all three produce?',
          answer: 'Cyan, Magenta, and Yellow (CMY); combining all three produces Black.',
          whyPoints: [
            'في الطباعة الحبر بيطرح/يمتص الضوء من الورقة البيضاء، و `CMY` هو المزدوج (`Dual`) للـ `RGB`.'
          ]
        },
        {
          source: 'سؤال كلاسيكي · سلايد 7',
          q: 'What is the fundamental difference between Primitive Functions and Attribute Functions?',
          answer: 'Primitive functions define WHAT objects are drawn; Attribute functions define HOW those objects appear.',
          whyPoints: [
            'مثلاً: أمر رسم خط هو `Primitive`، وتحديد لونه وسمكه هو `Attribute`.'
          ]
        },
        {
          source: 'سؤال كلاسيكي · سلايد 20',
          q: 'Why do graphics systems prefer decomposing complex polygons into triangles (Triangulation)?',
          answer: 'Because every triangle is guaranteed to be Simple, Convex, and Flat.',
          whyPoints: [
            'المثلث لا يمكن أن تتقاطع أضلاعه أو يكون مقعراً أو غير مسطح في الفراغ.'
          ]
        },
        {
          source: 'سؤال مقارنة · سلايد 27',
          q: 'Why does Raster Text render faster than Stroke Text, and what happens when Raster Text is enlarged?',
          answer: 'It copies pixel blocks directly using BitBLT (fast), but enlarging causes blocky distortion due to Pixel Replication.',
          whyPoints: [
            'عكس الـ `Stroke Text` اللي بيكبر بنعومة تامة لأنه خطوط ومعادلات هندسية.'
          ]
        }
      ]
    },

    /* ========================================================================
       SUMMARY 3 — CHAPTER 3 PART 1: BRESENHAM LINE ALGORITHM (30 SLIDES)
       ======================================================================== */
    '3': {
      id: '3',
      badgeCode: 'CS222 · CH3 #1 SUMMARY',
      shortTab: 'الفصل 3 · الخط',
      shortTitle: 'ملخص الفصل الثالث (1) — رسم الخط المستقيم',
      kicker: 'الملخص الشامل للمحاضرة الثالثة (Chapter 3 · Part 1)',
      title: 'أوليات الإخراج وخوارزمية Bresenham لرسم الخط المستقيم',
      leadPoints: [
        'يغطي كل الـ 30 سلايد بالتفصيل الممل: النقط، الخطوط، التعرج (`Jaggies`)، ومعادلة الخط.',
        'يشرح اشتقاق خوارزمية `Bresenham` وخطواتها الـ 5 بالكامل لكل الحالات (`|m| ≤ 1`، `|m| > 1`، النقط المعكوسة، وفخ الصفر).',
        'يضم كشف خطأ سلايد 22، والجدول الكامل لمثال المحاضرة `(20,10) → (30,18)`، وكل أسئلة ميدتيرم 2025 بما فيها سؤال Q8.'
      ],
      slidesCount: '30 سلايد',
      readTime: '8 دقائق',
      lessonUrl: 'lesson.html?lecture=3',
      masteryUrl: 'line-mastery.html',
      masteryLabel: 'افتح دليل مسائل Bresenham Line',
      roadmap: [
        {
          title: 'أوليات الإخراج ورسم النقط والـ Jaggies (Slides 1–10)',
          points: [
            'الهياكل الهندسية الأساسية اللي بتوصف المشهد اسمها `Output Primitives` (سؤال ميدتيرم 2025 Q1).',
            'لأن الشاشة شبكة بكسلات منفصلة، الخط المايل بيظهر فيه تعرج سلالم (`Stair-Step Effect / Jaggies`) وبننعّمه بالـ `Antialiasing`.',
            'الخطوط اللي بتطلع ناعمة بدون تعرج هي فقط: الأفقي (`m=0`)، الرأسي (`m=∞`)، والمايل بزاوية 45° (`|m|=1`).'
          ]
        },
        {
          title: 'معادلة الخط المستقيم والميل (Slides 11–13)',
          points: [
            'معادلة الخط هي `y = m·x + b` حيث الميل `m = Δy / Δx` ونقطة التقاطع `b = y1 - m·x1`.',
            'قيمة `|m|` بتحدد نمشي خطوة `+1` على أنهي محور عشان ما يظهرش فراغات في الخط.'
          ]
        },
        {
          title: 'اشتقاق وخطوات خوارزمية Bresenham (Slides 14–26)',
          points: [
            'فكرة `Bresenham`: نقارن المسافة `d1` للبكسل السفلي بـ `d2` للبكسل العلوي، ونضرب في `Δx` للتخلص من الكسور نهائياً.',
            'الخوارزمية بتستخدم جمع وطرح أعداد صحيحة فقط (`Integer-Only`) عبر معامل القرار `p_k`.'
          ]
        },
        {
          title: 'المثال الرسمي وحالات الامتحان الخاصة (Slides 27–30)',
          points: [
            'مثال المحاضرة: `(20, 10) → (30, 18)` (`|m| = 0.8 ≤ 1`، 10 خطوات، `p0 = 6`).',
            'سؤال ميدتيرم 2025 Q8: `(2, 3) → (5, 8)` (`|m| = 5/3 > 1`، نبدّل دور `x` و `y` وتطلع النقطة الثالثة `(3, 5)`).'
          ]
        }
      ],
      concepts: [
        {
          term: '1. Output Primitives & Scan Conversion',
          tag: 'Slide 1–4 · ميدتيرم 2025 Q1',
          enPoints: [
            'Output Primitives: basic geometric structures (points, lines, circles, polygons) that describe a scene.',
            'Scan Conversion (Rasterization): selecting which discrete grid pixels best approximate a continuous geometric primitive.'
          ],
          arPoints: [
            'ده أول سؤال جه في ميدتيرم 2025 بالنص: الهياكل الهندسية الأساسية لوصف المشهد هي `Output Primitives`.',
            'كل خوارزميات الشابتر هدفها تعمل `Scan Conversion` بأسرع وأدق شكل ممكن.'
          ]
        },
        {
          term: '2. Stair-Step Effect (Jaggies) & Antialiasing',
          tag: 'Slides 7–10 · ميدتيرم 2025 Q2',
          enPoints: [
            'Jaggies (Stair-step effect): jagged appearance of rasterized diagonal lines due to finite pixel resolution.',
            'Only horizontal (m=0), vertical (m=∞), and 45° diagonal (|m|=1) lines appear completely smooth.',
            'Antialiasing: technique that smooths jagged edges by varying pixel intensities along boundaries.'
          ],
          arPoints: [
            'ظاهرة السلالم (`Jaggies`): تدرّج مشرشر بيظهر في الخطوط المايلة عشان الشاشة شبكة بكسلات مربعة.',
            'الخطوط الأفقية والرأسية وخط `45°` بس هي اللي بتطلع ناعمة تماماً من غير تشرشر.',
            'تنعيم الحواف (`Antialiasing`): تقنية بتخفّف التشرشر بتغيير شدة إضاءة البكسلات على الحافة.'
          ]
        },
        {
          term: '3. Why Bresenham Is Superior to DDA',
          tag: 'Slides 14–16 · ميدتيرم 2025 Q5 & Q14',
          enPoints: [
            'DDA relies on floating-point additions and rounding at every step (slower + cumulative rounding error).',
            'Bresenham uses ONLY incremental integer addition, subtraction, and multiplication by 2 (bit-shifting).',
            'Result: much faster in hardware and exact pixel accuracy without drift.'
          ],
          arPoints: [
            'خوارزمية `DDA` بتستخدم كسور وتقريب في كل خطوة فبتكون أبطأ وبيتراكم فيها خطأ التقريب.',
            'خوارزمية `Bresenham` بتستخدم جمع وطرح أعداد صحيحة وضرب في `2` بس — صفر كسور!',
            'النتيجة: أسرع بكتير على الهاردوير وأدق في اختيار البكسلات بدون أي انحراف.'
          ]
        },
        {
          term: '4. Decision Parameter Derivation (d1, d2 & p_k)',
          tag: 'Slides 17–24 · الفهم العميق',
          enPoints: [
            'At step x_k + 1, the true line y lies between lower pixel y_k (distance d1 = y - y_k) and upper pixel y_k + 1 (distance d2 = y_k + 1 - y).',
            'If (d1 - d2) < 0, lower pixel y_k is closer; if (d1 - d2) ≥ 0, upper pixel y_k + 1 is closer.',
            'Multiply (d1 - d2) by Δx (positive) to eliminate the denominator Δx -> gives integer decision parameter p_k = Δx(d1 - d2).',
            'Because Δx > 0, multiplying by Δx NEVER changes the sign of (d1 - d2)!'
          ],
          arPoints: [
            'عند العمود التالي `x_k + 1` بنحسب المسافة `d1` للبكسل السفلي `y_k` والمسافة `d2` للعلوي `y_k + 1`.',
            'لو `d1 - d2 < 0` يبقى السفلي أقرب (نثبّت `y`)، ولو `≥ 0` يبقى العلوي أقرب (نرفع `y + 1`).',
            'بنضرب `(d1 - d2)` في `Δx` عشان نطير المقام ونحوّل المعادلة كلها لأعداد صحيحة `p_k`.',
            'بما إن `Δx > 0` دايماً، الضرب فيها **ما بيغيّرش الإشارة** أبداً فإشارة `p_k` هي نفسها إشارة القرار!'
          ]
        },
        {
          term: '5. Steep Slope Case (|m| > 1) & Swapped Endpoints',
          tag: 'ميدتيرم 2025 Q8 · هام جداً',
          enPoints: [
            'Standard case (|m| ≤ 1, i.e., Δx ≥ Δy): start at left endpoint (smaller x), step x by +1 for Δx iterations.',
            'Steep case (|m| > 1, i.e., Δy > Δx): swap roles of x and y; start at lower endpoint (smaller y), step y by +1 for Δy iterations.',
            'If endpoints are given right-to-left (x1 > x2 for |m| ≤ 1), swap them first so you march left-to-right.'
          ],
          arPoints: [
            'أول حاجة تعملها في أي مسألة خط: احسب `Δx` و `Δy` وقارنهم ببعض!',
            'لو `Δx ≥ Δy` (`|m| ≤ 1`): الحالة العادية، بنمشي `+1` في `x`.',
            'لو `Δy > Δx` (`|m| > 1`): الحالة الحادة (زي ميدتيرم 2025 Q8)، بنبدّل كل `x` و `y` في القوانين ونمشي `+1` في `y`!'
          ]
        }
      ],
      comparisons: [
        {
          title: 'مقارنة شاملة: DDA مقابل Bresenham Line Algorithm',
          headers: ['وجه المقارنة', 'DDA Algorithm', 'Bresenham Algorithm'],
          rows: [
            ['نوع العمليات الحسابية', 'أعداد عشرية (`Floating-point`) + تقريب (`round`)', 'أعداد صحيحة فقط (`Integer add / sub / shift`)'],
            ['السرعة والأداء', 'أبطأ بسبب الكسور والتقريب في كل خطوة', 'أسرع بكثير ومناسبة لتنفيذ الهاردوير'],
            ['الدقة وتراكم الخطأ', 'ممكن يتراكم خطأ تقريب مع الخطوط الطويلة', 'دقيقة تماماً بدون أي تراكم أخطاء']
          ]
        },
        {
          title: 'مقارنة شاملة: حالة |m| ≤ 1 مقابل حالة |m| > 1 في Bresenham',
          headers: ['العنصر', 'الحالة القياسية (|m| ≤ 1 ، Δx ≥ Δy)', 'الحالة الحادة (|m| > 1 ، Δy > Δx)'],
          rows: [
            ['عدد صفوف الجدول', '`Δx` خطوة (`k = 0` إلى `Δx - 1`)', '`Δy` خطوة (`k = 0` إلى `Δy - 1`)'],
            ['معامل البداية `p0`', '`p0 = 2·Δy - Δx`', '`p0 = 2·Δx - Δy`'],
            ['فرع `p_k < 0`', ['ارسم `(x + 1, y)`', '`p_{k+1} = p_k + 2·Δy`'], ['ارسم `(x, y + 1)`', '`p_{k+1} = p_k + 2·Δx`']],
            ['فرع `p_k ≥ 0`', ['ارسم `(x + 1, y + 1)`', '`p_{k+1} = p_k + 2·Δy - 2·Δx`'], ['ارسم `(x + 1, y + 1)`', '`p_{k+1} = p_k + 2·Δx - 2·Δy`']]
          ]
        }
      ],
      formulas: [
        {
          title: 'الخطوة 1 و 2: الترتيب، الثوابت، ورسم نقطة البداية',
          lines: [
            'If |m| ≤ 1 and x1 > x2: swap endpoints (start from left)',
            'Δx = |x2 - x1|   ,   Δy = |y2 - y1|   ,   m = Δy / Δx',
            'Plot initial point FIRST: (x0, y0) = (x1, y1)'
          ],
          steps: [
            'تأكد دايماً إن نقطة البداية `(x0, y0)` بتترسم الأول كـ **النقطة رقم 1** قبل ما تبدأ صف `k = 0`!',
            'احسب الثابتين من البداية عشان ما تغلطش جوه الجدول.'
          ]
        },
        {
          title: 'الخطوة 3 و 4 و 5: قوانين Bresenham القياسية (0 < m < 1)',
          lines: [
            'Constant (if p < 0):  2·Δy',
            'Constant (if p ≥ 0):  2·Δy - 2·Δx',
            'Initial parameter:    p0 = 2·Δy - Δx',
            'If p_k < 0 -> plot (x_k + 1, y_k)     ,  p_{k+1} = p_k + 2·Δy',
            'If p_k ≥ 0 -> plot (x_k + 1, y_k + 1) ,  p_{k+1} = p_k + 2·Δy - 2·Δx',
            'Repeat for k = 0, 1, ..., Δx - 1'
          ],
          steps: [
            'في كل صف بنبص على إشارة `p_k` الحالية.',
            'لو سالب: `y` تثبت ونجمع الثابت الموجب (`2·Δy`).',
            'لو موجب أو صفر: `y` تزيد `1` ونجمع الثابت السالب (`2·Δy - 2·Δx`).',
            'لازم آخر صف (`k = Δx - 1`) يوصلك لنقطة النهاية `(x2, y2)` بالضبط — ده اختبار تأكيد لنفسك في اللجنة!'
          ]
        },
        {
          title: 'حالة الميل الحاد (|m| > 1 — مثال ميدتيرم 2025 Q8)',
          lines: [
            'Constant (if p < 0):  2·Δx',
            'Constant (if p ≥ 0):  2·Δx - 2·Δy',
            'Initial parameter:    p0 = 2·Δx - Δy',
            'If p_k < 0 -> plot (x_k, y_k + 1)     ,  p_{k+1} = p_k + 2·Δx',
            'If p_k ≥ 0 -> plot (x_k + 1, y_k + 1) ,  p_{k+1} = p_k + 2·Δx - 2·Δy',
            'Repeat for k = 0, 1, ..., Δy - 1'
          ],
          steps: [
            'تطبيق على ميدتيرم 2025 Q8 من `(2, 3)` إلى `(5, 8)`:',
            '`Δx = 3`, `Δy = 5` ← لأن `5 > 3` يبقى `m > 1`!',
            '`p0 = 2(3) - 5 = 1`, `2Δx = 6`, `2Δx - 2Δy = -4`.',
            'النقط بالترتيب: 1st `(2,3)` ← 2nd `(3,4)` (`p1 = -3`) ← **3rd `(3,5)`** (`p2 = +3`) ← 4th `(4,6)` ← 5th `(4,7)` ← 6th `(5,8)`!'
          ]
        }
      ],
      miniTrace: {
        title: 'الجدول الكامل لمثال المحاضرة الرسمي: (20, 10) ← (30, 18)',
        caption: 'Δx = 10, Δy = 8, m = 0.8 ≤ 1 | p0 = 6 | 2Δy = 16 | 2Δy - 2Δx = -4 | Start: (20, 10)',
        headers: ['k', 'p_k', '(x_{k+1}, y_{k+1})', 'Next p'],
        rows: [
          ['0', '6 ≥ 0', '(21, 11)', '6 - 4 = 2'],
          ['1', '2 ≥ 0', '(22, 12)', '2 - 4 = -2'],
          ['2', '-2 < 0', '(23, 12)', '-2 + 16 = 14'],
          ['3', '14 ≥ 0', '(24, 13)', '14 - 4 = 10'],
          ['4', '10 ≥ 0', '(25, 14)', '10 - 4 = 6'],
          ['5', '6 ≥ 0', '(26, 15)', '6 - 4 = 2'],
          ['6', '2 ≥ 0', '(27, 16)', '2 - 4 = -2'],
          ['7', '-2 < 0', '(28, 16)', '-2 + 16 = 14'],
          ['8', '14 ≥ 0', '(29, 17)', '14 - 4 = 10'],
          ['9', '10 ≥ 0', '(30, 18)', 'Done!']
        ]
      },
      traps: [
        {
          title: 'خطأ مطبعي في سلايد 22 (ملف الدكتور)',
          badge: 'تصحيح سلايد 22',
          points: [
            'في سلايد 22 مكتوب `m = Δx / Δy` بالغلط!',
            'الصحيح رياضياً هو **`m = Δy / Δx`** — التزم بالصحيح عشان ما تعكسش حالة الميل.'
          ]
        },
        {
          title: 'فخ الصفر (p_k = 0)',
          badge: 'فخ امتحان شهير',
          points: [
            'المقارنة دايماً هي `p_k < 0` مقابل **`p_k ≥ 0`**.',
            'يعني لو `p_k = 0` بالضبط، بتدخل في فرع الموجب (`≥ 0`) وتزوّد المحور الثاني (`+1`) وتطرح الثابت السالب!'
          ]
        },
        {
          title: 'فخ عدّ النقط (3rd Plotted Point — ميدتيرم 2025 Q8)',
          badge: 'ميدتيرم 2025 Q8',
          points: [
            'نقطة البداية `(x0, y0)` تُحسب كـ **النقطة رقم 1**!',
            'صف `k = 0` يطلع **النقطة رقم 2**، وصف `k = 1` يطلع **النقطة رقم 3**.',
            'عشان كده في `(2,3)→(5,8)` الإجابة الصح هي **`(3, 5)`** مش `(4, 6)`!'
          ]
        },
        {
          title: 'فخ النقطتين المعكوستين (x1 > x2)',
          badge: 'فخ ترتيب',
          points: [
            'لو جابلك `(30, 18)` إلى `(20, 10)`، اوعى تحسب `Δx` بالسالب!',
            'بدّلهم الأول وابدأ من النقطة اللي `x` بتاعتها أصغر `(20, 10)` وخلّي `Δx, Δy` بالموجب.'
          ]
        }
      ],
      examQA: [
        {
          source: 'Midterm 2025 · Q1',
          q: 'The basic geometric structures that describe a scene on a display device are called ____.',
          answer: 'Output Primitives.',
          whyPoints: [
            'أول سؤال في ميدتيرم 2025 بالنص من بداية الفصل الثالث.'
          ]
        },
        {
          source: 'Midterm 2025 · Q2',
          q: 'What causes the stair-step effect (jaggies) in rasterized lines, and which lines are free from it?',
          answer: 'Finite discrete pixel grid; horizontal (m=0), vertical (m=∞), and 45° diagonal (|m|=1) lines are free from jaggies.',
          whyPoints: [
            'بنعالج التعرّج في باقي الخطوط عن طريق تقنية `Antialiasing`.'
          ]
        },
        {
          source: 'Midterm 2025 · Q5 & Q14',
          q: 'Why is Bresenham’s line algorithm faster and more accurate than DDA?',
          answer: 'It uses only integer addition, subtraction, and bit-shifting — no floating-point math or rounding.',
          whyPoints: [
            'عمليات الأعداد الصحيحة سريعة جداً على الـ `CPU / GPU` ولا تراكم أخطاء كسور.'
          ]
        },
        {
          source: 'Midterm 2025 · Q8',
          q: 'Using Bresenham’s line algorithm from (2, 3) to (5, 8), what is the THIRD point to be plotted?',
          answer: '(3, 5)',
          whyPoints: [
            '`Δx = 3`, `Δy = 5` ← الميل أكبر من 1 فنبدّل دور `x` و `y`.',
            '`p0 = 2(3) - 5 = 1`, `2Δx = 6`, `2Δx - 2Δy = -4`.',
            'النقطة 1: `(2,3)` ← النقطة 2 (`k=0, p=1≥0`): `(3,4)` و `p1 = -3` ← النقطة 3 (`k=1, p=-3<0`): **`(3,5)`**!'
          ]
        },
        {
          source: 'Midterm 2025 · Q18',
          q: 'In Bresenham’s line algorithm for 0 < m < 1, what is the initial decision parameter p0?',
          answer: 'p0 = 2·Δy - Δx',
          whyPoints: [
            'ولو كانت حالة الميل الحاد (`|m| > 1`) تبقى `p0 = 2·Δx - Δy`.'
          ]
        }
      ]
    },

    /* ========================================================================
       SUMMARY 4 — CHAPTER 3 PART 2: MIDPOINT CIRCLE ALGORITHM (27 SLIDES)
       ======================================================================== */
    '4': {
      id: '4',
      badgeCode: 'CS222 · CH3 #2 SUMMARY',
      shortTab: 'الفصل 3 · الدائرة',
      shortTitle: 'ملخص الفصل الثالث (2) — رسم الدائرة',
      kicker: 'الملخص الشامل للمحاضرة الرابعة (Chapter 3 · Part 2)',
      title: 'معادلات الدائرة، التماثل الثماني، وخوارزمية Midpoint Circle',
      leadPoints: [
        'يغطي كل الـ 27 سلايد بوضوح كامل: المعادلة الديكارتية والقطبية (`θ = 1/r`) وعيوبهما.',
        'يشرح التماثل الثماني (`8-Way Octant Symmetry`) وازاي بنوفر 8 أضعاف الحسابات بحساب من `x = 0` لحد `x = y` فقط.',
        'يشرح خطوات خوارزمية `Midpoint Circle` الـ 6، كشف أخطاء سلايد 19 و 22، المركز المزاح `(xc, yc)`، والجدول الكامل لمسألة ميدتيرم 2025 (`r = 10`).'
      ],
      slidesCount: '27 سلايد',
      readTime: '8 دقائق',
      lessonUrl: 'lesson.html?lecture=4',
      masteryUrl: 'circle-mastery.html',
      masteryLabel: 'افتح دليل مسائل Midpoint Circle',
      roadmap: [
        {
          title: 'تعريف الدائرة والمعادلات الديكارتية والقطبية (Slides 1–9)',
          points: [
            'الدائرة هي مجموعة النقط اللي مسافتها عن المركز `(xc, yc)` تساوي مقدار ثابت `r` (معادلة فيثاغورس — ميدتيرم 2025).',
            'الطريقة الديكارتية المباشرة (`√`) بطيئة وبتعمل فراغات، والطريقة القطبية (`cos, sin` بخطوة `θ = 1/r`) بطيئة بسبب الدوال المثلثية.'
          ]
        },
        {
          title: 'التماثل الثماني وتوفير 8 أضعاف المجهود (Slides 10–15)',
          points: [
            'الدائرة متماثلة حول المحورين والقطرين `y = ±x`، يعني كل نقطة في الثمن الأول بتدينا **8 نقط** جاهزة!',
            'عشان كده بنحسب من `(0, r)` لحد خط الـ 45° حيث `x = y` فقط (ثُمن الدائرة).'
          ]
        },
        {
          title: 'خطوات خوارزمية Midpoint / Bresenham Circle (Slides 16–23)',
          points: [
            'بنحل دايماً عند الأصل `(0, 0)` بحسابات صحيحة فقط (`p0 = 1 - r` وعمودي `2x` و `2y`).',
            'في الآخر لو المركز مزاح `(xc, yc)`، بنجمع `xc` على كل `x` و `yc` على كل `y` (مع تنبيه خطأ سلايد 19!).'
          ]
        },
        {
          title: 'المثال الرسمي ومسألة ميدتيرم 2025 (Slides 24–27)',
          points: [
            'مثال المحاضرة `r = 10 @ (0, 0)` هو **نفس المسألة المقالية في ميدتيرم 2025 بالنص**!',
            'يبدأ من `(0, 10)` بـ `p0 = -9` ويمشي 7 صفوف (`k = 0..6`) حتى `(7, 7)`.'
          ]
        }
      ],
      concepts: [
        {
          term: '1. Circle Equations (Cartesian & Polar) & Their Drawbacks',
          tag: 'Slides 3–9 · ميدتيرم 2025',
          enPoints: [
            'Cartesian Equation: (x - xc)² + (y - yc)² = r²  ->  y = yc ± √(r² - (x - xc)²).',
            'Cartesian Drawbacks: expensive square roots & multiplications + uneven spacing (large gaps near horizontal edges).',
            'Polar Equations: x = xc + r·cos(θ), y = yc + r·sin(θ), with angular step Δθ = 1 / r.',
            'Polar Drawbacks: uniform pixel spacing, BUT expensive trigonometric (sin/cos) calculations.'
          ],
          arPoints: [
            'المعادلة الديكارتية للدائرة: `(x - xc)² + (y - yc)² = r²` ومنها نحسب `y` بالجذر التربيعي.',
            'عيوبها: جذور وضرب بطيئة جداً + مسافات غير متساوية بتعمل فراغات كبيرة عند الأجناب.',
            'المعادلات القطبية: بنحسب `x` بـ `cos` و `y` بـ `sin` بخطوة زاوية `Δθ = 1/r`.',
            'عيوبها: بتدّي مسافات متساوية آه، لكن دوال `sin` و `cos` بطيئة جداً في التنفيذ.'
          ]
        },
        {
          term: '2. Eight-Way (Octant) Symmetry',
          tag: 'Slides 10–15 · ميدتيرم 2025 Q13',
          enPoints: [
            'A circle is symmetric across both axes (x=0, y=0) AND both 45° diagonals (y=x, y=-x).',
            'Therefore, computing ONE pixel (x, y) in the first octant yields 8 symmetric pixels immediately.',
            'Work saved: 8× reduction — we only compute from x = 0 until x = y (from 90° down to 45°).'
          ],
          arPoints: [
            'الدائرة متماثلة حول محوري `x, y` وحول الخطين القطريين `y = x` و `y = -x`.',
            'عشان كده حساب نقطة واحدة `(x, y)` في التُمن الأول بيدّيك فوراً 8 نقط متماثلة على الدائرة!',
            'الشغل بيقل 8 أضعاف — بنحسب التُمن الأول بس من `x = 0` لحد ما نوصل `x ≥ y`.'
          ]
        },
        {
          term: '3. Circle Decision Function f_circle(x, y)',
          tag: 'Slides 16–20 · ميدتيرم 2025 Q7',
          enPoints: [
            'f_circle(x, y) = x² + y² - r² (for a circle centered at origin).',
            'If f_circle(x, y) < 0  -> point (x, y) is INSIDE the circle.',
            'If f_circle(x, y) = 0  -> point (x, y) is ON the circle boundary.',
            'If f_circle(x, y) > 0  -> point (x, y) is OUTSIDE the circle.'
          ],
          arPoints: [
            'دالة الدائرة الضمنية `f_circle(x, y) = x² + y² - r²` بتختبر أي نقطة من غير جذر تربيعي.',
            'لو الناتج سالب (`< 0`): النقطة **جوه** الدائرة ← نختار البكسل العلوي `(x+1, y)`.',
            'لو الناتج صفر (`= 0`): النقطة **على محيط** الدائرة بالظبط.',
            'لو الناتج موجب (`> 0`): النقطة **برّه** الدائرة ← ننزل للبكسل السفلي `(x+1, y-1)`.'
          ]
        },
        {
          term: '4. Incremental 2x & 2y Columns + Shifted Center',
          tag: 'Slides 19–23 · أساسي للحل',
          enPoints: [
            'Instead of squaring x and y every step, maintain two cheap integer columns: 2x and 2y.',
            'Each step: 2x_{k+1} = 2x_k + 2 (always increases by 2).',
            'Only when y decreases (p_k ≥ 0): 2y_{k+1} = 2y_k - 2; otherwise 2y stays unchanged.',
            'For a shifted center (xc, yc): solve completely at (0, 0), then add xc to every x and yc to every y.'
          ],
          arPoints: [
            'بدل ما نربّع `x` و `y` كل خطوة، بنعمل عمودين سراع للأعداد الصحيحة: `2x` و `2y`.',
            'في كل خطوة عمود `2x` بيزيد `+2` دايماً بدون استثناء (`0, 2, 4, 6...`).',
            'عمود `2y` بينقص `-2` فقط لما `y` تنزل `1` (لما `p_k ≥ 0`)، وغير كده بيفضل ثابت.',
            'لو المركز مزاح `(xc, yc)`: احسب الدائرة كلها عند `(0, 0)` الأول، وبعدين اجمع `xc` على كل `x` و `yc` على كل `y`.'
          ]
        }
      ],
      comparisons: [
        {
          title: 'مقارنة شاملة لطرق رسم الدائرة الثلاثة',
          headers: ['الطريقة', 'المعادلة', 'الميزة / العيب'],
          rows: [
            ['الديكارتية (`Cartesian`)', '`y = yc ± √(r² - (x-xc)²)`', ['بطيئة (جذر وتربيع)', 'فراغات غير منتظمة قرب المحور الأفقي']],
            ['القطبية (`Polar`)', '`x = xc + r·cosθ, y = yc + r·sinθ`', ['تباعد منتظم بخطوة `θ = 1/r`', 'بطيئة بسبب `sin` و `cos`']],
            ['نقطة المنتصف (`Midpoint`)', '`p0 = 1 - r` + تحديث `2x, 2y`', ['جمع وطرح أعداد صحيحة فقط', 'تستغل التماثل الثماني `8-Way`']]
          ]
        },
        {
          title: 'جدول النقط الثمانية المتماثلة من نقطة واحدة (x, y)',
          headers: ['الزوج', 'حول الأصل (0, 0)', 'حول المركز المزاح (xc, yc)'],
          rows: [
            ['1 & 2', '`(x, y)`  و  `(-x, y)`', '`(xc + x, yc + y)`  و  `(xc - x, yc + y)`'],
            ['3 & 4', '`(x, -y)`  و  `(-x, -y)`', '`(xc + x, yc - y)`  و  `(xc - x, yc - y)`'],
            ['5 & 6', '`(y, x)`  و  `(-y, x)`', '`(xc + y, yc + x)`  و  `(xc - y, yc + x)`'],
            ['7 & 8', '`(y, -x)`  و  `(-y, -x)`', '`(xc + y, yc - x)`  و  `(xc - y, yc - x)`']
          ]
        }
      ],
      formulas: [
        {
          title: 'الخطوة 1 و 2: نقطة البداية ومعامل القرار الأول (Start & p0)',
          lines: [
            'Start at top of circle: (x0, y0) = (0, r)',
            'Initial columns:        2·x0 = 0   ,   2·y0 = 2·r',
            'Exact formula:          p0 = 5/4 - r',
            'Integer radius r:       p0 = 1 - r'
          ],
          steps: [
            'لو نصف القطر `r` عدد صحيح (زي `r = 10`) نستخدم `p0 = 1 - r = -9` مباشرة.',
            'لو نصف القطر فيه كسر (مثلاً `r = 10.5`) نستخدم الصيغة الدقيقة `5/4 - r`.'
          ]
        },
        {
          title: 'الخطوة 3 إلى 6: قاعدة القرار وتحديث الجدول وشرط التوقف',
          lines: [
            'If p_k < 0:  plot (x_k + 1, y_k)',
            '             2x_{k+1} = 2x_k + 2  ,  2y_{k+1} = 2y_k',
            '             p_{k+1}  = p_k + 2x_{k+1} + 1',
            'If p_k ≥ 0:  plot (x_k + 1, y_k - 1)',
            '             2x_{k+1} = 2x_k + 2  ,  2y_{k+1} = 2y_k - 2',
            '             p_{k+1}  = p_k + 2x_{k+1} + 1 - 2y_{k+1}',
            'Stop Condition: repeat until  x ≥ y',
            'Translation: for each (x, y) plot 8 symmetric points shifted by (+xc, +yc)'
          ],
          steps: [
            '1) افحص إشارة `p_k` الأول عشان تحدد البكسل الجديد `(x_{k+1}, y_{k+1})`.',
            '2) حدّث عمودي `2x_{k+1}` و `2y_{k+1}` من البكسل الجديد.',
            '3) عوّض بقيم `2x_{k+1}` و `2y_{k+1}` **الجديدة** في معادلة `p_{k+1}`.',
            '4) افحص شرط التوقف `x ≥ y`: لو لسه `x < y` كمّل الصف اللي بعده، ولو `x ≥ y` وقف فوراً!'
          ]
        }
      ],
      miniTrace: {
        title: 'جدول مثال المحاضرة ومسألة ميدتيرم 2025: r = 10 @ (0, 0)',
        caption: 'Start: (0, 10) | p0 = 1 - 10 = -9 | 2x0 = 0, 2y0 = 20 | Stop when x ≥ y',
        headers: ['k', 'p_k', '(x_{k+1}, y_{k+1})', '2x_{k+1}', '2y_{k+1}', 'Next p'],
        rows: [
          ['0', '-9 < 0', '(1, 10)', '2', '20', '-9 + 2 + 1 = -6'],
          ['1', '-6 < 0', '(2, 10)', '4', '20', '-6 + 4 + 1 = -1'],
          ['2', '-1 < 0', '(3, 10)', '6', '20', '-1 + 6 + 1 = 6'],
          ['3', '6 ≥ 0', '(4, 9)', '8', '18', '6 + 8 + 1 - 18 = -3'],
          ['4', '-3 < 0', '(5, 9)', '10', '18', '-3 + 10 + 1 = 8'],
          ['5', '8 ≥ 0', '(6, 8)', '12', '16', '8 + 12 + 1 - 16 = 5'],
          ['6', '5 ≥ 0', '(7, 7)', '14', '14', 'STOP (7 ≥ 7)']
        ]
      },
      traps: [
        {
          title: 'خطأ مطبعي في سلايد 19 (ملف الدكتور)',
          badge: 'تصحيح سلايد 19',
          points: [
            'مكتوب في سلايد 19: `adding xc to x and xc to y` بالغلط!',
            'الصحيح طبعاً: إضافة **`xc` إلى `x` و `yc` إلى `y`**.'
          ]
        },
        {
          title: 'خطأ مطبعي في سلايد 22 (ملف الدكتور)',
          badge: 'تصحيح سلايد 22',
          points: [
            'مكتوب في سلايد 22 عبارة `along the line` (منسوخة من محاضرة الخط) — المقصود `along the circle`.'
          ]
        },
        {
          title: 'أشهر غلطة في الجدول: التعويض بـ 2x و 2y القديمة!',
          badge: 'فخ قاتل في الجدول',
          points: [
            'اوعى تعوّض بـ `2x_k` و `2y_k` بتوع الصف اللي قبله!',
            'لازم تحسب البكسل الجديد `(x_{k+1}, y_{k+1})` وتضربه في 2 الأول، وبعدين تعوّض بـ `2x_{k+1}` و `2y_{k+1}` الجديدة في `p_{k+1}`.'
          ]
        },
        {
          title: 'فخ الصفر (p_k = 0 — مثال r = 6)',
          badge: 'فخ امتحان',
          points: [
            'لو وصلت لقيمة `p_k = 0` بالضبط، الصفر يتبع فرع **`p_k ≥ 0`**.',
            'يعني لازم تنقّص `y` بـ `1` وتطرح `2y_{k+1}` من `p`!'
          ]
        }
      ],
      examQA: [
        {
          source: 'Midterm 2025 · المسألة المقالية',
          q: 'Using the Midpoint Circle Algorithm, trace the first octant pixels for a circle with radius r = 10 centered at (0, 0).',
          answer: 'Start (0,10) -> (1,10), (2,10), (3,10), (4,9), (5,9), (6,8), (7,7).',
          whyPoints: [
            '`p0 = 1 - 10 = -9`.',
            'قيم معامل القرار في الـ 7 صفوف: `-9, -6, -1, 6, -3, 8, 5`.',
            'نقف عند `(7, 7)` لأن شرط التوقف `x ≥ y` اتحقق (`7 ≥ 7`).'
          ]
        },
        {
          source: 'Midterm 2025 · Q7',
          q: 'If f_circle(x, y) = x² + y² - r² < 0, where does the point (x, y) lie?',
          answer: 'Inside the circle boundary.',
          whyPoints: [
            'لأن `x² + y² < r²` يعني المسافة للمركز أصغر من نصف القطر `r`.',
            'ولو `= 0` يبقى على المحيط، ولو `> 0` يبقى برّه الدائرة.'
          ]
        },
        {
          source: 'Midterm 2025 · Q13',
          q: 'How many symmetric points are generated from each computed pixel in Midpoint Circle, and over what range is it computed?',
          answer: '8 symmetric points (Eight-Way Symmetry); computed over one octant from x = 0 until x ≥ y.',
          whyPoints: [
            'ده بيوفر 8 أضعاف الحسابات مقارنة برسم الدائرة كلها نقطة بنقطة.'
          ]
        },
        {
          source: 'Midterm 2025 · Q19',
          q: 'What is the initial decision parameter p0 in the Midpoint Circle Algorithm for an integer radius r?',
          answer: 'p0 = 1 - r (rounded from 5/4 - r).',
          whyPoints: [
            'لما `r` يكون عدد صحيح، الكسر `0.25` لا يغيّر إشارة أي خطوة تالية فيُقرّب إلى `1 - r`.'
          ]
        },
        {
          source: 'سؤال إزاحة المركز',
          q: 'If the first octant yields (4, 9) for a circle of radius 10 centered at (50, 40), what are the translated pixels for (x, y) and (y, x)?',
          answer: '(54, 49) and (59, 44).',
          whyPoints: [
            'الأولى: `(50 + 4, 40 + 9) = (54, 49)`.',
            'الثانية: `(50 + 9, 40 + 4) = (59, 44)`.'
          ]
        }
      ]
    },

    /* ========================================================================
       SUMMARY 6 — CHAPTER 4 (PART 1): 2D TRANSLATION, ROTATION & HOMOGENEOUS (19 SLIDES)
       ======================================================================== */
    '6': {
      id: '6',
      badgeCode: 'CS222 · CH4 #1 SUMMARY',
      shortTab: 'الفصل 4 (1) · الإزاحة والدوران',
      shortTitle: 'ملخص المحاضرة 6 — الإزاحة والدوران والإحداثيات المتجانسة 2D',
      kicker: 'الملخص الشامل للمحاضرة السادسة (Chapter 4 · Part 1)',
      title: 'التحويلات الهندسية 2D (1): الإزاحة، الدوران، والإحداثيات المتجانسة 3×3',
      leadPoints: [
        'يغطي كل الـ 19 سلايد: الإزاحة (`Translation`) كتحويل جسم صلب (`Rigid-Body`) وإزاحة الخطوط والمضلعات والدوائر.',
        'يشرح سر الإحداثيات المتجانسة (`Homogeneous Coordinates`) اللي بتحوّل كل التحويلات لضرب مصفوفات `3×3`.',
        'يشمل اشتقاق معادلات الدوران بالصورة القطبية، الفرق بين `CCW` و `CW`، والمعكوس `R⁻¹(θ) = R(-θ) = Rᵀ`.'
      ],
      slidesCount: '19 سلايد',
      readTime: '5 دقائق',
      lessonUrl: 'lesson.html?lecture=6',
      masteryUrl: 'transform-2d-mastery.html',
      masteryLabel: 'دليل مسائل التحويلات 2D',
      roadmap: [
        {
          title: 'الإزاحة ثنائية الأبعاد (Slides 2–8)',
          points: [
            'الإزاحة (`Translation`) تحرّك كل نقاط الجسم بمسافة ثابتة واتجاه محدد بدون أي تشويه (`Rigid-Body Transformation`).',
            'المعادلات: `x\' = x + tx` و `y\' = y + ty`، ويُسمى الزوج `(tx, ty)` متجه الإزاحة (`translation / shift vector`).',
            'الخط يُزاح بنقطتي النهاية، المضلع بالرؤوس، والدائرة والقطع الناقص بالمركز فقط.'
          ]
        },
        {
          title: 'الإحداثيات المتجانسة ومصفوفة الإزاحة 3×3 (Slides 9–10)',
          points: [
            'لتحويل كل التحويلات الهندسية إلى **ضرب مصفوفات (`matrix multiplications`)**، نكتب النقطة كعمود `[x, y, 1]^T` والمصفوفة `3×3`.',
            'مصفوفة الإزاحة `T(tx, ty)` هي مصفوفة الوحدة مع وضع `tx, ty` في العمود الثالث؛ ومعكوسها `T(-tx, -ty)`.'
          ]
        },
        {
          title: 'الدوران ثنائي الأبعاد واشتقاقه ومصفوفته (Slides 11–19)',
          points: [
            'الزاوية الموجبة `+θ` تدور **عكس عقارب الساعة (`CCW`)** والسالبة `-θ` **مع عقارب الساعة (`CW`)**.',
            'بالصورة القطبية `x = ρ cos φ, y = ρ sin φ` ينتج `x\' = x cos θ - y sin θ` و `y\' = x sin θ + y cos θ`.',
            'معكوس الدوران: `R⁻¹(θ) = R(-θ) = Rᵀ(θ)`، وحاصل ضرب `R(θ)·R(-θ) = I`.'
          ]
        }
      ],
      concepts: [
        {
          term: '1. Homogeneous Coordinates (لماذا 3×3 في 2D؟)',
          tag: 'Slide 9 · سؤال فاينل 2026',
          enPoints: [
            'Allows representing ALL geometric transformations (including Translation) as matrix multiplications.',
            '2D point (x, y) becomes 3-element column vector [x, y, 1]^T.'
          ],
          arPoints: [
            'الإحداثيات المتجانسة بتوحّد كل التحويلات (بما فيها الإزاحة اللي كانت جمع) كعمليات **ضرب مصفوفات**.',
            'بنزوّد `1` في الآخر فتبقى النقطة عمود `3×1`: `[x, y, 1]^T` والمصفوفة `3×3`.'
          ]
        },
        {
          term: '2. Rigid-Body Transformations',
          tag: 'Slide 6 · سؤال أكمل فاينل 2026',
          enPoints: [
            'Translation and Rotation are rigid-body transformations: they move objects without deformation.',
            'Distances between points, edge lengths, and angles remain invariant.'
          ],
          arPoints: [
            'الإزاحة والدوران تحويلات جسم صلب (`Rigid-body`): بتحرك أو تدوّر الجسم من غير ما تشوّهه.',
            'كل المسافات وأطوال الأضلاع والزوايا بتفضل ثابتة تماماً (عكس التحجيم `Scaling`).'
          ]
        }
      ],
      formulas: [
        {
          title: 'مصفوفتا الإزاحة والدوران 3×3 ومعكوسهما',
          lines: [
            'T(tx, ty) = [[1, 0, tx], [0, 1, ty], [0, 0, 1]]   |   T⁻¹ = T(-tx, -ty)',
            'R(θ) CCW  = [[cos θ, -sin θ, 0], [sin θ, cos θ, 0], [0, 0, 1]]',
            'R(-θ) CW  = [[cos θ, +sin θ, 0], [-sin θ, cos θ, 0], [0, 0, 1]] = Rᵀ(θ)'
          ],
          steps: [
            'احفظ إن السالب في `R(θ)` للـ `CCW` دايماً فوق يمين (`-sin θ`)، وفي الـ `CW` ينزل تحت شمال!'
          ]
        }
      ],
      traps: [
        {
          title: 'فخ Clockwise في المسائل (فاينل 2026 Q4.2)',
          badge: 'فخ إشارة',
          points: [
            'أول ما تقرأ `Clockwise` عوّض بـ `-θ` فوراً! مثلاً `45° CW` على `(2, 3)` يعطي `(3.536, 0.707)`.'
          ]
        }
      ],
      examQA: [
        {
          source: 'Final 2026 (Q1.11 & Q2.6)',
          q: 'Why are positions expressed in homogeneous coordinates?',
          answer: 'To represent all geometric transformation equations as matrix multiplications.',
          whyPoints: ['تحويل الإزاحة من جمع إلى ضرب مصفوفات `3×3` يسمح بتركيب أي عدد من التحويلات.']
        },
        {
          source: 'Final 2026 (Q2.8)',
          q: 'Rotating an object by θ and then by -θ yields what matrix?',
          answer: 'The Identity matrix (I).',
          whyPoints: ['لأن `R(-θ) = R⁻¹(θ)`، فحاصل الضرب يساوي مصفوفة الوحدة `I`.']
        }
      ]
    },

    /* ========================================================================
       SUMMARY 7 — CHAPTER 4 (PART 2): SCALING, COMPOSITE, PIVOT & REFLECTION (21 SLIDES)
       ======================================================================== */
    '7': {
      id: '7',
      badgeCode: 'CS222 · CH4 #2 SUMMARY',
      shortTab: 'الفصل 4 (2) · التحجيم والتركيب',
      shortTitle: 'ملخص المحاضرة 7 — التحجيم والتحويلات المركبة والانعكاس',
      kicker: 'الملخص الشامل للمحاضرة السابعة (Chapter 4 · Part 2)',
      title: 'التحويلات 2D (2): التحجيم، التركيب، Pivot/Fixed Point، والانعكاس الأساسي',
      leadPoints: [
        'يغطي كل الـ 21 سلايد: التحجيم (`Uniform` مقابل `Differential`) ومصفوفته `S(sx, sy)`.',
        'يشرح قواعد التحويلات المركّبة (`Composite Transformations`)، عدم الإبدال (`T·R ≠ R·T`)، والإثباتات (`Additive` مقابل `Multiplicative`).',
        'يشمل ساندوتش الـ 3 خطوات للدوران حول `Pivot Point` والتحجيم حول `Fixed Point` والـ `Directional Scaling` والانعكاس حول المحاور.'
      ],
      slidesCount: '21 سلايد',
      readTime: '6 دقائق',
      lessonUrl: 'lesson.html?lecture=7',
      masteryUrl: 'transform-2d-mastery.html',
      masteryLabel: 'دليل مسائل التحويلات 2D',
      roadmap: [
        {
          title: 'التحجيم ثنائي الأبعاد (Scaling)',
          points: [
            'التحجيم هو التحويل الوحيد اللي بيغيّر **حجم** الجسم: `x\' = sx·x` و `y\' = sy·y`.',
            '`sx = sy` تحجيم منتظم (`Uniform`)، بينما `sx ≠ sy` تحجيم غير منتظم (`Differential`). القيم `> 1` تكبير و `< 1` تصغير.'
          ]
        },
        {
          title: 'التحويلات المركّبة وخواص التتابع',
          points: [
            'الترتيب من اليمين لليسار: `M = M2 · M1` ينفّذ `M1` أولاً! لذلك `T · R` معناها **Rotate then Translate**.',
            'الإزاحات المتتالية تجميعية (`Additive`)، الدورانات المتتالية تجميعية (`Additive`)، والتحجيمات المتتالية ضربية (`Multiplicative`).'
          ]
        },
        {
          title: 'الدوران حول Pivot والتحجيم حول Fixed Point والانعكاس',
          points: [
            'Pivot Rotation: `T(xr, yr) · R(θ) · T(-xr, -yr)` — انقل للأصل ← دوّر ← رجّع!',
            'Fixed-Point Scaling: `T(xf, yf) · S(sx, sy) · T(-xf, -yf)`.',
            'الانعكاس: حول `X` يعطي `(x, -y)`، حول `Y` يعطي `(-x, y)`، حول الأصل `(-x, -y)`.'
          ]
        }
      ],
      concepts: [
        {
          term: '1. Matrix Order & Non-Commutativity',
          tag: 'فاينل 2026 · Q1.7 & Q2.2',
          enPoints: [
            'Matrix multiplication is NOT commutative: T · R ≠ R · T.',
            'In column-vector convention, P\' = (T · R) · P applies R FIRST, then T.'
          ],
          arPoints: [
            'ضرب المصفوفات **غير إبدالي** (`Not Commutative`)؛ تغيير الترتيب بيطلع نتيجة مختلفة تماماً!',
            'في `P\' = T · R · P` المصفوفة الأقرب لـ `P` (على اليمين) تتنفذ أولاً: يعني ندور `R` ثم نزيح `T`.'
          ]
        },
        {
          term: '2. Pivot-Point Rotation & Directional Scaling',
          tag: 'فاينل 2026 Q2.4 · فاينل 2024',
          enPoints: [
            'Pivot Rotation: M = T(xr, yr) · R(θ) · T(-xr, -yr).',
            'Directional Scaling: M = R(-θ) · S(s1, s2) · R(θ).'
          ],
          arPoints: [
            'الدوران حول نقطة محورية (ساندوتش): انقل للأصل `T(-xr, -yr)` ← دوّر `R(θ)` ← رجّعها `T(xr, yr)`.',
            'التحجيم المائل على محور بزاوية `θ`: لفّ المحور `R(θ)` ← حجّم `S` ← رجّع الزاوية `R(-θ)`.'
          ]
        }
      ],
      formulas: [
        {
          title: 'مصفوفات التركيب والتحجيم والانعكاس الأساسي',
          lines: [
            'S(sx, sy) = [[sx, 0, 0], [0, sy, 0], [0, 0, 1]]  |  S⁻¹ = S(1/sx, 1/sy)',
            'Pivot Rotate: M = T(xr, yr) · R(θ) · T(-xr, -yr)',
            'Fixed Scale:  x\' = sx·x + xf(1 - sx),  y\' = sy·y + yf(1 - sy)',
            'Ref_x = diag(1, -1, 1)  |  Ref_y = diag(-1, 1, 1)  |  Ref_origin = diag(-1, -1, 1)'
          ],
          steps: [
            'إثبات فاينل 2026 Q4.1: `R(θ2) · R(θ1) = R(θ1 + θ2)` باستخدام متطابقات `cos(θ1+θ2)` و `sin(θ1+θ2)`.'
          ]
        }
      ],
      traps: [
        {
          title: 'فخ قراءة T · R من اليسار لليمين!',
          badge: 'فخ قاتل',
          points: [
            'كثير من الطلبة يفتكر `T · R` معناها Translate then Rotate — غلط! في نظامنا (Column Vectors) اليمين أولاً: **Rotate then Translate**!'
          ]
        }
      ],
      examQA: [
        {
          source: 'Final 2026 (Q1.7)',
          q: 'Composite transformation T · R means _________.',
          answer: 'Rotate then translate.',
          whyPoints: ['نضرب من اليمين لليسار: أولاً `R · P` ثم نضرب الناتج في `T`.']
        },
        {
          source: 'Final 2026 (Q2.4)',
          q: 'To rotate a point around an arbitrary pivot, what are the 3 steps?',
          answer: 'First translate the pivot to the origin, then rotate, then translate back.',
          whyPoints: ['المعادلة: `T(xr, yr) · R(θ) · T(-xr, -yr)`.']
        }
      ]
    },

    /* ========================================================================
       SUMMARY 8 — CHAPTER 4 (PART 3): NUMERICAL EXAMPLES & ARBITRARY LINE REFLECTION (28 SLIDES)
       ======================================================================== */
    '8': {
      id: '8',
      badgeCode: 'CS222 · CH4 #3 SUMMARY',
      shortTab: 'الفصل 4 (3) · الانعكاس المائل',
      shortTitle: 'ملخص المحاضرة 8 — الانعكاس حول y=x والخط العام y=ax+b',
      kicker: 'الملخص الشامل للمحاضرة الثامنة (Chapter 4 · Numerical Examples)',
      title: 'أمثلة رقمية محلولة: الانعكاس حول y = x والخط العام y = ax + b (الـ 5 خطوات)',
      leadPoints: [
        'يغطي كل الـ 28 سلايد: طريقتا الانعكاس حول `y = x`، شرط تساويهما عند `θ = 45°` فقط، والمثال المحلول للمضلع من 5 رؤوس.',
        'يشمل اشتقاق خطوات الانعكاس الخمس للخط العام `y = ax + b` وكشف وتصحيح خطأي سلايد 8 وسلايدات 24–27!',
        'يشمل الحل الكامل لسؤال فاينل 2026 Q4.3 (`y = x + 1`) وتمرين سلايد 28 (`y = 2x + 1.5`).'
      ],
      slidesCount: '28 سلايد',
      readTime: '6 دقائق',
      lessonUrl: 'lesson.html?lecture=8',
      masteryUrl: 'transform-2d-mastery.html',
      masteryLabel: 'دليل مسائل التحويلات 2D',
      roadmap: [
        {
          title: 'الحالة الثانية: الانعكاس حول القطر y = x (Slides 2–17)',
          points: [
            'الطريقة 1 (عبر محور `Y`): `R(-45°) · Ref_y · R(+45°)`.',
            'الطريقة 2 (عبر محور `X`): `R(+45°) · Ref_x · R(-45°)`.',
            'كلتا الطريقتين تعطيان نفس المصفوفة `[[0,1,0],[1,0,0],[0,0,1]]` (تبديل `x` و `y`)، لكنهما تتطابقان **فقط عند θ = 45°**!'
          ]
        },
        {
          title: 'الحالة الثالثة: الانعكاس حول خط عام y = ax + b (Slides 18–28)',
          points: [
            'الخطوات الـ 5 بالترتيب: (1) `T(0,-b)` ← (2) `R(-θ)` حيث `θ = tan⁻¹(a)` ← (3) `Ref_x` ← (4) `R(+θ)` ← (5) `T(0,+b)`.',
            'المعادلة المركبة من اليمين لليسار: `M = T(0, b) · R(θ) · Ref_x · R(-θ) · T(0, -b)`.'
          ]
        }
      ],
      concepts: [
        {
          term: '1. Diagonal Reflection y = x & Warning',
          tag: 'Slides 4–10 · موضع امتحان',
          enPoints: [
            'Ref(y = x) = [[0, 1, 0], [1, 0, 0], [0, 0, 1]] maps (x, y) -> (y, x).',
            'Warning: Way 1 (via Y) and Way 2 (via X) match ONLY when θ = 45°.'
          ],
          arPoints: [
            'الانعكاس حول خط `y = x` بيبدّل الإحداثيين `(x, y) ← (y, x)` بمصفوفة `[[0,1,0],[1,0,0],[0,0,1]]`.',
            'تحذير مهم: الطريقتان (عبر `Y` وعبر `X`) بيتساووا فقط عند `θ = 45°`، لأي زاوية تانية الزاوية مع `Y` هي `90° - θ`!'
          ]
        },
        {
          term: '2. Corrected Formula for y = ax + b',
          tag: 'Slides 21–27 · فاينل 2026 Q4.3',
          enPoints: [
            'Row 1: [cos 2θ, sin 2θ, -b·sin 2θ] | Row 2: [sin 2θ, -cos 2θ, b(1 + cos 2θ)].',
            'For y = x + b (θ = 45°): x\' = y - b and y\' = x + b.'
          ],
          arPoints: [
            'المصفوفة المصحّحة (بعد تصحيح `+b` في سلايد 24 لـ `-b`): الصف الأول آخره `-b·sin 2θ` والتاني `b(1 + cos 2θ)`.',
            'في حالة فاينل 2026 (`y = x + b` بزاوية `45°`): القانون السريع `(x\', y\') = (y - b, x + b)` وتتحقق بنقطة المنتصف!'
          ]
        }
      ],
      formulas: [
        {
          title: 'مصفوفة الانعكاس حول y = ax + b (النسخة المصححة)',
          lines: [
            'M = T(0, b) · R(θ) · Ref_x · R(-θ) · T(0, -b) ,  θ = tan⁻¹(a)',
            'M = [[cos 2θ, sin 2θ, -b·sin 2θ], [sin 2θ, -cos 2θ, b(1+cos 2θ)], [0, 0, 1]]',
            'Final 2026 (y = x + 1): M = [[0, 1, -1], [1, 0, 1], [0, 0, 1]] -> A\'(0,2), B\'(0,4), C\'(3,3)',
            'Slide 28 (y = 2x + 1.5): M = [[-0.6, 0.8, -1.2], [0.8, 0.6, 0.6], [0, 0, 1]]'
          ],
          steps: [
            'في فاينل 2026 الدكتورة اشترطت كتابة الـ 5 خطوات كتابةً قبل الضرب!'
          ]
        }
      ],
      traps: [
        {
          title: 'تصحيح خطأي سلايدات المحاضرة 8 (#8 و #24–#27)',
          badge: 'تصحيح السلايدات',
          points: [
            'سلايد 8: طبعت `-sin θ` فوق يمين في `R(-θ)` بالغلط — الصحيح **`+sin θ`** (وتم تصحيحها في سلايد 9).',
            'سلايدات 24–27: طبعت **`+b`** بدل **`-b`** في المصفوفة اليمين `T(0,-b)`! الصحيح `-b` فيظهر السالب `-2b sin θ cos θ` في العمود التالت صف 1.'
          ]
        }
      ],
      examQA: [
        {
          source: 'Final 2026 (Q4.3 · 7 Marks)',
          q: 'Reflect triangle A(1,1), B(3,1), C(2,4) about y = x + 1.',
          answer: "M = [[0,1,-1],[1,0,1],[0,0,1]] -> A'(0,2), B'(0,4), C'(3,3).",
          whyPoints: ['بالتحقق: منتصف `A` و `A\'` هو `(0.5, 1.5)` ويحقق `1.5 = 0.5 + 1` تماماً!']
        }
      ]
    },

    /* ========================================================================
       SUMMARY 9 — CHAPTER 5 (PART 1): 3D TRANSFORMATIONS (24 SLIDES)
       ======================================================================== */
    '9': {
      id: '9',
      badgeCode: 'CS222 · CH5 #1 SUMMARY',
      shortTab: 'الفصل 5 · التحويلات 3D',
      shortTitle: 'ملخص المحاضرة 9 — التحويلات ثلاثية الأبعاد (4×4)',
      kicker: 'الملخص الشامل للمحاضرة التاسعة (Chapter 5 · Part 1)',
      title: 'التحويلات الهندسية 3D: قاعدة اليد اليمنى، الإزاحة، التحجيم، والدوران (4×4)',
      leadPoints: [
        'يغطي كل الـ 24 سلايد: نظام الإحداثيات ثلاثي الأبعاد بقاعدة اليد اليمنى (`Right-Hand System`) والإحداثيات المتجانسة `4×4`.',
        'يشمل مصفوفات `3D Translation` و `3D Scaling` (حول الأصل والنقطة الثابتة) و `3D Rotation` حول المحاور الأساسية (`X, Y, Z`).',
        'يكشف سر الترتيب الدوري (`X → Y → Z → X`) لسبب عكس إشارة `sin θ` في `Ry` وقاعدة المعكوسات `R⁻¹ = Rᵀ`.'
      ],
      slidesCount: '24 سلايد',
      readTime: '6 دقائق',
      lessonUrl: 'lesson.html?lecture=9',
      masteryUrl: 'transform-3d-mastery.html',
      masteryLabel: 'دليل مسائل التحويلات 3D',
      roadmap: [
        {
          title: 'النظام ثلاثي الأبعاد والإحداثيات المتجانسة 4×4 (Slides 1–4)',
          points: [
            'في نظام اليد اليمنى (`Right-Hand Reference System`): `+X` لليمين، `+Y` لأعلى، `+Z` للخارج نحو المشاهد.',
            'النقطة 3D تُكتب كعمود `[x, y, z, 1]^T` والمصفوفات مقاسها **`4×4`**.'
          ]
        },
        {
          title: 'الإزاحة والتحجيم ثلاثي الأبعاد ومعكوسهما (Slides 5–13)',
          points: [
            'الإزاحة `T(tx, ty, tz)`: قطر واحدات و `[tx, ty, tz, 1]^T` في العمود الرابع، والمعكوس `T(-tx, -ty, -tz)`.',
            'التحجيم `S(sx, sy, sz)`: المعاملات على القطر الرئيسي، والمعكوس `S(1/sx, 1/sy, 1/sz)`.',
            'حول نقطة ثابتة `(xf, yf, zf)`: `T(xf, yf, zf) · S(sx, sy, sz) · T(-xf, -yf, -zf)`.'
          ]
        },
        {
          title: 'الدوران حول المحاور الأساسية X, Y, Z ومعكوسه (Slides 14–24)',
          points: [
            '`Rx` (Pitch): `x` ثابت | `Ry` (Yaw): `y` ثابت | `Rz` (Roll): `z` ثابت.',
            'بسبب الترتيب الدوري `X → Y → Z → X`، في `Ry` فقط تكون `+sin θ` في الصف الأول و `-sin θ` في الصف الثالث!',
            'كل مصفوفة دوران 3D متعامدة: `R⁻¹(θ) = R(-θ) = Rᵀ(θ)`.'
          ]
        }
      ],
      concepts: [
        {
          term: '1. Right-Hand Coordinate System & Positive Rotation',
          tag: 'Slides 3–4 · أساسي',
          enPoints: [
            'Point right-hand thumb along the positive axis; curled fingers show positive (CCW) rotation.',
            '3D homogeneous column vector: P = [x, y, z, 1]^T; all transform matrices are 4×4.'
          ],
          arPoints: [
            'وجّه إبهام اليد اليمنى مع المحور الموجب، فاتجاه لف الأصابع يوريك اتجاه الدوران الموجب (`CCW`).',
            'في `3D` النقطة بتبقى عمود `4×1`: `[x, y, z, 1]^T` وكل مصفوفة تحويل بتبقى `4×4`.'
          ]
        },
        {
          term: '2. Pitch (X), Yaw (Y), Roll (Z) & The Y-Axis Sign Flip',
          tag: 'Slides 14–24 · موضع امتحان',
          enPoints: [
            'Rz (Roll): x\' = x cos θ - y sin θ, y\' = x sin θ + y cos θ, z\' = z.',
            'Rx (Pitch): x\' = x, y\' = y cos θ - z sin θ, z\' = y sin θ + z cos θ.',
            'Ry (Yaw): x\' = x cos θ + z sin θ, y\' = y, z\' = -x sin θ + z cos θ.'
          ],
          arPoints: [
            'الدوران حول `Z` (`Roll`): إحداثي `z` ثابت، و `x, y` بيلفّوا زي الدوران الـ `2D` العادي.',
            'الدوران حول `X` (`Pitch` — المقرر في سلايدات 9): إحداثي `x` ثابت، و `y, z` بيلفّوا في مستوى `YZ`.',
            'الدوران حول `Y` (`Yaw`): إحداثي `y` ثابت، و**انتبه لفخ الإشارة**: `z` بتاخد `+sin θ` في `x\'` و `x` بتاخد `-sin θ` في `z\'`!'
          ]
        }
      ],
      formulas: [
        {
          title: 'ملخص المصفوفات الأربع 4×4 ومعكوساتها',
          lines: [
            'T(tx,ty,tz): col 4 = [tx, ty, tz, 1]^T       |  T⁻¹ = T(-tx, -ty, -tz)',
            'S(sx,sy,sz): diag(sx, sy, sz, 1)              |  S⁻¹ = diag(1/sx, 1/sy, 1/sz, 1)',
            'Rx(θ): row2=[0, c, -s, 0], row3=[0, s, c, 0]  |  Rx⁻¹ = Rx(-θ) = Rxᵀ',
            'Ry(θ): row1=[c, 0, +s, 0], row3=[-s, 0, c, 0] |  Ry⁻¹ = Ry(-θ) = Ryᵀ',
            'Rz(θ): row1=[c, -s, 0, 0], row2=[s, c, 0, 0]  |  Rz⁻¹ = Rz(-θ) = Rzᵀ'
          ],
          steps: [
            'للتحقق دائماً: المحور الذي ندور حوله لا تتغير قيمته أبداً، ومجموع مربعات أي صف دوران يساوي `1`.'
          ]
        }
      ],
      traps: [
        {
          title: 'أخطر فخ في 3D: إشارة sin θ في مصفوفة Ry!',
          badge: 'فخ قاتل',
          points: [
            'في `Rx` و `Rz`: `-sin θ` فوق يمين و `+sin θ` تحت شمال.',
            'في `Ry` العكس تماماً: **`+sin θ`** في `(صف 1، عمود 3)` و **`-sin θ`** في `(صف 3، عمود 1)`!'
          ]
        }
      ],
      examQA: [
        {
          source: 'Lecture 9 Core Question',
          q: 'Why does Ry(θ) have +sin θ in row 1 and -sin θ in row 3 unlike Rx and Rz?',
          answer: 'Because of the cyclic right-hand axis order X → Y → Z → X, where the plane perpendicular to Y starts with Z followed by X.',
          whyPoints: ['الترتيب الدوري يحافظ على قاعدة اليد اليمنى عند تدوير المحاور الثلاثة.']
        },
        {
          source: 'Lecture 9 Inverse Question',
          q: 'What are the inverse matrices for 3D Translation, 3D Scaling, and 3D Rotation?',
          answer: 'T(-tx, -ty, -tz), S(1/sx, 1/sy, 1/sz), and R(-θ) = Rᵀ(θ).',
          whyPoints: ['تبديل الإشارة للإزاحة، المقلوب للتحجيم، والمدوّر للدوران.']
        }
      ]
    },

    /* ========================================================================
       SUMMARY 10 — CHAPTER 5 (PART 2): 3D TRANSFORMATIONS #2 (29 SLIDES)
       ======================================================================== */
    '10': {
      id: '10',
      badgeCode: 'CS222 · CH5 #2 SUMMARY',
      shortTab: 'الفصل 5 · 2 (Shear والتركيب)',
      shortTitle: 'ملخص المحاضرة 10 — دوران Y و Z، القص 3D Shear، والتركيب حول نقطة ثابتة',
      kicker: 'الملخص الشامل للمحاضرة العاشرة (Chapter 5 · Part 2)',
      title: 'استكمال التحويلات 3D: دوران Y و Z، القص 3D Shear، التركيب، والدوران والتحجيم حول نقطة عامة',
      leadPoints: [
        'يغطي كل الـ 29 سلايد: مصفوفات الدوران `R3_y(θ)` و `R3_z(θ)` ومعكوسهما `R(-θ) = Rᵀ(θ)`، مع فخ إشارة `sin θ` في `R3_y`.',
        'يشرح القص ثلاثي الأبعاد `3D x-Shear` بمعادلة `x\' = x + y cot θ` ومعكوسه `H_x(-θ)` والقص في مستوى `x-z`.',
        'يلخص تركيب التحويلات (`q = C·B·A·p`) واشتقاق مصفوفات التحجيم والدوران حول نقطة عامة — مع **تصحيح أخطاء السلايدات 24 و 28 و 29**!'
      ],
      slidesCount: '29 سلايد',
      readTime: '6 دقائق',
      lessonUrl: 'lesson.html?lecture=10',
      masteryUrl: 'transform-3d-mastery.html',
      masteryLabel: 'دليل مسائل التحويلات 3D',
      roadmap: [
        {
          title: 'الدوران حول Y و Z ومعكوسهما (Slides 1–9)',
          points: [
            '`R3_y(θ)`: `y` ثابت، صف 1 فيه `+sin θ` وصف 3 فيه `-sin θ` (`x\' = x cos θ + z sin θ`, `z\' = -x sin θ + z cos θ`).',
            '`R3_z(θ)`: `z` ثابت، نفس مصفوفة دوران 2D في الركن العلوي الأيسر (`x\' = x cos θ - y sin θ`, `y\' = x sin θ + y cos θ`).',
            'الدوران تحويل جسم صلب (`Rigid-Body`) بلا تشويه، ومعكوسه دائماً `R⁻¹(θ) = R(-θ) = Rᵀ(θ)`.'
          ]
        },
        {
          title: 'القص ثلاثي الأبعاد 3D Shear (Slides 10–15)',
          points: [
            'سحب الأعلى يميناً والأسفل يساراً يعطي `x-shear` دون تغيير `y` أو `z`: **`x\' = x + y cot θ`, `y\' = y`, `z\' = z`**.',
            'المصفوفة `H_x(θ)`: مصفوفة وحدة `4×4` مع وضع `cot θ` في `(صف 1، عمود 2)`، ومعكوسها `H_x⁻¹(θ) = H_x(-θ)` (لأن `cot(-θ) = -cot θ`).',
            'قص في `x` متبوعاً بقص في `z` يبقي `y` ثابتاً ويُعتبر قصاً في مستوى `x - z`.'
          ]
        },
        {
          title: 'تركيب التحويلات والدوران والتحجيم حول نقطة عامة (Slides 16–29)',
          points: [
            'خط الأنابيب `p → A → B → C → q` يُكتب من اليمين لليسار: **`q = C · B · A · p`** (بخاصية الدمج `Associativity`).',
            'ساندوتش النقطة الثابتة: **`M = T(p_f) · Transform · T(-p_f)`** (السالب يمين، التحويل وسط، الموجب يسار).',
            'تنبيه ذهبي: سلايد 24 فيها خطآن مطبعيان (مصححان في 27)، وعنوانا سلايد 28 و 29 مبدّلان (`28` هي `X-axis` و `29` هي `Y-axis`!).'
          ]
        }
      ],
      concepts: [
        {
          term: '1. 3D x-Shear Matrix H_x(θ) & Its Inverse',
          tag: 'Slides 10–15 · موضع امتحان',
          enPoints: [
            'x\' = x + y cot θ, y\' = y, z\' = z (neither y nor z changes).',
            'H_x⁻¹(θ) = H_x(-θ) since cot(-θ) = -cot θ; x-shear then z-shear = shear in x-z plane.'
          ],
          arPoints: [
            'القص في اتجاه `x` يضيف `y cot θ` لإحداثي `x` فقط، والـ `cot θ` توضع في `(صف 1، عمود 2)` من مصفوفة الوحدة `4×4`.',
            'المعكوس هو `H_x(-θ)` بعكس اتجاه القص (تبديل `cot θ` بـ `-cot θ`).'
          ]
        },
        {
          term: '2. Concatenation & Fixed-Point Composite Matrices',
          tag: 'Slides 16–29 · سؤال اشتقاق فاينل',
          enPoints: [
            'Sequential transforms A then B then C on p give q = C · B · A · p (right-to-left).',
            'Fixed-point transform about p_f: M = T(p_f) · [R or S] · T(-p_f).'
          ],
          arPoints: [
            'الأقرب للنقطة `p` (على اليمين) هو التحويل الأول الذي يُطبّق، ونستفيد من التجميعية (`Associativity`) لحساب مصفوفة واحدة `4×4`.',
            'في الدوران حول نقطة عامة: الصف الخاص بالمحور الثابت يكون عموده الرابع **`0`** دائماً (`-t + t = 0`).'
          ]
        }
      ],
      formulas: [
        {
          title: 'ملخص المصفوفات المركّبة الأربعة (Slides 26–29 — مصحّحة بالكامل)',
          lines: [
            'H_x(θ): I_4 with (1,2) = cot θ                 |  H_x⁻¹(θ) = H_x(-θ)',
            'Fixed Scale (xg,yg,zg): diag(sx,sy,sz,1), col4 = [xg-xg·sx, yg-yg·sy, zg-zg·sz, 1]',
            'Fixed R3_z (tx,ty,tz) [Slide 27]: col4 = [-tx·c+ty·s+tx, -tx·s-ty·c+ty, 0, 1]',
            'Fixed R3_x (tx,ty,tz) [Slide 28]: col4 = [0, -ty·c+tz·s+ty, -ty·s-tz·c+tz, 1]',
            'Fixed R3_y (xg,yg,zg) [Slide 29]: col4 = [-xg·c-zg·s+xg, 0, +xg·s-zg·c+zg, 1]'
          ],
          steps: [
            'حيلة التحقق في اللجنة: اضرب المصفوفة في النقطة الثابتة نفسها `(tx, ty, tz, 1)^T` — لازم ترجع لك نفس النقطة بالظبط!'
          ]
        }
      ],
      traps: [
        {
          title: 'إنقاذ الامتحان: تبديل العنوان بين سلايد 28 وسلايد 29 وخطأ سلايد 24!',
          badge: 'تنبيه ذهبي',
          points: [
            'في سلايد 24: الصف 2 العمود 4 الصحيح يبدأ بـ **`y_f`** (مش `x_f`)، والصف 3 الصحيح هو **`[0, 0, 1, 0]`** (مصحح في سلايد 27).',
            'في سلايد 28: العنوان مكتوب `y-axis` لكن المصفوفة المشتقة هي **`X-axis`** (`Row 1 = [1, 0, 0, 0]`).',
            'في سلايد 29: العنوان مكتوب `x-axis` لكن المصفوفة المشتقة هي **`Y-axis`** (`Row 2 = [0, 1, 0, 0]`).'
          ]
        }
      ],
      examQA: [
        {
          source: 'Lecture 10 · Slide 14–15',
          q: 'Write the 4×4 matrix for 3D x-shear H_x(θ) and its inverse H_x⁻¹(θ).',
          answer: 'H_x(θ) is the 4×4 identity matrix with cot θ at Row 1 Col 2; its inverse is H_x(-θ) with -cot θ at Row 1 Col 2.',
          whyPoints: ['بما أن `cot(-θ) = -cot θ`، يكون `H_x(θ) · H_x(-θ) = I_4`.']
        },
        {
          source: 'Lecture 10 · Slide 25 Exercise',
          q: 'Derive the composite matrix for 3D rotation about the x-axis and y-axis about general point (a, b, c).',
          answer: 'Use M = T(a,b,c) · R3(θ) · T(-a,-b,-c). For X: col4 = [0, -b cosθ + c sinθ + b, -b sinθ - c cosθ + c, 1]. For Y: col4 = [-a cosθ - c sinθ + a, 0, a sinθ - c cosθ + c, 1].',
          whyPoints: ['اضرب `T(a,b,c)·R` أولاً بوضع `(a,b,c)` في العمود 4، ثم اضرب في `T(-a,-b,-c)`.']
        }
      ]
    },

    /* ========================================================================
       SUMMARY 11 — CHAPTER 4 (#3): 2D NUMERICAL EXAMPLES (24 SLIDES)
       ======================================================================== */
    '11': {
      id: '11',
      badgeCode: 'CS222 · CH4 #3 SUMMARY',
      shortTab: 'الفصل 4 · 3 (أمثلة رقمية)',
      shortTitle: 'ملخص الفصل 4 (#3) — أمثلة رقمية وتمارين على التحويلات الأساسية 2D',
      kicker: 'الملخص الشامل للفصل الرابع · الجزء الثالث (24 سلايد)',
      title: 'أمثلة رقمية محلولة: إزاحة المثلث، التحجيم غير المنتظم، ودوران البيت 45° مع عقارب الساعة',
      leadPoints: [
        'يغطي كل الـ 24 سلايد بالتفصيل: المثال 1 (إزاحة مثلث `T(4, 3)`)، المثال 2 (تحجيم مثلث `S(2, 1.5)` غير منتظم)، والمثال 3 (دوران شكل بيت من 5 رؤوس بزاوية `45°` مع عقارب الساعة `CW`).',
        'يشمل الحل النموذجي الكامل للـ **3 تمارين في آخر المحاضرة (Slide 24)** على المعين `(5,1), (7,2), (5,3), (3,2)`: الإزاحة `(7,2)`، التحجيم `(3,2)`، والدوران `30° CCW`.',
        'ينبّه على أهم فخ: كلمة `Clockwise` تعني **`θ = -45°`** (`cos(-45°)=0.707`, `sin(-45°)=-0.707`) وتصحيح خطأ الترقيم في سلايد 11.'
      ],
      slidesCount: '24 سلايد',
      readTime: '5 دقائق',
      lessonUrl: 'lesson.html?lecture=11',
      masteryUrl: 'transform-2d-mastery.html',
      masteryLabel: 'افتح دليل مسائل التحويلات 2D',
      roadmap: [
        {
          title: 'مثال 1 و 2: إزاحة وتحجيم المثلث بمصفوفات 3×3 (Slides 2–13)',
          points: [
            'مثال 1 — `T(4, 3)` على `V1(2,1), V2(6,2), V3(4,5)` ← `V1\'(6,4), V2\'(10,5), V3\'(8,8)` (Rigid-Body بدون تشويه).',
            'مثال 2 — `S(2, 1.5)` على `V1(2,2), V2(4,2), V3(3,4)` ← `V1\'(4,3), V2\'(8,3), V3\'(6,6)` (التحجيم حول الأصل يكبّر الشكل ويُبعده عن الأصل!).'
          ]
        },
        {
          title: 'مثال 3: دوران بيت من 5 رؤوس 45° Clockwise (Slides 14–23)',
          points: [
            'رؤوس البيت: `V1(5,1), V2(7,2), V3(7,3), V4(6,3), V5(5,4)` مع زاوية سالبة `θ = -45°`.',
            'المعادلة السريعة: `x\' = 0.707(x + y)` و `y\' = 0.707(-x + y)` ← `V1\'(4.24, -2.83)` حتى `V5\'(6.36, -0.71)`.'
          ]
        },
        {
          title: 'تمارين المعين الثلاثة (Slide 24 — محلولة بالكامل)',
          points: [
            'تمرين 1: `T(7,2)` ← `(12,3), (14,4), (12,5), (10,4)`.',
            'تمرين 2: `S(3,2)` ← `(15,2), (21,4), (15,6), (9,4)`.',
            'تمرين 3: `R(+30° CCW)` (`cos30°=0.866, sin30°=0.5`) ← `(3.83, 3.37), (5.06, 5.23), (2.83, 5.10), (1.60, 3.23)`.'
          ]
        }
      ],
      concepts: [
        {
          term: '1. Clockwise (-θ) vs Counterclockwise (+θ) Matrix Signs',
          tag: 'Slides 14–23 · فخ مضمون',
          enPoints: [
            'CW 45° means θ = -45°: cos(-45°) = +0.7071, sin(-45°) = -0.7071.',
            'Therefore Row 1 is [0.7071, +0.7071, 0] and Row 2 is [-0.7071, 0.7071, 0].'
          ],
          arPoints: [
            'في الدوران مع عقارب الساعة (`CW`) إشارة `+sin` تطلع فوق يمين و `-sin` تنزل تحت شمال.',
            'مثال البيت `V1(5,1) → (4.24, -2.83)` بيتحقق بالمسافة من الأصل: `√(5²+1²) = √26 = √(4.24²+(-2.83)²) ✓`.'
          ]
        }
      ],
      formulas: [
        {
          title: 'ملخص نتائج الأمثلة الـ 3 والتمارين الـ 3',
          lines: [
            'Ex1 T(4,3):   (2,1)→(6,4) | (6,2)→(10,5) | (4,5)→(8,8)',
            'Ex2 S(2,1.5): (2,2)→(4,3) | (4,2)→(8,3)  | (3,4)→(6,6)',
            'Ex3 R(-45°):  V1\'(4.24,-2.83), V2\'(6.36,-3.54), V3\'(7.07,-2.83), V4\'(6.36,-2.12), V5\'(6.36,-0.71)',
            'Slide 24 Diamond Exercises: T(7,2) | S(3,2) | R(+30° CCW)'
          ],
          steps: ['تذكّر: عند ضرب مصفوفة `3×3` في مضلع، يمكنك تجميع كل الرؤوس كأعمدة في مصفوفة واحدة `3×N`!']
        }
      ],
      traps: [
        {
          title: 'التحجيم حول الأصل يُغيّر موقع الشكل + خطأ ترقيم سلايد 11',
          badge: 'تنبيهات المحاضرة',
          points: [
            'التحجيم حول الأصل `S(sx, sy)` يُغيّر الحجم ويُبعد الشكل عن نقطة الأصل في نفس الوقت — وده السبب إننا محتاجين `Fixed-Point Scaling` في المحاضرة التالية!',
            'في سلايد 11 مكتوب "Step 2: Scaled V3" بالغلط بدل "Step 3"، والحساب الرياضي نفسه صحيح تماماً.'
          ]
        }
      ],
      examQA: [
        {
          source: 'Ch4 Lecture #3 · Slides 14–23',
          q: 'Rotate vertex V1(5, 1) of the house polygon by 45° clockwise about the origin.',
          answer: "V1' = (0.7071×5 + 0.7071×1, -0.7071×5 + 0.7071×1) = (4.24, -2.83).",
          whyPoints: ['بسبب كلمة `clockwise` نعوّض بـ `θ = -45°`، فينزل الرأس للربع الرابع `y\' < 0`.']
        }
      ]
    },

    /* ========================================================================
       SUMMARY 12 — CHAPTER 4 (#4): PIVOT, FIXED & DIRECTIONAL SCALING (28 SLIDES)
       ======================================================================== */
    '12': {
      id: '12',
      badgeCode: 'CS222 · CH4 #4 SUMMARY',
      shortTab: 'الفصل 4 · 4 (Directional Scaling)',
      shortTitle: 'ملخص الفصل 4 (#4) — الدوران المحوري، النقطة الثابتة، و General Scaling Directions',
      kicker: 'الملخص الشامل للفصل الرابع · الجزء الرابع (28 سلايد)',
      title: 'الدوران حول Pivot Point، التحجيم حول Fixed Point، والتحجيم الاتجاهي على قطر مائل بزاوية θ',
      leadPoints: [
        'يغطي كل الـ 28 سلايد: اشتقاق مصفوفة الدوران حول `Pivot Point (xr, yr)` مع **حل تمرين سلايد 9** (دوران المعين حول `(5, 3)` بزاوية `45° CCW`).',
        'يشرح اشتقاق `General Fixed-Point Scaling` (`T(xf,yf)·S(sx,sy)·T(-xf,-yf)`) مع المصفوفة الجاهزة والعمود الثالث `[xf(1-sx), yf(1-sy), 1]^T`.',
        'يشرح بالتفصيل فكرة **`General Scaling Directions`** (`R(-θ)·S(s1,s2)·R(θ)`) ومثال مدّ مربع الوحدة على القطر المائل بزاوية `45°` (`[[3/2, 1/2], [1/2, 3/2]]`) مع كشف الخطأ المطبعي في سلايد 24!'
      ],
      slidesCount: '28 سلايد',
      readTime: '6 دقائق',
      lessonUrl: 'lesson.html?lecture=12',
      masteryUrl: 'transform-2d-mastery.html',
      masteryLabel: 'افتح دليل مسائل التحويلات 2D',
      roadmap: [
        {
          title: 'الدوران حول نقطة محورية + تمرين سلايد 9 (Slides 2–10)',
          points: [
            '`M = T(xr, yr) · R(θ) · T(-xr, -yr)` ← العمود 3 هو `[xr(1-cosθ)+yr sinθ, yr(1-cosθ)-xr sinθ, 1]^T`.',
            'تمرين سلايد 9: المعين `V1(5,1), V2(7,2), V3(5,3), V4(3,2)` حول `(5,3)` بزاوية `+45°`: الرأس `V3(5,3)` ثابت لا يتحرك، و `V1\'(6.41, 1.59)` و `V2\'(7.12, 3.71)` و `V4\'(4.29, 0.88)`!'
          ]
        },
        {
          title: 'التحجيم حول نقطة ثابتة Fixed Point (Slides 11–17)',
          points: [
            '`M = T(xf, yf) · S(sx, sy) · T(-xf, -yf)` ← النقطة `(xf, yf)` تظل ثابتة تماماً وباقي الرؤوس تتمدد حولها.',
            'المعادلات المباشرة: `x\' = sx·x + xf(1 - sx)` و `y\' = sy·y + yf(1 - sy)`.'
          ]
        },
        {
          title: 'التحجيم الاتجاهي General Scaling Directions (Slides 18–28)',
          points: [
            'لمدّ جسم بمعاملين `s1, s2` في اتجاهين مائلين بزاوية `θ`: **`M = R(-θ) · S(s1, s2) · R(θ)`**.',
            'مثال المحاضرة (`s1=1, s2=2, θ=45°`): `M = [[3/2, 1/2, 0], [1/2, 3/2, 0], [0, 0, 1]]` ← مربع الوحدة `(0,0),(1,0),(1,1),(0,1)` يتحول إلى `(0,0),(1.5,0.5),(2,2),(0.5,1.5)`!'
          ]
        }
      ],
      concepts: [
        {
          term: '1. General Scaling Directions Formula & Symmetry',
          tag: 'Slides 18–28 · فكرة فاينل متميزة',
          enPoints: [
            'M = R(-θ) · S(s1, s2) · R(θ) produces a symmetric 2×2 upper-left block.',
            'Entries: m11 = s1 cos²θ + s2 sin²θ, m22 = s1 sin²θ + s2 cos²θ, m12 = m21 = (s2 - s1) cosθ sinθ.'
          ],
          arPoints: [
            'المصفوفة الناتجة دائماً **متماثلة** (`m12 = m21`) لأن القطر الفرعي فيه `(s2 - s1) cosθ sinθ` (أو `(s1 - s2)` حسب اتجاه الدوران الأول).',
            'عند `s1=1, s2=2, θ=45°`: القطر الرئيسي `3/2 = 1.5` والقطر الفرعي `1/2 = 0.5`، فالمربع يتحول لمعين ممدود للضعف على القطر `y = x`!'
          ]
        }
      ],
      formulas: [
        {
          title: 'المصفوفات الثلاث الذهبية في المحاضرة',
          lines: [
            'Pivot R(xr,yr,θ): col3 = [xr(1-c)+yr·s , yr(1-c)-xr·s , 1]^T',
            'Fixed S(xf,yf):   col3 = [xf(1-sx) , yf(1-sy) , 1]^T',
            'Directional S:    M = R(-θ)·S(s1,s2)·R(θ)  |  For (1,2,45°): [[1.5, 0.5, 0], [0.5, 1.5, 0], [0, 0, 1]]'
          ],
          steps: ['تحقق سريع في Directional Scaling عند `(1,1)` على القطر `45°`: `(1.5+0.5, 0.5+1.5) = (2, 2)` — تضاعف الطول بالظبط ×2!']
        }
      ],
      traps: [
        {
          title: 'كشف الخطأ المطبعي في سلايد 24 (m22)',
          badge: 'تصحيح السلايدات',
          points: [
            'في سلايد 24، العنصر `(2, 2)` كُتب مطبعياً `1·cos²45 + 2·sin²45` بدل الصحيح **`1·sin²45 + 2·cos²45`**.',
            'عند `45°` بالذات الناتج العددي واحد (`3/2`) لأن `sin 45° = cos 45°`، لكن لأي زاوية أخرى مثل `30°` أو `60°` لازم تكتب الصيغة الصحيحة `s1 sin²θ + s2 cos²θ`!'
          ]
        }
      ],
      examQA: [
        {
          source: 'Ch4 Lecture #4 · Slides 22–28',
          q: 'Find the composite matrix to stretch the unit square by s1 = 1, s2 = 2 along axes rotated by 45°, and give the transformed vertices.',
          answer: 'M = [[3/2, 1/2, 0], [1/2, 3/2, 0], [0, 0, 1]]; vertices become (0,0), (1.5,0.5), (2,2), (0.5,1.5).',
          whyPoints: ['بضرب `R(-45°)·S(1,2)·R(45°)` ينتج قطر رئيسي `1.5` وفرعي `0.5` فيتضاعف قطر المربع من `(1,1)` إلى `(2,2)`.']
        }
      ]
    },

    /* ========================================================================
       SUMMARY 13 — CHAPTER 4 (#5): COMBINED T·R·S & POINT REFLECTION (25 SLIDES)
       ======================================================================== */
    '13': {
      id: '13',
      badgeCode: 'CS222 · CH4 #5 SUMMARY',
      shortTab: 'الفصل 4 · 5 (T·R·S والانعكاس)',
      shortTitle: 'ملخص الفصل 4 (#5) — التركيب الثلاثي T·R·S والانعكاس حول الأصل ونقطة عامة (3, 2)',
      kicker: 'الملخص الشامل للفصل الرابع · الجزء الخامس (25 سلايد)',
      title: 'التركيب الثلاثي حول مركز الثقل T·R(c)·S(c)، الانعكاس حول الأصل، وتمرين النقطة (3, 2)',
      leadPoints: [
        'يغطي كل الـ 25 سلايد: تركيب **3 تحويلات متتالية** (تكبير حول المركز `S` ثم دوران حول المركز `R` ثم إزاحة `T`) في مصفوفة واحدة `M = T · R(xc,yc,θ) · S(xc,yc,sx,sy)`.',
        'يكشف ويُصحّح **أخطاء السلايدات 5 و 7 و 9** (تأكيداً بالمصفوفة الصحيحة في سلايد 10): `xc(1-sx)` وليس `sy`، وعلامتا `+yc sinθ` و `-xc sinθ`!',
        'يشرح الحالة الأولى للانعكاس حول الأصل (`Ref(0,0) = Ref(x)·Ref(y) = Ref(y)·Ref(x) = R(180°)`) ومثال المضلع الخماسي، ثم **الحل الكامل لتمرين سلايد 25** (الانعكاس حول النقطة العامة `(3, 2)`!).'
      ],
      slidesCount: '25 سلايد',
      readTime: '6 دقائق',
      lessonUrl: 'lesson.html?lecture=13',
      masteryUrl: 'transform-2d-mastery.html',
      masteryLabel: 'افتح دليل مسائل التحويلات 2D',
      roadmap: [
        {
          title: 'التركيب الثلاثي حول مركز الثقل (Slides 2–10)',
          points: [
            'الترتيب الزمني: (1) تحجيم حول `(xc,yc)` ← (2) دوران حول `(xc,yc)` ← (3) إزاحة `T(tx, ty)`.',
            'الضرب من اليمين لليسار: **`M = T(tx, ty) · R(xc, yc, θ) · S(xc, yc, sx, sy)`** ← العمود 3 يجمع الإزاحة النهائية بعد التكبير والدوران.'
          ]
        },
        {
          title: 'الانعكاس حول الأصل وإبدالية Ref(x)·Ref(y) (Slides 11–24)',
          points: [
            '`Ref(0,0) = Ref(x)·Ref(y) = Ref(y)·Ref(x) = diag(-1, -1, 1) = R(180°)` — الانعكاسان حول المحورين **إبداليان**!',
            'مثال المضلع الخماسي `(5,1),(7,2),(7,3),(6,3),(5,4)` ← `(-5,-1),(-7,-2),(-7,-3),(-6,-3),(-5,-4)` في الربع الثالث.'
          ]
        },
        {
          title: 'تمرين سلايد 25: الانعكاس حول نقطة عامة (3, 2)',
          points: [
            'الساندوتش: **`M = T(3, 2) · Ref(0,0) · T(-3, -2) = [[-1, 0, 6], [0, -1, 4], [0, 0, 1]]`**!',
            'القانون السريع للانعكاس حول أي نقطة `(xp, yp)`: **`x\' = 2xp - x` و `y\' = 2yp - y`** ← لنقطة `(3,2)`: `(6-x, 4-y)` ← الرؤوس الخمسة تصبح `(1,3),(-1,2),(-1,1),(0,1),(1,0)`!'
          ]
        }
      ],
      concepts: [
        {
          term: '1. Reflection about an Arbitrary Point (xp, yp) — Slide 25',
          tag: 'Slide 25 Exercise · فكرة جديدة مميزة',
          enPoints: [
            'M = T(xp, yp) · Ref(0,0) · T(-xp, -yp) = [[-1, 0, 2xp], [0, -1, 2yp], [0, 0, 1]].',
            'Equivalently: a 180° rotation about pivot (xp, yp), so midpoint of P and P\' is always (xp, yp)!'
          ],
          arPoints: [
            'الانعكاس حول أي نقطة عامة `(xp, yp)` يكافئ دوران `180°` حول نفس النقطة، ويُعطي `x\' = 2xp - x` و `y\' = 2yp - y`.',
            'اختبار التحقق السريع: متوسط `(x, y)` و `(x\', y\')` لازم يطلع بالظبط `(xp, yp)` = `(3, 2)`!'
          ]
        }
      ],
      formulas: [
        {
          title: 'ملخص مصفوفتي المحاضرة (التركيب الثلاثي + انعكاس النقطة)',
          lines: [
            'Combined T·R(c)·S(c) [Slide 10]:',
            '  Row1 = [sx·c, -sy·s, xc(1-sx)c - yc(1-sy)s + xc(1-c) + yc·s + tx]',
            '  Row2 = [sx·s,  sy·c, xc(1-sx)s + yc(1-sy)c + yc(1-c) - xc·s + ty]',
            'Point Reflection (3, 2) [Slide 25]: M = [[-1, 0, 6], [0, -1, 4], [0, 0, 1]] -> (6-x, 4-y)'
          ],
          steps: ['ببساطة في التركيب الثلاثي: اضرب `S` ثم `R` ثم `T` خطوة بخطوة، أو عوّض مباشرة وتأكد أن النقطة `(xc, yc)` تتحول إلى `(xc + tx, yc + ty)`!']
        }
      ],
      traps: [
        {
          title: 'تصحيح أخطاء سلايدات 5 و 7 و 9 في المحاضرة (مؤكّد بسلايد 10!)',
          badge: 'إنقاذ الامتحان',
          points: [
            'سلايد 5: كُتب `xc(1 - sy)` في `(صف 1، عمود 3)` بالغلط — الصحيح **`xc(1 - sx)`** (كما ورد صحيحاً في سلايد 3).',
            'سلايد 7 و 9: كُتب `+ xc sin θ` في صف 1 و `- yc sin θ` في صف 2 بالغلط — الصحيح **`+ yc sin θ`** في صف 1 و **`- xc sin θ`** في صف 2 (كما ظهر صحيحاً في ناتج سلايد 10!).'
          ]
        }
      ],
      examQA: [
        {
          source: 'Ch4 Lecture #5 · Slide 25 Exercise',
          q: 'Find the composite matrix to reflect the polygon V1(5,1)..V5(5,4) about the point (3, 2) and compute V1\' and V5\'.',
          answer: "M = T(3,2)·Ref(0,0)·T(-3,-2) = [[-1,0,6],[0,-1,4],[0,0,1]] -> V1'(1, 3), V5'(1, 0).",
          whyPoints: ['بالتحقق: منتصف `V1(5,1)` و `V1\'(1,3)` هو `((5+1)/2, (1+3)/2) = (3, 2)` بالظبط!']
        }
      ]
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
