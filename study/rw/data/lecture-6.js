/* Report Writing, lecture 6 و7. Written from the lecture's slides, in the form of the first four lectures. */
(window.RW_LESSONS ??= {})[6] = {
  name: 'المحاضرة 6 و7',
  title: 'Lecture 6–7: Tables, Figures, Citations & References',

  map: [
    {title: '📊 الجداول (3.3)', items: ['Table = exact values | Chart = patterns', 'Caption = number + descriptive title', 'Consecutive OR chapter-based numbering', 'Mention every table in the text']},
    {title: '🖼️ الأشكال (3.4)', items: ['Simplify, Explain, Create associations', 'Didactic reduction & 13 core rules', 'Caption BELOW the figure in a report', 'Introduce the figure before it appears']},
    {title: '🔖 التوثيق (3.5)', items: ['Quotation = exact words + quotation marks', 'Paraphrase still needs a citation', '[12, p. 5] | [SMITH, 2022, p. 5] | Footnote', 'Never directly after a heading']},
    {title: '📚 قائمة المراجع', items: ['Directly after the last text chapter', 'Appendices come after it', 'Every citation ↔ one entry', 'One consistent style']}
  ],

  parts: [
    {
      title: '1️⃣ الصورة الكبيرة: اعرض الدليل ووثّق مصدره (3.3 → 3.5)',
      html: `
        <div class="b-stack">
          <div class="b-card">
            <p>المحاضرة اللي فاتت كانت عن الهيكل والـ ToC. النهارده: إزاي <mark>تعرض الدليل بصريًا</mark> (Present evidence visually) وإزاي <mark>تعترف بمصدره</mark> (Acknowledge the sources).</p>
          </div>
          <div class="b-grid-3">
            <div class="b-card is-blue"><strong>3.3 <mark>Creating Good Tables</mark></strong>
              <p>جداول واضحة ومنظمة بعنوان ورقم.</p>
            </div>
            <div class="b-card is-purple"><strong>3.4 <mark>Instructional Figures</mark></strong>
              <p>أشكال بتوصّل رسالة واحدة واضحة.</p>
            </div>
            <div class="b-card is-emerald"><strong>3.5 <mark>Literature Citations</mark></strong>
              <p>استشهاد في المتن + قائمة مراجع مطابقة.</p>
            </div>
          </div>
          <div class="b-card">
            <p><strong>المعادلة اللي بتتحفظ:</strong> <mark>Professional reporting = clear presentation + transparent evidence</mark>.</p>
          </div>
        </div>
      `,
      traps: ['الجداول 3.3، الأشكال 3.4، الاستشهاد 3.5 — والـ Reference list بتيجي بعدهم.']
    },
    {
      title: '2️⃣ جدول ولا رسم بياني؟ والجدول الكبير يروح فين؟ (Table or Chart)',
      html: `
        <div class="b-stack">
          <div class="b-grid-2">
            <div class="b-card">
              <div class="b-label">🔢 استخدم <mark>Table</mark></div>
              <p>لما القارئ محتاج <mark>Exact values</mark>، تصنيفات مفصلة، أو قيمة يرجعلها (Lookup). والخلية (<mark>Cell</mark>) هي تقاطع صف مع عمود.</p>
            </div>
            <div class="b-card">
              <div class="b-label">📈 استخدم <mark>Chart</mark></div>
              <p>لما القارئ محتاج يقارن بسرعة: <mark>Patterns, trends, proportions, relationships</mark>.</p>
            </div>
          </div>
          <div class="b-card">
            <div class="b-label">📦 الجدول كبر زيادة؟</div>
            <p>1) انقل الجدول المليان أرقام للـ <mark>Appendix</mark> ← 2) حط رسم بياني أو ملخص واضح في المتن ← 3) ابعت القارئ للتفاصيل: <mark>(see Table A.2, p. 45)</mark> ← 4) سيب القيم المضبوطة متاحة علشان النتائج تتراجع.</p>
          </div>
        </div>
      `,
      traps: ['Exact values → Table. Trends & patterns → Chart. دي أكتر نقطة بتيجي في الأسئلة!', 'نقل الجدول للملحق مش معناه تمسح القيم: لازم تفضل متاحة علشان النتائج تتراجع.']
    },
    {
      title: '3️⃣ عنوان الجدول وترقيمه (Caption & Numbering)',
      html: `
        <div class="b-stack">
          <div class="b-card">
            <div class="b-label">🏷️ الـ Caption = <mark>Table number</mark> + <mark>Descriptive title</mark></div>
            <p>العنوان بيقول إيه البيانات المعروضة، ولو مفيد يذكر الظروف أو الغرض. ولو الجدول منقول أو معدّل لازم <mark>Source citation</mark>. ورؤوس الأعمدة والصفوف تتفهم من غير شرح زيادة.</p>
          </div>
          <div class="b-grid-2">
            <div class="b-card-good">
              <p>✅ <mark>Table 2. Model performance on the test dataset</mark> — واضح بنقارن إيه وعلى أنهي بيانات.</p>
            </div>
            <div class="b-card-bad">
              <p>❌ <strong><bdi dir="ltr">“Results”</bdi></strong> أو <strong><bdi dir="ltr">“Data”</bdi></strong> — عناوين مبهمة مبتقولش حاجة.</p>
            </div>
          </div>
          <div class="b-grid-2">
            <div class="b-card">
              <div class="b-label">1) <mark>Consecutive</mark></div>
              <p>ترقيم متسلسل للتقرير كله: Table 1, Table 2…</p>
            </div>
            <div class="b-card">
              <div class="b-label">2) <mark>Chapter-based</mark></div>
              <p>ترقيم حسب الفصل: Table 3.1, Table 3.2…</p>
            </div>
          </div>
          <div class="b-card is-small">⚙️ اختار نظام واحد والتزم بيه. و<mark>Automatic numbering</mark> بيمنع الأخطاء لما تضيف أو تمسح أو تنقل جدول.</div>
        </div>
      `,
      traps: ['متخلطش بين النظامين: يا Table 1, 2, 3 يا Table 3.1, 3.2 — مش الاتنين في نفس التقرير.']
    },
    {
      title: '4️⃣ الجدول المقروء والإحالة عليه (Readable & Cross-Referenced)',
      html: `
        <div class="b-stack">
          <div class="b-grid-2">
            <div class="b-card">
              <div class="b-label">👀 جدول سهل القراءة</div>
              <ul class="b-list">
                <li>• <mark>Simple</mark> على قد ما تقدر.</li>
                <li>• تنسيق ومحاذاة ثابتين.</li>
                <li>• الرؤوس والـ <mark>Units</mark> والاختصارات واضحة.</li>
                <li>• <mark>Legend / Footnote</mark> عند الحاجة.</li>
                <li>• من غير زخرفة زيادة أو خلايا مزحومة.</li>
              </ul>
            </div>
            <div class="b-card">
              <div class="b-label">🔗 الإحالة (<mark>Cross-reference</mark>)</div>
              <ul class="b-list">
                <li>• كل جدول يتذكر في النص <mark>مرة على الأقل</mark>.</li>
                <li>• مكانه قريب من أهم إشارة ليه.</li>
                <li>• <bdi dir="ltr">“<mark>Table 2 shows…</mark>”</bdi></li>
                <li>• <bdi dir="ltr">“The results are summarized in Table 2.”</bdi></li>
                <li>• <bdi dir="ltr">“(<mark>see Table 2</mark>).”</bdi></li>
              </ul>
            </div>
          </div>
          <div class="b-card-bad">
            <p>❌ متحطش جدول من غير ما تقول للقارئ <mark>يدور على إيه</mark> جواه (What to look for).</p>
          </div>
        </div>
      `,
      traps: ['في مثال مقارنة الموديلات (Decision Tree / Random Forest / SVM): المقارنة لازم تكون بنفس المقاييس وعلى نفس الـ Test dataset.']
    },
    {
      title: '5️⃣ الأشكال: وظايفها الثلاثة والـ Didactic Reduction',
      html: `
        <div class="b-stack">
          <div class="b-card">
            <p>الـ <mark>Figures</mark> تشمل: diagrams, charts, schemes, maps, sketches, illustrations, images — ونستخدمها لما توصّل المعنى <mark>أوضح من النص لوحده</mark>.</p>
          </div>
          <div class="b-grid-3">
            <div class="b-card is-blue"><strong>1. <mark>Simplify reality</mark></strong>
              <p>Maps, principle drawings, block diagrams, flowcharts, technical sketches</p>
            </div>
            <div class="b-card is-purple"><strong>2. <mark>Explain abstract ideas</mark></strong>
              <p>Bar, line and pie charts, tree diagrams, network plans</p>
            </div>
            <div class="b-card is-amber"><strong>3. <mark>Create associations</mark></strong>
              <p>Pictograms, symbols, logos, icons</p>
            </div>
          </div>
          <div class="b-card">
            <div class="b-label">✂️ <mark>Didactic Reduction</mark></div>
            <p>أبرز المهم، شيل اللي ملوش لازمة، وخلي عدد العناصر قليل وليه معنى. والقاعدة: <mark>Something not shown cannot be misunderstood</mark> — اللي مش مرسوم محدش هيفهمه غلط!</p>
          </div>
        </div>
      `,
      traps: ['Icons & logos → Create associations. Flowchart & block diagram → Simplify reality. Line & pie chart → Explain abstract ideas.']
    },
    {
      title: '6️⃣ قواعد تصميم الأشكال الـ 13 (13 Core Rules)',
      html: `
        <div class="b-stack">
          <div class="b-grid-2">
            <div class="b-card">
              <div class="b-label">📐 القواعد 1–7</div>
              <ul class="b-list">
                <li>1. أبرز العناصر المهمة (<mark>Accentuate</mark>).</li>
                <li>2. سيب اللي مش مهم ومتزحمش (<mark>Avoid overload</mark>).</li>
                <li>3. سُمك خط وحجم كتابة مقروئين.</li>
                <li>4. وضّح العلاقات واشرح معناها.</li>
                <li>5. العناصر المرتبطة <mark>جنب بعض</mark>.</li>
                <li>6. الترتيب <mark>الرأسي</mark> = <mark>Hierarchy</mark>.</li>
                <li>7. الترتيب <mark>الأفقي</mark> = <mark>Sequence</mark>.</li>
              </ul>
            </div>
            <div class="b-card">
              <div class="b-label">📐 القواعد 8–13</div>
              <ul class="b-list">
                <li>8. الترتيب <mark>الدائري</mark> = <mark>Cycle</mark>.</li>
                <li>9. الإحاطة (<mark>Enclosure</mark>) = جزء من مجموعة.</li>
                <li>10. سمّي الصناديق والخطوط والأعمدة بوضوح.</li>
                <li>11. كل نوع عنصر ليه <mark>معنى واحد ثابت</mark>.</li>
                <li>12. سمّي المحاور والمقاييس (<mark>Axes & scales</mark>).</li>
                <li>13. استخدم <mark>Standardized symbols</mark> لو فيه معيار.</li>
              </ul>
            </div>
          </div>
          <div class="b-card">
            <p>🎨 <strong>الإبراز بحساب:</strong> اللون يتستخدم بقلة، والأسهم للاتجاه أو التدفق أو العلاقة بمعنى واحد. ولو أبرزت كل حاجة يبقى <mark>مبرزتش حاجة</mark> (Too many highlights cancel the emphasis).</p>
          </div>
        </div>
      `,
      traps: ['احفظ الاتجاهات: رأسي ← Hierarchy، أفقي ← Sequence، دائري ← Cycle، إحاطة ← Grouping.']
    },
    {
      title: '7️⃣ عنوان الشكل ومكانه والتمهيد ليه (Figure Caption & Placement)',
      html: `
        <div class="b-stack">
          <div class="b-grid-2">
            <div class="b-card">
              <div class="b-label">📍 مكان العنوان</div>
              <p>في التقرير التقني: <mark>Below the figure</mark> (تحت الشكل). في العرض التقديمي ممكن يبقى <mark>Above</mark> علشان يبان. ولو الشكل منقول اكتب <mark>مصدره</mark>.</p>
            </div>
            <div class="b-card">
              <div class="b-label">🔗 الإشارة والقرب</div>
              <p>اذكر كل شكل في النص وحطه قريب من أهم إشارة: <bdi dir="ltr">“<mark>Figure 3 illustrates…</mark>”</bdi>، <bdi dir="ltr">“As shown in Figure 3…”</bdi>، <bdi dir="ltr">“(see Figure 3)”</bdi>.</p>
            </div>
          </div>
          <div class="b-grid-2">
            <div class="b-card-bad">
              <p>❌ <strong>Weak:</strong> <bdi dir="ltr">“The system architecture is shown below.”</bdi> — مفيش سياق ولا تفسير.</p>
            </div>
            <div class="b-card-good">
              <p>✅ <strong>Better:</strong> <bdi dir="ltr">“The prediction system combines data preprocessing, feature selection, model training, and evaluation. <mark>Figure 4 summarizes this workflow.</mark>”</bdi></p>
            </div>
          </div>
          <div class="b-card is-small">📌 مهّد للشكل قبله (متخليهوش <mark>speak for itself</mark>)، وبعده اشرح المرحلة أو العلاقة اللي تهم النقاش.</div>
        </div>
      `,
      traps: ['عنوان الشكل في التقرير تحت الشكل (Below)، وفي الـ Presentation ممكن يبقى فوقه (Above).']
    },
    {
      title: '8️⃣ اختار نوع الرسم صح ومن غير تضليل (Chart Types & Fair Scales)',
      html: `
        <div class="b-stack">
          <div class="b-card">
            <div class="b-label">🎯 نوع السؤال ← نوع الرسم</div>
            <ul class="b-list">
              <li>• <mark>Trend over time</mark> ← <mark>Line chart</mark></li>
              <li>• <mark>Compare categories</mark> ← <mark>Column / Bar chart</mark></li>
              <li>• <mark>Proportions</mark> ← <mark>Pie chart</mark> (تصنيفات قليلة بس)</li>
              <li>• <mark>Frequencies / Distribution</mark> ← <mark>Histogram</mark> أو Bar chart</li>
              <li>• <mark>Relationship between variables</mark> ← <mark>Scatter plot</mark></li>
            </ul>
          </div>
          <div class="b-grid-2">
            <div class="b-card">
              <div class="b-label">⚖️ من غير تضليل</div>
              <p>اكتب اسم المتغير والوحدة على المحاور، ومقياس عادل، والوقت <mark>Left to right</mark> على المحور الأفقي، ومتلعبش في الـ <mark>Scale</mark> أو القص (<mark>Cropping</mark>).</p>
            </div>
            <div class="b-card">
              <div class="b-label">🤖 مثال: دقة الموديل مع التدريب</div>
              <p>السؤال عن التغير مع الـ Epochs ← <mark>Line chart</mark>. الأفقي: <mark>Epoch</mark>، والرأسي: <mark>Accuracy (%)</mark>.</p>
            </div>
          </div>
        </div>
      `,
      traps: ['Pie chart للنِسَب ولعدد قليل من التصنيفات بس، والعلاقة بين متغيرين ← Scatter plot مش Line chart.']
    },
    {
      title: '9️⃣ ليه بنوثّق، وإيه اللي لازم يتوثّق؟ (Why & What to Cite)',
      html: `
        <div class="b-stack">
          <div class="b-grid-2">
            <div class="b-card">
              <div class="b-label">❓ ليه نستشهد بالمصادر؟</div>
              <ul class="b-list">
                <li>• وصف الوضع الحالي للعلم (<mark>State of the art</mark>).</li>
                <li>• دعم حجة أو ادعاء.</li>
                <li>• إظهار الأساس العلمي للتقرير.</li>
                <li>• الاعتراف بمجهود غيرك و<mark>تجنب السرقة العلمية (Plagiarism)</mark>.</li>
                <li>• القارئ يقدر يراجع ويوصل للأصل.</li>
              </ul>
            </div>
            <div class="b-card">
              <div class="b-label">📋 لازم يتوثّق</div>
              <ul class="b-list">
                <li>• الاقتباس المباشر <mark>وإعادة الصياغة</mark>.</li>
                <li>• الحقائق والإحصائيات والطرق والأرقام المنقولة.</li>
                <li>• الأشكال والرسومات والصور والجداول المنقولة.</li>
                <li>• المعلومات اللي بنيت عليها تحليلك.</li>
              </ul>
            </div>
          </div>
          <div class="b-card">
            <p><strong>القاعدة:</strong> <mark>If it is not your original contribution, make its source clear.</mark> — القارئ لازم يفرّق بين شغلك واللي أخدته من غيرك.</p>
          </div>
        </div>
      `,
      traps: ['مش بس النصوص! الأرقام والطرق والصور والجداول المنقولة كلها لازم يتذكر مصدرها.']
    },
    {
      title: '🔟 الاقتباس المباشر مقابل إعادة الصياغة (Quotation vs Paraphrase)',
      html: `
        <div class="b-stack">
          <div class="b-grid-2">
            <div class="b-card">
              <div class="b-label">❝ <mark>Direct Quotation</mark></div>
              <p>نقل الكلام <mark>بالنص</mark> بين علامات تنصيص + المصدر + رقم الصفحة لو متاح. استخدمه بحساب، ووضّح أي حذف أو تعديل.</p>
              <p class="is-ltr is-small"><bdi dir="ltr">“The performance of a model depends on the quality of the training data”</bdi> [4, p. 12].</p>
            </div>
            <div class="b-card">
              <div class="b-label">✍️ <mark>Paraphrase</mark></div>
              <p>الفكرة <mark>بكلامك وبتركيب جملتك</mark>، و<mark>برضه لازم مصدر</mark>. تغيير كام كلمة مش كفاية!</p>
              <p class="is-ltr is-small"><bdi dir="ltr">“Reliable training examples are essential for a model to produce useful predictions”</bdi> [4].</p>
            </div>
          </div>
          <div class="b-card-bad">
            <p>❌ <strong>Weak paraphrase:</strong> <bdi dir="ltr">“The quality of the training data affects the performance of the model.”</bdi> — نفس الكلام تقريبًا (<mark>Nearly the same wording</mark>).</p>
          </div>
        </div>
      `,
      traps: [
        'أكبر فخ: «أنا أعدت صياغتها يبقى مش محتاج مصدر» — غلط! A paraphrase still requires a citation.',
        'الاقتباس المباشر من غير علامات تنصيص يعتبر سرقة علمية حتى لو كتبت المصدر.'
      ]
    },
    {
      title: '1️⃣1️⃣ أشكال الاستشهاد ومكانه، والأشكال المنقولة والإنترنت',
      html: `
        <div class="b-stack">
          <div class="b-grid-3">
            <div class="b-card is-blue"><strong><mark>Numbered</mark></strong>
              <p class="is-ltr">[12] or [12, p. 5]</p>
            </div>
            <div class="b-card is-purple"><strong><mark>Author–date</mark></strong>
              <p class="is-ltr">[SMITH, 2022] or [SMITH, 2022, p. 5]</p>
            </div>
            <div class="b-card is-emerald"><strong><mark>Footnote / Endnote</mark></strong>
              <p>رقم صغير مرفوع بيودّي لملاحظة</p>
            </div>
          </div>
          <div class="b-grid-2">
            <div class="b-card">
              <div class="b-label">📍 مكان الاستشهاد</div>
              <p>جنب المعلومة اللي بيدعمها، وواضح أنهي جملة تبع المصدر. <mark>Do not place a citation directly after a heading</mark>، وكرره في الفقرات الطويلة.</p>
            </div>
            <div class="b-card">
              <div class="b-label">🖼️ شكل أو جدول منقول</div>
              <p><strong>من غير تعديل:</strong> <mark>Source: Smith, 2022, p. 5</mark> في الـ Caption.<br><strong>بعد تعديل:</strong> <mark>Adapted from…</mark> أو <mark>Based on…</mark>.</p>
            </div>
          </div>
          <div class="b-card">
            <div class="b-label">🌐 مصادر الإنترنت</div>
            <p>بتتوثق زي أي مصدر: <mark>Exact URL</mark> + <mark>Access date</mark> لو الأسلوب بيطلبها. محتوى الويب بيتغير، فاحفظ المادة وبياناتها وقت البحث. وصورة الأونلاين: وثّق الصورة أو الصفحة اللي ظهرت فيها.</p>
          </div>
        </div>
      `,
      traps: ['عدّلت على الشكل؟ متكتبش Source بس — اكتب Adapted from أو Based on.', 'الاستشهاد بعد العنوان (Heading) مباشرة غلط: القارئ مش هيعرف تبع أنهي جملة.']
    },
    {
      title: '1️⃣2️⃣ قائمة المراجع، قائمة المطابقة، وحل التمارين (Reference List)',
      html: `
        <div class="b-stack">
          <div class="b-grid-2">
            <div class="b-card">
              <div class="b-label">📚 المكان والبيانات</div>
              <p><mark>Directly after the last text chapter</mark> بعنوان مستقل، والملاحق بعدها. كل مصدر: المؤلف أو الجهة، السنة، العنوان، بيانات النشر، والـ <mark>DOI/URL</mark> + تاريخ الدخول.</p>
            </div>
            <div class="b-card">
              <div class="b-label">🧩 الاتساق (<mark>Consistency</mark>)</div>
              <p>حدد الأسلوب قبل ما تبدأ، نفس ترتيب العناصر والترقيم في كل مرجع، والترتيب حسب الأسلوب (<mark>Citation order</mark> أو <mark>Alphabetical</mark>)، ومتخلطش أساليب.</p>
            </div>
          </div>
          <div class="b-card">
            <div class="b-label">✅ قائمة المطابقة</div>
            <p>كل حاجة منقولة ليها استشهاد ← كل استشهاد بيشاور على <mark>مرجع واحد</mark> ← كل مرجع مستشهد بيه ← البيانات كاملة ودقيقة ← الأسلوب واحد.</p>
          </div>
          <div class="b-grid-2">
            <div class="b-card is-blue">
              <div class="b-label">🛠️ جدول من 25 عمود</div>
              <p>المقاييس الثلاثة اللي بتناقشها تفضل في المتن، والباقي للـ <mark>Appendix</mark> مع إحالة.</p>
            </div>
            <div class="b-card is-amber">
              <div class="b-label">🛠️ شكل فيه 15 صندوق</div>
              <p>الأخطاء: زحمة، خط صغير، أسهم من غير أسماء، ومفيش رقم للشكل.</p>
            </div>
          </div>
        </div>
      `,
      traps: ['مرجع في القايمة ومش مستشهد بيه؟ يا تشيله يا تستشهد بيه في مكانه.', '5 مراجع في القايمة و2 بس مستشهد بيهم = خطأ مطابقة (Citation–Reference mismatch).']
    }
  ],

  trueFalse: [
    {text: 'Use a table when readers need exact values.', isTrue: true, why: 'صح — الجدول بيحافظ على القيم المضبوطة، والرسم للأنماط والاتجاهات.'},
    {text: 'In a technical report, the figure caption is normally placed above the figure.', isTrue: false, why: 'غلط — في التقرير بيبقى تحت الشكل (Below)، وفي العرض التقديمي ممكن يبقى فوقه.'},
    {text: 'A paraphrase does not need a citation because the wording is your own.', isTrue: false, why: 'غلط — الفكرة مش بتاعتك، فلازم مصدر حتى لو بكلامك.'},
    {text: '“Results” is a good title for a table because it is short.', isTrue: false, why: 'غلط — عنوان مبهم؛ الصح عنوان بيوصف البيانات زي Model performance on the test dataset.'},
    {text: 'Every table included in the text should be mentioned at least once.', isTrue: true, why: 'صح — لازم إحالة واحدة على الأقل وتقول للقارئ يدور على إيه.'},
    {text: 'A scatter plot is suitable for showing the relationship between two variables.', isTrue: true, why: 'صح — العلاقة بين المتغيرات ← Scatter plot.'},
    {text: 'A modified figure should be marked with wording such as “Adapted from…”.', isTrue: true, why: 'صح — لو عدّلت الشكل اكتب Adapted from أو Based on مع المصدر الأصلي.'},
    {text: 'Appendices normally come before the reference list.', isTrue: false, why: 'غلط — قائمة المراجع بعد آخر فصل نصي مباشرة، والملاحق بعدها.'}
  ],

  facts: [
    {item: 'Table vs. Chart', detail: 'Exact values & lookup | Patterns, trends, proportions', note: 'الجدول الكبير ← Appendix والملخص في المتن'},
    {item: 'عنوان الجدول', detail: 'Table number + descriptive title', note: 'Results و Data عناوين مبهمة'},
    {item: 'نظام الترقيم', detail: 'Table 1, 2, 3 | Table 3.1, 3.2', note: 'نظام واحد في التقرير كله'},
    {item: 'وظايف الأشكال', detail: 'Simplify reality | Explain abstract ideas | Create associations', note: 'Flowchart | Charts | Icons & logos'},
    {item: 'اتجاهات الترتيب', detail: 'Vertical = hierarchy | Horizontal = sequence | Circular = cycle', note: 'Enclosure = grouping'},
    {item: 'مكان عنوان الشكل', detail: 'Report: below | Presentation: may be above', note: 'والشكل المنقول معاه مصدره'},
    {item: 'Quotation vs. Paraphrase', detail: 'نفس الكلام بين علامات تنصيص | الفكرة بصياغتك', note: 'الاتنين محتاجين استشهاد'},
    {item: 'Copied vs. Adapted', detail: 'Source: … | Adapted from… / Based on…', note: 'والمصدر الأصلي في قائمة المراجع'}
  ],

  cards: [
    {front: 'When to Use a Table', back: 'When readers need exact values, detailed categories, or lookup information.'},
    {front: 'When to Use a Chart', back: 'When readers need to compare patterns, trends, proportions, or relationships quickly.'},
    {front: 'A Table Is Too Large', back: 'Move it to an appendix, show a chart or summary in the text, and refer to it: (see Table A.2, p. 45).'},
    {front: 'Table Caption', back: 'Table number + descriptive title (plus the source if the table is borrowed or adapted).'},
    {front: '2 Numbering Systems', back: 'Consecutive (Table 1, Table 2) or chapter-based (Table 3.1, Table 3.2). Choose one.'},
    {front: 'Cross-Referencing a Table', back: 'Mention it at least once: “Table 2 shows…” and tell readers what to look for.'},
    {front: '3 Functions of Figures', back: 'Simplify reality, explain abstract ideas, create associations.'},
    {front: 'Didactic Reduction', back: 'Emphasize what matters and remove unnecessary elements. Something not shown cannot be misunderstood.'},
    {front: 'Vertical / Horizontal / Circular', back: 'Vertical = hierarchy. Horizontal = sequence. Circular = cycle.'},
    {front: 'Enclosure in a Figure', back: 'Suggests inclusion or grouping.'},
    {front: 'Too Many Highlights', back: 'Too many highlighted details cancel the emphasis.'},
    {front: 'Figure Caption Position', back: 'Below the figure in a technical report; may be above it in a presentation.'},
    {front: 'Introducing a Figure', back: 'Give context before it appears, name the figure, then explain what matters after it.'},
    {front: 'Chart for a Trend Over Time', back: 'Line chart, with time running from left to right.'},
    {front: 'Chart for Proportions', back: 'Pie chart, with only a few categories.'},
    {front: 'Chart for a Distribution', back: 'Histogram or bar chart.'},
    {front: 'Chart for a Relationship', back: 'Scatter plot.'},
    {front: 'Direct Quotation', back: 'Exact original wording in quotation marks, with the source and the page when available.'},
    {front: 'Paraphrase', back: 'The idea in your own words and sentence structure. It still needs a citation.'},
    {front: '3 Citation Styles', back: 'Numbered [12, p. 5], author–date [SMITH, 2022, p. 5], footnote or endnote.'},
    {front: 'Copied vs. Adapted Figure', back: 'Copied: “Source: Smith, 2022, p. 5”. Modified: “Adapted from…” or “Based on…”.'},
    {front: 'Reference List Position', back: 'Directly after the last text chapter; appendices follow it.'}
  ],

  rules: [
    {
      id: 'L6-Z1',
      see: 'Exact values, lookup',
      choose: 'Table',
      why: 'الجدول بيحافظ على القيمة المضبوطة، والقارئ يقدر يرجعلها ويحسب منها.',
      text: 'Readers need to look up the exact accuracy of ten models. What should you use?',
      options: ['A pictogram', 'A pie chart', 'A logo', 'A table'],
      answer: 3,
      explanation: 'القيم المضبوطة ← Table.'
    },
    {
      id: 'L6-Z2',
      see: 'Patterns, trends, proportions',
      choose: 'Chart',
      why: 'العين بتلقط الشكل أسرع من الأرقام، فالرسم أنسب للمقارنة السريعة.',
      text: 'What is the main strength of a chart compared with a table?',
      options: [
        'It replaces the reference list',
        'It lets readers compare patterns and trends quickly',
        'It removes the need for a caption',
        'It shows every exact value to four decimals'
      ],
      answer: 1,
      explanation: 'الرسم البياني للأنماط والاتجاهات والمقارنة السريعة.'
    },
    {
      id: 'L6-Z3',
      see: 'Large numeric table',
      choose: 'Appendix + summary in the main text',
      why: 'الجدول الضخم بيقطع القراءة؛ الملخص في المتن والتفاصيل متاحة في الملحق للمراجعة.',
      text: 'A bulky table makes a chapter difficult to read. What should you do?',
      options: [
        'Move it to an appendix and summarize it in the text',
        'Print it in a smaller font on the same page',
        'Move it to the title leaf',
        'Delete it and keep only the conclusion'
      ],
      answer: 0,
      explanation: 'انقله للـ Appendix وحط ملخص في المتن مع إحالة.'
    },
    {
      id: 'L6-Z4',
      see: 'Table caption',
      choose: 'Number + descriptive title',
      why: 'الرقم علشان نشاور عليه، والعنوان علشان القارئ يفهم المعروض من غير ما يقرا المتن.',
      text: 'What are the two parts of a table caption?',
      options: ['A page number and a logo', 'A heading and a conclusion', 'A table number and a descriptive title', 'A source and a signature'],
      answer: 2,
      explanation: 'الـ Caption = رقم الجدول + عنوان وصفي.'
    },
    {
      id: 'L6-Z5',
      see: '“Results” as a title',
      choose: 'Too vague',
      why: 'كلمة Results تنفع لأي جدول في الدنيا، يعني مقالتش للقارئ حاجة.',
      text: 'Which table title is best?',
      options: ['Table 2. Results', 'Table 2. Some numbers', 'Table 2. Model performance on the test dataset', 'Table 2. Data'],
      answer: 2,
      explanation: 'العنوان الكويس بيقول إيه البيانات وعلى أنهي Dataset.'
    },
    {
      id: 'L6-Z6',
      see: 'Table 3.1, Table 3.2',
      choose: 'Chapter-based numbering',
      why: 'الرقم الأول هو الفصل والتاني ترتيب الجدول جواه.',
      text: 'What does the number “Table 3.2” tell you?',
      options: ['It is on page 32', 'It has three rows and two columns', 'It was copied from source 3', 'It is the second table in Chapter 3'],
      answer: 3,
      explanation: 'ترقيم حسب الفصل: الجدول التاني في الفصل 3.'
    },
    {
      id: 'L6-Z7',
      see: 'Cross-reference a table',
      choose: 'Mention it at least once in the text',
      why: 'الجدول اللي محدش أشار ليه بيسيب القارئ يسأل: ده هنا ليه؟',
      text: 'Which sentence cross-references a table correctly?',
      options: ['The table is somewhere in this report.', 'The results are summarized in Table 2.', 'Look at the next page if you like.', 'Tables are important in every report.'],
      answer: 1,
      explanation: 'لازم تذكر رقم الجدول وتقول فيه إيه.'
    },
    {
      id: 'L6-Z8',
      see: 'Icons, symbols, logos',
      choose: 'Create associations',
      why: 'الأيقونة بتفكرك بمعنى بسرعة، مش بتشرح بيانات ولا بتبسّط جهاز.',
      text: 'Which function of figures do icons and logos serve?',
      options: ['Create associations', 'Show exact values', 'Explain a distribution', 'Replace citations'],
      answer: 0,
      explanation: 'Pictograms, symbols, logos, icons → Create associations.'
    },
    {
      id: 'L6-Z9',
      see: 'Didactic reduction',
      choose: 'Emphasize what matters, remove the rest',
      why: 'كل عنصر زيادة في الشكل محتاج القارئ يفهمه، فشيله لو مش بيخدم الرسالة.',
      text: 'What does didactic reduction mean in figure design?',
      options: [
        'Using fewer sources in the report',
        'Reducing the number of report chapters',
        'Emphasizing what matters and removing unnecessary elements',
        'Printing the figure at half its size'
      ],
      answer: 2,
      explanation: 'نبرز المهم ونشيل الزيادة: something not shown cannot be misunderstood.'
    },
    {
      id: 'L6-Z10',
      see: 'Horizontal arrangement',
      choose: 'Sequence',
      why: 'بنقرا في خط ماشي، فالترتيب الأفقي بيوحي بخطوات ورا بعض.',
      text: 'What does horizontal placement suggest in a figure?',
      options: ['Hierarchy', 'Sequence', 'A cycle', 'Inclusion'],
      answer: 1,
      explanation: 'أفقي ← Sequence، رأسي ← Hierarchy، دائري ← Cycle.'
    },
    {
      id: 'L6-Z11',
      see: 'Figure caption in a report',
      choose: 'Below the figure',
      why: 'القارئ بيبص على الشكل الأول وبعدين ينزل يقرا عنوانه. في العرض بنرفعه علشان يبان.',
      text: 'Where is the caption normally placed in a technical report?',
      options: ['Only in the table of contents', 'On the next page', 'Above the figure', 'Below the figure'],
      answer: 3,
      explanation: 'في التقرير: تحت الشكل.'
    },
    {
      id: 'L6-Z12',
      see: '“The system architecture is shown below.”',
      choose: 'Weak introduction: no context or interpretation',
      why: 'الجملة دي مقالتش النظام بيعمل إيه ولا القارئ يبص على إيه.',
      text: 'Why is “The system architecture is shown below” a weak introduction?',
      options: ['It gives no context or interpretation', 'It is shorter than three lines', 'It is written in the present tense', 'It mentions the system'],
      answer: 0,
      explanation: 'مفيش سياق ولا تفسير، ومفيش رقم للشكل.'
    },
    {
      id: 'L6-Z13',
      see: 'Trend over time',
      choose: 'Line chart',
      why: 'الخط بيوصل النقط ببعض فبيبيّن التغير مع الوقت.',
      text: 'Which chart best shows model accuracy across training epochs?',
      options: ['A pie chart', 'A tree diagram', 'A line chart', 'A pictogram'],
      answer: 2,
      explanation: 'تغير مع الزمن ← Line chart.'
    },
    {
      id: 'L6-Z14',
      see: 'Relationship between variables',
      choose: 'Scatter plot',
      why: 'كل نقطة بتجمع قيمتين، فالشكل كله بيبيّن العلاقة.',
      text: 'Which chart shows the relationship between study hours and exam scores?',
      options: ['A flowchart', 'A pie chart', 'A network plan', 'A scatter plot'],
      answer: 3,
      explanation: 'علاقة بين متغيرين ← Scatter plot.'
    },
    {
      id: 'L6-Z15',
      see: "Your own words, someone else's idea",
      choose: 'Paraphrase + citation',
      why: 'الصياغة بتاعتك بس الفكرة مش بتاعتك، فصاحبها لازم يتذكر.',
      text: "You express an author's idea in your own words. What must you still add?",
      options: ['Nothing', 'A citation', 'A larger font', 'Quotation marks'],
      answer: 1,
      explanation: 'إعادة الصياغة محتاجة مصدر، ومش محتاجة علامات تنصيص.'
    },
    {
      id: 'L6-Z16',
      see: 'Exact words of the source',
      choose: 'Quotation marks + source + page',
      why: 'علامات التنصيص بتقول للقارئ إن الكلام منقول بالحرف.',
      text: 'What does a direct quotation require?',
      options: ['Exact wording, quotation marks, and the source', 'Only the name of the book', 'Changed wording and no source', 'A summary in your own words'],
      answer: 0,
      explanation: 'النص بالحرف + علامات تنصيص + المصدر ورقم الصفحة.'
    },
    {
      id: 'L6-Z17',
      see: 'You modified a borrowed figure',
      choose: '“Adapted from…” or “Based on…”',
      why: 'القارئ لازم يعرف إن الأصل لغيرك وإنك غيّرت فيه.',
      text: 'How should you label a figure that you changed after copying it?',
      options: ['Source unknown', 'My own work', 'Adapted from…, with the original source', 'No label is needed'],
      answer: 2,
      explanation: 'معدّل ← Adapted from / Based on، ومنقول زي ما هو ← Source.'
    },
    {
      id: 'L6-Z18',
      see: 'Reference list position',
      choose: 'Directly after the last text chapter',
      why: 'المراجع جزء من المتن العلمي، والملاحق إضافات بتيجي بعدها.',
      text: 'Where does the reference list normally appear?',
      options: ['On the back cover', 'Before the introduction', 'Inside the first appendix', 'Directly after the last text chapter'],
      answer: 3,
      explanation: 'بعد آخر فصل نصي مباشرة، والملاحق بعدها.'
    }
  ],

  words: [
    ['Cell', 'تقاطع الصف مع العمود في الجدول'],
    ['Exact Values', 'القيم المضبوطة، وأفضل مكان ليها الجدول'],
    ['Caption', 'رقم + عنوان وصفي للجدول أو الشكل'],
    ['Consecutive Numbering', 'ترقيم متسلسل للتقرير كله: Table 1, Table 2'],
    ['Chapter-based Numbering', 'ترقيم حسب الفصل: Table 3.1, Table 3.2'],
    ['Cross-reference', 'الإشارة للجدول أو الشكل برقمه جوه النص'],
    ['Legend / Footnote', 'توضيح الرموز والاختصارات تحت الجدول أو جنبه'],
    ['Pictogram', 'رسم بسيط بيعبّر عن معنى، ووظيفته Create associations'],
    ['Didactic Reduction', 'إبراز المهم وحذف العناصر اللي ملهاش لازمة'],
    ['Hierarchy', 'علاقة مستويات، وبيعبّر عنها الترتيب الرأسي'],
    ['Enclosure', 'إحاطة العناصر، ومعناها إنها مجموعة واحدة'],
    ['Histogram', 'رسم بيبيّن التكرارات والتوزيع'],
    ['Scatter Plot', 'رسم بيبيّن العلاقة بين متغيرين'],
    ['Plagiarism', 'السرقة العلمية: استخدام شغل غيرك من غير ذكر المصدر'],
    ['Direct Quotation', 'نقل الكلام بالحرف بين علامات تنصيص مع المصدر'],
    ['Paraphrase', 'الفكرة بكلامك وبتركيب جملتك، وبرضه بمصدر'],
    ['Author–date Style', 'استشهاد باسم المؤلف والسنة: [SMITH, 2022, p. 5]'],
    ['DOI / URL', 'الرابط الثابت أو العنوان للمصدر الأونلاين']
  ],

  questions: [
    {
      id: 'L6-E1',
      tag: 'بصمجة L6-7',
      text: 'Readers need the exact response time of eight servers. What should the report show?',
      options: ['A table', 'A tree diagram', 'An icon', 'A pie chart'],
      answer: 0,
      explanation: 'الصح (A): قيم مضبوطة للرجوع ليها ← Table.'
    },
    {
      id: 'L6-E2',
      tag: 'بصمجة L6-7',
      text: 'Which caption is complete and descriptive?',
      options: ['Table. Numbers', 'Table 3.1. Training time of four models on the same dataset', 'Results', 'Table 3.1'],
      answer: 1,
      explanation: 'الصح (B): رقم + عنوان وصفي بيوضح البيانات والظروف.'
    },
    {
      id: 'L6-E3',
      tag: 'بصمجة L6-7',
      text: 'What should you do with a table that has 25 columns when the text discusses three of them?',
      options: [
        'Keep the full table and remove the discussion',
        'Delete the three columns',
        'Print the table across the cover',
        'Keep the three columns in the text and move the full table to an appendix'
      ],
      answer: 3,
      explanation: 'الصح (D): المهم في المتن والباقي في الملحق مع إحالة.'
    },
    {
      id: 'L6-E4',
      tag: 'بصمجة L6-7',
      text: 'A workflow has 15 boxes, tiny text, and unlabeled arrows. Which rule is broken first?',
      options: ['Use at least twenty boxes', 'Place the caption above the figure', 'Avoid overload and keep elements readable', 'Never use a workflow in a report'],
      answer: 2,
      explanation: 'الصح (C): زحمة وخط صغير وأسهم من غير أسماء ← مخالفة قواعد التصميم.'
    },
    {
      id: 'L6-E5',
      tag: 'بصمجة L6-7',
      text: 'Which arrangement and meaning match?',
      options: ['Horizontal placement — cycle', 'Vertical placement — hierarchy', 'Circular placement — hierarchy', 'Enclosure — sequence'],
      answer: 1,
      explanation: 'الصح (B): رأسي ← Hierarchy، أفقي ← Sequence، دائري ← Cycle.'
    },
    {
      id: 'L6-E6',
      tag: 'بصمجة L6-7',
      text: 'Which chart fits accuracy measured after every training epoch?',
      options: ['A line chart', 'A scatter plot of unrelated values', 'A pictogram', 'A pie chart'],
      answer: 0,
      explanation: 'الصح (A): تغير مع الزمن ← Line chart.'
    },
    {
      id: 'L6-E7',
      tag: 'بصمجة L6-7',
      text: 'Which statement about paraphrasing is correct?',
      options: [
        'It needs quotation marks but no citation',
        'It means changing two or three words',
        'It is allowed only for figures',
        'It uses your own wording and still needs a citation'
      ],
      answer: 3,
      explanation: 'الصح (D): كلامك وتركيبك، وبرضه بمصدر.'
    },
    {
      id: 'L6-E8',
      tag: 'بصمجة L6-7',
      text: 'How should a changed version of a borrowed diagram be labelled?',
      options: ['Copied from the Internet', 'Source: my own drawing', 'Adapted from…, followed by the original source', 'It needs no label'],
      answer: 2,
      explanation: 'الصح (C): معدّل ← Adapted from / Based on.'
    },
    {
      id: 'L6-E9',
      tag: 'بصمجة L6-7',
      text: 'Which statement about the reference list is correct?',
      options: [
        'It contains every book you own',
        'It mixes several citation styles',
        'It is placed inside the introduction',
        'It follows the last text chapter and matches the in-text citations'
      ],
      answer: 3,
      explanation: 'الصح (D): بعد آخر فصل نصي، وكل مرجع مستشهد بيه.'
    },
    {
      id: 'L6-E10',
      tag: 'بصمجة L6-7',
      text: 'What does professional reporting combine?',
      options: ['Bright colours and many arrows', 'Long chapters and large tables', 'Clear presentation and transparent evidence', 'Few sources and short titles'],
      answer: 2,
      explanation: 'الصح (C): عرض واضح + دليل شفاف.'
    },
    {
      id: 'L6-M1',
      tag: 'بصمجة إضافية',
      text: 'What is a cell in a table?',
      options: ['A note written under the table', 'The title above the first column', 'The intersection of a row and a column', 'The number of the table'],
      answer: 2,
      explanation: 'الصح (C): الخلية هي تقاطع صف مع عمود.'
    },
    {
      id: 'L6-M2',
      tag: 'بصمجة إضافية',
      text: 'What does “(see Table A.2, p. 45)” do?',
      options: ['It cites an online source', 'It refers readers to a detailed table in an appendix', 'It numbers the second chapter', 'It quotes page 45 of a book'],
      answer: 1,
      explanation: 'الصح (B): إحالة للجدول التفصيلي في الملحق A.'
    },
    {
      id: 'L6-M3',
      tag: 'بصمجة إضافية',
      text: 'Why should exact values remain available in an appendix?',
      options: ['So that the results can be checked', 'So that the caption can be removed', 'So that citations are not needed', 'So that the report looks longer'],
      answer: 0,
      explanation: 'الصح (A): القيم تفضل متاحة علشان النتائج تتراجع.'
    },
    {
      id: 'L6-M4',
      tag: 'بصمجة إضافية',
      text: 'When does a table need a source citation?',
      options: ['When it is placed near the text', 'When it contains percentages', 'When it has more than two rows', 'When it is borrowed or adapted'],
      answer: 3,
      explanation: 'الصح (D): المنقول أو المعدّل لازم مصدره يتكتب.'
    },
    {
      id: 'L6-M5',
      tag: 'بصمجة إضافية',
      text: 'What is the main rule about numbering tables?',
      options: ['Use a new system in every chapter', 'Write the numbers by hand after printing', 'Choose one system and apply it consistently', 'Number only the largest tables'],
      answer: 2,
      explanation: 'الصح (C): اختار نظام واحد والتزم بيه.'
    },
    {
      id: 'L6-M6',
      tag: 'بصمجة إضافية',
      text: 'What is the advantage of automatic numbering?',
      options: [
        'It removes the need for cross-references',
        'It checks whether the data is correct',
        'It writes the table titles for you',
        'It prevents errors when tables are added, removed, or moved'
      ],
      answer: 3,
      explanation: 'الصح (D): الترقيم التلقائي بيمنع الأخطاء عند الإضافة أو الحذف أو النقل.'
    },
    {
      id: 'L6-M7',
      tag: 'بصمجة إضافية',
      text: 'Which feature makes a table easier to read?',
      options: ['Clear headings, units, and abbreviations', 'A different font in each row', 'As many columns as possible', 'Decorative borders around every cell'],
      answer: 0,
      explanation: 'الصح (A): الرؤوس والوحدات والاختصارات الواضحة بتسهّل القراءة.'
    },
    {
      id: 'L6-M8',
      tag: 'بصمجة إضافية',
      text: 'What should the text around a table tell the reader?',
      options: ['Why tables are difficult', 'What to look for in the table', 'How long it took to draw it', 'Which printer was used'],
      answer: 1,
      explanation: 'الصح (B): متحطش جدول من غير ما تقول للقارئ يدور على إيه.'
    },
    {
      id: 'L6-M9',
      tag: 'بصمجة إضافية',
      text: 'Three models are compared in a table. What makes the comparison fair?',
      options: ['The same measures and the same test dataset', 'Different measures for each model', 'A longer title for the best model', 'A colour for each model'],
      answer: 0,
      explanation: 'الصح (A): نفس المقاييس وعلى نفس بيانات الاختبار.'
    },
    {
      id: 'L6-M10',
      tag: 'بصمجة إضافية',
      text: 'What are the three functions of figures?',
      options: [
        'Number chapters, list sources, show dates',
        'Fill pages, add colour, replace text',
        'Simplify reality, explain abstract ideas, create associations',
        'Quote, paraphrase, and summarize'
      ],
      answer: 2,
      explanation: 'الصح (C): تبسيط الواقع، شرح الأفكار المجردة، وخلق ارتباطات.'
    },
    {
      id: 'L6-M11',
      tag: 'بصمجة إضافية',
      text: 'Which function does a technical sketch or block diagram serve?',
      options: ['Create associations', 'Simplify reality', 'Show citations', 'Replace the conclusion'],
      answer: 1,
      explanation: 'الصح (B): Maps, block diagrams, flowcharts, sketches → Simplify reality.'
    },
    {
      id: 'L6-M12',
      tag: 'بصمجة إضافية',
      text: 'What does enclosing several elements in one frame suggest?',
      options: ['They happen one after another', 'They come from different sources', 'They are less important', 'They belong to one group'],
      answer: 3,
      explanation: 'الصح (D): Enclosure → Inclusion or grouping.'
    },
    {
      id: 'L6-M13',
      tag: 'بصمجة إضافية',
      text: 'What happens when too many details are highlighted?',
      options: ['The figure becomes easier to read', 'The figure becomes a table', 'The caption is no longer needed', 'The emphasis is cancelled'],
      answer: 3,
      explanation: 'الصح (D): لو أبرزت كل حاجة يبقى مبرزتش حاجة.'
    },
    {
      id: 'L6-M14',
      tag: 'بصمجة إضافية',
      text: 'How should arrows be used in a figure?',
      options: ['With one clear and consistent meaning', 'As decoration in empty areas', 'With a different meaning in each corner', 'Only in the reference list'],
      answer: 0,
      explanation: 'الصح (A): كل نوع عنصر ليه معنى واحد ثابت، والأسهم كمان.'
    },
    {
      id: 'L6-M15',
      tag: 'بصمجة إضافية',
      text: 'Where may the title of a figure be placed in a presentation?',
      options: ["Only in the speaker's notes", 'Above the figure for visibility', 'On the last slide', 'Inside the reference list'],
      answer: 1,
      explanation: 'الصح (B): في العرض ممكن العنوان يبقى فوق الشكل علشان يبان.'
    },
    {
      id: 'L6-M16',
      tag: 'بصمجة إضافية',
      text: 'Which sentence introduces a figure well?',
      options: [
        'See the picture.',
        'Here is Figure 4 without any comment.',
        'The system has four stages, from preprocessing to evaluation. Figure 4 summarizes this workflow.',
        'The figure is below.'
      ],
      answer: 2,
      explanation: 'الصح (C): تمهيد فيه سياق + رقم الشكل + بيوضح إيه.'
    },
    {
      id: 'L6-M17',
      tag: 'بصمجة إضافية',
      text: 'Which chart should compare the number of students in five departments?',
      options: ['A flowchart', 'A line chart', 'A column or bar chart', 'A scatter plot'],
      answer: 2,
      explanation: 'الصح (C): مقارنة تصنيفات ← Column / Bar chart.'
    },
    {
      id: 'L6-M18',
      tag: 'بصمجة إضافية',
      text: 'When is a pie chart suitable?',
      options: ['For trends over many years', 'For proportions with only a few categories', 'For the relationship between two variables', 'For exact lookup of many values'],
      answer: 1,
      explanation: 'الصح (B): النِسَب ولعدد قليل من التصنيفات ← Pie chart.'
    },
    {
      id: 'L6-M19',
      tag: 'بصمجة إضافية',
      text: 'Which chart shows how often values occur in each range?',
      options: ['A histogram', 'A pie chart', 'A pictogram', 'A tree diagram'],
      answer: 0,
      explanation: 'الصح (A): التكرارات والتوزيع ← Histogram.'
    },
    {
      id: 'L6-M20',
      tag: 'بصمجة إضافية',
      text: 'How should time normally run on a chart?',
      options: [
        'From right to left on the horizontal axis',
        'In a circle around the chart',
        'From top to bottom on the vertical axis',
        'From left to right on the horizontal axis'
      ],
      answer: 3,
      explanation: 'الصح (D): الوقت من الشمال لليمين على المحور الأفقي.'
    },
    {
      id: 'L6-M21',
      tag: 'بصمجة إضافية',
      text: 'Which practice can mislead readers?',
      options: ['Naming each data series', 'Using a clear title', 'Labelling the axes with units', 'Manipulating the scale or cropping the chart'],
      answer: 3,
      explanation: 'الصح (D): اللعب في الـ Scale أو القص بيغيّر الرسالة.'
    },
    {
      id: 'L6-M22',
      tag: 'بصمجة إضافية',
      text: 'Which reason for citing sources helps readers check your facts?',
      options: ['They can verify facts and find the original source', 'They can read a shorter report', 'They can skip the reference list', 'They can change the conclusions'],
      answer: 0,
      explanation: 'الصح (A): الاستشهاد بيخلي القارئ يراجع ويوصل للأصل.'
    },
    {
      id: 'L6-M23',
      tag: 'بصمجة إضافية',
      text: 'Which of the following must be cited?',
      options: ['Your own measurement from the experiment', 'The title of your report', 'A statistic taken from a published study', 'The page numbers of your chapters'],
      answer: 2,
      explanation: 'الصح (C): أي رقم أو حقيقة منقولة لازم مصدرها.'
    },
    {
      id: 'L6-M24',
      tag: 'بصمجة إضافية',
      text: 'Which is a correct direct quotation?',
      options: [
        'Accuracy depends on data quality [no source].',
        '“Accuracy depends on data quality” [4, p. 12].',
        'Accuracy depends on data quality.',
        'Accuracy, as everyone knows, depends on data.'
      ],
      answer: 1,
      explanation: 'الصح (B): علامات تنصيص + المصدر + رقم الصفحة.'
    },
    {
      id: 'L6-M25',
      tag: 'بصمجة إضافية',
      text: 'Why is changing only a few words of a sentence a weak paraphrase?',
      options: ['The wording is still nearly the same', 'The sentence becomes too long', 'The source is no longer online', 'The citation style changes'],
      answer: 0,
      explanation: 'الصح (A): لازم كلامك وتركيب جملتك، مش تبديل كام كلمة.'
    },
    {
      id: 'L6-M26',
      tag: 'بصمجة إضافية',
      text: 'Which citation follows the author–date style?',
      options: ['(see Figure 3)', '[SMITH, 2022, p. 5]', '[12, p. 5]', 'A superscript number'],
      answer: 1,
      explanation: 'الصح (B): Author–date: اسم المؤلف والسنة.'
    },
    {
      id: 'L6-M27',
      tag: 'بصمجة إضافية',
      text: 'Where should a citation NOT be placed?',
      options: ['In the caption of a borrowed figure', 'Near the claim it supports', 'At the end of a quoted sentence', 'Directly after a heading'],
      answer: 3,
      explanation: 'الصح (D): الاستشهاد بعد العنوان مباشرة مش بيوضح تبع أنهي جملة.'
    },
    {
      id: 'L6-M28',
      tag: 'بصمجة إضافية',
      text: 'A figure is copied without any change. How should its caption name the source?',
      options: ['Based on common knowledge', 'Drawn by the student', 'Source: Smith, 2022, p. 5', 'Adapted from Smith, 2022'],
      answer: 2,
      explanation: 'الصح (C): منقول زي ما هو ← Source، ومعدّل ← Adapted from.'
    },
    {
      id: 'L6-M29',
      tag: 'بصمجة إضافية',
      text: 'Why should you save relevant web material while researching?',
      options: ['Because figures cannot be cited', 'Because web pages have no authors', 'Because URLs are not allowed in reports', 'Because web content can change'],
      answer: 3,
      explanation: 'الصح (D): محتوى الويب بيتغير، فاحفظ المادة وبياناتها.'
    },
    {
      id: 'L6-M30',
      tag: 'بصمجة إضافية',
      text: 'The report lists five references, but only two are cited. What should you do?',
      options: ['Leave the list as it is', 'Remove the uncited ones or cite them where relevant', 'Move the list before the introduction', 'Add five more references'],
      answer: 1,
      explanation: 'الصح (B): كل مرجع في القايمة لازم يكون مستشهد بيه.'
    }
  ]
};
