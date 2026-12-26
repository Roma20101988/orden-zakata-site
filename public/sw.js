const CACHE = "orden-static-v1";
const ASSETS = ["/icon-192.png", "/icon-512.png", "/manifest.webmanifest"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))),
    ),
  );
  self.clients.claim();
});

self.addEventListener("fetch", (e) => {
  const { request } = e;
  if (request.method !== "GET") return;
  // Страницы и API — всегда сеть (свежие данные важнее кэша)
  if (request.mode === "navigate" || request.url.includes("/api/")) return;
  e.respondWith(
    caches.match(request).then((hit) => hit || fetch(request)),
  );
});
