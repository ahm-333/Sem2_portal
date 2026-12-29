const { test, describe } = require('node:test');
const assert = require('node:assert/strict');
const { createStudyState } = require('../../js/shared/study-state.js');
const { createStudyBackup, MAX_BYTES } = require('../../js/shared/study-backup.js');
const { createStudyProgress } = require('../../js/shared/study-progress.js');
const { createPracticeStore } = require('../../js/shared/practice-store.js');
const { portal, STUDY_SCRIPTS } = require('../support/portal.cjs');

function createMockStorage(initial = {}) {
  const store = new Map(Object.entries(initial).map(([k, v]) => [k, String(v)]));
  const listeners = new Set();
  const stats = { setItemCalls: 0, keysWritten: [] };
  const api = {
    get length() { return store.size; },
    key(index) { return Array.from(store.keys())[index] ?? null; },
    getItem(key) { return store.has(key) ? store.get(key) : null; },
    setItem(key, value) {
      stats.setItemCalls++;
      stats.keysWritten.push(key);
      if (api._quotaOnCall && stats.setItemCalls >= api._quotaOnCall) {
        const err = new Error('QuotaExceededError');
        err.name = 'QuotaExceededError';
        throw err;
      }
      if (api._failWrites) {
        const err = new Error('QuotaExceededError');
        err.name = 'QuotaExceededError';
        throw err;
      }
      store.set(String(key), String(value));
    },
    removeItem(key) { store.delete(String(key)); },
    clear() { store.clear(); },
    _store: store,
    _stats: stats,
    _failWrites: false,
    _quotaOnCall: 0,
    _resetStats() { stats.setItemCalls = 0; stats.keysWritten.length = 0; },
    _subscribe(fn) { listeners.add(fn); return () => listeners.delete(fn); },
    _fire(key, newValue) {
      for (const fn of listeners) fn({ key, newValue });
    }
  };
  return api;
}

function createMockCatalog(entries = []) {
  const map = new Map(entries.map(e => [e.key, e]));
  return {
    key: (courseId, type, id) => JSON.stringify([String(courseId), String(type), String(id)]),
    get: (key) => map.get(key) || null,
    list: () => entries.slice()
  };
}

// The pages hand these modules to each other; a test gives them its own storage and catalogue.
function backupOf({ storage, state = createStudyState({ storage }), catalog = createMockCatalog([]), ...options }) {
  return createStudyBackup({
    state,
    catalog,
    progress: createStudyProgress({ catalog, state, courses: [] }),
    practice: createPracticeStore({ storage }),
    ...options
  });
}

describe('replacing the whole study journal at once', () => {
  test('replaceBundle commits journal, standalone bridges, and standalone checks in one setItem while keeping snapshot clean', () => {
    const lec0 = JSON.stringify(['computer-architecture', 'lecture', '0']);
    const ds2 = JSON.stringify(['data-structure', 'lecture', '2']);
    const db2 = JSON.stringify(['database-systems', 'lecture', '2']);
    const storage = createMockStorage({
      'sem2_student_profile': JSON.stringify({ group: 'B2', section: 6 }),
      'sem2_portal_theme': 'dark',
      ['sem2_standalone_v1:' + encodeURIComponent(db2)]: JSON.stringify({
        version: 1,
        anchor: 'topic-block-1',
        updatedAt: '2026-10-20T10:00:00Z',
        checks: []
      }),
      ['sem2_standalone_check_v1:' + encodeURIComponent(ds2) + ':sec-1']: JSON.stringify({
        version: 1,
        checked: true
      })
    });

    const state = createStudyState({ storage });
    state.updateItem(db2, { manualComplete: true });
    storage._resetStats();

    const bundle = {
      studyState: {
        schemaVersion: 1,
        items: {
          [lec0]: {
            startedAt: '2026-10-25T12:00:00Z',
            manualComplete: true,
            reader: { slideId: 4, tab: 'explanation', updatedAt: '2026-10-25T12:05:00Z' }
          }
        },
        lastUsed: { key: lec0, actionId: 'internal-study', updatedAt: '2026-10-25T12:05:00Z' }
      },
      standalone: {
        bridges: {
          [ds2]: {
            version: 1,
            anchor: 'section-3',
            updatedAt: '2026-10-25T12:10:00Z',
            checks: ['sec-2']
          }
        },
        checks: {
          [ds2]: {
            'sec-2': { version: 1, checked: true }
          }
        }
      }
    };

    const res = state.replaceBundle(bundle);
    assert.equal(res.saved, true);
    assert.equal(storage._stats.setItemCalls, 1, 'cross-store restore must commit via exactly one setItem call');

    // Journal snapshot stays strictly schemaVersion 1 without standalone leakage
    const snap = state.getSnapshot();
    assert.deepEqual(Object.keys(snap).sort(), ['items', 'lastUsed', 'schemaVersion']);
    assert.equal(snap.items[db2], undefined, 'replaced journal removes prior db2 item');
    assert.equal(snap.items[lec0]?.manualComplete, true);

    // Standalone state reflects atomic bundle replacement (including clearing prior db2 bridge & ds2 sec-1)
    assert.equal(state.getStandaloneBridge(db2), null, 'prior pre-restore bridge is superseded atomically');
    assert.deepEqual(state.getStandaloneBridge(ds2), bundle.standalone.bridges[ds2]);
    assert.equal(state.getStandaloneCheck(ds2, 'sec-1'), null, 'prior check sec-1 is cleared atomically');
    assert.deepEqual(state.getStandaloneCheck(ds2, 'sec-2'), { version: 1, checked: true });

    // Unrelated preference keys stay untouched
    assert.equal(storage.getItem('sem2_student_profile'), JSON.stringify({ group: 'B2', section: 6 }));
    assert.equal(storage.getItem('sem2_portal_theme'), 'dark');
  });

  test('replaceBundle preserves all prior journal and standalone bytes untouched on quota failure', () => {
    const ds2 = JSON.stringify(['data-structure', 'lecture', '2']);
    const db2 = JSON.stringify(['database-systems', 'lecture', '2']);
    const bridgeKey = 'sem2_standalone_v1:' + encodeURIComponent(db2);
    const checkKey = 'sem2_standalone_check_v1:' + encodeURIComponent(ds2) + ':sec-1';
    const storage = createMockStorage({
      [bridgeKey]: JSON.stringify({ version: 1, anchor: 'topic-block-2', updatedAt: '2026-10-20T10:00:00Z', checks: [] }),
      [checkKey]: JSON.stringify({ version: 1, checked: true })
    });
    const state = createStudyState({ storage });
    state.updateItem(db2, { manualComplete: true });
    const storeBefore = new Map(storage._store);
    const snapBefore = state.getSnapshot();
    const standaloneBefore = state.getStandaloneSnapshot();

    storage._failWrites = true;
    const res = state.replaceBundle({
      studyState: { schemaVersion: 1, items: {} },
      standalone: { bridges: {}, checks: {} }
    });

    assert.equal(res.saved, false);
    assert.equal(res.reason, 'quota');
    assert.deepEqual(new Map(storage._store), storeBefore);
    assert.deepEqual(state.getSnapshot(), snapBefore);
    assert.deepEqual(state.getStandaloneSnapshot(), standaloneBefore);
  });

  test('replaceBundle refuses corrupt or future-version standalone bytes without mutating anything', () => {
    const db2 = JSON.stringify(['database-systems', 'lecture', '2']);
    const bridgeKey = 'sem2_standalone_v1:' + encodeURIComponent(db2);
    const checkKey = 'sem2_standalone_check_v1:' + encodeURIComponent(db2) + ':sec-1';

    for (const [k, badRaw, expectedStatus] of [
      [bridgeKey, '{"version":1,', 'corrupt'],
      [bridgeKey, JSON.stringify({ version: 99, anchor: 'topic-block-1', updatedAt: '', checks: [] }), 'unsupported-version'],
      [checkKey, JSON.stringify({ version: 4, checked: true }), 'unsupported-version']
    ]) {
      const storage = createMockStorage({ [k]: badRaw });
      const state = createStudyState({ storage });
      assert.equal(state.getStandaloneStatus(), expectedStatus);
      // Journal status remains independent for non-backup lesson resilience
      assert.equal(state.getStatus(), 'persistent');
      const res = state.replaceBundle({
        studyState: { schemaVersion: 1, items: {} },
        standalone: { bridges: {}, checks: {} }
      });
      assert.equal(res.saved, false);
      assert.equal(res.reason, expectedStatus);
      assert.equal(storage.getItem(k), badRaw);
    }
  });

  test('getRevisionToken changes on concurrent journal or standalone edits and blocks stale replaceBundle', () => {
    const ds2 = JSON.stringify(['data-structure', 'lecture', '2']);
    const storage = createMockStorage();
    const tabA = createStudyState({ storage });
    const tabB = createStudyState({ storage });

    const revBefore = tabA.getRevisionToken();
    tabB.setStandaloneCheck(ds2, 'sec-1', true);
    const revAfter = tabA.getRevisionToken();
    assert.notEqual(revAfter, revBefore);

    const staleAttempt = tabA.replaceBundle({
      studyState: { schemaVersion: 1, items: {} },
      standalone: { bridges: {}, checks: {} },
      expectedRevision: revBefore
    });
    assert.equal(staleAttempt.saved, false);
    assert.equal(staleAttempt.reason, 'concurrent_change');
    assert.equal(tabB.getStandaloneCheck(ds2, 'sec-1')?.checked, true);
  });
});

