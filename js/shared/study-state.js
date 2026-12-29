/* What the student did: started and finished lectures, the last place in each, quiz answers and the last lesson used.
 *
 * Every change is saved as one operation under its own name, which no other tab ever overwrites; the state is the
 * result of all operations in order. An operation that cannot be saved is kept until the page closes. Data that is
 * damaged or was written by a newer version is left exactly as it is, and nothing is saved over it.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.PortalStudyState = factory().createStudyState();
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const SCHEMA_VERSION = 1;
  const STANDALONE_VERSION = 1;
  const PREFIX = 'sem2_study_v1:';
  const META = `${PREFIX}meta`;
  const OPS = `${PREFIX}op:`;
  // The older lesson pages keep the open section and the finished sections beside the state.
  const BRIDGE_PREFIX = 'sem2_standalone_v1:';
  const CHECK_PREFIX = 'sem2_standalone_check_v1:';
  const KINDS = ['lecture', 'section', 'assignment', 'video', 'theory-resource', 'practical-resource', 'explanation-site'];

  /* What a valid value looks like */

  const own = (value, key) => Object.prototype.hasOwnProperty.call(value, key);
  const clone = value => JSON.parse(JSON.stringify(value));
  const text = value => typeof value === 'string' && value.length > 0;
  const integer = value => Number.isSafeInteger(value) && value >= 0;
  const forbidden = key => ['__proto__', 'constructor', 'prototype'].includes(key);
  const listOf = valid => value => Array.isArray(value) && value.every(entry => valid(entry));

  function object(value) {
    if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
    const proto = Object.getPrototypeOf(value);
    return proto === null || Object.getPrototypeOf(proto) === null;
  }

  const fields = (value, names) => object(value) && Object.keys(value).every(key => names.includes(key));
  const optional = (value, key, valid) => !own(value, key) || valid(value[key]);
  const entriesOf = (value, valid) => object(value) && Object.entries(value).every(([key, entry]) => valid(key, entry));
  const date = value => text(value) && /^\d{4}-\d{2}-\d{2}T.*(?:Z|[+-]\d{2}:\d{2})$/.test(value) && Number.isFinite(Date.parse(value));

  // Plain data only: no cycles, hidden fields, getters or objects that decide how they are saved.
  function safeTree(value, seen = new Set()) {
    if (value === null || ['string', 'boolean'].includes(typeof value)) return true;
    if (typeof value === 'number') return Number.isFinite(value);
    if ((!object(value) && !Array.isArray(value)) || seen.has(value)) return false;
    for (let proto = value; proto; proto = Object.getPrototypeOf(proto)) {
      if (Object.getOwnPropertyDescriptor(proto, 'toJSON')) return false;
    }
    if (Object.getOwnPropertySymbols(value).length) return false;
    const isPlainField = ([key, descriptor]) => key === 'length' || (descriptor.enumerable && own(descriptor, 'value'));
    if (!Object.entries(Object.getOwnPropertyDescriptors(value)).every(isPlainField)) return false;
    const keys = Object.keys(value);
    if (Array.isArray(value) && (keys.length !== value.length || !keys.every((key, index) => key === String(index)))) return false;
    seen.add(value);
    const isSafe = keys.every(key => !forbidden(key) && safeTree(value[key], seen));
    seen.delete(value);
    return isSafe;
  }

  // A copy of the value as it would be saved, or null when it is not valid.
  function prepare(value, valid) {
    try {
      if (!safeTree(value) || !valid(value)) return null;
      const copy = clone(value);
      return safeTree(copy) && valid(copy) ? copy : null;
    } catch {
      return null;
    }
  }

  // The name of a lesson: ["course","kind","id"].
  function canonical(key) {
    if (!text(key)) return false;
    try {
      const parts = JSON.parse(key);
      return Array.isArray(parts) && parts.length === 3 && parts.every(text) && KINDS.includes(parts[1]) && JSON.stringify(parts) === key;
    } catch {
      return false;
    }
  }

  const result = value => fields(value, ['version', 'score', 'total', 'completedAt'])
    && text(value.version)
    && integer(value.score)
    && integer(value.total)
    && value.score <= value.total
    && date(value.completedAt);

  const reader = value => fields(value, ['slideId', 'tab', 'updatedAt'])
    && (integer(value.slideId) || (text(value.slideId) && /^\d+$/.test(value.slideId)))
    && ['explanation', 'original', 'quiz'].includes(value.tab)
    && date(value.updatedAt);

  const quiz = value => fields(value, ['version', 'answers', 'activeQuestionId', 'completedVersions', 'lastCompleted', 'bestCompleted', 'archivedResults'])
    && text(value.version)
    && entriesOf(value.answers, (id, choice) => text(id) && integer(choice))
    && optional(value, 'activeQuestionId', id => text(id) || integer(id))
    && optional(value, 'completedVersions', listOf(text))
    && optional(value, 'lastCompleted', result)
    && optional(value, 'bestCompleted', result)
    && optional(value, 'archivedResults', listOf(result));

  const item = value => fields(value, ['startedAt', 'manualComplete', 'reader', 'quiz'])
    && optional(value, 'startedAt', date)
    && optional(value, 'manualComplete', flag => typeof flag === 'boolean')
    && optional(value, 'reader', reader)
    && optional(value, 'quiz', quiz);

  const lastUsed = value => fields(value, ['key', 'actionId', 'updatedAt'])
    && canonical(value.key)
    && text(value.actionId)
    && date(value.updatedAt);

  const snapshot = value => fields(value, ['schemaVersion', 'items', 'lastUsed'])
    && value.schemaVersion === SCHEMA_VERSION
    && entriesOf(value.items, (key, entry) => canonical(key) && item(entry))
    && optional(value, 'lastUsed', last => last === null || lastUsed(last));

  const checkId = id => text(id) && /^[\w-]+$/.test(id) && !forbidden(id);
  const checkPair = (key, id) => JSON.stringify([key, id]);
  // The older pages also saved an empty date, and dates without a time zone.
  const bridgeDate = value => value === '' || date(value)
    || (typeof value === 'string' && /^\d{4}-\d{2}-\d{2}T/.test(value) && Number.isFinite(Date.parse(value)));

  const bridge = value => fields(value, ['version', 'anchor', 'updatedAt', 'checks'])
    && value.version === STANDALONE_VERSION
    && optional(value, 'anchor', anchor => typeof anchor === 'string' && /^[\w.-]*$/.test(anchor))
    && optional(value, 'updatedAt', bridgeDate)
    && optional(value, 'checks', listOf(checkId));

  const check = value => fields(value, ['version', 'checked'])
    && value.version === STANDALONE_VERSION
    && typeof value.checked === 'boolean';

  const isBesideTheState = name => name.startsWith(BRIDGE_PREFIX) || name.startsWith(CHECK_PREFIX);

  const bundle = (value, names = ['bridges', 'checks']) => fields(value, names)
    && entriesOf(value.bridges, (key, entry) => canonical(key) && bridge(entry))
    && entriesOf(value.checks, (key, group) => canonical(key) && entriesOf(group, (id, entry) => checkId(id) && check(entry)))
    && optional(value, 'baseline', baseline => entriesOf(baseline, (name, digest) => isBesideTheState(name) && text(digest)));

  const OPERATIONS = {
    update: op => canonical(op.key) && item(op.patch) && !own(op, 'value'),
    lastUsed: op => lastUsed(op.value) && !own(op, 'key') && !own(op, 'patch'),
    replace: op => snapshot(op.value) && !own(op, 'key') && !own(op, 'patch'),
    'replace-bundle': op => snapshot(op.value) && bundle(op.standalone, ['bridges', 'checks', 'baseline']),
    'standalone-bridge': op => canonical(op.key) && bridge(op.value),
    'standalone-check': op => canonical(op.key) && checkId(op.checkId) && check(op.value)
  };
  const OPERATION_FIELDS = {
    'replace-bundle': ['value', 'standalone'],
    'standalone-bridge': ['key', 'value'],
    'standalone-check': ['key', 'checkId', 'value']
  };

  function operation(op, id) {
    if (!object(op) || op.schemaVersion !== SCHEMA_VERSION || op.id !== id || !own(OPERATIONS, op.kind)) return false;
    if (!Number.isSafeInteger(op.clock) || op.clock < 1) return false;
    const names = OPERATION_FIELDS[op.kind] || ['key', 'patch', 'value'];
    return fields(op, ['schemaVersion', 'clock', 'id', 'kind', ...names]) && OPERATIONS[op.kind](op);
  }

  /* The state after an operation. Operations are never changed, so they may lend their parts to the state. */

  const emptyState = () => ({schemaVersion: SCHEMA_VERSION, items: {}});
  const emptyStandalone = () => ({bridges: {}, checks: {}, baseline: null, resolvedBridges: new Set(), resolvedChecks: new Set()});

  function applyToState(state, op) {
    if (op.kind === 'replace' || op.kind === 'replace-bundle') return {...op.value, items: {...op.value.items}};
    if (op.kind === 'lastUsed') state.lastUsed = op.value;
    else if (op.kind === 'update') state.items[op.key] = {...state.items[op.key], ...op.patch};
    return state;
  }

  function applyToStandalone(standalone, op) {
    if (op.kind === 'replace-bundle') {
      const {bridges, checks, baseline} = op.standalone;
      return {...emptyStandalone(), bridges: {...bridges}, checks: clone(checks), baseline: baseline || {}};
    }
    if (op.kind === 'standalone-bridge') {
      standalone.bridges[op.key] = op.value;
      standalone.resolvedBridges.add(op.key);
    } else if (op.kind === 'standalone-check') {
      standalone.checks[op.key] = {...standalone.checks[op.key], [op.checkId]: op.value};
      standalone.resolvedChecks.add(checkPair(op.key, op.checkId));
    }
    return standalone;
  }

  function digestOf(raw) {
    let hash = 2166136261;
    for (let index = 0; index < raw.length; index++) {
      hash ^= raw.charCodeAt(index);
      hash = Math.imul(hash, 16777619);
    }
    return `${raw.length}:${(hash >>> 0).toString(16)}`;
  }

  // Thrown while reading: "corrupt" or "unsupported-version".
  class ReadProblem extends Error {}
  const isProtected = status => status === 'corrupt' || status === 'unsupported-version';

  function parseEntry(raw, valid) {
    let value;
    try {
      value = JSON.parse(raw);
    } catch {
      throw new ReadProblem('corrupt');
    }
    if (!object(value) || !safeTree(value)) throw new ReadProblem('corrupt');
    if (own(value, 'version') && value.version !== STANDALONE_VERSION) throw new ReadProblem('unsupported-version');
    if (!valid(value)) throw new ReadProblem('corrupt');
    return value;
  }

  function decodeName(name) {
    try {
      return decodeURIComponent(name);
    } catch {
      return '';
    }
  }

  function browserStorage() {
    try {
      return typeof window === 'undefined' ? null : window.localStorage;
    } catch {
      return null;
    }
  }

  function createStudyState(options = {}) {
    const storage = options.storage || browserStorage();
    const writer = globalThis.crypto?.randomUUID?.() || `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
    const subscribers = new Set();
    // Operations never change once they are saved, so each one is parsed and checked a single time.
    const knownOperations = new Map();
    let sequence = 0;
    let clock = 0;
    let status = 'persistent';
    let standaloneStatus = 'persistent';
    let sessionOnly = false;
    let committed = emptyState();
    let standaloneCommitted = {bridges: {}, checks: {}};
    let beside = null;
    let maxCommittedClock = 0;
    let lastCommittedId = '';
    let pending = [];

    /* Reading */

    function storedNames() {
      return Array.from({length: storage.length}, (_, index) => storage.key(index)).filter(Boolean);
    }

    // The entries of the older pages, with a status for each: damage in one leaves the others usable.
    function readBeside(names) {
      const read = {status: 'persistent', bridges: {}, checks: {}, digests: {}, bridgeStatuses: new Map(), checkStatuses: new Map()};
      const report = problem => {
        if (problem === 'corrupt' || read.status === 'persistent') read.status = problem;
      };
      const readEntry = (name, valid, statuses, id, keep) => {
        const raw = storage.getItem(name);
        if (raw === null) return;
        try {
          const value = parseEntry(raw, valid);
          const digest = digestOf(raw);
          read.digests[name] = digest;
          statuses.set(id, 'ok');
          keep({name, digest, value});
        } catch (error) {
          if (!(error instanceof ReadProblem)) throw error;
          statuses.set(id, error.message);
          report(error.message);
        }
      };
      for (const name of names) {
        if (name.startsWith(BRIDGE_PREFIX)) {
          const key = decodeName(name.slice(BRIDGE_PREFIX.length));
          if (!canonical(key)) report('corrupt');
          else readEntry(name, bridge, read.bridgeStatuses, key, entry => {
            read.bridges[key] = entry;
          });
        } else if (name.startsWith(CHECK_PREFIX)) {
          const parts = name.slice(CHECK_PREFIX.length).split(':');
          const [key, id] = [parts[0], parts.slice(1).join(':')].map(decodeName);
          if (parts.length < 2 || !canonical(key) || !checkId(id)) report('corrupt');
          else readEntry(name, check, read.checkStatuses, checkPair(key, id), entry => {
            read.checks[key] = {...read.checks[key], [id]: entry};
          });
        }
      }
      return read;
    }

    // An entry beside the state counts, unless an operation set it or a restored backup already covers it.
    function mergeBeside(standalone, read) {
      const isNews = ({name, digest}) => standalone.baseline === null || standalone.baseline[name] !== digest;
      for (const [key, entry] of Object.entries(read.bridges)) {
        if (!standalone.resolvedBridges.has(key) && isNews(entry)) standalone.bridges[key] = entry.value;
      }
      for (const [key, group] of Object.entries(read.checks)) {
        for (const [id, entry] of Object.entries(group)) {
          if (standalone.resolvedChecks.has(checkPair(key, id)) || !isNews(entry)) continue;
          standalone.checks[key] = {...standalone.checks[key], [id]: entry.value};
        }
      }
    }

    function readOperation(name, raw) {
      const known = knownOperations.get(name);
      if (known?.raw === raw) return known.op;
      const op = JSON.parse(raw);
      if (!safeTree(op)) throw new ReadProblem('corrupt');
      if (object(op) && own(op, 'schemaVersion') && op.schemaVersion !== SCHEMA_VERSION) throw new ReadProblem('unsupported-version');
      if (!operation(op, name.slice(OPS.length))) throw new ReadProblem('corrupt');
      knownOperations.set(name, {raw, op});
      return op;
    }

    // The first version of the site saved each part of a lecture under its own name. Those entries are only read.
    function readFirstVersion(name, raw) {
      const value = JSON.parse(raw);
      const [, encodedKey, part] = name.match(/^sem2_study_v1:item:(.+):(base|reader|quiz)$/) || [];
      const key = encodedKey && decodeURIComponent(encodedKey);
      const patch = part === 'base' ? value : {[part]: value};
      const isValid = safeTree(value) && canonical(key) && item(patch) && (part !== 'base' || fields(value, ['startedAt', 'manualComplete']));
      if (!isValid) throw new ReadProblem('corrupt');
      return {key, patch};
    }

    function readMeta() {
      const raw = storage.getItem(META);
      if (raw === null) return {};
      const meta = JSON.parse(raw);
      if (!object(meta) || !safeTree(meta)) throw new ReadProblem('corrupt');
      if (meta.schemaVersion !== SCHEMA_VERSION) throw new ReadProblem('unsupported-version');
      if (!fields(meta, ['schemaVersion', 'lastUsed']) || !optional(meta, 'lastUsed', last => last === null || lastUsed(last))) throw new ReadProblem('corrupt');
      return meta.lastUsed ? {lastUsed: meta.lastUsed} : {};
    }

    function readStorage() {
      let read = {status: 'session', standaloneStatus: 'session', beside: null};
      if (!storage) return read;
      try {
        const names = storedNames();
        const besideRead = readBeside(names);
        read = {status: 'session', standaloneStatus: besideRead.status, beside: besideRead};
        let state = {...emptyState(), ...readMeta()};
        let standalone = emptyStandalone();
        const ops = [];
        for (const name of names) {
          if (!name.startsWith(PREFIX) || name === META) continue;
          const raw = storage.getItem(name);
          if (raw === null) continue;
          if (name.startsWith(OPS)) {
            ops.push(readOperation(name, raw));
          } else {
            const {key, patch} = readFirstVersion(name, raw);
            state.items[key] = {...state.items[key], ...patch};
          }
        }
        ops.sort((a, b) => a.clock - b.clock || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
        for (const op of ops) {
          state = applyToState(state, op);
          standalone = applyToStandalone(standalone, op);
        }
        mergeBeside(standalone, besideRead);
        return {
          ...read,
          status: 'persistent',
          state,
          standalone: {bridges: standalone.bridges, checks: standalone.checks},
          maxClock: ops.at(-1)?.clock || 0,
          lastId: ops.at(-1)?.id || ''
        };
      } catch (error) {
        if (error instanceof ReadProblem) return {...read, status: error.message};
        const isDamaged = error instanceof SyntaxError || error instanceof URIError;
        return {...read, status: isDamaged ? 'corrupt' : 'session'};
      }
    }

    function refresh() {
      const read = readStorage();
      if (read.state) {
        committed = read.state;
        standaloneCommitted = read.standalone;
        maxCommittedClock = read.maxClock;
        lastCommittedId = read.lastId;
        clock = Math.max(clock, read.maxClock);
      }
      beside = read.beside;
      status = read.status === 'persistent' && sessionOnly ? 'session' : read.status;
      standaloneStatus = read.standaloneStatus === 'persistent' && sessionOnly ? 'session' : read.standaloneStatus;
      return read;
    }

    function current() {
      const start = {...committed, items: {...committed.items}};
      return clone(pending.reduce(applyToState, start));
    }

    function currentStandalone() {
      const {bridges, checks} = standaloneCommitted;
      const state = pending.reduce(applyToStandalone, {...emptyStandalone(), bridges: {...bridges}, checks: {...checks}});
      return clone({bridges: state.bridges, checks: state.checks});
    }

    // Changes with every change in the storage; a backup is only restored over the state that the student saw.
    function revisionOf(read) {
      const digests = Object.entries(read.beside?.digests || {}).sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0));
      return digestOf(JSON.stringify([
        read.status,
        read.standaloneStatus,
        read.maxClock ?? maxCommittedClock,
        read.lastId ?? lastCommittedId,
        read.state || committed,
        read.standalone || standaloneCommitted,
        digests
      ]));
    }

    function getSnapshot() {
      refresh();
      return current();
    }

    function getStandaloneSnapshot() {
      refresh();
      return currentStandalone();
    }

    function getItem(key) {
      if (!canonical(key)) return null;
      const {items} = getSnapshot();
      return own(items, key) ? items[key] : null;
    }

    function getStatus() {
      refresh();
      return status;
    }

    function getStandaloneStatus() {
      refresh();
      return standaloneStatus;
    }

    function getStandaloneBridgeState(key) {
      if (!canonical(key)) return {status: 'invalid', bridge: null};
      const {bridges} = getStandaloneSnapshot();
      const saved = beside?.bridgeStatuses.get(key);
      if (isProtected(saved)) return {status: saved, bridge: null};
      return own(bridges, key) ? {status: 'ok', bridge: bridges[key]} : {status: 'missing', bridge: null};
    }

    function getStandaloneCheckState(key, id) {
      if (!canonical(key) || !checkId(id)) return {status: 'invalid', check: null};
      const {checks} = getStandaloneSnapshot();
      const saved = beside?.checkStatuses.get(checkPair(key, id));
      if (isProtected(saved)) return {status: saved, check: null};
      const isKnown = own(checks, key) && own(checks[key], id);
      return isKnown ? {status: 'ok', check: checks[key][id]} : {status: 'missing', check: null};
    }

    /* Writing */

    function notify() {
      const value = current();
      for (const listener of subscribers) {
        try {
          listener({snapshot: clone(value), status});
        } catch (error) {
          console.error('PortalStudyState subscriber error:', error);
        }
      }
    }

    const refused = (reason, scope) => ({saved: false, reason, ...(scope ? {scope} : {})});

    function saveOperation(kind, content, {replaces = false, expectedRevision} = {}) {
      const read = refresh();
      if (expectedRevision !== undefined && expectedRevision !== revisionOf(read)) return refused('concurrent_change');
      const op = {schemaVersion: SCHEMA_VERSION, clock: ++clock, id: `${writer}.${++sequence}`, kind, ...content};
      const raw = JSON.stringify(op);
      // The older pages' entries have a store of their own: trouble there stops a whole replacement, not a single step.
      const isBundle = kind === 'replace-bundle';
      if (!operation(JSON.parse(raw), op.id)) return refused('invalid_candidate');
      const keepForThisPage = () => {
        if (!replaces) pending.push(op);
        if (!isBundle && !isProtected(read.status)) {
          sessionOnly = true;
          status = 'session';
        }
        notify();
      };
      if (isProtected(read.status)) {
        keepForThisPage();
        return refused(read.status, 'journal');
      }
      if (isBundle && isProtected(read.standaloneStatus)) return refused(read.standaloneStatus, 'standalone');
      if (!storage || read.status !== 'persistent' || (sessionOnly && !replaces)) {
        keepForThisPage();
        return refused('session');
      }
      try {
        // The only place that saves the state: it either succeeds as a whole or changes nothing.
        storage.setItem(OPS + op.id, raw);
      } catch (error) {
        keepForThisPage();
        return refused(error?.name === 'QuotaExceededError' ? 'quota' : 'session');
      }
      if (replaces) {
        pending = [];
        sessionOnly = false;
      }
      refresh();
      notify();
      return {saved: true};
    }

    // The older pages also read these entries directly. The operation is already saved, so a failure here loses nothing.
    function mirror(name, value) {
      try {
        storage.setItem(name, JSON.stringify(value));
        refresh();
      } catch {
        // The operation stands.
      }
    }

    function updateItem(key, patch) {
      if (key === null || key === undefined) throw new TypeError('PortalStudyState.updateItem: key is required');
      const prepared = prepare(patch, item);
      if (!canonical(key) || !prepared) return refused('invalid_item');
      return saveOperation('update', {key, patch: prepared});
    }

    function setLastUsed(value) {
      const prepared = prepare(value, last => lastUsed({updatedAt: new Date().toISOString(), ...last}));
      if (!prepared) return refused('invalid_last_used');
      return saveOperation('lastUsed', {value: {...prepared, updatedAt: prepared.updatedAt || new Date().toISOString()}});
    }

    function setStandaloneBridge(key, value) {
      const prepared = prepare(value, bridge);
      if (!canonical(key) || !prepared) return refused('invalid_bridge');
      const existing = getStandaloneBridgeState(key);
      if (isProtected(existing.status)) return refused(existing.status);
      const saved = saveOperation('standalone-bridge', {key, value: prepared});
      if (saved.saved) mirror(BRIDGE_PREFIX + encodeURIComponent(key), prepared);
      return saved;
    }

    function setStandaloneCheck(key, id, value) {
      const prepared = prepare(typeof value === 'boolean' ? {version: STANDALONE_VERSION, checked: value} : value, check);
      if (!canonical(key) || !checkId(id) || !prepared) return refused('invalid_check');
      const existing = getStandaloneCheckState(key, id);
      if (isProtected(existing.status)) return refused(existing.status);
      const saved = saveOperation('standalone-check', {key, checkId: id, value: prepared});
      if (saved.saved) mirror(`${CHECK_PREFIX}${encodeURIComponent(key)}:${encodeURIComponent(id)}`, prepared);
      return saved;
    }

    function replaceAll(candidate) {
      const prepared = prepare(candidate, snapshot);
      return prepared ? saveOperation('replace', {value: prepared}, {replaces: true}) : refused('invalid_candidate');
    }

    // A backup: the state together with what the older pages keep beside it.
    function replaceBundle(candidate) {
      if (!object(candidate) || !safeTree(candidate)) return refused('invalid_candidate');
      const value = prepare(candidate.studyState, snapshot);
      const standalone = prepare(candidate.standalone || {bridges: {}, checks: {}}, bundle);
      if (!value || !standalone) return refused('invalid_candidate');
      const read = refresh();
      if (isProtected(read.status)) return refused(read.status, 'journal');
      if (isProtected(read.standaloneStatus)) return refused(read.standaloneStatus, 'standalone');
      const {bridges, checks} = standalone;
      const content = {value, standalone: {bridges, checks, baseline: {...read.beside?.digests}}};
      return saveOperation('replace-bundle', content, {replaces: true, expectedRevision: candidate.expectedRevision});
    }

    function subscribe(listener) {
      if (typeof listener !== 'function') throw new TypeError('PortalStudyState.subscribe requires a function');
      subscribers.add(listener);
      return () => subscribers.delete(listener);
    }

    refresh();
    if (typeof window !== 'undefined' && window.addEventListener) {
      window.addEventListener('storage', ({key}) => {
        if (key !== null && !key?.startsWith(PREFIX) && !isBesideTheState(key || '')) return;
        refresh();
        notify();
      });
    }

    return {
      getSnapshot,
      getItem,
      getStatus,
      updateItem,
      setLastUsed,
      replaceAll,
      replaceBundle,
      subscribe,
      getRevisionToken: () => revisionOf(refresh()),
      getStandaloneSnapshot,
      getStandaloneStatus,
      getStandaloneBridgeState,
      getStandaloneBridge: key => getStandaloneBridgeState(key).bridge,
      setStandaloneBridge,
      getStandaloneCheckState,
      getStandaloneCheck: (key, id) => getStandaloneCheckState(key, id).check,
      setStandaloneCheck
    };
  }

  return {createStudyState, SCHEMA_VERSION};
});
