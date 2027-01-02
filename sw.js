/* KNR Spotting Map — PWA Service Worker v1.2 */
const SHELL_CACHE = "knr-shell-v1.2";
const DATA_CACHE = "knr-data-v1.2";

const SHELL_ASSETS = [
  "./",
  "./index.html",
  "./config.js",
  "./manifest.webmanifest",
  "./terms.html",
  "./privacy.html",
  "./icon.png",
  "https://unpkg.com/maplibre-gl@4.7.1/dist/maplibre-gl.css",
  "https://unpkg.com/maplibre-gl@4.7.1/dist/maplibre-gl.js"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(SHELL_CACHE)
      .then(cache => Promise.allSettled(SHELL_ASSETS.map(u => cache.add(u))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== SHELL_CACHE && k !== DATA_CACHE).map(k => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  // Never cache Supabase, admin, live map tiles, or DEM tiles
  if (url.hostname.endsWith(".supabase.co")) return;
  if (url.pathname.endsWith("/admin.html")) return;
  if (url.hostname === "api.vworld.kr" || url.hostname === "s3.amazonaws.com" || url.hostname === "tiles.openfreemap.org" || url.hostname === "tile.openstreetmap.org" || url.hostname === "server.arcgisonline.com" || url.hostname.endsWith(".basemaps.cartocdn.com") || url.hostname.endsWith(".opentopomap.org")) return;

  // Line pack data (tracks & timetables): Stale-while-revalidate
  if (url.pathname.includes("/data/")) {
    event.respondWith(
      caches.open(DATA_CACHE).then(async cache => {
        const cached = await cache.match(req);
        const net = fetch(req).then(res => {
          if (res && res.ok) cache.put(req, res.clone());
          return res;
        }).catch(() => cached);
        return cached || net;
      })
    );
    return;
  }

  // HTML & config.js: Network-first so updates apply immediately
  if (req.mode === "navigate" || url.pathname.endsWith(".html") || url.pathname.endsWith("/config.js") || url.pathname.endsWith("/")) {
    event.respondWith(
      fetch(req).then(res => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(SHELL_CACHE).then(c => c.put(req, copy));
        }
        return res;
      }).catch(() => caches.match(req).then(c => c || caches.match("./index.html")))
    );
    return;
  }

  event.respondWith(
    caches.match(req).then(cached => cached || fetch(req).then(res => {
      if (res && res.ok) {
        const copy = res.clone();
        caches.open(SHELL_CACHE).then(c => c.put(req, copy));
      }
      return res;
    }))
  );
});
