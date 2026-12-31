
document.addEventListener('ready143',()=>{
const titles={48:'Ατύχημα με όχημα σε δηλωμένη ακινησία',74:'Αντιολισθητικές αλυσίδες και άλλα αντιολισθητικά μέσα',90:'Υποχρεώσεις σε τροχαίο με τραυματισμό ή θάνατο',269:'Προϋποθέσεις για προστατευτικές μπάρες',276:'Προεξοχές αξόνων και τροχών',282:'Διαφημίσεις · ευθύνη προέδρων διοικητικών συμβουλίων',305:'Έγγραφα ταυτοποίησης οδηγού Ε.Π.Η.Ο. και ψηφιακή άδεια',474:'Εναλλακτικός εξοπλισμός αντί εφεδρικού τροχού',578:'Κινητό και άλλες συσκευές επικοινωνίας',626:'Σύνθεση συνεργείου ελέγχου μέθης',632:'Επίδραση του αλκοόλ στον χρόνο αντίδρασης',733:'Κατηγορίες παιδικών συστημάτων συγκράτησης',1020:'Προτεραιότητα σημάτων τροχονόμου',1164:'Αναζήτηση λοιπών παραβάσεων με αλφαβητική σειρά',1648:'Αναζήτηση λοιπών παραβάσεων με αλφαβητική σειρά',1397:'Εξαιρέσεις από την υποχρέωση χρήσης φώτων'};
for(const [i,r] of rowItems.entries()){
 if(!['cat1Section','cat2Section'].includes(r.categoryId)&&!r.el.querySelector('.fold109'))continue;
 const d=r.el.querySelector('.col-desc')||r.el,lead=d.firstElementChild;
 if(!d.textContent.trim()&&!d.querySelector('img,svg,button,a')&&!r.el.textContent.replace(/[\s–—-]/g,'')){r.el.style.setProperty('display','none','important');continue}
 if(lead?.tagName==='STRONG'){
 const old=lead.textContent.trim();
 if(/^\*\s*Δ$/.test(old))lead.textContent='* Πρόστιμο και σε όποιον έθεσε το όχημα σε κυκλοφορία, αν διαφέρει από τον οδηγό.';
 else if(titles[i])lead.textContent=titles[i];
 else if(old.length===90){const txt=d.querySelector('.body119')?.textContent.trim();if(txt?.startsWith(old))lead.textContent=txt.split(/(?<=[.!;])\s+(?=[Α-Ω])/u)[0].slice(0,320).replace(/\s+\S*$/g,x=>txt.length>320?'…':x)}
 }
 if(i===1156||d.querySelector('details,.p113')){
 d.style.setProperty('padding-right','9px','important');
 const action=d.querySelector(':scope > .row-actions');if(action){for(const [k,v] of Object.entries({position:'relative',float:'right',inset:'auto',margin:'0 0 3px 6px',width:'max-content'}))action.style.setProperty(k,v,'important')}
 }
 if(i===1156){const x=d.querySelector('[style*="dotted"]');if(x)x.style.cssText='line-height:1.45;margin:4px 0;width:100%;overflow-wrap:anywhere;clear:both'}
 if([1286,1294,1299].includes(i)&&lead?.tagName==='STRONG')lead.textContent='Ακινητοποίηση λόγω επικίνδυνης φόρτωσης';
 const art=r.el.querySelector('.col-art'),fine=r.el.querySelector('.col-fine'),pen=r.el.querySelector('.col-pen');
 if([1113,1218].includes(i)){
 d.querySelector('.sub-clause>span:nth-child(2)').innerHTML="<b>Παράλειψη προειδοποίησης σε αναγκαστική στάθμευση</b> στο οδόστρωμα σε θέση όπου απαγορεύεται η στάθμευση. Τρίγωνο ή κατάλληλη συσκευή προειδοποίησης. Το τρίγωνο τοποθετείται σε απόσταση μεγαλύτερη από 20 μ. εντός κατοικημένης περιοχής και από 50 μ. εκτός.";
 d.querySelector('.body119').innerHTML={"1113": "<b>Άρθρο 38 §§10 και 11β · Ε1-Β</b><p>Εξαιρούνται τα δίτροχα μοτοποδήλατα, οι δίτροχες μοτοσικλέτες χωρίς καλάθι και τα ΕΠΗΟ. Η υποχρέωση αφορά και ρυμουλκούμενα.</p>Σε αυτοκινητόδρομο ή οδό ταχείας κυκλοφορίας ισχύει η ειδική διάταξη <button type=\"button\" class=\"xref134\" data-row134=\"1119\" title=\"Μετάβαση στην εγγραφή της σελίδας 97\">Άρθρο 33 §3 · τουλάχιστον 100 μ. ›</button><p><b>30 € και αφαίρεση άδειας 10 ημέρες</b> είναι η γενική κύρωση Ε1-Β. <b>60 € χωρίς αφαίρεση</b> προβλέπονται όταν η παράβαση Ε1-Β αφορά στάθμευση (108 §7).</p><p>Η βλάβη εξηγεί γιατί ακινητοποιήθηκε το όχημα. Δεν καθορίζει από μόνη της το ποσό. Η §10 αφορά την παράλειψη προειδοποίησης σε αναγκαστική στάθμευση. Η §7 δεν την κατονομάζει ρητά. Χρειάζεται ειδική διευκρίνιση πριν επιλεγεί κύρωση. Τα ποσά δεν αθροίζονται.</p><button type=\"button\" class=\"xref134\" data-row134=\"1217\" title=\"Μετάβαση στην εγγραφή της σελίδας 107\">Έλλειψη τριγώνου · 85 §16 ›</button> <button type=\"button\" class=\"g120\" data-file113=\"5209\" data-p113=\"7\">Ορισμός στάθμευσης ›</button> <button type=\"button\" class=\"g120\" data-file113=\"5209\" data-p113=\"38\">38 §10 ›</button> <button type=\"button\" class=\"g120\" data-file113=\"5370\" data-p113=\"34\">38 §11β ›</button> <button type=\"button\" class=\"g120\" data-file113=\"5370\" data-p113=\"40\">108 §7 ›</button>", "1218": "<b>Άρθρο 38 §§10 και 11β · Ε1-Β</b><p>Εξαιρούνται τα δίτροχα μοτοποδήλατα, οι δίτροχες μοτοσικλέτες χωρίς καλάθι και τα ΕΠΗΟ. Η υποχρέωση αφορά και ρυμουλκούμενα.</p>Σε αυτοκινητόδρομο ή οδό ταχείας κυκλοφορίας ισχύει η ειδική διάταξη <button type=\"button\" class=\"xref134\" data-row134=\"1220\" title=\"Μετάβαση στην εγγραφή της σελίδας 107\">Άρθρο 33 §3 · τουλάχιστον 100 μ. ›</button><p><b>30 € και αφαίρεση άδειας 10 ημέρες</b> είναι η γενική κύρωση Ε1-Β. <b>60 € χωρίς αφαίρεση</b> προβλέπονται όταν η παράβαση Ε1-Β αφορά στάθμευση (108 §7).</p><p>Η βλάβη εξηγεί γιατί ακινητοποιήθηκε το όχημα. Δεν καθορίζει από μόνη της το ποσό. Η §10 αφορά την παράλειψη προειδοποίησης σε αναγκαστική στάθμευση. Η §7 δεν την κατονομάζει ρητά. Χρειάζεται ειδική διευκρίνιση πριν επιλεγεί κύρωση. Τα ποσά δεν αθροίζονται.</p><button type=\"button\" class=\"xref134\" data-row134=\"1217\" title=\"Μετάβαση στην εγγραφή της σελίδας 107\">Έλλειψη τριγώνου · 85 §16 ›</button> <button type=\"button\" class=\"g120\" data-file113=\"5209\" data-p113=\"7\">Ορισμός στάθμευσης ›</button> <button type=\"button\" class=\"g120\" data-file113=\"5209\" data-p113=\"38\">38 §10 ›</button> <button type=\"button\" class=\"g120\" data-file113=\"5370\" data-p113=\"34\">38 §11β ›</button> <button type=\"button\" class=\"g120\" data-file113=\"5370\" data-p113=\"40\">108 §7 ›</button>"}[i];
 }
 if(i===1118){
 d.querySelector('.help119').insertAdjacentHTML('beforebegin','<div><b>Ρ-69 · Ελεγχόμενη στάθμευση</b><br>Στάθμευση χωρίς καταβολή τέλους ή μετά τη λήξη του πληρωμένου χρόνου. Αν συνεχίζεται χωρίς πληρωμή πέρα από τρεις ώρες από τη βεβαίωση, βεβαιώνεται νέα παράβαση.</div>');
 const x=d.querySelector('.body119');if(x.firstElementChild?.textContent.includes('Ρ-69'))x.firstElementChild.remove();
 x.insertAdjacentHTML('afterbegin','<p>Ελέγξτε την τοπική σήμανση, το ωράριο, την απόδειξη πληρωμής ή την ενεργή άδεια. Το πρόστιμο αφορά μη συμμόρφωση στη Ρ-69. Η Π-94 δηλώνει απαγόρευση στάσης και στάθμευσης και μεταφορά των παράνομα σταθμευμένων αυτοκινήτων. Η μεταφορά δεν επιβάλλεται αυτόματα λόγω λήξης του χρόνου.</p><button class="g120" data-file113="5209" data-p113="15">Άρθρο 7 §11γ ›</button> <button class="g120" data-file113="5209" data-p113="39">Άρθρο 38 §19 ›</button>');
 art.innerHTML='7 §11γ<br>38 §19';fine.innerHTML='30 € · Ε1-Α';pen.textContent='Χωρίς αφαίρεση';
 }
 if(fine?.classList.contains('prices119')&&/αφαίρ/i.test(pen.textContent)&&fine.textContent.includes('Ε.Π.Η.Ο.'))pen.insertAdjacentHTML('beforeend','<div style="margin-top:5px"><b>Ε.Π.Η.Ο. · χωρίς αφαίρεση</b><br>38 §12</div>');
 if(fine?.classList.contains('prices119') && pen.lastElementChild?.textContent.includes('Ε.Π.Η.Ο.') && CSS.supports('grid-template-rows','subgrid')){
   const rates=fine.querySelectorAll(':scope > .rate119');
   if(rates.length===3 && rates[2].textContent.includes('Ε.Π.Η.Ο.')){
    const tail=pen.lastElementChild,common=document.createElement('div'),special=document.createElement('div');
    common.className=special.className='measure139';
    tail.remove();common.append(...pen.childNodes);special.append(tail);pen.append(common,special);
    const info=fine.querySelector(':scope > small');if(info)rates[2].append(info);
    fine.parentElement.classList.add('pairs139');
   }
  }
  const pay=d.querySelector('.p113 .pay113');
 if(pay){const wrap=pay.closest('.p113'),det=document.createElement('details');det.className='pay121';det.innerHTML='<summary>106§4 Α.Ι.Ο.</summary>';wrap.before(det);det.append(pay);if(!wrap.children.length)wrap.remove()}
 if(i===1118){const x=d.querySelector('.body119');if(!x.textContent.includes('απαγόρευση στάσης'))console.warn('R69')}
 const g123=d.querySelector('.green113'),c123=d.querySelector('.cr111 .short111');
 if(g123&&c123){
 const info=g123.querySelector('.short111');
 info.innerHTML='<p><strong>Παράδειγμα</strong> · Ισχύουσα άδεια Β για μοτοσικλέτα που απαιτεί άλλη κατηγορία.</p><p><strong>Διοικητικές κυρώσεις §4α</strong> · Το πρόστιμο εξαρτάται από το όχημα. Αφαιρούνται η άδεια για ένα έτος και τα στοιχεία κυκλοφορίας για 30 ημέρες. Για φορτηγά ελέγξτε την ειδική διάταξη.</p>'+info.innerHTML.slice(info.innerHTML.indexOf('<button'));
 info.innerHTML=info.innerHTML.replace('Μετά τις 30 ημέρες','Δεν εφαρμόζεται σε ήδη αφαιρεμένη ή ανακληθείσα άδεια. Μετά τις 30 ημέρες');
 c123.append(...info.childNodes);g123.remove()
 }
 const boxes=[...d.querySelectorAll('details')].filter(x=>!x.parentElement.closest('details')&&x.matches('.help119,.info120,.fold109,.crash120,.pay121'));
 if([1113,1218,1118].includes(i)){r.rowText=cleanText(d.textContent+' '+art.textContent+' '+fine.textContent+' '+pen.textContent);r.fineText=cleanText(fine.textContent);r.penText=cleanText(pen.textContent);indexTextCache.set(d,d.textContent);r.artText=cleanText(art.textContent);r.artCompact=r.artText.replace(/\s/g,'');r.rowPhonetic=toPhonetic(r.rowText);indexTextCache.set(art,art.textContent);indexTextCache.set(fine,fine.textContent);indexTextCache.set(pen,pen.textContent)}
 if(!boxes.length)continue;
 const types=[['.help119,.info120','Οδηγίες','help'],['.green113','Κατηγορία','cat'],['.rep109','Υποτροπή','rep'],['.acc109,.crash120','Τροχαίο','acc'],['.cr111','Πλημ/μα','cr'],['.pay121','106§4 Α.Ι.Ο.','pay']];
 const line=document.createElement('div'),container=document.createElement('div');line.className='line121';container.className='cases121';
 for(const [sel,label,kind] of types)for(const box of boxes.filter(x=>x.matches(sel))){
 const b=document.createElement('button');b.type='button';b.className='ctrl121 '+kind;b.textContent=label;b.title=kind==='cat'?'Δίπλωμα άλλης κατηγορίας':label;
 box.id=box.id||'det121-'+i+'-'+line.children.length;b.setAttribute('aria-controls',box.id);
 const sync=()=>b.setAttribute('aria-expanded',String(box.open));sync();box.addEventListener('toggle',sync);
 b.onclick=()=>{box.open=!box.open;sync()};line.append(b);container.append(box);
 }
 d.querySelectorAll('.pack111,.guide107,.explain112,.links114').forEach(x=>{if(!x.textContent.trim()&&!x.querySelector('img,svg,button'))x.remove()});
 d.append(line,container);
 if(r.categoryId==='cat1Section'&&d.querySelector(':scope > .kok-visual-rail72'))d.style.setProperty('min-height','0','important');
 const help=d.querySelector('.help119,.info120');
 if(help){const str=cleanText(help.textContent.replace('Δες για οδηγίες',''));r.help121={text:str,words:smartWords(str)};r.rowText+=' '+str;r.rowPhonetic=toPhonetic(r.rowText);indexTextCache.set(d,indexText(d)+' '+str)}
}
});
