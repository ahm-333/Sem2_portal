/* Data Structures (CS213 / CS200) — Lecture 9: Sorting Algorithms */
(function (root) {
  'use strict';

  root.DS_SLIDE_LESSONS = root.DS_SLIDE_LESSONS || {};
  root.DS_SLIDE_LESSONS['9'] = {
    id: '9',
    courseId: 'data-structure',
    badgeCode: 'CS213 · LEC 09',
    kicker: 'DATA STRUCTURES · LECTURE 09',
    title: 'المحاضرة 9: خوارزميات الترتيب (Sorting Algorithms)',
    subtitle: 'شرح تفصيلي سطر بسطر لكل خوارزميات الترتيب: Insertion, Selection, Bubble, Merge, Quick, Radix, Heap, Shell, Tree، المقارنة الشاملة، و External Sorting مع أكواد C++ مطابقة للسلايد وشرح عربي جنب كل سطر.',
    sourceFile: 'DS_Lec09_Sorting.pdf',
    pdfPath: 'materials/ds/DS_Lec09_Sorting.pdf',
    slideBasePath: 'materials/slides/ds-lec9',
    sections: [
      { id: 'intro', title: '1. مقدمة', from: 1, to: 3 },
      { id: 'insertion', title: '2. Insertion Sort', from: 4, to: 10 },
      { id: 'selection', title: '3. Selection Sort', from: 11, to: 16 },
      { id: 'bubble', title: '4. Bubble Sort & مقارنة', from: 17, to: 28 },
      { id: 'merge', title: '5. Merge Sort', from: 29, to: 31 },
      { id: 'quick', title: '6. Quick Sort', from: 32, to: 36 },
      { id: 'radix', title: '7. Radix Sort', from: 37, to: 41 },
      { id: 'heap-shell-tree', title: '8. Heap / Shell / Tree', from: 42, to: 47 },
      { id: 'compare-ext', title: '9. المقارنة و External Sort', from: 48, to: 52 }
    ],
    slides: [
      {
        num: 1,
        title: 'مقدمة المحاضرة 9: خوارزميات الترتيب (Sorting Algorithms)',
        enTitle: 'Data Structure CS200 — Lecture 9: Sorting Algorithms',
        explanation: [
          'المحاضرة التاسعة بتغطي كل خوارزميات الترتيب الأساسية والمتقدمة في المقرر، بدايةً من الخوارزميات البسيطة `O(n²)` زي Insertion وSelection وBubble، مروراً بـ Divide & Conquer زي Merge وQuick `O(n log n)`، لحد Radix وHeap وShell وTree Sort والترتيب الخارجي `External Sorting`.'
        ],
        notebook: {
          title: 'Lecture 9 Overview:',
          lines: [
            { en: 'Covers O(n²) sorts, O(n log n) sorts, linear Radix Sort, and External Sorting.', ar: 'تشمل خوارزميات الترتيب التربيعية واللوغاريتمية والخطية والخارجية.' }
          ]
        }
      },
      {
        num: 2,
        title: 'أجندة المحاضرة (Agenda)',
        enTitle: 'Agenda — Sorting Algorithms',
        explanation: [
          'المحاضرة مقسمة إلى 12 محور مرتبين من التعريف العام لحد مقارنة كل الخوارزميات والتعامل مع البيانات الضخمة اللي أكبر من الرام.'
        ],
        points: [
          { term: '9.1 What is sorting Algorithms?', desc: 'تعريف خوارزمية الترتيب ومعيار المقارنة (ascending / descending / alphabetic).' },
          { term: '9.2 Insertion sort', desc: 'الترتيب بالإدراج: خطواته، كوده (وهنشوف إن كود سلايد 8 بيرتب تنازلي)، ومخرجاته.' },
          { term: '9.3 Selection sort', desc: 'الترتيب بالاختيار: بيقلل عدد الـ swaps مقارنة بغيره.' },
          { term: '9.4 Bubble Sort Algorithm', desc: 'الترتيب بالفقاعات، تتبع الـ Passes، والتعقيد الزمني.' },
          { term: '9.5 Merge Sort', desc: 'خوارزمية Divide & Conquer ثابتة الأداء `O(n log n)`.' },
          { term: '9.6 Quick Sort', desc: 'اختيار الـ Pivot والتقسيم إلى مصفوفتين فرعيتين.' },
          { term: '9.7 Radix Sort', desc: 'ترتيب خطي (bucket sort) حسب خانات الآحاد والعشرات والمئات، ومميزاته وعيوبه.' },
          { term: '9.8 Heap Sort', desc: 'الترتيب باستخدام شجرة Heap الثنائية (in-place وأداء ثابت).' },
          { term: '9.9 Shell Sort', desc: 'تطوير للـ Insertion Sort باستخدام فجوة `h` بتصغر تدريجياً حتى 1.' },
          { term: '9.10 Tree Sort', desc: 'بناء Binary Search Tree ثم عمل In-order traversal لاسترجاع العناصر مرتبة.' },
          { term: '9.11 Comparison Of Sorting Algorithms', desc: 'جدول المقارنة بين المتوسط وأسوأ حالة لكل الخوارزميات.' },
          { term: '9.12 External Sorting', desc: 'ترتيب كميات ضخمة من البيانات لا تتسع لها الـ RAM باستخدام القرص الصلب.' }
        ],
        notebook: {
          title: 'Agenda:',
          lines: [
            { en: '12 topics: Intro -> O(n²) -> Merge/Quick -> Radix -> Heap/Shell/Tree -> Compare -> External.', ar: '12 محوراً تغطي كل أنواع الترتيب والمقارنة والترتيب الخارجي.' }
          ]
        }
      },
      {
        num: 3,
        title: 'مقدمة إلى خوارزميات الترتيب',
        enTitle: '9.1 Introduction To Sorting Algorithm',
        explanation: [
          'أي خوارزمية ترتيب هدفها تاخد بيانات مبعثرة في مصفوفة أو قائمة وتعيد ترتيبها وفق قاعدة مقارنة واضحة (`comparison operator`)؛ وده بيسرّع جداً عمليات البحث (زي Binary Search) والتحليل.'
        ],
        points: [
          { term: 'A Sorting Algorithm is used to rearrange a given array or list elements according to a comparison operator on the elements.', desc: 'خوارزمية الترتيب بتعيد ترتيب عناصر مصفوفة أو قائمة حسب عامل مقارنة (`<` أو `>`).' },
          { term: 'The comparison operator is used to decide the new order of element in the respective data structure.', desc: 'عامل المقارنة هو اللي بيحدد الترتيب الجديد للعناصر (تصاعدي ولا تنازلي).' },
          { term: '1) Arranging numbers in descending or ascending order. Example: 1, 4, 5, 5, 67, 245, 456', desc: 'مثال 1 — أرقام: ترتيب الأعداد تصاعدياً (من الصغير للكبير) أو تنازلياً (من الكبير للصغير).' },
          { term: '2) In case of a set of characters, ordering elements in alphabetic order. Example: a, c, f, k, m, x, z', desc: 'مثال 2 — حروف: ترتيب الحروف أبجدياً من `a` إلى `z`.' }
        ],
        notebook: {
          title: '9.1 Sorting Definition:',
          lines: [
            { en: 'Rearrange array/list elements using a comparison operator.', ar: 'إعادة ترتيب العناصر وفق عامل مقارنة محدد.' },
            { en: 'Examples: ascending/descending numbers, alphabetic characters.', ar: 'أمثلة: أرقام تصاعدي/تنازلي أو حروف أبجدياً.' }
          ]
        }
      },
      {
        num: 4,
        title: 'الترتيب بالإدراج (Insertion Sort)',
        enTitle: '9.2 Insertion Sort',
        explanation: [
          'الـ **Insertion Sort** بيشتغل بفكرة بسيطة: بيقسم المصفوفة ذهنياً لجزئين — جزء **مرتب** على الشمال وجزء **غير مرتب** على اليمين — وفي كل خطوة بيسحب أول عنصر من الجزء غير المرتب ويدرجه في مكانه الصحيح جوه الجزء المرتب.'
        ],
        points: [
          { term: 'Insertion is the most basic sorting algorithm which works quickly on small and sorted lists.', desc: 'من أبسط خوارزميات الترتيب، وأداؤه سريع جداً مع القوائم **الصغيرة** أو **المرتبة/شبه المرتبة**.' },
          { term: 'It takes elements one by one from the list and inserts them in the correct order in the new sorted list.', desc: 'بياخط العناصر واحداً تلو الآخر ويدرج كل عنصر في مكانه الصحيح داخل الجزء المرتب.' },
          { term: 'Shell sort is another type of insertion sort which is more useful for larger lists.', desc: 'خوارزمية **Shell sort** تعتبر تطويراً للـ Insertion Sort وأكثر فاعلية للقوائم الكبيرة.' },
          { term: 'In the insertion sort algorithm, every step moves an element from the unsorted section to sorted section until all the elements are sorted in the list.', desc: 'في كل خطوة بينتقل عنصر من الجزء غير المرتب (`unsorted section`) إلى الجزء المرتب (`sorted section`) لحد ما كل العناصر تترتب.' }
        ],
        notebook: {
          title: '9.2 Insertion Sort:',
          lines: [
            { en: 'Fast on small or nearly sorted lists.', ar: 'سريع مع القوائم الصغيرة وشبه المرتبة.' },
            { en: 'Moves one element per step from unsorted to sorted section.', ar: 'ينقل عنصراً كل خطوة من غير المرتب إلى مكانه بالمرتب.' }
          ]
        }
      },
      {
        num: 5,
        title: 'مخطط توضيحي لعملية Insertion Sort (1)',
        enTitle: 'Insertion Sort Visual Diagram 1',
        explanation: [
          'السلايد دي عبارة عن صورة مخطط توضح بداية شغل `Insertion Sort`: بنعتبر أول عنصر مرتب، وبنسحب العنصر اللي بعده (`key`) عشان نقارنه بعناصر الجزء المرتب اللي قبله من اليمين لليسار ونحدد مكانه الصحيح.'
        ],
        notebook: {
          title: 'Insertion Sort Visual (1):',
          lines: [
            { en: 'Pick the next unsorted element (key) and compare leftwards.', ar: 'سحب العنصر التالي ومقارنته يساراً داخل الجزء المرتب.' }
          ]
        }
      },
      {
        num: 6,
        title: 'مخطط توضيحي لعملية Insertion Sort (2)',
        enTitle: 'Insertion Sort Visual Diagram 2',
        explanation: [
          'تكملة المخطط المرئي: كل عنصر في الجزء المرتب لا يناسب ترتيب الـ `key` بنزيحه خانة واحدة لليمين (`arr[j + 1] = arr[j]`) عشان نفضي مكان للـ `key` ونحطه في موضعه الصحيح.'
        ],
        notebook: {
          title: 'Insertion Sort Visual (2):',
          lines: [
            { en: 'Shift elements one step right to open the exact slot for key.', ar: 'إزاحة العناصر خانة لليمين لفتح مكان key ثم إدراجه.' }
          ]
        }
      },
      {
        num: 7,
        title: 'خطوات خوارزمية Insertion Sort بالتفصيل',
        enTitle: 'Algorithm — Step by step procedure (Insertion Sort)',
        explanation: [
          'دي الخوارزمية الرسمية مكتوبة في 3 خطوات واضحة ممكن تتطلب منك في الامتحان النظري:'
        ],
        points: [
          { term: 'Step 1: Assume that the first element in the list is in the sorted section of the list and remaining all elements are in the unsorted section.', desc: 'الخطوة 1: اعتبر أول عنصر (`index 0`) جوه الجزء المرتب، وباقي العناصر كلها في الجزء غير المرتب.' },
          { term: 'Step 2: Consider the first element from the unsorted list and insert that element into the sorted list in the order specified (ascending or descending).', desc: 'الخطوة 2: خُد أول عنصر من الجزء غير المرتب وأدرجه في مكانه الصحيح داخل الجزء المرتب حسب الترتيب المطلوب (تصاعدي أو تنازلي).' },
          { term: 'Step 3: Repeat the above steps until all the elements from the unsorted list are moved to the sorted list.', desc: 'الخطوة 3: كرر الخطوة السابقة لحد ما كل عناصر الجزء غير المرتب تتنقل للجزء المرتب.' }
        ],
        notebook: {
          title: 'Insertion Sort Steps:',
          lines: [
            { en: '1. First element = sorted. 2. Insert next unsorted element in order. 3. Repeat.', ar: 'الأول مرتب ← أدرج التالي في مكانه ← كرر للنهاية.' }
          ]
        }
      },
      {
        num: 8,
        title: 'كود دوال insertionSort و printArray (ترتيب تنازلي!)',
        enTitle: 'Insertion Sort Implementation (Part 1: Functions)',
        explanation: [
          'السلايد دي فيها الكود الفعلي لدالتي `insertionSort` و`printArray` بـ C++. ركّز كويس جداً في شرط الـ `while` جوه السلايد: مكتوب **`arr[j] < key`** (أصغر من، مش أكبر من!)، وده معناه إن الدالة دي بترتب **تنازلياً (Descending: من الكبير للصغير)**!'
        ],
        code: {
          label: 'كود السلايد الحرفي — دوال insertionSort و printArray',
          lang: 'C++',
          code: '#include<iostream>\nusing namespace std;\nvoid insertionSort(int arr[], int n)\n{\n    int key, j;\n    for (int i = 1; i < n; i++)\n    {\n        key = arr[i];\n        j = i - 1;\n\n        while (j >= 0 && arr[j] < key)\n        {\n            arr[j + 1] = arr[j];\n            j = j - 1;\n        }\n        arr[j + 1] = key;\n    }\n}\nvoid printArray(int arr[], int n)\n{\n    for (int i = 0; i < n; i++)\n        cout << arr[i] << " ";\n    cout << endl;\n}',
          lines: [
            { code: '#include<iostream>', desc: 'تضمين مكتبة الإدخال والإخراج القياسية' },
            { code: 'using namespace std;', desc: 'استخدام نطاق الأسماء القياسي std' },
            { code: 'void insertionSort(int arr[], int n)', desc: 'دالة الترتيب بالإدراج تستقبل المصفوفة وطولها n' },
            { code: 'int key, j;', desc: 'key لتخزين العنصر الحالي، و j للمقارنة مع ما قبله' },
            { code: 'for (int i = 1; i < n; i++)', desc: 'نبدأ من index 1 لأن العنصر الأول (0) نعتبره مرتب' },
            { code: 'key = arr[i];', desc: 'اسحب العنصر الحالي المطلوب إدراجه في مكانه الصحيح' },
            { code: 'j = i - 1;', desc: 'ابدأ الفحص من آخر عنصر في الجزء المرتب على اليسار' },
            { code: 'while (j >= 0 && arr[j] < key)', desc: 'مهم: طالما العنصر السابق أصغر من key (ترتيب تنازلي!)' },
            { code: 'arr[j + 1] = arr[j];', desc: 'أزح العنصر الأصغر خانة واحدة لليمين لإفساح مكان' },
            { code: 'j = j - 1;', desc: 'تحرك خطوة لليسار لمقارنة العنصر اللي قبله' },
            { code: 'arr[j + 1] = key;', desc: 'ضع key في مكانه الصحيح بعد انتهاء الإزاحة' },
            { code: 'void printArray(int arr[], int n)', desc: 'دالة مساعدة لطباعة عناصر المصفوفة' },
            { code: 'for (int i = 0; i < n; i++)', desc: 'مرّ على كل عناصر المصفوفة من 0 إلى n-1' },
            { code: 'cout << arr[i] << " ";', desc: 'اطبع العنصر الحالي وبعده مسافة' },
            { code: 'cout << endl;', desc: 'انزل سطر جديد بعد انتهاء الطباعة' }
          ]
        },
        examSpot: {
          tag: 'Code Trace Trap!',
          items: [
            { en: 'arr[j] < key sorts DESCENDING; arr[j] > key sorts ASCENDING.', ar: 'فخ امتحان شهير: في السلايد شرط الـ `while` هو `arr[j] < key` يعني **تنازلي**! لو عايز تصاعدي اقلب العلامة لـ `>`.' }
          ]
        },
        notebook: {
          title: 'Insertion Sort Code (Slide 8):',
          lines: [
            { en: 'while (j >= 0 && arr[j] < key) => DESCENDING order!', ar: 'العلامة < ترتب تنازلياً من الكبير للصغير.' },
            { en: 'Flip to arr[j] > key for ASCENDING order.', ar: 'لترتيب تصاعدي نستخدم العلامة >.' }
          ]
        }
      },
      {
        num: 9,
        title: 'الدالة main() لتشغيل Insertion Sort',
        enTitle: 'Insertion Sort Implementation (Part 2: main)',
        explanation: [
          'السلايد دي بتكمل برنامج `Insertion Sort` بدالة `main()` اللي بتعرف المصفوفة، بتحسب حجمها بـ `sizeof(arr) / sizeof(arr[0])`، بتنادي `insertionSort`، وبعدين تطبع النتيجة بـ `printArray`.'
        ],
        code: {
          label: 'مثال قياسي لاستدعاء insertionSort داخل main()',
          lang: 'C++',
          code: 'int main() {\n  int arr[] = {12, 11, 13, 5, 6};\n  int n = sizeof(arr) / sizeof(arr[0]);\n  insertionSort(arr, n);\n  printArray(arr, n);\n  return 0;\n}',
          lines: [
            { code: 'int arr[] = {12, 11, 13, 5, 6};', desc: 'تعريف مصفوفة غير مرتبة للتجربة' },
            { code: 'int n = sizeof(arr) / sizeof(arr[0]);', desc: 'حساب عدد عناصر المصفوفة تلقائياً' },
            { code: 'insertionSort(arr, n);', desc: 'استدعاء دالة الترتيب بالإدراج' },
            { code: 'printArray(arr, n);', desc: 'طباعة المصفوفة بعد الترتيب' },
            { code: 'return 0;', desc: 'إنهاء البرنامج بنجاح' }
          ],
          output: '13 12 11 6 5'
        },
        notebook: {
          title: 'Insertion Sort main():',
          lines: [
            { en: 'Compute n = sizeof(arr) / sizeof(arr[0]), call insertionSort, then printArray.', ar: 'احسب الطول n ثم رتب ثم اطبع.' }
          ]
        }
      },
      {
        num: 10,
        title: 'مخرجات برنامج Insertion Sort (OUTPUT)',
        enTitle: 'OUTPUT — Insertion Sort',
        explanation: [
          'شاشة المخرجات بتؤكد نجاح تشغيل برنامج `Insertion Sort` وطباعة العناصر مرتبة حسب الشرط المستخدم في الدالة (`<` تنازلياً أو `>` تصاعدياً).'
        ],
        notebook: {
          title: 'Insertion Sort Output:',
          lines: [
            { en: 'Verify final printed array matches the chosen comparison operator.', ar: 'تأكد من مطابقة الترتيب الناتج لعلامة المقارنة.' }
          ]
        }
      },
      {
        num: 11,
        title: 'الترتيب بالاختيار (Selection Sort)',
        enTitle: '9.3 Selection sort',
        explanation: [
          'الـ **Selection Sort** بيختار في كل دورة العنصر الأصغر (أو الأكبر) ويحطه في مكانه الصحيح بعملية تبديل (`swap`) واحدة بس، عشان كده هو ممتاز لما تكون عملية التبديل نفسها مكلفة في الذاكرة.'
        ],
        points: [
          { term: 'Selection sort is another comparison sort algorithm that compares a single element with all the other elements from the list.', desc: 'خوارزمية مقارنة بتقارن عنصراً واحداً مع كل العناصر التانية في القائمة.' },
          { term: 'It is not efficient on large lists and is used as a part of complicated algorithms.', desc: 'غير فعّالة مع القوائم الكبيرة (لأنها `O(n²)`)، وبتُستخدم أحياناً كجزء صغير جوه خوارزميات أكبر.' },
          { term: 'It is similar to insertion sort but uses fewer swaps. So, it is useful for those programs where swaps are expensive.', desc: 'شبه Insertion Sort لكنها بتعمل **عدد أقل من الـ swaps** (بحد أقصى `n - 1` swap)، عشان كده مفيدة في البرامج اللي التبديل فيها مكلف.' }
        ],
        examSpot: {
          tag: 'Why Selection Sort?',
          items: [
            { en: 'Advantage: minimizes the number of swaps (at most n - 1 swaps).', ar: 'أهم ميزة في الاختيارات: الـ Selection Sort أقل عدد swaps لما تكون عملية التبديل مكلفة!' }
          ]
        },
        notebook: {
          title: '9.3 Selection Sort:',
          lines: [
            { en: 'Not efficient on large lists O(n²).', ar: 'غير فعّالة مع القوائم الكبيرة.' },
            { en: 'Uses fewer swaps than insertion/bubble sort.', ar: 'عدد عمليات التبديل أقل (مفيدة عندما يكون الـ swap مكلفاً).' }
          ]
        }
      },
      {
        num: 12,
        title: 'خطوات خوارزمية Selection Sort بالتفصيل',
        enTitle: 'Algorithm — Step by step procedure (Selection Sort)',
        explanation: [
          'الأربع خطوات الأساسية للـ Selection Sort لترتيب قائمة تصاعدياً (`ascending`):'
        ],
        points: [
          { term: 'Step 1: Take the first element of the list.', desc: 'الخطوة 1: امسك أول عنصر في القائمة (أو بداية الجزء غير المرتب).' },
          { term: 'Step 2: Compare the first element with all other elements in the list.', desc: 'الخطوة 2: قارن العنصر ده بباقي العناصر كلها الموجودة بعده في القائمة.' },
          { term: 'Step 3: While comparing if any element is smaller than the selected element (ascending order), then these two are swapped.', desc: 'الخطوة 3: أثناء المقارنة، لو لقيت أي عنصر أصغر من العنصر المختار (في الترتيب التصاعدي)، بدّل الاتنين مكان بعض.' },
          { term: 'Step 4: Repeat the same process with all the positions in the list until the entire list is sorted.', desc: 'الخطوة 4: كرر نفس العملية لكل الخانات في القائمة لحد ما تترتب كلها بالكامل.' }
        ],
        notebook: {
          title: 'Selection Sort Steps:',
          lines: [
            { en: 'Pick position i -> compare with remaining elements -> swap smaller into i -> repeat.', ar: 'ثبّت الخانة ← قارن بالباقي ← بدّل الأصغر ← كرر.' }
          ]
        }
      },
      {
        num: 13,
        title: 'مخطط توضيحي لعملية Selection Sort',
        enTitle: 'Selection Sort Visual Diagram',
        explanation: [
          'صورة تتبع توضح إزاي كل pass بتحدد أصغر عنصر في الجزء غير المرتب وتحطه في أول خانة متاحة على الشمال.'
        ],
        notebook: {
          title: 'Selection Sort Visual:',
          lines: [
            { en: 'Each pass places the minimum remaining element at its final index.', ar: 'كل دورة تثبت أصغر عنصر متبقٍ في مكانه النهائي.' }
          ]
        }
      },
      {
        num: 14,
        title: 'مخطط / جزء كود Selection Sort (1)',
        enTitle: 'Selection Sort Implementation (Part 1)',
        explanation: [
          'السلايد دي صورة في الـ PDF بتعرض الجزء الأول من تنفيذ `Selection Sort` (دالة التبديل `swap` وبداية دالة `selectionSort`).'
        ],
        notebook: {
          title: 'Selection Sort Code (Part 1):',
          lines: [
            { en: 'Find index of minimum element min_idx in unsorted subarray, then swap.', ar: 'تحديد موقع أصغر عنصر ثم تبديله بموضع البداية i.' }
          ]
        }
      },
      {
        num: 15,
        title: 'كود تنفيذ Selection Sort بـ C++',
        enTitle: 'Selection Sort Implementation (Part 2)',
        explanation: [
          'التنفيذ الكامل القياسي لخوارزمية `Selection Sort` بالـ C++: حلقة خارجية بتثبت الموضع `i`، وحلقة داخلية بتدوّر على `min_idx`، وبعدين `swap` واحد بس في نهاية كل دورة.'
        ],
        code: {
          label: 'كود Selection Sort القياسي بـ C++',
          lang: 'C++',
          code: 'void selectionSort(int arr[], int n) {\n  for (int i = 0; i < n - 1; i++) {\n    int min_idx = i;\n    for (int j = i + 1; j < n; j++)\n      if (arr[j] < arr[min_idx])\n        min_idx = j;\n    swap(arr[i], arr[min_idx]);\n  }\n}',
          lines: [
            { code: 'for (int i = 0; i < n - 1; i++) {', desc: 'ثبّت الموضع i اللي هيستقبل أصغر عنصر متبقٍ' },
            { code: 'int min_idx = i;', desc: 'افترض مؤقتاً إن العنصر i هو الأصغر' },
            { code: 'for (int j = i + 1; j < n; j++)', desc: 'ابحث في كل العناصر اللي بعد i' },
            { code: 'if (arr[j] < arr[min_idx])', desc: 'لو لقيت عنصر أصغر من أصغر عنصر مسجل' },
            { code: 'min_idx = j;', desc: 'حدّث موقع أصغر عنصر' },
            { code: 'swap(arr[i], arr[min_idx]);', desc: 'بدّل مرة واحدة فقط لنقل الأصغر إلى الموضع i' }
          ],
          output: '11 12 22 25 64'
        },
        notebook: {
          title: 'Selection Sort Complexity:',
          lines: [
            { en: 'Time: O(n²) in best, average, and worst cases. Space: O(1).', ar: 'الزمن دائماً O(n²)، والمساحة الإضافية O(1).' }
          ]
        }
      },
      {
        num: 16,
        title: 'مخرجات برنامج Selection Sort (OUTPUT)',
        enTitle: 'OUTPUT — Selection Sort',
        explanation: [
          'شاشة المخرجات بعد تنفيذ `Selection Sort` وطباعة المصفوفة المرتبة.'
        ],
        notebook: {
          title: 'Selection Sort Output:',
          lines: [
            { en: 'Sorted array printed cleanly after n-1 passes.', ar: 'المصفوفة مرتبة بعد n-1 دورة.' }
          ]
        }
      },
      {
        num: 17,
        title: 'الترتيب بالفقاعات (Bubble Sort)',
        enTitle: '9.4 Bubble Sort — Introduction',
        explanation: [
          'الـ **Bubble Sort** بيشتغل عن طريق مقارنة كل عنصرين **متجاورين** وتبديلهم لو مش في الترتيب الصح. في كل دورة (`pass`)، أكبر عنصر بيطفو ("يبقلل") لآخر المصفوفة.'
        ],
        points: [
          { term: 'Bubble Sort is one of the easiest and most used sorting techniques in computation languages.', desc: 'من أسهل خوارزميات الترتيب فهماً وتطبيقاً.' },
          { term: 'It operates in pairs and swaps the smaller or bigger element.', desc: 'بيقارن العناصر **في أزواج متجاورة** ويبدّل بينهم حسب الأصغر أو الأكبر.' },
          { term: 'It continues this until one value is sorted throughout the array. In the second pass, it sorts the second value, and so on.', desc: 'بيستمر لحد ما يثبت عنصر واحد في مكانه النهائي (آخر المصفوفة)، وفي الدورة التانية يثبت العنصر التاني، وهكذا.' }
        ],
        notebook: {
          title: '9.4 Bubble Sort:',
          lines: [
            { en: 'Compares adjacent pairs and swaps until largest bubbles to the end each pass.', ar: 'يقارن أزواج متجاورة ويبدل حتى يصل الأكبر للنهاية في كل دورة.' }
          ]
        }
      },
      {
        num: 18,
        title: 'تتبع Bubble Sort — الدورة الأولى (First Pass)',
        enTitle: 'Algorithm — Step by step procedure (First Pass)',
        explanation: [
          'مثال السلايد: عندنا الأرقام **`2, 67, 39, 1`** وعايزين نرتبها تصاعدياً.'
        ],
        points: [
          { term: 'For example, we have the following set of numbers: 2, 67, 39, 1', desc: 'المصفوفة الابتدائية قبل بداية الترتيب: `[2, 67, 39, 1]`.' },
          { term: 'First Pass: It will check the first two values to assess which one is smaller. As 2 is smaller than 67, it will stay as it is.', desc: 'أول زوج `(2, 67)`: بما إن `2 < 67` يبقوا زي ما هما بدون تبديل ← `[2, 67, 39, 1]`.' },
          { term: 'The next two numbers are 67 and 39. The two numbers will be swapped.', desc: 'تاني زوج `(67, 39)`: `67 > 39` ← نبدّلهم! تصبح `[2, 39, 67, 1]`.' },
          { term: 'Similarly, 67 and 1 will be swapped.', desc: 'تالت زوج `(67, 1)`: `67 > 1` ← نبدّلهم! تصبح `[2, 39, 1, 67]` (كده `67` وصل مكانه النهائي في الآخر).' }
        ],
        notebook: {
          title: 'Bubble Sort Pass 1:',
          lines: [
            { en: '[2, 67, 39, 1] -> (2,67) ok -> swap(67,39) -> swap(67,1) => [2, 39, 1, 67].', ar: 'بعد الدورة الأولى: [2, 39, 1, 67].' }
          ]
        }
      },
      {
        num: 19,
        title: 'تتبع Bubble Sort — الدورات الثانية والثالثة والرابعة',
        enTitle: 'Follow Algorithm — Passes 2, 3 & 4',
        explanation: [
          'بنكمل على نتيجة الدورة الأولى `[2, 39, 1, 67]`:'
        ],
        points: [
          { term: 'Second Pass: 1 will be swapped with 39. We now have 2, 1, 39, 67', desc: 'الدورة 2: نقارن `(2, 39)` تمام، بعدين `(39, 1)` نبدّلهم ← تصبح **`[2, 1, 39, 67]`** (`39` وصل مكانه).' },
          { term: 'Third Pass: 2 will be swapped with 1.', desc: 'الدورة 3: نقارن `(2, 1)` نبدّلهم ← تصبح **`[1, 2, 39, 67]`**.' },
          { term: 'Fourth Pass: Although the list has been sorted, the program will iterate one last time. If it finds no swaps to perform, this will indicate the stopping point of the loop.', desc: 'الدورة 4: رغم إن المصفوفة اترتبت، الخوارزمية (في النسخة المحسّنة بعلم `swapped`) بتمر لفة أخيرة، ولما متلاقيش أي تبديل (`no swaps`) بتعرف إن الترتيب خلص وتقف.' },
          { term: 'The Sorted Loop is: 1, 2, 39, 67', desc: 'الناتج النهائي المرتب: **`1, 2, 39, 67`**.' }
        ],
        notebook: {
          title: 'Bubble Sort Passes 2–4:',
          lines: [
            { en: 'Pass 2: [2, 1, 39, 67] | Pass 3: [1, 2, 39, 67] | Pass 4: no swaps -> STOP.', ar: 'عدم حدوث أي swap في دورة كاملة يعني المصفوفة مرتبة.' }
          ]
        }
      },
      {
        num: 20,
        title: 'مخطط توضيحي لعملية Bubble Sort',
        enTitle: 'Bubble Sort Visual Diagram',
        explanation: [
          'صورة في الـ PDF بتوضح حركة العناصر الكبيرة بالتدريج نحو نهاية المصفوفة في كل دورة.'
        ],
        notebook: {
          title: 'Bubble Sort Visual:',
          lines: [
            { en: 'Each pass bubbles the next largest element to the right.', ar: 'كل دورة تنقل أكبر عنصر متبقٍ لليمين.' }
          ]
        }
      },
      {
        num: 21,
        title: 'التعقيد الزمني للـ Bubble Sort (Time Complexity)',
        enTitle: 'Time Complexity — Bubble Sort',
        explanation: [
          'السلايد بتعرف مفهوم الـ Time Complexity وتحدد حالات أداء Bubble Sort الثلاثة:'
        ],
        points: [
          { term: 'Time Complexity can be defined as the amount of time that is required by the program to completely execute itself. It is measured in BigO() notation.', desc: 'التعقيد الزمني هو مقدار الزمن اللي بيحتاجه البرنامج عشان ينفّذ بالكامل، وبيتقاس بوحدة **`Big-O`**.' },
          { term: 'Worst Case Time Complexity: O(n*n). This happens when the entire array is reverse sorted. This also happens to be the Average Time Complexity.', desc: 'أسوأ حالة **`O(n²)`**: بتحصل لما المصفوفة تكون مترتبة **بالعكس** (تنازلي وإحنا عايزين تصاعدي). ومتوسط الحالة برضو **`O(n²)`**.' },
          { term: 'Best Time Complexity: O(n) when the array is already sorted.', desc: 'أفضل حالة **`O(n)`**: بتحصل لما المصفوفة تكون **مرتبة أصلاً** (باستخدام فحص عدم حدوث `swap` للخروج مبكراً).' }
        ],
        notebook: {
          title: 'Bubble Sort Complexity:',
          lines: [
            { en: 'Best: O(n) (already sorted, early exit) | Avg & Worst: O(n²).', ar: 'الأفضل O(n)، المتوسط والأسوأ O(n²).' }
          ]
        }
      },
      {
        num: 22,
        title: 'كود Bubble Sort (الجزء 1)',
        enTitle: 'Bubble Sort Code Image',
        explanation: [
          'سلايد صورة تعرض بداية برنامج `Bubble Sort`؛ هتلاقي الكود الكامل مع الشرح العربي في السلايد التالية (23).'
        ],
        notebook: {
          title: 'Bubble Sort Code (Part 1):',
          lines: [
            { en: 'Uses two nested loops comparing arr[j] and arr[j+1].', ar: 'حلقتين متداخلتين تقارن كل عنصر بالذي يليه.' }
          ]
        }
      },
      {
        num: 23,
        title: 'كود تنفيذ Bubble Sort بـ C++',
        enTitle: 'Bubble Sort Implementation',
        explanation: [
          'التنفيذ الكامل القياسي لخوارزمية `Bubble Sort` بـ C++، ومعاه متغير `swapped` للخروج المبكر في أفضل حالة `O(n)`.'
        ],
        code: {
          label: 'كود Bubble Sort القياسي مع إيقاف مبكر',
          lang: 'C++',
          code: 'void bubbleSort(int arr[], int n) {\n  for (int i = 0; i < n - 1; i++) {\n    bool swapped = false;\n    for (int j = 0; j < n - i - 1; j++) {\n      if (arr[j] > arr[j + 1]) {\n        swap(arr[j], arr[j + 1]);\n        swapped = true;\n      }\n    }\n    if (!swapped) break;\n  }\n}',
          lines: [
            { code: 'for (int i = 0; i < n - 1; i++) {', desc: 'عدد الدورات بحد أقصى n - 1 دورة' },
            { code: 'bool swapped = false;', desc: 'علم لتسجيل هل حصل أي تبديل في الدورة الحالية' },
            { code: 'for (int j = 0; j < n - i - 1; j++) {', desc: 'قارن كل عنصرين متجاورين قبل الجزء المرتب بالآخر' },
            { code: 'if (arr[j] > arr[j + 1]) {', desc: 'لو العنصر الحالي أكبر من اللي بعده' },
            { code: 'swap(arr[j], arr[j + 1]);', desc: 'بدّل العنصرين مكان بعض' },
            { code: 'swapped = true;', desc: 'سجّل إن حصل تبديل' },
            { code: 'if (!swapped) break;', desc: 'لو محصلش أي تبديل المصفوفة بقت مرتبة — اخرج فوراً' }
          ],
          output: '1 2 39 67'
        },
        notebook: {
          title: 'Bubble Sort Optimization:',
          lines: [
            { en: 'swapped flag gives O(n) best-case performance.', ar: 'متغير swapped بيحقق أفضل حالة O(n).' }
          ]
        }
      },
      {
        num: 24,
        title: 'مخرجات برنامج Bubble Sort (OUTPUT)',
        enTitle: 'OUTPUT — Bubble Sort',
        explanation: [
          'شاشة المخرجات النهائية لبرنامج `Bubble Sort` بعد ترتيب المصفوفة.'
        ],
        notebook: {
          title: 'Bubble Sort Output:',
          lines: [
            { en: 'Confirm sorted output.', ar: 'تأكد من طباعة العناصر مرتبة.' }
          ]
        }
      },
      {
        num: 25,
        title: 'فاصل: مقارنة بين Selection Sort و Insertion Sort',
        enTitle: 'Comparison: Selection vs Insertion Sort',
        explanation: [
          'الفاصل ده بينقلنا لمقارنة عملية بين خوارزميتين `O(n²)` مهمين جداً في الامتحان: **Selection Sort** و**Insertion Sort**.'
        ],
        notebook: {
          title: 'Selection vs Insertion:',
          lines: [
            { en: 'Comparison of swap count, behavior on sorted data, and method.', ar: 'مقارنة عدد التبديلات، الأداء على شبه المرتب، وطريقة العمل.' }
          ]
        }
      },
      {
        num: 26,
        title: 'جدول المقارنة بين Selection و Insertion Sort',
        enTitle: 'Selection vs Insertion Comparison Table',
        explanation: [
          'السلايد في الـ PDF صورة جدول مقارنة؛ وده ملخص الفروق الجوهرية اللي بتيجي في الامتحان:'
        ],
        points: [
          { term: 'Selection Sort', desc: 'بتختار الأصغر وتبدله مرة واحدة في الدورة (**عدد swaps قليل: `O(n)`**)، لكنها دايماً بتعمل نفس المقارنات حتى لو المصفوفة مرتبة (`O(n²)`).' },
          { term: 'Insertion Sort', desc: 'بتسحب العنصر وتزيح ما قبله لإدراجه في مكانه؛ **أداؤها `O(n)` لو المصفوفة مرتبة أصلاً**، لكن بتعمل إزاحات كتير لو معكوسة.' }
        ],
        notebook: {
          title: 'Selection vs Insertion Summary:',
          lines: [
            { en: 'Nearly sorted => Insertion wins O(n). Expensive swaps => Selection wins.', ar: 'شبه مرتب: Insertion. تبديل مكلف: Selection.' }
          ]
        }
      },
      {
        num: 27,
        title: 'مخطط عمل Selection Sort',
        enTitle: 'Working of selection sort',
        explanation: [
          'رسمة تلخص إزاي `Selection Sort` بتفحص باقي المصفوفة عشان تجيب أصغر عنصر وتبدله مع أول موضع غير مرتب.'
        ],
        notebook: {
          title: 'Selection Sort Flow:',
          lines: [
            { en: 'Scan unsorted -> pick min -> swap with start of unsorted.', ar: 'افحص غير المرتب ← اختر الأصغر ← بدّل مع بدايته.' }
          ]
        }
      },
      {
        num: 28,
        title: 'مخطط عمل Insertion Sort',
        enTitle: 'Working of insertion sort',
        explanation: [
          'رسمة تلخص إزاي `Insertion Sort` بتاخد أول عنصر من الجزء غير المرتب وتدرجه في مكانه المناسب جوه الجزء المرتب.'
        ],
        notebook: {
          title: 'Insertion Sort Flow:',
          lines: [
            { en: 'Take next element -> shift larger items right -> insert.', ar: 'خذ التالي ← أزح الأكبر يميناً ← أدرج.' }
          ]
        }
      },
      {
        num: 29,
        title: 'الترتيب بالدمج (Merge Sort — Divide & Conquer)',
        enTitle: '9.5 Merge Sort',
        explanation: [
          'ندخل دلوقتي في خوارزميات `O(n log n)` السريعة! الـ **Merge Sort** مبنية على مبدأ **فرّق تسد (`Divide and Conquer`)** بثلاث مراحل ثابتة.'
        ],
        points: [
          { term: 'The Merge Sort is a sorting algorithm that is based on the Divide and Conquer paradigm. In this algorithm, the array is initially divided into two equal halves and then they are combined in a sorted manner.', desc: 'خوارزمية ترتيب مبنية على **Divide and Conquer**: بتقسم المصفوفة نصين متساويين وبعدين تدمجهم تاني بشكل مرتب.' },
          { term: 'Divide: means partitioning the n-element array to be sorted into two sub-arrays of n/2 elements.', desc: '**1. Divide (تقسيم):** تقسيم المصفوفة اللي فيها `n` عنصر إلى مصفوفتين فرعيتين كل واحدة طولها `n/2`.' },
          { term: 'Conquer: means sorting the two sub-arrays recursively using merge sort.', desc: '**2. Conquer (حل بالتكرار):** ترتيب كل نصف منهما بشكل عودي (`recursively`) باستخدام نفس الـ Merge Sort.' },
          { term: 'Combine: means merging the two sorted sub-arrays of size n/2 to produce the sorted array of n elements.', desc: '**3. Combine (دمج):** دمج النصفين المرتبين عشان يطلعلك مصفوفة واحدة مرتبة حجمها `n`.' }
        ],
        notebook: {
          title: '9.5 Merge Sort (D&C):',
          lines: [
            { en: 'Divide (split in half) -> Conquer (sort recursively) -> Combine (merge sorted halves).', ar: 'تقسيم لنصفين ← ترتيب عودي ← دمج مرتب.' }
          ]
        }
      },
      {
        num: 30,
        title: 'الفكرتان الأساسيتان لتحسين أداء Merge Sort',
        enTitle: 'Merge Sort — Two Main Concepts',
        explanation: [
          'ليه الـ Merge Sort أسرع بكتير من `O(n²)`؟ عشان السلايد بتوضح فكرتين هندسيتين أساسيتين:'
        ],
        points: [
          { term: 'A smaller list takes fewer steps and thus less time to sort than a large list.', desc: '1. القائمة الصغيرة بتاخد خطوات أقل ووقت أقل بكتير عشان تترتب مقارنة بقائمة ضخمة.' },
          { term: 'As number of steps is relatively less, thus less time is needed to create a sorted list from two sorted lists rather than creating it using two unsorted lists.', desc: '2. دمج قائمتين **مرتبتين أصلاً** في قائمة واحدة مرتبة بياخد خطوات قليلة جداً (مقارنة بمحاولة ترتيب قائمتين غير مرتبتين).' }
        ],
        notebook: {
          title: 'Why Merge Sort is Fast:',
          lines: [
            { en: '1. Small lists are easier/faster to sort. 2. Merging two sorted lists is linear and fast.', ar: 'القوائم الصغيرة أسرع، ودمج قائمتين مرتبتين خطي وسريع.' }
          ]
        }
      },
      {
        num: 31,
        title: 'التعقيد الزمني لخوارزمية Merge Sort',
        enTitle: 'Merge Sort Algorithm & Time Complexity',
        explanation: [
          'ميزة Merge Sort الكبرى إن أداؤها **ثابت ومضمون** في كل الحالات (أفضل، متوسط، أسوأ)!'
        ],
        points: [
          { term: 'TIME COMPLEXITY: The running time of Merge Sort in the average case and the worst case can be given as O(n log n).', desc: 'التعقيد الزمني لـ Merge Sort هو **`O(n log n)`** في المتوسط وأسوأ حالة (وكمان في أفضل حالة).' }
        ],
        notebook: {
          title: 'Merge Sort Complexity:',
          lines: [
            { en: 'Time: O(n log n) always. Extra Space: O(n).', ar: 'الزمن دائماً O(n log n)، وتحتاج مساحة إضافية O(n).' }
          ]
        }
      },
      {
        num: 32,
        title: 'الترتيب السريع (Quick Sort) وطرق اختيار المحور (Pivot)',
        enTitle: '9.6 QUICK SORT',
        explanation: [
          'الـ **Quick Sort** هي كمان **Divide and Conquer**، لكن بدل ما تقسم من النص دايماً، بتختار عنصر محوري اسمه **`Pivot`** وتوزّع العناصر الأصغر قبله والأكبر بعده.'
        ],
        points: [
          { term: 'Quick sort is a divide and conquer sorting algorithm.', desc: 'خوارزمية ترتيب سريعة مبنية على مبدأ Divide and Conquer.' },
          { term: 'Picks an element as a pivot. Different versions pick pivot in different ways:', desc: 'الفكرة المحورية هي اختيار عنصر **Pivot**، وليها 4 طرق شائعة:' },
          { term: 'Pick the first element as a pivot.', desc: '1. اختيار أول عنصر كـ Pivot.' },
          { term: 'Pick the last element as a pivot.', desc: '2. اختيار آخر عنصر كـ Pivot.' },
          { term: 'Pick a random element as a pivot.', desc: '3. اختيار عنصر عشوائي كـ Pivot (لتقليل احتمال أسوأ حالة).' },
          { term: 'Pick median as the pivot.', desc: '4. اختيار الوسيط (`median`) كـ Pivot (أفضل تقسيم متوازن).' }
        ],
        notebook: {
          title: '9.6 Quick Sort Pivot:',
          lines: [
            { en: 'Pivot choices: first, last, random, or median element.', ar: 'طرق اختيار Pivot: الأول، الأخير، عشوائي، أو الوسيط.' }
          ]
        }
      },
      {
        num: 33,
        title: 'مثال Quick Sort — اختيار المحور الأول',
        enTitle: 'QUICK SORT Example (Step 1)',
        explanation: [
          'بداية تتبع المثال المرسوم على السلايد:'
        ],
        points: [
          { term: 'Let’s consider the leftmost element as pivot. So, in this case, a[left] = 24, a[right] = 27 and a[pivot] = 24.', desc: 'في المثال اخترنا أقصى عنصر على الشمال كـ Pivot: يعني `a[left] = 24`، و`a[right] = 27`، و**`a[pivot] = 24`**.' }
        ],
        notebook: {
          title: 'Quick Sort Example Start:',
          lines: [
            { en: 'Choose leftmost element: pivot = 24, left = 24, right = 27.', ar: 'اختيار أول عنصر يساراً pivot = 24.' }
          ]
        }
      },
      {
        num: 34,
        title: 'مثال Quick Sort — وضع الـ Pivot في مكانه الصحيح',
        enTitle: 'QUICK SORT Example (Partitioning)',
        explanation: [
          'دي أهم خاصية في **Partitioning** جوه Quick Sort:'
        ],
        points: [
          { term: 'Then pivot must be in its right place where all elements before pivot must be less than it and all elements after pivot must be greater than it.', desc: 'بعد عملية التقسيم (`Partition`)، الـ Pivot بيستقر في مكانه النهائي بالظبط: **كل اللي قبله أصغر منه** و**كل اللي بعده أكبر منه**.' },
          { term: 'Elements that are right side of element 24 are greater than it, and the elements that are left side of element 24 are smaller than it.', desc: 'في المثال: كل العناصر اللي على يمين `24` أكبر من `24`، وكل اللي على شمالها أصغر منها.' }
        ],
        notebook: {
          title: 'Partition Property:',
          lines: [
            { en: 'After partition: [ < pivot ] pivot [ > pivot ].', ar: 'بعد التقسيم: الأصغر يساراً والأكبر يميناً.' }
          ]
        }
      },
      {
        num: 35,
        title: 'مثال Quick Sort — تكرار العملية على الأجزاء الفرعية',
        enTitle: 'QUICK SORT Example (Recursion)',
        explanation: [
          'بعد ما `24` استقر في مكانه النهائي، بنكرر نفس عملية التقسيم على الجزء اللي على شماله والجزء اللي على يمينه لحد ما كل المصفوفة تترتب بالكامل.'
        ],
        points: [
          { term: 'Repeat process with each subarray.', desc: 'تطبيق Quick Sort بشكل عودي (`recursively`) على المصفوفة الفرعية اليسرى واليمنى.' },
          { term: 'After sorting gets done, the array will be completely sorted.', desc: 'لما كل جزء فرعي يخلص، بتكون المصفوفة كلها اترتبت `in-place` بدون ما نحتاج مصفوفة مساعدة كبيرة زي Merge Sort.' }
        ],
        notebook: {
          title: 'Quick Sort Recursion:',
          lines: [
            { en: 'Apply partition recursively to left and right subarrays.', ar: 'كرر التقسيم عودياً على النصفين.' }
          ]
        }
      },
      {
        num: 36,
        title: 'التعقيد الزمني لخوارزمية Quick Sort',
        enTitle: 'Quicksort complexity',
        explanation: [
          'صورة جدول التعقيد لـ Quick Sort على السلايد. احفظ التلات حالات كويس جداً لأنها بتيجي مقارنة مع Merge Sort:'
        ],
        complexity: {
          items: [
            { op: 'Best Case', time: 'O(n log n)', space: 'O(log n)' },
            { op: 'Average Case', time: 'O(n log n)', space: 'O(log n)' },
            { op: 'Worst Case (bad pivot / already sorted)', time: 'O(n²)', space: 'O(n)' }
          ],
          note: 'أسوأ حالة بتحصل لو كل مرة الـ Pivot يكون أصغر أو أكبر عنصر (تقسيم غير متوازن).'
        },
        notebook: {
          title: 'Quick Sort Complexity:',
          lines: [
            { en: 'Best/Avg: O(n log n) | Worst: O(n²).', ar: 'الأفضل والمتوسط O(n log n)، الأسوأ O(n²).' }
          ]
        }
      },
      {
        num: 37,
        title: 'الترتيب الأساسي (Radix Sort)',
        enTitle: '9.7 RADIX SORT',
        explanation: [
          'الـ **Radix Sort** مختلفة عن كل اللي فات: مش بتقارن رقمين ببعض! هي بترتب الأرقام خانة بخانة (آحاد ← عشرات ← مئات) باستخدام **صناديق (`buckets`)** من 0 لـ 9.'
        ],
        points: [
          { term: 'Radix sort is a linear sorting algorithm, also known as bucket sort.', desc: 'خوارزمية ترتيب **خطية** (`non-comparison`) وبتُعرف هنا أيضاً بـ bucket sort لأنها بتوزع الأرقام على 10 صناديق (0–9).' },
          { term: 'It is a stable sort because it maintains the relative order of elements with equal values.', desc: 'هي خوارزمية **مستقرة (`stable`)** لأنها بتحافظ على الترتيب النسبي الأصلي للعناصر اللي ليها نفس القيمة في الخانة.' }
        ],
        notebook: {
          title: '9.7 Radix Sort:',
          lines: [
            { en: 'Linear non-comparison sort (buckets 0..9). Stable sort.', ar: 'ترتيب خطي غير مقارن ومستقر.' }
          ]
        }
      },
      {
        num: 38,
        title: 'مثال Radix Sort — الدورة الأولى (خانة الآحاد)',
        enTitle: 'Radix Sort Pass 1 (Ones Place)',
        explanation: [
          'القائمة المطلوب ترتيبها في السلايد: **`345, 654, 924, 123, 567, 472, 555, 808, 911`**.'
        ],
        points: [
          { term: 'Sort the numbers: (345, 654, 924, 123, 567, 472, 555, 808, 911)', desc: '9 أرقام كل واحد من 3 خانات (يعني هنحتاج **3 passes**: آحاد، عشرات، مئات).' },
          { term: '1: In the first pass, the numbers are sorted according to the digit at ones place.', desc: 'في الدورة الأولى بنحط كل رقم في الصندوق الموافق لخانة **الآحاد**: مثلاً `911` في 1، `472` في 2، `123` في 3، `654, 924` في 4، `345, 555` في 5، `567` في 7، `808` في 8.' }
        ],
        notebook: {
          title: 'Radix Pass 1 (Ones):',
          lines: [
            { en: 'Group numbers into buckets 0..9 by their ones digit.', ar: 'توزيع الأرقام على الصناديق حسب رقم الآحاد.' }
          ]
        }
      },
      {
        num: 39,
        title: 'مثال Radix Sort — الدورة الثانية (خانة العشرات)',
        enTitle: 'Radix Sort Pass 2 (Tens Place)',
        explanation: [
          'بنجمع الأرقام بالترتيب من صندوق 0 لحد صندوق 9 ونبدأ بيها الدورة التانية:'
        ],
        points: [
          { term: 'After this pass, the numbers are collected bucket by bucket. The new list thus formed is used as an input for the next pass.', desc: 'الأرقام بتتجمع بالترتيب صندوق ورا صندوق عشان تدخل كمدخل للدورة اللي بعدها (ومحافظة على ترتيب الدورة الأولى).' },
          { term: 'In the second pass, the numbers are sorted according to the digit at the tens place.', desc: 'في الدورة التانية بنوزّع الأرقام حسب خانة **العشرات**: `808` في 0، `911` في 1، `123, 924` في 2، `345` في 4، `654, 555` في 5، `567` في 6، `472` في 7.' }
        ],
        notebook: {
          title: 'Radix Pass 2 (Tens):',
          lines: [
            { en: 'Collect buckets 0..9 -> re-distribute by tens digit.', ar: 'جمع الصناديق ثم إعادة التوزيع حسب رقم العشرات.' }
          ]
        }
      },
      {
        num: 40,
        title: 'مثال Radix Sort — الدورة الثالثة (خانة المئات) والناتج النهائي',
        enTitle: 'Radix Sort Pass 3 (Hundreds Place)',
        explanation: [
          'آخر دورة لأن أكبر رقم مكون من 3 خانات:'
        ],
        points: [
          { term: '3: In the third pass, the numbers are sorted according to the digit at the hundreds place.', desc: 'في الدورة التالتة بنوزّع الأرقام حسب خانة **المئات** (`1` لحد `9`).' },
          { term: 'After the third pass, the list can be given as: 123, 345, 472, 555, 567, 654, 808, 911, 924.', desc: 'بعد جمع الصناديق في الدورة التالتة بتطلع القائمة مرتبة بالكامل: **`123, 345, 472, 555, 567, 654, 808, 911, 924`**.' }
        ],
        notebook: {
          title: 'Radix Pass 3 (Final):',
          lines: [
            { en: 'Final sorted list: 123, 345, 472, 555, 567, 654, 808, 911, 924.', ar: 'الناتج النهائي بعد فرز المئات مرتب تصاعدياً بالكامل.' }
          ]
        }
      },
      {
        num: 41,
        title: 'مميزات وعيوب Radix Sort',
        enTitle: 'Advantages and disadvantages of Radix Sort',
        explanation: [
          'السلايد دي غالباً بتيجي سؤال مقالي أو صح وغلط في الامتحان، فاحفظ المميزات والعيوب نقطة بنقطة:'
        ],
        points: [
          { term: 'Advantage 1: Fast when the keys are short, i.e. when the array element range is small.', desc: 'سريع جداً لما المفاتيح تكون قصيرة (عدد خانات قليل) ومدى القيم صغير.' },
          { term: 'Advantage 2: Used in suffix arrays construction algorithms such as Manber\'s and the DC3 algorithm.', desc: 'بيُستخدم في خوارزميات بناء `suffix arrays` (زي Manber و DC3).' },
          { term: 'Advantage 3: Radix Sort is a stable sort because it maintains the relative order of elements with equal values.', desc: 'ترتيب **مستقر (`stable`)** بيحافظ على الترتيب الأصلي للقيم المتساوية.' },
          { term: 'Disadvantage 1: Less flexible than other sorts because it is based on digits or letters. For each different type of data, it must be rewritten.', desc: 'أقل مرونة لأنه معتمد على خانات/حروف معينة؛ لو غيرت نوع البيانات لازم تعيد كتابته.' },
          { term: 'Disadvantage 2: Radix sort has a higher constant than other sorting algorithms.', desc: 'ثابت الزمن (`constant factor`) بتاعه أكبر من خوارزميات الترتيب الأخرى.' },
          { term: 'Disadvantage 3: It takes up more space than Quicksort, which is used for in-place sorting.', desc: 'بيستهلك مساحة ذاكرة أكبر من Quick Sort اللي بيرتب في نفس المكان (`in-place`).' },
          { term: 'Disadvantage 4: May be slower than merge sort and Quicksort if operations (sub-insert lists, delete functions, isolating digits) are inefficient.', desc: 'ممكن يكون أبطأ من Merge أو Quick لو عمليات إدارة القوائم الفرعية وعزل الخانات مش مكتوبة بكفاءة.' }
        ],
        notebook: {
          title: 'Radix Pros & Cons:',
          lines: [
            { en: 'Pros: fast for short keys, stable, used in suffix arrays.', ar: 'المميزات: سريع للمفاتيح القصيرة ومستقر.' },
            { en: 'Cons: less flexible, higher constant, more space than Quicksort.', ar: 'العيوب: أقل مرونة ويستهلك ذاكرة إضافية.' }
          ]
        }
      },
      {
        num: 42,
        title: 'الترتيب بالكومة (Heap Sort)',
        enTitle: '9.8 HEAP SORT',
        explanation: [
          'الـ **Heap** هي شجرة ثنائية خاصة بتخزن أزواج `(key, element)` في العقد بتاعتها، وليها استخدامين رئيسيين في الـ Data Structures:'
        ],
        points: [
          { term: 'Is a binary tree that stores key-element pairs at its nodes.', desc: 'شجرة ثنائية كاملة تخزن القيم وفق خاصية الـ Heap (Min-Heap أو Max-Heap).' },
          { term: '1- Implementing a special kind of queue, called a priority queue.', desc: 'الاستخدام 1: بناء طابور الأولوية (**Priority Queue**).' },
          { term: '2- Heap sort uses the heap data structure to sort values in the same way as tree sort used a binary search tree.', desc: 'الاستخدام 2: **Heap Sort** بترتب القيم باستخدام هيكل الـ Heap زي ما Tree Sort بتستخدم BST.' }
        ],
        notebook: {
          title: '9.8 Heap Sort:',
          lines: [
            { en: 'Two main uses of heap: (1) Priority Queue (2) Heap Sort.', ar: 'استخداما Heap: طابور الأولوية والترتيب بالكومة.' }
          ]
        }
      },
      {
        num: 43,
        title: 'أهمية ومميزات Heap Sort (4 نقاط أساسية)',
        enTitle: 'Importance of the heap',
        explanation: [
          'السلايد بتلخص 4 أسباب بتخلي الـ **Heap Sort** من أقوى خوارزميات الترتيب عملياً:'
        ],
        points: [
          { term: '1- Efficiency: Time required to perform Heap sort increases logarithmically — suitable for huge lists.', desc: '1. **الكفاءة:** وقت التنفيذ `O(n log n)`، ممتاز جداً مع القوائم الضخمة.' },
          { term: '2- Memory Usage: Can be implemented as an in-place sorting algorithm (minimal extra memory).', desc: '2. **استهلاك الذاكرة:** بتترتب **in-place** (`O(1)` ذاكرة إضافية) بدون ما تحتاج مصفوفة تانية.' },
          { term: '3- Simplicity: Does not use advanced concepts such as recursion (iterative version is easy to implement).', desc: '3. **البساطة:** متقدر تنفذها بدون recursion معقد.' },
          { term: '4- Consistency: Performs equally well in the best, average, and worst cases.', desc: '4. **الثبات (Consistency):** أداؤها واحد **`O(n log n)`** في أفضل، متوسط، وأسوأ حالة (مفيش مفاجآت `O(n²)` زي Quick Sort!).' }
        ],
        notebook: {
          title: 'Why Heap Sort Matters:',
          lines: [
            { en: 'Efficiency O(n log n), In-place O(1) space, No recursion needed, Consistent across all cases.', ar: 'كفاءة عالية، في نفس المكان، بدون recursion، وأداء ثابت في كل الحالات.' }
          ]
        }
      },
      {
        num: 44,
        title: 'ترتيب شِل (Shell Sort — تعريفه)',
        enTitle: '9.9 Shell sort',
        explanation: [
          'مشكلة `Insertion Sort` إنه بيحرك العنصر **خطوة واحدة بس** كل مرة؛ لو عنصر صغير في آخر المصفوفة لازم يمشي `n` خطوة عشان يوصل للبداية. **Shell Sort** بتحل المشكلة دي!'
        ],
        points: [
          { term: 'Definition: Shell sort is another form of the Insertion Sort algorithm.', desc: 'تعتبر صورة مطوّرة من خوارزمية `Insertion Sort`.' },
          { term: 'In insertion sort, we move elements one position forward only; if an element needs to move further, it moves multiple steps.', desc: 'في Insertion العادية بنحرك العنصر خانة واحدة بس كل مرة، فلو مكانه بعيد بياخد خطوات كتير.' },
          { term: 'The shell sort algorithm is intended to allow an exchange with remote objects.', desc: 'هدف Shell Sort إنها تسمح **بتبادل العناصر البعيدة** عن بعضها (`remote exchange`) بفضل فجوة (`gap = h`).' }
        ],
        notebook: {
          title: '9.9 Shell Sort:',
          lines: [
            { en: 'Generalized Insertion Sort allowing exchanges across a gap h.', ar: 'تطوير لـ Insertion Sort يسمح بتبادل العناصر البعيدة بمسافة h.' }
          ]
        }
      },
      {
        num: 45,
        title: 'كيف تعمل فجوة h في Shell Sort (h-sorted)',
        enTitle: 'Shell sort — Gap h',
        explanation: [
          'آلية العمل بتعتمد على تقليل الفجوة `h` تدريجياً لحد ما نوصل لـ `h = 1` (ساعتها بتبقى Insertion Sort عادية بس على مصفوفة شبه مرتبة أصلاً فبتخلص بسرعة جداً!).'
        ],
        points: [
          { term: 'The shell algorithm sorts the array for a large value of h,', desc: 'بتبدأ بترتيب المصفوفة باستخدام فجوة كبيرة **`h`**.' },
          { term: 'then continues to shrink the value of h until it reaches 1.', desc: 'بتفضل تصغّر قيمة `h` تدريجياً لحد ما توصل إلى **`1`**.' },
          { term: 'An array is called h-sorted if all sub-arrays of each element h are sorted.', desc: 'المصفوفة بتتسمى **`h-sorted`** لو كل المصفوفات الفرعية المفصولة بمسافة `h` مترتبة.' }
        ],
        notebook: {
          title: 'h-sorted Array:',
          lines: [
            { en: 'Start with large h -> shrink h down to 1 (final Insertion Sort pass).', ar: 'ابدأ بفجوة h كبيرة وصغرها تدريجياً حتى 1.' }
          ]
        }
      },
      {
        num: 46,
        title: 'الترتيب بالشجرة (Tree Sort)',
        enTitle: '9.10 TREE SORT',
        explanation: [
          'الـ **Tree Sort** بتستغل خاصية الـ **Binary Search Tree (`BST`)** اللي بتقول إن traversal **`In-order`** دايماً بيطلع العناصر مرتبة تصاعدياً!'
        ],
        points: [
          { term: 'Definition: A tree sort is a sorting algorithm that sorts numbers by making use of the properties of binary search tree.', desc: 'خوارزمية ترتيب بتستفيد من خصائص شجرة البحث الثنائية (`BST`).' },
          { term: 'The algorithm first builds a binary search tree using the numbers to be sorted and then does an in-order traversal so that the numbers are retrieved in a sorted order.', desc: 'بتشتغل في خطوتين: **1)** ابني `BST` من الأرقام، **2)** اعمل **`In-order Traversal`** (Left → Root → Right) فالأرقام تطلع مرتبة جاهزة!' }
        ],
        notebook: {
          title: '9.10 Tree Sort:',
          lines: [
            { en: 'Step 1: Build BST. Step 2: In-order traversal yields sorted order.', ar: 'ابني BST ثم نفّذ In-order traversal.' }
          ]
        }
      },
      {
        num: 47,
        title: 'التعقيد الزمني لخوارزمية Tree Sort',
        enTitle: 'Complexity of Tree Sort Algorithm',
        explanation: [
          'لاحظ الفرق الضخم بين أفضل حالة (شجرة متوازنة) وأسوأ حالة (شجرة مائلة/غير متوازنة لو الأرقام داخلة مرتبة أصلاً):'
        ],
        points: [
          { term: 'Best Case: Inserting takes O(log n), so building BST of n numbers takes O(n log n).', desc: 'أفضل حالة: إدراج عنصر `O(log n)` ⇒ بناء شجرة من `n` عنصر **`O(n log n)`**.' },
          { term: 'Traversal takes O(n). Total = O(n log n) + O(n) = O(n log n).', desc: 'والـ In-order traversal بياخد `O(n)` ⇒ الإجمالي **`O(n log n)`**.' },
          { term: 'Worst Case: Occurs with an unbalanced BST (e.g., when numbers are already sorted). Building takes O(n²).', desc: 'أسوأ حالة: لو الشجرة **غير متوازنة** (لما الأرقام تيجي مرتبة أصلاً) ⇒ بناء الشجرة **`O(n²)`**.' },
          { term: 'Total Worst Case = O(n²) + O(n) = O(n²). Can be improved using a self-balancing BST.', desc: 'الإجمالي **`O(n²)`**؛ وممكن نحسّن أسوأ حالة ترجع `O(n log n)` لو استخدمنا شجرة متوازنة تلقائياً (**self-balancing BST** زي AVL).' }
        ],
        notebook: {
          title: 'Tree Sort Complexity:',
          lines: [
            { en: 'Best: O(n log n) | Worst (unbalanced): O(n²) — fix with self-balancing BST.', ar: 'الأفضل O(n log n)، الأسوأ O(n²) عند عدم التوازن.' }
          ]
        }
      },
      {
        num: 48,
        title: 'المقارنة الشاملة بين خوارزميات الترتيب',
        enTitle: '9.11 Comparison Of Sorting Algorithms',
        explanation: [
          'ملخص الجدول الكامل اللي في السلايد للمقارنة بين كل الخوارزميات في المتوسط وأسوأ حالة (احفظه للمراجعة السريعة قبل الامتحان):'
        ],
        complexity: {
          items: [
            { op: 'Insertion / Selection / Bubble', time: 'Avg: O(n²)', space: 'Worst: O(n²)' },
            { op: 'Merge Sort', time: 'Avg: O(n log n)', space: 'Worst: O(n log n)' },
            { op: 'Heap Sort', time: 'Avg: O(n log n)', space: 'Worst: O(n log n)' },
            { op: 'Quick Sort', time: 'Avg: O(n log n)', space: 'Worst: O(n²)' },
            { op: 'Tree Sort', time: 'Avg: O(n log n)', space: 'Worst: O(n²)' },
            { op: 'Radix Sort (k digits)', time: 'O(nk)', space: 'O(n + k)' }
          ],
          note: 'Quick و Tree بيقعوا لـ O(n²) في أسوأ حالة، بينما Merge و Heap ثابتين عند O(n log n).'
        },
        notebook: {
          title: 'Sorting Comparison Cheat Sheet:',
          lines: [
            { en: 'Always O(n log n): Merge & Heap. Avg O(n log n), Worst O(n²): Quick & Tree.', ar: 'ثابت O(n log n): Merge و Heap. قد يسوء لـ O(n²): Quick و Tree.' }
          ]
        }
      },
      {
        num: 49,
        title: 'الترتيب الخارجي (External Sorting)',
        enTitle: '9.12 External Sorting',
        explanation: [
          'كل الخوارزميات اللي فوق اسمها `Internal Sorting` (بتفترض البيانات كلها قاعدة جوه الرام). طب لو عندك ملف حجمه 100 جيجا والرام 8 جيجا؟ هنا بنستخدم **External Sorting**.'
        ],
        points: [
          { term: 'External sorting is a sorting technique that can handle massive amounts of data.', desc: 'تقنية ترتيب للتعامل مع كميات بيانات **ضخمة جداً**.' },
          { term: 'It is usually applied when the data being sorted does not fit into the main memory (RAM).', desc: 'بتُطبق لما البيانات تكون أكبر من سعة الذاكرة الرئيسية (**RAM**).' },
          { term: 'Therefore, a slower memory (usually a magnetic disk or magnetic tape) needs to be used.', desc: 'فبنضطر نستخدم ذاكرة أبطأ بس مساحتها كبيرة (زي **القرص الصلب / Hard Disk** أو الأشرطة المغناطيسية).' }
        ],
        notebook: {
          title: '9.12 External Sorting:',
          lines: [
            { en: 'Used when data does not fit in RAM -> uses disk storage.', ar: 'يُستخدم عندما تتجاوز البيانات حجم الرام ويستعين بالقرص.' }
          ]
        }
      },
      {
        num: 50,
        title: 'رسمة توضيحية للـ External Merge Sort',
        enTitle: 'External Merge Sort Visualization',
        explanation: [
          'الصورة بتوضح تقسيم الملف الضخم من الهارد إلى أجزاء صغيرة (**runs / chunks**) قد الرام، ترتيب كل جزء جوه الرام، حفظهم، وبعدين دمجهم (`merge`) في ملف نهائي مرتب.'
        ],
        notebook: {
          title: 'External Merge Sort Flow:',
          lines: [
            { en: 'Split huge file into RAM-sized chunks -> sort each -> merge back.', ar: 'تقسيم لأجزاء تناسب الرام ← ترتيب كل جزء ← دمج نهائي.' }
          ]
        }
      },
      {
        num: 51,
        title: 'خوارزمية Generalized External Merge Sort',
        enTitle: 'Generalized External Merge Sort Algorithm',
        explanation: [
          'تفاصيل الحسابات والـ buffers لما نرتب ملف أكبر من الرام بعدة أضعاف (`K`):'
        ],
        points: [
          { term: 'If the amount of data exceeds available memory by a factor of K, then K chunks (K run lists) are created, sorted, and a K-way merge is performed.', desc: 'لو البيانات أكبر من الرام بمقدار **`K` ضعف**، بنقسمها إلى **`K` أجزاء (`K run lists`)**، نرتب كل جزء لوحده، وبعدين نعمل **`K-way merge`**.' },
          { term: 'If RAM available is X, there will be K input buffers and 1 output buffer.', desc: 'بنقسم الرام المتاحة `X` إلى **`K` input buffers** (عشان نقرأ من كل جزء) و**`1` output buffer** (عشان نكتب الناتج المرتب للهارد).' },
          { term: 'If the ratio is particularly large, multi-pass sorting is used (merge first half, merge second half, then merge the two).', desc: 'لو النسبة ضخمة جداً، بنستخدم **multi-pass sorting**: ندمج النص الأول، وبعدين النص التاني، وفي الآخر ندمج الاتنين مع بعض.' },
          { term: 'Exact number of passes depends on: (1) Size of data vs available RAM, (2) Physical disk characteristics (transfer rate, seek time, etc.).', desc: 'عدد المرات (`passes`) بيعتمد على عاملين: **1)** حجم البيانات مقارنة بالرام المتاحة، **2)** خصائص الهارد الفيزيائية (سرعة النقل و`seek time`).' }
        ],
        notebook: {
          title: 'Generalized External Merge Sort:',
          lines: [
            { en: 'K chunks -> K input buffers + 1 output buffer -> K-way merge (multi-pass if huge).', ar: 'K أجزاء ← K مدخل + 1 مخرج ← دمج متعدد المسارات.' }
          ]
        }
      },
      {
        num: 52,
        title: 'ختام المحاضرة التاسعة (Thanks)',
        enTitle: 'Thanks — Lecture 9 Complete',
        explanation: [
          'كده غطينا المحاضرة التاسعة بالكامل من `Insertion Sort` لحد `External Merge Sort`. ركّز قبل الامتحان على 3 حاجات مضمونة: جدول التعقيدات (`O(n²)` vs `O(n log n)`)، شرط الـ `while` التنازلي في كود `Insertion Sort` (سلايد 8)، وخطوات `Radix Sort`.'
        ],
        notebook: {
          title: 'Lecture 9 Exam Checklist:',
          lines: [
            { en: 'Focus on: complexities table, descending Insertion Sort condition, Radix passes.', ar: 'راجع: جدول التعقيد، شرط < التنازلي في Insertion، دورات Radix.' }
          ]
        }
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
