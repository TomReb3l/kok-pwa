// PWA registration + full-offline download (KOK PWA build)
(function(){
  var btn=document.getElementById('kokOfflineBtn'), st=document.getElementById('kokOfflineStatus');
  function mb(b){return (b/1048576).toFixed(1)+' MB'}
  if(!('serviceWorker' in navigator)){st.textContent='Offline: δεν υποστηρίζεται σε αυτόν τον browser.';btn.disabled=true;return}
  navigator.serviceWorker.register('sw.js').then(function(){return navigator.serviceWorker.ready}).then(function(){refresh()}).catch(function(e){st.textContent='Offline: σφάλμα service worker.'});
  function manifest(){return fetch('asset-manifest.json').then(function(r){return r.json()})}
  function cachedSet(){
    return caches.keys().then(function(names){
      return Promise.all(names.map(function(n){return caches.open(n).then(function(c){return c.keys()})}));
    }).then(function(lists){
      var s=new Set();
      lists.flat().forEach(function(req){s.add(new URL(req.url).pathname.replace(/^.*\//,''))});
      // store full relative paths too
      lists.flat().forEach(function(req){s.add(decodeURIComponent(new URL(req.url).pathname))});
      return s;
    });
  }
  function relOf(pathname){
    var base=new URL('.',location.href).pathname;
    return decodeURIComponent(pathname.indexOf(base)===0?pathname.slice(base.length):pathname.replace(/^\//,''));
  }
  function cachedRels(){
    return caches.keys().then(function(names){
      return Promise.all(names.map(function(n){return caches.open(n).then(function(c){return c.keys()})}));
    }).then(function(lists){
      var s=new Set();
      lists.flat().forEach(function(req){s.add(relOf(new URL(req.url).pathname))});
      return s;
    });
  }
  function refresh(){
    return Promise.all([manifest(),cachedRels()]).then(function(r){
      var m=r[0],have=r[1];
      var missing=m.assets.filter(function(a){return !have.has(a.url)});
      if(missing.length===0){
        st.textContent='✓ Πλήρες offline αντίγραφο: '+m.assets.length+' αρχεία · '+mb(m.totalBytes);
        btn.textContent='Λήψη όλων για offline ✓';
      }else{
        st.textContent='Offline: λείπουν '+missing.length+'/'+m.assets.length+' αρχεία ('+mb(missing.reduce(function(s,a){return s+a.bytes},0))+')';
        btn.textContent='Λήψη όλων για offline';
      }
      return {m:m,missing:missing};
    }).catch(function(){st.textContent='Offline: αδυναμία ελέγχου.'});
  }
  btn.addEventListener('click',function(){
    btn.disabled=true;
    manifest().then(function(m){
      return cachedRels().then(function(have){
        var todo=m.assets.filter(function(a){return !have.has(a.url)});
        var total=todo.length,done=0,bytes=0,failed=[];
        var totalBytes=todo.reduce(function(s,a){return s+a.bytes},0);
        if(navigator.storage&&navigator.storage.estimate){
          navigator.storage.estimate().then(function(e){
            if(e.quota&&e.usage!=null&&(e.quota-e.usage)<totalBytes)
              st.textContent='Προσοχή: πιθανώς ανεπαρκής χώρος ('+mb(e.quota-e.usage)+' ελεύθερα, χρειάζονται '+mb(totalBytes)+'). Προσπάθεια…';
          }).catch(function(){});
        }
        var cursor=0;
        function worker(){
          if(cursor>=todo.length)return Promise.resolve();
          var a=todo[cursor++];
          return fetch(a.url,{cache:'reload'}).then(function(r){
            if(!r.ok)throw Error(r.status);
            return r.blob();
          }).then(function(){
            return caches.match(a.url).then(function(hit){
              if(hit)return;
              return caches.open('kok-runtime').then(function(c){return c.add(a.url)});
            });
          }).then(function(){bytes+=a.bytes}).catch(function(){failed.push(a.url)}).then(function(){
            done++;
            st.textContent='Λήψη offline: '+done+'/'+total+' αρχεία · '+mb(bytes)+'/'+mb(totalBytes)+(failed.length?' · σφάλματα: '+failed.length:'');
            return worker();
          });
        }
        var pool=[];for(var w=0;w<6;w++)pool.push(worker());
        Promise.all(pool).then(function(){
          btn.disabled=false;
          if(failed.length)st.textContent='✗ Απέτυχαν '+failed.length+' αρχεία. Πάτα ξανά για συνέχιση (τα ήδη κατεβασμένα παραλείπονται).';
          else refresh();
        });
        if(total===0){btn.disabled=false;refresh();return}
        st.textContent='Λήψη offline: 0/'+total+' αρχεία…';
      });
    }).catch(function(){btn.disabled=false;st.textContent='✗ Αδυναμία λήψης manifest.'});
  });
})();

// Mobile UX v2: compact header toggles + offline pill (≤720px behaviour via CSS)
(function(){
  var cats=document.querySelector('.categories-bar');
  // v5: utility row under the search box holds Εργαλεία/Α-Ω/Offline so the
  // categories bar can be a clean 5-tab bottom bar on phones (CSS ≤720px).
  var util=document.getElementById('kokUtilRow');
  if(cats&&!util){
    util=document.createElement('div');util.id='kokUtilRow';
    var form=document.getElementById('kokSearchForm');
    if(form&&form.parentNode)form.parentNode.insertBefore(util,form.nextSibling);
    else cats.parentNode.insertBefore(util,cats);
  }
  if(cats&&!document.getElementById('kokToolsToggle')){
    function mk(id,label,cls){
      var b=document.createElement('button');b.type='button';b.id=id;b.className='kok-mtoggle';
      b.textContent=label;b.setAttribute('aria-expanded','false');
      b.addEventListener('click',function(){
        var open=document.body.classList.toggle(cls);
        b.setAttribute('aria-expanded',open?'true':'false');
      });
      return b;
    }
    util.appendChild(mk('kokToolsToggle','☰ Εργαλεία','kok-tools-open'));
    util.appendChild(mk('kokAlphaToggle','Α-Ω','kok-alpha-open'));
  }
  // History button: into tools row on phones (search row was clipping), back on desktop
  var hist=document.getElementById('historyBtn'),chips=document.getElementById('filterChips'),
      tools=document.querySelector('.search-tools');
  if(hist&&chips&&tools){
    var mq=window.matchMedia('(max-width:720px)');
    function place(){ if(mq.matches){ if(hist.parentNode!==chips)chips.appendChild(hist); }
                      else if(hist.parentNode!==tools)tools.appendChild(hist); }
    place(); if(mq.addEventListener)mq.addEventListener('change',place);
  }
  // Offline panel: auto-hide when complete, close anytime, remembered, reopen chip
  var bar=document.getElementById('kokOfflineBar'),st=document.getElementById('kokOfflineStatus');
  if(bar&&st){
    var KEY='kokOfflineDismissed',timer=null,complete=false;
    var close=document.createElement('button');close.type='button';close.id='kokOfflineClose';
    close.textContent='×';close.setAttribute('aria-label','Κλείσιμο offline μπάρας');
    bar.appendChild(close);
    var chip=document.createElement('button');chip.type='button';chip.id='kokOfflineChip';
    chip.className='kok-mtoggle kok-offline-chip';chip.textContent='Offline';
    chip.title='Κατάσταση offline αντιγράφου';
    var util2=document.getElementById('kokUtilRow')||document.querySelector('.categories-bar');
    if(util2)util2.appendChild(chip);
    function dismissed(){try{return localStorage.getItem(KEY)==='1'}catch(e){return false}}
    function show(){bar.classList.remove('kok-offline-gone')}
    function hide(remember){bar.classList.add('kok-offline-gone');
      if(remember){try{localStorage.setItem(KEY,'1')}catch(e){}}}
    function sync(){
      complete=/^✓ Πλήρες/.test(st.textContent);
      bar.classList.toggle('kok-offline-done',complete);
      chip.textContent=complete?'✓ Offline':'Offline';
      if(complete){
        if(dismissed()){hide(false);return}
        if(!timer&&!bar.classList.contains('kok-offline-gone'))
          timer=setTimeout(function(){hide(true)},4000);
      }
    }
    new MutationObserver(sync).observe(st,{childList:true,characterData:true,subtree:true});
    if(dismissed())hide(false);
    sync();
    close.addEventListener('click',function(e){e.stopPropagation();hide(true)});
    chip.addEventListener('click',function(){
      try{localStorage.removeItem(KEY)}catch(e){}
      show();bar.classList.add('kok-offline-expanded');
      if(timer){clearTimeout(timer);timer=null}
      if(complete)timer=setTimeout(function(){hide(true)},6000);
    });
    bar.addEventListener('click',function(e){
      if(bar.classList.contains('kok-offline-done')&&e.target.tagName!=='BUTTON')
        bar.classList.toggle('kok-offline-expanded');
    });
    // never cover search while typing (iOS keyboard)
    var inp=document.getElementById('searchInput');
    if(inp){
      inp.addEventListener('focus',function(){bar.classList.add('kok-kb-hide')});
      inp.addEventListener('blur',function(){bar.classList.remove('kok-kb-hide')});
    }
  }
})();

// v3 live search feedback: existing input->worker search already filters as you
// type; add visible count + scroll to first result (focus/keyboard untouched).
(function(){
  var inp=document.getElementById('searchInput'),info=document.getElementById('resultsInfo');
  if(!inp||!info)return;
  var pill=document.createElement('div');pill.id='kokLiveCount';pill.setAttribute('aria-live','polite');
  document.body.appendChild(pill);
  var timer=null,lastScrolled='';
  function update(){
    var q=inp.value.trim();
    if(!q||document.activeElement!==inp){pill.classList.remove('kok-show');return}
    var txt=(info.textContent||'').trim();
    if(txt){pill.textContent=txt;pill.classList.add('kok-show')}
  }
  function scrollFirst(){
    var q=inp.value.trim();
    if(!q||q===lastScrolled||inp.dataset.kokAppliedQuery!==q)return;
    var blocks=document.querySelectorAll('.data-section.active-section .searchable-block:not(.hidden)');
    for(var i=0;i<blocks.length;i++){
      if(!blocks[i].querySelector('.entry-row:not(.hidden)'))continue;
      var head=document.getElementById('searchSection');
      var hb=head?head.getBoundingClientRect().bottom:0;
      var r=blocks[i].getBoundingClientRect();
      if(r.top<hb+4||r.top>window.innerHeight*0.75){
        window.scrollTo({top:Math.max(0,window.scrollY+r.top-hb-8),behavior:'instant'});
      }
      lastScrolled=q;return;
    }
  }
  inp.addEventListener('input',function(){
    if(!inp.value.trim())lastScrolled='';
    update();
    clearTimeout(timer);
    timer=setTimeout(function(){update();scrollFirst()},320);
  });
  inp.addEventListener('focus',update);
  inp.addEventListener('blur',function(){setTimeout(update,150)});
  new MutationObserver(update).observe(info,{childList:true,characterData:true,subtree:true});
})();
