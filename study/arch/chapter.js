/* Shared navigation. The language switch hides explanations, not the exam text. */
(function () {
  'use strict';

  const {storage} = window.KernalStudy.page;
  if (!storage.getItem('coa.ch10.scope.nov7.v1')) {
    const newIndex = [-1, -1, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, -1, 19, 20, 21, 22, -1, 23, 24, 25, 26];
    for (const suffix of ['', '_drafts']) {
      const key = 'sem2_arch_chapter_quiz_v3_10' + suffix;
      const raw = storage.getItem(key);
      if (!raw) continue;
      const previous = window.KernalStudy.page.readJson(key, {});
      const next = {};
      for (const [index, value] of Object.entries(previous || {})) {
        const target = newIndex[Number(index)];
        if (Number.isInteger(target) && target >= 0) next[target] = value;
      }
      if (!storage.getItem(key+'_before_nov7')) storage.setItem(key+'_before_nov7',raw);
      window.KernalStudy.page.writeJson(key,next);
    }
    storage.setItem('coa.ch10.scope.nov7.v1','1');
  }

  const section = document.body.dataset.page;
  const active = section;
  const root = document.getElementById('arch-navigation');
  const key = 'sem2_arch_english_only';
  const chapters = [1,3,4,5,7,14,20,10];
  function navigation() {
    const params = new URLSearchParams(location.search);
    if (params.has('exam')) return `<span class="arch-index" lang="en" dir="ltr">${params.get('exam') === 'practice-40' ? 'MOCK EXAM' : 'PAST PAPER'}</span>
      <a href="../../subject.html?id=computer-architecture&amp;tab=quizzes">الكويزات والامتحانات</a>`;
    const requested = active === 'quiz' ? chapters.indexOf(Number(params.get('chapter'))) + 1 : Number(params.get('lecture'));
    const lecture = requested >= 1 && requested <= chapters.length ? requested : 1;
    const chapter = chapters[lecture - 1];
    const links = [
      ['lesson', `lesson.html?lecture=${lecture}`, 'الشرح'],
      ['summary', `summary.html?lecture=${lecture}`, 'الملخّص'],
      ['quiz', active === 'lesson' ? '#chapter-quiz' : `quiz.html?chapter=${chapter}&amp;set=doctor`, 'الأسئلة']
    ];
    return `<span class="arch-index" lang="en" dir="ltr">CH ${String(chapter).padStart(2, '0')}</span>${links.map(([id, href, label]) =>
      `<a href="${href}" ${active === id ? 'aria-current="page"' : ''}>${label}</a>`).join('')}`;
  }
  root.innerHTML = `<nav class="arch-nav" aria-label="تنقّل في الفصل">${navigation()}
    <button type="button" data-english aria-pressed="false" lang="en" dir="ltr">English only</button></nav>`;
  if (active === 'quiz') document.addEventListener('studyQuizPackChanged', () => {
    const bar = root.querySelector('.arch-nav');
    bar.querySelectorAll('a,.arch-index').forEach(link => link.remove());
    bar.insertAdjacentHTML('afterbegin', navigation());
  });

  // Remove the old book-problem interval without shifting anybody's saved answers.
  // The old store stays intact; v3 receives only the indices still in the published bank.
  for (const suffix of ['', '_drafts']) {
    const source = `sem2_arch_chapter_quiz_v2_1${suffix}`;
    const target = `sem2_arch_chapter_quiz_v3_1${suffix}`;
    if (!storage.getItem(source) || storage.getItem(target)) continue;
    const previous = window.KernalStudy.page.readJson(source, {});
    if (!previous || typeof previous !== 'object') continue;
    const next = {};
    for (const [index, value] of Object.entries(previous)) {
      const n = Number(index);
      if (!Number.isInteger(n) || n < 0 || n >= 87 || (n >= 23 && n < 33)) continue;
      next[n < 23 ? n : n - 10] = value;
    }
    window.KernalStudy.page.writeJson(target, next);
  }

  const toggle = root.querySelector('[data-english]');
  function language(english) {
    document.body.classList.toggle('arch-en', english);
    toggle.setAttribute('aria-pressed', String(english));
    toggle.title = english ? 'إظهار الشرح العربي' : 'مراجعة النصوص الإنجليزية من غير الشرح العربي';
    toggle.textContent = english ? 'English + عربي' : 'English only';
  }
  if (toggle) {
    language(storage.getItem(key) === '1');
    toggle.addEventListener('click', () => {
      const english = !document.body.classList.contains('arch-en');
      storage.setItem(key, english ? '1' : '0');
      language(english);
    });
  }
})();
