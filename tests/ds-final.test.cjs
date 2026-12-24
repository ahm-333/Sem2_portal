'use strict';
const assert=require('node:assert/strict');
const test=require('node:test');
const fs=require('node:fs');
const vm=require('node:vm');
const {units}=require('../study/ds/final-data.js');
const evidence=require('../study/ds/final-evidence.js');
function script(name,ctx){vm.runInNewContext(fs.readFileSync(require.resolve('../'+name),'utf8'),ctx);}
test('every required unit resolves to an existing canonical lecture without changing saved catalog IDs',()=>{
  const ctx={window:{}};script('js/courses-data.js',ctx);
  const cs=ctx.window.COURSES_DATA.find(x=>x.id==='data-structure');
  assert.equal(cs.code,'CS200');assert.deepEqual(units.map(u=>u.id),[1,2,3,4,5,6,7,8,9]);
  assert.deepEqual([...cs.lectures.filter(l=>!l.supplementary).map(l=>l.id)],[0,...units.map(u=>u.catalogId)]);
  for(const u of units){const l=cs.lectures.find(l=>l.id===u.catalogId);assert.ok(fs.existsSync(l.localFile));assert.equal(u.steps.length,3);
    assert.equal(u.questions.length,2);for(const q of u.questions){assert.ok(q.options[q.answer]);assert.ok(q.why);}}
  assert.match(cs.lectures.find(l=>l.supplementary).title,/Hashing/);
});
test('source numbers are unique, nonempty and paper denominators exclude midterms and quizzes',()=>{
  const ctx={window:{}};script('study/ds/source-cards.js',ctx);const rows=ctx.window.DSSourceCards;
  assert.equal(rows.length,279);assert.equal(rows.filter(r=>r.exam!=='Practice').length,263);assert.equal(new Set(rows.map(r=>r.id)).size,rows.length);for(const r of rows){assert.ok(r.ref&&r.topic&&r.type&&r.answer&&r.prompt);}
  const finals=evidence.papers.filter(p=>p.kind==='final').map(p=>p.short);
  assert.deepEqual(new Set(evidence.sample),new Set(finals));for(const p of evidence.patterns){assert.equal(new Set(p.in).size,p.in.length);assert.ok(p.in.every(s=>finals.includes(s)));}
});


test('algorithm labs preserve inputs and implement the named operations',()=>{
  const {trace}=require('../study/ds/labs.js');
  const a=[5,3,4,1],sorted=[1,3,4,5];
  for(const mode of ['insertion','selection','bubble'])assert.deepEqual(trace(mode,a,0).at(-1).state,sorted);
  assert.deepEqual(a,[5,3,4,1]);assert.throws(()=>trace('binary',a,0));
  assert.match(trace('binary',[1,2,3],2).at(-1).why,/1/);
  assert.deepEqual(trace('inorder',[8,3,10,6],0).at(-1).state,[3,6,8,10]);
  assert.deepEqual(trace('preorder',[8,3,10,6],0).at(-1).state,[8,3,6,10]);
  assert.deepEqual(trace('postorder',[8,3,10,6],0).at(-1).state,[6,3,10,8]);
  const graph=[1,2,1,3,2,4,3,4];assert.deepEqual(trace('bfs',graph,1).at(-1).state,[1,2,3,4]);assert.deepEqual(trace('dfs',graph,1).at(-1).state,[1,2,4,3]);
  assert.throws(()=>trace('bfs',[1,2,3],1));assert.throws(()=>trace('sum',[99],0));assert.match(trace('sum',[4],0).at(-1).why,/10/);
  assert.match(trace('priority',[2,8,5],0)[4].why,/8/);assert.match(trace('queue',[2,8,5],0)[4].why,/2/);
  assert.match(trace('row_major_2d',[4,3,2,1],1000).at(-1).why,/1028/);
  assert.ok(trace('stack_bounded',[4,9,2,7],3).some(s=>/Overflow/.test(s.why)));
  assert.ok(trace('circular_queue',[10,20,30,40],3).some(s=>/Full!/.test(s.why)));
  assert.match(trace('selection',[5,3,4,1],0).at(-1).why,/مقارنات: 6/);
});

