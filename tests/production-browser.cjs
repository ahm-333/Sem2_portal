// Test the actual published artifact, including bundles, lazy content, 320px/3-theme reflow, CSP, and its public boundary.
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const {chromium}=require('playwright');
const studyModules=require('../js/study-modules.js');
const browserOptions=require('../education-preview/os/browser-options.cjs');
const repoRoot=path.resolve(__dirname,'..');
const root=path.resolve(process.env.PORTAL_DIST_DIR||path.join(repoRoot,'dist'));
const vercelConfig=JSON.parse(fs.readFileSync(path.join(repoRoot,'vercel.json'),'utf8'));

function resolveVercelHeaders(pathname){
  const resolved={};
  for(const rule of vercelConfig.headers||[]){
    const pattern=new RegExp('^'+rule.source+'$');
    if(pattern.test(pathname)){
      for(const header of rule.headers||[]){
        resolved[header.key]=header.value;
      }
    }
  }
  return resolved;
}

function createDistServer({applyVercelCsp=false}={}){
  const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.svg':'image/svg+xml','.png':'image/png','.woff2':'font/woff2','.json':'application/json','.webmanifest':'application/manifest+json','.ico':'image/x-icon','.pdf':'application/pdf','.jpg':'image/jpeg','.jpeg':'image/jpeg','.webp':'image/webp'};
  return http.createServer((req,res)=>{
    const pathname=decodeURIComponent(new URL(req.url,'http://local').pathname);
    const relative=pathname.replace(/^\/Sem2_portal\//,'/');
    const file=path.resolve(root,'.'+relative+(relative.endsWith('/')?'index.html':''));
    if(!file.startsWith(root+path.sep)||relative.split('/').some(part=>part.startsWith('.'))){res.writeHead(404);res.end();return;}
    fs.readFile(file,(error,bytes)=>{
      if(error){res.writeHead(404);res.end();return;}
      if(applyVercelCsp){
        for(const [key,value] of Object.entries(resolveVercelHeaders(pathname))){
          res.setHeader(key,value);
        }
      }
      res.setHeader('Content-Type',types[path.extname(file).toLowerCase()]||'application/octet-stream');
      res.setHeader('X-Content-Type-Options','nosniff');
      res.end(req.method==='HEAD'?undefined:bytes);
    });
  });
}

function attachGuards(page,base){
  const errors=[],consoleErrors=[],missing=[];
  page.on('pageerror',error=>errors.push(error.message));
  page.on('console',msg=>{
    if(msg.type()==='error'){
      const text=msg.text();
      if(!text.includes('ERR_FAILED')&&!text.includes('net::ERR_BLOCKED_BY_CLIENT'))consoleErrors.push(text);
    }
  });
  page.on('response',res=>{if(res.url().startsWith(base)&&res.status()>=400)missing.push(`${res.status()} ${res.url()}`);});
  return {errors,consoleErrors,missing};
}

async function setupContext(browser,base,viewport){
  const context=await browser.newContext({viewport,reducedMotion:'reduce'});
  await context.addInitScript(()=>{
    localStorage.setItem('sem2_first_visit_configured','true');
    window.sessionStorage.setItem('sem2-studio-rift-intro-v3','seen');
    window.__cspViolations=[];
    document.addEventListener('securitypolicyviolation',event=>{
      window.__cspViolations.push({directive:event.violatedDirective,blockedURI:event.blockedURI,disposition:event.disposition});
    });
  });
  const external=[];
  await context.route('https://**',r=>{
    if(new URL(r.request().url()).origin===new URL(base).origin)return r.continue();
    external.push(r.request().url());return r.abort();
  });
  // Vercel serves this endpoint; the local static server has no analytics service.
  if(!process.env.PORTAL_RELEASE_URL)await context.route('**/_vercel/insights/script.js',route=>route.fulfill({contentType:'application/javascript',body:'window.__analyticsScriptLoaded = true;'}));
  return {context,external};
}

async function main(){
  assert(fs.existsSync(path.join(root,'index.html')),'run npm run package first');
  // Verify depth-invariant DB lesson bundle references on packaged HTML before serving.
  const dbLessonDistHtml=fs.readFileSync(path.join(root,'study/db/lesson.html'),'utf8');
  const dbScripts=[...dbLessonDistHtml.matchAll(/<script defer src="([^"]+)"><\/script>/g)].map(m=>m[1]);
  assert.equal(dbScripts.length,1,'packaged study/db/lesson.html must have exactly 1 deferred JS bundle');
  assert.match(dbScripts[0],/^\.\.\/\.\.\/assets\/db-lesson\.[0-9a-f]{12}\.js$/,'db-lesson JS bundle must be depth-invariant under assets/');
  assert(fs.existsSync(path.join(root,dbScripts[0].replace(/^\.\.\/\.\.\//,''))),'packaged db-lesson JS bundle exists on disk');
  const dbStyles=[...dbLessonDistHtml.matchAll(/<link rel="stylesheet" href="([^"]+)">/g)].map(m=>m[1]);
  assert(dbStyles.some(href=>/^\.\.\/\.\.\/css\/fonts\//.test(href)),'font stylesheets remain external in packaged db-lesson');
  const dbNonFontStyles=dbStyles.filter(href=>!/^\.\.\/\.\.\/css\/fonts\//.test(href));
  assert.equal(dbNonFontStyles.length,1,'packaged study/db/lesson.html must have exactly 1 bundled CSS file');
  assert.match(dbNonFontStyles[0],/^\.\.\/\.\.\/assets\/db-lesson\.[0-9a-f]{12}\.css$/,'db-lesson CSS bundle must be depth-invariant under assets/');
  assert(fs.existsSync(path.join(root,dbNonFontStyles[0].replace(/^\.\.\/\.\.\//,''))),'packaged db-lesson CSS bundle exists on disk');

  const requestedPort=Number(process.env.PORTAL_TEST_PORT)||0;
  const server=createDistServer({applyVercelCsp:false});
  await new Promise(resolve=>server.listen(requestedPort,'127.0.0.1',resolve));
  const base=process.env.PORTAL_RELEASE_URL || `http://127.0.0.1:${server.address().port}/`;
  const browser=await chromium.launch({
    ...browserOptions,
    ...(process.env.PORTAL_BROWSER_CHANNEL?{channel:process.env.PORTAL_BROWSER_CHANNEL}:{})
  });
  let cases=0;
  try{
    for(const prefix of ['',...(process.env.PORTAL_RELEASE_URL?[]:['Sem2_portal/'])])for(const width of [390,1440]){
      const {context,external}=await setupContext(browser,base,{width,height:900});
      const page=await context.newPage();
      const {errors,consoleErrors,missing}=attachGuards(page,base);
      await page.goto(base+prefix+'index.html');await page.locator('#courses-grid article').first().waitFor();
      assert.equal(await page.locator('#courses-grid article').count(),6);
      assert.equal(await page.locator('#library-results .studio-library-row').count(),0);
      assert.equal(await page.locator('script[defer][src^="assets/"]').count(),1,'production has one application bundle');
      const platformHost=/(?:^|\.)vercel\.app$/i.test(new URL(base).hostname);
      assert.equal(await page.locator('script[defer][src="/_vercel/insights/script.js"]').count(),platformHost?1:0,'platform analytics is requested only on its supported deployment');
      if(!process.env.PORTAL_RELEASE_URL)assert.equal(await page.evaluate(()=>window.__analyticsScriptLoaded),undefined,'static previews do not request missing platform services');
      const courses=await page.evaluate(()=>window.COURSES_DATA.map(course=>course.id));
      for(const id of courses){
        await page.goto(base+prefix+'subject.html?id='+id);await page.locator('#kernal-subject-app').waitFor({state:'visible'});
        const expectedTabs=id==='computer-graphics'?5:1;
        assert.equal(await page.locator('#kernal-course-subnav [data-kernal-tab]').count(),expectedTabs,`expected ${expectedTabs} tabs for ${id}`);
        assert.equal(await page.locator('i[data-lucide]').count(),0,'all icons are present in the small icon bundle');
        assert(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1),`no horizontal overflow on subject ${id} (${width}px)`);
        if(id==='database-systems'){
          assert.equal(await page.evaluate(()=>!!window.LECTURE_EXPLANATIONS),false,'full study data remains lazy');
          await page.evaluate(()=>window.PortalStudyReader.current.open('database-systems',2));
          await page.locator('#study-slides-feed .slide-study-card').first().waitFor();
          await page.locator('#study-tab-btn-quiz').click();await page.locator('.full-quiz-opt-btn').first().waitFor();
          await page.locator('#full-q-1 .full-quiz-opt-btn').filter({hasText:'Traditional applications (Numeric and Textual databases)'}).click();
          assert.equal(await page.locator('#full-quiz-score-val').innerText(),'1 / 20','the packaged quiz grades the authored correct answer after choice presentation');
          await page.keyboard.press('Escape');
        }
        if(id==='computer-architecture'){
          assert.equal(await page.locator('.kernal-file-row').filter({hasText:'أجزاء الكتاب'}).count(),7,'Arch lectures expose 7 book excerpts buttons');
          assert.equal(await page.locator('.kernal-file-row').filter({hasText:'السلايدات'}).count(),5,'Arch lectures expose 5 slides buttons');
        }
        if(id==='computer-graphics'){
          assert.equal(await page.locator('.kernal-study-guide [data-sg-path]').count(),3,'CG opens with 3 guided study paths (interactive, videos, fast)');
          assert(await page.locator('.kernal-sg-important').isVisible(),'CG study guide displays solved lecture examples callout');
          await page.locator('[data-sg-path="videos"]').click();
          assert.equal(await page.locator('[data-sg-path="videos"]').getAttribute('aria-selected'),'true');
          await page.locator('[data-sg-path="fast"]').click();
          assert.equal(await page.locator('[data-sg-path="fast"]').getAttribute('aria-selected'),'true');
          await page.locator('[data-kernal-tab="interactive"]').first().click();
          assert.equal(await page.locator('.kernal-qe-choice:visible').count(),2,'CG interactive gate has exactly 2 choices (slides + problems)');
          await page.locator('[data-kernal-tab="summaries"]').first().click();
          assert.equal(await page.locator('.kernal-file-row:visible').count(),12,'CG unified summaries list renders all 12 lectures');
          await page.locator('[data-kernal-tab="quizzes"]').first().click();
          assert.equal(await page.locator('.kernal-qe-choice:visible').count(),3,'CG quizzes gate has 3 choices (quizzes + exams + expected)');
          await page.locator('[data-qe-view="expected"]:visible').first().click();
          await page.locator('.cg-exp-dash').waitFor({state:'visible'});
          assert.equal(await page.locator('.cg-exp-dash').evaluate(el=>/ellipse|القطع الناقص/i.test(el.textContent||'')),false,'Expected dashboard has zero removed Ellipse content');
        }
        cases++;
      }
      if(width===1440){
        for(let unit=1;unit<=19;unit++){
          const unitId=`os-${String(unit).padStart(2,'0')}`;
          await page.goto(base+prefix+`education-preview/os/?unit=${unitId}`);
          await page.locator('#glossary-content article').last().waitFor();
          if(unit===1||unit===19){
            await page.locator('.question input[type="radio"]').first().check();
            assert.equal(await page.locator('.question input[type="radio"]').first().isChecked(),true,`${unitId} radio interactive`);
          }
          cases++;
        }
        for(const folder of ['arch','db','ds','cg'])for(const file of fs.readdirSync(path.join(root,'study',folder)).filter(name=>name.endsWith('.html'))){
          await page.goto(base+prefix+`study/${folder}/${file}`);assert(await page.locator('h1').first().isVisible());cases++;
        }
        // Verify packaged DB lesson bundle & lazy LECTURE_EXPLANATIONS + COURSE_QUESTION_BANK execution for both lectures.
        for(const [lec,expectedBlocks,expectedSlides,expectedTopicQs,expectedFullQs,expectedMicroQs] of [
          [2,7,30,34,20,30],
          [3,6,32,20,30,32]
        ]){
          await page.goto(base+prefix+`study/db/lesson.html?lecture=${lec}&view=topics`);
          await page.locator('.topic-block-wrapper').first().waitFor();
          assert.equal(await page.locator('.topic-block-wrapper').count(),expectedBlocks,`packaged db-lesson L${lec} blocks`);
          assert.equal(await page.evaluate(l=>window.LECTURE_EXPLANATIONS?.['database-systems']?.[String(l)]?.slides?.length,lec),expectedSlides,`packaged db-lesson L${lec} lazy LECTURE_EXPLANATIONS`);
          await page.locator('#view-btn-slides').click();
          await page.waitForFunction(()=>document.querySelector('.slide-study-card:not([hidden]) img')?.naturalWidth>0);
          await page.locator('#view-btn-practice').click();
          await page.locator('.topic-practice-card').first().waitFor();
          assert.equal(await page.evaluate(()=>Boolean(window.COURSE_QUESTION_BANK&&window.COURSE_QUESTION_BANK['database-systems'])),true,'packaged lazy COURSE_QUESTION_BANK loaded');
          assert.equal(await page.locator('.topic-practice-card').count(),expectedTopicQs,`packaged db-lesson L${lec} topic Qs`);
          await page.locator('[data-practice-group-tab="full"]').click();
          assert.equal(await page.locator('#full-quiz-host .a1-quiz-main > [data-qid]').count(),expectedFullQs,`packaged db-lesson L${lec} full Qs`);
          await page.locator('[data-practice-group-tab="slides"]').click();
          assert.equal(await page.locator('.slide-micro-card').count(),expectedMicroQs,`packaged db-lesson L${lec} micro Qs`);
          cases++;
        }
        // Verify packaged minified DS question bank & CG interactive chapters execute cleanly.
        await page.goto(base+prefix+'study/ds/question-bank.html');
        assert.equal(await page.evaluate(()=>window.DS_QUESTION_BANK_DATA?.length),97,'packaged DS question bank has 97 records');
        await page.fill('#searchInput','Circular Queue');
        await page.waitForFunction(()=>{const n=document.querySelectorAll('.question-card').length;return n>0&&n<97;});
        cases++;

        await page.goto(base+prefix+'study/cg/chapter-2.html');
        assert.equal(await page.evaluate(()=>window.QUIZ_QUESTIONS?.length),48,'packaged CG ch2 QUIZ_QUESTIONS has 48 records');
        await page.locator('#quiz-sec1 .quiz-option-btn').first().click();
        assert(await page.locator('#quiz-sec1 .quiz-explanation').count()>=1,'packaged CG ch2 interactive answer works');
        cases++;

        await page.goto(base+prefix+'study/cg/chapter-3.html');
        assert.equal(await page.evaluate(()=>window.QUIZ_QUESTIONS?.length),34,'packaged CG ch3 QUIZ_QUESTIONS has 34 records');
        await page.locator('#screenCoordSvg .coord-pixel-cell[data-col="4"][data-scan="3"]').click();
        assert.equal(await page.locator('#coordReadout').innerText(),'Pixel: (Col X = 4, Scan Line Y = 3)');
        cases++;

        // Verify new CG Slide-Right lesson, Ruled Notebook summary, and 2026 Final exam bench in dist/.
        await page.goto(base+prefix+'study/cg/lesson.html?lecture=2&slide=16');
        await page.locator('.cg-slide-plate-col').waitFor({state:'visible'});
        const cgLayout=await page.evaluate(()=>({
          plateLeft:document.querySelector('.cg-slide-plate-col').getBoundingClientRect().left,
          explainLeft:document.querySelector('.cg-slide-explain-col').getBoundingClientRect().left,
          groups:document.querySelectorAll('.cg-nb-group').length,
          ruledSheet:Boolean(document.querySelector('.cg-notebook-card.cg-hw-sheet')),
          leadHighlights:document.querySelectorAll('.cg-notebook-card .cg-hw-lead-hl').length
        }));
        assert(cgLayout.plateLeft>cgLayout.explainLeft,'desktop CG lesson places slide on the right and explanation on the left');
        assert(cgLayout.groups>=1,'CG lesson renders grouped notebook sub-headings');
        assert(cgLayout.ruledSheet,'CG slide-by-slide notebook uses ruled 3-ink notebook surface');
        assert(cgLayout.leadHighlights>=1,'CG slide-by-slide notebook highlights English lead-in terms');
        cases++;

        await page.goto(base+prefix+'study/cg/summary.html?lecture=2');
        await page.locator('.cg-hw-sheet').waitFor({state:'visible'});
        assert(await page.locator('.cg-hw-lead-hl').count()>=1,'Ruled notebook summary highlights English lead-in terms');
        assert(await page.locator('.cg-hw-exam-pill').count()>=1,'Ruled notebook summary displays exam status pills');
        cases++;

        await page.goto(base+prefix+'study/cg/quiz.html?exam=final-2026');
        await page.locator('.cg-qz-card').first().waitFor({state:'visible'});
        await page.locator('.cg-qz-opt').first().click();
        assert(await page.locator('.cg-qz-feedback, .cg-qz-explain-box').count()>=1,'CG exam bench reveals explanation on answer');
        cases++;
      }
      assert.deepEqual(errors,[]);
      assert.deepEqual(consoleErrors,[]);
      assert.deepEqual(missing,[]);
      assert.deepEqual(external,[],'core routes, fonts, diagrams and icons are independent of external CDNs');
      await context.close();
    }

    // 320px narrow mobile reflow + 3 themes across all 30 modules, 4 study indexes, DS question bank, home, and 6 courses in dist/.
    {
      const {context,external}=await setupContext(browser,base,{width:320,height:800});
      const page=await context.newPage();
      const {errors,consoleErrors,missing}=attachGuards(page,base);
      const reflowRoutes=[
        ...studyModules.map(m=>m.url),
        'study/arch/index.html',
        'study/db/index.html',
        'study/ds/index.html',
        'study/cg/index.html',
        'study/ds/question-bank.html',
        'study/cg/lesson.html?lecture=2&slide=16',
        'study/cg/summary.html?lecture=2',
        'study/cg/quiz.html?exam=final-2026',
        'study/cg/transform-2d-mastery.html',
        'study/cg/transform-3d-mastery.html',
        'index.html',
        'subject.html?id=database-systems',
        'subject.html?id=data-structure',
        'subject.html?id=computer-architecture',
        'subject.html?id=operating-system',
        'subject.html?id=computer-graphics',
        'subject.html?id=report-writing'
      ];
      for(const route of reflowRoutes){
        await page.goto(base+route);
        for(const theme of ['light','dark','reading']){
          await page.evaluate(t=>{if(window.PortalTheme?.setTheme)window.PortalTheme.setTheme(t);},theme);
          const check=await page.evaluate(()=>({
            scrollWidth:document.documentElement.scrollWidth,
            innerWidth:window.innerWidth,
            theme:document.documentElement.getAttribute('data-theme'),
            h1:Boolean(document.querySelector('h1'))
          }));
          assert.equal(check.h1,true,`dist ${route} must render <h1>`);
          assert.equal(check.theme,theme,`dist ${route} must apply ${theme}`);
          assert.equal(check.scrollWidth<=check.innerWidth,true,`dist ${route} (${theme}) 320px overflow: ${check.scrollWidth}>${check.innerWidth}`);
        }
        cases++;
      }
      assert.deepEqual(errors,[]);
      assert.deepEqual(consoleErrors,[]);
      assert.deepEqual(missing,[]);
      assert.deepEqual(external,[]);
      await context.close();
    }

    for(const file of ['automation/README.md','tools/package-site.cjs','docs/STUDIO-REVIEW.md','package.json','tests/browser.cjs']){
      const response=await fetch(new URL(file,base));assert.equal(response.status,404,file);cases++;
    }

    // Verify route-scoped vercel.json CSP headers on dist/ routes.
    if(!process.env.PORTAL_RELEASE_URL){
      await new Promise(resolve=>server.close(resolve));
      const cspServer=createDistServer({applyVercelCsp:true});
      await new Promise(resolve=>cspServer.listen(requestedPort,'127.0.0.1',resolve));
      const cspBase=`http://127.0.0.1:${cspServer.address().port}/`;
      try{
        const {context,external}=await setupContext(browser,cspBase,{width:1440,height:900});
        const page=await context.newPage();
        const {errors,consoleErrors,missing}=attachGuards(page,cspBase);
        for(const route of [
          'index.html',
          'subject.html?id=database-systems',
          'study/db/lesson.html?lecture=2',
          'study/cg/index.html',
          'education-preview/os/index.html',
          'study/arch/chapter-7.html',
          'study/db/chapter-1.html?raw=1',
          'study/ds/lecture-2.html',
          'study/cg/chapter-2.html',
          'study/cg/lesson.html?lecture=2&slide=16',
          'study/cg/summary.html?lecture=2',
          'study/cg/quiz.html?exam=final-2026',
          'study/cg/transform-2d-mastery.html',
          'study/cg/transform-3d-mastery.html'
        ]){
          const res=await page.goto(cspBase+route,{waitUntil:'load'});
          assert.equal(res.status(),200,`dist CSP ${route} status`);
          assert.ok(res.headers()['content-security-policy'],`dist CSP header present on ${route}`);
          const violations=await page.evaluate(()=>window.__cspViolations||[]);
          assert.deepEqual(violations,[],`dist CSP violations on ${route}: ${JSON.stringify(violations)}`);
          cases++;
        }
        await page.goto(cspBase+'study/db/lesson.html?lecture=2',{waitUntil:'load'});
        await page.locator('#view-btn-practice').click();
        await page.locator('.topic-practice-card').first().waitFor();
        assert.deepEqual(await page.evaluate(()=>window.__cspViolations||[]),[],'dist db-lesson practice lazy load under CSP');
        assert.deepEqual(errors,[]);
        assert.deepEqual(consoleErrors,[]);
        assert.deepEqual(missing,[]);
        assert.deepEqual(external,[]);
        await context.close();
      }finally{
        await new Promise(resolve=>cspServer.close(resolve));
      }
    }

    console.log(`PASS packaged release: ${cases} routes/boundaries, bundles, six courses, lazy reader/quiz, 19 OS units, standalone chapters, 320px/3-theme reflow, CSP, mobile and desktop.`);
  }finally{
    await browser.close();
    if(server.listening)await new Promise(resolve=>server.close(resolve));
  }
}
main().catch(error=>{console.error(error);process.exitCode=1;});
