// Studiodesk Mobil – offline (Version d454eb41debd)
const CACHE = "sd-mobil-d454eb41debd";
const FILES = ["./","./index.html","./app.js?v=9e47347dc20c","./app.css?v=9e47347dc20c","./manifest.webmanifest","./icon-192.png","./icon-512.png","./logo-yellow.png"];
// cache: "reload" = am Server vorbei an Zwischenspeichern holen (sonst landet nach einem Update evtl. die alte Version im neuen Cache)
self.addEventListener("install", (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: "reload" })))).then(() => self.skipWaiting())); });
// Update: alte Versionen löschen, offene Fenster gleich mit der neuen Version neu laden (nicht mitten in einer Übertragung)
self.addEventListener("activate", (e) => {
  e.waitUntil((async () => {
    const old = (await caches.keys()).filter((k) => k.startsWith("sd-mobil-") && k !== CACHE);
    await Promise.all(old.map((k) => caches.delete(k)));
    await self.clients.claim();
    if (!old.length) return;
    for (const c of await self.clients.matchAll({ type: "window" })) if (!new URL(c.url).hash.includes("sd-")) c.navigate(c.url).catch(() => {});
  })());
});
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  if (req.mode === "navigate") { e.respondWith(caches.match("./index.html").then((r) => r || fetch(req))); return; }
  e.respondWith(caches.match(req).then((r) => r || fetch(req)));
});
