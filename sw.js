// KOK PWA service worker — v158-mobile11
// v5: all CSS is inlined into index.html (no stylesheet links), so the
// shell no longer caches css/* separately; installed-iOS standalone
// cannot lose base styles. Navigation network-first, shell-cache-first
// for assets, runtime (offline download) cache preserved across updates,
// old shells purged only after the new shell install completes.
const VER='v158-mobile11', SHELL_CACHE='kok-shell-'+VER, RUNTIME_CACHE='kok-runtime';
const SHELL=["index.html", "manifest.webmanifest", "asset-manifest.json", "js/s00.js", "js/s01.js", "js/s02.js", "js/s03.js", "js/s04.js", "js/s05.js", "js/s06.js", "js/s07.js", "js/s08.js", "js/s09.js", "js/s10.js", "js/s11.js", "js/s12.js", "js/s13.js", "js/s14.js", "js/s15.js", "js/s16.js", "js/s17.js", "js/s18.js", "js/s19.js", "js/s20.js", "js/s21.js", "js/s22.js", "js/s23.js", "js/s24.js", "js/s25.js", "js/s26.js", "data/kokIntegrityManifest77.js", "data/kokPageKeywords75.js", "data/kokSearchIndex26.js", "data/kokTextCache27.js", "data/kokPrebuilt51.js", "data/kokWorkerCode26.js", "data/terms142.js", "js/pwa.js", "icons/icon-192.png", "icons/icon-512.png", "icons/apple-touch-icon.png"];
self.addEventListener('install',e=>{
  e.waitUntil(caches.open(SHELL_CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(names=>Promise.all(names
    .filter(n=>n.startsWith('kok-shell-')&&n!==SHELL_CACHE).map(n=>caches.delete(n))))
    .then(()=>self.clients.claim()));
});
self.addEventListener('fetch',e=>{
  const req=e.request;
  if(req.method!=='GET')return;
  const url=new URL(req.url);
  if(url.origin!==location.origin)return;
  const isNav=req.mode==='navigate'||url.pathname.endsWith('/')||url.pathname.endsWith('/index.html')||url.pathname.endsWith('/asset-manifest.json')||url.pathname.endsWith('/manifest.webmanifest');
  if(isNav){
    e.respondWith(fetch(req).then(r=>{
      const copy=r.clone();
      caches.open(SHELL_CACHE).then(c=>c.put(req.mode!=='navigate'&&!url.pathname.endsWith('/')?req:'index.html',copy));
      return r;
    }).catch(()=>caches.open(SHELL_CACHE).then(c=>c.match(req,{ignoreSearch:true}))
      .then(h=>h||caches.match(req,{ignoreSearch:true}))
      .then(h=>h||caches.match('index.html'))));
    return;
  }
  e.respondWith(caches.open(SHELL_CACHE).then(c=>c.match(req,{ignoreSearch:true})).then(hit=>{
    if(hit)return hit;
    return caches.match(req,{ignoreSearch:true}).then(hit2=>{
      if(hit2)return hit2;
      return fetch(req).then(r=>{
        if(r.ok){const copy=r.clone();caches.open(RUNTIME_CACHE).then(c=>c.put(req,copy));}
        return r;
      });
    });
  }));
});
