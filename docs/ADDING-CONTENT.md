# إزاي تضيف محتوى للموقع

كل محتوى الموقع موجود في ملفات بيانات، ومفيش لازمة تفتح ملفات الشكل أو الكود علشان تضيف حاجة.

| عايز تضيف | الملف |
|---|---|
| ملف محاضرة أو فيديو أو مادة كاملة | `js/data/courses-data.js` |
| شرح تفاعلي سلايد بسلايد | `study/cg/data/` أو `study/ds/data/` |
| كويز أو امتحان سابق | `study/cg/data/` أو `study/ds/` |
| ملخص | `study/cg/data/summaries.js` |
| كروت تاب «الشرح التفاعلي» وتاب «الكويزات والامتحانات» | `js/data/course-power-data.js` |
| شرح محاضرة في كتابة التقارير | `study/rw/data/` |
| اسم المادة وألوانها ورسمة كارتها، والتابات اللي بتظهر فيها | `js/data/course-settings.js` |
| خبر في «آخر الإضافات» | `js/data/notifications.js` |
| خطوات «دليل المذاكرة» في الجرافيكس | `js/data/study-guide.js` |
| الجدول | `js/data/schedule-data.js` |

## بعد أي إضافة

```powershell
npm run build            # يحدّث الملفات المولّدة، ومنها أسئلة الامتحان التدريبي
npm run content:accept   # يعتمد الشرح والأسئلة والصور بشكلها الجديد
npm run validate         # يراجع كل الروابط والأسئلة والملفات
npm test
npm start                # افتح http://127.0.0.1:8765/ وشوف بعينك
```

- `npm run validate` بيقولك بالاسم لو فيه رابط لملف مش موجود، أو سؤال من غير إجابة صحيحة، أو صورة سلايد ناقصة.
- `npm test` بيقارن الشرح والأسئلة والصور بآخر نسخة معتمدة، علشان مفيش حرف يتغير بالغلط. لو التغيير مقصود، اعتمده بـ `npm run content:accept`.

## قاعدة مهمة: الـ `id` مبيتغيرش

الـ `id` بتاع المحاضرة أو الكويز أو السؤال هو اللي بيربط تقدّم الطالب وإجاباته المحفوظة. ممكن تغيّر العنوان والترتيب براحتك، لكن الـ `id` القديم يفضل زي ما هو وميتاخدش لحاجة تانية. مثال: محاضرة Trees في هياكل البيانات `id` بتاعها 7 مع إنها بقت المحاضرة 6.

## 1. ملف محاضرة

في `js/data/courses-data.js`، جوه `lectures` بتاعة المادة:

```js
{
  "id": 6,
  "chapter": "Chapter 6",
  "title": "Trees and Binary Search Trees",
  "arabicTitle": "الأشجار وأشجار البحث الثنائية",
  "doctor": "د. أحمد صلاح",
  "doctorNote": "B2 • B3",
  "week": 6,
  "date": "المحاضرة السادسة",
  "fileType": "pdf",
  "pages": 68,
  "size": "Google Drive PDF",
  "pdfUrl": "https://drive.google.com/file/d/FILE_ID/preview",
  "drivePreviewUrl": "https://drive.google.com/file/d/FILE_ID/preview",
  "driveViewUrl": "https://drive.google.com/file/d/FILE_ID/view",
  "driveDownloadUrl": "https://drive.google.com/uc?export=download&id=FILE_ID",
  "topics": ["Binary Trees", "Traversals"],
  "notes": ""
}
```

- في صفحة المادة بيظهر `date` و`title`، ولما الطالب يفتح الكارت بيظهر `arabicTitle` ونوع الملف وعدد الصفحات والتحميل، ومعاهم كل شرح وفيديو وكويز تابع للمحاضرة.
- لو الملف جوه المشروع، حطه في `materials/<المادة>/` واكتب مساره في `localFile`.
- ملفات Drive لازم تكون متشاركة «أي حد معاه الرابط».
- كتاب المادة (`"chapter": "Textbook"`) بيفضل في البيانات ومبيظهرش وسط المحاضرات.

**صورة الغلاف وأول 3 صفحات** لملف موجود جوه المشروع (محتاجة Python و`pip install pypdfium2 pillow`):

```powershell
python tools/build-previews.py materials/ds/DS_Lec10_Hash_Tables.pdf
```

