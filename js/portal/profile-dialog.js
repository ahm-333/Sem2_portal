/* The student chooses a group and a section; the timetable follows. */
(function () {
  'use strict';

  const portal = window.KernalPortal;
  const {one, icon, dialog, view} = portal;
  const profile = window.StudentProfile;
  const {groups} = window.SCHEDULE_CONFIG;

  function radio(name, value, isChecked) {
    return `<label><input type="radio" name="${name}" value="${value}" ${isChecked ? 'checked' : ''}><span dir="ltr">${value}</span></label>`;
  }

  // Each group has its own sections; the first one is chosen when the current section is not among them.
  function sectionRadios(group, current) {
    const {sections} = groups[group];
    const chosen = sections.includes(current) ? current : sections[0];
    return sections.map(section => radio('section', section, section === chosen)).join('');
  }

  function show() {
    const {group, section} = profile.get();
    dialog.open('profile', 'مجموعتك وسكشنك', `<form id="student">
      <div class="profile-intro">
        <span class="profile-emblem" aria-hidden="true">${icon('calendar-days')}</span>
        <div><small lang="en" dir="ltr">KERNAL · TIMETABLE</small>
          <p>اختار مجموعتك، وبعدها السكشن. هنظبط جدولك على اختيارك.</p></div>
      </div>
      <fieldset><legend><bdi class="profile-step">01</bdi> المجموعة</legend><div class="select-grid">
        ${Object.keys(groups).map(name => radio('group', name, name === group)).join('')}
      </div></fieldset>
      <fieldset><legend><bdi class="profile-step">02</bdi> السكشن</legend><div class="select-grid sections">
        ${sectionRadios(group, section)}
      </div></fieldset>
      <div class="dialog-footer">
        <button type="submit" class="btn primary">${icon('check')}حفظ الاختيار</button>
        <button type="button" data-action="close" class="btn quiet">إلغاء</button>
      </div>
      <details class="profile-shortcuts"><summary>${icon('layout-grid')} أدوات المنصّة</summary>
      <div class="profile-tools" aria-label="أدوات المنصة">
        <button type="button" data-action="notifications">${icon('bell')}آخر الإضافات<span data-notif-unread-badge></span></button>
        <button type="button" data-action="timer">${icon('timer')}مؤقّت المذاكرة</button>
        <button type="button" data-action="backup">${icon('save')}النسخة الاحتياطية</button>
        <button type="button" data-action="finder">${icon('search')}بحث في المحتوى</button>
        ${view.course ? `<button type="button" data-action="course-tools">${icon('book-open')}أدوات المادة</button>` : ''}
        <button type="button" data-action="print">${icon('printer')}طباعة الصفحة</button>
      </div></details>
    </form>`);
    portal.news.showUnreadCount();
  }
  portal.onClick('[data-action="profile"]', show);

  dialog.element.addEventListener('change', ({target}) => {
    if (target.name === 'group') {
      const current = Number(one('input[name="section"]:checked', dialog.element)?.value);
      one('.sections', dialog.element).innerHTML = sectionRadios(target.value, current);
    }
  });

  dialog.element.addEventListener('submit', event => {
    if (event.target.id !== 'student') return;
    event.preventDefault();
    const answers = new FormData(event.target);
    dialog.close();
    const isSaved = profile.set(answers.get('group'), Number(answers.get('section')));
    if (isSaved) dialog.say('اتحدّث جدولك.');
    else dialog.warnAboutStorage();
    one('[data-action="profile"]')?.focus({preventScroll: true});
  });
})();
