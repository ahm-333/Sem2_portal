// Keep archived lesson bodies intact; point returning students to the current syllabus.
document.addEventListener('DOMContentLoaded', () => {
  const title=document.querySelector('main h1, h1');
  if(!title)return;
  const link=document.createElement('a');link.href='final.html?view=plan';link.className='btn-gradient inline-flex rounded-2xl px-6 py-3 text-white font-bold';
  link.textContent='خريطة الفاينل الحالية: المحاضرات ٠–٩ والامتحانات';title.after(link);
  const treeLink=document.querySelector('a[href="lecture-7.html"]');
  const treeCard=treeLink?.closest('article') || treeLink?.closest('.glass-card');
  if(treeCard){const walker=document.createTreeWalker(treeCard,window.NodeFilter.SHOW_TEXT);while(walker.nextNode()){const n=walker.currentNode;n.textContent=n.textContent.replace('المحاضرة السابعة','المحاضرة السادسة').replace('Lecture 7','Lecture 6');}}
  for(const h of document.querySelectorAll('h2'))if(h.textContent.includes('CS213'))h.textContent=h.textContent.replace('CS213','CS200');
});
