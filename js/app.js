/**
 * ==============================================================================
 * منطق الصفحة الرئيسية (Home Page App Logic) مع التخصيص حسب المجموعة والسكشن
 * ==============================================================================
 */

document.addEventListener("DOMContentLoaded", function () {
  const coursesGrid = document.getElementById("courses-grid");
  const searchInput = document.getElementById("search-input");
  const clearSearchBtn = document.getElementById("clear-search");
  const resultsCount = document.getElementById("results-count");
  const noResults = document.getElementById("no-results");
  const filterChips = document.querySelectorAll(".filter-chip");
  const scheduleGrid = document.getElementById("weekly-schedule-grid");
  const scheduleTargetLabel = document.getElementById("schedule-target-label");

  let currentCategory = "all";
  let searchQuery = "";
  let selectedDayKey = null;

  const INTERACTIVE_BADGES = {
    "data-structure": "شرح تفاعلي وبنك أسئلة",
    "computer-architecture": "شرح تفاعلي",
    "computer-graphics": "شرح تفاعلي",
    "database-systems": "شرح تفاعلي",
    "operating-system": "منصة تفاعلية (19 وحدة)",
    "report-writing": "كويزات تدريبية"
  };

  function getCourseProgressPercent(courseId) {
    if (!window.PortalStudyProgress || typeof window.PortalStudyProgress.getCourseSummary !== "function") {
      return 0;
    }
    const summary = window.PortalStudyProgress.getCourseSummary(courseId);
    return Math.max(0, Math.min(100, Number(summary?.percent) || 0));
  }

  function createCourseCard(course, index) {
    const display = window.PortalPresentation.course(course);
    const staff = window.StudentProfile.getCourseStaff(course.id);
    const sections = window.StudentProfile.filterItemsForTa(course.sections || [], "my-ta", staff.ta);
    const assignments = window.StudentProfile.filterItemsForTa(course.assignments || [], "my-ta", staff.ta, true);
    const lecturesCount = (course.lectures || []).length;
    const pct = getCourseProgressPercent(course.id);
    const radius = 17;
    const circumference = (2 * Math.PI * radius).toFixed(2);
    const dashOffset = (2 * Math.PI * radius * (1 - pct / 100)).toFixed(2);
    const featureLabel = INTERACTIVE_BADGES[course.id] || "";
    const delay = Math.min(index * 55, 280);

    return `<article class="a1-course glass-panel kernal-reveal" style="--reveal-delay:${delay}ms" data-course-id="${course.id}">
      <a class="a1-course-link" href="subject.html?id=${course.id}&track=lecture" aria-label="فتح ${display.name}">
        <div class="kernal-card-top">
          <div class="kernal-card-meta-start">
            <span class="a1-course-icon"><i data-lucide="${display.icon}" aria-hidden="true"></i></span>
            <bdi class="a1-course-code" lang="en">${course.code}</bdi>
          </div>
          <div class="kernal-ring-wrap" data-course-ring role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}" aria-label="نسبة إنجاز ${display.name}">
            <svg class="kernal-ring-svg" viewBox="0 0 44 44" aria-hidden="true">
              <circle class="kernal-ring-track" cx="22" cy="22" r="${radius}"></circle>
              <circle class="kernal-ring-fill" data-course-ring-fill cx="22" cy="22" r="${radius}" stroke-dasharray="${circumference}" stroke-dashoffset="${dashOffset}"></circle>
            </svg>
            <span class="kernal-ring-pct" data-course-ring-pct>${pct}%</span>
          </div>
        </div>
        <div class="a1-course-title">
          <h3 lang="en" dir="ltr">${display.name}</h3>
          <p>${course.arabicName}</p>
        </div>
        <div class="a1-course-counts">
          <span>${lecturesCount} محاضرة</span>
          <span>${sections.length} سكشن</span>
          ${featureLabel ? `<span class="is-feature-pill">${featureLabel}</span>` : ""}
        </div>
        <span class="a1-course-enter">افتح المادة <i data-lucide="arrow-left" aria-hidden="true"></i></span>
      </a>
      ${assignments.length ? `<a class="a1-assignment-link" href="subject.html?id=${course.id}&track=section#assignments-section-panel">${assignments.length} تكليف لسكشنك</a>` : ""}
    </article>`;
  }

  // تصفية ورندر البطاقات
  function renderCourses() {
    if (!window.COURSES_DATA || !coursesGrid) return;

    const filtered = window.COURSES_DATA.filter((course) => {
      let matchesCategory = true;
      if (currentCategory === "CS") {
        matchesCategory = course.category.includes("CS") || course.category.includes("حاسب");
      } else if (currentCategory === "IS") {
        matchesCategory = course.category.includes("IS") || course.category.includes("نظم");
      } else if (currentCategory === "General") {
        matchesCategory = course.category.includes("عامة") || course.category.includes("مهارات");
      }

      const query = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !query ||
        course.name.toLowerCase().includes(query) ||
        window.PortalPresentation.course(course).name.toLowerCase().includes(query) ||
        course.arabicName.toLowerCase().includes(query) ||
        course.code.toLowerCase().includes(query) ||
        course.shortDesc.toLowerCase().includes(query) ||
        (course.lectures && course.lectures.some((l) => l.title.toLowerCase().includes(query) || l.arabicTitle.includes(query)));

      return matchesCategory && matchesSearch;
    });

    if (filtered.length === 0) {
      coursesGrid.innerHTML = "";
      noResults.classList.remove("hidden");
      resultsCount.textContent = "0 مواد";
    } else {
      noResults.classList.add("hidden");
      coursesGrid.innerHTML = filtered.map((c, idx) => createCourseCard(c, idx)).join("");
      resultsCount.textContent = `${filtered.length} مواد متاحة`;
    }

    window.PortalUI.icons(coursesGrid);
    window.dispatchEvent(new CustomEvent("kernal:courses-rendered"));
  }

  function parseStartMinutes(timeStr) {
    if (!timeStr) return 0;
    const match = String(timeStr).match(/(\d{1,2})(?::(\d{2}))?/);
    if (!match) return 0;
    let h = parseInt(match[1], 10);
    const m = parseInt(match[2] || "0", 10);
    if (h >= 1 && h <= 7) h += 12;
    return h * 60 + m;
  }

  function findNextUpcomingClass(activeDays) {
    if (!activeDays.length) return null;
    const dayNameToJsDay = {
      "الأحد": 0,
      "الإثنين": 1,
      "الاثنين": 1,
      "الثلاثاء": 2,
      "الأربعاء": 3,
      "الخميس": 4,
      "الجمعة": 5,
      "السبت": 6
    };
    const now = new Date();
    const todayJs = now.getDay();
    const nowMinutes = now.getHours() * 60 + now.getMinutes();

    let best = null;
    let bestDelta = Infinity;

    for (const day of activeDays) {
      const targetJs = dayNameToJsDay[day.name];
      if (targetJs === undefined) continue;
      for (const item of day.items) {
        const startMin = parseStartMinutes(item.time);
        let dayOffset = (targetJs - todayJs + 7) % 7;
        if (dayOffset === 0 && startMin + 90 < nowMinutes) {
          dayOffset = 7;
        }
        const delta = dayOffset * 1440 + (startMin - nowMinutes);
        if (delta < bestDelta) {
          bestDelta = delta;
          best = { day, item, isToday: dayOffset === 0 };
        }
      }
    }
    return best || { day: activeDays[0], item: activeDays[0].items[0], isToday: false };
  }

  // رندر جدول المواعيد الأسبوعي (الموعد القادم + تبويبات الأيام النشطة فقط)
  function renderWeeklySchedule() {
    if (!scheduleGrid || !window.StudentProfile) return;

    const profile = window.StudentProfile.get();
    if (scheduleTargetLabel) {
      scheduleTargetLabel.textContent = `مجموعة ${profile.group} • سكشن ${profile.section}`;
    }

    const weeklyDays = window.StudentProfile.getWeeklySchedule();
    const activeDays = weeklyDays.filter((day) => day.items && day.items.length > 0);

    let notice = document.getElementById("schedule-data-notice");
    if (!notice) {
      notice = document.createElement("p");
      notice.id = "schedule-data-notice";
      notice.className = "mb-4 rounded-xl border border-amber-500/30 p-3 text-xs text-[var(--text-main)]";
      notice.setAttribute("role", "status");
      scheduleGrid.before(notice);
    }
    notice.hidden = window.StudentProfile.getUnconfirmedScheduleEntries().length === 0;
    notice.textContent = "بعض مواعيد هذا السكشن قيد التأكيد. راجع جدول الكلية قبل الاعتماد على الجدول المعروض.";

    // 1. الموعد القادم لمجموعتك
    let nextBanner = document.getElementById("kernal-next-class-banner");
    if (!nextBanner) {
      nextBanner = document.createElement("div");
      nextBanner.id = "kernal-next-class-banner";
      scheduleGrid.before(nextBanner);
    }

    const upcoming = findNextUpcomingClass(activeDays);
    if (upcoming) {
      const item = upcoming.item;
      const isLecture = item.type === "lecture";
      const courseTitle = window.PortalPresentation.byCode(item.code)?.name || item.courseName;
      nextBanner.hidden = false;
      nextBanner.className = "kernal-next-class";
      nextBanner.innerHTML = `
        <div class="kernal-next-class-main">
          <span class="kernal-next-class-icon" aria-hidden="true">
            <i data-lucide="${isLecture ? "graduation-cap" : "book-open"}"></i>
          </span>
          <div>
            <span class="kernal-next-class-kicker">
              ${upcoming.isToday ? "الموعد القادم اليوم" : `الموعد القادم • يوم ${upcoming.day.name}`}
            </span>
            <h3 class="kernal-next-class-title"><bdi lang="en">${courseTitle}</bdi></h3>
            <p class="kernal-next-class-sub">${item.arabicName} • ${item.instructor}</p>
          </div>
        </div>
        <div class="kernal-next-class-meta">
          <span class="kernal-next-pill"><i data-lucide="clock" aria-hidden="true"></i><bdi>${item.time}</bdi></span>
          <span class="kernal-next-pill"><i data-lucide="map-pin" aria-hidden="true"></i><bdi>${item.place}</bdi></span>
        </div>
      `;
      window.PortalUI.icons(nextBanner);
    } else {
      nextBanner.hidden = true;
      nextBanner.innerHTML = "";
    }

    // 2. تبويبات الأيام النشطة فقط
    let tabsBar = document.getElementById("kernal-day-tabs");
    if (!tabsBar) {
      tabsBar = document.createElement("div");
      tabsBar.id = "kernal-day-tabs";
      tabsBar.className = "kernal-day-tabs";
      tabsBar.setAttribute("role", "tablist");
      tabsBar.setAttribute("aria-label", "أيام الدراسة في الجدول");
      scheduleGrid.before(tabsBar);
    }

    if (activeDays.length === 0) {
      tabsBar.hidden = true;
      scheduleGrid.className = "kernal-schedule-list";
      scheduleGrid.innerHTML = `<div class="studio-empty"><i data-lucide="coffee" aria-hidden="true"></i><h3>لا توجد مواعيد مسجلة حالياً</h3><p>جرّب اختيار مجموعة أو سكشن آخر من زر التغيير بالأعلى.</p></div>`;
      window.PortalUI.icons(scheduleGrid);
      return;
    }

    if (!selectedDayKey || !activeDays.some((d) => d.name === selectedDayKey)) {
      selectedDayKey = upcoming ? upcoming.day.name : activeDays[0].name;
    }

    tabsBar.hidden = false;
    tabsBar.innerHTML = activeDays.map((day) => {
      const isSelected = day.name === selectedDayKey;
      return `<button type="button" role="tab" class="kernal-day-tab" data-schedule-day="${day.name}" aria-selected="${isSelected ? "true" : "false"}">
        <span>${day.name}</span>
        <span class="kernal-day-tab-count">${day.items.length}</span>
      </button>`;
    }).join("");

    function renderSelectedDay() {
      const currentDay = activeDays.find((d) => d.name === selectedDayKey) || activeDays[0];
      scheduleGrid.className = "kernal-schedule-list";
      scheduleGrid.innerHTML = currentDay.items.map((item) => {
        const isLecture = item.type === "lecture";
        const courseTitle = window.PortalPresentation.byCode(item.code)?.name || item.courseName;
        return `
          <article class="kernal-sched-card ${isLecture ? "is-lecture" : "is-section"}" aria-label="${item.typeLabel} ${courseTitle}">
            <div class="kernal-sched-card-top">
              <span class="kernal-sched-type ${isLecture ? "is-lecture" : "is-section"}">
                <i data-lucide="${isLecture ? "graduation-cap" : "book-open"}" class="w-3.5 h-3.5" aria-hidden="true"></i>
                <span>${item.typeLabel}</span>
              </span>
              <span class="kernal-sched-time">
                <i data-lucide="clock" class="w-3.5 h-3.5" aria-hidden="true"></i>
                <bdi>${item.time}</bdi>
              </span>
            </div>
            <div class="kernal-sched-body">
              <h4><bdi lang="en">${courseTitle}</bdi></h4>
              <small>${item.arabicName}</small>
            </div>
            <div class="kernal-sched-footer">
              <span title="${item.instructor}">
                <i data-lucide="${isLecture ? "graduation-cap" : "user"}" aria-hidden="true"></i>
                <span>${item.instructor}</span>
              </span>
              <span>
                <i data-lucide="map-pin" aria-hidden="true"></i>
                <bdi>${item.place}</bdi>
              </span>
            </div>
          </article>
        `;
      }).join("");
      window.PortalUI.icons(scheduleGrid);
    }

    tabsBar.querySelectorAll("[data-schedule-day]").forEach((btn) => {
      btn.addEventListener("click", function () {
        selectedDayKey = this.getAttribute("data-schedule-day");
        tabsBar.querySelectorAll("[data-schedule-day]").forEach((b) => {
          b.setAttribute("aria-selected", b === btn ? "true" : "false");
        });
        renderSelectedDay();
      });
    });

    renderSelectedDay();
  }

  // أحداث البحث
  if (searchInput) {
    searchInput.addEventListener("input", function (e) {
      searchQuery = e.target.value;
      if (clearSearchBtn) {
        if (searchQuery.length > 0) {
          clearSearchBtn.classList.remove("hidden");
        } else {
          clearSearchBtn.classList.add("hidden");
        }
      }
      renderCourses();
    });
  }

  if (clearSearchBtn) {
    clearSearchBtn.addEventListener("click", function () {
      searchInput.value = "";
      searchQuery = "";
      clearSearchBtn.classList.add("hidden");
      renderCourses();
      searchInput.focus();
    });
  }

  // أزرار الفلترة
  filterChips.forEach((chip) => {
    chip.addEventListener("click", function () {
      filterChips.forEach((c) => {
        c.classList.remove("active-chip", "bg-indigo-600", "text-white", "border-indigo-600");
      });
      this.classList.add("active-chip");
      currentCategory = this.getAttribute("data-filter");
      renderCourses();
    });
  });

  // الاستماع لتغيير بيانات الطالب (المجموعة والسكشن) لإعادة رندر البطاقات والجدول فوراً
  window.addEventListener("studentProfileChanged", function () {
    selectedDayKey = null;
    renderCourses();
    renderWeeklySchedule();
  });

  // الرندر الأولي
  renderCourses();
  renderWeeklySchedule();
});
