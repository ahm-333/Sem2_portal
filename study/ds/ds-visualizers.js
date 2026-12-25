/* ============================================================================
   Unified Interactive Visualizers for Data Structures (CS213)
   Lectures 1 (Arrays & 2D Matrices), 3 (Recursion Call Stack), 4 (Stacks ADT)
   Shares the exact .llv-* design system, clickable step timeline, verbatim
   slide code block, and structured 3-part Arabic explanations (what/why/result).
   ============================================================================ */
(function (root) {
  'use strict';

  function esc(v) {
    return String(v ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function fmtInline(str) {
    return esc(str).replace(/`([^`]+)`/g, '<code class="llv-inline-code" lang="en" dir="ltr">$1</code>');
  }

  function renderCodeBlockHtml(lines) {
    if (!Array.isArray(lines) || !lines.length) return '';
    return `<div class="llv-code-block" lang="en" dir="ltr">${lines.map((ln, idx) => {
      const isObj = typeof ln === 'object' && ln !== null;
      const txt = isObj ? ln.t : String(ln);
      const hl = isObj && ln.hl;
      return `<div class="llv-code-stmt${hl ? ' is-hl' : ''}"><span class="llv-code-stmt-num" aria-hidden="true">${idx + 1}</span><span class="llv-code-stmt-txt">${esc(txt)}</span></div>`;
    }).join('')}</div>`;
  }

  /* --------------------------------------------------------------------------
     Stage Renderers: 1D Array, 2D Matrix, Recursion Call Stack, Vertical Stack
     -------------------------------------------------------------------------- */
  function renderArray1D(vals, activeIdx, doneIdxs, note) {
    const doneSet = new Set(doneIdxs || []);
    return `
      <div class="dsv-arr-wrap" dir="ltr">
        <div class="dsv-arr-row">
          ${vals.map((v, i) => {
            const cls = i === activeIdx ? 'is-active' : (doneSet.has(i) ? 'is-done' : '');
            return `<div class="dsv-arr-col">
              <div class="dsv-ptr-slot">${i === activeIdx ? '<span class="llv-ptr is-temp">i = ' + i + '</span>' : '&nbsp;'}</div>
              <div class="dsv-cell ${cls}">${esc(v)}</div>
              <div class="dsv-idx">arr[${i}]</div>
            </div>`;
          }).join('')}
        </div>
        ${note ? `<div class="dsv-stage-note" dir="ltr">${esc(note)}</div>` : ''}
      </div>
    `;
  }

  function renderMatrix2D(mat, activeR, activeC, doneCells, note, colLabels) {
    const doneSet = new Set((doneCells || []).map(([r, c]) => `${r},${c}`));
    return `
      <div class="dsv-arr-wrap" dir="ltr">
        <table class="dsv-matrix">
          ${colLabels ? `<thead><tr><th></th>${colLabels.map(l => `<th>${esc(l)}</th>`).join('')}</tr></thead>` : ''}
          <tbody>
            ${mat.map((row, r) => `
              <tr>
                <th class="dsv-row-hdr">row ${r}</th>
                ${row.map((val, c) => {
                  const key = `${r},${c}`;
                  const cls = (r === activeR && c === activeC) ? 'is-active' : (doneSet.has(key) ? 'is-done' : '');
                  return `<td class="dsv-cell ${cls}">${esc(val)}</td>`;
                }).join('')}
              </tr>
            `).join('')}
          </tbody>
        </table>
        ${note ? `<div class="dsv-stage-note" dir="ltr">${esc(note)}</div>` : ''}
      </div>
    `;
  }

  function renderCallStack(frames, note) {
    const reversed = [...frames].reverse();
    return `
      <div class="dsv-stack-wrap" dir="ltr">
        <div class="dsv-stack-label">Call Stack (top = executing now)</div>
        <div class="dsv-stack-col">
          ${reversed.length ? reversed.map(f => {
            const cls = f.isBase ? 'is-base' : (f.isRet ? 'is-ret' : (f.isActive ? 'is-active' : ''));
            return `<div class="dsv-frame ${cls}">
              <span class="dsv-frame-call">${esc(f.call)}</span>
              <span class="dsv-frame-val">${esc(f.state)}</span>
            </div>`;
          }).join('') : '<div class="dsv-stack-empty">Stack is empty</div>'}
        </div>
        ${note ? `<div class="dsv-stage-note" dir="ltr">${esc(note)}</div>` : ''}
      </div>
    `;
  }

  function renderArrayStack(slots, topIdx, maxSize, note) {
    const rows = [];
    for (let i = maxSize - 1; i >= 0; i--) {
      const filled = i <= topIdx;
      const isTop = i === topIdx;
      const cls = isTop ? 'is-top' : (filled ? 'is-filled' : '');
      rows.push(`
        <div class="dsv-vstack-row">
          <span class="dsv-idx">arr[${i}]</span>
          <div class="dsv-cell ${cls}">${filled ? esc(slots[i]) : '—'}</div>
          <span class="dsv-top-slot">${isTop ? '<span class="llv-ptr is-head">top = ' + topIdx + '</span>' : ''}</span>
        </div>
      `);
    }
    return `
      <div class="dsv-stack-wrap" dir="ltr">
        <div class="dsv-stack-label">Array Stack (SIZE = ${maxSize}, top = ${topIdx})</div>
        <div class="dsv-vstack">${rows.join('')}</div>
        ${note ? `<div class="dsv-stage-note" dir="ltr">${esc(note)}</div>` : ''}
      </div>
    `;
  }

  function renderLinkedStack(vals, topNew, note) {
    if (!vals.length) {
      return `<div class="dsv-stack-wrap" dir="ltr">
        <div class="dsv-stack-label">Linked Stack</div>
        <div class="llv-empty"><span class="llv-ptr is-head">top</span><span class="llv-arrow">→</span><span class="llv-null">NULL</span></div>
        ${note ? `<div class="dsv-stage-note" dir="ltr">${esc(note)}</div>` : ''}
      </div>`;
    }
    return `<div class="dsv-stack-wrap" dir="ltr">
      <div class="dsv-stack-label">Linked Stack (top → next → ... → NULL)</div>
      <div class="dsv-llstack-row">
        ${vals.map((v, i) => `
          <div class="llv-slot">
            <div class="llv-ptrs-row">${i === 0 ? '<span class="llv-ptr is-head">top</span>' : '&nbsp;'}</div>
            <div class="llv-node ${i === 0 && topNew ? 'is-new' : (i === 0 ? 'is-active' : '')}">
              <span class="llv-data">${esc(v)}</span>
              <span class="llv-next${i === vals.length - 1 ? ' is-null' : ''}">${i === vals.length - 1 ? 'NULL' : '•'}</span>
            </div>
          </div>
          ${i < vals.length - 1 ? '<span class="llv-arrow">→</span>' : '<span class="llv-arrow">→</span><span class="llv-null">NULL</span>'}
        `).join('')}
      </div>
      ${note ? `<div class="dsv-stage-note" dir="ltr">${esc(note)}</div>` : ''}
    </div>`;
  }

  /* --------------------------------------------------------------------------
     Scenario Definitions — EVERY code block matches the exact slide verbatim!
     -------------------------------------------------------------------------- */
  const SCENARIOS = {
    '1:19': {
      title: 'محاكاة حيّة: الوصول وتعديل عنصر — arr[index]',
      steps: [
        {
          label: 'تعريف المصفوفة',
          code: [
            { t: 'int arr[5] = {10, 20, 30, 40, 50};', hl: true },
            'cout << arr[0] << endl;',
            'arr[2] = 100;',
            'cout << arr[2] << endl;'
          ],
          stage: () => renderArray1D([10, 20, 30, 40, 50], -1, [], 'Allocated 5 contiguous ints (index 0..4)'),
          what: 'حجزنا مصفوفة `arr` فيها `5` عناصر متجاورة في الذاكرة بالترتيب من `0` لحد `4`.',
          why: 'الترقيم في C++ بيبدأ من الصفر (`Zero-based indexing`)، فأول عنصر دايمًا `arr[0]` وآخر عنصر `arr[4]`.',
          result: 'المصفوفة في الذاكرة: `[10, 20, 30, 40, 50]`'
        },
        {
          label: 'قراءة arr[0]',
          code: [
            'int arr[5] = {10, 20, 30, 40, 50};',
            { t: 'cout << arr[0] << endl;', hl: true },
            'arr[2] = 100;',
            'cout << arr[2] << endl;'
          ],
          stage: () => renderArray1D([10, 20, 30, 40, 50], 0, [], 'Output: 10'),
          what: 'قرأنا قيمة العنصر في الخانة `0` مباشرة وطبعناها على الشاشة (`10`).',
          why: 'الوصول المباشر (`Random Access`) بيتم بحساب العنوان في خطوة واحدة، فالزمن `O(1)`.',
          result: 'المطبوع: `10`'
        },
        {
          label: 'تعديل arr[2]',
          code: [
            'int arr[5] = {10, 20, 30, 40, 50};',
            'cout << arr[0] << endl;',
            { t: 'arr[2] = 100;', hl: true },
            'cout << arr[2] << endl;'
          ],
          stage: () => renderArray1D([10, 20, 100, 40, 50], 2, [0], 'arr[2] updated: 30 → 100'),
          what: 'بدّلنا القيمة القديمة جوه `arr[2]` (`30`) وحطينا مكانها `100`.',
          why: 'التعديل بالـ index بيكتب فوق نفس الخانة في الذاكرة من غير ما يأثر على باقي العناصر، برضه في زمن `O(1)`.',
          result: 'المصفوفة الآن: `[10, 20, 100, 40, 50]`'
        },
        {
          label: 'طباعة arr[2]',
          code: [
            'int arr[5] = {10, 20, 30, 40, 50};',
            'cout << arr[0] << endl;',
            'arr[2] = 100;',
            { t: 'cout << arr[2] << endl;', hl: true }
          ],
          stage: () => renderArray1D([10, 20, 100, 40, 50], 2, [0, 2], 'Output: 100'),
          what: 'طبعنا القيمة الجديدة في `arr[2]` فظهر على الشاشة `100`.',
          why: 'ده يثبت إن التعديل اتسجل فعليًا في الذاكرة.',
          result: 'المطبوع النهائي: `10` ثم `100`'
        }
      ]
    },

    '1:20': {
      title: 'محاكاة حيّة: المرور على المصفوفة — for Traversal',
      steps: [
        {
          label: 'بداية i = 0',
          code: [
            { t: 'int arr[5] = {10, 20, 30, 40, 50};', hl: true },
            { t: 'for (int i = 0; i < 5; i++) {', hl: true },
            '    cout << arr[i] << " ";',
            '}'
          ],
          stage: () => renderArray1D([10, 20, 30, 40, 50], 0, [], 'Output: 10 '),
          what: 'بدأنا العداد `i = 0`، الشرط `0 < 5` صح، فطبعنا `arr[0]` (`10`).',
          why: 'شرط الوقف `i < 5` مهم جدًا عشان منخرجش بره حدود المصفوفة (`Out-of-bounds`).',
          result: 'المطبوع: `10 `'
        },
        {
          label: 'i = 1, 2',
          code: [
            'int arr[5] = {10, 20, 30, 40, 50};',
            'for (int i = 0; i < 5; i++) {',
            { t: '    cout << arr[i] << " ";', hl: true },
            '}'
          ],
          stage: () => renderArray1D([10, 20, 30, 40, 50], 2, [0, 1], 'Output: 10 20 30 '),
          what: 'كل لفة بتزود `i++` وتطبع العنصر اللي عليه الدور (`20` ثم `30`).',
          why: 'ده المرور الخطي على المصفوفة عشان نقرأ أو نعالج كل العناصر بالترتيب.',
          result: 'المطبوع: `10 20 30 `'
        },
        {
          label: 'i = 3, 4',
          code: [
            'int arr[5] = {10, 20, 30, 40, 50};',
            'for (int i = 0; i < 5; i++) {',
            { t: '    cout << arr[i] << " ";', hl: true },
            '}'
          ],
          stage: () => renderArray1D([10, 20, 30, 40, 50], 4, [0, 1, 2, 3, 4], 'Output: 10 20 30 40 50'),
          what: 'طبعنا `arr[3]` (`40`) وآخر عنصر `arr[4]` (`50`).',
          why: 'في اللفة الجاية `i` هيبقى `5`، الشرط `5 < 5` هيكون `false` فتقف الـ loop فورًا.',
          result: 'المطبوع النهائي: `10 20 30 40 50` (الزمن `O(n)`)'
        }
      ]
    },

    '1:34': {
      title: 'محاكاة حيّة: جمع كل عناصر مصفوفة 2D (مثال مصغر 2×3)',
      steps: [
        {
          label: 'البداية total = 0',
          code: [
            { t: 'for (int row = 0; row < NUM_ROWS; row++) {', hl: true },
            '    for (int col = 0; col < NUM_COLS; col++)',
            '        total += numbers[row][col];',
            '}',
            'cout << "The total is " << total << endl;'
          ],
          stage: () => renderMatrix2D([[1, 2, 3], [4, 5, 6]], 0, 0, [], 'total = 0 → +numbers[0][0] (1) = 1'),
          what: 'الـ outer loop واقفة عند `row = 0` والـ inner loop عند `col = 0`، وجمعنا أول عنصر (`1`) على `total`.',
          why: 'في جمع كل العناصر، `total` بيتصفّر مرة واحدة بس بره الـ loops عشان يكمل جمع كل الصفوف.',
          result: '`total = 1`'
        },
        {
          label: 'إكمال row 0',
          code: [
            'for (int row = 0; row < NUM_ROWS; row++) {',
            { t: '    for (int col = 0; col < NUM_COLS; col++)', hl: true },
            { t: '        total += numbers[row][col];', hl: true },
            '}',
            'cout << "The total is " << total << endl;'
          ],
          stage: () => renderMatrix2D([[1, 2, 3], [4, 5, 6]], 0, 2, [[0,0],[0,1],[0,2]], 'Row 0 done: 1 + 2 + 3 = 6 | total = 6'),
          what: 'الـ inner loop لفّت على الأعمدة `col = 0, 1, 2` وجمعت `1 + 2 + 3`.',
          why: 'الـ inner loop بتخلص الصف بالكامل قبل ما `row` يزيد بمقدار `1`.',
          result: '`total = 6`'
        },
        {
          label: 'إكمال row 1 والطباعة',
          code: [
            'for (int row = 0; row < NUM_ROWS; row++) {',
            '    for (int col = 0; col < NUM_COLS; col++)',
            '        total += numbers[row][col];',
            '}',
            { t: 'cout << "The total is " << total << endl;', hl: true }
          ],
          stage: () => renderMatrix2D([[1, 2, 3], [4, 5, 6]], 1, 2, [[0,0],[0,1],[0,2],[1,0],[1,1],[1,2]], 'The total is 21'),
          what: 'بعد ما جمعنا الصف التاني (`4 + 5 + 6 = 15`)، خرجنا من الـ loops وطبعنا `total`.',
          why: 'مرّينا على `NUM_ROWS × NUM_COLS` عنصر، فالتعقيد `O(rows × cols)`.',
          result: 'المطبوع: `The total is 21`'
        }
      ]
    },

    '1:36': {
      title: 'محاكاة حيّة: متوسط كل صف لوحده (Row-by-Row)',
      steps: [
        {
          label: 'تصفير total لطالب 1',
          code: [
            { t: 'for (int row = 0; row < NUM_STUDENTS; row++) {', hl: true },
            { t: '    total = 0;', hl: true },
            '    for (int col = 0; col < NUM_SCORES; col++)',
            '        total += scores[row][col];',
            '    average = total / NUM_SCORES;',
            '    cout << "Score average for student " << (row + 1) << " is " << average << endl;',
            '}'
          ],
          stage: () => renderMatrix2D([[80, 90, 100], [70, 60, 80]], 0, 0, [[0,0],[0,1],[0,2]], 'Student 1: total = 0 → 80+90+100 = 270 | avg = 90', ['Test 1', 'Test 2', 'Test 3']),
          what: 'عند `row = 0` صفّرنا `total = 0` جوه الـ outer loop، وبعدين جمعنا درجات الطالب الأول `80 + 90 + 100 = 270`.',
          why: 'أهم نقطة في الكود: تصفير `total = 0;` لازم يكون **جوه** الـ outer loop عشان درجات طالب متدخلش على طالب تاني!',
          result: '`Score average for student 1 is 90`'
        },
        {
          label: 'تصفير وحساب طالب 2',
          code: [
            'for (int row = 0; row < NUM_STUDENTS; row++) {',
            { t: '    total = 0;', hl: true },
            '    for (int col = 0; col < NUM_SCORES; col++)',
            '        total += scores[row][col];',
            { t: '    average = total / NUM_SCORES;', hl: true },
            { t: '    cout << "Score average for student " << (row + 1) << " is " << average << endl;', hl: true },
            '}'
          ],
          stage: () => renderMatrix2D([[80, 90, 100], [70, 60, 80]], 1, 2, [[0,0],[0,1],[0,2],[1,0],[1,1],[1,2]], 'Student 2: total = 0 → 70+60+80 = 210 | avg = 70', ['Test 1', 'Test 2', 'Test 3']),
          what: 'لما انتقلنا لـ `row = 1`، `total` اتصفّر من الأول تاني وجمعنا `70 + 60 + 80 = 210` وقسمنا على `3`.',
          why: 'كل صف بيمثّل طالب مستقل، فبنطبع `(row + 1)` عشان نبدأ العد للمستخدم من `1`.',
          result: '`Score average for student 2 is 70`'
        }
      ]
    },

    '1:38': {
      title: 'محاكاة حيّة: متوسط كل عمود لوحده (Column-by-Column)',
      steps: [
        {
          label: 'تثبيت العمود col = 0',
          code: [
            { t: 'for (int col = 0; col < NUM_SCORES; col++) {', hl: true },
            { t: '    total = 0;', hl: true },
            '    for (int row = 0; row < NUM_STUDENTS; row++)',
            '        total += scores[row][col];',
            '    average = total / NUM_STUDENTS;',
            '    cout << "Class average for test " << (col + 1) << " is " << average << endl;',
            '}'
          ],
          stage: () => renderMatrix2D([[80, 90, 100], [70, 60, 80]], 0, 0, [[0,0],[1,0]], 'Test 1 (col=0): 80 + 70 = 150 | avg = 75', ['Test 1', 'Test 2', 'Test 3']),
          what: 'عكسنا ترتيب الـ loops! الـ outer loop بتمسك `col = 0` والـ inner loop بتنزل على كل الصفوف (`row = 0, 1`).',
          why: 'عشان نجيب متوسط **الامتحان الواحد** عبر كل الطلاب، لازم نثبّت العمود ونمشي على الصفوف.',
          result: '`Class average for test 1 is 75`'
        },
        {
          label: 'العمود col = 1 و 2',
          code: [
            'for (int col = 0; col < NUM_SCORES; col++) {',
            '    total = 0;',
            { t: '    for (int row = 0; row < NUM_STUDENTS; row++)', hl: true },
            { t: '        total += scores[row][col];', hl: true },
            '    average = total / NUM_STUDENTS;',
            { t: '    cout << "Class average for test " << (col + 1) << " is " << average << endl;', hl: true },
            '}'
          ],
          stage: () => renderMatrix2D([[80, 90, 100], [70, 60, 80]], 1, 2, [[0,0],[1,0],[0,1],[1,1],[0,2],[1,2]], 'Test 2 avg = 75 | Test 3 avg = 90', ['Test 1', 'Test 2', 'Test 3']),
          what: 'كررنا نفس التصفير لكل عمود: الامتحان التاني `(90+60)/2 = 75`، والتالت `(100+80)/2 = 90`.',
          why: 'ملاحظة الامتحان: لما نجمع **عمود**، بنقسم على `NUM_STUDENTS` (عدد الصفوف) مش عدد الأعمدة!',
          result: '`Test 1: 75` | `Test 2: 75` | `Test 3: 90`'
        }
      ]
    },

    '3:7': {
      title: 'محاكاة حيّة: تتبع Call Stack لدالة المضروب — fact(3)',
      steps: [
        {
          label: 'استدعاء fact(3)',
          code: [
            'int fact(int num) {',
            '    if (num == 0)',
            '        return 1;',
            '    else',
            { t: '        return num * fact(num - 1);', hl: true },
            '}'
          ],
          stage: () => renderCallStack([
            { call: 'fact(3)', state: 'waiting 3 * fact(2)', isActive: true }
          ], 'Phase 1: Winding (pushing frames onto Call Stack)'),
          what: 'دخلنا `fact(3)`. الشرط `3 == 0` غلط، فالدالة بتوقف مستنية ناتج `fact(2)` عشان تضربه في `3`.',
          why: 'كل استدعاء عودي بيتحجز له **Stack Frame** جديد فوق الـ Call Stack ويحتفظ بقيمة `num` الخاصة بيه.',
          result: 'الـ Call Stack فيه: `fact(3)`'
        },
        {
          label: 'تكديس fact(2) و fact(1)',
          code: [
            'int fact(int num) {',
            '    if (num == 0)',
            '        return 1;',
            '    else',
            { t: '        return num * fact(num - 1);', hl: true },
            '}'
          ],
          stage: () => renderCallStack([
            { call: 'fact(3)', state: 'waiting 3 * fact(2)' },
            { call: 'fact(2)', state: 'waiting 2 * fact(1)' },
            { call: 'fact(1)', state: 'waiting 1 * fact(0)', isActive: true }
          ], '3 frames stacked waiting for base case'),
          what: 'بنفس الطريقة `fact(2)` نادت `fact(1)`، و`fact(1)` نادت `fact(0)`.',
          why: 'لسه مفيش أي عملية ضرب اتنفذت — كله مستني نوصل للـ Base Case.',
          result: 'عمق الـ Stack وصل `3` إطارات'
        },
        {
          label: 'Base Case: fact(0)',
          code: [
            'int fact(int num) {',
            { t: '    if (num == 0)', hl: true },
            { t: '        return 1;', hl: true },
            '    else',
            '        return num * fact(num - 1);',
            '}'
          ],
          stage: () => renderCallStack([
            { call: 'fact(3)', state: 'waiting 3 * fact(2)' },
            { call: 'fact(2)', state: 'waiting 2 * fact(1)' },
            { call: 'fact(1)', state: 'waiting 1 * fact(0)' },
            { call: 'fact(0)', state: 'returns 1 (Base Case!)', isBase: true }
          ], 'Base Case hit! Stopping recursion and unwinding'),
          what: 'وصلنا لـ `num == 0`، فالشرط بقى صح ورجّعنا `1` من غير أي استدعاء جديد.',
          why: 'من غير الـ Base Case دي، الدالة هتفضل تنادي نفسها لحد ما يحصل `Stack Overflow`.',
          result: '`fact(0)` بترجع `1`'
        },
        {
          label: 'الرجوع والناتج 6',
          code: [
            'int fact(int num) {',
            '    if (num == 0)',
            '        return 1;',
            '    else',
            { t: '        return num * fact(num - 1);', hl: true },
            '}'
          ],
          stage: () => renderCallStack([
            { call: 'fact(3)', state: '3 * 2 = 6 (final!)', isRet: true }
          ], 'Unwinding: fact(1)=1 → fact(2)=2 → fact(3)=6'),
          what: 'الـ Frames بتتفك بالعكس (LIFO): `fact(1)` رجعت `1×1=1`، `fact(2)` رجعت `2×1=2`، و`fact(3)` رجعت `3×2=6`.',
          why: 'عملية الضرب الفعلية بتحصل في مرحلة الرجوع (**Unwinding Phase**) مش في النزول.',
          result: 'الناتج النهائي: `fact(3) = 6`'
        }
      ]
    },

    '3:16': {
      title: 'محاكاة حيّة: فيبوناتشي العودي — rFibNum(a, b, 4)',
      steps: [
        {
          label: 'نداء rFibNum(a,b,4)',
          code: [
            'int rFibNum(int a, int b, int n) {',
            '    if (n == 1) return a;',
            '    else if (n == 2) return b;',
            '    else',
            { t: '        return rFibNum(a, b, n - 1) + rFibNum(a, b, n - 2);', hl: true },
            '}'
          ],
          stage: () => renderCallStack([
            { call: 'rFibNum(2, 3, 4)', state: 'needs rFib(3) + rFib(2)', isActive: true }
          ], 'Example: a = 2, b = 3, n = 4'),
          what: 'الدالة بتفك `n = 4` لمسألتين أصغر: `rFibNum(2, 3, 3)` + `rFibNum(2, 3, 2)`.',
          why: 'لإن فيها **استدعاءين عوديين** في نفس السطر، عدد النداءات بيتضاعف أسيًا (`O(2^n)`).',
          result: 'ينتظر الفرع الأول `rFibNum(2, 3, 3)`'
        },
        {
          label: 'فك الفرع rFib(3)',
          code: [
            'int rFibNum(int a, int b, int n) {',
            { t: '    if (n == 1) return a;', hl: true },
            { t: '    else if (n == 2) return b;', hl: true },
            '    else',
            '        return rFibNum(a, b, n - 1) + rFibNum(a, b, n - 2);',
            '}'
          ],
          stage: () => renderCallStack([
            { call: 'rFibNum(2, 3, 4)', state: 'needs rFib(3) + rFib(2)' },
            { call: 'rFibNum(2, 3, 3)', state: 'rFib(2)+rFib(1) = 3+2 = 5', isBase: true }
          ], 'Base cases: n=2 returns b (3), n=1 returns a (2)'),
          what: 'الفرع `n = 3` اتفك لـ `n = 2` (رجعت `b = 3`) و `n = 1` (رجعت `a = 2`) فمجموعه `5`.',
          why: 'مهم نعرف إن `rFibNum` عندها حالتين إيقاف (**Base Cases**): `n == 1` و `n == 2`.',
          result: '`rFibNum(2, 3, 3) = 5`'
        },
        {
          label: 'جمع الفرعين = 8',
          code: [
            'int rFibNum(int a, int b, int n) {',
            '    if (n == 1) return a;',
            '    else if (n == 2) return b;',
            '    else',
            { t: '        return rFibNum(a, b, n - 1) + rFibNum(a, b, n - 2);', hl: true },
            '}'
          ],
          stage: () => renderCallStack([
            { call: 'rFibNum(2, 3, 4)', state: '5 + 3 = 8 (final!)', isRet: true }
          ], 'rFibNum(2, 3, 2) returned b = 3 → total = 8'),
          what: 'بعد ما رجع الفرع التاني `rFibNum(2, 3, 2) = 3`، جمعنا `5 + 3`.',
          why: 'لاحظ إن `rFibNum(2, 3, 2)` اتحسبت مرتين! ده سبب بطء فيبوناتشي العودي عند قيم `n` الكبيرة.',
          result: 'الناتج النهائي: `8`'
        }
      ]
    },

    '3:22': {
      title: 'محاكاة حيّة: أكبر عنصر في المصفوفة — largest(list, 0, 3)',
      steps: [
        {
          label: 'بدء التفكيك',
          code: [
            'int largest(const int list[], int lowerIndex, int upperIndex) {',
            '    int max;',
            '    if (lowerIndex == upperIndex) return list[lowerIndex];',
            '    else {',
            { t: '        max = largest(list, lowerIndex + 1, upperIndex);', hl: true },
            '        if (list[lowerIndex] >= max) return list[lowerIndex];',
            '        else return max;',
            '    }',
            '}'
          ],
          stage: () => renderArray1D([5, 10, 12, 8], 0, [], 'largest(list, 0, 3) → waits largest(list, 1, 3)'),
          what: 'الشرط `0 == 3` غلط، فالدالة بتقصر المصفوفة من الشمال وتنادي `largest(list, 1, 3)`.',
          why: 'الفكرة: أكبر عنصر في `[0..3]` هو الأكبر بين `list[0]` وأكبر عنصر في الباقي `[1..3]`.',
          result: 'المقارنة مؤجلة لحد ما نوصل لآخر عنصر'
        },
        {
          label: 'Base Case: [3..3]',
          code: [
            'int largest(const int list[], int lowerIndex, int upperIndex) {',
            '    int max;',
            { t: '    if (lowerIndex == upperIndex) return list[lowerIndex];', hl: true },
            '    else {',
            '        max = largest(list, lowerIndex + 1, upperIndex);',
            '        if (list[lowerIndex] >= max) return list[lowerIndex];',
            '        else return max;',
            '    }',
            '}'
          ],
          stage: () => renderArray1D([5, 10, 12, 8], 3, [3], 'lower == upper == 3 → returns 8'),
          what: 'لما وصلنا `lowerIndex == upperIndex == 3` بقى عندنا عنصر واحد بس (`8`) فبنرجّعه فورًا.',
          why: 'أكبر عنصر في مصفوفة من عنصر واحد هو العنصر نفسه!',
          result: '`max = 8`'
        },
        {
          label: 'المقارنة بالعكس',
          code: [
            'int largest(const int list[], int lowerIndex, int upperIndex) {',
            '    int max;',
            '    if (lowerIndex == upperIndex) return list[lowerIndex];',
            '    else {',
            '        max = largest(list, lowerIndex + 1, upperIndex);',
            { t: '        if (list[lowerIndex] >= max) return list[lowerIndex];', hl: true },
            { t: '        else return max;', hl: true },
            '    }',
            '}'
          ],
          stage: () => renderArray1D([5, 10, 12, 8], 2, [0, 1, 2, 3], '12>=8→12 | 10>=12?→12 | 5>=12?→12'),
          what: 'وانت راجع: `12 >= 8` صح ← يرجع `12`، بعدين `10 >= 12` غلط ← يرجع `12`، بعدين `5 >= 12` غلط ← يرجع `12`.',
          why: 'كل إطار بيقارن عنصره بس بالقيمة اللي رجعت من اليمين.',
          result: 'الناتج النهائي: `12`'
        }
      ]
    },

    '3:28': {
      title: 'محاكاة حيّة: طباعة القائمة بالعكس — reversePrint(current)',
      steps: [
        {
          label: 'الوصول للذيل أولاً',
          code: [
            'if (current != NULL) {',
            { t: '    reversePrint(current->link); // print the tail', hl: true },
            '    cout << current->info << " "; // print the node',
            '}'
          ],
          stage: () => renderCallStack([
            { call: 'reversePrint(5)', state: 'paused before cout << 5' },
            { call: 'reversePrint(10)', state: 'paused before cout << 10' },
            { call: 'reversePrint(15)', state: 'paused before cout << 15', isActive: true }
          ], 'List: 5 → 10 → 15 → NULL (nothing printed yet!)'),
          what: 'لأننا نادينا `reversePrint(current->link)` **قبل** `cout`، الدالة بتنزل لآخر عقدة من غير ما تطبع أي حاجة لسه.',
          why: 'ترتيب السطرين ده هو السر كله! كل قيمة بتتخزّن مستنية في الـ Call Stack.',
          result: 'المطبوع الآن: فارغ'
        },
        {
          label: 'الطباعة عند الرجوع',
          code: [
            'if (current != NULL) {',
            '    reversePrint(current->link); // print the tail',
            { t: '    cout << current->info << " "; // print the node', hl: true },
            '}'
          ],
          stage: () => renderCallStack([
            { call: 'reversePrint(5)', state: 'prints 5 last', isRet: true },
            { call: 'reversePrint(10)', state: 'prints 10 second', isRet: true },
            { call: 'reversePrint(15)', state: 'prints 15 first!', isBase: true }
          ], 'Output: 15 10 5'),
          what: 'أول ما `current == NULL` بترجع الدالة وتبدأ تنفذ `cout` بالعكس: `15` ثم `10` ثم `5`.',
          why: 'من غير ما نعدّل أي مؤشر `link` في القائمة الأصلية.',
          result: 'المطبوع النهائي: `15 10 5`'
        }
      ]
    },

    '4:16': {
      title: 'محاكاة حيّة: إضافة عنصر في Array Stack — push(30)',
      steps: [
        {
          label: 'فحص isFull()',
          code: [
            'void push(int value) {',
            { t: '    if (isFull()) {', hl: true },
            '        cout << "Stack Overflow! Cannot push " << value << endl;',
            '    } else {',
            '        arr[++top] = value;',
            '        cout << value << " pushed into stack." << endl;',
            '    }',
            '}'
          ],
          stage: () => renderArrayStack([10, 20], 1, 4, 'top = 1 < SIZE - 1 (3) → isFull() is false'),
          what: 'أول خطوة بتتأكد إن الـ Stack مش مليان (`top == SIZE - 1`؟ لأ، لأن `top = 1` والحد الأقصى `3`).',
          why: 'لو الـ Stack مليان وحاولنا نضيف هيحصل `Stack Overflow` وتضرب المصفوفة.',
          result: 'مساحة متاحة — ندخل في فرع `else`'
        },
        {
          label: 'arr[++top] = 30',
          code: [
            'void push(int value) {',
            '    if (isFull()) {',
            '        cout << "Stack Overflow! Cannot push " << value << endl;',
            '    } else {',
            { t: '        arr[++top] = value;', hl: true },
            { t: '        cout << value << " pushed into stack." << endl;', hl: true },
            '    }',
            '}'
          ],
          stage: () => renderArrayStack([10, 20, 30], 2, 4, 'Output: 30 pushed into stack.'),
          what: 'علامة `++top` (**Prefix**) بتزوّد `top` الأول من `1` إلى `2`، وبعدين تخزّن `30` جوه `arr[2]`.',
          why: 'لو كتبناها `top++` بالغلط، كانت هتكتب فوق العنصر القديم `20` وتمسحه!',
          result: '`top = 2` والقمة دلوقتي `30` (الزمن `O(1)`)'
        }
      ]
    },

    '4:19': {
      title: 'محاكاة حيّة: حذف القمة من Array Stack — pop()',
      steps: [
        {
          label: 'فحص isEmpty()',
          code: [
            'void pop() {',
            { t: '    if (isEmpty()) {', hl: true },
            '        cout << "Stack Underflow! Cannot pop." << endl;',
            '    } else {',
            '        cout << arr[top--] << " popped from stack." << endl;',
            '    }',
            '}'
          ],
          stage: () => renderArrayStack([10, 20, 30], 2, 4, 'top = 2 != -1 → isEmpty() is false'),
          what: 'بنفحص الأول هل الـ Stack فاضي (`top == -1`)؟ لأ، فيه 3 عناصر.',
          why: 'لو فاضي وحاولنا نعمل `pop()` هيحصل `Stack Underflow`.',
          result: 'آمن للحذف — ندخل في فرع `else`'
        },
        {
          label: 'arr[top--]',
          code: [
            'void pop() {',
            '    if (isEmpty()) {',
            '        cout << "Stack Underflow! Cannot pop." << endl;',
            '    } else {',
            { t: '        cout << arr[top--] << " popped from stack." << endl;', hl: true },
            '    }',
            '}'
          ],
          stage: () => renderArrayStack([10, 20, 30], 1, 4, 'Output: 30 popped from stack.'),
          what: 'علامة `top--` (**Postfix**) بتطبع `arr[2]` (`30`) الأول، وبعدين تنقّص `top` من `2` إلى `1`.',
          why: 'العنصر `30` بيتمسح منطقيًا بمجرد تحريك `top`، وأي `push` جاي هيكتب فوقه تلقائيًا.',
          result: '`top = 1` والقمة الجديدة `20` (الزمن `O(1)`)'
        }
      ]
    },

    '4:21': {
      title: 'محاكاة حيّة: معاينة القمة فقط — peek()',
      steps: [
        {
          label: 'فحص وقراءة arr[top]',
          code: [
            'void peek() {',
            '    if (isEmpty()) {',
            '        cout << "Stack is empty." << endl;',
            '    } else {',
            { t: '        cout << "Top element is: " << arr[top] << endl;', hl: true },
            '    }',
            '}'
          ],
          stage: () => renderArrayStack([10, 20], 1, 4, 'Output: Top element is: 20 (top stays 1!)'),
          what: 'بنقرأ `arr[top]` (`20`) ونطبعه **من غير ما نغيّر قيمة `top`**. ',
          why: 'ده الفرق الجوهري بين `peek()` (قراءة فقط) و `pop()` (قراءة وحذف).',
          result: 'المطبوع: `Top element is: 20` و `top` لسه `1`'
        }
      ]
    },

    '4:29': {
      title: 'محاكاة حيّة: إضافة عنصر في Linked List Stack — push(30)',
      steps: [
        {
          label: 'حجز newNode وربطها',
          code: [
            'void push(T value) {',
            { t: '    Node<T>* newNode = new Node<T>(value);', hl: true },
            { t: '    newNode->next = top;', hl: true },
            '    top = newNode;',
            '    cout << value << " pushed into stack." << endl;',
            '}'
          ],
          stage: () => renderLinkedStack([20, 10], false, 'Preparing newNode(30) → next points to top (20)'),
          what: 'حجزنا عقدة جديدة `30` وربطنا `newNode->next` ليشاور على `top` الحالي (`20`).',
          why: 'الـ `push` في الـ Linked Stack هو بالظبط `insertAtBeginning` عشان يبقى الزمن `O(1)` من غير أي حد أقصى!',
          result: '`newNode(30) -> 20 -> 10 -> NULL`'
        },
        {
          label: 'تحديث top',
          code: [
            'void push(T value) {',
            '    Node<T>* newNode = new Node<T>(value);',
            '    newNode->next = top;',
            { t: '    top = newNode;', hl: true },
            { t: '    cout << value << " pushed into stack." << endl;', hl: true },
            '}'
          ],
          stage: () => renderLinkedStack([30, 20, 10], true, 'Output: 30 pushed into stack.'),
          what: 'حرّكنا مؤشر `top` يشاور على العقدة الجديدة `30`.',
          why: 'مفيش `isFull()` هنا لأن القائمة بتكبر ديناميكيًا حسب ذاكرة الـ Heap.',
          result: '`top -> 30 -> 20 -> 10 -> NULL`'
        }
      ]
    },

    '4:30': {
      title: 'محاكاة حيّة: حذف القمة في Linked List Stack — pop()',
      steps: [
        {
          label: 'حفظ القمة في temp',
          code: [
            'void pop() {',
            '    if (isEmpty()) cout << "Stack Underflow! Cannot pop." << endl;',
            '    else {',
            { t: '        cout << top->data << " popped from stack." << endl;', hl: true },
            { t: '        Node<T>* temp = top;', hl: true },
            '        top = top->next;',
            '        delete temp;',
            '    }',
            '}'
          ],
          stage: () => renderLinkedStack([30, 20, 10], false, 'Output: 30 popped | temp holds 30'),
          what: 'طبعنا `30` وحفظنا عنوان أول عقدة في مؤشر مؤقت `temp`.',
          why: 'عشان نقدر نحرر ذاكرة `30` بعد ما نحرّك `top` للعقدة `20`.',
          result: '`temp` ماسك `30`'
        },
        {
          label: 'تحريك top وحذف temp',
          code: [
            'void pop() {',
            '    if (isEmpty()) cout << "Stack Underflow! Cannot pop." << endl;',
            '    else {',
            '        cout << top->data << " popped from stack." << endl;',
            '        Node<T>* temp = top;',
            { t: '        top = top->next;', hl: true },
            { t: '        delete temp;', hl: true },
            '    }',
            '}'
          ],
          stage: () => renderLinkedStack([20, 10], false, 'Memory of node 30 freed (no leak!)'),
          what: 'نقلنا `top` لـ `top->next` (`20`) ونفّذنا `delete temp;` لتحرير `30` من الـ Heap.',
          why: 'منعنا حدوث `Memory Leak` وخلصنا الحذف في `O(1)`.',
          result: '`top -> 20 -> 10 -> NULL`'
        }
      ]
    },

    '4:32': {
      title: 'محاكاة حيّة: معاينة القمة في Linked List Stack — peek()',
      steps: [
        {
          label: 'قراءة top->data',
          code: [
            'void peek() {',
            '    if (isEmpty()) {',
            '        cout << "Stack is empty." << endl;',
            '    } else {',
            { t: '        cout << "Top element is: " << top->data << endl;', hl: true },
            '    }',
            '}'
          ],
          stage: () => renderLinkedStack([20, 10], false, 'Output: Top element is: 20 (unchanged!)'),
          what: 'تأكدنا إن `top != NULL` وطبعنا `top->data` (`20`) من غير تعديل أو حذف.',
          why: 'عملية قراءة فقط في زمن `O(1)`.',
          result: 'المطبوع: `Top element is: 20`'
        }
      ]
    },

    /* ---------------- LECTURE 5: QUEUES & PRIORITY QUEUE ---------------- */
    '5:17': {
      title: 'محاكاة حيّة: طابور Array بسيط — enqueue() و dequeue()',
      steps: [
        {
          label: 'Enqueue 10',
          code: [
            'void enqueue(int val) {',
            '    if (rear == capacity - 1) return;',
            { t: '    if (front == -1) front = 0;', hl: true },
            { t: '    arr[++rear] = val;', hl: true },
            '}'
          ],
          stage: () => renderArray1D([10, '—', '—', '—'], 0, [0], 'front = 0, rear = 0 (FIFO Queue, cap = 4)'),
          what: 'أول عنصر يدخل الطابور، فظبطنا `front = 0` وزوّدنا `rear` من `-1` إلى `0` وحطينا `10`.',
          why: 'الشرط `front == -1` بيتنفّذ مرة واحدة بس لما الطابور يكون فاضي.',
          result: '`front = 0`, `rear = 0`, Queue: `[10]`'
        },
        {
          label: 'Enqueue 20, 30',
          code: [
            'void enqueue(int val) {',
            '    if (rear == capacity - 1) return;',
            '    if (front == -1) front = 0;',
            { t: '    arr[++rear] = val;', hl: true },
            '}'
          ],
          stage: () => renderArray1D([10, 20, 30, '—'], 2, [0, 1, 2], 'front = 0, rear = 2'),
          what: 'الإضافة دايماً من الطرف الخلفي `rear`: `arr[1] = 20` ثم `arr[2] = 30`.',
          why: '`front` لسه ثابت عند `0` لأننا مضفناش أو حذفنا من الأمام.',
          result: '`front = 0`, `rear = 2`, Queue: `[10, 20, 30]`'
        },
        {
          label: 'Dequeue (10)',
          code: [
            'int dequeue() {',
            '    if (front == -1 || front > rear) return -1;',
            { t: '    return arr[front++];', hl: true },
            '}'
          ],
          stage: () => renderArray1D(['(10)', 20, 30, '—'], 1, [1, 2], 'front = 1, rear = 2 — popped 10 (slot 0 wasted!)'),
          what: 'سحبنا `10` (أول عنصر دخل — **FIFO**) وزوّدنا `front` إلى `1`.',
          why: 'لاحظ إن الخانة `0` بقت فاضية ومش هينفع نستخدمها تاني في الطابور البسيط! ده سبب اختراع **Circular Queue**.',
          result: 'المسحوب: `10` | Queue: `[20, 30]`'
        }
      ]
    },

    '5:41': {
      title: 'محاكاة حيّة: الزيادة الدائرية — rear = (rear + 1) % capacity',
      steps: [
        {
          label: 'قبل الالتفاف',
          code: [
            'rear = (rear + 1) % capacity;',
            { t: 'arr[rear] = val;', hl: true }
          ],
          stage: () => renderArray1D(['(10)', 20, 30, 40], 3, [1, 2, 3], 'capacity = 4 | front = 1, rear = 3 (slot 0 is FREE!)'),
          what: 'الطابور فيه `20, 30, 40` و`rear` وصل لآخر خانة (`3`)، لكن الخانة `0` فاضية بعد `dequeue()`.',
          why: 'في الطابور البسيط كنا هنقول Overflow ظلم، لكن في الدائري لسه في مكان.',
          result: '`front = 1`, `rear = 3`'
        },
        {
          label: 'Enqueue 50 (Wrap!)',
          code: [
            { t: 'rear = (rear + 1) % capacity; // (3 + 1) % 4 = 0', hl: true },
            { t: 'arr[rear] = 50;', hl: true }
          ],
          stage: () => renderArray1D([50, 20, 30, 40], 0, [0, 1, 2, 3], 'front = 1, rear = 0 → FULL! ((0+1)%4 == 1)'),
          what: 'حسبنا `(3 + 1) % 4 = 0` فالمؤشر `rear` لف ورجع للخانة `0` وحطينا فيها `50`!',
          why: 'لاحظ إن **`rear < front`** ومع ذلك الطابور **مليان بالكامل** — عشان كده `front > rear` غلط في الدائري!',
          result: 'Queue المنطقي: `[20, 30, 40, 50]`'
        }
      ]
    },

    '5:85': {
      title: 'محاكاة حيّة: STL priority_queue (Max-Heap افتراضي)',
      steps: [
        {
          label: 'إدخال {1,4,2,8,5,7}',
          code: [
            'priority_queue<int> pq;',
            'int ary[6] = {1, 4, 2, 8, 5, 7};',
            { t: 'for (int i = 0; i < 6; pq.push(ary[i++]));', hl: true }
          ],
          stage: () => renderArray1D([8, 7, 5, 4, 2, 1], 0, [0, 1, 2, 3, 4, 5], 'Max-Heap order: largest always on top()'),
          what: 'دخلنا الـ 6 أرقام بترتيبها العشوائي، لكن `priority_queue` رتّبتهم داخلياً بحيث الأكبر (`8`) يكون في القمة.',
          why: 'بشكل افتراضي في C++، `std::priority_queue` هي **Max-Heap**.',
          result: '`pq.top() = 8`'
        },
        {
          label: 'السحب والطباعة',
          code: [
            'while (!pq.empty()) {',
            { t: '    cout << pq.top() << " ";', hl: true },
            { t: '    pq.pop();', hl: true },
            '}'
          ],
          stage: () => renderCallStack([
            { call: 'pop #6 → 1', state: 'lowest' },
            { call: 'pop #5 → 2', state: '' },
            { call: 'pop #4 → 4', state: '' },
            { call: 'pop #3 → 5', state: '' },
            { call: 'pop #2 → 7', state: '' },
            { call: 'pop #1 → 8', state: 'highest first!', isRet: true }
          ], 'Output: 8 7 5 4 2 1'),
          what: 'في كل لفة بنطبع أكبر عنصر حالي (`pq.top()`) ونحذفه (`pq.pop()`).',
          why: 'الناتج دايماً تنازلي إلا لو مررت `greater<int>` لتحويله لـ Min-Heap.',
          result: 'المخرجات: `8 7 5 4 2 1`'
        }
      ]
    },

    /* ---------------- LECTURE 6: TREES & BST ---------------- */
    '6:38': {
      title: 'محاكاة حيّة: التجول المسبق Pre-order (Root → Left → Right)',
      steps: [
        {
          label: '1. Root (A)',
          code: [
            'void print_preorder(node *root) {',
            '    if (root) {',
            { t: '        printf("%d ", root->data);', hl: true },
            '        print_preorder(root->left);',
            '        print_preorder(root->right);',
            '    }',
            '}'
          ],
          stage: () => renderArray1D(['A', '?', '?', '?', '?', '?', '?'], 0, [0], 'Visit Root A first → then Left subtree (B, D, E)'),
          what: 'أول خطوة في Pre-order: اطبع الجذر `A` قبل ما تدخل أي فرع.',
          why: 'كلمة **Pre** معناها الجذر قبل اليسار واليمين.',
          result: 'المطبوع: `A`'
        },
        {
          label: '2. Left Subtree',
          code: [
            'void print_preorder(node *root) {',
            '    if (root) {',
            '        printf("%d ", root->data);',
            { t: '        print_preorder(root->left);', hl: true },
            '        print_preorder(root->right);',
            '    }',
            '}'
          ],
          stage: () => renderArray1D(['A', 'B', 'D', 'E', '?', '?', '?'], 3, [0, 1, 2, 3], 'Left subtree visited: B → D → E'),
          what: 'دخلنا الفرع الأيسر: طبعنا `B`، بعدين ابنها الأيسر `D`، بعدين الأيمن `E`.',
          why: 'بنطبق نفس القاعدة (`Root → L → R`) عودياً عند كل عقدة.',
          result: 'المطبوع: `A, B, D, E`'
        },
        {
          label: '3. Right Subtree',
          code: [
            'void print_preorder(node *root) {',
            '    if (root) {',
            '        printf("%d ", root->data);',
            '        print_preorder(root->left);',
            { t: '        print_preorder(root->right);', hl: true },
            '    }',
            '}'
          ],
          stage: () => renderArray1D(['A', 'B', 'D', 'E', 'C', 'G', 'F'], 6, [0, 1, 2, 3, 4, 5, 6], 'Done! Output: A, B, D, E, C, G, F'),
          what: 'دخلنا الفرع الأيمن لـ `A`: طبعنا `C` ثم `G` ثم `F`.',
          why: 'الزمن الكلي `O(n)` لأننا زرنا كل عقدة مرة واحدة فقط.',
          result: 'الناتج النهائي: `A, B, D, E, C, G, F`'
        }
      ]
    },

    '6:41': {
      title: 'محاكاة حيّة: التجول الوسطي In-order (Left → Root → Right)',
      steps: [
        {
          label: '1. Left Subtree',
          code: [
            'void print_inorder(node *root) {',
            '    if (root) {',
            { t: '        print_inorder(root->left);', hl: true },
            '        printf("%d ", root->data);',
            '        print_inorder(root->right);',
            '    }',
            '}'
          ],
          stage: () => renderArray1D(['D', 'B', 'E', '?', '?', '?', '?'], 2, [0, 1, 2], 'Finish entire Left subtree first: D → B → E'),
          what: 'بننزل لأقصى اليسار الأول (`D`)، نرجع للأب (`B`)، بعدين يمينها (`E`).',
          why: 'في الـ BST، الترتيب ده بيضمن طباعة كل القيم **مرتبة تصاعدياً**!',
          result: 'المطبوع: `D, B, E`'
        },
        {
          label: '2. Root (A)',
          code: [
            'void print_inorder(node *root) {',
            '    if (root) {',
            '        print_inorder(root->left);',
            { t: '        printf("%d ", root->data);', hl: true },
            '        print_inorder(root->right);',
            '    }',
            '}'
          ],
          stage: () => renderArray1D(['D', 'B', 'E', 'A', '?', '?', '?'], 3, [0, 1, 2, 3], 'Now visit Root A in the middle'),
          what: 'بعد ما خلّصنا كل يسار `A`، بنطبع الجذر `A` في المنتصف.',
          why: 'كلمة **In** معناها الجذر في النص بين اليسار واليمين.',
          result: 'المطبوع: `D, B, E, A`'
        },
        {
          label: '3. Right Subtree',
          code: [
            'void print_inorder(node *root) {',
            '    if (root) {',
            '        print_inorder(root->left);',
            '        printf("%d ", root->data);',
            { t: '        print_inorder(root->right);', hl: true },
            '    }',
            '}'
          ],
          stage: () => renderArray1D(['D', 'B', 'E', 'A', 'G', 'C', 'F'], 6, [0, 1, 2, 3, 4, 5, 6], 'Done! Output: D, B, E, A, G, C, F'),
          what: 'دخلنا الفرع الأيمن لـ `A`: يسار `G` ← الجذر `C` ← يمين `F`.',
          why: 'نفس الزمن `O(n)` والمساحة `O(h)`.',
          result: 'الناتج النهائي: `D, B, E, A, G, C, F`'
        }
      ]
    },

    '6:44': {
      title: 'محاكاة حيّة: التجول اللاحق Post-order (Left → Right → Root)',
      steps: [
        {
          label: '1. Left (D,E,B)',
          code: [
            'void print_postorder(node *root) {',
            '    if (root) {',
            { t: '        print_postorder(root->left);', hl: true },
            '        print_postorder(root->right);',
            '        printf("%d ", root->data);',
            '    }',
            '}'
          ],
          stage: () => renderArray1D(['D', 'E', 'B', '?', '?', '?', '?'], 2, [0, 1, 2], 'Children before parent: D → E → B'),
          what: 'طبعنا أبناء `B` الأول (`D` ثم `E`) وبعدين الأب `B` نفسه.',
          why: 'ممتاز لحذف الشجرة من الذاكرة (`delete`) عشان متمسحش الأب قبل أبنائه!',
          result: 'المطبوع: `D, E, B`'
        },
        {
          label: '2. Right (G,F,C)',
          code: [
            'void print_postorder(node *root) {',
            '    if (root) {',
            '        print_postorder(root->left);',
            { t: '        print_postorder(root->right);', hl: true },
            '        printf("%d ", root->data);',
            '    }',
            '}'
          ],
          stage: () => renderArray1D(['D', 'E', 'B', 'G', 'F', 'C', '?'], 5, [0, 1, 2, 3, 4, 5], 'Right subtree done: G → F → C'),
          what: 'نفس الفكرة في الفرع الأيمن: `G` ثم `F` ثم `C`.',
          why: 'الجذر الرئيسي `A` لسه مستني في الـ Call Stack.',
          result: 'المطبوع: `D, E, B, G, F, C`'
        },
        {
          label: '3. Root (A) أخيراً',
          code: [
            'void print_postorder(node *root) {',
            '    if (root) {',
            '        print_postorder(root->left);',
            '        print_postorder(root->right);',
            { t: '        printf("%d ", root->data);', hl: true },
            '    }',
            '}'
          ],
          stage: () => renderArray1D(['D', 'E', 'B', 'G', 'F', 'C', 'A'], 6, [0, 1, 2, 3, 4, 5, 6], 'Root A printed LAST! Time O(n), Space O(h)'),
          what: 'وأخيراً بعد انتهاء الفرعين، طبعنا الجذر `A` في الآخر خالص.',
          why: 'الزمن `O(n)` والمساحة `O(h)` (وفي أسوأ حالة مائلة `O(n)`).',
          result: 'الناتج النهائي: `D, E, B, G, F, C, A`'
        }
      ]
    },

    '6:50': {
      title: 'محاكاة حيّة: بناء BST للمثال (43, 10, 79, 90, 12, 54, 11, 9, 50)',
      steps: [
        {
          label: 'إدراج الجذر 43',
          code: [
            { t: 'root = insert(root, 43); // tree was empty', hl: true }
          ],
          stage: () => renderCallStack([
            { call: 'root = 43', state: 'first value becomes root', isBase: true }
          ], 'Inserted: [43]'),
          what: 'لأن الشجرة فاضية، أول رقم (`43`) بقى هو الجذر (`root`).',
          why: 'كل رقم جاي بعد كده هيتقارن بـ `43`: أصغر يمين? لا! أصغر **يسار** وأكبر **يمين**.',
          result: 'Root = `43`'
        },
        {
          label: 'إدراج 10 و 79',
          code: [
            { t: 'if (val < node->data) insert(node->left, val);', hl: true },
            { t: 'else insert(node->right, val);', hl: true }
          ],
          stage: () => renderCallStack([
            { call: '43 -> right: 79', state: '79 > 43 (go right)', isActive: true },
            { call: '43 -> left: 10', state: '10 < 43 (go left)', isActive: true },
            { call: 'root = 43', state: 'parent' }
          ], 'Inserted: [43, 10, 79]'),
          what: '`10 < 43` ← دخل يسار `43`. و`79 > 43` ← دخل يمين `43`.',
          why: 'كل عقدة جديدة دايماً بتتحط كورقة (**leaf node**).',
          result: 'Left(43)=`10`, Right(43)=`79`'
        },
        {
          label: 'باقي القيم والترتيب',
          code: [
            '// Insert: 90, 12, 54, 11, 9, 50',
            { t: 'print_inorder(root); // sorted check!', hl: true }
          ],
          stage: () => renderArray1D([9, 10, 11, 12, 43, 50, 54, 79, 90], 4, [0, 1, 2, 3, 4, 5, 6, 7, 8], 'In-order traversal proves BST validity!'),
          what: 'بعد إدراج `90(>79)`, `12(>10)`, `54(<79)`, `11(<12)`, `9(<10)`, `50(<54)` — شغّلنا `In-order` للتأكد.',
          why: 'أي شجرة BST صحيحة لازم الـ **In-order** بتاعها يطلع مترتب تصاعدياً تماماً!',
          result: '`9, 10, 11, 12, 43, 50, 54, 79, 90`'
        }
      ]
    },

    /* ---------------- LECTURE 7: GRAPHS ---------------- */
    '7:32': {
      title: 'محاكاة حيّة: إضافة حافة في Adjacency List — addEdge(adj, u, v)',
      steps: [
        {
          label: 'حجز العقدة الجديدة',
          code: [
            'void addEdge(Node* adj[], int u, int v) {',
            { t: '    Node* node = new Node{v, adj[u]};', hl: true },
            '    adj[u] = node;',
            '}'
          ],
          stage: () => renderCallStack([
            { call: 'adj[0] -> 1 -> NULL', state: 'existing neighbor of 0' },
            { call: 'new Node(2)', state: 'node->next = adj[0] (1)', isActive: true }
          ], 'Calling addEdge(adj, 0, 2)'),
          what: 'أنشأنا عقدة جديدة للجار `2` وخلّينا مؤشرها `next` يشاور على أول جار قديم (`1`).',
          why: 'الإضافة من مقدمة القائمة بتحصل في زمن ثابت **`O(1)`** من غير ما نمشي لآخرها!',
          result: '`node(2) -> 1 -> NULL`'
        },
        {
          label: 'تحديث رأس القائمة',
          code: [
            'void addEdge(Node* adj[], int u, int v) {',
            '    Node* node = new Node{v, adj[u]};',
            { t: '    adj[u] = node;', hl: true },
            '}'
          ],
          stage: () => renderCallStack([
            { call: 'adj[0] -> 2 -> 1 -> NULL', state: 'edge 0->2 added!', isRet: true }
          ], 'Output of printGraph for vertex 0: 0: 2 1'),
          what: 'حدّثنا `adj[0]` عشان يشاور على العقدة الجديدة `2`.',
          why: 'كده في الرسم الموجه مجموع أطوال كل القوائم = **`|E|`**، وفي غير الموجه **`2|E|`**.',
          result: 'قائمة العقدة 0: `2 -> 1 -> NULL`'
        }
      ]
    },

    /* ---------------- LECTURE 8: SEARCHING ---------------- */
    '8:11': {
      title: 'محاكاة حيّة: البحث الثنائي Binary Search (target = 23)',
      steps: [
        {
          label: 'الخطوة 1: mid = 2',
          code: [
            'while (left <= right) {',
            { t: '    mid = (left + right) / 2;', hl: true },
            { t: '    if (item > list[mid]) left = mid + 1;', hl: true },
            '    else if (item < list[mid]) right = mid - 1;',
            '    else { index = mid; return true; }',
            '}'
          ],
          stage: () => renderArray1D([5, 11, 16, 23, 38], 2, [], 'left = 0, right = 4 → mid = 2 (list[2] = 16 < 23)'),
          what: 'فحصنا الوسط `list[2] = 16`. بما إن `23 > 16` استبعدنا النصف الأيسر كله وحدّثنا `left = 3`.',
          why: 'مقارنة واحدة بس طيّرت 3 عناصر فوراً!',
          result: 'النطاق الجديد: `[3..4]`'
        },
        {
          label: 'الخطوة 2: mid = 3 (Match!)',
          code: [
            'while (left <= right) {',
            { t: '    mid = (left + right) / 2;', hl: true },
            '    if (item > list[mid]) left = mid + 1;',
            '    else if (item < list[mid]) right = mid - 1;',
            { t: '    else { index = mid; return true; }', hl: true },
            '}'
          ],
          stage: () => renderArray1D([5, 11, 16, 23, 38], 3, [3], 'left = 3, right = 4 → mid = 3 (list[3] = 23 == 23!)'),
          what: 'حسبنا `mid = (3 + 4) / 2 = 3`. لقينا `list[3] == 23` بالظبط فرجّعنا `true` و`index = 3`.',
          why: 'الزمن **`O(log₂ n)`** — أسرع بكتير من البحث التسلسلي.',
          result: 'FOUND at `index = 3`'
        }
      ]
    },

    '8:24': {
      title: 'محاكاة حيّة: Jump Search على {1..9} للبحث عن 8 (B = 3)',
      steps: [
        {
          label: 'قفزة 1: 3 < 8',
          code: [
            { t: 'current = current + B; // index 2 → value 3', hl: true }
          ],
          stage: () => renderArray1D([1, 2, 3, 4, 5, 6, 7, 8, 9], 2, [0, 1, 2], '3 < 8 → Jump ahead!'),
          what: 'فحصنا آخر عنصر في أول كتلة (`3`). لأن `3 < 8` قفزنا للكتلة التالية.',
          why: 'بنعدي الكتل بسرعة `O(√n)` بدل فحص كل عنصر.',
          result: 'نتحرك للكتلة `[3..5]`'
        },
        {
          label: 'قفزة 2: 6 < 8',
          code: [
            { t: 'current = current + B; // index 5 → value 6', hl: true }
          ],
          stage: () => renderArray1D([1, 2, 3, 4, 5, 6, 7, 8, 9], 5, [0, 1, 2, 3, 4, 5], '6 < 8 → Jump ahead!'),
          what: 'فحصنا `6`. لأن `6 < 8` قفزنا للكتلة الثالثة.',
          why: 'لسه الهدف أكبر من نهاية الكتلة التانية.',
          result: 'نتحرك للكتلة `[6..8]`'
        },
        {
          label: 'قفزة 3: 9 > 8 → بحث خطي',
          code: [
            { t: 'if (arr[current] >= target) linearSearch(current - B, current);', hl: true }
          ],
          stage: () => renderArray1D([1, 2, 3, 4, 5, 6, 7, 8, 9], 7, [6, 7, 8], '9 > 8 → Linear scan {7, 8, 9} → Found 8!'),
          what: 'عند `9` لقينا `9 > 8`، فرجعنا عملنا بحث خطي جوه الكتلة `{7, 8, 9}` ولقينا `8` عند `index 7`.',
          why: 'إجمالي الخطوات = قفزات + بحث خطي في كتلة واحدة = **`O(√n)`**.',
          result: 'FOUND `8` at `index = 7`'
        }
      ]
    },

    /* ---------------- LECTURE 9: SORTING ---------------- */
    '9:8': {
      title: 'محاكاة حيّة: Insertion Sort التنازلي (شرط arr[j] < key!)',
      steps: [
        {
          label: 'i = 1, key = 11',
          code: [
            'for (int i = 1; i < n; i++) {',
            { t: '    key = arr[i]; j = i - 1;', hl: true },
            { t: '    while (j >= 0 && arr[j] < key) {', hl: true },
            '        arr[j + 1] = arr[j]; j = j - 1;',
            '    }',
            '    arr[j + 1] = key;',
            '}'
          ],
          stage: () => renderArray1D([12, 11, 13, 5, 6], 1, [0], 'key = 11, arr[0] = 12. Is 12 < 11? NO → stays!'),
          what: 'مسكنا `key = 11` وقارناه بـ `12`. الشرط `12 < 11` غلط فمفيش إزاحة!',
          why: 'لاحظ إن العلامة **`<`** في السلايد بترتب **تنازلياً** (من الكبير للصغير).',
          result: '`[12, 11, 13, 5, 6]`'
        },
        {
          label: 'i = 2, key = 13',
          code: [
            'for (int i = 1; i < n; i++) {',
            '    key = arr[i]; j = i - 1;',
            { t: '    while (j >= 0 && arr[j] < key) {', hl: true },
            { t: '        arr[j + 1] = arr[j]; j = j - 1;', hl: true },
            '    }',
            { t: '    arr[j + 1] = key;', hl: true },
            '}'
          ],
          stage: () => renderArray1D([13, 12, 11, 5, 6], 0, [0, 1, 2], '11 < 13 & 12 < 13 → both shifted right, 13 placed at [0]!'),
          what: 'أزحنا `11` و`12` خطوة لليمين وحطينا `13` في أول المصفوفة (`index 0`).',
          why: 'أكبر رقم (`13`) طلع للأول — ده دليل إن كود السلايد بيرتب تنازلياً.',
          result: '`[13, 12, 11, 5, 6]`'
        },
        {
          label: 'الناتج النهائي',
          code: [
            { t: 'printArray(arr, n); // descending output!', hl: true }
          ],
          stage: () => renderArray1D([13, 12, 11, 6, 5], 4, [0, 1, 2, 3, 4], 'Final Output: 13 12 11 6 5 (Descending!)'),
          what: 'بعد إدراج `5` ثم `6` (أكبر من `5` فبتسبقها)، المصفوفة كلها اترتبت تنازلياً.',
          why: 'في الامتحان: لو عايز ترتيب تصاعدي غيّر `<` إلى `>`.',
          result: 'المخرجات: `13 12 11 6 5`'
        }
      ]
    },

    '9:15': {
      title: 'محاكاة حيّة: Selection Sort (أقل عدد swaps!)',
      steps: [
        {
          label: 'Pass 1: min = 11',
          code: [
            'int min_idx = i;',
            'for (int j = i + 1; j < n; j++)',
            { t: '    if (arr[j] < arr[min_idx]) min_idx = j;', hl: true },
            { t: 'swap(arr[i], arr[min_idx]);', hl: true }
          ],
          stage: () => renderArray1D([11, 25, 12, 22, 64], 0, [0], 'Swapped arr[0](64) with min(11) — only 1 swap!'),
          what: 'دورنا على أصغر عنصر (`11` عند `index 4`) وبدلناه مع `arr[0]` (`64`) بـ `swap` واحدة بس.',
          why: 'إجمالي التبديلات في Selection Sort بحد أقصى **`n - 1` swap**.',
          result: '`[11, 25, 12, 22, 64]`'
        },
        {
          label: 'الناتج النهائي',
          code: [
            { t: '// After n - 1 passes:', hl: true }
          ],
          stage: () => renderArray1D([11, 12, 22, 25, 64], 4, [0, 1, 2, 3, 4], 'Sorted! Time always O(n²), Space O(1)'),
          what: 'كل دورة تثبّت أصغر عنصر متبقٍ في مكانه النهائي على اليسار.',
          why: 'الزمن دائماً `O(n²)` حتى لو المصفوفة مرتبة أصلاً.',
          result: '`[11, 12, 22, 25, 64]`'
        }
      ]
    },

    '9:23': {
      title: 'محاكاة حيّة: Bubble Sort على مثال السلايد [2, 67, 39, 1]',
      steps: [
        {
          label: 'Pass 1',
          code: [
            { t: 'if (arr[j] > arr[j + 1]) { swap(arr[j], arr[j + 1]); swapped = true; }', hl: true }
          ],
          stage: () => renderArray1D([2, 39, 1, 67], 3, [3], 'After Pass 1: 67 bubbled to the end!'),
          what: 'قارنّا `(2,67)` سليم ← بدّلنا `(67,39)` ← بدّلنا `(67,1)`. أكبر رقم `67` وصل الآخر.',
          why: 'بعد كل دورة، آخر عنصر في الجزء النشط بيثبت في مكانه النهائي.',
          result: '`[2, 39, 1, 67]`'
        },
        {
          label: 'Pass 2',
          code: [
            { t: 'swap(arr[1], arr[2]); // 39 and 1', hl: true }
          ],
          stage: () => renderArray1D([2, 1, 39, 67], 2, [2, 3], 'After Pass 2: 39 in place!'),
          what: 'بدّلنا `(39, 1)` فثبت `39` في مكانه قبل `67`.',
          why: 'بنقلل حد الحلقة الداخلية كل دورة بـ `n - i - 1`.',
          result: '`[2, 1, 39, 67]`'
        },
        {
          label: 'Pass 3 & Exit',
          code: [
            { t: 'if (!swapped) break; // early exit in Pass 4!', hl: true }
          ],
          stage: () => renderArray1D([1, 2, 39, 67], 0, [0, 1, 2, 3], 'Sorted! Pass 4 sees no swaps → stops.'),
          what: 'بدّلنا `(2, 1)` والمصفوفة اترتبت؛ في الدورة 4 `swapped == false` فبتخرج فوراً.',
          why: 'المتغير `swapped` هو اللي بيحقق أفضل حالة **`O(n)`**.',
          result: '`[1, 2, 39, 67]`'
        }
      ]
    }
  };

  function renderPills(steps, activeIdx) {
    return steps.map((st, idx) => {
      const cls = idx === activeIdx ? 'is-active' : (idx < activeIdx ? 'is-done' : '');
      return `<button type="button" class="llv-step-pill ${cls}" data-dsv-jump="${idx}">
        <span class="llv-step-num">${idx + 1}</span>
        <span class="llv-step-lbl">${esc(st.label || ('خطوة ' + (idx + 1)))}</span>
      </button>`;
    }).join('');
  }

  function renderDetails(st, idx, total) {
    const rows = [
      st.what ? { k: 'اللي اتعمل', cls: 'is-what', v: st.what } : null,
      st.why ? { k: 'ليه مهم', cls: 'is-why', v: st.why } : null,
      st.result ? { k: 'النتيجة الآن', cls: 'is-res', v: st.result } : null
    ].filter(Boolean);

    return `
      <div class="llv-detail-head">
        <span class="llv-detail-badge">الخطوة ${idx + 1} من ${total} — ${esc(st.label)}</span>
      </div>
      ${renderCodeBlockHtml(st.code)}
      <div class="llv-detail-grid">
        ${rows.map(r => `
          <div class="llv-detail-row ${r.cls}">
            <span class="llv-detail-key">${r.k}</span>
            <span class="llv-detail-val">${fmtInline(r.v)}</span>
          </div>
        `).join('')}
      </div>
    `;
  }

  function renderCard(key) {
    const sc = SCENARIOS[key];
    if (!sc) return '';
    const s0 = sc.steps[0];
    return `
      <section class="llv-card dsv-card" data-dsv-key="${key}" data-dsv-step="0" aria-label="${esc(sc.title)}">
        <div class="llv-head">
          <div class="llv-title">
            <span class="llv-dot" aria-hidden="true"></span>
            <span>${esc(sc.title)}</span>
          </div>
          <button type="button" class="llv-btn" data-dsv-act="reset">إعادة</button>
        </div>
        <div class="llv-stage" dir="ltr" data-dsv-stage>${s0.stage()}</div>
        <div class="llv-steps-bar" data-dsv-pills role="tablist" aria-label="خطوات التنفيذ">
          ${renderPills(sc.steps, 0)}
        </div>
        <div class="llv-caption">
          <div data-dsv-detail>${renderDetails(s0, 0, sc.steps.length)}</div>
          <div class="llv-nav-bottom">
            <button type="button" class="llv-btn" data-dsv-act="prev" disabled>→ الخطوة السابقة</button>
            <span class="llv-pos" lang="en" data-dsv-pos>1 / ${sc.steps.length}</span>
            <button type="button" class="llv-btn is-primary" data-dsv-act="next"${sc.steps.length <= 1 ? ' disabled' : ''}>الخطوة التالية ←</button>
          </div>
        </div>
      </section>
    `;
  }

  function updateCard(card, nextStep) {
    const sc = SCENARIOS[card.dataset.dsvKey];
    if (!sc) return;
    const step = Math.max(0, Math.min(sc.steps.length - 1, nextStep));
    card.dataset.dsvStep = String(step);
    const st = sc.steps[step];
    const stageEl = card.querySelector('[data-dsv-stage]');
    const pillsEl = card.querySelector('[data-dsv-pills]');
    const detailEl = card.querySelector('[data-dsv-detail]');
    const posEl = card.querySelector('[data-dsv-pos]');
    if (stageEl) stageEl.innerHTML = st.stage();
    if (pillsEl) pillsEl.innerHTML = renderPills(sc.steps, step);
    if (detailEl) detailEl.innerHTML = renderDetails(st, step, sc.steps.length);
    if (posEl) posEl.textContent = `${step + 1} / ${sc.steps.length}`;
    const prevB = card.querySelector('[data-dsv-act="prev"]');
    const nextB = card.querySelector('[data-dsv-act="next"]');
    if (prevB) prevB.disabled = step <= 0;
    if (nextB) nextB.disabled = step >= sc.steps.length - 1;
  }

  document.addEventListener('click', (e) => {
    const jump = e.target.closest('[data-dsv-jump]');
    if (jump) {
      const card = jump.closest('[data-dsv-key]');
      if (card) updateCard(card, parseInt(jump.dataset.dsvJump, 10) || 0);
      return;
    }
    const actBtn = e.target.closest('[data-dsv-act]');
    if (actBtn) {
      const card = actBtn.closest('[data-dsv-key]');
      if (!card) return;
      const cur = parseInt(card.dataset.dsvStep, 10) || 0;
      const act = actBtn.dataset.dsvAct;
      if (act === 'next') updateCard(card, cur + 1);
      else if (act === 'prev') updateCard(card, cur - 1);
      else if (act === 'reset') updateCard(card, 0);
    }
  });

  root.DS_VISUALIZERS = {
    forSlide(lessonId, slideNum) {
      const key = `${String(lessonId)}:${String(slideNum)}`;
      if (SCENARIOS[key]) return renderCard(key);
      return '';
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