describe('export, validation, preview and restore', () => {
  function sampleCatalog() {
    return createMockCatalog([
      {
        key: JSON.stringify(['database-systems', 'lecture', '2']),
        courseId: 'database-systems',
        type: 'lecture',
        id: '2',
        study: {
          totalSlides: 30,
          hasFullQuiz: true,
          quizVersion: '0f77d6ceae5a',
          questionCount: 2,
          questionIds: [1, 2],
          optionCounts: [4, 3]
        }
      },
      {
        key: JSON.stringify(['computer-architecture', 'lecture', '0']),
        courseId: 'computer-architecture',
        type: 'lecture',
        id: '0',
        study: null
      },
      {
        key: JSON.stringify(['data-structure', 'lecture', '2']),
        courseId: 'data-structure',
        type: 'lecture',
        id: '2',
        study: null
      }
    ]);
  }

  function makeValidEnvelope(overrides = {}) {
    const db2 = JSON.stringify(['database-systems', 'lecture', '2']);
    const lec0 = JSON.stringify(['computer-architecture', 'lecture', '0']);
    const ds2 = JSON.stringify(['data-structure', 'lecture', '2']);
    const base = {
      project: 'sem2-portal-study',
      formatVersion: 1,
      schemaVersion: 1,
      exportedAt: '2026-11-12T10:00:00.000Z',
      payload: {
        studyState: {
          schemaVersion: 1,
          items: {
            [db2]: {
              startedAt: '2026-11-10T09:00:00.000Z',
              reader: { slideId: 5, tab: 'explanation', updatedAt: '2026-11-10T09:05:00.000Z' },
              quiz: {
                version: '0f77d6ceae5a',
                answers: { '1': 2 },
                activeQuestionId: 2,
                completedVersions: ['old-v0'],
                lastCompleted: { version: 'old-v0', score: 1, total: 2, completedAt: '2026-11-09T09:00:00.000Z' },
                bestCompleted: { version: 'old-v0', score: 1, total: 2, completedAt: '2026-11-09T09:00:00.000Z' },
                archivedResults: [{ version: 'old-v0', score: 1, total: 2, completedAt: '2026-11-09T09:00:00.000Z' }]
              }
            },
            [lec0]: {
              startedAt: '2026-11-11T08:00:00.000Z',
              manualComplete: true
            }
          },
          lastUsed: { key: db2, actionId: 'internal-study', updatedAt: '2026-11-10T09:05:00.000Z' }
        },
        standalone: {
          bridges: {
            [ds2]: {
              version: 1,
              anchor: 'section-2',
              updatedAt: '2026-11-11T12:00:00.000Z',
              checks: ['sec-1']
            }
          },
          checks: {
            [ds2]: {
              'sec-1': { version: 1, checked: true }
            }
          }
        }
      }
    };
    return Object.assign(base, overrides);
  }

  test('coverage manifest names all included and excluded stores explicitly and enforces MAX_BYTES constant', () => {
    assert.equal(MAX_BYTES, 1048576);
    const storage = createMockStorage();
    const state = createStudyState({ storage });
    const backup = backupOf({ storage, state, catalog: sampleCatalog() });
    const manifest = backup.getCoverageManifest();

    const incKeys = manifest.included.flatMap(entry => entry.keys);
    const excKeys = manifest.excluded.flatMap(entry => entry.keys);
    assert.ok(incKeys.some(k => k.includes('sem2_study_v1')));
    assert.ok(incKeys.some(k => k.includes('sem2_standalone_v1')));
    assert.ok(incKeys.some(k => k.includes('sem2_standalone_check_v1')));
    assert.ok(incKeys.some(k => k.includes('chapter_quiz')));
    assert.ok(incKeys.some(k => k.includes('question_bank_bookmarks')));
    assert.ok(incKeys.some(k => k.includes('sem2_rw_lesson')));
    for (const expectedExcluded of [
      'sem2_student_profile',
      'sem2_portal_theme',
      'sem2_active_exam_v1',
      'sem2_study_timer_',
      'sem2_read_notifications_v1',
      'sem2_quiz_choices_v1',
      'sem2_cg_chapter'
    ]) {
      assert.ok(excKeys.some(k => k.includes(expectedExcluded)), `Manifest must explicitly exclude ${expectedExcluded}`);
    }
  });

  test('pre-parse size guard rejects >1 MiB UTF-8 strings and byte buffers BEFORE calling JSON.parse', () => {
    const storage = createMockStorage();
    const state = createStudyState({ storage });
    const backup = backupOf({ storage, state, catalog: sampleCatalog() });

    // Multi-byte Arabic string: < 1,048,576 UTF-16 code units, > 1,048,576 UTF-8 bytes
    const arabicBig = '"' + 'م'.repeat(600000) + '"';
    assert.ok(arabicBig.length < MAX_BYTES);
    assert.ok(Buffer.byteLength(arabicBig, 'utf8') > MAX_BYTES);

    const origParse = JSON.parse;
    let parseCalls = 0;
    JSON.parse = (...args) => { parseCalls++; return origParse(...args); };
    try {
      const resStr = backup.inspectBackup(arabicBig);
      assert.equal(resStr.ok, false);
      assert.equal(resStr.reason, 'file_too_large');

      const oversizedBytes = new Uint8Array(MAX_BYTES + 1);
      oversizedBytes.fill(32);
      const resBytes = backup.inspectBackup(oversizedBytes);
      assert.equal(resBytes.ok, false);
      assert.equal(resBytes.reason, 'file_too_large');

      const resEmpty = backup.inspectBackup('   ');
      assert.equal(resEmpty.ok, false);
      assert.equal(resEmpty.reason, 'empty');

      assert.equal(parseCalls, 0, 'Oversized or empty inputs must be rejected strictly before JSON.parse');
    } finally {
      JSON.parse = origParse;
    }
  });

  test('inspectBackup rejects prototype pollution, unknown fields, bad versions, invalid anchors/urls, and out-of-range quiz choices', () => {
    const storage = createMockStorage();
    const state = createStudyState({ storage });
    const backup = backupOf({ storage, state, catalog: sampleCatalog() });
    const db2 = JSON.stringify(['database-systems', 'lecture', '2']);
    const ds2 = JSON.stringify(['data-structure', 'lecture', '2']);

    const badPayloads = [
      '{"__proto__":{"polluted":true}}',
      JSON.stringify({ ...makeValidEnvelope(), project: 'other-site' }),
      JSON.stringify({ ...makeValidEnvelope(), formatVersion: 9 }),
      JSON.stringify({ ...makeValidEnvelope(), schemaVersion: 2 }),
      JSON.stringify({ ...makeValidEnvelope(), exportedAt: 'not-a-date' }),
      JSON.stringify({ ...makeValidEnvelope(), extraTop: true }),
      JSON.stringify((() => {
        const env = makeValidEnvelope();
        env.payload.studyState.items['not-canonical'] = { manualComplete: true };
        return env;
      })()),
      JSON.stringify((() => {
        const env = makeValidEnvelope();
        env.payload.studyState.lastUsed.actionId = 'javascript:alert(1)';
        return env;
      })()),
      JSON.stringify((() => {
        const env = makeValidEnvelope();
        env.payload.standalone.bridges[ds2].anchor = 'javascript:alert(1)';
        return env;
      })()),
      JSON.stringify((() => {
        const env = makeValidEnvelope();
        env.payload.standalone.checks[ds2]['bad/check'] = { version: 1, checked: true };
        return env;
      })()),
      JSON.stringify((() => {
        const env = makeValidEnvelope();
        env.payload.studyState.items[db2].quiz.answers = { '999': 0 }; // Unknown questionId for current quizVersion
        return env;
      })()),
      JSON.stringify((() => {
        const env = makeValidEnvelope();
        env.payload.studyState.items[db2].quiz.answers = { '2': 3 }; // Out-of-bounds choice (optionCounts[1] === 3 -> valid 0..2)
        return env;
      })()),
      JSON.stringify((() => {
        const env = makeValidEnvelope();
        env.payload.studyState.items[db2].quiz.lastCompleted = {
          version: '0f77d6ceae5a', score: 1, total: 99, completedAt: '2026-11-10T09:05:00.000Z'
        };
        return env;
      })())
    ];

    for (const raw of badPayloads) {
      const inspected = backup.inspectBackup(raw);
      assert.equal(inspected.ok, false, `Payload should fail validation: ${raw.slice(0, 140)}`);
    }
    assert.equal(({}).polluted, undefined, 'Object.prototype must stay clean');
  });

  test('old quizVersion preserves results and completedVersions while clearing stale draft answers; valid orphan records and ID 0 survive', () => {
    const storage = createMockStorage();
    const state = createStudyState({ storage });
    const backup = backupOf({ storage, state, catalog: sampleCatalog() });
    const db2 = JSON.stringify(['database-systems', 'lecture', '2']);
    const orphan = JSON.stringify(['archived-course', 'lecture', '7']);

    const env = makeValidEnvelope();
    env.payload.studyState.items[db2].quiz = {
      version: 'stale-v0',
      answers: { '1': 0, '99': 1 },
      activeQuestionId: 99,
      completedVersions: ['stale-v0'],
      lastCompleted: { version: 'stale-v0', score: 5, total: 5, completedAt: '2026-10-01T10:00:00.000Z' },
      bestCompleted: { version: 'stale-v0', score: 5, total: 5, completedAt: '2026-10-01T10:00:00.000Z' },
      archivedResults: [{ version: 'stale-v0', score: 5, total: 5, completedAt: '2026-10-01T10:00:00.000Z' }]
    };
    env.payload.studyState.items[orphan] = {
      startedAt: '2026-10-02T10:00:00.000Z',
      manualComplete: true
    };

    const inspected = backup.inspectBackup(JSON.stringify(env));
    assert.equal(inspected.ok, true);
    assert.equal(inspected.preview.incoming.staleQuizCount, 1);
    assert.equal(inspected.preview.incoming.orphanCount, 1);

    const restored = backup.restoreBackup(JSON.stringify(env), {
      confirmed: true,
      expectedRevision: inspected.preview.revisionToken
    });
    assert.equal(restored.restored, true);

    const dbItem = state.getItem(db2);
    assert.deepEqual(dbItem.quiz.answers, {}, 'Stale quiz answers must not apply to changed quiz questions');
    assert.equal(dbItem.quiz.activeQuestionId, undefined);
    assert.deepEqual(dbItem.quiz.completedVersions, ['stale-v0']);
    assert.equal(dbItem.quiz.lastCompleted.score, 5);
    assert.equal(state.getItem(orphan)?.manualComplete, true, 'Valid orphan item must be preserved');
    assert.equal(state.getItem(JSON.stringify(['computer-architecture', 'lecture', '0']))?.manualComplete, true);
  });

  test('exportBackup excludes profile/theme/timers/exams/legacy keys and refuses corrupt or future-version backing stores', () => {
    const ds2 = JSON.stringify(['data-structure', 'lecture', '2']);
    const lec0 = JSON.stringify(['computer-architecture', 'lecture', '0']);

    const storage = createMockStorage({
      'sem2_student_profile': JSON.stringify({ group: 'B1', section: 2 }),
      'sem2_portal_theme': 'reading',
      ['sem2_active_exam_v1:' + encodeURIComponent(ds2)]: JSON.stringify({ started: true }),
      'sem2_study_timer_sessions_v1': JSON.stringify([{ mins: 25 }]),
      'sem2_ds_question_bank_bookmarks': JSON.stringify(['L1-Q1', 'L2-Q4']),
      'sem2_cg_chapter1_answers_v1': JSON.stringify({ q1: 'a' })
    });
    const state = createStudyState({ storage });
    state.updateItem(lec0, { manualComplete: true });
    state.setStandaloneBridge(ds2, { version: 1, anchor: 'sec-1', updatedAt: '2026-11-12T08:00:00.000Z', checks: ['c1'] });
    state.setStandaloneCheck(ds2, 'c1', true);

    const backup = backupOf({
      storage,
      state,
      catalog: sampleCatalog(),
      now: () => '2026-11-12T15:30:00.000Z'
    });
    const exported = backup.exportBackup();
    assert.equal(exported.ok, true);
    assert.equal(exported.fileName, 'sem2-study-backup-2026-11-12.json');
    assert.equal(exported.envelope.project, 'sem2-portal-study');
    assert.equal(exported.envelope.formatVersion, 2);
    assert.equal(exported.envelope.schemaVersion, 1);
    assert.equal(exported.json.includes('sem2_student_profile'), false);
    assert.equal(exported.json.includes('sem2_portal_theme'), false);
    assert.equal(exported.json.includes('sem2_active_exam_v1'), false);
    assert.equal(exported.json.includes('sem2_study_timer_sessions_v1'), false);
    assert.deepEqual(exported.envelope.payload.practice, { sem2_ds_question_bank_bookmarks: ['L1-Q1', 'L2-Q4'] });
    assert.equal(exported.json.includes('sem2_cg_chapter1_answers_v1'), false);

    // Corrupt standalone store blocks both export and restore without altering raw bytes
    const corruptStorage = createMockStorage({
      ['sem2_standalone_v1:' + encodeURIComponent(ds2)]: '{"version":99}'
    });
    const corruptState = createStudyState({ storage: corruptStorage });
    const corruptBackup = backupOf({ storage: corruptStorage, state: corruptState, catalog: sampleCatalog() });
    assert.equal(corruptBackup.exportBackup().ok, false);
    const attemptRestore = corruptBackup.restoreBackup(exported.json, { confirmed: true });
    assert.equal(attemptRestore.restored, false);
    assert.equal(attemptRestore.reason, 'unsupported-version');
    assert.equal(corruptStorage.getItem('sem2_standalone_v1:' + encodeURIComponent(ds2)), '{"version":99}');
  });

  test('restoreBackup requires confirmation, detects concurrent changes, preserves exclusions, and rolls back cleanly on quota error', () => {
    const ds2 = JSON.stringify(['data-structure', 'lecture', '2']);
    const db2 = JSON.stringify(['database-systems', 'lecture', '2']);
    const storage = createMockStorage({
      'sem2_student_profile': JSON.stringify({ group: 'B3', section: 9 }),
      'sem2_portal_theme': 'dark',
      'sem2_read_notifications_v1': JSON.stringify(['n1']),
      ['sem2_active_exam_v1:' + encodeURIComponent(db2)]: JSON.stringify({ active: true })
    });
    const tabA = createStudyState({ storage });
    const tabB = createStudyState({ storage });
    tabA.setStandaloneCheck(ds2, 'sec-old', true);

    const backupA = backupOf({ storage, state: tabA, catalog: sampleCatalog() });
    const incomingJson = JSON.stringify(makeValidEnvelope());

    // Inspect builds preview without mutating state
    const previewRes = backupA.inspectBackup(incomingJson);
    assert.equal(previewRes.ok, true);
    assert.equal(previewRes.preview.formatVersion, 1);
    assert.equal(previewRes.preview.schemaVersion, 1);
    assert.equal(previewRes.preview.current.checkCount, 1);
    assert.equal(previewRes.preview.incoming.itemCount, 2);
    assert.equal(previewRes.preview.incoming.readerCount, 1);
    assert.equal(previewRes.preview.incoming.quizCount, 1);
    assert.equal(previewRes.preview.incoming.bridgeCount, 1);
    assert.equal(previewRes.preview.incoming.checkCount, 1);
    assert.equal(tabA.getStandaloneCheck(ds2, 'sec-old')?.checked, true);

    // Must not write without confirmed: true
    const unconfirmed = backupA.restoreBackup(incomingJson);
    assert.equal(unconfirmed.restored, false);
    assert.equal(unconfirmed.reason, 'confirmation_required');

    // Simulate concurrent edit by another tab between preview and confirm
    tabB.updateItem(db2, { manualComplete: true });
    const conflict = backupA.restoreBackup(incomingJson, {
      confirmed: true,
      expectedRevision: previewRes.preview.revisionToken
    });
    assert.equal(conflict.restored, false);
    assert.equal(conflict.reason, 'concurrent_change');
    assert.ok(conflict.refreshedPreview);
    assert.equal(conflict.refreshedPreview.current.itemCount, 1);

    // Quota exhaustion during confirmed restore with fresh revision keeps prior bytes intact
    storage._resetStats();
    storage._failWrites = true;
    const storeSnapshotBeforeQuota = new Map(storage._store);
    const quotaFail = backupA.restoreBackup(incomingJson, {
      confirmed: true,
      expectedRevision: conflict.refreshedPreview.revisionToken
    });
    assert.equal(quotaFail.restored, false);
    assert.equal(quotaFail.reason, 'quota');
    assert.deepEqual(new Map(storage._store), storeSnapshotBeforeQuota);

    // Re-enable writes -> single-setItem atomic restore succeeds with fresh revision
    storage._failWrites = false;
    storage._resetStats();
    const revFresh = tabA.getRevisionToken();
    const okRes = backupA.restoreBackup(incomingJson, { confirmed: true, expectedRevision: revFresh });
    assert.equal(okRes.restored, true);
    assert.equal(storage._stats.setItemCalls, 1, 'Complete cross-store restore must use a single setItem commit');

    // Fresh tab reads all restored journal + standalone state consistently
    const freshTab = createStudyState({ storage });
    assert.equal(freshTab.getItem(db2)?.quiz?.answers?.['1'], 2);
    assert.equal(freshTab.getStandaloneBridge(ds2)?.anchor, 'section-2');
    assert.equal(freshTab.getStandaloneCheck(ds2, 'sec-1')?.checked, true);
    assert.equal(freshTab.getStandaloneCheck(ds2, 'sec-old'), null);

    // Excluded keys remained untouched
    assert.equal(storage.getItem('sem2_student_profile'), JSON.stringify({ group: 'B3', section: 9 }));
    assert.equal(storage.getItem('sem2_portal_theme'), 'dark');
    assert.equal(storage.getItem('sem2_read_notifications_v1'), JSON.stringify(['n1']));
    assert.equal(storage.getItem('sem2_active_exam_v1:' + encodeURIComponent(db2)), JSON.stringify({ active: true }));
  });
});

