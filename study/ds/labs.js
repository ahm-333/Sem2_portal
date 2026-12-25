/* Deterministic small traces. Inputs are numbers, never executable source. */
(function(root){
  'use strict';
  const modes=[
    [1,'array','الوصول لعنصر في المصفوفة',[4,9,2,7],2],[1,'row_major_2d','حساب عنوان 2D Array (Row-Major: rows, cols, i, j)',[4,3,2,1],1000],
    [2,'list','إدراج عقدة في أول قائمة',[4,9,2],7],
    [3,'sum','استدعاءات مجموع 1 إلى n',[4],0],
    [4,'stack','Stack: إدراج القيم ثم إزالتها',[4,9,2],0],[4,'stack_bounded','Stack محدود السعة (Overflow / Underflow)',[4,9,2,7],3],
    [5,'queue','Queue: إدراج ثم خدمة FIFO',[4,9,2],0],[5,'circular_queue','Circular Queue بالتفاف (rear+1)%cap',[10,20,30,40],3],[5,'priority','Priority Queue: خدمة الأعلى أولاً',[4,9,2],0],
    [6,'bst','BST: الإدراج ومسار البحث',[8,3,10,6],6],[6,'inorder','BST: مرور Inorder',[8,3,10,6],0],[6,'preorder','BST: مرور Preorder',[8,3,10,6],0],[6,'postorder','BST: مرور Postorder',[8,3,10,6],0],
    [7,'adj','صفّ التجاور والدرجات في رسم موجّه',[1,2,1,3,2,4,3,4],1],[7,'bfs','إثراء: BFS على الرسم الموجّه',[1,2,1,3,2,4,3,4],1],[7,'dfs','إثراء: DFS على الرسم الموجّه',[1,2,1,3,2,4,3,4],1],
    [8,'linear','بحث تسلسلي',[4,9,2,7],2],[8,'binary','بحث ثنائي في مصفوفة مرتبة',[2,4,7,9],7],
    [9,'insertion','Insertion sort (مقارنات وإزاحات)',[5,3,4,1],0],[9,'selection','Selection sort (مقارنات وتبديلات)',[5,3,4,1],0],[9,'bubble','Bubble sort (مقارنات وتبديلات)',[5,3,4,1],0]
  ];
  function trace(mode,values,key){
    const steps=[];const a=values.slice();const snap=(why,state)=>steps.push({why,state:[...state]});
    if(!modes.some(m=>m[1]===mode)||!a.length||a.length>16||a.some(n=>!Number.isSafeInteger(n)||Math.abs(n)>999)||!Number.isSafeInteger(key)||Math.abs(key)>99999)throw Error('اكتب من ١ إلى ١٦ عدداً صحيحاً بين -٩٩٩ و٩٩٩.');
    snap('البداية',a);
    if(mode==='array'){if(key<0||key>=a.length)throw Error('الفهرس لازم يكون داخل حدود المصفوفة.');snap('index '+key+' → '+a[key],a);}
    else if(mode==='row_major_2d'){if(a.length!==4)throw Error('أدخل 4 أرقام بالترتيب: rows, cols, i, j.');const [rows,cols,r,c]=a;if(rows<1||cols<1||r<0||r>=rows||c<0||c>=cols)throw Error('تأكد أن 0 <= i < rows و 0 <= j < cols.');const flat=r*cols+c,off=flat*4,addr=key+off;snap('Flat Index = i*COLS + j = '+r+'×'+cols+' + '+c+' = '+flat,[r,cols,c,flat]);snap('Byte Offset (sizeof(int)=4) = '+flat+'×4 = '+off,[flat,4,off]);snap('Loc(a['+r+']['+c+']) = Base('+key+') + '+off+' = '+addr,[key,off,addr]);}
    else if(mode==='list'){snap('اربط العقدة الجديدة بالرأس القديم '+a[0],[key,...a]);snap('حرّك الرأس إلى '+key,[key,...a]);}
    else if(mode==='sum'){const n=a[0];if(n<0||n>12||a.length!==1)throw Error('أدخل عدداً واحداً من ٠ إلى ١٢.');const calls=[];for(let i=n;i>=0;i--){calls.push(i);snap('استدعاء sum('+i+')',calls);}let total=0;for(let i=0;i<=n;i++){calls.pop();total+=i;snap('sum('+i+') ترجع '+total,calls);}}
    else if(mode==='stack_bounded'){if(key<1||key>12)throw Error('السعة لازم تكون بين ١ و١٢.');const bag=[];for(const x of a){if(bag.length>=key){snap('Overflow! المكدس ممتلئ (top='+(bag.length-1)+' == cap-1)؛ رُفض '+x,bag);}else{bag.push(x);snap('push('+x+') → top='+(bag.length-1)+' / '+(key-1),bag);}}while(bag.length){const x=bag.pop();snap('pop() → '+x+' · top='+(bag.length-1),bag);}snap('المكدس فارغ الآن (top=-1)؛ أي pop إضافي يسبب Underflow',[]);}
    else if(mode==='circular_queue'){if(key<2||key>8)throw Error('سعة الطابور الدائري بين ٢ و٨.');const cap=key,buf=Array(cap).fill(null);let front=-1,rear=-1;const live=()=>{if(front===-1)return[];const out=[];let idx=front;while(true){out.push(buf[idx]);if(idx===rear)break;idx=(idx+1)%cap;}return out;};const enq=x=>{if((rear+1)%cap===front){snap('Full! (rear+1)%'+cap+' == front('+front+')؛ رُفض '+x,live());return false;}if(front===-1)front=rear=0;else rear=(rear+1)%cap;buf[rear]=x;snap('enqueue('+x+') → front='+front+', rear='+rear,live());return true;};const deq=()=>{if(front===-1)return;const x=buf[front];buf[front]=null;if(front===rear)front=rear=-1;else front=(front+1)%cap;snap('dequeue() → '+x+' · front='+front+', rear='+rear,live());};for(const x of a){if(!enq(x)){deq();enq(x);}}while(front!==-1)deq();}
    else if(['stack','queue','priority'].includes(mode)){const bag=[];for(const x of a){bag.push(x);snap('إدراج '+x,bag);}while(bag.length){const i=mode==='stack'?bag.length-1:mode==='queue'?0:bag.indexOf(Math.max(...bag));const x=bag.splice(i,1)[0];snap('خروج '+x+' · حالة العناصر الباقية',bag);}}
    else if(mode==='linear'){for(let i=0;i<a.length;i++){snap('فحص index '+i+' → '+a[i],a);if(a[i]===key){snap('موجود عند '+i,a);return steps;}}snap('غير موجود',a);}
    else if(mode==='binary'){if(a.some((x,i)=>i>0&&x<a[i-1]))throw Error('البحث الثنائي محتاج ترتيب تصاعدي؛ رتّب القيم الأول.');let lo=0,hi=a.length-1;while(lo<=hi){const m=Math.floor((lo+hi)/2);snap('low='+lo+' · high='+hi+' · mid='+m+' → '+a[m],a.slice(lo,hi+1));if(a[m]===key){snap('موجود عند '+m,[a[m]]);return steps;}if(a[m]<key)lo=m+1;else hi=m-1;}snap('النطاق انتهى، غير موجود',[]);}
    else if(['bst','inorder','preorder','postorder'].includes(mode)){let tree=null;for(const x of a){if(!tree){tree={v:x};snap('الجذر '+x,[x]);continue;}let n=tree;const path=[];while(n){path.push(n.v);if(n.v===x){snap('قيمة مكررة، لم نُدرجها',path);break;}const side=x<n.v?'l':'r';if(!n[side]){n[side]={v:x};snap('إدراج '+x+' · مسار من الجذر',[...path,x]);break;}n=n[side];}}
      if(mode==='bst'){let n=tree;const path=[];while(n){path.push(n.v);snap('مقارنة الهدف '+key+' مع '+n.v,path);if(n.v===key){snap('موجود',path);return steps;}n=n[key<n.v?'l':'r'];}snap('انتهى المسار، غير موجود',path);}else{const seen=[];function walk(n){if(!n)return;const visit=()=>{seen.push(n.v);snap('زيارة '+n.v,seen);};if(mode==='preorder')visit();walk(n.l);if(mode==='inorder')visit();walk(n.r);if(mode==='postorder')visit();}walk(tree);}}
    else if(['adj','bfs','dfs'].includes(mode)){if(a.length%2)throw Error('اكتب أزواجاً متتالية: بداية كل حافة ثم نهايتها.');const adj=new Map();for(let i=0;i<a.length;i+=2){for(const x of [a[i],a[i+1]])if(!adj.has(x))adj.set(x,[]);if(!adj.get(a[i]).includes(a[i+1]))adj.get(a[i]).push(a[i+1]);}if(!adj.has(key))throw Error('رأس البداية مش موجود في الحواف.');const seen=new Set(),order=[];for(const ns of adj.values())ns.sort((x,y)=>x-y);
      if(mode==='adj'){const vertices=[...adj.keys()].sort((x,y)=>x-y);snap('ترتيب الرؤوس',vertices);snap('جيران الرأس '+key,adj.get(key));const incoming=[...adj.values()].filter(ns=>ns.includes(key)).length;snap('صف التجاور للرأس '+key,vertices.map(v=>Number(adj.get(key).includes(v))));snap('الدرجة الداخلة '+incoming+' · الخارجة '+adj.get(key).length,[incoming,adj.get(key).length]);}
      else if(mode==='bfs'){const q=[key];seen.add(key);while(q.length){const x=q.shift();order.push(x);for(const y of adj.get(x))if(!seen.has(y)){seen.add(y);q.push(y);}snap('زيارة '+x+' · الطابور ['+q.join(', ')+']',order);}}
      else{function visit(x){if(seen.has(x))return;seen.add(x);order.push(x);snap('زيارة '+x,order);adj.get(x).forEach(visit);}visit(key);}}
    else if(mode==='selection'){let cmp=0,swp=0;for(let i=0;i<a.length-1;i++){let m=i;for(let j=i+1;j<a.length;j++){cmp++;if(a[j]<a[m])m=j;}if(m!==i){[a[i],a[m]]=[a[m],a[i]];swp++;}snap('تثبيت الأصغر عند '+i+' · مقارنات: '+cmp+' · تبديلات: '+swp,a);}}
    else if(mode==='insertion'){let cmp=0,shf=0;for(let i=1;i<a.length;i++){const v=a[i];let j=i-1;while(j>=0){cmp++;if(a[j]>v){a[j+1]=a[j];shf++;j--;}else break;}a[j+1]=v;snap('إدراج '+v+' في الجزء المرتب · مقارنات: '+cmp+' · إزاحات: '+shf,a);}}
    else if(mode==='bubble'){let cmp=0,swp=0;for(let end=a.length-1;end>0;end--){for(let j=0;j<end;j++){cmp++;if(a[j]>a[j+1]){[a[j],a[j+1]]=[a[j+1],a[j]];swp++;}}snap('مرور كامل؛ تثبيت '+a[end]+' عند '+end+' · مقارنات: '+cmp+' · تبديلات: '+swp,a);}}
    return steps;
  }
  root.DSLabs={modes,trace};
  if(typeof module!=='undefined'&&module.exports)module.exports=root.DSLabs;
})(typeof window!=='undefined'?window:globalThis);
