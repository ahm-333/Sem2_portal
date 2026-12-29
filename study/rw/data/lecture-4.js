/* Report Writing, lecture 4. The words are those of the RW_Ch1_to_4_Deep_Basmaga notes; only their markup was tidied. */
(window.RW_LESSONS ??= {})[4] = {
  name: 'المحاضرة 4',
  title: 'Lecture 4: Parts of a Technical Report (ISO 7144 & 1086)',

  map: [
    {title: '📘 الغلاف والعنوان (3.1.1)', items: ['ISO 7144 & ISO 1086', 'Front Cover (closed) vs Title Leaf (inner, supervisor)', 'Transparent plastic = identical', 'Fault: tiny title vs large report type']},
    {title: '📑 الفهرس والترقيم (3.1.2)', items: ['Exact match with text & starting page', 'Main text: Arabic (1,2,3...) at Ch.1', 'Title leaf: counted, NOT printed', 'Word Auto ToC: Heading 1/2/3 + Update Field']},
    {title: '📝 المتن والمراجع (3.1.3–4)', items: [
      'Cite text, paraphrased, figures, tables',
      'iS> = Introduce figures/tables/lists!',
      'Intro & Summary read right after Title/ToC',
      'References: after last text ch, BEFORE appendices'
    ]},
    {title: '📎 الإضافات والملاحق (3.1.5)', items: [
      'Task (supervisor) | Declaration (signed personally)',
      'Abstract: ½ page, NEVER > 1 page',
      'Cited → References | Uncited → Appendix',
      'Yellow highlighter + White adhesive label'
    ]}
  ],

  parts: [
    {
      title: '1️⃣ الصورة الكبيرة (ISO 7144) وأجزاء التقرير الأربعة',
      html: `
        <div class="b-stack">
          <div class="b-card">
            <p>التقرير التقني مش المتن وبس! مسميات ومحتوى وترتيب الأجزاء متحدد في <mark>ISO 7144</mark> (“Presentation of theses and similar documents”):</p>
          </div>
          <div class="b-grid-4">
            <div class="b-card is-blue"><strong>1. <mark>Front Matter</mark></strong><br>Cover (p.1–2), Title leaf, Errata, Task, Declaration*, Acknowledgements*, Abstract, Preface, ToC, Lists, Glossary</div>
            <div class="b-card is-indigo"><strong>2. <mark>Main Body</mark></strong><br>Text chapters (Intro → Summary), Figures, Tables, Formulas, Citations, List of References</div>
            <div class="b-card is-purple"><strong>3. <mark>Appendices</mark></strong><br>Annex figures/tables, Protocols, Standards, Formulas, Drawings, Bibliography, Glossary*, Index(es)</div>
            <div class="b-card is-slate"><strong>4. <mark>End Matter</mark></strong><br>Author's CV, Inside/outside back cover (p.3–4), Accompanying material*</div>
          </div>
          <div class="b-card">
            <p class="is-small"><strong>تنبيه:</strong> مش كل جزء إجباري في كل تقرير؛ التنظيم يعتمد على نوع التقرير ومتطلبات الجامعة/الشركة/المشرف والمعايير المطبقة.</p>
          </div>
        </div>
      `,
      traps: ['السيرة الذاتية للمؤلف (CV) تقع في End matter وليس Front matter!']
    },
    {
      title: '2️⃣ الغلاف الخارجي مقابل صفحة العنوان الداخلية (3.1.1 + ISO 1086)',
      html: `
        <div class="b-stack">
          <div class="b-grid-2">
            <div class="b-card">
              <div class="b-label">📕 <mark>Front Cover Sheet</mark> (الغلاف الخارجي)</div>
              <p>الصفحة الخارجية الظاهرة والتقرير <mark>Closed</mark>: الجامعة/الكلية، العنوان الكبير، نوع التقرير، المؤلف، ID، التاريخ.</p>
            </div>
            <div class="b-card">
              <div class="b-label">📄 <mark>Title Leaf</mark> (صفحة العنوان الداخلية)</div>
              <p>الصفحة الظاهرة بعد فتح التقرير، وتشيل <mark>معلومات أكتر</mark> مثل <mark>Supervisor(s)</mark>، اسم المادة، الفصل الدراسي، وتاريخ البداية والنهاية.</p>
            </div>
          </div>
          <div class="b-card">
            <p><strong>الاستثناء السحري:</strong> لو الغلاف الخارجي بلاستيك شفاف (<mark>Transparent sheet of plastic</mark>)، يبقوا الـ inner والـ outer <mark>Identical</mark>!</p>
            <p><strong>المعايير الدولية:</strong> تفاصيل الغلاف وصفحة العنوان في <mark>ISO 1086</mark> (“Title leaves of books”) و <mark>ISO 7144</mark>.</p>
          </div>
        </div>
      `,
      traps: ['ISO 1086 خاص بـ Title leaves of books مع ISO 7144.', 'الـ Title leaf يشيل تفاصيل أكتر من الـ Front cover (زي اسم المشرف).']
    },
    {
      title: '3️⃣ أخطاء الغلاف الشائعة وقواعد تصميمه (Fig. 3.2)',
      html: `
        <div class="b-stack">
          <div class="b-card-bad">
            <div class="b-label">❌ أشهر خطأين في تصميم الغلاف (Fig. 3.2)</div>
            <ul class="b-list">
              <li>1) نسيان اسم المؤسسة في أعلى الصفحة (<mark>Institution name missing on top</mark>).</li>
              <li>2) تصغير خط العنوان وتكبير نوع التقرير (<mark>Title too small while report type is larger</mark>) — الصح العنوان يكون <mark>الأكبر والأوضح</mark>!</li>
            </ul>
          </div>
          <div class="b-card-good">
            <div class="b-label">🎨 قواعد التصميم الاحترافي</div>
            <p><mark>Do not start with decoration!</mark> — ابدأ بتنظيم المعلومات المطلوبة في <mark>Blocks</mark>، جرّب <mark>Layout variants & line breaks</mark> ومحاذاة متنوعة، واتبع قواعد الجامعة/القسم.</p>
          </div>
        </div>
      `,
      traps: ['القاعدة: لا تبدأ بالزخرفة! ابدأ بالمعلومات المطلوبة وتجميعها في Blocks.']
    },
    {
      title: '4️⃣ جدول المحتويات (3.1.2 ToC): الوظائف، العناصر، والهرمية',
      html: `
        <div class="b-stack">
          <div class="b-grid-2">
            <div class="b-card">
              <div class="b-label">🎯 الوظائف الـ 4 & العناصر الـ 3</div>
              <p>يظهر التنظيم، يحدد المواضيع، يسهل الوصول السريع، ويعكس الهرمية. ويحتوي: (1) <mark>Section numbers</mark>، (2) <mark>Section headings</mark>، (3) <mark>Page numbers</mark>.</p>
            </div>
            <div class="b-card">
              <div class="b-label">📏 قواعد صارمة</div>
              <ul class="b-list">
                <li>• مطابقة المتن <mark>Exactly</mark>.</li>
                <li>• إظهار الهرمية بالـ <mark>Indentation</mark>.</li>
                <li>• كتابة <mark>Starting page only</mark> (✅ <code dir="ltr">35</code> | ❌ <code dir="ltr">35–36</code>) محاذى يمين.</li>
              </ul>
            </div>
          </div>
        </div>
      `,
      traps: ['كتابة مدى صفحات مثل 35–36 أو 15–18 خطأ؛ نكتب صفحة البداية فقط!']
    },
    {
      title: '5️⃣ قواعد ترقيم الصفحات (Pagination Rules & ISO 7144)',
      html: `
        <div class="b-stack">
          <div class="b-grid-2">
            <div class="b-card">
              <div class="b-label">🔢 المتن والمواد التمهيدية</div>
              <p>• <mark>Main text</mark>: يبدأ بـ <mark>Arabic numerals (1, 2, 3...)</mark> من صفحة <mark>Chapter 1</mark>.<br>• <mark>Front matter</mark>: في التقارير الصغيرة/المتوسطة يفضل هيرينج <mark>No page numbering</mark> (وتُذكر في ToC بالترتيب بدون أرقام).</p>
            </div>
            <div class="b-card">
              <div class="b-label">📘 قواعد <mark>ISO 7144</mark></div>
              <ul class="b-list">
                <li>• <mark>Title leaf</mark> محسوب في الترقيم بس <mark>لا يُطبع رقمه</mark>.</li>
                <li>• العد متسلسل شامل <mark>Blank pages</mark> والـ Front matter.</li>
                <li>• الملاحق: <mark>A-1, A-2, A-3</mark> (حرف الملحق + الرقم).</li>
              </ul>
            </div>
          </div>
        </div>
      `,
      traps: ['أشهر سؤال: ترقيم المتن يبدأ بالأرقام العربية من صفحة Chapter 1، وصفحة العنوان تُعد ولا يُطبع رقمها!']
    },
    {
      title: '6️⃣ الفهرس التلقائي في Word وحل تمرين الأخطاء (Automatic ToC)',
      html: `
        <div class="b-stack">
          <div class="b-card">
            <div class="b-label">💻 ليه <mark>Automatic ToC</mark> في Word أفضل من اليدوي؟</div>
            <p>في تقرير من 30 قسم، أي تعديل يغيّر الصفحات؛ التلقائي يمنع الأخطاء اليدوية: طبق <mark>Heading 1 / 2 / 3</mark> ← <mark>References → Table of Contents</mark> ← بعد أي تعديل: <mark>Update Field</mark>.</p>
            <p class="is-small is-strong">⚠️ تنبيه قاتل: جعل النص Bold أو كبير فقط لا يجعل Word يعترف به كعنوان!</p>
          </div>
          <div class="b-card is-emerald">
            <div class="b-label">🛠️ حل تمرين أخطاء الـ ToC في السلايد</div>
            <p>1) <code dir="ltr">2.1 Database Design (7)</code> و <code dir="ltr">2.2 System Architecture (6)</code> ← الأرقام معكوسة (6 قبل 7)!<br>2) <code dir="ltr">4 Testing (15–18)</code> ← مدى صفحات غلط؛ الصح <mark>15</mark> (صفحة البداية فقط)!</p>
          </div>
        </div>
      `,
      traps: ['راجع دائماً قائمة الفحص: المكان، الاكتمال، تطابق الأرقام والعناوين، التناسق، وUpdate Field بعد آخر تعديل!']
    },
    {
      title: '7️⃣ المتن الرئيسي، التوثيق، وعلامة الهوامش iS> (3.1.3)',
      html: `
        <div class="b-stack">
          <div class="b-card">
            <div class="b-label">📝 المتن (<mark>The Text</mark>) وقاعدة <mark>Mark What Isn't Yours</mark></div>
            <p>من <mark>Introduction</mark> لـ <mark>Summary</mark>. ولازم توثق (<mark>Citation</mark>) كل: <mark>Quotations, Paraphrased ideas, Figures/Diagrams/Photos/Charts, Tables</mark> (حتى لو رسمة من موقع ويب!).</p>
          </div>
          <div class="b-card">
            <div class="b-label">⚠️ علامة <mark>iS></mark> (Missing Introductory Sentence)</div>
            <p><mark>Do NOT let figures, tables, or bullet lists speak for themselves!</mark> لازم جملة تمهيدية قبله (تربط وتشرح ليه وبيبين إيه) + <mark>تفسير للنتائج وأثرها (Implication)</mark> بعده!</p>
          </div>
          <div class="b-card">
            <p><strong>أهم فصلين:</strong> <mark>Introduction & Summary</mark> لأن القارئ بيفحصهم مباشرة بعد العنوان والـ ToC! (وتكليف الشعبة: subsection من 150–200 كلمة).</p>
          </div>
        </div>
        <div class="b-card is-small">💡 <strong>القاعدة الذهبية للعرض:</strong> <mark>Heading → جملة تمهيدية → الشكل/الجدول/القائمة → تفسير النتائج والأثر</mark>. لو نسيت الجملة التمهيدية، الدكتور هيكتبلك في الهامش <mark>iS></mark>!</div>
      `,
      traps: [
        'نفس قاعدة التمهيد تنطبق على القوائم النقطية (Bullet lists) أيضاً!',
        "في تمرين Testing: قول 'Testing is important' مش كفاية؛ لازم تفسر إن Registration فشل ومحتاج تصحيح قبل الإطلاق!"
      ]
    },
    {
      title: '8️⃣ قائمة المراجع ومكانها الدقيق (3.1.4 List of References)',
      html: `
        <div class="b-stack">
          <div class="b-grid-2">
            <div class="b-card-good">
              <div class="b-label">✅ الموضع والوضع الصحيح</div>
              <p><mark>Directly after the last text chapter and BEFORE appendices</mark>، وتأخذ <mark>Own chapter number</mark> (مثال: <code dir="ltr">6 Summary</code> ← <mark>7 List of References</mark> ← <code dir="ltr">A Appendix</code>).</p>
            </div>
            <div class="b-card">
              <div class="b-label">📚 <mark>Overall</mark> vs. <mark>Chapter Lists</mark></div>
              <p>التقارير العادية تستخدم <mark>Overall list</mark> واحدة؛ أما <mark>Chapter (capitular) lists</mark> ففي الكتب والأدلة الضخمة فقط.</p>
            </div>
          </div>
          <div class="b-card-bad">
            <p>❌ <strong>ممنوع:</strong> إخفاء المراجع داخل الـ Appendix أو وضع الملاحق قبلها أو استخدام قوائم فصلية في تقرير قصير بلا سبب!</p>
          </div>
        </div>
      `,
      traps: ['قائمة المراجع فصل مستقل برقم خاص بين آخر فصل نصي والملاحق.']
    },
    {
      title: '9️⃣ الأجزاء الإضافية: التكليف، الإقرار، الشكر، والملخص (3.1.5)',
      html: `
        <div class="b-stack">
          <div class="b-grid-2">
            <div class="b-card">
              <div class="b-label">📋 <mark>Task Specification</mark></div>
              <p>بيكتبه <mark>Institute or supervisor</mark> (مش الطالب!) وأول ورقة بعد الغلاف الداخلي.</p>
            </div>
            <div class="b-card">
              <div class="b-label">✍️ <mark>Academic Declaration</mark></div>
              <p>يؤكد العمل المستقل وذكر المصادر والأدوات بصدق؛ <mark>Signed personally (NOT a copy)</mark>؛ الجامعة تحدد نصه وموضعه.</p>
            </div>
            <div class="b-card">
              <div class="b-label">🙏 <mark>Acknowledgements & Preface</mark></div>
              <p>مكانهم <mark>Directly before ToC</mark> (ولا تنسَ مشرفي الجامعة لو المشروع في شركة!).</p>
            </div>
            <div class="b-card">
              <div class="b-label">📄 <mark>Abstract</mark></div>
              <p>يفضل <mark>½ page</mark> وميزيدش عن <mark>1 page</mark>، عنوانه <code dir="ltr">Abstract</code> أو <code dir="ltr">Short summary</code>، ومكانه <mark>Directly in front of Introduction</mark>.</p>
            </div>
          </div>
          <div class="b-card">
            <div class="b-label">🔢 ترتيب Front Matter at a Glance (1–6)</div>
            <p class="is-ltr is-small is-strong"><mark>1. Title leaves</mark> → <mark>2. Task</mark> → <mark>3. Declaration</mark> → <mark>4. Acknowledgements</mark> → <mark>5. Preface</mark> → <mark>6. Abstract</mark> → ToC → Text → References → Appendices</p>
          </div>
        </div>
      `,
      traps: ['الـ Task Specification ليس فصلاً يكتبه الطالب، والتوقيع على الإقرار يجب أن يكون شخصياً أصلياً!']
    },
    {
      title: '🔟 الملاحق، تنسيق القوائم، وحماية الأصول (Appendices & Volume 2)',
      html: `
        <div class="b-stack">
          <div class="b-grid-2">
            <div class="b-card">
              <div class="b-label">📎 الأشكال/الجداول والملاحق</div>
              <p>لا تُنقل للملحق إلا لو حجمها <mark>Disrupts readability</mark> (استثناء: <mark>Design drawings</mark> بتروح الملحق). المفضل تقسيم الملاحق لفصول (<mark>A, B, C...</mark> — Recommended).</p>
            </div>
            <div class="b-card">
              <div class="b-label">🔤 تنسيق القوائم والاختصارات</div>
              <p>الأشكال/الجداول بنقاط موصلة وأرقام يمين. الاختصارات: <mark>Alphabetical order</mark> + <code dir="ltr">=</code> + <mark>Bold initial letters</mark> (<code dir="ltr">ERP = Enterprise Resource Planning</code>).</p>
            </div>
          </div>
          <div class="b-card is-amber">
            <div class="b-label">🛡️ حماية المرفقات الأصلية والأحجام الكبيرة (حفظ صم!)</div>
            <ul class="b-list">
              <li>1) <mark>Cited</mark> (استشهدت بيه) → <mark>List of References</mark> | <mark>Uncited</mark> → <mark>Appendix</mark>.</li>
              <li>2) علّم على الأصول بـ <mark>Yellow highlighter only</mark> (باقي الألوان تترك <mark>Shadows on copies</mark>!).</li>
              <li>3) رقّم الأصول على <mark>White adhesive label</mark> (مش sticky note!).</li>
              <li>4) الأكبر من <mark>A4</mark> أو الضخم يروح مجلد/صندوق/لفة أو <mark>Volume 2</mark> مع فهرس مشترك (<code dir="ltr">Contents – Volume 1 & Volume 2</code>).</li>
            </ul>
          </div>
        </div>
      `,
      traps: ['Sticky note ممنوعة لترقيم الأصول؛ استخدم White adhesive label ومحدد أصفر فقط!']
    }
  ],

  trueFalse: [
    {text: 'When a report is bound with a transparent plastic outer cover, the inner and outer titles are identical.', isTrue: true, why: 'صح — مع الغلاف البلاستيكي الشفاف يتطابق العنوان الداخلي والخارجي.'},
    {text: 'In Word, making a heading bold and large is enough for the automatic Table of Contents to include it.', isTrue: false, why: 'غلط — يجب تطبيق أنماط العناوين الرسمية (Heading 1, 2, 3) ليتمكن Word من التعرف عليها.'},
    {text: 'The overall list of references should be placed inside Appendix A.', isTrue: false, why: 'غلط — توضع بعد آخر فصل نصي وقبل الملاحق برقم فصل مستقل.'},
    {text: 'An abstract should preferably be about half a page and never longer than one page.', isTrue: true, why: 'صح — يفضل نصف صفحة ولا يتجاوز صفحة واحدة أبداً.'},
    {text: 'To protect original enclosed documents, you can use any color highlighter and sticky notes for numbering.', isTrue: false, why: 'غلط — يستخدم المحدد الأصفر فقط (لأن الألوان الأخرى تترك ظلالاً) وملصق أبيض ثابت (White adhesive label).'},
    {text: "In ISO 7144, the author's Curriculum Vitae (CV) belongs to the End Matter.", isTrue: true, why: 'صح — السيرة الذاتية والغلاف الخلفي يقعان في End matter.'},
    {text: 'The Task Specification is written by the student as Chapter 1.', isTrue: false, why: 'غلط — يكتبه المعهد أو المشرف وليس الطالب.'},
    {text: "Listing a page range like '35–36' in the Table of Contents is recommended.", isTrue: false, why: 'غلط — يجب ذكر صفحة البداية فقط (مثل 35) لتسهيل الوصول للقسم.'}
  ],

  facts: [
    {item: 'Front Cover vs. Title Leaf', detail: 'خارجي (مغلق) vs داخلي (تفاصيل أكثر كالمشرف)', note: 'يتطابقان مع الغلاف البلاستيكي الشفاف'},
    {item: 'أخطاء الغلاف (Fig. 3.2)', detail: 'Missing institution on top | Tiny title vs large type', note: 'العنوان يجب أن يكون الأكبر والأوضح'},
    {item: 'ترقيم المتن الرئيسي', detail: 'Arabic numerals (1, 2, 3...) من Chapter 1', note: 'الـ Title Leaf يُعد ولا يُطبع رقمه (ISO 7144)'},
    {item: 'علامة iS>', detail: 'نقص الجملة التمهيدية قبل جدول/شكل/قائمة', note: 'يتبعها الجدول ثم تفسير النتائج والأثر'},
    {item: 'مكان قائمة المراجع', detail: 'بعد آخر فصل نصي وقبل الملاحق (رقم فصل مستقل)', note: 'لا توضع أبداً داخل الملحق'},
    {item: 'طول وموضع Abstract', detail: '½ صفحة ولا يتجاوز 1 صفحة؛ قبل المقدمة', note: 'Acknowledgements & Preface قبل ToC'},
    {item: 'Cited vs. Uncited', detail: 'Cited → List of References | Uncited → Appendix', note: 'للمنشورات والمعايير والكتالوجات'},
    {item: 'حماية الأصول المرفقة', detail: 'Yellow highlighter + White adhesive label', note: 'الألوان الأخرى تترك ظلالاً؛ لا تستخدم Sticky Note'}
  ],

  cards: [
    {front: 'ISO 7144', back: 'Defines names, contents, and order of Technical Report parts (plus pagination rules).'},
    {front: 'ISO 1086', back: 'Covers information placed on title leaves of books (alongside ISO 7144).'},
    {front: 'Front Cover vs. Title Leaf', back: 'Front cover = outside when closed | Title leaf = inner page with more info (e.g., supervisor).'},
    {front: 'Transparent Plastic Cover Exception', back: 'Inner and outer title become identical.'},
    {front: '2 Most Frequent Cover Faults', back: '1. Missing institution name on top.  2. Title too small while report type is larger.'},
    {front: 'Cover Design Principle', back: 'Do not start with decoration! Start with required info grouped into blocks.'},
    {front: 'ToC Page Numbers Rule', back: 'Show ONLY the starting page (e.g., 35, NOT 35–36), right-aligned, matching text exactly.'},
    {front: 'Main Text Page Numbering', back: 'Arabic numerals (1, 2, 3...) beginning with the page displaying Chapter 1.'},
    {front: 'Title Leaf Pagination (ISO 7144)', back: 'Counted in pagination (including blank pages) but does NOT display a page number.'},
    {front: 'Appendix Pagination (ISO 7144)', back: 'Appendix letter + Arabic number (e.g., A-1, A-2, A-3) or consecutive Arabic numbers.'},
    {front: 'Word Automatic ToC Rule', back: 'Apply Heading 1/2/3 styles (bold/large text alone is NOT enough) and click Update Field.'},
    {front: "Margin Mark 'iS>'", back: 'Missing introductory sentence before a figure, table, or bullet list.'},
    {front: 'After a Table or Figure', back: 'Always explain/interpret what the results mean and their implication.'},
    {front: 'Introduction & Summary Importance', back: 'Readers examine them right after the title and ToC before reading the whole report.'},
    {front: 'List of References Position', back: 'Directly after the final text chapter and BEFORE appendices, with its own chapter number.'},
    {front: 'Overall vs. Chapter Lists', back: 'Overall list = normal reports | Chapter (capitular) lists = larger manuals/textbooks only.'},
    {front: 'Who Writes Task Specification?', back: 'The institute or supervisor (NOT the student); first sheet after inside front cover.'},
    {front: 'Academic Declaration Rules', back: 'Confirms independent work & truthful sources/tools; personally signed (NOT a copy); university sets wording/position.'},
    {front: 'Abstract Length & Position', back: 'Preferably ½ page, NEVER > 1 page; placed directly before Introduction.'},
    {front: 'Cited vs. Uncited Brochures/Standards', back: 'Cited → List of References | Uncited → Appendix.'},
    {front: 'Protecting Original Enclosed Docs', back: 'Yellow highlighter only (no shadows on copies) + white adhesive label (NOT sticky note).'},
    {front: 'Oversized Material (> A4) & Volume 2', back: "Put in separate folder/box/roll/Volume 2, still listed in shared ToC ('Contents – Volume 1 & 2')."}
  ],

  rules: [
    {
      id: 'L4-Z1',
      see: 'Front Cover Sheet',
      choose: 'Outside page visible when the report is closed',
      why: 'الغلاف الخارجي (Front Cover) هو أول ما يراه القارئ والتقرير مغلق، ويعطي الهوية الأساسية للتقرير.',
      text: 'What is the purpose of the front cover sheet?',
      options: ['Appendix page', 'First chapter', 'The outside page visible when the report is closed', 'Inner title page'],
      answer: 2,
      explanation: 'الغلاف الخارجي هو الصفحة الظاهرة عند إغلاق التقرير، أما صفحة العنوان الداخلية (Title Leaf) فتظهر بعد فتحه.'
    },
    {
      id: 'L4-Z2',
      see: 'Title Leaf contents',
      choose: 'Institution, title, author, student ID, supervisor, date',
      why: 'صفحة العنوان الداخلية (Title Leaf) تظهر بعد فتح التقرير وتتسع لبيانات تفصيلية أكثر كاسم المشرف والرقم الجامعي.',
      text: 'Which item is commonly included on a title leaf?',
      options: ['Figures and tables', 'The institution, report title, author, student ID, supervisor, and date', 'All appendices', 'Chapter page numbers'],
      answer: 1,
      explanation: 'صفحة العنوان الداخلية تحتوي تفاصيل أكثر مثل اسم المشرف (Supervisor) والرقم الجامعي والمؤسسة والتاريخ.'
    },
    {
      id: 'L4-Z3',
      see: 'Transparent plastic cover',
      choose: 'Inner and outer title become identical',
      why: 'إذا كان الغلاف الخارجي بلاستيكاً شفافاً فالقارئ يرى صفحة العنوان الداخلية مباشرة، لذا يتطابقان.',
      text: 'When a report is bound with a transparent plastic outer cover, what happens to the inner and outer titles?',
      options: ['Both are deleted', 'The inner and outer title become identical', 'Title leaf moves to appendix', 'Numbering starts at -1'],
      answer: 1,
      explanation: 'عند استخدام غلاف خارجي بلاستيكي شفاف، يظهر العنوان الداخلي من خلاله فيصبح العنوان الداخلي والخارجي متطابقين.'
    },
    {
      id: 'L4-Z4',
      see: 'Common front cover fault',
      choose: 'Report title too small while less important info (report type) is larger',
      why: "أبرز خطأ بصري على الغلاف هو تصغير العنوان الرئيسي للبحث وتكبير كلمات ثانوية مثل 'Technical Report'.",
      text: 'What is a common problem with a poorly designed front cover?',
      options: ['Clear grouping', 'Readable typography', 'The report title is too small while less important information is more prominent', 'Accurate title'],
      answer: 2,
      explanation: 'من أشهر أخطاء الغلاف (Fig. 3.2): تصغير عنوان التقرير وتكبير نوع التقرير أو نسيان اسم المؤسسة في الأعلى.'
    },
    {
      id: 'L4-Z5',
      see: 'Functions of ToC',
      choose: 'Show organization, identify topics, help locate sections quickly',
      why: 'جدول المحتويات يعرض خريطة التقرير الكاملة وموضوعاته وأرقام بدايات الأقسام لتسريع الوصول إليها.',
      text: 'What are the main functions of a Table of Contents?',
      options: ['Display cover design', 'Describe methods', "Show the report's organization, identify topics, and help locate sections quickly", 'Replace citations'],
      answer: 2,
      explanation: 'جدول المحتويات يوضح التنظيم والهرمية ويحدد الموضوعات ويسهل الوصول السريع للأقسام.'
    },
    {
      id: 'L4-Z6',
      see: 'ToC & Report consistency',
      choose: 'Section numbers and headings must match the actual report exactly',
      why: 'أي اختلاف بين عنوان أو رقم في الفهرس وما في المتن يشتت القارئ ويفقد التقرير احترافيته.',
      text: 'What must be consistent between the Table of Contents and the report itself?',
      options: ['Identical page numbers for all chapters', 'Omit subsections', 'Section numbers and headings should match the actual report exactly', 'Rewrite headings'],
      answer: 2,
      explanation: 'يجب تطابق أرقام الأقسام وعناوينها حرفياً مع المتن الفعلي، مع كتابة صفحة البداية فقط.'
    },
    {
      id: 'L4-Z7',
      see: 'Automatic ToC in Word',
      choose: 'Uses heading styles (1/2/3) and updates entries/page numbers after editing',
      why: 'الفهرس التلقائي في Word يعتمد على أنماط Heading 1/2/3 ويحدّث الأرقام بضغطة واحدة (Update Field) دون أخطاء بشرية.',
      text: 'Why are automatic Tables of Contents recommended in Microsoft Word?',
      options: ['They write conclusions', 'They guarantee citations', 'They use heading styles and can update entries and page numbers after editing', 'They lock headings'],
      answer: 2,
      explanation: 'الفهرس التلقائي يقرأ أنماط Heading 1/2/3 ويحدّث العناوين والصفحات عبر Update Field بدون أخطاء يدوية.'
    },
    {
      id: 'L4-Z8',
      see: 'Main text page numbering',
      choose: 'Arabic numerals (1, 2, 3...) beginning with Chapter 1',
      why: 'المواد التمهيدية لا تُحسب ضمن ترقيم المتن؛ يبدأ الترقيم العربي (1, 2, 3...) من أول صفحة في الفصل الأول.',
      text: "How is the main text's page numbering generally presented?",
      options: ['Letters from title leaf', 'No page numbers', 'Arabic numerals, beginning with the page displaying Chapter 1', 'Roman numerals'],
      answer: 2,
      explanation: 'ترقيم المتن الرئيسي يبدأ بالأرقام العربية (1, 2, 3...) من أول صفحة تعرض الفصل الأول.'
    },
    {
      id: 'L4-Z9',
      see: 'Title leaf pagination (ISO 7144)',
      choose: 'Counted in pagination but does NOT display a page number',
      why: 'وفق ISO 7144، صفحة العنوان تُحسب ضمن عدّ الصفحات لكن لا يُطبع عليها رقم حفاظاً على مظهرها.',
      text: 'According to ISO 7144, how is the title leaf treated in pagination?',
      options: ['Excluded from counting', 'Counted in pagination but does NOT display a page number', 'Numbered as Page 0', 'Numbered as A-1'],
      answer: 1,
      explanation: 'وفق ISO 7144 تُعد صفحة العنوان ضمن الترقيم (وكذلك الصفحات الفارغة) لكنها لا تعرض رقماً مطبوعاً.'
    },
    {
      id: 'L4-Z10',
      see: 'Presenting a figure/table/list (iS>)',
      choose: 'Introduce it in the text and explain what it shows & why it matters',
      why: 'القارئ لا يجب أن يخمن سبب وجود جدول أو رسمة؛ لا بد من جملة تمهيدية قبله (iS>) وتفسير للنتائج بعده.',
      text: 'What is the main rule for presenting a figure or table in the report text?',
      options: ['Avoid referring to it', 'Assume caption explains all', 'Introduce it in the text and explain what it shows and why it matters', 'Place directly under heading'],
      answer: 2,
      explanation: 'لا تترك الأشكال أو الجداول أو القوائم تتحدث عن نفسها (علامة iS>)؛ مهد لها قبلها وفسّر نتائجها بعدها.'
    },
    {
      id: 'L4-Z11',
      see: 'What must be cited',
      choose: 'Borrowed text, paraphrased ideas, figures, diagrams, charts, and tables',
      why: 'الأمانة العلمية (Honesty) تلزمك بتوثيق كل ما ليس من تأليفك: نصوص، أفكار معاد صياغتها، صور، مخططات، وجداول.',
      text: 'Which material must be clearly cited when it comes from another source?',
      options: ['Numerical data only', 'Printed books only', 'Borrowed text, paraphrased ideas, figures, diagrams, charts, and tables', 'Direct quotes only'],
      answer: 2,
      explanation: 'كل نص مقتبس أو فكرة معاد صياغتها أو رسمة أو جدول من موقع أو كتاب يجب توثيقه.'
    },
    {
      id: 'L4-Z12',
      see: 'Where List of References sits',
      choose: 'After the final text chapter and BEFORE the appendices (own chapter #)',
      why: 'قائمة المراجع تغطي كامل المتن وتأخذ رقم فصل مستقل بعد الخاتمة وقبل الملاحق لسهولة الرجوع إليها.',
      text: 'Where should the overall list of references normally appear?',
      options: ['End of Appendix A', 'On front cover', 'After the final text chapter and before the appendices', 'Inside Chapter 1'],
      answer: 2,
      explanation: 'قائمة المراجع تأتي مباشرة بعد آخر فصل نصي وقبل الملاحق برقم فصل مستقل.'
    },
    {
      id: 'L4-Z13',
      see: 'Task Specification author',
      choose: 'Written by the institute or supervisor (NOT the student)',
      why: 'توصيف المهمة (Task Specification) وثيقة رسمية تحدد المطلوب من الطالب، لذا يكتبها المعهد أو المشرف.',
      text: 'Who writes the Task Specification included in a bound thesis?',
      options: ['The student', 'The institute or supervisor', 'The printer', 'An external reviewer'],
      answer: 1,
      explanation: 'توصيف المهمة يكتبه المعهد أو المشرف وليس الطالب، ويوضع عادة كأول ورقة بعد الغلاف الداخلي.'
    },
    {
      id: 'L4-Z14',
      see: 'Academic Declaration purpose & signature',
      choose: 'Confirms independent authorship & truthful sources; signed personally (NOT a copy)',
      why: 'الإقرار الأكاديمي تعهد قانوني/أخلاقي باستقلالية العمل وصدق المصادر، لذا يجب توقيعه شخصياً بخط اليد لا بصورة ممسوحة.',
      text: 'What is the purpose of an academic declaration in a thesis when required?',
      options: ['Lists equipment only', 'Confirms independent authorship and appropriate acknowledgment of sources', 'Describes assigned task', 'Replaces citations'],
      answer: 1,
      explanation: 'يؤكد عمل الطالب المستقل وتوثيق جميع المصادر والأدوات بصدق، ويجب توقيعه شخصياً.'
    },
    {
      id: 'L4-Z15',
      see: 'Abstract recommended length',
      choose: 'Concise, preferably ½ page and NEVER longer than 1 page',
      why: 'الـ Abstract وظيفته إعطاء خلاصة سريعة للنتيجة قبل المقدمة، لذا يفضل نصف صفحة ولا يتجاوز صفحة واحدة أبداً.',
      text: 'What is a recommended approach to the abstract?',
      options: ['Acknowledge supervisors', 'Omit heading', 'Keep it concise, preferably about half a page and never longer than one page', 'Place after appendices'],
      answer: 2,
      explanation: 'يفضل أن يكون نصف صفحة ولا يتجاوز صفحة واحدة أبداً، ويوضع قبل المقدمة مباشرة.'
    },
    {
      id: 'L4-Z16',
      see: 'Moving figures/tables to appendix',
      choose: 'Only when size or detail would seriously disrupt main text readability',
      why: 'إبعاد الجداول والأشكال للملحق يجبر القارئ على التقليب المستمر؛ لا يُنقل للملحق إلا الضخم الذي يعيق القراءة (أو رسومات التصميم).',
      text: 'When may moving figures and tables to an appendix be justified?',
      options: [
        'To make readers flip pages',
        'When their size or detail would seriously disrupt the readability of the main text',
        'When there is no discussion',
        'When results contradict'
      ],
      answer: 1,
      explanation: 'الأصل إبقاء الأشكال والجداول بجانب النص الذي يشرحها، ولا تُنقل للملحق إلا إذا أعاقت القراءة (باستثناء Design drawings).'
    },
    {
      id: 'L4-Z17',
      see: 'Cited vs. Uncited standards',
      choose: 'Cited → Reference list | Uncited → Appendix',
      why: 'كل مصدر استشهدت به في النص يجب أن يظهر في قائمة المراجع لتسهيل التحقق، أما الإضافات غير المستشهد بها فتُلحق في Appendix.',
      text: 'How should a writer handle cited brochures, catalogues, and standards?',
      options: ['Exclude standards', 'Put on cover', 'Include cited material in the reference list; uncited extra material may be appended', 'Put cited only in appendix'],
      answer: 2,
      explanation: 'المواد المستشهد بها تدخل قائمة المراجع، وغير المستشهد بها تُلحق في الـ Appendix.'
    },
    {
      id: 'L4-Z18',
      see: 'Protecting original enclosed docs',
      choose: 'Yellow highlighter ONLY + white adhesive label (NOT sticky note)',
      why: 'الألوان الداكنة كالأزرق والأحمر تترك ظلالاً سوداء عند التصوير الضوئي، والـ Sticky notes تسقط؛ لذا يُستخدم الأصفر والملصق الأبيض الثابت.',
      text: 'How should original enclosed documents be marked and numbered?',
      options: [
        'Any color highlighter and sticky notes',
        'Yellow highlighter only and a white adhesive label (1, 2, 3...)',
        'Permanent pen across the text',
        'Stapling to the cover'
      ],
      answer: 1,
      explanation: 'المحدد الأصفر فقط لأنه لا يترك ظلالاً في التصوير، والترقيم بملصق أبيض ثابت لا Sticky note.'
    }
  ],

  words: [
    ['ISO 7144', 'المعيار الدولي الذي يحدد مسميات ومحتوى وترتيب أجزاء التقرير وقواعد الترقيم'],
    ['ISO 1086', 'المعيار الدولي الخاص بالمعلومات الموضوعة على صفحات العناوين'],
    ['Front Cover vs. Title Leaf', 'الغلاف الخارجي (التقرير مغلق) مقابل صفحة العنوان الداخلية (أكثر تفصيلاً كالمشرف)'],
    ['Transparent Plastic Cover', 'عند استخدامه يتطابق العنوان الداخلي والخارجي تماماً'],
    ['Indentation & Starting Page', 'المسافات البادئة توضح الهرمية، ورقم الصفحة في الفهرس هو صفحة البداية فقط'],
    ['Arabic Numerals (1, 2, 3...)', 'ترقيم المتن الرئيسي بدءاً من الصفحة التي تعرض الفصل الأول'],
    ['Heading 1/2/3 & Update Field', 'أنماط العناوين الرسمية في Word لتوليد وتحديث الفهرس تلقائياً'],
    ['iS> (Introductory Sentence)', 'علامة هيرينج لنقص الجملة التمهيدية قبل جدول أو شكل أو قائمة نقطية'],
    ["Mark What Isn't Yours", 'وجوب توثيق كل نص مقتبس أو معاد صياغته أو رسمة أو جدول من مصدر آخر'],
    ['List of References', 'فصل مستقل برقم خاص بعد آخر فصل نصي وقبل الملاحق'],
    ['Capitular (Chapter) Lists', 'قوائم مراجع منفصلة لكل فصل وتُستخدم في الكتب والأدلة الضخمة فقط'],
    ['Task Specification', 'توصيف المهمة المكتوب من المعهد أو المشرف (أول ورقة بعد الغلاف الداخلي)'],
    ['Declaration in Lieu of an Oath', 'الإقرار الأكاديمي بتوقيع شخصي أصلي ونص وموضع تحدده الجامعة'],
    ['Abstract (½–1 page)', 'ملخص لا يتجاوز صفحة واحدة قبل المقدمة مباشرة بعنوان Abstract أو Short summary'],
    ['Abbreviations List Format', "ترتيب أبجدي + علامة '=' + تثقيل الحروف الأولى (Bold initial letters)"],
    ['Yellow Highlighter Only', 'المحدد الوحيد المسموح به على الأصول لأن باقي الألوان تترك ظلالاً عند التصوير'],
    ['White Adhesive Label', 'ملصق الترقيم الثابت للأصول المرفقة بدلاً من Sticky Note'],
    ['Volume 2', 'مجلد ثانٍ للملاحق الضخمة يشترك مع الأول في فهرس موحد (Contents – Volume 1 & 2)']
  ],

  questions: [
    {
      id: 'L4-F34',
      tag: 'Test Bank Q34',
      text: 'What is the purpose of the front cover sheet?',
      options: [
        'It is the appendix page containing additional technical test data',
        "It is the first chapter explaining the report's methods and results",
        'It is the outside page visible when the report is closed',
        'It is the page containing the complete list of references',
        'It is the detailed inner title page visible after the report is opened'
      ],
      answer: 2,
      explanation: 'الصح (C): الغلاف الخارجي هو الصفحة الظاهرة عند إغلاق التقرير، بينما E هي صفحة العنوان الداخلية (Title Leaf).'
    },
    {
      id: 'L4-F35',
      tag: 'Test Bank Q35',
      text: 'Which item is commonly included on a title leaf?',
      options: [
        'The figures, tables, formulas, and diagrams used throughout the report',
        'The institution, report title, author, student ID, supervisor, and date',
        'The references and descriptions of all appendices included in the report',
        'The conclusions, recommendations, limitations, and final study results',
        'The page numbers for all chapters, sections, and report subsections'
      ],
      answer: 1,
      explanation: 'الصح (B): صفحة العنوان الداخلية تضم المؤسسة، عنوان التقرير، المؤلف، الرقم الجامعي، المشرف (Supervisor)، والتاريخ.'
    },
    {
      id: 'L4-F36',
      tag: 'Test Bank Q36',
      text: 'What is a common problem with a poorly designed front cover?',
      options: [
        'Related information is grouped clearly according to institutional requirements',
        'The layout uses readable typography and maintains a consistent arrangement',
        'The main title is visually prominent but does not accurately reflect the content',
        "The institution's name and report title are difficult to locate immediately",
        'The report title is too small while less important information is more prominent'
      ],
      answer: 4,
      explanation: 'الصح (E): من أبرز الأخطاء في Fig. 3.2 تصغير حجم خط عنوان التقرير وإبراز معلومات أقل أهمية مثل نوع التقرير بخط أكبر.'
    },
    {
      id: 'L4-F37',
      tag: 'Test Bank Q37',
      text: 'What are the main functions of a Table of Contents?',
      options: [
        'Display the cover design, identify the author, and summarize the project',
        "Describe methods, report measurements, and present the study's main data",
        'List sources, provide abstracts, and replace citations within the report text',
        "Show the report's organization, identify topics, and help locate sections quickly",
        "Explain the results, interpret tables, and replace the report's conclusion"
      ],
      answer: 3,
      explanation: 'الصح (D): جدول المحتويات يظهر تنظيم التقرير ويحدد الموضوعات ويساعد القارئ على الوصول السريع للأقسام.'
    },
    {
      id: 'L4-F38',
      tag: 'Test Bank Q38',
      text: 'What must be consistent between the Table of Contents and the report itself?',
      options: [
        'Page numbers should remain identical for every chapter regardless of location',
        'The ToC should omit subsections to prevent readers from seeing the hierarchy',
        'Section numbers and headings should match the actual report exactly',
        'The order of headings should differ so that the ToC becomes more concise',
        'Section headings should be rewritten in the ToC to sound more attractive'
      ],
      answer: 2,
      explanation: 'الصح (C): يجب أن تطابق أرقام الأقسام وعناوينها في الفهرس ما ورد في المتن تماماً.'
    },
    {
      id: 'L4-F39',
      tag: 'Test Bank Q39',
      text: 'Why are automatic Tables of Contents recommended in Microsoft Word?',
      options: [
        'They automatically create technical arguments and conclusions for the report',
        'They guarantee that every source is cited correctly within the main text',
        'They use heading styles and can update entries and page numbers after editing',
        'They prevent writers from changing headings once the report has been started',
        'They remove the need to check section titles and document organization'
      ],
      answer: 2,
      explanation: 'الصح (C): يعتمد الفهرس التلقائي على أنماط العناوين (Heading 1/2/3) ويحدث العناوين وأرقام الصفحات تلقائياً عند التعديل.'
    },
    {
      id: 'L4-F40',
      tag: 'Test Bank Q40',
      text: "How is the main text's page numbering generally presented?",
      options: [
        'The main text uses letters, beginning with the title leaf',
        'The main text has no page numbers, including all chapter pages',
        'The main text uses a new numbering system for every paragraph',
        'The main text uses Arabic numerals, beginning with the page displaying Chapter 1',
        'The main text uses Roman numerals, beginning with the front cover sheet'
      ],
      answer: 3,
      explanation: 'الصح (D): يستخدم المتن الأرقام العربية (1, 2, 3...) بدءاً من أول صفحة تعرض الفصل الأول.'
    },
    {
      id: 'L4-F41',
      tag: 'Test Bank Q41',
      text: 'What is the main rule for presenting a figure or table in the report text?',
      options: [
        'Avoid referring to it in the discussion so readers interpret it independently',
        'Assume that the caption explains every result and its technical significance',
        'Introduce it in the text and explain what it shows and why it matters',
        "Move every figure and table to the appendix for the author's convenience",
        'Place it directly under the heading without providing an explanatory sentence'
      ],
      answer: 2,
      explanation: 'الصح (C): لا تترك الأشكال والجداول تتحدث عن نفسها؛ مهد لها في النص قبلها وفسّر ما تعرضه وأهميتها بعدها.'
    },
    {
      id: 'L4-F42',
      tag: 'Test Bank Q42',
      text: 'Which material must be clearly cited when it comes from another source?',
      options: [
        'Numerical data only, while paraphrased arguments do not require citation',
        'Materials copied from printed books, but not information obtained from websites',
        'Sources listed in the appendix, but not sources used within the main text',
        'Borrowed text, paraphrased ideas, figures, diagrams, charts, and tables',
        'Direct quotations only, while borrowed figures and tables require no citation'
      ],
      answer: 3,
      explanation: 'الصح (D): يجب توثيق كل نص منقول، وكل فكرة معاد صياغتها، وكل شكل أو رسم بياني أو جدول مأخوذ من مصدر آخر.'
    },
    {
      id: 'L4-F43',
      tag: 'Test Bank Q43',
      text: 'What is the main purpose of the list of references?',
      options: [
        "To summarize every chapter and explain the author's personal conclusions",
        'To list sources cited in the report so readers can locate and check them',
        'To store figures and tables that are too large for the main report text',
        'To replace all citations in the text with one general source statement',
        'To provide additional uncited reading material without identifying its sources'
      ],
      answer: 1,
      explanation: 'الصح (B): سرد جميع المصادر المستشهد بها في التقرير ليتمكن القارئ من إيجادها والتحقق منها.'
    },
    {
      id: 'L4-F44',
      tag: 'Test Bank Q44',
      text: 'Where should the overall list of references normally appear?',
      options: [
        'At the end of Appendix A after all supplementary materials',
        "On the front cover beside the author's name and student number",
        'After the final text chapter and before the appendices',
        'Inside the first chapter immediately after the introduction',
        "Before the title leaf and before the report's front matter"
      ],
      answer: 2,
      explanation: 'الصح (C): تأتي قائمة المراجع مباشرة بعد آخر فصل نصي وقبل الملاحق برقم فصل خاص بها.'
    },
    {
      id: 'L4-F45',
      tag: 'Test Bank Q45',
      text: 'Which statement about additional report components is correct?',
      options: [
        'Acknowledgements must always appear after the complete list of references',
        'Their inclusion and placement depend on the task and institutional requirements',
        'An academic declaration has exactly the same wording at every university',
        'Every technical report must contain every possible supplementary document',
        'A task specification is always written by the student as a normal chapter'
      ],
      answer: 1,
      explanation: 'الصح (B): إدراج الأجزاء الإضافية وموضعها يعتمد على طبيعة المهمة ولوائح الجامعة أو المؤسسة.'
    },
    {
      id: 'L4-F46',
      tag: 'Test Bank Q46',
      text: 'What is the purpose of an academic declaration in a thesis when required?',
      options: [
        'It lists equipment used and presents the final experimental results',
        'It confirms independent authorship and appropriate acknowledgment of sources',
        'It describes the project task as assigned by the academic supervisor',
        'It provides page numbers and summarizes all chapter headings in the thesis',
        'It replaces the need to cite borrowed text, figures, and tables'
      ],
      answer: 1,
      explanation: 'الصح (B): يؤكد أن الطالب كتب الرسالة باستقلالية وذكر كافة المصادر والأدوات والمعدات بصدق.'
    },
    {
      id: 'L4-F47',
      tag: 'Test Bank Q47',
      text: 'What is a recommended approach to the abstract?',
      options: [
        'Use it mainly to acknowledge supervisors rather than summarize the report',
        'Omit a heading so readers cannot confuse it with the summary chapter',
        'Keep it concise, preferably about half a page and never longer than one page',
        'Make it longer than the main text and include every technical detail',
        "Place it after the appendices and use it as the report's reference list"
      ],
      answer: 2,
      explanation: 'الصح (C): يفضل أن يكون نصف صفحة ولا يتجاوز صفحة واحدة أبداً، بعنوان Abstract أو Short summary قبل المقدمة.'
    },
    {
      id: 'L4-F48',
      tag: 'Test Bank Q48',
      text: 'Which materials are typical candidates for an appendix?',
      options: [
        'Decorative images that are unrelated to the technical subject of the report',
        'All references cited in the report instead of using a separate reference list',
        'Supplementary test protocols, lists, formulas, standards, and additional material',
        'The report title, author details, and required information from the front cover',
        'Every key argument and conclusion needed to understand the main report text'
      ],
      answer: 2,
      explanation: 'الصح (C): الملاحق تضم بروتوكولات الاختبار والقوائم والصيغ والمعايير والرسومات التصميمية والمواد التكميلية.'
    },
    {
      id: 'L4-F49',
      tag: 'Test Bank Q49',
      text: 'When may moving figures and tables to an appendix be justified?',
      options: [
        'Whenever the author wants readers to move between different pages more often',
        'When their size or detail would seriously disrupt the readability of the main text',
        'When the report does not include any discussion of the data shown in the figures',
        'Whenever a table contains results that contradict the expected research outcome',
        'Whenever the author wants to avoid explaining the figures in the report discussion'
      ],
      answer: 1,
      explanation: 'الصح (B): يُبرر نقلها للملحق فقط عندما يعيق حجمها أو تفاصيلها انسيابية القراءة في المتن (أو إذا كانت Design drawings).'
    },
    {
      id: 'L4-F50',
      tag: 'Test Bank Q50',
      text: 'How should a writer handle cited brochures, catalogues, and standards?',
      options: [
        'Cite only books and journal articles while excluding standards and catalogues',
        'Include cited material on the cover page rather than in the reference list',
        'List every available document even when it was never used in the report',
        'Put all cited material only in the appendix and omit it from the reference list',
        'Include cited material in the reference list; uncited extra material may be appended'
      ],
      answer: 4,
      explanation: 'الصح (E): المواد المستشهد بها تدخل قائمة المراجع، بينما المواد الإضافية غير المستشهد بها تُوضع في الملحق.'
    },
    {
      id: 'L4-F65',
      tag: 'بصمجة L4',
      text: 'When a report is bound with a transparent plastic outer cover, what happens to the front cover and title leaf?',
      options: ['Both are removed', 'The inner and outer title become identical', 'Only the appendix is visible', 'Page numbering starts at -1'],
      answer: 1,
      explanation: 'الصح (B): مع الغلاف البلاستيكي الشفاف يتطابق العنوان الخارجي والداخلي.'
    },
    {
      id: 'L4-F66',
      tag: 'بصمجة L4',
      text: 'According to ISO 7144, how is the title leaf treated in pagination?',
      options: ['Excluded from counting and unnumbered', 'Counted in pagination but does NOT display a page number', 'Numbered as Page 0', 'Numbered as A-1'],
      answer: 1,
      explanation: 'الصح (B): تُحسب صفحة العنوان ضمن الترقيم ولكن لا يُطبع عليها رقم الصفحة.'
    },
    {
      id: 'L4-F67',
      tag: 'بصمجة L4',
      text: 'In ISO 7144, how can appendices use their own page numbering?',
      options: ['Roman numerals (i, ii, iii)', 'Appendix letter + page number (e.g., A-1, A-2, A-3)', 'Negative numbers (-1, -2)', 'No page numbers at all'],
      answer: 1,
      explanation: 'الصح (B): تُرقم الملاحق بحرف الملحق متبوعاً برقم الصفحة مثل A-1, A-2.'
    },
    {
      id: 'L4-F68',
      tag: 'بصمجة L4',
      text: "What does Hering's margin mark 'iS>' indicate?",
      options: ['Invalid Source', 'Missing introductory sentence before a figure, table, or list', 'Insert Summary', 'Italic Style required'],
      answer: 1,
      explanation: 'الصح (B): علامة iS> تشير إلى غياب الجملة التمهيدية قبل الشكل أو الجدول أو القائمة.'
    },
    {
      id: 'L4-F69',
      tag: 'بصمجة L4',
      text: 'Which color highlighter should be used on original enclosed documents, and why?',
      options: ['Blue, because it looks professional', 'Yellow only, because other colors leave shadows on copies', 'Red, to attract attention', 'Green, for ISO 7144 compliance'],
      answer: 1,
      explanation: 'الصح (B): الأصفر فقط لأنه لا يترك ظلالاً عند التصوير الضوئي.'
    },
    {
      id: 'L4-F70',
      tag: 'بصمجة L4',
      text: 'How should original enclosed documents be numbered without damaging them?',
      options: ['Using a sticky note', 'Using a white adhesive label (1, 2, 3...)', 'Writing in permanent ink across the text', 'Stapling them to the cover'],
      answer: 1,
      explanation: 'الصح (B): باستخدام ملصق لاصق أبيض (White adhesive label) وليس sticky note.'
    },
    {
      id: 'L4-E1',
      tag: 'بصمجة L4',
      text: 'When a report is bound with a transparent plastic outer cover, what happens to the inner and outer titles?',
      options: ['They are deleted', 'The inner and outer title are identical', 'The title leaf is moved to the appendix', 'Page numbering starts at A-1'],
      answer: 1,
      explanation: 'الصح (B): مع الغلاف البلاستيكي الشفاف يتطابق العنوان الداخلي والخارجي.'
    },
    {
      id: 'L4-E3',
      tag: 'بصمجة L4',
      text: 'In Microsoft Word, why is making a heading bold and large NOT sufficient for an automatic Table of Contents?',
      options: [
        'Bold text is invisible in PDF',
        'Word only recognizes headings when formal Heading styles (Heading 1, 2, 3) are applied',
        'Automatic ToC only reads footnotes',
        'Large text uses Roman numerals'
      ],
      answer: 1,
      explanation: 'الصح (B): يجب تطبيق أنماط Heading 1/2/3 الرسمية.'
    },
    {
      id: 'L4-E5',
      tag: 'بصمجة L4',
      text: 'Which two sections do readers often examine right after the title and Table of Contents?',
      options: ['Appendix and Index', 'Introduction and Summary', 'Glossary and CV', 'Cover and Footnotes'],
      answer: 1,
      explanation: 'الصح (B): المقدمة والملخص (Introduction and Summary).'
    },
    {
      id: 'L4-E6',
      tag: 'بصمجة L4',
      text: 'Who writes the Task Specification in a bound thesis?',
      options: ['The student', 'The institute or supervisor', 'The printer', 'An external reviewer'],
      answer: 1,
      explanation: 'الصح (B): المعهد أو المشرف (وليس الطالب).'
    },
    {
      id: 'L4-E7',
      tag: 'بصمجة L4',
      text: 'What is the rule regarding the signature on the Academic Declaration (in lieu of an oath)?',
      options: ['A digital photocopy is preferred', 'It must be signed personally; the signature may NOT be a copy', 'No signature is needed', 'Only the supervisor signs'],
      answer: 1,
      explanation: 'الصح (B): توقيع شخصي أصلي ولا يجوز أن يكون نسخة.'
    },
    {
      id: 'L4-E8',
      tag: 'بصمجة L4',
      text: 'How should abbreviations be ordered and formatted in a List of Abbreviations?',
      options: ['Randomly without symbols', "Alphabetical order, using '=' for definitions, with bold initial letters", 'Reverse order', 'Inside footnotes'],
      answer: 1,
      explanation: "الصح (B): ترتيب أبجدي مع '=' وتثقيل الحروف الأولى."
    },
    {
      id: 'L4-E9',
      tag: 'بصمجة L4',
      text: "What is wrong in a Table of Contents where Section 2.1 is on page 7, Section 2.2 is on page 6, and Section 4 is listed as '15–18'?",
      options: [
        'Nothing is wrong',
        'Pages 7 and 6 are out of sequence, and Section 4 shows a page range instead of only its starting page 15',
        'Section 2.2 should be removed',
        'Page numbers must be Roman'
      ],
      answer: 1,
      explanation: 'الصح (B): الترتيب معكوس (6 قبل 7) ويجب كتابة صفحة البداية 15 فقط بدلاً من المدى 15–18.'
    },
    {
      id: 'L4-M1',
      tag: 'بصمجة إضافية',
      text: "Which phase of Hering's lifecycle does Lecture 4 belong to?",
      options: ['Planning', 'Writing and Creating', 'Archiving', 'Binding only'],
      answer: 1,
      explanation: 'الصح (B): مرحلة الكتابة والإنشاء (Writing and Creating).'
    },
    {
      id: 'L4-M2',
      tag: 'بصمجة إضافية',
      text: 'Which distinction is explicitly listed in Section 3.1 Learning Objectives?',
      options: ['Front cover sheet vs. title leaf', 'HTML vs. CSS', 'Python vs. C++', '4-point vs. 2-point'],
      answer: 0,
      explanation: 'الصح (A): التمييز بين الغلاف الخارجي وصفحة العنوان الداخلية.'
    },
    {
      id: 'L4-M3',
      tag: 'بصمجة إضافية',
      text: "Which subsection covers 'Structure with Page Numbers'?",
      options: ['3.1.1', '3.1.2 Table of Contents (ToC)', '3.1.3', '3.1.4'],
      answer: 1,
      explanation: 'الصح (B): القسم 3.1.2 جدول المحتويات.'
    },
    {
      id: 'L4-M4',
      tag: 'بصمجة إضافية',
      text: 'Which ISO standard defines the names, contents, and order of Technical Report parts?',
      options: ['ISO 9001', 'ISO 7144', 'ISO 2145', 'ISO 27001'],
      answer: 1,
      explanation: 'الصح (B): ISO 7144.'
    },
    {
      id: 'L4-M5',
      tag: 'بصمجة إضافية',
      text: 'Which group contains the Abstract and Table of Contents?',
      options: ['Main body', 'Front matter', 'Additional material', 'Appendix'],
      answer: 1,
      explanation: 'الصح (B): المواد التمهيدية (Front matter).'
    },
    {
      id: 'L4-M6',
      tag: 'بصمجة إضافية',
      text: "What determines the exact organization of a report's parts?",
      options: ['Report type, university/company/supervisor requirements, and standards', "Only the author's mood", 'Random selection', 'Only page count'],
      answer: 0,
      explanation: 'الصح (A): نوع التقرير ومتطلبات الجامعة/الشركة/المشرف والمعايير.'
    },
    {
      id: 'L4-M7',
      tag: 'بصمجة إضافية',
      text: 'When are the inner title leaf and outer front cover identical?',
      options: ['When the outer front cover is a transparent plastic sheet', 'When there is no abstract', 'When printed in landscape', 'Never'],
      answer: 0,
      explanation: 'الصح (A): عند استخدام غلاف خارجي بلاستيكي شفاف.'
    },
    {
      id: 'L4-M8',
      tag: 'بصمجة إضافية',
      text: 'Which detail is often shown on the title leaf even if omitted from the front cover?',
      options: ['The report title', 'The supervisor(s)', 'The date', "The author's name"],
      answer: 1,
      explanation: 'الصح (B): اسم المشرف (Supervisor).'
    },
    {
      id: 'L4-M9',
      tag: 'بصمجة إضافية',
      text: 'What should you avoid starting with when designing a cover page?',
      options: ['Grouping related info', 'Decoration (start with required information first)', 'Following university rules', 'Trying layout variants'],
      answer: 1,
      explanation: 'الصح (B): لا تبدأ بالزخرفة؛ ابدأ بتنظيم المعلومات المطلوبة.'
    },
    {
      id: 'L4-M10',
      tag: 'بصمجة إضافية',
      text: 'What two aspects are specified for front cover and title leaf elements?',
      options: ['What minimum info must be provided and its qualitative font size/location', 'Color and price', 'Printer speed', 'Word count'],
      answer: 0,
      explanation: 'الصح (A): المعلومات المطلوبة وموضعها وحجم خطها النسبي.'
    }
  ]
};
