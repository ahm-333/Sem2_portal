/* Computer Graphics: the slide lessons and their problems labs. */
window.KernalStudy.startLesson({
  courseId: 'computer-graphics',
  courseName: 'Computer Graphics',
  path: 'study/cg/lesson.html',
  storagePrefix: 'sem2_cg',
  lectures: ['1', '2', '3', '4', '6', '7', '11', '12', '13', '8', '9', '10'],
  dataFor(id) {
    const labs = {
      'transform-2d-lab.js': ['6', '7', '8', '11', '12', '13'],
      'transform-3d-lab.js': ['9', '10']
    };
    return [`data/lec-${id}.js`, ...Object.keys(labs).filter(lab => labs[lab].includes(id))];
  },
  lessonFor: id => window.CG_SLIDE_LESSONS?.[id],
  problemLabFor: id => window.CG_PROBLEM_LABS?.[id],
  printLabel: () => 'KERNAL · COMPUTER GRAPHICS · CS222',
  labels: {
    overview: slide => `الفكرة الأساسية — سلايد ${slide.num}`,
    easyGuide: 'تبسيط الفكرة بالأرقام',
    matrices: 'عرض المصفوفات بشكل منظم',
    points: slide => `تفصيل سطور سلايد ${slide.num} خطوة بخطوة`,
    depth: 'عمق في الشرح',
    depthHint: 'اضغط للتفاصيل',
    exam: slide => `موضع سؤال في الامتحان — سلايد ${slide.num}`,
    examFocus: slide => `تركيز الامتحان في شريحة ${slide.num}`
  },
  arrange: ({overview, easyGuide, matrices, points, notebook, depth, exam, question}) =>
    [overview, easyGuide, matrices, points, notebook, depth, exam, question].join('')
});
