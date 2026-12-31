/* Courses as the portal shows them: name, colours, picture and address. */
(function () {
  'use strict';

  const portal = window.KernalPortal;
  const list = window.COURSES_DATA;
  const settings = course => window.COURSE_SETTINGS[course.id];

  const name = course => settings(course).name;
  const byId = id => list.find(course => course.id === id);
  const byCode = code => list.find(course => course.code === code);

  function address(course, tab) {
    const url = `subject.html?id=${encodeURIComponent(course.id)}`;
    return tab ? `${url}&tab=${encodeURIComponent(tab)}` : url;
  }

  // Everything inside an element with this style and the class "tinted" takes the colours of the course.
  function colours(course) {
    const {deep, pale, bright, light} = settings(course).colours;
    return `--deep:${deep}; --pale:${pale}; --bright:${bright}; --light:${light};`;
  }

  function picture(course) {
    return `<img class="art" draggable="false" alt="" src="images/courses/${portal.escape(course.id)}.svg">`;
  }

  portal.courses = {list, name, byId, byCode, address, colours, picture, settings};
})();
