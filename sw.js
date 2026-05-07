// sw.js
const CACHE_NAME = '6-months-anniversary-v2';
const ASSETS_TO_CACHE = [
    '/',
    '/index.html',
    '/style.css',
    '/script.js',
    '/config.json',
    '/secrets.js',
    '/images/IMG_7920.JPG',
    '/images/IMG_7921.JPG',
    '/images/IMG_7922.JPG',
    '/images/IMG_7923.JPG',
    '/images/IMG_E8307.JPG',
    '/images/IMG_E8308.JPG',
    '/images/IMG_E8309.JPG',
    '/images/IMG_E8310.JPG',
    '/images/IMG_E8311.JPG',
    '/images/IMG_E8312.JPG'
];

self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => {
            return cache.addAll(ASSETS_TO_CACHE);
        })
    );
});

self.addEventListener('fetch', (event) => {
    event.respondWith(
        caches.match(event.request).then((response) => {
            return response || fetch(event.request);
        })
    );
});
