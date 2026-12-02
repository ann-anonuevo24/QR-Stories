// Keeps the app installable and lets it open quickly. It only handles this site's own files:
// photos, videos and data from Supabase are never stored by it.
const CACHE = "sinupan-v2";
const SHELL = ["./", "index.html", "config.js", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "icons/logo.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const r = e.request;
  if (r.method !== "GET") return;
  if (new URL(r.url).origin !== location.origin) return;           // Supabase, fonts, libraries: not touched
  e.respondWith(
    fetch(r).then(res => {
      if (res.ok){ const copy = res.clone(); caches.open(CACHE).then(c => c.put(r.mode === "navigate" ? "index.html" : r, copy)); }
      return res;                                                    // always the newest version when online
    }).catch(() => caches.match(r.mode === "navigate" ? "index.html" : r).then(m => m || caches.match("index.html")))
  );
});
