/**
 * LessonWorkspace
 * Orchestrates the unified Database Systems lesson workspace:
 * - One title, unified outline, settings group, and reading surface (OS visual reference).
 * - Topic reading with contextual slide launchers.
 * - Bidirectional navigation: topic -> slide detail -> original image -> next/prev slide -> return to exact topic position.
 * - Complete slide index (covers, outlines, COMPANY/UML examples, summaries).
 * - Honest recovery for unsupported lectures, missing blocks, network failures, or file:// restrictions.
 */
(function (root, factory) {
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = factory();
  } else {
    root.LessonWorkspace = factory();
  }
})(typeof window !== 'undefined' ? window : globalThis, function () {
  'use strict';

  let currentLectureMeta = null;
  let currentLectureData = null;
  let currentBlocks = [];
  let currentSlideIndex = 0;
  let lastTopicAnchor = null;
  let currentFontZoom = 0; // 0: normal, 1: lg, 2: xl
  let currentLectureKey = null;
  let currentSlideTab = 'explanation';
  let practiceInstance = null;
  let practiceMountPromise = null;
  let activeViewToken = 0;
  let isInitializing = false;
  let isScrollSettling = false;
  let scrollSettleTimer = null;
  let topicScrollTimer = null;
  let initialized = false;

  function reportSaveResult(res) {
    if (!res || res.saved) return true;
    const status = res.reason === 'corrupt' || res.reason === 'unsupported-version' ? res.reason : 'session';
    if (typeof window !== 'undefined' && window.PortalStudySaveStatus && typeof window.PortalStudySaveStatus.render === 'function') {
      window.PortalStudySaveStatus.render(status);
    }
    return false;
  }

  function clearScrollSettling() {
    isScrollSettling = false;
    if (scrollSettleTimer) {
      clearTimeout(scrollSettleTimer);
      scrollSettleTimer = null;
    }
  }

  function escapeHtml(value) {
    if (typeof window !== 'undefined' && window.PortalUI?.escapeHtml) {
      return window.PortalUI.escapeHtml(value);
    }
    return String(value ?? '').replace(/[&<>"']/g, ch => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[ch]));
  }

  function safeHref(raw) {
    if (!raw || raw === '#') return '';
    try {
      const u = new URL(String(raw), 'https://portal.local/');
      return ['http:', 'https:', 'file:'].includes(u.protocol) ? String(raw) : '';
    } catch (_) {
      return '';
    }
  }

  function getLocationHelper() {
    if (typeof window !== 'undefined' && window.PortalLessonLocation) {
      return window.PortalLessonLocation;
    }
    if (typeof require !== 'undefined') {
      try { return require('./lesson-location.js').PortalLessonLocation; } catch (_) {}
    }
    return null;
  }

  function readBridgeRecord(contentKey, state, storage, locHelper) {
    if (state && typeof state.getStandaloneBridgeState === 'function') {
      const res = state.getStandaloneBridgeState(contentKey);
      if (res.status === 'corrupt' || res.status === 'unsupported-version') {
        return { bridge: { version: 1, anchor: '', updatedAt: '', checks: [] }, corrupt: true, reason: res.status };
      }
      const b = res.bridge;
      return {
        bridge: b
          ? { version: 1, anchor: b.anchor || '', updatedAt: b.updatedAt || '', checks: Array.isArray(b.checks) ? b.checks : [] }
          : { version: 1, anchor: '', updatedAt: '', checks: [] },
        corrupt: false,
        reason: null
      };
    }
    let bridgeData = { version: 1, anchor: '', updatedAt: '', checks: [] };
    let bridgeCorrupt = false;
    const rawBridge = storage ? storage.getItem('sem2_standalone_v1:' + encodeURIComponent(contentKey)) : null;
    if (rawBridge !== null) {
      try {
        const parsed = JSON.parse(rawBridge);
        if (locHelper && typeof locHelper.validateBridge === 'function') {
          const res = locHelper.validateBridge(parsed);
          if (!res.ok) bridgeCorrupt = true;
          else bridgeData = res.bridge;
        } else if (parsed?.version === 1 && Array.isArray(parsed.checks)) {
          bridgeData = parsed;
        } else {
          bridgeCorrupt = true;
        }
      } catch (_) {
        bridgeCorrupt = true;
      }
    }
    return { bridge: bridgeData, corrupt: bridgeCorrupt, reason: bridgeCorrupt ? 'corrupt' : null };
  }

  function writeBridgeRecord(contentKey, bridgeData, state, storage) {
    if (state && typeof state.setStandaloneBridge === 'function') {
      const res = state.setStandaloneBridge(contentKey, bridgeData);
      reportSaveResult(res);
      return Boolean(res?.saved);
    }
    const saved = Boolean(storage && storage.setItem('sem2_standalone_v1:' + encodeURIComponent(contentKey), JSON.stringify(bridgeData)));
    if (!saved) reportSaveResult({ saved: false, reason: 'session' });
    return saved;
  }

  function writeLocation(loc) {
    if (!currentLectureKey) return;
    const state = typeof window !== 'undefined' ? window.PortalStudyState : null;
    const storage = typeof window !== 'undefined' ? window.PortalStorage : null;
    if (!state || !storage) return;

    const contentKey = window.PortalCatalog
      ? window.PortalCatalog.key('database-systems', 'lecture', currentLectureKey)
      : JSON.stringify(['database-systems', 'lecture', String(currentLectureKey)]);
    const updatedAt = new Date().toISOString();
    const locHelper = getLocationHelper();
    const { bridge: bridgeData, corrupt: bridgeCorrupt, reason: bridgeReason } = readBridgeRecord(contentKey, state, storage, locHelper);
    let updateOk = true;
    let lastUsedOk = true;

    if (loc.view === 'slides') {
      const slideNum = loc.slideNum || (currentSlideIndex + 1);
      const tab = loc.tab === 'original' ? 'original' : 'explanation';
      const anchor = locHelper ? locHelper.formatBridgeAnchor('slide', slideNum) : 'slide-' + slideNum;
      bridgeData.anchor = anchor;
      bridgeData.updatedAt = updatedAt;
      const bridgeSaved = !bridgeCorrupt && writeBridgeRecord(contentKey, bridgeData, state, storage);
      updateOk = reportSaveResult(state.updateItem(contentKey, { reader: { slideId: slideNum, tab, updatedAt } }));
      lastUsedOk = reportSaveResult(state.setLastUsed({ key: contentKey, actionId: bridgeSaved ? 'standalone-study' : 'internal-study', updatedAt }));

      try {
        if (typeof history !== 'undefined' && history.replaceState && typeof window !== 'undefined' && window.location) {
          const u = new URL(window.location.href);
          u.searchParams.set('slide', String(slideNum));
          u.searchParams.delete('view');
          u.searchParams.delete('section');
          u.searchParams.delete('anchor');
          if (tab === 'original') u.searchParams.set('tab', 'original');
          else u.searchParams.delete('tab');
          history.replaceState(null, '', u.pathname + u.search);
        }
      } catch (_) {}
    } else if (loc.view === 'practice') {
      const anchor = locHelper ? locHelper.formatBridgeAnchor('practice') : 'practice';
      bridgeData.anchor = anchor;
      bridgeData.updatedAt = updatedAt;
      const bridgeSaved = !bridgeCorrupt && writeBridgeRecord(contentKey, bridgeData, state, storage);
      const existingReader = state.getItem(contentKey)?.reader;
      const sId = existingReader?.slideId !== undefined && existingReader?.slideId !== null ? existingReader.slideId : 0;
      updateOk = reportSaveResult(state.updateItem(contentKey, { reader: { slideId: sId, tab: 'quiz', updatedAt } }));
      lastUsedOk = reportSaveResult(state.setLastUsed({ key: contentKey, actionId: bridgeSaved ? 'standalone-study' : 'internal-study', updatedAt }));

      try {
        if (typeof history !== 'undefined' && history.replaceState && typeof window !== 'undefined' && window.location) {
          const u = new URL(window.location.href);
          u.searchParams.set('view', 'practice');
          u.searchParams.delete('slide');
          u.searchParams.delete('section');
          u.searchParams.delete('anchor');
          u.searchParams.delete('tab');
          history.replaceState(null, '', u.pathname + u.search);
        }
      } catch (_) {}
    } else if (loc.view === 'topics') {
      const anchor = loc.anchor || (lastTopicAnchor ? 'topic-' + lastTopicAnchor : 'topic-block-1');
      bridgeData.anchor = anchor;
      bridgeData.updatedAt = updatedAt;
      const bridgeSaved = !bridgeCorrupt && writeBridgeRecord(contentKey, bridgeData, state, storage);
      const slideId = state.getItem(contentKey)?.reader?.slideId ?? 0;
      updateOk = reportSaveResult(state.updateItem(contentKey, { reader: { slideId, tab: 'explanation', updatedAt } }));
      lastUsedOk = reportSaveResult(state.setLastUsed({ key: contentKey, actionId: bridgeSaved ? 'standalone-study' : 'internal-study', updatedAt }));

      try {
        if (typeof history !== 'undefined' && history.replaceState && typeof window !== 'undefined' && window.location) {
          const u = new URL(window.location.href);
          u.searchParams.delete('slide');
          u.searchParams.delete('view');
          u.searchParams.delete('section');
          u.searchParams.delete('anchor');
          u.searchParams.delete('tab');
          history.replaceState(null, '', u.pathname + u.search + '#' + anchor);
        }
      } catch (_) {}
    }

    // Re-surface standalone bridge corruption/version protection AFTER journal writes
    // so PortalStudySaveStatus's synchronous notify() subscriber does not clear it.
    if (bridgeCorrupt && updateOk && lastUsedOk) {
      reportSaveResult({ saved: false, reason: bridgeReason || 'corrupt' });
    }
  }

  function observeTopicScroll() {
    if (isInitializing || isScrollSettling || !currentBlocks || currentBlocks.length === 0) return;
    const topicView = document.getElementById('topic-reading-view');
    if (!topicView || topicView.hidden) return;

    const visible = currentBlocks.map(b => {
      const el = document.getElementById('topic-' + b.id) || document.getElementById(b.id);
      return el ? { id: b.id, rect: el.getBoundingClientRect() } : null;
    }).filter(v => v && v.rect.height > 0 && v.rect.top < window.innerHeight * 0.6 && v.rect.bottom > 100)
      .sort((a, b) => b.rect.top - a.rect.top)[0];

    if (visible && visible.id !== lastTopicAnchor) {
      lastTopicAnchor = visible.id;
      writeLocation({ view: 'topics', anchor: 'topic-' + visible.id });
    }
  }

  async function mountPractice(practiceView) {
    practiceView.setAttribute('aria-busy', 'true');
    const loading = document.createElement('p');
    loading.setAttribute('role', 'status');
    loading.textContent = 'جارٍ تحميل التدريب…';
    practiceView.replaceChildren(loading);
    let instance = null;
    try {
      const resources = await window.PortalLessonSource.loadPracticeResources();
      if (!resources.ok) throw new Error(resources.message);
      instance = window.PortalLessonPractice.create(practiceView, {
        onJumpSlide: showSlide
      });
      await instance.mount(currentLectureKey, {
        'database-systems': { [currentLectureKey]: currentLectureData }
      }, { skipResourceLoad: true });
      practiceInstance = instance;
      return true;
    } catch {
      if (instance && typeof instance.destroy === 'function') {
        instance.destroy();
      }
      practiceInstance = null;
      const alert = document.createElement('div');
      alert.setAttribute('role', 'alert');
      const message = document.createElement('p');
      message.textContent = 'تعذر تحميل التدريب. تحقق من اتصالك بالإنترنت ثم أعد المحاولة.';
      const retry = document.createElement('button');
      retry.type = 'button';
      retry.className = 'workspace-btn-secondary';
      retry.textContent = 'إعادة المحاولة';
      retry.addEventListener('click', () => switchView('practice'));
      alert.append(message, retry);
      practiceView.replaceChildren(alert);
      return false;
    } finally {
      practiceView.removeAttribute('aria-busy');
    }
  }

  function getQueryParam(name) {
    if (typeof window === 'undefined' || !window.location) return null;
    return new URLSearchParams(window.location.search).get(name);
  }

  function setFontZoom(level) {
    currentFontZoom = Math.max(0, Math.min(2, level));
    const paper = document.getElementById('workspace-paper');
    if (!paper) return;
    paper.classList.remove('study-font-lg', 'study-font-xl');
    if (currentFontZoom === 1) paper.classList.add('study-font-lg');
    if (currentFontZoom === 2) paper.classList.add('study-font-xl');
  }

  function openImageZoom(imgSrc, title) {
    const modal = document.getElementById('slide-zoom-modal');
    const img = document.getElementById('slide-zoom-img');
    const titleEl = document.getElementById('slide-zoom-title');
    if (!modal || !img) return;

    img.src = imgSrc;
    img.alt = title || 'تكبير صورة السلايد';
    if (titleEl) titleEl.textContent = title || '';
    modal.hidden = false;
    window.PortalDialog.open(modal, {
      initialFocus: '#slide-zoom-close',
      onClose() {
        modal.hidden = true;
        img.removeAttribute('src');
      }
    });
  }

  function closeImageZoom() {
    const modal = document.getElementById('slide-zoom-modal');
    if (!modal) return;
    window.PortalDialog.close(modal);
  }

  async function switchView(view, options = {}) {
    const token = ++activeViewToken;
    const shouldPersist = options.persist !== false;
    if (!isInitializing && options.userAction !== false) {
      clearScrollSettling();
    }
    const topicView = document.getElementById('topic-reading-view');
    const slideView = document.getElementById('slide-detail-view');
    const practiceView = document.getElementById('practice-hub');
    const topicBtn = document.getElementById('view-btn-topics');
    const slideBtn = document.getElementById('view-btn-slides');
    const practiceBtn = document.getElementById('view-btn-practice');

    if (view === 'topics') {
      currentSlideTab = 'explanation';
      if (topicView) topicView.hidden = false;
      if (slideView) slideView.hidden = true;
      if (practiceView) practiceView.hidden = true;
      if (topicBtn) {
        topicBtn.classList.add('is-active');
        topicBtn.setAttribute('aria-pressed', 'true');
      }
      if (slideBtn) {
        slideBtn.classList.remove('is-active');
        slideBtn.setAttribute('aria-pressed', 'false');
      }
      if (practiceBtn) {
        practiceBtn.classList.remove('is-active');
        practiceBtn.setAttribute('aria-pressed', 'false');
      }
      if (shouldPersist) {
        writeLocation({ view: 'topics', anchor: lastTopicAnchor ? 'topic-' + lastTopicAnchor : 'topic-block-1' });
      }
    } else if (view === 'slides') {
      if (topicView) topicView.hidden = true;
      if (slideView) slideView.hidden = false;
      if (practiceView) practiceView.hidden = true;
      if (topicBtn) {
        topicBtn.classList.remove('is-active');
        topicBtn.setAttribute('aria-pressed', 'false');
      }
      if (slideBtn) {
        slideBtn.classList.add('is-active');
        slideBtn.setAttribute('aria-pressed', 'true');
      }
      if (practiceBtn) {
        practiceBtn.classList.remove('is-active');
        practiceBtn.setAttribute('aria-pressed', 'false');
      }
      if (shouldPersist) {
        const sNum = currentLectureData?.slides?.[currentSlideIndex]?.num || 1;
        writeLocation({ view: 'slides', slideNum: sNum, tab: currentSlideTab });
      }
    } else if (view === 'practice') {
      if (topicView) topicView.hidden = true;
      if (slideView) slideView.hidden = true;
      if (practiceView) practiceView.hidden = false;
      if (topicBtn) {
        topicBtn.classList.remove('is-active');
        topicBtn.setAttribute('aria-pressed', 'false');
      }
      if (slideBtn) {
        slideBtn.classList.remove('is-active');
        slideBtn.setAttribute('aria-pressed', 'false');
      }
      if (practiceBtn) {
        practiceBtn.classList.add('is-active');
        practiceBtn.setAttribute('aria-pressed', 'true');
      }

      // Lazily mount practice instance
      let mounted = Boolean(practiceInstance);
      if (!practiceInstance && practiceView && currentLectureKey) {
        if (!practiceMountPromise) {
          practiceMountPromise = mountPractice(practiceView).finally(() => {
            practiceMountPromise = null;
          });
        }
        mounted = await practiceMountPromise;
      }
      if (token !== activeViewToken || !mounted) return;
      if (shouldPersist) {
        writeLocation({ view: 'practice' });
      }
    }
  }

  function scrollBehavior() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
  }

  function showSlide(slideNum, callerAnchor = null, options = {}) {
    if (!currentLectureData || !Array.isArray(currentLectureData.slides) || currentLectureData.slides.length === 0) return;
    const num = Number(slideNum);
    const index = currentLectureData.slides.findIndex(s => Number(s.num) === num);
    if (index === -1) return;

    currentSlideIndex = index;
    if (callerAnchor) lastTopicAnchor = callerAnchor;
    if (options.tab) {
      currentSlideTab = options.tab === 'original' ? 'original' : 'explanation';
    } else if (callerAnchor) {
      currentSlideTab = 'explanation';
    }

    switchView('slides', { persist: false, userAction: options.userAction });

    const feed = document.getElementById('slide-viewer-feed');
    if (feed) {
      feed.querySelectorAll('.slide-study-card').forEach(card => {
        const matches = Number(card.dataset.slideNum) === num;
        card.hidden = !matches;
      });
    }

    // Update stepper controls
    const prevBtn = document.querySelector('[data-slide-nav="prev"]');
    const nextBtn = document.querySelector('[data-slide-nav="next"]');
    const counter = document.getElementById('slide-stepper-counter');
    const total = currentLectureData.slides.length;

    if (prevBtn) prevBtn.disabled = currentSlideIndex === 0;
    if (nextBtn) nextBtn.disabled = currentSlideIndex === total - 1;
    if (counter) counter.textContent = `شريحة ${currentSlideIndex + 1} من ${total}`;

    // Update return button text
    const returnBtn = document.querySelector('[data-return-to-topic]');
    if (returnBtn) {
      returnBtn.hidden = !lastTopicAnchor;
      if (lastTopicAnchor) {
        returnBtn.setAttribute('data-target-topic', lastTopicAnchor);
      }
    }

    // Scroll to top of slide feed & focus card
    const targetCard = document.getElementById('slide-card-' + num);
    if (targetCard) {
      targetCard.scrollIntoView({ behavior: scrollBehavior(), block: 'start' });
      targetCard.tabIndex = -1;
      targetCard.focus({ preventScroll: true });
    }

    if (options.persist !== false) {
      writeLocation({ view: 'slides', slideNum: num, tab: currentSlideTab });
    }
  }

  function returnToTopic() {
    if (!lastTopicAnchor) {
      switchView('topics');
      return;
    }
    switchView('topics');

    const normalizedId = String(lastTopicAnchor).startsWith('topic-')
      ? String(lastTopicAnchor).slice(6)
      : String(lastTopicAnchor);
    const targetEl = document.getElementById('topic-' + normalizedId) ||
                     document.getElementById(normalizedId) ||
                     document.querySelector(`[data-block-id="${normalizedId}"]`);

    if (targetEl) {
      targetEl.scrollIntoView({ behavior: scrollBehavior(), block: 'start' });
      targetEl.tabIndex = -1;
      targetEl.focus({ preventScroll: true });
    }
  }

  function renderRecovery(errorInfo) {
    const recoveryView = document.getElementById('recovery-view');
    const paper = document.getElementById('workspace-paper');
    const toolbar = document.querySelector('.workspace-toolbar');
    const outline = document.getElementById('workspace-outline');
    const practiceHub = document.getElementById('practice-hub');

    if (paper) paper.removeAttribute('aria-busy');
    if (toolbar) toolbar.hidden = true;
    if (outline) outline.hidden = true;
    if (document.getElementById('topic-reading-view')) document.getElementById('topic-reading-view').hidden = true;
    if (document.getElementById('slide-detail-view')) document.getElementById('slide-detail-view').hidden = true;
    if (practiceHub) practiceHub.hidden = true;

    if (!recoveryView) return;
    recoveryView.hidden = false;

    let title = 'تعذر تحميل المحاضرة';
    let message = errorInfo.message || 'المحاضرة المطلوبة غير متوفرة حالياً.';
    let icon = '⚠️';

    if (errorInfo.isLocalFile) {
      title = 'تنبيه: قيود تشغيل الملفات محلياً (file://)';
      message = 'محددات أمان المتصفح تمنع القراءة المباشرة واستخراج المحتوى عبر بروتوكول file://. يمكنك فتح الشرح الأصلي مباشرة:';
      icon = '📁';
    } else if (errorInfo.error === 'UNSUPPORTED_LECTURE') {
      title = 'محاضرة غير متوفرة في مساحة المذاكرة الموحدة';
      message = 'المحاضرة المطلوبة غير مدعومة حالياً. مساحة المذاكرة الموحدة متاحة حالياً لدروس قواعد البيانات: المحاضرة الثانية (الفصل الأول) والمحاضرة الثالثة (الفصل الثاني).';
      icon = '📚';
    }

    const fallbackHref = errorInfo.fallbackUrl ? safeHref(errorInfo.fallbackUrl) : '';
    recoveryView.innerHTML = `
      <div class="workspace-recovery-card" role="alert">
        <span class="recovery-icon" aria-hidden="true">${escapeHtml(icon)}</span>
        <h2>${escapeHtml(title)}</h2>
        <p>${escapeHtml(message)}</p>
        <div class="recovery-links">
          ${fallbackHref ? `
            <a href="${escapeHtml(fallbackHref)}" class="workspace-btn-primary">
              <i data-lucide="external-link" class="w-4 h-4"></i>
              <span>فتح الشرح الأصلي</span>
            </a>
          ` : ''}
          <a href="lesson.html?lecture=2" class="workspace-btn-primary">
            <span>المحاضرة 2: Databases and Database Users</span>
          </a>
          <a href="lesson.html?lecture=3" class="workspace-btn-primary">
            <span>المحاضرة 3: Database System Concepts and Architecture</span>
          </a>
          <a href="../../subject.html?id=database-systems" class="workspace-btn-secondary">
            <span>العودة لصفحة المادة (قواعد البيانات)</span>
          </a>
          ${errorInfo.retryable ? `
            <button type="button" class="workspace-btn-secondary" data-recovery-reload>
              <i data-lucide="refresh-cw" class="w-4 h-4"></i>
              <span>إعادة المحاولة</span>
            </button>
          ` : ''}
        </div>
      </div>
    `;

    const reloadBtn = recoveryView.querySelector('[data-recovery-reload]');
    if (reloadBtn) {
      reloadBtn.addEventListener('click', () => window.location.reload());
    }

    if (window.PortalUI && typeof window.PortalUI.icons === 'function') {
      window.PortalUI.icons(recoveryView);
    }
  }

  function renderOutline(items, lectureKey) {
    const outlineEl = document.getElementById('workspace-outline');
    if (!outlineEl) return;

    let html = `
      <div class="lesson-index-header">
        <i data-lucide="compass" class="w-4 h-4 text-indigo-600 dark:text-indigo-400"></i>
        <span>خريطة الدرس</span>
      </div>
      <div class="outline-section">
        <div class="outline-section-title">الموضوعات الأساسية</div>
        <nav class="outline-nav" aria-label="أقسام الدرس">
    `;

    for (const item of items) {
      if (item.kind === 'topic-block') {
        const safeId = escapeHtml(item.id);
        html += `
          <a href="#topic-${safeId}" class="outline-link" data-topic-link="${safeId}">
            <span>${escapeHtml(item.title)}</span>
          </a>
        `;
        if (item.contextualSlides && item.contextualSlides.length > 0) {
          for (const s of item.contextualSlides) {
            const safeNum = escapeHtml(s.num);
            html += `
              <a href="#slide-card-${safeNum}" class="outline-sub-link" data-slide-link="${safeNum}">
                <span>#${safeNum} ${escapeHtml(s.title)}</span>
              </a>
            `;
          }
        }
      } else if (item.kind === 'supplementary-examples') {
        html += `
          <div class="outline-section-title mt-4">${escapeHtml(item.title)}</div>
        `;
        for (const s of item.slides || []) {
          const safeNum = escapeHtml(s.num);
          html += `
            <a href="#slide-card-${safeNum}" class="outline-link" data-slide-link="${safeNum}">
              <span>#${safeNum} ${escapeHtml(s.title)}</span>
            </a>
          `;
        }
      } else if (item.kind === 'slide') {
        const safeNum = escapeHtml(item.slideNum);
        html += `
          <a href="#slide-card-${safeNum}" class="outline-link" data-slide-link="${safeNum}">
            <span>#${safeNum} ${escapeHtml(item.title)}</span>
          </a>
        `;
      }
    }

    html += `
        </nav>
      </div>
      <div class="outline-section mt-4 pt-3 border-t border-[var(--study-line)]">
        <div class="outline-section-title">التدريب والأسئلة</div>
        <nav class="outline-nav" aria-label="أقسام التدريب">
          <a href="#practice-hub" class="outline-link font-bold text-indigo-600 dark:text-indigo-400">
            <span>بنك الأسئلة والتدريب</span>
          </a>
        </nav>
      </div>
    `;

    outlineEl.innerHTML = html;

    // Attach click events on outline links
    outlineEl.querySelectorAll('[data-topic-link]').forEach(link => {
      link.addEventListener('click', e => {
        e.preventDefault();
        const blockId = link.getAttribute('data-topic-link');
        lastTopicAnchor = blockId;
        switchView('topics', { persist: false });
        const target = document.getElementById('topic-' + blockId) || document.getElementById(blockId);
        if (target) {
          target.scrollIntoView({ behavior: scrollBehavior(), block: 'start' });
          target.focus({ preventScroll: true });
        }
        writeLocation({ view: 'topics', anchor: 'topic-' + blockId });
      });
    });

    const practiceOutlineLink = outlineEl.querySelector('a[href="#practice-hub"]');
    if (practiceOutlineLink) {
      practiceOutlineLink.addEventListener('click', e => {
        e.preventDefault();
        switchView('practice');
        const hub = document.getElementById('practice-hub');
        if (hub) {
          hub.scrollIntoView({ behavior: scrollBehavior(), block: 'start' });
        }
      });
    }

    outlineEl.querySelectorAll('[data-slide-link]').forEach(link => {
      link.addEventListener('click', e => {
        e.preventDefault();
        const num = link.getAttribute('data-slide-link');
        showSlide(num);
      });
    });
  }

  function renderTopicBlocks(blocks, lectureKey) {
    const feed = document.getElementById('lesson-topics-feed');
    if (!feed) return;
    feed.innerHTML = '';

    for (const b of blocks) {
      const section = document.createElement('section');
      section.id = 'topic-' + b.id;
      section.className = 'topic-block-wrapper';
      section.setAttribute('data-block-id', b.id);
      section.tabIndex = -1;

      // Header
      const header = document.createElement('div');
      header.className = 'topic-block-header';
      header.innerHTML = `
        <span class="topic-block-order">الموضوع ${escapeHtml(b.order)}</span>
        <h2 class="topic-block-title">${escapeHtml(b.title)}</h2>
      `;
      section.appendChild(header);

      // Contextual slides launcher
      if (b.slides && b.slides.length > 0) {
        const slidesPanel = document.createElement('div');
        slidesPanel.className = 'contextual-slides-panel';
        slidesPanel.innerHTML = `
          <span class="contextual-slides-label">
            <i data-lucide="presentation" class="w-4 h-4"></i>
            <span>السلايدات المرتبطة بهذا الموضوع:</span>
          </span>
          <div class="flex flex-wrap gap-2">
            ${b.slides.map(num => {
              const slideMeta = window.DBLessonMap ? window.DBLessonMap.getSlide(lectureKey, num) : null;
              const title = slideMeta ? slideMeta.title : `Slide #${num}`;
              const safeNum = escapeHtml(num);
              const safeTitle = escapeHtml(title);
              return `
                <button type="button" class="contextual-slide-pill" data-jump-slide="${safeNum}" data-source-topic="${escapeHtml(b.id)}" aria-label="عرض تفاصيل الشريحة ${safeNum}: ${safeTitle}">
                  <span class="slide-pill-num">#${safeNum}</span>
                  <span class="max-w-[200px] truncate">${safeTitle}</span>
                </button>
              `;
            }).join('')}
          </div>
        `;
        section.appendChild(slidesPanel);
      }

      // Extracted sanitized body
      const bodyWrapper = document.createElement('div');
      bodyWrapper.className = 'topic-block-body space-y-4';
      bodyWrapper.id = b.id; // Retain exact original anchor id
      if (b.element) {
        // Clone and append child nodes from extracted element
        Array.from(b.element.children).forEach(child => {
          bodyWrapper.appendChild(child.cloneNode(true));
        });
      } else {
        bodyWrapper.innerHTML = b.html || '';
      }
      section.appendChild(bodyWrapper);
      feed.appendChild(section);
    }

    // Attach click events on contextual slide pills
    feed.querySelectorAll('[data-jump-slide]').forEach(btn => {
      btn.addEventListener('click', () => {
        const num = btn.getAttribute('data-jump-slide');
        const topicId = btn.getAttribute('data-source-topic');
        showSlide(num, topicId);
      });
    });
  }

  // On a narrow screen the outline stays folded under a button.
  function bindOutlineToggle() {
    const toggle = document.getElementById('workspace-outline-toggle');
    const outline = document.getElementById('workspace-outline');
    if (!toggle || !outline) return;
    function showOutline(isShown) {
      document.getElementById('workspace-container').classList.toggle('outline-visible', isShown);
      toggle.setAttribute('aria-expanded', String(isShown));
    }
    toggle.addEventListener('click', () => showOutline(toggle.getAttribute('aria-expanded') !== 'true'));
    // Folded first, so that the link below scrolls to where its target ends up.
    outline.addEventListener('click', event => {
      if (event.target.closest('a')) showOutline(false);
    }, {capture: true});
  }

  async function init() {
    if (initialized) return;
    if (typeof document === 'undefined' || (!document.getElementById('workspace-paper') && !document.getElementById('recovery-view'))) {
      return;
    }
    initialized = true;

    const param = getQueryParam('lecture');
    const lectureKey = window.PortalLessonSource ? window.PortalLessonSource.normalizeKey(param) : (param === '2' || param === '3' ? param : null);

    if (!lectureKey) {
      renderRecovery({
        error: 'UNSUPPORTED_LECTURE',
        lectureKey: param,
        message: 'المحاضرة المطلوبة غير متوفرة في مساحة المذاكرة الموحدة. يرجى اختيار محاضرة صالحة.'
      });
      return;
    }

    const paper = document.getElementById('workspace-paper');
    if (paper) paper.setAttribute('aria-busy', 'true');

    // Get lecture info from DBLessonMap
    if (window.DBLessonMap) {
      currentLectureMeta = window.DBLessonMap.getLectureInfo(lectureKey);
      if (currentLectureMeta) {
        const badgeCode = document.getElementById('lesson-badge-code');
        const badgeText = document.getElementById('lesson-badge-text');
        const titleEl = document.getElementById('lesson-title');
        const scopeEl = document.getElementById('lesson-scope');

        if (badgeCode) badgeCode.textContent = `DB-0${currentLectureMeta.chapterNumber}`;
        if (badgeText) badgeText.textContent = `الفصل ${currentLectureMeta.chapterNumber}`;
        if (titleEl) titleEl.textContent = `${currentLectureMeta.title} • ${currentLectureMeta.arabicTitle}`;
        if (scopeEl) scopeEl.textContent = `من الفصل ${currentLectureMeta.chapterNumber}، ${currentLectureMeta.slidesCount} شريحة و ${currentLectureMeta.blocksCount} موضوعات شرح تفصيلية.`;
        document.title = `${currentLectureMeta.title} | Kernal`;
      }
    }

    // Load source HTML and slide data
    let sourceResult, allExp;
    try {
      const [src, exp] = await Promise.all([
        window.PortalLessonSource.loadLessonSource(lectureKey),
        window.PortalStudyLoader.load()
      ]);
      sourceResult = src;
      allExp = exp;
    } catch (err) {
      renderRecovery({
        error: 'LOAD_EXCEPTION',
        retryable: true,
        message: 'حدث خطأ أثناء تحميل محتويات المحاضرة: ' + err.message
      });
      return;
    }

    if (!sourceResult || !sourceResult.ok) {
      renderRecovery(sourceResult || { error: 'UNKNOWN_ERROR' });
      return;
    }

    const lecData = allExp ? allExp['database-systems']?.[lectureKey] : null;
    if (!lecData) {
      renderRecovery({
        error: 'SLIDE_DATA_MISSING',
        retryable: true,
        message: 'بيانات شرح الشرائح غير متوفرة لهذه المحاضرة.'
      });
      return;
    }

    currentLectureKey = lectureKey;
    currentBlocks = sourceResult.blocks;
    currentLectureData = lecData;

    // Ensure #practice-hub container exists in #workspace-paper
    let practiceHub = document.getElementById('practice-hub');
    if (!practiceHub && paper) {
      practiceHub = document.createElement('div');
      practiceHub.id = 'practice-hub';
      practiceHub.className = 'practice-hub-container';
      practiceHub.hidden = true;
      paper.appendChild(practiceHub);
    }

    // Ensure #view-btn-practice exists in .workspace-views-tabs
    const viewsTabs = document.querySelector('.workspace-views-tabs');
    let btnPractice = document.getElementById('view-btn-practice');
    if (!btnPractice && viewsTabs) {
      btnPractice = document.createElement('button');
      btnPractice.type = 'button';
      btnPractice.id = 'view-btn-practice';
      btnPractice.className = 'workspace-view-btn';
      btnPractice.setAttribute('aria-pressed', 'false');
      btnPractice.innerHTML = `
        <i data-lucide="award" class="w-4 h-4"></i>
        <span>التدريب والأسئلة</span>
      `;
      viewsTabs.appendChild(btnPractice);
    }
    if (btnPractice) {
      btnPractice.addEventListener('click', () => switchView('practice'));
    }

    if (paper) paper.removeAttribute('aria-busy');

    // Build unified outline
    if (window.DBLessonMap) {
      const outlineItems = window.DBLessonMap.getUnifiedOutline(lectureKey);
      renderOutline(outlineItems, lectureKey);
      bindOutlineToggle();
    }

    // Render topic blocks
    renderTopicBlocks(currentBlocks, lectureKey);

    // Render slides feed
    const slideFeed = document.getElementById('slide-viewer-feed');
    if (slideFeed && window.PortalSlideView) {
      slideFeed.innerHTML = window.PortalSlideView.renderSlideCards(currentLectureData.slides, {
        totalSlides: currentLectureData.totalSlides
      });
      window.PortalSlideView.bindSlideInteractions(slideFeed, {
        onImageZoom: openImageZoom
      });
    }

    // Bind toolbar and view switching
    const btnTopics = document.getElementById('view-btn-topics');
    const btnSlides = document.getElementById('view-btn-slides');
    const btnAllSlides = document.getElementById('btn-show-all-slides');
    if (btnTopics) btnTopics.addEventListener('click', () => switchView('topics'));
    if (btnSlides) {
      btnSlides.addEventListener('click', () => {
        if (Array.isArray(currentLectureData?.slides) && currentLectureData.slides.length > 0) {
          const targetSlide = currentLectureData.slides[currentSlideIndex] || currentLectureData.slides[0];
          showSlide(targetSlide.num, null, { tab: currentSlideTab });
        }
      });
    }
    if (btnAllSlides) {
      btnAllSlides.addEventListener('click', () => {
        if (Array.isArray(currentLectureData?.slides) && currentLectureData.slides.length > 0) {
          showSlide(currentLectureData.slides[0].num);
        }
      });
    }

    // Font zoom controls
    const fontIn = document.getElementById('workspace-font-zoom-in');
    const fontOut = document.getElementById('workspace-font-zoom-out');
    if (fontIn) fontIn.addEventListener('click', () => setFontZoom(currentFontZoom + 1));
    if (fontOut) fontOut.addEventListener('click', () => setFontZoom(currentFontZoom - 1));

    // Slide navigation controls
    const prevBtn = document.querySelector('[data-slide-nav="prev"]');
    const nextBtn = document.querySelector('[data-slide-nav="next"]');
    const returnBtn = document.querySelector('[data-return-to-topic]');

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        if (currentSlideIndex > 0 && Array.isArray(currentLectureData?.slides)) {
          showSlide(currentLectureData.slides[currentSlideIndex - 1].num);
        }
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        if (Array.isArray(currentLectureData?.slides) && currentSlideIndex < currentLectureData.slides.length - 1) {
          showSlide(currentLectureData.slides[currentSlideIndex + 1].num);
        }
      });
    }
    if (returnBtn) {
      returnBtn.addEventListener('click', returnToTopic);
    }

    // Image zoom modal events
    const zoomClose = document.getElementById('slide-zoom-close');
    const zoomModal = document.getElementById('slide-zoom-modal');
    if (zoomClose) zoomClose.addEventListener('click', closeImageZoom);
    if (zoomModal) {
      zoomModal.addEventListener('click', e => {
        if (e.target === zoomModal) closeImageZoom();
      });
    }

    // Handle initial deep link and saved location restoration
    const locHelper = getLocationHelper();
    let initialLocation = { view: 'topics', topicId: 'block-1', anchor: 'topic-block-1', source: 'default' };

    const hasExplicitTarget = Boolean(
      getQueryParam('slide') ||
      getQueryParam('section') ||
      getQueryParam('view') ||
      getQueryParam('anchor') ||
      getQueryParam('tab') ||
      (typeof window !== 'undefined' && window.location.hash && window.location.hash !== '#' && window.location.hash !== '')
    );

    if (locHelper) {
      const state = typeof window !== 'undefined' ? window.PortalStudyState : null;
      const storage = typeof window !== 'undefined' ? window.PortalStorage : null;
      const contentKey = window.PortalCatalog
        ? window.PortalCatalog.key('database-systems', 'lecture', lectureKey)
        : JSON.stringify(['database-systems', 'lecture', String(lectureKey)]);
      const studyItem = state ? state.getItem(contentKey) : null;
      const snapshotLastUsed = state ? state.getSnapshot()?.lastUsed : null;
      const lastUsed = snapshotLastUsed?.key === contentKey ? snapshotLastUsed : null;
      let bridge = null;
      if (state && typeof state.getStandaloneBridge === 'function') {
        bridge = state.getStandaloneBridge(contentKey);
      } else if (storage) {
        try {
          bridge = JSON.parse(storage.getItem('sem2_standalone_v1:' + encodeURIComponent(contentKey)));
        } catch (_) {}
      }

      initialLocation = locHelper.resolveLocation({
        url: typeof window !== 'undefined' ? window.location : null,
        lastUsed,
        studyItem,
        bridge,
        lectureKey
      });
    } else if (!locHelper && hasExplicitTarget) {
      const requestedSlide = getQueryParam('slide');
      const requestedView = getQueryParam('view');
      const requestedTab = getQueryParam('tab');
      if (requestedSlide) {
        initialLocation = {
          view: 'slides',
          slideNum: Number(requestedSlide),
          tab: requestedTab === 'original' ? 'original' : 'explanation',
          anchor: 'slide-' + requestedSlide
        };
      } else if (requestedView === 'practice' || (typeof window !== 'undefined' && window.location.hash === '#practice-hub')) {
        initialLocation = { view: 'practice', anchor: 'practice' };
      }
    }

    isInitializing = true;
    isScrollSettling = true;
    const bootViewToken = activeViewToken + 1;
    try {
      if (initialLocation.view === 'practice') {
        await switchView('practice', { persist: false, userAction: false });
      } else if (initialLocation.view === 'slides') {
        const firstSlideNum = Array.isArray(currentLectureData.slides) && currentLectureData.slides.length > 0
          ? currentLectureData.slides[0].num
          : 1;
        currentSlideTab = initialLocation.tab === 'original' ? 'original' : 'explanation';
        showSlide(initialLocation.slideNum || firstSlideNum, null, {
          persist: false,
          userAction: false,
          tab: currentSlideTab
        });
      } else {
        await switchView('topics', { persist: false, userAction: false });
        if (initialLocation.anchor || initialLocation.topicId) {
          const normalizedTopicId = initialLocation.topicId
            ? String(initialLocation.topicId).replace(/^topic-/, '')
            : null;
          const preferredAnchor = normalizedTopicId ? 'topic-' + normalizedTopicId : initialLocation.anchor;
          const targetEl = (preferredAnchor ? document.getElementById(preferredAnchor) : null) ||
                           (initialLocation.anchor ? document.getElementById(initialLocation.anchor) : null) ||
                           (normalizedTopicId ? document.getElementById(normalizedTopicId) : null) ||
                           (normalizedTopicId ? document.querySelector(`[data-block-id="${normalizedTopicId}"]`) : null);
          if (targetEl) {
            targetEl.scrollIntoView({ behavior: 'instant', block: 'start' });
            targetEl.tabIndex = -1;
            targetEl.focus({ preventScroll: true });
          }
          if (normalizedTopicId) lastTopicAnchor = normalizedTopicId;
        }
      }
    } finally {
      isInitializing = false;
    }

    // Scroll listener for reading position tracking
    if (typeof window !== 'undefined') {
      window.addEventListener('scroll', () => {
        clearTimeout(topicScrollTimer);
        topicScrollTimer = setTimeout(observeTopicScroll, 180);
      }, { passive: true });

      window.addEventListener('hashchange', () => {
        if (isInitializing) return;
        clearScrollSettling();
        const hash = window.location.hash.slice(1);
        if (!hash) return;
        const norm = locHelper ? locHelper.normalizeAnchor(hash) : hash;
        if (!norm) return;
        if (norm === 'practice') {
          switchView('practice');
        } else if (norm === 'original') {
          const firstSlide = currentLectureData?.slides?.[0]?.num || 1;
          showSlide(firstSlide, null, { tab: 'original' });
        } else if (norm === 'explanation') {
          switchView('topics');
        } else if (norm.startsWith('slide-')) {
          const num = Number(norm.slice(6));
          if (Number.isSafeInteger(num) && num > 0) showSlide(num);
        } else if (norm.startsWith('topic-')) {
          const blockId = norm.slice(6);
          lastTopicAnchor = blockId;
          switchView('topics');
          const target = document.getElementById(norm) || document.getElementById(blockId);
          if (target) {
            target.scrollIntoView({ behavior: scrollBehavior(), block: 'start' });
            target.tabIndex = -1;
            target.focus({ preventScroll: true });
          }
        }
      });
    }

    // Record initial study activity only if the user has not already navigated away during boot
    if (activeViewToken === bootViewToken && window.PortalCatalog && window.PortalStudyState && window.PortalStorage) {
      try {
        const contentKey = window.PortalCatalog.key('database-systems', 'lecture', lectureKey);
        const item = window.PortalStudyState.getItem(contentKey);
        const prevLastUsed = window.PortalStudyState.getSnapshot()?.lastUsed;
        const now = new Date().toISOString();
        let startedOk = true;
        if (!item?.startedAt) {
          startedOk = reportSaveResult(window.PortalStudyState.updateItem(contentKey, { startedAt: now }));
        }

        const currentAnchor = initialLocation.anchor || (initialLocation.topicId ? 'topic-' + initialLocation.topicId : 'topic-block-1');
        const bridgeState = readBridgeRecord(contentKey, window.PortalStudyState, window.PortalStorage, locHelper);
        const bridgeTs = bridgeState.bridge?.updatedAt ? Date.parse(bridgeState.bridge.updatedAt) : NaN;
        const readerTs = item?.reader?.updatedAt ? Date.parse(item.reader.updatedAt) : NaN;
        const hadValidBridge = !bridgeState.corrupt && Boolean(bridgeState.bridge?.anchor) &&
          (!Number.isFinite(readerTs) || !Number.isFinite(bridgeTs) || bridgeTs >= readerTs);
        const bridgeData = { version: 1, anchor: currentAnchor, updatedAt: now, checks: bridgeState.bridge.checks || [] };
        const bridgeSaved = !bridgeState.corrupt && writeBridgeRecord(contentKey, bridgeData, window.PortalStudyState, window.PortalStorage);
        let updateOk = true;
        let lastUsedOk = true;
        // Without a saved bridge, the reader can represent slides and practice only.
        if (bridgeSaved || initialLocation.view !== 'topics') {
          const resumedLegacySection = (initialLocation.source === 'reader' || (!hadValidBridge && prevLastUsed?.key === contentKey && prevLastUsed?.actionId === 'standalone-study')) &&
            initialLocation.slideNum === null && item?.reader?.tab === 'explanation';
          const slideId = resumedLegacySection ? 0 : (initialLocation.slideNum ?? item?.reader?.slideId ?? 0);
          const readerPatch = {
            slideId,
            tab: initialLocation.tab || (initialLocation.view === 'practice' ? 'quiz' : 'explanation'),
            updatedAt: now
          };
          const actionId = !bridgeSaved && initialLocation.view === 'slides' ? 'internal-study' : 'standalone-study';
          updateOk = reportSaveResult(window.PortalStudyState.updateItem(contentKey, { reader: readerPatch }));
          lastUsedOk = reportSaveResult(window.PortalStudyState.setLastUsed({ key: contentKey, actionId, updatedAt: now }));
        }
        if (bridgeState.corrupt && startedOk && updateOk && lastUsedOk) {
          reportSaveResult({ saved: false, reason: bridgeState.reason || 'corrupt' });
        }
      } catch {
        reportSaveResult({ saved: false, reason: 'session' });
      }
    }

    // Settle initial programmatic scroll events only; never drop user clicks or navigation.
    if (isScrollSettling) {
      scrollSettleTimer = setTimeout(() => {
        isScrollSettling = false;
        scrollSettleTimer = null;
      }, 250);
    }

    // Refresh icons
    if (window.PortalUI && typeof window.PortalUI.icons === 'function') {
      window.PortalUI.icons(document.body);
    }
  }

  const api = {
    init,
    showSlide,
    switchView,
    returnToTopic,
    setFontZoom,
    openImageZoom,
    closeImageZoom
  };

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => { init(); });
    } else {
      init();
    }
  }

  return api;
});
