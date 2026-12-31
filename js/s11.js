const source110=new Map(),templates110=new Map();
for(const tag of document.querySelectorAll('.guide107[data-slot109]')){
 const n=tag.dataset.slot109;
 source110.set(n,tag);
 let stash=document.createElement('div'),raw=document.createElement('div');
 const crash=tag.querySelector('.crash108');
 const links=tag.querySelectorAll('[data-rec]');
 if(crash){
  for(const x of tag.parentElement.querySelectorAll(':scope > .note104,:scope > .note96,:scope > .book-note'))if(/^Με πρόκληση τροχαίου/i.test(x.textContent.trim()))stash.append(x);
  raw.append(crash)
 }
 for(let x of tag.querySelectorAll(':scope > [data-rec],:scope > .note107')){
  if(x.dataset.rec||/^(Έλεγχος • 110|Ειδικός κανόνας υποτροπής|Υποτροπή και ΣΕΣΟ|Άρθρο 31$|ΕΔΧ • ν. 4070)/.test(x.querySelector('b')?.textContent||''))raw.append(x)
 }
 if(!raw.childElementCount)continue;
 stash.append(raw);templates110.set(n,[raw,stash]);
 function slot(c,t){tag.insertAdjacentHTML('beforeend','<details class="fold109 '+c+'109" data-n="'+n+'"><summary>Δες σε περίπτωση '+t+'</summary></details>')}
 if(crash)slot('acc','τροχαίου');
 if(links.length||raw.querySelector(':scope > .note107'))slot('rep','υποτροπής');
}
