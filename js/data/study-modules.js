/* Every study page that explains a lecture, with the stable key used by saved progress.
 *
 * url      the lesson page itself
 * pages    other pages of the same lecture, named by the action that opens them
 * aliases  older addresses of the same lesson
 */
(function (root) {
  'use strict';

  const modules = [];

  function add(courseId, type, id, title, url, extra = {}) {
    modules.push({key: JSON.stringify([courseId, type, String(id)]), courseId, type, id, title, url, ...extra});
  }

  function addSlideLesson(courseId, folder, {lecture, lesson = lecture, title, quiz, codes, aliases}) {
    const url = `study/${folder}/lesson.html?lecture=${lesson}`;
    add(courseId, 'lecture', lecture, title, url, {
      slides: true,
      pages: {
        'standalone-study': url,
        ...(quiz ? {'chapter-quiz': `study/${folder}/quiz.html?chapter=${quiz}`} : {}),
        ...(codes ? {'code-guide': `study/${folder}/codes.html?lecture=${codes}`} : {})
      },
      ...(aliases ? {aliases} : {})
    });
  }

  // [course lecture id, lesson number]. Ids never change, because saved progress uses them:
  // the trees lecture kept id 7 when it became lecture 6.
  [
    [1, 1, 'Lecture 1: Arrays & Templates', 'study/ds/lecture-1.html'],
    [2, 2, 'Lecture 2: Linked Lists', 'study/ds/lecture-2.html'],
    [3, 3, 'Lecture 3: Recursion', 'study/ds/lecture-3.html'],
    [4, 4, 'Lecture 4: Stacks', 'study/ds/lecture-4.html'],
    [5, 5, 'Lecture 5: Queues'],
    [7, 6, 'Lecture 6: Trees', 'study/ds/lecture-7.html'],
    [8, 7, 'Lecture 7: Graphs'],
    [9, 8, 'Lecture 8: Searching'],
    [10, 9, 'Lecture 9: Sorting']
  ].forEach(([lecture, lesson, title, earlierPage]) => addSlideLesson('data-structure', 'ds', {
    lecture,
    lesson,
    title: `Data Structures · ${title}`,
    quiz: lesson,
    codes: lesson,
    aliases: earlierPage ? [earlierPage] : undefined
  }));

  [
    [1, 'Lecture 1: Introduction & Imaging Systems', 1, 'study/cg/chapter-1.html'],
    [2, 'Lecture 2: Basic Concepts, Primitives & Color', 2, 'study/cg/chapter-2.html'],
    [3, 'Lecture 3: Output Primitives & Bresenham Line', 3, 'study/cg/chapter-3.html'],
    [4, 'Lecture 4: Midpoint Circle Algorithm', 4],
    [6, 'Lecture 6: 2D Transformations #1 (Translation & Rotation)', 6],
    [7, 'Lecture 7: 2D Transformations #2 (Scaling, Composite & Reflection)'],
    [11, 'Lecture 11 (Ch4 #3): 2D Numerical Examples & Exercises'],
    [12, 'Lecture 12 (Ch4 #4): Pivot Rotation, Fixed & Directional Scaling'],
    [13, 'Lecture 13 (Ch4 #5): Combined T·R·S & Origin/Point Reflection'],
    [8, 'Lecture 8: 2D Transformations Numerical Examples'],
    [9, 'Lecture 9: 3D Transformations #1 (4x4 Matrices)'],
    [10, 'Lecture 10: 3D Transformations #2 (Y/Z Rotation, Shear & Composite)', 7]
  ].forEach(([lecture, title, quiz, earlierPage]) => addSlideLesson('computer-graphics', 'cg', {
    lecture,
    title: `Computer Graphics · ${title}`,
    quiz,
    aliases: earlierPage ? [earlierPage] : undefined
  }));

  add('database-systems', 'lecture', 2, 'Database · Chapter 1', 'study/db/lesson.html?lecture=2', {aliases: ['study/db/chapter-1.html']});
  add('database-systems', 'lecture', 3, 'Database · Chapter 2', 'study/db/lesson.html?lecture=3', {aliases: ['study/db/chapter-2.html']});
  add('computer-architecture', 'lecture', 1, 'Chapter 1 · Basic Concepts and Computer Evolution',
    'study/arch/lesson.html?lecture=1', {
      pages: {'standalone-study': 'study/arch/lesson.html?lecture=1', 'chapter-quiz': 'study/arch/quiz.html?chapter=1'}
    });
  addSlideLesson('computer-architecture', 'arch', {
    lecture: 2, title: 'Chapter 3 · Computer Function and Interconnection · Sections 3.1–3.4', quiz: 3
  });
  for (const [lecture, quiz, title] of [
    [3, 4, 'Chapter 4 · Cache Memory'], [4, 5, 'Chapter 5 · Internal Memory'],
    [5, 7, 'Chapter 7 · Input/Output'], [6, 14, 'Chapter 14 · Processor Structure and Function'],
    [7, 20, 'Chapter 20 · Control Unit Operation'],
    [8, 10, 'Chapter 10 · Computer Arithmetic']
  ]) {
    addSlideLesson('computer-architecture', 'arch', {lecture, quiz, title,
      ...(lecture === 5 ? {aliases: ['study/arch/chapter-7.html']} : {})});
  }

  // The course has no lecture 5 of its own: its fifth and sixth lessons belong to lectures 6 and 7 of the course list.
  [
    [1, 1, 'Technical Communication & Intro to Technical Reports'],
    [2, 2, 'Planning, Task Analysis & Creating Titles'],
    [3, 3, 'Structure: The Backbone of the Report'],
    [4, 4, 'Parts of a Technical Report (ISO 7144 & 1086)'],
    [6, 5, 'Collecting and Ordering the Material'],
    [7, 6, 'Tables, Figures, Citations & References']
  ].forEach(([lecture, lesson, title]) => {
    const url = `study/rw/lesson.html?lecture=${lesson}`;
    add('report-writing', 'lecture', lecture, `Report Writing · ${title}`, url, {
      pages: {'standalone-study': url, 'chapter-quiz': `${url}&tab=questions`}
    });
  });

  [
    'Computer-system roles', 'Computer startup', 'I/O and interrupts', 'Memory, storage and caching',
    'Processors, cores and clusters', 'Multiprogramming and time sharing', 'Modes, protection and timers',
    'Resource management overview', 'Operating-system services', 'APIs, system calls and parameters',
    'Historical execution models', 'Operating-system organizations', 'Programs, processes and memory',
    'Process states and context switching', 'Threads and Linux representation', 'Scheduling queues and schedulers',
    'Historical mobile multitasking', 'Process creation and termination', 'Cooperation and IPC'
  ].forEach((title, index) => {
    const id = `os-${String(index + 1).padStart(2, '0')}`;
    add('operating-system', 'theory-resource', id, `${id.toUpperCase()} · ${title}`, `education-preview/os/index.html?unit=${id}`);
  });

  root.PortalStudyModules = modules;
  if (typeof module !== 'undefined' && module.exports) module.exports = modules;
})(typeof window !== 'undefined' ? window : globalThis);
