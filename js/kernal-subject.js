/* Kernal V2 Subject Workspace — Sticky 5-Tab Sub-Navbar + Clean Identity Strip */
(function () {
  'use strict';

  function esc(value) {
    if (window.PortalUI && typeof window.PortalUI.escapeHtml === 'function') {
      return window.PortalUI.escapeHtml(value ?? '');
    }
    return String(value ?? '').replace(/[&<>"']/g, (ch) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[ch]));
  }

  function safeHref(value) {
    const raw = typeof value === 'string' ? value.trim() : '';
    if (!raw || raw === '#' || raw.startsWith('//')) return '';
    if (window.PortalMedia && typeof window.PortalMedia.safeURL === 'function') {
      const resolved = window.PortalMedia.safeURL(raw);
      if (!resolved) return '';
      return !/^[a-zA-Z][a-zA-Z\d+.-]*:/.test(raw) ? raw : resolved;
    }
    return raw;
  }

  function isExternal(url) {
    try {
      const parsed = new URL(url, document.baseURI);
      return /^https?:$/.test(parsed.protocol) && parsed.origin !== window.location.origin;
    } catch {
      return false;
    }
  }

  function linkAttrs(url) {
    const clean = safeHref(url);
    if (!clean) return 'aria-disabled="true"';
    return isExternal(clean)
      ? `href="${esc(clean)}" target="_blank" rel="noopener noreferrer"`
      : `href="${esc(clean)}"`;
  }

  function initSubjectV2() {
    if (document.body.dataset.page !== 'subject') return;
    const courses = Array.isArray(window.COURSES_DATA) ? window.COURSES_DATA : [];
    const params = new URLSearchParams(window.location.search);
    const courseId = params.get('id') || courses[0]?.id;
    const course = courses.find((c) => c.id === courseId);
    const main = document.getElementById('main-content');
    const materials = document.querySelector('.a1-materials');
    const header = document.querySelector('body > header');
    if (!course || !main || !materials || !header) return;

    document.body.classList.add('kernal-subject-v2');

    const display = window.PortalPresentation ? window.PortalPresentation.course(course) : { name: course.name, icon: 'book-open' };
    const powerData = window.COURSE_POWER_DATA?.[course.id] || null;
    const hub = powerData?.interactiveHub || null;
    const hasInteractiveItems = Boolean(hub && hub.status !== 'coming-soon' && (hub.items?.length || hub.mainUrl));

    // Locate native rendered panels
    const trackLecture = document.getElementById('track-panel-lecture');
    const trackSection = document.getElementById('track-panel-section');
    const lecturesPanel = document.getElementById('lectures-list')?.closest('.a1-family-panel') || document.getElementById('lectures-list')?.parentElement;
    const videosPanel = document.getElementById('video-explanations-section');
    const theoryPanel = document.getElementById('theory-resources-list')?.closest('.a1-family-panel') || document.getElementById('theory-resources-list')?.parentElement;
    const externalPanel = document.getElementById('exp-title')?.closest('.a1-family-panel') || document.getElementById('exp-title')?.closest('.hero-explanation-card');
    const sectionsPanel = document.getElementById('sections-card');
    const assignmentsPanel = document.getElementById('assignments-section-panel');
    const practicalPanel = document.getElementById('practical-resources-panel');
    const sectionsFilter = document.getElementById('sections-filter-container');

    const allNativePanels = [lecturesPanel, videosPanel, theoryPanel, externalPanel, sectionsPanel, assignmentsPanel, practicalPanel].filter(Boolean);

    function getCourseSwitcherOptionsHtml() {
      return courses.map((c) => {
        const name = window.PortalPresentation ? window.PortalPresentation.course(c).name : c.name;
        return `<option value="${esc(c.id)}" ${c.id === course.id ? 'selected' : ''}>${esc(name)} (${esc(c.code)})</option>`;
      }).join('');
    }

    // 1. Build Sticky Course Sub-Navbar right below main topbar
    const subnav = document.createElement('nav');
    subnav.id = 'kernal-course-subnav';
    subnav.className = 'kernal-subnav';
    subnav.setAttribute('aria-label', 'أقسام المادة الدراسية');
    subnav.innerHTML = `
      <div class="kernal-subnav-inner">
        <div class="kernal-subnav-course">
          <a href="index.html#courses-section" class="kernal-subnav-back" aria-label="العودة للمواد" title="العودة للمواد">
            <i data-lucide="arrow-right" aria-hidden="true"></i>
          </a>
          <div class="kernal-subnav-title">
            <strong lang="en" dir="ltr">${esc(display.name)}</strong>
            <small lang="en">${esc(course.code)}</small>
          </div>
        </div>

        <div class="kernal-subnav-tabs" role="tablist" aria-label="تصفح محتوى المادة">
          <button type="button" role="tab" class="kernal-subnav-tab" data-kernal-tab="files" aria-selected="true">
            <i data-lucide="file-text" aria-hidden="true"></i>
            <span>ملفات الدكتور</span>
            <span class="kernal-subnav-count" data-tab-count="files">0</span>
          </button>
          <button type="button" role="tab" class="kernal-subnav-tab" data-kernal-tab="interactive" aria-selected="false">
            <i data-lucide="sparkles" aria-hidden="true"></i>
            <span>الشرح التفاعلي</span>
            <span class="kernal-subnav-count" data-tab-count="interactive">0</span>
          </button>
          <button type="button" role="tab" class="kernal-subnav-tab" data-kernal-tab="videos" aria-selected="false">
            <i data-lucide="play" aria-hidden="true"></i>
            <span>الفيديوهات</span>
            <span class="kernal-subnav-count" data-tab-count="videos">0</span>
          </button>
          <button type="button" role="tab" class="kernal-subnav-tab" data-kernal-tab="summaries" aria-selected="false">
            <i data-lucide="archive" aria-hidden="true"></i>
            <span>الملخصات</span>
            <span class="kernal-subnav-count" data-tab-count="summaries">0</span>
          </button>
          <button type="button" role="tab" class="kernal-subnav-tab" data-kernal-tab="quizzes" aria-selected="false">
            <i data-lucide="check-circle-2" aria-hidden="true"></i>
            <span>الكويزات</span>
            <span class="kernal-subnav-count" data-tab-count="quizzes">0</span>
          </button>
        </div>

        <div class="kernal-subnav-switcher">
          <select class="kernal-subnav-select" id="kernal-desktop-course-select" aria-label="الانتقال السريع لمادة أخرى">
            ${getCourseSwitcherOptionsHtml()}
          </select>
        </div>
      </div>
    `;
    header.after(subnav);

    // 2. Build Compact Course Identity Strip at top of main
    const banner = document.createElement('section');
    banner.id = 'kernal-course-banner';
    banner.className = 'kernal-course-banner';
    banner.setAttribute('aria-label', 'بطاقة تعريف المادة');
    banner.innerHTML = `
      <div class="kernal-course-banner-mobile-bar">
        <a href="index.html#courses-section" class="kernal-mobile-back-pill">
          <i data-lucide="arrow-right" aria-hidden="true"></i>
          <span>كل المواد</span>
        </a>
        <select class="kernal-subnav-select" id="kernal-mobile-course-select" aria-label="تبديل المادة">
          ${getCourseSwitcherOptionsHtml()}
        </select>
      </div>

      <div class="kernal-course-banner-grid">
        <div class="kernal-course-banner-info">
          <div class="kernal-course-banner-icon" aria-hidden="true">
            <i data-lucide="${esc(display.icon)}"></i>
          </div>
          <div class="min-w-0 flex-1">
            <div class="kernal-course-banner-badges">
              <span class="kernal-course-code-pill" lang="en">${esc(course.code)}</span>
              <span class="kernal-course-cat-pill">${esc(course.category || '')}</span>
            </div>
            <h1 class="kernal-course-banner-title" lang="en" dir="ltr">${esc(display.name)}</h1>
            <p class="kernal-course-banner-ar">${esc(course.arabicName)}</p>
            <div class="kernal-course-staff-strip" id="kernal-banner-staff"></div>
          </div>
        </div>

        <div class="kernal-course-progress-box" aria-label="تقدمك في المادة">
          <div class="kernal-ring-wrap" id="kernal-subject-ring" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
            <svg class="kernal-ring-svg" viewBox="0 0 54 54" aria-hidden="true">
              <circle class="kernal-ring-track" cx="27" cy="27" r="21"></circle>
              <circle class="kernal-ring-fill" id="kernal-subject-ring-fill" cx="27" cy="27" r="21"></circle>
            </svg>
            <span class="kernal-ring-pct" id="kernal-subject-ring-pct">0%</span>
          </div>
          <div class="kernal-course-progress-copy">
            <strong>إنجاز المادة</strong>
            <small id="kernal-subject-progress-detail">جارٍ الحساب…</small>
          </div>
        </div>
      </div>
    `;
    const saveStatus = document.getElementById('study-save-status');
    if (saveStatus) saveStatus.after(banner);
    else main.prepend(banner);

    // Highlight "المواد" in desktop topbar & mobile bottom dock while inside a course
    document.querySelectorAll('[data-studio-nav="#courses-section"]').forEach((link) => {
      link.setAttribute('aria-current', 'page');
    });

    // 3. Build Inner Sub-Filter Bar for Tab 1 (Files: Doctor Slides / Sections / All)
    const filesSubbar = document.createElement('div');
    filesSubbar.id = 'kernal-files-subbar';
    filesSubbar.className = 'kernal-files-subbar';
    filesSubbar.innerHTML = `
      <div class="kernal-files-pills" role="group" aria-label="تصفية ملفات المادة">
        <button type="button" class="kernal-files-pill" data-files-filter="lectures" aria-pressed="true">ملفات الدكتور</button>
        <button type="button" class="kernal-files-pill" data-files-filter="sections" aria-pressed="false">السكاشن</button>
        <button type="button" class="kernal-files-pill" data-files-filter="all" aria-pressed="false">الكل</button>
      </div>
    `;
    materials.prepend(filesSubbar);

    // 4. Build Dedicated Interactive Study Panel (Tab 2)
    const interactivePanel = document.createElement('section');
    interactivePanel.id = 'kernal-interactive-panel';
    interactivePanel.className = 'kernal-tab-panel';
    interactivePanel.hidden = true;
    interactivePanel.setAttribute('aria-label', 'الشرح التفاعلي للمادة');

    function resolveInteractiveUrl(item) {
      const rawUrl = typeof item?.url === 'string' ? item.url : '';
      const catalog = window.PortalCatalog;
      const links = window.PortalContentLinks;
      if (item?.lectureReaderId && catalog && links) {
        const entryKey = catalog.key(course.id, 'lecture', item.lectureReaderId);
        const entry = catalog.get(entryKey);
        if (entry?.module) return links.href(entryKey, { actionId: 'standalone-study' });
      }
      if (rawUrl && Array.isArray(window.PortalStudyModules)) {
        const mod = window.PortalStudyModules.find((m) => m.url === rawUrl || (Array.isArray(m.aliases) && m.aliases.includes(rawUrl)));
        if (mod) return links ? links.href(mod.key, { actionId: 'standalone-study' }) : mod.url;
      }
      return rawUrl;
    }

    function renderInteractiveTab() {
      if (!hasInteractiveItems) {
        interactivePanel.innerHTML = `
          <div class="studio-empty">
            <i data-lucide="sparkles" aria-hidden="true"></i>
            <h3>الشرح التفاعلي قادم قريبًا</h3>
            <p>${esc(hub?.desc || 'يتم تجهيز شروحات تفاعلية منظمة لهذه المادة حالياً، ويمكنك الاعتماد على ملفات الدكتور والكويزات المتاحة الآن.')}</p>
          </div>
        `;
        window.PortalUI?.icons(interactivePanel);
        return;
      }

      const items = Array.isArray(hub.items) ? hub.items : [];
      const cardsHtml = items.map((item, idx) => {
        const url = resolveInteractiveUrl(item);
        const num = String(idx + 1).padStart(2, '0');
        return `
          <article class="kernal-item-card">
            <div>
              <div class="kernal-item-card-top mb-2">
                <span class="kernal-item-num" lang="en">LESSON ${num}</span>
              </div>
              <h4 dir="auto">${esc(item.title)}</h4>
              <p dir="auto">${esc(item.sub || '')}</p>
            </div>
            <div class="kernal-item-card-foot">
              ${item.lectureReaderId ? `
                <button type="button" class="kernal-secondary-btn" data-open-db-reader="${esc(item.lectureReaderId)}">
                  <span>قراءة سريعة للشرائح</span>
                </button>
              ` : ''}
              <a ${linkAttrs(url)} class="kernal-primary-btn">
                <span>افتح الشرح</span>
                <i data-lucide="arrow-left" aria-hidden="true"></i>
              </a>
            </div>
          </article>
        `;
      }).join('');

      interactivePanel.innerHTML = `
        <div class="kernal-hero-banner-card">
          <div>
            <span class="kernal-pill-badge"><i data-lucide="sparkles" class="w-3.5 h-3.5" aria-hidden="true"></i>بوابة الشرح التفاعلي</span>
            <h3>${esc(course.arabicName)} — <bdi lang="en">${esc(display.name)}</bdi></h3>
            <p>${esc(hub.desc || '')}</p>
          </div>
          ${hub.mainUrl ? `
            <a ${linkAttrs(hub.mainUrl)} class="kernal-primary-btn">
              <span>${esc(hub.mainLabel || 'افتح بوابة الشرح')}</span>
              <i data-lucide="arrow-left" aria-hidden="true"></i>
            </a>
          ` : ''}
        </div>
        ${items.length ? `<div class="kernal-items-grid">${cardsHtml}</div>` : ''}
      `;

      interactivePanel.querySelectorAll('[data-open-db-reader]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const lecId = parseInt(btn.getAttribute('data-open-db-reader'), 10);
          window.PortalStudyReader?.current?.open(course.id, lecId);
        });
      });

      window.PortalUI?.icons(interactivePanel);
    }

    // 5. Build Dedicated Quizzes Panel (Tab 5)
    const quizzesPanel = document.createElement('section');
    quizzesPanel.id = 'kernal-quizzes-panel';
    quizzesPanel.className = 'kernal-tab-panel';
    quizzesPanel.hidden = true;
    quizzesPanel.setAttribute('aria-label', 'الكويزات والاختبارات التدريبية');

    function renderQuizzesTab() {
      const midtermQuestions = Array.isArray(powerData?.midtermQuestions) ? powerData.midtermQuestions : [];
      const practiceBank = hub?.practiceBank || null;
      const smartStudyCourse = window.STUDY_CATALOG?.[course.id] || null;

      // Group midterm questions by lectureLabel
      const groupsMap = new Map();
      for (const q of midtermQuestions) {
        const key = q.lectureLabel || 'أسئلة تدريبية';
        if (!groupsMap.has(key)) groupsMap.set(key, []);
        groupsMap.get(key).push(q);
      }

      const topicCards = [];

      if (smartStudyCourse) {
        for (const [lecId, meta] of Object.entries(smartStudyCourse)) {
          topicCards.push(`
            <article class="kernal-item-card">
              <div>
                <div class="kernal-item-card-top mb-2">
                  <span class="kernal-item-num" lang="en">QUIZ · L${esc(lecId)}</span>
                </div>
                <h4 dir="auto">كويز المحاضرة ${esc(lecId)} الشامل</h4>
                <p>أسئلة اختيار من متعدد بالتصحيح الفوري وتفسير الإجابة على سلايدات المحاضرة (${esc(meta.totalSlides || '')} شريحة).</p>
              </div>
              <div class="kernal-item-card-foot">
                <button type="button" class="kernal-primary-btn" data-open-quiz-reader="${esc(lecId)}">
                  <span>ابدأ الكويز</span>
                  <i data-lucide="arrow-left" aria-hidden="true"></i>
                </button>
              </div>
            </article>
          `);
        }
      }

      let idx = 1;
      for (const [label, list] of groupsMap.entries()) {
        topicCards.push(`
          <article class="kernal-item-card">
            <div>
              <div class="kernal-item-card-top mb-2">
                <span class="kernal-item-num" lang="en">SET ${String(idx++).padStart(2, '0')} · ${list.length} Qs</span>
              </div>
              <h4 dir="auto">${esc(label)}</h4>
              <p>${list.length} أسئلة تدريبية مختارة بمستوى الامتحان مع شرح الإجابة الصحيحة.</p>
            </div>
            <div class="kernal-item-card-foot">
              <button type="button" class="kernal-secondary-btn" data-open-power-tool="midterm">
                <span>تدرّب في محاكي الامتحان</span>
                <i data-lucide="arrow-left" aria-hidden="true"></i>
              </button>
            </div>
          </article>
        `);
      }

      quizzesPanel.innerHTML = `
        <div class="kernal-hero-banner-card">
          <div>
            <span class="kernal-pill-badge"><i data-lucide="check-circle-2" class="w-3.5 h-3.5" aria-hidden="true"></i>محاكي الامتحان التدريبي</span>
            <h3>جهّز امتحان ميدتيرم مخصص لـ <bdi lang="en">${esc(display.name)}</bdi></h3>
            <p>اختار المحاضرات اللي ذاكرتها، حدّد وقت الامتحان وعدد الأسئلة، وخد تصحيح فوري وشرح لكل سؤال.</p>
          </div>
          <button type="button" class="kernal-primary-btn" data-open-power-tool="midterm">
            <span>جهّز الامتحان الآن</span>
            <i data-lucide="arrow-left" aria-hidden="true"></i>
          </button>
        </div>

        ${practiceBank ? `
          <div class="kernal-hero-banner-card">
            <div>
              <span class="kernal-pill-badge">بنك الأسئلة الشامل</span>
              <h3>${esc(practiceBank.title)}</h3>
              <p>${esc(practiceBank.sub)}</p>
            </div>
            <a ${linkAttrs(practiceBank.url)} class="kernal-primary-btn">
              <span>${esc(practiceBank.label || 'افتح بنك الأسئلة')}</span>
              <i data-lucide="arrow-left" aria-hidden="true"></i>
            </a>
          </div>
        ` : ''}

        ${topicCards.length ? `<div class="kernal-items-grid">${topicCards.join('')}</div>` : ''}
      `;

      quizzesPanel.querySelectorAll('[data-open-quiz-reader]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const lecId = parseInt(btn.getAttribute('data-open-quiz-reader'), 10);
          window.PortalStudyReader?.current?.open(course.id, lecId);
          window.setTimeout(() => {
            document.getElementById('study-tab-btn-quiz')?.click();
          }, 120);
        });
      });

      window.PortalUI?.icons(quizzesPanel);
    }

    materials.append(interactivePanel, quizzesPanel);

    // 6. Staff Strip, Progress Ring & Tab Counts Sync
    function updateBannerStaff() {
      const host = document.getElementById('kernal-banner-staff');
      if (!host) return;
      const staff = window.StudentProfile ? window.StudentProfile.getCourseStaff(course.id) : {
        group: 'B1',
        section: 1,
        doctor: course.doctor || 'أستاذ المادة',
        lectureHall: 'المدرج',
        ta: course.ta || 'معيد السكشن',
        sectionRoom: 'المعمل'
      };
      host.innerHTML = `
        <span><i data-lucide="graduation-cap" aria-hidden="true"></i><strong>${esc(staff.doctor)}</strong> (${esc(staff.lectureHall)})</span>
        <span><i data-lucide="user-check" aria-hidden="true"></i>${esc(staff.ta)} (${esc(staff.sectionRoom)})</span>
        <button type="button" class="kernal-course-staff-edit" data-open-profile-modal>مجموعة ${esc(staff.group)} • س${esc(staff.section)} (تغيير)</button>
      `;
      window.PortalUI?.icons(host);
    }

    function updateProgressRing() {
      const ringEl = document.getElementById('kernal-subject-ring');
      const fillEl = document.getElementById('kernal-subject-ring-fill');
      const pctEl = document.getElementById('kernal-subject-ring-pct');
      const detailEl = document.getElementById('kernal-subject-progress-detail');
      if (!ringEl || !fillEl || !pctEl) return;

      const summary = window.PortalStudyProgress?.getCourseSummary?.(course.id) || null;
      const pct = Math.max(0, Math.min(100, Number(summary?.percent) || 0));
      const r = 21;
      const circumference = 2 * Math.PI * r;
      fillEl.setAttribute('stroke-dasharray', circumference.toFixed(2));
      fillEl.setAttribute('stroke-dashoffset', (circumference * (1 - pct / 100)).toFixed(2));
      pctEl.textContent = `${pct}%`;
      ringEl.setAttribute('aria-valuenow', String(pct));
      if (detailEl && summary) {
        const done = (summary.lectures?.completed || 0) + (summary.sections?.completed || 0);
        const total = done + (summary.lectures?.remaining || 0) + (summary.sections?.remaining || 0);
        detailEl.textContent = total > 0 ? `${done} من ${total} ملف مكتمل` : 'جاهز لبدء المذاكرة';
      }
    }

    function updateTabCounts() {
      const countNodes = (sel) => document.querySelectorAll(`${sel} [data-content-key]`).length;
      const lecturesCount = countNodes('#lectures-list') || (course.lectures?.length || 0);
      const sectionsCount = countNodes('#sections-list');
      const videosCount = countNodes('#video-explanations-list') || (course.videoExplanations?.length || 0);
      const summariesCount = countNodes('#theory-resources-list') + countNodes('#practical-resources-list') + countNodes('#assignments-list');
      const interactiveCount = hasInteractiveItems ? (hub.items?.length || 1) : 0;
      const quizzesCount = (powerData?.midtermQuestions?.length || 0) + (hub?.practiceBank ? 1 : 0);

      const map = {
        files: lecturesCount + sectionsCount,
        interactive: interactiveCount,
        videos: videosCount,
        summaries: summariesCount,
        quizzes: quizzesCount
      };

      for (const [key, val] of Object.entries(map)) {
        const badge = subnav.querySelector(`[data-tab-count="${key}"]`);
        if (badge) {
          badge.textContent = String(val);
          badge.hidden = val === 0;
        }
      }
    }

    // 7. State Machine for the 5 Sticky Tabs + Inner Files Sub-Filter
    let activeTab = 'files';
    let filesFilter = 'lectures';

    function applyFilesSubfilter(nextFilter) {
      filesFilter = ['lectures', 'sections', 'all'].includes(nextFilter) ? nextFilter : 'lectures';
      filesSubbar.querySelectorAll('[data-files-filter]').forEach((btn) => {
        btn.setAttribute('aria-pressed', String(btn.dataset.filesFilter === filesFilter));
      });

      allNativePanels.forEach((p) => { p.hidden = true; });
      if (filesFilter === 'lectures') {
        if (lecturesPanel) lecturesPanel.hidden = false;
        trackLecture?.classList.remove('hidden');
        trackSection?.classList.add('hidden');
        if (sectionsFilter) sectionsFilter.dataset.familyHidden = 'true';
      } else if (filesFilter === 'sections') {
        if (sectionsPanel) sectionsPanel.hidden = false;
        trackLecture?.classList.add('hidden');
        trackSection?.classList.remove('hidden');
        if (sectionsFilter) sectionsFilter.dataset.familyHidden = 'false';
      } else {
        if (lecturesPanel) lecturesPanel.hidden = false;
        if (sectionsPanel) sectionsPanel.hidden = false;
        trackLecture?.classList.remove('hidden');
        trackSection?.classList.remove('hidden');
        if (sectionsFilter) sectionsFilter.dataset.familyHidden = 'false';
      }
    }

    function selectTab(nextTab, options = {}) {
      const valid = ['files', 'interactive', 'videos', 'summaries', 'quizzes'];
      activeTab = valid.includes(nextTab) ? nextTab : 'files';
      document.body.dataset.kernalTab = activeTab;

      subnav.querySelectorAll('[data-kernal-tab]').forEach((btn) => {
        const isCurrent = btn.dataset.kernalTab === activeTab;
        btn.setAttribute('aria-selected', String(isCurrent));
        if (isCurrent && options.scrollTab) {
          btn.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
        }
      });

      filesSubbar.hidden = activeTab !== 'files';
      interactivePanel.hidden = activeTab !== 'interactive';
      quizzesPanel.hidden = activeTab !== 'quizzes';

      if (activeTab === 'files') {
        applyFilesSubfilter(options.filesFilter || filesFilter);
      } else if (activeTab === 'interactive' || activeTab === 'quizzes') {
        allNativePanels.forEach((p) => { p.hidden = true; });
        trackLecture?.classList.add('hidden');
        trackSection?.classList.add('hidden');
        if (sectionsFilter) sectionsFilter.dataset.familyHidden = 'true';
      } else if (activeTab === 'videos') {
        allNativePanels.forEach((p) => { p.hidden = p !== videosPanel; });
        trackLecture?.classList.remove('hidden');
        trackSection?.classList.add('hidden');
        if (sectionsFilter) sectionsFilter.dataset.familyHidden = 'true';
      } else if (activeTab === 'summaries') {
        allNativePanels.forEach((p) => {
          p.hidden = ![theoryPanel, practicalPanel, assignmentsPanel].includes(p);
        });
        trackLecture?.classList.remove('hidden');
        trackSection?.classList.remove('hidden');
        if (sectionsFilter) sectionsFilter.dataset.familyHidden = 'false';
      }

      if (options.updateUrl !== false) {
        const url = new URL(window.location.href);
        url.searchParams.set('tab', activeTab);
        window.history.replaceState(null, '', url);
      }
    }

    // Wire events
    subnav.querySelectorAll('[data-kernal-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectTab(btn.dataset.kernalTab, { scrollTab: true });
      });
    });

    filesSubbar.querySelectorAll('[data-files-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        applyFilesSubfilter(btn.dataset.filesFilter);
      });
    });

    const switchers = [
      document.getElementById('kernal-desktop-course-select'),
      document.getElementById('kernal-mobile-course-select')
    ].filter(Boolean);

    switchers.forEach((sel) => {
      sel.addEventListener('change', () => {
        const nextId = sel.value;
        window.location.href = `subject.html?id=${encodeURIComponent(nextId)}&tab=${encodeURIComponent(activeTab)}`;
      });
    });

    // Keep backwards compatibility if PortalJourney.selectFamily is called externally
    window.addEventListener('portal:family-changed', (event) => {
      const kind = event?.detail?.kind;
      if (!kind) return;
      if (kind === 'lectures') selectTab('files', { filesFilter: 'lectures', updateUrl: false });
      else if (kind === 'sections') selectTab('files', { filesFilter: 'sections', updateUrl: false });
      else if (kind === 'videos') selectTab('videos', { updateUrl: false });
      else if (kind === 'assignments' || kind === 'resources') selectTab('summaries', { updateUrl: false });
    });

    window.addEventListener('studentProfileChanged', () => {
      updateBannerStaff();
      updateProgressRing();
      window.requestAnimationFrame(updateTabCounts);
    });

    window.addEventListener('portal:progress-changed', () => {
      updateProgressRing();
    });

    if (window.PortalStudyState && typeof window.PortalStudyState.subscribe === 'function') {
      window.PortalStudyState.subscribe(() => {
        updateProgressRing();
      });
    }

    // Initial render
    renderInteractiveTab();
    renderQuizzesTab();
    updateBannerStaff();
    updateProgressRing();
    updateTabCounts();

    // Determine initial tab from URL params (?tab=... or legacy ?kind=... / ?track=...)
    const requestedTab = params.get('tab');
    const requestedKind = params.get('kind');
    const requestedTrack = params.get('track');
    if (requestedTab) {
      selectTab(requestedTab, { updateUrl: false });
    } else if (requestedKind === 'videos') {
      selectTab('videos', { updateUrl: false });
    } else if (requestedKind === 'assignments' || requestedKind === 'resources') {
      selectTab('summaries', { updateUrl: false });
    } else if (requestedKind === 'sections' || requestedTrack === 'section') {
      selectTab('files', { filesFilter: 'sections', updateUrl: false });
    } else {
      selectTab('files', { filesFilter: 'lectures', updateUrl: false });
    }

    window.PortalUI?.icons(subnav);
    window.PortalUI?.icons(banner);
    window.PortalUI?.icons(filesSubbar);
  }

  document.addEventListener('DOMContentLoaded', initSubjectV2);
})();
