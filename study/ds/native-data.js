/* Data adapter for the portal's actual ruled notebook, slide bench, and quiz engine.
 * Distinct DS progress keys. Historical MCQs have independent source-numbered prompts
 * and answers; we do not invent the original options or mark typed answers automatically.
 */
(function(){
  'use strict';
  const root=window, units=root.DSFinal.units, groups=root.DSSlideNotes||{}, pages=root.DSSlidePages||{};
  root.KernalStudyCourse={id:'data-structure',label:'هياكل البيانات',key:'ds'};
  const topics=[['Arrays','Templates'],['Linked list'],['Recursion'],['Stack'],['Queue','Priority queue'],['Tree','BST'],['Graph'],['Search'],['Sorting']];
  const compares=[
    ['Array access','Sequential search','معاك الـindex؟','ترجع القيمة مباشرةً','تمشي على القيم لحد التطابق','التكلفة','O(1)','O(n)'],
    ['Head insertion','Tail insertion','الرابط اللي بيتغير','new.next = head ثم head = new','last.next = new ثم تحديث tail لو موجود','التكلفة','O(1)','O(n) لو معاك head بس'],
    ['Base case','Recursive case','بيعمل إيه؟','يرجّع نتيجة من غير استدعاء جديد','يحوّل الحالة لنسخة أصغر منها','مثال factorial','0! = 1','n! = n × (n−1)!'],
    ['Stack','Queue','مين بيطلع؟','آخر عنصر دخل (LIFO)','أول عنصر دخل (FIFO)','عمليات أساسية','push / top / pop','push / front / pop'],
    ['FIFO queue','Priority queue','العنصر التالي','أول واحد دخل','صاحب أعلى أولوية حسب المقارن','C++ STL: قراءة التالي','front()','top()'],
    ['Binary tree','Binary search tree','الشرط','لكل عقدة ابنان بحد أقصى','بالإضافة: مفاتيح اليسار أصغر واليمين أكبر (من غير تكرارات)','البحث عن قيمة','قد تزور كل العقد','تختار جهة واحدة؛ O(h)'],
    ['Adjacency matrix','Adjacency list','التخزين','V × V خانات','خانة لكل رأس وقائمة جيرانه','السؤال عن حافة u→v','اقرأ matrix[u][v]','ابحث في جيران u'],
    ['Sequential search','Binary search','شرط الترتيب','مش مطلوب','لازم البيانات مرتّبة','أسوأ عدد مقارنات','O(n)','O(log n) على مصفوفة'],
    ['Insertion sort','Selection sort','ماذا يثبت في كل دورة؟','جزء البداية مرتّب؛ تُدرج القيمة في مكانها','أصغر قيمة متبقية تروح لموضعها النهائي','نوع الحركة','إزاحات ثم إدراج','مسح لاختيار الأصغر ثم تبديل عند الحاجة']
  ];
  const records=root.DSSourceCards||[], evidence=root.DSFinalEvidence||{};
  const packIds={f25:'F25-26',f23:'F23',f22:'F22',f21:'F21',m25:'M25',m24:'M24',quiz1:'Quiz1'};
  const benchQ=q=>({question:q.q,correct:q.answer,options:q.options,explanation:q.why});
  root.CG_SLIDE_LESSONS={};root.CG_PROBLEM_LABS={};root.CG_SUMMARIES={};root.CG_CHAPTER_QUIZZES={};
  root.CG_SUMMARY_ORDER=units.map(u=>String(u.id));root.CG_QUIZ_ORDER=[...root.CG_SUMMARY_ORDER];
  const spots={
    1:{1:'F25-26-2.I.b',8:'F25-26-2.I.a',17:'F25-26-1.01',41:'F25-26-3.I',48:'F25-26-1.02'},
    2:{1:'F25-26-1.03',18:'F25-26-2.II.a',28:'F25-26-2.II.b'},
    3:{1:'Practice-04'},4:{1:'F25-26-1.05',9:'F25-26-1.06',12:'F25-26-5',25:'F25-26-1.07'},
    5:{1:'F25-26-1.08',39:'F25-26-1.09',47:'F25-26-1.10',62:'F25-26-1.11',85:'F25-26-1.12'},
    6:{15:'F25-26-1.13',35:'F25-26-3.II',39:'F25-26-4.I.b',47:'F25-26-4.I.a',54:'F25-26-1.15',58:'F25-26-4.I.c',53:'F25-26-1.16'},
    7:{1:'F22-13',8:'F22-15',19:'F22-19'},8:{15:'F25-26-4.I.a'},9:{4:'Practice-12',11:'Practice-14',17:'Practice-13'}
  };
  const pdfFiles=['DS_Lec01_Introduction.pdf','DS_Lec02_Linked_Lists.pdf','DS_Lec03_Recursion.pdf','DS_Lec04_Stacks.pdf','DS_Lec05_Queues_PQ_STL.pdf','DS_Lec06_Trees_BST.pdf','DS_Lec07_Graphs.pdf','DS_Lec08_Searching.pdf','DS_Lec09_Sorting.pdf'];
  const richAll=root.DSRichContent||{};
  const requested=Number(new URLSearchParams(location.search).get('lecture'))||1;
  for(const u of units){
    const id=String(u.id), section=groups[id]||[], count=section.length?section[section.length-1].to:0;
    const href='lesson.html?lecture='+id, input=pages[id]||[], cmp=compares[u.id-1], rich=richAll[id]||null;
    const recs=records.filter(r=>topics[u.id-1].includes(r.topic)&&r.scope==='core'&&r.exam!=='Practice');
    if(u.id===requested||(!units.some(x=>x.id===requested)&&u.id===1)){
      const slides=[];
      for(let n=1;n<=count;n++){
        const gIdx=section.findIndex(x=>n>=x.from&&n<=x.to);
        const g=section[gIdx];
        const rg=rich?.groups?.[gIdx]||null;
        const page=Array.isArray(input)?input[n-1]:input[n];
        const heading=page?.heading||page?.title||'', detail=page?.description||page?.caption||page?.text||'';
        const text=Array.isArray(detail)?detail.join(' '):detail;
        const intro=text || (n===1?u.summary:g.why);
        const explanation=[intro];
        if(rg?.explain?.length)explanation.push(...rg.explain);
        else if(g.why&&g.why!==intro)explanation.push(g.why);
        const pts=[];
        if(n===g.from)pts.push({term:'نطاق السلايد '+g.from+'–'+g.to+' · '+g.title,desc:g.why});
        if(rg?.points?.length)pts.push(...rg.points);
        const nbLines=[];
        if(heading&&text)nbLines.push({en:heading,ar:text});
        if(n===g.from)nbLines.push({en:u.en+' · pp. '+g.from+'–'+g.to,ar:g.why});
        if(rg?.notebook?.length)nbLines.push(...rg.notebook);
        const s={num:n,title:g.title,enTitle:heading||u.en,explanation,points:pts,notebook:nbLines.length?{title:heading||g.title,lines:nbLines}:null};
        if(n===g.from&&rg?.easyGuide)s.easyGuide=rg.easyGuide;
        if(n===g.from){
          if(rg?.depth)s.depth={title:rg.depth.title,paragraphs:[...rg.depth.paragraphs,'سؤال سريع: '+g.check+' — '+g.answer],formula:rg.depth.formula};
          else s.depth={title:'اختبر فهمك: '+g.check,paragraphs:[g.answer]};
        }
        const spot=records.find(r=>r.id===spots[u.id]?.[n]);
        if(spot){const prior=spot.exam!=='Practice';s.examSpot={heading:prior?'ارتباط موثّق بسؤال سابق':'تدريب على المنهج، مش سؤال سابق',tag:prior?spot.exam+' · '+spot.ref:'PRACTICE',items:[{en:spot.prompt,ar:prior?'المرجع '+spot.exam+' / '+spot.ref+' يختبر الفكرة دي أو تطبيقها، مش دليل إن السؤال اتاخد من السلايد نفسها.':'مفيش سؤال مستقل موثّق للفكرة دي في أجزاء الفاينلات اللي قدرنا نقراها. ده تطبيق جديد.'},{en:spot.answer,ar:spot.note||'قارن خطواتك بالحل المقترح، مش مفتاح تصحيح رسمي.'}]};}
        if(n===1)s.quiz=benchQ(u.questions[0]);
        else if(n===count)s.quiz=benchQ(u.questions[1]);
        else if(n===g.from&&rg?.midQuiz)s.quiz=benchQ(rg.midQuiz);
        slides.push(s);
      }
      root.CG_SLIDE_LESSONS[id]={id,code:'CS200',badgeCode:'CS200 · LEC '+id,courseLabel:'Data Structures',storagePrefix:'sem2_ds_native_slide_',kicker:'هياكل البيانات · محاضرة '+id,title:u.title,subtitle:u.en,sourceFile:'CS200 · Lecture '+id,sourceHref:'../../materials/ds/'+pdfFiles[u.id-1],slideBasePath:'materials/slides/ds-lec'+id,sections:section.map((g,i)=>({...g,id:'group-'+(i+1)})),slides,masteryUrl:'quiz.html?chapter='+id,masteryLabel:'كويز المحاضرة'};
      root.CG_PROBLEM_LABS[id]={mount(host){host.replaceChildren();root.DSReader.lab(host,u);}};
    }
    const rSum=rich?.summary||null;
    root.CG_SUMMARIES[id]={id,badgeCode:'CS200 · L'+id+' SUMMARY',shortTab:'م '+id+' · '+u.title,shortTitle:'كشكول '+u.title,kicker:'كشكول المحاضرة '+id,title:u.title,leadPoints:rSum?.leadPoints||[u.summary,u.task],slidesCount:count+' سلايد',readTime:section.length+' مجموعات أفكار',lessonUrl:href,masteryUrl:href+'&mode=problems',masteryLabel:'جرّب معمل المحاضرة',roadmap:section.map((g,i)=>({title:g.title,points:[g.why,...(rich?.groups?.[i]?.points?.slice(0,1).map(p=>p.term+': '+p.desc)||[])]})),
      concepts:section.map((g,i)=>{const rg=rich?.groups?.[i];return {term:g.title,tag:'سلايد '+g.from+'–'+g.to,enPoints:rg?.enPoints||[u.en+' · pp. '+g.from+'–'+g.to],arPoints:[g.why,...(rg?.points?.slice(0,2).map(p=>p.term+' — '+p.desc)||[])]};}),
      comparisons:rSum?.comparisons||[{title:'قارن قبل ما تحفظ',headers:['وجه المقارنة',cmp[0],cmp[1]],rows:[[cmp[2],cmp[3],cmp[4]],[cmp[5],cmp[6],cmp[7]]]}],
      formulas:rSum?.formulas||[{title:u.task,lines:u.code.split('\n'),steps:u.steps}],
      traps:rSum?.traps||u.questions.map(q=>({title:q.q,badge:'اختبر نفسك',points:[q.options[q.answer],q.why]})),
      examQA:recs.slice(0,4).map(r=>({source:r.exam+' · '+r.ref+' · صياغة تدريبية',q:r.prompt,answer:r.answer,whyPoints:r.note?[r.note]:[]})).concat(section.slice(0,3).map(g=>({source:'سلايد '+g.from+'–'+g.to+' · تمرين جديد، مش نص امتحان',q:g.check,answer:g.answer})))};
    const quizRows=rich?.quiz?.length
      ? rich.quiz.map(q=>({examKind:'practice',source:'تدريب مكثّف للمحاضرة '+id,q:q.q,options:q.options,correct:q.answer,whyPoints:q.whyPoints}))
      : [...u.questions,...(root.DSQuizDrills?.[u.id-1]||[]).map(([q,options,answer,why])=>({q,options,answer,why}))].map(q=>({examKind:'practice',source:'تدريب مؤلَّف للمحاضرة '+id,q:q.q,options:q.options,correct:q.answer,whyPoints:[q.why]}));
    root.CG_CHAPTER_QUIZZES[id]={id,badgeCode:'CS200 · L'+id+' QUIZ',shortTab:'م '+id+' · '+u.title,shortTitle:'كويز '+u.title,kicker:'اختبر فهم المحاضرة '+id,title:u.title,sourcesLabel:'تدريبات مكثّفة (١٢ سؤالاً × ٤ اختيارات) متوافقة مع نطاق المنهج الرسمي',summaryUrl:'summary.html?lecture='+id,lessonUrl:href,questions:quizRows};
  }
  root.CG_PAST_EXAMS={};root.CG_EXAM_ORDER=[];
  for(const p of evidence.papers||[]){
    const id=p.id,rows=records.filter(r=>r.exam===packIds[id]);root.CG_EXAM_ORDER.push(id);
    root.CG_PAST_EXAMS[id]={id,kind:p.kind,year:p.short,badgeCode:'CS200 · '+p.short,shortTab:p.short,shortTitle:p.label,kicker:p.format,title:p.label,metaLabel:p.format,duration:p.format,questions:rows.map(r=>{
      // Only restore binary input where our reviewed reformulation is unambiguously a yes/no prompt.
      // Missing original MCQ options are never repopulated with invented distractors.
      const scopeLabel = r.scope==='related'?'مرتبط بالموضوع، مش بند صريح في قائمة الدكتورة':r.scope==='archive'?'أرشيفي، خارج قائمة الدكتورة الحالية':'ضمن موضوعات الفاينل';
      const binary = r.type==='T/F' && /^(?:Does|Do|Is|Are|Can|Must|Will) /i.test(r.prompt) && /^(?:Yes|No|True|False)\b/i.test(r.answer);
      if(binary)return {num:r.ref,section:'T/F · '+r.topic.replace('*','')+' · '+scopeLabel,type:'tf',q:r.prompt,options:['Yes / صح','No / غلط'],correct:/^(?:Yes|True)\b/i.test(r.answer)?0:1,origin:r.exam+' / '+r.ref+' · صياغة مراجعة',notIncluded:r.scope==='archive',whyPoints:[r.answer,r.note].filter(Boolean)};
      return {
      num:r.ref,section:r.type+' · '+r.topic.replace('*','')+' · '+r.ref+' · '+scopeLabel,type:'essay',q:r.prompt,modelAnswerEn:[r.answer],promptAr:'جاوب من ذاكرتك، وبعدها قارن بالحل المقترح. نوع السؤال في الورقة: '+r.type+'؛ الاختيارات الأصلية مش معروضة.',
      origin:r.exam+' / '+r.ref+' · صياغة تدريبية، مش نص الورقة أو مفتاح رسمي',notIncluded:r.scope==='archive',whyPoints:[r.note||'',id==='f25'?p.scope:''].filter(Boolean)};})};
  }
})();
