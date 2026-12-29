/* Report Writing, lecture 3. The words are those of the RW_Ch1_to_4_Deep_Basmaga notes; only their markup was tidied. */
(window.RW_LESSONS ??= {})[3] = {
  name: 'المحاضرة 3',
  title: 'Lecture 3: Structure — The Backbone of the Report',

  map: [
    {title: '🦴 أهمية الهيكل', items: ['Backbone & Roadmap of Report', 'Without it: wrong order, lost main idea', 'Think Like Reader: quick overview & navigation']},
    {title: '📑 Structure vs. ToC', items: ['Structure = Logic, NO page numbers, Planning, Writer', 'ToC = Navigation, WITH page numbers, Final, Reader', 'Intermediate result vs Final result']},
    {title: '📐 4-Point & 10-Point', items: ['Step 1: 1 clear sentence (Main topic)', '4-Point = Big Picture / Skeleton (3–4 items)', '10-Point = Clearer Details (8–10 items)', 'Preserve overall logic!']},
    {title: '⚖️ قواعد التقسيم', items: [
      'At Least Two Rule (never 1.1 alone!)',
      'Parallel Structure (comparable headings)',
      'Meaningful Mini-Labels (predict content)',
      'ISO 2145 (3.2.1) & Think→Structure→Write'
    ]}
  ],

  parts: [
    {
      title: '1️⃣ أهمية الهيكل: العمود الفقري وخريطة الطريق (Backbone & Roadmap)',
      html: `
        <div class="b-stack">
          <div class="b-grid-2">
            <div class="b-card-bad">
              <div class="b-label">❌ بدون هيكل واضح</div>
              <p>الأفكار بتيجي <mark>بترتيب غلط</mark> • المعلومات المهمة <mark>صعب تتلاقي</mark> • القارئ <mark>بيفقد الفكرة الرئيسية</mark>!</p>
            </div>
            <div class="b-card-good">
              <div class="b-label">✅ مع هيكل قوي</div>
              <p><mark>Backbone of the Report</mark> و <mark>Roadmap</mark> — يوري القارئ: البداية، المشكلة، تقدم العمل، ما تم إنجازه، النتائج، والخاتمة.</p>
            </div>
          </div>
          <div class="b-card">
            <div class="b-label">👀 اختبار القارئ (<mark>Think Like the Reader</mark>)</div>
            <p>تخيل بتقرأ التقرير لأول مرة واسأل نفسك: هل هفهم الفكرة بسرعة؟ هل شايف ارتباط المواضيع ببعضها؟ هل عارف اللي جاي؟ هل سهل ألاقي المعلومة؟</p>
          </div>
        </div>
      `,
      traps: ['الهيكل هو العمود الفقري وخريطة الطريق التي تمكّن القارئ من متابعة الفكرة الرئيسية.']
    },
    {
      title: '2️⃣ المقارنة الحاسمة: Structure vs. Table of Contents (ToC)',
      html: `
        <div class="b-stack">
          <div class="b-grid-2">
            <div class="b-card is-indigo">
              <div class="b-label">🦴 <mark>Structure</mark> (الهيكل)</div>
              <ul class="b-list">
                <li>• الغرض: يوضح <mark>Logic</mark> (المنطق)</li>
                <li>• أرقام الصفحات: <mark>NO page numbers</mark></li>
                <li>• التوقيت: أثناء مرحلة <mark>Planning</mark></li>
                <li>• الحالة: نتيجة وسيطة (<mark>Intermediate result</mark>)</li>
                <li>• المستفيد: يساعد <mark>Writer</mark> ينظم المحتوى</li>
              </ul>
            </div>
            <div class="b-card is-emerald">
              <div class="b-label">📑 <mark>Table of Contents (ToC)</mark></div>
              <ul class="b-list">
                <li>• الغرض: يسهل التنقل (<mark>Navigation</mark>)</li>
                <li>• أرقام الصفحات: <mark>CONTAINS page numbers</mark></li>
                <li>• التوقيت: في <mark>Final report</mark></li>
                <li>• الحالة: نتيجة نهائية (<mark>Final result</mark>)</li>
                <li>• المستفيد: يساعد <mark>Reader</mark> يلاقي المعلومات</li>
              </ul>
            </div>
          </div>
        </div>
        <div class="b-card is-small">💡 <strong>احفظها كده:</strong> <mark>Structure</mark> = خريطة في دماغ المؤلف وهو بيخطط (بدون أرقام صفحات) | <mark>Table of Contents</mark> = دليل للقارئ في النسخة النهائية (بأرقام الصفحات).</div>
      `,
      traps: ['أشهر فخ: لو قالك Structure يحتوي على أرقام صفحات أو معمول للقارئ يبقى غلط 100%!']
    },
    {
      title: '3️⃣ خطوات هيرينج الـ 5 + الخطوة 1 (Main Topic) + الهيكل الرباعي (4-Point)',
      html: `
        <div class="b-stack">
          <div class="b-card">
            <div class="b-label">🪜 تسلسل هيرينج ذو الـ 5 خطوات</div>
            <p class="is-ltr is-small is-strong"><mark>1. Main topic</mark> → <mark>2. 4-point structure</mark> → <mark>3. 10-point structure</mark> → <mark>4. Subdivide</mark> → <mark>5. Final detailed structure while writing</mark></p>
          </div>
          <div class="b-grid-2">
            <div class="b-card">
              <div class="b-label">Step 1: <mark>Main Topic</mark></div>
              <p>صيغ الفكرة والهدف الرئيسي في <mark>One clear sentence</mark> قبل إضافة أي تفاصيل (مثال: تحسين مصنع بإعادة تصميمه).</p>
            </div>
            <div class="b-card">
              <div class="b-label">Step 2: <mark>4-Point Structure</mark></div>
              <p>تقسم الموضوع لـ <mark>3–4 major items</mark> تديك <mark>Big Picture / Basic Skeleton</mark> عشان ما تتوهش في التفاصيل بدري.</p>
            </div>
          </div>
          <div class="b-card">
            <p><strong>مثال AI Customer Support (4 نقاط):</strong> <mark>Analysis of Customer Requirements</mark> → <mark>Planning of AI System</mark> → <mark>Realization of AI System</mark> → <mark>Evaluation and Maintenance</mark>.</p>
          </div>
        </div>
      `,
      traps: ['الـ 4-point structure لا يعطي كل التفاصيل التقنية بل يعطي النظرة العامة (Big Picture).']
    },
    {
      title: '4️⃣ التوسع إلى الهيكل العشاري (10-Point Structure — Step 3)',
      html: `
        <div class="b-stack">
          <div class="b-card">
            <p>الـ 4 نقط لسه كلامهم عام، فبنفك كل محور لأنشطة فرعية لنصل إلى <mark>8–10 main items</mark> تعطينا <mark>Detailed roadmap / Clearer details</mark>.</p>
            <p><strong>الشرط الذهبي:</strong> <mark>The main idea stays the same</mark> — نزود التحديد مع <mark>Preserving the overall logic</mark>!</p>
          </div>
          <div class="b-card">
            <div class="b-label">📚 مثال نظام المكتبة (من 4 إلى 10 نقاط)</div>
            <p><strong>4 نقاط:</strong> Intro | Req & Design | Impl & Testing | Conclusion</p>
            <p><strong>10 نقاط:</strong> 1. Intro • 2. Background • 3. System Req • 4. System Architecture • 5. Database Design • 6. UI Design • 7. System Implementation • 8. System Testing • 9. Results & Discussion • 10. Conclusion.</p>
          </div>
        </div>
      `,
      traps: ['التوسع من 4 إلى 10 نقاط لا يغير الموضوع ولا يضيف أقساماً عشوائية بلا دور.']
    },
    {
      title: "5️⃣ التقسيم الفرعي، التوازي، وقاعدة 'الاثنين على الأقل' (Rules 1 & 2)",
      html: `
        <div class="b-stack">
          <div class="b-card">
            <div class="b-label">Step 4: <mark>Further Subdivision</mark></div>
            <p>لما قسم رئيسي يحتوي <mark>Several substantial ideas</mark>، نقسمه لفرعي (<code dir="ltr">Main Topic → Main Section → Subsections → Detailed Sections</code>). مثال: <mark>5. System and Model Design</mark> ← 5.1 Architecture, 5.2 Preprocessing, 5.3 Feature Extraction, 5.4 Model Selection, 5.5 Model Architecture.</p>
          </div>
          <div class="b-grid-2">
            <div class="b-card">
              <div class="b-label">Rule 1: <mark>Parallel Structure</mark></div>
              <p>العناوين في نفس المستوى لازم تكون متكافئة (<mark>Comparable parts of the whole</mark>):<br>✅ <mark>System Architecture, Database Design, UI Design, Security Design</mark>.</p>
            </div>
            <div class="b-card">
              <div class="b-label">Rule 2: <mark>At Least Two Rule</mark></div>
              <p>لو قسمت قسم، لازم فيه <mark>At least two logically comparable subsections</mark>!<br>❌ غلط: <code dir="ltr">3 System Design → 3.1 Database Design</code> لوحده ثم <code dir="ltr">4 Implementation</code>!</p>
            </div>
          </div>
        </div>
      `,
      traps: ['إذا ظهر عنوان فرعي وحيد (مثل 1.1 بدون 1.2) فهذا خطأ هيكلي فوري!']
    },
    {
      title: '6️⃣ العناوين ذات المعنى (Mini-Labels) والترقيم الهرمي (ISO 2145)',
      html: `
        <div class="b-stack">
          <div class="b-card">
            <div class="b-label">Rule 3: العنوان كبطاقة تعريف (<mark>Mini-Label</mark>)</div>
            <p>القارئ لازم يقدر <mark>يتوقع محتوى القسم من عنوانه</mark> (<mark>Predict content from heading</mark>).</p>
            <div class="b-grid-2">
              <div class="b-card-bad">❌ <strong>ضعيف/غامض:</strong><br>• Some Important Things / System<br>• 3.4 Test Rig → 3.4.1 Conditions, 3.4.2 Description</div>
              <div class="b-card-good">✅ <strong>قوي ومعبر:</strong><br>• Web-Based Library System Architecture<br>• 3.4 Test Preparation → 3.4.1 Preparing Test Data, 3.4.2 Configuring Environment, 3.4.3 Experimental Conditions</div>
            </div>
          </div>
          <div class="b-card">
            <div class="b-label">Rule 4: الترقيم الهرمي (<mark>ISO 2145</mark>)</div>
            <p>رقم مثل <mark>3.2.1</mark> يوضح العلاقة الهرمية بين القسم الفرعي والأقسام الأب (<mark>Parent sections</mark>)، والمعيار الدولي للترقيم هو <mark>ISO 2145</mark>.</p>
          </div>
        </div>
      `,
      traps: ['ISO 2145 = ترقيم الأقسام والتقسيمات الفرعية، أما ISO 7144 = أجزاء التقرير وترقيم الصفحات.']
    },
    {
      title: '7️⃣ مبادئ الترتيب المنطقي + تدفق مشاريع CS و AI/ML',
      html: `
        <div class="b-stack">
          <div class="b-card">
            <div class="b-label">🧭 مبادئ الترتيب الممكنة (اختار الأنسب لتقريرك)</div>
            <p><mark>General → Specific</mark> • <mark>Time sequence</mark> • <mark>Input → Processing → Output</mark> • <mark>Components or parts</mark> • <mark>Improvement steps</mark> • Starting conditions • Project targets • Possible alternatives.</p>
          </div>
          <div class="b-grid-2">
            <div class="b-card">
              <div class="b-label">💻 تدفق مشاريع CS القياسي</div>
              <p><mark>Problem → Requirements → Design → Implementation → Testing → Results</mark></p>
            </div>
            <div class="b-card">
              <div class="b-label">🤖 تدفق مشاريع AI / ML</div>
              <p>Intro → Problem/Background → Dataset & Features → Preprocessing → ML Methods → Experimental Setup → Results → Discussion → Limitations → Conclusion.</p>
            </div>
          </div>
        </div>
      `,
      traps: ['في تدفق CS: المتطلبات تسبق التصميم، والتصميم يسبق التنفيذ، والتنفيذ يسبق الاختبار والنتائج.']
    },
    {
      title: '8️⃣ مواصفات الهيكل المنطقي وقاعدة هيرينج الذهبية (Key Takeaways)',
      html: `
        <div class="b-stack">
          <div class="b-grid-2">
            <div class="b-card">
              <div class="b-label">⭐ 5 صفات للهيكل الجيد</div>
              <p><mark>Clear</mark> (واضح) • <mark>Logical</mark> (منطقي) • <mark>Consistent</mark> (متسق) • <mark>Easy to follow</mark> (سهل المتابعة) • <mark>Related to report objective</mark>.</p>
            </div>
            <div class="b-card">
              <div class="b-label">❓ 3 أسئلة قبل كل قسم رئيسي</div>
              <p>1) ليه القسم ده جه هنا؟ 2) إزاي مربوط باللي قبله؟ 3) القارئ محتاج يفهم إيه قبل ما يروح للي بعده؟</p>
            </div>
          </div>
          <div class="b-card is-amber is-centred">
            <div class="b-figure"><mark>Think first. Structure second. Write third.</mark></div>
            <p class="is-small is-strong">الهيكل الجيد يسهّل الكتابة على المؤلف ويسهّل الفهم على القارئ!</p>
          </div>
        </div>
      `,
      traps: ['كل قسم يحتاج سبباً لوجوده في مكانه ورابطاً واضحاً بالأقسام المحيطة به.']
    },
    {
      title: '9️⃣ الأنشطة التدريبية: Fraud Detection + Course Registration',
      html: `
        <div class="b-stack">
          <div class="b-card">
            <div class="b-label">🏦 نشاط كشف الاحتيال البنكي (Fraud Detection)</div>
            <p>اكتب الموضوع في <mark>One clear sentence</mark> ← ابنِ 4-point (Current Situation → System Dev → Testing/Eval → Conclusion) ← وسّع لـ 10-point و <mark>Do NOT add random sections</mark> (كل قسم له دور واضح!).</p>
          </div>
          <div class="b-card">
            <div class="b-label">🎓 تمرين الفصل (Course Registration System)</div>
            <p><strong>Part A:</strong> <em>The design and development of a web-based student course registration system.</em></p>
            <p><strong>Part B (4-Point):</strong> Intro → System Req & Design → System Impl & Testing → Conclusion.</p>
            <p><strong>Part C (10-Point):</strong> 1. Intro → 2. System Req → 3. Architecture → 4. DB Design → 5. UI Design → 6. System Impl → 7. Course Registration Functions → 8. System Testing → 9. Results & Evaluation → 10. Conclusion.</p>
          </div>
        </div>
      `,
      traps: ['ممنوع إضافة أقسام عشوائية عند التوسيع من 4 إلى 10 نقاط.']
    },
    {
      title: '🔟 حل تمرين البيت: نقد وإصلاح الهيكل المكسور (Take-Home Exercise)',
      html: `
        <div class="b-stack">
          <div class="b-grid-2">
            <div class="b-card-bad">
              <div class="b-label">❌ الهيكل المكسور (Task 3)</div>
              <ul class="b-list">
                <li>1. <code dir="ltr">1 Intro → 1.1 Background</code> (<mark>فرعي وحيد!</mark> يخالف At Least Two)</li>
                <li>2. <code dir="ltr">4 Implementation → 4.1 Python / 4.2 MySQL</code> (<mark>أسماء تقنيات</mark> مش أنشطة تنفيذية!)</li>
                <li>3. ينتهي عند <code dir="ltr">5 Testing</code> (ناقص النتائج والخاتمة!)</li>
              </ul>
            </div>
            <div class="b-card-good">
              <div class="b-label">✅ الحل الصحيح المعتمد</div>
              <ul class="b-list">
                <li>1. أضف <code dir="ltr">1.2 Objectives</code> أو احذف <code dir="ltr">1.1</code></li>
                <li>2. <code dir="ltr">3.1 DB, 3.2 UI, 3.3 Architecture</code> <mark>متكافئين منطقياً وصح!</mark></li>
                <li>3. غيرهم لـ <mark>4.1 Application Implementation & 4.2 Database Implementation</mark></li>
                <li>4. أضف <mark>6 Results & Evaluation</mark> و <mark>7 Conclusion</mark></li>
              </ul>
            </div>
          </div>
        </div>
      `,
      traps: [
        'أسماء التقنيات (Python, MySQL) غلط تحت Implementation؛ لازم توصف الأنشطة أو المكونات!',
        '3.1 Database Design و 3.2 UI Design و 3.3 System Architecture متكافئين منطقياً (Comparable) وصح.'
      ]
    }
  ],

  trueFalse: [
    {text: 'A report structure includes exact page numbers for every chapter.', isTrue: false, why: 'غلط — الهيكل لا يحتوي أرقام صفحات؛ جدول المحتويات (ToC) هو من يضم أرقام الصفحات.'},
    {text: "According to the 'at least two' rule, Section 1 cannot have only subsection 1.1.", isTrue: true, why: 'صح — يجب وجود قسمين فرعيين متكافئين على الأقل عند تقسيم أي فصل.'},
    {text: "'4.1 Python' and '4.2 MySQL' are ideal section headings under Implementation.", isTrue: false, why: 'غلط — تسمي تقنيات لا أنشطة؛ الأفضل Application Implementation و Database Implementation.'},
    {text: 'Hering discusses ISO 2145 for hierarchical numbering of divisions and subdivisions.', isTrue: true, why: 'صح — معيار ISO 2145 خاص بترقيم الأقسام والتقسيمات الفرعية.'},
    {text: 'Expanding a 4-point structure to 10 points changes the main topic and overall logic.', isTrue: false, why: 'غلط — التوسع يحافظ على الفكرة الرئيسية والمنطق العام ويزيد التحديد فقط.'},
    {text: "A heading should act as a 'mini-label' so the reader can predict the content of the section.", isTrue: true, why: 'صح — العنوان المعبر يمكّن القارئ من توقع محتوى القسم.'},
    {text: 'In Task 3, sections 3.1 Database Design, 3.2 User Interface Design, and 3.3 System Architecture are logically comparable.', isTrue: true, why: 'صح — الثلاثة جوانب متكافئة منطقياً لتصميم النظام.'},
    {text: 'Hering recommends the sequence: Write first, Structure second, Think third.', isTrue: false, why: 'غلط — التسلسل الذهبي الصحيح: Think first. Structure second. Write third.'}
  ],

  facts: [
    {item: 'Structure', detail: 'Logic, NO page numbers, Planning stage, Writer', note: 'نتيجة وسيطة لتنظيم الأفكار'},
    {item: 'Table of Contents (ToC)', detail: 'Navigation, WITH page numbers, Final report, Reader', note: 'نتيجة نهائية لتسهيل التصفح'},
    {item: '4-Point vs. 10-Point', detail: '4 points = Big Picture (3–4) | 10 points = Clearer Details (8–10)', note: 'كلاهما يحافظ على نفس المنطق العام'},
    {item: 'Parallel Structure', detail: 'Comparable parts at the same hierarchy level', note: 'مثال: Architecture, DB, UI, Security Design'},
    {item: 'At Least Two Rule', detail: 'Minimum 2 comparable subsections', note: 'ممنوع قسم فرعي وحيد مثل 1.1 فقط'},
    {item: 'ISO 2145', detail: 'Numbering divisions and subdivisions (e.g., 3.2.1)', note: 'يوضح العلاقة بين القسم والأقسام الأب'},
    {item: 'CS Project Flow', detail: 'Problem → Requirements → Design → Implementation → Testing → Results', note: 'تدفق منطقي قياسي لمشاريع الحاسب'},
    {item: 'Implementation Headings', detail: 'Application Implementation & Database Implementation', note: 'تجنب أسماء الأدوات مثل 4.1 Python و 4.2 MySQL'}
  ],

  cards: [
    {front: 'Structure Metaphors', back: 'The Backbone of the Report & The Roadmap of the Report.'},
    {front: 'Problems Without Structure', back: 'Ideas come in wrong order, info is hard to find, reader loses the main idea.'},
    {front: 'Structure vs. ToC', back: 'Structure = planned logic (no page numbers, writer, intermediate) | ToC = final navigation (with page numbers, reader, final).'},
    {front: "Hering's 5 Steps to Structure", back: '1. Main topic → 2. 4-point → 3. 10-point → 4. Subdivide → 5. Final detailed structure while writing.'},
    {front: 'Step 1 Before Structure', back: 'Formulate main topic / target / core message in ONE clear sentence.'},
    {front: '4-Point Structure Role', back: 'Provides a broad overview / basic skeleton (3–4 major parts).'},
    {front: '10-Point Structure Role', back: 'Expands to 8–10 items making parts more specific while preserving overall logic.'},
    {front: 'When to Subdivide', back: 'When a section contains several substantial ideas needing clearer organization.'},
    {front: 'Parallel Structure Rule', back: 'Sections at the same level must be logically comparable parts of the whole.'},
    {front: 'At Least Two Rule', back: 'Every subdivided section must contain at least two logically comparable subsections.'},
    {front: 'Parallel Subsections Under System Design', back: 'System Architecture, Database Design, User Interface Design, Security Design.'},
    {front: 'Mini-Label Heading Rule', back: 'A reader should be able to predict the content of a section from its heading.'},
    {front: 'ISO 2145', back: 'International standard for hierarchical numbering of divisions and subdivisions (e.g., 3.2.1).'},
    {front: 'Logical Ordering Principles', back: 'General→Specific, Time sequence, Input→Processing→Output, Components, Improvement steps.'},
    {front: 'Common CS Project Flow', back: 'Problem → Requirements → Design → Implementation → Testing → Results.'},
    {front: '3 Questions Before Each Major Section', back: '1. Why here?  2. How connected to previous?  3. What must reader understand before next?'},
    {front: "Hering's Golden Sequence", back: 'Think first. Structure second. Write third.'},
    {front: "Fix for '1 Intro → 1.1 Background'", back: 'Add 1.2 Objectives (at least two) OR remove 1.1.'},
    {front: "Why '4.1 Python / 4.2 MySQL' Is Wrong", back: 'They name technologies instead of implementation activities/components.'},
    {front: 'Missing at End of Task 3 Structure', back: 'Results & Evaluation and Conclusion after Testing.'}
  ],

  rules: [
    {
      id: 'L3-Z1',
      see: 'Main function of structure',
      choose: 'Organize content logically so readers can follow the main idea',
      why: 'الهيكل هو العمود الفقري الذي يربط الأفكار بتسلسل منطقي حتى لا يتوه القارئ وسط كثرة المعلومات.',
      text: 'What is the main function of a report structure?',
      options: ['Equal section lengths', "Organize content logically so readers can follow the report's main idea", 'List page numbers', 'Replace text with an index'],
      answer: 1,
      explanation: 'الهيكل هو العمود الفقري الذي ينظم المحتوى منطقياً ليتمكن القارئ من متابعة الفكرة الرئيسية.'
    },
    {
      id: 'L3-Z2',
      see: 'Structure vs. Table of Contents',
      choose: 'Structure = planned logic (NO page numbers) | ToC = final list WITH page numbers',
      why: 'الهيكل أداة تخطيط داخلية للكاتب بدون أرقام صفحات، بينما جدول المحتويات أداة تنقل نهائية للقارئ بأرقام الصفحات.',
      text: 'What is the main difference between a structure and a Table of Contents?',
      options: [
        'Structure has page numbers',
        'Structure is for readers',
        'A structure shows planned logic; a Table of Contents lists sections with page numbers',
        'Structure is only after printing'
      ],
      answer: 2,
      explanation: 'الهيكل يُنشأ في التخطيط للكاتب بدون أرقام صفحات، أما الفهرس في التقرير النهائي للقارئ بأرقام الصفحات.'
    },
    {
      id: 'L3-Z3',
      see: 'Step 1 before structure',
      choose: 'Formulate main topic/target in ONE clear sentence',
      why: 'تلخيص الفكرة الرئيسية في جملة واحدة واضحة يجعلك متأكداً من هدف التقرير قبل تفرعه لأقسام.',
      text: 'How should the main topic be expressed before creating the structure?',
      options: ['In a 5-page essay', 'In one clear sentence', 'As a list of 20 tools', 'As an appendix'],
      answer: 1,
      explanation: 'ابدأ بفكرة واحدة واضحة في جملة واحدة قبل إضافة التفاصيل.'
    },
    {
      id: 'L3-Z4',
      see: '4-point structure provides...',
      choose: 'A broad overview consisting of 3 or 4 major parts',
      why: 'البدء بـ 3–4 محاور كبرى يعطيك الصورة الكاملة (Big Picture) ويمنع التشتت في التفاصيل الصغيرة مبكراً.',
      text: 'What does the 4-point structure provide?',
      options: ['Exactly 4 chapters always', 'A broad overview consisting of three or four major parts of the report', 'Every technical method', 'Final page numbers'],
      answer: 1,
      explanation: 'يعطي الصورة الكبرى والهيكل العظمي الأساسي للتقرير (3–4 بنود رئيسية).'
    },
    {
      id: 'L3-Z5',
      see: 'Expanding 4-point to 10-point',
      choose: 'Make main parts more specific while preserving overall logic',
      why: 'التوسع من 4 إلى 10 نقاط يفكك المحاور العامة إلى أقسام عملية محددة مع بقاء نفس الفكرة والمنطق.',
      text: 'What is the purpose of expanding a 4-point structure into a 10-point structure?',
      options: ['Replace sections with page numbers', 'Change the report topic', 'Make the main parts more specific while preserving the overall logic', 'Equal word count'],
      answer: 2,
      explanation: 'زيادة التحديد (8–10 بنود) مع الحفاظ على الفكرة الرئيسية والمنطق العام.'
    },
    {
      id: 'L3-Z6',
      see: 'When to subdivide a section',
      choose: 'When it contains several substantial ideas needing clearer organization',
      why: 'التقسيم الفرعي ضروري فقط عندما يكبر القسم ويضم عدة أفكار مستقلة تحتاج فصلاً أوضح.',
      text: 'When should an extensive main section be subdivided?',
      options: ['To create 1 subsection', 'When heading > 2 words', 'When it contains several substantial ideas that need clearer organization', 'After binding'],
      answer: 2,
      explanation: 'نقسّم القسم الكبير عندما يضم عدة أفكار جوهرية تحتاج تنظيماً أوضح.'
    },
    {
      id: 'L3-Z7',
      see: "The 'At Least Two' rule",
      choose: 'A subdivided section must contain at least two logically comparable subsections',
      why: 'قسم فرعي وحيد (1.1 فقط) معناه أنك لم تقسّم شيئاً فعلياً؛ التقسيم المنطقي يتطلب طرفين متكافئين على الأقل.',
      text: "What is the 'at least two' rule for subdivisions?",
      options: ['Two appendices', 'A subdivided section should contain at least two logically comparable subsections', 'Repeat headings twice', 'Two pages per chapter'],
      answer: 1,
      explanation: 'ممنوع وجود قسم فرعي وحيد (مثل 1.1 فقط)؛ لا بد من قسمين فرعيين متكافئين على الأقل.'
    },
    {
      id: 'L3-Z8',
      see: 'Parallel subsections under System Design',
      choose: 'System Architecture, Database Design, User Interface Design, Security Design',
      why: 'التوازي (Parallelism) يعني أن كل الأقسام الفرعية تحت System Design تمثل أجزاء تصميمية متكافئة (معمارية، قاعدة بيانات، واجهة، أمان).',
      text: "Which set is the best example of parallel subsections under 'System Design'?",
      options: [
        'Database Design, Python, Conclusion',
        'UI Design, Intro, Bibliography',
        'System Architecture, Database Design, User Interface Design, and Security Design',
        'Architecture, Results, Conclusion'
      ],
      answer: 2,
      explanation: 'جميعها أجزاء متناظرة ومتكافئة منطقياً لتصميم النظام.'
    },
    {
      id: 'L3-Z9',
      see: 'Meaningful & specific headings (Mini-Label)',
      choose: 'Help readers predict what information a section contains',
      why: 'العنوان الجيد يعمل كبطاقة تعريف (Mini-Label) تجعل القارئ يتنبأ بمحتوى القسم بمجرد قراءة العنوان.',
      text: 'Why should headings be meaningful and specific?',
      options: ['Replace ordering', 'Make report longer', 'Help readers predict what information a particular section contains', 'Avoid explanations'],
      answer: 2,
      explanation: 'العنوان يعمل كـ Mini-Label يجعل القارئ يتوقع محتوى القسم قبل قراءته.'
    },
    {
      id: 'L3-Z10',
      see: 'Hierarchical numbering (3.2.1) / ISO 2145',
      choose: 'Communicates relationship between lower-level section and parent sections',
      why: 'الترقيم المتدرج مثل 3.2.1 (وفق ISO 2145) يظهر فوراً أن هذا القسم جزء من 3.2 الذي هو جزء من الفصل 3.',
      text: 'What does hierarchical numbering such as 3.2.1 communicate?',
      options: ['The relationship between a lower-level section and its parent sections', 'Page count', 'Citation order', 'Word count'],
      answer: 0,
      explanation: 'الترقيم الهرمي (وفق ISO 2145) يوضح علاقة القسم الفرعي بالأقسام الأب.'
    },
    {
      id: 'L3-Z11',
      see: 'Logical ordering principles',
      choose: 'Time sequence, general-to-specific, or input-to-output flow',
      why: 'الترتيب العشوائي يربك القارئ؛ لذا نلتزم بمبدأ واضح كالتسلسل الزمني أو من العام للخاص أو تدفق المدخلات والمخرجات.',
      text: 'Which is a possible principle for ordering the main items in a report?',
      options: ['Length of headings', 'Random order', 'Time sequence, general-to-specific order, or input-to-output flow', 'Alphabetical order of words'],
      answer: 2,
      explanation: 'الترتيب المنطقي يعتمد على التسلسل الزمني أو العام للخاص أو المدخلات والمخرجات أو المكونات.'
    },
    {
      id: 'L3-Z12',
      see: 'Common CS project flow',
      choose: 'Problem, requirements, design, implementation, testing, and results',
      why: 'في مشاريع علوم الحاسب، القارئ يحتاج فهم المشكلة ثم المتطلبات ثم التصميم فالتنفيذ فالاختبار وأخيراً النتائج.',
      text: 'Which sequence best reflects a common Computer Science project report flow?',
      options: [
        'References, colors, problem',
        'Testing, conclusion, requirements',
        'Problem, requirements, design, implementation, testing, and results',
        'Appendices, opinions, title'
      ],
      answer: 2,
      explanation: 'التدفق القياسي: المشكلة ← المتطلبات ← التصميم ← التنفيذ ← الاختبار ← النتائج.'
    },
    {
      id: 'L3-Z13',
      see: '3 questions before each major section',
      choose: 'Why here? How connected to previous? What must reader know before next?',
      why: 'مراجعة موضع كل قسم وعلاقته بما قبله وما بعده تضمن عدم وجود فجوات منطقية في السرد.',
      text: 'What should you ask before writing each major section?',
      options: ['How many colors to use?', 'Why does this section come here and how is it connected to the previous section?', 'How to skip testing?', 'How to hide limitations?'],
      answer: 1,
      explanation: 'كل قسم يحتاج مبرراً لموضعه ورابطاً واضحاً بالذي قبله والذي بعده.'
    },
    {
      id: 'L3-Z14',
      see: 'Golden sequence (Key Takeaways)',
      choose: 'Think first. Structure second. Write third.',
      why: 'التفكير أولاً يحدد الفكرة، وبناء الهيكل ثانياً يرتبها، والكتابة ثالثاً تصبح أسرع وأوضح بكثير.',
      text: "What is Hering's golden sequence in Lecture 3 Key Takeaways?",
      options: [
        'Write first, structure second, think third',
        'Think first. Structure second. Write third.',
        'Print first, write second, plan third',
        'Cover first, references second'
      ],
      answer: 1,
      explanation: 'فكّر أولاً، ابنِ الهيكل ثانياً، واكتب ثالثاً.'
    },
    {
      id: 'L3-Z15',
      see: 'Task 3: 1 Intro → 1.1 Background',
      choose: "Violates 'At Least Two' rule (single subsection)",
      why: "وجود '1.1 Background' بدون '1.2' يخالف قاعدة الاثنين على الأقل؛ إما تضيف قسماً ثانياً متكافئاً أو تدمجها في 1.",
      text: "In Task 3, what is wrong with '1 Introduction → 1.1 Background' followed by '2 System Requirements'?",
      options: ['Introduction is too short', "It has only one subsection, violating the 'at least two' rule", 'Background must be in Appendix', '2 must be 1.2'],
      answer: 1,
      explanation: 'وجود قسم فرعي وحيد (1.1 بدون 1.2) يخالف قاعدة الاثنين على الأقل.'
    },
    {
      id: 'L3-Z16',
      see: "Fix '4.1 Python / 4.2 MySQL'",
      choose: 'Use activity/component headings: Application Implementation & Database Implementation',
      why: 'العناوين تصف ما قمت بتنفيذه في النظام (تنفيذ التطبيق، تنفيذ قاعدة البيانات) وليس مجرد أسماء لغات وأدوات.',
      text: "Why were '4.1 Python' and '4.2 MySQL' rejected under Implementation in Task 3?",
      options: ['They are outdated', 'They identify technologies rather than implementation activities or components', 'They use capital letters', 'They break ISO 7144'],
      answer: 1,
      explanation: 'العناوين يجب أن تصف الأنشطة والمكونات التنفيذية لا أسماء الأدوات والتقنيات.'
    }
  ],

  words: [
    ['Backbone / Roadmap', 'الهيكل كعمود فقري وخريطة طريق تربط كل أجزاء التقرير'],
    ['Structure vs. ToC', 'الهيكل للتخطيط بدون أرقام صفحات، الفهرس للتنقل النهائي بأرقام الصفحات'],
    ['One Clear Sentence', 'صياغة الفكرة والهدف الرئيسي في جملة واحدة واضحة قبل بناء الهيكل'],
    ['4-Point Structure', 'الهيكل العظمي المبدئي (3–4 بنود رئيسية) للحصول على الصورة الكبرى'],
    ['10-Point Structure', 'توسيع الهيكل لـ 8–10 بنود أكثر تحديداً مع الحفاظ على نفس المنطق'],
    ['Further Subdivision', 'تقسيم الأقسام الكبيرة التي تضم عدة أفكار جوهرية لأقسام فرعية'],
    ['Parallel Structure', 'التكافؤ المنطقي بين العناوين الموجودة في نفس المستوى'],
    ['At Least Two Rule', 'قاعدة تمنع وجود قسم فرعي وحيد؛ على الأقل قسمان متكافئان'],
    ['Mini-Label Heading', 'عنوان معبر ودقيق يمكّن القارئ من توقع محتوى القسم'],
    ['ISO 2145', 'المعيار الدولي لترقيم الأقسام والتقسيمات الفرعية (مثل 3.2.1)'],
    ['CS Project Flow', 'Problem → Requirements → Design → Implementation → Testing → Results'],
    ['Input → Processing → Output', 'أحد مبادئ الترتيب المنطقي لأقسام تقارير الحاسب'],
    ['Think → Structure → Write', 'القاعدة الذهبية لهيرينج: فكّر أولاً، ابنِ الهيكل ثانياً، واكتب ثالثاً'],
    ['Activity Headings', 'استخدام Application/Database Implementation بدلاً من أسماء الأدوات (Python/MySQL)'],
    ['Intermediate vs. Final Result', 'الهيكل نتيجة وسيطة أثناء التخطيط؛ الفهرس نتيجة نهائية في التقرير المطبوع'],
    ["Reader's Point of View", 'مراجعة الهيكل من منظور القارئ لضمان وضوح الترابط وسهولة التتبع']
  ],

  questions: [
    {
      id: 'L3-F23',
      tag: 'Test Bank Q23',
      text: 'What is the main function of a report structure?',
      options: [
        'To make every section the same length regardless of its specific purpose',
        'To provide visual organization without showing relationships among report topics',
        "To list page numbers before the report's content has been fully developed",
        "To organize content logically so readers can follow the report's main idea",
        'To replace technical explanations with a short index of report sections'
      ],
      answer: 3,
      explanation: 'الصح (D): الوظيفة الأساسية للهيكل هي تنظيم المحتوى منطقياً ليتمكن القارئ من متابعة الفكرة الرئيسية.'
    },
    {
      id: 'L3-F24',
      tag: 'Test Bank Q24',
      text: 'What is the main difference between a structure and a Table of Contents?',
      options: [
        'A structure contains page numbers; a Table of Contents contains no headings',
        'A structure lists references; a Table of Contents lists figures and tables',
        'A structure is intended for readers; a Table of Contents is intended for authors',
        'A structure shows planned logic; a Table of Contents lists sections with page numbers',
        'A structure is used only after printing; a Table of Contents only during planning'
      ],
      answer: 3,
      explanation: 'الصح (D): الهيكل يوضح المنطق المخطط (بدون أرقام صفحات، للكاتب)، بينما جدول المحتويات يسرد الأقسام بأرقام الصفحات (في التقرير النهائي، للقارئ).'
    },
    {
      id: 'L3-F25',
      tag: 'Test Bank Q25',
      text: 'What does the 4-point structure provide?',
      options: [
        'A fixed requirement that every report must contain exactly four chapters',
        'A broad overview consisting of three or four major parts of the report',
        'A detailed explanation of every technical method used throughout the project',
        'A complete list of every paragraph, figure, and reference in the report',
        'A final page-numbered list prepared after the complete document is printed'
      ],
      answer: 1,
      explanation: 'الصح (B): يوفر نظرة عامة شاملة (Big picture) من 3 أو 4 أجزاء رئيسية.'
    },
    {
      id: 'L3-F26',
      tag: 'Test Bank Q26',
      text: 'What is the purpose of expanding a 4-point structure into a 10-point structure?',
      options: [
        'To replace major sections with page numbers and figure descriptions',
        'To ensure every section contains exactly the same number of paragraphs',
        'To remove the broad structure and begin writing without a detailed plan',
        'To change the report topic and add unrelated sections for completeness',
        'To make the main parts more specific while preserving the overall logic'
      ],
      answer: 4,
      explanation: 'الصح (E): التوسيع يجعل الأجزاء الرئيسية أكثر تحديداً وتفصيلاً مع الحفاظ على المنطق العام.'
    },
    {
      id: 'L3-F27',
      tag: 'Test Bank Q27',
      text: 'When should an extensive main section be subdivided?',
      options: [
        'When the writer wants to create a single subsection under a heading',
        'Whenever a heading contains more than two words or technical terms',
        'When it contains several substantial ideas that need clearer organization',
        'Whenever the section title is short, regardless of its actual content',
        'Only after the report has already been printed and formally bound'
      ],
      answer: 2,
      explanation: 'الصح (C): يُقسّم القسم الكبير عندما يضم عدة أفكار جوهرية تحتاج إلى تنظيم أوضح.'
    },
    {
      id: 'L3-F28',
      tag: 'Test Bank Q28',
      text: 'What is the “at least two” rule for subdivisions?',
      options: [
        'Every report should contain two appendices and two separate reference lists',
        'A subdivided section should contain at least two logically comparable subsections',
        'Every heading should be repeated in at least two different report chapters',
        'A section may contain one subsection if that subsection is numbered twice',
        'Every chapter should contain exactly two pages and two figures'
      ],
      answer: 1,
      explanation: 'الصح (B): أي قسم مقسّم يجب أن يحتوي على قسمين فرعيين متكافئين منطقياً على الأقل.'
    },
    {
      id: 'L3-F29',
      tag: 'Test Bank Q29',
      text: 'Which set is the best example of parallel subsections under “System Design”?',
      options: [
        'Database Design, Python, Conclusion, and List of References',
        'User Interface Design, Introduction, Bibliography, and Final Printing',
        'System Design, System Architecture, Testing, and Appendix A',
        'System Architecture, Database Design, User Interface Design, and Security Design',
        'System Architecture, Testing Results, Final Conclusion, and Page Numbers'
      ],
      answer: 3,
      explanation: 'الصح (D): جميعها جوانب متناظرة ومتكافئة منطقياً لتصميم النظام.'
    },
    {
      id: 'L3-F30',
      tag: 'Test Bank Q30',
      text: 'Why should headings be meaningful and specific?',
      options: [
        'They replace the need for logical ordering and consistent section numbering',
        'They make the report longer without providing additional useful information',
        'They help readers predict what information a particular section contains',
        'They allow writers to avoid explaining technical concepts within the text',
        'They make different sections sound identical regardless of their content'
      ],
      answer: 2,
      explanation: 'الصح (C): العناوين المعبرة (Mini-Labels) تساعد القارئ على توقع محتوى القسم.'
    },
    {
      id: 'L3-F31',
      tag: 'Test Bank Q31',
      text: 'What does hierarchical numbering such as 3.2.1 communicate?',
      options: [
        'The relationship between a lower-level section and its parent sections',
        'The importance of the section compared with all other report chapters',
        'The page count of the report and the date when it was completed',
        'The order in which sources must be cited in the reference list',
        'The number of words in the section and its expected reading time'
      ],
      answer: 0,
      explanation: 'الصح (A): يوضح العلاقة الهرمية بين القسم الفرعي والأقسام الأب الأعلى منه (وفق ISO 2145).'
    },
    {
      id: 'L3-F32',
      tag: 'Test Bank Q32',
      text: 'Which is a possible principle for ordering the main items in a report?',
      options: [
        'Order based only on the length of each section heading',
        'Random order based on when the writer remembers each project detail',
        'Time sequence, general-to-specific order, or input-to-output flow',
        'Order based mainly on the color and size of figures in the report',
        'Alphabetical order of all words regardless of their technical relationships'
      ],
      answer: 2,
      explanation: 'الصح (C): التسلسل الزمني أو من العام للخاص أو تدفق المدخلات والمخرجات.'
    },
    {
      id: 'L3-F33',
      tag: 'Test Bank Q33',
      text: 'Which sequence best reflects a common Computer Science project report flow?',
      options: [
        'References, interface colors, problem, and unrelated project examples',
        'Testing, conclusion, requirements, problem, and system design',
        'Problem, requirements, design, implementation, testing, and results',
        'Results, cover design, unrelated background, printing, and requirements',
        'Appendices, personal opinions, implementation, title, and problem'
      ],
      answer: 2,
      explanation: 'الصح (C): المشكلة ← المتطلبات ← التصميم ← التنفيذ ← الاختبار ← النتائج.'
    },
    {
      id: 'L3-F61',
      tag: 'بصمجة L3',
      text: 'Which ISO standard covers hierarchical numbering of divisions and subdivisions (e.g., 3.2.1)?',
      options: ['ISO 2145', 'ISO 7144', 'ISO 1086', 'ISO 9001'],
      answer: 0,
      explanation: 'الصح (A): معيار ISO 2145 خاص بترقيم الأقسام والتقسيمات الفرعية.'
    },
    {
      id: 'L3-F62',
      tag: 'بصمجة L3',
      text: "In Task Answer Lecture 3, why is '1 Introduction → 1.1 Background' (with no 1.2) wrong?",
      options: ['Background is too short', "It violates the 'at least two' rule for subdivisions", 'Introduction cannot have numbers', 'It should be placed in Appendix A'],
      answer: 1,
      explanation: 'الصح (B): لا يجوز وجود قسم فرعي وحيد (1.1 فقط)؛ يجب وجود قسمين فرعيين على الأقل أو حذف 1.1.'
    },
    {
      id: 'L3-F63',
      tag: 'بصمجة L3',
      text: "Which headings should replace '4.1 Python' and '4.2 MySQL' under Implementation?",
      options: ['4.1 Code and 4.2 Database', '4.1 Application Implementation and 4.2 Database Implementation', '4.1 Software and 4.2 Hardware', '4.1 Step 1 and 4.2 Step 2'],
      answer: 1,
      explanation: 'الصح (B): العناوين يجب أن تعبر عن الأنشطة والمكونات التنفيذية (Application / Database Implementation) لا أسماء الأدوات.'
    },
    {
      id: 'L3-F64',
      tag: 'بصمجة L3',
      text: "What is Hering's golden sequence for writing a technical report?",
      options: [
        'Write first, structure second, think third',
        'Think first. Structure second. Write third.',
        'Print first, write second, plan third',
        'Design cover first, cite second, write third'
      ],
      answer: 1,
      explanation: 'الصح (B): فكّر أولاً، ابنِ الهيكل ثانياً، واكتب ثالثاً.'
    },
    {
      id: 'L3-E1',
      tag: 'بصمجة L3',
      text: "Which of the following is an 'intermediate result' developed during the planning stage without page numbers?",
      options: ['Table of Contents', 'Report Structure', 'Final PDF', 'Appendix A'],
      answer: 1,
      explanation: 'الصح (B): الهيكل (Structure) نتيجة وسيطة بدون أرقام صفحات.'
    },
    {
      id: 'L3-E2',
      tag: 'بصمجة L3',
      text: 'In Lecture 3, what is the recommended way to express the main topic before creating a structure?',
      options: ['In a 3-page summary', 'In one clear sentence', 'As a list of 15 tools', 'As an appendix'],
      answer: 1,
      explanation: 'الصح (B): في جملة واحدة واضحة (One clear sentence).'
    },
    {
      id: 'L3-E3',
      tag: 'بصمجة L3',
      text: "Which heading is the strongest 'mini-label' that helps readers predict section content?",
      options: ['Some Important Things', 'System', 'Test Rig', 'Web-Based Library System Architecture'],
      answer: 3,
      explanation: 'الصح (D): عنوان محدد يوضح محتوى القسم بدقة.'
    },
    {
      id: 'L3-E4',
      tag: 'بصمجة L3',
      text: 'Which ISO standard does Hering discuss for hierarchical numbering of divisions and subdivisions (e.g., 3.2.1)?',
      options: ['ISO 7144', 'ISO 2145', 'ISO 1086', 'ISO 9001'],
      answer: 1,
      explanation: 'الصح (B): ISO 2145.'
    },
    {
      id: 'L3-E5',
      tag: 'بصمجة L3',
      text: "What is Hering's golden three-step sequence in Lecture 3 Key Takeaways?",
      options: [
        'Write first, structure second, think third',
        'Think first. Structure second. Write third.',
        'Print first, write second, plan third',
        'Cover first, references second'
      ],
      answer: 1,
      explanation: 'الصح (B): فكّر أولاً، ابنِ الهيكل ثانياً، واكتب ثالثاً.'
    },
    {
      id: 'L3-E6',
      tag: 'بصمجة L3',
      text: "In the Take-Home Critique (Task Answer Lecture 3), what is wrong with '1 Introduction → 1.1 Background' followed immediately by '2 System Requirements'?",
      options: ['Introduction is too short', "It has only one subsection, violating the 'at least two' rule", 'Background must be in Appendix', '2 must be 1.2'],
      answer: 1,
      explanation: 'الصح (B): يخالف قاعدة الاثنين على الأقل (At least two).'
    },
    {
      id: 'L3-E7',
      tag: 'بصمجة L3',
      text: "In Task Answer Lecture 3, are '3.1 Database Design', '3.2 User Interface Design', and '3.3 System Architecture' logically comparable?",
      options: ['No, they must be deleted', 'Yes, all three are comparable aspects of System Design', 'Only if renamed to Python and MySQL', 'No, because there are three of them'],
      answer: 1,
      explanation: 'الصح (B): نعم، الثلاثة متكافئون منطقياً تحت System Design.'
    },
    {
      id: 'L3-E8',
      tag: 'بصمجة L3',
      text: 'What warning is given when expanding a 4-point structure to a 10-point structure in the Fraud Detection practice?',
      options: ['Add as many random sections as possible', 'Do not add random sections; every section must have a clear role', 'Always include Python in headings', 'Skip testing'],
      answer: 1,
      explanation: 'الصح (B): ممنوع إضافة أقسام عشوائية؛ كل قسم يجب أن يكون له دور واضح.'
    },
    {
      id: 'L3-E9',
      tag: 'بصمجة L3',
      text: "What is the main focus of '10-point structure' compared to '4-point structure'?",
      options: [
        '10-point gives a detailed roadmap (8–10 items) while preserving the same overall logic',
        '10-point changes the topic completely',
        '4-point includes page numbers',
        '10-point is only for appendices'
      ],
      answer: 0,
      explanation: 'الصح (A): الهيكل العشاري يعطي خريطة طريق أكثر تفصيلاً (8–10 بنود) مع الحفاظ على نفس المنطق العام.'
    },
    {
      id: 'L3-M1',
      tag: 'بصمجة إضافية',
      text: 'What is the subtitle of Lecture 3?',
      options: ['Cover Page Design', 'Structure: The Backbone of the Report', 'Collecting Material', 'List of References'],
      answer: 1,
      explanation: 'الصح (B): الهيكل: العمود الفقري للتقرير.'
    },
    {
      id: 'L3-M2',
      tag: 'بصمجة إضافية',
      text: 'Which two structural levels are students expected to explain in Lecture 3?',
      options: ['2-point and 20-point', '4-point structure and 10-point structure', '1-point and 50-point', 'Only ToC'],
      answer: 1,
      explanation: 'الصح (B): الهيكل الرباعي والعشاري.'
    },
    {
      id: 'L3-M3',
      tag: 'بصمجة إضافية',
      text: 'Which step immediately follows the 4-Point Structure in the Lecture 3 Agenda?',
      options: ['The 10-Point Structure', 'Printing', 'Cover Design', 'Appendices'],
      answer: 0,
      explanation: 'الصح (A): الهيكل العشاري (10-Point Structure).'
    },
    {
      id: 'L3-M4',
      tag: 'بصمجة إضافية',
      text: 'What metaphor is used on Slide 5 to describe the report structure?',
      options: ['The Roadmap of the Report', 'The Decoration', 'The Cover', 'The Footnote'],
      answer: 0,
      explanation: 'الصح (A): خريطة الطريق للتقرير (Roadmap).'
    },
    {
      id: 'L3-M5',
      tag: 'بصمجة إضافية',
      text: "Why is structure called the 'Backbone' of the report?",
      options: ['It supports and connects every part of the report coherently', 'It is printed on the spine only', 'It is optional', 'It contains only references'],
      answer: 0,
      explanation: 'الصح (A): لأنه يدعم ويربط كافة أجزاء التقرير بتماسك.'
    },
    {
      id: 'L3-M6',
      tag: 'بصمجة إضافية',
      text: 'What does thinking like a first-time reader help you verify?',
      options: ['Whether topics are clearly connected and easy to navigate', 'Whether the ink is dark', 'Whether the font is comic sans', 'Whether appendices are hidden'],
      answer: 0,
      explanation: 'الصح (A): وضوح ترابط الموضوعات وسهولة إيجاد المعلومات.'
    },
    {
      id: 'L3-M7',
      tag: 'بصمجة إضافية',
      text: "Which one is an 'intermediate result' created during planning?",
      options: ['Table of Contents', 'Structure', 'Printed PDF', 'Appendix A'],
      answer: 1,
      explanation: 'الصح (B): الهيكل نتيجة وسيطة أثناء التخطيط.'
    },
    {
      id: 'L3-M8',
      tag: 'بصمجة إضافية',
      text: "In Hering's sequence, what comes directly after the 4-point structure?",
      options: ['The 10-point structure', 'Binding', 'Cover design', 'Proofreading'],
      answer: 0,
      explanation: 'الصح (A): التوسع إلى الهيكل العشاري (10-point structure).'
    },
    {
      id: 'L3-M9',
      tag: 'بصمجة إضافية',
      text: 'How should the main topic be expressed before creating the structure?',
      options: ['In a 5-page essay', 'In one clear sentence', 'As an appendix', 'As a bullet list of tools'],
      answer: 1,
      explanation: 'الصح (B): في جملة واحدة واضحة.'
    },
    {
      id: 'L3-M10',
      tag: 'بصمجة إضافية',
      text: 'Why should you avoid starting with all minor details?',
      options: ['The structure may become confusing', 'Details are forbidden', 'It shortens the report', 'It removes citations'],
      answer: 0,
      explanation: 'الصح (A): قد تصبح البنية مربكة؛ فكر بشكل عام أولاً ثم أضف التفاصيل.'
    },
    {
      id: 'L3-M11',
      tag: 'بصمجة إضافية',
      text: 'In the AI Customer Support example, what is the final item of the 4-point structure?',
      options: ['Evaluation and Maintenance', 'Cover Page', 'Database Schema', 'Bibliography'],
      answer: 0,
      explanation: 'الصح (A): التقييم والصيانة (Evaluation and Maintenance).'
    },
    {
      id: 'L3-M12',
      tag: 'بصمجة إضافية',
      text: 'Why do we expand the 4-point Library System structure into 10 points?',
      options: ['Because 4 points are still too general', 'Because 4 points are illegal', 'To remove the conclusion', 'To add page numbers'],
      answer: 0,
      explanation: 'الصح (A): لأنه لا يزال عاماً جداً ويحتاج لتفصيل أكثر.'
    },
    {
      id: 'L3-M13',
      tag: 'بصمجة إضافية',
      text: 'How many main items does the 10-point structure divide a report into?',
      options: ['2–3', 'Approximately 8–10 main items', '25–30', '100'],
      answer: 1,
      explanation: 'الصح (B): حوالي 8 إلى 10 بنود رئيسية.'
    },
    {
      id: 'L3-M14',
      tag: 'بصمجة إضافية',
      text: 'How do the 4-point and 10-point structures differ in focus?',
      options: ['4 points give the big picture; 10 points give clearer details', '4 points are for PDF; 10 for print', '10 points have no logic', 'They are identical'],
      answer: 0,
      explanation: 'الصح (A): الرباعي يعطي الصورة الكبرى والعشاري يعطي تفاصيل أوضح.'
    },
    {
      id: 'L3-M15',
      tag: 'بصمجة إضافية',
      text: "Into which specific design sections was 'Requirements and Design' expanded?",
      options: ['System Requirements, System Architecture, Database Design, and UI Design', 'Only Cover and Appendix', 'Only Testing', 'Only Conclusion'],
      answer: 0,
      explanation: 'الصح (A): المتطلبات والمعمارية وقاعدة البيانات وواجهة المستخدم.'
    },
    {
      id: 'L3-M16',
      tag: 'بصمجة إضافية',
      text: "Which set is the best example of parallel subsections under 'System Design'?",
      options: [
        'Database Design, Python, Conclusion, References',
        'UI Design, Intro, Bibliography',
        'System Architecture, Database Design, User Interface Design, and Security Design',
        'Architecture, Testing Results, Conclusion'
      ],
      answer: 2,
      explanation: 'الصح (C): جميعها جوانب متناظرة منطقياً لتصميم النظام.'
    }
  ]
};
