const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const {test} = require('node:test');
const {scenario, assertSoundPage} = require('../support/browser.cjs');
const {root} = require('../support/portal.cjs');
const folder = path.join(root,'study','arch','studio');
const scope = vm.createContext({});
vm.runInContext(fs.readFileSync(path.join(folder,'models.js'),'utf8'),scope);
const m = scope.COAStudioModels;
const plain = obj => JSON.parse(JSON.stringify(obj));

test('the studio computes source-specific traces, preemption boundaries and actual service time',()=>{
  const a=m.trace('sheet');
  assert.equal(a.length,7);
  assert.equal(a[1].pc,0x216);
  assert.equal(a[4].ac,0x101a);
  assert.equal(a[4].memory[0x401],0x1008);
  assert.equal(a.at(-1).memory[0x401],0x101a);
  const paper=m.trace('final');
  assert.equal(paper[4].mar,0x801);
  assert.equal(paper.at(-1).mar,0x803);
  assert.equal(paper.at(-1).memory[0x803],12);
  assert.equal(m.trace('lecture')[0].ac,null);
  for (const equal of [false,true]) {
    const intervals=m.interrupts(equal);
    assert.equal(intervals.at(-1).end,50);
    const starts = Object.fromEntries(['Printer','Disk','Communications'].map(name=>[name,intervals.find(x=>x.who===name).start]));
    assert.equal(starts.Disk,equal?26:19);
    for (const [id,expected] of [['User',20],['Printer',10],['Communications',10],['Disk',10]]) {
      assert.equal(intervals.reduce((sum,span)=>sum+(span.who===id?span.end-span.start:0),0),expected);
    }
  }
});

test('cache geometry reconstructs every byte address and distinguishes conflict hits from misses',()=>{
  for (const mapping of ['direct','four','fully']) {
    for(let a=0;a<8192;a++) {
      const g=m.splitAddress(a,mapping);
      assert.equal(g.tagBits+g.indexBits+g.offsetBits,13);
      assert.equal((g.tag*g.sets+g.set)*16+g.offset,a);
    }
    const c=new Map();
    const hits=[0,1024,0].map(a=>m.readCache(c,a,mapping).hit);
    assert.deepEqual(hits,[false,false,mapping!=='direct']);
  }
  assert.equal(m.splitAddress(-1,'direct'),null);
  assert.equal(m.splitAddress(8192,'four'),null);
  const c=new Map();
  for(const a of [0,256,512,768,0])m.readCache(c,a,'four');
  assert.equal(m.readCache(c,1024,'four').evicted,16);
});

test('remaining models have explicit bounds and do not allocate millions of pipeline grid cells',()=>{
  assert.equal(m.dram(2047,2047).word,4194303);
  assert.equal(m.dram(2048,1),null);
  for(const mode of ['poll','irq','dma']) {
    const end=m.ioFlow(mode,4).at(-1);
    assert.equal(end.copies,mode==='dma'?0:4);
    assert.equal(end.notices,mode==='irq'?4:mode==='dma'?1:0);
  }
  const p=m.pipeline(5,1500000,false);
  assert.equal(p.cycles,1500004);
  assert.equal(p.serial,7500000);
  assert.equal(p.rows.length,5);
  assert.equal(m.pipeline(6,9,false).cycles,14);
  assert.equal(m.pipeline(5,1,true).cycles,5);
  assert.equal(m.pipeline(5,6,true).cycles,11);
  assert.equal(m.sequences.indirect[0][2],'C8');
});

test('every chapter has new referenced teaching and detailed honest video evidence',()=>{
  const dataScope=vm.createContext({window:{}});
  vm.runInContext(fs.readFileSync(path.join(folder,'content.js'),'utf8'),dataScope);
  const chapters=Object.values(dataScope.window.COA_STUDIO_DATA.chapters);
  assert.equal(chapters.length,8);
  assert.equal(chapters.reduce((n,c)=>n+c.sheetCount,0),61);
  assert.equal(chapters.reduce((n,c)=>n+c.videos.length,0),25);
  for(const g of chapters) {
    assert.ok(g.extensions.length>=2);
    assert.equal(g.drills.length,3);
    assert.deepEqual(plain(g.sourceReview.missingPages),[]);
    assert.deepEqual(plain(g.sourceReview.missingSlides),[]);
    assert.ok(g.drills.every(q=>q.options.length===q.why.length&&q.options[q.right]));
    assert.ok(g.videos.every(v=>v.basis&&v.topic&&v.url.startsWith('https://')));
    assert.ok(fs.existsSync(path.join(root,g.book)));
  }
});

