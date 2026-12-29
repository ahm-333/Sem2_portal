/* Report Writing, lecture 2. The words are those of the RW_Ch1_to_4_Deep_Basmaga notes; only their markup was tidied. */
(window.RW_LESSONS ??= {})[2] = {
  name: 'المحاضرة 2',
  title: 'Lecture 2: Planning, Task Analysis & Creating Titles',

  map: [
    {title: '🗓️ فلسفة التخطيط', items: ['Systematic Order, Logic, Clarity', 'Considered throughout project', 'Phase 1: Planning (task, title, structure)', 'Phase 2: Creation | Phase 3: Finishing']},
    {title: '⏱️ أرقام الوقت', items: ['Start ≤ 1/3 total timeframe', 'Double the estimated timeframe!', 'Title & Structure: 1 day', 'Text: 3 pages/day | Check: 1–2 weeks']},
    {title: '🔍 تحليل المهمة', items: [
      'Target Reader: knowledge, interests, expectations',
      'Purpose → Content, Structure, Detail, Presentation',
      'Resources: People, Equipment, Info',
      'Take written notes immediately!'
    ]},
    {title: '🏷️ صياغة العنوان', items: ['5 Reqs: Clear, True, Concise, Melody, Curiosity', '6 Steps → Read aloud → Variants', 'Avoid: Too broad / Overloaded', 'CAMS: Full in Title + Acronym in Subtitle']}
  ],

  parts: [
    {
      title: '1️⃣ فلسفة التخطيط والمبادئ الثلاثة (Before You Start Writing)',
      html: `
        <div class="b-stack">
          <div class="b-card">
            <div class="b-label">📌 القاعدة الذهبية للتخطيط</div>
            <p><mark>Good Technical Reports are planned before they are written.</mark> — يعني التقرير مش بيتكتب عشوائي وبعدين يتظبط! <mark>Planning the report is part of doing the project.</mark></p>
          </div>
          <div class="b-grid-2">
            <div class="b-card">
              <div class="b-label">🎯 التخطيط يركز على 6 محاور</div>
              <p>1) فهم المهمة (<mark>Understanding task</mark>)، 2) تعريف التقرير، 3) إنشاء العنوان، 4) تصميم الهيكل، 5) تنظيم معلومات المشروع، 6) الحفاظ على الاتساق (<mark>Consistency</mark>).</p>
            </div>
            <div class="b-card">
              <div class="b-label">⚖️ المبادئ الثلاثة (طوال المشروع!)</div>
              <p>1) <mark>Systematic Order</mark> (الترتيب المنهجي)<br>2) <mark>Logic</mark> (المنطق)<br>3) <mark>Clarity</mark> (الوضوح)<br><span class="is-small is-muted">تُراعى طوال المشروع مش بس بعد نهاية الكتابة!</span></p>
            </div>
          </div>
        </div>
      `,
      traps: ['المبادئ الثلاثة تُراعى طوال المشروع وليس بعد الانتهاء من الكتابة فقط!']
    },
    {
      title: '2️⃣ دورة حياة التقرير (The Three Phases) وخطوات العمل الـ 14 (Fig. 2.1)',
      html: `
        <div class="b-stack">
          <div class="b-grid-3">
            <div class="b-card is-blue"><strong>1. <mark>Planning</mark></strong>
              <ul class="b-list">
                <li>• Analyze the task</li>
                <li>• Create / check the title</li>
                <li>• Develop the structure</li>
              </ul>
            </div>
            <div class="b-card is-purple"><strong>2. <mark>Creation</mark></strong>
              <ul class="b-list">
                <li>• Search & use literature</li>
                <li>• Write text (on computer)</li>
                <li>• Create figures & tables</li>
                <li>• Develop detailed structure</li>
              </ul>
            </div>
            <div class="b-card is-emerald"><strong>3. <mark>Finishing</mark></strong>
              <ul class="b-list">
                <li>• Proofread & corrections</li>
                <li>• Final check</li>
                <li>• Create PDF / print</li>
                <li>• Copy, bind & distribute</li>
              </ul>
            </div>
          </div>
          <div class="b-card">
            <div class="b-label">🔗 مخطط الشبكة (Fig. 2.1) — التتابع مقابل التوازي</div>
            <p><strong>بالترتيب أولاً:</strong> قبول وتحليل المهمة ← فحص/إنشاء العنوان ← تصميم <mark>4-point structure</mark> ← تصميم <mark>10-point structure</mark>.</p>
            <p><strong>بالتوازي والتداخل (<mark>Partly parallel or overlapping</mark>):</strong> البحث وقراءة واقتباس المراجع + تسجيل <mark>Bibliographical data</mark> + كتابة النص + إعداد الأشكال والجداول + تطوير الهيكل التفصيلي.</p>
          </div>
        </div>
      `,
      traps: ['البحث في المراجع وكتابة النص وإعداد الأشكال تقع في مرحلة Creation مش Planning!', 'الـ 4-point structure دائماً يسبق الـ 10-point structure.']
    },
    {
      title: '3️⃣ تخطيط الوقت والأرقام السحرية (Time Planning — حفظ صم!)',
      html: `
        <div class="b-stack">
          <div class="b-grid-4">
            <div class="b-card is-amber">
              <div class="b-figure"><mark>≤ 1/3</mark></div>
              <div>ابدأ قبل مرور ثلث المدة</div>
            </div>
            <div class="b-card is-rose">
              <div class="b-figure"><mark>2x Time</mark></div>
              <div>ضاعف الوقت المقدر</div>
            </div>
            <div class="b-card is-blue">
              <div class="b-figure"><mark>1 Day</mark></div>
              <div>للعنوان والهيكل</div>
            </div>
            <div class="b-card is-emerald">
              <div class="b-figure"><mark>3 Pgs/Day</mark></div>
              <div>معدل الكتابة (+ 1–2 أسبوع مراجعة)</div>
            </div>
          </div>
          <div class="b-card">
            <p><strong>نص القاعدة في هيرينج:</strong> <mark>Double the estimated timeframe!</mark> — يعني لو قدرت إن الكتابة هتاخد أسبوعين، احسب حسابك على 4 أسابيع؛ وابدأ التقرير <mark>No later than after 1/3 of the total timeframe</mark>.</p>
          </div>
        </div>
        <div class="b-card is-small">💡 <strong>الخلاصة العملية:</strong> لو عندك مشروع مدته 6 أسابيع، لازم تبدأ في التقرير قبل نهاية الأسبوع الثاني (1/3 المدة)، ولو حسيت إن الكتابة هتاخد 5 أيام، احجز 10 أيام!</div>
      `,
      traps: ['أكبر فخ: لو قالك ابدأ بعد 2/3 المدة يبقى غلط؛ الصح قبل مرور 1/3 المدة!', 'مرحلة التصحيح والفحص النهائي والتسليم تاخد 1–2 weeks، مش يوم واحد!']
    },
    {
      title: '4️⃣ القسم 2.2: قبول وتحليل المهمة وأسئلة التحليل السبعة',
      html: `
        <div class="b-stack">
          <div class="b-card">
            <p>المهمة إما <mark>Self-selected</mark> (اخترتها بنفسك) أو <mark>Defined by someone else</mark> (Professor/assistant, Supervisor, Development team, Customer/provider)، ولازم تحللها بدقة وقت التخطيط.</p>
          </div>
          <div class="b-card">
            <div class="b-label">❓ الأسئلة السبعة لتحليل المهمة</div>
            <div class="b-grid-2">
              <div>1) <mark>WHAT?</mark> ما المهمة وهل فهمتها صح؟</div>
              <div>2) <mark>WHO?</mark> من حدد المهمة؟</div>
              <div>3) <mark>WHAT CONTENT?</mark> ماذا يجب أن يحتوي التقرير؟</div>
              <div>4) <mark>WHO IS THE READER?</mark> من الجمهور المستهدف؟</div>
              <div>5) <mark>WHY?</mark> لماذا أكتب التقرير؟</div>
              <div>6) <mark>HOW?</mark> أي طرق عرض ووسائط أستخدمها؟</div>
            </div>
            <div>7) <mark>WHAT NEXT?</mark> ما خطوات العمل اللازمة؟</div>
          </div>
        </div>
      `,
      traps: ['تحليل المهمة يحدد: Reader, Purpose, Scope, Required resources, Constraints قبل بدء الكتابة.']
    },
    {
      title: '5️⃣ تحليل القارئ المستهدف والغرض (Target Reader & Purpose)',
      html: `
        <div class="b-stack">
          <div class="b-card">
            <div class="b-label">👥 تحديد القارئ (<mark>For whom am I writing?</mark>)</div>
            <p>لازم تراعي 3 صفات في القارئ: <mark>Background knowledge</mark> (خلفيته المعرفية) | <mark>Interests</mark> (اهتماماته) | <mark>Expectations</mark> (توقعاته).</p>
            <p><strong>مثال مهم:</strong> موضوع <em>Machine Learning for Medical Image Classification</em> بيتشرح بمستوى ومصطلحات مختلفة تماماً لـ: <mark>CS students / AI researchers / Physicians / Hospital administrators / General technical audience</mark>!</p>
          </div>
          <div class="b-card">
            <div class="b-label">🎯 تحديد الغرض (<mark>Why am I writing?</mark>)</div>
            <p>أمثلة الأغراض: وصف مشروع، توثيق تجربة، شرح تصميم، عرض نتائج بحث، تقييم بدائل، توثيق سوفتوير، إثبات ما تحقق.</p>
            <p><strong>تأثير الغرض على 4 عناصر أساسية:</strong> <mark>Content</mark> + <mark>Structure</mark> + <mark>Level of Detail</mark> + <mark>Presentation</mark>.</p>
          </div>
        </div>
      `,
      traps: ['الجماهير المختلفة لا تستخدم نفس المصطلحات ولا نفس مستوى التفاصيل!', 'الغرض يؤثر على 4 أشياء (Content, Structure, Level of Detail, Presentation) وليس الخط فقط.']
    },
    {
      title: '6️⃣ الموارد المطلوبة، فوائد التحليل، والتدوين الفوري (Resources & Notes)',
      html: `
        <div class="b-stack">
          <div class="b-grid-3">
            <div class="b-card"><strong>1. <mark>People</mark></strong>
              <p>Supervisor, Specialist, Technical expert.</p>
            </div>
            <div class="b-card"><strong>2. <mark>Equipment</mark></strong>
              <p>Computer, Printer, Laboratory equipment.</p>
            </div>
            <div class="b-card"><strong>3. <mark>Information</mark></strong>
              <p>Scientific literature, Standards, Technical docs, Existing reports.</p>
            </div>
          </div>
          <div class="b-card">
            <p><strong>السؤال الحرج:</strong> <mark>Which resources and work steps are time-critical?</mark> (مين لو اتأخر يعطل الشغل؟)</p>
            <p><strong>فوائد التحليل الدقيق:</strong> يوضح النطاق والأهداف، يختار طرق العرض، يحدد المساعدة المطلوبة مبكراً، ويتأكد لو المهمة فيها <mark>Valid title</mark>.</p>
            <p><strong>التوصية الذهبية:</strong> <mark>Take written notes immediately when accepting the task!</mark> (سجل قيود العميل وتفضيلات المشرف وقواعد التسليم فوراً).</p>
          </div>
        </div>
      `,
      traps: ['التدوين الكتابي الفوري للملاحظات والقيود يمنع سوء الفهم والجهد الضائع.']
    },
    {
      title: '7️⃣ القسم 2.3: شروط العنوان الـ 5، خطواته الـ 6، ومثال الـ X-ray',
      html: `
        <div class="b-stack">
          <div class="b-grid-2">
            <div class="b-card-good">✅ <strong>العنوان الجيد:</strong> يخلق اهتماماً، يحدد الموضوع، دقيق، يمثل المحتوى الفعلي.</div>
            <div class="b-card-bad">❌ <strong>العنوان السيء:</strong> يضلل القارئ، يخلق توقعات زائفة، يطول بلا داعي، يخفي الموضوع.</div>
          </div>
          <div class="b-card">
            <div class="b-label">⭐ الشروط الخمسة للعنوان (5 Core Requirements)</div>
            <ul class="b-list">
              <li><span>1.</span> <mark>Clear & Accurate</mark> — يصف المحتوى بدقة بلا لبس.</li>
              <li><span>2.</span> <mark>True & Honest</mark> — يعكس النطاق والعمق الحقيقي للعمل.</li>
              <li><span>3.</span> <mark>Short & Concise</mark> — تبرز فيه <mark>Keywords</mark> لفعالية <mark>Database searches & index logging</mark>.</li>
              <li><span>4.</span> <mark>Good Speech Melody</mark> — نطقه سلس ومتوازن، و <mark>Subtitles</mark> تشيل التفاصيل الإضافية.</li>
              <li><span>5.</span> <mark>Creates Curiosity</mark> — يجذب القارئ مع الحفاظ على المصداقية العلمية.</li>
            </ul>
          </div>
          <div class="b-card">
            <div class="b-label">🪜 خطوات الإنشاء الـ 6 + مثال X-ray</div>
            <p>1) اكتب المهمة (<mark>لا تنسخها حرفياً!</mark>) ← 2) استخرج <mark>Keywords</mark> ← 3) ادمجها ← 4) اعمل <mark>Variants</mark> ← 5) <mark>Read aloud</mark> ← 6) اختار الأنسب (أول عنوان مش شرط النهائي!).</p>
            <p><strong>مثال:</strong> ❌ <em>AI Project</em> ← ⚠️ <em>Deep Learning for Humerus Fracture Detection on X-ray Images</em> ← ✅ <mark>An Explainable Deep Learning Framework for Humerus Fracture Detection on X-ray Images</mark>.</p>
          </div>
        </div>
      `,
      traps: ['قراءة العناوين بصوت عالٍ (Read aloud) خطوة أساسية لاختبار الـ Speech Melody.', 'كلمة Explainable ... Framework توضح المنهجية والإسهام المحدد للنظام.']
    },
    {
      title: '8️⃣ الأمثلة التطبيقية الستة من المحاضرة (Examples 1–6)',
      html: `
        <div class="b-stack">
          <div class="b-grid-2">
            <div class="b-card"><strong>1. Mobile App:</strong> ❌ <em>Student Application</em> (غامض) ← ✅ <mark>Mobile Application for Student Course and Assignment Management</mark> (يوضح What / For whom / For what).</div>
            <div class="b-card"><strong>2. Attendance:</strong> ❌ <em>Student System</em> (<mark>Too broad</mark>) / ⚠️ <em>Electronic Attendance System</em> (ناقص students) ← ✅ <mark>Electronic Student Attendance Management System</mark>.</div>
            <div class="b-card"><strong>3. Smart Parking:</strong> ❌ <em>IoT... Using Sensors and Database Technologies</em> (<mark>Overloaded</mark>) ← ✅ <mark>Web-Based Smart Parking Management System for University Students</mark> (العنوان لا يحتاج كل تفصيلة تقنية!).</div>
            <div class="b-card"><strong>4. ML Performance:</strong> ❌ <em>Machine Learning Project</em> ← ✅ <mark>Machine Learning-Based Prediction of Student Academic Performance</mark>.</div>
            <div class="b-card"><strong>5. Cybersecurity:</strong> ⚠️ <em>Network Security Using ML</em> (عام) ← ✅ <mark>Machine Learning-Based Network Traffic Anomaly Detection</mark> (يحدد الجانب الدقيق!).</div>
            <div class="b-card"><strong>6. E-Commerce:</strong> ❌ <em>Online Shopping Recommendation Website</em> (غير رسمي) ← ✅ <mark>Personalized Product Recommendation System for E-Commerce</mark> (<mark>Personalized</mark> تصف ميزة جوهرية!).</div>
          </div>
        </div>
      `,
      traps: ["كلمة 'Personalized' تصف سمة جوهرية في نظام التوصيات.", 'لا تحشي تفاصيل مثل sensors أو database technologies أو Android في العنوان.']
    },
    {
      title: '9️⃣ دراسة حالة الدكتوراه: مشروع CAMS (Part 1 & Part 2)',
      html: `
        <div class="b-stack">
          <div class="b-card">
            <p><strong>السياق:</strong> برنامج كمبيوتر لاختيار المواد الهندسية بناءً على الإجهاد والتآكل والحمل الميكانيكي (<mark>CAMS = Computer Aided Material Selection</mark>).</p>
            <p><strong>الكلمات المفتاحية:</strong> Material selection, Design, Education, CAMS, With computer.</p>
          </div>
          <div class="b-card is-emerald">
            <div class="b-label">🏆 العنوان النهائي الفائز</div>
            <p><strong>Main Title:</strong> <mark>Computer-aided material selection</mark> (قصير، واضح، غني بالكلمات المفتاحية).</p>
            <p><strong>Subtitle:</strong> <mark>– CAMS in design education –</mark> (يضع الاختصار ونطاق التطبيق التعليمي).</p>
            <p class="is-small"><strong>ليه نجح؟</strong> يدمج المصطلح الكامل في العنوان الرئيسي ويضع الاختصار والسياق في العنوان الفرعي، فيحقق الوضوح والفهرسة والـ Speech Melody!</p>
          </div>
        </div>
      `,
      traps: ['في حالة CAMS، الاختصار وُضع في الـ Subtitle والمصطلح الكامل في الـ Main Title.']
    },
    {
      title: '🔟 حلول واجبات البيت (Take-Home Tasks 1 & 2)',
      html: `
        <div class="b-stack">
          <div class="b-grid-2">
            <div class="b-card">
              <div class="b-label">📱 Take-Home Task 1 (تطبيق Android للطلبة)</div>
              <p>❌ ضعيف: <em>Student Application</em> (غامض) أو حشو Android/reminders.<br>✅ الأفضل: <mark>Mobile Application for University Student Academic Activity Management</mark>.</p>
            </div>
            <div class="b-card">
              <div class="b-label">📚 Take-Home Task 2 (نظام مكتبة جامعية)</div>
              <p>❌ ضعيف: <em>University Library System</em> (عام ولا يحدد هل هو بحث أم موقع معلومات أم إدارة).<br>✅ الأفضل: <mark>Web-Based Library Management System for University Students</mark>.</p>
            </div>
          </div>
        </div>
      `,
      traps: ['University Library System ضعيف لأنه عام ولا يحدد وظيفة الإدارة (Management).']
    }
  ],

  trueFalse: [
    {text: "Work on the technical report should begin no later than after 2/3 of the project's total timeframe.", isTrue: false, why: 'غلط — يجب البدء قبل مرور ثلث (1/3) المدة الإجمالية على الأكثر.'},
    {text: 'Hering recommends doubling the estimated timeframe when planning report writing.', isTrue: true, why: 'صح — القاعدة الذهبية: توقع الوقت المطلوب ثم ضاعفه (Double the estimated timeframe!).'},
    {text: "The title 'Student System' is considered strong because it is short.", isTrue: false, why: 'غلط — ضعيف لأنه عام جداً (Too broad) ولا يوضح الغرض المحدد للنظام.'},
    {text: "In the CAMS case study, the acronym 'CAMS' was placed in the subtitle.", isTrue: true, why: 'صح — المصطلح الكامل في العنوان الرئيسي والاختصار والنطاق التعليمي في الـ Subtitle.'},
    {text: 'Good technical report titles must include every single technical detail such as sensors and database names.', isTrue: false, why: 'غلط — العنوان لا يحتاج لتضمين كل تفصيلة تقنية فرعية (مثال Smart Parking).'},
    {text: 'Systematic order, logic, and clarity should be considered throughout the project, not only after writing.', isTrue: true, why: 'صح — يجب مراعاة هذه المبادئ الثلاثة طوال فترة المشروع.'},
    {text: 'Copying the entire task description verbatim is the recommended way to create a report title.', isTrue: false, why: 'غلط — لا ننسخ وصف المهمة حرفياً، بل نستخرج الكلمات المفتاحية ونصيغ بدائل.'},
    {text: 'Taking written notes immediately when accepting the task helps prevent misunderstandings and wasted effort.', isTrue: true, why: 'صح — تدوين القيود وتفضيلات المشرف وقواعد التسليم فوراً يمنع سوء الفهم.'}
  ],

  facts: [
    {item: 'موعد البدء في التقرير', detail: 'No later than after 1/3 of timeframe', note: 'ليس بعد 2/3 ولا عند التسليم'},
    {item: 'القاعدة الذهبية للوقت', detail: 'Double the estimated timeframe!', note: 'ضاعف تقديرك المبدئي دائماً'},
    {item: 'معدل كتابة النص', detail: '3 pages per day', note: 'العنوان/الهيكل: 1 يوم | المراجعة والتسليم: 1–2 أسبوع'},
    {item: 'الأنشطة المتوازية (Fig. 2.1)', detail: 'Literature + Text/Figures/Tables + Detailed Structure', note: 'تحدث بالتوازي والتداخل في مرحلة Creation'},
    {item: 'تأثير الغرض (Purpose)', detail: 'Content, Structure, Level of Detail, Presentation', note: 'الأربعة عناصر تتأثر مباشرة بالغرض'},
    {item: 'العنوان الضعيف (Too Broad)', detail: 'Student System / My Graduation Project / AI Project', note: 'لا يحدد الغرض أو النطاق'},
    {item: 'العنوان المحشو (Overloaded)', detail: 'IoT... Using Sensors and Database Technologies', note: 'العنوان لا يحتاج كل تفصيلة تقنية'},
    {item: 'موضع الاختصار (CAMS)', detail: 'Subtitle (– CAMS in design education –)', note: 'المصطلح الكامل في العنوان الرئيسي'}
  ],

  cards: [
    {front: '3 Principles Throughout Project', back: 'Systematic Order, Logic, and Clarity — must be considered throughout the project, not only after writing.'},
    {front: 'Key Idea of Planning', back: 'Planning the report is part of doing the project.'},
    {front: 'Planning Phase Activities', back: 'Analyze the task, check/create the title, develop the structure.'},
    {front: 'Creation Phase Activities', back: 'Search literature, write text, prepare figures & tables, develop detailed structure.'},
    {front: 'Finishing Phase Activities', back: 'Proofread, final check, create PDF/print, copy, bind, and distribute.'},
    {front: 'When to Start the Report', back: "No later than after 1/3 of the project's total timeframe."},
    {front: 'Time Estimation Rule of Thumb', back: 'Double the estimated timeframe! (Title/struct: 1 day; Text: 3 pages/day; Final check/delivery: 1–2 weeks).'},
    {front: '7 Task Analysis Questions', back: 'What? Who? What Content? Who is the Reader? Why? How? What Next?'},
    {front: '3 Target Reader Attributes', back: 'Background knowledge, interests, and expectations.'},
    {front: '4 Elements Influenced by Purpose', back: 'Content, Structure, Level of Detail, and Presentation.'},
    {front: '3 Categories of Required Resources', back: 'People (supervisor/expert), Equipment (PC/printer/lab), Information (literature/standards/docs).'},
    {front: 'Golden Recommendation on Accepting Task', back: 'Take written notes immediately (client constraints, supervisor preferences, submission rules).'},
    {front: '5 Core Title Requirements', back: 'Clear & Accurate, True & Honest, Short & Concise, Good Speech Melody, Creates Curiosity.'},
    {front: '6 Steps to Create a Title', back: '1. Write task  2. Extract keywords  3. Combine  4. Create variants  5. Read aloud  6. Select best.'},
    {front: "Why 'Student System' Is Weak", back: "Too broad to identify the system's specific purpose clearly."},
    {front: 'Why Smart Parking Overloaded Title Failed', back: "Too long and overloaded — title doesn't need every technical detail (sensors, database technologies)."},
    {front: 'Best ML Performance Title', back: 'Machine Learning-Based Prediction of Student Academic Performance.'},
    {front: "Why 'Personalized' Helped E-Commerce Title", back: 'It describes an important characteristic of the recommendation system.'},
    {front: 'CAMS Title Structure', back: 'Main title: Computer-aided material selection | Subtitle: – CAMS in design education –.'},
    {front: 'Take-Home Task 2 Best Title', back: 'Web-Based Library Management System for University Students.'}
  ],

  rules: [
    {
      id: 'L2-Z1',
      see: '3 Principles throughout project',
      choose: 'Systematic Order, Logic, and Clarity',
      why: 'الترتيب المنهجي والمنطق والوضوح ليست لمسات تجميلية في النهاية، بل مبادئ تحكم المشروع من أول يوم حتى يفهم القارئ التقرير.',
      text: 'Which three principles must be considered throughout the entire project, not only after writing?',
      options: ['Length, humor, and color', 'Systematic Order, Logic, and Clarity', 'Speed, secrecy, and slang', 'Decoration, fonts, and margins'],
      answer: 1,
      explanation: 'المبادئ الثلاثة التي يجب مراعاتها طوال المشروع هي: الترتيب المنهجي والمنطق والوضوح.'
    },
    {
      id: 'L2-Z2',
      see: 'Planning phase actions',
      choose: 'Analyze task, check/create title, develop structure',
      why: 'مرحلة التخطيط (Planning) تسبق الكتابة وتشمل فهم المهمة وفحص العنوان وبناء الهيكل قبل الغوص في جمع المراجع.',
      text: 'Which action belongs to the planning phase of a technical report?',
      options: ['Proofreading final PDF', 'Analyzing the task, checking the title, and developing the report structure', 'Printing and binding', 'Archiving'],
      answer: 1,
      explanation: 'مرحلة التخطيط (Planning) تشمل تحليل المهمة وفحص/إنشاء العنوان وبناء الهيكل.'
    },
    {
      id: 'L2-Z3',
      see: 'Creation phase actions',
      choose: 'Search literature, write text, prepare figures and tables',
      why: 'مرحلة الإنشاء (Creation) هي المرحلة التنفيذية التي يتم فيها البحث في الأدبيات وكتابة النص وإعداد الأشكال والجداول.',
      text: 'Which activity belongs mainly to the creation phase?',
      options: ['Confirming delivery', 'Searching literature, writing text, and preparing figures and tables', 'Selecting submission date', 'Binding final copy'],
      answer: 1,
      explanation: 'البحث في المراجع وكتابة النص وإعداد الأشكال والجداول وتطوير الهيكل التفصيلي تقع في مرحلة Creation.'
    },
    {
      id: 'L2-Z4',
      see: 'Start technical report by...',
      choose: 'No later than after 1/3 of total project timeframe',
      why: 'البدء متأخراً يضغط الوقت ويفسد الجودة؛ لذا يحدد Hering ثلث المدة الإجمالية (1/3) كحد أقصى للبدء في التقرير.',
      text: 'When should work on the technical report begin?',
      options: ['After all results are final', 'After 2/3 of timeframe', "No later than after one-third of the project's total timeframe has passed", 'At the deadline'],
      answer: 2,
      explanation: 'يجب البدء قبل مرور ثلث (1/3) المدة الإجمالية للمشروع على الأكثر.'
    },
    {
      id: 'L2-Z5',
      see: 'Time estimation rules',
      choose: 'Double timeframe! | 1 day title/struct | 3 pgs/day text | 1–2 wks check',
      why: 'الكتابة والمراجعة دائماً تأخذ وقتاً أطول من المتوقع بسبب التعديلات والتنسيق؛ لذا القاعدة الذهبية هي مضاعفة الوقت المقدر.',
      text: "What is Hering's rule of thumb for estimating the required time for a report?",
      options: ['Cut time in half', 'Double the estimated timeframe!', 'Estimate 1 hour total', 'Skip time planning'],
      answer: 1,
      explanation: 'القاعدة: قدّر الوقت المطلوب ثم ضاعفه (Double the estimated timeframe!).'
    },
    {
      id: 'L2-Z6',
      see: 'Task analysis establishes...',
      choose: 'Reader, purpose, scope, required resources, and constraints',
      why: 'تحليل المهمة قبل الكتابة يمنعك من كتابة محتوى خارج النطاق أو غير مناسب للجمهور أو متعارض مع القيود.',
      text: 'What should task analysis establish before writing begins?',
      options: ['The conclusion first', 'The reader, purpose, scope, required resources, and relevant constraints', 'Exact page numbers', 'Cover colors'],
      answer: 1,
      explanation: 'تحليل المهمة يحدد القارئ والغرض والنطاق والموارد المطلوبة والقيود.'
    },
    {
      id: 'L2-Z7',
      see: 'Why identify target reader',
      choose: "Reader's knowledge, interests, and expectations affect explanation and detail",
      why: 'مستوى المصطلحات وعمق الشرح يختلف كلياً حسب القارئ (طالب CS غير الطبيب غير مدير المستشفى).',
      text: 'Why must a writer identify the target reader?',
      options: [
        'Only after printing',
        'All audiences use identical terms',
        "The reader's knowledge, interests, and expectations affect explanation and detail",
        'To hide evidence'
      ],
      answer: 2,
      explanation: 'خلفية القارئ المعرفية واهتماماته وتوقعاته تحدد أسلوب الشرح ومستوى التفاصيل.'
    },
    {
      id: 'L2-Z8',
      see: '4 elements influenced by Purpose',
      choose: 'Content, Structure, Level of Detail, and Presentation',
      why: 'هدفك من التقرير (توثيق تجربة أم تقييم بدائل أم شرح تصميم) هو الذي يحدد ماذا تكتب وكيف ترتبه ومستوى تفاصيله.',
      text: 'Which four elements of a technical report are directly influenced by its Purpose?',
      options: ['Font, color, paper, ink', 'Content, Structure, Level of Detail, and Presentation', 'Cover, binding, price, date', 'Only the bibliography'],
      answer: 1,
      explanation: 'الغرض يحدد المحتوى والهيكل ومستوى التفاصيل وطريقة العرض.'
    },
    {
      id: 'L2-Z9',
      see: '3 Resource categories',
      choose: 'People, Equipment, and Information (+ time-critical check)',
      why: 'نجاح التقرير يحتاج تخطيطاً للموارد الثلاثة: من سيساعدك (أفراد)، وما الأجهزة المطلوبة (معدات)، وما المصادر اللازمة (معلومات).',
      text: 'What are the three categories of required resources during task analysis?',
      options: ['HTML, CSS, JS', 'People, Equipment, and Information', 'Title, ToC, Appendix', 'Fonts, Margins, Colors'],
      answer: 1,
      explanation: 'الموارد تنقسم إلى أفراد (People) ومعدات (Equipment) ومعلومات (Information).'
    },
    {
      id: 'L2-Z10',
      see: 'Immediate action on accepting task',
      choose: 'Take written notes on constraints, preferences, and rules',
      why: 'الاعتماد على الذاكرة يضيع شروط المشرف أو العميل؛ التدوين الفوري يحفظ القيود والقواعد من أول لحظة.',
      text: 'What is the key recommendation immediately upon accepting a technical report task?',
      options: ['Design cover colors', 'Take written notes on client constraints, supervisor preferences, and rules', 'Print the ToC', 'Write the conclusion'],
      answer: 1,
      explanation: 'التدوين الكتابي الفوري للملاحظات والقيود يمنع سوء الفهم والجهد الضائع.'
    },
    {
      id: 'L2-Z11',
      see: 'Short & concise title with standout keywords',
      choose: 'Effective database searches and index logging',
      why: 'في قواعد البيانات والفهارس البحثية، الباحثون يبحثون بالكلمات المفتاحية؛ بروزها في عنوان قصير يسهل العثور على تقريرك.',
      text: 'Why must main keywords stand out clearly in a short, concise title?',
      options: ['To hide the topic', 'For effective database searches and index logging', 'To avoid subtitles', 'To save paper'],
      answer: 1,
      explanation: 'بروز الكلمات المفتاحية يسهل البحث في قواعد البيانات والفهرسة.'
    },
    {
      id: 'L2-Z12',
      see: 'Good CS/ML report title',
      choose: 'Machine Learning-Based Prediction of Student Academic Performance',
      why: 'العنوان القوي يجمع بين المنهجية (Machine Learning-Based) والوظيفة (Prediction) والموضوع (Student Academic Performance) بإيجاز.',
      text: 'Which title best follows the requirements for a technical report title?',
      options: [
        'Complete Solution to All Problems',
        'Some Notes About Computers',
        'Machine Learning-Based Prediction of Student Academic Performance',
        'My Interesting Graduation Project'
      ],
      answer: 2,
      explanation: 'يوضح ماذا (Prediction)، عن ماذا (Student Academic Performance)، وكيف (Machine Learning-Based) بإيجاز ودقة.'
    },
    {
      id: 'L2-Z13',
      see: "Why 'Student System' is weak",
      choose: "Too broad to identify the system's specific purpose clearly",
      why: "'Student System' عنوان عام جداً لا يوضح ماذا يفعل النظام (تسجيل؟ حضور؟ درجات؟) ولا لأي نوع من الطلبة.",
      text: "Why is the title 'Student System' considered weak?",
      options: ['Too many technical details', "It is too broad to identify the system's specific purpose clearly", 'Accurately describes methods', 'Too long'],
      answer: 1,
      explanation: 'عنوان عام جداً (Too broad) ولا يوضح وظيفة النظام أو نطاقه.'
    },
    {
      id: 'L2-Z14',
      see: 'Smart Parking teaching point',
      choose: 'Title does NOT need to include every technical detail',
      why: 'العنوان وظيفته تعريف القارئ بالصورة الكبرى للمشروع، وليس سرد كل تقنية وحساس وقاعدة بيانات مستخدمة داخله.',
      text: "What is the main teaching point from rejecting 'IoT-Based Web Application... Using Sensors and Database Technologies'?",
      options: ['Always list every library', 'The title does not need to include every technical detail from the project', 'Titles must be 20+ words', 'Never mention web-based'],
      answer: 1,
      explanation: 'العنوان لا يجب أن يُثقل بكل تفصيلة تقنية فرعية مثل الحساسات وتقنيات قواعد البيانات.'
    },
    {
      id: 'L2-Z15',
      see: 'Steps to create a title',
      choose: 'Identify keywords, combine into variants, read aloud, select best',
      why: 'قراءة بدائل العنوان بصوت عالٍ (Read aloud) تكشف الركاكة وتساعدك تختار الصياغة ذات الإيقاع الصوتي السلس.',
      text: 'What is a recommended step when creating a report title?',
      options: ['Select by font size', 'Identify keywords, combine them into variants, read them aloud, and select one', 'Choose first wording immediately', 'Copy task verbatim'],
      answer: 1,
      explanation: 'استخراج الكلمات المفتاحية وصياغة عدة بدائل وقراءتها جهراً (Read aloud) لاختيار الأنسب.'
    },
    {
      id: 'L2-Z16',
      see: 'CAMS acronym placement',
      choose: 'Full descriptive terms in Main Title; acronym & context in Subtitle',
      why: 'وضع المصطلح الكامل في العنوان الرئيسي يحقق الوضوح للجميع، ووضع الاختصار والسياق في العنوان الفرعي يحافظ على السلاسة.',
      text: 'In the CAMS case study, how were the full terms and the acronym structured?',
      options: ['Acronym only in main title', 'Full descriptive terms in main title, and acronym & specific context in subtitle', 'Merged into 30 words', 'Acronym omitted'],
      answer: 1,
      explanation: 'المصطلح الكامل في العنوان الرئيسي والاختصار والسياق التعليمي في العنوان الفرعي (Subtitle).'
    }
  ],

  words: [
    ['Three Phases', 'Planning → Creation → Finishing — دورة حياة التقرير التقني'],
    ['Systematic Order, Logic, Clarity', 'المبادئ الثلاثة التي تُراعى طوال المشروع لضمان فهم التقرير'],
    ['1/3 Timeframe Rule', 'البدء في التقرير قبل مرور ثلث المدة الإجمالية للمشروع على الأكثر'],
    ['Double the Timeframe', 'القاعدة الذهبية: ضاعف الوقت المقدر مبدئياً لإنجاز التقرير'],
    ['3 Pages/Day & 1–2 Weeks', 'معدل كتابة النص 3 صفحات يومياً، والمراجعة النهائية والتسليم 1–2 أسبوع'],
    ['Task Analysis (7 Questions)', 'What, Who, What Content, Reader, Why, How, What Next'],
    ['Target Reader Attributes', 'Background knowledge, interests, and expectations'],
    ['Time-critical Resources', 'الموارد (أفراد/معدات/معلومات) والخطوات التي يؤخر تأخرها المشروع'],
    ['Written Notes Immediately', 'تدوين القيود وتفضيلات المشرف وقواعد التسليم فور قبول المهمة'],
    ['Database Search & Indexing', 'سبب جعل العنوان قصيراً وغنياً بالكلمات المفتاحية البارزة'],
    ['Good Speech Melody', 'الإيقاع الصوتي السلس والمتوازن للعنوان عند قراءته بصوت عالٍ'],
    ['Subtitles', 'العناوين الفرعية التي تحمل التفاصيل الإضافية أو الاختصارات للحفاظ على سلاسة العنوان الرئيسي'],
    ['Too Broad / Vague', "عيب شائع في العناوين العامة مثل 'Student System' أو 'AI Project'"],
    ['Overloaded Title', 'عيب الحشو الزائد بتفاصيل تقنية فرعية مثل أسماء الحساسات وقواعد البيانات'],
    ['Personalized', 'كلمة مفتاحية مفيدة في عنوان التوصيات لأنها تصف ميزة جوهرية في النظام'],
    ['CAMS Subtitle Pattern', 'Computer-aided material selection – CAMS in design education –']
  ],

  questions: [
    {
      id: 'L2-F14',
      tag: 'Test Bank Q14',
      text: 'Which action belongs to the planning phase of a technical report?',
      options: [
        'Proofreading the final PDF after completing all report content and sections',
        'Archiving the finished report and collecting feedback from its intended readers',
        'Analyzing the task, checking the title, and developing the report structure',
        'Printing the final copy, binding the report, and distributing it to recipients',
        'Preparing the final presentation after submitting the completed technical report'
      ],
      answer: 2,
      explanation: 'الصح (C): مرحلة Planning تضم تحليل المهمة وفحص/إنشاء العنوان وتطوير الهيكل. أما التدقيق والطباعة والتجليد والتوزيع ففي مرحلة Finishing.'
    },
    {
      id: 'L2-F15',
      tag: 'Test Bank Q15',
      text: 'Which activity belongs mainly to the creation phase?',
      options: [
        'Confirming delivery after all editing, production, and submission steps are complete',
        'Searching literature, writing text, and preparing figures and tables',
        'Selecting a submission date without organizing the report content',
        'Binding the final report and distributing copies to the intended recipients',
        'Checking the title before analyzing the project task and requirements'
      ],
      answer: 1,
      explanation: 'الصح (B): مرحلة Creation تشمل البحث في المراجع وكتابة النص وإعداد الأشكال والجداول وتطوير الهيكل التفصيلي.'
    },
    {
      id: 'L2-F16',
      tag: 'Test Bank Q16',
      text: 'When should work on the technical report begin?',
      options: [
        'After every project activity has finished and all results are final',
        "Only after two-thirds of the project's total timeframe has already passed",
        'Only after the supervisor requests a complete first draft of the report',
        "No later than after one-third of the project's total timeframe has passed",
        'Immediately before the final submission deadline has been reached'
      ],
      answer: 3,
      explanation: 'الصح (D): القاعدة الصريحة في Hering: ابدأ العمل على التقرير قبل مرور ثلث (1/3) المدة الإجمالية للمشروع على الأكثر.'
    },
    {
      id: 'L2-F17',
      tag: 'Test Bank Q17',
      text: 'What should task analysis establish before writing begins?',
      options: [
        'The conclusion before examining the evidence and completing project work',
        'The reader, purpose, scope, required resources, and relevant constraints',
        'The final wording of every paragraph before beginning the research',
        'The decorative design and color scheme without considering the task requirements',
        'The final page numbers, printed copies, and required binding method'
      ],
      answer: 1,
      explanation: 'الصح (B): تحليل المهمة يحدد القارئ المستهدف والغرض والنطاق والموارد المطلوبة والقيود قبل البدء في الكتابة.'
    },
    {
      id: 'L2-F18',
      tag: 'Test Bank Q18',
      text: 'Why must a writer identify the target reader?',
      options: [
        'Audience identification is necessary only after the report has been printed',
        'Different audiences require exactly the same vocabulary and level of detail',
        "The reader's knowledge, interests, and expectations affect explanation and detail",
        'The target reader determines which evidence can safely be omitted',
        "The reader determines the report's font but does not affect technical content"
      ],
      answer: 2,
      explanation: 'الصح (C): معرفة القارئ واهتماماته وتوقعاته تحدد أسلوب الشرح ومستوى التفاصيل (مثال: الأطباء مقابل طلبة CS).'
    },
    {
      id: 'L2-F19',
      tag: 'Test Bank Q19',
      text: 'Which factor is a possible purpose of a technical report?',
      options: [
        'Presenting personal opinions without identifying the problem or intended outcome',
        'Avoiding documentation of what the project actually achieved',
        'Documenting an experiment, explaining a design, or evaluating alternatives',
        'Adding unrelated personal stories to increase the overall report length',
        'Replacing technical analysis with a short persuasive slogan'
      ],
      answer: 2,
      explanation: 'الصح (C): من أغراض التقرير التقني: توثيق تجربة، شرح تصميم، تقييم بدائل، وصف مشروع، أو عرض نتائج بحث.'
    },
    {
      id: 'L2-F20',
      tag: 'Test Bank Q20',
      text: 'Which title best follows the requirements for a technical report title?',
      options: [
        'A Complete Solution to All Problems in Modern Education',
        'Some Notes About Computers and Students in Different Situations',
        'Machine Learning-Based Prediction of Student Academic Performance',
        'My Interesting Graduation Project and Other Important Things',
        'A Very Long Description of Every Activity in the Student Project'
      ],
      answer: 2,
      explanation: 'الصح (C): عنوان محدد ودقيق وموجز يوضح المنهجية والموضوع والجمهور بدون مبالغة أو غموض.'
    },
    {
      id: 'L2-F21',
      tag: 'Test Bank Q21',
      text: 'Why is the title “Student System” considered weak?',
      options: [
        "It clearly identifies the project's scope and intended contribution",
        'It contains too many technical details and is difficult to understand',
        'It accurately describes the methods and evaluation results of the project',
        "It is too broad to identify the system's specific purpose clearly",
        'It provides a precise description of the users and system functions'
      ],
      answer: 3,
      explanation: 'الصح (D): عنوان عام جداً (Too broad) ولا يوضح الغرض المحدد أو وظيفة النظام.'
    },
    {
      id: 'L2-F22',
      tag: 'Test Bank Q22',
      text: 'What is a recommended step when creating a report title?',
      options: [
        'Select a title mainly according to its decorative design and font size',
        'Identify keywords, combine them into variants, read them aloud, and select one',
        'Write the conclusion first and convert its final sentence into the title',
        'Choose the first wording immediately and avoid considering alternative titles',
        'Copy the complete task description and use it without reviewing its length'
      ],
      answer: 1,
      explanation: 'الصح (B): استخرج الكلمات المفتاحية، اصنع عدة بدائل، اقرأها بصوت عالٍ لاختبار الإيقاع الصوتي، ثم اختر الأنسب.'
    },
    {
      id: 'L2-F56',
      tag: 'بصمجة L2',
      text: 'What is the time-planning rule of thumb for estimating how long a technical report will take?',
      options: ['Cut the estimated time in half', 'Double the estimated timeframe!', 'Use exactly the same time as coding', 'Leave it for the final 24 hours'],
      answer: 1,
      explanation: 'الصح (B): ضاعف الإطار الزمني المقدر (Double the estimated timeframe!).'
    },
    {
      id: 'L2-F57',
      tag: 'بصمجة L2',
      text: "According to Hering's rule of thumb, how fast is text creation estimated?",
      options: ['1 page per week', '3 pages per day', '20 pages per day', '10 pages per hour'],
      answer: 1,
      explanation: 'الصح (B): العنوان والهيكل = يوم واحد، كتابة النص = 3 صفحات يومياً، المراجعة والتسليم = 1–2 أسبوع.'
    },
    {
      id: 'L2-F58',
      tag: 'بصمجة L2',
      text: 'What should you do immediately when accepting a technical report task?',
      options: ['Design the front cover colors', 'Take written notes on constraints, preferences, and rules', 'Print the Table of Contents', 'Write the conclusion'],
      answer: 1,
      explanation: 'الصح (B): تدوين الملاحظات والقيود وتفضيلات المشرف وقواعد التسليم كتابياً فوراً.'
    },
    {
      id: 'L2-F59',
      tag: 'بصمجة L2',
      text: "In the CAMS doctorate case study, where was the acronym 'CAMS' placed?",
      options: ['Removed completely', 'In the subtitle (– CAMS in design education –)', 'Only in the appendix', 'In the reference list'],
      answer: 1,
      explanation: 'الصح (B): المصطلح الكامل في العنوان الرئيسي والاختصار والسياق التعليمي في العنوان الفرعي.'
    },
    {
      id: 'L2-F60',
      tag: 'بصمجة L2',
      text: 'Which title was selected as the BEST title in Take-Home Task 2 (Library)?',
      options: ['University Library System', 'My Web Project', 'Web-Based Library Management System for University Students', 'A Very Detailed SQL and HTML Library Dashboard'],
      answer: 2,
      explanation: 'الصح (C): يجمع التقنية (Web-Based) والوظيفة (Library Management System) والمستخدمين (University Students) بدون حشو.'
    },
    {
      id: 'L2-E1',
      tag: 'بصمجة L2',
      text: 'Which three principles must be considered throughout the entire project, not only after writing?',
      options: ['Length, humor, and color', 'Systematic Order, Logic, and Clarity', 'Speed, secrecy, and slang', 'Decoration, fonts, and margins'],
      answer: 1,
      explanation: 'الصح (B): الترتيب المنهجي والمنطق والوضوح (Systematic Order, Logic, Clarity).'
    },
    {
      id: 'L2-E2',
      tag: 'بصمجة L2',
      text: "According to Hering's rule of thumb, how many pages per day is text creation estimated?",
      options: ['1 page/day', '3 pages per day', '15 pages/day', '30 pages/day'],
      answer: 1,
      explanation: 'الصح (B): معدل كتابة النص هو 3 صفحات يومياً.'
    },
    {
      id: 'L2-E3',
      tag: 'بصمجة L2',
      text: "How much time does Hering's rule of thumb estimate for the correction phase, final check, and delivery?",
      options: ['1 hour', '1 day', '1–2 weeks', '3 months'],
      answer: 2,
      explanation: 'الصح (C): من أسبوع إلى أسبوعين (1–2 weeks).'
    },
    {
      id: 'L2-E4',
      tag: 'بصمجة L2',
      text: 'Which four elements of a technical report are directly influenced by its Purpose?',
      options: ['Font, color, paper, ink', 'Content, Structure, Level of Detail, and Presentation', 'Cover, binding, price, date', 'Only the bibliography'],
      answer: 1,
      explanation: 'الصح (B): المحتوى والهيكل ومستوى التفاصيل وطريقة العرض.'
    },
    {
      id: 'L2-E5',
      tag: 'بصمجة L2',
      text: 'What are the three categories of required resources during task analysis?',
      options: ['HTML, CSS, JS', 'People, Equipment, and Information', 'Title, ToC, Appendix', 'Fonts, Margins, Colors'],
      answer: 1,
      explanation: 'الصح (B): الأفراد والمعدات والمعلومات.'
    },
    {
      id: 'L2-E6',
      tag: 'بصمجة L2',
      text: 'Why should a title be short and concise with standout main keywords?',
      options: ['To hide the topic', 'For effective database searches and index logging', 'To avoid subtitles', 'To save paper'],
      answer: 1,
      explanation: 'الصح (B): لتسهيل البحث في قواعد البيانات والفهرسة.'
    },
    {
      id: 'L2-E7',
      tag: 'بصمجة L2',
      text: "In Example 6 (E-Commerce), why is the word 'Personalized' valuable in the final title?",
      options: ['It makes the title informal', 'It describes an important characteristic of the recommendation system', 'It hides the system type', 'It replaces E-Commerce'],
      answer: 1,
      explanation: 'الصح (B): تصف ميزة جوهرية في نظام التوصيات.'
    },
    {
      id: 'L2-E8',
      tag: 'بصمجة L2',
      text: 'In Take-Home Task 1 (Mobile App), which title was selected as the best professional title?',
      options: ['Student Application', 'Mobile Application for University Student Academic Activity Management', 'Android Timetable App with Reminders', 'My App'],
      answer: 1,
      explanation: 'الصح (B): يحدد التقنية والمستخدمين والغرض بدقة دون حشو.'
    },
    {
      id: 'L2-M1',
      tag: 'بصمجة إضافية',
      text: 'What is the main topic of Lecture 2 (Chapter 2)?',
      options: ['Printing', 'Planning the Technical Report', 'Appendices', 'Oral Presentation'],
      answer: 1,
      explanation: 'الصح (B): تخطيط التقرير التقني.'
    },
    {
      id: 'L2-M2',
      tag: 'بصمجة إضافية',
      text: "Which phase of Hering's 3 phases is the focus of Lecture 2?",
      options: ['Planning', 'Creation', 'Finishing', 'Binding'],
      answer: 0,
      explanation: 'الصح (A): مرحلة التخطيط (Planning).'
    },
    {
      id: 'L2-M3',
      tag: 'بصمجة إضافية',
      text: "Which section of Chapter 2 covers 'Accepting and Analyzing the Task'?",
      options: ['Section 2.1', 'Section 2.2', 'Section 2.3', 'Section 3.1'],
      answer: 1,
      explanation: 'الصح (B): القسم 2.2.'
    },
    {
      id: 'L2-M4',
      tag: 'بصمجة إضافية',
      text: "Which section covers 'Checking or Creating the Title'?",
      options: ['Section 2.1', 'Section 2.2', 'Section 2.3', 'Section 1.1'],
      answer: 2,
      explanation: 'الصح (C): القسم 2.3.'
    },
    {
      id: 'L2-M5',
      tag: 'بصمجة إضافية',
      text: 'When are good technical reports planned?',
      options: ['After writing the summary', 'Before they are written', 'During binding', 'Only if required'],
      answer: 1,
      explanation: 'الصح (B): التقارير الجيدة تُخطط قبل كتابتها.'
    },
    {
      id: 'L2-M6',
      tag: 'بصمجة إضافية',
      text: 'Which of the following is a focus of planning?',
      options: ['Designing the structure and maintaining consistency', 'Buying colored ink', 'Skipping task analysis', 'Deleting references'],
      answer: 0,
      explanation: 'الصح (A): تصميم الهيكل والحفاظ على الاتساق.'
    },
    {
      id: 'L2-M7',
      tag: 'بصمجة إضافية',
      text: 'Which three principles does a technical report require to be understood?',
      options: ['Systematic Order, Logic, and Clarity', 'Humor, Slang, and Length', 'Color, Art, and Speed', 'Secrecy, Complexity, and Jargon'],
      answer: 0,
      explanation: 'الصح (A): الترتيب المنهجي والمنطق والوضوح.'
    },
    {
      id: 'L2-M8',
      tag: 'بصمجة إضافية',
      text: 'When should these principles be considered?',
      options: ['Throughout the project, not only after writing is finished', 'Only after printing', 'Only on the cover', 'Only in appendices'],
      answer: 0,
      explanation: 'الصح (A): طوال فترة المشروع.'
    },
    {
      id: 'L2-M9',
      tag: 'بصمجة إضافية',
      text: 'Which action belongs to the planning phase?',
      options: ['Proofreading final PDF', 'Archiving', 'Analyzing the task, checking the title, and developing the report structure', 'Printing and binding'],
      answer: 2,
      explanation: 'الصح (C): تحليل المهمة والعنوان والهيكل.'
    },
    {
      id: 'L2-M10',
      tag: 'بصمجة إضافية',
      text: 'Which structure is designed right before the 10-point structure?',
      options: ['4-point structure', 'Final ToC', 'Appendix', 'Glossary'],
      answer: 0,
      explanation: 'الصح (A): الهيكل الرباعي (4-point structure).'
    },
    {
      id: 'L2-M11',
      tag: 'بصمجة إضافية',
      text: 'What should be noted while reading cited literature?',
      options: ['Bibliographical data', 'Font color', 'Printer model', 'Cover price'],
      answer: 0,
      explanation: 'الصح (A): البيانات الببليوغرافية للمراجع.'
    },
    {
      id: 'L2-M12',
      tag: 'بصمجة إضافية',
      text: 'What happens right after elaborating the text and final check?',
      options: ['Create PDF/print, copy and bind, and distribute', 'Start task analysis', 'Delete the ToC', 'Create 4-point structure'],
      answer: 0,
      explanation: 'الصح (A): الطباعة/PDF والتجليد والتوزيع.'
    },
    {
      id: 'L2-M13',
      tag: 'بصمجة إضافية',
      text: 'Where is the text elaborated according to Slide 9?',
      options: ['On a computer', 'On sticky notes only', 'On the back cover', 'Only orally'],
      answer: 0,
      explanation: 'الصح (A): على الكمبيوتر.'
    },
    {
      id: 'L2-M14',
      tag: 'بصمجة إضافية',
      text: 'Which statement describes how work steps in a technical report occur?',
      options: [
        'Strictly one after another with zero overlap',
        'Some activities happen in parallel or overlap',
        'All steps happen after submission',
        'Only binding overlaps with planning'
      ],
      answer: 1,
      explanation: 'الصح (B): بعض الأنشطة تتم بالتوازي أو بتداخل.'
    },
    {
      id: 'L2-M15',
      tag: 'بصمجة إضافية',
      text: "What is the estimated rate for text creation in Hering's rule of thumb?",
      options: ['1 page/week', '3 pages per day', '20 pages/day', '10 pages/hour'],
      answer: 1,
      explanation: 'الصح (B): 3 صفحات يومياً.'
    },
    {
      id: 'L2-M16',
      tag: 'بصمجة إضافية',
      text: 'When should the task of a technical report be analyzed?',
      options: ['After printing', 'Precisely during the planning stage', 'Only in the appendix', 'Never if self-selected'],
      answer: 1,
      explanation: 'الصح (B): بدقة أثناء مرحلة التخطيط.'
    },
    {
      id: 'L2-M17',
      tag: 'بصمجة إضافية',
      text: 'Who can define the task of a technical report?',
      options: ['Only the author', 'Either self-selected by the writer or defined by someone else', 'Only a printer', 'Only an algorithm'],
      answer: 1,
      explanation: 'الصح (B): إما يختارها الكاتب أو يحددها طرف آخر.'
    },
    {
      id: 'L2-M18',
      tag: 'بصمجة إضافية',
      text: 'Which three reader attributes does Hering ask the writer to consider?',
      options: ['Background knowledge, interests, and expectations', 'Age, height, salary', 'City, phone, email', 'Font, margin, color'],
      answer: 0,
      explanation: 'الصح (A): الخلفية المعرفية والاهتمامات والتوقعات.'
    }
  ]
};