الأمر بيعمل الصور في `materials/previews/` ويضيف السطر بتاعها في `js/data/file-previews.js`. من غيرها الكارت بيظهر بأيقونة نوع الملف وبيفتح عادي.

رسائل الواتساب بتضيف المحاضرات في نفس المكان لوحدها، وبتفتح Pull Request للمراجعة قبل ما تظهر ([التفاصيل](../automation/README.md)).

## 2. فيديو

في نفس الملف جوه `videoExplanations`:

```js
{
  "id": 41,
  "title": "Binary Search Tree",
  "subtitle": "الإضافة والحذف خطوة بخطوة",
  "url": "https://www.youtube.com/watch?v=VIDEO_ID",
  "type": "video",
  "typeArabic": "فيديو شرح",
  "language": "عربي",
  "author": "اسم القناة",
  "badge": "",
  "group": "المحاضرة 6",
  "role": "main"
}
```

- `group` بيجمع فيديوهات المحاضرة تحت عنوان واحد.
- الفيديو البديل بياخد `"role": "alt"` و`"altOf": 41` (رقم الفيديو الأساسي)، فبيظهر جنبه في نفس الصف.

## 3. شرح تفاعلي سلايد بسلايد

المثال لمحاضرة رقم 10 في هياكل البيانات. الرسم بالحاسوب نفس الخطوات في `study/cg/`.

1. **صور السلايدات:** `materials/slides/ds-lec10/slide_1.webp` و`slide_2.webp` وهكذا.
2. **ملف المحاضرة:** `materials/ds/DS_Lec10_Hash_Tables.pdf`.
3. **الشرح:** ملف جديد `study/ds/data/lec-10.js`:

```js
/* Data Structures, lecture 10: hash tables. */
(function (root) {
  'use strict';

  root.DS_SLIDE_LESSONS = root.DS_SLIDE_LESSONS || {};
  root.DS_SLIDE_LESSONS['10'] = {
    id: '10',
    courseId: 'data-structure',
    badgeCode: 'CS213 · LEC 10',
    kicker: 'DATA STRUCTURES · LECTURE 10',
    title: 'المحاضرة 10: جداول التجزئة (Hash Tables)',
    subtitle: 'سطر واحد يوصف المحاضرة.',
    sourceFile: 'DS_Lec10_Hash_Tables.pdf',
    pdfPath: 'materials/ds/DS_Lec10_Hash_Tables.pdf',
    slideBasePath: 'materials/slides/ds-lec10',
    sections: [{id: 'intro', title: '1. المقدمة', from: 1, to: 12}],
    slides: [
      {
        num: 1,
        title: 'العنوان بالعربي',
        enTitle: 'The title on the slide',
        explanation: ['فقرة الشرح الأولى.', 'فقرة تانية فيها **كلام مهم** وكود `hash(key)`.'],
        points: [{term: 'Hash function', desc: 'شرح المصطلح.'}],
        notebook: {title: 'Hash Tables', lines: [{en: 'Average search time is O(1).', ar: 'متوسط وقت البحث ثابت.'}]},
        examSpot: {tag: 'موضع امتحان', items: ['...']},
        quiz: {question: 'Which ...?', options: ['A', 'B', 'C', 'D'], correct: 1, explanation: 'السبب.'}
      }
    ]
  };
})(window);
```

   - المطلوب في كل سلايد: `num` و`title` و`enTitle` و`explanation`. الباقي اختياري، والجزء اللي مش مكتوب مبيظهرش.
   - الأرقام `num` بتبدأ من 1 من غير فراغات، وكل رقم ليه صورة.
   - `correct` بيتعد من صفر: 0 هو أول اختيار.
   - أجزاء اختيارية تانية: `easyGuide` (تبسيط) و`depth` (عمق) و`matrices`، وفي هياكل البيانات `code` (كود سطر بسطر) و`complexity`. انسخ شكلها من أقرب محاضرة موجودة.

4. **ضيفه لصفحة الدرس:** رقمه في `study/ds/lesson-config.js` (في الرسم بالحاسوب: `lectures` جوه `study/cg/lesson-config.js`).
5. **ضيفه لتقدّم الطالب:** سطر في `js/data/study-modules.js`، علشان نسبة التقدّم تعرفه ويظهر لينك «الشرح» في كارت المحاضرة.
6. **ضيف الكارت:** عنصر في `interactiveHub.items` في `js/data/course-power-data.js`.

