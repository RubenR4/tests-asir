const CACHE = 'tests-asir-20261213-aso135-v216';
const HOME = new URL('./index.html', self.registration.scope).href;
const ASSETS = ['./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    const response = await fetch(HOME, {cache:'reload'});
    if (!response.ok) throw new Error('No se pudo actualizar index.html');
    await cache.put(HOME, response);
    await Promise.allSettled(ASSETS.map(path => cache.add(new Request(new URL(path,self.registration.scope),{cache:'reload'}))));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', event => event.waitUntil((async () => {
  const keys = await caches.keys();
  await Promise.all(keys.filter(key => key.startsWith('tests-asir-') && key !== CACHE).map(key => caches.delete(key)));
  await self.clients.claim();
})()));
self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET' || !req.url.startsWith(self.registration.scope)) return;
  const url = new URL(req.url);
  const navigation = req.mode === 'navigate' || url.pathname === new URL(HOME).pathname;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const response = await fetch(req, {cache:'no-cache'});
      if (response.ok) await cache.put(navigation ? HOME : req, response.clone());
      return response;
    } catch (error) {
      const saved = await cache.match(navigation ? HOME : req);
      if (saved) return saved;
      throw error;
    }
  })());
});
