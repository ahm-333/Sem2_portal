/* A lecture file or a video in the viewer of its provider, inside the site. A phone opens it in its own app or page. */
(function () {
  'use strict';

  const {icon, escape} = window.KernalPortal;
  const isPhone = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

  const element = document.createElement('dialog');
  element.id = 'preview-window';
  element.setAttribute('aria-labelledby', 'preview-title');
  document.body.append(element);
  // Emptying the window also stops the video.
  element.addEventListener('close', () => element.replaceChildren());
  element.addEventListener('click', event => {
    if (event.target === element || event.target.closest('[data-close-preview]')) element.close();
  });

  function open(kind, {title, subtitle, frame, view, buttons}) {
    if (isPhone) {
      window.open(view, '_blank', 'noopener');
      return;
    }
    element.dataset.kind = kind;
    element.innerHTML = `<header class="preview-head">
        <span class="preview-icon">${icon(kind === 'video' ? 'monitor-play' : 'file-text')}</span>
        <div class="preview-names">
          <h2 id="preview-title">${escape(title)}</h2>
          <p>${escape(subtitle || 'يمكنك فتح المحتوى في نافذة خارجية إذا تعذرت المعاينة')}</p>
        </div>
        ${buttons}
        <button type="button" class="preview-close" data-close-preview aria-label="إغلاق" title="إغلاق">${icon('x')}</button>
      </header>
      <iframe src="${escape(window.PortalMedia.embedURL(frame))}" title="${escape(title)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
    element.showModal();
  }

  function outsideLink(address, label) {
    return `<a class="preview-button" href="${escape(address)}" target="_blank" rel="noopener noreferrer" aria-label="${label}" title="${label}">${icon('external-link')}</a>`;
  }

  window.PortalPreviewWindow = {
    showFile({title, subtitle, preview, view, download, name}) {
      open('file', {
        title, subtitle, view, frame: preview,
        buttons: `${outsideLink(view, 'فتح في نافذة كاملة')}
          <a class="preview-button is-download" href="${escape(download)}" download="${escape(name)}" aria-label="تحميل الملف" title="تحميل الملف">${icon('download')}</a>`
      });
    },
    playVideo({title, subtitle, address}) {
      const isDrive = new URL(address).hostname === 'drive.google.com';
      open('video', {
        title, subtitle, view: address, frame: address,
        buttons: outsideLink(address, isDrive ? 'فتح في Google Drive' : 'فتح الفيديو خارجيًا')
      });
    }
  };
})();
