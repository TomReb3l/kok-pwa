(()=>{
const row=i=>rowItems[i].el;
for(const i of [8,9,10,11,12,21,304,751]){
 const host=row(i).querySelector('.col-desc'),note=host.querySelector('.foot113');
 if(!note)continue;
 let body=host.querySelector('.cr111 .short111');
 if(!body){
 let guide=host.querySelector('.guide107');
 if(!guide){guide=document.createElement('div');guide.className='guide107';host.append(guide)}
 let pack=guide.querySelector('.pack111');
 if(!pack){pack=document.createElement('div');pack.className='pack111 count112-1';guide.append(pack)}
 if(pack.children.length===1){pack.className='pack111 count112-2';pack.querySelector('summary').textContent='Υποτροπή'}
 const box=document.createElement('details');box.className='fold109 cr111';
 box.innerHTML='<summary>Πλημ/μα;</summary><div class="short111"></div>';
 pack.append(box);body=box.lastElementChild
 }
 if(i>=9&&i<=12){
 const walker=document.createTreeWalker(body,NodeFilter.SHOW_TEXT);let v;
 while((v=walker.nextNode()))v.data=v.data.replace('Η κατοχή ισχύουσας άλλης κατηγορίας ή η απλή μη επίδειξη εγγράφου δεν αρκούν.','Η απλή έλλειψη του εγγράφου δεν αρκεί.')
 }
 if(i===21)note.innerHTML='<b>Χωρίς πλημμέλημα 100 §3</b> για μόνη την έλλειψη ή λήξη άδειας ικανότητας οδηγήσεως για αγροτικό μηχάνημα ή μηχάνημα έργου. '+note.querySelector('button').outerHTML;
 body.prepend(note)
}
const ref='.bt107,.lawlink106,.pdf113';
function arrange(root){
 for(const el of root.querySelectorAll(ref)){
 if(el.closest('.links114,.pack111.pair113,.kok-pdf-paper')||!el.parentElement)continue;
 const group=[el];let e=el.nextElementSibling;
 while(e&&e.matches(ref)&&!e.classList.contains('side113')){group.push(e);e=e.nextElementSibling}
 if(group.length<2)continue;
 const bar=document.createElement('span');bar.className='links114';el.before(bar);bar.append(...group)
 }
}
for(const host of document.querySelectorAll('.data-section .col-desc:has(.guide107)')){
 const g=host.querySelector('.guide107');
 if(g.lastElementChild?.matches(ref))while(g.nextElementSibling?.matches(ref))g.append(g.nextElementSibling)
}
for(const section of document.querySelectorAll('.data-section,#pay113'))arrange(section)
})();
