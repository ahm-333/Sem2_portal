/* The backup window: saves the student's progress to a file, and restores one after showing what is in it. */
(function () {
  'use strict';

  const {one, all, escape, icon} = window.KernalPortal;
  const service = window.PortalStudyBackup;
  const kilobytes = bytes => (bytes < 1024 ? `${bytes} بايت` : `${(bytes / 1024).toFixed(1)} كيلوبايت`);

  const element = document.createElement('dialog');
  element.id = 'backup-window';
  element.setAttribute('aria-labelledby', 'backup-title');
  document.body.append(element);
  const part = name => one(`#backup-${name}`, element);

  // The chosen file, once it was read and found valid. Another file, or closing the window, ends an unfinished reading.
  let chosen = null;
  let reading = 0;

  function say(tone, text, {isFocused = false} = {}) {
    const banner = part('status-banner');
    banner.className = `backup-status backup-status-${tone}`;
    banner.textContent = text;
    banner.hidden = false;
    if (isFocused) banner.focus({preventScroll: true});
  }

  /* Drawing */

  function coverageList(title, entries) {
    return `<div class="backup-manifest-col"><h4>${title}</h4><ul>
      ${entries.map(({label, keys}) => `<li><span>${escape(label)}</span><code dir="ltr">${escape(keys.join(' ، '))}</code></li>`).join('')}
    </ul></div>`;
  }

  function content() {
    const {included, excluded} = service.getCoverageManifest();
    return `<div class="backup-modal-box" id="backup-box">
      <div class="backup-modal-header">
        <div class="backup-modal-title-wrap">
          <span class="backup-modal-icon" aria-hidden="true">${icon('archive')}</span>
          <div>
            <h2 id="backup-title">النسخة الاحتياطية لتقدم المذاكرة</h2>
            <p class="backup-modal-subtitle">صدّر سجل المذاكرة والاختبارات في ملف محلي أو استرجعه بعد المعاينة.</p>
          </div>
        </div>
        <button type="button" class="backup-close-btn" id="backup-close" aria-label="إغلاق نافذة النسخ الاحتياطي">${icon('x')}</button>
      </div>
      <div id="backup-status-banner" role="status" aria-live="polite" tabindex="-1" hidden></div>
      <div class="backup-modal-body">
        <section class="backup-card" aria-labelledby="backup-current-heading">
          <div class="backup-card-head">
            <h3 id="backup-current-heading">الحالة الحالية على المتصفح</h3>
            <span id="backup-storage-pill"></span>
          </div>
          <div id="backup-current-summary" class="backup-metrics-grid"></div>
        </section>
        <section class="backup-card" aria-labelledby="backup-export-heading">
          <h3 id="backup-export-heading">1. تحميل نسخة احتياطية</h3>
          <p class="backup-card-desc">يحفظ التقدم الحالي وسجل الاختبارات ومواضع الدروس وعلامات الأقسام في ملف واحد بحد أقصى 1 ميجابايت.</p>
          <button type="button" id="backup-export-btn" class="backup-btn-primary">${icon('download')}<span>تحميل النسخة الاحتياطية</span></button>
        </section>
        <section class="backup-card" aria-labelledby="backup-restore-heading">
          <h3 id="backup-restore-heading">2. استرجاع نسخة من ملف</h3>
          <p class="backup-card-desc">اختر ملف نسخة احتياطية بصيغة قياسية للمعاينة أولًا. لن يتغير أي شيء قبل تأكيدك اليدوي.</p>
          <div class="backup-file-field">
            <label for="backup-file-input" class="backup-file-label">ملف النسخة الاحتياطية (JSON بحد أقصى 1 ميجابايت)</label>
            <input id="backup-file-input" type="file" accept=".json,application/json" class="backup-file-input">
          </div>
          <div id="backup-preview-panel" class="backup-preview-box" hidden></div>
        </section>
        <details class="backup-manifest-details" open>
          <summary>نطاق النسخة الاحتياطية وما يتم استثناؤه</summary>
          <div class="backup-manifest-grid">
            ${coverageList('بيانات مشمولة في النسخة:', included)}
            ${coverageList('بيانات مستثناة (تظل كما هي):', excluded)}
          </div>
        </details>
      </div>
    </div>`;
  }

  // Damaged data is never saved to a file or replaced, so the student can still ask for help with it.
  function showCurrent() {
    const current = service.getStatusSummary();
    const pill = part('storage-pill');
    for (const control of all('#backup-export-btn, #backup-file-input, #backup-confirm-restore-btn', element)) control.disabled = !current.ok;
    if (!current.ok) {
      pill.textContent = 'متوقف لحماية البيانات';
      pill.className = 'backup-storage-pill is-danger';
      say('error', current.message);
      return;
    }
    pill.textContent = current.writable ? 'حفظ دائم جاهز' : 'وضع الجلسة المؤقتة (التصدير فقط)';
    pill.className = `backup-storage-pill ${current.writable ? 'is-ok' : 'is-warn'}`;
    const {startedCount, completedCount, readerCount, quizCount, bridgeCount, checkCount} = current.summary;
    part('current-summary').innerHTML = [
      ['دروس مبدوءة', startedCount],
      ['دروس مكتملة', completedCount],
      ['مواضع القراءة', readerCount],
      ['اختبارات محفوظة', quizCount],
      ['مواضع مستقلة', bridgeCount],
      ['علامات الأقسام', checkCount]
    ].map(([name, count]) => `<div class="backup-metric-item"><strong>${count}</strong><span>${name}</span></div>`).join('');
  }

  function notesOn({staleQuizCount, orphanCount}) {
    return [
      staleQuizCount && `يحتوي الملف على ${staleQuizCount} اختبار من إصدار أسئلة سابق؛ سيتم الاحتفاظ بالدرجات المكتملة ومسح المسودة غير المتطابقة.`,
      orphanCount && `يحتوي الملف على ${orphanCount} سجل غير منشور حاليًا وسيُحفظ بأمان دون إظهاره في الإجماليات.`
    ].filter(Boolean).join(' ');
  }

  function showPreview(confirmLabel = 'تأكيد الاسترجاع الآن') {
    const {preview} = chosen;
    const {incoming} = preview;
    const current = preview.current || {};
    const date = new Intl.DateTimeFormat('ar-EG', {dateStyle: 'medium', timeStyle: 'short'}).format(new Date(preview.exportedAt));
    const notes = notesOn(incoming);
    const rows = [
      ['الدروس المسجلة', 'itemCount'],
      ['الدروس المكتملة', 'completedCount'],
      ['مواضع القراءة', 'readerCount'],
      ['سجلات الكويز', 'quizCount'],
      ['مواضع الدروس المستقلة', 'bridgeCount'],
      ['علامات الأقسام المحلية', 'checkCount'],
      ...(current.orphanCount || incoming.orphanCount ? [['سجلات غير منشورة', 'orphanCount']] : [])
    ];
    const panel = part('preview-panel');
    panel.innerHTML = `
      <div class="backup-warning-box" role="note">
        ${icon('triangle-alert')}
        <span>تحذير: عند التأكيد سيتم استبدال سجل المذاكرة ومواضع الدروس وعلامات الأقسام الحالية بمحتوى الملف فقط، ولن تتأثر بيانات الشعبة أو الثيم أو المؤقت.</span>
      </div>
      <p class="backup-preview-meta">تاريخ إنشاء النسخة: ${date} — إصدار التنسيق v${preview.formatVersion} (مخطط السجل v${preview.schemaVersion})</p>
      ${notes ? `<p class="backup-preview-notes">${notes}</p>` : ''}
      <div class="backup-compare-wrap"><table class="backup-compare-table">
        <thead><tr><th scope="col">العنصر</th><th scope="col">الحالي على جهازك</th><th scope="col">الموجود في الملف</th></tr></thead>
        <tbody>${rows.map(([name, field]) => `<tr><th scope="row">${name}</th><td>${current[field] || 0}</td><td>${incoming[field] || 0}</td></tr>`).join('')}</tbody>
      </table></div>
      <div class="backup-confirm-actions">
        <button type="button" id="backup-confirm-restore-btn" class="backup-btn-primary">${icon('rotate-ccw')}<span>${confirmLabel}</span></button>
        <button type="button" id="backup-cancel-restore-btn" class="backup-btn-secondary">إلغاء</button>
      </div>`;
    panel.hidden = false;
  }

  function forgetFile() {
    chosen = null;
    reading += 1;
    if (!part('preview-panel')) return;
    part('preview-panel').hidden = true;
    part('file-input').value = '';
  }

  /* Saving and restoring */

  function save() {
    const backup = service.exportBackup();
    if (!backup.ok) return say('error', backup.message, {isFocused: true});
    const link = document.createElement('a');
    link.href = URL.createObjectURL(new Blob([backup.json], {type: 'application/json;charset=utf-8'}));
    link.download = backup.fileName;
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
    say('success', `تم تجهيز وتحميل النسخة الاحتياطية (${backup.fileName} — ${kilobytes(backup.bytes)}).`);
  }

  async function readFile(file) {
    forgetFile();
    const refuse = text => {
      forgetFile();
      say('error', text, {isFocused: true});
    };
    if (file.size > service.MAX_BYTES) return refuse('حجم الملف أكبر من الحد المسموح (1 ميجابايت). تم رفض الملف لحماية المتصفح.');
    if (!file.size) return refuse('الملف المختار فاضي ولا يحتوي على نسخة احتياطية.');
    const thisReading = reading;
    const bytes = await file.arrayBuffer().then(buffer => new Uint8Array(buffer)).catch(() => null);
    if (thisReading !== reading) return;
    if (!bytes) return refuse('تعذر قراءة الملف المختار.');
    const {ok, message, preview} = service.inspectBackup(bytes);
    if (!ok) return refuse(message);
    chosen = {bytes, preview};
    showPreview();
    say('info', 'تمت قراءة الملف ومعاينته بنجاح. راجع المقارنة ثم اضغط "تأكيد الاسترجاع الآن" للتطبيق.');
    part('confirm-restore-btn').focus({preventScroll: true});
  }

  function restore() {
    const result = service.restoreBackup(chosen.bytes, {confirmed: true, expectedRevision: chosen.preview.revisionToken});
    if (result.restored) {
      forgetFile();
      showCurrent();
      say('success', 'تم استرجاع النسخة الاحتياطية بنجاح مع الحفاظ على الشعبة والثيم وبيانات الجلسة.', {isFocused: true});
    } else if (result.reason === 'concurrent_change' && result.refreshedPreview) {
      // Another tab changed something after the comparison was drawn, so the student sees it again first.
      chosen.preview = result.refreshedPreview;
      showPreview('تأكيد الاسترجاع بعد التحديث');
      showCurrent();
      say('warning', result.message, {isFocused: true});
    } else {
      showCurrent();
      say('error', result.message, {isFocused: true});
    }
  }

  element.addEventListener('click', ({target}) => {
    if (target === element || target.closest('#backup-close')) element.close();
    else if (target.closest('#backup-export-btn')) save();
    else if (target.closest('#backup-confirm-restore-btn')) restore();
    else if (target.closest('#backup-cancel-restore-btn')) {
      forgetFile();
      say('info', 'تم إلغاء الاسترجاع وظلت بياناتك الحالية كما هي.', {isFocused: true});
    }
  });
  element.addEventListener('change', ({target}) => {
    if (target.id === 'backup-file-input' && target.files[0]) readFile(target.files[0]);
  });
  element.addEventListener('close', () => {
    forgetFile();
    element.replaceChildren();
  });
  window.PortalStudyState.subscribe(() => {
    if (element.open) showCurrent();
  });

  window.PortalBackupWindow = {
    open() {
      element.innerHTML = content();
      showCurrent();
      element.showModal();
      part('close').focus({preventScroll: true});
    }
  };
})();
