/* Report Writing, lecture 1. The words are those of the RW_Ch1_to_4_Deep_Basmaga notes; only their markup was tidied. */
(window.RW_LESSONS ??= {})[1] = {
  name: 'المحاضرة 1',
  title: 'Lecture 1: Technical Communication & Intro to Technical Reports',

  map: [
    {title: '🎯 الهدف & الكتب', items: ['Course Aim: Plan → Organize → Write → Present', '11 Learning Outcomes (CS & IT)', 'Hering & Hering (2019, Springer)', 'Markel & Selber (2022, 14th ed.)']},
    {title: '💬 التواصل التقني', items: [
      'Translate complex info → clear, concise, usable',
      '4 Modes: Listen, Speak, Read, Write',
      'Start with: Purpose (Why) & Audience (Who)',
      'NACE 2019: Written 82.0% (#1)'
    ]},
    {title: '⭐ الجودة & المهارات', items: ['9 Measures: Honesty (#1, legal!)', 'Conciseness: shorten draft 10–20%', 'Primary vs Secondary Research', 'Revise → Edit → Proofread']},
    {title: '📘 التقرير (Hering)', items: [
      'Clarity = Main Goal (3 Questions)',
      "Reader: basic tech, no project details, can't ask",
      'Evaluates Title & ToC BEFORE details',
      'Phases: Planning → Creation → Finishing'
    ]}
  ],

  parts: [
    {
      title: '1️⃣ اسم المادة، الهدف الأساسي (Course Aim)، والكتب المعتمدة',
      html: `
        <div class="b-stack">
          <div class="b-card">
            <div class="b-label">🎯 الهدف الأساسي للمادة (Course Aim)</div>
            <p>مادة <mark>Report Writing and Communication Skills</mark> هدفها تبني عندك <strong>4 قدرات متسلسلة</strong> بالترتيب: <mark>Plan</mark> (تخطط) ← <mark>Organize</mark> (تنظم) ← <mark>Write</mark> (تكتب) ← <mark>Present</mark> (تعرض) تقارير أكاديمية وتقنية <mark>واضحة ودقيقة واحترافية</mark> في مجال <mark>Computer Science & IT</mark>.</p>
          </div>
          <div class="b-grid-2">
            <div class="b-card">
              <div class="b-label">📘 المرجع الأول (أساس كتابة التقارير)</div>
              <p><mark>Hering, L., & Hering, H. (2019)</mark> — كتاب <em>How to Write Technical Reports: Understandable Structure, Good Design, Convincing Presentation</em> — دار نشر <mark>Springer</mark> (بيغطي الفصول 1–3).</p>
            </div>
            <div class="b-card">
              <div class="b-label">📗 المرجع الثاني (أساس التواصل التقني)</div>
              <p><mark>Markel, M., & Selber, S. A. (2022, 14th ed.)</mark> — كتاب <em>Technical Communication</em> — دار نشر <mark>Bedford/St. Martin's</mark>، <mark>الطبعة الـ 14</mark> (أساس المحاضرة الأولى).</p>
            </div>
          </div>
        </div>
        <div class="b-card is-small">💡 <strong>ليه ده مهم؟</strong> عشان تفهم إن الكورس مش مجرد 'كتابة إنجليزي'؛ ده تدريب عملي على دورة حياة التقرير كاملة من أول التخطيط لحد ما تقف تعرضه قدام لجنة أو مدير.</div>
      `,
      traps: ['لو عكس ترتيب Course Aim أو حط Memorize / Code بدل Plan & Organize يبقى غلط!', 'Markel & Selber طبعة 14th ed. سنة 2022، وHering سنة 2019 Springer.']
    },
    {
      title: '2️⃣ مخرجات التعلم الـ 11 بالتفصيل (11 Learning Outcomes)',
      html: `
        <div class="b-stack">
          <p>بنهاية الكورس لازم تكون قادر عملياً على تنفيذ <strong>11 مهارة متكاملة</strong> من أول التخطيط لحد العرض الشفهي:</p>
          <div class="b-grid-2">
            <div class="b-card">
              <div class="b-label">🔍 الفهم والبحث والكتابة (1–6)</div>
              <ul class="b-list">
                <li><span>1.</span> فهم <mark>Purpose, structure, types</mark> للتقارير التقنية.</li>
                <li><span>2.</span> تحديد وتقييم <mark>Reliable sources</mark> (المصادر الموثوقة).</li>
                <li><span>3.</span> البحث عن المعلومات التقنية وتنظيمها.</li>
                <li><span>4.</span> كتابة فقرات تقنية <mark>Clear & concise</mark> (واضحة وموجزة).</li>
                <li><span>5.</span> استخدام مفردات <mark>Academic & technical</mark> مناسبة.</li>
                <li><span>6.</span> إعادة الصياغة والتلخيص والدمج (<mark>Paraphrase, summarize, integrate</mark>).</li>
              </ul>
            </div>
            <div class="b-card">
              <div class="b-label">📐 التوثيق والتصميم والعرض (7–11)</div>
              <ul class="b-list">
                <li><span>7.</span> استخدام <mark>Citations & references</mark> بشكل صحيح.</li>
                <li><span>8.</span> تصميم <mark>Tables, figures, and charts</mark> داخل التقرير.</li>
                <li><span>9.</span> بناء هيكل تقرير تقني كامل (<mark>Complete technical report</mark>).</li>
                <li><span>10.</span> المراجعة والتدقيق (<mark>Proofread and edit</mark>) للغة والتنظيم والوضوح التقني.</li>
                <li><span>11.</span> تحضير وتقديم <mark>Short presentation</mark> مبني على التقرير.</li>
              </ul>
            </div>
          </div>
        </div>
      `,
      traps: ['المخرج 10 يركز على Proofread and edit للغة والتنظيم والوضوح التقني.', 'المخرج 11 عرض شفهي قصير (Short presentation) مبني على التقرير نفسه.']
    },
    {
      title: '3️⃣ تعريف التواصل التقني (Technical Communication) وأشكاله الـ 4',
      html: `
        <div class="b-stack">
          <div class="b-card">
            <div class="b-label">💡 يعني إيه Technical Communication؟</div>
            <p>هو عملية <mark>ترجمة المعلومات المعقدة المتخصصة</mark> (<mark>Complex, specialized information</mark>) إلى محتوى <mark>واضح وموجز وقابل للاستخدام</mark> (<mark>Clear, concise, usable content</mark>) لجمهور مستهدف محدد (<mark>Defined audience</mark>).</p>
          </div>
          <div class="b-grid-2">
            <div class="b-card-good">✅ <strong>أمثلة صح:</strong> <mark>Proposals, Emails, Reports, Manuals, Specifications, Websites</mark></div>
            <div class="b-card-bad">❌ <strong>أمثلة غلط:</strong> Personal stories, Jokes, Novels, Poems, Fictional diaries, Ads</div>
          </div>
          <div class="b-card">
            <div class="b-label">🎙️ الأنماط الـ 4 ونقطة البداية</div>
            <p>عند إنتاج تواصل تقني بتستخدم <strong>4 أنماط أساسية (4 Basic Modes)</strong>: <mark>Listening</mark> (الاستماع) | <mark>Speaking</mark> (التحدث) | <mark>Reading</mark> (القراءة) | <mark>Writing</mark> (الكتابة).</p>
            <p>وعشان تبدأ صح، لازم تركز أولاً على حاجتين: <mark>Purpose (Why?)</mark> الغرض من الكتابة + <mark>Audience (Who?)</mark> الجمهور المحدد اللي بتكتب له.</p>
          </div>
        </div>
      `,
      traps: ['Memorizing مش من الـ 4 Basic Modes!', "إياك تختار 'تطويل المستند' أو 'كتابة بمصطلحات للمتخصصين فقط' كغرض للتواصل التقني."]
    },
    {
      title: '4️⃣ أهمية التواصل في حياتك المهنية + أرقام NACE Job Outlook 2019',
      html: `
        <div class="b-stack">
          <div class="b-card">
            <p>طلبة كتير فاكرين إن مواد التخصص والبرمجة بس هي اللي بتشغّلهم، لكن في الواقع <mark>أصحاب العمل</mark> بيدوروا على مهارات التواصل والعمل الجماعي بجانب التخصص. في استطلاع <mark>NACE Job Outlook 2019</mark>: <mark>80%</mark> من أصحاب العمل بيعتبروا التواصل الكتابي <mark>Top Priority</mark>!</p>
          </div>
          <div class="b-card b-bars" dir="ltr">
            <div class="b-label" dir="rtl">📊 ترتيب المهارات المطلوبة في السيرة الذاتية (NACE 2019):</div>
            <div class="b-bar"><span>Written Comm (#1)</span><i style="width:82%"></i><b>82.0%</b></div>
            <div class="b-bar"><span>Problem-solving</span><i style="width:80.9%"></i><b>80.9%</b></div>
            <div class="b-bar"><span>Teamwork</span><i style="width:78.7%"></i><b>78.7%</b></div>
            <div class="b-bar"><span>Initiative</span><i style="width:74.2%"></i><b>74.2%</b></div>
            <div class="b-bar"><span>Analytical/Quant</span><i style="width:71.9%"></i><b>71.9%</b></div>
            <div class="b-bar"><span>Strong work ethic</span><i style="width:70.8%"></i><b>70.8%</b></div>
            <div class="b-bar"><span>Verbal / Leadership</span><i style="width:67.4%"></i><b>67.4%</b></div>
            <div class="b-bar"><span>Detail oriented (Lowest)</span><i style="width:59.6%"></i><b>59.6%</b></div>
          </div>
        </div>
      `,
      traps: ['Written Communication هي رقم 1 بنسبة 82.0%، وDetail oriented هي الأقل في القائمة بنسبة 59.6%.', 'Verbal Communication و Leadership الاتنين متساويين بنسبة 67.4%.']
    },
    {
      title: '5️⃣ الخصائص الستة للمستند التقني الناجح (6 Major Characteristics)',
      html: `
        <div class="b-stack">
          <p>أي مستند تقني ناجح (<mark>Gets the job done</mark>) لازم تتوفر فيه <strong>6 خصائص رئيسية</strong>:</p>
          <div class="b-grid-2">
            <div class="b-card"><span class="b-num">1</span> <strong><mark>Addresses particular readers</mark>:</strong> يخاطب قراء محددين؛ فتفهم هم مين ومستواهم في الإنجليزي وهيستخدموا المستند إزاي.</div>
            <div class="b-card"><span class="b-num">2</span> <strong><mark>Helps readers solve problems</mark>:</strong> يساعد القارئ ياخد قرار أو ينفذ مهمة (زي دليل سياسة السوشيال ميديا).</div>
            <div class="b-card"><span class="b-num">3</span> <strong><mark>Words or images or both</mark>:</strong> الصور الثابتة والمتحركة توصل المفاهيم الصعبة وتساعد جداً <mark>Nonnative speakers</mark>.</div>
            <div class="b-card"><span class="b-num">4</span> <strong><mark>Produced collaboratively</mark>:</strong> مفيش شخص واحد عنده كل الوقت والمهارات، فبتشتغل مع فريق من جوا وبرا المؤسسة.</div>
            <div class="b-card"><span class="b-num">5</span> <strong><mark>Reflects organization's goals & culture</mark>:</strong> يعبر عن أهداف وقيم وثقافة المؤسسة.</div>
            <div class="b-card"><span class="b-num">6</span> <strong><mark>Uses design to increase readability</mark>:</strong> الخطوط والمسافات والألوان تجعل المستند جذاب وسهل التصفح والفهم.</div>
          </div>
        </div>
      `,
      traps: ['لو سأل إزاي نساعد Nonnative speakers: استخدم كلمات واضحة وموجزة مع الصور (Words and images effectively).']
    },
    {
      title: '6️⃣ معايير الجودة التسعة (9 Measures of Excellence — بالتفصيل)',
      html: `
        <div class="b-stack">
          <p>عشان المستند التقني يكون ممتازاً، لازم يحقق <strong>9 معايير جودة</strong>:</p>
          <div class="b-grid-2">
            <div class="b-card is-rose">
              <div class="b-label">1. <mark>Honesty</mark> (الأمانة — الأهم على الإطلاق!)</div>
              <p>المستند غير الأمين غير أخلاقي، يضر القراء، وقد يسبب <mark>Serious legal repercussions</mark> (عواقب قانونية خطيرة).</p>
            </div>
            <div class="b-card">
              <div class="b-label">2. <mark>Clarity</mark> (الوضوح)</div>
              <p>المستند الغامض قد يكون <mark>Dangerous and incur additional expenses</mark> (خطير ويزود التكاليف).</p>
            </div>
            <div class="b-card">
              <div class="b-label">3. <mark>Accuracy</mark> (الدقة)</div>
              <p><mark>عدم الدقة البسيط</mark> يضايق القارئ، أما <mark>عدم الدقة الكبير</mark> فخطير ومكلف (<mark>Dangerous & expensive</mark>).</p>
            </div>
            <div class="b-card">
              <div class="b-label">4. <mark>Conciseness</mark> (الإيجاز)</div>
              <p>تقدر تختصر معظم الكتابات بنسبة <mark>10 to 20 percent</mark> بحذف العبارات الزائدة واختيار كلمات أقصر.</p>
            </div>
            <div class="b-card">
              <div class="b-label">5. <mark>Correctness</mark> (الصحة اللغوية)</div>
              <p>الالتزام بقواعد الجرامر، الترقيم، الإملاء، والاستخدام السليم لتجنب إرباك القارئ.</p>
            </div>
            <div class="b-card">
              <div class="b-label">6. <mark>Accessibility</mark> (إمكانية الوصول)</div>
              <p>إمكانية وصول واستخدام المستند للأشخاص ذوي القدرات الجسدية المتنوعة (<mark>Varying physical abilities</mark>).</p>
            </div>
            <div class="b-card">
              <div class="b-label">7. <mark>Comprehensiveness</mark> (الشمولية)</div>
              <p>تقديم مناقشة كاملة ومكتفية بذاتها (<mark>Complete, self-contained discussion</mark>) دون الحاجة لمصدر آخر.</p>
            </div>
            <div class="b-card">
              <div class="b-label">8. <mark>Professional Appearance</mark> & 9. <mark>Usability</mark></div>
              <p>الالتزام بتنسيق المؤسسة لترك انطباع إيجابي، وقياس مدى نجاح المستند في تحقيق أغراضه لجمهوره.</p>
            </div>
          </div>
        </div>
      `,
      traps: ['Honesty = أهم معيار، Conciseness = 10–20%، Accessibility = قدرات جسدية، Comprehensiveness = Self-contained.']
    },
    {
      title: '7️⃣ المهارات الثلاثة للمتواصل الناجح (Research, Analyze, Speak/Write)',
      html: `
        <div class="b-stack">
          <div class="b-grid-2">
            <div class="b-card">
              <div class="b-label">1. البحث (<mark>Perform Research</mark>)</div>
              <ul class="b-list">
                <li><strong><mark>Primary Research</mark>:</strong> اكتشاف معلومات جديدة لأول مرة عبر <mark>Experiments, Observations, Interviews, Surveys, Calculations</mark>.</li>
                <li><strong><mark>Secondary Research</mark>:</strong> إيجاد معلومات موجودة مسبقاً بقراءة <mark>Existing publications, journal articles, textbooks</mark>.</li>
              </ul>
            </div>
            <div class="b-card">
              <div class="b-label">2. تحليل المعلومات (<mark>Analyze Information</mark>)</div>
              <p>اختيار المعلومات التي تتصف بـ 4 شروط: <mark>Accurate</mark> (دقيقة) | <mark>Relevant</mark> (مرتبطة) | <mark>Recent</mark> (حديثة) | <mark>Unbiased</mark> (غير متحيزة)، وفرز البيانات لاكتشاف العلاقات الخفية.</p>
            </div>
          </div>
          <div class="b-card">
            <div class="b-label">3. التحدث والكتابة بوضوح (<mark>Speak & Write Clearly</mark>)</div>
            <p>القدرة على تبسيط الأفكار للجمهور الكبير والصغير (سواء متخصصين أو غير متخصصين)، مع تطبيق 3 خطوات بعد المسودة الأولى: <mark>Revise → Edit → Proofread</mark>.</p>
          </div>
        </div>
      `,
      traps: ['قراءة مقال منشور أو كتاب = Secondary Research، أما تجربة معملية أو مقابلة أو استبيان = Primary Research!']
    },
    {
      title: '8️⃣ السلوكيات السبعة في بيئة العمل (7 Workplace Behaviors)',
      html: `
        <div class="b-stack">
          <p>المحترف في بيئة العمل يلتزم بـ <strong>7 سلوكيات أساسية</strong>:</p>
          <div class="b-grid-2">
            <div class="b-card"><span class="b-num">1</span> <strong><mark>Be honest</mark>:</strong> قول الحقيقة ولا تعد بما لا تقدر عليه، وإذا أخطأت اعترف واعمل على الحل.</div>
            <div class="b-card"><span class="b-num">2</span> <strong><mark>Be willing to learn</mark>:</strong> كل محترف هو <mark>Lifelong learner</mark> (متعلم مدى الحياة).</div>
            <div class="b-card"><span class="b-num">3</span> <strong><mark>Display emotional intelligence</mark>:</strong> قراءة مشاعر الآخرين (لغة الجسد والكلمات) لتقليل الصراعات.</div>
            <div class="b-card"><span class="b-num">4</span> <strong><mark>Be generous</mark>:</strong> شارك المعرفة المفيدة، لكن <mark>ممنوع إفشاء الأسرار التجارية</mark> (<mark>Confidential / trade secrets / personal info</mark>).</div>
            <div class="b-card"><span class="b-num">5</span> <strong><mark>Monitor the best information</mark>:</strong> تابع أفضل المصادر والآراء وأدوات الفلترة ومثّل مؤسستك باحتراف.</div>
            <div class="b-card"><span class="b-num">6</span> <strong><mark>Be self-disciplined</mark>:</strong> منظم ومثابر، وتنهي ما تبدأه بنفس الجودة في أصغر رسالة أو أكبر تقرير.</div>
          </div>
          <div class="b-card"><span class="b-num">7</span> <strong><mark>Prioritize and respond quickly</mark>:</strong> رتب أولوياتك ورد بسرعة في عالم متسارع <mark>Without sacrificing quality</mark> (بدون التضحية بالجودة).</div>
        </div>
      `,
      traps: ['تريكة Be generous: الكرم لا يشمل أبداً إفشاء الأسرار التجارية أو معلومات المنتجات الجديدة أو بيانات الزملاء الشخصية!']
    },
    {
      title: '9️⃣ مدخل كتاب Hering: ما هو التقرير التقني، أمثلته في CS، ولغته؟',
      html: `
        <div class="b-stack">
          <div class="b-card">
            <div class="b-label">📘 تعريف التقرير التقني (Technical Report)</div>
            <p>تقرير علمي أو تقني يصف: <mark>Research Process</mark> (عملية بحث)، أو <mark>Research & Development (R&D) Results</mark>، أو الحالة الراهنة في مجال علمي/تقني (<mark>Current state-of-the-art</mark>).</p>
          </div>
          <div class="b-grid-2">
            <div class="b-card">
              <div class="b-label">💻 أمثلة في Computer Science</div>
              <p><mark>Software project report</mark> • <mark>AI project report</mark> • <mark>Database project report</mark> • <mark>Cybersecurity assessment report</mark> • <mark>System design report</mark> • <mark>Software documentation</mark>.</p>
            </div>
            <div class="b-card">
              <div class="b-label">🗣️ لغة التقرير التقني</div>
              <p><mark>Language of science and technology</mark> تشمل: <mark>Special technical terms</mark>، <mark>Technical phrases</mark>، و <mark>Appropriate presentation rules</mark> (بعيداً عن العامية والعاطفة).</p>
            </div>
          </div>
          <div class="b-card">
            <div class="b-label">✅ اختبار النجاح الحقيقي</div>
            <p>أن يفهم القارئ معنى التقرير بالكامل <mark>Without asking the author for additional explanations</mark> (يفهم الجمل العلمية، المقدمات والحقائق، الأشكال والنتائج، الاستنتاجات، وإسهام المؤلف).</p>
          </div>
        </div>
      `,
      traps: ['ممنوع اللغة العاطفية أو السلانج أو الاستعارات الأدبية في التقرير التقني!']
    },
    {
      title: '🔟 الوضوح (3 أسئلة)، والقارئ المتخيل (Imagined Reader)',
      html: `
        <div class="b-stack">
          <div class="b-card">
            <div class="b-label">💎 الهدف الرئيسي = <mark>Clarity</mark> (3 أسئلة محورية)</div>
            <ul class="b-list">
              <li><span>1.</span> <mark>What is being said?</mark> — الجملة العلمية والتقنية لازم تكون واضحة ومباشرة.</li>
              <li><span>2.</span> <mark>What is already known and what is new?</mark> — التفريق بين <mark>Existing knowledge</mark> و <mark>New contribution</mark>.</li>
              <li><span>3.</span> <mark>What did the author do?</mark> — إبراز ما أنجزه المؤلف بنفسه بوضوح.</li>
            </ul>
          </div>
          <div class="b-card">
            <div class="b-label">👤 مواصفات القارئ المتخيل (<mark>Imagined Reader</mark>)</div>
            <ul class="b-list">
              <li><span>1.</span> عنده معرفة تقنية أساسية (<mark>Basic technical knowledge</mark>).</li>
              <li><span>2.</span> معندوش معرفة تفصيلية بمشروعك (<mark>No detailed knowledge of your project</mark>).</li>
              <li><span>3.</span> ميقدرش يسألك أثناء القراءة (<mark>Cannot ask you questions while reading</mark>).</li>
            </ul>
            <p class="is-small is-strong">⚠️ لو القارئ ده مش هيفهم من غير ما يسأل ← التقرير مش واضح كفاية!</p>
          </div>
        </div>
      `,
      traps: ['لو قالك القارئ يعرف تفاصيل المشروع أو يقدر يقاطعك يسألك، يبقى غلط!']
    },
    {
      title: '1️⃣1️⃣ لماذا نكتب تقارير + تقييم القارئ قبل قراءة التفاصيل',
      html: `
        <div class="b-stack">
          <div class="b-card">
            <div class="b-label">🌍 لماذا نقدم أعمالنا في تقارير تقنية؟</div>
            <p>لتوصيل الأفكار والنتائج للمجتمع العلمي والفرق متعددة التخصصات وجهات التمويل والجمهور بطريقة: <mark>Positive, Professional, Logical, Clearly reproducible, Interesting</mark>.</p>
          </div>
          <div class="b-grid-2">
            <div class="b-card">
              <div class="b-label">👀 1. الانطباع الأول (قبل التفاصيل!)</div>
              <p>القارئ بيبص على: <mark>Presentation, Clean & organized layout, Understandable title</mark> وهل العنوان يعبر عن المحتوى.</p>
            </div>
            <div class="b-card">
              <div class="b-label">📋 2. أسئلة التقييم التالية</div>
              <p>هل فيه <mark>ToC & page numbers</mark>؟ هل الـ <mark>Backbone</mark> باين؟ هل فيه مناقشة نقدية للخاتمة ومراجع وأشكال سهلة الإيجاد؟</p>
            </div>
          </div>
          <div class="b-card">
            <p><strong>القاعدة الذهبية:</strong> التقرير الجيد <mark>Answers the reader's questions rather than creating new questions</mark>، ويمر بسلسلة: <mark>Readable → Clearly understandable → Comprehensible → Professional</mark>.</p>
          </div>
        </div>
      `,
      traps: ['القارئ يبدأ تقييم التقرير من العنوان والتنظيم والفهرس قبل قراءة التفاصيل التقنية!']
    },
    {
      title: '1️⃣2️⃣ منهج الكتاب العملي، النقاط الـ 6، وعقلية الكاتب التقني',
      html: `
        <div class="b-stack">
          <div class="b-card">
            <div class="b-label">🛠️ منهج الكتاب العملي (Practical Guide / Manual)</div>
            <p>يوفر قواعد ونصائح وأمثلة و <mark>Checklists</mark> مرتبة حول 3 مراحل: <mark>Planning → Creation → Finishing</mark>.</p>
          </div>
          <div class="b-grid-2">
            <div class="b-card">
              <div class="b-label">🔑 6 أفكار أساسية (Key Takeaways)</div>
              <p>1) موضوع تقني، 2) لغة العلم والتقنية، 3) الوضوح، 4) <mark>Reader Orientation</mark>، 5) العرض المنطقي القابل للتكرار (<mark>Reproducible</mark>)، 6) الهيكل والـ <mark>Backbone</mark>.</p>
            </div>
            <div class="b-card">
              <div class="b-label">🧠 عقلية الكاتب (اسأل نفسك قبل الكتابة)</div>
              <p>What am I communicating? / Who will read it? / What do they know? / What is new? / What did I do? / Can they understand without asking?</p>
            </div>
          </div>
        </div>
      `,
      traps: ['التسلسل العملي لكتاب Hering هو: Planning → Creation → Finishing.']
    }
  ],

  trueFalse: [
    {text: 'Honesty is the most important measure of excellence because dishonesty can have legal repercussions.', isTrue: true, why: 'صح — الأمانة (Honesty) هي أهم معيار، ومخالفتها تضر القارئ وتسبب عواقب قانونية (Legal repercussions).'},
    {text: 'Reading an existing journal article is an example of Primary Research.', isTrue: false, why: 'غلط — قراءة المنشورات السابقة بحث ثانوي (Secondary Research)، أما المقابلات والتجارب الجديدة فهي Primary Research.'},
    {text: 'Technical writers should imagine a reader who knows every detail of the project.', isTrue: false, why: 'غلط — القارئ المتخيل لديه معرفة تقنية أساسية ولا يعرف تفاصيل المشروع ولا يستطيع سؤالك.'},
    {text: 'In NACE 2019, written communication ranked at 82.0%, higher than problem-solving (80.9%).', isTrue: true, why: 'صح — التواصل الكتابي تصدر القائمة بنسبة 82.0% يليه حل المشكلات 80.9%.'},
    {text: "Being 'generous' in workplace communication means sharing confidential company trade secrets.", isTrue: false, why: 'غلط — الكرم يكون بمشاركة المعرفة المفيدة مع حظر إفشاء الأسرار التجارية أو بيانات الزملاء.'},
    {text: 'To achieve Conciseness, most technical writing can be shortened by 10 to 20 percent.', isTrue: true, why: 'صح — يمكن اختصار المسودة الأولى بنسبة 10–20% بحذف الحشو والعبارات الزائدة.'},
    {text: 'A good technical report should create as many new questions as possible for the reader.', isTrue: false, why: 'غلط — التقرير الجيد يجيب عن أسئلة القارئ ولا يخلق له أسئلة جديدة بسبب الغموض.'},
    {text: 'Combining words and images helps communicate complex concepts especially to nonnative speakers.', isTrue: true, why: 'صح — الدمج بين الكلمات الواضحة والصور يسهل الفهم لغير الناطقين باللغة.'}
  ],

  facts: [
    {item: 'أهم معيار جودة', detail: 'Honesty (legal repercussions)', note: 'يتصدر المعايير التسعة دائماً'},
    {item: 'نسبة اختصار المسودة (Conciseness)', detail: '10–20%', note: 'حذف العبارات الزائدة واستخدام كلمات أقصر'},
    {item: 'أعلى مهارة في NACE 2019', detail: 'Written Communication: 82.0%', note: 'Problem-solving 80.9% | Teamwork 78.7% | Detail oriented 59.6%'},
    {item: 'Primary vs. Secondary Research', detail: 'Primary: تجربة/مقابلة/استبيان | Secondary: منشورات سابقة', note: 'بيانات جديدة بنفسك = Primary، الجاهز = Secondary'},
    {item: 'Accessibility vs. Comprehensiveness', detail: 'Accessibility: قدرات جسدية | Comprehensiveness: مكتفٍ بذاته', note: 'Self-contained discussion'},
    {item: 'الهدف الرئيسي للتقرير (Hering)', detail: 'Clarity (3 Questions)', note: 'ماذا قيل؟ المعروف vs الجديد؟ ماذا فعل المؤلف؟'},
    {item: 'القارئ المتخيل (Imagined Reader)', detail: 'Basic tech knowledge, NO project details, CANNOT ask', note: 'لذلك يجب أن يكتفي التقرير بذاته'},
    {item: 'دورة حياة التقرير (Hering)', detail: 'Planning → Creation → Finishing', note: 'أساس الفصول العملية في الكتاب'}
  ],

  cards: [
    {front: 'Course Aim (4 Verbs)', back: 'Plan → Organize → Write → Present clear, accurate, professional CS/IT reports.'},
    {front: 'Main Textbooks', back: "Hering & Hering (2019, Springer) & Markel & Selber (2022, 14th ed., Bedford/St. Martin's)."},
    {front: 'Primary Purpose of Tech Comm', back: 'Translate specialized info into clear, concise, usable content for a defined audience.'},
    {front: '4 Basic Communication Modes', back: 'Listening, Speaking, Reading, Writing.'},
    {front: 'Two Starting Focuses', back: 'Purpose (Why are you writing?) and Audience (Who are you writing for?).'},
    {front: 'NACE 2019 Top 3 & Lowest', back: '1. Written Comm (82.0%)  2. Problem-solving (80.9%)  3. Teamwork (78.7%) | Lowest: Detail oriented (59.6%).'},
    {front: '6 Major Characteristics of Tech Docs', back: 'Particular readers, Solves problems, Words & images, Collaborative, Org goals/culture, Design for readability.'},
    {front: 'MOST Important Measure of Excellence', back: 'Honesty — dishonest documents hurt readers and cause serious legal repercussions.'},
    {front: 'Conciseness Rule', back: 'Shorten most writing by 10 to 20 percent by removing unnecessary phrases.'},
    {front: 'Accessibility vs. Comprehensiveness', back: 'Accessibility = varying physical abilities | Comprehensiveness = complete, self-contained discussion.'},
    {front: 'Slight vs. Major Inaccuracy', back: 'Slight inaccuracy annoys/confuses readers; major inaccuracy can be dangerous and expensive.'},
    {front: 'Primary vs. Secondary Research', back: 'Primary = interviews, experiments, surveys, observations | Secondary = reading existing publications.'},
    {front: '4 Info Analysis Qualities', back: 'Accurate, relevant, recent, and free from significant bias.'},
    {front: '3 Editing Steps for Clear Writing', back: 'Revise, edit, and proofread.'},
    {front: 'Be Generous (Workplace Behavior)', back: 'Share helpful knowledge while NEVER revealing confidential info, trade secrets, or personal data.'},
    {front: 'Technical Report Definition', back: 'Describes a research process, R&D results, or current state-of-the-art in science/technology.'},
    {front: 'Language of Science & Technology', back: 'Special technical terms, technical phrases, and appropriate presentation rules (no slang/emotion).'},
    {front: '3 Questions of Clarity', back: '1. What is being said?  2. What is known vs. new?  3. What did the author do?'},
    {front: 'Imagined Reader Profile', back: 'Has basic technical knowledge, NO detailed project knowledge, CANNOT ask author questions.'},
    {front: 'Early Reader Evaluation', back: 'Evaluates title, presentation, organization, ToC, and ease of finding info BEFORE reading details.'},
    {front: 'Answer vs. Create Questions', back: "A good report ANSWERS the reader's questions rather than creating new ones."},
    {front: "Hering's 3 Phases", back: 'Planning → Creation → Finishing.'}
  ],

  rules: [
    {
      id: 'L1-Z1',
      see: 'Course Aim (4 core verbs)',
      choose: 'Plan, organize, write, and present',
      why: "التواصل التقني مشروع متكامل يبدأ بالتخطيط (Plan) ثم تنظيم الأفكار (Organize) ثم الكتابة (Write) وأخيراً العرض (Present) — أي ترتيب آخر أو إضافة 'حفظ/برمجة' لا يعبر عن هدف المادة.",
      text: 'Which sequence reflects the four abilities developed by the Course Aim?',
      options: ['Code, test, debug, deploy', 'Plan, organize, write, and present', 'Memorize, copy, print, bind', 'Read, translate, guess, present'],
      answer: 1,
      explanation: 'هدف المادة الأساسي هو بناء 4 قدرات بالترتيب: التخطيط والتنظيم والكتابة والعرض (Plan, organize, write, present).'
    },
    {
      id: 'L1-Z2',
      see: 'Primary purpose of Tech Comm',
      choose: 'Translate specialized info into clear & useful content for a defined audience',
      why: 'جوهر التواصل التقني هو تبسيط المعلومات المعقدة وتحويلها لمحتوى عملي يفيد جمهوراً محدداً، وليس إطالة الكلام أو التباهي بمصطلحات صعبة.',
      text: 'What is the primary purpose of technical communication?',
      options: [
        'Make documents longer',
        'Translate specialized information into clear and useful content for a defined audience',
        'Use specialist-only jargon',
        'Ignore audience needs'
      ],
      answer: 1,
      explanation: 'التواصل التقني يترجم المعلومات المعقدة لمحتوى واضح ومفيد لجمهور محدد، وليس لإطالة المستند أو استخدام مصطلحات مغلقة.'
    },
    {
      id: 'L1-Z3',
      see: 'Common forms of Tech Comm',
      choose: 'Proposals, emails, reports, manuals',
      why: 'المستندات المهنية ذات الغرض الوظيفي المحدد (تقارير، إيميلات، مقترحات، أدلة) هي التواصل التقني؛ أما القصص والروايات والشعر فهدفها الترفيه.',
      text: 'Which set of documents is a common form of technical communication?',
      options: ['Poems and novels', 'Proposals, emails, reports, and documents created for specific purposes', 'Jokes and informal chats', 'Fictional diaries'],
      answer: 1,
      explanation: 'المقترحات والإيميلات والتقارير والأدلة هي أشكال التواصل التقني، بعكس القصص والروايات والشعر.'
    },
    {
      id: 'L1-Z4',
      see: '4 Basic Communication Modes',
      choose: 'Listening, Speaking, Reading, Writing',
      why: 'التواصل يتم عبر 4 قنوات بشرية أساسية: الاستماع والتحدث والقراءة والكتابة؛ أما الحفظ (Memorizing) فليس نمط تواصل.',
      text: 'Which item is NOT one of the four basic modes of communication?',
      options: ['Listening', 'Speaking', 'Memorizing', 'Writing'],
      answer: 2,
      explanation: 'الأنماط الأربعة هي: Listening, Speaking, Reading, Writing — الحفظ (Memorizing) ليس منها.'
    },
    {
      id: 'L1-Z5',
      see: 'Starting Technical Communication',
      choose: 'Focus on Purpose and Audience',
      why: "بدون معرفة 'ليه بتكتب' (Purpose) و'لمين بتكتب' (Audience) لن تعرف ما المعلومات المطلوبة ولا مستوى اللغة المناسب.",
      text: 'To start technical communication effectively, which two elements must you focus on?',
      options: ['Font and cover color', 'Purpose and audience', 'Page count and binding', 'Appendix and glossary'],
      answer: 1,
      explanation: 'نقطة البداية دائماً هي تحديد الغرض (Purpose) والجمهور المستهدف (Audience).'
    },
    {
      id: 'L1-Z6',
      see: 'NACE 2019 Top Skill',
      choose: 'Written communication — 82.0% (80% top priority)',
      why: 'إحصائية NACE 2019 تثبت أن أصحاب العمل يضعون الكتابة التقنية في المرتبة الأولى (82.0%) لأن كل مهندس يكتب يومياً تقارير وإيميلات.',
      text: 'According to NACE Job Outlook 2019, what percentage of employers seek written communication skills?',
      options: ['59.6%', '67.4%', '78.7%', '82.0%'],
      answer: 3,
      explanation: 'نسبة التواصل الكتابي في جدول NACE 2019 هي 82.0% (و80% يعتبرونها أولوية قصوى).'
    },
    {
      id: 'L1-Z7',
      see: 'Help nonnative speakers',
      choose: 'Clear/concise words and images effectively',
      why: 'الجمع بين الكلمات الواضحة الموجزة والصور/الرسومات يكسر حاجز اللغة ويساعد غير الناطقين بالإنجليزية على الفهم بسرعة.',
      text: 'How should technical writers make documents accessible to nonnative speakers?',
      options: ['Use complex idioms', 'Use clear, concise words and images effectively', 'Remove all diagrams', 'Write longer paragraphs'],
      answer: 1,
      explanation: 'الجمع بين الكلمات الواضحة والصور (ثابتة أو متحركة) يساعد غير الناطقين باللغة على الفهم بسرعة.'
    },
    {
      id: 'L1-Z8',
      see: 'MOST important measure (legal)',
      choose: 'Honesty',
      why: 'الأمانة (Honesty) هي الأهم لأن تزييف البيانات أو إخفاء العيوب قد يسبب حوادث أو أضراراً للمستخدمين ويوقع الشركة تحت طائلة القانون.',
      text: 'Which measure of excellence is MOST important because violating it has legal repercussions?',
      options: ['Clarity', 'Honesty', 'Conciseness', 'Usability'],
      answer: 1,
      explanation: 'الأمانة (Honesty) هي أهم معيار لأن الكذب أو التزوير يضر القارئ ويؤدي لعواقب قانونية.'
    },
    {
      id: 'L1-Z9',
      see: 'Shorten draft by 10–20%',
      choose: 'Conciseness',
      why: 'الإيجاز (Conciseness) يعني توصيل نفس المعنى بأقل كلمات ممكنة عبر حذف الحشو والعبارات الزائدة بنسبة 10–20%.',
      text: 'Shortening a first draft by 10–20% achieves which measure of excellence?',
      options: ['Accessibility', 'Conciseness', 'Comprehensiveness', 'Honesty'],
      answer: 1,
      explanation: 'الإيجاز (Conciseness) يتحقق بحذف العبارات الزائدة واختصار النص بنسبة 10–20%.'
    },
    {
      id: 'L1-Z10',
      see: 'Varying physical abilities',
      choose: 'Accessibility',
      why: 'إمكانية الوصول (Accessibility) تعني تصميم المستند أو الموقع بحيث يستطيع الأشخاص ذوو الإعاقات أو القدرات الجسدية المتنوعة استخدامه بسهولة.',
      text: 'Which measure ensures usability for people with varying physical abilities?',
      options: ['Accessibility', 'Accuracy', 'Clarity', 'Usability'],
      answer: 0,
      explanation: 'إمكانية الوصول (Accessibility) تضمن إمكانية استخدام المستند لذوي القدرات الجسدية المتنوعة.'
    },
    {
      id: 'L1-Z11',
      see: 'Self-contained discussion',
      choose: 'Comprehensiveness',
      why: 'الشمولية (Comprehensiveness) تعني أن التقرير مكتفٍ بذاته (Self-contained) فلا يضطر القارئ للبحث في مصادر خارجية ليفهم النقطة.',
      text: 'Which measure of excellence means a document provides a complete, self-contained discussion?',
      options: ['Correctness', 'Comprehensiveness', 'Honesty', 'Conciseness'],
      answer: 1,
      explanation: 'الشمولية (Comprehensiveness) تعني أن المستند يغطي الموضوع بالكامل ولا يحتاج القارئ للبحث في مكان آخر.'
    },
    {
      id: 'L1-Z12',
      see: 'Primary vs. Secondary Research',
      choose: 'Primary = interview/experiment/survey | Secondary = existing publications',
      why: 'البحث الأولي (Primary) يعني أنك جمعت بيانات جديدة بنفسك (مقابلة، تجربة، استبيان)، أما الثانوي (Secondary) فمعناه قراءة أبحاث منشورة سابقاً.',
      text: 'Which activity is an example of Primary Research?',
      options: ['Reading a textbook', 'Conducting an interview or experiment to collect new data directly', 'Reviewing an old report', 'Searching a reference list'],
      answer: 1,
      explanation: 'البحث الأولي (Primary) يعني جمع بيانات جديدة بنفسك كالمقابلات والتجارب، بينما قراءة الكتب والمقالات بحث ثانوي (Secondary).'
    },
    {
      id: 'L1-Z13',
      see: '4 qualities of info analysis',
      choose: 'Accuracy, relevance, recency, freedom from significant bias',
      why: 'جودة القرار المبني على التقرير تعتمد على كون المعلومات دقيقة، مرتبطة بالموضوع، حديثة، وخالية من التحيز الشخصي.',
      text: 'When analyzing information, what qualities should a communicator prioritize?',
      options: ['Page count and color', 'Accuracy, relevance, recency, and freedom from significant bias', 'Familiarity and age', 'Personal opinion'],
      answer: 1,
      explanation: 'فرز المعلومات يعتمد على الدقة والصلة والحداثة والحيادية (عدم التحيز).'
    },
    {
      id: 'L1-Z14',
      see: 'Be generous (Workplace)',
      choose: 'Share knowledge WITHOUT confidential or trade secrets',
      why: 'الكرم المهني يعني مساعدة الفريق بالمعلومات المفيدة مع حماية سرية الشركة (الأسرار التجارية والبيانات الشخصية).',
      text: "What limit applies to the workplace behavior 'Be generous'?",
      options: [
        'Share all company passwords',
        'Share helpful knowledge without revealing confidential info or trade secrets',
        "Share colleagues' personal info",
        'Give away unfinished products'
      ],
      answer: 1,
      explanation: 'الكرم في التواصل يعني مشاركة المعلومات المفيدة دون إفشاء الأسرار التجارية أو البيانات السرية.'
    },
    {
      id: 'L1-Z15',
      see: '3 Questions of Clarity',
      choose: 'What is said, what is known vs. new, what the author did',
      why: 'الوضوح عند Hering يتحقق إذا عرف القارئ: ما الفكرة التقنية؟ ما المعلوم سابقاً وما الجديد؟ وما جهد المؤلف نفسه؟',
      text: 'Which three questions are central to clarity in a technical report?',
      options: ['Software, printer, date', 'What is said, what is known versus new, and what the author did', 'Title, chapter, page', 'Font, color, table count'],
      answer: 1,
      explanation: 'الوضوح يجيب على: ماذا قيل؟ ما المعروف سابقاً مقابل الجديد؟ وماذا فعل المؤلف بنفسه؟'
    },
    {
      id: 'L1-Z16',
      see: 'Imagined Reader',
      choose: 'Basic technical knowledge, no detailed project knowledge, cannot ask',
      why: 'القارئ المتخيل ليس خبيراً في مشروعك ولا يستطيع مقاطعتك ليسألك؛ لذا يجب شرح السياق والخطوات بوضوح كامل.',
      text: 'What reader should a technical writer imagine?',
      options: [
        'One who knows every project detail',
        'One with basic technical knowledge but limited detailed project knowledge',
        'One who can interrupt anytime',
        'One with zero interest'
      ],
      answer: 1,
      explanation: 'القارئ المتخيل يملك خلفية تقنية أساسية، لكنه لا يعرف تفاصيل مشروعك ولا يستطيع سؤالك.'
    },
    {
      id: 'L1-Z17',
      see: 'Evaluated before details',
      choose: 'Title, presentation, organization, contents, ease of finding info',
      why: 'القارئ يكوّن انطباعه الأول قبل قراءة التفاصيل عبر فحص العنوان والمظهر والتنظيم والفهرس وسهولة العثور على المعلومة.',
      text: 'What may a reader evaluate before reading the technical details?',
      options: ['Artwork and colors', 'The title, presentation, organization, contents, and ease of finding information', "Speaker's voice", 'Printer model'],
      answer: 1,
      explanation: 'يبدأ التقييم بالانطباع الأول: العنوان، التنسيق، التنظيم، جدول المحتويات، وسهولة إيجاد المعلومات.'
    },
    {
      id: 'L1-Z18',
      see: "Hering's 3 Practical Phases",
      choose: 'Planning → Creation → Finishing',
      why: 'منهج كتاب Hering يسير خطوة بخطوة: التخطيط أولاً، ثم الإنشاء والكتابة، ثم المراجعة والإنهاء.',
      text: "Which sequence represents the three practical phases organizing Hering's book?",
      options: ['Reading → Coding → Printing', 'Planning → Creation → Finishing', 'Drafting → Binding → Selling', 'Title → Cover → Index'],
      answer: 1,
      explanation: 'كتاب Hering مبني على 3 مراحل: التخطيط (Planning) ثم الإنشاء (Creation) ثم الإنهاء (Finishing).'
    }
  ],

  words: [
    ['Course Aim', 'تطوير القدرة على التخطيط والتنظيم والكتابة والعرض لتقارير CS & IT باحترافية'],
    ['Technical Communication', 'ترجمة المعلومات المعقدة لمحتوى واضح وموجز وقابل للاستخدام لجمهور محدد'],
    ['4 Basic Modes', 'Listening, Speaking, Reading, Writing — الأنماط الأربعة للتواصل'],
    ['Purpose & Audience', 'الغرض من الكتابة والجمهور المستهدف: نقطة البداية لأي تواصل تقني'],
    ['NACE Job Outlook 2019', 'استطلاع يضع التواصل الكتابي في المرتبة الأولى بنسبة 82.0% (و80% أولوية قصوى)'],
    ['Honesty', 'الأمانة العلمية: أهم معيار جودة، ومخالفتها قد تسبب عواقب قانونية (Legal repercussions)'],
    ['Conciseness (10–20%)', 'الإيجاز: إمكانية اختصار المسودة الأولى بنسبة 10–20% بحذف الحشو'],
    ['Accessibility', 'إمكانية الوصول: تصميم المستند ليستخدمه ذوو القدرات الجسدية المتنوعة'],
    ['Comprehensiveness', 'الشمولية: تقديم مناقشة مكتملة ومكتفية بذاتها (Self-contained)'],
    ['Usability', 'سهولة الاستخدام: مدى نجاح المستند في تحقيق أغراضه وتلبية احتياجات القارئ'],
    ['Primary vs. Secondary Research', 'Primary: جمع بيانات جديدة (مقابلة/تجربة) | Secondary: قراءة أبحاث منشورة سابقاً'],
    ['Revise, Edit, Proofread', 'التنقيح والتحرير والتدقيق اللغوي للوصول لأقصى وضوح ودقة'],
    ['Emotional Intelligence', 'الذكاء العاطفي: فهم مشاعر النفس والآخرين لتقليل الصراعات في الفريق'],
    ['Language of Science & Tech', 'مصطلحات علمية دقيقة وتعبيرات تقنية وقواعد عرض رسمية بعيدة عن العامية'],
    ['Clarity (3 Questions)', 'ماذا قيل؟ ما المعروف مقابل الجديد؟ وماذا فعل المؤلف بنفسه؟'],
    ['Imagined Reader', 'قارئ لديه معرفة تقنية أساسية، لا يعرف تفاصيل مشروعك، ولا يستطيع سؤالك'],
    ['Reproducible', 'قابلية التكرار: أن يستطيع قارئ آخر تتبع الخطوات والتحقق من النتائج منطقياً'],
    ['Planning → Creation → Finishing', 'المراحل الثلاثة العملية التي يقوم عليها منهج كتاب Hering']
  ],

  questions: [
    {
      id: 'L1-F1',
      tag: 'Test Bank Q1',
      text: 'What is the primary purpose of technical communication?',
      options: [
        'To make documents longer by adding background information unrelated to the main purpose',
        'To translate specialized information into clear and useful content for a defined audience',
        'To collect technical information and present it without considering a specific audience',
        'To present complex information mainly through terminology understood by technical specialists',
        'To replace technical evidence with general opinions that are easier for readers to accept'
      ],
      answer: 1,
      explanation: 'الصح (B): الغرض الأساسي هو ترجمة المعلومات المتخصصة المعقدة إلى محتوى واضح ومفيد لجمهور محدد (Defined audience)، وليس إطالة المستند أو استخدام مصطلحات مغلقة.'
    },
    {
      id: 'L1-F2',
      tag: 'Test Bank Q2',
      text: 'Which set of documents is a common form of technical communication?',
      options: [
        'Personal stories, jokes, informal chats, and other messages used for social communication',
        'Private notes, unstructured lists, and messages prepared without a defined communication purpose',
        'Advertisements, slogans, entertainment scripts, and promotional materials created for audiences',
        'Proposals, emails, reports, and other documents created for specific purposes',
        'Novels, poems, fictional diaries, and other works created mainly for entertainment'
      ],
      answer: 3,
      explanation: 'الصح (D): المقترحات (Proposals) والإيميلات والتقارير والمستندات المهنية الموجهة لغرض محدد هي أشكال التواصل التقني؛ أما القصص والروايات والشعر والنكات فليست تواصلاً تقنياً.'
    },
    {
      id: 'L1-F3',
      tag: 'Test Bank Q3',
      text: 'Which activity is an example of primary research?',
      options: [
        'Conducting an interview or experiment to collect new information directly from participants',
        'Searching an existing reference list to identify studies that were previously published',
        'Reviewing an earlier report written by another research team several years ago',
        'Consulting a published textbook that summarizes findings from earlier research studies',
        'Reading an existing journal article to learn information previously reported by researchers'
      ],
      answer: 0,
      explanation: 'الصح (A): البحث الأولي (Primary) يعني جمع بيانات جديدة لأول مرة عبر المقابلات والتجارب والملاحظات والاستبيانات. باقي الاختيارات كلها قراءة لأعمال منشورة مسبقاً (Secondary).'
    },
    {
      id: 'L1-F4',
      tag: 'Test Bank Q4',
      text: 'Which activity is an example of secondary research?',
      options: [
        'Observing a process directly and recording measurements for the first time',
        'Calculating new results from measurements collected during the current research study',
        'Conducting a new experiment to measure system responses under controlled test conditions',
        'Interviewing users to collect original feedback about a newly developed application',
        'Reading existing publications to find information already reported by other researchers'
      ],
      answer: 4,
      explanation: 'الصح (E): البحث الثانوي (Secondary) هو قراءة المنشورات والأبحاث السابقة؛ أما الملاحظة المباشرة والحسابات والتجارب والمقابلات الجديدة فهي بحث أولي.'
    },
    {
      id: 'L1-F5',
      tag: 'Test Bank Q5',
      text: 'When analyzing information, what qualities should a communicator prioritize?',
      options: [
        'Visual appeal, number of pages, author confidence, and familiarity',
        'Convenience, agreement with expectations, simplicity, and age of information',
        'Accuracy, relevance, recency, and freedom from significant bias',
        'Novelty, personal preference, technical difficulty, and repeated information',
        'Length, complexity, popularity, and decorative quality of presentation'
      ],
      answer: 2,
      explanation: 'الصح (C): عند تحليل المعلومات نختار الأدق (Accuracy)، والأكثر صلة (Relevance)، والأحدث (Recency)، والخالية من التحيز (Freedom from bias).'
    },
    {
      id: 'L1-F6',
      tag: 'Test Bank Q6',
      text: 'Which practice best supports clear technical writing?',
      options: [
        'Assume that readers understand all project details and technical terminology',
        'Prefer complicated vocabulary whenever it makes the writing appear more advanced',
        'Express ideas clearly and revise, edit, and proofread the document carefully',
        'Leave unclear statements unchanged as long as the technical data remain correct',
        'Use long sentences consistently and avoid making changes to the first draft'
      ],
      answer: 2,
      explanation: 'الصح (C): التعبير الواضح مع الالتزام بعملية المراجعة والتحرير والتدقيق اللغوي (Revise, edit, proofread) هو أساس الكتابة التقنية السليمة.'
    },
    {
      id: 'L1-F7',
      tag: 'Test Bank Q7',
      text: 'What does a technical report typically describe?',
      options: [
        'A collection of unrelated facts without a clearly defined technical subject',
        'A research process, research results, development results, or a technical field',
        'A promotional message that avoids explaining methods, evidence, or technical results',
        'A fictional narrative created primarily to entertain a general audience',
        "A personal account that mainly describes the author's feelings and experiences"
      ],
      answer: 1,
      explanation: 'الصح (B): التقرير التقني يصف عملية بحث، أو نتائج بحث وتطوير (R&D)، أو الحالة الراهنة لمجال تقني (State-of-the-art).'
    },
    {
      id: 'L1-F8',
      tag: 'Test Bank Q8',
      text: 'Which item is an example of a Computer Science technical report?',
      options: [
        'A short fictional story about the experiences of a computer engineer',
        'A collection of jokes describing common experiences with everyday computer use',
        'A personal letter discussing an unrelated event involving family members',
        'A cybersecurity assessment report evaluating a computer system or network',
        'A travel diary describing places visited during a personal holiday'
      ],
      answer: 3,
      explanation: 'الصح (D): تقرير تقييم الأمن السيبراني (Cybersecurity assessment report) مثال مباشر لتقارير علوم الحاسب، بعكس القصص والنكات واليوميات.'
    },
    {
      id: 'L1-F9',
      tag: 'Test Bank Q9',
      text: 'What should the language of a technical report include?',
      options: [
        'Emotional language, personal judgments, and claims without supporting evidence',
        'Unrelated technical terminology selected mainly to make the report sound advanced',
        'Appropriate scientific terms, technical expressions, and suitable presentation rules',
        'Informal slang, unexplained abbreviations, and conversational expressions throughout',
        'Literary metaphors, fictional dialogue, and deliberately ambiguous expressions'
      ],
      answer: 2,
      explanation: 'الصح (C): لغة التقرير هي لغة العلم والتقنية: مصطلحات علمية مناسبة، تعبيرات تقنية، وقواعد عرض منضبطة — بلا عاطفة أو عامية أو استعارات أدبية.'
    },
    {
      id: 'L1-F10',
      tag: 'Test Bank Q10',
      text: 'Which three questions are central to clarity in a technical report?',
      options: [
        'What software was used, who printed it, and where the report was submitted',
        'Which title sounds best, which chapter is longest, and which page comes first',
        'What is said, what is known versus new, and what the author did',
        'How many tables appear, what colors they use, and how large they are',
        'Who designed the cover, how many pages, and which font was selected'
      ],
      answer: 2,
      explanation: 'الصح (C): أسئلة الوضوح الثلاثة عند Hering: ماذا قيل؟ ما المعروف سابقاً مقابل الجديد؟ وماذا فعل المؤلف بنفسه؟'
    },
    {
      id: 'L1-F11',
      tag: 'Test Bank Q11',
      text: 'What reader should a technical writer imagine?',
      options: [
        'A reader with no interest in the subject who will ignore the available evidence',
        'A reader with basic technical knowledge but limited detailed project knowledge',
        'A reader who understands only the report title and nothing about the subject',
        'A reader who can interrupt the writer whenever any point becomes unclear',
        'A reader who knows every project decision and requires no additional explanation'
      ],
      answer: 1,
      explanation: 'الصح (B): القارئ المتخيل يمتلك معرفة تقنية أساسية لكنه لا يعرف تفاصيل مشروعك ولا يستطيع سؤالك أثناء القراءة.'
    },
    {
      id: 'L1-F12',
      tag: 'Test Bank Q12',
      text: 'Why are technical reports used to present work and ideas?',
      options: [
        'They replace communication and collaboration among researchers and project teams',
        "They ensure that all readers accept the author's interpretation of the results",
        'They communicate results professionally and logically to different types of audiences',
        'They allow authors to avoid discussing conclusions, limitations, and results',
        'They eliminate the need to explain evidence or document the methods used'
      ],
      answer: 2,
      explanation: 'الصح (C): تُستخدم لتوصيل النتائج باحترافية ومنطقية وبشكل قابل للتكرار (Reproducible) لمختلف الجماهير.'
    },
    {
      id: 'L1-F13',
      tag: 'Test Bank Q13',
      text: 'What may a reader evaluate before reading the technical details?',
      options: [
        'The number of colors used, page decoration, and amount of artwork',
        "The author's speaking ability, voice, and ability to answer questions in person",
        'The conclusion length, software used, and document production method',
        'The title, presentation, organization, contents, and ease of finding information',
        "The final numerical result, author's background, and personal research experience"
      ],
      answer: 3,
      explanation: 'الصح (D): يبدأ التقييم بالانطباع الأول قبل التفاصيل: العنوان، العرض، التنظيم، جدول المحتويات، وسهولة إيجاد المعلومات.'
    },
    {
      id: 'L1-F51',
      tag: 'بصمجة L1',
      text: 'Which measure of excellence is the MOST important because violating it can cause legal repercussions?',
      options: ['Usability', 'Honesty', 'Conciseness', 'Accessibility'],
      answer: 1,
      explanation: 'الصح (B): الأمانة (Honesty) هي أهم معيار جودة لأن تزوير الحقائق يضر القارئ ويترتب عليه عواقب قانونية.'
    },
    {
      id: 'L1-F52',
      tag: 'بصمجة L1',
      text: 'To achieve Conciseness, technical writers can usually shorten a first draft by approximately:',
      options: ['1–2%', '10–20%', '50–60%', '80–90%'],
      answer: 1,
      explanation: 'الصح (B): قاعدة الإيجاز تنص على إمكانية اختصار المسودة الأولى بنسبة 10–20% عبر حذف العبارات الزائدة.'
    },
    {
      id: 'L1-F53',
      tag: 'بصمجة L1',
      text: 'According to NACE Job Outlook 2019, what percentage of employers seek written communication skills?',
      options: ['59.6%', '67.4%', '78.7%', '82.0%'],
      answer: 3,
      explanation: 'الصح (D): في جدول NACE 2019 جاءت مهارة التواصل الكتابي في الصدارة بنسبة 82.0%.'
    },
    {
      id: 'L1-F54',
      tag: 'بصمجة L1',
      text: 'Which textbook authored by Hering & Hering (2019) is published by Springer?',
      options: ['Technical Communication', 'How to Write Technical Reports', 'Operating System Concepts', 'Clean Architecture'],
      answer: 1,
      explanation: 'الصح (B): كتاب Hering & Hering (2019) هو How to Write Technical Reports عن دار Springer.'
    },
    {
      id: 'L1-F55',
      tag: 'بصمجة L1',
      text: 'Which sequence represents the four core abilities in the Course Aim?',
      options: ['Copy, paste, edit, and print', 'Plan, organize, write, and present', 'Read, memorize, translate, and recite', 'Code, compile, test, and deploy'],
      answer: 1,
      explanation: 'الصح (B): الهدف الأساسي للمادة: Plan, organize, write, and present.'
    },
    {
      id: 'L1-E1',
      tag: 'بصمجة L1',
      text: 'Which two elements must you focus on FIRST when starting technical communication?',
      options: ['Cover color and font size', 'Purpose and audience', 'Appendix and glossary', 'Printing cost'],
      answer: 1,
      explanation: 'الصح (B): التركيز دائماً في البداية على الغرض (Purpose) والجمهور (Audience).'
    },
    {
      id: 'L1-E2',
      tag: 'بصمجة L1',
      text: 'In the NACE Job Outlook 2019 survey, which attribute had the lowest percentage (59.6%) among the listed skills?',
      options: ['Written communication', 'Problem-solving', 'Detail oriented', 'Teamwork'],
      answer: 2,
      explanation: 'الصح (C): صفة Detail oriented جاءت في آخر القائمة بنسبة 59.6%.'
    },
    {
      id: 'L1-E3',
      tag: 'بصمجة L1',
      text: "Which measure of excellence means the document provides a self-contained discussion so readers don't need to look elsewhere?",
      options: ['Conciseness', 'Comprehensiveness', 'Accessibility', 'Usability'],
      answer: 1,
      explanation: 'الصح (B): الشمولية (Comprehensiveness) تعني تقديم مناقشة كاملة مكتفية بذاتها (Self-contained).'
    },
    {
      id: 'L1-E4',
      tag: 'بصمجة L1',
      text: 'Which measure of excellence warns that even a slight failure can annoy readers, while a major failure can be dangerous and expensive?',
      options: ['Honesty', 'Accuracy', 'Correctness', 'Appearance'],
      answer: 1,
      explanation: 'الصح (B): الدقة (Accuracy) — الخطأ البسيط يزعج القارئ والخطأ الكبير قد يكون خطيراً ومكلفاً.'
    },
    {
      id: 'L1-E5',
      tag: 'بصمجة L1',
      text: 'Which workplace behavior allows sharing helpful knowledge while strictly forbidding revealing trade secrets?',
      options: ['Be generous', 'Be emotional', 'Be vague', 'Be silent'],
      answer: 0,
      explanation: 'الصح (A): Be generous تعني مشاركة المعرفة مع حفظ الأسرار التجارية وبيانات المنتجات الجديدة والزملاء.'
    },
    {
      id: 'L1-E6',
      tag: 'بصمجة L1',
      text: 'What happens when a technical report leaves key experimental steps unexplained?',
      options: ['It answers all questions', 'It creates new questions for the reader instead of answering them', 'It improves clarity', 'It follows ISO 7144'],
      answer: 1,
      explanation: 'الصح (B): التقرير الجيد يجيب عن أسئلة القارئ ولا يخلق له أسئلة جديدة.'
    },
    {
      id: 'L1-E7',
      tag: 'بصمجة L1',
      text: 'Which three-step editing process supports clear technical writing?',
      options: ['Copy, paste, print', 'Revise, edit, and proofread', 'Draft, ignore, submit', 'Translate, shorten, bind'],
      answer: 1,
      explanation: 'الصح (B): التنقيح والتحرير والتدقيق اللغوي (Revise, edit, and proofread).'
    },
    {
      id: 'L1-E8',
      tag: 'بصمجة L1',
      text: "Which edition of Markel & Selber's 'Technical Communication' (2022) is used in this course?",
      options: ['10th ed.', '12th ed.', '14th ed.', '18th ed.'],
      answer: 2,
      explanation: "الصح (C): الطبعة الرابعة عشرة (14th ed.) من نشر Bedford/St. Martin's."
    },
    {
      id: 'L1-M1',
      tag: 'بصمجة إضافية',
      text: 'What are the two main pillars combined in the course title?',
      options: ['Software Testing and Hardware', 'Report Writing and Communication Skills', 'Database Design and Security', 'Graphic Design'],
      answer: 1,
      explanation: 'الصح (B): عنوان المادة يجمع بين كتابة التقارير ومهارات التواصل.'
    },
    {
      id: 'L1-M2',
      tag: 'بصمجة إضافية',
      text: 'Which lecture introduces the foundations of Technical Communication?',
      options: ['Lecture 1', 'Lecture 4', 'Lecture 5', 'Appendix A'],
      answer: 0,
      explanation: 'الصح (A): المحاضرة الأولى هي المقدمة التأسيسية.'
    },
    {
      id: 'L1-M3',
      tag: 'بصمجة إضافية',
      text: 'Which sequence reflects the four abilities in the Course Aim?',
      options: ['Memorize, copy, translate, print', 'Plan, organize, write, and present', 'Code, compile, debug, deploy', 'Market, sell, design'],
      answer: 1,
      explanation: 'الصح (B): التخطيط والتنظيم والكتابة والعرض.'
    },
    {
      id: 'L1-M4',
      tag: 'بصمجة إضافية',
      text: 'What qualities must reports have according to the Course Aim?',
      options: ['Long and complex', 'Clear, accurate, and professional', 'Informal and emotional', 'Handwritten'],
      answer: 1,
      explanation: 'الصح (B): واضحة ودقيقة واحترافية.'
    },
    {
      id: 'L1-M5',
      tag: 'بصمجة إضافية',
      text: 'How should technical paragraphs be written per Outcome 4?',
      options: ['Long and opinionated', 'Clear and concise', 'Informal with slang', 'Vague'],
      answer: 1,
      explanation: 'الصح (B): المخرج 4 ينص على كتابة فقرات واضحة وموجزة (Clear and concise).'
    },
    {
      id: 'L1-M6',
      tag: 'بصمجة إضافية',
      text: 'Which outcome focuses on evaluating reliable sources of information?',
      options: ['Outcome 1', 'Outcome 2', 'Outcome 5', 'Outcome 11'],
      answer: 1,
      explanation: 'الصح (B): المخرج الثاني (Identify and evaluate reliable sources).'
    },
    {
      id: 'L1-M7',
      tag: 'بصمجة إضافية',
      text: 'Which outcome covers proofreading and editing for language and technical clarity?',
      options: ['Outcome 6', 'Outcome 8', 'Outcome 10', 'Outcome 11'],
      answer: 2,
      explanation: 'الصح (C): المخرج رقم 10 يركز على التدقيق والتحرير للغة والتنظيم والوضوح التقني.'
    },
    {
      id: 'L1-M8',
      tag: 'بصمجة إضافية',
      text: 'What does Outcome 11 require students to deliver?',
      options: ['A 100-page book', 'A short presentation based on a technical report', 'A software compiler', 'A database schema'],
      answer: 1,
      explanation: 'الصح (B): عرض شفهي قصير مبني على التقرير التقني.'
    },
    {
      id: 'L1-M9',
      tag: 'بصمجة إضافية',
      text: "Who authored 'How to Write Technical Reports (2019)'?",
      options: ['Markel & Selber', 'Hering, L., & Hering, H.', 'Silberschatz', 'Stallings'],
      answer: 1,
      explanation: 'الصح (B): Hering, L., & Hering, H. (2019) عن دار Springer.'
    },
    {
      id: 'L1-M10',
      tag: 'بصمجة إضافية',
      text: 'Which edition of Markel & Selber (2022) is used?',
      options: ['10th ed.', '12th ed.', '14th ed.', '16th ed.'],
      answer: 2,
      explanation: 'الصح (C): الطبعة الرابعة عشرة (14th ed.).'
    },
    {
      id: 'L1-M11',
      tag: 'بصمجة إضافية',
      text: 'Which topic concludes the Lecture 1 Agenda?',
      options: ['Database Design', 'Introduction to Technical Report', 'Final Exam', 'Cover Page'],
      answer: 1,
      explanation: 'الصح (B): البند الرابع والأخير في أجندة المحاضرة الأولى هو مقدمة التقرير التقني.'
    },
    {
      id: 'L1-M12',
      tag: 'بصمجة إضافية',
      text: 'How many main topics are in the Lecture 1 Agenda?',
      options: ['2', '4', '8', '10'],
      answer: 1,
      explanation: 'الصح (B): 4 موضوعات رئيسية.'
    },
    {
      id: 'L1-M13',
      tag: 'بصمجة إضافية',
      text: 'Which of the following is NOT one of the four basic communication modes?',
      options: ['Listening', 'Speaking', 'Memorizing', 'Writing'],
      answer: 2,
      explanation: 'الصح (C): الأنماط الأربعة هي Listening, Speaking, Reading, Writing.'
    },
    {
      id: 'L1-M14',
      tag: 'بصمجة إضافية',
      text: 'How many basic communication modes are used in technical communication?',
      options: ['Two', 'Three', 'Four', 'Six'],
      answer: 2,
      explanation: 'الصح (C): أربعة أنماط أساسية.'
    }
  ]
};
