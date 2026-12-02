/**
 * ==============================================================================
 * الأدوات الذكية: الشرح التفاعلي + محاكي الميدتيرم + مؤقت المذاكرة + جرس التنبيهات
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

  function safeHref(value) {
    if (window.PortalNotificationsFeed && typeof window.PortalNotificationsFeed.safeHref === 'function') {
      return window.PortalNotificationsFeed.safeHref(value);
    }
    const raw = typeof value === 'string' ? value.trim() : '';
    const cleaned = raw.replace(/[\u0000-\u001f\u007f]/g, '');
    if (!cleaned || cleaned === '#' || cleaned.startsWith('//')) return '';
    let resolved = '';
    if (window.PortalMedia && typeof window.PortalMedia.safeURL === 'function') {
      resolved = window.PortalMedia.safeURL(cleaned);
    } else {
      try {
        const parsed = new URL(cleaned, document.baseURI);
        resolved = ['https:', 'http:', 'file:'].includes(parsed.protocol) ? parsed.href : '';
      } catch {
        resolved = '';
      }
    }
    if (!resolved) return '';
    return /^[a-zA-Z][a-zA-Z\d+\-.]*:/.test(cleaned) ? resolved : cleaned;
  }

  function isExternalUrl(urlText) {
    if (window.PortalNotificationsFeed && typeof window.PortalNotificationsFeed.isExternalUrl === 'function') {
      return window.PortalNotificationsFeed.isExternalUrl(urlText);
    }
    if (!urlText) return false;
    try {
      const parsed = new URL(urlText, document.baseURI);
      return /^https?:$/.test(parsed.protocol) && parsed.origin !== window.location.origin;
    } catch {
      return false;
    }
  }

  function buildLinkAttrs(urlValue) {
    const safeUrl = safeHref(urlValue);
    if (!safeUrl) return 'aria-disabled="true"';
    const targetAttr = isExternalUrl(safeUrl) ? ' target="_blank" rel="noopener noreferrer"' : ' target="_self"';
    return `href="${escapeHtml(safeUrl)}"${targetAttr}`;
  }

  function initSmartTools() {
    const isSubjectPage = document.body.dataset.page === 'subject';
    const courses = Array.isArray(window.COURSES_DATA) ? window.COURSES_DATA : [];
    const courseId = isSubjectPage
      ? (new URLSearchParams(window.location.search).get('id') || courses[0]?.id || 'data-structure')
      : null;
    const course = isSubjectPage ? (courses.find(c => c.id === courseId) || courses[0] || null) : null;
    if (isSubjectPage && !course) return;

    const getPowerData = () => (isSubjectPage && course ? window.COURSE_POWER_DATA?.[course.id] : null);
    const initialPowerData = getPowerData();
    const hasUpcomingHub = Boolean(isSubjectPage && initialPowerData?.interactiveHub?.status === 'coming-soon');
    const hasInteractiveHub = Boolean(isSubjectPage && initialPowerData?.interactiveHub && !hasUpcomingHub);

    // 1. حقن جرس التنبيهات ومؤقت المذاكرة في شريط التنقل العلوي فقط (.a1-header-actions)
    const headerActions = document.querySelector('.a1-header-actions');
    if (headerActions && !document.getElementById('portal-notif-bell-btn')) {
      const timerNavBtn = document.createElement('button');
      timerNavBtn.type = 'button';
      timerNavBtn.id = 'portal-timer-nav-btn';
      timerNavBtn.className = 'header-smart-btn';
      timerNavBtn.dataset.openPowerTool = 'timer';
      timerNavBtn.setAttribute('aria-label', 'مؤقت المذاكرة');
      timerNavBtn.title = 'مؤقت المذاكرة والتركيز (Pomodoro)';
      timerNavBtn.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2"/><path d="M5 3 2 6"/><path d="m22 6-3-3"/><path d="M10 2h4"/></svg>
        <span data-study-timer-readout>25:00</span>
      `;

      const bellNavBtn = document.createElement('button');
      bellNavBtn.type = 'button';
      bellNavBtn.id = 'portal-notif-bell-btn';
      bellNavBtn.className = 'header-smart-btn';
      bellNavBtn.dataset.openPowerTool = 'notifications';
      bellNavBtn.setAttribute('aria-label', 'جرس التنبيهات — آخر الإضافات');
      bellNavBtn.title = 'جرس التنبيهات — آخر الإضافات والتحديثات';
      bellNavBtn.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>
        <span class="header-smart-label">آخر الإضافات</span>
        <span class="notif-unread-badge" data-notif-unread-badge>0</span>
      `;

      headerActions.prepend(bellNavBtn, timerNavBtn);
    }

    // 2. إنشاء شريط «الأدوات الذكية» في صفحة المادة فقط (الشرح التفاعلي + محاكي الميدتيرم فقط)
    let bar = document.querySelector('.course-power-bar');
    if (!bar && isSubjectPage) {
      bar = document.createElement('section');
      bar.className = 'course-power-bar';
      bar.setAttribute('aria-label', 'الأدوات الذكية للمقرر');
      bar.innerHTML = `
        ${hasInteractiveHub || hasUpcomingHub ? `<div class="course-study-entry">
          <div><h3>الشرح التفاعلي</h3></div>
          ${hasUpcomingHub ? `<button type="button" class="power-tool-btn is-upcoming-tool" disabled aria-disabled="true" title="${escapeHtml(initialPowerData.interactiveHub.desc)}">الشرح التفاعلي — قريبًا</button>` : ''}
          ${hasInteractiveHub ? `<button type="button" class="power-tool-btn is-interactive-tool" data-open-power-tool="interactive">افتح الشرح</button>` : ''}
        </div>` : ''}
        <div class="course-exam-entry">
          <div><h3>امتحان تدريبي للميدتيرم</h3><p>اختَر محاضراتك ووقت الامتحان.</p></div>
          <button type="button" class="power-tool-btn is-primary-tool" data-open-power-tool="midterm">جهّز الامتحان</button>
        </div>
      `;
      const materials = document.querySelector('.a1-materials') || document.getElementById('main-content');
      const resourceTabs = materials?.querySelector('.a1-resource-tabs');
      if (resourceTabs) {
        resourceTabs.after(bar);
      } else if (materials) {
        materials.prepend(bar);
      }
    }

    // 3. حقن النافذة المنبثقة عند أول فتح فقط (Lazy Injection)
    let modal = document.getElementById('course-power-modal');
    let panelInteractive = modal ? document.getElementById('power-panel-interactive') : null;
    let panelMidterm = modal ? document.getElementById('power-panel-midterm') : null;
    let panelTimer = modal ? document.getElementById('power-panel-timer') : null;
    let panelNotifications = modal ? document.getElementById('power-panel-notifications') : null;
    let modalWired = false;
    let pendingStorageWarning = false;
    let activeTab = isSubjectPage ? 'interactive' : 'timer';

    function renderStorageWarningNode() {
      if (!modal) {
        pendingStorageWarning = true;
        return;
      }
      pendingStorageWarning = false;
      let warning = document.getElementById('power-storage-warning');
      if (!warning) {
        warning = document.createElement('p');
        warning.id = 'power-storage-warning';
        warning.className = 'power-storage-warning';
        warning.setAttribute('role', 'status');
        modal.querySelector('.power-modal-header')?.append(warning);
      }
      warning.textContent = 'تعذّر الحفظ على هذا الجهاز. الحالة متاحة في الصفحة الحالية فقط وقد تضيع عند الانتقال أو إعادة التحميل.';
    }

    function closePowerModal() {
      if (!modal) return;
      if (window.PortalDialog?.close) {
        window.PortalDialog.close(modal);
      } else {
        modal.classList.add('hidden');
      }
    }

    // تهيئة الوحدات الفرعية
    const notificationsFeed = window.PortalNotificationsFeed?.create({
      isSubjectPage,
      course,
      getPanel: () => panelNotifications,
      onStorageError: renderStorageWarningNode,
      onCloseModal: closePowerModal
    });

    const studyTimerEngine = window.PortalStudyTimerEngine?.create({
      getPanel: () => panelTimer,
      onStorageError: renderStorageWarningNode
    });

    const midtermEngine = isSubjectPage && window.PortalMidtermEngine
      ? window.PortalMidtermEngine.create({
          course,
          powerData: initialPowerData,
          getPanel: () => panelMidterm,
          onStorageError: renderStorageWarningNode
        })
      : null;

    function resolveInteractiveUrl(item) {
      const rawUrl = typeof item?.url === 'string' ? item.url : '';
      const catalog = window.PortalCatalog;
      const links = window.PortalContentLinks;
      if (item?.lectureReaderId && catalog && links && course) {
        const entryKey = catalog.key(course.id, 'lecture', item.lectureReaderId);
        const entry = catalog.get(entryKey);
        if (entry?.module) {
          return links.href(entryKey, { actionId: 'standalone-study' });
        }
      }
      if (rawUrl && Array.isArray(window.PortalStudyModules)) {
        const mod = window.PortalStudyModules.find(m =>
          m.url === rawUrl || (Array.isArray(m.aliases) && m.aliases.includes(rawUrl))
        );
        if (mod) {
          return links ? links.href(mod.key, { actionId: 'standalone-study' }) : mod.url;
        }
      }
      return rawUrl;
    }

    function renderInteractivePanel() {
      const powerData = getPowerData();
      if (!panelInteractive || !powerData?.interactiveHub || !course) return;
      const hub = powerData.interactiveHub;
      const itemsHtml = (hub.items || []).map(item => {
        const resolvedUrl = resolveInteractiveUrl(item);
        return `
        <article class="smart-card">
          <div class="smart-card-header">
            <div>
              <h3 class="smart-card-title" dir="auto">${escapeHtml(item.title)}</h3>
              <p class="text-xs text-[var(--text-muted)] mt-1" dir="auto">${escapeHtml(item.sub)}</p>
            </div>
            <div class="flex flex-wrap gap-2">
              <a ${buildLinkAttrs(resolvedUrl)} class="power-action-link is-interactive-tool">
                <span>🚀 فتح صفحة الشرح التفاعلي</span>
              </a>
            </div>
          </div>
        </article>
      `;
      }).join('');

      const practiceBankHtml = hub.practiceBank ? `
        <article class="smart-card is-practice-bank mt-3">
          <div class="smart-card-header">
            <div>
              <span class="smart-card-tag is-practice">🎯 بنك تدريبي شامل</span>
              <h3 class="smart-card-title mt-1" dir="auto">${escapeHtml(hub.practiceBank.title)}</h3>
              <p class="text-xs text-[var(--text-muted)] mt-1" dir="auto">${escapeHtml(hub.practiceBank.sub)}</p>
            </div>
            <a ${buildLinkAttrs(hub.practiceBank.url)} class="power-action-link is-interactive-tool" id="ds-practice-bank-link">
              <span>📝 ${escapeHtml(hub.practiceBank.label || 'فتح بنك التدريبات')}</span>
            </a>
          </div>
        </article>
      ` : '';

      panelInteractive.innerHTML = `
        <div class="smart-card mb-4">
          <div class="smart-card-header">
            <div>
              <span class="smart-card-tag">✨ البوابة التفاعلية المعتمدة</span>
              <h3 class="smart-card-title mt-2" dir="auto">${escapeHtml(course.arabicName)} (<bdi lang="en">${escapeHtml(course.name)}</bdi>)</h3>
              <p class="text-xs text-[var(--text-muted)] mt-1" dir="auto">${escapeHtml(hub.desc)}</p>
            </div>
            <a ${buildLinkAttrs(hub.mainUrl)} class="power-action-link is-interactive-tool" id="interactive-hub-main-link">
              <span>⚡ ${escapeHtml(hub.mainLabel)}</span>
            </a>
          </div>
        </div>
        <div class="space-y-3" id="interactive-units-list">
          ${itemsHtml}
          ${practiceBankHtml}
        </div>
      `;
    }

    function ensureModal() {
      if (!modal) {
        modal = document.createElement('div');
        modal.id = 'course-power-modal';
        modal.className = 'course-power-modal hidden';
        modal.setAttribute('aria-label', 'الأدوات الذكية وجرس التنبيهات');
        modal.innerHTML = `
          <div class="power-modal-shell">
            <header class="power-modal-header">
              <div class="power-modal-top-row">
                <div class="power-modal-title-wrap">
                  <span class="power-modal-course-code">${escapeHtml(isSubjectPage && course ? course.code : 'KERNAL')}</span>
                  <h2 class="power-modal-title" id="power-modal-title">${escapeHtml(isSubjectPage && course ? `الأدوات الذكية — ${course.arabicName}` : 'جرس التنبيهات ومؤقت المذاكرة')}</h2>
                </div>
                <button type="button" class="power-modal-close-btn" id="power-modal-close">
                  <span>إغلاق</span>
                  <span aria-hidden="true">✕</span>
                </button>
              </div>
              <div class="power-modal-tabs" role="tablist" aria-label="أقسام الأدوات الذكية">
                ${hasInteractiveHub ? `
                  <button type="button" role="tab" class="power-modal-tab" data-power-tab="interactive" aria-selected="true">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/></svg>
                    <span>الشرح التفاعلي</span>
                  </button>
                ` : ''}
                ${isSubjectPage ? `
                  <button type="button" role="tab" class="power-modal-tab" data-power-tab="midterm" aria-selected="${!hasInteractiveHub ? 'true' : 'false'}">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/></svg>
                    <span>محاكي الميدتيرم</span>
                  </button>
                ` : ''}
                <button type="button" role="tab" class="power-modal-tab" data-power-tab="timer" aria-selected="${!isSubjectPage ? 'true' : 'false'}">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2"/><path d="M5 3 2 6"/><path d="m22 6-3-3"/><path d="M10 2h4"/></svg>
                  <span>مؤقت المذاكرة (<span data-study-timer-readout>25:00</span>)</span>
                </button>
                <button type="button" role="tab" class="power-modal-tab" data-power-tab="notifications" aria-selected="false">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>
                  <span>آخر الإضافات (<span data-notif-unread-badge>0</span>)</span>
                </button>
              </div>
            </header>
            <div class="power-modal-body" id="power-modal-body">
              <section id="power-panel-interactive" role="tabpanel" ${!hasInteractiveHub ? 'hidden' : ''}></section>
              <section id="power-panel-midterm" role="tabpanel" ${isSubjectPage && !hasInteractiveHub ? '' : 'hidden'}></section>
              <section id="power-panel-timer" role="tabpanel" ${isSubjectPage ? 'hidden' : ''}></section>
              <section id="power-panel-notifications" role="tabpanel" hidden></section>
            </div>
          </div>
        `;
        document.body.append(modal);
      }

      panelInteractive = document.getElementById('power-panel-interactive');
      panelMidterm = document.getElementById('power-panel-midterm');
      panelTimer = document.getElementById('power-panel-timer');
      panelNotifications = document.getElementById('power-panel-notifications');

      if (!modalWired) {
        modalWired = true;
        wireModalEvents(modal);
      }
      if (pendingStorageWarning) renderStorageWarningNode();
      notificationsFeed?.updateBadges();
      studyTimerEngine?.updateReadouts();
      return modal;
    }

    async function switchPowerTab(tabName) {
      ensureModal();
      if (!isSubjectPage && (tabName === 'interactive' || tabName === 'midterm')) {
        tabName = 'notifications';
      }
      if (tabName === 'interactive' && !hasInteractiveHub) {
        tabName = isSubjectPage ? 'midterm' : 'notifications';
      }
      activeTab = tabName;
      modal.dataset.activePowerTab = activeTab;
      const titles = {
        interactive: 'الشرح التفاعلي',
        midterm: 'امتحان الميدتيرم التدريبي',
        timer: 'مؤقت المذاكرة',
        notifications: 'آخر الإضافات'
      };
      const titleNode = document.getElementById('power-modal-title');
      if (titleNode) titleNode.textContent = titles[activeTab] || 'أدوات المقرر';

      const tabsHost = modal.querySelector('.power-modal-tabs');
      const tabbed = Boolean(tabsHost && !tabsHost.hidden);
      modal.querySelectorAll('[data-power-tab]').forEach(btn => {
        if (btn.getAttribute('role') === 'tab') {
          btn.setAttribute('aria-selected', String(btn.dataset.powerTab === tabName));
          btn.tabIndex = btn.dataset.powerTab === tabName && !btn.hidden ? 0 : -1;
          btn.id = `power-tab-${btn.dataset.powerTab}`;
          btn.setAttribute('aria-controls', `power-panel-${btn.dataset.powerTab}`);
          const panel = document.getElementById(`power-panel-${btn.dataset.powerTab}`);
          panel?.setAttribute('role', tabbed ? 'tabpanel' : 'region');
          panel?.setAttribute('aria-labelledby', tabbed ? btn.id : 'power-modal-title');
        }
      });

      if (panelInteractive) panelInteractive.hidden = tabName !== 'interactive';
      if (panelMidterm) panelMidterm.hidden = tabName !== 'midterm';
      if (panelTimer) panelTimer.hidden = tabName !== 'timer';
      if (panelNotifications) panelNotifications.hidden = tabName !== 'notifications';

      if (tabName === 'interactive') {
        renderInteractivePanel();
      } else if (tabName === 'midterm' && midtermEngine) {
        await midtermEngine.openPanel();
      } else if (tabName === 'timer') {
        studyTimerEngine?.render();
      } else if (tabName === 'notifications') {
        notificationsFeed?.render();
      }
    }

    async function openPowerModal(tabName) {
      ensureModal();
      const requested = tabName || (isSubjectPage ? 'interactive' : 'notifications');
      const allowedTabs = requested === 'interactive' ? ['interactive', 'midterm'] : [requested];
      const tabs = [...modal.querySelectorAll('[data-power-tab]')];
      tabs.forEach(button => { button.hidden = !allowedTabs.includes(button.dataset.powerTab); });
      const tabsHost = modal.querySelector('.power-modal-tabs');
      if (tabsHost) tabsHost.hidden = tabs.filter(button => !button.hidden).length < 2;
      const ready = switchPowerTab(requested);
      if (window.PortalDialog?.open) {
        window.PortalDialog.open(modal);
      } else {
        modal.classList.remove('hidden');
      }
      await ready;
    }

    function wireModalEvents(dialogEl) {
      dialogEl.addEventListener('click', event => {
        if (event.target === dialogEl || event.target.closest('#power-modal-close')) {
          closePowerModal();
          return;
        }

        const tabBtn = event.target.closest('[data-power-tab]');
        if (tabBtn) {
          switchPowerTab(tabBtn.dataset.powerTab);
          return;
        }

        if (studyTimerEngine?.handleClick(event)) return;
        if (notificationsFeed?.handleClick(event)) return;
        if (midtermEngine?.handleClick(event)) return;
      });

      dialogEl.addEventListener('keydown', event => {
        const tab = event.target.closest('[role="tab"][data-power-tab]');
        if (!tab || !['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
        event.preventDefault();
        const tabs = [...dialogEl.querySelectorAll('[role="tab"][data-power-tab]')].filter(button => !button.hidden);
        const direction = getComputedStyle(tab).direction === 'rtl' ? -1 : 1;
        let idx = tabs.indexOf(tab);
        if (event.key === 'Home') idx = 0;
        else if (event.key === 'End') idx = tabs.length - 1;
        else idx = (idx + (event.key === 'ArrowRight' ? direction : -direction) + tabs.length) % tabs.length;
        switchPowerTab(tabs[idx].dataset.powerTab);
        tabs[idx].focus();
      });

      dialogEl.addEventListener('change', event => {
        midtermEngine?.handleChange(event);
      });
    }

    // الاستماع لفتح الأدوات من الهيدر أو شريط الأدوات الذكية
    document.addEventListener('click', event => {
      const openBtn = event.target.closest('[data-open-power-tool]');
      if (openBtn) {
        openPowerModal(openBtn.dataset.openPowerTool);
      }
    });

    window.addEventListener('storage', event => {
      notificationsFeed?.handleStorage(event, Boolean(modal && !modal.classList.contains('hidden') && activeTab === 'notifications'));
      studyTimerEngine?.handleStorage(event);
      midtermEngine?.handleStorage(event);
    });

    window.addEventListener('pageshow', event => {
      midtermEngine?.syncFromEnvironment();
      studyTimerEngine?.syncFromEnvironment({ persisted: Boolean(event?.persisted) });
      notificationsFeed?.refresh(Boolean(modal && !modal.classList.contains('hidden') && activeTab === 'notifications'));
    });

    window.addEventListener('focus', () => {
      midtermEngine?.syncFromEnvironment();
      studyTimerEngine?.syncFromEnvironment();
      notificationsFeed?.refresh(Boolean(modal && !modal.classList.contains('hidden') && activeTab === 'notifications'));
    });

    notificationsFeed?.updateBadges();
    studyTimerEngine?.updateReadouts();
  }

  document.addEventListener('DOMContentLoaded', initSmartTools);
})();
