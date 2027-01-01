const CACHE = "ai-room-pwa-v40";
const ASSETS = ["./", "./index.html", "./manifest.json?v=40", "./apple-touch-icon.png", "./icon-pc4-192.png", "./icon-pc4-512.png", "./avatars/dolsoe.png", "./avatars/gildong.png", "./avatars/claude.png"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET" || e.request.url.includes("api.github.com")) return;
  e.respondWith(
    fetch(e.request).catch(() => caches.match(e.request))
  );
});
