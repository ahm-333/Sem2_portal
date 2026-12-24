/* Synchronized, non-interactive graphic for the live numeric trace.
 * SVG is generated from user-validated numbers, not hardcoded screenshots. */
(function(){
'use strict';
const NS='http://www.w3.org/2000/svg', el=(tag,attrs={})=>{const n=document.createElementNS(NS,tag);for(const [k,v] of Object.entries(attrs))n.setAttribute(k,v);return n;};
const line=(svg,x,y,x2,y2,arrow=false)=>{const n=el('line',{x1:x,y1:y,x2,y2,class:'ds-edge'});if(arrow)n.setAttribute('marker-end','url(#ds-arrow)');svg.append(n);};
const label=(svg,x,y,v,cls='ds-label')=>{const n=el('text',{x,y,class:cls,'text-anchor':'middle','dominant-baseline':'middle'});n.textContent=String(v);svg.append(n);};
const node=(svg,x,y,v,active)=>{svg.append(el('circle',{cx:x,cy:y,r:17,class:active?'ds-node active':'ds-node'}));label(svg,x,y,v);};
const topLabel=(host,v)=>{const t=document.createElement('figcaption');t.textContent=v;host.append(t);};
const treeModes=new Set(['bst','inorder','preorder','postorder']), graphModes=new Set(['adj','dfs','bfs']);
function picture(host, mode, input, frames, at, key){
 host.replaceChildren();const f=frames[at];if(!f)return;
 const svg=el('svg',{role:'img','aria-label':f.why,class:'ds-viz',dir:'ltr'});const title=el('title');title.textContent=f.why;svg.append(title);host.append(svg);
 const defs=el('defs'),m=el('marker',{id:'ds-arrow',viewBox:'0 0 10 10',refX:8,refY:5,markerWidth:5,markerHeight:5,orient:'auto-start-reverse'});m.append(el('path',{d:'M0 0 L10 5 L0 10 Z',class:'ds-arrow-shape'}));defs.append(m);svg.append(defs);
 if(treeModes.has(mode)){
  const done=new Set();for(let k=1;k<=at;k++){if(/الجذر|^إدراج/.test(frames[k].why))for(const v of frames[k].state)done.add(v);}
  if(!done.size){svg.setAttribute('viewBox','0 0 320 75');label(svg,160,35,'∅');topLabel(host,'قبل أول إدراج: الشجرة فارغة؛ الأرقام فوق هي مُدخلات المثال.');return;}
  let head=null;for(const x of input){if(!done.has(x))continue;if(!head){head={v:x};continue;}let n=head;while(n&&x!==n.v){const d=x<n.v?'l':'r';if(!n[d]){n[d]={v:x};break;}n=n[d];}}
  let pos=0,max=0;function layout(n,depth){if(!n)return;layout(n.l,depth+1);n.x=27+44*pos++;n.y=26+53*depth;max=Math.max(max,n.y);layout(n.r,depth+1);}layout(head,0);
  svg.setAttribute('viewBox','0 0 '+Math.max(150,54+(pos-1)*44)+' '+(max+28));
  function edges(n){if(!n)return;for(const d of ['l','r'])if(n[d]){line(svg,n.x,n.y,n[d].x,n[d].y);edges(n[d]);}}edges(head);
  function draw(n){if(!n)return;node(svg,n.x,n.y,n.v,n.v===f.state[f.state.length-1]);draw(n.l);draw(n.r);}draw(head);
  topLabel(host,'شكل الشجرة بعد الإدراج حتى الخطوة دي. العقدة الملوّنة هي آخر عقدة في المسار أو الزيارة.');return;
 }
 if(graphModes.has(mode)){
  const verts=[...new Set(input)].sort((a,b)=>a-b);const r=verts.length>6?98:71,w=r*2+66,c=w/2;
  svg.setAttribute('viewBox','0 0 '+w+' '+w);const pp=new Map(verts.map((v,k)=>[v,[c+r*Math.cos(2*Math.PI*k/verts.length-Math.PI/2),c+r*Math.sin(2*Math.PI*k/verts.length-Math.PI/2)]]));
  for(let j=0;j<input.length;j+=2){const a=pp.get(input[j]),b=pp.get(input[j+1]);if(!b)continue;if(input[j]===input[j+1]){svg.append(el('path',{d:'M'+(a[0]-12)+' '+(a[1]-12)+' c-17 -34 35 -34 23 0',class:'ds-edge ds-loop','marker-end':'url(#ds-arrow)'}));continue;}
    const dx=b[0]-a[0],dy=b[1]-a[1],dist=Math.hypot(dx,dy),ux=dx/dist,uy=dy/dist;line(svg,a[0]+ux*18-uy*3,a[1]+uy*18+ux*3,b[0]-ux*20-uy*3,b[1]-uy*20+ux*3,true);}
  for(const [v,[x,y]] of pp)node(svg,x,y,v,mode==='adj'?v===key:(at>0&&v===f.state[f.state.length-1]));
  topLabel(host,'الأسهم بتمثّل اتجاه الحواف. في معمل التجاور، الرأس المحدد ملوّن.');return;
 }
 const stack=mode==='stack'||mode==='stack_bounded'||mode==='sum', list=mode==='list', qMode=mode==='queue'||mode==='circular_queue', initial=['stack','stack_bounded','queue','circular_queue','priority','sum'].includes(mode)&&at===0;
 const values=initial?[]:f.state;const prior=at>0?frames[at-1].state:[];const columns=stack?1:Math.min(8,Math.max(1,values.length));const rows=Math.max(1,Math.ceil(values.length/columns));const sx=list?76:57;
 svg.setAttribute('viewBox','0 0 '+Math.max(180,columns*sx+40)+' '+Math.max(88,rows*48+32));
 if(!values.length)label(svg,90,35,'∅');
 const low=mode==='binary'?Number((f.why.match(/low=(\d+)/)||[])[1]||0):0;
 for(let j=0;j<values.length;j++){
  const v=values[j],k=stack?values.length-j-1:j,x=26+(k%columns)*sx,y=15+Math.floor(k/columns)*48;
  const active=stack?j===values.length-1:qMode?j===0:mode==='priority'?v===Math.max(...values):mode==='array'?at>0&&j===key:list?(j===(at===1?1:0)):at>0&&prior[j]!==v;
  if(list&&k%columns<columns-1&&j<values.length-1)line(svg,x+36,y+13,x+sx-3,y+13,true);
  svg.append(el('rect',{x,y,width:38,height:28,rx:6,class:active?'ds-node active':'ds-node'}));label(svg,x+19,y+14,v);
  const index=mode==='binary'&&f.why.startsWith('موجود عند')?Number(f.why.split(' ').pop()):j+low;const sub=stack?(j===values.length-1?'TOP':''):list?(j===(at===1?1:0)?'HEAD':''):qMode?(j===0?'FRONT':j===values.length-1?'REAR':''):mode==='priority'?(active?'NEXT':''):String(index);
  if(sub)label(svg,x+19,y+36,sub,'ds-index');
 }
 topLabel(host,stack?'المكدس من أعلى لأسفل؛ TOP هو التالي في الرجوع أو الحذف.':list?'الأسهم روابط next. HEAD يتحرك إلى العقدة الجديدة بعد توصيلها بالرأس القديم.':mode==='priority'?'عرض منطقي للأولوية، وليس خريطة ذاكرة الـheap.':'القيم معروضة من اليسار لليمين؛ راجع وصف الخطوة قبل الانتقال.');
}
window.DSLabVisual={picture};
})();
