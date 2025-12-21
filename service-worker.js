const CACHE_NAME = "openbeatster-cache-v1";

const assetsToCache = [
  "/",
  "/index.html",
  "/config.js",
  "/public/main.js",
  "/public/manifest.json",
  "/public/style.css",
  "https://sdk.scdn.co/spotify-player.js"
];

self.addEventListener("install", (event) => {
    console.log("Service Worker: Installing...");
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => {
            return cache.addAll(assetsToCache);
        })
    );
});

self.addEventListener("activate", (event) => {
    console.log("Service Worker: Activating...");
    event.waitUntil(
        caches.keys().then((cacheNames) => {
            return Promise.all(
                cacheNames.map((cacheName) => {
                    if (cacheName !== CACHE_NAME) {
                        return caches.delete(cacheName);
                    }
                })
            );
        })
    );
});