/* Report Writing, lecture 5. Written from the lecture's slides, in the form of the first four lectures. */
(window.RW_LESSONS ??= {})[5] = {
  name: 'المحاضرة 5',
  title: 'Lecture 5: Collecting and Ordering the Material',

  map: [
    {title: '🧭 جهّز قبل ما تجمع', items: ['Exact title & clearly defined topic', 'Purpose & target readers', '4-point & 10-point structures first', 'Structure = labelled folders']},
    {title: '❓ هتجمع إيه؟', items: ['Need to know → Already have → Still missing', '5 checks for every item', 'Needed, NOT just interesting', '20+ pages → chapter by chapter']},
    {title: '📝 هتسجّل إزاي؟', items: ['Brainstorm first, organize later', 'One idea per card (DIN A5 landscape)', 'Front side only', 'Record every source immediately']},
    {title: '🔢 هترتّب إزاي؟', items: ['Filter: cross out irrelevant notes', 'Chronological vs Logical order', 'A4: 2.1, 2.2, 2.3 | Cards: move freely', 'WHAT? WHERE? ORDER? SOURCE?']}
  ],

  parts: [
    {
      title: '1️⃣ مكان «جمع المادة» في رحلة التقرير (Where Does It Fit?)',
      html: `
        <div class="b-stack">
          <div class="b-card">
            <div class="b-label">🗺️ الخطوات الخمسة بالترتيب</div>
            <p>1) <mark>Define purpose and readers</mark> ← 2) <mark>Prepare title and structure</mark> ← 3) <mark>Collect material</mark> ← 4) <mark>Order material</mark> ← 5) <mark>Write the report</mark>.</p>
            <p>يعني الجمع بييجي <mark>بعد التخطيط</mark> و<mark>قبل كتابة المسودة</mark> (After planning, before drafting).</p>
          </div>
          <div class="b-grid-2">
            <div class="b-card">
              <div class="b-label">🎯 سؤال المحاضرة الرئيسي</div>
              <p><bdi dir="ltr"><mark>What</mark> information do I need, <mark>where</mark> will it go, and <mark>in what order</mark> should it appear?</bdi></p>
            </div>
            <div class="b-card">
              <div class="b-label">📌 القاعدة المهمة</div>
              <p>لازم <mark>هيكل التقرير (Structure)</mark> يكون جاهز الأول علشان تقدر توزّع المادة اللي جمعتها وترتبها.</p>
            </div>
          </div>
        </div>
      `,
      traps: [
        'الجمع (Collect) مش أول خطوة! أول خطوة هي تحديد الغرض والقراء (Define purpose and readers).',
        'الهيكل (Structure) بييجي قبل الجمع، والترتيب (Order) بييجي قبل الكتابة (Write).'
      ]
    },
    {
      title: '2️⃣ الخطوة 1 — جهّز قبل ما تجمع (Prepare Before You Collect)',
      html: `
        <div class="b-stack">
          <div class="b-grid-2">
            <div class="b-card">
              <div class="b-label">🧱 الأساسات الثلاثة</div>
              <ul class="b-list">
                <li>1) <mark>Exact report title</mark> وموضوع متحدد بوضوح.</li>
                <li>2) <mark>Purpose</mark> و<mark>Target readers</mark>.</li>
                <li>3) هيكل جاهز: <mark>4-point structure</mark> و<mark>10-point structure</mark>.</li>
              </ul>
            </div>
            <div class="b-card">
              <div class="b-label">💡 ليه لازم؟ (مين بيحدد إيه)</div>
              <ul class="b-list">
                <li>• <mark>Title & Purpose</mark> ← بيحددوا المعلومات اللي محتاجها.</li>
                <li>• <mark>Readers</mark> ← بيحددوا مستوى الشرح المناسب.</li>
                <li>• <mark>Structure</mark> ← بيوفر الأقسام اللي المعلومات هتتحط فيها.</li>
              </ul>
            </div>
          </div>
          <div class="b-card is-small">🗂️ <strong>التشبيه اللي في السلايد:</strong> تخيل الهيكل مجموعة فولدرات عليها أسامي (<mark>Labelled folders</mark>) — وكل ملاحظة مفيدة هيبقى ليها مكان في فولدر منهم.</div>
        </div>
      `,
      traps: ['«متبدأش تجمع من غير ما تعرف اتجاه التقرير»: العنوان والغرض والقراء والهيكل الأول، وبعدين الجمع.']
    },
    {
      title: '3️⃣ الخطوة 2 — الأسئلة الثلاثة (Ask Three Questions)',
      html: `
        <div class="b-stack">
          <div class="b-grid-3">
            <div class="b-card is-blue"><strong>1. <mark>What do I need to know?</mark></strong>
              <p>اكتب المعلومات المطلوبة علشان التقرير يحقق غرضه.</p>
            </div>
            <div class="b-card is-purple"><strong>2. <mark>What do I already have?</mark></strong>
              <p>حدد اللي عندك: بيانات، مستندات، نتائج، كتب، مقالات، ومواقع موثوقة.</p>
            </div>
            <div class="b-card is-emerald"><strong>3. <mark>What is still missing?</mark></strong>
              <p>حدد الفجوات (<mark>Gaps</mark>) وقرر إيه المعلومات الإضافية اللي لازم تتجمع.</p>
            </div>
          </div>
          <div class="b-card">
            <p><strong>الفايدة:</strong> الأسئلة دي بتحوّل الموضوع الواسع (<mark>Broad topic</mark>) لخطة جمع مركزة (<mark>Focused collection plan</mark>).</p>
          </div>
        </div>
      `,
      traps: ['ترتيب الأسئلة: محتاج أعرف إيه؟ ← عندي إيه؟ ← ناقصني إيه؟ — والفجوات (Gaps) هي السؤال الثالث.']
    },
    {
      title: '4️⃣ الخطوة 3 — تجمع إيه؟ وفلتر الأسئلة الخمسة',
      html: `
        <div class="b-stack">
          <div class="b-grid-2">
            <div class="b-card">
              <div class="b-label">📦 اللي بيتجمع (حسب التقرير)</div>
              <ul class="b-list">
                <li>• <mark>Background</mark> والوضع الحالي للموضوع.</li>
                <li>• <mark>Requirements, objectives</mark> والقيود المهمة (Constraints).</li>
                <li>• مكونات النظام، الطرق، البدائل، أو الإجراءات.</li>
                <li>• <mark>Data, test results, evidence</mark> ومقاييس التقييم.</li>
                <li>• أشكال وجداول ومخططات ومعادلات وأمثلة بتشرح النقط الأساسية.</li>
              </ul>
            </div>
            <div class="b-card">
              <div class="b-label">🔍 اسأل على كل معلومة 5 أسئلة</div>
              <ul class="b-list">
                <li>1) بتخدم غرض التقرير؟ (<mark>Purpose</mark>)</li>
                <li>2) القراء المستهدفين محتاجينها؟ (<mark>Readers</mark>)</li>
                <li>3) بتشرح أو بتبرر أو بتقدم دليل؟ (<mark>Evidence</mark>)</li>
                <li>4) دقيقة ومن مصدر مناسب؟ (<mark>Accurate</mark>)</li>
                <li>5) ليها قسم في الهيكل؟ (<mark>Section</mark>)</li>
              </ul>
            </div>
          </div>
          <div class="b-card-bad">
            <p>❌ <strong>ممنوع:</strong> تجمع معلومة لمجرد إنها ممتعة (<mark>Interesting</mark>) — اجمعها لأنها <mark>Needed</mark>!</p>
          </div>
        </div>
      `,
      traps: ['Interesting مش سبب كفاية! السبب الصح إن المعلومة مطلوبة (Needed) وليها مكان في الهيكل.']
    },
    {
      title: '5️⃣ مثال الدكتور — تقرير كشف التسلل بالذكاء الاصطناعي (AI Intrusion Detection)',
      html: `
        <div class="b-stack">
          <div class="b-card">
            <p>الموضوع: <mark>Developing an AI-Based System for Detecting Network Intrusions</mark> — نجمع إيه ونسيب إيه؟</p>
          </div>
          <div class="b-grid-2">
            <div class="b-card-good">
              <div class="b-label">✅ معلومات مهمة (Relevant)</div>
              <ul class="b-list">
                <li>• أنواع هجمات الشبكة اللي النظام هيكشفها.</li>
                <li>• طرق <mark>Machine learning</mark> المطروحة وليه اخترت واحدة.</li>
                <li>• <mark>Training & testing datasets</mark> ومصادرها.</li>
                <li>• تصميم النظام، الـ <mark>Features</mark> المختارة، وتفاصيل التنفيذ.</li>
                <li>• نتائج التقييم: <mark>Precision, Recall, F1-score</mark>.</li>
              </ul>
            </div>
            <div class="b-card-bad">
              <div class="b-label">❌ غالبًا مش محتاجينها (Unnecessary)</div>
              <ul class="b-list">
                <li>• تاريخ طويل للإنترنت.</li>
                <li>• تعريفات كمبيوتر بدائية لقراء متخصصين.</li>
                <li>• وصف تطبيقات AI ملهاش علاقة.</li>
                <li>• أكواد طويلة (<mark>Large code listings</mark>) مش بتساعد في شرح النظام.</li>
              </ul>
            </div>
          </div>
          <div class="b-card is-small">📌 المادة بالظبط بتعتمد على 3 حاجات: <mark>Title</mark> + <mark>Purpose</mark> + <mark>Target readers</mark>.</div>
        </div>
      `,
      traps: ['Basic computer definitions لقراء متخصصين = معلومات زيادة. نفس المعلومة ممكن تكون مهمة لو القارئ مبتدئ!']
    },
    {
      title: '6️⃣ الخطوة 4 — العصف الذهني وكروت الملاحظات (Brainstorming & Note Cards)',
      html: `
        <div class="b-stack">
          <div class="b-grid-2">
            <div class="b-card">
              <div class="b-label">🧠 قواعد الـ Brainstorming</div>
              <ul class="b-list">
                <li>• اكتب <mark>كل الأفكار العفوية</mark> اللي ليها علاقة بالتقرير.</li>
                <li>• متشيلش هم الترتيب النهائي.</li>
                <li>• متقررش فورًا كل فكرة تبع أنهي قسم.</li>
                <li>• ركّز على التقاط الأفكار المفيدة وبس.</li>
              </ul>
            </div>
            <div class="b-card">
              <div class="b-label">🗒️ قواعد الكارت</div>
              <ul class="b-list">
                <li>• كارت واحد = <mark>One idea</mark> (حقيقة أو سؤال أو نتيجة أو نقطة).</li>
                <li>• اكتب على <mark>Front side only</mark> (الوش بس).</li>
                <li>• المقاس المقترح: <mark>DIN A5 landscape</mark> (بالعرض).</li>
                <li>• افردهم على مكتب أو على الأرض وحرّكهم.</li>
              </ul>
            </div>
          </div>
          <div class="b-card">
            <p><strong>القاعدة الذهبية:</strong> <mark>Collect first. Organize after you have captured the ideas.</mark> — وميزة الكروت إنها بتتحرك <mark>من غير ما تعيد كتابتها</mark>.</p>
          </div>
        </div>
      `,
      traps: ['وقت العصف الذهني ممنوع تنشغل بالترتيب أو بالأقسام — الالتقاط الأول والتنظيم بعدين.', 'الكتابة على الوشين غلط: الكارت بيتكتب على الوش بس علشان تقدر تفرده وتحركه.']
    },
    {
      title: '7️⃣ الخطوة 5 — سجّل المصدر فورًا (Record Every Source Immediately)',
      html: `
        <div class="b-stack">
          <div class="b-grid-2">
            <div class="b-card">
              <div class="b-label">📚 الكتب والمقالات</div>
              <ul class="b-list">
                <li>• <mark>Author(s)</mark></li>
                <li>• <mark>Publication year</mark> والعنوان (<mark>Title</mark>)</li>
                <li>• بيانات الناشر أو المجلة لو مطلوبة</li>
                <li>• <mark>Exact page number(s)</mark> ورقم القسم</li>
              </ul>
            </div>
            <div class="b-card">
              <div class="b-label">🌐 المواقع والمستندات الأونلاين</div>
              <ul class="b-list">
                <li>• المؤلف أو <mark>الجهة المسؤولة</mark> لو موجودة</li>
                <li>• عنوان الصفحة أو المستند</li>
                <li>• <mark>Exact URL</mark></li>
                <li>• <mark>Access date</mark> (تاريخ دخولك على المعلومة)</li>
              </ul>
            </div>
          </div>
          <div class="b-card">
            <p>وسجّل كمان: <mark>أنهي قسم</mark> في تقريرك هيستخدم المصدر، وتفاصيل الاستشهاد المطلوبة في المتن. والتسجيل <mark>وقت الجمع</mark>، مش بعدين وقت الكتابة!</p>
          </div>
        </div>
      `,
      traps: ['الـ URL والـ Access date للمصادر الأونلاين، ورقم الصفحة بالظبط (Exact page) للكتب والمقالات — متلخبطش بينهم.']
    },
    {
      title: '8️⃣ الملاحظة البحثية الكاملة (A Complete Research Note)',
      html: `
        <div class="b-stack">
          <div class="b-grid-2">
            <div class="b-card">
              <div class="b-label">📝 نص الملاحظة</div>
              <p><strong>Report section:</strong> <mark>3.2 — Dataset Preparation</mark></p>
              <p><strong>Idea:</strong> <bdi dir="ltr">The dataset must be divided into <mark>training, validation, and test sets</mark>.</bdi></p>
              <p><strong>Why it matters:</strong> بتشرح الموديل هيتدرب ويتقيّم إزاي.</p>
            </div>
            <div class="b-card">
              <div class="b-label">🔖 سجل المصدر</div>
              <p><mark>Author</mark> ← <mark>Year</mark> ← <mark>Title</mark> ← <mark>Exact page number</mark>، وللأونلاين: <mark>URL and access date</mark>.</p>
            </div>
          </div>
          <div class="b-card-bad">
            <p>🚫 <strong>Never invent missing bibliographical details!</strong> — لو بيانات ناقصة، ارجع للمصدر واتأكد منها. ممنوع التأليف.</p>
          </div>
        </div>
      `,
      traps: ['الملاحظة الكويسة بتسجل حاجتين: المعلومة نفسها + جت منين. وأي بيان ناقص نرجع للمصدر ومنخمنوش.']
    },
    {
      title: '9️⃣ التقارير الطويلة وتنقية الملاحظات (20+ Pages & Step 6: Filter)',
      html: `
        <div class="b-stack">
          <div class="b-card is-amber">
            <div class="b-label">📏 قاعدة الـ 20 صفحة</div>
            <p>لو التقرير <mark>أكتر من 20 صفحة</mark> ← اعمل <mark>Separate material collection</mark> لكل <mark>Chapter or subchapter</mark>، علشان كل مجموعة تفضل مركزة على الجزء بتاعها.</p>
          </div>
          <div class="b-card">
            <div class="b-label">🧹 راجع ونقّي (3 أسئلة)</div>
            <ul class="b-list">
              <li>1) <mark>Is it relevant?</mark> هتساعد القراء يفهموا الموضوع أو النتائج؟</li>
              <li>2) <mark>Where does it belong?</mark> ليها قسم موجود في الهيكل؟</li>
              <li>3) <mark>Is anything missing?</mark> لو فكرة مهمة ملهاش مكان، فكّر تضيف <mark>بند جديد للهيكل</mark>.</li>
            </ul>
          </div>
          <div class="b-card">
            <p><strong>النتيجة:</strong> اشطب (<mark>Cross out</mark>) الملاحظات اللي ملهاش لازمة، وسيب بس اللي بيضيف للتقرير.</p>
          </div>
        </div>
      `,
      traps: ['فكرة مهمة ومش لاقيالها قسم؟ متشطبهاش على طول — راجع لو الهيكل محتاج بند جديد!', 'الرقم اللي بيتسأل عليه: More than 20 pages ← جمع منفصل لكل فصل.']
    },
    {
      title: '🔟 الخطوة 7 — ترتيب زمني ولا منطقي؟ (Chronological vs Logical)',
      html: `
        <div class="b-stack">
          <div class="b-grid-2">
            <div class="b-card">
              <div class="b-label">⏱️ <mark>Chronological order</mark></div>
              <p>الترتيب <mark>بالوقت</mark> أو بترتيب حدوث الأحداث.</p>
              <p><strong>يناسب:</strong> مراحل المشروع، مراحل التجربة، تاريخ تطوير النظام.</p>
              <p class="is-ltr is-small">Data collection → Model training → Testing → Deployment</p>
            </div>
            <div class="b-card">
              <div class="b-label">🧩 <mark>Logical order</mark></div>
              <p>الترتيب <mark>بالمعنى أو العلاقة أو الاعتماد</mark> (Dependency).</p>
              <p><strong>يناسب:</strong> المتطلبات، المكونات، البدائل، الطرق.</p>
              <p class="is-ltr is-small">Problem → Requirements → Possible solutions → Selected design</p>
            </div>
          </div>
          <div class="b-card">
            <p>📌 غالبًا <mark>هيكل التقرير</mark> نفسه بيقترح عليك أنسب ترتيب، والهدف دايمًا إن القارئ يقدر يتابع الشرح.</p>
          </div>
        </div>
      `,
      traps: ['كلمة «Phases / Stages / History» → Chronological. كلمة «Requirements / Components / Alternatives» → Logical.']
    },
    {
      title: '1️⃣1️⃣ الخطوة 8 — وزّع الملاحظات ورقّمها (Assign & Number)',
      html: `
        <div class="b-stack">
          <div class="b-grid-2">
            <div class="b-card">
              <div class="b-label">📄 لو بتستخدم ورق A4</div>
              <p>علّم كل فكرة برقم القسم، وزوّد رقم متسلسل يبيّن ترتيبها جواه: <mark>2.1, 2.2, 2.3</mark> لملاحظات Section 2.</p>
            </div>
            <div class="b-card">
              <div class="b-label">🗂️ لو بتستخدم كروت منفصلة</div>
              <p>جمّع الكروت تحت القسم بتاعها، رتبها، وفضل <mark>حرّكها بحرية</mark> لحد ما الشرح يبقى واضح.</p>
            </div>
          </div>
          <div class="b-card">
            <div class="b-label">🤖 مثال: قسم تطوير وتقييم موديل الـ AI</div>
            <p>1) <mark>Dataset</mark> ← 2) <mark>Model design</mark> ← 3) <mark>Training</mark> ← 4) <mark>Testing</mark> ← 5) <mark>Results</mark> — ترتيب منطقي: كل خطوة بتجهّز القارئ للي بعدها.</p>
          </div>
          <div class="b-card is-small">📌 الـ <mark>4-point</mark> والـ <mark>10-point structures</mark> بيتجهزوا الأول، والملاحظات بتتركّب عليهم بعد كده.</div>
        </div>
      `,
      traps: ['2.1 معناها: القسم 2 — الملاحظة رقم 1 في ترتيبه، مش «صفحة 2»!']
    },
    {
      title: '1️⃣2️⃣ قائمة الفحص، حل التمارين، والرسالة الختامية (Checklist & Key Message)',
      html: `
        <div class="b-stack">
          <div class="b-card">
            <div class="b-label">✅ قبل ما تكتب: لازم الإجابة تكون YES</div>
            <p>العنوان والغرض والقراء والهيكل جاهزين؟ — كل قسم ليه معلوماته؟ — شلت اللي ملوش لازمة؟ — <mark>المصادر كاملة</mark>؟ — كل ملاحظة في قسمها وبالترتيب؟ — عرفت الناقص؟ ولو فيه إجابة <mark>NO</mark> كمّل الخطوة دي قبل الكتابة.</p>
          </div>
          <div class="b-grid-2">
            <div class="b-card is-emerald">
              <div class="b-label">🎓 تمرين نظام الحضور (Attendance System)</div>
              <p>الغرض والمتطلبات ← طرق التعرف على الوجه والبدائل ← الكاميرا وقاعدة البيانات والمعمارية ← التنفيذ وحماية البيانات ← الاختبار والدقة والحدود. <strong>ومش محتاجين:</strong> تاريخ طويل للتصوير الفوتوغرافي.</p>
            </div>
            <div class="b-card is-blue">
              <div class="b-label">🏠 تمرين البيت (Research Notes)</div>
              <p>الترتيب: <mark>A → C → D → E</mark> (بيانات ← خوارزميات ← تجهيز ← تقييم). الملاحظة <mark>B</mark> (تاريخ الكمبيوتر) الأقل أهمية، و<mark>F</mark> ناقصة: ارجع للمقال وسجّل بياناته.</p>
            </div>
          </div>
          <div class="b-card">
            <div class="b-label">🔑 الرسالة الختامية</div>
            <p><mark>WHAT?</mark> معلومات مهمة — <mark>WHERE?</mark> قسم في التقرير — <mark>IN WHAT ORDER?</mark> منطقي أو زمني — <mark>FROM WHICH SOURCE?</mark> بيانات استشهاد كاملة.</p>
          </div>
        </div>
      `,
      traps: ['Collect with a purpose. Record sources accurately. Organize for the reader. — الجملة دي ملخص المحاضرة كلها.']
    }
  ],

  trueFalse: [
    {text: 'The report structure must be prepared before the collected material can be assigned and ordered.', isTrue: true, why: 'صح — الهيكل بيتجهز الأول، وبعدين الملاحظات بتتوزع على أقسامه.'},
    {text: 'Information should be collected simply because it is interesting.', isTrue: false, why: 'غلط — القاعدة: اجمعها لأنها مطلوبة (Needed) مش لأنها ممتعة وبس.'},
    {text: 'During brainstorming, you must decide immediately which section each idea belongs to.', isTrue: false, why: 'غلط — وقت العصف الذهني بنلتقط الأفكار بس، والتنظيم بييجي بعد كده.'},
    {text: 'A note card should contain one idea and be written on the front side only.', isTrue: true, why: 'صح — فكرة واحدة لكل كارت وعلى الوش بس، علشان يتحرك بسهولة.'},
    {text: 'Source details are best recorded later, while writing the report.', isTrue: false, why: 'غلط — المصدر بيتسجل فورًا وقت جمع المعلومة، مش وقت الكتابة.'},
    {text: 'Missing bibliographical details may be estimated if the source is well known.', isTrue: false, why: 'غلط — ممنوع تأليف أي بيانات ناقصة؛ ارجع للمصدر واتأكد منها.'},
    {text: 'For a report of more than 20 pages, collect material separately for each chapter or subchapter.', isTrue: true, why: 'صح — الجمع المنفصل بيخلي كل مجموعة مركزة على الجزء بتاعها.'},
    {text: 'Problem → requirements → possible solutions → selected design is an example of logical order.', isTrue: true, why: 'صح — ده ترتيب بالمعنى والاعتماد (Logical)، مش بالوقت.'}
  ],

  facts: [
    {item: 'مكان جمع المادة', detail: 'After planning, before drafting', note: 'الغرض والقراء ← العنوان والهيكل ← الجمع ← الترتيب ← الكتابة'},
    {item: 'مين بيحدد إيه؟', detail: 'Title & purpose: المعلومات | Readers: مستوى الشرح', note: 'والـ Structure بيحدد مكان كل معلومة'},
    {item: 'الأسئلة الثلاثة', detail: 'Need to know | Already have | Still missing', note: 'بتحوّل الموضوع الواسع لخطة جمع مركزة'},
    {item: 'Needed vs. Interesting', detail: 'Needed = يخدم الغرض والقارئ وله قسم', note: 'الممتع وبس مش سبب للجمع'},
    {item: 'كتاب/مقال vs. موقع', detail: 'Author, year, title, page | Organization, title, URL, access date', note: 'التسجيل فورًا وقت الجمع'},
    {item: 'تقرير أكتر من 20 صفحة', detail: 'Separate collection per chapter or subchapter', note: 'كل مجموعة تفضل مركزة على جزئها'},
    {item: 'Chronological vs. Logical', detail: 'بالوقت والأحداث | بالمعنى والعلاقة والاعتماد', note: 'Phases & stages | Requirements & components'},
    {item: 'A4 sheets vs. Cards', detail: '2.1, 2.2, 2.3 | تجميع وتحريك بحرية', note: 'الهيكل جاهز الأول في الحالتين'}
  ],

  cards: [
    {front: 'Where does material collection fit?', back: 'After planning the report and before drafting its sections.'},
    {front: '5 Steps to the Report', back: 'Define purpose & readers → Prepare title & structure → Collect material → Order material → Write.'},
    {front: '3 Foundations Before Collecting', back: 'Exact title & topic, purpose & target readers, and an established 4-point and 10-point structure.'},
    {front: 'What do title and purpose define?', back: 'The information you need.'},
    {front: 'What do the readers determine?', back: 'The appropriate level of explanation.'},
    {front: 'The Labelled Folders Idea', back: 'The structure is a set of labelled folders: each useful note will eventually belong in one of them.'},
    {front: 'The Three Guiding Questions', back: 'What do I need to know? What do I already have? What is still missing?'},
    {front: 'Purpose of the Three Questions', back: 'They turn a broad topic into a focused collection plan.'},
    {front: '5 Checks for Every Item', back: 'Supports the purpose? Needed by readers? Explains or proves something? Accurate and from a suitable source? Fits a section?'},
    {front: 'Needed vs. Interesting', back: 'Do not collect information simply because it is interesting; collect it because it is needed.'},
    {front: 'Brainstorming Rule', back: 'Capture all related ideas first; do not worry about order or sections yet.'},
    {front: 'One Note = ?', back: 'One idea: one fact, question, finding, or point.'},
    {front: 'Note Card Format', back: 'Separate cards, DIN A5 landscape suggested, written on the front side only.'},
    {front: 'Advantage of Separate Cards', back: 'They can be moved and regrouped without rewriting the notes.'},
    {front: 'Record for Books & Articles', back: 'Author(s), year, title, publisher or journal details, exact page number(s) and section number.'},
    {front: 'Record for Websites', back: 'Author or responsible organization, page title, exact URL, and access date.'},
    {front: 'Missing Bibliographical Details', back: 'Never invent them. Return to the source and verify them.'},
    {front: 'More Than 20 Pages', back: 'Carry out a separate material collection for each chapter or subchapter.'},
    {front: 'Important Note Without a Section', back: 'Consider whether the report structure needs a new item.'},
    {front: 'Chronological Order', back: 'By time or order of events: project phases, experiment stages, development history.'},
    {front: 'Logical Order', back: 'By meaning, relationship, or dependency: requirements, components, alternatives, methods.'},
    {front: 'Key Message (4 Questions)', back: 'WHAT to collect, WHERE to assign it, IN WHAT ORDER to arrange it, FROM WHICH SOURCE it came.'}
  ],

  rules: [
    {
      id: 'L5-Z1',
      see: 'Material collection position',
      choose: 'After planning, before drafting',
      why: 'الجمع محتاج خطة قبله (عنوان وغرض وهيكل)، والكتابة محتاجة مادة جاهزة ومرتبة قبلها — علشان كده مكانه في النص.',
      text: 'When should you collect material for a technical report?',
      options: [
        'Only after the reference list is complete',
        'Before defining the purpose and the readers',
        'After the final draft has been proofread',
        'After planning the report and before drafting its sections'
      ],
      answer: 3,
      explanation: 'جمع المادة بييجي بعد التخطيط وقبل كتابة المسودة.'
    },
    {
      id: 'L5-Z2',
      see: 'Foundations before collecting',
      choose: 'Title, purpose, target readers, and structure',
      why: 'من غير الأساسات دي مش هتعرف إيه المعلومة المهمة ولا هتحطها فين.',
      text: 'What must be clear before you start collecting material?',
      options: [
        'The title, purpose, target readers, and structure',
        'The final page numbers of every chapter',
        'The colours used in the figures',
        'The binding method and the paper size'
      ],
      answer: 0,
      explanation: 'لازم العنوان والغرض والقراء والهيكل يكونوا واضحين قبل الجمع.'
    },
    {
      id: 'L5-Z3',
      see: 'Readers determine…',
      choose: 'The appropriate level of explanation',
      why: 'القارئ المتخصص مش محتاج تعريفات بدائية، والمبتدئ محتاجها — فالقارئ هو اللي بيحدد عمق الشرح.',
      text: 'What do the target readers mainly determine?',
      options: ['The publisher of each source', 'The exact URL of each website', 'The appropriate level of explanation', 'The number of cards on the desk'],
      answer: 2,
      explanation: 'القراء بيحددوا مستوى الشرح المناسب.'
    },
    {
      id: 'L5-Z4',
      see: 'Structure compared to…',
      choose: 'A set of labelled folders',
      why: 'الهيكل زي فولدرات عليها أسامي: كل ملاحظة مفيدة هيكون ليها مكان واحد واضح.',
      text: 'What is the report structure compared to in this lecture?',
      options: ['A list of unrelated ideas', 'A set of labelled folders for the notes', 'A cover page with a logo', 'A calendar of submission dates'],
      answer: 1,
      explanation: 'الهيكل مجموعة فولدرات بأسامي، وكل ملاحظة ليها فولدر.'
    },
    {
      id: 'L5-Z5',
      see: 'Three guiding questions',
      choose: 'Need to know → Already have → Still missing',
      why: 'الأسئلة الثلاثة بتحوّل الموضوع الواسع لخطة جمع مركزة بدل البحث العشوائي.',
      text: 'What do the three guiding questions produce?',
      options: [
        'A set of finished figures and tables',
        'A focused collection plan from a broad topic',
        'A shorter title for the front cover',
        'A final reference list in alphabetical order'
      ],
      answer: 1,
      explanation: 'الأسئلة بتحوّل الموضوع الواسع لخطة جمع مركزة.'
    },
    {
      id: 'L5-Z6',
      see: 'What is still missing?',
      choose: 'Identify gaps and decide what else to collect',
      why: 'بعد ما تعرف المطلوب واللي عندك، الفرق بينهم هو الفجوات اللي لازم تتجمع.',
      text: 'Which question helps you identify information gaps?',
      options: ['What do I already have?', 'Who will bind the report?', 'What is still missing?', 'Which font is clearer?'],
      answer: 2,
      explanation: 'سؤال «ناقصني إيه؟» هو اللي بيكشف الفجوات (Gaps).'
    },
    {
      id: 'L5-Z7',
      see: 'Interesting but not needed',
      choose: 'Do not collect it',
      why: 'كل معلومة زيادة بتشتت القارئ وبتاكل وقتك. المعيار هو الاحتياج مش المتعة.',
      text: "A fact is interesting but does not support the report's purpose. What should you do?",
      options: ['Leave it out, because it is not needed', 'Put it in the introduction to attract readers', 'Add it to every chapter as an example', 'Record it without a source'],
      answer: 0,
      explanation: 'اجمع المعلومة لأنها مطلوبة، مش لأنها ممتعة.'
    },
    {
      id: 'L5-Z8',
      see: 'AI intrusion report: evaluation',
      choose: 'Precision, recall, and F1-score',
      why: 'القارئ محتاج دليل إن النظام شغال كويس، والمقاييس دي هي الدليل.',
      text: 'Which information is relevant to a report on an AI-based intrusion detection system?',
      options: [
        'A long history of the Internet',
        'Basic computer definitions for specialists',
        'Descriptions of unrelated AI applications',
        'Evaluation results such as precision, recall, and F1-score'
      ],
      answer: 3,
      explanation: 'نتائج التقييم من صميم التقرير، والباقي معلومات زيادة.'
    },
    {
      id: 'L5-Z9',
      see: 'Brainstorming stage',
      choose: 'Capture ideas first, organize later',
      why: 'لو انشغلت بالترتيب بدري هتضيّع أفكار. الالتقاط الأول والتنظيم بعدين.',
      text: 'What should you focus on during brainstorming?',
      options: [
        'Formatting the reference list',
        'Choosing the final order of the chapters',
        'Capturing useful ideas without arranging them',
        'Writing the conclusion of the report'
      ],
      answer: 2,
      explanation: 'وقت العصف الذهني بنلتقط الأفكار من غير ترتيب.'
    },
    {
      id: 'L5-Z10',
      see: 'One note card',
      choose: 'One idea, front side only',
      why: 'كارت بفكرة واحدة وعلى الوش بس بيتنقل من قسم لقسم من غير ما تعيد كتابته.',
      text: 'How should ideas be written on note cards?',
      options: [
        'One idea per card, on the front side only',
        'Ideas on the front and sources on the back',
        'One chapter per card, in small print',
        'Several ideas per card, on both sides'
      ],
      answer: 0,
      explanation: 'فكرة واحدة لكل كارت، وعلى الوش بس.'
    },
    {
      id: 'L5-Z11',
      see: 'Suggested card format',
      choose: 'DIN A5 landscape',
      why: 'المقاس ده كبير كفاية للفكرة وبياناتها، وسهل يتفرد على المكتب.',
      text: 'Which format is suggested for note sheets or file cards?',
      options: ['DIN A2 portrait', 'A3 folded twice', 'Business card size', 'DIN A5 landscape'],
      answer: 3,
      explanation: 'المقاس المقترح في السلايد هو DIN A5 بالعرض.'
    },
    {
      id: 'L5-Z12',
      see: 'When to record a source',
      choose: 'Immediately, while collecting',
      why: 'بعد أسبوعين مش هتفتكر الصفحة ولا الرابط. سجّل وانت قدام المصدر.',
      text: 'When should source details be recorded?',
      options: ['At the end, while writing the summary', 'Immediately, while collecting the information', 'After the report has been graded', 'Only when the supervisor asks'],
      answer: 1,
      explanation: 'بيانات المصدر بتتسجل فورًا وقت الجمع.'
    },
    {
      id: 'L5-Z13',
      see: 'Website source',
      choose: 'Organization, page title, exact URL, access date',
      why: 'محتوى الويب بيتغير، فالرابط وتاريخ الدخول بيثبتوا انت شفت إيه وإمتى.',
      text: 'Which details are specific to online sources?',
      options: ['The number of printed copies', 'The binding colour and the shelf number', 'The size of the title font', 'The exact URL and the access date'],
      answer: 3,
      explanation: 'المصادر الأونلاين محتاجة الرابط بالظبط وتاريخ الدخول.'
    },
    {
      id: 'L5-Z14',
      see: 'Missing bibliographical detail',
      choose: 'Never invent it; return to the source',
      why: 'أي بيان متألف بيهدم مصداقية التقرير كله وبيمنع القارئ يوصل للمصدر.',
      text: 'A note has no author and no year. What should you do?',
      options: ["Use the name of the website's visitor", 'Return to the source and verify the details', 'Estimate the year from the topic', 'Leave it and cite the note anyway'],
      answer: 1,
      explanation: 'ارجع للمصدر واتأكد — ممنوع تأليف أي بيانات.'
    },
    {
      id: 'L5-Z15',
      see: 'Report longer than 20 pages',
      choose: 'Separate collection for each chapter or subchapter',
      why: 'كومة واحدة كبيرة صعب تتدار؛ الجمع لكل فصل بيخلي كل مجموعة مركزة.',
      text: 'How should material be collected for a report of more than 20 pages?',
      options: ['Only after all chapters are written', 'In one large unsorted pile', 'Separately for each chapter or subchapter', 'By a different author for every page'],
      answer: 2,
      explanation: 'أكتر من 20 صفحة ← جمع منفصل لكل فصل أو قسم فرعي.'
    },
    {
      id: 'L5-Z16',
      see: 'Important idea without a section',
      choose: 'Consider adding a new item to the structure',
      why: 'الهيكل بيخدم المحتوى؛ لو فكرة مهمة ملهاش مكان يبقى الهيكل ناقص بند.',
      text: 'An important idea does not fit any section. What should you consider?',
      options: ['Whether the structure needs a new item', 'Changing the readers of the report', 'Deleting the whole structure', 'Hiding the idea in the cover page'],
      answer: 0,
      explanation: 'فكّر لو الهيكل محتاج بند جديد قبل ما تشطب الفكرة.'
    },
    {
      id: 'L5-Z17',
      see: 'Project phases or experiment stages',
      choose: 'Chronological order',
      why: 'المراحل بتحصل ورا بعض في الزمن، فالترتيب الزمني هو الأوضح.',
      text: 'Which order suits project phases and experiment stages?',
      options: ['Logical order', 'Chronological order', 'Random order', 'Alphabetical order'],
      answer: 1,
      explanation: 'المراحل والأحداث ← ترتيب زمني (Chronological).'
    },
    {
      id: 'L5-Z18',
      see: 'Requirements, components, alternatives',
      choose: 'Logical order',
      why: 'العناصر دي مرتبطة بالمعنى والاعتماد مش بالوقت.',
      text: 'Problem → requirements → possible solutions → selected design. Which order is this?',
      options: ['Reverse chronological order', 'Chronological order', 'Logical order', 'Alphabetical order'],
      answer: 2,
      explanation: 'ترتيب بالعلاقة والاعتماد ← Logical.'
    }
  ],

  words: [
    ['Material Collection', 'جمع المعلومات اللي التقرير محتاجها، بعد التخطيط وقبل الكتابة'],
    ['Target Readers', 'القراء المستهدفين، وهم اللي بيحددوا مستوى الشرح'],
    ['4-point & 10-point Structure', 'الهيكل اللي بيتجهز قبل الجمع وبتتركب عليه الملاحظات'],
    ['Labelled Folders', 'تشبيه الهيكل: كل ملاحظة ليها فولدر باسمه'],
    ['Three Guiding Questions', 'محتاج أعرف إيه؟ عندي إيه؟ ناقصني إيه؟'],
    ['Information Gaps', 'الفجوات: المعلومات الناقصة اللي لازم تتجمع'],
    ['Constraints', 'القيود اللي بتأثر على النظام أو المشروع'],
    ['Brainstorming', 'كتابة كل الأفكار العفوية من غير ترتيب أو تصنيف'],
    ['Note / File Card', 'كارت لفكرة واحدة على الوش بس، وسهل يتحرك'],
    ['DIN A5 Landscape', 'المقاس المقترح للكروت، بالعرض'],
    ['Bibliographical Details', 'بيانات المصدر: المؤلف والسنة والعنوان والناشر والصفحة'],
    ['Access Date', 'تاريخ دخولك على المعلومة الأونلاين، بيتسجل مع الـ URL'],
    ['Filter / Cross Out', 'تنقية الملاحظات وشطب اللي ملوش لازمة'],
    ['Chronological Order', 'ترتيب بالوقت أو بترتيب حدوث الأحداث'],
    ['Logical Order', 'ترتيب بالمعنى أو العلاقة أو الاعتماد'],
    ['Consecutive Number', 'الرقم المتسلسل جوه القسم زي 2.1 و2.2 و2.3'],
    ['Dataset → Results', 'ترتيب قسم الموديل: Dataset, Model design, Training, Testing, Results'],
    ['Key Message', 'WHAT? WHERE? IN WHAT ORDER? FROM WHICH SOURCE?']
  ],

  questions: [
    {
      id: 'L5-E1',
      tag: 'بصمجة L5',
      text: 'Which sequence shows how a report is prepared for writing?',
      options: [
        'Write → collect material → structure → purpose → order material',
        'Purpose and readers → structure → collect material → order material → write',
        'Structure → write → purpose → collect material → order material',
        'Collect material → write → structure → order material → readers'
      ],
      answer: 1,
      explanation: 'الصح (B): الغرض والقراء ← الهيكل ← الجمع ← الترتيب ← الكتابة.'
    },
    {
      id: 'L5-E2',
      tag: 'بصمجة L5',
      text: 'Which three questions guide the collection of material?',
      options: [
        'What do I need to know, what do I already have, and what is still missing?',
        'Who wrote it, where was it printed, and what does it cost?',
        'When is the deadline, who is the reader, and which font is used?',
        'How long is it, how old is it, and who likes it?'
      ],
      answer: 0,
      explanation: 'الصح (A): محتاج أعرف إيه؟ عندي إيه؟ ناقصني إيه؟'
    },
    {
      id: 'L5-E3',
      tag: 'بصمجة L5',
      text: 'How should note cards be used?',
      options: ['One card for the whole report', 'Several ideas per card, on both sides', 'Only for the list of references', 'One idea per card, on the front side only'],
      answer: 3,
      explanation: 'الصح (D): فكرة واحدة لكل كارت وعلى الوش بس.'
    },
    {
      id: 'L5-E4',
      tag: 'بصمجة L5',
      text: 'A note is missing the year of its source. What is the correct action?',
      options: ['Guess the year from the design of the page', 'Delete the author as well', 'Return to the source and record the correct year', 'Use the current year instead'],
      answer: 2,
      explanation: 'الصح (C): ممنوع تأليف بيانات؛ ارجع للمصدر.'
    },
    {
      id: 'L5-E5',
      tag: 'بصمجة L5',
      text: 'Which content should be arranged in chronological order?',
      options: ['The alternatives for a solution', 'The requirements of the users', 'The components of a system', 'The stages of an experiment'],
      answer: 3,
      explanation: 'الصح (D): مراحل التجربة بتحصل ورا بعض ← Chronological.'
    },
    {
      id: 'L5-E6',
      tag: 'بصمجة L5',
      text: 'What does the number 2.3 on a note mean?',
      options: ['It was found on page 23', 'It is the third note in Section 2', 'It has two ideas and three sources', 'It belongs to the second version'],
      answer: 1,
      explanation: 'الصح (B): رقم القسم + ترتيب الملاحظة جواه.'
    },
    {
      id: 'L5-E7',
      tag: 'بصمجة L5',
      text: 'When is a separate material collection for each chapter recommended?',
      options: ['When the report has more than 20 pages', 'When the report has one reader', 'When there is only one source', 'When the report has no figures'],
      answer: 0,
      explanation: 'الصح (A): أكتر من 20 صفحة ← جمع لكل فصل.'
    },
    {
      id: 'L5-E8',
      tag: 'بصمجة L5',
      text: 'Which rule helps you decide whether to keep a piece of information?',
      options: [
        'Keep everything that was easy to find',
        'Collect it because it makes the report longer',
        'Collect it because it is needed, not because it is interesting',
        'Keep only what other students used'
      ],
      answer: 2,
      explanation: 'الصح (C): المعيار هو الاحتياج مش المتعة.'
    },
    {
      id: 'L5-E9',
      tag: 'بصمجة L5',
      text: 'An important note does not fit any section. What should you do first?',
      options: ['Check whether the structure needs a new item', 'Put it on the title leaf', 'Change the topic of the report', 'Throw the note away'],
      answer: 0,
      explanation: 'الصح (A): راجع الهيكل: ممكن يكون محتاج بند جديد.'
    },
    {
      id: 'L5-E10',
      tag: 'بصمجة L5',
      text: 'Which details must be recorded for an online source?',
      options: [
        'Publisher, edition, and shelf number only',
        'Page size, font, and colours',
        'Author or organization, page title, exact URL, and access date',
        'Number of visitors and comments'
      ],
      answer: 2,
      explanation: 'الصح (C): الجهة، عنوان الصفحة، الرابط، وتاريخ الدخول.'
    },
    {
      id: 'L5-M1',
      tag: 'بصمجة إضافية',
      text: 'Which step comes directly before collecting material?',
      options: ['Writing the report', 'Preparing the title and structure', 'Printing the final copy', 'Ordering the material'],
      answer: 1,
      explanation: 'الصح (B): العنوان والهيكل بيتجهزوا قبل الجمع مباشرة.'
    },
    {
      id: 'L5-M2',
      tag: 'بصمجة إضافية',
      text: 'Why must the report structure be prepared before ordering the material?',
      options: [
        'Because readers only look at the structure',
        'Because it replaces the need for sources',
        'Because collected notes are assigned to its sections',
        'Because it fixes the number of printed pages'
      ],
      answer: 2,
      explanation: 'الصح (C): الهيكل هو اللي بيوفر الأقسام اللي الملاحظات بتتوزع عليها.'
    },
    {
      id: 'L5-M3',
      tag: 'بصمجة إضافية',
      text: 'What defines the information you need to collect?',
      options: ['The report title and purpose', 'The number of authors', 'The length of the reference list', 'The colour of the front cover'],
      answer: 0,
      explanation: 'الصح (A): العنوان والغرض بيحددوا المعلومات المطلوبة.'
    },
    {
      id: 'L5-M4',
      tag: 'بصمجة إضافية',
      text: 'A report is written for network specialists. What does this mainly affect?',
      options: ['The access dates of the websites', 'The paper size used for the cards', 'The number of brainstorming sessions', 'The level of explanation in the report'],
      answer: 3,
      explanation: 'الصح (D): القراء بيحددوا مستوى الشرح: المتخصص مش محتاج تعريفات بدائية.'
    },
    {
      id: 'L5-M5',
      tag: 'بصمجة إضافية',
      text: 'Which structures should be established before collecting material?',
      options: ['The appendix and the glossary only', 'The 4-point and 10-point structures', 'The 2-point and 3-point structures', 'The front matter and end matter only'],
      answer: 1,
      explanation: 'الصح (B): الـ 4-point والـ 10-point structures بيتجهزوا الأول.'
    },
    {
      id: 'L5-M6',
      tag: 'بصمجة إضافية',
      text: "In this lecture, what are 'labelled folders' used to describe?",
      options: ['The printed copies for each reader', 'The websites saved in the browser', 'The sections of the report structure', 'The boxes used for shipping'],
      answer: 2,
      explanation: 'الصح (C): الهيكل زي فولدرات عليها أسامي، وكل ملاحظة ليها مكان.'
    },
    {
      id: 'L5-M7',
      tag: 'بصمجة إضافية',
      text: "What should you list when answering 'What do I need to know?'",
      options: [
        "The information required to achieve the report's purpose",
        'The books you have already returned',
        'The names of all possible readers',
        'The mistakes found in the final draft'
      ],
      answer: 0,
      explanation: 'الصح (A): السؤال الأول: المعلومات المطلوبة علشان التقرير يحقق غرضه.'
    },
    {
      id: 'L5-M8',
      tag: 'بصمجة إضافية',
      text: 'You already have test results and two articles. Which guiding question does this answer?',
      options: ['What is still missing?', 'What do I need to know?', 'Where should the report be printed?', 'What do I already have?'],
      answer: 3,
      explanation: 'الصح (D): البيانات والنتائج والمقالات الموجودة = What do I already have?'
    },
    {
      id: 'L5-M9',
      tag: 'بصمجة إضافية',
      text: 'What is the benefit of the three guiding questions?',
      options: [
        'They decide the final layout of the pages',
        'They turn a broad topic into a focused collection plan',
        'They guarantee that every source is correct',
        'They remove the need for a report title'
      ],
      answer: 1,
      explanation: 'الصح (B): بتحوّل الموضوع الواسع لخطة جمع مركزة.'
    },
    {
      id: 'L5-M10',
      tag: 'بصمجة إضافية',
      text: 'Which item is typical material to collect for a technical report?',
      options: ['Stories unrelated to the topic', 'Personal opinions about the supervisor', 'Data, test results, and evaluation measures', 'Advertisements for other products'],
      answer: 2,
      explanation: 'الصح (C): البيانات والنتائج والأدلة ومقاييس التقييم من المادة الأساسية.'
    },
    {
      id: 'L5-M11',
      tag: 'بصمجة إضافية',
      text: 'Which question should you ask about every item you collect?',
      options: ["Does it support the report's purpose?", 'Is it longer than one page?', 'Was it written this month?', 'Is it printed in colour?'],
      answer: 0,
      explanation: 'الصح (A): أول فحص: هل المعلومة بتخدم غرض التقرير؟'
    },
    {
      id: 'L5-M12',
      tag: 'بصمجة إضافية',
      text: 'Why should each item be checked against the structure?',
      options: ['To increase the number of sections', 'To avoid recording its source', 'To see whether it can be printed', 'To see whether it can be assigned to a section'],
      answer: 3,
      explanation: 'الصح (D): المعلومة المفيدة لازم يكون ليها قسم تتحط فيه.'
    },
    {
      id: 'L5-M13',
      tag: 'بصمجة إضافية',
      text: 'Which information is usually unnecessary in an AI intrusion detection report for specialists?',
      options: ['Basic computer definitions', 'Types of attacks the system must detect', 'Sources of the training dataset', 'Reasons for selecting a method'],
      answer: 0,
      explanation: 'الصح (A): القراء المتخصصين مش محتاجين تعريفات كمبيوتر بدائية.'
    },
    {
      id: 'L5-M14',
      tag: 'بصمجة إضافية',
      text: 'What should be collected about machine-learning methods in the intrusion detection example?',
      options: [
        'Every method published since 1950',
        'The methods considered and why one is selected',
        'Only the names of their inventors',
        'Methods used in unrelated applications'
      ],
      answer: 1,
      explanation: 'الصح (B): بنجمع الطرق المطروحة وسبب اختيار واحدة منهم.'
    },
    {
      id: 'L5-M15',
      tag: 'بصمجة إضافية',
      text: 'How should large code listings be treated when they do not help explain the system?',
      options: [
        'They must replace the evaluation results',
        'They should appear on the title leaf',
        'They should fill the introduction',
        'They are usually unnecessary in the report'
      ],
      answer: 3,
      explanation: 'الصح (D): الأكواد الطويلة اللي مش بتشرح النظام غالبًا مش محتاجينها.'
    },
    {
      id: 'L5-M16',
      tag: 'بصمجة إضافية',
      text: 'What does the exact material to collect depend on?',
      options: ['The number of note cards available', 'The weather on the submission day', 'The report title, purpose, and target readers', 'The brand of the computer'],
      answer: 2,
      explanation: 'الصح (C): المادة بتعتمد على العنوان والغرض والقراء.'
    },
    {
      id: 'L5-M17',
      tag: 'بصمجة إضافية',
      text: 'Which statement describes brainstorming correctly?',
      options: [
        'Write down all related ideas without worrying about order',
        'Record ideas only after the draft is finished',
        'Arrange the chapters before writing any idea',
        'Write only ideas that already have a section number'
      ],
      answer: 0,
      explanation: 'الصح (A): نكتب كل الأفكار اللي ليها علاقة من غير ترتيب.'
    },
    {
      id: 'L5-M18',
      tag: 'بصمجة إضافية',
      text: 'What should NOT be decided during brainstorming?',
      options: ['Which idea to write down next', 'Whether an idea is related to the report', 'The section to which each idea belongs', 'Where to keep the note sheets'],
      answer: 2,
      explanation: 'الصح (C): توزيع الأفكار على الأقسام بييجي بعد التقاطها.'
    },
    {
      id: 'L5-M19',
      tag: 'بصمجة إضافية',
      text: 'Why are note cards written on the front side only?',
      options: [
        'Because ink is not allowed on the back',
        'So they can be spread out and rearranged easily',
        'Because the back is reserved for the supervisor',
        'So the source can be left out'
      ],
      answer: 1,
      explanation: 'الصح (B): الكتابة على الوش بس بتخليك تفرد الكروت وتشوفها كلها وتحركها.'
    },
    {
      id: 'L5-M20',
      tag: 'بصمجة إضافية',
      text: 'What is the main advantage of separate note cards?',
      options: [
        'They make the report shorter',
        'They record the access date automatically',
        'They remove the need for a structure',
        'They can be moved without rewriting the notes'
      ],
      answer: 3,
      explanation: 'الصح (D): الكروت بتتحرك وبتتجمع من غير إعادة كتابة.'
    },
    {
      id: 'L5-M21',
      tag: 'بصمجة إضافية',
      text: 'Which card format is suggested in the lecture?',
      options: ['DIN A0 landscape', 'DIN A4 portrait', 'Letter size, folded', 'DIN A5 landscape'],
      answer: 3,
      explanation: 'الصح (D): المقاس المقترح: DIN A5 بالعرض.'
    },
    {
      id: 'L5-M22',
      tag: 'بصمجة إضافية',
      text: 'Which details should be recorded for a book?',
      options: ['Number of copies in the library', 'Author, year, title, publisher, and exact pages', 'URL and access date only', 'Title and cover colour only'],
      answer: 1,
      explanation: 'الصح (B): الكتاب: المؤلف والسنة والعنوان والناشر والصفحات بالظبط.'
    },
    {
      id: 'L5-M23',
      tag: 'بصمجة إضافية',
      text: 'If a web page has no named author, what should you record instead?',
      options: ['Your own name', "The word 'unknown' as the title", 'The responsible organization, if available', 'The name of your browser'],
      answer: 2,
      explanation: 'الصح (C): بنسجل الجهة المسؤولة عن الصفحة لو موجودة.'
    },
    {
      id: 'L5-M24',
      tag: 'بصمجة إضافية',
      text: 'What else should be noted with the source besides its bibliographical details?',
      options: ['Which section of the report will use it', 'Which friend recommended it', 'How many figures it contains', 'How long it took to read it'],
      answer: 0,
      explanation: 'الصح (A): سجّل كمان أنهي قسم في تقريرك هيستخدم المصدر.'
    },
    {
      id: 'L5-M25',
      tag: 'بصمجة إضافية',
      text: 'What does a complete research note contain?',
      options: ['The information and where it came from', 'Only a copied paragraph', 'Only the title of the report', 'A list of every reader'],
      answer: 0,
      explanation: 'الصح (A): الملاحظة الكاملة = المعلومة + مصدرها.'
    },
    {
      id: 'L5-M26',
      tag: 'بصمجة إضافية',
      text: "A research note is marked 'Section 3.2 — Dataset Preparation'. What does this show?",
      options: ['The date when the note was written', 'The page number in the original book', 'The report section where the idea will be used', 'The number of ideas on the card'],
      answer: 2,
      explanation: 'الصح (C): رقم القسم بيوضح الفكرة هتتستخدم فين في التقرير.'
    },
    {
      id: 'L5-M27',
      tag: 'بصمجة إضافية',
      text: 'What should happen to irrelevant notes when you filter the material?',
      options: ['They should be moved to the abstract', 'They should be crossed out', 'They should be cited without a source', 'They should be printed twice'],
      answer: 1,
      explanation: 'الصح (B): الملاحظات اللي ملهاش لازمة بتتشطب.'
    },
    {
      id: 'L5-M28',
      tag: 'بصمجة إضافية',
      text: 'Which example shows chronological order?',
      options: [
        'Hardware components → software components',
        'Problem → requirements → solutions → selected design',
        'Advantages → disadvantages → alternatives',
        'Data collection → model training → testing → deployment'
      ],
      answer: 3,
      explanation: 'الصح (D): مراحل ورا بعض في الزمن ← Chronological.'
    },
    {
      id: 'L5-M29',
      tag: 'بصمجة إضافية',
      text: 'Which content is best arranged in logical order?',
      options: ["The history of a system's development", 'The daily log of an experiment', 'Requirements, components, and alternatives', 'The dates of the project phases'],
      answer: 2,
      explanation: 'الصح (C): العناصر المرتبطة بالمعنى والاعتماد ← Logical.'
    },
    {
      id: 'L5-M30',
      tag: 'بصمجة إضافية',
      text: 'What is the logical sequence for a section about developing an AI model?',
      options: [
        'Dataset → model design → training → testing → results',
        'Results → testing → dataset → training → model design',
        'Model design → results → training → dataset → testing',
        'Training → results → dataset → testing → model design'
      ],
      answer: 0,
      explanation: 'الصح (A): كل خطوة بتجهّز القارئ للي بعدها: Dataset الأول وResults في الآخر.'
    }
  ]
};
