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

// Sprint A v7 «γρήγορη εύρεση στον δρόμο» (overlay, appended to pwa.js).
// Quick chips + recents/favorites + font/sun/night + synonym rescue +
// article-number jump. Reuses existing search (input event), history key
// kok-search-history-v1, favorites kok_favorites, dark kok-dark-v25,
// font --font-scale/kok_font_scale. No new storage except kok-q7-* prefs.
// Sprint A CSS lives in this file and is injected as <style id=kokQ7Css>
// at init (index.html and css/mobile.css stay at v6 bytes).
(function(){
  var inp=document.getElementById('searchInput');
  var section=document.getElementById('searchSection');
  if(!inp||!section||document.getElementById('kokQuick7'))return;
  function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}}
  function norm(s){return (s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ς/g,'σ').trim()}

  // Sprint A CSS is injected here (not inlined into index.html / not in
  // css/mobile.css) so v7 needs no index.html change: the 5.38MB index
  // stays byte-identical to v6 and the patch stays small enough to push.
  if(!document.getElementById('kokQ7Css')){
    var q7style=document.createElement('style');q7style.id='kokQ7Css';
    q7style.textContent=`/* ---- v7 Sprint A: quick-find panel (phones) + sun contrast ---- */
#kokQuick7{display:none}
#kokQ7Note,#kokQ7Art{display:none}
@media (max-width:720px){
  #kokQuick7{display:block;margin:8px;padding:10px;border-radius:14px;
    background:var(--surface,#fff);border:1px solid var(--border-color,#cbd5e1);
    box-shadow:0 2px 10px rgba(15,23,42,.10)}
  body.dark-mode #kokQuick7{background:#111827;border-color:#334155;color:#f1f5f9}
  .kok-q7-head{display:flex;align-items:center;justify-content:space-between;gap:6px;margin-bottom:8px}
  .kok-q7-head strong{font-size:15px}
  .kok-q7-tools{display:flex;gap:6px}
  .kok-q7-tools button{min-width:44px;min-height:44px;padding:4px 8px;border-radius:10px;
    border:1px solid var(--border-color,#cbd5e1);background:transparent;color:inherit;
    font-size:13px;font-weight:700}
  .kok-q7-tools button[aria-pressed="true"]{background:#0f766e;color:#fff;border-color:#0f766e}
  .kok-q7-tools button:disabled{opacity:.4}
  .kok-q7-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px}
  /* v10: whole chip word on one line («Στάθμευση» wrapped η on iPhone).
     Fluid size tracks chip width (4-col grid); nowrap forbids wrap. */
  .kok-q7-chip{min-height:52px;padding:6px 1px;border-radius:12px;border:1px solid #99f6e4;
    background:#f0fdfa;color:#134e4a;font-size:clamp(10px,3.2vw,13.5px);font-weight:800;
    letter-spacing:-.02em;white-space:nowrap;overflow:hidden}
  body.dark-mode .kok-q7-chip{background:#042f2e;color:#5eead4;border-color:#115e59}
  .kok-q7-chip:active{background:#0f766e;color:#fff}
  /* v10 full-test fixes: clear/voice targets were 38x34px (<44);
     A-/A+ changed --font-scale but mobile entry text stayed 15px. */
  html body #searchSection #kokSearchForm .search-tools button#clearBtn,
  html body #searchSection #kokSearchForm .search-tools button#voiceBtn{
    width:44px!important;min-width:44px!important;max-width:44px!important;
    height:44px!important;min-height:44px!important}
  /* v11 pixel polish: engine grid columns (38/38/49px, 34/34/43 ≤360)
     were narrower than the forced 44px buttons, so mic overlapped ✕
     by 3-8px and an empty 49px column sat right of the mic. Flex with
     a real 8px gap; mic lands flush at the form's right edge and the
     search field reclaims the dead column. Magnifier submit sat 2px
     from the input border (dark mode looked like it ate the frame):
     inset 6px, no own background/border, wider input right padding. */
  html body #searchSection #kokSearchForm .search-tools{
    display:flex!important;gap:8px!important;width:auto!important;
    grid-template-columns:none!important;flex:0 0 auto!important}
  html body #searchSection #kokSearchForm #kokSearchSubmit{
    right:6px!important;background:transparent!important;
    border:0!important;box-shadow:none!important}
  html body #searchSection #kokSearchForm .kok-search-field #searchInput{
    padding-right:56px!important}
  body .data-section .col-desc{font-size:calc(15px * var(--font-scale,1))!important;line-height:1.55}
  body .data-section .entry-heading{font-size:calc(16px * var(--font-scale,1))!important}
  body .data-section .col-art,body .data-section .col-fine,body .data-section .col-pen{font-size:calc(14px * var(--font-scale,1))!important}
  body .data-section .row-actions button{min-width:44px!important;min-height:44px!important}
  .kok-q7-recents{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}
  .kok-q7-recent{min-height:44px;padding:4px 12px;border-radius:999px;
    border:1px solid var(--border-color,#cbd5e1);background:transparent;color:inherit;
    font-size:13.5px;font-weight:600;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .kok-q7-fav{border-color:#f59e0b;color:#b45309;font-weight:800}
  body.dark-mode .kok-q7-fav{color:#fbbf24}
  #kokQ7Note{position:fixed;left:calc(10px + var(--kok-sal));bottom:calc(138px + var(--kok-sab));
    z-index:2147483002;background:#0f294a;color:#fff;font:700 13.5px system-ui,-apple-system,sans-serif;
    padding:9px 14px;border-radius:999px;box-shadow:0 4px 14px rgba(15,23,42,.4)}
  #kokQ7Note.kok-show{display:block}
  #kokQ7Art{position:fixed;right:calc(10px + var(--kok-sar));bottom:calc(138px + var(--kok-sab));
    z-index:2147483002;background:#b45309;color:#fff;border:0;min-height:48px;
    font:800 14px system-ui,-apple-system,sans-serif;padding:10px 16px;border-radius:999px;
    box-shadow:0 4px 14px rgba(15,23,42,.4)}
  #kokQ7Art.kok-show{display:block}
  .entry-row.kok-art7{outline:3px solid #f59e0b!important;outline-offset:-3px}
}
/* sun: maximum-contrast light for outdoor glare (all widths, opt-in) */
body.kok-sun7{background:#fff!important;color:#000!important}
body.kok-sun7 .col-desc{background:#fff!important;color:#000!important}
body.kok-sun7 .entry-row{background:#fff!important;border-bottom:2px solid #000!important}
body.kok-sun7 .col-art,body.kok-sun7 .col-fine,body.kok-sun7 .col-pen{color:#000!important;font-weight:800}
body.kok-sun7 #searchSection{background:#fff!important}
body.kok-sun7 .categories-bar{background:#fff!important;border-top:2px solid #000!important}
body.kok-sun7 #kokQuick7{background:#fff!important;border:2px solid #000!important;color:#000!important}
body.kok-sun7 .kok-q7-chip{background:#fff!important;color:#000!important;border:2px solid #000!important}
body.kok-sun7 .kok-q7-tools button,body.kok-sun7 .kok-q7-recent{border:2px solid #000!important;color:#000!important}
`;
    document.head.appendChild(q7style);
  }

  var panel=document.createElement('section');
  panel.id='kokQuick7';panel.setAttribute('aria-label','Συχνές παραβάσεις και γρήγορες ρυθμίσεις');
  panel.innerHTML=
    '<div class="kok-q7-head"><strong>Συχνές παραβάσεις</strong>'+
    '<span class="kok-q7-tools">'+
    '<button type="button" id="kokQ7FontMinus" aria-label="Μικρότερα γράμματα">Α−</button>'+
    '<button type="button" id="kokQ7FontPlus" aria-label="Μεγαλύτερα γράμματα">Α+</button>'+
    '<button type="button" id="kokQ7Sun" aria-pressed="false">☀ Ήλιος</button>'+
    '<button type="button" id="kokQ7Night" aria-pressed="false">☾ Νύχτα</button>'+
    '</span></div>'+
    '<div class="kok-q7-grid" id="kokQ7Grid"></div>'+
    '<div class="kok-q7-recents" id="kokQ7Recents"></div>';
  section.parentNode.insertBefore(panel,section.nextSibling);

  function runSearch(q){
    inp.value=q;
    inp.dispatchEvent(new Event('input',{bubbles:true}));
    inp.dispatchEvent(new Event('change',{bubbles:true}));
  }
  var CHIPS=[['Κράνος','κράνος'],['Ζώνη','ζώνη'],['Κινητό','κινητό'],['Αλκοόλ','αλκοόλ'],
             ['Ταχύτητα','ταχύτητα'],['Κόκκινο','κόκκινο'],['Στάθμευση','στάθμευση'],['Δίπλωμα','δίπλωμα']];
  var grid=document.getElementById('kokQ7Grid');
  CHIPS.forEach(function(c){
    var b=document.createElement('button');b.type='button';b.className='kok-q7-chip';
    b.textContent=c[0];b.dataset.q=c[1];
    b.addEventListener('click',function(){runSearch(c[1])});
    grid.appendChild(b);
  });

  // Recents (existing history) + favorites shortcut
  var recBox=document.getElementById('kokQ7Recents');
  function renderRecents(){
    recBox.innerHTML='';
    var fav=document.createElement('button');fav.type='button';fav.className='kok-q7-recent kok-q7-fav';
    fav.textContent='★ Αγαπημένα';
    fav.addEventListener('click',function(){
      var f=document.getElementById('favChipBtn');if(f)f.click();
    });
    recBox.appendChild(fav);
    var hist=[];try{hist=JSON.parse(ls('kok-search-history-v1')||'[]')}catch(e){}
    if(Array.isArray(hist))hist.filter(function(x){return typeof x==='string'&&x.trim()}).slice(0,4).forEach(function(q){
      var b=document.createElement('button');b.type='button';b.className='kok-q7-recent';
      b.textContent='↺ '+q;b.title=q;
      b.addEventListener('click',function(){runSearch(q)});
      recBox.appendChild(b);
    });
  }
  renderRecents();
  inp.addEventListener('blur',function(){setTimeout(renderRecents,400)});
  document.addEventListener('visibilitychange',function(){if(!document.hidden)renderRecents()});

  // Font size: steps over existing --font-scale, persisted (app resets to
  // 100% each launch by design, so re-apply our saved value after boot).
  var LEVELS=[0.9,1,1.1,1.2,1.3];
  function fontIdx(){
    var v=parseFloat(ls('kok-q7-font')||'1');if(!isFinite(v))v=1;
    var best=1;LEVELS.forEach(function(x,i){if(Math.abs(x-v)<Math.abs(LEVELS[best]-v))best=i});
    return best;
  }
  function applyFont(i){
    i=Math.max(0,Math.min(LEVELS.length-1,i));
    document.documentElement.style.setProperty('--font-scale',String(LEVELS[i]));
    ls('kok-q7-font',String(LEVELS[i]));ls('kok_font_scale',String(LEVELS[i]));
    document.getElementById('kokQ7FontMinus').disabled=i===0;
    document.getElementById('kokQ7FontPlus').disabled=i===LEVELS.length-1;
  }
  applyFont(fontIdx());
  document.getElementById('kokQ7FontMinus').addEventListener('click',function(){applyFont(fontIdx()-1)});
  document.getElementById('kokQ7FontPlus').addEventListener('click',function(){applyFont(fontIdx()+1)});

  // Sun (high-contrast light) / Night (existing dark mode)
  var sunBtn=document.getElementById('kokQ7Sun'),nightBtn=document.getElementById('kokQ7Night');
  function syncModes(){
    sunBtn.setAttribute('aria-pressed',document.body.classList.contains('kok-sun7')?'true':'false');
    nightBtn.setAttribute('aria-pressed',document.body.classList.contains('dark-mode')?'true':'false');
  }
  function setDark(on){
    document.documentElement.classList.toggle('kok-dark80',on);
    document.body.classList.toggle('dark-mode',on);
    document.documentElement.style.colorScheme=on?'dark':'light';
    ls('kok-dark-v25',on?'1':'0');
  }
  function setSun(on){
    document.body.classList.toggle('kok-sun7',on);
    ls('kok-q7-sun',on?'1':'0');
    if(on)setDark(false);
    syncModes();
  }
  if(ls('kok-q7-sun')==='1')setSun(true);else syncModes();
  sunBtn.addEventListener('click',function(){setSun(!document.body.classList.contains('kok-sun7'))});
  nightBtn.addEventListener('click',function(){
    var on=!document.body.classList.contains('dark-mode');
    if(on&&document.body.classList.contains('kok-sun7'))setSun(false);
    setDark(on);syncModes();
  });

  // Synonym rescue: exact whole-query slang that existing smart search
  // misses or floods (verified: μεθυσμένος 0, στοπ 367, κάμερα ταχύτητας 0).
  // Transforms only after a typing pause, with a visible note.
  var SYN={'μεθυσμενοσ':'αλκοόλ','μεθυσμενη':'αλκοόλ','μεθυσμενο':'αλκοόλ','μεθυσμενοι':'αλκοόλ',
           'στοπ':'STOP','καμερα ταχυτητασ':'ταχύτητα','κοντρεσ':'επικίνδυνη οδήγηση'};
  var note=document.createElement('div');note.id='kokQ7Note';note.setAttribute('aria-live','polite');
  document.body.appendChild(note);
  var synTimer=null;
  inp.addEventListener('input',function(){
    clearTimeout(synTimer);
    var q=inp.value.trim(),target=SYN[norm(q)];
    if(!target)return;
    synTimer=setTimeout(function(){
      if(inp.value.trim()!==q)return;
      note.textContent=q+' → '+target;note.classList.add('kok-show');
      setTimeout(function(){note.classList.remove('kok-show')},2600);
      runSearch(target);
    },700);
  });

  // Article-number search: pure number or «άρθρο N» jumps to rows whose
  // article column starts with N, with a cycling pill.
  var artPill=document.createElement('button');artPill.type='button';artPill.id='kokQ7Art';
  document.body.appendChild(artPill);
  var artRows=[],artIdx=0,artTimer=null,artNum=null;
  function clearArt(){
    artRows.forEach(function(r){r.classList.remove('kok-art7')});
    artRows=[];artNum=null;artPill.classList.remove('kok-show');
  }
  function showArt(i){
    if(!artRows.length)return;
    artIdx=((i%artRows.length)+artRows.length)%artRows.length;
    artRows.forEach(function(r,j){r.classList.toggle('kok-art7',j===artIdx)});
    artPill.textContent='Άρθρο '+artNum+' · '+(artIdx+1)+'/'+artRows.length+' καταχωρήσεις ›';
    artPill.classList.add('kok-show');
    artRows[artIdx].scrollIntoView({block:'start',behavior:'instant'});
  }
  artPill.addEventListener('click',function(){showArt(artIdx+1)});
  inp.addEventListener('input',function(){
    clearTimeout(artTimer);
    var m=norm(inp.value).match(/^(?:αρθρο\s*)?(\d{1,3})$/);
    if(!m){clearArt();return}
    var n=m[1];
    artTimer=setTimeout(function(){
      if(norm(inp.value).replace(/^αρθρο\s*/,'')!==n)return;
      var re=new RegExp('^'+n+'(§|\\s|$)');
      var all=[].slice.call(document.querySelectorAll('.entry-row'));
      var inActive=all.filter(function(r){return r.closest('.data-section.active-section')});
      function match(rows){return rows.filter(function(r){
        var a=r.querySelector('.col-art');return a&&re.test(a.textContent.trim())})}
      artRows=match(inActive);if(!artRows.length)artRows=match(all);
      artNum=n;
      if(artRows.length)showArt(0);else clearArt();
    },1000);
  });
})();

