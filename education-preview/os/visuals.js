/* Drawings that explain a process step by step: with the buttons, by themselves, or as a plain list of steps. */
(function () {
  'use strict';

  const STEP_TIME = 2200;
  const SMALLEST_WIDTH = 700;

  function create(tag, attributes = {}, text) {
    const element = document.createElement(tag);
    for (const [name, value] of Object.entries(attributes)) element.setAttribute(name, value);
    if (text !== undefined) element.textContent = text;
    return element;
  }

  const stepText = ({title, detail}) => [create('strong', {lang: 'en', dir: 'ltr'}, title), create('p', {}, detail)];

  // Several drawings share a page, so the names inside each drawing get the drawing's own name in front.
  function separateNames(svg, prefix) {
    const elements = [svg, ...svg.querySelectorAll('*')];
    const names = new Map();
    for (const element of elements.filter(item => item.id)) {
      names.set(element.id, `${prefix}-svg-${element.id}`);
      element.id = names.get(element.id);
    }
    const rename = name => names.get(name) || name;
    for (const element of elements) {
      for (const {name, value} of [...element.attributes]) {
        let renamed = value.replace(/url\(#([^)]+)\)/g, (_, target) => `url(#${rename(target)})`);
        if (['href', 'xlink:href'].includes(name) && renamed.startsWith('#')) renamed = `#${rename(renamed.slice(1))}`;
        if (['aria-labelledby', 'aria-describedby'].includes(name)) renamed = renamed.split(/\s+/).map(rename).join(' ');
        if (renamed !== value) element.setAttribute(name, renamed);
      }
    }
  }

  // On a phone the drawing scrolls sideways instead of shrinking its labels.
  function createCanvas({id, title, svg: markup}) {
    const canvas = create('div', {
      class: 'visual-canvas',
      tabindex: '0',
      role: 'group',
      'aria-label': `${title} · الرسم قابل للتمرير أفقيًا`
    });
    canvas.innerHTML = markup;
    const svg = canvas.querySelector('svg');
    svg.setAttribute('dir', 'ltr');
    svg.setAttribute('lang', 'en');
    svg.style.direction = 'ltr';
    svg.style.minWidth = `${Math.max(SMALLEST_WIDTH, svg.viewBox.baseVal.width)}px`;
    separateNames(svg, id);
    svg.setAttribute('role', 'img');
    svg.setAttribute('aria-label', title);
    return canvas;
  }

  function createStepList(steps) {
    const list = create('ol');
    for (const step of steps) {
      const entry = create('li');
      entry.append(...stepText(step));
      list.append(entry);
    }
    const details = create('details', {class: 'visual-static'});
    details.append(create('summary', {}, 'كل خطوات الرسم من غير حركة'), list);
    return details;
  }

  function render(visual) {
    const {steps} = visual;
    const lastStep = steps.length - 1;
    const figure = create('figure', {class: 'teaching-visual', id: visual.id});
    const canvas = createCanvas(visual);
    const previous = create('button', {type: 'button'}, 'الخطوة اللي فاتت');
    const next = create('button', {type: 'button'}, 'الخطوة اللي بعدها');
    const play = create('button', {type: 'button', 'aria-pressed': 'false'}, 'شغّل الخطوات');
    const counter = create('p', {class: 'small'});
    const status = create('div', {class: 'visual-step', role: 'status', 'aria-live': 'polite', tabindex: '-1'});
    const lessMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let current = 0;
    let timer = null;

    // A button that is about to be disabled hands the keyboard to the next useful place.
    function moveFocus(from, ...places) {
      if (document.activeElement === from) places.find(place => !place.disabled).focus({preventScroll: true});
    }

    function showStep() {
      const step = steps[current];
      for (const part of canvas.querySelectorAll('[data-node]')) {
        part.setAttribute('data-focused', String((step.focus || []).includes(part.getAttribute('data-node'))));
      }
      status.replaceChildren(...stepText(step));
      counter.textContent = `خطوة ${current + 1} من ${steps.length} · التمييز في الرسم بيوضح الخطوة الحالية بس.`;
      if (current > 0) previous.disabled = false;
      if (current < lastStep) next.disabled = false;
      if (current === 0) moveFocus(previous, next, status);
      if (current === lastStep) moveFocus(next, previous, status);
      previous.disabled = current === 0;
      next.disabled = current === lastStep;
      figure.dataset.step = String(current);
    }

    function stop() {
      clearInterval(timer);
      timer = null;
      play.textContent = 'شغّل الخطوات';
      play.setAttribute('aria-pressed', 'false');
    }

    function start() {
      if (current === lastStep) current = 0;
      showStep();
      play.textContent = 'وقّف الخطوات';
      play.setAttribute('aria-pressed', 'true');
      timer = setInterval(() => {
        current++;
        showStep();
        if (current >= lastStep) stop();
      }, STEP_TIME);
    }

    function goTo(step) {
      stop();
      current = Math.min(Math.max(step, 0), lastStep);
      showStep();
    }

    previous.addEventListener('click', () => goTo(current - 1));
    next.addEventListener('click', () => goTo(current + 1));
    play.addEventListener('click', () => (timer === null ? start() : stop()));
    play.disabled = lessMotion.matches;
    lessMotion.addEventListener('change', () => {
      stop();
      if (lessMotion.matches) moveFocus(play, next, previous, status);
      play.disabled = lessMotion.matches;
    });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stop();
    });
    window.addEventListener('pagehide', stop);

    const controls = create('div', {class: 'visual-controls'});
    controls.append(previous, next, play);
    figure.append(
      create('figcaption', {lang: 'en', dir: 'ltr'}, visual.title),
      create('p', {}, visual.description),
      canvas,
      create('p', {class: 'figure-note'}, visual.legend),
      controls,
      counter,
      status,
      createStepList(steps)
    );
    showStep();
    return figure;
  }

  window.OSVisuals = {render};
})();
