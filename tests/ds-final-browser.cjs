'use strict';
// Run: node tests/ds-final-browser.cjs; optional DS_SCREEN_DIR for local preview screenshots.
const assert=require('node:assert/strict');
const fs=require('node:fs');const http=require('node:http');const path=require('node:path');
const {chromium}=require('playwright');const options=require('../education-preview/os/browser-options.cjs');
const root=path.resolve(__dirname,'..',process.env.PORTAL_STATIC_DIR==='dist'?'dist':'.');
const server=http.createServer((req,res)=>{const f=path.resolve(root,'.'+new URL(req.url,'http://localhost').pathname);
  if(!f.startsWith(root+path.sep)){res.writeHead(400).end();return;}
  fs.readFile(f,(err,buf)=>{if(err){res.writeHead(404).end();return;}const ext=path.extname(f);res.setHeader('Content-Type',({'.js':'text/javascript','.css':'text/css','.html':'text/html; charset=utf-8','.pdf':'application/pdf'})[ext]||'application/octet-stream');res.end(buf);});});
(async()=>{let browser;try{await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));const base='http://127.0.0.1:'+server.address().port;
  browser=await chromium.launch(options);
  for(const [width,height] of [[1280,850],[390,844]]){
    const page=await browser.newPage({viewport:{width,height}});await page.addInitScript(()=>{localStorage.setItem("sem2_student_profile",JSON.stringify({group:"B1",section:1}));localStorage.setItem("sem2_first_visit_configured","1");});const errors=[];page.on('pageerror',e=>errors.push(e.message));
    await page.goto(base+'/subject.html?id=data-structure');const tabs=page.locator('[role=tab][data-kernal-tab]');
    assert.equal(await tabs.count(),5);assert.equal(await page.locator('#kernal-pane-files [data-lec-index]').count(),10);
    await tabs.first().focus();await page.keyboard.press('End');assert.equal(await tabs.last().getAttribute('aria-selected'),'true');
    await page.locator('#kernal-pane-quizzes [data-qe-view=expected]').first().click();
    const expected=page.locator('#cg-expected-dashboard-mount');
    await expected.locator('[data-ds-tab=analytics]').waitFor();await expected.locator('[data-ds-tab=analytics]').click();assert.equal(await expected.locator('.cg-exp-topic-row').count(),15);
    await expected.locator('[data-ds-tab=analytics]').press('Home');assert.equal(await expected.locator('[data-ds-tab=problems]').getAttribute('aria-selected'),'true');
    assert.equal(await expected.locator('[data-ds-card]').count(),19);
    assert.match(await page.locator('#kernal-pane-quizzes').innerText(),/2025|٤|أربع/);assert.doesNotMatch(await page.locator('#kernal-pane-quizzes').innerText(),/12 امتحان/);
    await page.goto(base+'/subject.html?id=data-structure&tab=interactive&mode=slides');
    const visible=page.locator('#kernal-pane-interactive a[href*="ds/lesson.html?lecture="]');assert.ok(await visible.count()>=9);
    const actualHref=await visible.first().getAttribute('href');await page.goto(new URL(actualHref,page.url()).href);
    const slideImg=page.locator('#cg-single-mount .cg-slide-img-wrap img');await slideImg.waitFor();await slideImg.evaluate(i=>i.decode());assert.ok(await slideImg.evaluate(i=>i.naturalWidth>0));
    await page.locator('#cg-next-slide').click();assert.match(await page.locator('#cg-slide-counter').innerText(),/02/);
    await page.reload();assert.match(await page.locator('#cg-slide-counter').innerText(),/02/);
    if(process.env.DS_SCREEN_DIR){fs.mkdirSync(process.env.DS_SCREEN_DIR,{recursive:true});await page.screenshot({path:path.join(process.env.DS_SCREEN_DIR,'ds-reader-'+width+'.png')});}
    await page.locator('[data-view-mode=problems]').click();await page.locator('.lab').getByRole('button',{name:'خطوة للأمام'}).click();assert.ok((await page.locator('.workbench [aria-live]').innerText()).length>8);
    await page.goto(base+'/study/ds/summary.html?lecture=8');assert.ok(await page.locator('.cg-hw-topic').count()>=5);assert.ok(await page.locator('.cg-hw-table').count()>0);
    await page.goto(base+'/study/ds/quiz.html?chapter=9');await page.locator('[data-qz-opt]').first().click();assert.ok(await page.locator('.cg-qz-opt.is-correct').count()>0);
    await page.goto(base+'/study/ds/quiz.html?exam=f25');await page.locator('textarea[data-essay-draft]').first().fill('review draft');await page.reload();assert.equal(await page.locator('textarea[data-essay-draft]').first().inputValue(),'review draft');
    await page.goto(base+'/study/ds/final.html?view=plan');await page.getByRole('checkbox').first().check();await page.reload();assert.equal(await page.getByRole('checkbox').first().isChecked(),true);
    assert.ok((await page.locator('#content > p.result').innerText()).includes('١'));
    if(process.env.DS_SCREEN_DIR){fs.mkdirSync(process.env.DS_SCREEN_DIR,{recursive:true});await page.screenshot({path:path.join(process.env.DS_SCREEN_DIR,'ds-checklist-'+width+'.png')});}
    await page.goto(base+'/study/ds/final.html?view=evidence');await page.locator('a[href="source-bank.html?exam=F21"]').click();
    assert.equal(await page.locator('#exam').inputValue(),'F21');await page.locator('#bank-results details').first().locator('summary').click();assert.equal(await page.locator('#bank-results details[open]').count(),1);
    assert.ok(await page.locator('#next').isEnabled());await page.locator('#next').click();assert.match(await page.locator('#count').innerText(),/صفحة 2/);
    await page.locator('#search').fill('doesnotmatchx');assert.equal(await page.locator('#bank-results article').count(),0);
    await page.locator('button[type=reset]').click();assert.ok(await page.locator('#bank-results article').count()>0);
    if(process.env.DS_SCREEN_DIR){await page.locator('#exam').selectOption('F25-26');await page.screenshot({path:path.join(process.env.DS_SCREEN_DIR,'ds-bank-'+width+'.png')});}
    await page.locator('#exam-start').click();await page.getByRole('button',{name:'اكشف الإجابة وقارن'}).click();await page.getByRole('button',{name:'إجابتي صح'}).click();
    assert.match(await page.locator('#exam-session').innerText(),/سؤال 2/);await page.getByRole('button',{name:'إنهاء بدون نتيجة'}).click();
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
    await page.locator('#exam').selectOption('F21');
    await page.evaluate(()=>window.dispatchEvent(new window.Event('beforeprint')));assert.equal(await page.locator('#bank-print-content article').count(),60);
    await page.evaluate(()=>window.dispatchEvent(new window.Event('afterprint')));assert.equal(await page.locator('#bank-print-content article').count(),0);assert.equal(await page.locator('#bank-results article').count(),15);
    await page.goto(base+'/study/ds/question-bank.html?source=final2022');assert.equal(await page.locator('[data-source=final2022]').getAttribute('aria-pressed'),'true');
    await page.goto(base+'/subject.html?id=database-systems');const locked=page.locator('#kernal-pane-files [data-toggle-lecture][disabled]');assert.ok(await locked.count()>0);
    assert.equal(await locked.first().getAttribute('aria-pressed'),'false');
    await page.goto(base+'/subject.html?id=computer-graphics&tab=quizzes&view=expected');assert.ok(await page.locator('#cg-expected-dashboard-mount').isVisible());
    // Shared native engines must retain Graphics defaults (course, source, progress and routes).
    await page.goto(base+'/study/cg/lesson.html?lecture=1&slide=7');await page.locator('#cg-single-mount img').first().evaluate(i=>i.decode());assert.match(await page.title(),/Computer Graphics/);
    await page.goto(base+'/study/cg/summary.html?lecture=1');assert.match(await page.locator('#cg-sum-badge').innerText(),/CS222/);
    await page.goto(base+'/study/cg/quiz.html?chapter=1');assert.match(await page.locator('#cg-quiz-back-link').getAttribute('href'),/computer-graphics/);
    assert.deepEqual(errors,[]);await page.close();console.log('DS real entry + lecture + plan + archive + progress policies OK:',width);
  }
}finally{if(browser)await browser.close();await new Promise(resolve=>server.close(resolve));}})().catch(e=>{console.error(e);process.exitCode=1;});
