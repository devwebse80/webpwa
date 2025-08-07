const CACHE_NAME = "albalibros-v1";
const ASSETS = [
  "/",
  "/index.html",
  "/icon-192x192.png",  // ¡Asegúrate de tener estos archivos!
  "/icon-512x512.png"
];

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(ASSETS))
});

self.addEventListener("fetch", (e) => {
  e.respondWith(
    caches.match(e.request)
      .then(cached => cached || fetch(e.request))
});