/* DS interactive lab for the same native study bench used by Graphics. */
(() => {
  'use strict';
  const tools=window.DSReader={};
  const make=(tag,text,cls)=>{const e=document.createElement(tag);if(text!=null)e.textContent=text;if(cls)e.className=cls;return e;};
  const button=(text,action)=>{const b=make('button',text);b.type='button';b.addEventListener('click',action);return b;};
  function numberInput(labelText,control){const l=make('label',labelText+' ');l.append(control);return l;}
  tools.lab=(host,u)=>{
    const {modes,trace}=window.DSLabs;const list=modes.filter(m=>m[0]===u.id);const sec=make('section',null,'card lab');sec.append(make('div','ACTIVE LAB / '+String(u.id).padStart(2,'0'),'eyebrow'),make('h3','المعمل: غيّر المُدخلات وشوف النتيجة'));
    const form=make('form');const sel=make('select');for(const m of list)sel.append(new window.Option(m[2],m[1]));
    const vals=make('input');vals.dir='ltr';vals.maxLength=110;const target=make('input');target.type='number';target.dir='ltr';target.min='-999';target.max='99999';
    const keyLabel=numberInput('الهدف / الفهرس / السعة / Base',target);const valueLabel=numberInput('القيم (مفصولة بفاصلة)',vals);
    const submit=make('button','شغّل التتبّع');submit.type='submit';form.className='actions';form.append(numberInput('العملية',sel),valueLabel,keyLabel,submit);
    const help=make('p',null,'muted'),box=make('div',null,'workbench');const status=make('p');status.setAttribute('aria-live','polite');
    const chips=make('div',null,'chips');chips.dir='ltr';const ctrls=make('div',null,'actions');let frames=[],i=0;
    const figure=make('figure',null,'ds-lab-figure');let sourceValues=[],sourceKey=0;
    const back=button('خطوة للخلف',()=>{i--;paint();});const forward=button('خطوة للأمام',()=>{i++;paint();});
    const paint=()=>{const f=frames[i];chips.replaceChildren();if(f){for(const v of f.state)chips.append(make('span',String(v),'chip'));if(!f.state.length)chips.append(make('span','∅','chip'));status.textContent=(i+1)+' / '+frames.length+' · '+f.why;}window.DSLabVisual?.picture(figure,sel.value,sourceValues,frames,i,sourceKey);back.disabled=i<=0||!frames.length;forward.disabled=i>=frames.length-1;};
    function run(){const convert=s=>s.replace(/[٠-٩]/g,c=>String('٠١٢٣٤٥٦٧٨٩'.indexOf(c)));const parts=convert(vals.value.trim()).split(/[\s,،]+/);
      try{if(!parts.length||parts.some(s=>!/^[-+]?\d+$/.test(s)))throw Error('أدخل أرقاماً صحيحة فقط.');if(!keyLabel.hidden&&target.value==='')throw Error('اكتب قيمة الهدف.');sourceValues=parts.map(Number);sourceKey=Number(target.value);frames=trace(sel.value,sourceValues,sourceKey);i=0;paint();}
      catch(e){frames=[];i=0;figure.replaceChildren();chips.replaceChildren();status.textContent=e.message;back.disabled=true;forward.disabled=true;}}
    function defaults(){const m=list.find(m=>m[1]===sel.value);vals.value=m[3].join(', ');target.value=String(m[4]);keyLabel.hidden=!['array','row_major_2d','list','stack_bounded','circular_queue','bst','adj','bfs','dfs','linear','binary'].includes(sel.value);help.textContent=sel.value==='row_major_2d'?'أدخل 4 أرقام: rows, cols, i, j، وفي خانة الهدف اكتب Base Address (مع sizeof(int)=4).':sel.value==='stack_bounded'?'خانة الهدف تمثّل سعة المكدس (capacity). جرّب إدخال عناصر أكثر من السعة لملاحظة Overflow.':sel.value==='circular_queue'?'خانة الهدف تمثّل سعة الطابور الدائري. عند الامتلاء يُحذف عنصر ويلتف rear باستخدام % cap.':sel.value==='adj'?'كل زوج يمثل حافة موجّهة من الأول للثاني. نفحص قائمة الجيران وصف المصفوفة والدرجات في الرأس المختار.':['bfs','dfs'].includes(sel.value)?'كل رقمين حافة موجّهة: بداية ثم نهاية. نزور الجيران تصاعدياً ونقف عند حدود المكوّن المتصل.':sel.value==='sum'?'اكتب عددًا واحدًا من ٠ إلى ١٢.':sel.value==='priority'?'الأكبر يتقدم. العرض يوضح العناصر الباقية، وليس تخطيط الذاكرة الداخلي للـheap.':'اعمل التتبّع بإيدك الأول. شغّل المثال، وبعدها غيّر القيم وجرّب حالة حدودية.';run();}
    sel.addEventListener('change',defaults);form.addEventListener('submit',e=>{e.preventDefault();run();});ctrls.append(back,forward);chips.setAttribute('aria-label','قيم حالة الخطوة بالترتيب');box.append(figure,status,chips,ctrls);sec.append(help,form,box);host.append(sec);defaults();
  };
})();
