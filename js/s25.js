
 document.addEventListener('ready143',()=>{
  for(const [src,page,target,label,which=0] of [
    ...[56,240].map(i=>[i,'47',506,'Θέση στο δρόμο']),
    ...[158,572,1266,1462].map(i=>[i,'6',49,'Ακινητοποίηση']),
    ...[329,533,1446,2032].map(i=>[i,'2',8,'Λήξη άδειας οδήγησης']),
    [2032,'2',10,'Άδεια άλλης κατηγορίας',1],
    ...[574,746].flatMap(i=>[[i,'60',663,'Μοτοποδήλατα'],[i,'61',669,'Μοτοσικλέτες']]),
    ...[1216,1809].map(i=>[i,'186',1864,'Ρυμουλκούμενα']),
    [2483,'217',1965,'Περίοδοι οδήγησης'],[2581,'293',2593,'Επιστροφή στοιχείων κυκλοφορίας']]){
    const r=rowItems[src],dest=rowItems[target];
    if(!r||!dest||String(dest.pageNum)!==page)continue;
    const b=[...r.el.querySelectorAll('.index-page-link,.page-ref-link')].filter(x=>x.textContent.match(/[0-9]+/)?.[0]===page)[which];
    if(b){b.removeAttribute('onclick');b.dataset.row134=target;b.title=label+' · σελ. '+page;b.setAttribute('aria-label',b.title)}
  }
 },{once:true});
 