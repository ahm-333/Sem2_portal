/**
 * ==============================================================================
 * محرك مؤقت المذاكرة والتركيز (Study Timer Engine)
 * ==============================================================================
 */
(function () {
  'use strict';

  const TIMER_SESSIONS_KEY = 'sem2_study_timer_sessions_v1';
  const TIMER_ACTIVE_KEY = 'sem2_study_timer_active_v1';
  const TIMER_COMPLETED_PREFIX = 'sem2_study_timer_completed_v1:';
  const validTimerId = value => typeof value === 'string' && /^[\w.:-]{1,128}$/.test(value);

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

  function readSaved(key) {
    try {
      const storage = window.PortalStorage && typeof window.PortalStorage.getItem === 'function'
        ? window.PortalStorage
        : window.localStorage;
      return JSON.parse(storage.getItem(key));
    } catch {
      return null;
    }
  }

  function saveState(key, value, onStorageError) {
    try {
      const storage = window.PortalStorage && typeof window.PortalStorage.setItem === 'function'
        ? window.PortalStorage
        : window.localStorage;
      const saved = storage.setItem(key, JSON.stringify(value));
      if (saved === false) throw new Error('unavailable');
      return true;
    } catch {
      if (typeof onStorageError === 'function') onStorageError();
      return false;
    }
  }

  function validatedStudyTimer(saved) {
    if (!saved
      || ![5, 15, 25, 45].includes(saved.presetMin)
      || saved.totalSec !== saved.presetMin * 60
      || !Number.isInteger(saved.remainingSec)
      || saved.remainingSec < 0
      || saved.remainingSec > saved.totalSec
      || typeof saved.running !== 'boolean'
      || (saved.sessionId && !validTimerId(saved.sessionId))) {
      return null;
    }
    if (saved.running && (!Number.isFinite(saved.deadline) || saved.deadline <= 0 || saved.deadline > Date.now() + saved.totalSec * 1000 + 1000)) {
      return null;
    }
    return {
      presetMin: saved.presetMin,
      totalSec: saved.totalSec,
      remainingSec: saved.remainingSec,
      running: saved.running,
      deadline: saved.running ? saved.deadline : null,
      sessionId: saved.sessionId || (saved.running ? `legacy:${saved.totalSec}:${saved.deadline}` : null)
    };
  }

  function isSameTimerState(a, b) {
    return a.sessionId === b.sessionId
      && a.presetMin === b.presetMin
      && a.totalSec === b.totalSec
      && a.running === b.running
      && a.deadline === b.deadline
      && (a.running || a.remainingSec === b.remainingSec);
  }

  function createStudyTimerEngine({ getPanel, onStorageError }) {
    let completedCacheReady = false;
    let cachedLegacyCount = 0;
    const cachedPersistedIds = new Set();
    const inMemoryCompletedIds = new Set();

    const studyTimer = {
      presetMin: 25,
      totalSec: 25 * 60,
      remainingSec: 25 * 60,
      deadline: null,
      sessionId: null,
      running: false,
      intervalId: null
    };

    function hydrateCompletedSessions() {
      cachedLegacyCount = 0;
      cachedPersistedIds.clear();
      try {
        const raw = window.PortalStorage && typeof window.PortalStorage.getItem === 'function'
          ? window.PortalStorage.getItem(TIMER_SESSIONS_KEY)
          : window.localStorage.getItem(TIMER_SESSIONS_KEY);
        cachedLegacyCount = Math.max(0, Number(raw) || 0);
        for (let i = 0; i < window.localStorage.length; i++) {
          const storageKey = window.localStorage.key(i);
          const sessionId = storageKey?.startsWith(TIMER_COMPLETED_PREFIX) && storageKey.slice(TIMER_COMPLETED_PREFIX.length);
          if (validTimerId(sessionId) && window.localStorage.getItem(storageKey) === '1') {
            cachedPersistedIds.add(sessionId);
            inMemoryCompletedIds.delete(sessionId);
          }
        }
      } catch {
        // الحالات المحفوظة في الذاكرة تبقى متاحة عند تعذر التخزين
      }
      completedCacheReady = true;
    }

    function getCompletedTimerSessions() {
      if (!completedCacheReady) hydrateCompletedSessions();
      return cachedLegacyCount + cachedPersistedIds.size + inMemoryCompletedIds.size;
    }

    function incrementCompletedTimerSessions(sessionId) {
      if (!completedCacheReady) hydrateCompletedSessions();
      if (!validTimerId(sessionId)) return false;
      try {
        if (window.PortalStorage && typeof window.PortalStorage.setItem === 'function') {
          if (window.PortalStorage.setItem(TIMER_COMPLETED_PREFIX + sessionId, '1') === false) throw new Error('unavailable');
        } else {
          window.localStorage.setItem(TIMER_COMPLETED_PREFIX + sessionId, '1');
        }
        cachedPersistedIds.add(sessionId);
        inMemoryCompletedIds.delete(sessionId);
        return true;
      } catch {
        if (!cachedPersistedIds.has(sessionId)) inMemoryCompletedIds.add(sessionId);
        return false;
      }
    }

    function syncCompletedStorageEvent(event) {
      if (!completedCacheReady || event.key === null) {
        hydrateCompletedSessions();
        return;
      }
      if (event.key === TIMER_SESSIONS_KEY) {
        cachedLegacyCount = Math.max(0, Number(event.newValue) || 0);
        return;
      }
      if (event.key?.startsWith(TIMER_COMPLETED_PREFIX)) {
        const sessionId = event.key.slice(TIMER_COMPLETED_PREFIX.length);
        if (!validTimerId(sessionId)) return;
        if (event.newValue === '1') {
          cachedPersistedIds.add(sessionId);
          inMemoryCompletedIds.delete(sessionId);
        } else {
          cachedPersistedIds.delete(sessionId);
        }
      }
    }

    function updateCompletedSessionNode() {
      const completedEl = document.getElementById('timer-completed-sessions');
      if (completedEl) completedEl.textContent = String(getCompletedTimerSessions());
    }

    function updateReadouts() {
      const formatted = formatTime(studyTimer.remainingSec);
      document.querySelectorAll('[data-study-timer-readout]').forEach(el => {
        if (el.textContent !== formatted) el.textContent = formatted;
      });
      const bigDigits = document.getElementById('study-timer-big-digits');
      if (bigDigits && bigDigits.textContent !== formatted) bigDigits.textContent = formatted;
    }

    function persist() {
      saveState(TIMER_ACTIVE_KEY, { ...studyTimer, intervalId: null }, onStorageError);
    }

    function render() {
      const panelTimer = getPanel();
      if (!panelTimer) return;
      const presets = [
        [25, '25 دقيقة (بومودورو قياسي)'],
        [45, '45 دقيقة (تركيز عميق)'],
        [15, '15 دقيقة (مراجعة سريعة)'],
        [5, '5 دقائق (استراحة قصيرة)']
      ];
      const completedSessions = getCompletedTimerSessions();

      panelTimer.innerHTML = `
        <div class="study-timer-box">
          <span class="smart-card-tag">⏱️ مؤقت المذاكرة والتركيز (Pomodoro Focus Timer)</span>
          <div class="study-timer-digits" id="study-timer-big-digits">${formatTime(studyTimer.remainingSec)}</div>
          <p class="text-xs text-[var(--text-muted)]">يستمر المؤقت أثناء التنقل وإعادة التحميل على هذا المتصفح. الحفظ محلي على جهازك فقط • الجلسات المكتملة: <strong id="timer-completed-sessions">${completedSessions}</strong></p>
          <div class="study-timer-presets" role="group" aria-label="مدد المؤقت الجاهزة">
            ${presets.map(([min, label]) => `
              <button type="button" class="power-action-btn ${studyTimer.presetMin === min ? 'is-active-preset' : ''}" data-timer-preset="${min}">
                <span>${escapeHtml(label)}</span>
              </button>
            `).join('')}
          </div>
          <div class="study-timer-controls">
            <button type="button" class="power-action-btn is-submit" id="study-timer-toggle-btn">
              <span>${studyTimer.running ? '⏸️ إيقاف مؤقت' : '▶️ ابدأ المؤقت الآن'}</span>
            </button>
            <button type="button" class="power-action-btn" id="study-timer-reset-btn">
              <span>🔄 إعادة ضبط (${studyTimer.presetMin}:00)</span>
            </button>
          </div>
        </div>
      `;
    }

    function reconcile() {
      const authoritative = validatedStudyTimer(readSaved(TIMER_ACTIVE_KEY)) || {
        presetMin: 25,
        totalSec: 1500,
        remainingSec: 1500,
        running: false,
        deadline: null,
        sessionId: null
      };
      if (isSameTimerState(authoritative, studyTimer)) return false;
      if (studyTimer.intervalId) window.clearInterval(studyTimer.intervalId);
      Object.assign(studyTimer, authoritative, { intervalId: null });
      if (studyTimer.running) studyTimer.intervalId = window.setInterval(tick, 1000);
      const panelTimer = getPanel();
      const focusedId = panelTimer && panelTimer.contains(document.activeElement) ? document.activeElement.id : '';
      if (panelTimer && panelTimer.childElementCount) render();
      if (focusedId) document.getElementById(focusedId)?.focus({ preventScroll: true });
      updateReadouts();
      return true;
    }

    function tick() {
      if (!studyTimer.running) return;
      studyTimer.remainingSec = Math.max(0, Math.min(studyTimer.totalSec, Math.ceil((studyTimer.deadline - Date.now()) / 1000)));
      updateReadouts();
      if (!studyTimer.remainingSec) {
        if (reconcile()) return;
        studyTimer.running = false;
        studyTimer.deadline = null;
        window.clearInterval(studyTimer.intervalId);
        studyTimer.intervalId = null;
        persist();
        if (!incrementCompletedTimerSessions(studyTimer.sessionId) && typeof onStorageError === 'function') {
          onStorageError();
        }
        render();
        updateReadouts();
      }
    }

    function syncFromEnvironment(options = {}) {
      if (options.persisted) hydrateCompletedSessions();
      reconcile();
      tick();
      updateCompletedSessionNode();
    }

    function toggle() {
      reconcile();
      tick();
      if (studyTimer.running) {
        studyTimer.running = false;
        window.clearInterval(studyTimer.intervalId);
        studyTimer.intervalId = null;
        studyTimer.deadline = null;
      } else {
        if (!studyTimer.remainingSec) {
          studyTimer.remainingSec = studyTimer.totalSec;
          studyTimer.sessionId = null;
        }
        if (!studyTimer.sessionId) {
          studyTimer.sessionId = window.crypto?.randomUUID?.() || (Date.now().toString(36) + '.' + Math.random().toString(36).slice(2));
        }
        studyTimer.running = true;
        studyTimer.deadline = Date.now() + studyTimer.remainingSec * 1000;
        studyTimer.intervalId = window.setInterval(tick, 1000);
      }
      persist();
      render();
      updateReadouts();
    }

    function setPreset(minutes, options = {}) {
      if (!options.skipReconcile) reconcile();
      if (studyTimer.intervalId) {
        window.clearInterval(studyTimer.intervalId);
        studyTimer.intervalId = null;
      }
      studyTimer.running = false;
      studyTimer.presetMin = minutes;
      studyTimer.totalSec = minutes * 60;
      studyTimer.remainingSec = minutes * 60;
      studyTimer.deadline = null;
      studyTimer.sessionId = null;
      persist();
      render();
      updateReadouts();
    }

    function handleClick(event) {
      const presetBtn = event.target.closest('[data-timer-preset]');
      if (presetBtn) {
        setPreset(Number(presetBtn.dataset.timerPreset));
        return true;
      }

      if (event.target.closest('#study-timer-toggle-btn')) {
        toggle();
        return true;
      }

      if (event.target.closest('#study-timer-reset-btn')) {
        reconcile();
        setPreset(studyTimer.presetMin, { skipReconcile: true });
        return true;
      }

      return false;
    }

    function handleStorage(event) {
      if (event.key === TIMER_ACTIVE_KEY || event.key === null) {
        reconcile();
        tick();
      }
      if (event.key === TIMER_SESSIONS_KEY || event.key?.startsWith(TIMER_COMPLETED_PREFIX) || event.key === null) {
        syncCompletedStorageEvent(event);
        updateCompletedSessionNode();
      }
    }

    hydrateCompletedSessions();
    reconcile();
    tick();
    updateReadouts();

    return {
      TIMER_ACTIVE_KEY,
      TIMER_SESSIONS_KEY,
      TIMER_COMPLETED_PREFIX,
      render,
      reconcile,
      tick,
      syncFromEnvironment,
      updateReadouts,
      handleClick,
      handleStorage
    };
  }

  window.PortalStudyTimerEngine = {
    create: createStudyTimerEngine,
    formatTime
  };
})();
