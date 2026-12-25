/* Untimed, self-marked exam rehearsal. Do not imply these paraphrases are official MCQs. */
(() => {
  'use strict';
  const host=document.getElementById('exam-session'), start=document.getElementById('exam-start');
  let items=[],index=0,right=[],tries=[],started=0,shown=false;
  const make=(t,s)=>{const el=document.createElement(t);if(s!=null)el.textContent=s;return el;};
  const btn=(s,fn)=>{const el=make('button',s);el.type='button';el.addEventListener('click',fn);return el;};
  const actions=(...ns)=>{const n=make('div');n.className='actions';n.append(...ns);return n;};
  const time=()=>{const sec=Math.max(0,Math.round((Date.now()-started)/1000));return Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0');};
  function accept(ok){right[index]=ok;index++;shown=false;render();}
  function stop(){host.replaceChildren();host.hidden=true;start.hidden=false;document.getElementById('bank-results').hidden=false;document.getElementById('bank-pager').hidden=false;document.getElementById('filters').hidden=false;start.focus();}
  function render(){
    host.hidden=false;host.replaceChildren();const h=make('h2',index<items.length?'محاولة تدريب':'نتيجة المحاولة');h.tabIndex=-1;host.append(h);h.focus();
    if(index===items.length){const correct=right.filter(Boolean).length;host.append(make('p','راجعت '+items.length+' سؤالاً. قيّمت '+correct+' إجابة كصحيحة. الوقت: '+time()+' (دقائق:ثوانٍ).'));
      if(correct<items.length){const d=make('details');d.open=true;d.append(make('summary','راجع الأسئلة اللي محتاجة شغل'));for(let i=0;i<items.length;i++)if(!right[i]){const n=make('p',items[i].exam+' #'+items[i].ref+' · '+items[i].prompt+' → '+items[i].answer);n.dir='auto';d.append(n);}host.append(d);}
      host.append(btn('ارجع للبنك',stop));return;}
    const r=items[index];host.append(make('p','سؤال '+(index+1)+' من '+items.length+' · '+r.exam+' · '+r.ref));const q=make('h3',r.prompt);q.dir='auto';q.lang='en';host.append(q);
    const label=make('label','اكتب إجابتك قبل الكشف (اختياري):');label.htmlFor='attempt-answer';const box=make('textarea');box.id='attempt-answer';box.rows=3;box.dir='auto';box.value=tries[index]||'';box.addEventListener('input',()=>{tries[index]=box.value;});host.append(label,box);
    if(shown){const ans=make('p',r.answer);ans.dir='auto';ans.className='note';host.append(ans);if(r.note){const n=make('p',r.note);n.dir='auto';host.append(n);}
      host.append(make('p','قارن حلك بالإجابة. التقييم ذاتي، مش تصحيح رسمي.'),actions(btn('إجابتي صح',()=>accept(true)),btn('محتاج أراجع',()=>accept(false))));
    }else host.append(actions(btn('اكشف الإجابة وقارن',()=>{shown=true;render();})));
    host.append(btn('إنهاء بدون نتيجة',stop));
  }
  start.addEventListener('click',()=>{
    // Use all matched rows, not just the current page; no page navigation and no data leaves the browser.
    const rows=window.DSBankMatched();
    if(!rows.length){host.hidden=false;host.textContent='غيّر الفلاتر الأول، مفيش أسئلة مطابقة.';return;}
    const pool=rows.slice();for(let i=pool.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[pool[i],pool[j]]=[pool[j],pool[i]];}
    items=pool.slice(0,Math.min(10,pool.length));index=0;right=[];tries=[];started=Date.now();shown=false;start.hidden=true;
    document.getElementById('bank-results').hidden=true;document.getElementById('bank-pager').hidden=true;document.getElementById('filters').hidden=true;render();
  });
})();
