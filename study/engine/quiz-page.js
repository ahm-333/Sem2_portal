/* The quiz page: chapter quizzes (?chapter=) and full past exams (?exam=).
 *
 * A course starts it from its quiz-config.js:
 *   courseId, courseName        the course in the portal's data, and its Arabic name in the page title
 *   path                        this page's address inside the site
 *   storagePrefix, chapterStore saved answers live in <prefix>_<chapterStore>_<id> and <prefix>_past_exam_v1_<id>
 *   chapters, exams             {order, files, packs()} of each set
 *   labels                      wording that differs between courses
 *   promptHtml, optionHtml, solutionHtml   the course's own question markup (see quiz-cards.js)
 *   mastheadHtml(pack)          optional details of a past exam, instead of its title and source
 *   examSheet                   optional icon and label of the button that shows a past exam as one sheet
 *   sectionHeadingHtml(...)     optional heading between the sections of an exam sheet
 *   linksFor(pack, isExam)      related pages listed under the questions: [href, icon, label]
 *   chapterFilters, filterBar   optional source filters, addressable by ?set=...&q=...
 *   printSelection              print the filtered questions, not the whole bank
 *   onClick(event, controls)    optional handler for the course's own controls
 */
(function () {
  'use strict';

  const esc = window.PortalUI.escapeHtml;
  const {page, text, quizOptions, createQuestionCards} = window.KernalStudy;
  const {kindOf, createOptionOrder} = quizOptions;
  const byId = id => document.getElementById(id);

  function run(config, {packs, order}, firstId, isExam) {
    const format = text.createFormatter(text.lessonStyle);
    const cards = createQuestionCards({config, format});
    const mount = byId('cg-quiz-mount');
    const storeKey = id => `${config.storagePrefix}_${isExam ? 'past_exam_v1' : config.chapterStore}_${id}`;
    const listUrl = `../../subject.html?id=${config.courseId}&tab=quizzes&view=${isExam ? 'exams' : 'quizzes'}`;
    const state = {showsAnswers: false, isSheet: false, showsDetails: false, isMapOpen: false};
    // Without room for both, the numbers of the questions open above the question.
    const narrow = window.matchMedia('(max-width: 900px)');
    let pack;
    let optionOrder;
    let recorder;

    const isAnswered = index => Object.hasOwn(state.answers, index);
    const isRight = index => cards.isRight(pack.questions[index], state.answers[index]);
    const isRevealed = index => state.showsAnswers || state.revealed.has(index) || isAnswered(index);

    function startOver(answers) {
      Object.assign(state, {answers, revealed: new Set(), drafts: {}, filter: 'all', position: 0});
    }

    // Answering a chapter's whole quiz marks its lecture as finished.
    function recordProgress() {
      if (pack.questions.every((_, index) => isAnswered(index))) recorder?.complete();
    }

    function save() {
      page.writeJson(storeKey(pack.id), state.answers);
      recordProgress();
    }

    const FILTERS = [
      ['all', 'الكل', () => true],
      ...(!isExam && config.chapterFilters ? config.chapterFilters.map(([id, label, matches]) =>
        [id, label, index => matches(pack.questions[index])]) : isExam ? [
        ['included', 'المقرر فقط', index => pack.questions.some(question => question.notIncluded) && !pack.questions[index].notIncluded],
        ['excluded', 'مش معانا', index => pack.questions[index].notIncluded],
        ['mcq', 'اختياري', index => kindOf(pack.questions[index]) === 'mcq'],
        ['tf', 'صح / غلط', index => kindOf(pack.questions[index]) === 'tf'],
        ['essay', config.labels.essayFilter, index => kindOf(pack.questions[index]) === 'essay']
      ] : [
        ['final', 'فاينل فقط', index => pack.questions[index].examKind === 'final'],
        ['midterm', 'ميدتيرم فقط', index => pack.questions[index].examKind === 'midterm']
      ]),
      ['wrong', 'أخطائي', index => isAnswered(index) && !isRight(index)]
    ].map(([id, label, matches]) => ({id, label, matches}));

    const questionsIn = id => {
      const {matches} = FILTERS.find(filter => filter.id === id);
      return pack.questions.map((_, index) => index).filter(matches);
    };

    const toolButton = (id, isActive, icon, label) => `
      <button type="button" class="cg-qz-mode-toggle ${isActive ? 'is-active' : ''}" id="${id}" aria-pressed="${isActive}">
        <i data-lucide="${icon}" aria-hidden="true"></i>
        <span>${label}</span>
      </button>
    `;

    // The two view switches; a course may name its past exam's sheet differently.
    function toolsHtml() {
      const [sheetIcon, sheetLabel] = (isExam && config.examSheet) || ['rows-3', 'عرض صفحة واحدة'];
      return `
        <div class="cg-qz-slim-actions">
          ${toolButton('cg-qz-toggle-answers', state.showsAnswers, state.showsAnswers ? 'eye-off' : 'eye', state.showsAnswers ? 'إخفاء الإجابات' : 'عرض كل الإجابات')}
          ${toolButton('cg-qz-toggle-sheet', state.isSheet, state.isSheet ? 'square' : sheetIcon, state.isSheet ? 'سؤال بسؤال' : sheetLabel)}
        </div>
      `;
    }

    const detailsHtml = () => (isExam && config.mastheadHtml ? config.mastheadHtml(pack) : `
      <div class="cg-qz-slim-title-wrap">
        <span class="cg-qz-dash-kicker">${esc(pack.kicker)}</span>
        <h2 class="cg-qz-dash-title">${esc(pack.title)}</h2>
      </div>
    `);

    const headingHtml = ({answered}) => `
      <header class="cg-qz-slim-head" aria-label="عنوان الاختبار">
        <div class="paper-heading">
          ${page.menuHtml({
    name: 'pack',
    icon: 'file-text',
    label: isExam ? 'تغيير الامتحان' : 'تغيير الكويز',
    className: 'paper-picker',
    options: order.map(id => ({value: id, text: packs[id].shortTab, isSelected: id === pack.id}))
  })}
          <button type="button" class="paper-details-btn" data-qz-details title="تفاصيل الاختبار" aria-label="تفاصيل الاختبار" aria-controls="paper-details" aria-expanded="${state.showsDetails}">
            <i data-lucide="info" class="paper-icon" aria-hidden="true"></i>
          </button>
          <button type="button" class="paper-map-toggle" data-qz-map title="أرقام الأسئلة والتقدّم" aria-label="أرقام الأسئلة والتقدّم" aria-controls="paper-question-map" aria-expanded="${state.isMapOpen}">
            <i data-lucide="layout-grid" class="paper-icon" aria-hidden="true"></i>
            <span class="map-caption">الأسئلة</span>
            <bdi class="mobile-solved" dir="ltr">${answered}/${pack.questions.length}</bdi>
          </button>
        </div>
        ${toolsHtml()}
        <div class="paper-details" id="paper-details" ${state.showsDetails ? '' : 'hidden'}>${detailsHtml()}</div>
      </header>
    `;

    function navHtml(shown) {
      const nextId = order[order.indexOf(pack.id) + 1];
      const forward = (attribute, label) => `
        <button type="button" class="cg-step-btn is-primary" ${attribute}>
          <span>${label}</span>
          <i data-lucide="chevron-left" aria-hidden="true"></i>
        </button>
      `;
      let next;
      if (state.position < shown.length - 1) next = forward('data-qz-step="1"', 'السؤال التالي');
      else if (nextId && state.filter === 'all') next = forward(`data-qz-pack="${esc(nextId)}"`, `${isExam ? 'الامتحان التالي' : 'الكويز التالي'}: ${esc(packs[nextId].shortTab)}`);
      else {
        next = `
          <a href="${esc(listUrl)}" class="cg-step-btn is-primary">
            <span>${isExam ? 'العودة لقائمة الامتحانات' : 'العودة لقائمة الكويزات'}</span>
            <i data-lucide="check-circle-2" aria-hidden="true"></i>
          </a>
        `;
      }
      return `
        <div class="cg-qz-nav">
          <button type="button" class="cg-step-btn" data-qz-step="-1" ${state.position ? '' : 'disabled'}>
            <i data-lucide="chevron-right" aria-hidden="true"></i>
            <span>السؤال السابق</span>
          </button>
          <span class="cg-qz-kbd-tip" aria-hidden="true">
            اختصارات: <span class="cg-qz-kbd">1-4</span> للاختيار · <span class="cg-qz-kbd">←</span> للتالي
          </span>
          ${next}
        </div>
      `;
    }

    function cardHtml(index, navigation) {
      return cards.cardHtml({
        question: pack.questions[index],
        index,
        answer: state.printBlank ? undefined : state.answers[index],
        draft: state.printBlank ? '' : state.drafts[index],
        isRevealed: !state.printBlank && isRevealed(index),
        order: optionOrder.of(index)
      }, {
        total: pack.questions.length,
        examKind: isExam && (pack.kind === 'final' ? 'final' : 'midterm'),
        isSheet: !navigation,
        navHtml: navigation
      });
    }

    function sheetHtml(shown) {
      let section = null;
      const html = shown.map(index => {
        const name = pack.questions[index].section;
        const startsSection = isExam && config.sectionHeadingHtml && name && name !== section;
        section = name;
        const heading = startsSection ? config.sectionHeadingHtml(name, shown.filter(other => pack.questions[other].section === name).length) : '';
        return heading + cardHtml(index);
      });
      return `<div class="cg-qz-sheet-list">${html.join('')}</div>`;
    }

    function questionsHtml(shown) {
      if (!shown.length) {
        return `
          <section class="cg-qz-empty">
            <h3>${esc(config.labels.noMistakes)}</h3>
            <p>ممتاز! كل الأسئلة اللي حليتها صح — ارجع لفلتر "الكل" وكمّل باقي الأسئلة.</p>
            <button type="button" class="cg-step-btn is-primary" data-qz-filter="all">عرض كل الأسئلة</button>
          </section>
        `;
      }
      return state.isSheet ? sheetHtml(shown) : cardHtml(shown[state.position], navHtml(shown));
    }

    function resultHtml({answered, correct, wrong}) {
      const total = pack.questions.length;
      if (answered < total) return '';
      const percent = Math.round((correct / total) * 100);
      return `
        <section class="cg-qz-result-card" aria-label="نتيجة الاختبار">
          <h3>نتيجتك النهائية: ${correct} من ${total} (${percent}%)</h3>
          <p>${percent >= 85 ? 'ممتاز جداً! مستواك جاهز تماماً للامتحان.' : 'مجهود رائع! تقدر تضغط على فلتر "أخطائي" فوق لمراجعة الأسئلة اللي غلطت فيها فقط.'}</p>
          <div class="cg-qz-result-actions">
            <button type="button" class="cg-step-btn is-primary" data-qz-reset>
              <i data-lucide="rotate-ccw" aria-hidden="true"></i>
              <span>أعد الاختبار من الأول</span>
            </button>
            ${wrong ? `<button type="button" class="cg-step-btn" data-qz-filter="wrong">راجع أخطائي (${wrong})</button>` : ''}
          </div>
        </section>
      `;
    }

    const linksHtml = () => `
      <footer class="cg-sum-footer" aria-label="روابط المراجعة المرتبطة">
        <div class="cg-sum-companions">
          ${config.linksFor(pack, isExam).map(([href, icon, label], index) => `
            <a href="${esc(href)}" class="cg-sum-comp-link ${index ? 'is-sage' : ''}">
              <i data-lucide="${icon}" aria-hidden="true"></i>
              <span>${esc(label)}</span>
            </a>
          `).join('')}
        </div>
      </footer>
    `;

    function dotHtml(index, position) {
      const question = pack.questions[index];
      const isCurrent = !state.isSheet && position === state.position;
      const result = isCurrent || !isAnswered(index) ? '' : isRight(index) ? 'is-correct' : 'is-wrong';
      const isExcluded = Boolean(question.notIncluded);
      const label = [
        `السؤال ${index + 1}${isExcluded ? ' — مش معانا في المنهج' : ''}`,
        {'is-correct': 'إجابة صحيحة', 'is-wrong': 'إجابة خاطئة'}[result]
      ].filter(Boolean).join('، ');
      return `<button type="button" class="cg-qz-dot ${isCurrent ? 'is-current' : result}${kindOf(question) === 'essay' ? ' is-essay-dot' : ''}${isExcluded ? ' is-excluded-dot' : ''}" data-qz-position="${position}" data-question="${index}" aria-label="${label}"${isCurrent ? ' aria-current="step"' : ''}${isExcluded ? ' title="مش معانا في المنهج"' : ''}>${index + 1}</button>`;
    }

    function sidebarHtml(shown, {answered, correct, percent}) {
      const total = pack.questions.length;
      const filters = FILTERS
        .map(filter => ({...filter, count: questionsIn(filter.id).length}))
        .filter(({id, count}) => count || id === 'all' || id === 'wrong');
      const has = id => filters.some(filter => filter.id === id);
      return `
        <aside class="cg-qz-sidebar" id="paper-question-map" aria-label="لوحة اختيار الأسئلة والمتابعة" ${narrow.matches && !state.isMapOpen ? 'hidden' : ''}>
          <div class="cg-qz-side-head">
            <div class="cg-qz-side-title">
              <i data-lucide="layout-grid" aria-hidden="true"></i>
              <span>اختر السؤال</span>
            </div>
            <button type="button" class="cg-qz-reset-mini" data-qz-reset title="تصفير الإجابات وخلط الاختيارات">
              <i data-lucide="rotate-ccw" aria-hidden="true"></i>
              <span>تصفير</span>
            </button>
          </div>
          <div class="cg-qz-side-stats">
            <div class="cg-qz-stat-box">
              <span>تم حله</span>
              <strong>${answered}/${total}</strong>
            </div>
            <div class="cg-qz-stat-box is-sage">
              <span>صحيح</span>
              <strong>${correct}${answered ? ` (${Math.round((correct / answered) * 100)}%)` : ''}</strong>
            </div>
          </div>
          <div class="cg-qz-side-bar" aria-hidden="true">
            <div class="cg-qz-side-bar-fill" style="width:${percent}%"></div>
          </div>
          ${page.menuHtml({
    name: 'filter',
    icon: 'sliders-horizontal',
    label: 'تصفية الأسئلة',
    className: 'paper-filter',
    options: filters.map(({id, label, count}) => ({value: id, text: `${label} (${count})`, isSelected: id === state.filter}))
  })}
          ${shown.length ? `
            <div class="cg-qz-side-grid-wrap">
              <div class="cg-qz-dots" aria-label="أرقام الأسئلة">${shown.map(dotHtml).join('')}</div>
            </div>
          ` : ''}
          <div class="cg-qz-side-legend" aria-hidden="true">
            <span><i class="is-cur"></i> الحالي</span>
            <span><i class="is-ok"></i> صح</span>
            <span><i class="is-bad"></i> غلط</span>
            ${pack.questions.some(question => kindOf(question) === 'essay') ? `<span><i class="is-es"></i> ${config.labels.essayLegend}</span>` : ''}
            ${has('excluded') ? '<span><i class="is-ex"></i> مش معانا</span>' : ''}
          </div>
        </aside>
      `;
    }

    function render() {
      const answered = pack.questions.filter((_, index) => isAnswered(index)).length;
      const correct = pack.questions.filter((_, index) => isAnswered(index) && isRight(index)).length;
      const counts = {answered, correct, wrong: answered - correct, percent: Math.round((answered / pack.questions.length) * 100)};
      const shown = questionsIn(state.filter);
      state.position = Math.max(0, Math.min(shown.length - 1, state.position));

      // The controls are drawn again with the page, so the one in use gets the keyboard back.
      const {id, dataset} = document.activeElement;
      const inUse = [
        dataset.menu && `[data-menu="${dataset.menu}"]`,
        dataset.qzStep && `[data-qz-step="${dataset.qzStep}"]:enabled`,
        id.startsWith('cg-qz-toggle-') && `#${id}`,
        'qzReset' in dataset && '[data-qz-reset]'
      ].find(Boolean);

      byId('cg-quiz-progress').style.width = `${counts.percent}%`;
      mount.innerHTML = `
        ${config.filterBar?.({filter: state.filter, shown, questionsIn, pack, isAnswered, isRight}) || ''}
        ${headingHtml(counts)}
        <div class="cg-qz-workbench">
          <div class="cg-qz-stage">
            ${questionsHtml(shown)}
            ${resultHtml(counts)}
            ${linksHtml()}
          </div>
          ${sidebarHtml(shown, counts)}
        </div>
      `;
      page.icons(mount);
      if (inUse) mount.querySelector(inUse)?.focus({preventScroll: true});
    }

    // Another question starts at its top, also when the last explanation was long.
    function showQuestion(position, {keepsMap = false} = {}) {
      state.position = position;
      state.isMapOpen &&= keepsMap;
      render();
      const barHeight = document.querySelector('.cg-topbar').offsetHeight;
      const top = selector => mount.querySelector(selector).getBoundingClientRect().top;
      if (state.isSheet || state.isMapOpen || top('.cg-qz-workbench') >= barHeight - 1) return;
      window.scrollTo({top: Math.max(0, window.scrollY + top('.cg-qz-slim-head') - barHeight - 8), behavior: 'instant'});
    }

    function showMap(isOpen) {
      state.isMapOpen = isOpen;
      const map = byId('paper-question-map');
      map.hidden = narrow.matches && !isOpen;
      mount.querySelector('[data-qz-map]').setAttribute('aria-expanded', String(!map.hidden));
    }

    function showDetails(isShown) {
      state.showsDetails = isShown;
      byId('paper-details').hidden = !isShown;
      mount.querySelector('[data-qz-details]').setAttribute('aria-expanded', String(isShown));
    }

    function openPack(id) {
      pack = packs[id];
      optionOrder = createOptionOrder(`${config.storagePrefix}_quiz_shuffle_seed_v1_${isExam ? 'exam' : 'chapter'}:${id}`, pack.questions);
      recorder = isExam ? null : window.PortalStudyRecorder.forPage(config.courseId, `${config.path}?chapter=${id}`);
      startOver({...page.readJson(storeKey(id), {})});
      if (config.saveDrafts) state.drafts = {...page.readJson(`${storeKey(id)}_drafts`, {})};
      if ((!isExam && config.chapterFilters) || (isExam && config.addressableExamQuestions)) {
        const params = new URLSearchParams(window.location.search);
        const filter = FILTERS.find(item => item.id === params.get('set'));
        if (filter && (filter.id === 'wrong' || questionsIn(filter.id).length)) state.filter = filter.id;
        const target = params.get('q');
        if (target) state.position = Math.max(0, questionsIn(state.filter).findIndex(index => pack.questions[index].id === target));
      }
      Object.assign(state, {showsDetails: false, isMapOpen: false});
      page.showTitle(pack.shortTitle, `${pack.title} | ${isExam ? 'امتحانات' : 'كويزات'} ${config.courseName} — Kernal`);
      render();
      document.dispatchEvent(new CustomEvent('studyQuizPackChanged', {detail: {id, isExam}}));
      recorder?.open('chapter-quiz');
      recordProgress();
    }

    function switchTo(id) {
      const url = new URL(window.location.href);
      url.searchParams.set(isExam ? 'exam' : 'chapter', id);
      window.history.replaceState({}, '', url);
      openPack(id);
      window.scrollTo({top: 0, behavior: 'smooth'});
    }

    function answerQuestion(index, answer) {
      state.answers[index] = answer;
      state.isMapOpen = false;
      save();
      render();
    }

    function setFilter(id) {
      state.filter = id;
      if (config.chapterFilters && !isExam) {
        const url = new URL(window.location.href);
        url.searchParams.set('set', id);
        url.searchParams.delete('q');
        window.history.replaceState({}, '', url);
      }
      showQuestion(0, {keepsMap: true});
    }

    function reset() {
      if (config.confirmReset && !window.confirm(config.confirmReset)) return;
      startOver({});
      if (config.saveDrafts) page.writeJson(`${storeKey(pack.id)}_drafts`, {});
      optionOrder.reshuffle();
      save();
      render();
    }

    const clicks = [
      ['[data-qz-pack]', button => switchTo(button.dataset.qzPack)],
      ['[data-qz-filter]', button => setFilter(button.dataset.qzFilter)],
      ['[data-qz-map]', () => showMap(!state.isMapOpen)],
      ['[data-qz-details]', () => showDetails(!state.showsDetails)],
      ['[data-qz-position]', button => {
        if (!state.isSheet) return showQuestion(Number(button.dataset.qzPosition));
        showMap(false);
        byId(`cg-q-${Number(button.dataset.question) + 1}`).scrollIntoView({behavior: 'smooth', block: 'start'});
      }],
      ['[data-qz-step]', button => showQuestion(state.position + Number(button.dataset.qzStep))],
      ['[data-qz-opt]', button => answerQuestion(Number(button.dataset.question), Number(button.dataset.qzOpt))],
      ['[data-essay-grade]', button => answerQuestion(Number(button.dataset.question), button.dataset.essayGrade)],
      ['[data-qz-reveal]', button => {
        state.revealed.add(Number(button.dataset.qzReveal));
        render();
      }],
      ['#cg-qz-toggle-answers', () => {
        state.showsAnswers = !state.showsAnswers;
        render();
      }],
      ['#cg-qz-toggle-sheet', () => {
        state.isSheet = !state.isSheet;
        render();
      }],
      ['[data-qz-reset]', reset]
    ];

    function closeWithEscape() {
      if (state.isMapOpen) {
        showMap(false);
        mount.querySelector('[data-qz-map]').focus();
      } else if (state.showsDetails) {
        showDetails(false);
        mount.querySelector('[data-qz-details]').focus();
      }
    }

    function onKeydown(event) {
      if (event.key === 'Escape') return closeWithEscape();
      // Ctrl+C on a question must not choose option C, and Enter on a button presses that button.
      if (state.isSheet || event.ctrlKey || event.metaKey || event.altKey || event.target.closest('input,textarea,select')) return;
      if (event.key === 'Enter' && event.target.closest('a,button')) return;
      const shown = questionsIn(state.filter);
      if (!shown.length) return;
      const index = shown[state.position];
      const picked = '1234'.indexOf(event.key) >= 0 ? '1234'.indexOf(event.key) : 'abcd'.indexOf(event.key.toLowerCase());
      if (picked >= 0 && !isAnswered(index) && picked < optionOrder.of(index).length) {
        answerQuestion(index, optionOrder.of(index)[picked]);
        return;
      }
      const isForward = event.key === 'ArrowLeft' || (event.key === 'Enter' && isAnswered(index));
      const next = state.position + (isForward ? 1 : event.key === 'ArrowRight' ? -1 : 0);
      if (next === state.position || next < 0 || next >= shown.length) return;
      showQuestion(next);
    }

    // A blank sheet must not reveal an earlier answer or a student's draft.
    function print(kind) {
      const previous = {...state};
      Object.assign(state, {isSheet: true, showsAnswers: kind === 'answers', filter: config.printSelection ? state.filter : 'all'});
      state.printBlank = config.printSelection && kind !== 'answers';
      render();
      page.printPage(() => {
        Object.assign(state, previous, {printBlank: false});
        render();
      });
    }

    byId('cg-quiz-back-link').href = listUrl;
    byId('cg-quiz-back-label').textContent = isExam ? 'العودة للامتحانات' : 'العودة للكويزات';
    openPack(firstId);
    page.initPrintMenu(print);
    mount.addEventListener('input', event => {
      if (!event.target.matches('[data-essay-draft]')) return;
      state.drafts[event.target.dataset.essayDraft] = event.target.value;
      if (config.saveDrafts) page.writeJson(`${storeKey(pack.id)}_drafts`, state.drafts);
    });
    mount.addEventListener('change', ({target}) => {
      if (target.dataset.menu === 'pack') switchTo(target.value);
      if (target.dataset.menu === 'filter') setFilter(target.value);
    });
    narrow.addEventListener('change', () => showMap(false));
    mount.addEventListener('click', event => {
      for (const [selector, act] of clicks) {
        const target = event.target.closest(selector);
        if (target) return void act(target);
      }
      config.onClick?.(event, {render, setFilter});
    });
    document.addEventListener('keydown', onKeydown);
  }

  async function startQuiz(config) {
    page.initFontSize({key: `${config.storagePrefix}_slide_font_scale`, min: 0.88, max: 1.24, step: 0.06});
    const requested = new URLSearchParams(window.location.search);

    async function load(set, id) {
      await page.loadScripts(set.files);
      const packs = set.packs() || {};
      const available = set.order.filter(value => packs[value]);
      const order = set.groupFor && packs[id]
        ? available.filter(value => set.groupFor(packs[value]) === set.groupFor(packs[id])) : available;
      return {packs, order, id: packs[id] ? id : null};
    }

    if (requested.has('exam')) {
      const exams = await load(config.exams, requested.get('exam'));
      if (exams.id) return run(config, exams, exams.id, true);
    }
    const chapters = await load(config.chapters, requested.get('chapter'));
    if (chapters.order.length) return run(config, chapters, chapters.id || chapters.order[0], false);
    byId('cg-quiz-mount').innerHTML = '<div class="cg-qz-empty"><h3>تعذّر تحميل بيانات الاختبار</h3><p>ارجع لصفحة المادة وجرّب تفتح الامتحان أو الكويز مرة تانية.</p></div>';
  }

  window.KernalStudy = {...window.KernalStudy, startQuiz};
})();