## 4. كويز أو امتحان

السؤال الاختياري:

```js
{
  examKind: 'final',
  source: 'Final 2025 (Q7)',
  q: 'Which data structure uses FIFO?',
  options: ['Stack', 'Queue', 'Tree', 'Graph'],
  correct: 1,
  whyPoints: ['الطابور أول واحد داخل هو أول واحد خارج.']
}
```

السؤال المقالي أو «أكمل»: من غير `options`، وبدلها `type: 'essay'` و`modelAnswerEn: ['Step 1 ...', 'Step 2 ...']`. وممكن معاه `promptAr` (السؤال بالعربي) و`modelAnswerTable: {headers, rows}`.

| الحاجة | الرسم بالحاسوب | هياكل البيانات |
|---|---|---|
| الأسئلة | كويزات الفصول `study/cg/data/quizzes.js`، والامتحانات `study/cg/data/exams-*.js` | `study/ds/question-bank-data.js` و`study/ds/quiz-data-extra.js` |
| ترتيب الكويزات والامتحانات | `study/cg/quiz-config.js` | `study/ds/quiz-config.js` |
| الكارت في صفحة المادة | `chapterQuizzes` أو `pastExams` في `js/data/course-power-data.js` | نفس الملف |

ملف امتحان جديد لازم يتكتب اسمه كمان في `files` جوه `quiz-config.js`.

**الامتحان التدريبي** بياخد أسئلته من الكويزات دي نفسها. `npm run build` بيجمعها في `js/data/generated/question-bank.js`، فمتعدلش الملف ده بإيدك.

## 5. ملخص (الرسم بالحاسوب)

1. الملخص نفسه في `study/cg/data/summaries.js`، ورقمه في `CG_SUMMARY_ORDER` في أول الملف.
2. لو فكرة منه جت في امتحان قبل كده: سطر في `study/cg/data/summary-exam-status.js` بنفس عنوان الفكرة بالحرف.
3. الكارت: عنصر في `resources` بتاعة المادة في `js/data/courses-data.js`، والرابط `study/cg/summary.html?lecture=N`.

## 6. محاضرة في كتابة التقارير

كل محاضرة ملف واحد في `study/rw/data/`، والصفحة `study/rw/lesson.html?lecture=N` بترسمه: البصمجة، ولو شوفت دي اختار دي، وفلاش كاردز، والأسئلة.

1. انسخ أقرب ملف موجود، مثلًا `study/rw/data/lecture-5.js`، وغيّر المحتوى. شرح كل حقل مكتوب في أول `study/rw/lesson-page.js`.
2. ضيف رقم المحاضرة في `LECTURES` في نفس الملف، وسطر في `js/data/study-modules.js`.
3. ضيف كارت الشرح وكارت الكويز في `js/data/course-power-data.js`.

- كل سؤال ليه `id` مميز (`L5-F1`)، و`answer` بيتعد من صفر.
- `tag` بيقول السؤال جاي منين. أي سؤال `tag` بتاعه مش «بصمجة إضافية» بيدخل في الاختبار الشامل لوحده، فراجع العدد المكتوب على كارت الاختبار الشامل.

**ملف جديد من الدكتور:** «ملف الدكتور الأخير» ليه مكان لوحده فوق الكويزات، وصفحته `study/rw/lesson.html?lecture=doctor`.

1. حط الـ PDF في `materials/rw/`.
2. اكتب أسئلته وإجاباته زي ما هي في `study/rw/data/doctor-file.js`، واسم الملف في `file`. كل سؤال ياخد `id` جديد (`DR2-1`)، علشان إجابات الملف القديم متظهرش عليه.
3. اكتب سبب الإجابة الصح في `explanation` من غير حرف الاختيار، وسبب استبعاد كل اختيار غلط في `whyNot` تحت حرفه في الملف. مثلًا لو الصح `B`، اكتب أسباب `A` و`C` و`D`. الصفحة بتعرض الحروف من ترتيب الاختيارات، والشرح ده للمذاكرة مش جزء من الملف الأصلي.
4. حدّث الكارت في `doctorFiles` في `js/data/course-power-data.js`: عدد الأسئلة في `tag` والملف في `sourceFile`.

