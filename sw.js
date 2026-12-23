const V='zyarat-v23';
const CORE=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./plex-ar-400-arabic.woff2','./plex-ar-500-arabic.woff2','./plex-ar-700-arabic.woff2','./plex-ar-400-latin.woff2','./plex-ar-500-latin.woff2','./plex-ar-700-latin.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
 e.respondWith(caches.open(V).then(async c=>{const hit=await c.match(r,{ignoreSearch:true});
  const net=fetch(r).then(res=>{if(res&&(res.ok||res.type==='opaque'))c.put(r,res.clone());return res}).catch(()=>hit);
  return hit||net}))});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{for(const c of cs){if('focus' in c)return c.focus()}if(self.clients.openWindow)return self.clients.openWindow('./')}))});
