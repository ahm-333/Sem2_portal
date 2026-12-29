/* The tools window keeps an unfinished exam and a running timer between pages. */
(function () {
  'use strict';

  const storage = window.PortalStorage;

  window.PortalSavedState = {
    read(key) {
      try {
        return JSON.parse(storage.getItem(key));
      } catch {
        return null;
      }
    },
    // Both report to the student when the browser refuses to keep the change.
    write(key, value, onError) {
      const isSaved = storage.setItem(key, JSON.stringify(value));
      if (!isSaved) onError();
      return isSaved;
    },
    remove(key, onError) {
      if (!storage.removeItem(key)) onError();
    },
    formatTime(seconds) {
      const whole = Math.max(0, Math.floor(seconds));
      return [Math.floor(whole / 60), whole % 60].map(part => String(part).padStart(2, '0')).join(':');
    }
  };
})();
