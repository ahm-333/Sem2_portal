/* ============================================================================
   Interactive Linked List Memory Visualizer for Data Structures (CS213)
   Renders real animated Node boxes, arrows, pointer badges (head, temp,
   newNode, toDelete), clear step-by-step explanations, and a live playground.
   ============================================================================ */
(function (root) {
  'use strict';

  const SCENARIOS = {
    20: {
      title: 'محاكاة حيّة: الإضافة في البداية — insertAtBeginning(10)',
      steps: [
        {
          label: 'الوضع البدائي',
          code: '// Initial list',
          what: 'عندنا قائمة فيها عقدتين بس: `20` وبعدها `30` وبعدها `NULL`.',
          why: 'مؤشر `head` بيشاور على أول عقدة (`20`) وهو ده مفتاح القائمة كلها.',
          result: '`head -> 20 -> 30 -> NULL`',
          nodes: [
            { id: 'n20', val: 20, next: 'n30', ptrs: ['head'] },
            { id: 'n30', val: 30, next: null, ptrs: [] }
          ]
        },
        {
          label: 'إنشاء العقدة',
          code: 'Node* newNode = new Node(); newNode->data = 10;',
          what: 'حجزنا مكان جديد في الـ Heap وعملنا عقدة اسمها `newNode` وحطينا جواها القيمة `10`.',
          why: 'لسه مرَبَطناهاش بالقائمة، عشان كده ظاهر عليها علامة `?` في خانة `next` ومفصولة عن الباقي.',
          result: '`newNode = [10 | ?]` (مفصولة) | `head -> 20 -> 30 -> NULL`',
          nodes: [
            { id: 'n10', val: 10, next: '?', ptrs: ['newNode'], isNew: true, detached: true },
            { id: 'n20', val: 20, next: 'n30', ptrs: ['head'] },
            { id: 'n30', val: 30, next: null, ptrs: [] }
          ]
        },
        {
          label: 'ربط next بـ head',
          code: 'newNode->next = head;',
          what: 'خلّينا سهم `next` بتاع العقدة الجديدة `10` يشاور على العقدة اللي `head` واقف عليها (`20`).',
          why: 'الترتيب هنا حرج! لو حرّكنا `head` الأول قبل الخطوة دي، هنضيّع عنوان العقدة `20` والقائمة كلها تتفقد في الذاكرة.',
          result: '`newNode -> 20 -> 30 -> NULL` (ولسه `head` عند `20`)',
          nodes: [
            { id: 'n10', val: 10, next: 'n20', ptrs: ['newNode'], isNew: true },
            { id: 'n20', val: 20, next: 'n30', ptrs: ['head'] },
            { id: 'n30', val: 30, next: null, ptrs: [] }
          ]
        },
        {
          label: 'تحديث head',
          code: 'head = newNode;',
          what: 'حرّكنا مؤشر `head` نفسه عشان يشاور على العقدة الجديدة `10` بدل `20`.',
          why: 'العملية أخدت خطوتين ثابتتين بس من غير أي Loop، عشان كده الزمن دايمًا `O(1)`.',
          result: '`head -> 10 -> 20 -> 30 -> NULL`',
          nodes: [
            { id: 'n10', val: 10, next: 'n20', ptrs: ['head', 'newNode'], isNew: true, isDone: true },
            { id: 'n20', val: 20, next: 'n30', ptrs: [] },
            { id: 'n30', val: 30, next: null, ptrs: [] }
          ]
        }
      ]
    },
    22: {
      title: 'محاكاة حيّة: الإضافة في النهاية — insertAtEnd(30)',
      steps: [
        {
          label: 'تجهيز العقدة',
          code: 'Node* newNode = new Node(); newNode->data = 30; newNode->next = NULL;',
          what: 'حجزنا عقدة جديدة `newNode` بالقيمة `30` وخلّينا `next` بتاعها `NULL` لأنها هتبقى آخر عقدة.',
          why: 'القائمة دلوقتي `10 -> 20 -> NULL` ومحتاجين نوصل لآخر عقدة (`20`) عشان نربطها بـ `30`.',
          result: '`head -> 10 -> 20 -> NULL` | `newNode = [30 | NULL]` (مفصولة)',
          nodes: [
            { id: 'n10', val: 10, next: 'n20', ptrs: ['head'] },
            { id: 'n20', val: 20, next: null, ptrs: [] },
            { id: 'n30', val: 30, next: null, ptrs: ['newNode'], isNew: true, detached: true }
          ]
        },
        {
          label: 'بداية temp',
          code: 'Node* temp = head;',
          what: 'عملنا مؤشر مؤقت اسمه `temp` يبدأ من نفس مكان `head` (عند العقدة `10`).',
          why: 'مبنحرّكش `head` نفسه أبدًا؛ لو حرّكنا `head` هتضيع مننا بداية القائمة ومش هنعرف نرجعلها.',
          result: '`temp` واقف عند `10`، و `temp->next` هو `20` (مش `NULL`).',
          nodes: [
            { id: 'n10', val: 10, next: 'n20', ptrs: ['head', 'temp'], isActive: true },
            { id: 'n20', val: 20, next: null, ptrs: [] },
            { id: 'n30', val: 30, next: null, ptrs: ['newNode'], isNew: true, detached: true }
          ]
        },
        {
          label: 'الوصول لآخر عقدة',
          code: 'while (temp->next != NULL) temp = temp->next;',
          what: 'الـ Loop شيكت على الشرط `temp->next != NULL` لقته صح (فيه عقدة `20`)، فنقلت `temp` للعقدة `20`.',
          why: 'عند العقدة `20` الشرط بقى غلط لأن `temp->next == NULL`، فاللوب بتقف هنا بالظبط عند آخر عقدة.',
          result: '`temp` واقف عند `20` (آخر عقدة حاليًا)، وجاهزين نربط `30`.',
          nodes: [
            { id: 'n10', val: 10, next: 'n20', ptrs: ['head'] },
            { id: 'n20', val: 20, next: null, ptrs: ['temp'], isActive: true },
            { id: 'n30', val: 30, next: null, ptrs: ['newNode'], isNew: true, detached: true }
          ]
        },
        {
          label: 'ربط العقدة الجديدة',
          code: 'temp->next = newNode;',
          what: 'غيّرنا سهم `next` بتاع آخر عقدة (`20`) من `NULL` عشان يشاور على العقدة الجديدة `30`.',
          why: 'بما إن `newNode->next` متظبط من الأول على `NULL`، العقدة `30` بقت هي النهاية الجديدة للقائمة.',
          result: '`head -> 10 -> 20 -> 30 -> NULL` (الزمن `O(n)` بسبب المشي لآخر القائمة)',
          nodes: [
            { id: 'n10', val: 10, next: 'n20', ptrs: ['head'] },
            { id: 'n20', val: 20, next: 'n30', ptrs: ['temp'] },
            { id: 'n30', val: 30, next: null, ptrs: ['newNode'], isNew: true, isDone: true }
          ]
        }
      ]
    },
    24: {
      title: 'محاكاة حيّة: الإضافة في موضع محدد — insertAtPosition(30, 3)',
      steps: [
        {
          label: 'بداية temp',
          code: 'Node* temp = head;',
          what: 'بدأنا بمؤشر `temp` عند `head` (الموضع `1`، العقدة `10`). المطلوب إضافة `30` في الموضع `3`.',
          why: 'عشان ندخّل عقدة في الموضع `3`، لازم نقف عند العقدة اللي قبله مباشرة وهي الموضع `2` (`pos - 1`).',
          result: '`head -> 10 -> 20 -> 40 -> NULL` (`temp` عند `10`)',
          nodes: [
            { id: 'n10', val: 10, next: 'n20', ptrs: ['head', 'temp'], isActive: true },
            { id: 'n20', val: 20, next: 'n40', ptrs: [] },
            { id: 'n40', val: 40, next: null, ptrs: [] }
          ]
        },
        {
          label: 'الوقوف عند pos-1',
          code: 'for (i = 1; i < pos - 1; i++) temp = temp->next;',
          what: 'الـ Loop لفّت مرة واحدة ونقلت `temp` من العقدة `10` للعقدة `20` (الموضع `2`)، وجهّزنا `newNode` بالقيمة `30`.',
          why: 'إحنا محتاجين نعدّل سهم `20->next` عشان يدخّل `30` بين `20` و `40`.',
          result: '`temp` عند `20`، و `newNode = [30 | ?]` جاهزة للربط.',
          nodes: [
            { id: 'n10', val: 10, next: 'n20', ptrs: ['head'] },
            { id: 'n20', val: 20, next: 'n40', ptrs: ['temp'], isActive: true },
            { id: 'n40', val: 40, next: null, ptrs: [] },
            { id: 'n30', val: 30, next: '?', ptrs: ['newNode'], isNew: true, detached: true }
          ]
        },
        {
          label: 'ربط newNode بالباقي',
          code: 'newNode->next = temp->next;',
          what: 'خلّينا `30->next` يشاور على `40` (اللي هي `temp->next` حاليًا).',
          why: 'الترتيب حرج! لو غيّرنا `20->next` الأول، كنا هنفقد عنوان `40` وباقي القائمة للأبد.',
          result: '`30 -> 40 -> NULL` ولسه `20 -> 40` لحد الخطوة الجاية.',
          nodes: [
            { id: 'n10', val: 10, next: 'n20', ptrs: ['head'] },
            { id: 'n20', val: 20, next: 'n40', ptrs: ['temp'] },
            { id: 'n30', val: 30, next: 'n40', ptrs: ['newNode'], isNew: true },
            { id: 'n40', val: 40, next: null, ptrs: [] }
          ]
        },
        {
          label: 'تحديث سهم temp',
          code: 'temp->next = newNode;',
          what: 'غيّرنا سهم `20->next` عشان يشاور على `newNode` (`30`) بدل `40`.',
          why: 'كده العقدة `30` دخلت في مكانها بالظبط في الموضع `3` من غير ما نفقد أي عقدة.',
          result: '`head -> 10 -> 20 -> 30 -> 40 -> NULL`',
          nodes: [
            { id: 'n10', val: 10, next: 'n20', ptrs: ['head'] },
            { id: 'n20', val: 20, next: 'n30', ptrs: ['temp'] },
            { id: 'n30', val: 30, next: 'n40', ptrs: ['newNode'], isNew: true, isDone: true },
            { id: 'n40', val: 40, next: null, ptrs: [] }
          ]
        }
      ]
    },
    27: {
      title: 'محاكاة حيّة: الحذف من البداية — deleteFromBeginning()',
      steps: [
        {
          label: 'الوضع البدائي',
          code: '// Before delete',
          what: 'القائمة فيها 3 عقد: `10 -> 20 -> 30 -> NULL` وعايزين نحذف أول عقدة (`10`).',
          why: 'قبل ما نحذفها لازم نحافظ على باقي القائمة (`20 -> 30`) ونحرر ذاكرة `10`.',
          result: '`head -> 10 -> 20 -> 30 -> NULL`',
          nodes: [
            { id: 'n10', val: 10, next: 'n20', ptrs: ['head'] },
            { id: 'n20', val: 20, next: 'n30', ptrs: [] },
            { id: 'n30', val: 30, next: null, ptrs: [] }
          ]
        },
        {
          label: 'حفظها في temp',
          code: 'Node* temp = head;',
          what: 'خزّنا عنوان أول عقدة (`10`) في مؤشر مؤقت اسمه `temp`.',
          why: 'عشان بعد ما نحرّك `head` للعقدة `20`، نفضل ماسكين عنوان `10` ونقدر نعملها `delete`.',
          result: '`head` و `temp` الاتنين بيشاوروا على `10`.',
          nodes: [
            { id: 'n10', val: 10, next: 'n20', ptrs: ['head', 'temp'], isDelete: true },
            { id: 'n20', val: 20, next: 'n30', ptrs: [] },
            { id: 'n30', val: 30, next: null, ptrs: [] }
          ]
        },
        {
          label: 'تحريك head',
          code: 'head = head->next;',
          what: 'نقلنا `head` للعقدة اللي بعدها (`20`).',
          why: 'كده العقدة `10` اتفصلت عن القائمة، لكن لسه محجوزة في الذاكرة وماسكها `temp`.',
          result: '`head -> 20 -> 30 -> NULL` | `temp -> 10` (لسه محجوزة)',
          nodes: [
            { id: 'n10', val: 10, next: 'n20', ptrs: ['temp'], isDelete: true, detached: true },
            { id: 'n20', val: 20, next: 'n30', ptrs: ['head'], isDone: true },
            { id: 'n30', val: 30, next: null, ptrs: [] }
          ]
        },
        {
          label: 'تحرير الذاكرة',
          code: 'delete temp;',
          what: 'نفّذنا `delete temp;` فحررنا مكان العقدة `10` من الـ Heap نهائيًا.',
          why: 'لو نسينا الخطوة دي هيحصل `Memory Leak` (الذاكرة هتفضل محجوزة من غير لازمة).',
          result: '`head -> 20 -> 30 -> NULL` (الزمن `O(1)`)',
          nodes: [
            { id: 'n20', val: 20, next: 'n30', ptrs: ['head'], isDone: true },
            { id: 'n30', val: 30, next: null, ptrs: [] }
          ]
        }
      ]
    },
    29: {
      title: 'محاكاة حيّة: الحذف من النهاية — deleteFromEnd()',
      steps: [
        {
          label: 'بداية temp',
          code: 'Node* temp = head;',
          what: 'بدأنا بمؤشر `temp` عند `head` (`10`) والهدف حذف آخر عقدة (`30`).',
          why: 'في الـ Singly Linked List مفيش سهم يرجع لورا، فمحتاجين نقف عند العقدة **قبل الأخيرة** (`20`).',
          result: '`temp` عند `10`، والعقدة اللي بعد اللي بعدها (`temp->next->next`) هي `30` (مش `NULL`).',
          nodes: [
            { id: 'n10', val: 10, next: 'n20', ptrs: ['head', 'temp'], isActive: true },
            { id: 'n20', val: 20, next: 'n30', ptrs: [] },
            { id: 'n30', val: 30, next: null, ptrs: [] }
          ]
        },
        {
          label: 'الوقوف قبل الأخيرة',
          code: 'while (temp->next->next != NULL) temp = temp->next;',
          what: 'نقلنا `temp` للعقدة `20`. دلوقتي `temp->next` هو `30` و `temp->next->next` هو `NULL`.',
          why: 'بسبب إن `temp->next->next == NULL` اللوب بتقف هنا بالظبط عشان نعرف نحذف `30` ونعدّل `20->next`.',
          result: '`temp` عند `20` (قبل الأخيرة)، واللي عليها الدور في الحذف هي `30`.',
          nodes: [
            { id: 'n10', val: 10, next: 'n20', ptrs: ['head'] },
            { id: 'n20', val: 20, next: 'n30', ptrs: ['temp'], isActive: true },
            { id: 'n30', val: 30, next: null, ptrs: [], isDelete: true }
          ]
        },
        {
          label: 'حذف آخر عقدة',
          code: 'delete temp->next;',
          what: 'حذفنا العقدة الأخيرة (`30`) من الذاكرة باستخدام `delete temp->next;`.',
          why: 'الخطوة دي بتحرر الـ Heap لكن سهم `20->next` لسه بيشاور على عنوان قديم اتمسح (`Dangling Pointer`).',
          result: 'العقدة `30` اتمسحت من الذاكرة، ولازم نصفّر `temp->next` حالاً.',
          nodes: [
            { id: 'n10', val: 10, next: 'n20', ptrs: ['head'] },
            { id: 'n20', val: 20, next: null, ptrs: ['temp'], isActive: true }
          ]
        },
        {
          label: 'تصفير المؤشر',
          code: 'temp->next = NULL;',
          what: 'خلّينا `temp->next = NULL;` عشان العقدة `20` تبقى رسميًا هي آخر عقدة.',
          why: 'بنمنع الـ `Dangling Pointer` وبنخلي أي Loop جاية تقف صح عند `20`.',
          result: '`head -> 10 -> 20 -> NULL` (الزمن `O(n)`)',
          nodes: [
            { id: 'n10', val: 10, next: 'n20', ptrs: ['head'] },
            { id: 'n20', val: 20, next: null, ptrs: [], isDone: true }
          ]
        }
      ]
    },
    31: {
      title: 'محاكاة حيّة: الحذف من موضع محدد — deleteAtPosition(3)',
      steps: [
        {
          label: 'الوقوف عند pos-1',
          code: 'for (i = 1; i < pos - 1; i++) temp = temp->next;',
          what: 'الهدف حذف الموضع `3` (العقدة `30`). حرّكنا `temp` لحد العقدة اللي قبلها مباشرة (`20`).',
          why: 'لازم نكون عند `20` عشان نقدر نعدّل سهم `20->next` يتخطى `30` ويشاور على `40`.',
          result: '`temp` عند `20`، والقائمة لسه `10 -> 20 -> 30 -> 40 -> NULL`.',
          nodes: [
            { id: 'n10', val: 10, next: 'n20', ptrs: ['head'] },
            { id: 'n20', val: 20, next: 'n30', ptrs: ['temp'], isActive: true },
            { id: 'n30', val: 30, next: 'n40', ptrs: [] },
            { id: 'n40', val: 40, next: null, ptrs: [] }
          ]
        },
        {
          label: 'تحديد toDelete',
          code: 'Node* toDelete = temp->next;',
          what: 'حفظنا العقدة المطلوب حذفها (`30`) جوه مؤشر `toDelete`.',
          why: 'عشان نفضل ماسكين عنوانها ونحرر ذاكرتها بعد ما نربط `20` بـ `40`.',
          result: '`temp` عند `20` و `toDelete` عند `30`.',
          nodes: [
            { id: 'n10', val: 10, next: 'n20', ptrs: ['head'] },
            { id: 'n20', val: 20, next: 'n30', ptrs: ['temp'] },
            { id: 'n30', val: 30, next: 'n40', ptrs: ['toDelete'], isDelete: true },
            { id: 'n40', val: 40, next: null, ptrs: [] }
          ]
        },
        {
          label: 'تخطي العقدة',
          code: 'temp->next = toDelete->next;',
          what: 'غيّرنا سهم `20->next` عشان يتخطى `30` ويشاور مباشرة على `40`.',
          why: 'الترتيب ده بيحافظ على رابط `40` قبل ما نمسح `30` من الذاكرة.',
          result: '`head -> 10 -> 20 -> 40 -> NULL` | `toDelete -> 30` (مفصولة)',
          nodes: [
            { id: 'n10', val: 10, next: 'n20', ptrs: ['head'] },
            { id: 'n20', val: 20, next: 'n40', ptrs: ['temp'] },
            { id: 'n30', val: 30, next: 'n40', ptrs: ['toDelete'], isDelete: true, detached: true },
            { id: 'n40', val: 40, next: null, ptrs: [] }
          ]
        },
        {
          label: 'تحرير الذاكرة',
          code: 'delete toDelete;',
          what: 'نفّذنا `delete toDelete;` لتحرير مساحة العقدة `30` من الـ Heap.',
          why: 'كده منعنا حدوث `Memory Leak` وخلّصنا عملية الحذف بنجاح.',
          result: '`head -> 10 -> 20 -> 40 -> NULL`',
          nodes: [
            { id: 'n10', val: 10, next: 'n20', ptrs: ['head'] },
            { id: 'n20', val: 20, next: 'n40', ptrs: [], isDone: true },
            { id: 'n40', val: 40, next: null, ptrs: [] }
          ]
        }
      ]
    },
    33: {
      title: 'محاكاة حيّة: المرور والطباعة — display()',
      steps: [
        {
          label: 'بداية temp',
          code: 'Node* temp = head;',
          what: 'بدأنا بمؤشر مؤقت `temp` عند `head` (`10`) عشان نلف على كل عقدة.',
          why: 'مبنحرّكش `head` نفسه عشان القائمة متضيعش بعد ما نخلص طباعة.',
          result: 'الشاشة فاضية لسه، و `temp` واقف عند `10`.',
          nodes: [
            { id: 'n10', val: 10, next: 'n20', ptrs: ['head', 'temp'], isActive: true },
            { id: 'n20', val: 20, next: 'n30', ptrs: [] },
            { id: 'n30', val: 30, next: null, ptrs: [] }
          ],
          output: ''
        },
        {
          label: 'طباعة 10',
          code: 'cout << temp->data << " -> "; temp = temp->next;',
          what: 'الشرط `temp != NULL` صح، فطبعنا قيمة `10` وبعدها حرّكنا `temp` للعقدة `20`.',
          why: 'كل لفة بتطبع العقدة الحالية وبعدين تنط للسهم اللي بعدها.',
          result: 'المطبوع: `10 -> `، و `temp` عند `20`.',
          nodes: [
            { id: 'n10', val: 10, next: 'n20', ptrs: ['head'], isDone: true },
            { id: 'n20', val: 20, next: 'n30', ptrs: ['temp'], isActive: true },
            { id: 'n30', val: 30, next: null, ptrs: [] }
          ],
          output: '10 -> '
        },
        {
          label: 'طباعة 20',
          code: 'cout << temp->data << " -> "; temp = temp->next;',
          what: 'الشرط `temp != NULL` صح، فطبعنا `20` وبعدها نقلنا `temp` للعقدة `30`.',
          why: 'مكملين بنفس الوتيرة لحد ما نوصل لآخر القائمة.',
          result: 'المطبوع: `10 -> 20 -> `، و `temp` عند `30`.',
          nodes: [
            { id: 'n10', val: 10, next: 'n20', ptrs: ['head'], isDone: true },
            { id: 'n20', val: 20, next: 'n30', ptrs: [], isDone: true },
            { id: 'n30', val: 30, next: null, ptrs: ['temp'], isActive: true }
          ],
          output: '10 -> 20 -> '
        },
        {
          label: 'طباعة 30 و NULL',
          code: 'cout << "NULL" << endl;',
          what: 'طبعنا `30` وبعدها `temp` بقى `NULL` فاللوب وقفت، وخرجنا طبعنا كلمة `NULL`.',
          why: 'كده عدينا على كل `n` عقدة مرة واحدة بالظبط، فالزمن `O(n)`.',
          result: 'المطبوع النهائي: `10 -> 20 -> 30 -> NULL`',
          nodes: [
            { id: 'n10', val: 10, next: 'n20', ptrs: ['head'], isDone: true },
            { id: 'n20', val: 20, next: 'n30', ptrs: [], isDone: true },
            { id: 'n30', val: 30, next: null, ptrs: [], isDone: true }
          ],
          output: '10 -> 20 -> 30 -> NULL'
        }
      ]
    },
    36: {
      title: 'محاكاة حيّة: البحث عن قيمة — search(20)',
      steps: [
        {
          label: 'بداية البحث',
          code: 'Node* temp = head;',
          what: 'بدأنا بمؤشر `temp` عند أول عقدة (`10`) وبندوّر على القيمة `key = 20`.',
          why: 'في الـ Linked List مفيش index، فالبحث بيكون خطي (`Linear Search`) من الأول.',
          result: '`temp` واقف عند `10`، وجاهزين نقارن.',
          nodes: [
            { id: 'n10', val: 10, next: 'n20', ptrs: ['head', 'temp'], isActive: true },
            { id: 'n20', val: 20, next: 'n30', ptrs: [] },
            { id: 'n30', val: 30, next: null, ptrs: [] }
          ]
        },
        {
          label: 'مقارنة 10 ≠ 20',
          code: 'if (temp->data == key) ... // 10 != 20 -> temp = temp->next;',
          what: 'قارنّا `temp->data` (`10`) مع `key` (`20`) → مش متساويين (`False`).',
          why: 'بما إننا ملقيناش القيمة لسه، نقلنا `temp` للعقدة التالية (`20`).',
          result: '`temp` اتحرك ووقف عند `20`.',
          nodes: [
            { id: 'n10', val: 10, next: 'n20', ptrs: ['head'] },
            { id: 'n20', val: 20, next: 'n30', ptrs: ['temp'], isActive: true },
            { id: 'n30', val: 30, next: null, ptrs: [] }
          ]
        },
        {
          label: 'مقارنة 20 == 20',
          code: 'return true; // Successful search!',
          what: 'قارنّا `temp->data` (`20`) مع `key` (`20`) → متساويين (`True`)!',
          why: 'الدالة بترجع `true` فورًا وتخرج من غير ما تضيع وقت في زيارة العقدة `30`.',
          result: 'نتيجة البحث: `true` (موجودة في العقدة التانية)',
          nodes: [
            { id: 'n10', val: 10, next: 'n20', ptrs: ['head'] },
            { id: 'n20', val: 20, next: 'n30', ptrs: ['temp'], isDone: true },
            { id: 'n30', val: 30, next: null, ptrs: [] }
          ]
        }
      ]
    }
  };

  function esc(v) {
    return String(v ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  // Wrap backticked `code` snippets in <code dir="ltr"> so RTL Arabic never scrambles C++ arrows/expressions.
  function fmtInline(str) {
    const safe = esc(str);
    return safe.replace(/`([^`]+)`/g, '<code class="llv-inline-code" lang="en" dir="ltr">$1</code>');
  }

  function renderNodesHtml(nodes) {
    return nodes.map((n, idx) => {
      const cls = [
        'llv-node',
        n.isNew ? 'is-new' : '',
        n.isActive ? 'is-active' : '',
        n.isDelete ? 'is-delete' : '',
        n.isDone ? 'is-done' : '',
        n.detached ? 'is-detached' : ''
      ].filter(Boolean).join(' ');

      const ptrsHtml = (n.ptrs || []).map(p => {
        const pCls = p === 'head' ? 'is-head' : p === 'newNode' ? 'is-new' : p === 'toDelete' ? 'is-del' : 'is-temp';
        return `<span class="llv-ptr ${pCls}" lang="en">${esc(p)}</span>`;
      }).join('');

      const nextLbl = n.next === null ? 'NULL' : (n.next === '?' ? '?' : '•');
      const showArrow = !n.detached && idx < nodes.length - 1;
      const isTailNull = !n.detached && n.next === null;

      return `
        <div class="llv-slot">
          <div class="llv-ptrs-row">${ptrsHtml || '&nbsp;'}</div>
          <div class="${cls}" dir="ltr">
            <span class="llv-data">${esc(n.val)}</span>
            <span class="llv-next${n.next === null ? ' is-null' : ''}">${nextLbl}</span>
          </div>
        </div>
        ${showArrow ? `<span class="llv-arrow" aria-hidden="true">→</span>` : ''}
        ${isTailNull ? `<span class="llv-arrow" aria-hidden="true">→</span><span class="llv-null" lang="en">NULL</span>` : ''}
      `;
    }).join('');
  }

  function renderStepPillsHtml(steps, activeIdx) {
    return steps.map((st, idx) => {
      const cls = idx === activeIdx ? 'is-active' : (idx < activeIdx ? 'is-done' : '');
      const lbl = st.label || ('خطوة ' + (idx + 1));
      return `<button type="button" class="llv-step-pill ${cls}" data-llv-jump="${idx}">
        <span class="llv-step-num">${idx + 1}</span>
        <span class="llv-step-lbl">${esc(lbl)}</span>
      </button>`;
    }).join('');
  }

  // Split glued C++ statements onto separate lines (preserving for(...) headers and // comments).
  function splitCodeStatements(rawCode) {
    const s = String(rawCode || '').trim();
    if (!s) return [];
    if (s.startsWith('//')) return [s];
    const parts = [];
    let cur = '';
    let parenDepth = 0;
    let inStr = null;
    for (let i = 0; i < s.length; i++) {
      const ch = s[i];
      const next = s[i + 1];
      if (!inStr && ch === '/' && next === '/') {
        const rest = s.slice(i).trim();
        if (cur.trim()) parts.push(cur.trim());
        parts.push(rest);
        cur = '';
        break;
      }
      if ((ch === '"' || ch === "'") && s[i - 1] !== '\\') {
        inStr = inStr === ch ? null : (inStr || ch);
      } else if (!inStr) {
        if (ch === '(') parenDepth++;
        else if (ch === ')' && parenDepth > 0) parenDepth--;
      }
      cur += ch;
      if (!inStr && parenDepth === 0 && ch === ';') {
        parts.push(cur.trim());
        cur = '';
      }
    }
    if (cur.trim()) parts.push(cur.trim());
    return parts.filter(Boolean);
  }

  function renderCodeBlockHtml(rawCode) {
    const lines = splitCodeStatements(rawCode);
    if (!lines.length) return '';
    return `<div class="llv-code-block" lang="en" dir="ltr">${lines.map((ln, idx) =>
      `<div class="llv-code-stmt"><span class="llv-code-stmt-num" aria-hidden="true">${idx + 1}</span><span class="llv-code-stmt-txt">${esc(ln)}</span></div>`
    ).join('')}</div>`;
  }

  function renderStepDetailsHtml(data, stepIdx, total) {
    const rows = [];
    if (data.what) rows.push({ k: 'اللي اتعمل', cls: 'is-what', v: data.what });
    if (data.why) rows.push({ k: 'ليه مهم', cls: 'is-why', v: data.why });
    if (data.result) rows.push({ k: 'النتيجة الآن', cls: 'is-res', v: data.result });

    const bodyHtml = rows.length
      ? `<div class="llv-detail-grid">
          ${rows.map(r => `
            <div class="llv-detail-row ${r.cls}">
              <span class="llv-detail-key">${r.k}</span>
              <span class="llv-detail-val">${fmtInline(r.v)}</span>
            </div>
          `).join('')}
        </div>`
      : `<p class="llv-desc">${fmtInline(data.desc || '')}</p>`;

    return `
      <div class="llv-detail-head">
        <span class="llv-detail-badge">الخطوة ${stepIdx + 1} من ${total}${data.label ? ' — ' + esc(data.label) : ''}</span>
      </div>
      ${renderCodeBlockHtml(data.code)}
      ${bodyHtml}
      ${data.output !== undefined ? `<div class="llv-out"><span>Output:</span> <code lang="en" dir="ltr">${esc(data.output || '')}</code></div>` : ''}
    `;
  }

  function renderScenarioCard(slideNum) {
    const sc = SCENARIOS[slideNum];
    if (!sc) return '';
    return `
      <section class="llv-card" data-llv-slide="${slideNum}" data-llv-step="0" aria-label="${esc(sc.title)}">
        <div class="llv-head">
          <div class="llv-title">
            <span class="llv-dot" aria-hidden="true"></span>
            <span>${esc(sc.title)}</span>
          </div>
          <button type="button" class="llv-btn" data-llv-act="reset" title="إعادة من البداية">إعادة</button>
        </div>

        <div class="llv-stage" dir="ltr" data-llv-stage>
          ${renderNodesHtml(sc.steps[0].nodes)}
        </div>

        <div class="llv-steps-bar" data-llv-steps-bar role="tablist" aria-label="خطوات التنفيذ">
          ${renderStepPillsHtml(sc.steps, 0)}
        </div>

        <div class="llv-caption">
          <div data-llv-detail-box>
            ${renderStepDetailsHtml(sc.steps[0], 0, sc.steps.length)}
          </div>
          <div class="llv-nav-bottom">
            <button type="button" class="llv-btn" data-llv-act="prev" disabled>→ الخطوة السابقة</button>
            <span class="llv-pos" lang="en" data-llv-pos>1 / ${sc.steps.length}</span>
            <button type="button" class="llv-btn is-primary" data-llv-act="next">الخطوة التالية ←</button>
          </div>
        </div>
      </section>
    `;
  }

  // Interactive Sandbox Playground for Slides 4 & 6
  const playgroundState = {
    list: [10, 20, 30],
    msg: 'جرّب بنفسك: اضغط أي عملية وهتشوف رسمة الذاكرة + الخطوات الدقيقة اللي اتنفذت!',
    trace: []
  };

  function renderPlaygroundNodes() {
    if (!playgroundState.list.length) {
      return `<div class="llv-empty"><span class="llv-ptr is-head" lang="en">head</span><span class="llv-arrow">→</span><span class="llv-null" lang="en">NULL</span><span class="llv-empty-txt">(القائمة فاضية)</span></div>`;
    }
    return renderNodesHtml(playgroundState.list.map((val, i) => ({
      id: 'pg-' + i,
      val,
      next: i === playgroundState.list.length - 1 ? null : 'next',
      ptrs: i === 0 ? ['head'] : []
    })));
  }

  function renderPlaygroundCard() {
    return `
      <section class="llv-card is-playground" data-llv-playground aria-label="ملعب Linked List التفاعلي">
        <div class="llv-head">
          <div class="llv-title">
            <span class="llv-dot" aria-hidden="true"></span>
            <span>جرّبها بإيدك: Linked List Playground حيّة</span>
          </div>
          <div class="llv-controls llv-pg-controls">
            <input type="number" class="llv-input" data-llv-pg-val value="40" min="-999" max="999" aria-label="القيمة">
            <button type="button" class="llv-btn is-primary" data-llv-pg="addHead">+ إضافة في البداية</button>
            <button type="button" class="llv-btn" data-llv-pg="addEnd">+ إضافة في النهاية</button>
            <button type="button" class="llv-btn is-warn" data-llv-pg="delHead">− حذف من البداية</button>
            <button type="button" class="llv-btn" data-llv-pg="reset">إعادة</button>
          </div>
        </div>
        <div class="llv-stage" dir="ltr" data-llv-pg-stage>${renderPlaygroundNodes()}</div>
        <div class="llv-caption">
          <p class="llv-desc" data-llv-pg-msg>${fmtInline(playgroundState.msg)}</p>
          <ul class="llv-detail-list" data-llv-pg-trace ${playgroundState.trace.length ? '' : 'hidden'}>
            ${playgroundState.trace.map(t => `<li>${fmtInline(t)}</li>`).join('')}
          </ul>
        </div>
      </section>
    `;
  }

  function updateScenario(card, nextStep) {
    const slideNum = parseInt(card.dataset.llvSlide, 10);
    const sc = SCENARIOS[slideNum];
    if (!sc) return;
    const step = Math.max(0, Math.min(sc.steps.length - 1, nextStep));
    card.dataset.llvStep = String(step);
    const data = sc.steps[step];
    const stage = card.querySelector('[data-llv-stage]');
    const bar = card.querySelector('[data-llv-steps-bar]');
    const detailBox = card.querySelector('[data-llv-detail-box]');
    const posEl = card.querySelector('[data-llv-pos]');
    if (stage) stage.innerHTML = renderNodesHtml(data.nodes);
    if (bar) bar.innerHTML = renderStepPillsHtml(sc.steps, step);
    if (detailBox) detailBox.innerHTML = renderStepDetailsHtml(data, step, sc.steps.length);
    if (posEl) posEl.textContent = `${step + 1} / ${sc.steps.length}`;
    const prevB = card.querySelector('[data-llv-act="prev"]');
    const nextB = card.querySelector('[data-llv-act="next"]');
    if (prevB) prevB.disabled = step <= 0;
    if (nextB) nextB.disabled = step >= sc.steps.length - 1;
  }

  document.addEventListener('click', (e) => {
    const jumpBtn = e.target.closest('[data-llv-jump]');
    if (jumpBtn) {
      const card = jumpBtn.closest('[data-llv-slide]');
      if (!card) return;
      updateScenario(card, parseInt(jumpBtn.dataset.llvJump, 10) || 0);
      return;
    }

    const actBtn = e.target.closest('[data-llv-act]');
    if (actBtn) {
      const card = actBtn.closest('[data-llv-slide]');
      if (!card) return;
      const cur = parseInt(card.dataset.llvStep, 10) || 0;
      const act = actBtn.dataset.llvAct;
      if (act === 'next') updateScenario(card, cur + 1);
      else if (act === 'prev') updateScenario(card, cur - 1);
      else if (act === 'reset') updateScenario(card, 0);
      return;
    }

    const pgBtn = e.target.closest('[data-llv-pg]');
    if (pgBtn) {
      const card = pgBtn.closest('[data-llv-playground]');
      if (!card) return;
      const input = card.querySelector('[data-llv-pg-val]');
      const val = parseInt(input && input.value, 10);
      const safeVal = isNaN(val) ? 99 : val;
      const act = pgBtn.dataset.llvPg;
      if (act === 'addHead') {
        if (playgroundState.list.length >= 7) {
          playgroundState.msg = 'وصلنا للحد الأقصى في المعاينة (7 Nodes) — احذف عنصر الأول.';
          playgroundState.trace = [];
        } else {
          const oldHead = playgroundState.list.length ? playgroundState.list[0] : 'NULL';
          playgroundState.list.unshift(safeVal);
          playgroundState.msg = `تم تنفيذ \`insertAtBeginning(${safeVal})\` في زمن \`O(1)\`:`;
          playgroundState.trace = [
            `حجزنا عقدة جديدة في الـ Heap ووضعنا جواها القيمة \`${safeVal}\`.`,
            `ربطنا \`newNode->next\` ليشاور على \`head\` القديم (\`${oldHead}\`).`,
            `حدّثنا \`head\` ليشاور على العقدة الجديدة (\`${safeVal}\`).`
          ];
        }
      } else if (act === 'addEnd') {
        if (playgroundState.list.length >= 7) {
          playgroundState.msg = 'وصلنا للحد الأقصى في المعاينة (7 Nodes) — احذف عنصر الأول.';
          playgroundState.trace = [];
        } else {
          const wasEmpty = !playgroundState.list.length;
          const prevLast = wasEmpty ? null : playgroundState.list[playgroundState.list.length - 1];
          playgroundState.list.push(safeVal);
          playgroundState.msg = `تم تنفيذ \`insertAtEnd(${safeVal})\` في زمن \`O(n)\`:`;
          playgroundState.trace = wasEmpty
            ? [`القائمة كانت فاضية (\`head == NULL\`) فجعلنا \`head = newNode\` (\`${safeVal}\`) و \`next = NULL\`.`]
            : [
                `حجزنا عقدة جديدة بالقيمة \`${safeVal}\` وجعلنا \`next = NULL\`.`,
                `مشينا بمؤشر مؤقت \`temp\` من \`head\` لحد آخر عقدة (\`${prevLast}\`).`,
                `ربطنا \`temp->next\` (\`${prevLast}->next\`) بالعقدة الجديدة (\`${safeVal}\`).`
              ];
        }
      } else if (act === 'delHead') {
        if (!playgroundState.list.length) {
          playgroundState.msg = 'القائمة فاضية أصلاً (`head == NULL`) — مفيش حاجة تتمسح!';
          playgroundState.trace = ['فحصنا `if (head == NULL)` وخرجنا من الدالة بأمان.'];
        } else {
          const removed = playgroundState.list.shift();
          const newHead = playgroundState.list.length ? playgroundState.list[0] : 'NULL';
          playgroundState.msg = `تم تنفيذ \`deleteFromBeginning()\` في زمن \`O(1)\`:`;
          playgroundState.trace = [
            `حفظنا عنوان أول عقدة (\`${removed}\`) في مؤشر مؤقت \`temp\`.`,
            `حرّكنا \`head\` للعقدة التالية (\`${newHead}\`).`,
            `نفّذنا \`delete temp;\` لتحرير ذاكرة العقدة \`${removed}\` ومنع \`Memory Leak\`.`
          ];
        }
      } else if (act === 'reset') {
        playgroundState.list = [10, 20, 30];
        playgroundState.msg = 'تمت إعادة القائمة إلى `10 -> 20 -> 30 -> NULL`.';
        playgroundState.trace = [];
      }
      const stage = card.querySelector('[data-llv-pg-stage]');
      const msgEl = card.querySelector('[data-llv-pg-msg]');
      const traceEl = card.querySelector('[data-llv-pg-trace]');
      if (stage) stage.innerHTML = renderPlaygroundNodes();
      if (msgEl) msgEl.innerHTML = fmtInline(playgroundState.msg);
      if (traceEl) {
        traceEl.hidden = !playgroundState.trace.length;
        traceEl.innerHTML = playgroundState.trace.map(t => `<li>${fmtInline(t)}</li>`).join('');
      }
    }
  });

  root.DS_LL_VISUALIZER = {
    forSlide(lessonId, slideNum) {
      if (String(lessonId) !== '2') return '';
      if (SCENARIOS[slideNum]) return renderScenarioCard(slideNum);
      if (slideNum === 4 || slideNum === 6) return renderPlaygroundCard();
      return '';
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
