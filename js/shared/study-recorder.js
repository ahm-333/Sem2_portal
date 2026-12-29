/* Connects slide lessons and quizzes to the portal's study history.
 *
 * open(actionId)    remembers this page as the last one used in the lecture
 * complete()        marks the lecture as finished, unless the student cleared that mark
 *
 * The open slide is not recorded here: the lesson page restores its own position.
 */
(function (root) {
  'use strict';

  function create(lectureKey) {
    const state = root.PortalStudyState;
    const now = () => new Date().toISOString();
    const item = () => state.getItem(lectureKey);

    return {
      open(actionId) {
        if (!item()?.startedAt) state.updateItem(lectureKey, {startedAt: now()});
        state.setLastUsed({key: lectureKey, actionId});
      },
      complete() {
        if (item()?.manualComplete === undefined) state.updateItem(lectureKey, {manualComplete: true});
      }
    };
  }

  // Study pages know their own lesson number; the catalogue maps it to the course lecture.
  function forPage(courseId, pathAndQuery) {
    const wanted = new URL(pathAndQuery, 'https://portal.local/').href;
    const lesson = root.PortalStudyModules.find(value => value.courseId === courseId &&
      Object.values(value.pages || {}).some(page => new URL(page, 'https://portal.local/').href === wanted));
    return lesson ? create(lesson.key) : null;
  }

  root.PortalStudyRecorder = {create, forPage};
})(typeof window !== 'undefined' ? window : globalThis);
