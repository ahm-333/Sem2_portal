/* The student's progress: read once, then kept up to date with every change, also one made in another tab. */
(function () {
  'use strict';

  const portal = window.KernalPortal;
  const {courses, content} = portal;
  const state = window.PortalStudyState;
  const service = window.PortalStudyProgress;
  let {items} = state.getSnapshot();
  let waiting = false;

  function accept(snapshot) {
    ({items} = snapshot);
    if (waiting) return;
    waiting = true;
    requestAnimationFrame(() => {
      waiting = false;
      portal.router.page().refreshProgress?.();
    });
  }
  state.subscribe(({snapshot}) => accept(snapshot));
  window.addEventListener('pageshow', ({persisted}) => {
    if (persisted) accept(state.getSnapshot());
  });

  // Lectures and section files can be marked; other entries only open.
  const isMarkable = ({kind, key}) => ['lecture', 'section'].includes(kind) && Boolean(key);

  // The quiz of a lecture completes it, so there is nothing to mark by hand; unless the course does not show its lessons.
  function canMark(entry) {
    if (!isMarkable(entry)) return false;
    const {courseId} = window.PortalCatalog.get(entry.key);
    return !content.shows(courses.byId(courseId), 'interactive') || service.canMark(entry.key, items[entry.key] || null);
  }

  portal.progress = {
    // The lectures that the course shows.
    ofCourse: course => service.summarize(content.listsOf(course).files.map(({key}) => key), items),
    isDone: entry => isMarkable(entry) && service.getStatus(entry.key, items[entry.key] || null) === 'completed',
    canMark,
    toggle(entry) {
      const wasDone = this.isDone(entry);
      const {saved} = service.setManualComplete(entry.key, !wasDone);
      return {saved, isDone: !wasDone};
    }
  };
})();
