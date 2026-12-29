const { test, describe } = require('node:test');
const assert = require('node:assert/strict');

// We load the module via require or factory
const { createStudyState } = require('../../js/shared/study-state.js');
const fs = require('node:fs');
const vm = require('node:vm');

function createMockStorage(initial = {}, options = {}) {
  const store = new Map(Object.entries(initial));
  return {
    _store: store,
    getItem(key) {
      if (options.throwOnRead) throw new Error('Storage read denied');
      return store.has(key) ? store.get(key) : null;
    },
    setItem(key, value) {
      if (options.throwOnWrite) throw new Error('Storage write denied');
      if (options.quotaExceeded) {
        const err = new Error('Quota exceeded');
        err.name = 'QuotaExceededError';
        throw err;
      }
      store.set(key, String(value));
    },
    removeItem(key) {
      if (options.throwOnWrite) throw new Error('Storage write denied');
      store.delete(key);
    },
    key(index) {
      return Array.from(store.keys())[index] || null;
    },
    get length() {
      return store.size;
    }
  };
}

describe('PortalStudyState Unit Tests', () => {
  test('initial state is empty snapshot with persistent status', () => {
    const storage = createMockStorage();
    const state = createStudyState({ storage });

    assert.equal(state.getStatus(), 'persistent');
    const snapshot = state.getSnapshot();
    assert.deepEqual(snapshot, {
      schemaVersion: 1,
      items: {}
    });
    assert.equal(state.getItem('["c1","lecture","0"]'), null);
  });

  test('normal write, read and reload round-trips correctly', () => {
    const storage = createMockStorage();
    const state1 = createStudyState({ storage });

    const key0 = JSON.stringify(['arch', 'lecture', '0']);
    const writeResult = state1.updateItem(key0, {
      startedAt: '2026-10-21T12:00:00.000Z',
      manualComplete: true,
      reader: { slideId: 4, tab: 'explanation', updatedAt: '2026-10-21T12:05:00.000Z' }
    });

    assert.equal(writeResult.saved, true);
    assert.equal(state1.getStatus(), 'persistent');

    const item = state1.getItem(key0);
    assert.deepEqual(item, {
      startedAt: '2026-10-21T12:00:00.000Z',
      manualComplete: true,
      reader: { slideId: 4, tab: 'explanation', updatedAt: '2026-10-21T12:05:00.000Z' }
    });

    // Reload with a fresh instance on same physical storage
    const state2 = createStudyState({ storage });
    assert.equal(state2.getStatus(), 'persistent');
    assert.deepEqual(state2.getItem(key0), item);
    assert.deepEqual(state2.getSnapshot().items[key0], item);
  });

  test('sibling fields: updating reader preserves quiz and vice versa', () => {
    const storage = createMockStorage();
    const state = createStudyState({ storage });
    const key = JSON.stringify(['db', 'lecture', '1']);

    // Step 1: save reader
    state.updateItem(key, {
      reader: { slideId: 2, tab: 'original', updatedAt: '2026-10-21T12:00:00.000Z' }
    });

    // Step 2: save quiz
    state.updateItem(key, {
      quiz: {
        version: 'qver123',
        answers: { 'q1': 0, 'q2': 1 },
        completedVersions: ['qver123'],
        lastCompleted: { version: 'qver123', score: 2, total: 2, completedAt: '2026-10-21T12:10:00.000Z' }
      }
    });

    const item = state.getItem(key);
    assert.equal(item.reader.slideId, 2);
    assert.equal(item.reader.tab, 'original');
    assert.equal(item.quiz.version, 'qver123');
    assert.deepEqual(item.quiz.answers, { 'q1': 0, 'q2': 1 });

    // Step 3: update reader again - quiz must remain intact
    state.updateItem(key, {
      reader: { slideId: 5, tab: 'quiz', updatedAt: '2026-10-21T12:15:00.000Z' }
    });

    const updated = state.getItem(key);
    assert.equal(updated.reader.slideId, 5);
    assert.equal(updated.quiz.version, 'qver123');
  });

  test('blocked read falls back to session-only memory with session status', () => {
    const storage = createMockStorage({}, { throwOnRead: true });
    const state = createStudyState({ storage });

    assert.equal(state.getStatus(), 'session');
    const key = JSON.stringify(['math', 'lecture', '0']);
    const writeRes = state.updateItem(key, { manualComplete: true });

    assert.equal(writeRes.saved, false);
    assert.equal(state.getItem(key).manualComplete, true);
    assert.equal(state.getStatus(), 'session');
  });

  test('quota exhaustion transitions to session status and keeps unsaved data in memory', () => {
    const storage = createMockStorage();
    const state = createStudyState({ storage });

    const key = JSON.stringify(['ai', 'lecture', '1']);
    // Normal write
    state.updateItem(key, { startedAt: '2026-10-21T10:00:00Z' });
    assert.equal(state.getStatus(), 'persistent');

    // Enable quota failure
    storage.setItem = () => {
      const err = new Error('QuotaExceededError');
      err.name = 'QuotaExceededError';
      throw err;
    };

    const res = state.updateItem(key, {
      manualComplete: true,
      reader: { slideId: 1, tab: 'explanation', updatedAt: '2026-10-21T10:05:00Z' }
    });

    assert.equal(res.saved, false);
    assert.equal(state.getStatus(), 'session');
    assert.equal(state.getItem(key).manualComplete, true);
    assert.equal(state.getItem(key).reader.slideId, 1);
  });

  test('malformed JSON in storage results in corrupt status without overwriting bytes', () => {
    const badJson = '{ invalid: json corrupt ...';
    const storage = createMockStorage({
      'sem2_study_v1:item:%5B%22course%22%2C%22lecture%22%2C%220%22%5D:base': badJson
    });
    const state = createStudyState({ storage });

    assert.equal(state.getStatus(), 'corrupt');
    // Stored bytes are preserved
    assert.equal(storage.getItem('sem2_study_v1:item:%5B%22course%22%2C%22lecture%22%2C%220%22%5D:base'), badJson);

    // Writes must be refused to avoid silently overwriting or losing user data
    const key = JSON.stringify(['course', 'lecture', '0']);
    const res = state.updateItem(key, { manualComplete: true });
    assert.equal(res.saved, false);
    assert.equal(res.reason, 'corrupt');
    assert.equal(storage.getItem('sem2_study_v1:item:%5B%22course%22%2C%22lecture%22%2C%220%22%5D:base'), badJson);
  });

  test('unsupported schemaVersion results in unsupported-version status without overwriting bytes', () => {
    const futureMeta = JSON.stringify({ schemaVersion: 99, lastUsed: null });
    const storage = createMockStorage({
      'sem2_study_v1:meta': futureMeta
    });
    const state = createStudyState({ storage });

    assert.equal(state.getStatus(), 'unsupported-version');
    assert.equal(storage.getItem('sem2_study_v1:meta'), futureMeta);

    const res = state.updateItem('["c","lecture","1"]', { manualComplete: true });
    assert.equal(res.saved, false);
    assert.equal(res.reason, 'unsupported-version');
    assert.equal(storage.getItem('sem2_study_v1:meta'), futureMeta);
  });

  test('prototype pollution keys are safely handled and do not mutate Object prototype', () => {
    const storage = createMockStorage();
    const state = createStudyState({ storage });

    state.updateItem('__proto__', { manualComplete: true });
    state.updateItem('constructor', { manualComplete: true });
    state.updateItem('toString', { manualComplete: true });

    assert.equal(Object.prototype.manualComplete, undefined);
    assert.equal(typeof Object.prototype.toString, 'function');

    assert.equal(Object.prototype.hasOwnProperty.call(state.getSnapshot().items, '__proto__'), false);
  });

  test('two concurrent pages updating different items survive reload', () => {
    const storage = createMockStorage();
    const page1 = createStudyState({ storage });
    const page2 = createStudyState({ storage });

    const key0 = JSON.stringify(['course', 'lecture', '0']);
    const key1 = JSON.stringify(['course', 'lecture', '1']);

    page1.updateItem(key0, { manualComplete: true });
    page2.updateItem(key1, { manualComplete: true });

    // Reload both from physical storage
    const reloaded = createStudyState({ storage });
    assert.equal(reloaded.getItem(key0)?.manualComplete, true);
    assert.equal(reloaded.getItem(key1)?.manualComplete, true);
  });

  test('two concurrent pages updating sibling fields on the same item survive reload', () => {
    const storage = createMockStorage();
    const page1 = createStudyState({ storage });
    const page2 = createStudyState({ storage });

    const key = JSON.stringify(['course', 'lecture', '0']);

    // Page 1 writes reader
    page1.updateItem(key, {
      reader: { slideId: 10, tab: 'quiz', updatedAt: '2026-10-21T14:00:00Z' }
    });

    // Page 2 writes quiz
    page2.updateItem(key, {
      quiz: { version: 'v2', answers: { '1': 2 } }
    });

    // Reload from storage
    const reloaded = createStudyState({ storage });
    const item = reloaded.getItem(key);
    assert.ok(item, 'item exists');
    assert.equal(item.reader?.slideId, 10);
    assert.equal(item.quiz?.version, 'v2');
  });

  test('replaceAll validates and commits atomically, rolling back on failure', () => {
    const storage = createMockStorage({
      'user_theme': 'dark', // Unrelated key must remain intact
      'sem2_study_v1:meta': JSON.stringify({ schemaVersion: 1 }),
      'sem2_study_v1:item:%5B%22old%22%2C%22lecture%22%2C%220%22%5D:base': JSON.stringify({ manualComplete: true })
    });

    const state = createStudyState({ storage });

    const candidate = {
      schemaVersion: 1,
      items: {
        '["new","lecture","1"]': {
          startedAt: '2026-10-21T15:00:00Z',
          manualComplete: true
        }
      },
      lastUsed: { key: '["new","lecture","1"]', actionId: 'internal-study', updatedAt: '2026-10-21T15:00:00Z' }
    };

    // First: test successful replaceAll
    const successRes = state.replaceAll(candidate);
    assert.equal(successRes.saved, true);
    assert.deepEqual(state.getSnapshot(), candidate);
    assert.equal(storage.getItem('user_theme'), 'dark');

    // Second: test failed replaceAll with simulated quota error
    const brokenCandidate = {
      schemaVersion: 1,
      items: {
        '["another","lecture","2"]': { manualComplete: true }
      }
    };

    const persistentBefore = new Map(storage._store);
    // A replacement now publishes once; inject failure at that atomic write.
    storage.setItem = () => {
      const err = new Error('QuotaExceededError');
      err.name = 'QuotaExceededError';
      throw err;
    };

    const failRes = state.replaceAll(brokenCandidate);
    assert.equal(failRes.saved, false);
    // State remains previous candidate, not broken candidate
    assert.deepEqual(state.getSnapshot(), candidate);
    assert.deepEqual(new Map(storage._store), persistentBefore);
    assert.equal(storage.getItem('user_theme'), 'dark');
  });

  test('removed-item state round-trips unchanged', () => {
    const storage = createMockStorage();
    const state1 = createStudyState({ storage });

    const retiredKey = JSON.stringify(['retired-course', 'lecture', '99']);
    state1.updateItem(retiredKey, {
      manualComplete: true,
      quiz: { version: 'archived', answers: {} }
    });

    const state2 = createStudyState({ storage });
    const item = state2.getItem(retiredKey);
    assert.equal(item.manualComplete, true);
    assert.equal(item.quiz.version, 'archived');
  });

  test('subscriptions notify with { snapshot, status } and return working unsubscribe', () => {
    const storage = createMockStorage();
    const state = createStudyState({ storage });

    const notifications = [];
    const unsubscribe = state.subscribe(evt => {
      notifications.push(evt);
    });

    const key = JSON.stringify(['course', 'lecture', '0']);
    state.updateItem(key, { manualComplete: true });

    assert.equal(notifications.length, 1);
    assert.equal(notifications[0].status, 'persistent');
    assert.equal(notifications[0].snapshot.items[key].manualComplete, true);

    unsubscribe();
    state.updateItem(key, { manualComplete: false });
    assert.equal(notifications.length, 1); // No new notification after unsubscribe
  });

  test('setLastUsed updates lastUsed in snapshot and persists', () => {
    const storage = createMockStorage();
    const state = createStudyState({ storage });

    const last = {
      key: JSON.stringify(['os', 'lecture', '2']),
      actionId: 'internal-study',
      updatedAt: '2026-10-21T16:00:00.000Z'
    };

    const res = state.setLastUsed(last);
    assert.equal(res.saved, true);
    assert.deepEqual(state.getSnapshot().lastUsed, last);

    const state2 = createStudyState({ storage });
    assert.deepEqual(state2.getSnapshot().lastUsed, last);
  });

  test('defensive snapshots prevent accidental external mutation', () => {
    const storage = createMockStorage();
    const state = createStudyState({ storage });

    const key = JSON.stringify(['sec', 'lecture', '1']);
    state.updateItem(key, {
      manualComplete: true,
      reader: { slideId: 1, tab: 'explanation', updatedAt: '2026-10-21T10:00:00Z' }
    });

    const snap = state.getSnapshot();
    snap.items[key].manualComplete = false;
    snap.items[key].reader.slideId = 999;

    assert.equal(state.getItem(key).manualComplete, true);
    assert.equal(state.getItem(key).reader.slideId, 1);
  });
});

