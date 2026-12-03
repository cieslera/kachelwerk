// Alter Service Worker von Kachelwerk (lag früher hier im Hauptordner).
// Kachelwerk liegt jetzt unter kachelwerk/ mit eigenem Service Worker.
// Dieser hier räumt nur auf und meldet sich ab.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>{e.waitUntil((async()=>{
  const ks=await caches.keys();await Promise.all(ks.filter(k=>k.startsWith('kachelwerk-')).map(k=>caches.delete(k)));
  await self.registration.unregister();
  const cs=await self.clients.matchAll({type:'window'});cs.forEach(c=>c.navigate(c.url));
})());});
