/**
 * The Buffett & Munger Archive — Service Worker (Offline-Ready Static Shell)
 * Caches strictly same-origin static files using stale-while-revalidate so the
 * entire catalog, workshop, encyclopedia, and study paths remain readable offline.
 * Never intercepts third-party hosts (YouTube, Google Fonts, external links).
 */

const CACHE_NAME = "bm-archive-v14";
const STATIC_ASSETS = [
  "./",
  "./index.html",
  "./styles.css",
  "./app.js",
  "./icon.svg",
  "./manifest.webmanifest",
  "./data/years.js",
  "./data/catalog.js",
  "./data/disciples.js",
  "./data/study.js",
  "./data/encyclopedia.js",
  "./data/performance.js",
  "./data/empire.js",
  "./data/dossiers.js",
  "./data/regimes.js",
  "./data/marathons.js",
  "./data/simulator.js"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(STATIC_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key !== CACHE_NAME)
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    caches.match(req).then((cached) => {
      const networkFetch = fetch(req)
        .then((response) => {
          if (response && response.status === 200 && response.type === "basic") {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
          }
          return response;
        })
        .catch(() => cached);

      return cached || networkFetch;
    })
  );
});