test('confirmed backup restore works without an optional revision token', () => {
  const backup = backupOf({ storage: createMockStorage() });
  const exported = backup.exportBackup();
  const result = backup.restoreBackup(exported.json, { confirmed: true });
  assert.equal(result.restored, true, JSON.stringify(result));
});

test('deeply nested backup input returns a validation error without throwing or writing', () => {
  const storage = createMockStorage();
  const state = createStudyState({ storage });
  const backup = backupOf({ storage, state });
  const nested = '{"x":'.repeat(10000) + 'null' + '}'.repeat(10000);
  assert.ok(Buffer.byteLength(nested) < backup.MAX_BYTES);
  const result = backup.inspectBackup(nested);
  assert.equal(result.ok, false);
  assert.equal(result.reason, 'unsafe_value');
  assert.equal(backup.restoreBackup(nested, { confirmed: true }).restored, false);
  assert.equal(storage._stats.setItemCalls, 0);
});

describe('size limits, every published item, and refused files', () => {

  function loadRealCatalog() {
    const { window, load } = portal();
    load(...STUDY_SCRIPTS);
    return window.PortalCatalog;
  }

  function makeMinimalValidEnvelope(extraBridgeAnchor = 'a') {
    const key = JSON.stringify(['data-structure', 'lecture', '0']);
    return {
      project: 'sem2-portal-study',
      formatVersion: 1,
      schemaVersion: 1,
      exportedAt: '2026-11-12T10:00:00.000Z',
      payload: {
        studyState: {
          schemaVersion: 1,
          items: { [key]: { manualComplete: true } }
        },
        standalone: {
          bridges: {
            [key]: { version: 1, anchor: extraBridgeAnchor, updatedAt: '', checks: [] }
          },
          checks: {}
        }
      }
    };
  }

  test('exact 1,048,576-byte UTF-8 boundary (ASCII, Arabic, surrogate pairs) and ArrayBuffer / invalid UTF-8 inputs', () => {
    const storage = createMockStorage();
    const state = createStudyState({ storage });
    const backup = backupOf({ storage, state });

    // Exact MAX_BYTES valid ASCII JSON passes; MAX_BYTES + 1 fails pre-parse
    const baseJson = JSON.stringify(makeMinimalValidEnvelope(''));
    const padLen = MAX_BYTES - Buffer.byteLength(baseJson, 'utf8');
    assert.ok(padLen > 0);
    const exactAsciiJson = JSON.stringify(makeMinimalValidEnvelope('a'.repeat(padLen)));
    assert.equal(Buffer.byteLength(exactAsciiJson, 'utf8'), MAX_BYTES);
    assert.equal(backup.inspectBackup(exactAsciiJson).ok, true);

    const overAsciiJson = JSON.stringify(makeMinimalValidEnvelope('a'.repeat(padLen + 1)));
    assert.equal(Buffer.byteLength(overAsciiJson, 'utf8'), MAX_BYTES + 1);

    // Exact MAX_BYTES ArrayBuffer passes; MAX_BYTES + 1 ArrayBuffer fails pre-parse
    const exactBuf = Buffer.from(exactAsciiJson, 'utf8');
    const exactArrayBuffer = exactBuf.buffer.slice(exactBuf.byteOffset, exactBuf.byteOffset + exactBuf.byteLength);
    assert.equal(backup.inspectBackup(exactArrayBuffer).ok, true);

    const overBuf = Buffer.from(overAsciiJson, 'utf8');
    const overArrayBuffer = overBuf.buffer.slice(overBuf.byteOffset, overBuf.byteOffset + overBuf.byteLength);

    // Multi-byte UTF-8 boundary: 2-byte Arabic ('م'), 3-byte ('€'), and 4-byte surrogate pair ('😀')
    const multiUnitChunk = 'م€😀'; // 2 + 3 + 4 = 9 UTF-8 bytes, 4 UTF-16 code units
    const prefix = '{"project":"';
    const suffix = '"}';
    const targetInnerBytes = MAX_BYTES - Buffer.byteLength(prefix + suffix, 'utf8');
    const repeats = Math.floor(targetInnerBytes / 9);
    const rem = targetInnerBytes - repeats * 9;
    const exactMultiJson = prefix + multiUnitChunk.repeat(repeats) + 'x'.repeat(rem) + suffix;
    assert.equal(Buffer.byteLength(exactMultiJson, 'utf8'), MAX_BYTES);

    const overMultiJson = prefix + multiUnitChunk.repeat(repeats) + 'x'.repeat(rem + 1) + suffix;
    assert.equal(Buffer.byteLength(overMultiJson, 'utf8'), MAX_BYTES + 1);

    const origParse = JSON.parse;
    let parseCalls = 0;
    JSON.parse = (...args) => { parseCalls++; return origParse(...args); };
    try {
      // Exact multi-byte 1 MiB string MUST pass the pre-parse byte check and reach JSON.parse
      parseCalls = 0;
      const multiOkBoundary = backup.inspectBackup(exactMultiJson);
      assert.equal(parseCalls, 1);
      assert.notEqual(multiOkBoundary.reason, 'file_too_large');

      // 1 byte over (both ASCII, ArrayBuffer, and multi-byte) MUST fail BEFORE JSON.parse
      parseCalls = 0;
      assert.equal(backup.inspectBackup(overAsciiJson).reason, 'file_too_large');
      assert.equal(backup.inspectBackup(overArrayBuffer).reason, 'file_too_large');
      assert.equal(backup.inspectBackup(overMultiJson).reason, 'file_too_large');
      // Lone high surrogate (counted as 3 UTF-8 bytes) pushing over limit
      const loneSurrogateOver = prefix + multiUnitChunk.repeat(repeats) + 'x'.repeat(Math.max(0, rem - 1)) + '\ud800' + suffix;
      assert.equal(backup.inspectBackup(loneSurrogateOver).reason, 'file_too_large');
      assert.equal(parseCalls, 0);

      // Empty ArrayBuffer, whitespace Uint8Array, non-buffer/string input, and invalid UTF-8 bytes
      assert.equal(backup.inspectBackup(new ArrayBuffer(0)).reason, 'empty');
      assert.equal(backup.inspectBackup(new Uint8Array([32, 10, 9])).reason, 'empty');
      assert.equal(backup.inspectBackup(12345).reason, 'invalid_format');
      assert.equal(backup.inspectBackup(new Uint8Array([0xff, 0xfe, 0x80])).reason, 'invalid_json');
      const badUtf8Ab = new Uint8Array([0xc3, 0x28]).buffer;
      assert.equal(backup.inspectBackup(badUtf8Ab).reason, 'invalid_json');
      assert.equal(parseCalls, 0);
    } finally {
      JSON.parse = origParse;
    }
  });

  test('exportBackup falls back to compact JSON before returning file_too_large', () => {
    const storage = createMockStorage();
    const state = createStudyState({ storage });
    // Build many small check entries so pretty-printed indentation pushes > 1 MiB while compact JSON fits <= 1 MiB
    const baseKey = JSON.stringify(['data-structure', 'lecture', '0']);
    const checks = {};
    for (let i = 0; i < 12500; i++) {
      checks['chk_' + i] = { version: 1, checked: i % 2 === 0 };
    }
    state.replaceBundle({
      studyState: { schemaVersion: 1, items: { [baseKey]: { manualComplete: true } } },
      standalone: { bridges: {}, checks: { [baseKey]: checks } }
    });

    const backup = backupOf({ storage, state, now: () => '2026-11-12T10:00:00.000Z' });
    const exported = backup.exportBackup();
    assert.equal(exported.ok, true);
    assert.ok(exported.bytes <= MAX_BYTES);
    assert.ok(Buffer.byteLength(JSON.stringify(exported.envelope, null, 2), 'utf8') > MAX_BYTES, 'Pretty JSON must exceed 1 MiB to prove compact fallback ran');
    assert.equal(exported.json, JSON.stringify(exported.envelope));
    assert.equal(backup.inspectBackup(exported.json).ok, true);

    // Push past MAX_BYTES even in compact JSON -> file_too_large
    const hugeAnchor = 'a'.repeat(MAX_BYTES);
    state.setStandaloneBridge(baseKey, { version: 1, anchor: hugeAnchor, updatedAt: '', checks: [] });
    const tooBig = backup.exportBackup();
    assert.equal(tooBig.ok, false);
    assert.equal(tooBig.reason, 'file_too_large');
  });

  test('lastUsed: null, out-of-catalog activeQuestionId preservation, and concurrent standalone/journal expectedRevision checks', () => {
    const storage = createMockStorage();
    const tabA = createStudyState({ storage });
    const tabB = createStudyState({ storage });
    const catalog = loadRealCatalog();
    const backupA = backupOf({ storage, state: tabA, catalog });

    const orphanKey = JSON.stringify(['retired-course', 'lecture', '5']);
    const nonQuizKey = JSON.stringify(['computer-architecture', 'lecture', '0']);
    const fullQuizKey = JSON.stringify(['database-systems', 'lecture', '2']);
    const fullEntry = catalog.get(fullQuizKey);
    assert.ok(fullEntry?.study?.hasFullQuiz);

    const env = {
      project: 'sem2-portal-study',
      formatVersion: 1,
      schemaVersion: 1,
      exportedAt: '2026-11-12T10:00:00.000Z',
      payload: {
        studyState: {
          schemaVersion: 1,
          items: {
            [orphanKey]: {
              quiz: { version: 'legacy-q1', answers: { 'q:1': 2 }, activeQuestionId: 'q:1' }
            },
            [nonQuizKey]: {
              quiz: { version: 'notes-q1', answers: { '0': 1 }, activeQuestionId: 0 }
            }
          },
          lastUsed: null
        },
        standalone: { bridges: {}, checks: {} }
      }
    };

    const inspected = backupA.inspectBackup(JSON.stringify(env));
    assert.equal(inspected.ok, true);
    assert.equal(inspected.normalized.studyState.lastUsed, null);

    // Concurrent standalone edit between preview and restore triggers concurrent_change
    tabB.setStandaloneBridge(nonQuizKey, { version: 1, anchor: 'topic-block-1', updatedAt: '', checks: [] });
    const conflict = backupA.restoreBackup(JSON.stringify(env), {
      confirmed: true,
      expectedRevision: inspected.preview.revisionToken
    });
    assert.equal(conflict.restored, false);
    assert.equal(conflict.reason, 'concurrent_change');
    assert.ok(conflict.refreshedPreview);

    // Re-confirming with refreshed revision succeeds and preserves lastUsed: null + activeQuestionId
    const restored = backupA.restoreBackup(JSON.stringify(env), {
      confirmed: true,
      expectedRevision: conflict.refreshedPreview.revisionToken
    });
    assert.equal(restored.restored, true);
    assert.equal(tabA.getSnapshot().lastUsed, null);
    assert.equal(tabA.getItem(orphanKey).quiz.activeQuestionId, 'q:1');
    assert.equal(tabA.getItem(nonQuizKey).quiz.activeQuestionId, 0);

    // In-catalog hasFullQuiz item rejects unknown activeQuestionId
    const badActiveEnv = makeMinimalValidEnvelope();
    badActiveEnv.payload.studyState.items[fullQuizKey] = {
      quiz: {
        version: fullEntry.study.quizVersion,
        answers: { [String(fullEntry.study.questionIds[0])]: 0 },
        activeQuestionId: 'unknown-question-999'
      }
    };
    assert.equal(backupA.inspectBackup(JSON.stringify(badActiveEnv)).reason, 'invalid_quiz_answer');
  });

  test('v1 catalog parity across all PortalCatalog keys and KEY_PART_RE / SAFE_ID_RE ASCII boundary invariants', () => {
    const catalog = loadRealCatalog();
    const entries = catalog.list();
    assert.ok(entries.length > 50, `Expected full v1 catalog, got ${entries.length} entries`);

    // Verify every single PortalCatalog key round-trips cleanly through inspect -> restore -> export
    const items = {};
    for (const entry of entries) {
      if (entry.study && entry.study.hasFullQuiz) {
        const qId = String(entry.study.questionIds[0]);
        items[entry.key] = {
          startedAt: '2026-11-12T10:00:00.000Z',
          quiz: {
            version: entry.study.quizVersion,
            answers: { [qId]: 0 },
            activeQuestionId: entry.study.questionIds[0]
          }
        };
      } else {
        items[entry.key] = {
          startedAt: '2026-11-12T10:00:00.000Z',
          manualComplete: true
        };
      }
    }

    const storage = createMockStorage();
    const state = createStudyState({ storage });
    const backup = backupOf({ storage, state, catalog, now: () => '2026-11-12T10:00:00.000Z' });
    const fullEnvelope = {
      project: 'sem2-portal-study',
      formatVersion: 1,
      schemaVersion: 1,
      exportedAt: '2026-11-12T10:00:00.000Z',
      payload: {
        studyState: { schemaVersion: 1, items },
        standalone: { bridges: {}, checks: {} }
      }
    };

    const inspected = backup.inspectBackup(JSON.stringify(fullEnvelope));
    assert.equal(inspected.ok, true);
    assert.equal(inspected.preview.incoming.itemCount, entries.length);
    assert.equal(inspected.preview.incoming.orphanCount, 0);
    assert.equal(inspected.preview.incoming.staleQuizCount, 0);

    const restored = backup.restoreBackup(JSON.stringify(fullEnvelope), {
      confirmed: true,
      expectedRevision: inspected.preview.revisionToken
    });
    assert.equal(restored.restored, true);

    const exported = backup.exportBackup();
    assert.equal(exported.ok, true);
    assert.equal(exported.summary.itemCount, entries.length);
    for (const entry of entries) {
      assert.ok(state.getItem(entry.key), `Expected catalog key ${entry.key} to survive restore`);
    }

    // Documented current KEY_PART_RE / SAFE_ID_RE ASCII boundary invariants (L1-16 / S2-10)
    const token64 = 'a'.repeat(64);
    const token65 = 'a'.repeat(65);
    const validKey64 = JSON.stringify([token64, 'lecture', token64]);
    const boundaryEnv = makeMinimalValidEnvelope();
    boundaryEnv.payload.studyState.items[validKey64] = {
      quiz: {
        version: token64,
        answers: { 'sec:q-1.a_b': 0, [token64]: 1 },
        activeQuestionId: 'sec:q-1.a_b',
        completedVersions: [token64]
      }
    };
    boundaryEnv.payload.studyState.lastUsed = {
      key: validKey64,
      actionId: token64,
      updatedAt: '2026-11-12T10:00:00.000Z'
    };
    assert.equal(backup.inspectBackup(JSON.stringify(boundaryEnv)).ok, true);

    // Reject 65-char tokens, non-ASCII Arabic parts, spaces, colons in KEY_PART_RE/SAFE_ID_RE, and slashes in QUESTION_ID_RE
    const invalidBoundaryMutations = [
      env => { env.payload.studyState.items[JSON.stringify([token65, 'lecture', '1'])] = { manualComplete: true }; },
      env => { env.payload.studyState.items[JSON.stringify(['course', 'lecture', token65])] = { manualComplete: true }; },
      env => { env.payload.studyState.items[JSON.stringify(['درس', 'lecture', '1'])] = { manualComplete: true }; },
      env => { env.payload.studyState.items[JSON.stringify(['course', 'lecture', 'lec 1'])] = { manualComplete: true }; },
      env => { env.payload.studyState.items[JSON.stringify(['course', 'lecture', 'a:b'])] = { manualComplete: true }; },
      env => { env.payload.studyState.items[validKey64].quiz.version = token65; },
      env => { env.payload.studyState.items[validKey64].quiz.version = 'نسخة1'; },
      env => { env.payload.studyState.items[validKey64].quiz.completedVersions = [token65]; },
      env => { env.payload.studyState.items[validKey64].quiz.answers = { [token65]: 0 }; },
      env => { env.payload.studyState.items[validKey64].quiz.answers = { 'q/1': 0 }; },
      env => { env.payload.studyState.items[validKey64].quiz.answers = { q1: 1.5 }; },
      env => { env.payload.studyState.lastUsed.actionId = token65; }
    ];
    for (const mutate of invalidBoundaryMutations) {
      const cloned = JSON.parse(JSON.stringify(boundaryEnv));
      mutate(cloned);
      assert.equal(backup.inspectBackup(JSON.stringify(cloned)).ok, false);
    }
  });

  test('backing health states (unavailable, corrupt journal) and remaining schema validation branches', () => {
    // Unavailable state service
    const unavailableBackup = backupOf({ storage: createMockStorage(), state: null });
    assert.equal(unavailableBackup.getStatusSummary().reason, 'unavailable');
    assert.equal(unavailableBackup.exportBackup().reason, 'unavailable');
    assert.equal(unavailableBackup.restoreBackup(JSON.stringify(makeMinimalValidEnvelope()), { confirmed: true }).reason, 'unavailable');

    // Corrupt journal backing state blocks export/restore with scope: 'journal'
    const corruptStorage = createMockStorage({ 'sem2_study_v1:meta': '{bad-json' });
    const corruptState = createStudyState({ storage: corruptStorage });
    const corruptBackup = backupOf({ storage: corruptStorage, state: corruptState });
    const status = corruptBackup.getStatusSummary();
    assert.equal(status.ok, false);
    assert.equal(status.reason, 'corrupt');
    assert.equal(status.scope, 'journal');
    assert.equal(corruptBackup.exportBackup().scope, 'journal');
    assert.equal(corruptBackup.restoreBackup(JSON.stringify(makeMinimalValidEnvelope()), { confirmed: true }).scope, 'journal');
    assert.equal(corruptStorage.getItem('sem2_study_v1:meta'), '{bad-json');

    // Remaining inspectBackup validation error codes
    const healthyBackup = backupOf({ storage: createMockStorage() });
    const key = JSON.stringify(['data-structure', 'lecture', '0']);
    assert.equal(healthyBackup.inspectBackup('{not-json').reason, 'invalid_json');

    const cases = [
      [env => { env.payload.studyState = { schemaVersion: 1 }; }, 'invalid_format'],
      [env => { env.payload.studyState.schemaVersion = 99; }, 'unsupported_version'],
      [env => { env.payload.studyState.schemaVersion = '1'; }, 'invalid_format'],
      [env => { env.payload.studyState.items[key] = { extra: true }; }, 'invalid_format'],
      [env => { env.payload.studyState.items[key] = { reader: { slideId: -1, tab: 'explanation', updatedAt: '2026-11-12T10:00:00.000Z' } }; }, 'invalid_format'],
      [env => { env.payload.studyState.items[key] = { quiz: { version: 'v1', answers: {}, completedVersions: ['bad/v'] } }; }, 'invalid_format'],
      [env => { env.payload.studyState.items[key] = { quiz: { version: 'v1', answers: {}, archivedResults: [{ bad: true }] } }; }, 'invalid_format'],
      [env => { env.payload.standalone = { bridges: {} }; }, 'invalid_format'],
      [env => { env.payload.standalone.bridges[key] = { version: 1, extra: 1 }; }, 'invalid_format'],
      [env => { env.payload.standalone.bridges[key] = { version: 2 }; }, 'unsupported_version'],
      [env => { env.payload.standalone.bridges[key] = { version: '1' }; }, 'invalid_format'],
      [env => { env.payload.standalone.bridges[key] = { version: 1, checks: ['bad/check'] }; }, 'unsafe_value'],
      [env => { env.payload.standalone.checks[key] = { c1: { version: 1 } }; }, 'invalid_format'],
      [env => { env.payload.standalone.checks[key] = { c1: { version: 3, checked: true } }; }, 'unsupported_version'],
      [env => { env.payload.standalone.checks[key] = { c1: { version: '1', checked: true } }; }, 'invalid_format'],
      [env => { env.payload.standalone.checks[key] = { c1: { version: 1, checked: 'yes' } }; }, 'invalid_format']
    ];
    for (const [mutate, expectedReason] of cases) {
      const env = makeMinimalValidEnvelope();
      mutate(env);
      const res = healthyBackup.inspectBackup(JSON.stringify(env));
      assert.equal(res.ok, false);
      assert.equal(res.reason, expectedReason, `Expected ${expectedReason}, got ${res.reason}`);
    }
  });
});

