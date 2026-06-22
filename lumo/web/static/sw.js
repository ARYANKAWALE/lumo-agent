// Lumo Remote — Service Worker v2 (no caching, just let the browser handle everything)
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', () => self.clients.claim());
self.addEventListener('fetch', () => {}); // Never intercept — let everything go to network
