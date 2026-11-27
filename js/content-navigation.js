/* Content row revelation and safe deep-link navigation for Study Hub. */
(function () {
  let focusGeneration = 0;
  let activeModalFocusCleanup = null;

  function hasVisibleModal() {
    return [...document.querySelectorAll('[aria-modal="true"]')].some(dialog => dialog.getClientRects().length);
  }

  function focusRowTarget(targetRow, preferredBtn = null) {
    const focusTarget = preferredBtn ||
      targetRow?.querySelector('[data-action-id="internal-study"], .btn-open-smart-study, .a1-action-primary, a[href], button:not(:disabled)') ||
      targetRow;
    if (!focusTarget || focusTarget.closest('[inert]')) return false;
    if (focusTarget === targetRow && !targetRow.hasAttribute('tabindex')) {
      targetRow.setAttribute('tabindex', '-1');
    }
    focusTarget.focus?.({ preventScroll: true });
    return document.activeElement === focusTarget;
  }

  function registerModalCloseFocusRestore(key, fallbackRow) {
    if (activeModalFocusCleanup) {
      window.removeEventListener('portal:dialog-changed', activeModalFocusCleanup);
      activeModalFocusCleanup = null;
    }
    const modalEl = typeof document !== 'undefined' ? document.getElementById('lecture-study-modal') : null;
    if (!modalEl) return;
    // While html.portal-booting hides #main-content or before a1-journey compacts rows, the initial
    // focus attempt stays on <body>; restore focus to the live compacted row when the dialog closes.
    const onDialogChanged = (event) => {
      if (event.detail?.open || !modalEl.classList.contains('hidden')) return;
      window.removeEventListener('portal:dialog-changed', onDialogChanged);
      if (activeModalFocusCleanup === onDialogChanged) activeModalFocusCleanup = null;
      Promise.resolve().then(() => {
        if (hasVisibleModal()) return;
        const currentActive = document.activeElement;
        if (currentActive && currentActive !== document.body && !modalEl.contains(currentActive)) return;
        const liveRow = findRow(key) || (fallbackRow?.isConnected ? fallbackRow : null);
        if (liveRow) focusRowTarget(liveRow);
      });
    };
    activeModalFocusCleanup = onDialogChanged;
    window.addEventListener('portal:dialog-changed', onDialogChanged);
  }
  function removeNotices() {
    document.querySelectorAll('.portal-nav-notice').forEach(el => el.remove());
  }

  function showUnavailableNotice(key, options = {}) {
    removeNotices();
    const container = document.getElementById('materials') || document.querySelector('main');
    if (!container) return;

    const isActionNotice = Boolean(options && options.actionId);
    const titleText = isActionNotice
      ? 'الشرح المطلوب غير متوفر حالياً لهذا المصدر'
      : 'المحتوى المطلوب غير متوفر حالياً';
    const descText = isActionNotice
      ? 'الشرح التفاعلي لهذا العنصر قيد التجهيز (قريبًا). يمكنك الاستفادة من الملفات والمصادر المتاحة بالأسفل.'
      : 'قد يكون تم تحديث الرابط أو إزالة هذا المصدر من خطة المادة.';

    const notice = document.createElement('div');
    notice.className = 'portal-nav-notice glass-panel p-4 rounded-2xl border border-amber-500/30 bg-amber-500/10 mb-6 text-right flex items-center justify-between gap-4';
    notice.setAttribute('role', 'alert');
    notice.innerHTML = `
      <div class="flex items-center gap-3">
        <div class="w-9 h-9 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center flex-shrink-0">
          <i data-lucide="alert-triangle" class="w-5 h-5" aria-hidden="true"></i>
        </div>
        <div>
          <h4 class="text-xs sm:text-sm font-bold text-[var(--text-main)]">${titleText}</h4>
          <p class="text-xs text-[var(--text-muted)]">${descText}</p>
        </div>
      </div>
      <a href="index.html" class="px-3.5 py-1.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-xs font-bold text-[var(--text-main)] hover:bg-indigo-600 hover:text-white transition-all flex items-center gap-1.5 flex-shrink-0">
        <span>العودة للرئيسية</span>
      </a>
    `;
    container.prepend(notice);
    if (window.PortalUI && typeof window.PortalUI.icons === 'function') {
      window.PortalUI.icons(notice);
    }
  }

  function showUnavailableActionNotice() {
    removeNotices();
    const container = document.getElementById('materials') || document.querySelector('main');
    if (!container) return;

    const notice = document.createElement('div');
    notice.className = 'portal-nav-notice glass-panel p-4 rounded-2xl border border-amber-500/30 bg-amber-500/10 mb-6 text-right flex items-center justify-between gap-4';
    notice.setAttribute('role', 'alert');
    notice.innerHTML = `
      <div class="flex items-center gap-3">
        <div class="w-9 h-9 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center flex-shrink-0">
          <i data-lucide="alert-triangle" class="w-5 h-5" aria-hidden="true"></i>
        </div>
        <div>
          <h4 class="text-xs sm:text-sm font-bold text-[var(--text-main)]">الإجراء المطلوب غير متوفر حالياً</h4>
          <p class="text-xs text-[var(--text-muted)]">تم إظهار المصدر في الصفحة، لكن الإجراء المخصص لم يعد متاحاً في الخطة الحالية.</p>
        </div>
      </div>
    `;
    container.prepend(notice);
    if (window.PortalUI && typeof window.PortalUI.icons === 'function') {
      window.PortalUI.icons(notice);
    }
  }

  function escapeHtml(value) {
    if (typeof window !== 'undefined' && window.PortalUI && typeof window.PortalUI.escapeHtml === 'function') {
      return window.PortalUI.escapeHtml(value ?? '');
    }
    return String(value ?? '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  }

  function showTaFilterNotice(entry, onReveal) {
    removeNotices();
    const container = document.getElementById('materials') || document.querySelector('main');
    if (!container) return;

    const safeTa = escapeHtml(entry?.ta ?? '');
    const notice = document.createElement('div');
    notice.className = 'portal-nav-notice glass-panel p-4 rounded-2xl border border-cyan-500/30 bg-cyan-500/10 mb-6 text-right flex flex-col sm:flex-row items-center justify-between gap-4';
    notice.setAttribute('role', 'status');
    notice.innerHTML = `
      <div class="flex items-center gap-3 text-right">
        <div class="w-9 h-9 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center flex-shrink-0">
          <i data-lucide="users" class="w-5 h-5" aria-hidden="true"></i>
        </div>
        <div>
          <h4 class="text-xs sm:text-sm font-bold text-[var(--text-main)]">هذا المصدر مخصص لمعيد آخر</h4>
          <p class="text-xs text-[var(--text-muted)]">تم رفع هذا الملف بواسطة <strong>${safeTa}</strong>، بينما معيد سكشنك المعتمد مختلف. لم يتم تغيير مجموعتك أو سكشنك.</p>
        </div>
      </div>
      <button type="button" class="btn-reveal-hidden-ta px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white text-xs font-bold transition-all shadow-sm flex items-center gap-1.5 flex-shrink-0 cursor-pointer">
        <i data-lucide="eye" class="w-4 h-4" aria-hidden="true"></i>
        <span>عرض محتوى (${safeTa}) والتوجه للمصدر</span>
      </button>
    `;
    const btn = notice.querySelector('.btn-reveal-hidden-ta');
    if (btn) {
      btn.addEventListener('click', () => {
        if (typeof onReveal === 'function') onReveal();
      });
    }
    container.prepend(notice);
    if (window.PortalUI && typeof window.PortalUI.icons === 'function') {
      window.PortalUI.icons(notice);
    }
  }

  function findRow(key) {
    const rows = document.querySelectorAll('[data-content-key]');
    for (const row of rows) {
      if (row.getAttribute('data-content-key') === key) {
        return row;
      }
    }
    return null;
  }

  async function reveal(key, options = {}) {
    const focus = options.focus !== false;
    if (!key || typeof key !== 'string') {
      return { found: false, reason: 'invalid_key' };
    }

    const catalog = window.PortalCatalog;
    const entry = catalog ? catalog.get(key) : null;
    if (!entry) {
      showUnavailableNotice(key);
      return { found: false, reason: 'not_found' };
    }

    let hasUnavailableActionNotice = false;
    if (options.actionId) {
      const isInternal = options.actionId === 'internal-study';
      const isStandalone = options.actionId === 'standalone-study';
      if (isInternal || isStandalone) {
        const isDb = isUnifiedDbLecture(entry, key);
        const hasStudy = Boolean(entry.study || isDb);
        const hasModule = Boolean(entry.module || isDb || (entry.actions || []).some(a => a.id === 'standalone-study'));
        const isActionAvailable = isInternal ? hasStudy : hasModule;
        if (!isActionAvailable) {
          showUnavailableNotice(key, { actionId: options.actionId });
          hasUnavailableActionNotice = true;
        }
      }
    }

    // 1. Select the correct resource family in the UI
    if (window.PortalJourney && typeof window.PortalJourney.selectFamily === 'function') {
      window.PortalJourney.selectFamily(entry.kind, { push: false });
    } else {
      const trackBtn = document.querySelector(`[data-track="${entry.track}"]`);
      if (trackBtn) trackBtn.click();
    }

    // 2. Check if row is currently visible or hidden by TA filter
    let row = findRow(key);
    if (!row && entry.ta) {
      const staff = window.StudentProfile ? window.StudentProfile.getCourseStaff(entry.courseId) : null;
      const studentTa = staff?.ta;
      if (studentTa && entry.ta !== studentTa) {
        showTaFilterNotice(entry, async () => {
          window.PortalSubjectContent?.current?.showForEntry(entry);
          await new Promise(resolve => setTimeout(resolve, 50));
          const revealedRow = findRow(key);
          if (revealedRow) {
            removeNotices();
            scrollToAndFocus(revealedRow, focus);
          }
        });
        return { found: false, reason: 'hidden_by_ta_filter', ta: entry.ta };
      }
    }

    if (!row) {
      await new Promise(resolve => setTimeout(resolve, 60));
      row = findRow(key);
    }

    if (!row) {
      showUnavailableNotice(key);
      return { found: false, reason: 'row_not_found' };
    }

    if (!hasUnavailableActionNotice) {
      removeNotices();
    }
    scrollToAndFocus(row, focus);
    return { found: true, element: row };
  }

  function scrollToAndFocus(row, focus) {
    const generation = ++focusGeneration;
    const navigation = window.location.href;
    const previousFocus = document.activeElement;
    // The ready event can fire before the course layout has moved its source rows.
    // Focus only after those synchronous moves, while this navigation is still current.
    window.requestAnimationFrame(() => {
      if (generation !== focusGeneration || !row.isConnected || navigation !== window.location.href) return;
      if (hasVisibleModal()) return;
      if (document.activeElement !== previousFocus && document.activeElement !== document.body) return;
    const header = document.querySelector('header');
    const navHeight = header ? header.getBoundingClientRect().height : 70;
    const rect = row.getBoundingClientRect();
    const targetTop = window.pageYOffset + rect.top - navHeight - 16;
    window.scrollTo({ top: Math.max(0, targetTop), behavior: 'smooth' });

    if (focus) {
      if (!row.hasAttribute('tabindex')) {
        row.setAttribute('tabindex', '-1');
      }
      row.focus({ preventScroll: true });
      row.classList.add('ring-2', 'ring-indigo-500', 'ring-offset-2');
      setTimeout(() => {
        row.classList.remove('ring-2', 'ring-indigo-500', 'ring-offset-2');
      }, 2500);
    }
    });
  }

  function isUnifiedDbLecture(entry, key) {
    if (typeof window !== 'undefined' && window.PortalContentLinks?.isUnifiedDbLecture) {
      return window.PortalContentLinks.isUnifiedDbLecture(entry, key);
    }
    return Boolean(
      entry &&
      entry.courseId === 'database-systems' &&
      entry.type === 'lecture' &&
      (String(entry.id) === '2' || String(entry.id) === '3')
    );
  }

  function resolveAction(key, actionId, context = {}) {
    const catalog = context.catalog || (typeof window !== 'undefined' && window.PortalCatalog);
    if (!catalog) return { valid: false, reason: 'catalog_unavailable' };

    const entry = catalog.get(key);
    if (!entry) return { valid: false, reason: 'not_found' };

    if (!actionId || typeof actionId !== 'string') return { valid: false, reason: 'action_required' };
    let action = Array.isArray(entry.actions) && entry.actions.find(a => a.id === actionId);
    if (!action && actionId === 'standalone-study') {
      const isDb = isUnifiedDbLecture(entry, key);
      if (isDb || entry.module) {
        action = {
          id: 'standalone-study',
          type: 'internal',
          label: 'المذاكرة التفاعلية'
        };
      }
    }
    if (!action) return { valid: false, reason: 'action_unavailable' };

    if (action.type === 'internal') {
      return { valid: true, entry, action, isInternal: true };
    }

    if (action.url) {
      const rawUrl = String(action.url).trim();
      if (!rawUrl || rawUrl === '#' || rawUrl.startsWith('//')) {
        return { valid: false, reason: 'unsafe_url_scheme' };
      }
      if (typeof window !== 'undefined' && window.PortalMedia && typeof window.PortalMedia.safeURL === 'function') {
        const validated = window.PortalMedia.safeURL(rawUrl);
        if (!validated) {
          return { valid: false, reason: 'unsafe_url_scheme' };
        }
        return { valid: true, entry, action, url: action.url, isExternal: true };
      }
      let parsedUrl;
      try {
        parsedUrl = new URL(rawUrl, 'http://localhost/');
      } catch (_) {
        return { valid: false, reason: 'invalid_url' };
      }
      if (!['http:', 'https:', 'file:'].includes(parsedUrl.protocol) && !rawUrl.startsWith('materials/')) {
        return { valid: false, reason: 'unsafe_url_scheme' };
      }
      return { valid: true, entry, action, url: action.url, isExternal: true };
    }

    return { valid: true, entry, action };
  }

  async function dispatchAction(key, actionId, row, parsed = {}) {
    const resolved = resolveAction(key, actionId);
    if (!resolved.valid) {
      if (resolved.reason === 'action_unavailable') {
        if (!document.querySelector('.portal-nav-notice')) {
          showUnavailableActionNotice();
        }
      }
      return resolved;
    }

    const isDb = isUnifiedDbLecture(resolved.entry, key);
    if (isDb && actionId === 'standalone-study') {
      const loc = (typeof window !== 'undefined' && window.PortalLessonLocation) ||
        (typeof require !== 'undefined' ? (() => { try { return require('./shared/lesson-location.js').PortalLessonLocation; } catch (_) { return null; } })() : null);
      let targetUrl;
      if (loc) {
        targetUrl = loc.toWorkspaceUrl(resolved.entry.id, parsed);
      } else {
        // subject.html has already validated these fields in PortalContentLinks.parse.
        const params = new URLSearchParams({ lecture: resolved.entry.id });
        if (parsed.tab === 'quiz') {
          params.set('view', 'practice');
        } else {
          if (parsed.slide != null) params.set('slide', parsed.slide);
          if (parsed.tab === 'original') params.set('tab', 'original');
        }
        targetUrl = 'study/db/lesson.html?' + params;
      }
      if (typeof window !== 'undefined' && window.location) {
        window.location.href = targetUrl;
      }
      return { dispatched: true, action: resolved.action, url: targetUrl };
    }

    if (actionId === 'internal-study') {
      const btn = row?.querySelector('[data-action-id="internal-study"], .btn-open-smart-study');
      focusRowTarget(row, btn);
      registerModalCloseFocusRestore(key, row);
      if (window.PortalStudyReader?.current?.open) {
        window.PortalStudyReader.current.open(resolved.entry.courseId, resolved.entry.id);
      } else if (btn) {
        btn.click();
      }
      return { dispatched: true, action: resolved.action };
    }

    if (actionId === 'drivePreviewUrl') {
      const btn = row?.querySelector('[data-action-id="drivePreviewUrl"], .btn-preview-pdf');
      if (btn) btn.click();
      return { dispatched: true, action: resolved.action };
    }

    if (row) {
      const cssApi = typeof window !== 'undefined' ? window.CSS : null;
      const escapedActionId = (cssApi && typeof cssApi.escape === 'function')
        ? cssApi.escape(actionId)
        : String(actionId).replace(/["\\]/g, '\\$&');
      const actionEl = row.querySelector(`[data-action-id="${escapedActionId}"]`);
      if (actionEl) {
        actionEl.focus?.({ preventScroll: true });
        actionEl.classList.add('ring-2', 'ring-indigo-400');
        setTimeout(() => actionEl.classList.remove('ring-2', 'ring-indigo-400'), 2500);
      }
    }

    if (window.PortalStudyActivity && typeof window.PortalStudyActivity.record === 'function') {
      window.PortalStudyActivity.record(key, actionId);
    }

    return { dispatched: true, action: resolved.action, url: resolved.url };
  }

  function init() {
    if (typeof window === 'undefined' || !window.location) return;
    if (!window.PortalContentLinks) return;

    let checkGeneration = 0;
    let lastDispatchedActionKey = null;

    function buildActionDispatchKey(parsed) {
      return JSON.stringify([
        parsed.courseId || '',
        parsed.item || '',
        parsed.actionId || '',
        parsed.slide ?? null,
        parsed.tab || ''
      ]);
    }

    async function checkAndReveal() {
      const navGeneration = ++checkGeneration;
      const parsed = window.PortalContentLinks.parse(window.location);
      if (parsed.isValid && parsed.item) {
        const actionKey = parsed.actionId ? buildActionDispatchKey(parsed) : null;
        if (actionKey && lastDispatchedActionKey === actionKey) return;
        const revealed = await reveal(parsed.item, { focus: !parsed.actionId, actionId: parsed.actionId });
        if (navGeneration !== checkGeneration) return;
        if (parsed.actionId && revealed.found) {
          if (lastDispatchedActionKey !== actionKey) {
            lastDispatchedActionKey = actionKey;
            await dispatchAction(parsed.item, parsed.actionId, revealed.element, parsed);
          }
        } else if (parsed.actionId && !revealed.found && revealed.reason !== 'hidden_by_ta_filter') {
          showUnavailableNotice(parsed.item, { actionId: parsed.actionId });
        }
      } else if (new URLSearchParams(window.location.search).has('item')) showUnavailableNotice(parsed.item);
    }

    window.addEventListener('portal:content-ready', () => {
      checkAndReveal();
    });

    window.addEventListener('popstate', () => {
      lastDispatchedActionKey = null;
      checkAndReveal();
    });
  }

  const nav = {
    reveal,
    resolveAction,
    dispatchAction,
    init
  };

  if (typeof window !== 'undefined') {
    window.PortalContentNavigation = nav;
    document.addEventListener('DOMContentLoaded', init);
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
      PortalContentNavigation: nav
    };
  }
})();