scenario('the published reading route shows every full chapter even after a saved studio preference', async ({page, open, savedValue}) => {
  const chapters = [[1, 1, 9], [2, 3, 9], [3, 4, 5], [4, 5, 4], [5, 7, 5], [6, 14, 5], [7, 20, 3], [8, 10, 5]];
  for (const [ordinal, chapter, topics] of chapters) {
    await open(`study/arch/lesson.html?lecture=${ordinal}`);
    await page.locator('#arch-reader-root .arch-body').waitFor();
    assert.match(page.url(), /\/lesson\.html/);
    assert.match(await page.title(), new RegExp(`Chapter ${chapter} `));
    assert.equal(await page.locator('.arch-body > .arch-unit:not(#recap)').count(), topics);
    assert.equal(await page.locator('.arch-body .arch-recall').count(), topics);
    const detailCounts = {"1": 49, "3": 35, "4": 16, "5": 12, "7": 13, "14": 16, "20": 9, "10": 19};
    assert.equal(await page.locator('.rr-idea-card').count(), topics);
    assert.equal(await page.locator('.rr-idea-card .arch-intro').count(), topics);
    assert.equal(await page.locator('.rr-idea-card .rr-idea-en').count(), topics);
    assert.equal(await page.locator('.arch-body .arch-term-card').count(), detailCounts[chapter]);
    assert.equal(await page.locator('.rr-idea-card .arch-term-card').count(), 0);
    assert.equal(await page.locator('.arch-body #recap').count(), 1);
    assert.equal(await page.locator('.arch-unit .arch-assess').count(), 0);
    assert.equal(await page.locator('#chapter-quiz .arch-assess').count(), topics);
    assert.equal(await page.locator('#station-nav, [data-lab-kind]').count(), 0);
  }
  assert.deepEqual(await savedValue('sem2_arch_chapter_quiz_v3_1'), {'0':'correct', '10':1});
  assert.deepEqual(await savedValue('sem2_arch_chapter_quiz_v3_1_drafts'), {'0':'My saved English answer'});
}, {saved:{'coa.reader.edition':'studio', 'sem2_arch_chapter_quiz_v3_1':{'0':'correct','10':1},
  'sem2_arch_chapter_quiz_v3_1_drafts':{'0':'My saved English answer'}}});

