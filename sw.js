// KOK PWA service worker — v158-mobile4
// v4: base CSS is synchronous in index.html (no preload/onload swap: that
// never applied on iOS under SW control). Fetch is shell-cache-first so a
// stale runtime copy can never shadow fresh shell files; runtime (offline
// download) caches are preserved across updates, only old shells are purged,
// and only after the new shell install (addAll) has completed.
const VER='v158-mobile4', SHELL_CACHE='kok-shell-'+VER, RUNTIME_CACHE='kok-runtime';
const SHELL=["index.html", "manifest.webmanifest", "asset-manifest.json", "css/ios.css", "css/mobile.css", "css/h00.css", "css/h01.css", "css/h02.css", "css/h03.css", "css/h04.css", "css/h05.css", "css/h06.css", "css/h07.css", "css/h08.css", "css/h09.css", "css/h10.css", "css/h11.css", "css/h12.css", "css/h13.css", "css/h14.css", "css/h15.css", "css/h16.css", "css/h17.css", "css/h18.css", "css/h19.css", "css/h20.css", "css/h21.css", "css/h22.css", "css/h23.css", "css/h24.css", "css/h25.css", "css/h26.css", "css/h27.css", "css/h28.css", "css/h29.css", "css/h30.css", "css/h31.css", "css/h32.css", "css/h33.css", "css/h34.css", "css/h35.css", "css/h36.css", "css/h37.css", "css/h38.css", "css/h39.css", "css/h40.css", "css/h41.css", "css/h42.css", "css/h43.css", "css/h44.css", "css/h45.css", "css/h46.css", "css/h47.css", "css/h48.css", "css/h49.css", "css/h50.css", "css/h51.css", "css/h52.css", "css/h53.css", "css/h54.css", "css/h55.css", "css/h56.css", "css/h57.css", "css/h58.css", "css/h59.css", "css/h60.css", "css/h61.css", "css/h62.css", "css/h63.css", "css/h64.css", "css/h65.css", "css/h66.css", "css/h67.css", "css/h68.css", "css/h69.css", "css/h70.css", "css/h71.css", "css/h72.css", "css/h73.css", "css/h74.css", "css/h75.css", "css/h76.css", "css/h77.css", "css/h78.css", "css/h79.css", "css/h80.css", "css/h81.css", "css/h82.css", "css/h83.css", "css/h84.css", "css/h85.css", "css/h86.css", "css/h87.css", "css/h88.css", "css/h89.css", "css/h90.css", "css/h91.css", "css/h92.css", "css/h93.css", "css/h94.css", "css/h95.css", "css/h96.css", "css/h97.css", "css/h98.css", "css/h99.css", "css/h100.css", "css/h101.css", "css/h102.css", "css/h103.css", "css/h104.css", "css/h105.css", "css/h106.css", "css/h107.css", "css/h108.css", "css/h109.css", "css/h110.css", "css/body0.css", "css/body1.css", "css/body2.css", "css/body3.css", "css/body4.css", "css/body5.css", "css/body6.css", "js/s00.js", "js/s01.js", "js/s02.js", "js/s03.js", "js/s04.js", "js/s05.js", "js/s06.js", "js/s07.js", "js/s08.js", "js/s09.js", "js/s10.js", "js/s11.js", "js/s12.js", "js/s13.js", "js/s14.js", "js/s15.js", "js/s16.js", "js/s17.js", "js/s18.js", "js/s19.js", "js/s20.js", "js/s21.js", "js/s22.js", "js/s23.js", "js/s24.js", "js/s25.js", "js/s26.js", "data/kokIntegrityManifest77.js", "data/kokPageKeywords75.js", "data/kokSearchIndex26.js", "data/kokTextCache27.js", "data/kokPrebuilt51.js", "data/kokWorkerCode26.js", "data/terms142.js", "js/pwa.js", "icons/icon-192.png", "icons/icon-512.png", "icons/apple-touch-icon.png"];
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
