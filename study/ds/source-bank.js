(() => {
  'use strict';
  const rows=window.DSSourceCards, byId=id=>document.getElementById(id), selects=['exam','topic','type'];
  const title={F21:'فاينل ٢٠٢١',F22:'فاينل ٢٠٢٢',F23:'فاينل ٢٠٢٣','F25-26':'فاينل ٢٠٢٥/٢٦',M24:'ميدتيرم ٢٠٢٤',M25:'ميدتيرم ٢٠٢٥',Quiz1:'الكويز',Practice:'تدريبات إضافية (مش امتحان)'};
  const sp=new URLSearchParams(location.search);const size=15;let page=0;
  const el=(tag,text)=>{const n=document.createElement(tag);n.textContent=text;return n;};
  for(const field of selects){const sel=byId(field);sel.append(new window.Option('الكل',''));for(const v of [...new Set(rows.map(r=>r[field]))].sort())sel.append(new window.Option(field==='exam'?title[v]||v:v,v));if([...sel.options].some(o=>o.value===sp.get(field)))sel.value=sp.get(field);}
  byId('search').value=sp.get('q')||'';byId('scope').checked=sp.get('scope')==='current';
  function matched(){
    const q=byId('search').value.trim().toLowerCase();const filtered=rows.filter(r=>selects.every(k=>!byId(k).value||r[k]===byId(k).value)&&(!byId('scope').checked||r.scope==='core')&&(!q||[r.prompt,r.answer,r.topic,r.ref].join(' ').toLowerCase().includes(q)));
    return filtered;
  }
  window.DSBankMatched=matched;
  function render(){
    const filtered=matched(),q=byId('search').value.trim().toLowerCase();
    const last=Math.max(0,Math.ceil(filtered.length/size)-1);page=Math.max(0,Math.min(last,page));const body=byId('bank-results');body.replaceChildren();
    for(const r of filtered.slice(page*size,(page+1)*size)){const card=el('article','');card.className='card';card.dataset.cardId=r.id;const meta=el('p',(title[r.exam]||r.exam)+' · '+r.ref+' · '+r.topic+' · '+r.type);meta.className='muted';
      const heading=el('h3',r.prompt);heading.dir='auto';heading.lang='en';const d=el('details','');d.append(el('summary','اكشف الإجابة والسبب'));const answer=el('p',r.answer);answer.dir='auto';answer.lang='en';d.append(answer);
      if(r.note){const n=el('p',r.note);n.dir='auto';n.className='note';d.append(n);}const scope=el('p',r.scope==='archive'?'أرشيفي: خارج قائمة الفاينل الحالية':r.scope==='related'?'خلفية مساعدة، مش بند مستقل في القائمة':'ضمن موضوعات الفاينل');scope.className='muted';card.append(meta,scope,heading,d);body.append(card);}
    byId('count').textContent=filtered.length?filtered.length+' سؤالاً · صفحة '+(page+1)+' من '+(last+1):'مفيش أسئلة مطابقة. جرّب موضوع أو نوع مختلف.';
    byId('prev').disabled=page===0;byId('next').disabled=page===last;
    const u=new URL(location.href);for(const k of selects){if(byId(k).value)u.searchParams.set(k,byId(k).value);else u.searchParams.delete(k);}if(q)u.searchParams.set('q',byId('search').value);else u.searchParams.delete('q');if(byId('scope').checked)u.searchParams.set('scope','current');else u.searchParams.delete('scope');history.replaceState(null,'',u);
  }
  byId('filters').addEventListener('input',()=>{page=0;render();});byId('filters').addEventListener('submit',e=>e.preventDefault());
  byId('filters').addEventListener('reset',e=>{e.preventDefault();for(const k of selects)byId(k).value='';byId('search').value='';byId('scope').checked=false;page=0;render();});
  for(const [id,step] of [['prev',-1],['next',1]])byId(id).addEventListener('click',()=>{page+=step;render();byId('bank-results').focus();});
  const print=byId('bank-print'),printArea=byId('bank-print-content');
  function preparePrint(){
    printArea.replaceChildren(el('h1','مراجعة هياكل البيانات · CS200'));
    const chosen=matched();printArea.append(el('p',chosen.length+' سؤالاً مطابقاً للفلاتر، مع الإجابات التوضيحية. الأسئلة أُعيدت صياغتها؛ ليست مفتاحًا رسمياً. في أحدث فاينل كان جزء من الصورة مقصوصاً، ولم نستنتج أسئلة غير ظاهرة.'));
    const overview=el('section','');overview.append(el('h2','التكرار في أربع أوراق فاينل (لا يشمل الميدترم أو التدريبات)'));
    for(const family of window.DSFinalEvidence.patterns){const p=el('p',family.topic+': '+family.in.length+'/4 · '+Object.entries(family.refs).map(([exam,ref])=>exam+' '+ref).join(' ؛ '));overview.append(p);}printArea.append(overview);
    for(const r of chosen){const c=el('article','');c.append(el('h3',(title[r.exam]||r.exam)+' · '+r.ref+' · '+r.topic),el('p',r.prompt),el('p',r.answer));if(r.note)c.append(el('p',r.note));for(const line of c.querySelectorAll('p'))line.dir='auto';printArea.append(c);}
  }
  window.addEventListener('beforeprint',preparePrint);window.addEventListener('afterprint',()=>printArea.replaceChildren());
  print.addEventListener('click',()=>{preparePrint();window.print();});
  if(sp.get('print')==='1'){const u=new URL(location.href);u.searchParams.delete('print');history.replaceState(null,'',u);window.addEventListener('load',()=>{preparePrint();window.print();},{once:true});}
  render();
})();
