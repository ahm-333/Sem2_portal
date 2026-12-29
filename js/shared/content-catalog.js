/* Catalogue of everything the portal publishes: one stable key per item, with the pages and files it opens.
 *
 * Saved progress refers to these keys, so an item's id must never change once it is published.
 */
(function (root, factory) {
  'use strict';
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else {
    root.PortalCatalog = factory().createCatalog({
      courses: root.COURSES_DATA,
      studyCatalog: root.STUDY_CATALOG,
      modules: root.PortalStudyModules
    });
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  // [item type, the course list that holds it, the fields that link to its files]
  const DRIVE = ['driveViewUrl', 'drivePreviewUrl', 'driveDownloadUrl'];
  const LISTS = [
    ['lecture', 'lectures', [...DRIVE, 'pdfUrl', 'studyManualUrl']],
    ['section', 'sections', [...DRIVE, 'sheetUrl', 'videoUrl', 'localFile']],
    ['assignment', 'assignments', ['fileUrl', ...DRIVE, 'localFile']],
    ['video', 'videoExplanations', ['url']],
    ['theory-resource', 'resources', ['fileUrl']],
    ['practical-resource', 'practicalResources', ['fileUrl', 'folderUrl']]
  ];

  function key(courseId, type, id) {
    if (!courseId || !type || id === null || id === undefined) {
      throw new TypeError('PortalCatalog.key requires valid courseId, type and id');
    }
    return JSON.stringify([String(courseId), type, String(id)]);
  }

  function createCatalog({courses = [], studyCatalog = {}, modules = []} = {}) {
    const entries = new Map();

    function add(courseId, type, id, title, extra) {
      const entry = {key: key(courseId, type, id), courseId, type, id, title, actions: [], study: null, module: null, ...extra};
      entries.set(entry.key, entry);
      return entry;
    }

    for (const course of courses) {
      for (const [type, list, fields] of LISTS) {
        for (const item of course[list] || []) {
          const study = (type === 'lecture' && studyCatalog[course.id]?.[item.id]) || null;
          add(course.id, type, item.id, item.title, {
            study,
            actions: [
              ...(study ? [{id: 'internal-study'}] : []),
              ...fields.filter(field => item[field]).map(field => ({id: field, url: item[field]}))
            ]
          });
        }
      }
      if (course.explanationSite?.url) {
        add(course.id, 'explanation-site', 'site', course.explanationSite.title, {actions: [{id: 'url', url: course.explanationSite.url}]});
      }
    }

    // A study page belongs to its lecture, or stands alone when the course lists no such lecture.
    for (const lesson of modules) {
      const entry = entries.get(lesson.key) || add(lesson.courseId, lesson.type, lesson.id, lesson.title);
      const pages = lesson.pages || {'standalone-study': lesson.url};
      entry.module = lesson;
      entry.actions.unshift(...Object.entries(pages).map(([id, url]) => ({id, url})));
    }

    return {
      key,
      get: value => entries.get(value) || null,
      list: () => [...entries.values()]
    };
  }

  return {createCatalog};
});
