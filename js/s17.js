(()=>{
 const money=n=>n===1200?'1.200 €':n+' €';
 const pair=n=>Array.isArray(n)?'Στάση '+money(n[0])+'<br>Στάθμευση '+money(n[1]):money(n);
 const prices=new Map();
 function rate(ids,n){for(const i of ids)prices.set(i,n)}
 rate([1069,1071,1072,1075,1077,1084,1086,1087,1093,1103,1105,1106,1111,1112],30);
 rate([1073,1082,1089,1090,1091,1092,1101,1107,1109],[30,60]);
 rate([1074,1078,1080,1083,1096,1104,1108],60);
 rate([1081,1094,1095,1097],150);rate([1085],1200);rate([1102],350);
 const ep={1069:'α',1071:'β',1084:'γ',1085:'δ',1086:'ε',1089:'στ',1090:'ζ',1091:'η',1092:'θ',1094:'ι',1095:'ια',1097:'ιβ',1074:'ιγ',1096:'ιδ',1083:'ιε',1077:'ιστ',1103:'ιζ',1104:'ιη',1105:'ιθ'};
 const desc=i=>rowItems[i].el.querySelector('.col-desc');
 const mk=(tag,cls,html)=>{let e=document.createElement(tag);e.className=cls;e.innerHTML=html;return e};
 const add=(i,h)=>desc(i).append(mk('div','note107',h));
 for(const [i,n] of prices){
  const r=rowItems[i],cell=r.el.querySelector('.col-fine');
  if(!cell||!/^38/.test(r.el.querySelector('.col-art').textContent.trim()))continue;
  const half=Array.isArray(n)?n.map(x=>x/2):n/2;
  const moto=![1080,1108].includes(i);
  const scooter=ep[i]||(![1080,1108].includes(i)&&(Array.isArray(n)||n!==30));
  const amount=[1094,1095,1097,1105].includes(i)?150:30;
  const line=(label,price)=>'<div class="rate119">'+(label?'<span>'+label+'</span>':'')+'<strong>'+price+'</strong></div>';
  cell.classList.add('prices119');
  cell.innerHTML=line('',pair(n))+(moto?line('Μοτοποδήλατο / μοτοσικλέτα',pair(half)):'')+(scooter?line('Ε.Π.Η.Ο.'+(i===1105?' · είσοδος / έξοδος':''),money(amount)):'')+(i===1105?line('Ε.Π.Η.Ο. · πάνω στον πεζόδρομο','30 €'):'')+([1094,1095,1097].includes(i)?'<small>Άμεση μεταφορά</small>':'');
  const values=[...cell.querySelectorAll('.rate119')].map(e=>e.innerHTML.replace(/<br>/g,' · ').replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim()).join(' / ')+(cell.querySelector('small')?' · Άμεση μεταφορά':'');
  indexTextCache.set(cell,values);r.fineText=cleanText(values);
  const rules=[];
  if(moto)rules.push('Μοτοποδήλατο ή μοτοσικλέτα · το μισό διοικητικό πρόστιμο του άρθρου 38 §11. Η μείωση δεν αφορά τη διάρκεια αφαίρεσης.');
  if(scooter)rules.push('Ε.Π.Η.Ο. · '+(ep[i]?'άρθρο 38 §4'+ep[i]+' και §12β, εντός κατοικημένων περιοχών, λιμένων και χερσαίων ζωνών λιμένων.':'άρθρο 38 §12α.')+(i===1105?' Η §4ιθ αφορά μόνο τις εισόδους και εξόδους. Πάνω στον πεζόδρομο εφαρμόζονται οι §§3ι και 12α.':'')+' Για στάθμευση βεβαιώνεται μόνο στον οδηγό που καταλαμβάνεται επ’ αυτοφώρω (§14α).');
  if(rules.length)add(i,'<b>Πρόστιμο ανά όχημα</b>'+rules.join('<br>'));
 }
 for(const i of [845,1065,1121]){
  const f=rowItems[i].el.querySelector('.col-fine');
  if(f?.textContent.includes('Στάση 30'))f.innerHTML='Στάση 30 €<br>Στάθμευση 60 €'
 }
 for(const i of [844,845,848,849,1064,1065,1066,1067]){
  const d=desc(i);
  const rule=[...d.querySelectorAll('.note107')].find(x=>x.textContent.startsWith('Ρ-39 έως'));
  if(!rule)continue;
  rule.innerHTML='<b>Ρ-39 έως Ρ-42 · άρθρο 7</b>Η απαγόρευση ισχύει από την πινακίδα μέχρι την επόμενη συμβολή με οδό, μόνο στην πλευρά τοποθέτησης. Έλεγξε και τυχόν πρόσθετη σήμανση. <small>Οδηγίες σ. 2</small>';
  for(const x of d.querySelectorAll('.note104'))if(/^Ισχύει από την πινακίδα|^Συρροή στάθμευσης/.test(x.textContent.trim()))x.remove()
 }
 for(const i of [1113,1218]){
  const f=rowItems[i].el.querySelector('.col-fine');
  if(f.textContent.trim()==='Ε1-Β')f.innerHTML='Ε1-Β · 30 €<br>Με εφαρμογή 108 §7 · 60 €';
 }
 const noteSel='.note107,.note104,.note96,.book-note,.mini-note,.foot113';
 const ignore='details,.explain112,.criminal105,.p113,.crash108,.col-art,.col-pen,.col-fine,.alt111,.kok-unified-ref';
 const norm=s=>cleanText(s).replace(/[^α-ωa-z0-9]/g,'');
 for(const [i,r] of rowItems.entries()){
  if(!['cat1Section','cat2Section'].includes(r.categoryId))continue;
  const d=desc(i)||r.el;
  const notes=[...d.querySelectorAll(noteSel)].filter(x=>!x.closest(ignore)&&!x.parentElement.closest(noteSel)&&x.textContent.trim());
  if(!notes.length)continue;
  const group=mk('details','help119','<summary>Δες για οδηγίες</summary><div class="body119"></div>');
  const content=group.lastChild,seen=new Set();
  for(const x of notes){
   const t=x.textContent.trim();
   if(x.querySelector('.fine112,.explain112,.p113,.pack111,details')||[395,803].includes(i)||i===22&&x===notes[0]||/^(Πλημμέλημα|Υποτροπή\s*•|Σε περίπτωση υποτροπής|Με πρόκληση τροχαίου)/i.test(t))continue;
   if([986,1272].includes(i)&&x===notes[0]){
    const limit=t.indexOf('Έλεγξε');
    if(limit>0){const heading=x.querySelector('b')?.textContent||'';x.before(mk('div','main119',t.slice(heading.length,limit).trim()));x.textContent=t.slice(limit)}
   }
   if(t.startsWith('Στάθμευση Ε1-Β'))x.innerHTML='<b>Στάθμευση Ε1-Β · 108 §7</b>Για στάθμευση επιβάλλεται μόνο το διπλάσιο πρόστιμο, χωρίς αφαίρεση άδειας ικανότητας οδηγήσεως ή στοιχείων κυκλοφορίας. Η ρύθμιση δεν αφορά την απλή στάση. <small>Οδηγίες σ. 4–5</small>';
   const key=norm(x.textContent);
   if(seen.has(key)&&!x.querySelector('a,button')){x.remove();continue}
   seen.add(key);content.append(x);
  }
  if(!content.children.length)continue;
  const labelOnly=d.cloneNode(true);
  for(const x of labelOnly.querySelectorAll('.guide107,.row-actions,.p113,.explain112,.num-badge,.kok-pen-visuals69,details,svg'))x.remove();
  if([15,483,631].includes(i)||!norm(labelOnly.textContent)){
   const first=content.firstElementChild,hd=first.querySelector('b,strong');
   const title=({15:'Αφαίρεση και ανανέωση άδειας ικανότητας οδηγήσεως',483:'Ζώα · παραπομπές ανά περίπτωση',631:'Μέθη · εφαρμογή στους πλοιάρχους'})[i]||hd?.textContent.trim()||first.textContent.trim().split(/[.·•]/)[0].slice(0,90);
   if(title){const heading=document.createElement('strong');heading.textContent=title.replace(/(?:[(]?(?:δες )?σελίδα [0-9]+[)]?)/ig,' ').replace(/Για σταθμευμένο ανασφάλιστο δες.*$/,'').trim();if(heading.textContent)d.prepend(heading)}
  }
  const pay=d.querySelector(':scope > .p113');
  d.insertBefore(group,pay);
  for(const g of d.querySelectorAll('.guide107'))if(!g.children.length&&!g.textContent.trim())g.remove()
 }

})();
(()=>{
 const rx=/πλημμ[έε]λημα|πλημ\s*\/\s*μα/iu;
 for(const e of document.querySelectorAll('.data-section .col-pen,.data-section .col-fine')){
  if(!rx.test(e.textContent))continue;
  const w=document.createTreeWalker(e,NodeFilter.SHOW_TEXT),matches=[];let t;
  while(t=w.nextNode())if(!t.parentElement.closest('button')&&rx.test(t.data))matches.push(t);
  for(const node of matches){const m=node.data.match(rx),word=node.splitText(m.index);word.splitText(m[0].length);const c=document.createElement('span');c.className='crime119';c.textContent=word.data;c.style.color='var(--crime119,#ab1f26)';word.replaceWith(c)}
 }
})();
