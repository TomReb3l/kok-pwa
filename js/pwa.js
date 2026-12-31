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
              return caches.open('kok-runtime-'+m.cacheVersion).then(function(c){return c.add(a.url)});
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
        next(0);
      });
    }).catch(function(){btn.disabled=false;st.textContent='✗ Αδυναμία λήψης manifest.'});
  });
})();
