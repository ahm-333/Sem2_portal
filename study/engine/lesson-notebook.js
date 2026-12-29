/* The ruled notebook: the English line to write in the exam, with its Arabic note underneath. */
(function () {
  'use strict';

  const esc = window.PortalUI.escapeHtml;
  const {toLines, pad2} = window.KernalStudy.text;

  const NUMBERED = /^(\d+[.)]|\d+[a-z]\.|(?:Step|Steps|Case|Rule|Part|Check)\s+\d+(?:-\d+)?\s*:?)\s+(.*)$/i;
  const STARTS_WITH_NUMBER = /^(\d+[.)]|\d+[a-z]\.|(?:Step|Steps|Case|Rule|Part|Check)\s+\d+)/i;

  const linesOf = slide => (Array.isArray(slide.notebook) ? slide.notebook : slide.notebook?.lines || []);
  const titleOf = slide => (Array.isArray(slide.notebook) ? '' : slide.notebook?.title || '');
  const english = line => String((line && typeof line === 'object' ? line.en : line) ?? '').trim();

  // An exam note is one Arabic sentence, or several points with their English wording.
  function examNotes({examSpot}) {
    if (!examSpot) return [];
    return typeof examSpot === 'string' ? [{ar: examSpot}] : examSpot.items;
  }

  // Highlights the term being defined: "Term: ...", "Term — ..." or "Term (...)".
  function leadLine(value) {
    const line = String(value || '').trim();
    const colon = line.indexOf(':');
    const mark = (lead, rest) => `<mark class="cg-hw-lead-hl">${esc(lead)}</mark>${esc(rest)}`;
    if (colon > 0 && colon <= 60) return mark(line.slice(0, colon + 1), line.slice(colon + 1));
    const dash = line.match(/^([^—–-]{2,48}?)(\s+[—–-]\s+)(.+)$/);
    if (dash) return mark(dash[1], dash[2] + dash[3]);
    const bracket = line.match(/^([A-Za-z0-9\s/&-]{2,32}?)(\s+\(.+)$/);
    return bracket ? mark(bracket[1], bracket[2]) : esc(line);
  }

  // Walks the lines once, numbering plain lines and indenting the ones inside a group.
  function walk(lines, {group, entry}) {
    let inGroup = false;
    let number = 0;
    return lines.map(line => {
      if (line?.isGroup) {
        inGroup = true;
        return group(line);
      }
      if (line?.endGroup) inGroup = false;
      return entry(line, inGroup, () => ++number);
    });
  }

  function createNotebook({lesson, format, examLabel}) {
    function arabicNote(value) {
      const lines = toLines(value).map(line => String(line).trim());
      if (!lines.length) return '';
      // A first line ending with ":" only introduces the note.
      const note = lines.length > 1 && /[:：]\s*$/.test(lines[0]) ? lines.slice(1).join(' ') : lines[0];
      return `<div class="cg-nb-ar-block" dir="rtl"><p class="cg-nb-ar-text"><span class="cg-hw-arrow">←</span> ${format(note)}</p></div>`;
    }

    const entriesHtml = slide => walk(linesOf(slide), {
      group: line => `
        <li class="cg-nb-group">
          <span class="cg-nb-group-en" lang="en" dir="ltr">${esc(english(line))}</span>
          ${line.ar ? `<span class="cg-nb-group-ar" dir="rtl">${esc(String(line.ar).trim())}</span>` : ''}
        </li>
      `,
      entry(line, inGroup, nextNumber) {
        const text = english(line);
        const numbered = text.match(NUMBERED);
        const marker = numbered ? numbered[1] : inGroup ? '•' : `${nextNumber()}.`;
        return `
          <li class="cg-nb-entry${inGroup ? ' is-sub' : ''}">
            <div class="cg-nb-en-block" lang="en" dir="ltr">
              <div class="cg-nb-en-line">
                <span class="cg-nb-num">${esc(marker)}</span>
                <span class="cg-nb-en-text">${leadLine(numbered ? numbered[2] : text)}</span>
              </div>
            </div>
            ${arabicNote(line?.ar)}
          </li>
        `;
      }
    }).join('');

    function copyText(slide) {
      const title = titleOf(slide) || slide.enTitle || slide.title;
      const body = walk(linesOf(slide), {
        group: line => `\n${english(line)}`,
        entry(line, inGroup, nextNumber) {
          const text = english(line);
          const isNumbered = STARTS_WITH_NUMBER.test(text);
          if (inGroup) return `  ${isNumbered ? text : `- ${text}`}`;
          return isNumbered ? text : `${nextNumber()}. ${text}`;
        }
      });
      return `Slide ${slide.num} — ${title}\n${body.join('\n')}`;
    }

    const headingHtml = (slide, tag) => (titleOf(slide)
      ? `<${tag} class="cg-notebook-heading" lang="en" dir="ltr">${esc(titleOf(slide))}</${tag}>`
      : '');

    const paperButtonHtml = isWarm => `
      <i data-lucide="${isWarm ? 'moon' : 'sun'}" aria-hidden="true"></i>
      <span>${isWarm ? 'ورقة داكنة' : 'ورقة فاتحة'}</span>
    `;

    // The notebook of one slide, shown inside its explanation.
    function slideHtml(slide, paper) {
      if (!linesOf(slide).length) return '';
      const isWarm = paper === 'is-warm-paper';
      return `
        <section class="cg-notebook-card cg-hw-sheet ${paper}" id="cg-sec-nb-${slide.num}" aria-label="ملخص الكشكول">
          <div class="cg-nb-head">
            <div class="cg-nb-head-right">
              <span class="cg-hw-stamp" lang="en">NOTEBOOK · SLIDE ${pad2(slide.num)}</span>
              <h4 class="cg-nb-head-title">ملخص الكشكول</h4>
            </div>
            <div class="cg-nb-head-actions">
              <button type="button" class="cg-nb-action-btn" data-toggle-nb-paper title="تبديل لون ورقة الكشكول">${paperButtonHtml(isWarm)}</button>
              <button type="button" class="cg-nb-action-btn" data-toggle-card-ar aria-pressed="false" title="إخفاء أو إظهار الشرح العربي للمراجعة السريعة">
                <span>إخفاء الشرح</span>
              </button>
              <button type="button" class="cg-nb-action-btn" data-copy-notebook="${slide.num}" title="نسخ ملخص الكشكول بالإنجليزي">
                <span>نسخ</span>
              </button>
            </div>
          </div>
          <div class="cg-notebook-body">
            ${headingHtml(slide, 'p')}
            <ol class="cg-notebook-list">${entriesHtml(slide)}</ol>
          </div>
        </section>
      `;
    }

    function sheetHtml(slide, paper) {
      const notes = examNotes(slide);
      return `
        <article class="cg-nb-card cg-hw-sheet ${paper}">
          <div class="cg-nb-card-top">
            <div class="cg-nb-card-top-right">
              <button type="button" class="cg-nb-jump" data-jump-slide="${slide.num - 1}">
                <i data-lucide="arrow-up-left" aria-hidden="true"></i>
                <span>شريحة ${slide.num}</span>
              </button>
              <span class="cg-nb-card-ar-title">${esc(slide.title)}</span>
            </div>
            <div class="cg-nb-card-top-left">
              ${slide.examSpot ? '<span class="cg-badge-exam">موضع امتحان</span>' : ''}
              <button type="button" class="cg-nb-action-btn" data-copy-notebook="${slide.num}" title="نسخ النص الإنجليزي">
                <i data-lucide="copy" aria-hidden="true"></i>
                <span>نسخ</span>
              </button>
            </div>
          </div>
          ${headingHtml(slide, 'h4')}
          <ol class="cg-notebook-list">${entriesHtml(slide)}</ol>
          ${notes.length ? `
            <div class="cg-nb-exam-note">
              <div class="cg-nb-exam-note-head">
                <i data-lucide="flame" aria-hidden="true"></i>
                <span>${esc(examLabel(slide))}</span>
              </div>
              ${notes.map(note => `
                <div class="cg-nb-exam-row">
                  ${note.en ? `<div class="cg-nb-exam-en" lang="en" dir="ltr">${esc(note.en)}</div>` : ''}
                  ${note.ar ? `<div class="cg-nb-exam-ar">${format(note.ar)}</div>` : ''}
                </div>
              `).join('')}
            </div>
          ` : ''}
        </article>
      `;
    }

    // The whole lecture's notebook, one section after another.
    function lectureHtml({paper, isRecall}) {
      const withNotes = lesson.slides.filter(slide => linesOf(slide).length);
      const points = withNotes.reduce((sum, slide) => sum + linesOf(slide).length, 0);
      const sections = (lesson.sections || [])
        .map(section => ({section, slides: withNotes.filter(slide => slide.num >= section.from && slide.num <= section.to)}))
        .filter(({slides}) => slides.length);

      return `
        <div class="cg-nb-shell${isRecall ? ' is-recall' : ''}">
          <div class="cg-nb-toolbar">
            <div class="cg-nb-toolbar-top">
              <div class="cg-nb-toolbar-copy">
                <h2 class="cg-nb-toolbar-title">كشكول المذاكرة والمراجعة المفصّل</h2>
                <p class="cg-nb-toolbar-sub">${withNotes.length} شريحة مغطّاة · ${points} نقطة مفصّلة (الإنجليزي للامتحان أولاً وتحته الشرح العربي خطوة بخطوة)</p>
              </div>
              <div class="cg-nb-toolbar-actions">
                <button type="button" class="cg-chip-toggle" id="cg-nb-recall-toggle" aria-pressed="${isRecall}">
                  <i data-lucide="${isRecall ? 'eye' : 'eye-off'}" aria-hidden="true"></i>
                  <span>${isRecall ? 'إظهار الشرح العربي' : 'وضع المراجعة السريعة (إنجليزي فقط)'}</span>
                </button>
              </div>
            </div>
            ${sections.length > 1 ? `
              <nav class="cg-nb-sec-nav" aria-label="الانتقال السريع بين أقسام الكشكول">
                ${sections.map(({section}) => `<a class="cg-nb-sec-pill" href="#cg-nb-sec-${esc(section.id)}">${esc(section.title)}</a>`).join('')}
              </nav>
            ` : ''}
          </div>
          <div class="cg-nb-grid">
            ${sections.map(({section, slides}) => `
              <section class="cg-nb-section" id="cg-nb-sec-${esc(section.id)}">
                <div class="cg-nb-section-head">
                  <div>
                    <h3>${esc(section.title)}</h3>
                    <span class="cg-nb-sec-meta">${slides.length} شريحة في هذا القسم</span>
                  </div>
                  <span class="cg-sec-range" lang="en" dir="ltr">Slides ${section.from}–${section.to}</span>
                </div>
                <div class="cg-nb-items">${slides.map(slide => sheetHtml(slide, paper)).join('')}</div>
              </section>
            `).join('')}
          </div>
        </div>
      `;
    }

    return {slideHtml, lectureHtml, copyText, paperButtonHtml};
  }

  window.KernalStudy = {...window.KernalStudy, createNotebook, leadLine, examNotes};
})();
