// Este archivo implementa el Service Worker para permitir el funcionamiento offline de la aplicación.
// Maneja la caché de los recursos y las solicitudes de red.

const CACHE_NAME = 'parametric-pwa-v1';
const urlsToCache = [
    '/',
    '/index.html',
    '/css/styles.css',
    '/js/app.js',
    '/js/plot.js',
    '/js/report.js',
    '/js/sw-registration.js',
    '/js/libs/math.min.js',
    '/js/libs/plotly.min.js',
    '/js/libs/katex.min.js',
    '/js/libs/jspdf.min.js',
    '/manifest.json',
];

// Instalación del Service Worker
self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then((cache) => {
                return cache.addAll(urlsToCache);
            })
    );
});

// Activación del Service Worker
self.addEventListener('activate', (event) => {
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

// Manejo de solicitudes de red
self.addEventListener('fetch', (event) => {
    event.respondWith(
        caches.match(event.request)
            .then((response) => {
                // Si hay una respuesta en caché, la devuelve
                if (response) {
                    return response;
                }
                // Si no, realiza la solicitud de red
                return fetch(event.request);
            })
    );
});