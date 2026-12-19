// Caches the whole app on first visit so it works offline in the mall.
const C="price-scanner-v2";
const FILES=["./","index.html","privacy.html","manifest.json","icon-192.png","icon-512.png",
 "lib/tesseract.min.js","lib/worker.min.js","lib/lang/eng.traineddata.gz",
 "lib/core/tesseract-core-lstm.wasm.js","lib/core/tesseract-core-simd-lstm.wasm.js"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  const u=new URL(e.request.url);
  if(u.origin!==location.origin)return; // rate lookups go straight to the network
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)));
});
