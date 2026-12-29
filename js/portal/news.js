/* Latest additions: js/data/notifications.js as a list that remembers what the student has opened. */
(function () {
  'use strict';

  const portal = window.KernalPortal;
  const {all, one, escape, dialog, view} = portal;
  const READ_KEY = 'sem2_read_notifications_v1';
  const news = window.PORTAL_NOTIFICATIONS.filter(({isArchived}) => !isArchived);
  let onlyThisCourse = false;

  function readIds() {
    try {
      const saved = JSON.parse(window.PortalStorage.getItem(READ_KEY));
      return new Set(Array.isArray(saved) ? saved : []);
    } catch {
      return new Set();
    }
  }

  function markRead(items) {
    const ids = [...new Set([...readIds(), ...items.map(({id}) => id)])];
    if (!window.PortalStorage.setItem(READ_KEY, JSON.stringify(ids))) dialog.warnAboutStorage();
    showUnreadCount();
  }

  function showUnreadCount() {
    const read = readIds();
    const unread = news.filter(({id}) => !read.has(id)).length;
    for (const badge of all('[data-notif-unread-badge]')) badge.textContent = String(unread);
  }

  const ofCourse = course => news.filter(({courseId}) => courseId === course.id);
  const shown = () => (onlyThisCourse && view.course ? ofCourse(view.course) : news);

  function linkTo(item) {
    const address = window.PortalMedia.safeURL(item.url);
    const isOutside = address && new URL(address).origin !== location.origin;
    const target = isOutside ? 'target="_blank" rel="noopener noreferrer"' : '';
    return `<a ${address ? `href="${escape(item.url)}" ${target}` : 'aria-disabled="true"'} class="power-action-link" data-mark-notif-read="${escape(item.id)}">فتح الإضافة الآن ←</a>`;
  }

  function card(item, isRead) {
    return `<article class="smart-card" data-notif-id="${escape(item.id)}">
      <div class="smart-card-header">
        <div class="news-facts">
          <span class="smart-card-tag ${isRead ? '' : 'is-new'}">${isRead ? '✓ مقروء' : '🔔 جديد'} • ${escape(item.dateLabel)}</span>
          <span class="smart-card-tag">${escape(item.courseName)}</span>
          <span class="news-type">${escape(item.typeLabel)}</span>
        </div>
        ${linkTo(item)}
      </div>
      <h3 class="smart-card-title">${escape(item.title)}</h3>
      <p>${escape(item.desc)}</p>
    </article>`;
  }

  function list() {
    const read = readIds();
    const scope = (isCourse, text) => `<button type="button" class="power-action-btn ${isCourse === onlyThisCourse ? 'is-active-preset' : ''}" data-notif-scope="${isCourse ? 'course' : 'all'}">${text}</button>`;
    return `<div class="smart-card news-bar">
      <div class="smart-card-header">
        <div class="news-facts">
          ${scope(false, `كل المواد (${news.length})`)}
          ${view.course ? scope(true, `إضافات ${escape(view.course.arabicName)} فقط (${ofCourse(view.course).length})`) : ''}
        </div>
        <button type="button" class="power-action-btn is-submit" id="mark-all-notifs-read">✓ تحديد الكل كمقروء</button>
      </div>
    </div>
    <div id="news-list">${shown().map(item => card(item, read.has(item.id))).join('')}</div>`;
  }

  function draw() {
    one('#power-panel-notifications').innerHTML = list();
  }

  function open() {
    onlyThisCourse = false;
    dialog.open('notifications', 'آخر الإضافات', `<div class="notes-addon" id="power-panel-notifications">${list()}</div>`);
  }

  portal.onClick('[data-action="notifications"]', open);
  portal.onClick('[data-notif-scope]', ({dataset}) => {
    onlyThisCourse = dataset.notifScope === 'course';
    draw();
  });
  portal.onClick('#mark-all-notifs-read', () => {
    markRead(shown());
    draw();
  });
  portal.onClick('[data-mark-notif-read][href]', ({dataset}) => {
    markRead(news.filter(({id}) => id === dataset.markNotifRead));
    dialog.close();
  });
  window.addEventListener('storage', ({key}) => {
    if (key !== null && key !== READ_KEY) return;
    showUnreadCount();
    if (dialog.isOpen('notifications')) draw();
  });

  portal.news = {showUnreadCount};
})();
