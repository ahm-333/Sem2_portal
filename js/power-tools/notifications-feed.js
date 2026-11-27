/**
 * ==============================================================================
 * جرس التنبيهات — آخر الإضافات والتحديثات (Notifications Feed Module)
 * ==============================================================================
 */
(function () {
  'use strict';

  const READ_NOTIFS_KEY = 'sem2_read_notifications_v1';

  // قائمة آخر الإضافات والتحديثات في المنصة (تظهر في جرس التنبيهات 🔔)
  const PORTAL_NOTIFICATIONS = [
    {
      id: 'notif-ds-interactive-redesign',
      isNew: true,
      dateLabel: 'أحدث إضافة 🔥',
      courseId: 'data-structure',
      courseName: 'هياكل البيانات (Data Structures)',
      typeLabel: 'تحديث شامل للمحاضرات 1 و 2 و 3',
      title: 'واجهة قراءة موحدة ومطورة لمحاضرات هياكل البيانات (Arrays, Linked Lists, Recursion)',
      desc: 'تحديث شامل يشمل فهرساً جانبياً للتنقل، محاكي تفاعلي للذاكرة والمؤشرات للـ Linked Lists، كويزات تدريبية، وضبطاً كاملاً لتباين القراءة في الوضع الليلي.',
      url: 'study/ds/index.html'
    },
    {
      id: 'notif-db-chapter-2-lesson',
      isNew: true,
      dateLabel: 'جديد ✨',
      courseId: 'database-systems',
      courseName: 'نظم قواعد البيانات (Database Systems)',
      typeLabel: 'المحاضرة 3 + 82 سؤال تدريبي',
      title: 'المحاضرة الثالثة (Database Architecture & Concepts) في بيئة الدروس الموحدة',
      desc: 'دمج كامل للمحاضرة 3 بـ 32 سلايداً تفاعلياً، ومخططات ASCII الرسمية، وأمثلة الـ COMPANY Schema، مع 82 سؤالاً تدريبياً موثقاً.',
      url: 'study/db/lesson.html?lecture=3'
    },
    {
      id: 'notif-studio-continue-summaries',
      isNew: true,
      dateLabel: 'ميزة جديدة ⚡',
      courseId: 'database-systems',
      courseName: 'نظم قواعد البيانات (Database Systems)',
      typeLabel: 'إحصائيات إنجاز + استئناف ذكي',
      title: 'ملخصات إنجاز المقررات وزر استئناف المذاكرة التلقائي في الاستوديو',
      desc: 'عرض نسب الإنجاز والمحاضرات المتبقية مباشرة على كروت المواد، مع استئناف ذكي لآخر مصدر تمت مذاكرته وحفظ كامل لتاريخ التعلم.',
      url: 'index.html#continue'
    },
    {
      id: 'notif-db-lesson-workspace',
      isNew: false,
      dateLabel: 'مضاف حديثاً 📌',
      courseId: 'database-systems',
      courseName: 'نظم قواعد البيانات (Database Systems)',
      typeLabel: 'بيئة دروس موحدة + 166 سؤال تدريبي',
      title: 'بيئة الدروس التفاعلية (المحاضرات 2 و 3) وبنك التدريبات الشامل',
      desc: 'إطلاق مساحة المذاكرة الموحدة لمحاضرات قواعد البيانات بالشرح التفاعلي للسلايدات وتفكيك الرسوم، مع 166 سؤالاً تدريبياً موثقاً وكويزات رسمية ومحاكاة للامتحانات.',
      url: 'study/db/lesson.html?lecture=2'
    },
    {
      id: 'notif-study-progress-tracker',
      isNew: false,
      dateLabel: 'مضاف حديثاً 📌',
      courseId: 'database-systems',
      courseName: 'نظم قواعد البيانات (Database Systems)',
      typeLabel: 'تتبع الإنجاز الشخصي',
      title: 'نظام تتبع تقدم المذاكرة والإنجاز حسب سكشنك ومعيدك',
      desc: 'شريط تقدم مئوي يوضح إنجازك الفعلي في المنهج المتاح مع إمكانية تعليم المحاضرات والسكاشن المكتملة يدوياً بضغطة زر واحدة ومزامنتها فورياً.',
      url: 'subject.html?id=database-systems'
    },
    {
      id: 'notif-studio-search-ranking',
      isNew: false,
      dateLabel: 'مضاف حديثاً 📌',
      courseId: 'data-structure',
      courseName: 'هياكل البيانات (Data Structures)',
      typeLabel: 'بحث ذكي + فلتر إنجاز',
      title: 'ترتيب ذكي لنتائج البحث وفلترة المحاضرات بحالة المذاكرة',
      desc: 'تطوير محرك البحث في مكتبة المصادر لترتيب النتائج حسب الأهمية، ودعم فائق للهمزات والكلمات العربية، مع إمكانية فرز المصادر بالمكتمل وقيد المذاكرة.',
      url: 'index.html#library'
    },
    {
      id: 'notif-ds-sec4-stack',
      isNew: false,
      dateLabel: 'مضاف حديثاً 📌',
      courseId: 'data-structure',
      courseName: 'هياكل البيانات (Data Structures)',
      typeLabel: 'سكشن عملي + 3 فيديوهات + كود C++',
      title: 'السكشن الرابع (الأجزاء 1، 2، 3): تطبيق DynamicStack ودالة Resize',
      desc: 'تمت إضافة فيديوهات الشرح المسجلة (3 أجزاء) والكود البرمجي الكامل لبناء المكدس الديناميكي باستخدام القوالب (Templates) من إعداد م.م. أحمد حسام.',
      url: 'subject.html?id=data-structure&track=section&kind=sections&item=' + encodeURIComponent(JSON.stringify(['data-structure', 'section', '6']))
    },
    {
      id: 'notif-ds-lec5-queue',
      isNew: false,
      dateLabel: 'مضاف حديثاً 📌',
      courseId: 'data-structure',
      courseName: 'هياكل البيانات (Data Structures)',
      typeLabel: 'محاضرة 5 + سكشن 5',
      title: 'المحاضرة 5 والسكشن 5: هيكل الطابور (Queue ADT & Circular Queue)',
      desc: 'سلايدات المحاضرة الخامسة الرسمية (Queue & Priority Queues) وسلايدات السكشن الخامس من إعداد م. فاطمة محمود.',
      url: 'subject.html?id=data-structure&track=lecture&kind=lectures&item=' + encodeURIComponent(JSON.stringify(['data-structure', 'lecture', '5']))
    },
    {
      id: 'notif-ds-interactive',
      isNew: false,
      dateLabel: 'مضاف حديثاً 📌',
      courseId: 'data-structure',
      courseName: 'هياكل البيانات (Data Structures)',
      typeLabel: 'بوابة الشرح التفاعلي',
      title: 'الشرح التفاعلي الشامل لمحاضرات المصفوفات، Linked Lists (6 أجزاء)، والـ Recursion',
      desc: 'تتبع بصري للمؤشرات والذاكرة والـ Call Stack خطوة بخطوة مع كويزات تدريبية.',
      url: 'study/ds/index.html'
    },
    {
      id: 'notif-db-lec45-er',
      isNew: false,
      dateLabel: 'مضاف حديثاً 📌',
      courseId: 'database-systems',
      courseName: 'نظم قواعد البيانات (Database Systems)',
      typeLabel: 'محاضرة 4 و 5 + شرح تفاعلي',
      title: 'المحاضرة 4 و 5: نمذجة البيانات ومخططات الكيانات والعلاقات (ER Model)',
      desc: 'سلايدات المحاضرتين 4 و 5 (أ.م.د. نبيل مصطفى - د. أحمد سامي) بالإضافة للشرح التفاعلي الكامل للمحاضرتين 2 و 3.',
      url: 'subject.html?id=database-systems&track=lecture&kind=lectures&item=' + encodeURIComponent(JSON.stringify(['database-systems', 'lecture', '5']))
    },
    {
      id: 'notif-arch-lec5-io',
      isNew: false,
      dateLabel: 'مضاف حديثاً 📌',
      courseId: 'computer-architecture',
      courseName: 'معمارية الحاسوب (Computer Architecture)',
      typeLabel: 'محاضرة 5 + شرح تفاعلي',
      title: 'المحاضرة 5 (External Memory & I/O) والشرح التفاعلي لشابتر 7 (I/O & DMA)',
      desc: 'سلايدات المحاضرة الخامسة الرسمية (أ.د. نبيل لاشين) وبوابة الشرح التفاعلي لفصل الـ Input/Output والـ DMA.',
      url: 'study/arch/chapter-7.html'
    },
    {
      id: 'notif-os-interactive',
      isNew: false,
      dateLabel: 'مضاف حديثاً 📌',
      courseId: 'operating-system',
      courseName: 'نظم التشغيل (Operating Systems)',
      typeLabel: '19 وحدة تفاعلية',
      title: 'المنصة التفاعلية الكاملة لنظم التشغيل (الفصول 1 و 2 و 3)',
      desc: 'شرح تفاعلي بالرسوم المتحركة لـ Dual-Mode، الـ System Calls، والـ Processes & PCB مع 107 سؤال تدريبي.',
      url: 'education-preview/os/index.html'
    }
  ];

  if (!Array.isArray(window.PORTAL_NOTIFICATIONS)) {
    window.PORTAL_NOTIFICATIONS = PORTAL_NOTIFICATIONS;
  }

  function escapeHtml(value) {
    if (window.PortalUI && typeof window.PortalUI.escapeHtml === 'function') {
      return window.PortalUI.escapeHtml(value ?? '');
    }
    return String(value ?? '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  }

  function safeHref(value) {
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
    if (!urlText) return false;
    try {
      const parsed = new URL(urlText, document.baseURI);
      return /^https?:$/.test(parsed.protocol) && parsed.origin !== window.location.origin;
    } catch {
      return false;
    }
  }

  function getNotificationsList() {
    return Array.isArray(window.PORTAL_NOTIFICATIONS) ? window.PORTAL_NOTIFICATIONS : [];
  }

  function getReadNotifIds() {
    try {
      const raw = window.PortalStorage && typeof window.PortalStorage.getItem === 'function'
        ? window.PortalStorage.getItem(READ_NOTIFS_KEY)
        : window.localStorage.getItem(READ_NOTIFS_KEY);
      if (!raw) return new Set();
      const parsed = JSON.parse(raw);
      return new Set(Array.isArray(parsed) ? parsed : []);
    } catch {
      return new Set();
    }
  }

  function saveReadNotifIds(readSet, onStorageError) {
    try {
      const serialized = JSON.stringify([...readSet]);
      if (window.PortalStorage && typeof window.PortalStorage.setItem === 'function') {
        const saved = window.PortalStorage.setItem(READ_NOTIFS_KEY, serialized);
        if (saved === false) throw new Error('unavailable');
      } else {
        window.localStorage.setItem(READ_NOTIFS_KEY, serialized);
      }
      return true;
    } catch {
      if (typeof onStorageError === 'function') onStorageError();
      return false;
    }
  }

  function createNotificationsFeed({ isSubjectPage, course, getPanel, onStorageError, onCloseModal }) {
    let notifScope = 'all';

    function visibleNotifications() {
      const allNotifs = getNotificationsList();
      return notifScope === 'course' && isSubjectPage && course
        ? allNotifs.filter(n => n.courseId === course.id)
        : allNotifs;
    }

    function updateBadges() {
      const readSet = getReadNotifIds();
      const unreadCount = getNotificationsList().filter(n => !readSet.has(n.id)).length;
      document.querySelectorAll('[data-notif-unread-badge]').forEach(el => {
        el.textContent = String(unreadCount);
        el.classList.toggle('is-read', unreadCount === 0);
      });
    }

    function render() {
      const panelNotifications = getPanel();
      if (!panelNotifications) return;
      const readSet = getReadNotifIds();
      const allNotifs = getNotificationsList();
      const filtered = visibleNotifications();

      const listHtml = filtered.map(item => {
        const isUnread = !readSet.has(item.id);
        const safeUrl = safeHref(item.url);
        const linkAttrs = safeUrl
          ? `href="${escapeHtml(safeUrl)}"${isExternalUrl(safeUrl) ? ' target="_blank" rel="noopener noreferrer"' : ''}`
          : 'aria-disabled="true"';
        return `
          <article class="smart-card" data-notif-id="${escapeHtml(item.id)}">
            <div class="smart-card-header">
              <div class="flex flex-wrap items-center gap-2">
                <span class="smart-card-tag ${isUnread ? 'is-new' : ''}">${escapeHtml(isUnread ? `🔔 جديد • ${item.dateLabel ?? ''}` : `✓ مقروء • ${item.dateLabel ?? ''}`)}</span>
                <span class="smart-card-tag">${escapeHtml(item.courseName)}</span>
                <span class="text-xs font-bold text-[var(--text-muted)]">${escapeHtml(item.typeLabel)}</span>
              </div>
              <a ${linkAttrs} class="power-action-link" data-mark-notif-read="${escapeHtml(item.id)}">
                <span>فتح الإضافة الآن ←</span>
              </a>
            </div>
            <h3 class="smart-card-title">${escapeHtml(item.title)}</h3>
            <p class="text-xs text-[var(--text-muted)] leading-relaxed">${escapeHtml(item.desc)}</p>
          </article>
        `;
      }).join('');

      panelNotifications.innerHTML = `
        <div class="smart-card mb-4">
          <div class="smart-card-header">
            <div class="flex flex-wrap items-center gap-2">
              <button type="button" class="power-action-btn ${notifScope === 'all' ? 'is-active-preset' : ''}" data-notif-scope="all">
                <span>كل المواد (${allNotifs.length})</span>
              </button>
              ${isSubjectPage && course ? `
                <button type="button" class="power-action-btn ${notifScope === 'course' ? 'is-active-preset' : ''}" data-notif-scope="course">
                  <span>إضافات ${escapeHtml(course.arabicName)} فقط (${allNotifs.filter(n => n.courseId === course.id).length})</span>
                </button>
              ` : ''}
            </div>
            <button type="button" class="power-action-btn is-submit" id="mark-all-notifs-read">
              <span>✓ تحديد الكل كمقروء</span>
            </button>
          </div>
        </div>
        <div class="space-y-3" id="notifications-feed-list">
          ${listHtml}
        </div>
      `;
    }

    function refresh(isActive) {
      updateBadges();
      if (isActive) render();
    }

    function handleClick(event) {
      const scopeBtn = event.target.closest('[data-notif-scope]');
      if (scopeBtn) {
        notifScope = scopeBtn.dataset.notifScope;
        render();
        return true;
      }

      if (event.target.closest('#mark-all-notifs-read')) {
        const readSet = getReadNotifIds();
        for (const n of visibleNotifications()) readSet.add(n.id);
        saveReadNotifIds(readSet, onStorageError);
        updateBadges();
        render();
        return true;
      }

      const markLink = event.target.closest('[data-mark-notif-read]');
      if (markLink) {
        if (markLink.getAttribute('aria-disabled') === 'true') {
          event.preventDefault();
          return true;
        }
        const readSet = getReadNotifIds();
        readSet.add(markLink.dataset.markNotifRead);
        saveReadNotifIds(readSet, onStorageError);
        updateBadges();
        if (typeof onCloseModal === 'function') onCloseModal();
        return true;
      }

      return false;
    }

    function handleStorage(event, isActive) {
      if (event.key === READ_NOTIFS_KEY || event.key === null) {
        refresh(isActive);
      }
    }

    return {
      READ_NOTIFS_KEY,
      updateBadges,
      render,
      refresh,
      handleClick,
      handleStorage
    };
  }

  window.PortalNotificationsFeed = {
    READ_NOTIFS_KEY,
    create: createNotificationsFeed,
    safeHref,
    isExternalUrl,
    escapeHtml
  };
})();
