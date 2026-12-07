const test=require('node:test');
const assert=require('node:assert/strict');
const {portal}=require('./helpers.cjs');
function media(){const env=portal();env.context.document.baseURI='https://example.test/Sem2_portal/';env.load('js/shared/media.js');return env.context.PortalMedia;}
test('media URLs reject executable schemes but retain local material files',()=>{
  const api=media();for(const url of ['javascript:alert(1)','data:text/html,bad','vbscript:bad',''])assert.equal(api.safeURL(url),'');
  assert.equal(api.safeURL('materials/test.pdf'),'https://example.test/Sem2_portal/materials/test.pdf');
});
test('YouTube and Drive IDs produce supported preview URLs',()=>{
  const api=media();assert.equal(api.embedURL('https://youtu.be/abc_123?si=ignored'),'https://www.youtube.com/embed/abc_123?autoplay=1');
  assert.equal(api.embedURL('https://www.youtube.com/watch?v=xyz'),'https://www.youtube.com/embed/xyz?autoplay=1');
  assert.equal(api.embedURL('https://www.youtube.com/playlist?list=PL123'),'https://www.youtube.com/embed/videoseries?list=PL123&autoplay=1');
  assert.equal(api.embedURL('https://drive.google.com/file/d/drive123/view?usp=sharing'),'https://drive.google.com/file/d/drive123/preview');
});
test('Drive folders and lookalike hosts are not treated as embeddable files',()=>{
  const api=media();assert.equal(api.canPreviewSite('https://drive.google.com/drive/folders/abc'),false);
  assert.equal(api.canPreviewSite('https://drive.google.com/drive/u/0/folders/abc'),false);
  assert.equal(api.canPreviewSite('https://drive.google.com/drive/u/2/folders/xyz123'),false);
  assert.equal(api.canPreviewSite('javascript:alert(1)'),false);
  assert.equal(api.embedURL('https://evil.test/?v=123'),'https://evil.test/?v=123');
  assert.equal(api.canPreviewSite('https://example.test/course'),true);
});
test('PortalMedia rejects bare # while keeping in-page fragments, supports mobile/shorts/trailing-slash YouTube, and handles missing document/span safely',()=>{
  const env=portal();
  env.context.document.baseURI='https://example.test/Sem2_portal/';
  env.load('js/shared/media.js');
  const api=env.context.PortalMedia;
  assert.equal(api.safeURL('#'),'');
  assert.equal(api.safeURL('  #  '),'');
  assert.equal(api.safeURL('#main'),'https://example.test/Sem2_portal/#main');
  assert.equal(api.safeURL('#library'),'https://example.test/Sem2_portal/#library');
  assert.equal(api.embedURL('https://m.youtube.com/watch?v=mob_123'),'https://www.youtube.com/embed/mob_123?autoplay=1');
  assert.equal(api.embedURL('https://www.youtube.com/shorts/short_99'),'https://www.youtube.com/embed/short_99?autoplay=1');
  assert.equal(api.embedURL('https://www.youtube.com/shorts/short_99/'),'https://www.youtube.com/embed/short_99?autoplay=1');
  assert.equal(api.embedURL('https://youtu.be/trail_12/'),'https://www.youtube.com/embed/trail_12?autoplay=1');
  // Missing document guard
  const savedDoc=env.context.document;
  env.context.document=undefined;
  assert.equal(api.safeURL('https://example.test/ok.pdf'),'https://example.test/ok.pdf');
  assert.equal(api.safeURL('#'),'');
  env.context.document=savedDoc;
});
test('PortalUI.escapeHtml preserves 0 and returns empty string for nullish values',()=>{
  const env=portal();
  env.load('js/shared/ui.js');
  const esc=env.context.PortalUI.escapeHtml;
  assert.equal(esc(0),'0');
  assert.equal(esc(null),'');
  assert.equal(esc(undefined),'');
  assert.equal(esc('<script>"&\''),'&lt;script&gt;&quot;&amp;&#39;');
});
test('PortalStorage.removeItem and cross-tab storage events clear stale unsaved/memory state',()=>{
  const fs=require('node:fs');
  const path=require('node:path');
  const vm=require('node:vm');
  const backing=new Map([['k1','v1'],['k2','v2']]);
  let failWrite=true;
  const listeners={};
  const localStorage={
    getItem(k){return backing.has(k)?backing.get(k):null;},
    setItem(k,v){if(failWrite)throw new Error('Quota');backing.set(k,String(v));},
    removeItem(k){if(failWrite)throw new Error('Quota');backing.delete(k);}
  };
  const ctx={
    console,
    localStorage,
    addEventListener(type,fn){(listeners[type]=listeners[type]||[]).push(fn);}
  };
  ctx.window=ctx;
  ctx.globalThis=ctx;
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.resolve(__dirname,'../js/shared/storage.js'),'utf8'),ctx);
  const store=ctx.PortalStorage;
  assert.equal(typeof store.removeItem,'function');
  // Write fails -> stays unsaved in memory
  assert.equal(store.setItem('k1','local-unsaved'),false);
  assert.equal(store.getItem('k1'),'local-unsaved');
  // Remote tab updates k1 -> clears unsaved & updates memory
  failWrite=false;
  backing.set('k1','remote-v2');
  for(const fn of listeners.storage||[])fn({key:'k1',newValue:'remote-v2',storageArea:localStorage});
  assert.equal(store.getItem('k1'),'remote-v2');
  // removeItem removes from backing & memory
  assert.equal(store.removeItem('k1'),true);
  assert.equal(store.getItem('k1'),null);
  assert.equal(backing.has('k1'),false);
  // Remote clear() clears stale unsaved & memory entries
  failWrite=true;
  assert.equal(store.setItem('k2','unsaved-k2'),false);
  backing.clear();
  for(const fn of listeners.storage||[])fn({key:null,newValue:null,storageArea:localStorage});
  assert.equal(store.getItem('k2'),null);
});
test('PortalLessonLocation resolves lecture-2/aliases, explicit view=topics, anchor query, rejects slide-0/negative, handles NaN timestamps, and keeps #original/#explanation consistent',()=>{
  const {PortalLessonLocation}=require('../js/shared/lesson-location.js');
  // Alias resolution
  assert.equal(PortalLessonLocation.toWorkspaceUrl('lecture-2',{anchor:'block-2'}),'study/db/lesson.html?lecture=2#topic-block-2');
  assert.equal(PortalLessonLocation.toWorkspaceUrl('DB-LEC2',{slide:3}),'study/db/lesson.html?lecture=2&slide=3');
  assert.equal(PortalLessonLocation.toWorkspaceUrl('db-lec3',{slide:4}),'study/db/lesson.html?lecture=3&slide=4');
  assert.equal(PortalLessonLocation.toWorkspaceUrl('Chapter1',{anchor:'block-1'}),'study/db/lesson.html?lecture=2#topic-block-1');
  assert.equal(PortalLessonLocation.toWorkspaceUrl('Chapter2',{anchor:'block-1'}),'study/db/lesson.html?lecture=3#topic-block-1');
  // Explicit ?view=topics overrides saved state
  const explicitTopics=PortalLessonLocation.resolveLocation({
    lectureKey:'2',
    url:'http://localhost/study/db/lesson.html?lecture=2&view=topics',
    lastUsed:{key:'["database-systems","lecture","2"]',actionId:'internal-study'},
    studyItem:{reader:{slideId:9,tab:'explanation',updatedAt:'2026-11-08T10:00:00Z'}},
    bridge:{version:1,anchor:'practice',updatedAt:'2026-11-08T11:00:00Z',checks:[]}
  });
  assert.equal(explicitTopics.view,'topics');
  assert.equal(explicitTopics.source,'url');
  // Legacy ?anchor=block-3
  const anchorParam=PortalLessonLocation.resolveLocation({
    lectureKey:'2',
    url:'http://localhost/study/db/lesson.html?lecture=2&anchor=block-3'
  });
  assert.equal(anchorParam.view,'topics');
  assert.equal(anchorParam.topicId,'block-3');
  assert.equal(anchorParam.anchor,'topic-block-3');
  // Reject slide-0 and negative slide numbers
  assert.equal(PortalLessonLocation.normalizeAnchor('slide-0'),null);
  assert.equal(PortalLessonLocation.normalizeAnchor('slide--5'),null);
  assert.equal(PortalLessonLocation.normalizeAnchor('slide-card-0'),null);
  // NaN reader.updatedAt must not block valid bridge.updatedAt
  const nanReaderTs=PortalLessonLocation.resolveLocation({
    lectureKey:'2',
    studyItem:{reader:{slideId:5,tab:'explanation',updatedAt:'not-a-date'}},
    bridge:{version:1,anchor:'topic-block-4',updatedAt:'2026-11-08T11:00:00Z',checks:[]}
  });
  assert.equal(nanReaderTs.view,'topics');
  assert.equal(nanReaderTs.topicId,'block-4');
  // Consistent #original and #explanation
  assert.equal(PortalLessonLocation.toWorkspaceUrl('2',{anchor:'original'}),'study/db/lesson.html?lecture=2&tab=original');
  assert.equal(PortalLessonLocation.toWorkspaceUrl('2',{anchor:'explanation'}),'study/db/lesson.html?lecture=2&view=topics');
  const origHash=PortalLessonLocation.resolveLocation({lectureKey:'2',url:'http://localhost/study/db/lesson.html?lecture=2#original'});
  assert.equal(origHash.view,'slides');
  assert.equal(origHash.tab,'original');
});
test('PortalQuizChoices present() and order() agree when explanation contains ordinal phrasing',()=>{
  const fs=require('node:fs');
  const path=require('node:path');
  const vm=require('node:vm');
  const ctx={
    console,
    URLSearchParams,
    Math,
    location:{pathname:'/Sem2_portal/study/db/lesson.html',search:'?lecture=2&view=practice'},
    sessionStorage:{getItem(){return '0';},setItem(){}},
    document:{readyState:'loading',addEventListener(){},querySelectorAll(){return [];}},
    addEventListener(){}
  };
  ctx.window=ctx;
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.resolve(__dirname,'../js/shared/quiz-choices.js'),'utf8'),ctx);
  const q={
    id:1,
    question:'Pick the correct statement',
    options:['Alpha','Beta','Gamma','Delta'],
    correct:0,
    explanation:'The first option is correct because Alpha.'
  };
  const key='full:1:'+q.question;
  const presented=ctx.PortalQuizChoices.present(q,key);
  const order=ctx.PortalQuizChoices.order(key,q.options,q.question,q.explanation);
  const order3=ctx.PortalQuizChoices.order(key,q.options,q.question);
  assert.deepEqual([...presented.options],q.options);
  assert.deepEqual([...order],[0,1,2,3]);
  assert.deepEqual([...order3],[0,1,2,3]);
});
test('PortalLessonSource getPracticeBanks guards non-iterable options and maps bank UIDs cleanly',()=>{
  const source=require('../js/shared/lesson-source.js');
  const banks=source.getPracticeBanks('2',{
    'database-systems':{
      '2':{
        slides:[{num:1,title:'S1',quiz:{question:'Q?',options:null,correct:0,explanation:'E'}}],
        fullQuiz:[]
      }
    }
  });
  assert.equal(banks.slideQuestions.length,1);
  assert.deepEqual(banks.slideQuestions[0].options,[]);
});
