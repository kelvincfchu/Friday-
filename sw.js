const V="friday-v14", CORE=["./","index.html","manifest.webmanifest","icon-192.png"];
self.addEventListener("install",e=>{ e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting())); });
self.addEventListener("activate",e=>{ e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim())); });
self.addEventListener("notificationclick",e=>{
  e.notification.close(); const id=(e.notification.data||{}).id, act=e.action;
  e.waitUntil(self.clients.matchAll({type:"window",includeUncontrolled:true}).then(cs=>{
    const c=cs[0]; if(c){ c.focus(); if(act==="arrived" && id) c.postMessage({type:"gps-arrive",id}); return; }
    return self.clients.openWindow("./");
  }));
});
self.addEventListener("fetch",e=>{
  const r=e.request; if(r.method!=="GET") return; const u=new URL(r.url);
  const ok = u.origin===location.origin || /cdnjs\.cloudflare\.com|tile\.openstreetmap\.org|upload\.wikimedia\.org/.test(u.host);
  if(!ok) return;
  e.respondWith(fetch(r).then(res=>{ if(res && (res.ok||res.type==="opaque")){ const cp=res.clone(); caches.open(V).then(c=>c.put(r,cp)).catch(()=>{}); } return res; }).catch(()=>caches.match(r).then(m=>m||(r.mode==="navigate"?caches.match("index.html"):Response.error()))));
});