## 7. التابات والمواد الجديدة

**إظهار وإخفاء تاب:** كل مادة ليها `tabs` في `js/data/course-settings.js`، وفيها أسماء التابات اللي بتظهر. التاب المكتوب بيظهر أول ما المادة يبقى فيها حاجة ليه، واللي مش مكتوب مبيظهرش في أي مكان: لا في صفحة المادة ولا البحث ولا أدوات المادة. بياناته بتفضل موجودة، فلو كتبته تاني بيرجع زي ما كان.

```js
tabs: ['files', 'interactive', 'videos', 'summaries', 'quizzes', 'lab'],
```

| التاب | اسمه في `tabs` | بياناته |
|---|---|---|
| المحاضرات | `files` | `lectures` في `js/data/courses-data.js` |
| الشرح التفاعلي | `interactive` | `interactiveHub` في `js/data/course-power-data.js` |
| الفيديوهات | `videos` | `videoExplanations` في `js/data/courses-data.js` |
| الملخصات والمراجع | `summaries` | `resources` في `js/data/courses-data.js` |
| الكويزات والامتحانات | `quizzes` | `doctorFiles` و`chapterQuizzes` و`pastExams` في `js/data/course-power-data.js` |
| السكاشن والعملي | `lab` | `sections` و`assignments` و`practicalResources` في `js/data/courses-data.js` |

**مادة جديدة:**

1. `js/data/courses-data.js`: المادة نفسها (`id` و`code` و`name` و`arabicName` و`shortDesc` و`category` و`explanationSite.url` و`lectures`).
2. `js/data/course-settings.js`: اسمها وألوانها ورسمة كارتها وتاباتها، بنفس الـ `id`.
3. `images/courses/<id>.svg`: صورتها، وألوان كارتها في `css/portal/home.css`.
4. `js/data/schedule-data.js`: مواعيد المحاضرة لكل مجموعة، ومواعيد السكشن لكل سكشن.

لو عايز الكويزات والفيديوهات تظهر جوه كارت محاضرتها، ضيف قاعدة للمادة في `COMPANIONS` في `js/portal/course-content.js`.

## 8. الجدول

في `js/data/schedule-data.js`:

- `doctorsByGroup`: دكتور كل مادة وميعادها ومكانها لكل مجموعة.
- `tasBySection`: معيد كل مادة وميعادها ومكانها لكل سكشن من 1 لـ 12.

لو ميعاد لسه مش مؤكد من الكلية، سجّله في `tasBySection` باسم مختلف عن الـ `id` بتاع المادة (مثلًا `"database-systems-unconfirmed"`)، وحط نفس البيانات في `tools/pending-schedule.json`:

```json
[{"section": 7, "sourceKey": "database-systems-unconfirmed", "ta": "م. فلان", "slot": "الخميس • 8:30 - 10:00", "room": "م4"}]
```

وقتها بيظهر للطالب تنبيه جنب مواعيده إن فيه ميعاد لسه بيتأكد. الملف ده فاضي دلوقتي، يعني كل المواعيد مؤكدة.

## 9. خبر في «آخر الإضافات»

عنصر في أول `js/data/notifications.js`. الرابط لازم يفتح صفحة موجودة، و`id` جديد لكل خبر. لو الخبر عن محاضرة أو سكشن أو فيديو، استخدم `itemAddress` اللي في أول الملف علشان يفتح الكارت بتاعه بالظبط. خبر قديم مش عايزه يظهر: ضيفله `isArchived: true` بدل ما تمسحه.

## 10. قواعد البيانات ونظم التشغيل والمعمارية

- **قواعد البيانات:** الشرح في `study/db/chapter-1.html` و`study/db/chapter-2.html`، والسلايدات والأسئلة في `js/data/lecture-explanations-data.js`، وصفحة `study/db/lesson.html` بتجمعهم.
- **نظم التشغيل:** كل وحدة ملف في `education-preview/os/units/`، والقايمة في `education-preview/os/course-catalog.js`. الوحدات متراجعة من المصدر، فلو عدّلت نص وحدة حط `reviewed: false` لحد ما تتراجع تاني، وبعدها حدّث بصمتها في `education-preview/os/review-record.json`.
- **معمارية الحاسب:** `study/arch/chapter-7.html`.
