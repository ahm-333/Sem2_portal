/* The timetable page, and the next class, which the home and study pages show too. */
(function () {
  'use strict';

  const portal = window.KernalPortal;
  const {one, all, escape, icon, fact, courses, view} = portal;
  const profile = window.StudentProfile;

  const WEEK = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];

  const daysWithClasses = () => profile.getWeeklySchedule().filter(({items}) => items.length);

  // The faculty's clock, wherever the student is.
  function cairoNow() {
    const parts = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Africa/Cairo', hour12: false, year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric'
    }).formatToParts(new Date());
    const {year, month, day, hour, minute} = Object.fromEntries(parts.map(({type, value}) => [type, Number(value)]));
    return new Date(year, month - 1, day, hour % 24, minute);
  }

  const hoursIn = text => String(text).match(/\d{1,2}:\d\d/g) || [];

  function hoursText(text) {
    const hours = hoursIn(text);
    return hours.length === 2 ? hours.join(' – ') : text;
  }

  // The class that is on now, or the one that comes first: {day, item, date, daysAhead, isNow}.
  function nextClass() {
    const now = cairoNow();
    const minuteNow = now.getHours() * 60 + now.getMinutes();
    let nearest = null;
    for (const day of daysWithClasses()) {
      for (const item of day.items) {
        const [start, end = start + 90] = hoursIn(item.time).map(profile.startMinutes);
        if (!Number.isFinite(start)) continue;
        let daysAhead = (WEEK.indexOf(day.key) - now.getDay() + 7) % 7;
        if (daysAhead === 0 && end <= minuteNow) daysAhead = 7;
        const wait = daysAhead * 24 * 60 + start - minuteNow;
        if (nearest && wait >= nearest.wait) continue;
        const date = new Date(now);
        date.setDate(now.getDate() + daysAhead);
        nearest = {day, item, date, daysAhead, wait, isNow: daysAhead === 0 && minuteNow >= start};
      }
    }
    return nearest;
  }

  // Some classes of the official timetable are not confirmed yet, and are named here instead of being shown as facts.
  function unconfirmedNotice() {
    if (!profile.getUnconfirmedScheduleEntries().length) return '';
    return `<p role="status" class="notice">${icon('circle-alert')}بعض مواعيد هذا السكشن قيد التأكيد. راجع جدول الكلية قبل الاعتماد على الجدول المعروض.</p>`;
  }

  /* The card of the next class */

  function nextClassCard() {
    const next = nextClass();
    const heading = `<div class="apart next-head">
      <h2>${icon('calendar-clock')}${next?.isNow ? 'دلوقتي في جدولك' : 'موعدك الجاي'}</h2>
    </div>`;
    if (!next) return `<aside class="next sheet">${heading}<p class="next-empty">مفيش مواعيد متاحة للسكشن ده.</p>${unconfirmedNotice()}</aside>`;
    const {item, date, day} = next;
    const course = courses.byCode(item.code);
    return `<aside class="next sheet">
      ${heading}
      <div class="next-body tinted" style="${courses.colours(course)}">
        <div class="date-page"><span>${day.name}</span><strong>${date.getDate()}</strong><small>${date.toLocaleDateString('ar-EG', {month: 'long'})}</small></div>
        <div class="next-detail">
          <div class="session-line"><span class="chip">${item.typeLabel}</span><bdi>${item.code}</bdi></div>
          <h3><a href="${courses.address(course)}"><bdi lang="en" dir="ltr">${escape(courses.name(course))}</bdi></a></h3>
          <span class="meta">${icon('clock-3')}<bdi dir="ltr">${escape(hoursText(item.time))}</bdi></span>
        </div>
      </div>
      <div class="next-foot">${fact('map-pin', item.place)}${fact('user-round', item.instructor)}</div>
      ${unconfirmedNotice()}
    </aside>`;
  }

  // One line for the study page.
  function nextClassLink() {
    const next = nextClass();
    if (!next) return `<a class="upcoming" href="#schedule">${icon('calendar-clock')}الجدول الأسبوعي ${icon('arrow-left')}</a>`;
    const {day, item, daysAhead, isNow} = next;
    const when = isNow ? 'دلوقتي' : ['النهارده', 'بكرة'][daysAhead] || day.name;
    return `<a class="upcoming" href="#schedule" data-next-day="${day.key}">
      ${icon('calendar-clock')}
      <b>${when}</b><span>${item.type === 'section' ? 'سكشن' : 'محاضرة'} <bdi lang="en" dir="ltr">${escape(courses.name(courses.byCode(item.code)))}</bdi></span>
      <bdi dir="ltr">${hoursText(item.time)}</bdi>${icon('chevron-left')}
    </a>`;
  }

  // A calendar page for the home page.
  function nextClassBrief() {
    const next = nextClass();
    if (!next) return `<div class="brief-empty">${icon('calendar-days')}مفيش مواعيد متاحة لسكشنك حاليًا.</div>`;
    const {day, item, date, daysAhead, isNow} = next;
    const course = courses.byCode(item.code);
    const month = date.toLocaleDateString('ar-EG', {month: 'long'});
    const when = isNow ? 'دلوقتي' : ['النهارده', 'بكرة'][daysAhead];
    return `<div class="brief-info">
      <div class="brief-calendar" aria-label="${escape(day.name)} ${date.getDate()} ${month}">
        <i></i><i></i><b>${escape(day.name)}</b><strong>${date.getDate()}</strong><span>${month}</span>
      </div>
      <div class="brief-copy">
        <div class="brief-kicker">${escape(item.typeLabel)}${when ? ` · ${when}` : ''}</div>
        <a class="brief-subject" href="${courses.address(course, item.type === 'section' ? 'lab' : 'files')}"><bdi dir="ltr" lang="en">${escape(courses.name(course))}</bdi></a>
        <div class="brief-location">${icon('clock-3')}<bdi dir="ltr">${escape(hoursText(item.time))}</bdi></div>
        <div class="brief-location">${icon('map-pin')}<bdi>${escape(item.place)}</bdi></div>
      </div>
    </div>`;
  }

  /* The week */

  function classRows(day) {
    return day.items.map(item => {
      const course = courses.byCode(item.code);
      return `<div class="schedule-item tinted" style="${courses.colours(course)}">
        <a href="${courses.address(course)}" class="subject-name"><bdi lang="en" dir="ltr">${escape(courses.name(course))}</bdi></a>
        <span class="session-kind">${item.typeLabel}</span>
        <span class="meta time">${icon('clock-3')}<bdi dir="ltr">${escape(hoursText(item.time))}</bdi></span>
        ${fact('map-pin', item.place)}${fact('user-round', item.instructor)}
      </div>`;
    }).join('');
  }

  // The screen shows one day; paper gets all of them.
  function timetable() {
    const days = daysWithClasses();
    if (!days.some(({key}) => key === view.day)) view.day = nextClass()?.day.key || '';
    const shown = days.find(({key}) => key === view.day);
    return `<section id="week-overview" class="week block" aria-labelledby="schedule-title">
      <div class="section-head">
        <div class="section-title"><h2 id="schedule-title">جدولك الأسبوعي</h2></div>
        <div class="tools">
          <button type="button" class="btn quiet edit-group" data-action="profile">${icon('graduation-cap')}<span>${portal.header.profileText()}</span>${icon('chevron-down')}</button>
          <button type="button" class="btn quiet print" data-action="print" aria-label="طباعة الجدول">${icon('printer')}<span>طباعة</span></button>
        </div>
      </div>
      <div class="sheet sessions">
        <div class="days" role="group" aria-label="اختر اليوم">
          ${days.map(day => `<button type="button" class="day" data-day="${day.key}" aria-pressed="${day === shown}">${day.name}</button>`).join('')}
        </div>
        ${unconfirmedNotice()}
        <div class="schedule-list" aria-live="polite">${shown ? classRows(shown) : ''}</div>
        <div class="print-days"><h2>مجموعة ${portal.header.profileText()}</h2>${days.map(day => `<div class="print-day"><h3>${day.name}</h3>${classRows(day)}</div>`).join('')}</div>
      </div>
    </section>`;
  }

  portal.onClick('[data-day]', ({dataset}) => {
    view.day = dataset.day;
    for (const button of all('[data-day]')) button.setAttribute('aria-pressed', String(button.dataset.day === view.day));
    one('.schedule-list').innerHTML = classRows(daysWithClasses().find(({key}) => key === view.day));
  });
  portal.onClick('[data-next-day]', ({dataset}) => { view.day = dataset.nextDay; });

  portal.schedulePage = {
    title: () => 'كيرنال | جدولك الأسبوعي',
    draw: () => `<div class="schedule-page">
      <div class="week-intro">
        <div class="week-label">
          <a href="#courses" class="inline text-button">${icon('arrow-right')}المواد الدراسية</a>
          <h1>مواعيد الأسبوع</h1>
          <p>مجموعة ${portal.header.profileText()}</p>
        </div>
        ${nextClassCard()}
      </div>
      ${timetable()}
    </div>`,
    // Every minute, unless the student is using the card.
    refreshClock() {
      const card = one('.next');
      if (!card.contains(document.activeElement)) card.outerHTML = nextClassCard();
    },
    today: cairoNow,
    nextClass,
    nextClassBrief,
    nextClassLink,
    unconfirmedNotice
  };
})();