describe('Study storage acceptance regressions', () => {
  const key = JSON.stringify(['data-structure', 'lecture', '0']);
  const when = '2026-10-21T12:00:00Z';
  const last = {key, actionId: 'internal-study', updatedAt: when};

  function watched(storage) {
    const listeners = [];
    const context = {module: {exports: {}}, console, window: {localStorage: storage,
      addEventListener(type, callback) { if (type === 'storage') listeners.push(callback); }}};
    vm.runInNewContext(fs.readFileSync(require.resolve('../../js/shared/study-state.js'), 'utf8'), context);
    const state = context.module.exports.createStudyState({storage});
    return {state, fire(event) { listeners.forEach(fn => fn(event)); }};
  }

  test('failed replacement preserves durable bytes and a freshly loaded last source', () => {
    const storage = createMockStorage();
    const state = createStudyState({storage});
    state.updateItem(key, {manualComplete: true});
    state.setLastUsed(last);
    const before = new Map(storage._store);
    const memory = state.getSnapshot();
    const write = storage.setItem.bind(storage);
    storage.setItem = (physical, value) => {
      if (!physical.endsWith(':meta')) throw new Error('persistent write failure');
      write(physical, value);
    };
    assert.equal(state.replaceAll({schemaVersion: 1, items: {}}).saved, false);
    assert.deepEqual(new Map(storage._store), before);
    assert.deepEqual(state.getSnapshot(), memory);
    assert.deepEqual(createStudyState({storage}).getSnapshot(), memory);
  });

  test('independent base fields survive writes before cross-tab events arrive', () => {
    const storage = createMockStorage();
    const a = createStudyState({storage}), b = createStudyState({storage});
    a.updateItem(key, {startedAt: when});
    b.updateItem(key, {manualComplete: true});
    assert.deepEqual(createStudyState({storage}).getItem(key), {startedAt: when, manualComplete: true});
  });

  test('a saved operation is checked once, and again when its text changes', () => {
    const storage = createMockStorage();
    const state = createStudyState({storage});
    for (let slideId = 1; slideId <= 50; slideId++) {
      state.updateItem(key, {reader: {slideId, tab: 'explanation', updatedAt: when}});
    }
    const {parse} = JSON;
    let checked = 0;
    JSON.parse = raw => {
      if (raw.includes('"clock"')) checked++;
      return parse(raw);
    };
    try {
      assert.equal(state.getItem(key).reader.slideId, 50);
    } finally {
      JSON.parse = parse;
    }
    assert.equal(checked, 0);

    const [operation] = [...storage._store.keys()].filter(name => name.startsWith('sem2_study_v1:op:'));
    storage._store.set(operation, 'damaged');
    assert.equal(state.getStatus(), 'corrupt');
  });

  test('an item write does not erase another tab latest source', () => {
    const storage = createMockStorage();
    const a = createStudyState({storage}), b = createStudyState({storage});
    a.setLastUsed(last);
    b.updateItem(key, {manualComplete: true});
    assert.deepEqual(createStudyState({storage}).getSnapshot().lastUsed, last);
  });

  test('replacement refuses corrupt and future-version bytes without mutation', () => {
    for (const raw of ['broken JSON', JSON.stringify({schemaVersion: 99})]) {
      const storage = createMockStorage({'sem2_study_v1:meta': raw});
      const state = createStudyState({storage});
      const before = new Map(storage._store);
      assert.equal(state.replaceAll({schemaVersion: 1, items: {}}).saved, false);
      assert.deepEqual(new Map(storage._store), before);
    }
  });

  test('a live newer-schema event blocks subsequent writes', () => {
    const storage = createMockStorage();
    const {state, fire} = watched(storage);
    const raw = JSON.stringify({schemaVersion: 99});
    storage.setItem('sem2_study_v1:meta', raw);
    fire({key: 'sem2_study_v1:meta', newValue: raw});
    assert.equal(state.getStatus(), 'unsupported-version');
    assert.equal(state.updateItem(key, {manualComplete: true}).saved, false);
    assert.equal(storage.getItem('sem2_study_v1:meta'), raw);
  });

  test('replacement is observed as one complete state by another tab', () => {
    const storage = createMockStorage();
    const a = createStudyState({storage});
    a.updateItem(key, {manualComplete: true});
    const before = a.getSnapshot();
    const candidate = {schemaVersion: 1, items: {}, lastUsed: last};
    const observations = [];
    const write = storage.setItem.bind(storage);
    storage.setItem = (k, v) => {write(k, v); observations.push(createStudyState({storage}).getSnapshot());};
    assert.equal(a.replaceAll(candidate).saved, true);
    for (const value of observations) assert.ok(JSON.stringify(value) === JSON.stringify(before) || JSON.stringify(value) === JSON.stringify(candidate), 'no partial replacement may become visible');
  });

  test('another-tab replacement removes deleted items and base fields', () => {
    const storage = createMockStorage();
    const a = createStudyState({storage});
    a.updateItem(key, {startedAt: when, manualComplete: true});
    const {state: b, fire} = watched(storage);
    const before = new Map(storage._store);
    a.replaceAll({schemaVersion: 1, items: {}});
    for (const physical of new Set([...before.keys(), ...storage._store.keys()])) {
      if (before.get(physical) !== storage.getItem(physical)) fire({key: physical, newValue: storage.getItem(physical)});
    }
    assert.equal(b.getItem(key), null);
  });

  test('invalid nested state and cyclic candidates fail without mutation or exceptions', () => {
    const storage = createMockStorage();
    const state = createStudyState({storage});
    state.updateItem(key, {manualComplete: true});
    const before = new Map(storage._store);
    const cyclic = {}; cyclic.self = cyclic;
    for (const item of [[], {reader: {slideId: -1, tab: 'invalid', updatedAt: when}}, {quiz: {version: 'v1', answers: {'1': -1}}}, {manualComplete: 'yes'}, cyclic]) {
      let result;
      assert.doesNotThrow(() => { result = state.replaceAll({schemaVersion: 1, items: {[key]: item}}); });
      assert.equal(result.saved, false);
      assert.deepEqual(new Map(storage._store), before);
    }
    assert.equal(state.updateItem('not-a-canonical-key', {manualComplete: true}).saved, false);
    const sparse = {version: 'v1', answers: {}, completedVersions: new Array(2)};
    assert.equal(state.updateItem(key, {quiz: sparse}).saved, false, 'sparse arrays must not serialize into invalid null entries');
  });

  test('a same-item write during replacement has a durable serial outcome', () => {
    const storage = createMockStorage();
    const a = createStudyState({storage}), b = createStudyState({storage});
    a.updateItem(key, {manualComplete: true});
    const original = storage.setItem.bind(storage);
    let injected = false;
    storage.setItem = (k, v) => {
      original(k, v);
      if (!injected) {injected = true; b.updateItem(key, {reader: {slideId: 3, tab: 'original', updatedAt: when}});}
    };
    const candidate = {schemaVersion: 1, items: {[key]: {manualComplete: false}}};
    assert.equal(a.replaceAll(candidate).saved, true);
    const result = createStudyState({storage}).getItem(key);
    assert.equal(result.manualComplete, false);
    assert.equal(result.reader?.slideId, 3, 'a write after the replacement commit survives');
  });

  test('concurrent same-field ties converge independently of storage key order', () => {
    const entries = [
      ['sem2_study_v1:op:a.1', {schemaVersion: 1, id: 'a.1', clock: 1, kind: 'update', key, patch: {manualComplete: true}}],
      ['sem2_study_v1:op:b.1', {schemaVersion: 1, id: 'b.1', clock: 1, kind: 'update', key, patch: {manualComplete: false}}]
    ];
    for (const order of [entries, [...entries].reverse()]) {
      const storage = createMockStorage(Object.fromEntries(order.map(([k, v]) => [k, JSON.stringify(v)])));
      assert.equal(createStudyState({storage}).getItem(key).manualComplete, false);
    }
  });

  test('remote durable updates do not discard local unsaved fields', () => {
    const storage = createMockStorage();
    const local = createStudyState({storage});
    const write = storage.setItem.bind(storage);
    storage.setItem = () => {throw new Error('denied');};
    local.updateItem(key, {manualComplete: true});
    storage.setItem = write;
    createStudyState({storage}).updateItem(key, {startedAt: when});
    assert.deepEqual(local.getItem(key), {startedAt: when, manualComplete: true});
    assert.equal(local.getStatus(), 'session', 'a later storage event cannot silently mark unsaved changes as saved');
  });

  test('hidden serialization hooks and accessors cannot publish or throw', () => {
    const candidates = [];
    const hooked = {schemaVersion: 1, items: {}};
    Object.defineProperty(hooked, 'toJSON', {value() { return []; }});
    candidates.push(hooked);
    const getter = {schemaVersion: 1};
    Object.defineProperty(getter, 'items', {enumerable: true, get() { throw new Error('accessor executed'); }});
    candidates.push(getter);
    for (const candidate of candidates) {
      const storage = createMockStorage();
      const state = createStudyState({storage});
      state.updateItem(key, {manualComplete: true});
      const before = new Map(storage._store), memory = state.getSnapshot();
      let response;
      assert.doesNotThrow(() => {response = state.replaceAll(candidate);});
      assert.equal(response.saved, false);
      assert.deepEqual(new Map(storage._store), before);
      assert.deepEqual(createStudyState({storage}).getSnapshot(), memory);
      assert.equal(state.getStatus(), 'persistent');
    }
    const storage = createMockStorage(), state = createStudyState({storage});
    const patch = {};
    Object.defineProperty(patch, 'manualComplete', {enumerable: true, get() {throw new Error('getter');}});
    assert.doesNotThrow(() => assert.equal(state.updateItem(key, patch).saved, false));
  });
});

