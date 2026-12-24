/* Local-only study state; no account or upload. URLs are shareable without sharing progress. */
(() => {
  'use strict';
  const {units} = window.DSFinal;
  const evidence = window.DSFinalEvidence;
  const course = window.COURSES_DATA.find(c => c.id === 'data-structure');
  const params = new URLSearchParams(location.search);
  const views = ['lesson','summary','practice','plan','evidence'];
  const view = views.includes(params.get('view')) ? params.get('view') : 'plan';
  const unit = units.find(u => String(u.id) === params.get('unit')) || units[0];
  const nativePage = {lesson:'lesson',summary:'summary',practice:'quiz'};
  if(nativePage[view]){
    const dest=new URL(nativePage[view]+'.html',location.href);
    dest.searchParams.set(view==='practice'?'chapter':'lecture',String(unit.id));
    if(params.has('slide')) dest.searchParams.set('slide',params.get('slide'));
    if(params.has('mode')) dest.searchParams.set('mode',params.get('mode'));
    location.replace(dest); return;
  }
  const main = document.getElementById('content');
  const el = (tag, text, cls) => {const n=document.createElement(tag);if(text!=null)n.textContent=text;if(cls)n.className=cls;return n;};
  const link = (t,href,cls) => {const a=el('a',t,cls);a.href=href;return a;};
  const url = (v,u) => '?view='+v+(u?'&unit='+u.id:'');
  // A self-reported revision checklist, separate from the graded portal completion.
  const getKey = u => 'ds:revision:2026-27:' + u.catalogId;
  const done = u => window.PortalStorage.getItem(getKey(u)) === '1';
  const card = (parent,heading) => {const c=el('section',null,'card');if(heading)c.append(el('h3',heading));parent.append(c);return c;};
  const note = (p,s) => p.append(el('p',s,'note'));
  const localized = n => n.toLocaleString('ar-EG');
  document.querySelectorAll('header nav a').forEach(a=>{const next=new URL(a.href).searchParams.get('view');if(['lesson','summary','practice'].includes(next))a.href=url(next,unit);if(next===view)a.setAttribute('aria-current','page');});
  function toolbar(){
    const header=document.querySelector('header'),bar=el('div',null,'actions');
    const theme=el('button','تبديل مظهر القراءة'),size=el('button','تكبير النص'),print=el('button','طباعة المراجعة');
    const scale=Number(window.PortalStorage.getItem('ds:reader:scale'))===1.16;
    function apply(large){document.documentElement.style.fontSize=large?'116%':'';size.setAttribute('aria-pressed',String(large));size.textContent=large?'حجم النص العادي':'تكبير النص';}
    theme.addEventListener('click',()=>window.PortalTheme?.cycleTheme?.());
    size.addEventListener('click',()=>{const next=size.getAttribute('aria-pressed')!=='true';apply(next);window.PortalStorage.setItem('ds:reader:scale',next?'1.16':'1');});
    print.addEventListener('click',()=>window.print());apply(scale);bar.append(theme,size,print);header.append(bar);
  }
  toolbar();
  function tracker(u,parent,onchange){
    const label=el('label',null,'check'); const input=el('input');input.type='checkbox';input.checked=done(u);
    const status=el('span');status.setAttribute('role','status');label.append(input,document.createTextNode(' ذاكرت المحاضرة'));parent.append(label,status);
    input.addEventListener('change',()=>{const saved=window.PortalStorage.setItem(getKey(u),input.checked?'1':'0');
      status.textContent=saved?(input.checked?'اتحفظت كمذاكرة.':'اتشالت من المكتمل.'):'التحديد للجلسة الحالية فقط؛ الحفظ على الجهاز غير متاح.';onchange?.();});
  }
  function plan(){
    main.append(el('h2','خريطة المنهج'),el('p','دي قائمة مراجعتك الشخصية، مش نتيجة الكويز أو اكتمال الدرس في البوابة.'));
    note(main,'ملف ٠ مقدمة للمقرر، وبعده ٩ محاضرات للمذاكرة. Hashing موجود كإثراء في أرشيف الموقع، مش من الموضوعات اللي حددتها الدكتورة للفاينل.');
    const intro=course.lectures.find(l=>l.id===0);main.append(link('٠ · مقدمة المقرر ومتطلباته',intro.driveViewUrl));
    const counter=el('p',null,'result');counter.setAttribute('role','status');main.append(counter);
    const update=()=>{const remaining=units.filter(u=>!done(u));counter.textContent='ذاكرت '+localized(units.length-remaining.length)+' من ٩. '+(remaining.length?'المتبقي: '+remaining.map(u=>u.title).join('، '):'كل المحاضرات متعلّمة كمكتملة؛ اختبر نفسك بورقة سابقة.');};update();
    const grid=el('div',null,'grid');main.append(grid);for(const u of units){const c=card(grid,localized(u.id)+' · '+u.title);c.append(el('p',u.en),link('افتح الدرس',url('lesson',u)));tracker(u,c,update);}
  }
  function archive(){
    main.append(el('h2','الامتحانات السابقة وأولويات المراجعة'));note(main,evidence.method);
    main.append(link('بنك الأسئلة حسب رقم السؤال والموضوع والنوع', 'source-bank.html','pill'));
    const sourceIds={f21:'F21',f22:'F22',f23:'F23',f25:'F25-26',m24:'M24',m25:'M25',quiz1:'Quiz1'};
    for(const paper of evidence.papers){const c=card(main,paper.label);c.id=paper.id;c.append(el('p',paper.format),el('p',paper.scope));if(paper.sections){const list=el('ul');paper.sections.forEach(x=>list.append(el('li',x)));c.append(list);}
      c.append(link('تدرّب على أسئلة الورقة','source-bank.html?exam='+sourceIds[paper.id],'pill'));
      if(paper.bank)c.append(document.createTextNode(' · '),link('البنك السابق للمقارنة','question-bank.html?source='+paper.bank,'pill'));}
    const c=card(main,'تكرار الموضوعات في العينة');c.append(el('p',evidence.denominator));const wrap=el('div',null,'table-wrap');const t=el('table');const head=el('thead');const h=el('tr');['الفكرة','عدد الأوراق','مصدر المشاهدة'].forEach(s=>{const th=el('th',s);th.scope='col';h.append(th);});head.append(h);t.append(head);const b=el('tbody');
    for(const r of evidence.patterns){const tr=el('tr');const th=el('th',r.topic);th.scope='row';tr.append(th,el('td',localized(r.in.length)+' / '+localized(evidence.sample.length)),el('td',Object.entries(r.refs).map(([id,ref])=>id+': '+ref).join(' · ') || 'غير مرصود في الأجزاء المقروءة'));b.append(tr);}t.append(b);wrap.append(t);c.append(wrap);
    note(main,'استعمل التكرار لترتيب المراجعة، مش لاستبعاد موضوع مقرر ولا كتوقع لنسبة مجيئه.');main.append(link('كل بنك الموقع: حسب نوع السؤال أو المصدر','question-bank.html','pill'));
  }
  if(view==='plan') plan();
  else{
    archive();const anchor=document.getElementById(location.hash.slice(1));
    if(anchor)requestAnimationFrame(()=>anchor.scrollIntoView());
  }
})();
