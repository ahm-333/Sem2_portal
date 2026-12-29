/* Dialogs of a course: choosing another one, its lecturer and times, the student's progress, its tools and its study guide. */
(function () {
  'use strict';

  const portal = window.KernalPortal;
  const {icon, iconButton, escape, withHours, courses, content, dialog, view} = portal;

  const isGraphics = () => view.course.id === 'computer-graphics';

  function toolButton(action, iconName, name) {
    return `<button type="button" data-action="${action}">${icon(iconName)}<span>${name}</span>${icon('chevron-left')}</button>`;
  }

  function chooseCourse() {
    dialog.open('switch', 'اختار المادة', `
      <div class="course-choices">
        ${courses.list.map(course => `<a class="tinted ${course === view.course ? 'current' : ''}" style="${courses.colours(course)}" href="${courses.address(course)}" data-choose="${course.id}">
          ${courses.picture(course)}<span lang="en" dir="ltr">${escape(courses.name(course))}</span>${icon(course === view.course ? 'check' : 'chevron-left')}
        </a>`).join('')}
      </div>
      <div class="course-preferences">
        ${portal.header.profileButton()}${window.PortalModeButton.markup()}
        ${iconButton('timer', 'timer', 'مؤقّت المذاكرة')}
        ${iconButton('finder', 'search', 'بحث في المواد')}
      </div>
      <div class="profile-tools">
        <button type="button" data-action="course-tools">${icon('sliders-horizontal')}أدوات المادة</button>
        <button type="button" data-action="print">${icon('printer')}طباعة</button>
      </div>`);
  }

  function showStaff() {
    const {group, section, doctor, lectureTime, lectureHall, classes} = window.StudentProfile.getCourseStaff(view.course.id);
    dialog.open('staff', 'مواعيد المادة', `<div class="staff-sheet tinted" style="${courses.colours(view.course)}">
      <h3 dir="ltr">${escape(courses.name(view.course))}</h3>
      <div class="time-unit">
        <strong>${icon('book-open')}المحاضرة · <bdi>${group}</bdi></strong>
        <span>${escape(doctor)}</span>
        <span>${withHours(lectureTime)}</span>
        <span>${escape(lectureHall)}</span>
      </div>
      ${classes.map(({ta, slot, room}) => `<div class="time-unit">
        <strong>${icon('notebook-pen')}سكشن ${section}</strong>
        <span>${escape(ta)}</span>
        <span>${withHours(slot)}</span>
        <span>${escape(room)}</span>
      </div>`).join('')}
      ${portal.schedulePage.unconfirmedNotice()}
      <div class="dialog-footer">
        <button type="button" class="btn quiet" data-action="profile">${icon('settings-2')}تغيير المجموعة</button>
        <a href="#schedule" class="btn primary">الجدول الكامل${icon('arrow-left')}</a>
      </div>
    </div>`);
  }

  function showProgress() {
    const {completed, total} = portal.progress.ofCourse(view.course);
    dialog.open('progress', 'تقدّمك في المادة', `
      <p>النسبة بتوضح كام محاضرة خلّصتها من المحاضرات الظاهرة في المادة.</p>
      <div class="stats-list">
        <p>المحاضرات المكتملة: ${completed} من ${total}</p>
      </div>
      <p class="fineprint">تقدّمك محفوظ محليًا في المتصفح ده. تقدر تحفظ نسخة من قائمة المجموعة.</p>
      <div class="dialog-footer"><button type="button" class="btn primary" data-action="close">تمام</button></div>`);
  }

  function showTools() {
    dialog.open('course-tools', 'أدوات المادة', `<div class="notes-actions">
      ${isGraphics() ? toolButton('guide', 'book-open-text', 'دليل المذاكرة') : ''}
      ${content.shows(view.course, 'quizzes') ? toolButton('midterm', 'clipboard-list', 'محاكي الميدتيرم') : ''}
      ${isGraphics() ? toolButton('expected', 'list-checks', 'الأسئلة المتوقعة والمسائل المحلولة') : ''}
      ${toolButton('staff', 'calendar-days', 'المحاضر ومواعيد السكشن')}
      ${toolButton('timer', 'timer', 'مؤقّت المذاكرة')}
      ${toolButton('share', 'external-link', 'نسخ رابط المادة')}
      ${toolButton('print', 'printer', 'طباعة')}
    </div>`);
  }

  // The study guide is written for Computer Graphics.
  function showGuide(id = window.STUDY_GUIDE[0].id) {
    const guide = window.STUDY_GUIDE.find(way => way.id === id);
    dialog.open('guide', 'دليل المذاكرة', `<div class="guide-steps tinted" style="${courses.colours(view.course)}">
      <div class="finding-tabs">
        ${window.STUDY_GUIDE.map(way => `<button type="button" data-guide-choice="${way.id}" aria-pressed="${way === guide}">${way.name}</button>`).join('')}
      </div>
      <h3>${guide.title}</h3><p>${guide.intro}</p>
      <ol>${guide.steps.map(({title, text, link}) => `<li>
        <h4>${title}</h4><p>${text}</p>
        ${link ? `<a class="inline text-button" href="subject.html?id=${view.course.id}&amp;${escape(link.query)}">${link.name} ${icon('arrow-left')}</a>` : ''}
      </li>`).join('')}</ol>
    </div>`);
  }

  portal.onClick('[data-action="switch-course"]', chooseCourse);
  portal.onClick('[data-choose]', dialog.close);
  portal.onClick('[data-kn-staff], [data-action="staff"]', showStaff);
  portal.onClick('[data-kn-progress]', showProgress);
  portal.onClick('[data-action="course-tools"]', showTools);
  portal.onClick('[data-action="guide"]', () => showGuide());
  portal.onClick('[data-guide-choice]', ({dataset}) => showGuide(dataset.guideChoice));
})();