// Clean search v8 «καθαρή αναζήτηση για μέσο χρήστη» (overlay, appended
// to pwa.js after Sprint A). Mobile search mode = one clear thing:
// a single slim results bar inside the sticky header (count + prev/next
// + clear, article/synonym mirrored in), while the suggestion dropdown,
// floating result widget, green count pill, quick panel, bottom tab bar
// and floating helpers are hidden. Highlights become one subtle colour.
// v9: live search is visible again — after a ~650ms typing pause the
// list smoothly scrolls to the current result under the sticky header
// (keyboard/focus kept); submit/tap/chip jumps unchanged.
// CSS is injected here (<style id=kokQ8Css>) so index.html stays at v6
// bytes and the patch pushes as small files only.
(function(){
  var inp=document.getElementById('searchInput');
  var section=document.getElementById('searchSection');
  var info=document.getElementById('resultsInfo');
  if(!inp||!section||document.getElementById('kokResultsBar8'))return;
  var mq=window.matchMedia('(max-width:720px)');
  inp.setAttribute('autocorrect','off');

  if(!document.getElementById('kokQ8Css')){
    var st=document.createElement('style');st.id='kokQ8Css';
    st.textContent=`/* ---- v8 clean search (phones) ---- */
#kokResultsBar8{display:none}
@media (max-width:720px){
  /* one slim results bar, part of the sticky header (never floating) */
  body.kok-searching8 #kokResultsBar8{display:flex;align-items:center;gap:6px;
    margin-top:6px;min-height:48px;padding:2px 2px 2px 10px;border-radius:12px;
    background:#0f294a;color:#fff;box-shadow:0 2px 8px rgba(15,23,42,.25)}
  body.dark-mode.kok-searching8 #kokResultsBar8{background:#1e293b}
  #kokResultsBar8 .kok-r8-txt{flex:1 1 auto;min-width:0;font:700 14.5px system-ui,-apple-system,sans-serif;
    white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  #kokResultsBar8 button{flex:0 0 auto;min-width:44px;min-height:44px;padding:4px 8px;
    border-radius:10px;border:1px solid rgba(255,255,255,.35);background:transparent;
    color:#fff;font:800 15px system-ui,-apple-system,sans-serif}
  #kokResultsBar8 button:active{background:#0f766e}
  #kokResultsBar8 #kokR8Art{display:none;background:#b45309;border-color:#b45309;
    font-size:13px;white-space:nowrap}
  #kokResultsBar8 #kokR8Art.kok-show{display:block}
  #kokResultsBar8 .kok-r8-pos{flex:0 0 auto;font:700 13px system-ui,-apple-system,sans-serif;opacity:.85}
  /* searching: hide every competing layer */
  body.kok-searching8 #kokQuick7,
  html body.kok-searching8 #searchSection #kokUtilRow,
  html body.kok-searching8 #searchSection #filterChips,
  html body.kok-searching8 #searchSection #alphabetBar,
  html body.kok-searching8 #searchSection .categories-bar,
  body.kok-searching8 #kokLiveCount,
  body.kok-searching8 #kokMobileResults,
  body.kok-searching8 #floatingTopBtn,
  body.kok-searching8 #kokBackBtn,
  body.kok-searching8 #kokOfflineBar,
  body.kok-searching8 #kokQ7Art,
  body.kok-searching8 #kokQ7Note{display:none!important}
  /* suggestion dropdown duplicates the results list — gone on phones */
  html body #searchSection #kokSearchForm #kokSuggest29:not([hidden]){display:none!important}
  body.kok-searching8{padding-bottom:calc(24px + var(--kok-sab))!important}
  body.kok-searching8 .page-indicator,body.kok-searching8 .entry-row,
  body.kok-searching8 .searchable-block,body.kok-searching8 .sub-entry-row{
    scroll-margin-top:calc(var(--kok-sat) + 176px)}
  /* calm, single-colour highlights; no rainbow, no heavy yellow headers */
  body.kok-searching8 mark.search-hl,body.kok-searching8 mark{
    background:#fef3c7!important;color:inherit!important;padding:0 1px;border-radius:3px}
  body.dark-mode.kok-searching8 mark.search-hl,body.dark-mode.kok-searching8 mark{
    background:#92400e!important;color:#fff7ed!important}
  body.kok-searching8 .pdf-key-highlight{background:transparent!important;color:inherit!important}
  html body.kok-searching8 :is(#cat1Section#cat1Section#cat1Section,#cat2Section#cat2Section#cat2Section,
    #cat3Section#cat3Section#cat3Section,#cat4Section#cat4Section#cat4Section,#cat5Section#cat5Section#cat5Section)
    .col-desc :is(.entry-heading,.group-context-heading),
  html body.kok-searching8 .entry-heading{background:#f1f5f9!important;
    color:inherit!important;box-shadow:inset 3px 0 0 #0f766e!important}
  html body.dark-mode.kok-searching8 :is(#cat1Section#cat1Section#cat1Section,#cat2Section#cat2Section#cat2Section,
    #cat3Section#cat3Section#cat3Section,#cat4Section#cat4Section#cat4Section,#cat5Section#cat5Section#cat5Section)
    .col-desc :is(.entry-heading,.group-context-heading),
  html body.dark-mode.kok-searching8 .entry-heading{background:#1e293b!important;color:#f1f5f9!important}
  body.kok-searching8 .current-result{outline:2px solid #0f766e!important;outline-offset:-2px}
  /* readable result meta: article / fine / points band */
  body.kok-searching8 .col-fine{font-weight:800}
  body.kok-searching8 .entry-row{border-bottom:1px solid var(--border-color,#cbd5e1)}
}
body.kok-sun7.kok-searching8 #kokResultsBar8{background:#000!important;color:#fff!important}
`;
    document.head.appendChild(st);
  }

  var bar=document.createElement('div');
  bar.id='kokResultsBar8';bar.setAttribute('aria-live','polite');
  bar.innerHTML='<span class="kok-r8-txt" id="kokR8Txt"></span>'+
    '<button type="button" id="kokR8Art"></button>'+
    '<button type="button" id="kokR8Prev" aria-label="Προηγούμενο αποτέλεσμα">‹</button>'+
    '<span class="kok-r8-pos" id="kokR8Pos"></span>'+
    '<button type="button" id="kokR8Next" aria-label="Επόμενο αποτέλεσμα">›</button>'+
    '<button type="button" id="kokR8Clear" aria-label="Καθαρισμός αναζήτησης">✕</button>';
  section.appendChild(bar);
  var txt=document.getElementById('kokR8Txt'),
      pos=document.getElementById('kokR8Pos'),
      artBtn=document.getElementById('kokR8Art');

  function searching(){return inp.value.trim().length>0}
  function syncState(){
    document.body.classList.toggle('kok-searching8',searching());
    updateText();
  }
  function updateText(){
    var q=inp.value.trim();
    if(!q){txt.textContent='';pos.textContent='';return}
    var note=document.getElementById('kokQ7Note');
    if(note&&note.classList.contains('kok-show')&&note.textContent){
      txt.textContent=note.textContent;
    }else{
      var t=info?(info.textContent||''):'';
      var m=t.match(/([\d.]+)\s*αποτελέσματα/);
      if(m&&m[1]!=='0')txt.textContent=m[1]+' αποτελέσματα';
      else if(m)txt.textContent='Κανένα αποτέλεσμα για «'+q+'»';
      else txt.textContent='Αναζήτηση για «'+q+'»…';
    }
    var p=document.getElementById('kokMobileResultPosition');
    pos.textContent=p?p.textContent.trim():'';
    var art=document.getElementById('kokQ7Art');
    if(art&&art.classList.contains('kok-show')){
      artBtn.textContent=art.textContent;artBtn.classList.add('kok-show');
    }else artBtn.classList.remove('kok-show');
  }

  // prev/next proxy the engine's own navigation (widget itself hidden)
  document.getElementById('kokR8Prev').addEventListener('click',function(){
    var b=document.getElementById('kokMobilePrev');if(b)b.click();
    setTimeout(updateText,350);
  });
  document.getElementById('kokR8Next').addEventListener('click',function(){
    var b=document.getElementById('kokMobileNext');if(b)b.click();
    setTimeout(updateText,350);
  });
  artBtn.addEventListener('click',function(){
    var a=document.getElementById('kokQ7Art');if(a)a.click();
    setTimeout(updateText,150);
  });
  document.getElementById('kokR8Clear').addEventListener('click',function(){
    clearTimeout(liveTimer);
    inp.value='';
    inp.dispatchEvent(new Event('input',{bubbles:true}));
    inp.dispatchEvent(new Event('change',{bubbles:true}));
    syncState();inp.focus();
  });

  // Engine scroll jumps while typing stay suppressed (they fought the
  // keyboard in v7); instead v9 does ONE gentle jump after a typing
  // pause. Submit, result tap and chips scroll normally.
  var lastInputAt=0,allowUntil=0,liveTimer=null,manualScroll=false;
  var origScrollTo=window.scrollTo.bind(window);
  function typingGuard(){
    if(!mq.matches||!searching()||document.activeElement!==inp)return false;
    if(Date.now()<=allowUntil)return false;
    // article-number jump is intentional: let it scroll
    if(/^(?:αρθρο\s*)?\d{1,3}$/.test(inp.value.trim().toLowerCase()
        .normalize('NFD').replace(/[\u0300-\u036f]/g,'')))return false;
    return true;
  }
  window.scrollTo=function(){if(!typingGuard())return origScrollTo.apply(null,arguments)};
  var origScrollBy=window.scrollBy.bind(window);
  window.scrollBy=function(){if(!typingGuard())return origScrollBy.apply(null,arguments)};
  var origIntoView=Element.prototype.scrollIntoView;
  Element.prototype.scrollIntoView=function(){
    if(typingGuard())return;
    return origIntoView.apply(this,arguments);
  };
  function currentEl(){
    return document.querySelector('.data-section.active-section .current-result')||
           document.querySelector('.current-result');
  }
  function jumpToCurrent(){
    allowUntil=Date.now()+1200;
    setTimeout(function(){
      var cur=currentEl();
      if(cur)cur.scrollIntoView({block:'start',behavior:'instant'});
    },320);
  }
  // v9 live jump: ~650ms after the last keystroke, smooth-scroll the
  // current result under the sticky header+bar. Focus/keyboard stay.
  // A manual scroll (touch/wheel) since the last keystroke cancels it,
  // and nothing re-jumps until the query changes again. Article-number
  // queries keep their own jump (sprint-a, 1000ms).
  function scheduleLiveJump(){
    clearTimeout(liveTimer);
    if(!mq.matches||!searching())return;
    var q=inp.value;
    liveTimer=setTimeout(function(){
      if(!mq.matches||!searching()||document.activeElement!==inp)return;
      if(inp.value!==q||manualScroll)return;
      if(/^(?:αρθρο\s*)?\d{1,3}$/.test(q.trim().toLowerCase()
          .normalize('NFD').replace(/[\u0300-\u036f]/g,'')))return;
      var cur=currentEl();
      if(!cur)return;
      allowUntil=Date.now()+1600;
      // smooth only when near: a smooth scroll over ~200k px of list
      // never arrives; far jumps go instant (still one clean move)
      var dist=Math.abs(cur.getBoundingClientRect().top-
                        section.getBoundingClientRect().bottom);
      cur.scrollIntoView({block:'start',behavior:dist<1600?'smooth':'instant'});
      // engine apply can land late and move the current row: one
      // corrective pass if it is not visible under the header
      setTimeout(function(){
        if(inp.value!==q||manualScroll||document.activeElement!==inp)return;
        var c=currentEl();if(!c)return;
        var r=c.getBoundingClientRect(),hb=section.getBoundingClientRect().bottom;
        if(r.top<hb-8||r.top>innerHeight-80){
          allowUntil=Date.now()+1200;
          c.scrollIntoView({block:'start',
            behavior:Math.abs(r.top-hb)<1600?'smooth':'instant'});
        }
      },550);
    },650);
  }
  // manual scroll intent while searching: don't yank the list back
  document.addEventListener('touchmove',function(){
    if(searching()&&document.activeElement===inp)manualScroll=true;
  },{passive:true});
  document.addEventListener('wheel',function(){
    if(searching()&&document.activeElement===inp)manualScroll=true;
  },{passive:true});
  // Enter = done typing: close keyboard + jump to current result
  // (capture phase, before the engine's Enter=next-result handler)
  document.addEventListener('keydown',function(e){
    if(!mq.matches||e.key!=='Enter'||document.activeElement!==inp||!searching())return;
    e.preventDefault();e.stopPropagation();
    inp.blur();jumpToCurrent();
  },true);
  var form=document.getElementById('kokSearchForm');
  if(form)form.addEventListener('submit',function(){
    if(!mq.matches)return;
    inp.blur();jumpToCurrent();
  });
  // tapping a result closes the keyboard (buttons/links keep their job)
  document.addEventListener('click',function(e){
    if(!mq.matches||!searching())return;
    if(e.target.closest('button,a,input,select,#searchSection'))return;
    if(e.target.closest('.entry-row,.sub-entry-row'))inp.blur();
  },true);

  inp.addEventListener('input',function(){
    lastInputAt=Date.now();manualScroll=false;syncState();scheduleLiveJump();
  });
  inp.addEventListener('change',syncState);
  if(info)new MutationObserver(updateText).observe(info,{childList:true,characterData:true,subtree:true});
  // mirror article pill / synonym note / position into the bar by polling
  // (a body-wide MutationObserver froze the page during search apply)
  setInterval(function(){if(searching())updateText()},600);
  syncState();
})();
