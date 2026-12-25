/* ============================================================================
   Data Structures (CS213) — Exam & Quiz Interactive SVG Diagrams
   Theme-aware crisp vector diagrams for official Midterm & Final questions:
   - fin25-tree       : Final 2025-2026 Q3.II 14-node Binary Tree
   - fin25-dijkstra   : Final 2025-2026 Q4.II Weighted Graph A..E (highlights
                        shortest path A->C->D->E=6 when revealed)
   - fin23-bst        : Final 2023 Q21-27 University BST (root 210)
   - fib4-tree        : Mid Nov 2026 AI Q3 Recursion Tree fib(4) (on reveal)
   - fact4-tree       : Mid Nov 2026 Ahlya Q2 Recursion Trace fact(4) (on reveal)
   - ahlya-sll-delete : Mid Nov 2026 Ahlya Q3c SLL Before / After delete pos 2
   ============================================================================ */
(function (root) {
  'use strict';

  function wrapDiagram(title, badge, svgHtml, caption) {
    return `
      <figure class="ds-qz-diagram-card" dir="ltr">
        <figcaption class="ds-qz-diagram-head">
          <span class="ds-qz-diagram-title">${title}</span>
          <span class="ds-qz-diagram-badge">${badge}</span>
        </figcaption>
        <div class="ds-qz-diagram-stage">${svgHtml}</div>
        ${caption ? `<p class="ds-qz-diagram-cap" dir="rtl">${caption}</p>` : ''}
      </figure>
    `;
  }

  function renderFin25Tree() {
    // 14-node Binary Tree from Final 2025-2026 Q3.II
    // Root: 60
    // Left: 41 -> (16 -> R:25), (53 -> L:46 [L:42], R:55)
    // Right: 74 -> (L:65 -> L:63 [L:62, R:64], R:70)
    const nodes = {
      60: [350, 36],
      41: [195, 96],
      74: [515, 96],
      16: [95, 160],
      53: [290, 160],
      65: [460, 160],
      25: [145, 224],
      46: [242, 224],
      55: [338, 224],
      63: [415, 224],
      70: [515, 224],
      42: [200, 286],
      62: [375, 286],
      64: [455, 286]
    };
    const edges = [
      [60, 41], [60, 74],
      [41, 16], [41, 53],
      [16, 25],
      [53, 46], [53, 55],
      [46, 42],
      [74, 65],
      [65, 63], [65, 70],
      [63, 62], [63, 64]
    ];

    const edgeSvg = edges.map(([u, v]) => {
      const [x1, y1] = nodes[u];
      const [x2, y2] = nodes[v];
      return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="ds-svg-edge" />`;
    }).join('');

    const nodeSvg = Object.entries(nodes).map(([val, [x, y]]) => {
      const isRoot = val === '60';
      return `
        <g class="ds-svg-node ${isRoot ? 'is-root' : ''}">
          <circle cx="${x}" cy="${y}" r="18" />
          <text x="${x}" y="${y + 5}" text-anchor="middle">${val}</text>
        </g>
      `;
    }).join('');

    const svg = `
      <svg viewBox="0 0 600 322" role="img" aria-label="Binary Tree with root 60 from Final 2025-2026 Q3.II" class="ds-qz-svg">
        ${edgeSvg}
        ${nodeSvg}
      </svg>
    `;
    return wrapDiagram(
      'Official Exam Binary Tree (Root = 60)',
      'Final 2025–2026 · Q3.II',
      svg,
      'الشجرة الثنائية الرسمية من ورقة فاينل 2025–2026 — لاحظ إن الـ In-order بيعرض كل الأرقام مرتبة تصاعدياً لأنها أيضاً Binary Search Tree.'
    );
  }

  function renderFin25Dijkstra(isRevealed) {
    const pos = {
      A: [78, 128],
      B: [248, 52],
      C: [248, 206],
      D: [418, 128],
      E: [560, 128]
    };
    const edges = [
      { u: 'A', v: 'B', w: 4, lx: 152, ly: 76, sp: false },
      { u: 'A', v: 'C', w: 2, lx: 152, ly: 184, sp: true },
      { u: 'B', v: 'D', w: 5, lx: 342, ly: 76, sp: false },
      { u: 'C', v: 'D', w: 1, lx: 342, ly: 184, sp: true },
      { u: 'C', v: 'E', w: 6, lx: 416, ly: 222, sp: false, curve: 'M 248 206 Q 418 248 560 128' },
      { u: 'D', v: 'E', w: 3, lx: 488, ly: 112, sp: true }
    ];

    const edgeSvg = edges.map(e => {
      const [x1, y1] = pos[e.u];
      const [x2, y2] = pos[e.v];
      const activeCls = isRevealed && e.sp ? 'is-highlight' : '';
      const pathEl = e.curve
        ? `<path d="${e.curve}" fill="none" class="ds-svg-edge ${activeCls}" />`
        : `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="ds-svg-edge ${activeCls}" />`;
      return `
        ${pathEl}
        <g class="ds-svg-weight ${activeCls}">
          <rect x="${e.lx - 13}" y="${e.ly - 11}" width="26" height="22" rx="7" />
          <text x="${e.lx}" y="${e.ly + 4}" text-anchor="middle">${e.w}</text>
        </g>
      `;
    }).join('');

    const spNodes = new Set(['A', 'C', 'D', 'E']);
    const nodeSvg = Object.entries(pos).map(([id, [x, y]]) => {
      const cls = isRevealed && spNodes.has(id)
        ? (id === 'A' || id === 'E' ? 'is-root' : 'is-ok')
        : (id === 'A' ? 'is-root' : '');
      return `
        <g class="ds-svg-node ${cls}">
          <circle cx="${x}" cy="${y}" r="22" />
          <text x="${x}" y="${y + 5}" text-anchor="middle">${id}</text>
        </g>
      `;
    }).join('');

    const svg = `
      <svg viewBox="0 0 640 256" role="img" aria-label="Weighted Graph A to E for Dijkstra Algorithm" class="ds-qz-svg">
        ${edgeSvg}
        ${nodeSvg}
      </svg>
    `;
    const cap = isRevealed
      ? 'المسار الأقصر المظلّل بالأخضر: A → C (2) → D (1) → E (3) بتكلفة إجمالية 6 بدلاً من المسار المباشر C → E (6).'
      : 'الرسم الموزون من ورقة الامتحان — طبّق خوارزمية Dijkstra لإيجاد أقصر مسار من العقدة A إلى العقدة E.';
    return wrapDiagram(
      'Weighted Graph — Dijkstra Shortest Path (A → E)',
      isRevealed ? 'Shortest Path = 6' : 'Final 2025–2026 · Q4.II',
      svg,
      cap
    );
  }

  function renderFin23Bst() {
    const nodes = {
      210: [280, 42],
      105: [155, 112],
      315: [405, 112],
      70: [92, 184],
      180: [218, 184],
      250: [342, 184],
      400: [468, 184]
    };
    const edges = [
      [210, 105], [210, 315],
      [105, 70], [105, 180],
      [315, 250], [315, 400]
    ];

    const edgeSvg = edges.map(([u, v]) => {
      const [x1, y1] = nodes[u];
      const [x2, y2] = nodes[v];
      return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="ds-svg-edge" />`;
    }).join('');

    const nodeSvg = Object.entries(nodes).map(([val, [x, y]]) => `
      <g class="ds-svg-node ${val === '210' ? 'is-root' : ''}">
        <circle cx="${x}" cy="${y}" r="21" />
        <text x="${x}" y="${y + 5}" text-anchor="middle">${val}</text>
      </g>
    `).join('');

    const guides = `
      <text x="16" y="46" class="ds-svg-depth">Depth 0</text>
      <text x="16" y="116" class="ds-svg-depth">Depth 1</text>
      <text x="16" y="188" class="ds-svg-depth">Depth 2</text>
    `;

    const svg = `
      <svg viewBox="0 0 540 226" role="img" aria-label="University BST with root 210" class="ds-qz-svg">
        ${guides}
        ${edgeSvg}
        ${nodeSvg}
      </svg>
    `;
    return wrapDiagram(
      'University Registration BST (Root = 210)',
      'Final 2023 · Part 2',
      svg,
      'شجرة البحث الثنائية المستخدمة في الجزء الثاني من فاينل 2023 (الأسئلة Q21 إلى Q27).'
    );
  }

  function renderFib4Tree(isRevealed) {
    if (!isRevealed) return '';
    const nodes = [
      { id: 'f4', label: 'fib(4)', ret: '= 3', x: 320, y: 38, cls: 'is-root' },
      { id: 'f3', label: 'fib(3)', ret: '= 2', x: 185, y: 112, cls: '' },
      { id: 'f2r', label: 'fib(2)', ret: '= 1', x: 465, y: 112, cls: '' },
      { id: 'f2l', label: 'fib(2)', ret: '= 1', x: 105, y: 188, cls: '' },
      { id: 'f1m', label: 'fib(1)', ret: '= 1', x: 265, y: 188, cls: 'is-ok' },
      { id: 'f1r', label: 'fib(1)', ret: '= 1', x: 405, y: 188, cls: 'is-ok' },
      { id: 'f0r', label: 'fib(0)', ret: '= 0', x: 525, y: 188, cls: 'is-ok' },
      { id: 'f1b', label: 'fib(1)', ret: '= 1', x: 58, y: 262, cls: 'is-ok' },
      { id: 'f0b', label: 'fib(0)', ret: '= 0', x: 158, y: 262, cls: 'is-ok' }
    ];
    const byId = Object.fromEntries(nodes.map(n => [n.id, n]));
    const edges = [
      ['f4', 'f3'], ['f4', 'f2r'],
      ['f3', 'f2l'], ['f3', 'f1m'],
      ['f2r', 'f1r'], ['f2r', 'f0r'],
      ['f2l', 'f1b'], ['f2l', 'f0b']
    ];

    const edgeSvg = edges.map(([u, v]) => {
      const a = byId[u];
      const b = byId[v];
      return `<line x1="${a.x}" y1="${a.y + 18}" x2="${b.x}" y2="${b.y - 18}" class="ds-svg-edge" />`;
    }).join('');

    const nodeSvg = nodes.map(n => `
      <g class="ds-svg-box ${n.cls}">
        <rect x="${n.x - 42}" y="${n.y - 18}" width="84" height="36" rx="10" />
        <text x="${n.x}" y="${n.y - 1}" text-anchor="middle" class="ds-svg-box-main">${n.label}</text>
        <text x="${n.x}" y="${n.y + 13}" text-anchor="middle" class="ds-svg-box-sub">${n.ret}</text>
      </g>
    `).join('');

    const svg = `
      <svg viewBox="0 0 590 302" role="img" aria-label="Recursion tree for fib(4) returning 3" class="ds-qz-svg">
        ${edgeSvg}
        ${nodeSvg}
      </svg>
    `;
    return wrapDiagram(
      'Recursion Tree — fib(4) = 3 (9 Total Calls)',
      'Model Trace Diagram',
      svg,
      'العقد الخضراء تمثل الـ Base Cases (`fib(0) = 0`, `fib(1) = 1`) والقيم تتجمع من أسفل لأعلى حتى ترجع `fib(4) = 3`.'
    );
  }

  function renderFact4Tree(isRevealed) {
    if (!isRevealed) return '';
    const steps = [
      { call: 'fact(4)', expr: '4 * fact(3)', ret: 'returns 4 × 6 = 24', y: 36, cls: 'is-root' },
      { call: 'fact(3)', expr: '3 * fact(2)', ret: 'returns 3 × 2 = 6', y: 98, cls: '' },
      { call: 'fact(2)', expr: '2 * fact(1)', ret: 'returns 2 × 1 = 2', y: 160, cls: '' },
      { call: 'fact(1)', expr: '1 * fact(0)', ret: 'returns 1 × 1 = 1', y: 222, cls: '' },
      { call: 'fact(0)', expr: 'Base Case (num == 0)', ret: 'returns 1', y: 284, cls: 'is-ok' }
    ];

    const arrows = steps.slice(0, -1).map((s, i) => {
      const next = steps[i + 1];
      return `
        <line x1="172" y1="${s.y + 20}" x2="172" y2="${next.y - 22}" class="ds-svg-edge" marker-end="url(#ds-arr-down)" />
        <line x1="435" y1="${next.y - 20}" x2="435" y2="${s.y + 22}" class="ds-svg-edge is-highlight" marker-end="url(#ds-arr-up)" />
      `;
    }).join('');

    const boxes = steps.map(s => `
      <g class="ds-svg-box ${s.cls}">
        <rect x="64" y="${s.y - 20}" width="216" height="40" rx="11" />
        <text x="172" y="${s.y - 2}" text-anchor="middle" class="ds-svg-box-main">${s.call}</text>
        <text x="172" y="${s.y + 13}" text-anchor="middle" class="ds-svg-box-sub">${s.expr}</text>
      </g>
      <g class="ds-svg-box is-ret ${s.cls}">
        <rect x="336" y="${s.y - 18}" width="198" height="36" rx="10" />
        <text x="${435}" y="${s.y + 5}" text-anchor="middle" class="ds-svg-box-main">${s.ret}</text>
      </g>
    `).join('');

    const svg = `
      <svg viewBox="0 0 580 326" role="img" aria-label="Recursion call and return trace for fact(4) = 24" class="ds-qz-svg">
        <defs>
          <marker id="ds-arr-down" viewBox="0 0 10 10" refX="5" refY="8" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 1 1 L 5 9 L 9 1 z" class="ds-svg-arrow" />
          </marker>
          <marker id="ds-arr-up" viewBox="0 0 10 10" refX="5" refY="8" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 1 1 L 5 9 L 9 1 z" class="ds-svg-arrow is-ok" />
          </marker>
        </defs>
        <text x="172" y="13" text-anchor="middle" class="ds-svg-col-head">1. Winding (Calls Down ↓)</text>
        <text x="435" y="13" text-anchor="middle" class="ds-svg-col-head is-ok">2. Unwinding (Returns Up ↑)</text>
        ${arrows}
        ${boxes}
      </svg>
    `;
    return wrapDiagram(
      'Recursion Trace — fact(4) = 24',
      'Midterm Ahlya 2026 · Q2 (b)',
      svg,
      'تتبع كامل لمرحلتي النزول على الـ Call Stack حتى Base Case `fact(0) = 1` ثم الرجوع بالضرب حتى `fact(4) = 24`.'
    );
  }

  function renderAhlyaSllDelete(isRevealed) {
    const drawNode = (x, y, val, extraCls) => `
      <g class="ds-svg-ll ${extraCls || ''}">
        <rect x="${x}" y="${y}" width="54" height="34" rx="7" class="ds-svg-ll-data" />
        <rect x="${x + 54}" y="${y}" width="22" height="34" rx="5" class="ds-svg-ll-next" />
        <text x="${x + 27}" y="${y + 22}" text-anchor="middle">${val}</text>
        <circle cx="${x + 65}" cy="${y + 17}" r="3.5" class="ds-svg-ll-dot" />
      </g>
    `;
    const arrow = (x1, y1, x2, y2, cls) =>
      `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="ds-svg-edge ${cls || ''}" marker-end="url(#ds-ll-arr)" />`;

    const beforeRow = `
      <text x="14" y="24" class="ds-svg-col-head">Before deleting pos = 2 (node 20):</text>
      <text x="18" y="64" class="ds-svg-depth">head</text>
      ${arrow(52, 59, 80, 59)}
      ${drawNode(82, 42, '10', isRevealed ? 'is-ok' : '')}
      ${arrow(158, 59, 194, 59, isRevealed ? 'is-muted' : '')}
      ${drawNode(196, 42, '20', isRevealed ? 'is-del' : '')}
      ${arrow(272, 59, 308, 59, isRevealed ? 'is-muted' : '')}
      ${drawNode(310, 42, '30', '')}
      ${arrow(386, 59, 422, 59)}
      ${drawNode(424, 42, '40', '')}
      ${arrow(500, 59, 534, 59)}
      <text x="542" y="64" class="ds-svg-depth">NULL</text>
      ${isRevealed ? `
        <path d="M 147 42 Q 230 12 310 42" fill="none" class="ds-svg-edge is-highlight ds-svg-dash" marker-end="url(#ds-ll-arr-ok)" />
        <text x="234" y="25" text-anchor="middle" class="ds-svg-box-sub is-ok">prev->next = toDelete->next</text>
      ` : ''}
    `;

    const afterRow = isRevealed ? `
      <text x="14" y="122" class="ds-svg-col-head is-ok">After deleting pos = 2 (20 freed from heap):</text>
      <text x="18" y="160" class="ds-svg-depth">head</text>
      ${arrow(52, 155, 80, 155, 'is-highlight')}
      ${drawNode(82, 138, '10', 'is-ok')}
      ${arrow(158, 155, 194, 155, 'is-highlight')}
      ${drawNode(196, 138, '30', 'is-ok')}
      ${arrow(272, 155, 308, 155, 'is-highlight')}
      ${drawNode(310, 138, '40', 'is-ok')}
      ${arrow(386, 155, 422, 155, 'is-highlight')}
      <text x="430" y="160" class="ds-svg-depth">NULL</text>
    ` : '';

    const height = isRevealed ? 196 : 96;
    const svg = `
      <svg viewBox="0 0 600 ${height}" role="img" aria-label="Singly Linked List before and after deleting node at position 2" class="ds-qz-svg">
        <defs>
          <marker id="ds-ll-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 1 1 L 9 5 L 1 9 z" class="ds-svg-arrow" />
          </marker>
          <marker id="ds-ll-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 1 1 L 9 5 L 1 9 z" class="ds-svg-arrow is-ok" />
          </marker>
        </defs>
        ${beforeRow}
        ${afterRow}
      </svg>
    `;
    return wrapDiagram(
      isRevealed ? 'Singly Linked List — Before & After deleteAtPosition(2)' : 'Initial Singly Linked List (4 Nodes)',
      'Midterm Ahlya 2026 · Q3 (c)',
      svg,
      isRevealed
        ? 'تم تعديل مؤشر العقدة `10` (`prev->next`) ليشير مباشرة إلى `30` ثم حذف العقدة `20` من الـ Heap بـ `delete toDelete`.'
        : 'القائمة الابتدائية المكونة من 4 عقد — ارسم شكلها بعد حذف العقدة في الموضع الثاني (`pos = 2`).'
    );
  }

  root.DS_QUIZ_DIAGRAMS = {
    render(diagramId, isRevealed) {
      if (!diagramId) return '';
      switch (diagramId) {
        case 'fin25-tree': return renderFin25Tree();
        case 'fin25-dijkstra': return renderFin25Dijkstra(Boolean(isRevealed));
        case 'fin23-bst': return renderFin23Bst();
        case 'fib4-tree': return renderFib4Tree(Boolean(isRevealed));
        case 'fact4-tree': return renderFact4Tree(Boolean(isRevealed));
        case 'ahlya-sll-delete': return renderAhlyaSllDelete(Boolean(isRevealed));
        default: return '';
      }
    }
  };
})(typeof globalThis !== 'undefined' ? globalThis : this);
