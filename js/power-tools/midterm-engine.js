/**
 * ==============================================================================
 * محرك محاكي امتحان الميدتيرم (Midterm Exam Simulator Engine)
 * ==============================================================================
 */
(function () {
  'use strict';

  function escapeHtml(value) {
    if (window.PortalUI && typeof window.PortalUI.escapeHtml === 'function') {
      return window.PortalUI.escapeHtml(value ?? '');
    }
    return String(value ?? '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  }

  function formatTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
  }

  function readSaved(storageKey) {
    try {
      const storage = window.PortalStorage && typeof window.PortalStorage.getItem === 'function'
        ? window.PortalStorage
        : window.localStorage;
      return JSON.parse(storage.getItem(storageKey));
    } catch {
      return null;
    }
  }

  function saveState(storageKey, value, onStorageError) {
    try {
      const storage = window.PortalStorage && typeof window.PortalStorage.setItem === 'function'
        ? window.PortalStorage
        : window.localStorage;
      const saved = storage.setItem(storageKey, JSON.stringify(value));
      if (saved === false) throw new Error('unavailable');
      return true;
    } catch {
      if (typeof onStorageError === 'function') onStorageError();
      return false;
    }
  }

  function removeState(storageKey, onStorageError) {
    try {
      if (window.PortalStorage && typeof window.PortalStorage.removeItem === 'function') {
        if (window.PortalStorage.removeItem(storageKey) === false) throw new Error('unavailable');
        return true;
      }
      window.localStorage?.removeItem?.(storageKey);
      if (window.PortalStorage
        && typeof window.PortalStorage.getItem === 'function'
        && typeof window.PortalStorage.setItem === 'function'
        && window.PortalStorage.getItem(storageKey) !== null) {
        if (window.PortalStorage.setItem(storageKey, 'null') === false) {
          if (typeof onStorageError === 'function') onStorageError();
          return false;
        }
      }
      return true;
    } catch {
      try {
        if (window.PortalStorage && typeof window.PortalStorage.setItem === 'function') {
          window.PortalStorage.setItem(storageKey, 'null');
        }
      } catch { /* ignore */ }
      if (typeof onStorageError === 'function') onStorageError();
      return false;
    }
  }

  function balancedQuestions(pool, limit) {
    const shuffle = values => {
      const copy = [...values];
      for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      return copy;
    };
    const groups = new Map();
    for (const q of pool) {
      if (!groups.has(q.lectureId)) groups.set(q.lectureId, []);
      groups.get(q.lectureId).push(q);
    }
    const queues = shuffle([...groups.values()].map(shuffle));
    const questions = [];
    while (questions.length < limit) {
      for (const queue of queues) {
        if (queue.length) questions.push(queue.pop());
        if (questions.length === limit) break;
      }
    }
    return questions;
  }

  function validateSavedExam(saved, courseId) {
    if (!saved || !Array.isArray(saved.questions) || !saved.questions.length || saved.questions.length > 1000) return null;
    const validQuestions = saved.questions.every(q =>
      q
      && typeof q.uid === 'string'
      && q.courseId === courseId
      && typeof q.question === 'string'
      && typeof q.lectureLabel === 'string'
      && Array.isArray(q.options)
      && q.options.length >= 2
      && q.options.every(option => typeof option === 'string')
      && Number.isInteger(q.correct)
      && q.correct >= 0
      && q.correct < q.options.length
    ) && new Set(saved.questions.map(q => q.uid)).size === saved.questions.length;

    if (!validQuestions
      || !Number.isInteger(saved.currentIndex)
      || saved.currentIndex < 0
      || saved.currentIndex >= saved.questions.length
      || !Number.isFinite(saved.remainingSec)
      || saved.remainingSec < 0
      || !Number.isFinite(saved.totalSec)
      || saved.totalSec < 0
      || saved.remainingSec > saved.totalSec
      || typeof saved.paused !== 'boolean'
      || typeof saved.submitted !== 'boolean') {
      return null;
    }

    if (saved.totalSec && !saved.paused && !saved.submitted && !Number.isFinite(saved.deadline)) return null;
    if (![0, 600, 900, 1500].includes(saved.totalSec)
      || !Number.isInteger(saved.remainingSec)
      || (saved.deadline !== null && (!Number.isFinite(saved.deadline) || saved.deadline > Date.now() + saved.totalSec * 1000 + 1000))) {
      return null;
    }

    const answers = {};
    for (const q of saved.questions) {
      if (Number.isInteger(saved.answers?.[q.uid]) && saved.answers[q.uid] >= 0 && saved.answers[q.uid] < q.options.length) {
        answers[q.uid] = saved.answers[q.uid];
      }
    }
    const flags = new Set((Array.isArray(saved.flags) ? saved.flags : []).filter(id => saved.questions.some(q => q.uid === id)));

    return {
      ...saved,
      answers,
      flags,
      timerId: null
    };
  }

  function examIdentity(exam) {
    if (!exam) return 'null';
    const uidList = exam.questions.map(q => q.uid);
    const answerPairs = uidList.map(uid => [uid, exam.answers?.[uid] ?? null]);
    const sortedFlags = [...exam.flags].sort();
    return JSON.stringify([
      exam.startedAt ?? null,
      uidList,
      answerPairs,
      sortedFlags,
      exam.currentIndex,
      exam.submitted,
      exam.totalSec,
      exam.paused,
      exam.deadline,
      exam.paused || exam.submitted || !exam.totalSec ? exam.remainingSec : null
    ]);
  }

  function createMidtermEngine({ course, powerData, getPanel, onStorageError }) {
    let allCourseQuestions = [];
    const selectedLectures = new Set();
    let examCountSetting = '10';
    let examTimerSetting = '15';
    let activeExam = null;
    const examKey = `sem2_active_exam_v1:${course.id}`;
    let confirmSubmit = false;
    let bankError = false;
    let bankLoaded = false;

    function persistExam() {
      if (activeExam) {
        saveState(examKey, { ...activeExam, flags: [...activeExam.flags], timerId: null }, onStorageError);
      } else {
        removeState(examKey, onStorageError);
      }
    }

    function stopTimer() {
      if (activeExam && activeExam.timerId) {
        window.clearInterval(activeExam.timerId);
        activeExam.timerId = null;
      }
    }

    function startClock() {
      if (activeExam && activeExam.totalSec && !activeExam.submitted && !activeExam.paused && !activeExam.timerId) {
        activeExam.timerId = window.setInterval(() => tick(), 1000);
      }
    }

    async function ensureAllQuestionsLoaded(retry = false) {
      if (!powerData) return [];
      if (bankLoaded && !retry) return allCourseQuestions;
      const merged = [];
      const seenQuestions = new Set();

      const addQuestion = (q, lecId, lecLabel) => {
        const normKey = String(q.question || '').trim().toLowerCase();
        if (!normKey
          || seenQuestions.has(normKey)
          || !Array.isArray(q.options)
          || q.options.length < 2
          || !Number.isInteger(q.correct)
          || q.correct < 0
          || q.correct >= q.options.length) {
          return;
        }
        seenQuestions.add(normKey);
        merged.push({
          uid: `${course.id}:${lecId}:${q.id || merged.length + 1}`,
          courseId: course.id,
          courseName: course.arabicName,
          lectureId: String(lecId),
          lectureLabel: lecLabel,
          topic: q.topic || 'مفهوم أساسي',
          question: q.question,
          options: q.options || [],
          correct: Number(q.correct || 0),
          explanation: q.explanation || ''
        });
      };

      for (const q of powerData.midtermQuestions || []) {
        addQuestion(q, q.lectureId || '1', q.lectureLabel || `محاضرة ${q.lectureId || 1}`);
      }

      try {
        if (!window.PortalQuestionBank?.load) throw new Error('Question bank loader unavailable');
        const bank = await window.PortalQuestionBank.load({ retry });
        if (!Array.isArray(bank[course.id]) || !bank[course.id].length) throw new Error('Course bank unavailable');
        const bankValid = bank[course.id].every(q =>
          q
          && typeof q.question === 'string'
          && q.question.trim()
          && Array.isArray(q.options)
          && q.options.length >= 2
          && q.options.every(option => typeof option === 'string')
          && Number.isInteger(q.correct)
          && q.correct >= 0
          && q.correct < q.options.length
          && q.lectureId !== undefined
        );
        if (!bankValid) throw new Error('Course bank incomplete');
        for (const q of bank[course.id]) {
          addQuestion(q, q.lectureId || '1', q.lectureLabel || `محاضرة ${q.lectureId || 1}`);
        }
        bankError = false;
        bankLoaded = true;
      } catch {
        bankError = true;
      }

      allCourseQuestions = merged;
      if (selectedLectures.size === 0 && !bankError) {
        for (const q of allCourseQuestions) selectedLectures.add(String(q.lectureId));
      }
      return allCourseQuestions;
    }

    function submit() {
      if (!activeExam || activeExam.submitted) return;
      stopTimer();
      activeExam.submitted = true;
      confirmSubmit = false;
      persistExam();
      render();
      document.getElementById('midterm-result-banner')?.focus();
    }

    function tick(options = {}) {
      if (!activeExam || activeExam.paused || activeExam.submitted || !activeExam.totalSec) return;
      activeExam.remainingSec = Math.max(0, Math.ceil((activeExam.deadline - Date.now()) / 1000));
      const timerEl = document.getElementById('midterm-timer-display');
      if (timerEl) {
        timerEl.textContent = `⏱️ ${formatTime(activeExam.remainingSec)}`;
        timerEl.classList.toggle('is-warning', activeExam.remainingSec <= 60);
      }
      if (!activeExam.remainingSec) {
        if (!options.skipReconcile && reconcile({ shouldRender: true })) return;
        submit();
      }
    }

    function reconcile(options = {}) {
      const shouldRender = options.shouldRender !== false;
      const authoritative = validateSavedExam(readSaved(examKey), course.id);
      if (examIdentity(authoritative) === examIdentity(activeExam)) return false;

      stopTimer();
      activeExam = authoritative;
      if (!activeExam || activeExam.submitted) confirmSubmit = false;

      if (activeExam) {
        tick({ skipReconcile: true });
        startClock();
      }

      const panelMidterm = getPanel();
      if (shouldRender && panelMidterm && panelMidterm.childElementCount) {
        const activeEl = panelMidterm.contains(document.activeElement) ? document.activeElement : null;
        const focusId = activeEl?.id || '';
        const focusOpt = activeEl?.dataset?.midtermOpt;
        const focusJump = activeEl?.dataset?.midtermJump;
        render();
        if (focusId) {
          document.getElementById(focusId)?.focus({ preventScroll: true });
        } else if (focusOpt !== undefined) {
          panelMidterm.querySelector(`[data-midterm-opt="${focusOpt}"]`)?.focus({ preventScroll: true });
        } else if (focusJump !== undefined) {
          panelMidterm.querySelector(`[data-midterm-jump="${focusJump}"]`)?.focus({ preventScroll: true });
        }
      }
      return true;
    }

    function syncFromEnvironment() {
      reconcile({ shouldRender: true });
      tick({ skipReconcile: true });
    }

    function startWithQuestions(questionsPool, durationMinutes) {
      stopTimer();
      if (!questionsPool?.length) return;
      const totalSec = Number(durationMinutes) > 0 ? Number(durationMinutes) * 60 : 0;
      const choiceAttempt = window.PortalQuizChoices.createAttempt();
      const questions = questionsPool.map(q => choiceAttempt.present(q, q.uid));
      const startedAt = Date.now();
      activeExam = {
        startedAt,
        questions,
        answers: {},
        flags: new Set(),
        currentIndex: 0,
        submitted: false,
        totalSec,
        remainingSec: totalSec,
        deadline: totalSec ? startedAt + totalSec * 1000 : null,
        paused: false,
        timerId: null
      };
      confirmSubmit = false;
      persistExam();
      startClock();
      render();
    }

    function render() {
      const panelMidterm = getPanel();
      if (!panelMidterm) return;
      const lectureGroups = new Map();
      for (const q of allCourseQuestions) {
        if (!lectureGroups.has(q.lectureId)) {
          lectureGroups.set(q.lectureId, { id: q.lectureId, label: q.lectureLabel, count: 0 });
        }
        lectureGroups.get(q.lectureId).count += 1;
      }

      if (!activeExam) {
        const scopeChips = [...lectureGroups.values()].map(group => {
          const isSelected = selectedLectures.has(String(group.id));
          return `
            <button type="button" class="midterm-scope-chip" data-toggle-scope-lec="${escapeHtml(group.id)}" aria-pressed="${isSelected ? 'true' : 'false'}">
              <span class="midterm-scope-mark" aria-hidden="true">${isSelected ? '✓' : '+'}</span>
              <span class="midterm-scope-copy"><span dir="auto">${escapeHtml(group.label)}</span><small>${group.count} سؤال</small></span>
            </button>
          `;
        }).join('');

        const availableCount = allCourseQuestions.filter(q => selectedLectures.has(String(q.lectureId))).length;
        const questionCount = availableCount ? (examCountSetting === 'all' ? availableCount : Math.min(Number(examCountSetting), availableCount)) : 0;
        const durationLabel = Number(examTimerSetting) ? `${examTimerSetting} دقيقة` : 'بدون مؤقت';

        panelMidterm.innerHTML = `
          <div class="midterm-config-panel">
            ${bankError ? `<p role="alert">تعذّر تحميل بنك الأسئلة الكامل. البنك غير مكتمل؛ أعد المحاولة قبل بدء الامتحان.</p><button type="button" class="power-action-btn" id="midterm-retry-bank">إعادة تحميل بنك الأسئلة</button>` : ''}
            <div class="midterm-setup-intro">
              <h3 class="smart-card-title">جهّز امتحانك التدريبي</h3>
              <p>اختر محاضراتك، ثم عدد الأسئلة والوقت المناسب لك.</p>
            </div>
            <fieldset class="midterm-scope-field">
              <legend>المحاضرات الداخلة في الامتحان <span>(${availableCount} سؤال متاح)</span></legend>
              <div class="midterm-scope-chips">${scopeChips}</div>
            </fieldset>
            <div class="midterm-config-grid">
              <div class="midterm-config-group">
                <label for="midterm-count-select">عدد الأسئلة</label>
                <select id="midterm-count-select" class="midterm-select">
                  <option value="5" ${examCountSetting === '5' ? 'selected' : ''}>5 أسئلة</option>
                  <option value="10" ${examCountSetting === '10' ? 'selected' : ''}>10 أسئلة</option>
                  <option value="15" ${examCountSetting === '15' ? 'selected' : ''}>15 سؤال</option>
                  <option value="all" ${examCountSetting === 'all' ? 'selected' : ''}>كل الأسئلة (${availableCount})</option>
                </select>
              </div>
              <div class="midterm-config-group">
                <label for="midterm-timer-select">وقت الامتحان</label>
                <select id="midterm-timer-select" class="midterm-select">
                  <option value="10" ${examTimerSetting === '10' ? 'selected' : ''}>10 دقائق</option>
                  <option value="15" ${examTimerSetting === '15' ? 'selected' : ''}>15 دقيقة</option>
                  <option value="25" ${examTimerSetting === '25' ? 'selected' : ''}>25 دقيقة</option>
                  <option value="0" ${examTimerSetting === '0' ? 'selected' : ''}>بدون مؤقت</option>
                </select>
              </div>
            </div>
            <div class="midterm-setup-start">
              <p id="midterm-setup-summary" aria-live="polite">${questionCount} سؤال · ${durationLabel} · ${selectedLectures.size} محاضرات</p>
              <button type="button" class="midterm-start-btn" id="start-midterm-btn" ${availableCount === 0 || bankError ? 'disabled' : ''}>
                ابدأ الامتحان التدريبي
              </button>
              <small>محاولتك تُحفظ على هذا المتصفح. إغلاق النافذة لا يوقف وقت الامتحان.</small>
            </div>
          </div>
        `;
        return;
      }

      const { questions, answers, flags, currentIndex, submitted, remainingSec, totalSec, paused } = activeExam;
      const currentQ = questions[currentIndex];
      const answeredCount = Object.keys(answers).length;
      const chosenIdx = answers[currentQ.uid];

      let score = 0;
      if (submitted) {
        for (const q of questions) {
          if (answers[q.uid] === q.correct) score += 1;
        }
      }

      const pillsHtml = questions.map((q, idx) => {
        const isCurrent = idx === currentIndex;
        const isAns = answers[q.uid] !== undefined;
        const isFlag = flags.has(q.uid);
        let stateClass = '';
        if (submitted) {
          stateClass = answers[q.uid] === q.correct ? 'is-correct-pill' : 'is-wrong-pill';
        } else if (isCurrent) {
          stateClass = 'is-current';
        } else if (isFlag) {
          stateClass = 'is-flagged';
        } else if (isAns) {
          stateClass = 'is-answered';
        }
        return `
          <button type="button" class="midterm-q-pill ${stateClass}" data-midterm-jump="${idx}" ${isCurrent ? 'aria-current="step"' : ''} aria-label="السؤال ${idx + 1}${submitted ? (answers[q.uid] === q.correct ? '، إجابة صحيحة' : '، إجابة غير صحيحة') : `${isAns ? '، تمت الإجابة' : ''}${isFlag ? '، للمراجعة' : ''}`}">
            ${idx + 1}${isFlag && !submitted ? '🚩' : ''}
          </button>
        `;
      }).join('');

      const optionsHtml = currentQ.options.map((opt, idx) => {
        let btnClass = '';
        if (submitted) {
          if (idx === currentQ.correct) btnClass = 'is-correct';
          else if (idx === chosenIdx) btnClass = 'is-wrong';
        } else if (idx === chosenIdx) {
          btnClass = 'is-selected';
        }
        return `
          <button
            type="button"
            class="midterm-opt-btn ${btnClass}"
            data-midterm-opt="${idx}"
            data-midterm-qid="${escapeHtml(String(currentQ.uid || ''))}"
            data-midterm-attempt="${escapeHtml(String(activeExam.startedAt || ''))}"
            aria-pressed="${idx === chosenIdx}"
            ${submitted ? 'disabled' : ''}
          >
            <span>${escapeHtml(opt)}</span>
            <span class="power-tool-badge">${String.fromCharCode(65 + idx)}</span>
          </button>
        `;
      }).join('');

      const summaryHtml = submitted
        ? (() => {
            const pct = Math.round((score / questions.length) * 100);
            return `
              <div class="midterm-config-panel" id="midterm-result-banner" tabindex="-1" role="status">
                <div class="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h3 class="smart-card-title">🏆 نتيجة امتحان الميدتيرم: ${score} من ${questions.length} (${pct}%)</h3>
                    <p class="text-xs text-[var(--text-muted)] mt-1">يمكنك الآن التنقل بين أرقام الأسئلة بالأسفل لمراجعة الإجابات الصحيحة وشرح كل تريكة بالتفصيل.</p>
                  </div>
                  <button type="button" class="power-action-btn is-submit" id="midterm-new-exam-btn">
                    <span>🔄 إعداد امتحان جديد</span>
                  </button>
                </div>
              </div>
            `;
          })()
        : '';

      panelMidterm.innerHTML = `
        ${summaryHtml}
        ${confirmSubmit ? `<div class="midterm-config-panel" role="region" aria-labelledby="midterm-confirm-title">
          <h3 id="midterm-confirm-title">باقي ${questions.length - answeredCount} سؤال بدون إجابة. هل تريد التسليم؟</h3>
          <div><button type="button" class="power-action-btn" id="midterm-cancel-submit">العودة لاستكمال الإجابات</button>
          <button type="button" class="power-action-btn is-submit" id="midterm-confirm-submit">تأكيد التسليم والتصحيح</button></div></div>` : ''}
        <div class="midterm-hud-bar">
          <div class="flex flex-wrap items-center gap-2">
            <span class="midterm-timer-box ${remainingSec > 0 && remainingSec <= 60 && !submitted ? 'is-warning' : ''}" id="midterm-timer-display">
              ${totalSec > 0 ? `⏱️ ${formatTime(remainingSec)}` : '⏱️ تدريب مفتوح'}
            </span>
            ${totalSec > 0 && !submitted ? `
              <button type="button" class="power-action-btn" id="midterm-pause-btn">
                <span>${paused ? '▶️ استئناف' : '⏸️ إيقاف مؤقت'}</span>
              </button>
            ` : ''}
            <span class="text-xs font-bold">تم حل ${answeredCount} من ${questions.length}</span>
          </div>
          <div class="flex flex-wrap items-center gap-2">
            ${!submitted ? `
              <button type="button" class="power-action-btn" id="midterm-flag-btn" data-midterm-qid="${escapeHtml(String(currentQ.uid || ''))}" data-midterm-attempt="${escapeHtml(String(activeExam.startedAt || ''))}">
                <span>${flags.has(currentQ.uid) ? '🚩 إزالة العلامة' : '🚩 علّم للمراجعة'}</span>
              </button>
              <button type="button" class="power-action-btn is-submit" id="midterm-submit-btn">
                <span>تسليم الامتحان</span>
              </button>
            ` : ''}
          </div>
        </div>

        <div class="midterm-q-pills" role="navigation" aria-label="خريطة أسئلة الامتحان">
          ${pillsHtml}
        </div>

        <article class="midterm-question-card" id="midterm-active-question">
          <div class="smart-card-header mb-3">
            <span class="smart-card-title">السؤال ${currentIndex + 1} من ${questions.length} — ${escapeHtml(currentQ.topic)}</span>
            <span class="smart-card-tag">${escapeHtml(currentQ.lectureLabel)}</span>
          </div>
          <div class="midterm-q-prompt">${escapeHtml(currentQ.question)}</div>
          <div class="midterm-options-list">
            ${optionsHtml}
          </div>
          ${submitted ? `
            <div class="midterm-explanation-box" dir="rtl">
              <strong>${chosenIdx === currentQ.correct ? '🎉 إجابتك صحيحة!' : '💡 التفسير والتريكة الصحيحة:'}</strong>
              <p class="mt-1">${escapeHtml(currentQ.explanation)}</p>
            </div>
          ` : ''}
          <div class="flex items-center justify-between gap-2 mt-4 pt-3 border-t border-[var(--border-subtle)]">
            <button type="button" class="power-action-btn" data-midterm-step="prev" ${currentIndex === 0 ? 'disabled' : ''}>
              <span>→ السؤال السابق</span>
            </button>
            <bdi dir="ltr" class="text-xs font-mono font-bold">${currentIndex + 1} / ${questions.length}</bdi>
            <button type="button" class="power-action-btn" data-midterm-step="next" ${currentIndex === questions.length - 1 ? 'disabled' : ''}>
              <span>السؤال التالي ←</span>
            </button>
          </div>
        </article>
      `;
    }

    async function openPanel() {
      const panelMidterm = getPanel();
      if (!panelMidterm) return;
      reconcile({ shouldRender: false });
      if (activeExam) {
        render();
      } else if (!bankLoaded) {
        panelMidterm.innerHTML = '<p role="status">جارٍ تحميل بنك الأسئلة الكامل…</p>';
      }
      await ensureAllQuestionsLoaded();
      const changed = reconcile({ shouldRender: false });
      if (!activeExam || changed) render();
    }

    function handleClick(event) {
      const panelMidterm = getPanel();
      if (!panelMidterm) return false;

      const scopeChip = event.target.closest('[data-toggle-scope-lec]');
      if (scopeChip) {
        const lecId = String(scopeChip.dataset.toggleScopeLec);
        if (selectedLectures.has(lecId) && selectedLectures.size > 1) {
          selectedLectures.delete(lecId);
        } else {
          selectedLectures.add(lecId);
        }
        render();
        [...panelMidterm.querySelectorAll('[data-toggle-scope-lec]')].find(button => button.dataset.toggleScopeLec === lecId)?.focus({ preventScroll: true });
        return true;
      }

      if (event.target.closest('#midterm-retry-bank')) {
        const button = event.target.closest('button');
        if (button) button.disabled = true;
        ensureAllQuestionsLoaded(true).then(render);
        return true;
      }

      if (event.target.closest('#start-midterm-btn')) {
        reconcile({ shouldRender: false });
        if (activeExam) {
          render();
          return true;
        }
        if (!bankError) {
          const pool = allCourseQuestions.filter(q => selectedLectures.has(String(q.lectureId)));
          const limit = examCountSetting === 'all' ? pool.length : Math.min(Number(examCountSetting) || 10, pool.length);
          startWithQuestions(balancedQuestions(pool, limit), Number(examTimerSetting));
        }
        return true;
      }

      const optBtn = event.target.closest('[data-midterm-opt]');
      if (optBtn) {
        const renderedQid = optBtn.dataset.midtermQid || '';
        const renderedAttempt = optBtn.dataset.midtermAttempt || '';
        const option = optBtn.dataset.midtermOpt;
        reconcile({ shouldRender: false });
        tick({ skipReconcile: true });
        if (!activeExam || activeExam.submitted) {
          render();
          return true;
        }
        const q = activeExam.questions[activeExam.currentIndex];
        if (!q || String(q.uid || '') !== renderedQid || String(activeExam.startedAt || '') !== renderedAttempt) {
          render();
          return true;
        }
        activeExam.answers[q.uid] = Number(option);
        persistExam();
        render();
        panelMidterm.querySelector(`[data-midterm-opt="${option}"]`)?.focus();
        return true;
      }

      const jumpBtn = event.target.closest('[data-midterm-jump]');
      if (jumpBtn) {
        reconcile({ shouldRender: false });
        tick({ skipReconcile: true });
        if (!activeExam) {
          render();
          return true;
        }
        activeExam.currentIndex = Math.max(0, Math.min(activeExam.questions.length - 1, Number(jumpBtn.dataset.midtermJump)));
        persistExam();
        render();
        panelMidterm.querySelector(`[data-midterm-jump="${activeExam.currentIndex}"]`)?.focus();
        return true;
      }

      const stepBtn = event.target.closest('[data-midterm-step]');
      if (stepBtn) {
        reconcile({ shouldRender: false });
        tick({ skipReconcile: true });
        if (!activeExam) {
          render();
          return true;
        }
        const delta = stepBtn.dataset.midtermStep === 'next' ? 1 : -1;
        activeExam.currentIndex = Math.max(0, Math.min(activeExam.questions.length - 1, activeExam.currentIndex + delta));
        persistExam();
        render();
        panelMidterm.querySelector('.midterm-q-prompt')?.setAttribute('tabindex', '-1');
        panelMidterm.querySelector('.midterm-q-prompt')?.focus();
        return true;
      }

      const flagBtn = event.target.closest('#midterm-flag-btn');
      if (flagBtn) {
        const renderedQid = flagBtn.dataset.midtermQid || '';
        const renderedAttempt = flagBtn.dataset.midtermAttempt || '';
        reconcile({ shouldRender: false });
        tick({ skipReconcile: true });
        if (!activeExam || activeExam.submitted) {
          render();
          return true;
        }
        const q = activeExam.questions[activeExam.currentIndex];
        if (!q || String(q.uid || '') !== renderedQid || String(activeExam.startedAt || '') !== renderedAttempt) {
          render();
          return true;
        }
        if (activeExam.flags.has(q.uid)) activeExam.flags.delete(q.uid);
        else activeExam.flags.add(q.uid);
        persistExam();
        render();
        document.getElementById('midterm-flag-btn')?.focus();
        return true;
      }

      if (event.target.closest('#midterm-pause-btn')) {
        reconcile({ shouldRender: false });
        tick({ skipReconcile: true });
        if (!activeExam || activeExam.submitted) {
          render();
          return true;
        }
        activeExam.paused = !activeExam.paused;
        if (activeExam.paused) {
          stopTimer();
          activeExam.deadline = null;
        } else {
          activeExam.deadline = Date.now() + activeExam.remainingSec * 1000;
          startClock();
        }
        persistExam();
        render();
        document.getElementById('midterm-pause-btn')?.focus();
        return true;
      }

      if (event.target.closest('#midterm-cancel-submit')) {
        confirmSubmit = false;
        render();
        document.getElementById('midterm-submit-btn')?.focus();
        return true;
      }

      if (event.target.closest('#midterm-confirm-submit')) {
        reconcile({ shouldRender: false });
        if (!activeExam || activeExam.submitted) {
          render();
          return true;
        }
        submit();
        return true;
      }

      if (event.target.closest('#midterm-submit-btn')) {
        reconcile({ shouldRender: false });
        tick({ skipReconcile: true });
        if (!activeExam || activeExam.submitted) {
          render();
          return true;
        }
        if (Object.keys(activeExam.answers).length < activeExam.questions.length) {
          confirmSubmit = true;
          render();
          document.getElementById('midterm-cancel-submit')?.focus();
          return true;
        }
        submit();
        return true;
      }

      if (event.target.closest('#midterm-new-exam-btn')) {
        stopTimer();
        activeExam = null;
        confirmSubmit = false;
        persistExam();
        render();
        return true;
      }

      return false;
    }

    function handleChange(event) {
      if (event.target.id === 'midterm-count-select') {
        examCountSetting = event.target.value;
        render();
        document.getElementById('midterm-count-select')?.focus({ preventScroll: true });
        return true;
      }
      if (event.target.id === 'midterm-timer-select') {
        examTimerSetting = event.target.value;
        render();
        document.getElementById('midterm-timer-select')?.focus({ preventScroll: true });
        return true;
      }
      return false;
    }

    function handleStorage(event) {
      if (event.key === examKey || event.key === null) {
        syncFromEnvironment();
      }
    }

    // استعادة المحاولة المحفوظة لهذه المادة فقط
    reconcile({ shouldRender: false });

    return {
      examKey,
      openPanel,
      render,
      tick,
      reconcile,
      syncFromEnvironment,
      handleClick,
      handleChange,
      handleStorage
    };
  }

  window.PortalMidtermEngine = {
    create: createMidtermEngine
  };
})();
