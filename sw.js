const C='image-tool-v3';
const A=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(A)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  const r=e.request; if(r.method!=='GET')return;
  e.respondWith(caches.open(C).then(async c=>{
    const hit=await c.match(r,{ignoreSearch:true});
    const net=fetch(r).then(n=>{if(n&&n.ok)c.put(r,n.clone());return n;}).catch(()=>null);
    e.waitUntil(net);
    if(hit)return hit;
    const n=await net; if(n)return n;
    if(r.mode==='navigate')return c.match('./index.html');
    return Response.error();
  }));
});