describe('PortalStudyState R4 persistence, boundary & long-history invariants', () => {
  test('long-lived op histories (200 and 500 ops) replay deterministically, track storage footprint, and preserve bytes on subsequent corruption', () => {
    for (const totalOps of [200, 500]) {
      const storage = createMockStorage();
      const writerA = createStudyState({ storage });
      const writerB = createStudyState({ storage });
      const keyPrimary = JSON.stringify(['database-systems', 'lecture', '2']);
      const keySecondary = JSON.stringify(['data-structure', 'lecture', '0']);
      const keyStandalone = JSON.stringify(['computer-graphics', 'lecture', '1']);
      const baseTime = Date.parse('2026-11-01T00:00:00.000Z');

      for (let i = 1; i <= totalOps; i++) {
        const ts = new Date(baseTime + i * 1000).toISOString();
        const actor = i % 2 === 0 ? writerA : writerB;
        if (i % 10 === 0) {
          assert.equal(actor.setLastUsed({ key: keySecondary, actionId: 'internal-study', updatedAt: ts }).saved, true);
        } else if (i % 7 === 0) {
          assert.equal(actor.setStandaloneBridge(keyStandalone, {
            version: 1,
            anchor: 'topic-block-' + i,
            updatedAt: ts,
            checks: ['c-' + i]
          }).saved, true);
        } else if (i % 5 === 0) {
          assert.equal(actor.setStandaloneCheck(keyStandalone, 'check-' + (i % 4), i % 2 === 0).saved, true);
        } else if (i % 3 === 0) {
          assert.equal(actor.updateItem(keySecondary, {
            startedAt: '2026-11-01T00:00:00.000Z',
            manualComplete: i % 2 === 0
          }).saved, true);
        } else {
          assert.equal(actor.updateItem(keyPrimary, {
            reader: { slideId: i, tab: i % 2 === 0 ? 'explanation' : 'quiz', updatedAt: ts },
            quiz: {
              version: 'v1',
              answers: { q1: i % 4 },
              activeQuestionId: i
            }
          }).saved, true);
        }
      }

      // Compute expected final state independently
      const lastPrimaryOp = (() => {
        for (let i = totalOps; i >= 1; i--) {
          if (i % 10 !== 0 && i % 7 !== 0 && i % 5 !== 0 && i % 3 !== 0) return i;
        }
        return 0;
      })();
      const lastSecondaryOp = (() => {
        for (let i = totalOps; i >= 1; i--) {
          if (i % 10 !== 0 && i % 7 !== 0 && i % 5 !== 0 && i % 3 === 0) return i;
        }
        return 0;
      })();
      const lastBridgeOp = (() => {
        for (let i = totalOps; i >= 1; i--) {
          if (i % 10 !== 0 && i % 7 === 0) return i;
        }
        return 0;
      })();
      const lastLastUsedOp = Math.floor(totalOps / 10) * 10;

      // Storage footprint bounds: exactly totalOps op keys (+ mirrored standalone keys)
      const opKeys = Array.from(storage._store.keys()).filter(k => k.startsWith('sem2_study_v1:op:'));
      assert.equal(opKeys.length, totalOps, `Expected ${totalOps} immutable op keys`);
      const totalOpBytes = opKeys.reduce((sum, k) => sum + Buffer.byteLength(storage.getItem(k), 'utf8'), 0);
      assert.ok(totalOpBytes > 0 && totalOpBytes < totalOps * 512, `Op log footprint (${totalOpBytes} B) should stay bounded`);

      // Reverse storage key iteration order to verify Lamport clock replay is storage-order independent
      const reversedEntries = Array.from(storage._store.entries()).reverse();
      const reversedStorage = createMockStorage(Object.fromEntries(reversedEntries));
      const replayedA = createStudyState({ storage });
      const replayedB = createStudyState({ storage: reversedStorage });

      const snapA1 = replayedA.getSnapshot();
      const snapA2 = replayedA.getSnapshot();
      const snapB = replayedB.getSnapshot();
      assert.deepEqual(snapA1, snapA2);
      assert.deepEqual(snapA1, snapB);
      assert.deepEqual(replayedA.getStandaloneSnapshot(), replayedB.getStandaloneSnapshot());

      // Repeated getItem() reads stay consistent and isolated from caller mutation
      const itemRead1 = replayedA.getItem(keyPrimary);
      const itemRead2 = replayedA.getItem(keyPrimary);
      assert.deepEqual(itemRead1, itemRead2);
      assert.equal(itemRead1.reader.slideId, lastPrimaryOp);
      assert.equal(itemRead1.quiz.activeQuestionId, lastPrimaryOp);
      itemRead1.reader.slideId = -999;
      assert.equal(replayedA.getItem(keyPrimary).reader.slideId, lastPrimaryOp);

      assert.equal(replayedA.getItem(keySecondary).manualComplete, lastSecondaryOp % 2 === 0);
      assert.equal(replayedA.getStandaloneBridge(keyStandalone).anchor, 'topic-block-' + lastBridgeOp);
      assert.equal(snapA1.lastUsed.updatedAt, new Date(baseTime + lastLastUsedOp * 1000).toISOString());

      // No extra keys written during reads
      assert.equal(Array.from(storage._store.keys()).filter(k => k.startsWith('sem2_study_v1:op:')).length, totalOps);

      // Corrupt & unsupported-version byte preservation even with long op histories
      const corruptKey = 'sem2_study_v1:op:corrupt.1';
      const corruptPayload = '{"schemaVersion":1,"broken":';
      storage.setItem(corruptKey, corruptPayload);
      const beforeCorrupt = new Map(storage._store);

      const corruptReader = createStudyState({ storage });
      assert.equal(corruptReader.getStatus(), 'corrupt');
      assert.equal(corruptReader.updateItem(keyPrimary, { manualComplete: true }).saved, false);
      assert.equal(corruptReader.replaceAll({ schemaVersion: 1, items: {} }).saved, false);
      assert.deepEqual(new Map(storage._store), beforeCorrupt);

      // Replace corrupt record with unsupported future schema version
      const futureOp = JSON.stringify({ schemaVersion: 99, clock: 99999, id: 'future.1', kind: 'replace', value: { schemaVersion: 99, items: {} } });
      storage.removeItem(corruptKey);
      storage.setItem('sem2_study_v1:op:future.1', futureOp);
      const beforeFuture = new Map(storage._store);

      const futureReader = createStudyState({ storage });
      assert.equal(futureReader.getStatus(), 'unsupported-version');
      assert.equal(futureReader.updateItem(keyPrimary, { manualComplete: false }).reason, 'unsupported-version');
      assert.equal(futureReader.replaceBundle({ studyState: { schemaVersion: 1, items: {} }, standalone: { bridges: {}, checks: {} } }).reason, 'unsupported-version');
      assert.deepEqual(new Map(storage._store), beforeFuture);
    }
  });

  test('prototype pollution, malicious safeTree keys, custom prototypes, and extreme nesting fail safely', () => {
    const storage = createMockStorage();
    const state = createStudyState({ storage });
    const key = JSON.stringify(['database-systems', 'lecture', '2']);

    // JSON.parse produces own __proto__, constructor, prototype properties
    const protoPayload = JSON.parse('{"__proto__":{"polluted":true}}');
    const constructorPayload = JSON.parse('{"constructor":{"prototype":{"polluted":true}}}');
    const nestedProtoQuiz = JSON.parse('{"version":"v1","answers":{"__proto__":0,"constructor":1,"prototype":2}}');

    assert.equal(state.updateItem(key, protoPayload).saved, false);
    assert.equal(state.updateItem(key, constructorPayload).saved, false);
    assert.equal(state.updateItem(key, { quiz: nestedProtoQuiz }).saved, false);
    assert.equal(state.replaceAll(JSON.parse('{"schemaVersion":1,"items":{},"__proto__":{"polluted":true}}')).saved, false);
    assert.equal(state.replaceBundle(JSON.parse('{"studyState":{"schemaVersion":1,"items":{}},"standalone":{"bridges":{},"checks":{}},"constructor":{"polluted":true}}')).saved, false);
    assert.equal(state.setStandaloneBridge(key, JSON.parse('{"version":1,"anchor":"a","__proto__":{"x":1}}')).saved, false);
    assert.equal(state.setStandaloneCheck(key, '__proto__', true).saved, false);
    assert.equal(state.setStandaloneCheck(key, 'constructor', true).saved, false);
    assert.equal(state.setStandaloneCheck(key, 'prototype', true).saved, false);

    // Non-plain prototype, non-enumerable properties, symbols, and non-finite numbers
    class CustomItem { constructor() { this.manualComplete = true; } }
    assert.equal(state.updateItem(key, new CustomItem()).saved, false);
    const withSym = { manualComplete: true };
    withSym[Symbol('secret')] = 1;
    assert.equal(state.updateItem(key, withSym).saved, false);
    const nonEnum = {};
    Object.defineProperty(nonEnum, 'manualComplete', { value: true, enumerable: false });
    assert.equal(state.updateItem(key, nonEnum).saved, false);
    assert.equal(state.updateItem(key, { quiz: { version: 'v1', answers: { q1: NaN } } }).saved, false);
    assert.equal(state.updateItem(key, { quiz: { version: 'v1', answers: { q1: Infinity } } }).saved, false);

    // Moderate nesting (depth 100) and extreme nesting (depth 12000) boundary behavior (L1-17 / S2-10):
    // stage() wraps safeTree in try/catch so updateItem/replaceAll reject extreme depth safely;
    // replaceBundle validates top-level safeTree directly and rejects depth 100 cleanly without writing.
    let nested100 = { leaf: 1 };
    for (let i = 0; i < 100; i++) nested100 = { next: nested100 };
    assert.equal(state.updateItem(key, { quiz: nested100 }).saved, false);
    assert.equal(state.replaceAll(nested100).saved, false);
    assert.equal(state.replaceBundle({ studyState: nested100, standalone: { bridges: {}, checks: {} } }).reason, 'invalid_candidate');

    let deep12000 = { leaf: 1 };
    for (let i = 0; i < 12000; i++) deep12000 = { next: deep12000 };
    assert.doesNotThrow(() => {
      assert.equal(state.updateItem(key, { quiz: deep12000 }).saved, false);
      assert.equal(state.replaceAll(deep12000).saved, false);
    });
    assert.throws(() => state.replaceBundle({ studyState: deep12000, standalone: { bridges: {}, checks: {} } }), RangeError);

    // Storage physically poisoned with __proto__ or prototype keys triggers corrupt without mutating Object.prototype
    const poisonedStorage = createMockStorage({
      'sem2_study_v1:meta': '{"schemaVersion":1,"__proto__":{"polluted":true}}'
    });
    const poisonedState = createStudyState({ storage: poisonedStorage });
    assert.equal(poisonedState.getStatus(), 'corrupt');

    const poisonedStandalone = createMockStorage({
      ['sem2_standalone_v1:' + encodeURIComponent(key)]: '{"version":1,"anchor":"a","constructor":{"polluted":true}}'
    });
    const poisonedStandaloneState = createStudyState({ storage: poisonedStandalone });
    assert.equal(poisonedStandaloneState.getStandaloneStatus(), 'corrupt');
    assert.equal(poisonedStandaloneState.getStandaloneBridgeState(key).status, 'corrupt');

    assert.equal(Object.prototype.polluted, undefined);
    assert.equal(storage.length, 0);
  });

  test('subscribe, unsubscribe, error isolation, storage events, and argument guards', () => {
    const storage = createMockStorage();
    const listeners = [];
    const context = {
      module: { exports: {} },
      console: { error() {} },
      window: {
        localStorage: storage,
        addEventListener(type, cb) { if (type === 'storage') listeners.push(cb); }
      }
    };
    vm.runInNewContext(fs.readFileSync(require.resolve('../../js/shared/study-state.js'), 'utf8'), context);
    const state = context.module.exports.createStudyState({ storage });
    const key = JSON.stringify(['operating-system', 'lecture', '1']);

    assert.throws(() => createStudyState({ storage }).subscribe('not-a-fn'), TypeError);
    assert.throws(() => state.subscribe('not-a-fn'), { name: 'TypeError' });
    assert.throws(() => state.updateItem(null, { manualComplete: true }), { name: 'TypeError' });
    assert.throws(() => state.updateItem(undefined, { manualComplete: true }), { name: 'TypeError' });

    const events = [];
    const unsubThrowing = state.subscribe(() => { throw new Error('subscriber boom'); });
    const unsubOk = state.subscribe(evt => events.push(evt));

    assert.equal(state.updateItem(key, { manualComplete: true }).saved, true);
    assert.equal(events.length, 1);
    assert.equal(events[0].snapshot.items[key].manualComplete, true);

    // Unrelated storage key event should not notify; matching prefix or null (clear) should notify
    listeners.forEach(fn => fn({ key: 'sem2_portal_theme', newValue: 'light' }));
    assert.equal(events.length, 1);

    const otherTab = createStudyState({ storage });
    otherTab.setStandaloneCheck(key, 'sec-a', true);
    listeners.forEach(fn => fn({ key: 'sem2_standalone_check_v1:' + encodeURIComponent(key) + ':sec-a', newValue: '{}' }));
    assert.equal(events.length, 2);
    assert.equal(state.getStandaloneCheck(key, 'sec-a')?.checked, true);

    listeners.forEach(fn => fn({ key: null, newValue: null }));
    assert.equal(events.length, 3);

    // Unsubscribing twice is safe and prevents further notifications
    unsubThrowing();
    unsubThrowing();
    unsubOk();
    state.updateItem(key, { manualComplete: false });
    assert.equal(events.length, 3);
  });

  test('null/throwing storage, standalone check/bridge invariants, sessionOnly recovery via replaceBundle, and concurrent corrupt guards', () => {
    const key = JSON.stringify(['data-structure', 'lecture', '2']);

    // Null storage -> session mode for both journal and standalone
    const nullState = createStudyState({ storage: null });
    assert.equal(nullState.getStatus(), 'session');
    assert.equal(nullState.getStandaloneStatus(), 'session');
    assert.equal(nullState.setStandaloneBridge(key, { version: 1, anchor: 'topic-1', updatedAt: '', checks: [] }).saved, false);
    assert.equal(nullState.getStandaloneBridge(key).anchor, 'topic-1');
    assert.equal(nullState.setStandaloneCheck(key, 'sec-1', true).saved, false);
    assert.equal(nullState.getStandaloneCheck(key, 'sec-1').checked, true);

    // Throwing storage.key during standalone scan degrades gracefully to session
    const flakyStorage = createMockStorage({ 'sem2_standalone_v1:x': '{}' });
    flakyStorage.key = () => { throw new Error('SecurityError'); };
    const flakyState = createStudyState({ storage: flakyStorage });
    assert.equal(flakyState.getStandaloneStatus(), 'session');

    // Standalone bridge/check state statuses: invalid, missing, corrupt, unsupported-version, ok
    const storage = createMockStorage({
      'sem2_standalone_v1:%E0%A4%A': '{"version":1}',
      'sem2_standalone_v1:not-canonical': '{"version":1}',
      'sem2_standalone_check_v1:no-colon': '{"version":1,"checked":true}',
      ['sem2_standalone_v1:' + encodeURIComponent(JSON.stringify(['os', 'lecture', '1']))]: '{"version":1,"anchor":"bad:anchor"}',
      ['sem2_standalone_check_v1:' + encodeURIComponent(key) + ':bad_v']: '{"version":7,"checked":true}'
    });
    const standaloneInspect = createStudyState({ storage });
    assert.equal(standaloneInspect.getStandaloneStatus(), 'corrupt');
    assert.equal(standaloneInspect.getStandaloneBridgeState('bad-key').status, 'invalid');
    assert.equal(standaloneInspect.getStandaloneBridgeState(key).status, 'missing');
    assert.equal(standaloneInspect.getStandaloneBridgeState(JSON.stringify(['os', 'lecture', '1'])).status, 'corrupt');
    assert.equal(standaloneInspect.getStandaloneCheckState('bad-key', 'c1').status, 'invalid');
    assert.equal(standaloneInspect.getStandaloneCheckState(key, 'bad/id').status, 'invalid');
    assert.equal(standaloneInspect.getStandaloneCheckState(key, 'missing-id').status, 'missing');
    assert.equal(standaloneInspect.getStandaloneCheckState(key, 'bad_v').status, 'unsupported-version');
    assert.equal(standaloneInspect.setStandaloneBridge(JSON.stringify(['os', 'lecture', '1']), { version: 1, anchor: 'ok', updatedAt: '', checks: [] }).reason, 'corrupt');
    assert.equal(standaloneInspect.setStandaloneCheck(key, 'bad_v', false).reason, 'unsupported-version');
    assert.equal(standaloneInspect.setStandaloneBridge(key, { version: 1, anchor: 'bad:anchor', updatedAt: '', checks: [] }).reason, 'invalid_bridge');
    assert.equal(standaloneInspect.setStandaloneCheck(key, 'bad/id', true).reason, 'invalid_check');

    // sessionOnly fallback on quota error & mirror write tolerance & replaceBundle recovery
    const qStorage = createMockStorage();
    const sState = createStudyState({ storage: qStorage });
    const origSet = qStorage.setItem.bind(qStorage);

    // Mirror write fails after op log succeeds -> op log still commits atomically
    qStorage.setItem = (k, v) => {
      if (k.startsWith('sem2_standalone_v1:')) throw new Error('mirror denied');
      origSet(k, v);
    };
    const bridgeRes = sState.setStandaloneBridge(key, { version: 1, anchor: 'sec-1', updatedAt: '', checks: ['c1'] });
    assert.equal(bridgeRes.saved, true);
    assert.equal(createStudyState({ storage: qStorage }).getStandaloneBridge(key).anchor, 'sec-1');

    // Quota failure puts instance into sessionOnly=true; subsequent updateItem stays in session without touching storage
    qStorage.setItem = () => {
      const err = new Error('QuotaExceededError');
      err.name = 'QuotaExceededError';
      throw err;
    };
    const failedUpdate = sState.updateItem(key, { startedAt: '2026-11-10T10:00:00Z' });
    assert.equal(failedUpdate.saved, false);
    assert.equal(failedUpdate.reason, 'quota');
    assert.equal(sState.getStatus(), 'session');

    // Even if storage recovers, non-replace updateItem stays sessionOnly until explicit replaceAll/replaceBundle
    let setCallsDuringSessionOnly = 0;
    qStorage.setItem = (k, v) => { setCallsDuringSessionOnly++; origSet(k, v); };
    const stillSession = sState.updateItem(key, { manualComplete: true });
    assert.equal(stillSession.saved, false);
    assert.equal(stillSession.reason, 'session');
    assert.equal(setCallsDuringSessionOnly, 0);
    assert.equal(sState.getItem(key).manualComplete, true);

    // replaceBundle rejects invalid candidates and journal corrupt/unsupported state without modifying bytes
    assert.equal(sState.replaceBundle(null).reason, 'invalid_candidate');
    assert.equal(sState.replaceBundle({
      studyState: { schemaVersion: 1, items: {} },
      standalone: { bridges: {}, checks: {}, baseline: { 'sem2_standalone_v1:x': '1:abc' } }
    }).reason, 'invalid_candidate');

    // Valid replaceBundle clears pending session overlay and restores persistent status
    const rev = sState.getRevisionToken();
    const bundleOk = sState.replaceBundle({
      studyState: { schemaVersion: 1, items: { [key]: { manualComplete: false } } },
      standalone: { bridges: {}, checks: {} },
      expectedRevision: rev
    });
    assert.equal(bundleOk.saved, true);
    assert.equal(sState.getStatus(), 'persistent');
    assert.equal(sState.getItem(key).manualComplete, false);
    assert.equal(sState.getItem(key).startedAt, undefined);

    // Concurrent corrupt journal check in replaceBundle (scope: 'journal')
    const beforeCorrupt = new Map(qStorage._store);
    qStorage.setItem('sem2_study_v1:meta', '{bad');
    const tabB = createStudyState({ storage: qStorage });
    const blockedJournal = sState.replaceBundle({
      studyState: { schemaVersion: 1, items: {} },
      standalone: { bridges: {}, checks: {} }
    });
    assert.equal(blockedJournal.saved, false);
    assert.equal(blockedJournal.reason, 'corrupt');
    assert.equal(blockedJournal.scope, 'journal');
    assert.equal(tabB.getStatus(), 'corrupt');
    assert.equal(qStorage.getItem('sem2_study_v1:meta'), '{bad');
    qStorage.removeItem('sem2_study_v1:meta');
    assert.deepEqual(new Map(qStorage._store), beforeCorrupt);
  });
});