describe('records of the slide lessons, quizzes and guides', () => {
  const RECORDS = {
    'sem2_cg_chapter_quiz_v2_1': { 0: 3, 4: 1, 7: 'correct' },
    'sem2_ds_past_exam_v1_final-2025': { 2: 'wrong' },
    'sem2_cg_slide_lesson_v1_10': 12,
    'sem2_ds_slides_seen_v1_3': [1, 2, 3],
    'sem2_cg_circle_mastery_v1': { laws: [0, 2], questions: [1] },
    'sem2_rw_lesson_v1_5': { trueFalse: { 0: true, 7: false }, rules: { 'L5-Z3': 2 }, questions: { 'L5-F1': 0 } },
    'sem2_rw_exam_v1': { trueFalse: {}, rules: {}, questions: {} },
    'sem2_ds_question_bank_bookmarks': ['L1-Q1']
  };
  const asSaved = records => Object.fromEntries(Object.entries(records).map(([key, value]) => [key, JSON.stringify(value)]));
  const savedRecords = storage => createPracticeStore({ storage }).read();

  test('move to another device with the rest of the study history', () => {
    const exported = backupOf({ storage: createMockStorage({ ...asSaved(RECORDS), sem2_cg_font_scale: '1.2' }) }).exportBackup();
    assert.deepEqual(exported.envelope.payload.practice, RECORDS);
    assert.equal(exported.summary.quizCount, 3, 'a test without an answer is not counted');

    const device = createMockStorage({ sem2_cg_chapter_quiz_v2_2: '{"0":1}', sem2_portal_theme: 'light' });
    const { restored } = backupOf({ storage: device }).restoreBackup(exported.json, { confirmed: true });
    assert.equal(restored, true);
    assert.deepEqual(savedRecords(device), RECORDS, 'the restored file replaces the records of the device');
    assert.equal(device.getItem('sem2_portal_theme'), 'light');
  });

  test('stay as they are when the file was made before they joined the backup', () => {
    const { envelope } = backupOf({ storage: createMockStorage() }).exportBackup();
    const { practice, ...payload } = envelope.payload;
    assert.deepEqual(practice, {});
    const storage = createMockStorage(asSaved(RECORDS));
    const older = JSON.stringify({ ...envelope, formatVersion: 1, payload });
    assert.equal(backupOf({ storage }).restoreBackup(older, { confirmed: true }).restored, true);
    assert.deepEqual(savedRecords(storage), RECORDS);
  });

  test('are refused when the file holds anything the pages would not write', () => {
    const storage = createMockStorage(asSaved(RECORDS));
    const backup = backupOf({ storage });
    const { envelope } = backup.exportBackup();
    for (const practice of [
      { sem2_portal_theme: 'dark' },
      { sem2_cg_chapter_quiz_v2_1: { 0: '<b>x</b>' } },
      { sem2_cg_chapter_quiz_v2_1: { question: 1 } },
      { sem2_cg_slide_lesson_v1_1: -4 },
      { sem2_cg_circle_mastery_v1: { laws: ['a'] } },
      { sem2_ds_question_bank_bookmarks: ['"><script>'] },
      { sem2_rw_lesson_v1_1: { questions: { 'L1-F1': '<b>x</b>' } } },
      { sem2_rw_lesson_v1_1: { questions: { '<b>': 1 } } },
      { sem2_rw_lesson_v1_1: { notes: {} } },
      { sem2_rw_exam_v1: [1] },
      []
    ]) {
      const file = JSON.stringify({ ...envelope, payload: { ...envelope.payload, practice } });
      assert.equal(backup.restoreBackup(file, { confirmed: true }).restored, false, file.slice(-120));
    }
    assert.deepEqual(savedRecords(storage), RECORDS);
  });

  test('are put back when the study journal cannot be replaced', () => {
    const { json } = backupOf({ storage: createMockStorage(asSaved(RECORDS)) }).exportBackup();
    const storage = createMockStorage({ sem2_cg_chapter_quiz_v2_2: '{"0":1}' });
    const state = createStudyState({ storage });
    const otherTab = createStudyState({ storage });
    const backup = backupOf({ storage, state });
    const { revisionToken } = backup.inspectBackup(json).preview;
    otherTab.updateItem('["computer-graphics","lecture","1"]', { manualComplete: true });
    const result = backup.restoreBackup(json, { confirmed: true, expectedRevision: revisionToken });
    assert.equal(result.reason, 'concurrent_change');
    assert.deepEqual(savedRecords(storage), { sem2_cg_chapter_quiz_v2_2: { 0: 1 } });
  });

  test('that are damaged on this device never enter a backup', () => {
    const storage = createMockStorage({ ...asSaved(RECORDS), sem2_cg_chapter_quiz_v2_3: '{broken' });
    assert.deepEqual(backupOf({ storage }).exportBackup().envelope.payload.practice, RECORDS);
    assert.equal(storage.getItem('sem2_cg_chapter_quiz_v2_3'), '{broken');
  });
});
