/* Question kinds, and the shuffled order of the options.
 *
 * The order is random for each browser session and stays put while the student answers.
 * Resetting a quiz draws a new order. Saved answers use the authored option numbers, not the shown letters.
 */
(function () {
  'use strict';

  const LAST_OPTION = /^(all|none)\s+(of\s+)?(the\s+)?(above|these|them|mentioned|answers|choices)|كل ما سبق|جميع ما سبق|لا شيء مما سبق/i;
  const NAMES_OTHER_OPTIONS = /\b(both\s+\(?[a-d]\)?|(?:\(?[a-d]\)?\s+(?:and|or|&)\s+\(?[a-d]\)?)|answers?\s+[a-d]|choices?\s+[a-d])\b/i;

  function kindOf({type, options}) {
    if (type === 'essay' || type === 'tf') return type;
    const [first, second] = (options || []).map(option => option.toLowerCase());
    return options?.length === 2 && first.includes('true') && second.includes('false') ? 'tf' : 'mcq';
  }

  // Mulberry32: a small repeatable generator, so the same seed always gives the same order.
  function createRandom(seed) {
    let state = seed >>> 0;
    return () => {
      state = (state + 0x6D2B79F5) | 0;
      let value = Math.imul(state ^ (state >>> 15), 1 | state);
      value = (value + Math.imul(value ^ (value >>> 7), 61 | value)) ^ value;
      return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
    };
  }

  function sessionSeed(key, isNew) {
    try {
      const saved = Number(window.sessionStorage.getItem(key));
      if (!isNew && saved > 0) return saved;
      const seed = 1 + Math.floor(Math.random() * 2147483646);
      window.sessionStorage.setItem(key, String(seed));
      return seed;
    } catch {
      return 1 + Math.floor(Math.random() * 2147483646);
    }
  }

  function shuffle(list, random) {
    const result = [...list];
    for (let index = result.length - 1; index > 0; index--) {
      const other = Math.floor(random() * (index + 1));
      [result[index], result[other]] = [result[other], result[index]];
    }
    return result;
  }

  // "All of the above" stays last, and options that name each other's letters keep their places.
  function optionOrders(questions, random) {
    let lastSlot = -1;
    let hasRepeated = false;
    return questions.map(question => {
      const options = question.options || [];
      const authored = options.map((_, index) => index);
      const movable = authored.filter(index => !LAST_OPTION.test(options[index].trim()));
      if (question.keepOrder || kindOf(question) !== 'mcq' || movable.length < 2 || options.length < 3 || options.some(option => NAMES_OTHER_OPTIONS.test(option))) return authored;

      const pinned = authored.filter(index => !movable.includes(index));
      let order = authored;
      let slot = lastSlot;
      // The right answer may sit behind the same letter twice in a row at most, and rarely.
      for (let attempt = 0; attempt < 8 && slot === lastSlot && !(attempt > 4 && !hasRepeated); attempt++) {
        order = [...shuffle(movable, random), ...pinned];
        slot = order.indexOf(question.correct);
      }
      hasRepeated = slot === lastSlot;
      lastSlot = slot;
      return order;
    });
  }

  function createOptionOrder(sessionKey, questions) {
    const build = isNew => optionOrders(questions, createRandom(sessionSeed(sessionKey, isNew)));
    let orders = build(false);
    return {
      of: index => orders[index],
      reshuffle() {
        orders = build(true);
      }
    };
  }

  window.KernalStudy = {...window.KernalStudy, quizOptions: {kindOf, createOptionOrder}};
})();
