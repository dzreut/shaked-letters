// keeps the game working offline after the first visit
const CACHE='shaked-v8';
const FILES=['./','index.html','manifest.json','icon-192.png','icon-512.png','icon-180.png','cover.jpg','a_book.png','a_capycrown.png','a_capyheart.png','a_capylie.png','a_capysun.png','a_magnifier.png','a_palette.png','a_puzzle.png','a_unimag.jpg','s_hdr.jpg','s_capy.jpg','s_uni.jpg','s_bow.png','s_crown.png','s_flower.png','s_glasses.png','s_party.png','s_starbuddy.png','s_sun.png','world.html','c_sushi.webp','st_trip_1.webp','st_trip_2.webp','st_trip_3.webp','st_trip_4.webp','st_trip_5.webp','st_trip_6.webp','st_trip_7.webp','st_trip_9.webp','st_trip_10.webp'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>Promise.all(FILES.map(f=>c.add(f).catch(()=>{})))));self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('shaked-')&&k!==CACHE).map(k=>caches.delete(k)))));self.clients.claim();});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c));return r;}).catch(()=>caches.match(e.request,{ignoreSearch:true})));
});
