const grip125=height=>Math.max(0,Math.min(52,height));
function bindRail125(body,rail,topButton,notify=()=>{}){
 const thumb=rail.firstElementChild,ac=new AbortController(),signal=ac.signal;
 let frame=0,grab=null,goal=null,previous=-1;
 const clamp=x=>Math.max(0,Math.min(1,x));
 if(!rail.hasAttribute('role')){
  rail.setAttribute('role','scrollbar');rail.setAttribute('aria-orientation','vertical');
  rail.tabIndex=0;rail.setAttribute('aria-label','Κατακόρυφη κύλιση');rail.setAttribute('aria-controls',body.id)
 }
 function update(){
  frame=0;if(!body.isConnected||body.closest('dialog:not([open])')||!body.clientHeight)return;
  const max=Math.max(0,body.scrollHeight-body.clientHeight);
  if(rail.id==='bar123'||body.id==='lawBody125'||body.id==='kokDialogContent'){const pos=body.offsetTop+'px';if(rail.style.top!==pos)rail.style.top=pos}
  if(rail.hidden!==(max===0))rail.hidden=!max;
  if(goal!==null){const next=Math.round(goal*max);goal=null;if(body.scrollTop!==next)body.scrollTop=next}
  const y=body.scrollTop;
  if(topButton){const hide=y<=250||!body.closest('.hub111');if(topButton.hidden!==hide)topButton.hidden=hide}
  if(!max)return;
  const h=rail.clientHeight,size=grip125(h),ratio=clamp(y/max);
  const target=Math.round(ratio*(h-size));
  if(thumb.style.height!==size+'px')thumb.style.height=size+'px';
  if(previous!==target){previous=target;thumb.style.transform='translate3d(0,'+target+'px,0)'}
  const percent=String(Math.round(ratio*100));
  if(rail.getAttribute('aria-valuenow')!==percent)rail.setAttribute('aria-valuenow',percent)
 }
 function schedule(){if(!frame)frame=requestAnimationFrame(update)}
 function move(e){if(!grab||grab.id!==e.pointerId)return;goal=clamp((e.clientY-grab.y)/grab.travel);schedule()}
 function stop(e){
  if(!grab||e&&e.pointerId!==grab.id)return;
  if(e?.type==='pointerup')move(e);
  grab=null;rail.classList.remove('dragging');notify(false);
  if(frame){cancelAnimationFrame(frame);update()}
 }
 rail.addEventListener('pointerdown',e=>{
  if(grab||e.button>0)return;
  e.preventDefault();if(frame)cancelAnimationFrame(frame);update();
  const t=rail.getBoundingClientRect(),h=grip125(t.height),max=body.scrollHeight-body.clientHeight;
  if(t.height<=h||max<=0)return;
  const travel=t.height-h,delta=e.clientY-t.top-clamp(body.scrollTop/max)*travel;
  grab={id:e.pointerId,travel,y:t.top+(delta>=0&&delta<=h?delta:h/2)};
  try{rail.setPointerCapture(e.pointerId)}catch{}
  rail.classList.add('dragging');notify(true);move(e)
 },{signal});
 rail.addEventListener('pointermove',move,{signal});
 for(const type of ['pointerup','pointercancel','lostpointercapture'])rail.addEventListener(type,stop,{signal});
 rail.addEventListener('keydown',e=>{
  const h=body.clientHeight,y=body.scrollTop,targets={ArrowUp:y-44,ArrowDown:y+44,PageUp:y-.9*h,PageDown:y+.9*h,Home:0,End:body.scrollHeight};
  if(Object.hasOwn(targets,e.key)){e.preventDefault();body.scrollTop=targets[e.key]}
 },{signal});
 rail.addEventListener('wheel',e=>{if(e.ctrlKey||!e.deltaY)return;e.preventDefault();body.scrollTop+=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?body.clientHeight:1)},{signal,passive:false});
 body.addEventListener('scroll',()=>{if(!grab)schedule()},{signal,passive:true});
 body.addEventListener('toggle',schedule,{signal,capture:true});
 const ro=new ResizeObserver(schedule);ro.observe(body);ro.observe(rail);
 const mo=new MutationObserver(schedule);
 mo.observe(body,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden','open']});
 const dialog=body.closest('dialog');
 dialog?.addEventListener('close',()=>stop(),{signal});
 schedule();return {schedule,dispose(){stop();ac.abort();ro.disconnect();mo.disconnect();cancelAnimationFrame(frame)}}
}
