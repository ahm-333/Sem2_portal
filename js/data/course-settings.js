/* How the portal shows each course.
 *
 * name        the course name in English
 * shortName   its everyday Arabic name, which the search understands too
 * tabs        what the course shows, out of: files, interactive, videos, summaries, quizzes, lab.
 *             A tab appears once the course has something for it; what is not listed stays out of the whole portal.
 * colours     deep: text and marks; pale: behind them; bright: drawings; light: text in the dark mode
 * drawing     the shape behind the picture on the home page (on a 200 by 188 sheet);
 *             its colours for each display mode are in css/portal/home.css
 *
 * The picture of a course is images/courses/<course id>.svg.
 */
(function () {
  'use strict';

  const repeat = (count, draw) => Array.from({length: count}, (_, index) => draw(index)).join('');

  window.COURSE_SETTINGS = {
    'computer-architecture': {
      name: 'Computer Architecture',
      shortName: 'معمارية الحاسوب',
      // Original PDFs stay available. Lecture 2 covers Chapter 3, sections 3.1–3.4.
      studyLectures: [1, 2, 3, 4, 5, 8, 6, 7],
      workedProblemCount: 36,
      tabs: ['files', 'interactive', 'videos', 'summaries', 'problems', 'quizzes'],
      colours: {deep: '#3153c4', pale: '#edf2ff', bright: '#5876f4', light: '#a0b9ff'},
      drawing: `
        <path fill="currentColor" d="M59 14h77v17h19v20h19v82h-19v19h-19v19H59v-19H40v-19H21V51h19V31h19z"/>
        <g class="pass-etch" fill="none" stroke="currentColor" stroke-width="1.4">
          <path d="M67 25h61v15h17v17h17v69h-17v17h-17v17H67v-17H50v-17H33V57h17V40h17z"/>
          <path d="M74 34h47v15h15v16h16v54h-16v15h-15v16H74v-16H59v-15H43V65h16V49h15z"/>
        </g>`
    },
    'computer-graphics': {
      name: 'Computer Graphics',
      shortName: 'الرسم بالحاسوب',
      tabs: ['files', 'interactive', 'videos', 'summaries', 'quizzes'],
      colours: {deep: '#773ab4', pale: '#f4edff', bright: '#9b63e6', light: '#ccaaff'},
      drawing: `
        <path fill="currentColor" d="M98 14c13-19 34-9 36 10 19-11 38 6 31 26 23 0 31 23 14 38 19 11 14 36-8 40 9 21-7 39-28 31 0 22-23 30-37 14-12 18-37 14-40-8-21 9-40-7-31-28-23-1-31-25-14-39C2 87 8 63 30 59c-10-20 7-39 28-31 2-20 26-30 40-14Z"/>
        <g class="pass-etch" fill="none" stroke="currentColor" stroke-width="1.1">
          <circle cx="99" cy="92" r="63"/><circle cx="99" cy="92" r="69"/>
          <circle cx="99" cy="92" r="75" stroke-dasharray="2 4"/>
        </g>`
    },
    'database-systems': {
      name: 'Database Systems',
      shortName: 'قواعد البيانات',
      tabs: ['files'],
      colours: {deep: '#007461', pale: '#e0f8f2', bright: '#12af92', light: '#75e9cf'},
      drawing: `
        <circle cx="98" cy="92" r="81" fill="currentColor"/>
        <g class="pass-etch" stroke="currentColor" stroke-width="1.45" fill="none">
          ${repeat(9, index => `<ellipse cx="98" cy="${38 + index * 13.5}" rx="${(46 + Math.sin((index * Math.PI) / 8) * 29).toFixed(2)}" ry="19"/>`)}
        </g>`
    },
    'data-structure': {
      name: 'Data Structures',
      shortName: 'هياكل البيانات',
      tabs: ['files', 'interactive', 'videos', 'quizzes'],
      colours: {deep: '#a94c0b', pale: '#fff1dc', bright: '#f4943d', light: '#ffc180'},
      drawing: `
        <path fill="currentColor" d="m98 6 25 28 36-6 2 36 29 19-19 30 7 34-35 7-20 29-29-20-37 8-7-35-34-15 17-33-14-33 35-9 12-32 32 16Z"/>
        <g class="pass-etch" fill="none" stroke="currentColor" stroke-width="1.4">
          <path d="m100 23 20 22 29-5 2 29 25 16-16 26 6 28-29 5-16 24-25-16-31 6-6-29-28-13 14-26-11-27 28-7 10-27 25 13Z"/>
          <path d="m98 16 2 149M27 59l140 77m-133-14 136-67M70 33l54 128M43 88l126 6"/>
        </g>`
    },
    'operating-system': {
      name: 'Operating Systems',
      shortName: 'أنظمة التشغيل',
      tabs: ['files'],
      colours: {deep: '#11679d', pale: '#e2f4ff', bright: '#369de6', light: '#86ceff'},
      drawing: `
        <rect x="25" y="20" width="147" height="147" rx="44" transform="rotate(-10 99 94)" fill="currentColor"/>
        <g class="pass-etch" fill="none" stroke="currentColor" stroke-width="1.45">
          ${repeat(6, index => `<rect x="${31 + index * 3}" y="${26 + index * 3}" width="${135 - index * 6}" height="${135 - index * 6}" rx="36" transform="rotate(${index * 6 - 10} 99 94)"/>`)}
        </g>`
    },
    'report-writing': {
      name: 'Report Writing',
      shortName: 'كتابة التقارير',
      tabs: ['files', 'interactive', 'quizzes'],
      colours: {deep: '#ac3854', pale: '#ffeaf0', bright: '#ed6788', light: '#ff9db1'},
      drawing: `
        <path fill="currentColor" d="M99 12c55-8 86 23 80 71-3 24-6 40-24 61-27 32-73 40-111 13-29-21-35-65-17-97 17-30 39-43 72-48Z"/>
        <g class="pass-etch" fill="none" stroke="currentColor" stroke-width="1.4" transform="rotate(-18 98 92)">
          ${repeat(9, index => `<path d="M${24 + Math.abs(4 - index) * 7} ${38 + 14 * index}q14 -8 28 0t28 0t28 0t28 0"/>`)}
        </g>`
    }
  };
})();
