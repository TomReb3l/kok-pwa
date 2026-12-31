
document.addEventListener('ready143',()=>{
 const index=new Map(),specific=new Map();
 for(const [i,r] of rowItems.entries()){
  const a=r.artText.replace(/\s+/g,'');
  if(+r.pageNum>=278 && /^\d+[αβ]?$/.test(a)&&!index.has(a))index.set(a,i);
  if(+r.pageNum<=128 && /^\d+§\d+[α-ω]?$/.test(a))specific.set(a,specific.has(a)?null:i);
 }
 index.set('5',2470);
 const law=/άρθρ(?:ο|ου)\s+(\d{1,3}[αβ]?)(?:\s*§\s*(\d+[α-ω]?))?\s*(?:του\s+)?Κ\.?Ο\.?Κ(?![α-ω])/giu;
 for(const [i,r] of rowItems.entries()){
  if(+r.pageNum>255)continue;
  const col=r.el.querySelector('.col-desc')||r.el;
  if(!/Κ\.?Ο\.?Κ/i.test(col.textContent))continue;
  const walk=document.createTreeWalker(col,NodeFilter.SHOW_TEXT);let x,found=[];
  while(x=walk.nextNode())if(/άρθρ/i.test(x.data)&&!x.parentElement.closest('button,a,summary,.entry-heading,svg,.row-actions,script,style'))found.push(x);
  for(const node of found){
   let pos=0,frag=document.createDocumentFragment();
   for(const m of node.data.matchAll(law)){
    if(/(?:παλαι|παλι|πρώην|προϊσχύ)/i.test(node.data.slice(Math.max(0,m.index-50),m.index)))continue;
    const dest=specific.get(m[1]+'§'+m[2])??index.get(m[1]);
    if(dest==null||dest===i||!rowItems[dest])continue;
    const b=document.createElement('button');b.type='button';b.className='xref134';b.dataset.row134=dest;
    b.textContent=m[0];b.title=(dest>=2470?'Ευρετήριο':'Καταχώριση')+' · σ. '+rowItems[dest].pageNum;
    frag.append(node.data.slice(pos,m.index),b);pos=m.index+m[0].length;
   }
   if(pos){frag.append(node.data.slice(pos));node.replaceWith(frag)}
  }
 }
 document.addEventListener('click',e=>{
  const b=e.target.closest?.('button[data-row134]');if(!b)return;
  const n=Number(b.dataset.row134),r=rowItems[n],block=r?.el.closest('.searchable-block');
  if(!block)return;
  e.preventDefault();e.stopImmediatePropagation();
  const el=n===1925?[...r.el.querySelectorAll('.num-badge')].find(x=>x.textContent.trim()==='Ζ11.')?.parentElement:r.el;
  const current=b.closest('.sub-entry-row,.entry-row'),offset=current?.getBoundingClientRect().top;
  const owner=rowByElement.get(current);
  const expanded=[...current?.querySelectorAll('details[open]')||[]];
  jumpToPage(String(r.pageNum),block,true,el||r.el);
  const state=kokBackStack.at(-1);
  if(state&&owner){state.anchor=owner.id;state.offset=offset;state.open134=expanded.map(x=>[...current.querySelectorAll('details')].indexOf(x))}
 },true)
},{once:true});
