/* Persistent preferences with a per-session fallback when browser storage is unavailable. */
(function (root) {
  const memory = new Map();
  const unsaved = new Set();
  const storage = {
    getItem(key) {
      if (unsaved.has(key)) return memory.get(key) ?? null;
      try {
        const value = root.localStorage.getItem(key);
        if (value !== null) memory.set(key, value);
        else memory.delete(key);
        return value;
      } catch {
        return memory.get(key) ?? null;
      }
    },
    setItem(key, value) {
      const text = String(value);
      memory.set(key, text);
      try {
        root.localStorage.setItem(key, text);
        unsaved.delete(key);
        return true;
      } catch {
        unsaved.add(key);
        return false;
      }
    },
    removeItem(key) {
      memory.delete(key);
      try {
        root.localStorage.removeItem(key);
        unsaved.delete(key);
        return true;
      } catch {
        unsaved.add(key);
        return false;
      }
    }
  };
  const eventTarget = root.window || root;
  if (typeof eventTarget?.addEventListener === 'function') {
    eventTarget.addEventListener('storage', event => {
      try {
        if (event.storageArea && root.localStorage && event.storageArea !== root.localStorage) return;
      } catch { /* ignore storageArea access errors */ }
      if (event.key === null) {
        memory.clear();
        unsaved.clear();
      } else if (typeof event.key === 'string') {
        unsaved.delete(event.key);
        if (event.newValue === null) memory.delete(event.key);
        else memory.set(event.key, event.newValue);
      }
    });
  }
  root.PortalStorage = storage;
  if (root.window) root.window.PortalStorage = storage;
  if (typeof module !== 'undefined' && module.exports) module.exports = storage;
})(globalThis);
