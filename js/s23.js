
(()=>{
 for(const [id,key] of [['panel107','panelOpen132'],['acc108','accOpen132'],['law106','lawOpen132']]){
 const node=document.getElementById(id);if(!node)continue;
 const target=id==='law106'?document.documentElement:document.body;
 const sync=()=>{target.classList.toggle(key,node.open);if(id==='panel107')target.classList.toggle('hubOpen132',node.open&&node.classList.contains('hub111'))};
 new MutationObserver(sync).observe(node,{attributes:true,attributeFilter:['open','class']});sync();
 }
})();
