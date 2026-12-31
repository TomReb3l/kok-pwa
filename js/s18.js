
(()=>{
const pane=document.getElementById('panel107');
function guide(root){
 const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),nodes=[];
 while(w.nextNode())if(/Οδηγίες(?: ΕΛ\.ΑΣ\.)? σ\. [1-7]/.test(w.currentNode.data)&&!w.currentNode.parentElement.closest('button,a,script,style'))nodes.push(w.currentNode);
 for(const n of nodes){
 const box=n.parentElement.closest('.note107,.x108,.guide107')||n.parentElement;
 const txt=box.textContent.trim(),m=n.data.match(/Οδηγίες(?: ΕΛ\.ΑΣ\.)? σ\. ([1-7])(?:[–-][1-7])?/),p=+m[1];
 let page=p===1?1:p===2?(/Κράνος|Βοηθήματα/.test(txt)?2:1):p===3?(/ΠΥΡΟΣΒΕΣΤΗΡΑΣ|ΒΟΗΘΕΙΕΣ|απαιτούμενα υλικά|απαιτούμενο τύπο/i.test(txt)?4:2):p<6?3:4;
 const b=document.createElement('button');b.className='g120';b.dataset.file113='guide';b.dataset.p113=page;b.textContent='Οδηγίες ΕΛ.ΑΣ. · σύνοψη σ. '+page+' ›';b.title='Πρωτότυπο · '+m[0];
 n.replaceWith(n.data.slice(0,m.index),b,n.data.slice(m.index+m[0].length));
 }
}
function init(){
 document.querySelectorAll('.data-section').forEach(guide);
 for(const b of document.querySelectorAll('button[data-file113="guide"]'))if(/Οδηγίες σ\./.test(b.textContent))b.textContent='Οδηγίες ΕΛ.ΑΣ. · σύνοψη σ. '+b.dataset.p113+' ›';
 for(let i=9;i<=13;i++){
 const cell=rowItems[i].el.querySelector('.col-desc');
 if(cell.querySelector('.acc109,.crash120'))continue;
 const fold=document.createElement('details');fold.className='crash120';
 fold.innerHTML='<summary>Δες σε περίπτωση τροχαίου</summary><div><b>Άρθρο 98 §4γ ΚΟΚ</b> · Η εμπλοκή από μόνη της δεν αλλάζει το διοικητικό πρόστιμο ή τις αφαιρέσεις. Η §4β εξετάζεται χωριστά.<p>Αν ο οδηγός χωρίς την απαιτούμενη άδεια ικανότητας οδηγήσεως ή με ανάκληση ή αφαίρεση που ορίζει η §4γ προκάλεσε υπαίτια βαριά σωματική βλάβη, σημαντική βλάβη σε κοινωφελείς εγκαταστάσεις ή έναν ή περισσότερους θανάτους, εξετάζονται επιπλέον οι ποινές του άρθρου 290Α §1 γγ΄–δδ΄ ΠΚ.</p><button class="g120" data-acc="'+i+'">Πλήρης περίπτωση τροχαίου ›</button> <button class="g120" data-file113="5370" data-p113="38">§4γ · ΦΕΚ ›</button></div>';
 cell.insertBefore(fold,cell.querySelector(':scope > .p113'));
 }
}
new MutationObserver(rs=>{for(let r of rs)for(let x of r.addedNodes)if(x.nodeType===1&&x.matches('.more110,article,.x108,div'))guide(x)}).observe(pane,{subtree:true,childList:true});
init();
})();
