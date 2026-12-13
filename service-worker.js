const CACHE = "petcare-shell-v3";
const ASSETS = ["./", "./index.html", "./manifest.json", "./css/base.css", "./css/components.css", "./css/layout.css", "./css/pages.css", "./css/responsive.css", "./css/style.css", "./js/care.js", "./js/dogs.js", "./js/main.js", "./js/services.js", "./js/storage.js", "./js/ui.js", "./icons/img-192x192.png", "./icons/img-512x512.png", "./icons/petcare.svg", "./css/accessibility.css", "./js/accessibility.js"];
self.addEventListener("install", event => event.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting())));
self.addEventListener("activate", event => event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE && (k.startsWith("petcare-") || k.startsWith("dog-app-cache-"))).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", event => {
    if (event.request.method !== "GET" || new URL(event.request.url).origin !== self.location.origin)
        return;
    if (event.request.mode === "navigate") {
        event.respondWith(fetch(event.request).catch(() => caches.match("./index.html")));
        return;
    }
    event.respondWith(caches.match(event.request).then(cached => cached || fetch(event.request)));
});
