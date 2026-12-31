
document.addEventListener('ready143',()=>{
 const make=(t,c='part141')=>{let b=document.createElement('span');b.className=c;b.textContent=t;return b};
 const split=(e,parts,cls)=>{e.replaceChildren(...parts.map(t=>make(t,cls)));};
 for(let [i,r] of rowItems.entries()){
  if(!['cat1Section','cat2Section'].includes(r.categoryId))continue;
  const d=r.el.querySelector('.col-desc')||r.el,f=r.el.querySelector('.col-fine'),p=r.el.querySelector('.col-pen');
  if([664,671,906,907,908,1014].includes(i)){
    const badge=d.querySelector(':scope>.num-badge');if(badge){
     const line=document.createElement('div');line.className='sub-clause';d.insertBefore(line,badge);
     while(line.nextSibling&&!line.nextSibling.matches?.('.line121,.cases121,details,.row-actions,.terms136'))line.append(line.nextSibling)
    }
  }
  if(d.classList.contains('col-desc')){
   for(let cl of d.querySelectorAll(':scope>.sub-clause')){
    if(cl.firstElementChild?.matches('.num-badge')){
     let b=cl.firstElementChild;b.style.setProperty('margin','0 0 0 calc(-1 * var(--indent141))','important');
     if(b.textContent.trim().length>2)cl.style.setProperty('--indent141','38px');
     let inner=b.nextElementSibling;
     if(inner&&inner.tagName==='DIV'&&!inner.querySelector('table,details,figure,.sub-clause'))inner.classList.add('body141');
    }
    if(cl.previousElementSibling?.classList.contains('row-actions')){
     let len=cl.textContent.trim().length;
     cl.classList.add('lead141');
     cl.style.setProperty('--short141',Math.round(len*1.95+115)+'px');
    }
   }
   for(const divider of d.querySelectorAll(':scope>hr,:scope>.clause-divider'))if(!divider.textContent.trim())divider.hidden=true;
  }
  if(!f||!p)continue;
  if(i===167)split(f,['Οδηγός + ιδιοκτήτης · Δ.Π.','Δίκυκλα = 250 €','ΙΧΕ, ΔΧΕ, ΜΕ, ΙΧΦ, Α.Μ. = 500 €','ΦΔΧ, λεωφορεία = 1.000 €'],'rate141');
  if(i===647)split(f,['200 € ιδιοκτήτης ή μισθωτής','50 € οδηγός'],'rate141');
  if(i===324)split(f,['§24δα · 150,00*','§24δβ · 350,00*'],'rate141');
  if(i===394)split(f,['§1α–δ · 30,00','§1ε · 350,00'],'rate141');
  if([9,10,11].includes(i))split(p,['Άδεια ικανότητας οδηγήσεως 1 έτος, αν υπάρχει','Στοιχεία κυκλοφορίας 30 ημέρες.']);
  if(p.querySelector('details,table,img,svg,.kok-pen-rail69'))continue;
  let section=p.querySelector(':scope>.measure139:first-child')||p;
  if(p.querySelector('button,a')){
   const child=section.firstElementChild;
   if(!child||!child.matches('span')||child.querySelector('a,button')||!/βαθμοί/i.test(child.textContent))continue;
   section=child
  }
  if(!/αφαίρεση|ακινητοποίηση|βαθμοί/i.test(section.textContent))continue;
  let temp=section;
  if(section.querySelector('br')){temp=section.cloneNode(true);temp.querySelectorAll('br').forEach(br=>br.replaceWith(' '))}
  let text=temp.textContent.replace(/\s+/g,' ').trim();
  if(i===324){split(p,['§24δα · αφαίρεση 20 ημέρες άδειας ικανότητας οδηγήσεως','§24δβ · αφαίρεση 30 ημέρες όλα','Και στις δύο περιπτώσεις ακινητοποίηση μέχρι αποκατάστασης']);continue}
  if(i===621){const end=section.querySelector('.pts141');if(end){const first=section.firstElementChild;split(first,first.textContent.split(/\s*\+\s*/));end.classList.add('gapTop141');continue}}
  const multi=section.querySelectorAll('.part141');
  if(multi.length){
   for(const x of multi)if(x.nextSibling && !x.nextSibling.matches?.('.part141'))x.classList.add('gap141');
   if(section.querySelector('.pts141') && section.lastElementChild?.matches('.pts141'))section.lastElementChild.classList.add('gapTop141');
   if(i!==621)continue
  }
  if(!/αφαίρεση|ακινητοποίηση|βαθμοί/i.test(text))continue;
  if(section.querySelector('.crime119,.criminal105')||text.length>380)continue;
  let pts='';
  text=text.replace(/αφαίρεση\s*\+\s*(?=\d)/gi,'αφαίρεση ').replace(/^\+?\s*(\d+\s*βαθμοί(?:\s*\(σχολικό\))?)\s*[-+·•]?\s*(?=(?:επ\.\s*)?αφαίρεση)/i,(_,v)=>(pts=v,''));
  let parts=text.replace(/(αφαίρεση)(\d)/gi,'$1 $2').split(/\s*(?:\+\s*(?=(?:επ\.\s*)?(?:αφαίρεση|ακινητοποίηση|\d+\s*(?:βαθμοί|ημέρες|ημ\.)|στοιχεί|άδεια|πλημμέλ))|[·•]\s*(?=\d+\s*βαθμοί)|\s+(?=Ε5 για ))/i).map(t=>t.trim()).filter(Boolean);
  if(pts)parts.push(pts);
  if(parts.length===1&&/^\d+\s*βαθμοί\s*αφαίρεση/i.test(text))parts=text.split(/(?=αφαίρεση)/i);
  if(parts.length===1&&/^\d+\s*βαθμοί$/i.test(text))section.classList.add('onlyPts141');
  if(parts.length>1){
   if(/^\d+\s*βαθμοί$/i.test(parts[0])&&parts.slice(1).some(x=>/αφαίρεση/i.test(x)))parts.push(parts.shift());
   section.replaceChildren(...parts.map(t=>make(t,/^\d+\s*βαθμοί$/i.test(t)?'part141 pts141':'part141')));
  }
 }
},{once:true});

