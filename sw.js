/**
 * The Buffett & Munger Archive — Service Worker (Offline-Ready Static Shell)
 * Uses network-first with HTTP cache revalidation (`cache: "no-cache"`) so
 * online visitors always get fresh GitHub Pages deployments immediately
 * (never trapped by GitHub's 10-minute max-age=600 HTTP disk cache), while
 * gracefully falling back to the cached shell when offline.
 * Never intercepts third-party hosts (YouTube, Google Fonts, external links).
 */

const CACHE_NAME = "bm-archive-v33";
const ASSET_VER = "33";
const STATIC_ASSETS = [
  "./",
  "./index.html",
  "./data/berkshire13f.js",
  "./data/berkshire13f-moves.js",
  "./timeline.html",
  `./styles.css?v=${ASSET_VER}`,
  `./app.js?v=${ASSET_VER}`,
  "./icon.svg",
  "./manifest.webmanifest",
  `./data/years.js?v=${ASSET_VER}`,
  `./data/catalog.js?v=${ASSET_VER}`,
  `./data/buffett_shelves_additions.js?v=${ASSET_VER}`,
  `./data/superinvestors_tv.js?v=${ASSET_VER}`,
  `./data/disciples.js?v=${ASSET_VER}`,
  `./data/study.js?v=${ASSET_VER}`,
  `./data/encyclopedia.js?v=${ASSET_VER}`,
  `./data/performance.js?v=${ASSET_VER}`,
  `./data/empire.js?v=${ASSET_VER}`,
  `./data/dossiers.js?v=${ASSET_VER}`,
  `./data/regimes.js?v=${ASSET_VER}`,
  `./data/marathons.js?v=${ASSET_VER}`,
  `./data/simulator.js?v=${ASSET_VER}`,
  `./data/evolution.js?v=${ASSET_VER}`,
  `./data/teardowns.js?v=${ASSET_VER}`,
  `./data/mental_models.js?v=${ASSET_VER}`,
  `./data/forensics.js?v=${ASSET_VER}`,
  `./data/literacy.js?v=${ASSET_VER}`,
  `./data/real_statements.js?v=${ASSET_VER}`,
  `./data/edgar_parser.js?v=${ASSET_VER}`,
  "./data/edgar/index.json",
  `./data/primers.js?v=${ASSET_VER}`
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) =>
        Promise.all(
          STATIC_ASSETS.map((assetUrl) =>
            fetch(new Request(assetUrl, { cache: "no-cache" }))
              .then((res) => {
                if (res && res.status === 200) {
                  return cache.put(assetUrl, res.clone());
                }
                return null;
              })
              .catch(() => null)
          )
        )
      )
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

  // Never serve sw.js from CacheStorage
  if (url.pathname.endsWith("/sw.js")) return;

  const networkReq =
    req.mode === "navigate"
      ? new Request(req.url, { cache: "no-cache" })
      : new Request(req, { cache: "no-cache" });

  event.respondWith(
    fetch(networkReq)
      .then((response) => {
        if (response && response.status === 200 && response.type === "basic") {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
        }
        return response;
      })
      .catch(() =>
        caches.match(req).then((cached) => {
          if (cached) return cached;
          if (req.mode === "navigate") return caches.match("./index.html");
          return Response.error();
        })
      )
  );
});
