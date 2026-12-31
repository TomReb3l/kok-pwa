
window.addEventListener('click',ev=>{
 const btn=ev.target.closest('.data-section .page-ref-link,.data-section .index-page-link');
 if(!btn||btn.dataset.rec||btn.dataset.row134)return;
 const page=btn.title.match(/(?:σελίδα|σελ\.)\s*(\d+)$/i)?.[1];
 if(page&&availablePages.has(page)){ev.preventDefault();ev.stopImmediatePropagation();jumpToPage(page)}
},true);
