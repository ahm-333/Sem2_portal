/* A source-aware bank: the same number in the book and the sheet may mean different things. */
(function () {
  'use strict';

  const esc = window.PortalUI.escapeHtml;
  const {page} = window.KernalStudy;
  const files = ['data/lec-1.js', 'data/quizzes.js', 'data/lec-2.js', 'data/assigned-chapters.js', 'data/lec-8.js', 'data/question-supplement.js','data/scoped-practice.js'];
  const key = 'sem2_arch_question_bank_bookmarks';
  const stored = page?.readJson(key, []);
  const saved = new Set(Array.isArray(stored) ? stored : []);
  const sources = [
    ['doctor', 'شيت الدكتور'], ['mid', 'ميد السنة'], ['archive', 'امتحانات سابقة'],
    ['practice', 'تدريب من إعدادنا'], ['review', 'مراجعة الكتاب'],
    ['external', 'بنك طارق نجم · المقرر'], ['textbook', 'تطبيق على الكتاب'], ['exam-variant', 'تطبيق على امتحان']
  ];
  const filters = [
    ...sources.map(([group, label]) => [group, label, question => question.group === group]),
    ['mcq', 'اختيار', question => question.options?.length === 4],
    ['tf', 'صح وغلط', question => question.type === 'tf'],
    ['written', 'كتابي', question => question.type === 'essay'],
    ['saved', 'المحفوظ', question => saved.has(question.id)]
  ];
  const byTopic = id => (id ? (window.ARCH_SLIDE_LESSONS?.[id]?.topics || []) : Object.values(window.ARCH_SLIDE_LESSONS || {}).flatMap(lesson => lesson.topics)).map(topic =>
    [`topic-${topic.id}`, topic.title, q => topic.practice.includes(q.id) || q.topicId === topic.id]);
  const info = {
    archive: 'أسئلة مرتبطة بالفصل الأول بس من نماذج سابقة. كل سؤال عليه سنة الورقة ورقمه، والصياغة منقّحة للقراءة.',
    practice: 'الأسئلة دي تدريب من إعدادنا على محتوى الفصل الأول، مش أسئلة امتحانات سابقة.',
    all: 'الفصل الأول فقط. الترقيم مستقل لكل مصدر، وفيه أسئلة مشتركة بين الشيت والكتاب.',
    doctor: 'اكتب إجابة قصيرة بالإنجليزي، وبعدين قارنها بالإجابة المقترحة. دي صياغة للمراجعة، مش نموذج تصحيح رسمي.',
    mid: 'الأسئلة الأربعة الخاصة بالفصل الأول من صور الميد، بنفس ترتيب الاختيارات.',
    review: 'أسئلة صفحة ٤٢. أول ستة زي الشيت، لكن رقم ١٫٧ هنا عن قانون مور.',
    wrong: 'هنا الأسئلة اللي محتاجة مراجعة تاني.'
  };

  function filterBar({filter, shown, questionsIn, isAnswered, isRight, pack}) {
    if (pack.kind) {
      const all = questionsIn('all');
      const earned = pack.isMock ? all.reduce((total, i) => total + (isAnswered(i) && isRight(i) ? pack.questions[i].points : 0), 0) : 0;
      const score = pack.isMock ? `<strong>درجتك لحدّ دلوقتي: <bdi>${earned}/60</bdi> · الكتابي تصحيح ذاتي</strong>` : '';
      const options = [['all','كل الورقة'], ['included','المقرر بس'], ['excluded','✕ مش معانا'], ['mcq','اختيار'], ['tf','صح وغلط'], ['essay','كتابي'], ['wrong','أخطائي']];
      return `<nav class="arch-actions arch-filters" aria-label="عرض أسئلة الامتحان">${options.map(([id,label]) => {
        const count = questionsIn(id).length;
        if (!count && id !== 'all') return '';
        return `<button type="button" data-qz-filter="${id}" aria-pressed="${filter === id}">${esc(label)} <bdi>${count}</bdi></button>`;
      }).join('')}</nav><div class="arch-filter-caption"><span>${esc(pack.sourceNotice)}</span>
        ${score}${pack.sourceUrl ? `<a href="${esc(pack.sourceUrl)}" target="_blank" rel="noopener">صور الورقة الأصلية ↗</a>` : ''}</div>`;
    }
    const picks = [['all', 'الكل'], ...filters, ['wrong', 'أخطائي']];
    const topicChoices = byTopic(pack.lectureId || '1');
    const help = pack.id === '3' ? {
      all: 'Chapter 3 · Sections 3.1–3.4. كل سؤال عليه مصدره.',
      doctor: 'دي الأسئلة الـ11 بتوع شيت 3. في 3.8 و3.9 تقدر تفتح خطوات الحل كاملة.',
      mid: 'الأسئلة المرتبطة بالجزء ده من صور ميد السنة. سؤال الـIndirect مشترك مع 14.4.',
      archive: 'دي أسئلة مرتبطة بالمقرر من ورق قديم، بصياغة منقّحة. لو السنة مش ظاهرة بنقول كده.',
      practice: 'تدريب من إعدادنا على المقرر، مش أسئلة امتحان منسوبة للدكتور.'
    } : pack.id === '1' ? info : pack.id === '10' ? {all: '10.4 Only + المطلوب صراحة في تعليق 7 نوفمبر. الأسئلة الخمسة للدكتور معزولة عن الورق القديم والتدريب.', archive: 'أسئلة من الامتحانات القديمة عن التمثيل العائم. العدد الحقيقي غير الحقل المخزّن.'} : {
      all: pack.kicker, doctor: 'كل بنود شيت الدكتور للفصل ده بأرقامها الأصلية.',
      mid: 'أسئلة من صور ميد السنة مرتبطة بالجزء ده.', archive: 'أسئلة من الفاينل أو الورق السابق؛ كل سؤال عليه المصدر.',
      practice: 'تدريب من إعدادنا؛ مش منسوب للدكتور.'
    };
    const selected = topicChoices.find(([id]) => id === filter);
    const answered = shown.filter(isAnswered).length;
    const correct = shown.filter(i => isAnswered(i) && isRight(i)).length;
    return `
      <nav class="arch-actions arch-filters" aria-label="مصدر الأسئلة">
        ${picks.map(([id, label]) => {
          const count = questionsIn(id).length;
          if (!count && !['all', 'wrong'].includes(id)) return '';
          return `<button type="button" data-qz-filter="${id}" aria-pressed="${id === filter}">${label} <bdi>${count}</bdi></button>`;
        }).join('')}
        <select class="arch-topic-filter" data-menu="filter" aria-label="تدريب حسب الموضوع" dir="ltr" lang="en">
          <option value="all">${selected ? 'All topics' : 'Choose a topic'}</option>
          ${topicChoices.map(([id, title]) => `<option value="${id}" ${id === filter ? 'selected' : ''}>${esc(title)} (${questionsIn(id).length})</option>`).join('')}
        </select>
      </nav>
      <div class="arch-filter-caption">
        <strong>حليت <bdi>${answered}/${shown.length}</bdi> · صح ${correct}</strong>
        ${selected ? `<bdi dir="ltr" lang="en">${esc(selected[1])}</bdi>` : `<span>${esc(help[filter] || '')}</span>`}
        ${filter === 'review' && pack.id === '1' ? `<a href="../../${esc(window.ARCH_SLIDE_LESSONS['1'].bookPath)}#page=42" target="_blank" rel="noopener">افتح الأصل ↗</a>` : ''}
      </div>`;
  }

  const questionFigures = (question, revealed) => window.COAVisuals.question(question, revealed);
  function promptHtml(question, revealed) {
    if (question.examId) return `<p class="cg-qz-prompt" dir="ltr" lang="en">${esc(question.q)}</p>${questionFigures(question,revealed)}
      <div class="arch-question-tools" dir="rtl">${question.sourcePage ? `<a href="../../materials/arch/COA_Mid2026_FinalDec2025_Sources.pdf#page=${question.sourcePage}" target="_blank" rel="noopener">شوف الأصل ↗</a>` : ''}
      ${question.studyUrl ? `<a href="${esc(question.studyUrl)}">افهمها في الشرح</a>` : ''}</div>`;
    const chosen = saved.has(question.id);
    const lecture = question.lectureId || (question.id.startsWith('c3-') ? '2' : '1');
    return `<p class="cg-qz-prompt" lang="en" dir="ltr">${esc(question.q)}</p>${questionFigures(question,revealed)}
      <div class="arch-question-tools">
        <button type="button" data-save-question="${esc(question.id)}" aria-pressed="${chosen}">${chosen ? '★ محفوظ' : '☆ احفظ للمراجعة'}</button>
        <a href="lesson.html?lecture=${lecture}#${question.topicId}">افهم الفكرة</a>
        ${question.sourceUrl ? `<a href="${esc(question.externalUrl || ('../../'+question.sourceUrl))}" target="_blank" rel="noopener">المصدر أو موضع الفكرة ↗</a>` : ''}
        ${question.examLink ? `<a href="${esc(question.examLink)}">افتح نفس السؤال في الورقة</a>` : ''}
        ${question.workedId ? `<a href="lesson.html?lecture=${lecture}#${esc(question.workedId)}">الحل خطوة بخطوة</a>` : ''}
      </div>
      ${!revealed && question.hint ? `<details class="arch-hint arch-ar"><summary>محتاج تلميح؟</summary><p>${esc(question.hint)}</p></details>` : ''}`;
  }

  function solutionHtml(question, tableHtml) {
    return `<ol class="cg-qz-model-lines" lang="en" dir="ltr">${question.modelAnswerEn.map(line => `<li>${esc(line)}</li>`).join('')}</ol>${tableHtml}
      ${question.keywords ? `<p class="arch-keywords" lang="en" dir="ltr"><b>Key terms:</b> ${esc(question.keywords)}</p>` : ''}`;
  }

  function onClick(event, {render, setFilter}) {
    const button = event.target.closest('[data-save-question]');
    if (!button) return;
    const id = button.dataset.saveQuestion;
    if (saved.has(id)) saved.delete(id);
    else saved.add(id);
    page.writeJson(key, [...saved]);
    if (!saved.size && document.querySelector('[data-qz-filter="saved"][aria-pressed="true"]')) setFilter('all');
    else render();
    document.querySelector(`[data-save-question="${id}"]`)?.focus({preventScroll: true});
  }

  window.COAVisuals?.enable(document.getElementById('cg-quiz-main'));
  window.KernalStudy.startQuiz({
    courseId: 'computer-architecture', courseName: 'معمارية الحاسب', path: 'study/arch/quiz.html',
    storagePrefix: 'sem2_arch', chapterStore: 'chapter_quiz_v3',
    chapters: {order: ['1','3','4','5','7','10','14','20'], files, packs: () => { window.COAQuestionSupplement?.mount(); window.COAExternalPractice?.mount(); return window.ARCH_CHAPTER_QUIZZES; }},
    exams: {order: ['mid-2026','final-dec-2025','practice-40'], files: ['data/past-exams.js'],
      packs: () => window.ARCH_PAST_EXAMS, groupFor: pack => pack.isMock ? 'practice' : 'original'},
    addressableExamQuestions: true,
    labels: {
      essayHint: 'Write short phrases in English…', essayFilter: 'كتابي ومسائل',
      essayLegend: 'كتابي', noMistakes: 'مفيش أخطاء لحد دلوقتي'
    },
    confirmReset: 'تصفير إجابات ومسودات الشابتر ده؟ هتفضل الأسئلة المحفوظة موجودة.',
    get chapterFilters() {
      return [...filters, ...byTopic()];
    },
    filterBar, saveDrafts: true, printSelection: true,
    promptHtml, optionHtml: esc, solutionHtml, onClick,
    linksFor: (pack, isExam) => pack.isMock ? [
      ['../../subject.html?id=computer-architecture&tab=summaries','book-marked','راجع الفصول'],
      ['../../subject.html?id=computer-architecture&tab=quizzes&view=quizzes','list-checks','كويزات الشابترات']
    ] : isExam ? [
      [pack.sourceUrl, 'file-text', 'صور الورقة الأصلية'],
      ['../../subject.html?id=computer-architecture&tab=quizzes&view=exams', 'files', 'باقي الامتحانات']
    ] : [
      [pack.summaryUrl, 'book-marked', 'ملخص الفصل'], [pack.lessonUrl, 'columns-2', 'شرح الفصل']
    ]
  });
})();
