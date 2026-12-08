/* Caretline Typing Lab — Offline-ready Service Worker (Network-first for app updates, instant offline fallback) */
const SHELL_CACHE = 'caretline-shell-v5';
const FONT_CACHE = 'caretline-fonts-v1';

const APP_SHELL = [
  './',
  './index.html',
  './manifest.webmanifest',
  './css/styles.css',
  './assets/icon.svg',
  './assets/icon-180.png',
  './assets/icon-192.png',
  './assets/icon-512.png',
  './assets/icon-maskable-512.png',
  './js/core.js',
  './js/logos.js',
  './js/lang.js',
  './js/keyboard.js',
  './js/mkeyboard.js',
  './js/fx.js',
  './js/typer.js',
  './js/practice.js',
  './js/code.js',
  './js/syllabus.js',
  './js/syllabus2.js',
  './js/academy.js',
  './js/rain.js',
  './js/layout.js',
  './js/offline.js',
  './js/app.js'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(SHELL_CACHE)
      .then(cache => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys
          .filter(k => k !== SHELL_CACHE && k !== FONT_CACHE)
          .map(k => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', event => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return;

  // Cache-first for Google Fonts so custom typography also works offline
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    event.respondWith(
      caches.open(FONT_CACHE).then(cache =>
        cache.match(req).then(cached => {
          const network = fetch(req).then(res => {
            if (res && (res.ok || res.type === 'opaque')) cache.put(req, res.clone());
            return res;
          }).catch(() => cached || new Response('', { status: 204 }));
          return cached || network;
        })
      )
    );
    return;
  }

  if (url.origin !== self.location.origin) return;

  // Navigation requests: network-first so deployed GitHub Pages fixes appear immediately, with offline fallback
  if (req.mode === 'navigate') {
    event.respondWith(
      caches.open(SHELL_CACHE).then(cache =>
        fetch(req).then(res => {
          if (res && res.ok) cache.put('./index.html', res.clone());
          return res;
        }).catch(() => cache.match('./index.html'))
      )
    );
    return;
  }

  // Static icon assets: cache-first
  if (/\.(?:png|svg|ico)$/i.test(url.pathname)) {
    event.respondWith(
      caches.open(SHELL_CACHE).then(cache =>
        cache.match(req, { ignoreSearch: true }).then(cached =>
          cached || fetch(req).then(res => {
            if (res && res.ok) cache.put(req, res.clone());
            return res;
          })
        )
      )
    );
    return;
  }

  // HTML/CSS/JS/Manifest: network-first when online (fresh deploys immediately), instant cache fallback offline
  event.respondWith(
    caches.open(SHELL_CACHE).then(cache =>
      fetch(req).then(res => {
        if (res && res.ok) cache.put(req, res.clone());
        return res;
      }).catch(() => cache.match(req, { ignoreSearch: true }).then(c => c || Response.error()))
    )
  );
});
