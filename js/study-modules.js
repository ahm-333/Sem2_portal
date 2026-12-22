/* Stable identities for the available, local study lessons. */
(function (root) {
  'use strict';
  const modules = [];
  function add(courseId, type, id, title, url, aliases) {
    const entry = {key: JSON.stringify([courseId, type, String(id)]), courseId, type, id, title, url};
    if (Array.isArray(aliases) && aliases.length) entry.aliases = aliases.slice();
    modules.push(entry);
  }
  add('data-structure', 'lecture', 1, 'Data Structures · Lecture 1', 'study/ds/lecture-1.html');
  add('data-structure', 'lecture', 2, 'Data Structures · Lecture 2', 'study/ds/lecture-2.html');
  add('data-structure', 'lecture', 3, 'Data Structures · Lecture 3', 'study/ds/lecture-3.html');
  add('data-structure', 'lecture', 4, 'Data Structures · Lecture 4: Stacks', 'study/ds/lecture-4.html');
  add('data-structure', 'lecture', 7, 'Data Structures · Lecture 7: Trees', 'study/ds/lecture-7.html');
  add('computer-graphics', 'lecture', 1, 'Computer Graphics · Lecture 1: Introduction & Imaging Systems', 'study/cg/lesson.html?lecture=1', ['study/cg/chapter-1.html']);
  add('computer-graphics', 'lecture', 2, 'Computer Graphics · Lecture 2: Basic Concepts, Primitives & Color', 'study/cg/lesson.html?lecture=2', ['study/cg/chapter-2.html']);
  add('computer-graphics', 'lecture', 3, 'Computer Graphics · Lecture 3: Output Primitives & Bresenham Line', 'study/cg/lesson.html?lecture=3', ['study/cg/chapter-3.html']);
  add('computer-graphics', 'lecture', 4, 'Computer Graphics · Lecture 4: Midpoint Circle Algorithm', 'study/cg/lesson.html?lecture=4');
  add('computer-graphics', 'lecture', 6, 'Computer Graphics · Lecture 6: 2D Transformations #1 (Translation & Rotation)', 'study/cg/lesson.html?lecture=6');
  add('computer-graphics', 'lecture', 7, 'Computer Graphics · Lecture 7: 2D Transformations #2 (Scaling, Composite & Reflection)', 'study/cg/lesson.html?lecture=7');
  add('computer-graphics', 'lecture', 11, 'Computer Graphics · Lecture 11 (Ch4 #3): 2D Numerical Examples & Exercises', 'study/cg/lesson.html?lecture=11');
  add('computer-graphics', 'lecture', 12, 'Computer Graphics · Lecture 12 (Ch4 #4): Pivot Rotation, Fixed & Directional Scaling', 'study/cg/lesson.html?lecture=12');
  add('computer-graphics', 'lecture', 13, 'Computer Graphics · Lecture 13 (Ch4 #5): Combined T·R·S & Origin/Point Reflection', 'study/cg/lesson.html?lecture=13');
  add('computer-graphics', 'lecture', 8, 'Computer Graphics · Lecture 8: 2D Transformations Numerical Examples', 'study/cg/lesson.html?lecture=8');
  add('computer-graphics', 'lecture', 9, 'Computer Graphics · Lecture 9: 3D Transformations #1 (4x4 Matrices)', 'study/cg/lesson.html?lecture=9');
  add('computer-graphics', 'lecture', 10, 'Computer Graphics · Lecture 10: 3D Transformations #2 (Y/Z Rotation, Shear & Composite)', 'study/cg/lesson.html?lecture=10');
  add('database-systems', 'lecture', 2, 'Database · Chapter 1', 'study/db/lesson.html?lecture=2', ['study/db/chapter-1.html']);
  add('database-systems', 'lecture', 3, 'Database · Chapter 2', 'study/db/lesson.html?lecture=3', ['study/db/chapter-2.html']);
  add('computer-architecture', 'lecture', 5, 'Input / Output & DMA', 'study/arch/chapter-7.html');
  const units = ['Computer-system roles', 'Computer startup', 'I/O and interrupts', 'Memory, storage and caching', 'Processors, cores and clusters', 'Multiprogramming and time sharing', 'Modes, protection and timers', 'Resource management overview', 'Operating-system services', 'APIs, system calls and parameters', 'Historical execution models', 'Operating-system organizations', 'Programs, processes and memory', 'Process states and context switching', 'Threads and Linux representation', 'Scheduling queues and schedulers', 'Historical mobile multitasking', 'Process creation and termination', 'Cooperation and IPC'];
  units.forEach((title, index) => {
    const id = 'os-' + String(index + 1).padStart(2, '0');
    add('operating-system', 'theory-resource', id, id.toUpperCase() + ' · ' + title, 'education-preview/os/index.html?unit=' + id);
  });
  root.PortalStudyModules = modules;
  if (typeof module !== 'undefined' && module.exports) module.exports = modules;
})(typeof window !== 'undefined' ? window : globalThis);
