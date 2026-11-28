/* PriceScope service worker. BUILD is bumped with the site's ?v build so each
   release installs a fresh cache and drops the previous one. */
const BUILD = "v16";
const CACHE = "pricescope-" + BUILD;
const SHELL = [
  "./",
  "./index.html",
  "./styles.css?v=" + BUILD.slice(1),
  "./app.js?v=" + BUILD.slice(1),
  "./manifest.webmanifest",
  "./privacy.html",
  "./prices.json",
  "./assets/icons/icon-192.png",
  "./assets/icons/icon-512.png",
  "./assets/icons/icon-maskable-512.png",
  "./assets/icons/apple-touch-icon.png"
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith("pricescope-") && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return;

  // Navigations must see new releases, with a cached shell offline.
  if (e.request.mode === "navigate") {
    e.respondWith(fetch(e.request).then(r => {
      if (r.ok) { const copy=r.clone(); caches.open(CACHE).then(c=>c.put("./index.html",copy)); }
      return r;
    }).catch(()=>caches.match("./index.html")));
    return;
  }

  // Prices stay fresh: network first, fall back to cache offline.
  if (url.pathname.endsWith("/prices.json")) {
    e.respondWith(
      fetch(e.request).then(r => {
        const copy = r.clone();
        caches.open(CACHE).then(c => c.put(e.request, copy));
        return r;
      }).catch(() => caches.match(e.request))
    );
    return;
  }

  // Everything else same-origin: cache first, then network (and cache it).
  e.respondWith(
    caches.match(e.request, { ignoreSearch: false }).then(hit => hit || fetch(e.request).then(r => {
      if (r.ok) {
        const copy = r.clone();
        caches.open(CACHE).then(c => c.put(e.request, copy));
      }
      return r;
    }).catch(() => caches.match("./index.html")))
  );
});
