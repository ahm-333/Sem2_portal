/* A lecture of Report Writing (?lecture=1 to 6), the test over all of them (?lecture=exam),
 * or the questions that the doctor handed out last (?lecture=doctor).
 *
 * data/lecture-N.js registers a lecture as window.RW_LESSONS[N]:
 *   name, title    its Arabic name, and its title as the slides give it
 *   map            the lecture at a glance: [{title, items}]
 *   parts          the explanation in order: [{title, html, traps}]
 *   trueFalse      [{text, isTrue, why}]
 *   facts          the summary table: [{item, detail, note}]
 *   rules          "if you see this, choose that": [{id, see, choose, why, text, options, answer, explanation}]
 *   words          [[term, meaning]]
 *   cards          [{front, back}]
 *   questions      [{id, tag, text, options, answer, explanation}]; the tag says where a question comes from
 *
 * data/doctor-file.js registers the doctor's file as window.RW_LESSONS.doctor: name, title, file (the PDF) and questions.
 * Each question also has whyNot: reasons keyed by the letters of the incorrect options in the PDF.
 */
(function () {
  'use strict';

  const esc = window.PortalUI.escapeHtml;
  const {page} = window.KernalStudy;
  const byId = id => document.getElementById(id);

  const LECTURES = ['1', '2', '3', '4', '5', '6'];
  // Two pages have questions only: the test over all lectures and the doctor's file.
  const EXAM = 'exam';
  const DOCTOR = 'doctor';
  const RANDOM_TEST_LENGTH = 30;
  const requested = new URLSearchParams(window.location.search);
  const lectureId = [...LECTURES, EXAM, DOCTOR].includes(requested.get('lecture')) ? requested.get('lecture') : LECTURES[0];
  const isExam = lectureId === EXAM;
  const isLecture = LECTURES.includes(lectureId);

  const TABS = {
    parts: {name: 'البصمجة', icon: 'flame'},
    rules: {name: 'لو شوفت دي', icon: 'target'},
    cards: {name: 'فلاش كاردز', icon: 'layers'},
    questions: {name: 'الأسئلة', icon: 'list-checks'}
  };

  // Questions of the 2027 bank, questions of the test over all lectures, and further practice.
  const EXTRA = 'بصمجة إضافية';
  const isFromBank = ({tag}) => tag.startsWith('Test Bank');

  /* What the student did: {trueFalse: {<index>: true}, rules: {<id>: 2}, questions: {<id>: 0}} */

  const storeKey = isLecture ? `sem2_rw_lesson_v1_${lectureId}` : `sem2_rw_${lectureId}_v1`;
  const answers = {trueFalse: {}, rules: {}, questions: {}, ...page.readJson(storeKey, {})};
  const save = () => page.writeJson(storeKey, answers);
  const recorder = isLecture ? window.PortalStudyRecorder.forPage('report-writing', `study/rw/lesson.html?lecture=${lectureId}`) : null;

  let lesson;
  let tab = !isLecture ? 'questions' : TABS[requested.get('tab')] ? requested.get('tab') : 'parts';
  let filter = 'all';
  let randomTest = null;

  /* A question with its options. kind is rules or questions, and names where its answer is saved. */

  const letter = index => String.fromCharCode(65 + index);

  function explanationHtml({answer, explanation, whyNot}, chosen) {
    const isRight = chosen === answer;
    const verdict = isRight ? 'إجابة صحيحة' : 'إجابة غلط';
    if (!whyNot) {
      return `<p class="rw-explanation ${isRight ? 'is-right' : 'is-wrong'}" role="status"><strong>${verdict}</strong> ${esc(explanation)}</p>`;
    }

    const picked = letter(chosen);
    const marker = key => `<bdi lang="en" dir="ltr">(${esc(key)})</bdi>`;
    const others = Object.entries(whyNot)
      .filter(([key]) => key !== picked)
      .map(([key, reason]) => `<li>${marker(key)} ${esc(reason)}</li>`);
    return `
      <div class="rw-feedback">
        <div class="rw-explanation" role="status">
          ${isRight ? '' : `<p class="is-wrong"><strong>${verdict} ${marker(picked)}:</strong> ${esc(whyNot[picked])}</p>`}
          <p class="is-right"><strong>${isRight ? verdict : 'الصح'} ${marker(letter(answer))}:</strong> ${esc(explanation)}</p>
        </div>
        <details class="rw-alternatives">
          <summary>ليه باقي الاختيارات غلط؟</summary>
          <ul>${others.join('')}</ul>
        </details>
      </div>`;
  }

  function optionsHtml(kind, question) {
    const {id, options, answer} = question;
    const chosen = answers[kind][id];
    const isAnswered = chosen !== undefined;
    const buttons = options.map((option, index) => {
      const result = !isAnswered ? '' : index === answer ? 'is-right' : index === chosen ? 'is-wrong' : 'is-other';
      return `<button type="button" class="rw-option ${result}" data-answer="${kind}" data-question="${esc(id)}" data-option="${index}" ${isAnswered ? 'disabled' : ''}>
        <span class="rw-letter">${letter(index)}</span><span>${esc(option)}</span>
      </button>`;
    });
    return `<div class="rw-options" lang="en" dir="ltr">${buttons.join('')}</div>
      ${isAnswered ? explanationHtml(question, chosen) : ''}`;
  }

  /* The explanation */

  const mapHtml = () => `
    <section class="rw-card" aria-labelledby="rw-map-title">
      <div class="rw-card-head"><h2 id="rw-map-title">الخريطة الذهنية السريعة</h2><span>المحاضرة في نظرة واحدة</span></div>
      <div class="rw-map">
        ${lesson.map.map(({title, items}) => `<div><h3>${esc(title)}</h3><ul lang="en" dir="ltr">${items.map(item => `<li>${esc(item)}</li>`).join('')}</ul></div>`).join('')}
      </div>
    </section>
  `;

  const partsToolsHtml = () => `
    <div class="rw-tools">
      <label class="rw-search">
        <i data-lucide="search" aria-hidden="true"></i>
        <input type="search" id="rw-search" placeholder="ابحث في شرح المحاضرة (عربي أو إنجليزي)" aria-label="ابحث في شرح المحاضرة">
      </label>
      <button type="button" class="cg-step-btn" id="rw-hide-marks" aria-pressed="false">
        <i data-lucide="eye-off" aria-hidden="true"></i>
        <span>اخفي المهم واختبر نفسك</span>
      </button>
    </div>
  `;

  const partHtml = ({title, html, traps}, index) => `
    <article class="rw-part" id="part-${index + 1}">
      <header><h2>${esc(title)}</h2><span class="rw-number" aria-hidden="true">${String(index + 1).padStart(2, '0')}</span></header>
      ${html}
      <ul class="rw-traps">${traps.map(trap => `<li><strong>تريكة امتحان:</strong> ${esc(trap)}</li>`).join('')}</ul>
    </article>
  `;

  function trueFalseRowHtml({text, isTrue, why}, index) {
    const chosen = answers.trueFalse[index];
    const isAnswered = chosen !== undefined;
    const button = (value, label) => {
      const result = !isAnswered ? '' : value === isTrue ? 'is-right' : value === chosen ? 'is-wrong' : 'is-other';
      return `<button type="button" class="rw-choice ${result}" data-true-false="${index}" data-value="${value}" ${isAnswered ? 'disabled' : ''}>${label}</button>`;
    };
    return `
      <li data-statement="${index}">
        <p lang="en" dir="ltr">${index + 1}. ${esc(text)}</p>
        <div>${button(true, 'صح')}${button(false, 'غلط')}</div>
        ${isAnswered ? `<p class="rw-explanation ${chosen === isTrue ? 'is-right' : 'is-wrong'}" role="status">${esc(why)}</p>` : ''}
      </li>
    `;
  }

  const trueFalseHtml = () => `
    <section class="rw-card" aria-labelledby="rw-statements-title">
      <div class="rw-card-head"><h2 id="rw-statements-title">تحدي صح ولا غلط</h2><span>${lesson.trueFalse.length} جمل</span></div>
      <ol class="rw-statements">${lesson.trueFalse.map(trueFalseRowHtml).join('')}</ol>
    </section>
  `;

  const factsHtml = () => `
    <section class="rw-card" aria-labelledby="rw-facts-title">
      <div class="rw-card-head"><h2 id="rw-facts-title">ملخص المقارنات والأرقام الحاسمة</h2></div>
      <div class="rw-table" tabindex="0" role="region" aria-labelledby="rw-facts-title">
        <table>
          <thead><tr><th scope="col">البند</th><th scope="col">التفاصيل المهمة في الامتحان</th><th scope="col">ملاحظة سريعة</th></tr></thead>
          <tbody>${lesson.facts.map(({item, detail, note}) => `<tr><th scope="row"><bdi>${esc(item)}</bdi></th><td><bdi>${esc(detail)}</bdi></td><td><bdi>${esc(note)}</bdi></td></tr>`).join('')}</tbody>
        </table>
      </div>
    </section>
  `;

  const nextTabHtml = (name, label) => `
    <button type="button" class="cg-step-btn is-primary" data-tab="${name}"><i data-lucide="${TABS[name].icon}" aria-hidden="true"></i><span>${label}</span></button>
  `;

  const partsHtml = () => `
    ${mapHtml()}
    ${partsToolsHtml()}
    ${lesson.parts.map(partHtml).join('')}
    <p class="rw-empty" id="rw-no-part" hidden>مفيش جزء فيه الكلمة دي. جرّب كلمة تانية.</p>
    ${trueFalseHtml()}
    ${factsHtml()}
    <div class="rw-next">
      ${nextTabHtml('rules', `لو شوفت دي اختار دي (${lesson.rules.length} قاعدة)`)}
      ${nextTabHtml('questions', `حل ${lesson.questions.length} سؤال على المحاضرة`)}
    </div>
  `;

  /* Rules and keywords */

  const ruleHtml = (rule, index) => `
    <article class="rw-rule" data-card="${esc(rule.id)}">
      <header>
        <span class="rw-number">${index + 1}</span>
        <p><span>لو شوفت</span> <bdi>${esc(rule.see)}</bdi></p>
        <i data-lucide="arrow-left" aria-hidden="true"></i>
        <p class="rw-choose"><span>اختار</span> <bdi>${esc(rule.choose)}</bdi></p>
      </header>
      <p class="rw-why"><strong>ليه بنختار دي؟</strong> ${esc(rule.why)}</p>
      <div class="rw-example">
        <h3 lang="en" dir="ltr">${esc(rule.text)}</h3>
        ${optionsHtml('rules', rule)}
      </div>
    </article>
  `;

  const rulesHtml = () => `
    ${lesson.rules.map(ruleHtml).join('')}
    <section class="rw-card" aria-labelledby="rw-words-title">
      <div class="rw-card-head"><h2 id="rw-words-title">الكلمات المفتاحية</h2><span>${lesson.words.length} كلمة</span></div>
      <dl class="rw-words">${lesson.words.map(([term, meaning]) => `<div><dt lang="en" dir="ltr">${esc(term)}</dt><dd>${esc(meaning)}</dd></div>`).join('')}</dl>
    </section>
  `;

  /* Flash cards */

  const deck = {order: [], position: 0, isTurned: false};

  function deckHtml() {
    const {front, back} = lesson.cards[deck.order[deck.position]];
    const total = lesson.cards.length;
    return `
      <section class="rw-deck" aria-label="فلاش كاردز">
        <div class="rw-deck-head"><span>كارت <bdi>${deck.position + 1}</bdi> من ${total}</span>
          <button type="button" class="rw-shuffle" data-deck="shuffle"><i data-lucide="shuffle" aria-hidden="true"></i><span>ترتيب عشوائي</span></button>
        </div>
        <div class="rw-bar" aria-hidden="true"><i style="width:${(deck.position + 1) / total * 100}%"></i></div>
        <button type="button" class="rw-flashcard ${deck.isTurned ? 'is-turned' : ''}" data-deck="turn" aria-live="polite">
          <span lang="en" dir="ltr">${esc(deck.isTurned ? back : front)}</span>
          <small>${deck.isTurned ? 'دي الإجابة' : 'اضغط أو دوس مسطرة علشان تقلب الكارت'}</small>
        </button>
        <div class="rw-deck-steps">
          <button type="button" class="cg-step-btn" data-deck="previous" ${deck.position ? '' : 'disabled'}><i data-lucide="chevron-right" aria-hidden="true"></i><span>السابق</span></button>
          <button type="button" class="cg-step-btn is-primary" data-deck="next" ${deck.position < total - 1 ? '' : 'disabled'}><span>التالي</span><i data-lucide="chevron-left" aria-hidden="true"></i></button>
        </div>
      </section>
    `;
  }

  const shuffled = values => {
    const result = [...values];
    for (let index = result.length - 1; index > 0; index -= 1) {
      const other = Math.floor(Math.random() * (index + 1));
      [result[index], result[other]] = [result[other], result[index]];
    }
    return result;
  };

  function moveDeck(action) {
    if (action === 'turn') deck.isTurned = !deck.isTurned;
    else {
      const step = {previous: -1, next: 1}[action] || 0;
      const position = action === 'shuffle' ? 0 : deck.position + step;
      if (!lesson.cards[position]) return;
      if (action === 'shuffle') deck.order = shuffled(deck.order);
      Object.assign(deck, {position, isTurned: false});
    }
    render();
    // The card is drawn again, so the button in use gets the keyboard back.
    byId('rw-mount').querySelector(`[data-deck="${action}"]:enabled`)?.focus({preventScroll: true});
  }

  /* Questions */

  const isUnanswered = ({id}) => answers.questions[id] === undefined;

  function filters() {
    const list = [
      ['all', 'الكل', () => true],
      ['bank', 'بنك الأسئلة 2027', isFromBank],
      ['extra', EXTRA, question => !isFromBank(question)],
      ...(isExam
        ? LECTURES.map(id => [id, window.RW_LESSONS[id].name, question => question.lecture === id])
        : [['open', 'لسه متحلتش', isUnanswered]])
    ];
    // A filter that would show everything or nothing is left out.
    const total = lesson.questions.length;
    return list
      .map(([id, name, matches]) => ({id, name, matches, count: lesson.questions.filter(matches).length}))
      .filter(({id, count}) => ['all', 'open'].includes(id) || (count > 0 && count < total));
  }

  const questionHtml = (question, index) => `
    <article class="rw-question" data-card="${esc(question.id)}">
      <header><span class="rw-number">سؤال ${index + 1}</span><bdi class="rw-tag">${esc(question.tag)}</bdi></header>
      <h3 lang="en" dir="ltr">${esc(question.text)}</h3>
      ${optionsHtml('questions', question)}
    </article>
  `;

  function shownQuestions() {
    if (randomTest) return randomTest;
    return lesson.questions.filter(filters().find(({id}) => id === filter).matches);
  }

  function scoreHtml() {
    const answered = lesson.questions.filter(question => !isUnanswered(question));
    const right = answered.filter(({id, answer}) => answers.questions[id] === answer).length;
    return `<strong><bdi dir="ltr">${right} / ${lesson.questions.length}</bdi></strong><span>إجابة صحيحة، وحلّيت ${answered.length}</span>`;
  }

  const questionsHtml = () => `
    <div class="rw-card rw-questions-head">
      <div class="rw-card-head">
        <h2>${isExam ? 'الاختبار الشامل على كل المحاضرات' : isLecture ? 'أسئلة المحاضرة' : esc(lesson.name)}</h2>
        <div class="rw-score" id="rw-score" role="status">${scoreHtml()}</div>
      </div>
      <div class="rw-filters">
        <div role="group" aria-label="تصفية الأسئلة">
          ${filters().map(({id, name, count}) => `<button type="button" data-filter="${id}" aria-pressed="${!randomTest && filter === id}">${name}${id === 'open' ? '' : ` (${count})`}</button>`).join('')}
        </div>
        <div>
          ${isExam ? `<button type="button" data-random aria-pressed="${Boolean(randomTest)}"><i data-lucide="shuffle" aria-hidden="true"></i><span>امتحان عشوائي (${RANDOM_TEST_LENGTH})</span></button>` : ''}
          ${lesson.file ? `<a href="${esc(lesson.file)}" target="_blank" rel="noopener noreferrer"><i data-lucide="file-text" aria-hidden="true"></i><span>الملف الأصلي PDF</span></a>` : ''}
          <button type="button" data-reset><i data-lucide="rotate-ccw" aria-hidden="true"></i><span>إعادة</span></button>
        </div>
      </div>
    </div>
    ${shownQuestions().map(questionHtml).join('') || '<p class="rw-empty">خلصت كل الأسئلة. اضغط «إعادة» لو عايز تحلها من الأول.</p>'}
  `;

  /* The page */

  const CONTENT = {parts: partsHtml, rules: rulesHtml, cards: deckHtml, questions: questionsHtml};

  function showProgress() {
    const done = lesson.questions.filter(question => !isUnanswered(question)).length;
    byId('rw-progress').style.width = `${Math.round(done / lesson.questions.length * 100)}%`;
    const score = byId('rw-score');
    if (score) score.innerHTML = scoreHtml();
    if (done === lesson.questions.length) recorder?.complete();
  }

  function render() {
    const mount = byId('rw-mount');
    for (const button of byId('rw-tabs').querySelectorAll('button')) {
      const isOpen = button.dataset.tab === tab;
      button.classList.toggle('is-active', isOpen);
      button.setAttribute('aria-selected', String(isOpen));
    }
    mount.className = `rw-${tab}`;
    mount.innerHTML = CONTENT[tab]();
    page.icons(mount);
    showProgress();
  }

  function openTab(name) {
    tab = name;
    const url = new URL(window.location.href);
    url.searchParams.set('tab', name);
    window.history.replaceState({}, '', url);
    render();
    window.scrollTo({top: 0, behavior: 'instant'});
  }

  function drawFrame() {
    page.showTitle(lesson.title, `${lesson.name} | كتابة التقارير — Kernal`);
    const lectures = LECTURES.map(id => ({value: id, text: id === '6' ? 'المحاضرة 6 و7' : `المحاضرة ${id}`, isSelected: id === lectureId}));
    const counts = isLecture
      ? [[lesson.parts.length, 'جزء بصمجة'], [lesson.rules.length, 'قاعدة لو شوفت دي'], [lesson.cards.length, 'فلاش كارد'], [lesson.questions.length, 'سؤال']]
      : [[lesson.questions.length, isExam ? 'سؤال من كل المحاضرات' : 'سؤال بإجابات الدكتور وشرح لكل اختيار']];
    byId('rw-heading').innerHTML = page.menuHtml({
      name: 'lecture',
      icon: 'file-text',
      label: 'تغيير المحاضرة',
      className: 'paper-picker',
      options: [
        ...lectures,
        {value: EXAM, text: 'الاختبار الشامل', isSelected: isExam},
        {value: DOCTOR, text: 'ملف الدكتور الأخير', isSelected: lectureId === DOCTOR}
      ]
    }) + `<p class="rw-counts">${counts.map(([count, name]) => `<span><strong>${count}</strong> ${name}</span>`).join('')}</p>`;
    page.icons(byId('rw-heading'));
    if (!isLecture) {
      // Their cards are among the quizzes of the course.
      document.querySelector('.cg-back-btn').href = '../../subject.html?id=report-writing&tab=quizzes';
      return;
    }
    const tabs = byId('rw-tabs');
    tabs.innerHTML = Object.entries(TABS).map(([name, {name: label, icon}]) => `
      <button type="button" role="tab" class="cg-mode-btn" data-tab="${name}" aria-controls="rw-mount">
        <i data-lucide="${icon}" aria-hidden="true"></i><span>${label}</span>
      </button>
    `).join('');
    tabs.hidden = false;
    page.icons(tabs);
  }

  // Move only as far as necessary to show new feedback, never when restoring saved answers.
  const reveal = element => element.scrollIntoView({block: 'nearest', behavior: 'instant'});

  function redrawCard(html, selector) {
    const card = byId('rw-mount').querySelector(selector);
    card.outerHTML = html;
    const drawn = byId('rw-mount').querySelector(selector);
    page.icons(drawn);
    drawn.tabIndex = -1;
    drawn.focus({preventScroll: true});
    const feedback = drawn.querySelector('.rw-feedback');
    if (feedback) reveal(feedback);
  }

  function answer({answer: kind, question: id, option}) {
    const list = kind === 'rules' ? lesson.rules : shownQuestions();
    const index = list.findIndex(question => question.id === id);
    const html = kind === 'rules' ? ruleHtml : questionHtml;
    const question = list[index];
    answers[kind][id] = Number(option);
    save();
    redrawCard(html(question, index), `[data-card="${id}"]`);
    showProgress();
  }

  function answerStatement({trueFalse: index, value}) {
    answers.trueFalse[index] = value === 'true';
    save();
    redrawCard(trueFalseRowHtml(lesson.trueFalse[index], Number(index)), `[data-statement="${index}"]`);
  }

  function hideMarks(button) {
    const isHidden = byId('rw-mount').classList.toggle('has-hidden-marks');
    button.setAttribute('aria-pressed', String(isHidden));
    for (const mark of byId('rw-mount').querySelectorAll('mark')) mark.classList.remove('is-shown');
  }

  function search(text) {
    const words = text.trim().toLowerCase().split(/\s+/);
    let found = 0;
    for (const part of byId('rw-mount').querySelectorAll('.rw-part')) {
      const content = part.textContent.toLowerCase();
      part.hidden = !words.every(word => content.includes(word));
      if (!part.hidden) found += 1;
    }
    byId('rw-no-part').hidden = found > 0;
  }

  const clicks = [
    ['[data-tab]', button => openTab(button.dataset.tab)],
    ['[data-answer]', button => answer(button.dataset)],
    ['[data-true-false]', button => answerStatement(button.dataset)],
    ['[data-deck]', button => moveDeck(button.dataset.deck)],
    ['[data-filter]', button => {
      filter = button.dataset.filter;
      randomTest = null;
      render();
    }],
    ['[data-random]', () => {
      randomTest = shuffled(lesson.questions).slice(0, RANDOM_TEST_LENGTH);
      for (const {id} of randomTest) delete answers.questions[id];
      save();
      render();
    }],
    ['[data-reset]', () => {
      answers.questions = {};
      randomTest = null;
      filter = 'all';
      save();
      render();
    }],
    ['#rw-hide-marks', hideMarks],
    ['.has-hidden-marks mark', mark => mark.classList.toggle('is-shown')],
    ['#rw-print', () => window.print()]
  ];

  function onKeydown(event) {
    if (tab !== 'cards' || event.target.closest('input,select,button:not([data-deck])')) return;
    const action = {ArrowLeft: 'next', ArrowRight: 'previous', ' ': 'turn'}[event.key];
    if (!action) return;
    event.preventDefault();
    moveDeck(action);
  }

  // The test holds the questions that the lectures mark for it.
  function examLesson() {
    const questions = LECTURES.flatMap(id => window.RW_LESSONS[id].questions
      .filter(({tag}) => tag !== EXTRA)
      .map(question => ({...question, lecture: id})));
    return {name: 'الاختبار الشامل', title: 'Comprehensive Exam: Lectures 1–7', questions};
  }

  async function start() {
    page.initFontSize({key: 'sem2_rw_font_scale'});
    const needed = isExam ? LECTURES : [lectureId];
    await page.loadScripts(needed.map(id => (id === DOCTOR ? 'data/doctor-file.js' : `data/lecture-${id}.js`)));
    const lessons = window.RW_LESSONS || {};
    if (needed.some(id => !lessons[id])) {
      byId('rw-mount').innerHTML = '<p class="rw-empty">تعذّر تحميل المحاضرة. اتأكد من الاتصال وافتح الصفحة تاني.</p>';
      return;
    }
    lesson = isExam ? examLesson() : lessons[lectureId];
    if (isLecture) deck.order = lesson.cards.map((_, index) => index);
    drawFrame();
    render();
    document.addEventListener('click', event => {
      const match = clicks.map(([selector, act]) => [event.target.closest(selector), act]).find(([target]) => target);
      if (match) match[1](match[0]);
    });
    document.addEventListener('keydown', onKeydown);
    byId('rw-mount').addEventListener('toggle', ({target}) => {
      if (target.open && target.matches('.rw-alternatives')) reveal(target);
    }, true);
    byId('rw-heading').addEventListener('change', ({target}) => window.location.assign(`lesson.html?lecture=${target.value}`));
    byId('rw-mount').addEventListener('input', ({target}) => {
      if (target.id === 'rw-search') search(target.value);
    });
    recorder?.open('standalone-study');
  }

  start();
})();
