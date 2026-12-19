/* Kernal V2 Subject Workspace — 100% Pure Approved Sticky 5-Tab Architecture
 * Exact match to sticky-tab-1..5 prototypes:
 * - Tab 1 (ملفات الدكتور): ONLY Doctor Lecture Files (no sections, no clutter)
 * - Tab 2 (الشرح التفاعلي): Clean 2-col interactive lesson cards
 * - Tab 3 (الفيديوهات): Clean 3-col video cards with live #video-modal
 * - Tab 4 (الملخصات): Clean single-line summary & exam rows
 * - Tab 5 (الكويزات): Midterm simulator banner + 3-col quiz & question bank cards
 */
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
    const header = document.querySelector('body > header');
    if (!course || !main || !header) return;

    document.body.classList.add('kernal-subject-v2');

    // Highlight "المواد" in desktop topbar & mobile bottom dock
    document.querySelectorAll('[data-studio-nav]').forEach((link) => {
      if (link.dataset.studioNav === '#courses-section') link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });

    const display = window.PortalPresentation ? window.PortalPresentation.course(course) : { name: course.name, icon: 'book-open' };
    const powerData = window.COURSE_POWER_DATA?.[course.id] || null;
    const hub = powerData?.interactiveHub || null;
    const hasInteractiveHub = Boolean(hub && hub.status !== 'coming-soon' && (hub.items?.length || hub.mainUrl));

    const lectures = Array.isArray(course.lectures) ? course.lectures : [];
    const videos = Array.isArray(course.videoExplanations) ? course.videoExplanations : [];
    const summaries = [
      ...(Array.isArray(course.resources) ? course.resources : []),
      ...(Array.isArray(course.practicalResources) ? course.practicalResources : [])
    ];
    const interactiveItems = hasInteractiveHub ? (Array.isArray(hub.items) ? hub.items : []) : [];
    const midtermQuestions = Array.isArray(powerData?.midtermQuestions) ? powerData.midtermQuestions : [];
    const practiceBank = hub?.practiceBank || null;
    const smartStudyCourse = window.STUDY_CATALOG?.[course.id] || null;

    // Count quizzes sets cleanly
    const quizTopicGroups = new Map();
    for (const q of midtermQuestions) {
      const label = q.lectureLabel || 'أسئلة تدريبية';
      if (!quizTopicGroups.has(label)) quizTopicGroups.set(label, []);
      quizTopicGroups.get(label).push(q);
    }
    const quizzesCount =
      (practiceBank ? 1 : 0) +
      (smartStudyCourse ? Object.keys(smartStudyCourse).length : 0) +
      quizTopicGroups.size;

    const switcherMenuItemsHtml = courses.map((c) => {
      const name = window.PortalPresentation ? window.PortalPresentation.course(c).name : c.name;
      const isCurrent = c.id === course.id;
      return `
        <a class="kernal-switcher-item" href="subject.html?id=${encodeURIComponent(c.id)}&tab=files" data-switcher-course="${esc(c.id)}" ${isCurrent ? 'aria-current="page"' : ''}>
          <span class="kernal-switcher-item-main">
            <strong lang="en" dir="ltr">${esc(name)}</strong>
            <small>${esc(c.arabicName)}</small>
          </span>
          <span class="kernal-switcher-item-end">
            <span class="kernal-switcher-code" lang="en">${esc(c.code)}</span>
            ${isCurrent ? '<i data-lucide="check" aria-hidden="true"></i>' : ''}
          </span>
        </a>
      `;
    }).join('');

    // 1. Sticky 5-Tab Sub-Navbar — Pure Full-Width 5 Tabs ONLY (Zero Crowding or Duplication)
    const subnav = document.createElement('nav');
    subnav.id = 'kernal-course-subnav';
    subnav.className = 'kernal-subnav';
    subnav.setAttribute('aria-label', 'أقسام المادة الدراسية');
    subnav.innerHTML = `
      <div class="kernal-subnav-inner">
        <div class="kernal-subnav-tabs" role="tablist" aria-label="تبويبات المادة">
          <button type="button" role="tab" class="kernal-subnav-tab" data-kernal-tab="files" aria-selected="true">
            <i data-lucide="file-text" aria-hidden="true"></i>
            <span class="kernal-tab-label-full">ملفات الدكتور</span>
            <span class="kernal-tab-label-short">ملفات</span>
            <span class="kernal-subnav-count">${lectures.length}</span>
          </button>
          <button type="button" role="tab" class="kernal-subnav-tab" data-kernal-tab="interactive" aria-selected="false">
            <i data-lucide="book-open" aria-hidden="true"></i>
            <span class="kernal-tab-label-full">الشرح التفاعلي</span>
            <span class="kernal-tab-label-short">شرح</span>
            ${interactiveItems.length ? `<span class="kernal-subnav-count">${interactiveItems.length}</span>` : ''}
          </button>
          <button type="button" role="tab" class="kernal-subnav-tab" data-kernal-tab="videos" aria-selected="false">
            <i data-lucide="play" aria-hidden="true"></i>
            <span class="kernal-tab-label-full">الفيديوهات</span>
            <span class="kernal-tab-label-short">فيديو</span>
            ${videos.length ? `<span class="kernal-subnav-count">${videos.length}</span>` : ''}
          </button>
          <button type="button" role="tab" class="kernal-subnav-tab" data-kernal-tab="summaries" aria-selected="false">
            <i data-lucide="archive" aria-hidden="true"></i>
            <span class="kernal-tab-label-full">الملخصات</span>
            <span class="kernal-tab-label-short">ملخص</span>
            ${summaries.length ? `<span class="kernal-subnav-count">${summaries.length}</span>` : ''}
          </button>
          <button type="button" role="tab" class="kernal-subnav-tab" data-kernal-tab="quizzes" aria-selected="false">
            <i data-lucide="check-circle-2" aria-hidden="true"></i>
            <span class="kernal-tab-label-full">الكويزات</span>
            <span class="kernal-tab-label-short">كويز</span>
            ${quizzesCount ? `<span class="kernal-subnav-count">${quizzesCount}</span>` : ''}
          </button>
        </div>
      </div>
    `;
    header.after(subnav);

    // 2. Pure V2 Subject App Root (Clean Course Strip houses Back + Course Switcher + Title + Progress)
    const app = document.createElement('div');
    app.id = 'kernal-subject-app';
    app.innerHTML = `
      <section class="kernal-course-strip" aria-label="تعريف المادة">
        <div class="kernal-course-strip-top">
          <a href="index.html#courses-section" class="kernal-back-pill">
            <i data-lucide="arrow-right" aria-hidden="true"></i>
            <span>كل المواد</span>
          </a>
          <div class="kernal-subnav-switcher" id="kernal-course-switcher">
            <button type="button" class="kernal-switcher-trigger" id="kernal-switcher-trigger" aria-haspopup="menu" aria-expanded="false" aria-controls="kernal-switcher-menu" aria-label="تبديل المادة">
              <span class="kernal-switcher-code" lang="en">${esc(course.code)}</span>
              <span>تبديل المادة</span>
              <i data-lucide="chevron-down" class="kernal-switcher-chevron" aria-hidden="true"></i>
            </button>
            <div class="kernal-switcher-menu" id="kernal-switcher-menu" role="menu" hidden>
              ${switcherMenuItemsHtml}
            </div>
          </div>
        </div>

        <div class="kernal-course-strip-body">
          <div class="kernal-course-strip-main">
            <div class="kernal-course-strip-icon" aria-hidden="true">
              <i data-lucide="${esc(display.icon)}"></i>
            </div>
            <div class="kernal-course-strip-copy">
              <h1 lang="en" dir="ltr">${esc(display.name)}</h1>
              <p id="kernal-strip-subtitle">${esc(course.arabicName)}</p>
            </div>
          </div>
          <div class="kernal-course-strip-progress" aria-label="إنجازك في المادة">
            <div>
              <strong>إنجازك في المادة</strong>
              <small id="kernal-strip-progress-text">0 من ${lectures.length} محاضرات</small>
            </div>
            <div class="kernal-ring-wrap" id="kernal-subject-ring" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
              <svg class="kernal-ring-svg" viewBox="0 0 42 42" aria-hidden="true">
                <circle class="kernal-ring-track" cx="21" cy="21" r="17"></circle>
                <circle class="kernal-ring-fill" id="kernal-subject-ring-fill" cx="21" cy="21" r="17"></circle>
              </svg>
              <span class="kernal-ring-pct" id="kernal-subject-ring-pct">0%</span>
            </div>
          </div>
        </div>
      </section>

      <div id="kernal-pane-files" data-kernal-pane="files"></div>
      <div id="kernal-pane-interactive" data-kernal-pane="interactive" hidden></div>
      <div id="kernal-pane-videos" data-kernal-pane="videos" hidden></div>
      <div id="kernal-pane-summaries" data-kernal-pane="summaries" hidden></div>
      <div id="kernal-pane-quizzes" data-kernal-pane="quizzes" hidden></div>
    `;
    main.prepend(app);

    // Helpers for live completion tracking on lectures
    function lectureKey(lec) {
      return window.PortalCatalog
        ? window.PortalCatalog.key(course.id, 'lecture', lec.id)
        : JSON.stringify([String(course.id), 'lecture', String(lec.id)]);
    }

    function isLectureDone(lec) {
      const key = lectureKey(lec);
      if (window.PortalStudyProgress && typeof window.PortalStudyProgress.getItemProgress === 'function') {
        const prog = window.PortalStudyProgress.getItemProgress(key);
        if (prog.isComplete) return true;
      }
      const item = window.PortalStudyState?.getItem?.(key);
      return Boolean(item?.manualComplete);
    }

    function toggleLectureDone(lec) {
      const key = lectureKey(lec);
      const next = !isLectureDone(lec);
      if (window.PortalStudyProgress && typeof window.PortalStudyProgress.setManualComplete === 'function') {
        const res = window.PortalStudyProgress.setManualComplete(key, next);
        if (!res?.saved && window.PortalStudyState?.updateItem) {
          window.PortalStudyState.updateItem(key, { manualComplete: next, startedAt: new Date().toISOString() });
        }
      } else if (window.PortalStudyState?.updateItem) {
        window.PortalStudyState.updateItem(key, { manualComplete: next, startedAt: new Date().toISOString() });
      }
      renderFilesPane();
      updateStripProgress();
    }

    function updateStripStaff() {
      const subEl = document.getElementById('kernal-strip-subtitle');
      if (!subEl) return;
      const staff = window.StudentProfile ? window.StudentProfile.getCourseStaff(course.id) : null;
      const docPart = staff && staff.doctor && staff.doctor !== 'بيانات المحاضر غير متوفرة'
        ? ` · ${staff.doctor}${staff.lectureHall ? ` (${staff.lectureHall})` : ''}`
        : '';
      subEl.textContent = `${course.arabicName}${docPart}`;
    }

    function updateStripProgress() {
      const total = lectures.length;
      const done = lectures.filter(isLectureDone).length;
      const pct = total > 0 ? Math.round((done / total) * 100) : 0;

      const fillEl = document.getElementById('kernal-subject-ring-fill');
      const pctEl = document.getElementById('kernal-subject-ring-pct');
      const ringEl = document.getElementById('kernal-subject-ring');
      const textEl = document.getElementById('kernal-strip-progress-text');

      if (fillEl) {
        const circ = 2 * Math.PI * 17;
        fillEl.setAttribute('stroke-dasharray', circ.toFixed(2));
        fillEl.setAttribute('stroke-dashoffset', (circ * (1 - pct / 100)).toFixed(2));
      }
      if (pctEl) pctEl.textContent = `${pct}%`;
      if (ringEl) ringEl.setAttribute('aria-valuenow', String(pct));
      if (textEl) textEl.textContent = `${done} من ${total} محاضرات`;
    }

    // TAB 1: ملفات المحاضرات فقط (Doctor Lecture Files ONLY — zero clutter)
    function renderFilesPane() {
      const pane = document.getElementById('kernal-pane-files');
      if (!pane) return;
      const driveUrl = safeHref(course.driveFolderUrl || window.PORTAL_CONFIG?.driveMasterFolder || '');

      const rowsHtml = lectures.length
        ? lectures.map((lec, idx) => {
            const num = String(idx + 1).padStart(2, '0');
            const done = isLectureDone(lec);
            const previewUrl = safeHref(lec.drivePreviewUrl || lec.pdfUrl || lec.slidesUrl);
            const viewUrl = safeHref(lec.driveViewUrl || lec.pdfUrl || lec.slidesUrl);
            const downloadUrl = safeHref(lec.driveDownloadUrl || lec.pdfUrl);
            const filename = `${course.name}_Lecture_${lec.id}.${lec.fileType || 'pdf'}`;
            const typeLabel = (lec.fileType || 'PDF').toUpperCase();
            const metaExtra = [typeLabel, lec.pages ? `${lec.pages} صفحة` : ''].filter(Boolean).join(' · ');

            return `
              <article class="kernal-file-row" data-lec-index="${idx}">
                <div class="kernal-file-row-main">
                  <button
                    type="button"
                    class="kernal-file-check ${done ? 'is-done' : ''}"
                    data-toggle-lecture="${idx}"
                    aria-pressed="${done ? 'true' : 'false'}"
                    aria-label="${done ? 'إلغاء اكتمال' : 'تحديد كمكتمل'} ${esc(lec.title)}"
                    title="${done ? 'مكتمل — اضغط لإلغاء التحديد' : 'تحديد كمكتمل'}"
                  >
                    ${done ? '<i data-lucide="check" aria-hidden="true"></i>' : `<span>${num}</span>`}
                  </button>
                  <div class="kernal-file-copy">
                    <div class="kernal-file-meta">
                      <span lang="en">LEC ${num}</span>
                      <span class="kernal-file-meta-muted">${esc(metaExtra)}</span>
                    </div>
                    <h3 dir="auto">${esc(lec.title)}</h3>
                    ${lec.arabicTitle ? `<p>${esc(lec.arabicTitle)}</p>` : ''}
                  </div>
                </div>
                <div class="kernal-file-actions">
                  <button
                    type="button"
                    class="kernal-btn-soft btn-preview-pdf"
                    data-preview-file="${esc(previewUrl)}"
                    data-preview-title="${esc(lec.title)}"
                    data-preview-subtitle="${esc(lec.arabicTitle || '')}"
                    data-preview-filename="${esc(filename)}"
                    data-preview-download="${esc(downloadUrl)}"
                    data-preview-view="${esc(viewUrl)}"
                    ${previewUrl ? '' : 'disabled aria-disabled="true"'}
                  >
                    <i data-lucide="eye" aria-hidden="true"></i>
                    <span>معاينة الملف</span>
                  </button>
                  ${downloadUrl ? `
                    <a
                      href="${esc(downloadUrl)}"
                      download="${esc(filename)}"
                      target="_blank"
                      rel="noopener noreferrer"
                      class="kernal-btn-icon"
                      aria-label="تحميل ${esc(lec.title)}"
                      title="تحميل الملف"
                    >
                      <i data-lucide="download" aria-hidden="true"></i>
                    </a>
                  ` : ''}
                </div>
              </article>
            `;
          }).join('')
        : `<div class="studio-empty"><i data-lucide="file-text" aria-hidden="true"></i><h3>لا توجد ملفات محاضرات حالياً</h3><p>سيتم إضافة سلايدات وملفات المحاضرات فور توفرها.</p></div>`;

      pane.innerHTML = `
        <div class="kernal-pane-head">
          <div>
            <h2>ملفات المحاضرات</h2>
            <p>سلايدات ومحاضرات الدكتور المعتمدة للمادة في مكان واحد.</p>
          </div>
          ${driveUrl ? `
            <a ${linkAttrs(driveUrl)} class="kernal-drive-pill">
              <span>مجلد Drive</span>
              <i data-lucide="arrow-up-left" aria-hidden="true"></i>
            </a>
          ` : ''}
        </div>
        <div class="kernal-file-list">${rowsHtml}</div>
      `;

      pane.querySelectorAll('[data-toggle-lecture]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const i = parseInt(btn.getAttribute('data-toggle-lecture'), 10);
          if (lectures[i]) toggleLectureDone(lectures[i]);
        });
      });

      window.PortalUI?.icons(pane);
    }

    // TAB 2: الشرح التفاعلي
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

    function renderInteractivePane() {
      const pane = document.getElementById('kernal-pane-interactive');
      if (!pane) return;

      if (!hasInteractiveHub) {
        pane.innerHTML = `
          <div class="kernal-pane-head">
            <div>
              <h2>الشرح التفاعلي للمادة</h2>
              <p>دروس تفاعلية مريحة للعين بوضع القراءة والشرائح مع حفظ تلقائي لآخر نقطة.</p>
            </div>
          </div>
          <div class="studio-empty">
            <i data-lucide="book-open" aria-hidden="true"></i>
            <h3>الشرح التفاعلي قادم قريبًا</h3>
            <p>${esc(hub?.desc || 'يتم تجهيز دروس تفاعلية لهذه المادة حالياً.')}</p>
          </div>
        `;
        window.PortalUI?.icons(pane);
        return;
      }

      const cardsHtml = interactiveItems.map((item, idx) => {
        const num = String(idx + 1).padStart(2, '0');
        const url = resolveInteractiveUrl(item);
        return `
          <article class="kernal-lesson-card">
            <div>
              <div class="kernal-lesson-top mb-3">
                <span class="kernal-lesson-code" lang="en">LESSON ${num}</span>
                <span class="kernal-lesson-tag">قراءة + شرائح</span>
              </div>
              <h3 dir="auto">${esc(item.title)}</h3>
              <p dir="auto">${esc(item.sub || '')}</p>
            </div>
            <div>
              <div class="kernal-lesson-bar mb-3" aria-hidden="true"><span style="width:100%"></span></div>
              <div class="kernal-lesson-foot">
                <a ${linkAttrs(url)} class="kernal-btn-soft">
                  <i data-lucide="book-open" aria-hidden="true"></i>
                  <span>افتح الشرح</span>
                </a>
                <span class="kernal-lesson-status">متاح الآن</span>
              </div>
            </div>
          </article>
        `;
      }).join('');

      pane.innerHTML = `
        <div class="kernal-pane-head">
          <div>
            <h2>الشرح التفاعلي للمادة</h2>
            <p>دروس تفاعلية مريحة للعين بوضع القراءة والشرائح مع حفظ تلقائي لآخر نقطة.</p>
          </div>
          ${hub.mainUrl ? `
            <a ${linkAttrs(hub.mainUrl)} class="kernal-drive-pill">
              <span>بوابة المادة الكاملة</span>
              <i data-lucide="arrow-up-left" aria-hidden="true"></i>
            </a>
          ` : ''}
        </div>
        <div class="kernal-lessons-grid">${cardsHtml}</div>
      `;
      window.PortalUI?.icons(pane);
    }

    // TAB 3: الفيديوهات
    function renderVideosPane() {
      const pane = document.getElementById('kernal-pane-videos');
      if (!pane) return;

      const cardsHtml = videos.length
        ? videos.map((vid) => {
            const url = safeHref(vid.url);
            return `
              <article class="kernal-video-card">
                <div>
                  <button
                    type="button"
                    class="kernal-video-thumb btn-play-video mb-3"
                    data-play-url="${esc(url)}"
                    data-play-title="${esc(vid.title)}"
                    data-play-subtitle="${esc(vid.subtitle || '')}"
                    ${url ? '' : 'disabled'}
                    aria-label="تشغيل ${esc(vid.title)}"
                  >
                    <span class="kernal-video-play-circle"><i data-lucide="play" aria-hidden="true"></i></span>
                    <span class="kernal-video-badge">${esc(vid.language || 'عربي')}</span>
                  </button>
                  <span class="kernal-video-kicker">${esc(vid.typeArabic || 'قائمة تشغيل')}</span>
                  <h3 dir="auto">${esc(vid.title)}</h3>
                  <p dir="auto">${esc(vid.subtitle || vid.author || '')}</p>
                </div>
                <button
                  type="button"
                  class="kernal-video-cta btn-play-video"
                  data-play-url="${esc(url)}"
                  data-play-title="${esc(vid.title)}"
                  data-play-subtitle="${esc(vid.subtitle || '')}"
                  ${url ? '' : 'disabled'}
                >
                  <i data-lucide="external-link" aria-hidden="true"></i>
                  <span>شاهد الآن</span>
                </button>
              </article>
            `;
          }).join('')
        : `<div class="studio-empty"><i data-lucide="play" aria-hidden="true"></i><h3>لا توجد فيديوهات مضافة حالياً</h3><p>سيتم إضافة قوائم التشغيل والشروحات المرئية قريباً.</p></div>`;

      pane.innerHTML = `
        <div class="kernal-pane-head">
          <div>
            <h2>الفيديوهات وقوائم التشغيل</h2>
            <p>أفضل شروحات الفيديو الموصى بها للمادة مرتّبة وجاهزة.</p>
          </div>
        </div>
        ${videos.length ? `<div class="kernal-videos-grid">${cardsHtml}</div>` : cardsHtml}
      `;
      window.PortalUI?.icons(pane);
    }

    // TAB 4: الملخصات
    function renderSummariesPane() {
      const pane = document.getElementById('kernal-pane-summaries');
      if (!pane) return;

      const rowsHtml = summaries.length
        ? summaries.map((res) => {
            const url = safeHref(res.fileUrl || res.url);
            return `
              <article class="kernal-file-row">
                <div class="kernal-file-row-main">
                  <div class="kernal-file-icon-box" aria-hidden="true">
                    <i data-lucide="file-text"></i>
                  </div>
                  <div class="kernal-file-copy">
                    <div class="kernal-file-meta">
                      <span>${esc(res.type || 'ملخص')} · PDF</span>
                      ${res.year ? `<span class="kernal-file-meta-muted">${esc(res.year)}</span>` : ''}
                    </div>
                    <h3 dir="auto">${esc(res.title)}</h3>
                    ${res.notes ? `<p>${esc(res.notes)}</p>` : ''}
                  </div>
                </div>
                <div class="kernal-file-actions">
                  <a ${linkAttrs(url)} class="kernal-btn-soft">
                    <i data-lucide="eye" aria-hidden="true"></i>
                    <span>فتح الملخص</span>
                  </a>
                </div>
              </article>
            `;
          }).join('')
        : `<div class="studio-empty"><i data-lucide="archive" aria-hidden="true"></i><h3>لا توجد ملخصات مضافة حالياً</h3><p>سيتم رفع مذكرات المراجعة وامتحانات السنين السابقة فور توفرها.</p></div>`;

      pane.innerHTML = `
        <div class="kernal-pane-head">
          <div>
            <h2>الملخصات وامتحانات السنين السابقة</h2>
            <p>مذكرات المراجعة النهائية وورق القوانين والامتحانات المحلولة.</p>
          </div>
        </div>
        <div class="kernal-file-list">${rowsHtml}</div>
      `;
      window.PortalUI?.icons(pane);
    }

    // TAB 5: الكويزات
    function renderQuizzesPane() {
      const pane = document.getElementById('kernal-pane-quizzes');
      if (!pane) return;

      const cards = [];

      if (practiceBank) {
        cards.push(`
          <article class="kernal-quiz-card">
            <div>
              <div class="kernal-lesson-top mb-3">
                <span class="kernal-lesson-code" lang="en">QUESTION BANK</span>
                <span class="kernal-lesson-tag">بنك شامل</span>
              </div>
              <h3 dir="auto">${esc(practiceBank.title)}</h3>
              <p dir="auto">${esc(practiceBank.sub || '')}</p>
            </div>
            <a ${linkAttrs(practiceBank.url)} class="kernal-video-cta">
              <i data-lucide="check-circle-2" aria-hidden="true"></i>
              <span>${esc(practiceBank.label || 'افتح بنك الأسئلة')}</span>
            </a>
          </article>
        `);
      }

      if (smartStudyCourse) {
        for (const [lecId, meta] of Object.entries(smartStudyCourse)) {
          cards.push(`
            <article class="kernal-quiz-card">
              <div>
                <div class="kernal-lesson-top mb-3">
                  <span class="kernal-lesson-code" lang="en">QUIZ · LEC ${esc(lecId)}</span>
                  <span class="kernal-lesson-tag">تصحيح فوري</span>
                </div>
                <h3>كويز المحاضرة ${esc(lecId)} الشامل</h3>
                <p>اختبار اختيار من متعدد مع تفسير كل إجابة (${esc(meta.totalSlides || '')} شريحة).</p>
              </div>
              <button type="button" class="kernal-video-cta" data-open-db-quiz="${esc(lecId)}">
                <i data-lucide="check-circle-2" aria-hidden="true"></i>
                <span>ابدأ الكويز</span>
              </button>
            </article>
          `);
        }
      }

      let idx = 1;
      for (const [label, list] of quizTopicGroups.entries()) {
        cards.push(`
          <article class="kernal-quiz-card">
            <div>
              <div class="kernal-lesson-top mb-3">
                <span class="kernal-lesson-code" lang="en">QUIZ 0${idx++}</span>
                <span class="kernal-lesson-tag">${list.length} أسئلة</span>
              </div>
              <h3 dir="auto">${esc(label)}</h3>
              <p>أسئلة تدريبية مختارة بمستوى الامتحان مع تصحيح فوري وشرح الإجابة.</p>
            </div>
            <button type="button" class="kernal-video-cta" data-open-power-tool="midterm">
              <i data-lucide="check-circle-2" aria-hidden="true"></i>
              <span>ابدأ الكويز</span>
            </button>
          </article>
        `);
      }

      pane.innerHTML = `
        <div class="kernal-midterm-banner">
          <div>
            <h2>محاكي امتحان الميدتيرم (مخصص حسب محاضراتك)</h2>
            <p>اختار المحاضرات اللي ذاكرتها وحدّد وقت الامتحان، وامتحن نفسك بتصحيح فوري وتقرير نقاط ضعفك.</p>
          </div>
          <button type="button" class="kernal-btn-solid" data-open-power-tool="midterm">
            <i data-lucide="sparkles" aria-hidden="true"></i>
            <span>جهّز امتحان الميدتيرم</span>
          </button>
        </div>
        ${cards.length ? `<div class="kernal-quizzes-grid">${cards.join('')}</div>` : ''}
      `;

      pane.querySelectorAll('[data-open-db-quiz]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const lecId = parseInt(btn.getAttribute('data-open-db-quiz'), 10);
          window.PortalStudyReader?.current?.open(course.id, lecId);
          window.setTimeout(() => {
            document.getElementById('study-tab-btn-quiz')?.click();
          }, 120);
        });
      });

      window.PortalUI?.icons(pane);
    }

    // Tab Switcher
    let activeTab = 'files';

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

      app.querySelectorAll('[data-kernal-pane]').forEach((el) => {
        el.hidden = el.dataset.kernalPane !== activeTab;
      });

      if (options.updateUrl !== false) {
        const url = new URL(window.location.href);
        url.searchParams.set('tab', activeTab);
        window.history.replaceState(null, '', url);
      }
    }

    subnav.querySelectorAll('[data-kernal-tab]').forEach((btn) => {
      btn.addEventListener('click', () => selectTab(btn.dataset.kernalTab, { scrollTab: true }));
    });

    // Wire bespoke course switcher dropdown
    const switcherTrigger = document.getElementById('kernal-switcher-trigger');
    const switcherMenu = document.getElementById('kernal-switcher-menu');
    if (switcherTrigger && switcherMenu) {
      const closeSwitcher = () => {
        switcherMenu.hidden = true;
        switcherTrigger.setAttribute('aria-expanded', 'false');
      };
      const openSwitcher = () => {
        switcherMenu.querySelectorAll('[data-switcher-course]').forEach((link) => {
          const cid = link.getAttribute('data-switcher-course');
          link.href = `subject.html?id=${encodeURIComponent(cid)}&tab=${encodeURIComponent(activeTab)}`;
        });
        switcherMenu.hidden = false;
        switcherTrigger.setAttribute('aria-expanded', 'true');
      };
      switcherTrigger.addEventListener('click', (e) => {
        e.stopPropagation();
        if (switcherMenu.hidden) openSwitcher();
        else closeSwitcher();
      });
      document.addEventListener('click', (e) => {
        if (!switcherMenu.hidden && !switcherMenu.contains(e.target) && !switcherTrigger.contains(e.target)) {
          closeSwitcher();
        }
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !switcherMenu.hidden) {
          closeSwitcher();
          switcherTrigger.focus();
        }
      });
    }

    window.addEventListener('studentProfileChanged', () => {
      updateStripStaff();
    });

    window.addEventListener('portal:progress-changed', () => {
      updateStripProgress();
      renderFilesPane();
    });

    // Initial Render
    updateStripStaff();
    updateStripProgress();
    renderFilesPane();
    renderInteractivePane();
    renderVideosPane();
    renderSummariesPane();
    renderQuizzesPane();

    const requestedTab = params.get('tab');
    const requestedKind = params.get('kind');
    if (requestedTab) selectTab(requestedTab, { updateUrl: false });
    else if (requestedKind === 'videos') selectTab('videos', { updateUrl: false });
    else if (requestedKind === 'resources') selectTab('summaries', { updateUrl: false });
    else selectTab('files', { updateUrl: false });

    window.PortalUI?.icons(subnav);
    window.PortalUI?.icons(app);
  }

  document.addEventListener('DOMContentLoaded', initSubjectV2);
})();
