/* Data Structures: the slide lessons with their code cards and step-by-step visualizers. */
(function () {
  'use strict';

  const {codeCards, startLesson} = window.KernalStudy;
  const LECTURES = {
    1: 'المحاضرة 1: مقدمة هياكل البيانات والمصفوفات والقوالب',
    2: 'المحاضرة 2: القوائم المتصلة (Linked Lists)',
    3: 'المحاضرة 3: الاستدعاء الذاتي (Recursion)',
    4: 'المحاضرة 4: المكدس (Stacks) وتطبيقاته',
    5: 'المحاضرة 5: الطوابير (Queues & PQ) وحاويات STL',
    6: 'المحاضرة 6: الأشجار وأشجار البحث الثنائية (Trees & BST)',
    7: 'المحاضرة 7: الرسوم البيانية (Graphs)',
    8: 'المحاضرة 8: خوارزميات البحث (Searching)',
    9: 'المحاضرة 9: خوارزميات الترتيب (Sorting)'
  };
  const VISUALIZERS = {
    'll-visualizer.js': ['2'],
    'ds-visualizers.js': ['1', '3', '4', '5', '6', '7', '8', '9']
  };

  const visualizer = (lesson, slide) =>
    (window.DS_LL_VISUALIZER?.forSlide(lesson.id, slide.num) || '') + (window.DS_VISUALIZERS?.forSlide(lesson.id, slide.num) || '');
  const group = html => (html ? `<div class="ds-sec-slot">${html}</div>` : '');

  startLesson({
    courseId: 'data-structure',
    courseName: 'Data Structures',
    path: 'study/ds/lesson.html',
    storagePrefix: 'sem2_ds',
    lectures: Object.keys(LECTURES),
    lectureTitles: LECTURES,
    dataFor: id => [`data/lec-${id}.js`, ...Object.keys(VISUALIZERS).filter(file => VISUALIZERS[file].includes(id))],
    lessonFor: id => window.DS_SLIDE_LESSONS?.[id],
    printLabel: lesson => `KERNAL · DATA STRUCTURES · ${lesson.badgeCode}`,
    // C++ pieces such as ptr->next, std::stack and arr[i] read like formulas.
    isCodeFormula: value => /[=+^²³≤≥<>·/√Δ±→]|_[0-9a-zA-Z]|\([^)]*,[^)]*\)|->|::|\[[^\]]*\]/.test(value),
    labels: {
      overview: slide => `شرح ${slide.title}`,
      easyGuide: 'تبسيط الفكرة خطوة بخطوة',
      matrices: 'عرض جدولي منظم',
      points: slide => `تفصيل ${slide.title}`,
      depth: 'شرح عام وفهم أعمق',
      depthHint: 'اضغط للطي/الفتح',
      exam: slide => `موضع سؤال في الامتحان — ${slide.title}`,
      examFocus: slide => `تركيز الامتحان — ${slide.title}`
    },
    arrange: ({overview, easyGuide, matrices, points, notebook, depth, exam, question}, slide, lesson) => [
      group(overview + easyGuide + visualizer(lesson, slide) + depth + points),
      group(codeCards.codeHtml(slide) + codeCards.complexityHtml(slide.complexity) + matrices),
      group(notebook),
      group(exam + question)
    ].join(''),
    onClick: codeCards.handleClick
  });
})();
