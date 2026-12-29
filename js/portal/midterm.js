/* The practice midterm: the student picks lectures, length and time, then gets a marked exam.
 *
 * The exam is saved after every step. It survives closing the page, is the same in every tab, and its time runs on.
 */
(function () {
  'use strict';

  const portal = window.KernalPortal;
  const {one, escape, dialog, view} = portal;
  const {read, write, remove, formatTime} = window.PortalSavedState;

  /* Questions: collected from all quizzes by `npm run build`, and loaded when an exam is first opened */

  let loading = null;

  async function loadQuestions(course) {
    try {
      loading ||= portal.loadScript('js/data/generated/question-bank.js');
      await loading;
      return window.COURSE_QUESTION_BANK[course.id].map(question => ({
        ...question,
        uid: `${course.id}:${question.lectureId}:${question.id}`,
        courseId: course.id
      }));
    } catch (error) {
      loading = null;
      throw error;
    }
  }

  function shuffle(values) {
    const mixed = [...values];
    for (let last = mixed.length - 1; last > 0; last -= 1) {
      const other = Math.floor(Math.random() * (last + 1));
      [mixed[last], mixed[other]] = [mixed[other], mixed[last]];
    }
    return mixed;
  }

  // Takes a question from each lecture in turn, so every chosen lecture has its part.
  function pickQuestions(questions, count) {
    const lectures = new Map();
    for (const question of questions) {
      if (!lectures.has(question.lectureId)) lectures.set(question.lectureId, []);
      lectures.get(question.lectureId).push(question);
    }
    const queues = shuffle([...lectures.values()].map(shuffle));
    const picked = [];
    while (picked.length < count) {
      for (const queue of queues) {
        if (queue.length && picked.length < count) picked.push(queue.pop());
      }
    }
    return picked;
  }

  /* The saved exam */

  const isBetween = (value, least, most) => Number.isInteger(value) && value >= least && value <= most;

  function isQuestion(question, courseId) {
    const {uid, courseId: owner, question: text, lectureLabel, options, correct} = question || {};
    return [uid, text, lectureLabel].every(value => typeof value === 'string') && owner === courseId
      && Array.isArray(options) && options.length >= 2 && options.every(option => typeof option === 'string')
      && isBetween(correct, 0, options.length - 1);
  }

  // The saved exam, or null when there is none or it is damaged.
  function checked(saved, courseId) {
    const {questions, currentIndex, totalSec, remainingSec, deadline, paused, submitted} = saved || {};
    if (!Array.isArray(questions) || !isBetween(questions.length, 1, 1000)) return null;
    if (!questions.every(question => isQuestion(question, courseId))) return null;
    if (new Set(questions.map(({uid}) => uid)).size !== questions.length) return null;
    if (!isBetween(currentIndex, 0, questions.length - 1)) return null;
    if (![0, 600, 900, 1500].includes(totalSec) || !isBetween(remainingSec, 0, totalSec)) return null;
    if (typeof paused !== 'boolean' || typeof submitted !== 'boolean') return null;
    const isTimed = totalSec > 0 && !paused && !submitted;
    if (isTimed && !Number.isFinite(deadline)) return null;
    if (deadline !== null && !(deadline <= Date.now() + totalSec * 1000 + 1000)) return null;
    const answers = Object.fromEntries(questions
      .filter(({uid, options}) => isBetween(saved.answers?.[uid], 0, options.length - 1))
      .map(({uid}) => [uid, saved.answers[uid]]));
    const flags = new Set(Array.isArray(saved.flags) ? saved.flags.filter(uid => questions.some(question => question.uid === uid)) : []);
    return {...saved, answers, flags};
  }

  // Two copies of an exam are the same when nothing but the passing time differs.
  function identityOf(exam) {
    if (!exam) return '';
    const {startedAt, questions, answers, flags, currentIndex, submitted, totalSec, paused, deadline, remainingSec} = exam;
    const isRunning = totalSec > 0 && !paused && !submitted;
    return JSON.stringify([
      startedAt, questions.map(({uid}) => [uid, answers[uid] ?? null]), [...flags].sort(),
      currentIndex, submitted, totalSec, paused, deadline, isRunning ? null : remainingSec
    ]);
  }

  /* One midterm for each course */

  function createMidterm(course) {
    const savedAs = `sem2_active_exam_v1:${course.id}`;
    const setup = {lectures: new Set(), count: '10', minutes: '15'};
    let questions = [];
    let isBankMissing = false;
    let exam = null;
    let isConfirming = false;
    let interval = 0;
    let shownQuestion = '';

    const panel = () => one(`#power-panel-midterm[data-course="${course.id}"]`);
    const isRunning = () => Boolean(exam?.totalSec) && !exam.paused && !exam.submitted;
    const nameOfQuestion = () => (exam ? `${exam.startedAt} ${exam.questions[exam.currentIndex].uid}` : '');

    /* Time and saving */

    function follow() {
      window.clearInterval(interval);
      interval = isRunning() ? window.setInterval(refresh, 1000) : 0;
    }

    function save() {
      if (exam) write(savedAs, {...exam, flags: [...exam.flags]}, dialog.warnAboutStorage);
      else remove(savedAs, dialog.warnAboutStorage);
      follow();
    }

    // Another tab may have answered, paused or finished the exam.
    function reconcile() {
      const saved = checked(read(savedAs), course.id);
      if (identityOf(saved) === identityOf(exam)) return false;
      exam = saved;
      isConfirming &&= Boolean(exam) && !exam.submitted;
      follow();
      return true;
    }

    function tick() {
      if (!isRunning()) return;
      exam.remainingSec = Math.max(0, Math.ceil((exam.deadline - Date.now()) / 1000));
      const clock = panel() && one('#midterm-timer-display', panel());
      if (clock) {
        clock.textContent = `⏱️ ${formatTime(exam.remainingSec)}`;
        clock.classList.toggle('is-warning', exam.remainingSec <= 60);
      }
      if (!exam.remainingSec) submit();
    }

    function refresh() {
      const isChanged = reconcile();
      tick();
      if (isChanged) draw();
    }

    function start() {
      const pool = questions.filter(({lectureId}) => setup.lectures.has(lectureId));
      const totalSec = Number(setup.minutes) * 60;
      const choices = window.PortalQuizChoices.createAttempt();
      const startedAt = Date.now();
      exam = {
        startedAt,
        questions: pickQuestions(pool, setup.count === 'all' ? pool.length : Math.min(Number(setup.count), pool.length))
          .map(question => choices.present(question, question.uid)),
        answers: {},
        flags: new Set(),
        currentIndex: 0,
        submitted: false,
        totalSec,
        remainingSec: totalSec,
        deadline: totalSec ? startedAt + totalSec * 1000 : null,
        paused: false
      };
      isConfirming = false;
      save();
      draw();
    }

    function submit() {
      exam.submitted = true;
      isConfirming = false;
      save();
      draw('#midterm-result-banner');
    }

    /* Drawing */

    function setupScreen() {
      const lectures = new Map();
      for (const {lectureId, lectureLabel} of questions) {
        const {count = 0} = lectures.get(lectureId) || {};
        lectures.set(lectureId, {name: lectureLabel, count: count + 1});
      }
      const available = questions.filter(({lectureId}) => setup.lectures.has(lectureId)).length;
      const asked = setup.count === 'all' ? available : Math.min(Number(setup.count), available);
      const time = setup.minutes === '0' ? 'بدون مؤقت' : `${setup.minutes} دقيقة`;
      const options = (chosen, list) => list.map(([value, name]) => `<option value="${value}" ${value === chosen ? 'selected' : ''}>${name}</option>`).join('');
      return `<div class="midterm-config-panel">
        ${isBankMissing ? `<p role="alert">تعذّر تحميل بنك الأسئلة الكامل. البنك غير مكتمل؛ أعد المحاولة قبل بدء الامتحان.</p>
          <button type="button" class="power-action-btn" id="midterm-retry-bank">إعادة تحميل بنك الأسئلة</button>` : ''}
        <div class="midterm-setup-intro">
          <h3 class="smart-card-title">جهّز امتحانك التدريبي</h3>
          <p>اختر محاضراتك، ثم عدد الأسئلة والوقت المناسب لك.</p>
        </div>
        <fieldset class="midterm-scope-field">
          <legend>المحاضرات الداخلة في الامتحان <span>(${available} سؤال متاح)</span></legend>
          <div class="midterm-scope-chips">
            ${[...lectures].map(([id, {name, count}]) => `<button type="button" class="midterm-scope-chip" data-midterm-lecture="${escape(id)}" aria-pressed="${setup.lectures.has(id)}">
              <span class="midterm-scope-mark" aria-hidden="true">${setup.lectures.has(id) ? '✓' : '+'}</span>
              <span class="midterm-scope-copy"><span dir="auto">${escape(name)}</span><small>${count} سؤال</small></span>
            </button>`).join('')}
          </div>
        </fieldset>
        <div class="midterm-config-grid">
          <div class="midterm-config-group">
            <label for="midterm-count-select">عدد الأسئلة</label>
            <select id="midterm-count-select" class="midterm-select">
              ${options(setup.count, [['5', '5 أسئلة'], ['10', '10 أسئلة'], ['15', '15 سؤال'], ['all', `كل الأسئلة (${available})`]])}
            </select>
          </div>
          <div class="midterm-config-group">
            <label for="midterm-timer-select">وقت الامتحان</label>
            <select id="midterm-timer-select" class="midterm-select">
              ${options(setup.minutes, [['10', '10 دقائق'], ['15', '15 دقيقة'], ['25', '25 دقيقة'], ['0', 'بدون مؤقت']])}
            </select>
          </div>
        </div>
        <div class="midterm-setup-start">
          <p aria-live="polite">${asked} سؤال · ${time} · ${setup.lectures.size} محاضرات</p>
          <button type="button" class="midterm-start-btn" id="start-midterm-btn" ${available && !isBankMissing ? '' : 'disabled'}>ابدأ الامتحان التدريبي</button>
          <small>محاولتك تُحفظ على هذا المتصفح. إغلاق النافذة لا يوقف وقت الامتحان.</small>
        </div>
      </div>`;
    }

    function result() {
      const {questions: asked, answers} = exam;
      const score = asked.filter(({uid, correct}) => answers[uid] === correct).length;
      return `<div class="midterm-config-panel midterm-result" id="midterm-result-banner" tabindex="-1" role="status">
        <div>
          <h3 class="smart-card-title">🏆 نتيجة امتحان الميدتيرم: ${score} من ${asked.length} (${Math.round((score / asked.length) * 100)}%)</h3>
          <p class="midterm-result-note">يمكنك الآن التنقل بين أرقام الأسئلة بالأسفل لمراجعة الإجابات الصحيحة وشرح كل تريكة بالتفصيل.</p>
        </div>
        <button type="button" class="power-action-btn is-submit" id="midterm-new-exam-btn">🔄 إعداد امتحان جديد</button>
      </div>`;
    }

    function confirmation() {
      const unanswered = exam.questions.length - Object.keys(exam.answers).length;
      return `<div class="midterm-config-panel" role="region" aria-labelledby="midterm-confirm-title">
        <h3 id="midterm-confirm-title">باقي ${unanswered} سؤال بدون إجابة. هل تريد التسليم؟</h3>
        <div class="midterm-group">
          <button type="button" class="power-action-btn" id="midterm-cancel-submit">العودة لاستكمال الإجابات</button>
          <button type="button" class="power-action-btn is-submit" id="midterm-confirm-submit">تأكيد التسليم والتصحيح</button>
        </div>
      </div>`;
    }

    function statusBar() {
      const {questions: asked, answers, flags, currentIndex, submitted, totalSec, remainingSec, paused} = exam;
      const isFlagged = flags.has(asked[currentIndex].uid);
      return `<div class="midterm-hud-bar">
        <div class="midterm-group">
          <span class="midterm-timer-box ${isRunning() && remainingSec <= 60 ? 'is-warning' : ''}" id="midterm-timer-display">⏱️ ${totalSec ? formatTime(remainingSec) : 'تدريب مفتوح'}</span>
          ${totalSec && !submitted ? `<button type="button" class="power-action-btn" id="midterm-pause-btn">${paused ? '▶️ استئناف' : '⏸️ إيقاف مؤقت'}</button>` : ''}
          <span class="midterm-answered">تم حل ${Object.keys(answers).length} من ${asked.length}</span>
        </div>
        ${submitted ? '' : `<div class="midterm-group">
          <button type="button" class="power-action-btn" id="midterm-flag-btn">🚩 ${isFlagged ? 'إزالة العلامة' : 'علّم للمراجعة'}</button>
          <button type="button" class="power-action-btn is-submit" id="midterm-submit-btn">تسليم الامتحان</button>
        </div>`}
      </div>`;
    }

    // The map of all questions: which are answered or flagged, and after the exam which were right.
    function questionNumber({uid, correct}, index) {
      const isCurrent = index === exam.currentIndex;
      const isAnswered = exam.answers[uid] !== undefined;
      const isFlagged = exam.flags.has(uid);
      const isRight = exam.answers[uid] === correct;
      let className = isCurrent ? 'is-current' : isFlagged ? 'is-flagged' : isAnswered ? 'is-answered' : '';
      let meaning = (isAnswered ? '، تمت الإجابة' : '') + (isFlagged ? '، للمراجعة' : '');
      if (exam.submitted) {
        className = isRight ? 'is-correct-pill' : 'is-wrong-pill';
        meaning = isRight ? '، إجابة صحيحة' : '، إجابة غير صحيحة';
      }
      return `<button type="button" class="midterm-q-pill ${className}" data-midterm-jump="${index}" ${isCurrent ? 'aria-current="step"' : ''} aria-label="السؤال ${index + 1}${meaning}">${index + 1}${isFlagged && !exam.submitted ? '🚩' : ''}</button>`;
    }

    function questionCard() {
      const {questions: asked, answers, currentIndex, submitted} = exam;
      const {uid, topic, lectureLabel, question, options, correct, explanation} = asked[currentIndex];
      const chosen = answers[uid];
      const classOf = index => {
        if (!submitted) return index === chosen ? 'is-selected' : '';
        return index === correct ? 'is-correct' : index === chosen ? 'is-wrong' : '';
      };
      return `<article class="midterm-question-card">
        <div class="smart-card-header">
          <span class="smart-card-title">السؤال ${currentIndex + 1} من ${asked.length} — ${escape(topic)}</span>
          <span class="smart-card-tag">${escape(lectureLabel)}</span>
        </div>
        <div class="midterm-q-prompt" tabindex="-1">${escape(question)}</div>
        <div class="midterm-options-list">
          ${options.map((option, index) => `<button type="button" class="midterm-opt-btn ${classOf(index)}" data-midterm-opt="${index}" aria-pressed="${index === chosen}" ${submitted ? 'disabled' : ''}>
            <span>${escape(option)}</span><span class="midterm-opt-letter">${String.fromCharCode(65 + index)}</span>
          </button>`).join('')}
        </div>
        ${submitted ? `<div class="midterm-explanation-box" dir="rtl">
          <strong>${chosen === correct ? '🎉 إجابتك صحيحة!' : '💡 التفسير والتريكة الصحيحة:'}</strong>
          <p>${escape(explanation)}</p>
        </div>` : ''}
        <div class="midterm-steps">
          <button type="button" class="power-action-btn" data-midterm-step="-1" ${currentIndex === 0 ? 'disabled' : ''}>→ السؤال السابق</button>
          <bdi dir="ltr">${currentIndex + 1} / ${asked.length}</bdi>
          <button type="button" class="power-action-btn" data-midterm-step="1" ${currentIndex === asked.length - 1 ? 'disabled' : ''}>السؤال التالي ←</button>
        </div>
      </article>`;
    }

    // What had the focus keeps it, unless something else is named.
    function focusedPart() {
      const focused = document.activeElement;
      if (!panel()?.contains(focused)) return null;
      if (focused.id) return `#${focused.id}`;
      const data = [...focused.attributes].find(({name}) => name.startsWith('data-midterm-'));
      return data ? `[${data.name}="${window.CSS.escape(data.value)}"]` : null;
    }

    function draw(focus = focusedPart()) {
      if (!panel()) return;
      shownQuestion = nameOfQuestion();
      panel().innerHTML = exam ? `
        ${exam.submitted ? result() : ''}
        ${isConfirming ? confirmation() : ''}
        ${statusBar()}
        <div class="midterm-q-pills" role="navigation" aria-label="خريطة أسئلة الامتحان">${exam.questions.map(questionNumber).join('')}</div>
        ${questionCard()}` : setupScreen();
      if (focus) one(focus, panel())?.focus({preventScroll: focus !== '#midterm-result-banner'});
    }

    /* What the student does */

    // Changes the question on the screen. If another tab has moved on, the click only shows the present state.
    function change(run) {
      const seen = shownQuestion;
      reconcile();
      tick();
      if (exam && !exam.submitted && seen === nameOfQuestion()) {
        run(exam.questions[exam.currentIndex].uid);
        save();
      }
      draw();
    }

    function moveTo(index, focus) {
      reconcile();
      tick();
      if (exam) {
        exam.currentIndex = Math.max(0, Math.min(exam.questions.length - 1, index));
        save();
      }
      draw(focus);
    }

    async function load() {
      try {
        questions = await loadQuestions(course);
        isBankMissing = false;
        if (!setup.lectures.size) for (const {lectureId} of questions) setup.lectures.add(lectureId);
      } catch {
        isBankMissing = true;
      }
      if (!exam) draw();
    }

    return {
      refresh,
      savedAs,
      async open() {
        dialog.open('midterm', 'محاكي الميدتيرم', `<div class="notes-addon" id="power-panel-midterm" data-course="${course.id}"><p role="status">جارٍ تحميل بنك الأسئلة الكامل…</p></div>`);
        reconcile();
        tick();
        if (exam || questions.length) draw();
        if (!questions.length) await load();
      },
      retry(button) {
        button.disabled = true;
        load();
      },
      start() {
        reconcile();
        if (exam) draw();
        else start();
      },
      toggleLecture(id) {
        if (!setup.lectures.has(id)) setup.lectures.add(id);
        else if (setup.lectures.size > 1) setup.lectures.delete(id);
        draw();
      },
      set(field, value) {
        setup[field] = value;
        draw();
      },
      answer: option => change(uid => { exam.answers[uid] = option; }),
      toggleFlag: () => change(uid => { if (!exam.flags.delete(uid)) exam.flags.add(uid); }),
      togglePause: () => change(() => {
        exam.paused = !exam.paused;
        exam.deadline = exam.paused ? null : Date.now() + exam.remainingSec * 1000;
      }),
      jump: index => moveTo(index),
      step: distance => moveTo((exam?.currentIndex || 0) + distance, '.midterm-q-prompt'),
      askToSubmit() {
        reconcile();
        tick();
        if (!exam || exam.submitted) return draw();
        if (Object.keys(exam.answers).length === exam.questions.length) return submit();
        isConfirming = true;
        draw('#midterm-cancel-submit');
      },
      cancelSubmit() {
        isConfirming = false;
        draw('#midterm-submit-btn');
      },
      submit() {
        reconcile();
        if (exam && !exam.submitted) submit();
        else draw();
      },
      startOver() {
        exam = null;
        isConfirming = false;
        save();
        draw();
      }
    };
  }

  /* Buttons and other tabs */

  const midterms = new Map();
  const current = () => midterms.get(view.course.id);

  portal.onClick('[data-action="midterm"]', () => {
    if (!midterms.has(view.course.id)) midterms.set(view.course.id, createMidterm(view.course));
    current().open();
  });
  const BUTTONS = {
    '#midterm-retry-bank': button => current().retry(button),
    '#start-midterm-btn': () => current().start(),
    '[data-midterm-lecture]': ({dataset}) => current().toggleLecture(dataset.midtermLecture),
    '[data-midterm-opt]': ({dataset}) => current().answer(Number(dataset.midtermOpt)),
    '[data-midterm-jump]': ({dataset}) => current().jump(Number(dataset.midtermJump)),
    '[data-midterm-step]': ({dataset}) => current().step(Number(dataset.midtermStep)),
    '#midterm-flag-btn': () => current().toggleFlag(),
    '#midterm-pause-btn': () => current().togglePause(),
    '#midterm-submit-btn': () => current().askToSubmit(),
    '#midterm-cancel-submit': () => current().cancelSubmit(),
    '#midterm-confirm-submit': () => current().submit(),
    '#midterm-new-exam-btn': () => current().startOver()
  };
  for (const [selector, run] of Object.entries(BUTTONS)) portal.onClick(selector, run);
  dialog.element.addEventListener('change', ({target}) => {
    if (target.id === 'midterm-count-select') current().set('count', target.value);
    if (target.id === 'midterm-timer-select') current().set('minutes', target.value);
  });

  const refreshAll = () => midterms.forEach(midterm => midterm.refresh());
  window.addEventListener('focus', refreshAll);
  window.addEventListener('pageshow', refreshAll);
  window.addEventListener('storage', ({key}) => {
    for (const midterm of midterms.values()) if (key === null || key === midterm.savedAs) midterm.refresh();
  });
})();
