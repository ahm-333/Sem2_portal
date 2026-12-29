/* Completion of lectures and section files: the student's own mark, or finishing the lecture's full quiz.
 *
 * Every question can be asked about a list of items that was read before, so a page with many entries reads them once.
 */
(function (root, factory) {
  'use strict';
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.PortalStudyProgress = factory().createStudyProgress();
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  function createStudyProgress(options = {}) {
    const root = typeof window !== 'undefined' ? window : {};
    const catalog = options.catalog || root.PortalCatalog;
    const state = options.state || root.PortalStudyState;

    // Every authored question needs an answer inside its own choices.
    function answeredFullQuiz(study, quiz) {
      const {questionIds = [], optionCounts = []} = study;
      return quiz.version === study.quizVersion && questionIds.length > 0 && questionIds.every((id, index) => {
        const choice = quiz.answers?.[String(id)];
        return Number.isInteger(choice) && choice >= 0 && choice < optionCounts[index];
      });
    }

    function finishedFullQuiz(key, quiz) {
      const study = catalog.get(key)?.study;
      if (!study?.hasFullQuiz || !quiz) return false;
      return Boolean(quiz.completedVersions?.includes(study.quizVersion)) ||
        quiz.lastCompleted?.version === study.quizVersion ||
        answeredFullQuiz(study, quiz);
    }

    function getStatus(key, item = state.getItem(key)) {
      if (!item) return 'not-started';
      if (item.manualComplete === true) return 'completed';
      // Clearing a mark wins over an earlier quiz result.
      if (item.manualComplete === undefined && finishedFullQuiz(key, item.quiz)) return 'completed';
      return 'in-progress';
    }

    // A lecture with a full quiz is completed by its quiz. A mark from before that rule can still be taken back.
    function canMark(key, item = state.getItem(key)) {
      return !catalog.get(key)?.study?.hasFullQuiz || item?.manualComplete !== undefined;
    }

    function setManualComplete(key, value) {
      const patch = {manualComplete: Boolean(value)};
      if (!state.getItem(key)?.startedAt) patch.startedAt = new Date().toISOString();
      return state.updateItem(key, patch);
    }

    // How far the student is with a list of entries, each one counted once.
    function summarize(keys, items = state.getSnapshot().items) {
      const statuses = [...new Set(keys)].map(key => getStatus(key, items[key] || null));
      const count = wanted => statuses.filter(status => status === wanted).length;
      const total = statuses.length;
      const completed = count('completed');
      return {total, completed, started: count('in-progress'), percent: total ? Math.round((completed / total) * 100) : 0};
    }

    return {getStatus, canMark, setManualComplete, summarize};
  }

  return {createStudyProgress};
});
