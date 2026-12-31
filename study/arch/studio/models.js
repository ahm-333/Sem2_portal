/* Pure, testable instructional models. All addresses in machine programs are word addresses. */
(function (root) {
  'use strict';

  const programs = {
    sheet: {name:'Sheet Q3.8', first:0x215, load:3, add:7, store:4, ac:0,
      words:[0x3400,0x7401,0x4401], data:[[0x400,0x0012],[0x401,0x1008]]},
    lecture: {name:'Lecture · Figure 3.5', first:0x300, load:1, add:5, store:2, ac:null,
      words:[0x1940,0x5941,0x2941], data:[[0x940,0x0003],[0x941,0x0002]]},
    final: {name:'Final · December 2025', first:0x500, load:2, add:3, store:1, ac:null,
      words:[0x2800,0x3801,0x3802,0x1803], data:[[0x800,4],[0x801,3],[0x802,5],[0x803,1]]}
  };
  const hex = (value, width = 4) => value == null ? '—' : value.toString(16).toUpperCase().padStart(width, '0');

  function trace(name) {
    const program = programs[name];
    let pc = program.first;
    let ir = null;
    let mar = null;
    let ac = program.ac;
    const memory = Object.fromEntries(program.data);
    const states = [];
    function save(phase, en, ar, destination) {
      states.push({pc,ir,mar,ac,phase,en,ar,destination,memory:{...memory}});
    }
    save('Ready','Ready to fetch the first instruction.','الـPC عند أول أمر. الشرطة معناها قيمة مش معطاة، مش صفر.','PC');
    for (const word of program.words) {
      const address = pc;
      mar = address;
      ir = word;
      pc += 1;
      save('Fetch', `IR ← M[${hex(address,3)}] = ${hex(ir)}; PC ← ${hex(pc,3)}.`,
        'جبنا الـInstruction كاملة؛ لسه ما نفّذناش العملية ولا غيّرنا Data Memory.','PC, IR');
      const opcode = word >>> 12;
      const operand = word & 0xfff;
      mar = operand;
      if (opcode === program.load) {
        ac = memory[operand];
        save('Execute · LOAD', `AC ← M[${hex(operand,3)}] = ${hex(ac)}.`,
          'التلات خانات الأخيرة عنوان. اللي داخل الـAC هو محتوى المكان، مش رقمه.','AC');
      } else if (opcode === program.add) {
        const previous = ac;
        ac += memory[operand];
        save('Execute · ADD', `AC ← ${hex(previous)} + ${hex(memory[operand])} = ${hex(ac)} (hex).`,
          'في الأمثلة دي القيم موجبة والجمع بالـHex. النتيجة لسه في الـAC بس.','AC');
      } else if (opcode === program.store) {
        memory[operand] = ac;
        save('Execute · STORE', `M[${hex(operand,3)}] ← AC = ${hex(ac)}.`,
          'كتبنا في الـMemory. النسخ من الـAC ما بيفرّغهاش، والـPC ما بيتقدّمش مرة تانية هنا.',`M[${hex(operand,3)}]`);
      }
    }
    return states;
  }

  // Event boundaries preserve arrival versus actual first service (including an arrival that does not preempt).
  function interrupts(equal) {
    const jobs = [
      {id:'User', at:0, priority:0, left:20}, {id:'Printer', at:6, priority:1, left:10},
      {id:'Communications', at:9, priority:6, left:10}, {id:'Disk', at:18, priority:3, left:10}
    ];
    if (equal) jobs.slice(1).forEach(job => { job.priority = 1; });
    let t = 0;
    const spans = [];
    while (jobs.some(job => job.left)) {
      const ready = jobs.filter(job => job.left && job.at <= t).sort((a,b) => b.priority-a.priority || a.at-b.at);
      const job = ready[0];
      const nextArrival = Math.min(...jobs.filter(other => other.at > t).map(other => other.at));
      const end = Math.min(t+job.left, nextArrival);
      job.left -= end-t;
      spans.push({start:t,end,who:job.id,pending:ready.slice(1).map(other => other.id),
        remaining:Object.fromEntries(jobs.map(other => [other.id,other.left]))});
      t = end;
    }
    return spans;
  }

  const cacheWays = {direct:1, four:4, fully:64};
  function splitAddress(address, mapping) {
    if (!Number.isInteger(address) || address < 0 || address >= 8192 || !Object.hasOwn(cacheWays,mapping)) return null;
    const ways = cacheWays[mapping];
    const sets = 64/ways;
    const block = Math.floor(address/16);
    const set = block % sets;
    const indexBits = Math.log2(sets);
    return {ways,sets,block,set,tag:Math.floor(block/sets),offset:address%16,tagBits:9-indexBits,indexBits,offsetBits:4};
  }
  function readCache(cache, address, mapping) {
    const g = splitAddress(address,mapping);
    if (!g) return null;
    const lines = cache.get(g.set) || [];
    const match = lines.find(line => line.tag === g.tag);
    let way;
    let evicted = null;
    if (match) {
      way = match.way;
      lines.splice(lines.indexOf(match),1);
    } else if (lines.length < g.ways) {
      way = lines.length;
    } else {
      const victim = lines.shift();
      way = victim.way;
      evicted = victim.tag*g.sets + g.set;
    }
    lines.push({way,tag:g.tag});
    cache.set(g.set,lines);
    return {...g,address,hit:Boolean(match),way,evicted};
  }

  function dram(row,col) {
    if (![row,col].every(x => Number.isInteger(x) && x>=0 && x<2048)) return null;
    return {row,col,word:row*2048+col,logicalBits:22,addressPins:11,width:4};
  }

  function ioFlow(method, words) {
    if (!['poll','irq','dma'].includes(method) || ![1,4,8].includes(words)) throw new Error('Invalid teaching scenario');
    const states=[];
    let copies=0;
    let notices=0;
    const put = (phase,active,path,ar) => states.push({phase,active,path,ar,copies,notices});
    put('Setup','CPU','CPU → I/O control',method==='dma' ? 'الـCPU يحدد اتجاه الإدخال، عنوان البداية وعدد الكلمات، ويبدأ الـDMA.' : 'الـCPU يطلب إدخال البيانات من الـI/O Module.');
    for (let i=1; i<=words; i++) {
      if (method==='dma') {
        put(`Transfer ${i}`,'DMA','I/O → Memory',`الـController يخدم الكلمة ${i} على المسار المباشر ويحدّث العنوان والعدّاد. الـCPU مش بينسخها.`);
      } else {
        if (method==='poll') put(`Ready? · ${i}`,'CPU','CPU ↔ Status', 'الـCPU يختبر الـStatus لحد ما الجهاز يبقى جاهز. عدد مرات الفحص يعتمد على زمن الجهاز.');
        else {
          notices++;
          put(`Ready IRQ · ${i}`,'I/O','I/O → CPU (interrupt)', 'في تدريبنا الجهاز بينبّه لكل Word جاهزة. قبل التنبيه الـCPU يقدر يعمل شغل تاني.');
        }
        copies++;
        put(`Copy ${i}`,'CPU','I/O → CPU → Memory',`الـCPU يقرا الكلمة ${i} من المنفذ ويكتبها في الـMemory. التنبيه لوحده مش DMA.`);
      }
    }
    if (method==='dma') notices++;
    put('Complete',method==='dma'?'DMA':'CPU',method==='dma'?'DMA → CPU (completion)':'Transfer complete',
      method==='dma'?'في النموذج اخترنا Interrupt واحد عند نهاية البلوك. فيه وقت إعداد ومنافسة على الباص برضه.':'كل الـWords وصلت. عدّاد CPU copies بيعد عناصر البيانات، مش عدد تعليمات البرنامج.');
    return states;
  }

  function pipeline(stages,count,bubble) {
    if (!Number.isInteger(stages) || !Number.isInteger(count) || stages<1 || count<1) return null;
    const extra = bubble && count>1 ? 1 : 0;
    const cycles = stages+count-1+extra;
    const serial = count*stages;
    const rows = Array.from({length:Math.min(5,count)},(_,i) => ({id:i+1, issue:i+1+(i>0?extra:0)}));
    return {stages,count,extra,cycles,serial,speed:serial/cycles,rows,lastVisible:rows[rows.length-1].issue+stages-1};
  }

  const sequences = {
    fetch:[
      ['t1','PC → MAR','C2','لازم نثبّت عنوان الجلب قبل القراءة. نقل المحتوى مش معناه إن PC اتمسحت.'],
      ['t2','M[MAR] → MBR; advance PC','C5, CR; PC increment','المصدر دلوقتي الـMemory. في المسار المرسوم ينفع نجهّز عنوان الجاي أثناء قراءة الكلمة.'],
      ['t3','MBR → IR','C4','بعد ما القيمة بقت جاهزة في MBR، نثبتها في IR ونحدّد هل محتاجين Indirect ولا Execute.']
    ],
    indirect:[
      ['t1','IR(address) → MAR','C8','نستخدم حقل العنوان من الأمر الحالي. عشان كده المسار مختلف عن PC → MAR.'],
      ['t2','M[MAR] → MBR','C5, CR','المحتوى المقروء عنوان فعلي في المثال، مش القيمة النهائية للـOperand.'],
      ['t3','MBR(address) → IR(address)','C4','نحدّث حقل العنوان بس. الـOpcode الأصلي يفضل موجود، وبعدها Execute.']
    ],
    interrupt:[
      ['t1','PC → MBR','C1','احفظ نسخة من عنوان الرجوع قبل ما تحمّل الـPC بعنوان الـHandler.'],
      ['t2','Save address → MAR; handler address → PC','Prepare the two addresses','العنوانين ليهم وظيفتين: مكان كتابة العودة، ومكان جلب أول أمر في الـHandler.'],
      ['t3','MBR → M[MAR]','C12, CW','ده Write على الـBus مش Read. بنكتب عنوان الرجوع المحفوظ، ثم يتجلب أول أمر من عنوان الـHandler.']
    ]
  };
  root.COAStudioModels = {programs,hex,trace,interrupts,splitAddress,readCache,dram,ioFlow,pipeline,sequences};
})(globalThis);
