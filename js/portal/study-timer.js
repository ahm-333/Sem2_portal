/* The study timer. What is saved is the moment it ends, so it keeps counting on every page and in every tab. */
(function () {
  'use strict';

  const {read, write} = window.PortalSavedState;
  const ACTIVE_KEY = 'sem2_study_timer_active_v1';
  const FINISHED_PREFIX = 'sem2_study_timer_completed_v1:';
  // The number of sessions finished before each of them was saved under its own name.
  const EARLIER_COUNT_KEY = 'sem2_study_timer_sessions_v1';

  const isSessionId = value => typeof value === 'string' && /^[\w.:-]{1,128}$/.test(value);
  const newSessionId = () => window.crypto?.randomUUID?.() || `${Date.now().toString(36)}.${Math.random().toString(36).slice(2)}`;
  const ready = minutes => ({
    presetMin: minutes, totalSec: minutes * 60, remainingSec: minutes * 60, running: false, deadline: null, sessionId: null
  });

  // The saved timer, or null when there is none or it is damaged.
  function checked(saved) {
    if (![5, 15, 25, 45].includes(saved?.presetMin)) return null;
    const {presetMin, remainingSec, running, deadline, sessionId} = saved;
    const totalSec = presetMin * 60;
    if (saved.totalSec !== totalSec || typeof running !== 'boolean') return null;
    if (!Number.isInteger(remainingSec) || remainingSec < 0 || remainingSec > totalSec) return null;
    if (sessionId ? !isSessionId(sessionId) : running) return null;
    if (running && !(deadline > 0 && deadline <= Date.now() + totalSec * 1000 + 1000)) return null;
    return {presetMin, totalSec, remainingSec, running, deadline: running ? deadline : null, sessionId: sessionId || null};
  }

  function isSame(a, b) {
    return ['sessionId', 'presetMin', 'running', 'deadline'].every(field => a[field] === b[field]) &&
      (a.running || a.remainingSec === b.remainingSec);
  }

  function create({onChange, onStorageError}) {
    let timer = ready(25);
    let interval = 0;
    const finishedUnsaved = new Set();

    function follow() {
      window.clearInterval(interval);
      interval = timer.running ? window.setInterval(tick, 1000) : 0;
      onChange();
    }

    function change(values) {
      timer = {...timer, ...values};
      write(ACTIVE_KEY, timer, onStorageError);
      follow();
    }

    // Another tab may have paused, changed or finished the timer.
    function reconcile() {
      const saved = checked(read(ACTIVE_KEY)) || ready(25);
      if (isSame(saved, timer)) return false;
      timer = saved;
      follow();
      return true;
    }

    function tick() {
      if (!timer.running) return;
      const left = Math.ceil((timer.deadline - Date.now()) / 1000);
      timer.remainingSec = Math.max(0, Math.min(timer.totalSec, left));
      onChange();
      if (timer.remainingSec || reconcile()) return;
      if (!window.PortalStorage.setItem(FINISHED_PREFIX + timer.sessionId, '1')) finishedUnsaved.add(timer.sessionId);
      change({running: false, deadline: null});
    }

    function refresh() {
      reconcile();
      tick();
    }

    // A session has one name in every tab, so it is counted once.
    function finishedSessions() {
      const finished = new Set(finishedUnsaved);
      try {
        for (const [key, value] of Object.entries(window.localStorage)) {
          if (key.startsWith(FINISHED_PREFIX) && value === '1') finished.add(key.slice(FINISHED_PREFIX.length));
        }
      } catch {
        // Without storage only this page's own sessions are known.
      }
      return finished.size + (Number(window.PortalStorage.getItem(EARLIER_COUNT_KEY)) || 0);
    }

    return {
      refresh,
      finishedSessions,
      current: () => timer,
      toggle() {
        refresh();
        if (timer.running) return change({running: false, deadline: null});
        const isFinished = timer.remainingSec === 0;
        const remainingSec = isFinished ? timer.totalSec : timer.remainingSec;
        const sessionId = isFinished || !timer.sessionId ? newSessionId() : timer.sessionId;
        change({running: true, remainingSec, sessionId, deadline: Date.now() + remainingSec * 1000});
      },
      choose: minutes => change(ready(minutes)),
      restart() {
        reconcile();
        change(ready(timer.presetMin));
      },
      handleStorage({key}) {
        if (key === null || key === ACTIVE_KEY) refresh();
        else if (key === EARLIER_COUNT_KEY || key.startsWith(FINISHED_PREFIX)) onChange();
      }
    };
  }

  window.PortalStudyTimer = {create};
})();