function labelGroups122(){
 const wrapper140=document.querySelector('#cat1Section')?.parentElement;
 if(wrapper140){
  function reserve140(){
   const gap=document.documentElement.clientWidth-wrapper140.getBoundingClientRect().right+parseFloat(getComputedStyle(wrapper140).paddingRight||0);
   const v=Math.max(0,Math.ceil(28-gap))+'px';
   if(wrapper140.style.getPropertyValue('--safe140')!==v)wrapper140.style.setProperty('--safe140',v);
  }
  window.addEventListener('resize',reserve140,{passive:true});requestAnimationFrame(reserve140);
 }
 for(const a of document.querySelectorAll('.col-desc.has-actions>.row-actions,.col-desc.has-actions>.kok-pen-rail69>.row-actions')){
  const d=a.closest('.col-desc');
  if(!d.closest('#cat1Section,#cat2Section,#cat4Section'))continue;
  d.style.removeProperty('padding-right');
  const box=a.parentElement===d?a:a.parentElement;
  if(box!==d.firstElementChild)d.prepend(box);
 }
 
 for(const title of document.querySelectorAll('.col-desc.has-actions > div > .entry-heading[style*="#fde047"]'))title.parentElement.classList.add('headingParent122')
}
document.addEventListener('ready143',()=>{
 const make=(s,c='pen144')=>{let a=document.createElement('span');a.className=c;a.textContent=s;return a};
 const duration=/\d+\s*(?:ημέρ(?:ες|ων)|ημ\.)/i;
 function render(node){
  if(node.nodeType!==3||!duration.test(node.data)&&!/ικανότητας οδηγήσεως/i.test(node.data))return;
  let t=node.data.trim().replace(/\s+/g,' '),p=node.parentElement;
  if(!t||p.closest('button,a'))return;
  const lic='άδειας? ικανότητας οδηγήσεως',duration144='(\\d+|\\(\\d+\\)|\\d+–\\d+)\\s*(ημέρες|ημερών|έτος|μήνες)';
  const both='(?: και στοιχεί(?:ων|α) κυκλοφορίας)?';
  const rule=new RegExp('(?:αφαίρεση\\s*)?(?:'+lic+both+'(?: για)?\\s*'+duration144+'|'+duration144+'\\s*(?:στοιχείων κυκλοφορίας και )?'+lic+')','i');
  let m=t.match(rule);
  if(!m)m=t.match(/αφαίρεση άδειας (\d+) (ημέρες)/i);
  if(!m)m=t.match(/^άδεια (\d+) (έτος)/i);
  const out=[],add=(s,c)=>{s=s.trim().replace(/^[·•+,\s.]+|[·•+,\s]+$/g,'');if(s)out.push(make(s,c))};
  function rest(s){
    s=s.replace(/άδειας? ικανότητας οδηγήσεως/gi,'Α.Ι.Ο.').replace(/^(?: και )?στοιχεία κυκλοφορίας (\d+) ημέρες/i,'$1 ημ. στοιχεία κυκλοφορίας')
     .replace(/(στοιχεία κυκλοφορίας|στοιχείων κυκλοφορίας) (?:για )?(\d+) ημέρες/gi,'$2 ημ. $1')
     .replace(/(\d+) ημέρες/gi,'$1 ημ.').replace(/\s+και (?=\d+ ημ\.)/gi,' ');
    for(let part of s.split(/(?<!\d)(?=\d+ ημ\.)|(?=Ακινητοποίηση|Έλεγχος ακινητοποίησης|Επιστροφή )/g)){
     add(part);
    }
  }
  if(m){
   let before=t.slice(0,m.index),after=t.slice(m.index+m[0].length);
   let count=m[1]||m[3],unit=m[2]||m[4];
   const plus=/κυκλοφορίας/i.test(m[0]);
   let star=after.startsWith('*')?'*':'';if(star)after=after.slice(1);
   const pts=before.match(/^(\d+ βαθμοί),/i);
   if(!pts)rest(before.trim()==='επ.'?'Επιπλέον':before);
   add('αφαίρεση','pen144 rem144');
   add(count+' '+(unit.startsWith('ημ')?'ημ.':unit)+' Α.Ι.Ο.'+star,'pen144 days144');
   if(plus){
    if(/αν υπάρχει/i.test(after)){add('αν υπάρχει');after=after.replace(/αν υπάρχει/i,'')}
    out.push(make('+ στοιχεία κυκλοφορίας'))
   }
   rest(after);if(pts)add(pts[1]);
  }else if(duration.test(t)){
    t=t.replace(/αφαίρεση\s*(?=\d+)/gi,'αφαίρεση ');
    rest(t)
  }else return;
  if(out.length)node.replaceWith(...out)
 }
 for(const [i,r] of rowItems.entries()){
  if(!['cat1Section','cat2Section'].includes(r.categoryId))continue;
  const row=r.el,p=row.querySelector('.col-pen');
  if(!p)continue;
  if(i===121||i===1118){
   row.classList.remove('row-meta-empty');
   row.querySelector('.col-fine').classList.add('fine-has-value');p.classList.add('pen-has-value');
   r.hasFine=true;r.hasPen=i===121;r.fineOnly30=i===1118;
  }
  if(i===121){
   p.replaceChildren(make('αφαίρεση','pen144 rem144'),make('10 ημ. Α.Ι.Ο.','pen144 days144'),make('Χωρίς αφαίρεση στοιχείων κυκλοφορίας μόνο για τη μεμβράνη.'),make('Ακινητοποίηση μόνο αν κρίνεται επικίνδυνη η κίνηση του οχήματος (50 §1).'));continue
  }
  if(i===175){
   p.replaceChildren(make('Ε2-Β · Για οδηγό'),make('αφαίρεση','pen144 rem144'),make('20 ημ. Α.Ι.Ο.','pen144 days144'),make('Ε5 · Μόνο για κυκλοφορία μοτοποδηλάτου σε αυτοκινητόδρομο'),make('5 βαθμοί'));continue
  }
  if(i===596){
   let d=row.querySelector('.col-desc'),a=d.querySelector('.row-actions'),rail=document.createElement('div'),image=new Image();
   rail.className='kok-pen-rail69 kok-visual-rail72 helm144';d.classList.add('kok-has-pen-visual69');
   image.src='img/b91ebdf57489e368.webp';image.loading='lazy';image.alt='Προστατευτικό κράνος μοτοσικλέτας';image.width=110;image.height=110;
   rail.append(a,image);d.prepend(rail)
  }
  if(!/ημέρ|ικανότητας οδηγήσεως/i.test(p.textContent))continue;
  for(const br of p.querySelectorAll('br')){
   if(br.previousSibling?.nodeType===3&&br.nextSibling?.nodeType===3&&/αφαίρεση|ημέρες|άδειας/i.test(br.previousSibling.data)&&/^(?:άδειας|\d+ ημέρες|όλα)/i.test(br.nextSibling.data.trim()))br.replaceWith(' ')
  }
  p.normalize();
  const walker=document.createTreeWalker(p,NodeFilter.SHOW_TEXT),texts=[];while(walker.nextNode())texts.push(walker.currentNode);
  texts.forEach(render)
 }
},{once:true});
document.addEventListener('ready143',labelGroups122,{once:true});
