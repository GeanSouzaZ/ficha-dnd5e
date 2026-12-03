// Guarda a ficha no aparelho para abrir sem internet.
// Ao publicar uma versão nova, troque o número abaixo para os celulares baixarem a atualização.
const CACHE = 'ficha-dnd5e-202612031425';
const FILES = ['./', './index.html', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png'];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

// Usa a cópia guardada na hora e busca a versão nova em segundo plano
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET' || new URL(event.request.url).origin !== location.origin) return;
  event.respondWith(caches.open(CACHE).then(async cache => {
    const cached = await cache.match(event.request, { ignoreSearch: true });
    const network = fetch(event.request).then(resp => {
      if (resp && resp.ok) cache.put(event.request, resp.clone());
      return resp;
    }).catch(() => cached);
    return cached || network;
  }));
});
