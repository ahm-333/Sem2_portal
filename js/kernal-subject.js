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
    // Only courses whose interactive content, videos, summaries, and quizzes are finalized expose all 5 tabs.
    // Courses with finalized slide-by-slide interactive lessons expose Doctor Lectures + Interactive Explanation.
    // All other courses intentionally show Doctor Lectures ONLY until their content is added.
    const FULL_FEATURE_COURSES = new Set(['computer-graphics']);
    const INTERACTIVE_ENABLED_COURSES = new Set(['computer-graphics', 'data-structure']);
    const VIDEO_ENABLED_COURSES = new Set(['computer-graphics', 'data-structure']);
    const QUIZ_ENABLED_COURSES = new Set(['computer-graphics', 'data-structure']);
    const isFullFeatureCourse = FULL_FEATURE_COURSES.has(course.id);
    const hasInteractiveTab = INTERACTIVE_ENABLED_COURSES.has(course.id);
    const hasVideosTab = isFullFeatureCourse || VIDEO_ENABLED_COURSES.has(course.id);
    const hasQuizzesTab = isFullFeatureCourse || QUIZ_ENABLED_COURSES.has(course.id);
    const isLecturesOnlyCourse = !hasInteractiveTab && !hasVideosTab && !hasQuizzesTab;
    if (isLecturesOnlyCourse) document.body.classList.add('is-lectures-only');

    const powerData = (hasInteractiveTab || hasQuizzesTab) ? (window.COURSE_POWER_DATA?.[course.id] || null) : null;
    const hub = powerData?.interactiveHub || null;
    const hasInteractiveHub = Boolean(hub && hub.status !== 'coming-soon' && (hub.items?.length || hub.mainUrl));

    const lectures = Array.isArray(course.lectures) ? course.lectures : [];
    const videos = hasVideosTab ? (Array.isArray(course.videoExplanations) ? course.videoExplanations : []) : [];
    const summaries = isFullFeatureCourse
      ? [
          ...(Array.isArray(course.resources) ? course.resources : []),
          ...(Array.isArray(course.practicalResources) ? course.practicalResources : [])
        ]
      : [];
    const interactiveItems = hasInteractiveHub ? (Array.isArray(hub.items) ? hub.items : []) : [];
    const problemGuideItems = interactiveItems.filter((it) => Boolean(it.isCompanion));
    const slideOnlyItems = problemGuideItems.length
      ? interactiveItems.filter((it) => !it.isCompanion)
      : interactiveItems;
    const storyItems = hasInteractiveHub && Array.isArray(hub.storyItems) ? hub.storyItems : [];
    const codeItems = hasInteractiveHub && Array.isArray(hub.codeItems) ? hub.codeItems : [];
    const hasProblemsTab = problemGuideItems.length > 0;
    const hasCodesTab = codeItems.length > 0;
    const hasInteractiveChoices = Boolean(storyItems.length || hasProblemsTab || hasCodesTab);
    const validInteractiveModes = ['slides'];
    if (storyItems.length) validInteractiveModes.push('story');
    if (hasProblemsTab) validInteractiveModes.push('problems');
    if (hasCodesTab) validInteractiveModes.push('codes');
    const initialInteractiveModeParam = params.get('mode');
    let interactiveSubView = hasInteractiveChoices
      ? (validInteractiveModes.includes(initialInteractiveModeParam) ? initialInteractiveModeParam : 'choose')
      : 'slides';
    let interactiveProblemsTopic = params.get('topic') || 'all';
    const midtermQuestions = Array.isArray(powerData?.midtermQuestions) ? powerData.midtermQuestions : [];
    const practiceBank = hub?.practiceBank || null;
    const smartStudyCourse = isLecturesOnlyCourse ? null : (window.STUDY_CATALOG?.[course.id] || null);

    const chapterQuizzes = Array.isArray(powerData?.chapterQuizzes) ? powerData.chapterQuizzes : [];
    const pastExams = Array.isArray(powerData?.pastExams) ? powerData.pastExams : [];

    // Count quizzes & exams sets cleanly
    const quizTopicGroups = new Map();
    for (const q of midtermQuestions) {
      const label = q.lectureLabel || 'أسئلة تدريبية';
      if (!quizTopicGroups.has(label)) quizTopicGroups.set(label, []);
      quizTopicGroups.get(label).push(q);
    }
    const quizzesCount = (chapterQuizzes.length || pastExams.length)
      ? (chapterQuizzes.length + pastExams.length)
      : (practiceBank ? 1 : 0) +
        (smartStudyCourse ? Object.keys(smartStudyCourse).length : 0) +
        quizTopicGroups.size;

    const courseTagHtml = `<span class="kernal-pane-course-tag" lang="en" dir="ltr">${esc(course.code)} · ${esc(display.name)}</span>`;

    // 1. Single Unified Sticky Subject Topbar (Kernal Logo Right · 5 Tabs Center · Stylish Back Arrow Far Left)
    const subnav = document.createElement('nav');
    subnav.id = 'kernal-course-subnav';
    subnav.className = 'kernal-subnav';
    subnav.setAttribute('aria-label', 'شريط تنقل المادة الدراسية');
    subnav.innerHTML = `
      <div class="kernal-subnav-inner">
        <a href="index.html#courses-section" class="a1-brand kernal-subnav-brand" aria-label="Kernal — العودة للمواد">
          <span class="a1-brand-mark" aria-hidden="true"><svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M9.5 7.5V24.5" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/><path d="M22.5 8L12.8 16L22.5 24" stroke="var(--accent)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><rect x="19.5" y="13.8" width="4.4" height="4.4" rx="1" transform="rotate(45 21.7 16)" fill="var(--accent)"/></svg></span>
          <span><strong lang="en">Kernal</strong></span>
        </a>

        <div class="kernal-subnav-tabs" role="tablist" aria-label="تبويبات المادة">
          <button type="button" role="tab" class="kernal-subnav-tab" data-kernal-tab="files" aria-selected="true">
            <i data-lucide="file-text" aria-hidden="true"></i>
            <span class="kernal-tab-label-full">ملفات الدكتور</span>
            <span class="kernal-tab-label-short">ملفات</span>
            <span class="kernal-subnav-count">${lectures.length}</span>
          </button>
          ${hasInteractiveTab ? `
            <button type="button" role="tab" class="kernal-subnav-tab" data-kernal-tab="interactive" aria-selected="false">
              <i data-lucide="book-open" aria-hidden="true"></i>
              <span class="kernal-tab-label-full">الشرح التفاعلي</span>
              <span class="kernal-tab-label-short">شرح</span>
              ${interactiveItems.length ? `<span class="kernal-subnav-count">${interactiveItems.length}</span>` : ''}
            </button>
          ` : ''}
          ${hasVideosTab ? `
            <button type="button" role="tab" class="kernal-subnav-tab" data-kernal-tab="videos" aria-selected="false">
              <i data-lucide="play" aria-hidden="true"></i>
              <span class="kernal-tab-label-full">الفيديوهات</span>
              <span class="kernal-tab-label-short">فيديو</span>
              ${videos.length ? `<span class="kernal-subnav-count">${videos.length}</span>` : ''}
            </button>
          ` : ''}
          ${isFullFeatureCourse ? `
            <button type="button" role="tab" class="kernal-subnav-tab" data-kernal-tab="summaries" aria-selected="false">
              <i data-lucide="archive" aria-hidden="true"></i>
              <span class="kernal-tab-label-full">الملخصات</span>
              <span class="kernal-tab-label-short">ملخص</span>
              ${summaries.length ? `<span class="kernal-subnav-count">${summaries.length}</span>` : ''}
            </button>
          ` : ''}
          ${hasQuizzesTab ? `
            <button type="button" role="tab" class="kernal-subnav-tab" data-kernal-tab="quizzes" aria-selected="false">
              <i data-lucide="check-circle-2" aria-hidden="true"></i>
              <span class="kernal-tab-label-full">كويزات وامتحانات</span>
              <span class="kernal-tab-label-short">كويزات</span>
              ${quizzesCount ? `<span class="kernal-subnav-count">${quizzesCount}</span>` : ''}
            </button>
          ` : ''}
        </div>

        <div class="kernal-subnav-actions">
          <button type="button" class="kernal-subnav-icon-btn" id="kernal-subnav-timer-btn" data-open-power-tool="timer" aria-label="مؤقت المذاكرة" title="مؤقت المذاكرة والتركيز">
            <i data-lucide="alarm-clock" aria-hidden="true"></i>
          </button>
          <button type="button" class="kernal-subnav-icon-btn" id="kernal-subnav-print-btn" aria-label="طباعة الصفحة بالألوان" title="طباعة الصفحة بالألوان أو حفظها PDF">
            <i data-lucide="printer" aria-hidden="true"></i>
          </button>
          <button type="button" class="kernal-subnav-icon-btn" id="kernal-subnav-theme-btn" aria-label="تبديل وضع العرض" title="تبديل وضع العرض (نهاري / ليلي / قراءة)">
            <i data-lucide="sun" aria-hidden="true"></i>
          </button>
          <a href="index.html#courses-section" id="kernal-subject-back-btn" class="kernal-subnav-back" aria-label="رجوع للرئيسية" title="رجوع للرئيسية">
            <i data-lucide="arrow-left" aria-hidden="true"></i>
          </a>
        </div>
      </div>
    `;
    header.after(subnav);

    const subnavPrintBtn = document.getElementById('kernal-subnav-print-btn');
    if (subnavPrintBtn) {
      subnavPrintBtn.addEventListener('click', () => {
        // If student is inside Expected Questions Dashboard, delegate to its complete 3-section booklet printer
        const expPrintBtn = document.getElementById('cg-exp-print-btn');
        if (expPrintBtn && activeTab === 'quizzes' && quizSubView === 'expected') {
          expPrintBtn.click();
          return;
        }
        // Build a clean organized print booklet header + complete active tab content
        const tabLabels = {
          files: 'دليل المذاكرة وملفات المحاضرات',
          interactive: 'الشرح التفاعلي وأدلة المسائل',
          videos: 'فيديوهات الشرح',
          summaries: 'ملخصات الفصول',
          quizzes: 'الكويزات والامتحانات'
        };
        const booklet = document.createElement('div');
        booklet.id = 'kernal-subject-print-booklet';
        booklet.className = 'kernal-print-booklet';

        let extraStudyGuideHtml = '';
        if (activeTab === 'files' && STUDY_PATHS.length) {
          extraStudyGuideHtml = `
            <div class="kernal-print-part">
              <h2 class="kernal-print-part-title">طرق المذاكرة الثلاثة المقترحة في المادة</h2>
              ${STUDY_PATHS.map((p) => `
                <section class="kernal-study-guide ${p.tone}">
                  <div class="kernal-sg-head">
                    <div class="kernal-sg-head-copy">
                      <span class="kernal-sg-kicker">${esc(p.badge)}</span>
                      <h2>${esc(p.title)}</h2>
                    </div>
                  </div>
                  <p class="kernal-sg-intro">${esc(p.intro)}</p>
                  <ol class="kernal-sg-steps">
                    ${p.steps.map((st, idx) => `
                      <li class="kernal-sg-step">
                        <span class="kernal-sg-step-num" lang="en">${String(idx + 1).padStart(2, '0')}</span>
                        <div class="kernal-sg-step-body"><strong>${esc(st.title)}</strong><p>${esc(st.desc)}</p></div>
                      </li>
                    `).join('')}
                  </ol>
                </section>
              `).join('')}
              <div class="kernal-sg-important">
                <div class="kernal-sg-important-copy">
                  <span class="kernal-sg-important-badge">تركيز مهم جداً</span>
                  <p><strong>ركّز جداً على الأمثلة المحلولة في المحاضرات</strong> لأنها مهمة جداً جداً وبتيجي في الميدتيرم والفاينل بنفس الأفكار — راجعها كلها كويس قبل الامتحان!</p>
                </div>
              </div>
            </div>
          `;
        }

        const activePaneEl = document.getElementById(`kernal-pane-${activeTab}`);
        const paneClone = activePaneEl ? activePaneEl.cloneNode(true) : null;
        if (paneClone && extraStudyGuideHtml) {
          paneClone.querySelector('.kernal-study-guide')?.remove();
        }

        const coverMeta = ['KERNAL', display.code, display.name].filter(Boolean).join(' · ');
        booklet.innerHTML = `
          <header class="kernal-print-cover">
            <div class="kernal-print-cover-meta" lang="en">${esc(coverMeta)}</div>
            <h1>${esc(course.arabicName)} — ${esc(tabLabels[activeTab] || 'المحتوى الدراسي')}</h1>
            <p>نسخة منظمة للطباعة الملونة من منصة كيرنال.</p>
          </header>
          ${extraStudyGuideHtml}
          <div class="kernal-print-part">${paneClone ? paneClone.innerHTML : ''}</div>
        `;

        document.getElementById('kernal-subject-print-booklet')?.remove();
        document.body.appendChild(booklet);
        document.body.classList.add('kernal-printing-booklet');
        const cleanup = () => {
          document.body.classList.remove('kernal-printing-booklet');
          booklet.remove();
        };
        window.addEventListener('afterprint', cleanup, { once: true });
        window.setTimeout(() => window.print(), 80);
      });
    }

    const themeBtn = document.getElementById('kernal-subnav-theme-btn');
    function syncSubnavThemeIcon() {
      if (!themeBtn) return;
      const cur = document.documentElement.getAttribute('data-theme') || window.PortalTheme?.getTheme?.() || 'dark';
      const iconName = cur === 'dark' ? 'moon' : cur === 'reading' ? 'book-open' : 'sun';
      const label = cur === 'dark' ? 'الوضع الليلي — اضغط للتبديل' : cur === 'reading' ? 'وضع القراءة — اضغط للتبديل' : 'الوضع النهاري — اضغط للتبديل';
      themeBtn.innerHTML = `<i data-lucide="${iconName}" aria-hidden="true"></i>`;
      themeBtn.setAttribute('aria-label', label);
      themeBtn.setAttribute('title', label);
      window.PortalUI?.icons(themeBtn);
    }
    if (themeBtn) {
      syncSubnavThemeIcon();
      themeBtn.addEventListener('click', () => {
        window.PortalTheme?.cycleTheme?.();
        syncSubnavThemeIcon();
      });
      const themeObserver = new MutationObserver(syncSubnavThemeIcon);
      themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    }

    const backBtn = document.getElementById('kernal-subject-back-btn');
    if (backBtn) {
      backBtn.addEventListener('click', (e) => {
        try {
          if (document.referrer) {
            const ref = new URL(document.referrer);
            if (ref.origin === window.location.origin && ref.href !== window.location.href && window.history.length > 1) {
              e.preventDefault();
              window.history.back();
            }
          }
        } catch {
          // Fallback to default href="index.html#courses-section"
        }
      });
    }

    // 2. Pure V2 Subject App Root (Directly Into Active Tab Content — Zero Wasted Header Card)
    const app = document.createElement('div');
    app.id = 'kernal-subject-app';
    app.innerHTML = `
      <h1 class="sr-only">${esc(display.name)} — ${esc(course.arabicName)}</h1>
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
    }

    // STUDY PATHS ROADMAP (Computer Graphics — 3 guided study tracks right on open)
    const STUDY_PATHS = isFullFeatureCourse ? [
      {
        id: 'interactive',
        icon: 'book-open',
        tone: 'is-copper',
        title: 'طريق الشرح التفاعلي',
        shortTitle: 'الشرح التفاعلي',
        badge: 'الأفضل للفهم الكامل',
        intro: 'نصيحة مني لو عاوز تفهم المادة صح من الأول وتثبّتها في دماغك، امشي بالترتيب ده فصل بفصل:',
        steps: [
          {
            title: 'افتح «شرح سلايد بسلايد» واقرأ الشرح كله بهدوء',
            desc: 'افهم كل سلايد كويس مع الشرح العامي قبل ما تنقل على اللي بعدها.',
            cta: 'افتح سلايد بسلايد',
            action: { tab: 'interactive', mode: 'slides' }
          },
          {
            title: 'هات كشكولك واكتب «ملخص الكشكول» بإيدك',
            desc: 'تحت كل سلايد هتلاقي جزء ملخص الكشكول جاهز — اكتبه في كشكولك وأنت بتذاكر عشان المعلومة تثبت.'
          },
          {
            title: 'لو الفصل فيه مسائل، هاتها من «جزء المسائل»',
            desc: 'أول ما توصل لجزء فيه مسائل (الخط، الدائرة، التحويلات 2D و 3D)، ادخل على جزء المسائل وشوف الحل بالجدول والمصفوفات خطوة بخطوة.',
            cta: 'افتح جزء المسائل',
            action: { tab: 'interactive', mode: 'problems' }
          },
          {
            title: 'بعد ما تخلص الفصل ← اقرأ «الملخص» سريعاً',
            desc: 'عدّي على ملخص الفصل في الكشكول المسطر قراءة سريعة تلمّ بيها كل المصطلحات والأفخاخ.',
            cta: 'افتح الملخصات',
            action: { tab: 'summaries' }
          },
          {
            title: 'ادخل على «الكويزات» على طول وحلّ على الفصل',
            desc: 'طبّق فوراً على الفصل اللي ذاكرته، وكرّر نفس الخطوات دي مع كل فصل لحد ما تخلص الفصول كلها.',
            cta: 'افتح الكويزات',
            action: { tab: 'quizzes', view: 'quizzes' }
          },
          {
            title: 'لما تخلص الفصول كلها ← حل «الامتحانات الشاملة»',
            desc: 'ادخل حل امتحانات الميدتيرم والفاينل السابقة كاملة مع مراجعة شرح كل إجابة.',
            cta: 'افتح الامتحانات',
            action: { tab: 'quizzes', view: 'exams' }
          }
        ]
      },
      {
        id: 'videos',
        icon: 'play-circle',
        tone: 'is-blue',
        title: 'طريق الفيديوهات',
        shortTitle: 'الفيديوهات',
        badge: 'لو بتحب تسمع فيديو',
        intro: 'نصيحة مني لو بتستوعب أسرع بالصوت والفيديو، امشي على نفس النظام ده فصل بفصل:',
        steps: [
          {
            title: 'افتح «فيديوهات الشرح» واسمع الفصل بالكامل',
            desc: 'بدل القراءة سلايد بسلايد، اسمع فيديوهات الفصل بهدوء وافهم الفكرة الأساسية.',
            cta: 'افتح الفيديوهات',
            action: { tab: 'videos' }
          },
          {
            title: 'هات كشكولك واكتب أهم النقط مع الفيديو',
            desc: 'اكتب القوانين والنقط الأساسية بإيدك في كشكولك (وتقدر تنقل جزء الكشكول الجاهز من الشرح عشان يوفّر وقتك).'
          },
          {
            title: 'لو الفصل فيه مسائل، هاتها من «جزء المسائل»',
            desc: 'أي فصل فيه مسائل عملية، افتح جزء المسائل وأدلة الحل واتدرّب على الحل النموذجي بالخطوات.',
            cta: 'افتح جزء المسائل',
            action: { tab: 'interactive', mode: 'problems' }
          },
          {
            title: 'بعد ما تخلص الفصل ← اقرأ «الملخص» سريعاً',
            desc: 'عدّي على ملخص الفصل قراءة سريعة عشان ترتّب كل المصطلحات الإنجليزي في دماغك.',
            cta: 'افتح الملخصات',
            action: { tab: 'summaries' }
          },
          {
            title: 'ادخل على «الكويزات» على طول وحلّ على الفصل',
            desc: 'حل كويز الفصل اللي خلّصته فوراً، وكرّر نفس الخطوات لحد ما تخلص كل الفصول.',
            cta: 'افتح الكويزات',
            action: { tab: 'quizzes', view: 'quizzes' }
          },
          {
            title: 'لما تخلص الفصول كلها ← حل «الامتحانات الشاملة»',
            desc: 'اختم بحل امتحانات السنين السابقة كاملة عشان تتعوّد على شكل الامتحان الحقيقي.',
            cta: 'افتح الامتحانات',
            action: { tab: 'quizzes', view: 'exams' }
          }
        ]
      },
      {
        id: 'fast',
        icon: 'zap',
        tone: 'is-sage',
        title: 'الطريق السريع',
        shortTitle: 'مراجعة سريعة',
        badge: 'لو مذاكر وعاوز تلمّ بسرعة',
        intro: 'لو أنت مذاكر المادة قبل كده أو وقتك ضيّق وعاوز تلمّ وتحل بسرعة، اعمل الخطوات دي:',
        steps: [
          {
            title: 'افتح «الملخصات» واقرأها سريعاً فصل بفصل',
            desc: 'اقرأ الكشكول المسطر بسرعة وركّز على المصطلحات المظلّلة والنقط اللي جاءت في الامتحانات.',
            cta: 'افتح الملخصات',
            action: { tab: 'summaries' }
          },
          {
            title: 'بصّ سريعاً على «جزء المسائل» للفصول العملية',
            desc: 'راجع خطوات الحل بالجدول والمصفوفات عشان تضمن درجات المسائل المقالية بالكامل.',
            cta: 'افتح جزء المسائل',
            action: { tab: 'interactive', mode: 'problems' }
          },
          {
            title: 'روح على «الكويزات» على طول وحلّ على الفصل',
            desc: 'حل كويز كل فصل فوراً وركّز على أخطائك، وكرّر نفس الكلام لحد ما تخلص كل الفصول.',
            cta: 'افتح الكويزات',
            action: { tab: 'quizzes', view: 'quizzes' }
          },
          {
            title: 'بعدها ادخل على «الامتحانات الشاملة» والأسئلة المتوقعة',
            desc: 'حل امتحانات الميدتيرم والفاينل كاملة وراجع لوحة الأسئلة المتوقعة قبل اللجنة.',
            cta: 'افتح الامتحانات',
            action: { tab: 'quizzes', view: 'exams' }
          }
        ]
      }
    ] : [];

    let selectedStudyPathId = 'interactive';
    let studyGuideCollapsed = false;
    try {
      studyGuideCollapsed = window.sessionStorage?.getItem(`kernal_study_guide_collapsed_${course.id}`) === '1';
    } catch {
      studyGuideCollapsed = false;
    }

    function navigateFromStudyPath(action) {
      if (!action || !action.tab) return;
      if (action.tab === 'interactive' && action.mode) {
        setInteractiveSubView(action.mode, false);
      } else if (action.tab === 'quizzes' && action.view) {
        setQuizSubView(action.view, false);
      }
      selectTab(action.tab, { scrollTab: true });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function renderStudyPathsHtml() {
      if (!STUDY_PATHS.length) return '';
      const activePath = STUDY_PATHS.find((p) => p.id === selectedStudyPathId) || STUDY_PATHS[0];

      if (studyGuideCollapsed) {
        return `
          <section class="kernal-study-guide is-collapsed" aria-label="دليل طرق المذاكرة">
            <div class="kernal-sg-bar">
              <div class="kernal-sg-bar-copy">
                <i data-lucide="compass" aria-hidden="true"></i>
                <span>مش عارف تبدأ منين؟ اختار طريق مذاكرتك (الشرح التفاعلي · الفيديوهات · المراجعة السريعة)</span>
              </div>
              <button type="button" class="kernal-sg-toggle-btn" data-sg-toggle="expand">
                <span>إظهار طرق المذاكرة</span>
                <i data-lucide="chevron-down" aria-hidden="true"></i>
              </button>
            </div>
          </section>
        `;
      }

      const tabsHtml = STUDY_PATHS.map((p) => {
        const isActive = p.id === activePath.id;
        return `
          <button
            type="button"
            role="tab"
            class="kernal-sg-path-btn ${p.tone} ${isActive ? 'is-active' : ''}"
            data-sg-path="${p.id}"
            aria-selected="${isActive}"
          >
            <span class="kernal-sg-path-icon" aria-hidden="true"><i data-lucide="${p.icon}"></i></span>
            <span class="kernal-sg-path-text">
              <strong class="kernal-sg-title-full">${esc(p.title)}</strong>
              <strong class="kernal-sg-title-short">${esc(p.shortTitle)}</strong>
              <small>${esc(p.badge)}</small>
            </span>
          </button>
        `;
      }).join('');

      const stepsHtml = activePath.steps.map((st, idx) => `
        <li class="kernal-sg-step">
          <span class="kernal-sg-step-num" lang="en">${String(idx + 1).padStart(2, '0')}</span>
          <div class="kernal-sg-step-body">
            <strong>${esc(st.title)}</strong>
            <p>${esc(st.desc)}</p>
          </div>
          ${st.cta && st.action ? `
            <button
              type="button"
              class="kernal-sg-step-cta"
              data-sg-go-tab="${esc(st.action.tab)}"
              data-sg-go-mode="${esc(st.action.mode || '')}"
              data-sg-go-view="${esc(st.action.view || '')}"
            >
              <span>${esc(st.cta)}</span>
              <i data-lucide="arrow-left" aria-hidden="true"></i>
            </button>
          ` : ''}
        </li>
      `).join('');

      return `
        <section class="kernal-study-guide ${activePath.tone}" aria-label="اختار طريق مذاكرتك">
          <div class="kernal-sg-head">
            <div class="kernal-sg-head-copy">
              <span class="kernal-sg-kicker">
                <i data-lucide="compass" aria-hidden="true"></i>
                <span>نصيحة مني قبل ما تبدأ</span>
              </span>
              <h2>اختار طريق مذاكرتك في المادة</h2>
            </div>
            <button type="button" class="kernal-sg-toggle-btn" data-sg-toggle="collapse" aria-label="إخفاء طرق المذاكرة">
              <span>إخفاء الدليل</span>
              <i data-lucide="chevron-up" aria-hidden="true"></i>
            </button>
          </div>

          <div class="kernal-sg-paths" role="tablist" aria-label="طرق المذاكرة الثلاثة">
            ${tabsHtml}
          </div>

          <div class="kernal-sg-panel" role="tabpanel">
            <p class="kernal-sg-intro">${esc(activePath.intro)}</p>
            <ol class="kernal-sg-steps">${stepsHtml}</ol>
          </div>

          <div class="kernal-sg-important" role="note">
            <div class="kernal-sg-important-copy">
              <span class="kernal-sg-important-badge">
                <i data-lucide="sparkles" aria-hidden="true"></i>
                <span>تركيز مهم جداً</span>
              </span>
              <p><strong>ركّز جداً على الأمثلة المحلولة في المحاضرات</strong> لأنها مهمة جداً جداً وبتيجي في الميدتيرم والفاينل بنفس الأفكار — راجعها كلها كويس قبل الامتحان!</p>
            </div>
            <button
              type="button"
              class="kernal-sg-important-cta"
              data-sg-go-tab="quizzes"
              data-sg-go-view="expected"
            >
              <span>مسائل المحاضرات المحلولة</span>
              <i data-lucide="arrow-left" aria-hidden="true"></i>
            </button>
          </div>
        </section>
      `;
    }

    // TAB 1: ملفات المحاضرات فقط (Doctor Lecture Files ONLY — zero clutter)
    function renderFilesPane() {
      const pane = document.getElementById('kernal-pane-files');
      if (!pane) return;
      const driveUrl = safeHref(course.driveFolderUrl || window.PORTAL_CONFIG?.driveMasterFolder || '');

      const isArchCourse = course.id === 'computer-architecture';

      const rowsHtml = lectures.length
        ? lectures.map((lec, idx) => {
            const num = String(idx + 1).padStart(2, '0');
            const done = isLectureDone(lec);
            const previewUrl = safeHref(lec.drivePreviewUrl || lec.pdfUrl || lec.localFile);
            const viewUrl = safeHref(lec.driveViewUrl || lec.pdfUrl || lec.localFile);
            const downloadUrl = safeHref(lec.driveDownloadUrl || lec.localFile || lec.pdfUrl);
            const slidesUrl = isArchCourse ? safeHref(lec.slidesUrl || '') : '';
            const filename = `${course.name}_Lecture_${lec.id}.${lec.fileType || 'pdf'}`;
            const slidesFilename = `${course.name}_Lecture_${lec.id}_Slides.pdf`;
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
                    <span>${isArchCourse ? 'أجزاء الكتاب' : 'معاينة الملف'}</span>
                  </button>
                  ${slidesUrl ? `
                    <button
                      type="button"
                      class="kernal-btn-soft kernal-btn-slides btn-preview-pdf"
                      data-preview-file="${esc(slidesUrl)}"
                      data-preview-title="${esc(lec.title)} — السلايدات"
                      data-preview-subtitle="سلايدات William Stallings الرسمية"
                      data-preview-filename="${esc(slidesFilename)}"
                      data-preview-download="${esc(slidesUrl)}"
                      data-preview-view="${esc(slidesUrl)}"
                    >
                      <i data-lucide="presentation" aria-hidden="true"></i>
                      <span>السلايدات</span>
                    </button>
                  ` : ''}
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
        ${renderStudyPathsHtml()}
        <div class="kernal-pane-head">
          <div>
            ${courseTagHtml}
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

      pane.querySelectorAll('[data-sg-path]').forEach((btn) => {
        btn.addEventListener('click', () => {
          selectedStudyPathId = btn.getAttribute('data-sg-path') || 'interactive';
          renderFilesPane();
        });
      });

      pane.querySelectorAll('[data-sg-toggle]').forEach((btn) => {
        btn.addEventListener('click', () => {
          studyGuideCollapsed = btn.getAttribute('data-sg-toggle') === 'collapse';
          try {
            window.sessionStorage?.setItem(`kernal_study_guide_collapsed_${course.id}`, studyGuideCollapsed ? '1' : '0');
          } catch {
            // ignore storage errors
          }
          renderFilesPane();
        });
      });

      pane.querySelectorAll('[data-sg-go-tab]').forEach((btn) => {
        btn.addEventListener('click', () => {
          navigateFromStudyPath({
            tab: btn.getAttribute('data-sg-go-tab'),
            mode: btn.getAttribute('data-sg-go-mode') || '',
            view: btn.getAttribute('data-sg-go-view') || ''
          });
        });
      });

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

    function setInteractiveSubView(nextMode, updateUrl = true, nextTopic = null) {
      interactiveSubView = hasInteractiveChoices
        ? (validInteractiveModes.includes(nextMode) ? nextMode : 'choose')
        : 'slides';
      if (nextTopic) interactiveProblemsTopic = nextTopic;
      if (updateUrl) {
        const url = new URL(window.location.href);
        url.searchParams.set('tab', 'interactive');
        if (validInteractiveModes.includes(interactiveSubView)) {
          url.searchParams.set('mode', interactiveSubView);
        } else {
          url.searchParams.delete('mode');
        }
        if (interactiveSubView === 'problems' && interactiveProblemsTopic && interactiveProblemsTopic !== 'all') {
          url.searchParams.set('topic', interactiveProblemsTopic);
        } else {
          url.searchParams.delete('topic');
        }
        window.history.replaceState(null, '', url);
      }
      renderInteractivePane();
    }

    function renderInteractivePane() {
      const pane = document.getElementById('kernal-pane-interactive');
      if (!pane) return;

      if (!hasInteractiveHub) {
        pane.innerHTML = `
          <div class="kernal-pane-head">
            <div>
              ${courseTagHtml}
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

      // Multi-Choice Gate when the course offers Slide-by-Slide + additional interactive views (Codes / Problems / Story)
      const extraChoiceCount = (storyItems.length ? 1 : 0) + (hasProblemsTab ? 1 : 0) + (hasCodesTab ? 1 : 0);
      if (hasInteractiveChoices && interactiveSubView === 'choose') {
        pane.innerHTML = `
          <div class="kernal-pane-head">
            <div>
              ${courseTagHtml}
              <h2>الشرح التفاعلي للمادة</h2>
              <p>اختار أسلوب المذاكرة المناسب ليك.</p>
            </div>
          </div>

          <div class="kernal-qe-gate ${extraChoiceCount >= 2 ? 'is-three' : ''}" role="group" aria-label="اختر أسلوب الشرح التفاعلي">
            <button type="button" class="kernal-qe-choice is-slides" data-interactive-mode="slides">
              <div class="kernal-qe-choice-top">
                <span class="kernal-qe-icon is-slides" aria-hidden="true"><i data-lucide="columns-2"></i></span>
                <span class="kernal-qe-count">${slideOnlyItems.length} محاضرات</span>
              </div>
              <h3>شرح سلايد بسلايد</h3>
              <span class="kernal-qe-cta">
                <span>دخول لشرح السلايدات</span>
                <i data-lucide="arrow-left" aria-hidden="true"></i>
              </span>
            </button>

            ${hasCodesTab ? `
              <button type="button" class="kernal-qe-choice is-expected" data-interactive-mode="codes">
                <div class="kernal-qe-choice-top">
                  <span class="kernal-qe-icon is-expected" aria-hidden="true"><i data-lucide="code-2"></i></span>
                  <span class="kernal-qe-count">${codeItems.length} شباتر</span>
                </div>
                <h3>شرح الشباتر والأكواد (تسلسلي)</h3>
                <span class="kernal-qe-cta">
                  <span>النظري والأفكار + كل كود سطر بسطر</span>
                  <i data-lucide="arrow-left" aria-hidden="true"></i>
                </span>
              </button>
            ` : ''}

            ${storyItems.length ? `
              <button type="button" class="kernal-qe-choice is-exams" data-interactive-mode="story">
                <div class="kernal-qe-choice-top">
                  <span class="kernal-qe-icon is-exams" aria-hidden="true"><i data-lucide="zap"></i></span>
                  <span class="kernal-qe-count">${storyItems.length} فصول</span>
                </div>
                <h3>شرح الشابتر كامل (منجز)</h3>
                <span class="kernal-qe-cta">
                  <span>دخول للشرح المنجز</span>
                  <i data-lucide="arrow-left" aria-hidden="true"></i>
                </span>
              </button>
            ` : ''}

            ${hasProblemsTab ? `
              <button type="button" class="kernal-qe-choice is-expected" data-interactive-mode="problems">
                <div class="kernal-qe-choice-top">
                  <span class="kernal-qe-icon is-expected" aria-hidden="true"><i data-lucide="calculator"></i></span>
                  <span class="kernal-qe-count">${problemGuideItems.length} أدلة مسائل</span>
                </div>
                <h3>المسائل وأدلة الحل</h3>
                <span class="kernal-qe-cta">
                  <span>روح شوف هتحل المسائل إزاي</span>
                  <i data-lucide="arrow-left" aria-hidden="true"></i>
                </span>
              </button>
            ` : ''}
          </div>
        `;

        pane.querySelectorAll('[data-interactive-mode]').forEach((btn) => {
          btn.addEventListener('click', () => setInteractiveSubView(btn.dataset.interactiveMode, true, 'all'));
        });
        window.PortalUI?.icons(pane);
        return;
      }

      const isStoryView = Boolean(storyItems.length && interactiveSubView === 'story');
      const isProblemsView = Boolean(hasProblemsTab && interactiveSubView === 'problems');
      const isCodesView = Boolean(hasCodesTab && interactiveSubView === 'codes');

      const modeSwitchHtml = hasInteractiveChoices ? `
        <div class="kernal-qe-subbar">
          <button type="button" class="kernal-qe-back" data-interactive-mode="choose">
            <i data-lucide="arrow-right" aria-hidden="true"></i>
            <span>رجوع للاختيار</span>
          </button>
          <div class="kernal-qe-switch" role="tablist" aria-label="اختر طريقة الشرح التفاعلي">
            <button type="button" role="tab" class="kernal-qe-switch-btn ${!isStoryView && !isProblemsView && !isCodesView ? 'is-active' : ''}" data-interactive-mode="slides" aria-selected="${!isStoryView && !isProblemsView && !isCodesView}">
              <i data-lucide="columns-2" aria-hidden="true"></i>
              <span>سلايد بسلايد (${slideOnlyItems.length})</span>
            </button>
            ${hasCodesTab ? `
              <button type="button" role="tab" class="kernal-qe-switch-btn ${isCodesView ? 'is-active' : ''}" data-interactive-mode="codes" aria-selected="${isCodesView}">
                <i data-lucide="code-2" aria-hidden="true"></i>
                <span>الشرح والأكواد (${codeItems.length})</span>
              </button>
            ` : ''}
            ${storyItems.length ? `
              <button type="button" role="tab" class="kernal-qe-switch-btn ${isStoryView ? 'is-active' : ''}" data-interactive-mode="story" aria-selected="${isStoryView}">
                <i data-lucide="zap" aria-hidden="true"></i>
                <span>شرح الشابتر (${storyItems.length})</span>
              </button>
            ` : ''}
            ${hasProblemsTab ? `
              <button type="button" role="tab" class="kernal-qe-switch-btn ${isProblemsView ? 'is-active' : ''}" data-interactive-mode="problems" aria-selected="${isProblemsView}">
                <i data-lucide="calculator" aria-hidden="true"></i>
                <span>المسائل (${problemGuideItems.length})</span>
              </button>
            ` : ''}
          </div>
        </div>
      ` : '';

      // Dedicated Problems Tab View — houses our 4 original full Mastery Guides cleanly!
      if (isProblemsView) {
        const topicMatchUrl = {
          line: 'line-mastery.html',
          circle: 'circle-mastery.html',
          '2d': 'transform-2d-mastery.html',
          '3d': 'transform-3d-mastery.html'
        };
        const highlightKey = topicMatchUrl[interactiveProblemsTopic] || '';
        const problemCardsHtml = problemGuideItems.map((item, idx) => {
          const num = String(idx + 1).padStart(2, '0');
          const url = resolveInteractiveUrl(item);
          const isHighlighted = Boolean(highlightKey && String(item.url || '').includes(highlightKey));
          const codeLabel = item.code || `PROBLEMS ${num}`;
          const tagLabel = item.tag || 'ورشة المسائل';
          const iconName = item.icon || 'calculator';
          const ctaLabel = item.ctaLabel || 'افتح دليل المسائل';
          return `
            <article class="kernal-lesson-card is-companion${isHighlighted ? ' is-topic-focus' : ''}">
              <div class="kernal-lesson-row-main">
                <div class="kernal-lesson-num-badge" aria-hidden="true">
                  <span lang="en">${num}</span>
                  <i data-lucide="${esc(iconName)}"></i>
                </div>
                <div class="kernal-lesson-copy">
                  <div class="kernal-lesson-top">
                    <span class="kernal-lesson-code" lang="en">${esc(codeLabel)}</span>
                    <span class="kernal-lesson-tag">${esc(tagLabel)}</span>
                    ${isHighlighted ? '<span class="cg-exp-prob-tag">المطلوب دلوقتي</span>' : ''}
                  </div>
                  <h3 dir="auto">${esc(item.title)}</h3>
                  <p dir="auto">${esc(item.sub || '')}</p>
                </div>
              </div>
              <div class="kernal-lesson-actions">
                <a ${linkAttrs(url)} class="kernal-btn-soft">
                  <i data-lucide="${esc(iconName)}" aria-hidden="true"></i>
                  <span>${esc(ctaLabel)}</span>
                </a>
              </div>
            </article>
          `;
        }).join('');

        pane.innerHTML = `
          ${modeSwitchHtml}
          <div class="kernal-pane-head">
            <div>
              ${courseTagHtml}
              <h2>مسائل المادة وأدلة الحل الشاملة</h2>
              <p>كل أدلة حل المسائل الأساسية (الخط، الدائرة، التحويلات 2D و 3D) في مكان واحد بالقوانين والمصفوفات المرسومة والجداول والحاسبات التفاعلية.</p>
            </div>
          </div>
          <div class="kernal-lessons-grid">${problemCardsHtml}</div>
        `;
        pane.querySelectorAll('[data-interactive-mode]').forEach((btn) => {
          btn.addEventListener('click', () => setInteractiveSubView(btn.dataset.interactiveMode, true, 'all'));
        });
        window.PortalUI?.icons(pane);
        return;
      }

      const activeList = isCodesView ? codeItems : (isStoryView ? storyItems : slideOnlyItems);
      const bridgeAfterCode = hasProblemsTab && !isStoryView && !isCodesView
        ? {
            'LEC 03': { topic: 'line', title: 'خلصت شرح سلايدات رسم الخط؟', sub: 'روح لتاب المسائل وافتح دليل حل مسائل الخط (Bresenham) بالجدول والحاسبة.' },
            'LEC 04': { topic: 'circle', title: 'خلصت شرح سلايدات رسم الدائرة؟', sub: 'روح لتاب المسائل وافتح دليل حل مسائل الدائرة (Midpoint Circle) بالجدول والـ 8 نقاط.' },
            'LEC 08': { topic: '2d', title: 'خلصت محاضرات التحويلات 2D (6 و 7 و 8)؟', sub: 'روح لتاب المسائل وافتح دليل مسائل التحويلات 2D بالمصفوفات والساندوتش ومسألة y = x + 1.' },
            'LEC 10': { topic: '3d', title: 'خلصت محاضرتي التحويلات 3D (9 و 10)؟', sub: 'روح لتاب المسائل وافتح الدليل الشامل لمسائل التحويلات 3D: مصفوفات 4×4، القص 3D Shear، التركيب، والدوران والتحجيم حول نقطة ثابتة.' }
          }
        : {};

      const cardsHtml = activeList.map((item, idx) => {
        const num = String(idx + 1).padStart(2, '0');
        const url = resolveInteractiveUrl(item);
        const isCompanion = Boolean(item.isCompanion) || isCodesView;
        const codeLabel = item.code || (isCodesView ? `LEC ${num} · CODE` : (isCompanion ? 'PROBLEMS GUIDE' : `LESSON ${num}`));
        const tagLabel = item.tag || (isCodesView ? 'أكواد سطر بسطر' : (isCompanion ? 'ملف حل المسائل الشامل' : 'قراءة + شرائح'));
        const iconName = item.icon || (isCodesView ? 'code-2' : (isCompanion ? 'calculator' : 'book-open'));
        const ctaLabel = item.ctaLabel || (isCodesView ? 'افتح أكواد المحاضرة' : (isCompanion ? 'افتح دليل المسائل' : 'افتح الشرح'));
        const bridge = bridgeAfterCode[codeLabel];
        const bridgeHtml = bridge ? `
          <div class="cg-pr-bridge">
            <div class="cg-pr-bridge-copy">
              <strong>${esc(bridge.title)}</strong>
              <span>${esc(bridge.sub)}</span>
            </div>
            <button type="button" class="cg-pr-bridge-btn" data-jump-problems="${esc(bridge.topic)}">
              <span>روح شوف هتحل المسألة إزاي</span>
              <i data-lucide="arrow-left" aria-hidden="true"></i>
            </button>
          </div>
        ` : '';
        return `
          <article class="kernal-lesson-card${isCompanion ? ' is-companion' : ''}">
            <div class="kernal-lesson-row-main">
              <div class="kernal-lesson-num-badge" aria-hidden="true">
                <span lang="en">${num}</span>
                <i data-lucide="${esc(iconName)}"></i>
              </div>
              <div class="kernal-lesson-copy">
                <div class="kernal-lesson-top">
                  <span class="kernal-lesson-code" lang="en">${esc(codeLabel)}</span>
                  <span class="kernal-lesson-tag">${esc(tagLabel)}</span>
                </div>
                <h3 dir="auto">${esc(item.title)}</h3>
                <p dir="auto">${esc(item.sub || '')}</p>
              </div>
            </div>
            <div class="kernal-lesson-actions">
              <a ${linkAttrs(url)} class="kernal-btn-soft">
                <i data-lucide="${esc(iconName)}" aria-hidden="true"></i>
                <span>${esc(ctaLabel)}</span>
              </a>
            </div>
          </article>
          ${bridgeHtml}
        `;
      }).join('');

      const headingTitle = isCodesView
        ? 'الشرح التسلسلي للشباتر والأكواد (النظري + الأفكار + كود C++ سطر بسطر)'
        : isStoryView
          ? 'شرح الشابتر كامل (منجز)'
          : 'الشرح التفاعلي سلايد بسلايد';
      const headingDesc = isCodesView
        ? 'كل شابتر مقسّم لأقسام متسلسلة واضحة: تبدأ بالشرح النظري وتفهم كل فكرة ومفهوم، وتحت كل فكرة تلاقي كودها الكامل بـ C++ مشروحاً سطر بسطر بدون أي تشتيت.'
        : isStoryView
          ? 'شرح مباشر ومتسلسل لكل فصل بالعامية مع الجملة الإنجليزية الأصلية والصور الرسمية.'
          : hasProblemsTab
            ? 'دروس تفاعلية مريحة للعين سلايد أمام شرحها مع ملخص الكشكول وروابط مباشرة لتاب المسائل.'
            : 'دروس تفاعلية مريحة للعين سلايد أمام شرحها مع ملخص الكشكول المسطّر وتتبع الكود ومواضع الامتحان.';

      pane.innerHTML = `
        ${modeSwitchHtml}
        <div class="kernal-pane-head">
          <div>
            ${courseTagHtml}
            <h2>${headingTitle}</h2>
            <p>${headingDesc}</p>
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

      pane.querySelectorAll('[data-interactive-mode]').forEach((btn) => {
        btn.addEventListener('click', () => setInteractiveSubView(btn.dataset.interactiveMode, true, 'all'));
      });
      pane.querySelectorAll('[data-jump-problems]').forEach((btn) => {
        btn.addEventListener('click', () => setInteractiveSubView('problems', true, btn.dataset.jumpProblems));
      });
      window.PortalUI?.icons(pane);
    }

    // TAB 3: الفيديوهات (كل موضوع في صف واحد — لو ليه بديل يتقسم نصين: يمين الأساسي وشمال البديل)
    function renderVideosPane() {
      const pane = document.getElementById('kernal-pane-videos');
      if (!pane) return;

      const hasGroupedVideos = videos.some((v) => Boolean(v.group));
      const hasPairs = videos.some((v) => v.altOf !== undefined && v.altOf !== null);

      function buildVideoCard(vid, displayNum) {
        const url = safeHref(vid.url);
        const num = String(displayNum).padStart(2, '0');
        return `
          <article class="kernal-video-card kernal-video-row">
            <div class="kernal-video-row-main">
              <button
                type="button"
                class="kernal-video-play-badge btn-play-video"
                data-play-url="${esc(url)}"
                data-play-title="${esc(vid.title)}"
                data-play-subtitle="${esc(vid.subtitle || '')}"
                ${url ? '' : 'disabled'}
                aria-label="تشغيل ${esc(vid.title)}"
              >
                <span class="kernal-video-num" lang="en">${num}</span>
                <i data-lucide="play" aria-hidden="true"></i>
              </button>
              <div class="kernal-video-row-copy">
                <div class="kernal-file-meta">
                  <span class="kernal-video-kicker">${esc(vid.typeArabic || 'فيديو شرح')}</span>
                  ${vid.language ? `<span class="kernal-file-meta-muted">${esc(vid.language)}</span>` : ''}
                </div>
                <h3 dir="auto">${esc(vid.title)}</h3>
                <p dir="auto">${esc(vid.subtitle || vid.author || '')}</p>
              </div>
            </div>
            <button
              type="button"
              class="kernal-video-cta btn-play-video"
              data-play-url="${esc(url)}"
              data-play-title="${esc(vid.title)}"
              data-play-subtitle="${esc(vid.subtitle || '')}"
              ${url ? '' : 'disabled'}
            >
              <i data-lucide="play" aria-hidden="true"></i>
              <span>شاهد الآن</span>
            </button>
          </article>
        `;
      }

      function buildSplitCard(mainVid, alts, displayNum) {
        const num = String(displayNum).padStart(2, '0');
        const mainUrl = safeHref(mainVid.url);
        const primaryAlt = alts[0];
        const primaryAltUrl = safeHref(primaryAlt.url);
        const extraAlts = alts.slice(1);

        const altActionsHtml = [
          `<button type="button" class="kernal-video-cta btn-play-video" data-play-url="${esc(primaryAltUrl)}" data-play-title="${esc(primaryAlt.title)}" data-play-subtitle="${esc(primaryAlt.subtitle || '')}" ${primaryAltUrl ? '' : 'disabled'}>
            <i data-lucide="play" aria-hidden="true"></i>
            <span>${extraAlts.length ? esc(primaryAlt.author || 'بديل 1') : 'شاهد البديل'}</span>
          </button>`,
          ...extraAlts.map((ex, i) => {
            const exUrl = safeHref(ex.url);
            return `<button type="button" class="kernal-video-cta btn-play-video" data-play-url="${esc(exUrl)}" data-play-title="${esc(ex.title)}" data-play-subtitle="${esc(ex.subtitle || '')}" ${exUrl ? '' : 'disabled'}>
              <i data-lucide="play" aria-hidden="true"></i>
              <span>${esc(ex.author || `بديل ${i + 2}`)}</span>
            </button>`;
          })
        ].join('');

        return `
          <article class="kernal-video-card kernal-video-split">
            <div class="kernal-video-split-half is-main">
              <div class="kernal-video-split-top">
                <button
                  type="button"
                  class="kernal-video-play-badge btn-play-video"
                  data-play-url="${esc(mainUrl)}"
                  data-play-title="${esc(mainVid.title)}"
                  data-play-subtitle="${esc(mainVid.subtitle || '')}"
                  ${mainUrl ? '' : 'disabled'}
                  aria-label="تشغيل ${esc(mainVid.title)}"
                >
                  <span class="kernal-video-num" lang="en">${num}</span>
                  <i data-lucide="play" aria-hidden="true"></i>
                </button>
                <div class="kernal-video-row-copy">
                  <div class="kernal-file-meta">
                    <span class="kernal-video-split-badge is-main">المسار الأساسي</span>
                    <span class="kernal-video-kicker">${esc(mainVid.typeArabic || 'فيديو شرح')}</span>
                  </div>
                  <h3 dir="auto">${esc(mainVid.title)}</h3>
                  <p dir="auto">${esc(mainVid.subtitle || mainVid.author || '')}</p>
                </div>
              </div>
              <div class="kernal-video-split-actions">
                <button
                  type="button"
                  class="kernal-video-cta btn-play-video"
                  data-play-url="${esc(mainUrl)}"
                  data-play-title="${esc(mainVid.title)}"
                  data-play-subtitle="${esc(mainVid.subtitle || '')}"
                  ${mainUrl ? '' : 'disabled'}
                >
                  <i data-lucide="play" aria-hidden="true"></i>
                  <span>شاهد الآن</span>
                </button>
              </div>
            </div>

            <div class="kernal-video-split-half is-alt">
              <div class="kernal-video-split-top">
                <div class="kernal-video-row-copy">
                  <div class="kernal-file-meta">
                    <span class="kernal-video-split-badge">${extraAlts.length ? `بدائل (${alts.length})` : 'بديل'}</span>
                    <span class="kernal-video-kicker">${esc(primaryAlt.typeArabic || 'شرح بديل')}</span>
                    ${primaryAlt.language ? `<span class="kernal-file-meta-muted">${esc(primaryAlt.language)}</span>` : ''}
                  </div>
                  <h3 dir="auto">${esc(primaryAlt.title)}</h3>
                  <p dir="auto">${esc(primaryAlt.subtitle || primaryAlt.author || '')}</p>
                </div>
              </div>
              <div class="kernal-video-split-actions">${altActionsHtml}</div>
            </div>
          </article>
        `;
      }

      // Map alternatives to their main video by `altOf`
      const altsByMainId = new Map();
      const mainVideos = hasPairs
        ? videos.filter((v) => {
            if (v.altOf !== undefined && v.altOf !== null) {
              const key = String(v.altOf);
              if (!altsByMainId.has(key)) altsByMainId.set(key, []);
              altsByMainId.get(key).push(v);
              return false;
            }
            return true;
          })
        : videos;

      let bodyHtml = '';
      if (!mainVideos.length) {
        bodyHtml = `<div class="studio-empty"><i data-lucide="play" aria-hidden="true"></i><h3>لا توجد فيديوهات مضافة حالياً</h3><p>سيتم إضافة قوائم التشغيل والشروحات المرئية قريباً.</p></div>`;
      } else if (hasGroupedVideos) {
        const groups = new Map();
        mainVideos.forEach((v) => {
          const g = v.group || 'فيديوهات إضافية';
          if (!groups.has(g)) groups.set(g, []);
          groups.get(g).push(v);
        });
        let counter = 1;
        bodyHtml = Array.from(groups.entries()).map(([groupTitle, list]) => {
          const rows = list.map((vid) => {
            const alts = altsByMainId.get(String(vid.id)) || [];
            return alts.length ? buildSplitCard(vid, alts, counter++) : buildVideoCard(vid, counter++);
          }).join('');
          return `
            <div class="kernal-qe-group">
              <h3 class="kernal-qe-group-title">
                <i data-lucide="layers" aria-hidden="true"></i>
                <span>${esc(groupTitle)} (${list.length})</span>
              </h3>
              <div class="kernal-videos-grid">${rows}</div>
            </div>
          `;
        }).join('');
      } else {
        bodyHtml = `<div class="kernal-videos-grid">${mainVideos.map((vid, idx) => {
          const alts = altsByMainId.get(String(vid.id)) || [];
          return alts.length ? buildSplitCard(vid, alts, idx + 1) : buildVideoCard(vid, idx + 1);
        }).join('')}</div>`;
      }

      pane.innerHTML = `
        <div class="kernal-pane-head">
          <div>
            ${courseTagHtml}
            <h2>الفيديوهات وقوائم التشغيل</h2>
            <p>${hasPairs
              ? 'مسار واحد متسلسل من البداية للنهاية — وأي فيديو ليه بديل هتلاقي الكارت مقسوم نصين: الأساسي يمين والبديل شمال.'
              : 'فيديوهات الشرح مرتّبة بالترتيب الصحيح فصل ورا فصل.'}</p>
          </div>
        </div>
        ${bodyHtml}
      `;
      window.PortalUI?.icons(pane);
    }

    // TAB 4: الملخصات (كشكول مسطّر منظم لكل فصل)
    function renderSummariesPane() {
      const pane = document.getElementById('kernal-pane-summaries');
      if (!pane) return;

      const rowsHtml = summaries.length
        ? summaries.map((res, idx) => {
            const url = safeHref(res.fileUrl || res.url);
            const num = String(idx + 1).padStart(2, '0');
            const iconName = res.icon || 'notebook-pen';
            const ctaLabel = res.ctaLabel || 'افتح الملخص';
            return `
              <article class="kernal-file-row">
                <div class="kernal-file-row-main">
                  <div class="kernal-lesson-num-badge" aria-hidden="true">
                    <span lang="en">${num}</span>
                    <i data-lucide="${esc(iconName)}"></i>
                  </div>
                  <div class="kernal-file-copy">
                    <div class="kernal-file-meta">
                      <span>ملخص الكشكول</span>
                      ${res.year ? `<span class="kernal-file-meta-muted">${esc(res.year)}</span>` : ''}
                    </div>
                    <h3 dir="auto">${esc(res.title)}</h3>
                    ${res.notes ? `<p>${esc(res.notes)}</p>` : ''}
                  </div>
                </div>
                <div class="kernal-file-actions">
                  <a ${linkAttrs(url)} class="kernal-btn-soft">
                    <i data-lucide="eye" aria-hidden="true"></i>
                    <span>${esc(ctaLabel)}</span>
                  </a>
                </div>
              </article>
            `;
          }).join('')
        : `<div class="studio-empty"><i data-lucide="archive" aria-hidden="true"></i><h3>لا توجد ملخصات مضافة حالياً</h3><p>سيتم رفع الملخصات فور توفرها.</p></div>`;

      pane.innerHTML = `
        <div class="kernal-pane-head">
          <div>
            ${courseTagHtml}
            <h2>الملخصات</h2>
            <p>ملخصات كشكول مسطّرة ومرتّبة سطر تحت سطر لكل فصل.</p>
          </div>
        </div>
        <div class="kernal-file-list">${rowsHtml}</div>
      `;
      window.PortalUI?.icons(pane);
    }

    // TAB 5: كويزات وامتحانات + داشبورد الأسئلة المتوقعة
    const hasExpectedDashboard = Boolean(course.id === 'computer-graphics' && window.CGExpectedDashboard);
    const initialQuizViewParam = params.get('view');
    const validQuizViews = hasExpectedDashboard ? ['exams', 'quizzes', 'expected'] : ['exams', 'quizzes'];
    let quizSubView = pastExams.length
      ? (validQuizViews.includes(initialQuizViewParam) ? initialQuizViewParam : 'choose')
      : 'quizzes';
    let examKindFilter = 'all';

    function setQuizSubView(nextView, updateUrl = true) {
      quizSubView = nextView;
      if (updateUrl) {
        const url = new URL(window.location.href);
        url.searchParams.set('tab', 'quizzes');
        if (validQuizViews.includes(nextView)) url.searchParams.set('view', nextView);
        else url.searchParams.delete('view');
        window.history.replaceState(null, '', url);
      }
      renderQuizzesPane();
    }

    function renderExamCardsList(items) {
      return items.map((ex, i) => {
        const num = String(i + 1).padStart(2, '0');
        const url = safeHref(ex.url);
        const isFinal = ex.kind === 'final';
        return `
          <article class="kernal-quiz-card kernal-exam-card ${isFinal ? 'is-final' : 'is-midterm'}">
            <div class="kernal-quiz-row-main">
              <div class="kernal-lesson-num-badge ${isFinal ? 'is-exam-final' : 'is-exam-mid'}" aria-hidden="true">
                <span lang="en">${num}</span>
                <i data-lucide="${isFinal ? 'award' : 'file-check-2'}"></i>
              </div>
              <div class="kernal-lesson-copy">
                <div class="kernal-lesson-top">
                  <span class="kernal-lesson-code" lang="en">${esc(ex.code || (isFinal ? 'FINAL' : 'MIDTERM'))}</span>
                  ${ex.tag ? `<span class="kernal-lesson-tag">${esc(ex.tag)}</span>` : ''}
                  ${ex.hasEssay ? '<span class="kernal-lesson-tag is-essay-tag">يشمل المقالي</span>' : ''}
                </div>
                <h3 dir="auto">${esc(ex.title)}</h3>
                <p dir="auto">${esc(ex.sub || '')}</p>
              </div>
            </div>
            <div class="kernal-lesson-actions">
              <a ${linkAttrs(url)} class="kernal-video-cta">
                <i data-lucide="play" aria-hidden="true"></i>
                <span>${esc(ex.ctaLabel || 'ابدأ الامتحان')}</span>
              </a>
            </div>
          </article>
        `;
      }).join('');
    }

    function renderQuizzesPane() {
      const pane = document.getElementById('kernal-pane-quizzes');
      if (!pane) return;

      // Choice Gate when the course has full Past Exams alongside Chapter Quizzes (& Expected Dashboard)
      if (pastExams.length && quizSubView === 'choose') {
        const expectedStats = window.CGExpectedDashboard?.stats || { pinnedProblemsCount: 8, examsCount: 12 };
        const isDsCourse = course.id === 'data-structure';
        const midCount = pastExams.filter((e) => e.kind === 'midterm').length;
        const finCount = pastExams.filter((e) => e.kind === 'final').length;
        const gateSubtitle = hasExpectedDashboard
          ? 'اختار بين الكويزات، الامتحانات السابقة، أو الأسئلة المتوقعة.'
          : isDsCourse
            ? 'اختار بين كويزات المحاضرات التسع المرتبة أو الامتحانات الرسمية السابقة (الميدتيرم والفاينل) بتصميم الورقة الكاملة.'
            : 'اختار بين كويزات المحاضرات أو الامتحانات السابقة الكاملة.';
        pane.innerHTML = `
          <div class="kernal-pane-head">
            <div>
              ${courseTagHtml}
              <h2>كويزات وامتحانات</h2>
              <p>${gateSubtitle}</p>
            </div>
          </div>

          <div class="kernal-qe-gate ${hasExpectedDashboard ? 'is-three' : ''}" role="group" aria-label="اختر بين الكويزات والامتحانات">
            <button type="button" class="kernal-qe-choice is-slides" data-qe-view="quizzes">
              <div class="kernal-qe-choice-top">
                <span class="kernal-qe-icon is-slides" aria-hidden="true"><i data-lucide="check-circle-2"></i></span>
                <span class="kernal-qe-count">${chapterQuizzes.length} ${isDsCourse ? 'محاضرات' : 'فصول'}</span>
              </div>
              <h3>${isDsCourse ? 'كويزات المحاضرات' : 'الكويزات'}</h3>
              <span class="kernal-qe-cta">
                <span>دخول للكويزات</span>
                <i data-lucide="arrow-left" aria-hidden="true"></i>
              </span>
            </button>

            <button type="button" class="kernal-qe-choice is-exams" data-qe-view="exams">
              <div class="kernal-qe-choice-top">
                <span class="kernal-qe-icon is-exams" aria-hidden="true"><i data-lucide="award"></i></span>
                <span class="kernal-qe-count">${isDsCourse ? `${midCount} ميدتيرم · ${finCount} فاينل` : `${pastExams.length} امتحان`}</span>
              </div>
              <h3>${isDsCourse ? 'امتحانات الميدتيرم والفاينل' : 'الامتحانات'}</h3>
              <span class="kernal-qe-cta">
                <span>دخول للامتحانات</span>
                <i data-lucide="arrow-left" aria-hidden="true"></i>
              </span>
            </button>

            ${hasExpectedDashboard ? `
              <button type="button" class="kernal-qe-choice is-expected" data-qe-view="expected">
                <div class="kernal-qe-choice-top">
                  <span class="kernal-qe-icon is-expected" aria-hidden="true"><i data-lucide="sparkles"></i></span>
                  <span class="kernal-qe-count">${expectedStats.examsCount} امتحان · ${expectedStats.pinnedProblemsCount} مسائل</span>
                </div>
                <h3>الأسئلة المتوقعة</h3>
                <span class="kernal-qe-cta">
                  <span>افتح الداشبورد</span>
                  <i data-lucide="arrow-left" aria-hidden="true"></i>
                </span>
              </button>
            ` : ''}
          </div>
        `;

        pane.querySelectorAll('[data-qe-view]').forEach((btn) => {
          btn.addEventListener('click', () => setQuizSubView(btn.dataset.qeView));
        });
        window.PortalUI?.icons(pane);
        return;
      }

      const subbarHtml = pastExams.length ? `
        <div class="kernal-qe-subbar">
          <button type="button" class="kernal-qe-back" data-qe-view="choose">
            <i data-lucide="arrow-right" aria-hidden="true"></i>
            <span>رجوع للاختيار</span>
          </button>
          <div class="kernal-qe-switch" role="tablist" aria-label="التبديل بين الكويزات والامتحانات والأسئلة المتوقعة">
            <button type="button" role="tab" class="kernal-qe-switch-btn ${quizSubView === 'quizzes' ? 'is-active' : ''}" data-qe-view="quizzes" aria-selected="${quizSubView === 'quizzes'}">
              <i data-lucide="check-circle-2" aria-hidden="true"></i>
              <span>الكويزات (${chapterQuizzes.length})</span>
            </button>
            <button type="button" role="tab" class="kernal-qe-switch-btn ${quizSubView === 'exams' ? 'is-active' : ''}" data-qe-view="exams" aria-selected="${quizSubView === 'exams'}">
              <i data-lucide="award" aria-hidden="true"></i>
              <span>الامتحانات (${pastExams.length})</span>
            </button>
            ${hasExpectedDashboard ? `
              <button type="button" role="tab" class="kernal-qe-switch-btn ${quizSubView === 'expected' ? 'is-active' : ''}" data-qe-view="expected" aria-selected="${quizSubView === 'expected'}">
                <i data-lucide="sparkles" aria-hidden="true"></i>
                <span>الأسئلة المتوقعة</span>
              </button>
            ` : ''}
          </div>
        </div>
      ` : '';

      // Expected Exam Questions & Pinned Lecture Problems Dashboard view
      if (hasExpectedDashboard && quizSubView === 'expected') {
        pane.innerHTML = `
          ${subbarHtml}
          <div class="kernal-pane-head">
            <div>
              ${courseTagHtml}
              <h2>داشبورد الأسئلة المتوقعة ومسائل المحاضرات</h2>
              <p>تحليل مبني على 12 امتحاناً رسمياً (2020–2026) مع تثبيت مسائل المحاضرات المقررة بالخطوات والحل المباشر.</p>
            </div>
          </div>
          <div id="cg-expected-dashboard-mount"></div>
        `;
        pane.querySelectorAll('[data-qe-view]').forEach((btn) => {
          btn.addEventListener('click', () => setQuizSubView(btn.dataset.qeView));
        });
        window.PortalUI?.icons(pane);
        window.CGExpectedDashboard.render(document.getElementById('cg-expected-dashboard-mount'));
        return;
      }

      // Full Past Exams view
      if (pastExams.length && quizSubView === 'exams') {
        const midterms = pastExams.filter((e) => e.kind === 'midterm');
        const finals = pastExams.filter((e) => e.kind === 'final');
        const showMidterms = examKindFilter === 'all' || examKindFilter === 'midterm';
        const showFinals = examKindFilter === 'all' || examKindFilter === 'final';

        pane.innerHTML = `
          ${subbarHtml}
          <div class="kernal-pane-head">
            <div>
              ${courseTagHtml}
              <h2>الامتحانات السابقة الكاملة</h2>
              <p>كل امتحان مفتوح ككويز تفاعلي كامل بالاختياري والصح والغلط والمقالي، مع إمكانية عرض الإجابات وشرح كل إجابة جات منين بالتفصيل.</p>
            </div>
            <div class="kernal-qe-filters" role="group" aria-label="تصفية الامتحانات">
              <button type="button" class="kernal-qe-filter-btn ${examKindFilter === 'all' ? 'is-active' : ''}" data-exam-filter="all">الكل (${pastExams.length})</button>
              <button type="button" class="kernal-qe-filter-btn ${examKindFilter === 'midterm' ? 'is-active' : ''}" data-exam-filter="midterm">الميدتيرم (${midterms.length})</button>
              <button type="button" class="kernal-qe-filter-btn ${examKindFilter === 'final' ? 'is-active' : ''}" data-exam-filter="final">الفاينل (${finals.length})</button>
            </div>
          </div>

          ${showMidterms && midterms.length ? `
            <div class="kernal-qe-group">
              <h3 class="kernal-qe-group-title">
                <i data-lucide="file-check-2" aria-hidden="true"></i>
                <span>امتحانات الميدتيرم (${midterms.length})</span>
              </h3>
              <div class="kernal-quizzes-grid">${renderExamCardsList(midterms)}</div>
            </div>
          ` : ''}

          ${showFinals && finals.length ? `
            <div class="kernal-qe-group">
              <h3 class="kernal-qe-group-title">
                <i data-lucide="award" aria-hidden="true"></i>
                <span>امتحانات الفاينل (${finals.length})</span>
              </h3>
              <div class="kernal-quizzes-grid">${renderExamCardsList(finals)}</div>
            </div>
          ` : ''}
        `;

        pane.querySelectorAll('[data-qe-view]').forEach((btn) => {
          btn.addEventListener('click', () => setQuizSubView(btn.dataset.qeView));
        });
        pane.querySelectorAll('[data-exam-filter]').forEach((btn) => {
          btn.addEventListener('click', () => {
            examKindFilter = btn.dataset.examFilter;
            renderQuizzesPane();
          });
        });
        window.PortalUI?.icons(pane);
        return;
      }

      const cards = [];

      if (chapterQuizzes.length) {
        chapterQuizzes.forEach((qz, i) => {
          const num = String(i + 1).padStart(2, '0');
          const url = safeHref(qz.url);
          cards.push(`
            <article class="kernal-quiz-card">
              <div class="kernal-quiz-row-main">
                <div class="kernal-lesson-num-badge" aria-hidden="true">
                  <span lang="en">${num}</span>
                  <i data-lucide="check-circle-2"></i>
                </div>
                <div class="kernal-lesson-copy">
                  <div class="kernal-lesson-top">
                    <span class="kernal-lesson-code" lang="en">${esc(qz.code || `QUIZ ${num}`)}</span>
                    ${qz.tag ? `<span class="kernal-lesson-tag">${esc(qz.tag)}</span>` : ''}
                  </div>
                  <h3 dir="auto">${esc(qz.title)}</h3>
                  <p dir="auto">${esc(qz.sub || '')}</p>
                </div>
              </div>
              <div class="kernal-lesson-actions">
                <a ${linkAttrs(url)} class="kernal-video-cta">
                  <i data-lucide="play" aria-hidden="true"></i>
                  <span>${esc(qz.ctaLabel || 'ابدأ الكويز')}</span>
                </a>
              </div>
            </article>
          `);
        });
      } else {
        let rowNum = 1;
        if (practiceBank) {
          const num = String(rowNum++).padStart(2, '0');
          cards.push(`
            <article class="kernal-quiz-card">
              <div class="kernal-quiz-row-main">
                <div class="kernal-lesson-num-badge" aria-hidden="true">
                  <span lang="en">${num}</span>
                  <i data-lucide="check-circle-2"></i>
                </div>
                <div class="kernal-lesson-copy">
                  <div class="kernal-lesson-top">
                    <span class="kernal-lesson-code" lang="en">QUESTION BANK</span>
                    <span class="kernal-lesson-tag">بنك شامل</span>
                  </div>
                  <h3 dir="auto">${esc(practiceBank.title)}</h3>
                  <p dir="auto">${esc(practiceBank.sub || '')}</p>
                </div>
              </div>
              <div class="kernal-lesson-actions">
                <a ${linkAttrs(practiceBank.url)} class="kernal-video-cta">
                  <i data-lucide="check-circle-2" aria-hidden="true"></i>
                  <span>${esc(practiceBank.label || 'افتح بنك الأسئلة')}</span>
                </a>
              </div>
            </article>
          `);
        }

        if (smartStudyCourse) {
          for (const [lecId, meta] of Object.entries(smartStudyCourse)) {
            const num = String(rowNum++).padStart(2, '0');
            cards.push(`
              <article class="kernal-quiz-card">
                <div class="kernal-quiz-row-main">
                  <div class="kernal-lesson-num-badge" aria-hidden="true">
                    <span lang="en">${num}</span>
                    <i data-lucide="check-circle-2"></i>
                  </div>
                  <div class="kernal-lesson-copy">
                    <div class="kernal-lesson-top">
                      <span class="kernal-lesson-code" lang="en">QUIZ · LEC ${esc(lecId)}</span>
                      <span class="kernal-lesson-tag">تصحيح فوري</span>
                    </div>
                    <h3>كويز المحاضرة ${esc(lecId)} الشامل</h3>
                    <p>اختبار اختيار من متعدد مع تفسير كل إجابة (${esc(meta.totalSlides || '')} شريحة).</p>
                  </div>
                </div>
                <div class="kernal-lesson-actions">
                  <button type="button" class="kernal-video-cta" data-open-db-quiz="${esc(lecId)}">
                    <i data-lucide="check-circle-2" aria-hidden="true"></i>
                    <span>ابدأ الكويز</span>
                  </button>
                </div>
              </article>
            `);
          }
        }

        for (const [label, list] of quizTopicGroups.entries()) {
          const num = String(rowNum++).padStart(2, '0');
          cards.push(`
            <article class="kernal-quiz-card">
              <div class="kernal-quiz-row-main">
                <div class="kernal-lesson-num-badge" aria-hidden="true">
                  <span lang="en">${num}</span>
                  <i data-lucide="check-circle-2"></i>
                </div>
                <div class="kernal-lesson-copy">
                  <div class="kernal-lesson-top">
                    <span class="kernal-lesson-code" lang="en">QUIZ ${num}</span>
                    <span class="kernal-lesson-tag">${list.length} أسئلة</span>
                  </div>
                  <h3 dir="auto">${esc(label)}</h3>
                  <p>أسئلة تدريبية مختارة بمستوى الامتحان مع تصحيح فوري وشرح الإجابة.</p>
                </div>
              </div>
              <div class="kernal-lesson-actions">
                <button type="button" class="kernal-video-cta" data-open-power-tool="midterm">
                  <i data-lucide="check-circle-2" aria-hidden="true"></i>
                  <span>ابدأ الكويز</span>
                </button>
              </div>
            </article>
          `);
        }
      }

      pane.innerHTML = `
        ${subbarHtml}
        <div class="kernal-pane-head">
          <div>
            ${courseTagHtml}
            <h2>${pastExams.length ? 'كويزات المحاضرات والفصول' : 'كويزات وامتحانات'}</h2>
            <p>اختبر فهمك بأسئلة مصنّفة على كل فصل أو جهّز امتحان ميدتيرم بوقت حقيقي وتصحيح فوري.</p>
          </div>
        </div>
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

      pane.querySelectorAll('[data-qe-view]').forEach((btn) => {
        btn.addEventListener('click', () => setQuizSubView(btn.dataset.qeView));
      });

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
      const valid = ['files'];
      if (hasInteractiveTab) valid.push('interactive');
      if (hasVideosTab) valid.push('videos');
      if (isFullFeatureCourse) valid.push('summaries');
      if (hasQuizzesTab) valid.push('quizzes');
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
      btn.addEventListener('click', () => {
        const nextTab = btn.dataset.kernalTab;
        if (nextTab === 'quizzes' && pastExams.length) {
          quizSubView = 'choose';
          renderQuizzesPane();
        }
        selectTab(nextTab, { scrollTab: true });
      });
    });

    window.addEventListener('portal:progress-changed', () => {
      renderFilesPane();
    });

    // Initial Render
    renderFilesPane();
    if (hasInteractiveTab) {
      renderInteractivePane();
    }
    if (hasVideosTab) {
      renderVideosPane();
    }
    if (isFullFeatureCourse) {
      renderSummariesPane();
    }
    if (hasQuizzesTab) {
      renderQuizzesPane();
    }

    const requestedTab = params.get('tab');
    const requestedKind = params.get('kind');
    if (isLecturesOnlyCourse) selectTab('files', { updateUrl: false });
    else if (requestedTab) selectTab(requestedTab, { updateUrl: false });
    else if (requestedKind === 'videos') selectTab('videos', { updateUrl: false });
    else if (requestedKind === 'resources') selectTab('summaries', { updateUrl: false });
    else selectTab('files', { updateUrl: false });

    window.PortalUI?.icons(subnav);
    window.PortalUI?.icons(app);
  }

  document.addEventListener('DOMContentLoaded', initSubjectV2);
})();
