/* Seven different workbenches, kept separate from the chapter text and official question scores. */
(function () {
  'use strict';
  const M = window.COAStudioModels;
  const e = window.PortalUI.escapeHtml;
  const words = [1,4,8];
  const bin = (n,bits) => bits ? n.toString(2).padStart(bits,'0') : '—';
  const ar = s => `<p class="ar-copy" dir="rtl" lang="ar">${e(s)}</p>`;
  const en = s => `<p class="examline" dir="ltr" lang="en">${e(s)}</p>`;
  const metric = (name,value,changed=false) => `<div class="metric${changed?' changed':''}"><small>${e(name)}</small><b>${e(String(value))}</b></div>`;
  const metrics = body => `<div class="lab-grid">${body}</div>`;
  const select = (id,label,pairs,chosen) => `<label>${label}<select data-lab-field="${id}" dir="ltr">${pairs.map(([key,text])=>`<option value="${e(String(key))}" ${String(key)===String(chosen)?'selected':''}>${e(String(text))}</option>`).join('')}</select></label>`;
  const number = (id,label,value,max) => `<label>${label}<input data-lab-input="${id}" dir="ltr" type="number" min="0" max="${max}" step="1" value="${value}" inputmode="numeric" required></label>`;
  const btn = (act,label,disabled=false,strong=false) => `<button type="button" data-lab="${act}" ${disabled?'disabled':''} class="${strong?'action':'secondary'}">${label}</button>`;
  const nav = (pos,last) => `<div class="meter" aria-hidden="true"><i style="width:${100*(pos+1)/(last+1)}%"></i></div><div class="navrow">${btn('next','الخطوة الجاية ←',pos>=last,true)}<bdi class="mono">${pos+1} / ${last+1}</bdi>${btn('prev','→ اللي فاتت',pos<=0)}${btn('restart','من الأول')}</div>`;
  const gridTable = (headers, rows) => `<div class="scroller" tabindex="0" dir="ltr"><table><thead><tr>${headers.map(h=>`<th>${e(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(row=>`<tr>${row.map(x=>`<td>${e(String(x))}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  function create(ch) {
    const s={pos:0,last:0,choice:null,change:'mul',program:'sheet',mode:'trace',policy:'nested',address:0,mapping:'direct',
      cache:new Map(),reads:[],row:1,col:2,op:'read',nibble:7,ram:new Map(),committed:false,
      method:'poll',words:4,k:5,n:6,bubble:'no',seq:'fetch',signals:new Set(),signalChecked:false,error:''};
    const design = {
      mul:['MUL stays in the ISA.','A repeated-add circuit replaces a dedicated multiplier.','Organization','المبرمج لسه طالب نفس العملية. اللي اتبدل هو الـHardware اللي بيحققها.'],
      remove:['The processor implements MUL.','MUL is removed from the ISA. Existing machine code may not run.','Architecture','بقى فيه تغيير ظاهر للـSoftware: أمر كان متاح اختفى.'],
      links:['The CPU, memory and I/O are listed.','The question asks how those components are interconnected.','Structure','المطلوب العلاقات، مش وصف العملية اللي كل مكوّن بيعملها.'],
      role:['The ALU is a processor component.','The question asks what operation the ALU performs on values.','Function','الـFunction هي الدور؛ هنا Arithmetic وLogic على القيم.']
    };
    function designView() {
      const d=design[s.change];
      return `<div class="controls">${select('change','الموقف',[['mul','Implement MUL differently'],['remove','Remove MUL'],['links','Relate the modules'],['role','Describe the ALU']],s.change)}</div>
        <div class="board" lang="en" dir="ltr"><small class="label">GIVEN</small><p>${e(d[0])}</p><small class="label">WHAT CHANGED / WHAT IS ASKED?</small><p>${e(d[1])}</p></div>
        <h3>أنهي مصطلح يجاوب السؤال ده؟</h3><div class="chips" dir="ltr">${['Architecture','Organization','Structure','Function'].map(a=>`<button data-lab="classify" data-value="${a}" aria-pressed="${s.choice===a}">${a}</button>`).join('')}</div>
        ${s.choice ? `<div role="status" class="feedback ${s.choice===d[2]?'good':'miss'}"><b>${s.choice===d[2]?'صح':'جرّب تفرّق بين المواصفة والتنفيذ أو بين العلاقة والدور'} · ${d[2]}</b>${ar(d[3])}</div>` : ar('اختار قبل ما تشوف التفسير. بعدها غيّر الموقف وشوف لو نفس الكلمة تنفع تاني.')}`;
    }
    function traceView() {
      const modes = select('mode','نوع المسألة',[['trace','CPU trace'],['irq','Interrupt timeline']],s.mode);
      if(s.mode==='irq') {
        const spans=M.interrupts(s.policy==='equal');
        s.last=spans.length-1;
        const x=spans[s.pos];
        return `<div class="controls">${modes}${select('policy','سياسة الخدمة',[['nested','Nested priorities'],['equal','Equal priority / FIFO']],s.policy)}</div>
          ${ar('من Q3.9: الـUser محتاج 20، وكل ISR محتاجة 10. الوصول: Printer عند 6، Communications عند 9، Disk عند 18. تجاهلنا وقت التبديل.')}
          ${en(`${x.start} ≤ t < ${x.end}: ${x.who} is running.`)}<div class="timeline" aria-hidden="true">${spans.map((z,i)=>`<span class="${i===s.pos?'active':''}" style="flex:${z.end-z.start}"></span>`).join('')}</div>
          ${metrics(Object.entries(x.remaining).map(([id,left])=>metric(id+' · work left',left,id===x.who)).join(''))}
          ${ar('القيم بعد نهاية الفترة المعروضة. الطلبات اللي لسه ما وصلتش باين شغلها المطلوب كامل؛ ده مش معناه إنها اشتغلت.')}
          <p dir="ltr">Waiting or suspended at start: <b>${e(x.pending.join(', ')||'none')}</b></p>${nav(s.pos,s.last)}`;
      }
      const p=M.programs[s.program];
      const trace=M.trace(s.program);
      s.last=trace.length-1;
      const x=trace[s.pos];
      const old=trace[Math.max(0,s.pos-1)];
      return `<div class="controls">${modes}${select('program','جدول السؤال',Object.entries(M.programs).map(([key,v])=>[key,v.name]),s.program)}</div>
        <small lang="en" dir="ltr">Hex · LOAD ${M.hex(p.load,1)} / ADD ${M.hex(p.add,1)} / STORE ${M.hex(p.store,1)}</small>
        <details class="fold"><summary>المعطيات قبل أول Fetch</summary>${gridTable(['Address','Word','Type'],[...p.words.map((w,i)=>[M.hex(p.first+i,3),M.hex(w),'Instruction']),...p.data.map(([a,v])=>[M.hex(a,3),M.hex(v),'Data'])])}</details>
        <div class="board"><span class="label" lang="en" dir="ltr">${x.phase}</span>${metrics([metric('PC',M.hex(x.pc,3),x.pc!==old.pc),metric('IR',M.hex(x.ir),x.ir!==old.ir),metric('AC',M.hex(x.ac),x.ac!==old.ac),s.program==='final'?metric('MAR',M.hex(x.mar,3),x.mar!==old.mar):''].join(''))}
          ${gridTable(['Data address','Value (hex)','Changed this step'],p.data.map(([a])=>[M.hex(a,3),M.hex(x.memory[a]),old.memory[a]===x.memory[a]?'—':'WRITE']))}${en(x.en)}${ar(x.ar)}</div>
        ${nav(s.pos,s.last)}`;
    }
    function cacheView() {
      const g=M.splitAddress(s.address,s.mapping);
      const last=s.reads.at(-1);
      return `${ar('نفس تنظيم فاينل ديسمبر: 8192 Bytes في الذاكرة، 1024 Bytes كاش، والبلوك 16 Bytes. الكاش بتبدأ فاضية، والقراءة بس هي اللي بتغيّر الحالة. داخل الـSet بنستخدم LRU.')}
        <div class="controls">${select('mapping','طريقة الوضع',[['direct','Direct · 1 way'],['four','4-way set associative'],['fully','Fully associative']],s.mapping)}${number('address','العنوان بالعشري',s.address,8191)}${btn('split','قسّم بس')}${btn('read-cache','نفّذ قراءة',false,true)}</div>
        <div class="bitbar" lang="en">${[['Tag',g.tag,g.tagBits],['Index',g.set,g.indexBits],['Offset',g.offset,g.offsetBits]].map(([key,v,b])=>`<div style="flex:${Math.max(1,b)}"><small>${key} · ${b} bits</small><b>${bin(v,b)}</b></div>`).join('')}</div>
        ${metrics([metric('Block',g.block),metric('Set',g.set),metric('Ways',g.ways),metric('Byte offset',g.offset)].join(''))}
        ${last ? `<div class="feedback ${last.hit?'good':''}" role="status" dir="ltr"><b>${last.hit?'HIT':'MISS'} · address ${last.address}</b><p>Set ${last.set}, way ${last.way}, tag ${last.tag}. Evicted block: ${last.evicted ?? 'none'}.</p></div>` : ar('جرّب تقرا 0 ثم 1024 ثم 0 في Direct، وكرر في 4-way. ليه القراءة التالتة اختلفت؟')}
        ${s.reads.length?gridTable(['Address','Block','Set','Way','Result'],s.reads.slice(-5).map(z=>[z.address,z.block,z.set,z.way,z.hit?'Hit':'Miss'])):''}
        <div class="actions">${btn('cache-demo','جرّب التسلسل 0، 1024، 0')}${btn('cache-reset','فضّي الكاش')}</div><small class="source">تغيير الـMapping بيبدأ بكاش فاضية. آخر خمس قراءات معروضة.</small>`;
    }
    function chipView() {
      const g=M.dram(s.row,s.col);
      const v=s.ram.get(g.word) ?? 10;
      const phases=['Idle','Row latch','Column latch',s.op==='read'?'Read output':'Write data','Complete'];
      const messages=['اختار العملية والعنوان. الصف والعمود من 0 لحد 2047.','نقدّم الصف على A0–A10 ونفعّل RAS؛ عنوان الصف بقى ثابت جوّه الشريحة.','نستخدم نفس الخطوط لرقم العمود ونفعّل CAS. كده المكان تحدد.','الـWE والـOE بيتضبطوا لاتجاه العملية؛ الـData Pins مش Address Pins.','خلصت النقلة. في الكتابة القيمة الجديدة محفوظة في ذاكرة التدريب؛ ارجع للقراية وجرب نفس المكان.'];
      s.last=4;
      return `<div class="controls">${select('op','اتجاه النقل',[['read','READ'],['write','WRITE']],s.op)}${number('row','Row',s.row,2047)}${number('col','Column',s.col,2047)}${s.op==='write'?number('nibble','قيمة الكتابة (0–15)',s.nibble,15):''}${btn('load-chip','حمّل القيم وابدأ')}</div>
        <div class="board"><span class="label" dir="ltr">${phases[s.pos]}</span>${metrics([metric('A0–A10',s.pos===1?bin(s.row,11):s.pos===2?bin(s.col,11):'—',s.pos===1||s.pos===2),metric('Strobe',s.pos===1?'RAS':s.pos===2?'CAS':'—'),metric('D1–D4',s.pos>=3?bin(s.op==='write'?s.nibble:v,4):'—',s.pos>=3),metric('Word index',s.pos>=2?g.word:'—')].join(''))}
          ${ar(messages[s.pos])}${en(s.pos<3?'The address is multiplexed in time.':s.op==='read'?`WE inactive, OE enabled: the chip supplies ${M.hex(v,1)}H.`:`WE enabled: the controller supplies ${M.hex(s.nibble,1)}H; commit at Complete.`)}</div>
        ${nav(s.pos,s.last)}<small class="source">نموذج تعليمي: كل مكان بيبدأ بقيمة A hex. ترتيب المواقع صف ثم عمود؛ ده اختيار النموذج، مش افتراض عن كل Chip حقيقية.</small>`;
    }
    function ioView() {
      const states=M.ioFlow(s.method,s.words);
      s.last=states.length-1;
      const x=states[s.pos];
      return `<div class="controls">${select('method','مين هينقل؟',[['poll','Programmed I/O'],['irq','Interrupt-driven I/O'],['dma','DMA']],s.method)}${select('words','حجم البلوك',words.map(n=>[n,`${n} words`]),s.words)}</div>
        <div class="board"><span class="label" dir="ltr">${x.phase}</span>${en(x.path)}${metrics([metric('Active actor',x.active,true),metric('CPU payload copies',x.copies),metric('Notifications',x.notices)].join(''))}${ar(x.ar)}</div>
        ${nav(s.pos,s.last)}<small class="source">سيناريو إدخال من إعدادنا: تنبيه لكل Word في Interrupt-driven، وتنبيه إكمال واحد في DMA. ده فرض للمقارنة مش عدد Interrupts ثابت في كل جهاز.</small>`;
    }
    function pipeView() {
      const p=M.pipeline(s.k,s.n,s.bubble==='yes');
      s.last=p.lastVisible-1;
      const clock=s.pos+1;
      return `<div class="controls">${select('k','عدد المراحل',[3,5,6].map(n=>[n,n]),s.k)}${select('n','عدد الأوامر',[1,6,9,1500000].map(n=>[n,n.toLocaleString('en-US')]),s.n)}${select('bubble','فجوة إصدار',[['no','No bubble'],['yes','One bubble before I2']],s.bubble)}</div>
        <div class="scroller" tabindex="0" dir="ltr"><table aria-label="Pipeline occupancy by cycle"><thead><tr><th>Cycle</th>${Array.from({length:p.lastVisible},(_,j)=>`<th class="cell ${clock===j+1?'on':''}">${j+1}</th>`).join('')}</tr></thead>
        <tbody>${p.rows.map(row=>`<tr><th>I${row.id}</th>${Array.from({length:p.lastVisible},(_,j)=>{const stage=j+2-row.issue;return `<td class="cell ${clock===j+1?'on':''}">${stage>=1&&stage<=s.k?'S'+stage:'·'}</td>`;}).join('')}</tr>`).join('')}</tbody></table></div>
        ${metrics([metric('Nonpipelined cycles',p.serial.toLocaleString('en-US')),metric('Pipelined cycles',p.cycles.toLocaleString('en-US')),metric('Speedup',p.speed.toFixed(6)+'×')].join(''))}
        ${en(`At 2.5 GHz: baseline ${(p.serial*0.4/1e6).toPrecision(6)} ms; pipeline ${(p.cycles*0.4/1e6).toPrecision(8)} ms.`)}
        ${ar('الحساب لكل الأوامر؛ الرسم لأول خمسة بس. نفس زمن المرحلة في المقارنة. الفجوة الاختيارية توقف إصدار الأمر التاني دورة واحدة؛ مش نموذج لكل أنواع الـStalls.')}${nav(s.pos,s.last)}`;
    }
    function controlView() {
      const rows=M.sequences[s.seq];
      const [t,route,signals,note]=rows[s.pos];
      s.last=rows.length-1;
      const expected = {
        fetch:[['C2'],['C5','CR'],['C4']], indirect:[['C8'],['C5','CR'],['C4']],
        interrupt:[['C1'],[],['C12','CW']]
      }[s.seq][s.pos];
      const pins = ['C1','C2','C4','C5','C8','C12','CR','CW'];
      const missing = expected.filter(pin => !s.signals.has(pin));
      const surplus = [...s.signals].filter(pin => !expected.includes(pin));
      const exercise = expected.length ? `<h4>اختار الإشارات المسمّاة في الجدول للنبضة دي</h4>
        <div class="chips" dir="ltr">${pins.map(pin => `<button type="button" data-lab="pin" data-value="${pin}" aria-pressed="${s.signals.has(pin)}">${pin}</button>`).join('')}</div>
        ${btn('check-pins','اختبر التوصيل',false,true)}
        ${s.signalChecked ? `<div class="feedback ${!missing.length&&!surplus.length?'good':'miss'}" role="status"><strong>${!missing.length&&!surplus.length?'✓ التوصيل مطابق للجدول':'✕ التوصيل مش مطابق'}</strong>
          ${missing.length?`<p>إشارات محتاج تفعّلها: <bdi>${missing.join(', ')}</bdi>.</p>`:''}${surplus.length?`<p>إشارات مش من الخطوة: <bdi>${surplus.join(', ')}</bdi>.</p>`:''}${en('Table 20.1: '+signals)}</div>`:''}`
        : ar('الجدول بيوصف تجهيز العنوانين هنا من غير ما يسمّي رقم C للخطوة دي. مش هنحفظ اسم إشارة مش موجود في المصدر.');
      return `<div class="controls">${select('seq','الدورة المطلوبة',[['fetch','Fetch · ICC 00'],['indirect','Indirect · ICC 01'],['interrupt','Interrupt · ICC 11']],s.seq)}</div>
        <div class="board"><span class="label">${t}</span><p class="matrix">${e(route)}</p>${ar(note)}
        ${exercise}</div>${nav(s.pos,s.last)}
        <small class="source">أسماء C وCR وCW من Table 20.1. الأوصاف اللي من غير أرقام إجراءات من النموذج؛ مش بنخترع رقم إشارة ليها.</small>`;
    }
    const patterns = {
      normal:['0 | 10000001 | 11001000000000000000000','Normal: +7.125','الأس المخزّن 129 والحقيقي 2. رجّع الواحد الضمني.'],
      subnormal:['0 | 00000000 | 00000000000000000000001','Smallest positive subnormal: 2⁻¹⁴⁹','أس صفري مع Fraction غير صفرية: مفيش Hidden 1.'],
      zero:['1 | 00000000 | 00000000000000000000000','Negative zero','الأس والـFraction أصفار، والـSign واحد.'],
      infinity:['0 | 11111111 | 00000000000000000000000','Positive infinity','أس كله آحاد مع Fraction صفر.'],
      nan:['0 | 11111111 | 10000000000000000000000','Quiet NaN','الـFraction مش صفر؛ مش Infinity.']
    };
    function fpView() {
      const key = s.fp || 'normal';
      const [bits,value,reason] = patterns[key];
      return `<div class="controls">${select('fp','اختار النمط',Object.keys(patterns).map(k=>[k,k]),key)}</div>${en(bits)}${en(value)}${ar(reason)}`;
    }
    function render() {
      const fn={1:designView,3:traceView,4:cacheView,5:chipView,7:ioView,10:fpView,14:pipeView,20:controlView}[ch];
      return `<div class="lab-live" data-lab-kind="${ch}">${s.error?`<p class="fieldnote" role="alert">${e(s.error)}</p>`:''}${fn()}</div>`;
    }
    function field(key,value) {
      const allowed={fp:Object.keys(patterns),change:Object.keys(design),program:Object.keys(M.programs),mode:['trace','irq'],policy:['nested','equal'],mapping:Object.keys(M.cacheWays||{direct:1,four:4,fully:64}),
        op:['read','write'],method:['poll','irq','dma'],words:['1','4','8'],k:['3','5','6'],n:['1','6','9','1500000'],bubble:['yes','no'],seq:Object.keys(M.sequences)};
      if (!allowed[key]?.includes(value)) return;
      s[key]=['k','n','words'].includes(key)?Number(value):value;
      s.pos=0;
      s.choice=null;
      s.error='';
      if(key==='mapping'){s.cache.clear();s.reads=[];}
      if(key==='op') s.committed=false;
      s.signals.clear();s.signalChecked=false;
    }
    function act(id,button,container) {
      s.error='';
      const input = (name,max) => {
        const el=container.querySelector(`[data-lab-input="${name}"]`);
        if(!el || el.value.trim()==='' || !Number.isInteger(el.valueAsNumber) || el.valueAsNumber<0 || el.valueAsNumber>max) throw new Error(`اكتب عدد صحيح من 0 لحد ${max}.`);
        return el.valueAsNumber;
      };
      try {
        if(id==='next'||id==='prev'){
          s.pos=Math.min(s.last,Math.max(0,s.pos+(id==='next'?1:-1)));
          s.choice=null;s.signals.clear();s.signalChecked=false;
          if(ch===5&&s.pos===4&&s.op==='write'&&!s.committed){s.ram.set(M.dram(s.row,s.col).word,s.nibble);s.committed=true;}
        } else if(id==='restart'){s.pos=0;s.choice=null;s.committed=false;s.signals.clear();s.signalChecked=false;}
        else if(id==='classify') s.choice=button.dataset.value;
        else if(id==='pin'){
          const pin=button.dataset.value;
          if(s.signals.has(pin))s.signals.delete(pin);else s.signals.add(pin);
          s.signalChecked=false;
        } else if(id==='check-pins')s.signalChecked=true;
        else if(id==='split'||id==='read-cache'){
          s.address=input('address',8191);
          if(id==='read-cache')s.reads.push(M.readCache(s.cache,s.address,s.mapping));
        } else if(id==='cache-reset'){s.cache.clear();s.reads=[];}
        else if(id==='cache-demo'){s.cache.clear();s.reads=[0,1024,0].map(a=>M.readCache(s.cache,a,s.mapping));s.address=0;}
        else if(id==='load-chip'){
          const row=input('row',2047), col=input('col',2047), nibble=s.op==='write'?input('nibble',15):s.nibble;
          Object.assign(s,{row,col,nibble,pos:0,committed:false});
        }
      } catch(error){s.error=error.message;}
    }
    return {render,field,act};
  }
  window.COAStudioLab={create};
})();
