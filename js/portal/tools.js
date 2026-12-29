/* The study timer in the dialog and the top bar; backup, sharing and printing. */
(function () {
  'use strict';

  const portal = window.KernalPortal;
  const {one, all, icon, dialog} = portal;

  /* Study timer: the top bar shows the time that is left, also while the dialog is closed */

  const timer = window.PortalStudyTimer.create({onChange: showTime, onStorageError: dialog.warnAboutStorage});

  function timerMessage({running, remainingSec, sessionId}) {
    if (running) return 'وقت التركيز';
    if (!remainingSec) return 'وقت الراحة';
    return sessionId ? 'متوقّف مؤقّتًا' : 'جاهز تبدأ؟';
  }

  function showTime() {
    const current = timer.current();
    const time = window.PortalSavedState.formatTime(current.remainingSec);
    const isUnderWay = Boolean(current.sessionId) && current.remainingSec > 0;
    const button = one('.timer-icon');
    if (button) {
      const readout = one('[data-study-timer-readout]', button);
      readout.hidden = !isUnderWay;
      readout.textContent = time;
      button.classList.toggle('has-time', isUnderWay);
      button.title = isUnderWay ? `مؤقّت المذاكرة · ${time}` : 'مؤقّت التركيز';
    }
    if (!dialog.isOpen('timer')) return;

    one('.timer-face').style.setProperty('--remaining', `${(current.remainingSec / current.totalSec) * 100}%`);
    one('#clock-time').textContent = time;
    one('#clock-msg').textContent = timerMessage(current);
    const toggle = one('#study-timer-toggle-btn');
    const label = current.running ? 'إيقاف مؤقّت' : isUnderWay ? 'كمّل' : 'ابدأ التركيز';
    if (toggle.dataset.label !== label) {
      toggle.dataset.label = label;
      toggle.innerHTML = icon(current.running ? 'pause' : 'play') + label;
    }
    for (const preset of all('[data-timer-preset]')) {
      preset.setAttribute('aria-pressed', String(Number(preset.dataset.timerPreset) === current.presetMin));
      preset.disabled = current.running;
    }
    one('#timer-completed-sessions').textContent = String(timer.finishedSessions());
  }

  function openTimer() {
    dialog.open('timer', 'مؤقّت التركيز', `<div id="power-panel-timer">
      <div class="timer-face"><div class="clock-inner">
        <time id="clock-time" dir="ltr"></time><span id="clock-msg"></span>
      </div></div>
      <div class="select-grid" role="group" aria-label="مدة التركيز">
        ${[15, 25, 45].map(minutes => `<button type="button" data-timer-preset="${minutes}">${minutes} دقيقة</button>`).join('')}
      </div>
      <div class="dialog-footer">
        <button type="button" class="btn primary" id="study-timer-toggle-btn"></button>
        <button type="button" class="btn quiet" id="study-timer-reset-btn">${icon('rotate-ccw')}إعادة</button>
      </div>
      <div class="timer-counter"><button type="button" data-timer-preset="5">${icon('coffee')}استراحة 5 دقائق</button>
        <span>الجلسات المكتملة: <b id="timer-completed-sessions"></b></span></div>
      <p class="fineprint">تقدر تقفل النافذة. المؤقّت بيكمّل وقتك وإنت بتتنقّل بين المواد.</p>
    </div>`);
    showTime();
  }

  portal.onClick('[data-action="timer"]', openTimer);
  portal.onClick('#study-timer-toggle-btn', timer.toggle);
  portal.onClick('#study-timer-reset-btn', timer.restart);
  portal.onClick('[data-timer-preset]', ({dataset}) => timer.choose(Number(dataset.timerPreset)));

  // The timer may have changed in another tab, or run out while this page was put away.
  window.addEventListener('storage', timer.handleStorage);
  window.addEventListener('focus', timer.refresh);
  window.addEventListener('pageshow', timer.refresh);

  /* Backup, sharing and printing */

  portal.onClick('[data-action="backup"]', () => {
    dialog.close();
    window.PortalBackupWindow.open();
  });

  portal.onClick('[data-action="share"]', async () => {
    dialog.close();
    try {
      await navigator.clipboard.writeText(location.href);
      dialog.say('تم نسخ الرابط بنجاح');
    } catch {
      dialog.open('share', 'انسخ الرابط يدويًا', `<p>تعذر النسخ التلقائي. حدّد الرابط وانسخه من هنا.</p>
        <input class="link-to-copy" dir="ltr" readonly aria-label="الرابط المطلوب نسخه">`);
      const field = one('.link-to-copy');
      field.value = location.href;
      field.select();
    }
  });

  portal.onClick('[data-action="print"]', () => {
    dialog.close();
    requestAnimationFrame(() => window.print());
  });

  portal.tools = {showTime};
  timer.refresh();
})();