test('all 450 source page images have one, and only one, contextual note',()=>{
  const ctx={window:{}};script('study/ds/slide-notes.js',ctx);const notes=ctx.window.DSSlideNotes;
  const totals=[53,40,41,36,101,68,34,25,52];assert.equal(Object.values(notes).flat().length,78);
  totals.forEach((n,i)=>{
    const pages=Array.from(notes[i+1]).flatMap(g=>{assert.ok(g.title&&g.why&&g.check&&g.answer);return Array.from({length:g.to-g.from+1},(_,j)=>j+g.from);});
    assert.deepEqual(pages,Array.from({length:n},(_,j)=>j+1));
    for(const k of pages){const bytes=fs.readFileSync('materials/slides/ds-lec'+(i+1)+'/slide_'+k+'.webp');assert.equal(bytes.toString('ascii',8,12),'WEBP');}
  });
});

test('the subject uses the real Graphics engines with course-isolated state and sourced practice',()=>{
  const w={};const ctx={window:w,location:{search:'?lecture=5'},URLSearchParams};
  for(const name of ['final-data','final-evidence','source-cards','slide-notes','slide-pages','quiz-drills','rich-lec-1-3','rich-lec-4-6','rich-lec-7-9','native-data'])script('study/ds/'+name+'.js',ctx);
  assert.equal(w.CG_SLIDE_LESSONS[5].slides.length,101);assert.equal(w.CG_SLIDE_LESSONS[5].courseLabel,'Data Structures');
  const individual=Object.values(w.DSSlidePages).flat();assert.equal(individual.length,450);assert.equal(new Set(individual.map(s=>s.caption)).size,450);
  assert.match(w.CG_SLIDE_LESSONS[5].slides[83].explanation[0],/front/);assert.ok(w.CG_SLIDE_LESSONS[5].slides.every(s=>s.notebook.lines.length&&s.explanation.length>=2&&s.points.length>=2));
  assert.ok(w.CG_SLIDE_LESSONS[5].slides[0].easyGuide&&w.CG_SLIDE_LESSONS[5].slides[0].depth.formula);
  assert.equal(w.CG_SLIDE_LESSONS[5].slides.filter(s=>s.examSpot).length,5);assert.equal(Object.keys(w.CG_SUMMARIES).length,9);
  for(const sum of Object.values(w.CG_SUMMARIES)){assert.ok(sum.comparisons[0].rows.length>=5&&sum.traps.length>=5);}
  const chapters=Object.values(w.CG_CHAPTER_QUIZZES);assert.ok(chapters.every(c=>c.questions.length>=12));
  for(const q of chapters.flatMap(c=>c.questions)){assert.ok(q.options.length>=4);assert.equal(new Set(q.options).size,q.options.length);assert.ok(q.correct>=0 && q.correct<q.options.length && q.whyPoints[0]);}
  assert.equal(Object.values(w.CG_PAST_EXAMS).reduce((n,p)=>n+p.questions.length,0),263);
  assert.match(w.CG_PAST_EXAMS.f25.questions.find(q=>q.num==='4.II').section,/مش بند صريح/);
  assert.ok(w.CG_PAST_EXAMS.f21.questions.some(q=>q.type==='tf'));
  assert.ok(w.CG_PAST_EXAMS.f25.questions.every(q=>q.type==='essay'&&!q.options));
  const paths=w.DSFinal.paths;assert.deepEqual(Array.from(paths,p=>p.steps.length),[6,6,6]);assert.ok(paths.every(p=>p.steps.every(s=>s.action.tab&&s.cta)));
  for(const name of ['lesson','summary','quiz']){
    const markup=fs.readFileSync('study/ds/'+name+'.html','utf8');assert.match(markup,new RegExp('src="\.\./cg/'+name+'\.js"'));assert.doesNotMatch(markup,/src="data\/lec|id=computer-graphics|CS222/);
  }
});
