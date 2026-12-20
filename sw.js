// Studiodesk Mobil – offline (Version 6f0c5d404377)
const CACHE = "sd-mobil-6f0c5d404377";
const FILES = ["./","./index.html","./app.js","./app.css","./manifest.webmanifest","./icon-192.png","./icon-512.png","./logo-yellow.png"];
self.addEventListener("install", (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener("activate", (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith("sd-mobil-") && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  if (req.mode === "navigate") { e.respondWith(caches.match("./index.html").then((r) => r || fetch(req))); return; }
  e.respondWith(caches.match(req).then((r) => r || fetch(req)));
});
