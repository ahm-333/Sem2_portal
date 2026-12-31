/* Standalone COA studio. Only the material and official question records are shared with the classic reader. */
(async function () {
  'use strict';
  const info = window.COA_STUDIO_DATA;
  const list = [1,3,4,5,7,14,20,10];
  const params = new URLSearchParams(location.search);
  const ordinal = list[Number(params.get('lecture'))-1] ? Number(params.get('lecture')) : 1;
  const chapter = list[ordinal-1];
  const guide = info.chapters[chapter];
  const store = window.PortalStorage;
  const by = id => document.getElementById(id);
  const mount = by('stage');
  const e = window.PortalUI.escapeHtml;
  const safeN = (x,limit) => Math.max(0,Math.min(limit,Number.isFinite(Number(x))?Math.trunc(Number(x)):0));
  const storageKey = 'coa.studio.v1.'+chapter+'.';
  const bankKey = `sem2_arch_chapter_quiz_v3_${chapter}`;
  function record(key) {
    try { const obj=JSON.parse(store.getItem(key)||'{}');return obj && typeof obj==='object' && !Array.isArray(obj)?obj:{}; }
    catch { return {}; }
  }
  function saveValue(key,field,value) {
    const old=record(key);
    if (value===undefined) delete old[field]; else old[field]=value;
    store.setItem(key,JSON.stringify(old));
  }
  function load(file) {
    return new Promise((resolve,reject)=>{
      const script=document.createElement('script');
      script.src=file;
      script.onload=resolve;
      script.onerror=()=>reject(new Error('لم يفتح مصدر الفصل.'));
      document.head.append(script);
    });
  }
  try {
    if (ordinal===1) { await load('data/lec-1.js'); await load('data/quizzes.js'); }
    else await load(ordinal===2?'data/lec-2.js':ordinal===8?'data/lec-8.js':'data/assigned-chapters.js');
    await load('data/question-supplement.js');
    await load('data/scoped-practice.js');
    await load('data/past-exams.js');
  } catch {
    mount.innerHTML=`<section class="panel"><h1>ملف الفصل ما فتحش.</h1><a href="lesson.html?lecture=${ordinal}&amp;edition=classic">افتح النسخة الأصلية</a></section>`;
    return;
  }
  const previewMode = params.get('preview') === '1';
  if (chapter===1) for(const tail of ['', '_drafts']) {
    const before='sem2_arch_chapter_quiz_v2_1'+tail, after=bankKey+tail;
    if(!store.getItem(before)||store.getItem(after)) continue;
    const retained={};
    for(const [key,value] of Object.entries(record(before))){
      const n=Number(key);
      if(Number.isInteger(n)&&n>=0&&n<87&&(n<23||n>=33))retained[n<23?n:n-10]=value;
    }
    store.setItem(after,JSON.stringify(retained));
  }
  const lesson=window.ARCH_SLIDE_LESSONS[String(ordinal)];
  const bank=window.ARCH_CHAPTER_QUIZZES[String(chapter)].questions;
  const questionById=new Map(bank.map((q,index)=>[q.id,{q,index}]));
  const topics=lesson.topics;
  const cases=topics.flatMap(t=>t.cases||[]);
  const allPapers=Object.values(window.ARCH_PAST_EXAMS).filter(p=>!p.isMock).flatMap(p=>p.questions);
  const caseMap=new Map(cases.map((c,i)=>[c.id,i]));
  const topicMap=new Map(topics.map((t,i)=>[t.id,i]));
  const lab=window.COAStudioLab.create(chapter);
  const pastMap=new Map(allPapers.map(q=>[q.id,q]));
  const fmt=window.KernalStudy.text.createFormatter({term:v=>`<bdi dir="ltr" lang="en">${v}</bdi>`,formula:v=>`<bdi dir="ltr" class="mono">${v}</bdi>`,bold:v=>`<mark>${v}</mark>`});
  const renderText = s => fmt(String(s??'')).replace(/((?:ال)?شكل\s+(\d+\.\d+))/g,(all,word,num)=>window.COAVisuals.figures[num]?`<button class="inline-figure" data-figure="${num}">${word}</button>`:all);
  const paragraphs = s => String(s||'').split('\n').filter(Boolean).map(v=>`<p class="ar-copy" dir="rtl" lang="ar">${renderText(v)}</p>`).join('');
  const pair=(title,ar) => `<span class="pair"><bdi dir="ltr" lang="en">${e(title)}</bdi>${ar?`<small class="ar-copy" dir="rtl" lang="ar">${e(ar)}</small>`:''}</span>`;
  const english = s => `<p class="examline" dir="ltr" lang="en">${e(String(s ?? ''))}</p>`;
  const clickbtn = (action,label,attr='') => `<button type="button" data-do="${action}" ${attr}>${label}</button>`;
  const svgPaths = {
    home:'<path d="m3 10 9-7 9 7v10h-6v-7H9v7H3z"/>', read:'<path d="M3 5q5-2 9 1 5-3 9-1v14q-5-2-9 1-5-3-9-1zM12 6v14"/>',
    lab:'<rect x="5" y="5" width="14" height="14" rx="3"/><path d="M9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3M9 9h6v6H9z"/>',
    practice:'<path d="M8 5H5v16h14V5h-3M9 3h6v4H9zm-1 9 2 2 5-5m-7 9h8"/>',
    problems:'<rect x="4" y="3" width="16" height="18" rx="3"/><path d="M7 8h10m-10 4h3m3 0h3m-9 4h3m3 0h3"/>',
    audit:'<rect x="2" y="4" width="16" height="13" rx="3"/><path d="m8 8 5 3-5 3zM15 21l2 1 5-6"/>',memory:'<path d="M6 3h12v15H6zm-3 4v14h12M9 7h6m-6 4h4"/>'
  };
  const icon=key=>`<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${svgPaths[key]||svgPaths.read}</svg>`;
  const destinations=[['home','البداية'],['read','افهم'],['lab','المعمل'],...(cases.length?[['problems','المسائل']]:[]),['practice','اختبر'],['audit','التغطية']];
  const pagesAllowed=destinations.map(d=>d[0]);
  const parts=[['idea','الفكرة'],['terms','المفاهيم'],['notes','التفاصيل'],['quiz','كويز الجزء'],['recall','تسميع']];
  const unfolded=new Set();
  const stepSolutions=new Set();
  const recalled=new Set();
  const routes=Object.fromEntries(destinations);
  let route;
  let zoomOpener;
  const recorder=window.PortalStudyRecorder?.forPage('computer-architecture',`study/arch/lesson.html?lecture=${ordinal}`);
  recorder?.open('standalone-study');

  function parseRoute() {
    const u=new URL(location.href);
    const v=u.searchParams.get('view');
    let hash = u.hash.slice(1);
    try { hash = decodeURIComponent(hash); } catch { hash = ''; }
    const r={view:pagesAllowed.includes(v)?v:'home',topic:topicMap.has(u.searchParams.get('topic'))?u.searchParams.get('topic'):topics[0].id,
      part:parts.some(([key])=>key===u.searchParams.get('part'))?u.searchParams.get('part'):'idea',item:safeN(u.searchParams.get('item'),1000),
      task:safeN(u.searchParams.get('task'),Math.max(0,cases.length-1)),step:safeN(u.searchParams.get('step'),50),insight:u.searchParams.get('insight')||'',overall:u.searchParams.get('range')==='all'};
    if(!hash && (u.searchParams.has('focus')||u.searchParams.has('slide'))) {
      const n=Number(u.searchParams.get('focus')||u.searchParams.get('slide'));
      const note=lesson.slides.find(s=>s.num===n);
      if(note&&topicMap.has(note.topicId))Object.assign(r,{view:'read',topic:note.topicId,part:u.searchParams.has('detail')?'notes':'idea',sourceNumber:n});
      else if(note?.topicId==='recap') r.view='home';
    }
    if(hash==='worked-index'&&cases.length) r.view='problems';
    else if(hash==='recap') Object.assign(r,{view:'read',recap:true});
    else if(caseMap.has(hash)) Object.assign(r,{view:'problems',task:caseMap.get(hash),step:0});
    else if(topicMap.has(hash)) Object.assign(r,{view:'read',topic:hash,part:'idea'});
    else if(hash){
      const insight=guide.extensions.find(s=>s.id===hash);
      if(insight)Object.assign(r,{view:'read',topic:insight.topic,part:'notes',insight:insight.id});
      else for(const t of topics)if(hash.startsWith(t.id+'-')){Object.assign(r,{view:'read',topic:t.id,part:hash.endsWith('questions')?'quiz':hash.endsWith('recall')?'recall':'notes'});break;}
    }
    return r;
  }
  // Keep old studio bookmarks useful, without ever restoring a sticky, abbreviated reading mode.
  function fullLessonUrl(view, options = {}, opening = false) {
    const target = new URL('lesson.html', location.href);
    target.searchParams.set('lecture', String(ordinal));
    const current = new URL(location.href);
    if (opening) {
      for (const key of ['focus', 'slide', 'detail']) {
        if (current.searchParams.has(key)) target.searchParams.set(key, current.searchParams.get(key));
      }
    }
    let anchor = '';
    if (options.recap) anchor = 'recap';
    else if (view === 'problems' && cases.length) {
      const requestedCase = options.task !== undefined && options.task !== null && options.task !== '';
      anchor = requestedCase ? cases[safeN(options.task, cases.length - 1)].id : 'worked-index';
    } else if (view === 'read' && topicMap.has(options.topic)) {
      const section = {quiz: '-questions', recall: '-recall', notes: '', terms: '', idea: ''};
      anchor = options.topic + (section[options.part] || '');
    }
    if (opening && current.hash && !current.hash.startsWith('#insight-')) {
      target.hash = current.hash;
    } else if (anchor && !(opening && ['focus','slide'].some(key => current.searchParams.has(key)))) {
      target.hash = anchor;
    }
    return 'lesson.html' + target.search + target.hash;
  }
  function href(view,options={}) {
    if (!previewMode && ['home','read','problems'].includes(view) && !options.insight) {
      return fullLessonUrl(view, options);
    }
    const u=new URL('studio.html',location.href);
    if (previewMode) u.searchParams.set('preview','1');
    if (!previewMode && view === 'read' && options.insight) view = 'audit';
    u.searchParams.set('lecture',String(ordinal));
    if(view!=='home')u.searchParams.set('view',view);
    for(const [k,v] of Object.entries(options))if(v!==undefined&&v!==null&&v!=='')u.searchParams.set(k,String(v));
    return 'studio.html'+u.search;
  }
  const link=(view,options,label,cls='secondary')=>`<a class="${cls}" href="${e(href(view,options))}" data-route>${label}</a>`;
  function topicHref(id) {
    if(caseMap.has(id))return href('problems',{task:caseMap.get(id)});
    const addition=guide.extensions.find(x=>x.id===id);
    if(addition)return href('read',{topic:addition.topic,part:'notes',insight:id});
    return href('read',{topic:topicMap.has(id)?id:topics[0].id});
  }
  const internal=(id,label)=>`<a data-route href="${e(topicHref(id))}">${label}</a>`;
  const viewed=()=>record(storageKey+'reviewed');
  const activeTopic=()=>topics[topicMap.get(route.topic)??0];
  const external=(url,title)=>`<a href="${e(url)}" target="_blank" rel="noopener noreferrer">${e(title)} ↗</a>`;
  function classicUrl(){
    const anchor=route.view==='problems'?(cases[route.task]?.id||'worked-index'): route.view==='read' ? route.topic+({quiz:'-questions',recall:'-recall'}[route.part]||'') : '';
    return `lesson.html?lecture=${ordinal}${anchor?'#'+encodeURIComponent(anchor):''}`;
  }
  function artwork(){
    const tracePaths={10:'M10 50h45v-18h58v36h65V50h18',1:'M10 55h42l16-25h44l15 25h73M52 55l16 25h44l15-25',3:'M12 72h32V36h40v36h38V36h40v36h38',4:'M10 72h30V36h30v36h30V36h30v36h30V36h30',5:'M10 75h22V32h40v43h34V32h40v43h40',7:'M8 52h48l15-20h40l15 20h66M56 52l15 20h40l15-20',14:'M9 76h32V60h32V44h32V28h32m-96 55h32V68h32V52h32V36h32m-96 55h32V76h32V60h32V44h25',20:'M10 72h30V35h32v37h31V35h33v37h58'};
    return `<div class="instrument" aria-hidden="true"><svg viewBox="0 0 204 105" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
      <path d="M10 20h183M10 50h183M10 80h183M40 12v79M80 12v79M120 12v79M160 12v79" opacity=".18" stroke-dasharray="2 5"/>
      <path d="${tracePaths[chapter]}" stroke-width="3"/><circle cx="11" cy="10" r="3" fill="currentColor"/>
      <text x="23" y="14" fill="currentColor" stroke="none" font-size="8" font-family="monospace">MODULE ${String(chapter).padStart(2,'0')} / ONLINE</text></svg><span>${e(guide.lab.toUpperCase())}</span></div>`;
  }
  function home(){
    const last=record(storageKey+'place').topic;
    const start=topicMap.has(last)?last:topics[0].id;
    const tile=(view,options,englishTitle,title,description)=>link(view,options,`<span class="icon">${icon(view)}</span><strong>${title}</strong><bdi dir="ltr" lang="en">${englishTitle}</bdi><small>${description}</small>`,'tile');
    return `<section class="hero"><div><span class="eyebrow" dir="ltr">COA STUDIO / CHAPTER ${chapter}</span><h1 lang="en" dir="ltr">${e(guide.title)}</h1>
      <h2 class="ar-copy">${e(lesson.subtitleAr)}</h2><p class="mission ar-copy">${e(guide.mission)}</p><p class="scope" dir="ltr" lang="en">${e(guide.scope)}</p>
      <div class="actions">${link('lab',{},'جرّب '+e(guide.labAr)+' ←','action')}${link('read',{topic:start},last?'كمّل الفهم':'ابدأ من الفكرة الأولى','secondary')}</div></div>${artwork()}</section>
      <div class="section-head"><h2>هتذاكر بإيه دلوقتي؟</h2><small>اختار مهمة واحدة</small></div><div class="tiles">
        ${tile('read',{topic:start},'Concept room','افهم موضوع', 'اقرأ الفكرة، وبعدها اختار المفهوم اللي عايز تفكّه.')}
        ${cases.length?tile('problems',{},'Problem desk','حل مسألة', `${cases.length} أمثلة من مصادر الفصل، تختار المسألة وتكشف خطوة في المرة.`):tile('lab',{},guide.lab,'جرّب المعمل','غيّر حاجة واحدة وشوف إيه اللي يتغيّر بسببها.')}
        ${tile('practice',{},'Transfer challenge','اختبر فهمك','٣ أسئلة جديدة بصياغة مختلفة. خُد قرارك وبعدين شوف السبب.')}</div>
      <div class="section-head"><h2>خريطة الموضوعات</h2><small>${Object.keys(viewed()).filter(id=>topicMap.has(id)).length} / ${topics.length} راجعتهم</small></div><nav class="topic-list">
      ${topics.map((t,i)=>link('read',{topic:t.id},`<bdi>${String(i+1).padStart(2,'0')}</bdi><bdi dir="ltr" lang="en">${e(t.title)}</bdi><small class="ar-copy">${e(t.titleAr||'')}</small>${viewed()[t.id]?' ✓':''}`,'topic-link')).join('')}</nav>
      <div class="section-head"><h2>قبل ما تعتبر الفصل خلص</h2></div><div class="panel"><p>${e(guide.videoVerdict)}</p><div class="actions home-actions">${link('audit',{},'شوف مراجعة الفيديوهات والمقرر')}<a class="secondary" href="quiz.html?chapter=${chapter}&amp;set=doctor">${chapter===10?'الامتحانات والتدريب':'شيت الدكتور · '+guide.sheetCount}</a><a class="secondary" href="summary.html?lecture=${ordinal}">ملخص الفصل</a></div></div>`;
  }
  const imageSvg = number => window.COAVisuals.figures[number] ? window.COAVisuals.artwork(window.COAVisuals.figures[number]) : '';
  const figure = number => window.COAVisuals.card(number);
  function table(value){
    if(!value)return '';
    return `<div class="scroller" dir="ltr" tabindex="0"><table><caption>${e(value.title||'Data')}</caption><thead><tr>${value.headers.map(x=>`<th>${e(x)}</th>`).join('')}</tr></thead><tbody>
      ${value.rows.map((row,n)=>`<tr>${row.map((x,i)=>`<td>${e(String(x))}${i===row.length-1&&value.notesAr?.[n]?`<small class="ar-copy" lang="ar" dir="rtl"> ${e(value.notesAr[n])}</small>`:''}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  }
  function sourceNotes(t){
    return (t.deeper||[]).map(group=>{
      const notes=group.refs.map(i=>lesson.slides[i-1]).filter(Boolean);
      if(!notes.length)return '';
      const p=notes.flatMap(s=>s.nbPages), low=Math.min(...p), high=Math.max(...p), printed=lesson.bookOffset||0;
      return `<details class="fold" ${group.refs.includes(route.sourceNumber)?'open':''}><summary>${pair(group.label,group.titleAr||'تفاصيل المصدر')}</summary>
        ${notes.map(s=>`<div class="prose">${(s.points||[]).map(pt=>`<h4 lang="en" dir="ltr">${e(pt.term)}</h4>${paragraphs(pt.desc)}`).join('')}${(s.depth?.paragraphs||[]).map(paragraphs).join('')}${(s.notebook?.lines||[]).map(line=>english(line.en)).join('')}</div>`).join('')}
        <div class="actions">${external('../../'+lesson.bookPath+'#page='+low,'الكتاب ص '+(low+printed)+'–'+(high+printed))}${!lesson.bookOnly?external('../../'+lesson.pdfPath+'#page='+(notes[0].sourcePage||notes[0].num),'السلايدات الأصلية'):''}</div></details>`;
    }).join('');
  }
  function insight(item){
    return `<section class="softbox" data-insight-id="${e(item.id)}"><span class="label">${e(item.tag)} · النسخة الجديدة</span><h3>${pair(item.title,item.ar)}</h3>
      <div class="prose">${item.body.map(paragraphs).join('')}</div>${window.COAVisuals.many(window.COAVisuals.refs(item.ref,item.body))}${english(item.answer)}${external('../../'+lesson.bookPath+'#page='+item.page,'الكتاب ص '+(item.page+guide.bookOffset))} <small class="source">${e(item.ref)}</small></section>`;
  }
  function notesView(t){
    const run=t.detailRun;
    const arr=guide.extensions.filter(x=>x.topic===t.id);
    if(route.insight)arr.sort((a,b)=>Number(b.id===route.insight)-Number(a.id===route.insight));
    return `${arr.map(insight).join('')}${run?`<h3>${pair(run.title,run.arTitle)}</h3>${figure(run.figure)}${run.steps.map((step,i)=>`<section class="board"><h4>${String(i+1).padStart(2,'0')} · ${pair(step.heading,step.arHeading)}</h4>${paragraphs(step.body)}${english(step.en||'')}</section>`).join('')}${english(run.english)}`:''}
      ${table(t.referenceTable)}${t.opcodes?`<details class="fold"><summary>IAS · جدول الأوامر</summary>${table({headers:['Hex','Operation','Meaning'],rows:t.opcodes})}</details>`:''}
      <div class="section-head"><h3>التفاصيل في السلايدات والكتاب</h3></div>${sourceNotes(t)}
      ${t.cases?.length?link('problems',{task:caseMap.get(t.cases[0].id)},'افتح مسائل الجزء ←','action'):''}`;
  }
  function partNav(t,part,item,limit,label='عنصر'){
    const make=(idx,text)=>link('read',{topic:t.id,part,item:idx},text,'secondary');
    return `<div class="navrow">${item<limit-1?make(item+1,'التالي ←'):'<span>وصلت للآخر</span>'}<bdi>${item+1} / ${limit} · ${label}</bdi>${item>0?make(item-1,'→ السابق'):'<span></span>'}</div>`;
  }
  function topicQuiz(t){
    const entries=t.practice.map(id=>questionById.get(id)).filter(Boolean);
    if(!entries.length)return '<p>ارجع لبنك الفصل.</p>';
    const at=safeN(route.item,entries.length-1), {q,index}=entries[at];
    const answer=record(bankKey)[index];
    const has=q.options?Number.isInteger(answer):['correct','wrong'].includes(answer);
    const shown=has||unfolded.has(q.id);
    const choices=q.options?`<div class="option-grid" dir="ltr" lang="en">${q.options.map((o,n)=>`<button type="button" data-do="topic-choice" data-q="${index}" data-value="${n}" ${has?'disabled':''} class="${shown&&n===q.correct?'good':has&&n===answer?'miss':''}"><b>${String.fromCharCode(65+n)}</b>${e(o)}</button>`).join('')}</div>`:
      `<label for="topic-draft">جرّب تكتب الإجابة بالإنجليزي</label><textarea id="topic-draft" data-draft="${index}" dir="ltr" lang="en">${e(record(bankKey+'_drafts')[index]||'')}</textarea>`;
    const keyAns=q.options?q.options[q.correct]:q.modelAnswerEn.join('\n');
    const sample = questionById.get(t.walk?.ref)?.q;
    const walkthrough = sample ? `<details class="fold"><summary>إيه اللي يغيّر الإجابة لو صيغة السؤال اتغيّرت؟</summary>
      ${paragraphs(t.examFocus)}${english(sample.q)}${paragraphs(t.walk.reason)}
      ${english(t.walk.contrast)}${paragraphs(t.walk.tip)}${english(t.walk.contrastResult)}</details>` : '';
    return `<div class="section-head"><span class="label" dir="ltr" lang="en">${e(q.source)} · ${e(q.num)}</span><small>من بنك الفصل · الإجابات متزامنة</small></div>
      ${q.context?english(q.context):''}<h3 dir="ltr" lang="en">${e(q.q)}</h3>${choices}
      ${shown?`<div class="feedback"><small>${has ? (answer===q.correct||answer==='correct'?'✓ صح':'✕ راجع السبب'):'إجابة مقترحة'}</small>${english(keyAns)}${(q.whyPoints||[]).map(paragraphs).join('')}
        ${!q.options?`<div class="actions">${clickbtn('selfgrade','إجابتي صح',`data-q="${index}" data-value="correct"`)}${clickbtn('selfgrade','محتاج أراجع',`data-q="${index}" data-value="wrong"`)}</div>`:''}
        ${clickbtn('retry','جرّب السؤال تاني',`data-q="${index}"`)}</div>`:!q.options?clickbtn('open-model','قارن بالإجابة',`data-id="${e(q.id)}"`):''}
      ${partNav(t,'quiz',at,entries.length,'سؤال')}${walkthrough}<div class="actions"><a href="quiz.html?chapter=${chapter}&amp;set=topic-${e(t.id)}&amp;q=${e(q.id)}">افتح بنك الأسئلة الكامل</a></div>
      ${(t.pastRefs||[]).length?`<details class="fold"><summary>الأسئلة المرتبطة في ورق الامتحانات</summary><ul>${t.pastRefs.map(id=>pastMap.get(id)).filter(Boolean).map(x=>`<li><a href="quiz.html?exam=${e(x.examId)}&amp;q=${e(x.id)}"><bdi>${e(x.source)} · ${e(x.num)}</bdi></a> · ${e(x.q)}</li>`).join('')}</ul></details>`:''}`;
  }
  function read(){
    if(route.recap) return `<section class="panel"><span class="eyebrow" dir="ltr">CHAPTER RECAP</span><h1 class="panel-title">خلاصة الفصل</h1>
      ${lesson.recap.map(([name,ar,en],i)=>`<details class="fold" ${i===0?'open':''}><summary>${pair(name,topics[i].titleAr)}</summary>
        ${paragraphs(ar)}${english(en)}${internal(topics[i].id,'افهم الفكرة')}</details>`).join('')}
      <a class="action" href="summary.html?lecture=${ordinal}">كل طرق المراجعة ←</a></section>`;
    const t=activeTopic();
    const ix=topicMap.get(t.id);
    const at=safeN(route.item,Math.max(0,t.terms.length-1));
    const term=t.terms[at];
    const part=route.part;
    let body='';
    if(part==='idea')body=`${t.bridge?`<small class="source ar-copy">صلة باللي فات · ${renderText(t.bridge)}</small>`:''}<h3 class="ar-copy">${renderText(t.openingQuestion||'الفكرة بتعمل إيه؟')}</h3>
      <div class="prose lead">${paragraphs(t.intro)}</div>${figure(t.leadFigure)}<h3>${pair(t.subheading,t.subheadingAr)}</h3><div class="prose">${paragraphs(t.idea)}</div>
      <div class="softbox">${paragraphs(t.takeaway)}</div>${english(lesson.recap[ix]?.[2]||t.memory[0].answer)}`;
    else if(part==='terms')body=term?`<div class="toolbar"><label>اختار المفهوم <select class="field" id="term-picker" lang="en" dir="ltr">${t.terms.map((x,i)=>`<option value="${i}" ${i===at?'selected':''}>${e(x.term)}</option>`).join('')}</select></label></div>
      <h3>${pair(term.term,term.titleAr)}</h3><div class="prose lead">${paragraphs(term.ar)}</div>
      ${term.figure==='word'?`<div class="board" lang="en" dir="ltr"><b>IAS · 40-bit instruction word</b><div class="bitbar"><div style="flex:8"><small>Left opcode</small>8 bits</div><div style="flex:12"><small>Left address</small>12 bits</div><div style="flex:8"><small>Right opcode</small>8 bits</div><div style="flex:12"><small>Right address</small>12 bits</div></div></div>`:''}${figure(term.sourceFigure)}${english(term.en)}${partNav(t,'terms',at,t.terms.length,'مفهوم')}`:
      `<p>ده جزء مسائل. افتح أول مثال وشوف المعطيات قبل الحل.</p>${link('problems',{},'اختار المسألة','action')}`;
    else if(part==='notes')body=notesView(t);
    else if(part==='quiz')body=topicQuiz(t);
    else {
      const i=safeN(route.item,t.memory.length-1), c=t.memory[i], key=t.id+'-'+i;
      body=`<span class="label">تسميع من الذاكرة</span><h3>${pair(c.label,c.titleAr)}</h3>${paragraphs(c.how)}
        <label for="recall-input">اكتب التعريف بالإنجليزي قبل ما تفتحه</label><textarea id="recall-input" data-recall-draft="${e(key)}" dir="ltr" lang="en">${e(record(storageKey+'recall')[key]||'')}</textarea>
        <details class="fold"><summary>فكّرني بكلمات البداية</summary><p lang="en" dir="ltr">${e(c.cues.join(' · '))}</p></details>
        ${recalled.has(key)?english(c.answer):''}${clickbtn('recall',recalled.has(key)?'غطّي التعريف':'قارن تعريفك بالنموذج',`data-id="${e(key)}"`)}${partNav(t,'recall',i,t.memory.length,'تعريف')}`;
    }
    return `<div class="toolbar"><label>موضوع واحد في المرة <select id="topic-picker" class="field" lang="en" dir="ltr">${topics.map((p,i)=>`<option value="${e(p.id)}" ${p.id===t.id?'selected':''}>${i+1} · ${e(p.title)}</option>`).join('')}</select></label></div>
      <section class="panel"><span class="eyebrow" dir="ltr">CONCEPT ROOM / ${e(t.section)} / ${ix+1} OF ${topics.length}</span><h1 class="panel-title">${pair(t.enTitle,t.titleAr)}</h1>
      <nav class="chips" aria-label="طريقة دراسة الموضوع">${parts.map(([key,label])=>`<a data-route href="${e(href('read',{topic:t.id,part:key}))}" ${part===key?'aria-current="step"':''}>${label}</a>`).join('')}</nav><hr class="rule">${body}
      <div class="paper-foot">${clickbtn('reviewed',viewed()[t.id]?'✓ علّمته كمُراجَع':'علّم الجزء إني راجعته',`aria-pressed="${Boolean(viewed()[t.id])}"`)}
      ${ix<topics.length-1?link('read',{topic:topics[ix+1].id},'الموضوع اللي بعده ←','textlink'):link('practice',{},'جرّب صياغة مختلفة ←','textlink')}</div></section>`;
  }

  function problemView(){
    if(!cases.length)return home();
    const c=cases[route.task];
    const end=c.steps.length+1;
    const pos=Math.min(route.step,end);
    const go=(step,label,cls='secondary')=>link('problems',{task:route.task,step},label,cls);
    let content;
    if(pos===0){
      content=`<span class="label">المعطيات قبل الحل</span>${english(c.given)}${table(c.inputs)}${figure(c.figure)}
        <h3>${pair('Required','المطلوب')}</h3>${english(c.question)}${paragraphs(c.read)}`;
    } else if(pos===end){
      content=`<h3>${pair('Check your result','راجع النتيجة')}</h3>${(c.tables||[]).map(table).join('')}${english(c.check)}
        <small class="source">دي نهاية الفترات أو الأوامر اللي السؤال طلبها. اعرف دايمًا إمتى وقفت القياس.</small>`;
    } else {
      const v=c.steps[pos-1];
      const key=c.id+':'+pos;
      content=`<span class="label">خطوة ${pos} من ${c.steps.length}</span><h3>${pair(v.label,v.titleAr)}</h3>
        <label for="step-prediction">توقّع القيمة أو القرار قبل المقارنة (اختياري)</label>
        <textarea id="step-prediction" dir="auto" data-step-draft="${e(key)}">${e(record(storageKey+'predictions')[key]||'')}</textarea>
        <div class="actions">${clickbtn('step-solution',stepSolutions.has(key)?'غطّي الحل':'قارن بالخطوة المحلولة',`data-id="${e(key)}"`)}</div>
        ${stepSolutions.has(key)?`<div class="board">${english(v.en)}<div class="prose lead">${paragraphs(v.ar)}</div></div>`:''}`;
    }
    return `<div class="toolbar"><label>اختار مسألة <select class="field" id="problem-picker" lang="en" dir="ltr">${cases.map((x,i)=>`<option value="${i}" ${i===route.task?'selected':''}>${e(x.title)}</option>`).join('')}</select></label></div>
      <section class="panel"><span class="eyebrow" dir="ltr">PROBLEM DESK / ${e(c.source)}</span><h1 class="panel-title">${pair(c.title,c.titleAr)}</h1>
      <div class="meter" aria-hidden="true"><i style="width:${100*(pos+1)/(end+1)}%"></i></div>${content}
      <div class="navrow">${pos<end?go(pos+1,pos===0?'ابدأ الحل خطوة خطوة ←':pos===end-1?'راجع النتيجة ←':'الخطوة الجاية ←','action'):go(0,'جرّب من الأول','action')} ${pos>0?go(pos-1,'→ السابق'):''} <bdi>${pos+1} / ${end+1}</bdi></div>
      <details class="fold"><summary>كل خطوات المسألة في صفحة واحدة</summary>${c.steps.map((s,i)=>`<div class="board"><h4>${i+1}. ${pair(s.label,s.titleAr)}</h4>${english(s.en)}${paragraphs(s.ar)}</div>`).join('')}${(c.tables||[]).map(table).join('')}${english(c.check)}</details>
      ${c.link?external(c.link,'افتح المصدر الأصلي'):''}</section>`;
  }
  function practice(){
    const i=safeN(route.item,guide.drills.length-1), q=guide.drills[i];
    const choice=record(storageKey+'transfer')[q.id];
    const marked=Number.isInteger(choice)&&choice>=0&&choice<q.options.length;
    const score=guide.drills.filter(x=>record(storageKey+'transfer')[x.id]===x.right).length;
    return `<section class="panel"><span class="eyebrow" dir="ltr">TRANSFER CHALLENGE / ${i+1} OF ${guide.drills.length}</span>
      <h1 class="panel-title">سؤال بصياغة جديدة</h1><small class="source">تدريب من إعدادنا، مش منسوب للدكتور. التقدم هنا مستقل عن شيتك ودرجات الورق.</small>
      <div class="section-head"><span class="label" dir="ltr" lang="en">${e(q.skill)}</span><small>صح: <bdi>${score} / ${guide.drills.length}</bdi></small></div><h3 dir="ltr" lang="en">${e(q.q)}</h3>
      <div class="option-grid" dir="ltr" lang="en">${q.options.map((o,n)=>`<button data-do="transfer" type="button" data-value="${n}" ${marked?'disabled':''} class="${marked&&n===q.right?'good':marked&&n===choice?'miss':''}"><b>${String.fromCharCode(65+n)}</b>${e(o)}</button>`).join('')}</div>
      ${marked?`<div class="feedback" role="status"><h4>${choice===q.right?'✓ صح':'✕ قارن الاختيارين قبل ما تكمل'}</h4>${english(q.model)}<ol class="source-list" type="A">${q.why.map(x=>`<li>${renderText(x)}</li>`).join('')}</ol>
      <div class="actions">${internal(q.topic,'ارجع للفكرة')}${clickbtn('transfer-retry','جرّب تاني')}</div></div>`:paragraphs('اختار على أساس الكلمة اللي بتحدّد المطلوب، مش لمجرد إن المصطلح مألوف.')}
      <div class="navrow">${i+1<guide.drills.length?link('practice',{item:i+1},'السؤال الجاي ←','action'):link('lab',{},'ارجع جرّب المعمل','action')} ${i>0?link('practice',{item:i-1},'→ اللي فات'):''}</div></section>`;
  }
  function auditOverview(){
    return `<section class="panel"><span class="eyebrow" lang="en" dir="ltr">COA / VIDEO EVIDENCE</span>
      <h1 class="panel-title">أسمع الفيديوهات بس وأدخل الامتحان؟</h1>
      <div class="softbox"><strong>مش كفاية كمصدر وحيد.</strong><p>اتراجع رابط ووصف كل واحد من الـ25 فيديو قدّام الأقسام المقررة وشيت الدكتور. في فصول فيه تطابق قوي مع الموضوع، وفي نقاط مفيش دليل كفاية إنها مشروحة أو متدرَّب عليها.</p></div>
      <div class="lab-grid"><div class="metric"><small>Original videos</small><b>25</b></div><div class="metric"><small>Assigned chapters</small><b>8</b></div><div class="metric"><small>Sheet questions</small><b>56</b></div></div>
      <p class="source">المراجعة اعتمدت على البيانات المنشورة، مش ادعاء بمشاهدة كل التسجيلات. فهرس الترجمات العام ما أتاحش تفريغًا كاملًا للفيديوهات الأصلية في الفحص. «غير موثّق» مش معناها إن الموضوع أكيد مش مذكور. المكمّلات منفصلة عن الـ25.</p>
      <div class="audit-list">${list.map(id=>{const g=info.chapters[id];return `<article class="audit-row"><span class="label" dir="ltr">CHAPTER ${id} / ${g.videos.length} VIDEOS</span>
        <h3 dir="ltr" lang="en">${e(g.title)}</h3><p>${e(g.videoVerdict)}</p><a href="studio.html?lecture=${g.lecture}&amp;view=audit">التفاصيل والفيديوهات وخطوة إكمال الناقص ←</a></article>`;}).join('')}</div>
      <p class="source">${e(info.checkedOn)} · <a href="../../materials/arch/COA_Dr_Question_Sheets.pdf" target="_blank" rel="noopener">قارن بشيتات الدكتور الأصلية ↗</a></p></section>`;
  }
  function audit(){
    if(route.overall)return auditOverview();
    const note = guide.extensions.find(item => item.id === route.insight);
    if (note && !previewMode) return `<section class="panel"><span class="label">توضيح إضافي · مش بديل للشرح</span>
      ${insight(note)}<a class="action" href="${e(fullLessonUrl('read',{topic:note.topic}))}">افتح الجزء في الشرح الكامل ←</a></section>`;
    const statusList=guide.videoChecks.map(x=>`<div class="audit-row"><span class="label">${e(x.status)}</span><h4 dir="ltr" lang="en">${e(x.label)}</h4><p>${e(x.why)}</p>${internal(x.to,'كمّل النقطة في الشرح ←')}</div>`).join('');
    const additions=guide.extensions.map(item=>`<li>${internal(item.id,e(item.ar))} <small>· ${e(item.ref)}</small></li>`).join('');
    const papers=guide.sheetPage ? external('../../materials/arch/COA_Dr_Question_Sheets.pdf#page='+guide.sheetPage,'الأصل: شيت الدكتور') : external('https://www.facebook.com/groups/3473990442775884/permalink/3535449673296627/','تعليق الدكتور · نقل الدفعة');
    return `<section class="panel"><span class="eyebrow" dir="ltr">COVERAGE REVIEW / CHAPTER ${chapter}</span><h1 class="panel-title">هل الفيديوهات لوحدها كفاية؟</h1>
      <div class="softbox"><strong>لا نعتمد عليها وحدها لإنهاء المقرر.</strong><p>${e(guide.videoVerdict)}</p></div>
      <small class="source">المراجعة طابقت صفحات الفيديو ووصف الناشر بالنطاق والشيت. عنوان المقطع مش تفريغ، وعدم توثيق نقطة مش دليل إنها مش مذكورة أبدًا. فحصنا الـ25 فيديو الحاليين؛ ما بنتعاملش مع ده على إنه مشاهدة كاملة لكل دقيقة.</small>
      <div class="section-head"><h2>من أول إيه لحد فين؟</h2><small>${guide.videos.length} فيديو في المجموعة الأصلية</small></div><div class="audit-list">${statusList}</div>
      <details class="fold"><summary>كل فيديو والدليل على نطاقه</summary><ol class="source-list">${guide.videos.map(v=>`<li>${external(v.url,v.title)}<p>${e(v.topic)}</p><small>${e(v.basis)} · ${e(v.publisher)} · ${e(v.lang)}${v.length?' · '+e(v.length):''}</small></li>`).join('')}</ol></details>
      ${guide.extras.length?`<details class="fold"><summary>مقاطع تكميلية بعد المراجعة · ${guide.extras.length}</summary><ul>${guide.extras.map(v=>`<li>${external(v.url,v.title)}<p>${e(v.note)}</p><small>${e(v.basis)}</small> ${v.transcript?external(v.transcript,'التفريغ الرسمي'):''}</li>`).join('')}</ul></details>`:''}</section>
      <section class="panel"><h2>إيه اللي اتراجع في الفصل؟</h2><p>${e(guide.covered)}</p>
        <small class="source">صفحات الكتاب المطبوعة <bdi>${e(guide.sourceReview.pages)}</bdi>${guide.sourceReview.slideRange ? ` · سلايدات <bdi>${e(guide.sourceReview.slideRange)}</bdi>` : ' · الأصل المتاح جزء الكتاب'}. اتفحصت إحالات النطاق والأسئلة، مش عدد الصفحات بس.</small><p>${e(guide.auditFinding)}</p><ul>${additions}</ul>
        <div class="actions">${papers}${external('../../'+guide.book,'جزء الكتاب')}<a href="quiz.html?chapter=${chapter}&amp;set=doctor">${chapter===10?'أسئلة الفصل':'حلّ شيت الفصل ('+guide.sheetCount+')'}</a></div>
      </section><section class="panel"><h2>نتيجة مراجعة المادة كلها</h2><p>ثمانية فصول؛ 56 سؤال في ملف الشيت، و5 من تعليق الدكتور على محاضرة 7 نوفمبر. النقط اللي محتاجة تطبيق مش هنعتبرها مكتملة بمجرد سماع اسمها في فيديو.</p>
      <div class="audit-list">${list.map(c=>{const g=info.chapters[c];return `<div class="audit-row"><bdi lang="en" dir="ltr">Chapter ${c} · ${e(g.title)}</bdi><p>${e(g.videoVerdict)}</p><a href="studio.html?lecture=${g.lecture}&amp;view=audit">افتح أدلة الفصل ←</a></div>`;}).join('')}</div>
      <small class="source">تاريخ فحص روابط الفيديو والأوصاف: <bdi>${e(info.checkedOn)}</bdi>. الإجابات والتدريبات هنا للمراجعة، مش نموذج تصحيح رسمي.</small></section>`;
  }
  function labView(){
    const diagram = {1:'1.1',3:'3.5',4:'4.8',5:'5.3',7:'7.13',14:'14.10',20:'20.5'}[chapter];
    const original = lesson.figures?.[diagram] ? `<details class="fold"><summary>الرسم الأصلي المرتبط بالمعمل · ${e(diagram)}</summary>${figure(diagram)}</details>` : '';
    return `<section class="panel"><span class="eyebrow" dir="ltr">EXPERIMENT / CHAPTER ${chapter}</span><h1 class="panel-title">${pair(guide.lab,guide.labAr)}</h1>
      <p class="ar-copy">${e(guide.mission)}</p>${lab.render()}${original}<div class="paper-foot">${link('practice',{},'طبّق على سؤال جديد ←','action')}${internal(guide.topicLinks[0],'ارجع للفكرة')}</div></section>`;
  }
  function draw(focus=false,preserveTop=false){
    const top=window.scrollY;
    route = parseRoute();
    if (!previewMode && ['home','read','problems'].includes(route.view)) {
      const note = guide.extensions.find(item => item.id === route.insight);
      if (note) route.view = 'audit';
      else {
        if (route.view === 'problems' && !location.hash && !new URLSearchParams(location.search).has('task')) {
          route.task = undefined;
        }
        location.replace(fullLessonUrl(route.view, route, true));
        return;
      }
    }
    document.body.dataset.view=route.view;
    document.title=`Chapter ${chapter} · ${guide.title} | استوديو الفهم`;
    by('station-nav').innerHTML=destinations.filter(([v]) => previewMode || v !== 'home').map(([v,label])=>`<a data-route href="${e(href(v, v==='read'?{topic:record(storageKey+'place').topic||topics[0].id}:{}))}" ${route.view===v?'aria-current="page"':''}>${icon(v)}<span>${label}</span></a>`).join('');
    if(route.view==='read')saveValue(storageKey+'place','topic',route.topic);
    by('classic-link').href=classicUrl();
    const views={home,read,lab:labView,practice,problems:problemView,audit};
    const position=route.view==='read'?activeTopic().title:guide.title;
    mount.innerHTML=`<div class="breadcrumb"><span><bdi dir="ltr" lang="en">CH ${chapter} · ${e(position)}</bdi> / ${e(routes[route.view])}</span><a class="mobile-classic" href="${e(classicUrl())}">↶ الشرح الكامل</a></div>${views[route.view]()}`;
    if(focus) mount.focus({preventScroll:true});
    if(!preserveTop)window.scrollTo({top:0,behavior:'instant'});
    else window.scrollTo({top,behavior:'instant'});
  }
  function refresh(control){
    const exact=control?.matches('[data-lab-field],[data-lab]') ? [control.getAttribute('data-lab-field')?'data-lab-field':'data-lab',control.getAttribute('data-lab-field')||control.getAttribute('data-lab')] : null;
    draw(false,true);
    const qualifier = control?.dataset.value ? `[data-value="${control.dataset.value}"]` : '';
    const next=exact&&mount.querySelector(`[${exact[0]}="${exact[1]}"]${qualifier}:not(:disabled)`);
    if(next)next.focus({preventScroll:true});
    else {
      const target = mount.querySelector('.feedback h4,.feedback') || mount;
      target.setAttribute('tabindex','-1');
      target.focus({preventScroll:true});
    }
  }
  function go(url){
    const dest=new URL(url,location.href);
    if (dest.origin !== location.origin || dest.pathname !== location.pathname) {
      location.assign(dest.href);
      return;
    }
    try{history.pushState({},'',dest.href);draw(true);}catch{location.assign(dest.href);}
  }
  function showFigure(number,button){
    const f=window.COAVisuals.figures[number];
    if(!f)return;
    const dialog=by('figure-popup');
    dialog.classList.remove('is-large');zoomOpener=button;
    dialog.innerHTML=`<div class="toolbar"><h3 id="figure-title" lang="en" dir="ltr">Figure ${e(number)} · ${e(f.title)}</h3><button data-close type="button">إغلاق ×</button></div>
      <div class="zoom-port" tabindex="0">${imageSvg(number)}</div>${window.COAVisuals.explanation(f)}<div class="actions"><button type="button" data-large aria-pressed="false">الحجم الكبير</button>${external(f.source,'المصدر الأصلي')}</div>`;
    dialog.showModal();dialog.querySelector('[data-close]').focus();
  }
  function applyEnglish(){
    const englishOnly=store.getItem('coa.studio.english')==='1';
    document.body.classList.toggle('en-only',englishOnly);
    by('english').setAttribute('aria-pressed',String(englishOnly));
    by('english').textContent=englishOnly?'English + عربي':'English only';
  }
  by('chapter-picker').innerHTML=list.map((c,i)=>`<option value="${i+1}" ${c===chapter?'selected':''}>Chapter ${c} · ${e(info.chapters[c].title)}</option>`).join('');
  by('chapter-picker').addEventListener('change',event=>{
    const selected=Number(event.target.value);
    if(selected<1||selected>list.length)return;
    const shared = ['lab','audit','practice'].includes(route.view) ? route.view : 'home';
    const destination = new URL('studio.html', location.href);
    destination.searchParams.set('lecture', String(selected));
    destination.searchParams.set('view', shared);
    if (previewMode) destination.searchParams.set('preview','1');
    location.assign(destination.href);
  });
  by('english').addEventListener('click',()=>{store.setItem('coa.studio.english',store.getItem('coa.studio.english')==='1'?'0':'1');applyEnglish();});
  by('theme').addEventListener('click',()=>{
    const modes=['light','reading','dark'];
    window.PortalTheme.setTheme(modes[(modes.indexOf(window.PortalTheme.getTheme())+1)%modes.length]);
  });
  document.addEventListener('click',event=>{
    const a=event.target.closest('a[data-route]');
    if(a&&event.button===0&&!event.ctrlKey&&!event.metaKey&&!event.shiftKey&&!event.altKey){event.preventDefault();go(a.href);return;}
    const img=event.target.closest('[data-figure]');
    if(img){showFigure(img.dataset.figure,img);return;}
    const labBtn=event.target.closest('[data-lab]');
    if(labBtn){lab.act(labBtn.dataset.lab,labBtn,mount);refresh(labBtn);return;}
    const b=event.target.closest('[data-do]');
    if(!b)return;
    const id=b.dataset.id, action=b.dataset.do, q=bank[Number(b.dataset.q)];
    if(action==='zoom')return showFigure(b.dataset.ref,b);
    if(action==='step-solution'){if(stepSolutions.has(id))stepSolutions.delete(id);else stepSolutions.add(id);}
    else if(action==='reviewed'){
      saveValue(storageKey+'reviewed',route.topic,viewed()[route.topic]?undefined:true);
      if(topics.every(t=>viewed()[t.id]))recorder?.complete();
    } else if(action==='transfer'||action==='transfer-retry'){
      const task=guide.drills[safeN(route.item,guide.drills.length-1)];
      const n=Number(b.dataset.value);
      if(action==='transfer'&&(!Number.isInteger(n)||n<0||n>=task.options.length))return;
      saveValue(storageKey+'transfer',task.id,action==='transfer'?n:undefined);
    } else if(action==='topic-choice'&&q?.options){
      const n=Number(b.dataset.value);
      if(!Number.isInteger(n)||n<0||n>=q.options.length)return;
      saveValue(bankKey,b.dataset.q,n);
    } else if(action==='selfgrade'&&q&&!q.options){
      if(!['correct','wrong'].includes(b.dataset.value))return;
      saveValue(bankKey,b.dataset.q,b.dataset.value);
    } else if(action==='open-model')unfolded.add(id);
    else if(action==='retry'&&q){saveValue(bankKey,b.dataset.q,undefined);unfolded.delete(q.id);}
    else if(action==='recall'){if(recalled.has(id))recalled.delete(id);else recalled.add(id);}
    refresh();
  });
  mount.addEventListener('input',event=>{
    const x=event.target;
    if(x.hasAttribute('data-draft'))saveValue(bankKey+'_drafts',x.dataset.draft,x.value);
    if(x.hasAttribute('data-step-draft'))saveValue(storageKey+'predictions',x.dataset.stepDraft,x.value);
    if(x.hasAttribute('data-recall-draft'))saveValue(storageKey+'recall',x.dataset.recallDraft,x.value);
  });
  mount.addEventListener('change',event=>{
    const x=event.target;
    if(x.hasAttribute('data-lab-field')){lab.field(x.dataset.labField,x.value);refresh(x);}
    if(x.id==='topic-picker')go(href('read',{topic:x.value}));
    if(x.id==='term-picker')go(href('read',{topic:route.topic,part:'terms',item:x.value}));
    if(x.id==='problem-picker')go(href('problems',{task:x.value}));
  });
  by('figure-popup').addEventListener('click',event=>{
    const dialog=by('figure-popup');
    if(event.target.closest('[data-close]'))dialog.close();
    const b=event.target.closest('[data-large]');
    if(b){const large=dialog.classList.toggle('is-large');b.setAttribute('aria-pressed',String(large));b.textContent=large?'ملاءمة للشاشة':'الحجم الكبير';}
  });
  by('figure-popup').addEventListener('close',()=>zoomOpener?.focus({preventScroll:true}));
  window.addEventListener('popstate',()=>draw(true));
  window.addEventListener('hashchange',()=>draw(true));
  window.COAVisuals.enable(mount);
  applyEnglish();draw();
})();
