/* =============================================================================
   Günün Mektubu — Service Worker
   =============================================================================
   Strateji:
     • install → uygulama kabuğunu önbelleğe al
     • activate → eski sürümleri temizle
     • fetch → aynı origin için önce ağ, başarısızsa önbellek; diğerleri pass-through
   ============================================================================= */

const VERSION = "gm-v2";
const APP_SHELL = [
  "./",
  "./index.html",
  "./styles.css",
  "./app.js",
  "./manifest.json",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(VERSION).then((cache) => cache.addAll(APP_SHELL)).catch(() => {
      /* bazı tarayıcılarda addAll bir öğe başarısız olursa tümünü atar; sessiz geç */
    })
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((key) => key !== VERSION).map((key) => caches.delete(key)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  const { request } = event;

  /* Sadece GET, sadece aynı origin */
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    fetch(request)
      .then((response) => {
        /* başarılıysa cache'i güncelle */
        const copy = response.clone();
        caches.open(VERSION).then((cache) => cache.put(request, copy)).catch(() => {});
        return response;
      })
      .catch(() => caches.match(request).then((cached) => cached || caches.match("./index.html")))
  );
});
