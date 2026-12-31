(()=>{
 const desc=i=>rowItems[i].el.querySelector('.col-desc');
 for(const i of [9,10,11,12,13]){
  const panel=desc(i).querySelector('.cr111 .short111,.explain112');
  if(panel)panel.innerHTML='<div class="foot113"><strong>Χωρίς πλημμέλημα</strong> κατά το άρθρο 98 §4β ΚΟΚ, όταν η μόνη παράβαση είναι η διαφορά κατηγορίας και ο οδηγός κατέχει ισχύουσα άδεια ικανότητας οδηγήσεως άλλης κατηγορίας, χωρίς αφαίρεση ή ανάκληση. Ισχύουν οι διοικητικές κυρώσεις της §4α.</div><p><strong>Είναι πλημμέλημα σύμφωνα με το άρθρο 98 §4β ΚΟΚ</strong> όταν ο οδηγός δεν έχει καθόλου άδεια ικανότητας οδηγήσεως, ακόμη και την πρώτη φορά, ή οδηγεί ενώ αυτή έχει αφαιρεθεί για παράβαση του ΚΟΚ.</p><p><strong>Ποινές</strong> · Φυλάκιση έως 1 έτος και χρηματική ποινή τουλάχιστον 2.000 €, επιπλέον των διοικητικών κυρώσεων. Εφαρμόζεται η αυτόφωρη διαδικασία.</p><p>Η απλή μη επίδειξη του εγγράφου δεν αρκεί για το συγκεκριμένο πλημμέλημα.</p>';
 }
 for(const x of desc(114).querySelectorAll(':scope > div[style]'))if(/700.*πρόκληση ατυχήματος/.test(x.textContent))x.remove();
 const text=desc(176).querySelector('.sub-clause .book-note');
 if(text)text.replaceWith(Object.assign(document.createElement('div'),{textContent:'Σε αυτοκινητόδρομο ή οδό ταχείας κυκλοφορίας απαγορεύεται η αναστροφή του οχήματος κατά 180°.'}));
 for(const i of [114,176]){
  rowItems[i].el.querySelector('.col-art').textContent='33 §2α, §11';
  const w=rowItems[i].el.querySelector('.col-pen');
  const end=w.querySelector('span:last-child')||w;if(end.lastChild?.nodeType===3)end.lastChild.data=end.lastChild.data.replace(/\*\s*$/,'')
 }
 for(const i of [804,805,1130]){
  const g=desc(i).querySelector('.guide107');
  g?.before(Object.assign(document.createElement('div'),{textContent:i===805?'Ο οδηγός πραγματοποιεί αναστροφή 180° σε σημείο όπου την απαγορεύει η πινακίδα Ρ-29.':'Ο οδηγός δεν σταματά υποχρεωτικά στην πινακίδα Ρ-2 (STOP) ή δεν παραχωρεί την απαιτούμενη προτεραιότητα.'}))
 }
 for(const panel of document.querySelectorAll('#cat1Section .acc109')){
  const pack=panel.closest('.pack111');if(pack)pack.classList.add('traffic117')
 }
 for(const x of desc(167).querySelectorAll('span'))for(const t of x.childNodes)if(t.nodeType===3)t.data=t.data.replace(/ και επί εμπλοκής του σε ατύχημα για 2 χρόνια/,'');
 for(const section of document.querySelectorAll('#cat1Section,#cat2Section')){
  for(const group of section.querySelectorAll('.kok-pen-visuals69 .inline-visual')){
   const pair=group.querySelectorAll(':scope > .inline-visual-item');
   if(pair.length!==2)continue;
   const wrap=group.closest('.kok-pen-visuals69'),d=wrap.closest('.col-desc');
   if(!d)continue;
   const rail=wrap.closest('.kok-visual-rail72');
   if(rail){
    const dest=d.querySelector(':scope > .guide107,:scope > .p113');
    d.insertBefore(wrap,dest);
   }
   wrap.classList.add('duo117');
   group.classList.add('pair117');
  }
 }
})();
(()=>{
 const penalty=rowItems[805].el.querySelector('.col-pen');
 penalty.textContent=penalty.textContent.replace('9 βαθμοί','5 βαθμοί');
 const extra=document.createElement('small');extra.style.display='block';extra.textContent='Ρ-29 · ΣΕΣΟ Ε1 (Β΄ 623/2007)';penalty.append(extra)
})();
for(const empty of document.querySelectorAll('.row-meta-empty.redundant113')){
 if(!empty.textContent.replace(/[\s☆★-]/gu,''))empty.style.setProperty('display','none','important')
}
