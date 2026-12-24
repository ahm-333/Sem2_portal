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