scenario('old studio reader bookmarks and lab-to-lesson links return to the full continuous chapter', async ({page, open}) => {
  await open('study/arch/studio.html');
  await page.locator('#design.arch-unit').waitFor();
  await open('study/arch/studio.html?lecture=2&edition=studio&view=read&topic=registers&part=quiz');
  await page.locator('#registers-questions .rr-quiz-paper').waitFor();
  assert.match(page.url(), /lesson\.html\?lecture=2#registers-questions$/);
  assert.equal(await page.locator('.arch-body > .arch-unit:not(#recap)').count(), 9);
  await open('study/arch/studio.html?lecture=2#sheet-38');
  await page.locator('article#sheet-38 .cw-result').waitFor();
  await open('study/arch/studio.html?lecture=3&view=lab');
  await page.locator('[data-lab-kind="4"]').waitFor();
  await page.locator('#station-nav a').filter({hasText:'افهم'}).click();
  await page.locator('#memory-basics.arch-unit').waitFor();
  assert.equal(await page.locator('#cache-mapping, #cache-workshop, #recap').count(), 3);
  await assertSoundPage(page);
}, {phone:true,theme:'reading'});

scenario('all eight chapters have independent accessible lab screens on a small phone',async({page,open})=>{
  for(const [lecture,chapter] of [[1,1],[2,3],[3,4],[4,5],[5,7],[6,14],[7,20],[8,10]]){
    await open(`study/arch/studio.html?lecture=${lecture}&view=lab`);
    await page.locator(`[data-lab-kind="${chapter}"]`).waitFor();
    assert.ok(await page.locator('#station-nav a[aria-current="page"]').isVisible());
    await assertSoundPage(page,`Studio lab ${chapter}`);
  }
},{phone:true,viewport:{width:350,height:800},theme:'dark'});

scenario('studio labs respond to changes in cache geometry, DRAM signals, pipeline assumptions and control lines',async({page,open})=>{
  await open('study/arch/studio.html?lecture=3&view=lab');
  await page.locator('[data-lab="cache-demo"]').click();
  assert.match(await page.locator('.lab-live .feedback').innerText(),/MISS/);
  await page.locator('[data-lab-field="mapping"]').selectOption('four');
  await page.locator('[data-lab="cache-demo"]').click();
  assert.match(await page.locator('.lab-live .feedback').innerText(),/HIT/);
  await page.locator('[data-lab-input="address"]').fill('8192');
  await page.locator('[data-lab="read-cache"]').click();
  assert.ok(await page.locator('.fieldnote').isVisible());
  await open('study/arch/studio.html?lecture=4&view=lab');
  await page.locator('[data-lab-field="op"]').selectOption('write');
  await page.locator('[data-lab-input="nibble"]').fill('3');
  await page.locator('[data-lab="load-chip"]').click();
  for(let i=0;i<4;i++)await page.locator('[data-lab="next"]').click();
  await page.locator('[data-lab-field="op"]').selectOption('read');
  for(let i=0;i<3;i++)await page.locator('[data-lab="next"]').click();
  assert.match(await page.locator('.lab-live .examline').innerText(),/3H/);
  await open('study/arch/studio.html?lecture=6&view=lab');
  await page.locator('[data-lab-field="n"]').selectOption('1500000');
  assert.match(await page.locator('.lab-grid').innerText(),/1,500,004/);
  await open('study/arch/studio.html?lecture=7&view=lab');
  await page.locator('[data-lab="pin"][data-value="C2"]').click();
  await page.locator('[data-lab="check-pins"]').click();
  assert.ok(await page.locator('.feedback.good').isVisible());
});

scenario('one-step problem predictions, transfer feedback and the original exam bank keep separate records',async({page,open,savedValue})=>{
  await open('study/arch/studio.html?lecture=2&preview=1#sheet-38');
  await page.locator('#problem-picker').waitFor();
  await page.getByRole('link',{name:'ابدأ الحل خطوة خطوة ←'}).click();
  await page.locator('#step-prediction').fill('PC becomes 216.');
  await page.locator('[data-do="step-solution"]').click();
  assert.match(await page.locator('.board .examline:visible').innerText(),/216/);
  await open('study/arch/studio.html?lecture=3&view=practice');
  await page.locator('[data-do="transfer"][data-value="1"]').click();
  assert.match(await page.locator('.feedback').innerText(),/Both map to line zero/);
  assert.equal(await savedValue('sem2_arch_chapter_quiz_v3_4'),null);
  await open('study/arch/studio.html?lecture=2&preview=1&view=read&topic=registers&part=quiz');
  await page.locator('#topic-draft').fill('PC holds the next instruction address.');
  await page.locator('[data-do="open-model"]').click();
  await page.locator('[data-do="selfgrade"][data-value="correct"]').click();
  await open('study/arch/quiz.html?chapter=3&set=doctor&q=c3-dr-3');
  await page.locator('[data-essay-draft]').waitFor();
  assert.match(await page.locator('[data-essay-draft]').inputValue(),/next instruction/);
  await assertSoundPage(page);
});

scenario('video-tab verdict links to a whole-course assessment and verifiable original references',async({page,open})=>{
  await open('subject.html?id=computer-architecture&tab=videos');
  await page.locator('a[href*="range=all"]').click();
  await page.locator('#stage .audit-row').first().waitFor();
  assert.equal(await page.locator('#stage .audit-row').count(),8);
  await page.locator('.audit-row a[href*="lecture=6"]').click();
  await page.getByText('كل فيديو والدليل على نطاقه').click();
  assert.match(await page.locator('#stage').innerText(),/Pipeline hazards/i);
  await assertSoundPage(page);
},{phone:true});
