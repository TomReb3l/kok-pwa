
function signs123(){
 for(const r of rowItems){
  if(r.categoryId!=='cat1Section'&&r.categoryId!=='cat2Section')continue;
  const price=r.fineText.split(' / ',1)[0].trim();
  const parking=/^σταση 30 €\s*·\s*σταθμευση 60 €$/.test(price)&&r.penText.startsWith('μονο στη σταση');
  r.fineOnly60=parking||(/^60(?:,00)?\s*€$/.test(price)&&/^[-–—\s]*$/.test(r.penText));
  if(parking)r.el.classList.add('park60v130');
 }
 const signRows130=new Map(rowItems.filter(r=>r.categoryId==='cat3Section').map(r=>[r.el,r]));
 for(const row of document.querySelectorAll('#cat3Section .sign-card')){
 const record=signRows130.get(row);
 for(const el of row.querySelectorAll('.guide107,.line121,.cases121,.note96,.note107,.kok-related-btn47'))el.remove();if(record){const col=row.querySelector('.col-desc');indexTextCache.set(col,col.textContent);record.rowText=cleanText(col.textContent);record.rowPhonetic=toPhonetic(record.rowText);delete record.help121}
 }
}
if(document.readyState==='loading')document.addEventListener('ready143',signs123);else signs123()
