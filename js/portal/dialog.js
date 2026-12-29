/* The portal's dialog, which shows one thing at a time, and the short messages at the bottom of the page. */
(function () {
  'use strict';

  const portal = window.KernalPortal;
  const {one, escape, iconButton} = portal;
  const element = one('#modal');
  const message = one('#snack');
  let opener = null;
  let messageTimer = 0;

  // kind names the content: the stylesheet sizes some kinds, and isOpen(kind) asks for it.
  function open(kind, title, body) {
    if (!element.open) opener = document.activeElement;
    element.dataset.kind = kind;
    element.innerHTML = `<div class="dialog-head apart">
      <h2 id="dialog-title">${escape(title)}</h2>
      ${iconButton('close', 'x', 'إغلاق')}
    </div><div class="dialog-body">${body}</div>`;
    if (!element.open) element.showModal();
    element.scrollTop = 0;
  }

  const close = () => element.close();
  const isOpen = kind => element.open && (!kind || element.dataset.kind === kind);

  element.addEventListener('close', () => {
    // Content may have replaced itself with other content before the browser reports the closing.
    if (element.open) return;
    if (opener?.isConnected && opener !== document.body) opener.focus({preventScroll: true});
    opener = null;
    element.removeAttribute('data-kind');
    element.replaceChildren();
  });

  element.addEventListener('click', event => {
    if (event.target !== element) return;
    const {left, right, top, bottom} = element.getBoundingClientRect();
    const isInside = event.clientX >= left && event.clientX <= right && event.clientY >= top && event.clientY <= bottom;
    if (!isInside) close();
  });

  function say(text) {
    message.textContent = text;
    message.hidden = false;
    clearTimeout(messageTimer);
    messageTimer = setTimeout(() => { message.hidden = true; }, 2600);
  }

  // The page works without storage, but the student has to know that nothing is kept.
  function warnAboutStorage() {
    const text = 'التغييرات دي متاحة حاليًا بس. مساحة التخزين غير متاحة.';
    if (!element.open) return say(text);
    let warning = one('[data-save-problem]', element);
    if (!warning) {
      warning = document.createElement('p');
      warning.dataset.saveProblem = '';
      warning.className = 'notice';
      warning.setAttribute('role', 'alert');
      one('.dialog-body', element).prepend(warning);
    }
    warning.textContent = text;
  }

  portal.onClick('[data-action="close"]', close);
  portal.dialog = {element, open, close, isOpen, say, warnAboutStorage};
})();
