/* The student's group and section, with the timetable, lecturers and section files that follow from them. */
(function (root) {
  'use strict';

  const KEY = 'sem2_student_profile';
  const CHANGED = 'studentProfileChanged';
  const DAYS = {sat: 'السبت', sun: 'الأحد', mon: 'الاثنين', tue: 'الثلاثاء', wed: 'الأربعاء', thu: 'الخميس'};
  const {groups, doctorsByGroup, tasBySection} = root.SCHEDULE_CONFIG;
  const storage = root.PortalStorage;

  // A missing or unreadable choice becomes the first group and its first section.
  function normalize(value) {
    const group = Object.hasOwn(groups, value?.group) ? value.group : 'B1';
    const {sections} = groups[group];
    const section = Number(value?.section);
    return {group, section: sections.includes(section) ? section : sections[0]};
  }

  function get() {
    try {
      return normalize(JSON.parse(storage.getItem(KEY)));
    } catch {
      return normalize();
    }
  }

  function set(group, section) {
    const profile = normalize({group, section});
    const isSaved = storage.setItem(KEY, JSON.stringify(profile));
    root.dispatchEvent(new CustomEvent(CHANGED, {detail: profile}));
    return isSaved;
  }

  // The faculty writes afternoon hours without 12-hour marks: 1:45 is 13:45.
  function startMinutes(time) {
    const [, hour, minutes] = String(time).match(/(\d{1,2}):(\d{2})/) || [];
    if (hour === undefined) return Number.MAX_SAFE_INTEGER;
    return (Number(hour) < 8 ? Number(hour) + 12 : Number(hour)) * 60 + Number(minutes);
  }

  // A course can have one class, a list of them, or an extra record named "<course>-2" until it is confirmed.
  function sectionClasses(courseId, section) {
    const records = tasBySection[section] || {};
    const classes = [records[courseId] || []].flat();
    const extra = records[`${courseId}-2`];
    const isRepeated = classes.some(({slot}) => slot === extra?.slot);
    return extra && !isRepeated ? [...classes, extra] : classes;
  }

  // Who teaches the course to this student. Report Writing, for example, has no sections.
  function getCourseStaff(courseId) {
    const {group, section} = get();
    const lecture = doctorsByGroup[courseId]?.[group];
    const classes = sectionClasses(courseId, section);
    return {
      group,
      section,
      doctor: lecture?.doctor || 'بيانات المحاضر غير متوفرة',
      lectureTime: lecture?.time || 'موعد المحاضرة غير متوفر',
      lectureHall: lecture?.hall || 'القاعة غير متوفرة',
      assistant: classes[0]?.ta || '',
      classes
    };
  }

  // The timetable and the files write the same person with different titles and spelling.
  function plainName(name) {
    return name
      .replace(/أ\.د\.|م\.م\.|[مد]\.|مهندسة?|دكتورة?/g, '')
      .replace(/[أإآ]/g, 'ا')
      .replace(/ة/g, 'ه')
      .replace(/ى/g, 'ي')
      .replace(/[\u064B-\u065F\u0670]/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  // The part of each assistant's name that nobody else has, for names that are written in different lengths.
  const DISTINCT_NAMES = ['تقي', 'امل', 'شاهده', 'حسام', 'شكري', 'هاجر', 'فاطمه', 'شيماء', 'ميرنا', 'صومع', 'حسن', 'ايه', 'رحمه'];

  function isSameAssistant(first, second) {
    if (!second) return false;
    const [a, b] = [plainName(first), plainName(second)];
    return a.includes(b) || b.includes(a) || DISTINCT_NAMES.some(name => a.includes(name) && b.includes(name));
  }

  // Section files and assignments for this student: their own assistant's, and those that name nobody.
  function ownSectionItems(courseId, items = []) {
    const {assistant} = getCourseStaff(courseId);
    return items.filter(({ta}) => !ta || isSameAssistant(ta, assistant));
  }

  function getUnconfirmedScheduleEntries(section = get().section) {
    const courseIds = root.COURSES_DATA.map(course => course.id);
    return Object.entries(tasBySection[section] || {})
      .filter(([key]) => !courseIds.includes(key))
      .map(([sourceKey, record]) => ({section: Number(section), sourceKey, ...record}));
  }

  function getWeeklySchedule() {
    const {group, section} = get();
    const days = Object.entries(DAYS).map(([key, name]) => ({key, name, items: []}));

    function add(course, type, when, place, instructor) {
      const day = days.find(({name}) => when.includes(name));
      if (!day) return;
      day.items.push({
        type,
        typeLabel: type === 'lecture' ? 'محاضرة نظري' : 'سكشن عملي',
        courseName: course.name,
        arabicName: course.arabicName,
        code: course.code,
        time: when.replace(/.*•\s*/, ''),
        place,
        instructor
      });
    }

    for (const course of root.COURSES_DATA) {
      const lecture = doctorsByGroup[course.id]?.[group];
      if (lecture) add(course, 'lecture', lecture.time, lecture.hall, lecture.doctor);
      for (const {slot, room, ta} of sectionClasses(course.id, section)) add(course, 'section', slot, room, ta);
    }
    for (const day of days) day.items.sort((a, b) => startMinutes(a.time) - startMinutes(b.time));
    return days;
  }

  // Another tab, or the browser's back button, can bring a different saved choice to this page.
  let shown = JSON.stringify(get());
  function announceOutsideChange() {
    const current = get();
    if (JSON.stringify(current) !== shown) root.dispatchEvent(new CustomEvent(CHANGED, {detail: current}));
  }
  root.addEventListener(CHANGED, () => { shown = JSON.stringify(get()); });
  root.addEventListener('storage', event => {
    if (event.key === null || event.key === KEY) announceOutsideChange();
  });
  root.addEventListener('pageshow', event => {
    if (event.persisted) announceOutsideChange();
  });

  root.StudentProfile = {
    get,
    set,
    startMinutes,
    getWeeklySchedule,
    getUnconfirmedScheduleEntries,
    getCourseStaff,
    ownSectionItems
  };
})(typeof window !== 'undefined' ? window : globalThis);
