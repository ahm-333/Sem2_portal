/* Subject-specific adapter: retain immutable lecture IDs used in saved progress.
 * The instructor's visible labels are 0–9; the historic Trees resource has ID 7.
 */
(function () {
  'use strict';
  const hubData = window.COURSE_POWER_DATA?.['data-structure'];
  const curriculum = window.DSFinal;
  const evidence = window.DSFinalEvidence;
  if (!hubData || !curriculum || !evidence) return;
  const path = (view, unit) => 'study/ds/final.html?view=' + view + (unit ? '&unit=' + unit.id : '');
  const native = (view,u) => 'study/ds/'+({lesson:'lesson', summary:'summary',practice:'quiz'}[view])+'.html?'+(view==='practice'?'chapter':'lecture')+'='+u.id;
  const card = (u, view) => ({title: u.id + ' · ' + u.title, code: 'LEC ' + String(u.id).padStart(2,'0'),
    sub: u.en, url: native(view,u), tag:'هياكل البيانات'});
  hubData.interactiveHub.mainUrl = path('plan');
  const labNames=['فهرسة المصفوفة','ربط العقدة ونقل الرأس','Call Stack للاستدعاء الذاتي','دَفْع وسحب فوق المكدس','FIFO والأولوية','إدراج وبحث ومرور BST','قائمة التجاور والدرجات','خطوات البحث التسلسلي والثنائي','مقارنة طرق الترتيب الثلاث'];
  hubData.interactiveHub.items = [...curriculum.units.map(u=>card(u,'lesson')),
    ...curriculum.units.map((u,i)=>({title:labNames[i],sub:u.task+' غيّر المدخلات وتتبّع الفرق.',isCompanion:true,code:'LAB '+String(u.id).padStart(2,'0'),url:native('lesson',u)+'&mode=problems',icon:['grid-3x3','link','layers','layers','list-ordered','network','network','search','list-ordered'][i],ctaLabel:'جرّب المعمل'}))];
  hubData.interactiveHub.storyItems = curriculum.units.map(u=>({...card(u,'summary'),tag:'ملخص شامل + مقارنات وأفخاخ'}));
  hubData.chapterQuizzes = curriculum.units.map(u=>({...card(u,'practice'),tag:'١٢ سؤالاً (٤ اختيارات) مع التفسير'}));
  hubData.pastExams = evidence.papers.filter(p=>p.kind==='final'||p.kind==='midterm').map(p=>({
    id:p.id,kind:p.kind,code:p.short,title:p.label,sub:p.format,tag:'أرشيف سابق',ctaLabel:'افتح تفاصيل الورقة وأسئلتها',url:'study/ds/quiz.html?exam='+p.id}));
  hubData.summaries=curriculum.units.map(u=>({title:u.id+' · '+u.title,year:'2026/27',notes:u.en,url:native('summary',u)}));
  hubData.studyPaths=curriculum.paths;
  hubData.videoExplanations=[
    {id:1,title:'Lec 1 · Arrays — محمد الدسوقي 05 (Part 1)',subtitle:'Static & Dynamic Arrays بلغة C++ — Sequential مع Part 2',url:'https://www.youtube.com/watch?v=pASx8xQtIYY',type:'video',typeArabic:'فيديو شرح',language:'عربي',author:'د. محمد الدسوقي',badge:'أساسي · Lec 1'},
    {id:2,title:'Lec 1 · C++ Templates — Adel Nasim #23',subtitle:'Function Templates بالـ C++ — Sequential مع #24 Class Templates',url:'https://www.youtube.com/watch?v=vdTTGrBNJUg',type:'video',typeArabic:'فيديو شرح',language:'عربي',author:'Adel Nasim',badge:'أساسي · Lec 1'},
    {id:3,title:'Lec 2 · Singly Linked List — الدسوقي (Part 2)',subtitle:'Create, Insert, Search بلغة C++ — Sequential مع Part 3',url:'https://www.youtube.com/watch?v=80pnhhHGpWc',type:'video',typeArabic:'فيديو شرح',language:'عربي',author:'د. محمد الدسوقي',badge:'أساسي · Lec 2'},
    {id:4,title:'Lec 2 · Singly Linked List — الدسوقي (Part 3)',subtitle:'تتمة تطبيق Singly Linked List بلغة C++',url:'https://www.youtube.com/watch?v=nyIF45QKX4k',type:'video',typeArabic:'فيديو شرح',language:'عربي',author:'د. محمد الدسوقي',badge:'أساسي · Lec 2'},
    {id:5,title:'Lec 2 · Singly Linked List (بديل) — Adel Nasim #013',subtitle:'Intro (23:32) مع كود C++ جاهز على GitHub — Sequential #013 ← #014 ← #015',url:'https://www.youtube.com/watch?v=t7WnaypBoNw',type:'video',typeArabic:'فيديو بديل',language:'عربي',author:'Adel Nasim',badge:'بديل · Lec 2'},
    {id:6,title:'Lec 2 · Singly Linked List Insert (بديل) — Adel Nasim #014',subtitle:'Insert (16:05) — تابع سلسلة عادل نسيم #013 ← #014 ← #015',url:'https://www.youtube.com/watch?v=t7iviFyL3K4',type:'video',typeArabic:'فيديو بديل',language:'عربي',author:'Adel Nasim',badge:'بديل · Lec 2'},
    {id:7,title:'Lec 2 · Singly Linked List Remove (بديل) — Adel Nasim #015',subtitle:'Remove (10:21) — تابع سلسلة عادل نسيم #013 ← #014 ← #015',url:'https://www.youtube.com/watch?v=_v8lL7zMlFc',type:'video',typeArabic:'فيديو بديل',language:'عربي',author:'Adel Nasim',badge:'بديل · Lec 2'},
    {id:8,title:'Lec 3 · Recursion 1 (C++) — Adel Nasim #23',subtitle:'شرح عملي وتطبيق Recursion بلغة C++',url:'https://www.youtube.com/watch?v=MMY077l9awA',type:'video',typeArabic:'فيديو شرح',language:'عربي',author:'Adel Nasim',badge:'أساسي · Lec 3'},
    {id:9,title:'Lec 3 · مفهوم الـ Recursion (بديل) — Hard-Code #8',subtitle:'شرح مبسّط لمفهوم الاستدعاء الذاتي (Standalone)',url:'https://www.youtube.com/watch?v=Gqn6hmm9HEw',type:'video',typeArabic:'فيديو بديل',language:'عربي',author:'Hard-Code',badge:'بديل · Lec 3'},
    {id:10,title:'Lec 4 · Stack using Array — Adel Nasim #03',subtitle:'تطبيق Stack بالمصفوفة بلغة C++',url:'https://www.youtube.com/watch?v=N4o69Gqarhc',type:'video',typeArabic:'فيديو شرح',language:'عربي',author:'Adel Nasim',badge:'أساسي · Lec 4'},
    {id:11,title:'Lec 4 · Stack Array (بديل) — Mega Code',subtitle:'تطبيق Stack بالمصفوفة (15:35) — Sequential مع Stack Linked List',url:'https://www.youtube.com/watch?v=p-K5OeYuqUE',type:'video',typeArabic:'فيديو بديل',language:'عربي',author:'Mega Code',badge:'بديل · Lec 4'},
    {id:12,title:'Lec 4 · Stack Linked List — Mega Code',subtitle:'تطبيق Stack بالـ Linked List (28:01) بلغة C++',url:'https://www.youtube.com/watch?v=moaJeCZrwis',type:'video',typeArabic:'فيديو شرح',language:'عربي',author:'Mega Code',badge:'أساسي · Lec 4'},
    {id:13,title:'Lec 4 · Stack Linked List (بديل) — الدسوقي 10',subtitle:'تطبيق Stack بالـ Linked List بلغة C++',url:'https://www.youtube.com/watch?v=i_Q_YZwdoMg',type:'video',typeArabic:'فيديو بديل',language:'عربي',author:'د. محمد الدسوقي',badge:'بديل · Lec 4'},
    {id:14,title:'Lec 5 · Simple vs Circular Queue — Adel Nasim #09',subtitle:'الفرق بين Simple وCircular Queue — Sequential مع #010',url:'https://www.youtube.com/watch?v=8t_tzT52br8',type:'video',typeArabic:'فيديو شرح',language:'عربي',author:'Adel Nasim',badge:'أساسي · Lec 5'},
    {id:15,title:'Lec 5 · Circular Queue Array — Adel Nasim #010',subtitle:'تطبيق Circular Queue بالمصفوفة — راجع شرط rear->next = front من السكشن للـ Linked List',url:'https://www.youtube.com/watch?v=bsk-mNsHhzA',type:'video',typeArabic:'فيديو شرح',language:'عربي',author:'Adel Nasim',badge:'أساسي · Lec 5'},
    {id:16,title:'Lec 5 · Circular Queue (بديل) — Mega Code',subtitle:'تطبيق عملي بديل لـ Circular Queue بلغة C++',url:'https://www.youtube.com/watch?v=zMT0hVRWzdA',type:'video',typeArabic:'فيديو بديل',language:'عربي',author:'Mega Code',badge:'بديل · Lec 5'},
    {id:17,title:'Lec 5 · Queue Linked List — الدسوقي 11',subtitle:'تطبيق Queue بالـ Linked List بلغة C++',url:'https://www.youtube.com/watch?v=ykfeLmXogw8',type:'video',typeArabic:'فيديو شرح',language:'عربي',author:'د. محمد الدسوقي',badge:'أساسي · Lec 5'},
    {id:18,title:'Lec 5 · STL Priority Queue — Adel Nasim #15',subtitle:'تطبيق Priority Queue من مكتبة C++ STL',url:'https://www.youtube.com/watch?v=0zr0JqSw7ic',type:'video',typeArabic:'فيديو شرح',language:'عربي',author:'Adel Nasim',badge:'أساسي · Lec 5'},
    {id:19,title:'Lec 5 · STL Vector (Part 1) — Adel Nasim #01',subtitle:'أساسيات std::vector (Dynamic Array) في C++ STL',url:'https://www.youtube.com/watch?v=AMnultLTdlI',type:'video',typeArabic:'فيديو شرح',language:'عربي',author:'Adel Nasim',badge:'أساسي · Lec 5'},
    {id:20,title:'Lec 6 · Trees Intro — Adel Nasim #018',subtitle:'مقدمة الأشجار — Sequential #018 ← #019 ← #020',url:'https://www.youtube.com/watch?v=XDDZNL-yG2U',type:'video',typeArabic:'فيديو شرح',language:'عربي',author:'Adel Nasim',badge:'أساسي · Lec 6'},
    {id:21,title:'Lec 6 · Binary Tree Types — Adel Nasim #019',subtitle:'أنواع الأشجار الثنائية — تابع سلسلة عادل نسيم',url:'https://www.youtube.com/watch?v=abaxG_-P9Ug',type:'video',typeArabic:'فيديو شرح',language:'عربي',author:'Adel Nasim',badge:'أساسي · Lec 6'},
    {id:22,title:'Lec 6 · Tree Traversals — Adel Nasim #020',subtitle:'Preorder, Inorder, Postorder, Level Order',url:'https://www.youtube.com/watch?v=tFsfKTTJD6I',type:'video',typeArabic:'فيديو شرح',language:'عربي',author:'Adel Nasim',badge:'أساسي · Lec 6'},
    {id:23,title:'Lec 6 · BST Full (بديل عربي آمن) — Adel Nasim #021',subtitle:'Insert, Search, Min/Max, Successor/Predecessor (ملاحظة: Delete غير مطلوب الترم ده)',url:'https://www.youtube.com/watch?v=MikbKCPVsBY',type:'video',typeArabic:'فيديو آمن',language:'عربي',author:'Adel Nasim',badge:'آمن · Lec 6'},
    {id:24,title:'Lec 6 · BST Delete (مرجع إنجليزي آمن — إثراء) — mycodeschool',subtitle:'تثبيت منطق المؤشرات لحالات 0 و1 و2 children (إثراء — Delete غير مطلوب الترم ده)',url:'https://www.youtube.com/watch?v=gcULXE7ViZw',type:'video',typeArabic:'مرجع إضافي',language:'English',author:'mycodeschool',badge:'إثراء · Lec 6'},
    {id:25,title:'Lec 6 · BST Delete (بديل إنجليزي — إثراء) — take U forward L44',subtitle:'بديل إنجليزي آمن لشرح BST Delete (إثراء — غير مطلوب الترم ده)',url:'https://www.youtube.com/watch?v=kouxiP_H5WE',type:'video',typeArabic:'مرجع إضافي',language:'English',author:'take U forward',badge:'إثراء · Lec 6'},
    {id:26,title:'Lec 7 · Graphs BFS (إثراء) — Adel Nasim #034',subtitle:'تطبيق BFS عملي بلغة C++ — Sequential #034 ← #035',url:'https://www.youtube.com/watch?v=pNWCCHFw7og',type:'video',typeArabic:'فيديو إثراء',language:'عربي',author:'Adel Nasim',badge:'إثراء · Lec 7'},
    {id:27,title:'Lec 7 · Graphs DFS (إثراء) — Adel Nasim #035',subtitle:'تطبيق DFS عملي بلغة C++ — Sequential مع #034',url:'https://www.youtube.com/watch?v=vAvPkrLbczg',type:'video',typeArabic:'فيديو إثراء',language:'عربي',author:'Adel Nasim',badge:'إثراء · Lec 7'},
    {id:28,title:'Lec 7 · شرح نظري BFS & DFS (إثراء)',subtitle:'مراجعة نظرية وتطبيقية للبحث في الـ Graphs',url:'https://www.youtube.com/watch?v=Zt54zJmrAzs',type:'video',typeArabic:'شرح نظري',language:'عربي',author:'YouTube',badge:'إثراء · Lec 7'},
    {id:29,title:'Lec 8 · Binary Search — Adel Nasim #031',subtitle:'البحث الثنائي (15:11) وتطبيقه بلغة C++',url:'https://www.youtube.com/watch?v=qxhfkoDGGZc',type:'video',typeArabic:'فيديو شرح',language:'عربي',author:'Adel Nasim',badge:'أساسي · Lec 8'},
    {id:30,title:'Lec 9 · Selection Sort — Adel Nasim #024',subtitle:'الترتيب بالاختيار — Sequential #024 ← #025 ← #026',url:'https://www.youtube.com/watch?v=EnodMqJuQEo',type:'video',typeArabic:'فيديو شرح',language:'عربي',author:'Adel Nasim',badge:'أساسي · Lec 9'},
    {id:31,title:'Lec 9 · Bubble Sort — Adel Nasim #025',subtitle:'ترتيب الفقاعة — تابع سلسلة الترتيب بلغة C++',url:'https://www.youtube.com/watch?v=pIEGHDZHOCk',type:'video',typeArabic:'فيديو شرح',language:'عربي',author:'Adel Nasim',badge:'أساسي · Lec 9'},
    {id:32,title:'Lec 9 · Insertion Sort — Adel Nasim #026',subtitle:'الترتيب بالإدراج (12:04) — آخر حلقة في سلسلة الترتيب',url:'https://www.youtube.com/watch?v=JecAk1FAOck',type:'video',typeArabic:'فيديو شرح',language:'عربي',author:'Adel Nasim',badge:'أساسي · Lec 9'}
  ];
  // Only a student opening the expected-questions dashboard needs the 279-card
  // index and its worked examples; never add these to every other subject bundle.
  const pending=new Map();
  function loadAsset(file){
    if (pending.has(file)) return pending.get(file);
    const job=new Promise((resolve,reject)=>{
      const js=document.createElement('script');js.src='study/ds/'+file;
      js.onload=resolve;js.onerror=()=>{pending.delete(file);js.remove();reject(new Error(file));};
      document.head.append(js);
    });pending.set(file,job);return job;
  }
  hubData.reviewDashboard={
    stats:{examsCount:evidence.sample.length,pinnedProblemsCount:19},
    async render(mount){
      const status=document.createElement('p');status.setAttribute('role','status');status.textContent='بنجهّز المسائل المحلولة وأدلتها…';mount.replaceChildren(status);
      try{
        await Promise.all([loadAsset('source-cards.js'),loadAsset('expected-dashboard.js')]);
        if(mount.isConnected)window.DSReviewDashboard.render(mount);
      }catch{
        if(!mount.isConnected)return;
        status.textContent='تعذّر تحميل لوحة المراجعة. ';
        const retry=document.createElement('button');retry.type='button';retry.className='kernal-btn-soft';retry.textContent='حاول تاني';retry.addEventListener('click',()=>this.render(mount));
        const link=document.createElement('a');link.href=path('evidence');link.className='kernal-btn-soft';link.textContent='افتح فهرس الأوراق';mount.append(retry,link);
      }
    }
  };
})();
