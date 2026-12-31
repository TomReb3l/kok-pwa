
(()=>{
 const d=document.getElementById('acc108');
 document.addEventListener('click',e=>{
 const b=e.target.closest('[data-info108],[data-src108]');if(!b)return;
 e.preventDefault();e.stopImmediatePropagation();
 if(b.dataset.src108){d.close();const k=b.dataset.src108;fek107();document.querySelector('#panel107 [data-doc="'+k+'"]').click();return}
 for(let a of d.querySelectorAll('article'))a.hidden=a.dataset.topic!==b.dataset.info108;
 if(!d.open)d.showModal();d.scrollTop=0;d.querySelector('button').focus({preventScroll:true})
 },true);d.addEventListener('keydown',e=>e.stopPropagation());
})();
