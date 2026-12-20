const {chromium}=require('playwright');
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const out=path.resolve(__dirname,'../test-results/education/os-course/logo');fs.mkdirSync(out,{recursive:true});
const origin=process.env.PORTAL_ORIGIN||'http://127.0.0.1:8765/';
(async()=>{const browser=await chromium.launch(require('../education-preview/os/browser-options.cjs'));try{
 const context=await browser.newContext();await context.addInitScript(()=>{localStorage.setItem('sem2_first_visit_configured','true');window.sessionStorage.setItem('sem2-studio-rift-intro-v3','seen');});
 for(const width of [360,390,1440])for(const route of ['index.html','subject.html?id=operating-system']){
  const page=await context.newPage({viewport:{width,height:900}});await page.setViewportSize({width,height:900});await page.goto(origin+route);
  const brand=page.locator('.a1-brand:visible').first();
  await brand.waitFor({state:'visible'});
  assert((await brand.getAttribute('href')||'').startsWith('index.html'),'Kernal brand must navigate back to index.html');
  assert(await brand.locator('svg').count()>=1,'Kernal K monogram SVG is rendered inside visible brand');
  for(const theme of ['light','dark','reading']){
    await page.evaluate(t=>{if(window.PortalTheme?.setTheme)window.PortalTheme.setTheme(t);else document.documentElement.dataset.theme=t;},theme);
    const box=await brand.boundingBox();
    assert(box&&box.width>=28&&box.height>=28,`Kernal brand visible on ${route}/${width}/${theme}`);
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1),`No overflow on ${route}/${width}/${theme}`);
  }
  await page.screenshot({path:path.join(out,`${route.startsWith('subject')?'subject':'home'}-${width}.png`)});await page.close();
 }
 await context.close();console.log('PASS accepted logo: Kernal home/subject, 360/390/1440px and all three themes; brand navigation preserved.');
}finally{await browser.close();}})().catch(e=>{console.error(e);process.exitCode=1});
