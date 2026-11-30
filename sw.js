const C = "forge-v10";
/* The scene photos are precached so the first offline open in a garage with no signal still
   has its background. They are ~1.7 MB all in; addAll is all-or-nothing, so the catch keeps a
   single failed image from leaving the app with no cache at all. */
const A = ["./index.html","./manifest.json",
  "./scenes/bluehour.jpg","./scenes/purple.jpg","./scenes/foglight.jpg","./scenes/backstreet.jpg",
  "./scenes/crossing.jpg","./scenes/taillight.jpg","./scenes/traffic.jpg","./scenes/nightrun.jpg"];
self.addEventListener("install", e => { self.skipWaiting();
  e.waitUntil(caches.open(C).then(c => c.addAll(A)).catch(()=>{})); });
self.addEventListener("activate", e => { e.waitUntil(
  caches.keys().then(k => Promise.all(k.filter(x => x !== C).map(x => caches.delete(x)))).then(()=>self.clients.claim())); });
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    fetch(e.request).then(r => { const cp = r.clone();
      caches.open(C).then(c => c.put(e.request, cp)); return r; })
    .catch(() => caches.match(e.request).then(r => r || caches.match("./index.html"))));
});
