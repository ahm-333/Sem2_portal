/* Kernal V2 Motion & Architectural Ruler:
 * 1. Top Scroll-Progress Hairline Thread
 * 2. Interactive 4-Station Architectural Ruler in Home Hero
 * 3. Calm Scroll-Reveal Observer (with passive scroll fallback)
 * 4. Subtle Pointer-Following Radial Spotlight on Course Cards
 */
(function () {
  'use strict';

  const STATIONS = [
    {
      index: '01',
      tag: '01 · LECTURE FILES',
      title: 'ملفات الدكتور',
      desc: 'محاضرات وسلايدات الدكاترة الرسمية مرتّبة حسب مادتك ومجموعتك مع المعاينة والتحميل المباشر.',
      icon: 'file-text',
      progress: 17
    },
    {
      index: '02',
      tag: '02 · INTERACTIVE STUDY',
      title: 'شرح تفاعلي ومسائل',
      desc: 'شرح سلايد بسلايد وورش حل المسائل وحاسبات تفاعلية وملخص الكشكول بالأوضاع التلاتة المريحة للعين.',
      icon: 'layers',
      progress: 33
    },
    {
      index: '03',
      tag: '03 · VIDEO EXPLANATIONS',
      title: 'فيديوهات الشرح',
      desc: 'فيديوهات شرح مركّزة للمحاضرات والسكاشن والمسائل تعمل مباشرة داخل المنصة بدون تشتيت.',
      icon: 'play-circle',
      progress: 50
    },
    {
      index: '04',
      tag: '04 · SUMMARIES',
      title: 'ملخصات الفصول',
      desc: 'ملخصات شاملة ومنظمة لكل فصل مع القوانين وأفخاخ الامتحان ووضع المراجعة السريعة والطباعة.',
      icon: 'book-marked',
      progress: 67
    },
    {
      index: '05',
      tag: '05 · QUIZZES & EXAMS',
      title: 'كويزات وامتحانات',
      desc: 'كويزات الفصول والامتحانات الرسمية السابقة (الميدتيرم والفاينل بالمقالي) مع تصحيح فوري وخلط عشوائي وشرح كل إجابة.',
      icon: 'check-circle-2',
      progress: 83
    },
    {
      index: '06',
      tag: '06 · WEEKLY SCHEDULE',
      title: 'جدولك الأسبوعي',
      desc: 'مواعيدك الدراسية بأرقام المدرجات والمعامل مخصصة لمجموعتك وسكشنك في جدول واضح وهادي.',
      icon: 'calendar-days',
      progress: 100
    }
  ];

  function initScrollThread() {
    const fill = document.getElementById('kernal-scroll-fill');
    if (!fill) return;
    let rafId = 0;

    function update() {
      rafId = 0;
      const doc = document.documentElement;
      const max = Math.max(1, doc.scrollHeight - window.innerHeight);
      const pct = Math.max(0, Math.min(100, (window.scrollY / max) * 100));
      fill.style.width = `${pct.toFixed(2)}%`;
    }

    function schedule() {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    }

    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    update();
  }

  function initHeroRuler() {
    const root = document.querySelector('[data-kernal-ruler]');
    if (!root) return;

    const tagEl = root.querySelector('[data-ruler-tag]');
    const iconEl = root.querySelector('[data-ruler-icon]');
    const titleEl = root.querySelector('[data-ruler-title]');
    const descEl = root.querySelector('[data-ruler-desc]');
    const fillEl = root.querySelector('[data-ruler-fill]');
    const counterEl = root.querySelector('[data-ruler-counter]');
    const stops = [...root.querySelectorAll('[data-ruler-stop]')];
    const dots = [...root.querySelectorAll('[data-ruler-dot]')];
    const prevBtn = root.querySelector('[data-ruler-prev]');
    const nextBtn = root.querySelector('[data-ruler-next]');

    let active = 0;

    function select(nextIndex) {
      active = ((nextIndex % STATIONS.length) + STATIONS.length) % STATIONS.length;
      const station = STATIONS[active];

      if (tagEl) tagEl.textContent = station.tag;
      if (titleEl) titleEl.textContent = station.title;
      if (descEl) descEl.textContent = station.desc;
      if (fillEl) fillEl.style.width = `${station.progress}%`;
      if (counterEl) counterEl.textContent = `${station.index} / 0${STATIONS.length}`;

      if (iconEl) {
        iconEl.innerHTML = `<i data-lucide="${station.icon}" aria-hidden="true"></i>`;
        if (window.PortalUI && typeof window.PortalUI.icons === 'function') {
          window.PortalUI.icons(iconEl);
        } else if (window.lucide && typeof window.lucide.createIcons === 'function') {
          window.lucide.createIcons();
        }
      }

      stops.forEach((btn, i) => {
        btn.setAttribute('aria-selected', i === active ? 'true' : 'false');
        btn.setAttribute('tabindex', i === active ? '0' : '-1');
      });

      dots.forEach((dot, i) => {
        dot.setAttribute('aria-selected', i === active ? 'true' : 'false');
      });
    }

    stops.forEach((btn, i) => {
      btn.addEventListener('click', () => select(i));
      btn.addEventListener('keydown', (event) => {
        if (event.key === 'ArrowDown' || event.key === 'ArrowLeft') {
          event.preventDefault();
          select(active + 1);
          stops[active]?.focus();
        } else if (event.key === 'ArrowUp' || event.key === 'ArrowRight') {
          event.preventDefault();
          select(active - 1);
          stops[active]?.focus();
        } else if (event.key === 'Home') {
          event.preventDefault();
          select(0);
          stops[0]?.focus();
        } else if (event.key === 'End') {
          event.preventDefault();
          select(STATIONS.length - 1);
          stops[STATIONS.length - 1]?.focus();
        }
      });
    });

    dots.forEach((dot, i) => {
      dot.addEventListener('click', () => select(i));
    });

    prevBtn?.addEventListener('click', () => select(active - 1));
    nextBtn?.addEventListener('click', () => select(active + 1));

    select(0);
  }

  function initScrollReveal() {
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let observer = null;

    function revealVisible() {
      const items = document.querySelectorAll('.kernal-reveal:not(.is-visible)');
      items.forEach((el) => {
        if (reduced) {
          el.classList.add('is-visible');
          return;
        }
        const rect = el.getBoundingClientRect();
        if (rect.top <= window.innerHeight + 60) {
          el.classList.add('is-visible');
        }
      });
    }

    function bind() {
      const items = document.querySelectorAll('.kernal-reveal:not(.is-visible)');
      if (!items.length) return;
      if (reduced || typeof window.IntersectionObserver !== 'function') {
        items.forEach((el) => el.classList.add('is-visible'));
        return;
      }
      if (!observer) {
        observer = new window.IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        }, { threshold: 0.06, rootMargin: '0px 0px 40px 0px' });
      }
      items.forEach((el) => observer.observe(el));
      revealVisible();
    }

    window.addEventListener('scroll', revealVisible, { passive: true });
    window.addEventListener('kernal:courses-rendered', bind);
    bind();
  }

  function initCardSpotlight() {
    if (window.matchMedia && window.matchMedia('(pointer: coarse)').matches) return;
    const grid = document.getElementById('courses-grid');
    if (!grid) return;

    grid.addEventListener('pointermove', (event) => {
      const card = event.target.closest('.a1-course');
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${(event.clientX - rect.left).toFixed(1)}px`);
      card.style.setProperty('--my', `${(event.clientY - rect.top).toFixed(1)}px`);
    }, { passive: true });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initScrollThread();
    initHeroRuler();
    initScrollReveal();
    initCardSpotlight();
  });
})();
