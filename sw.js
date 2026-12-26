/* Swole se mudó a https://swole-app.github.io/swole/
   Este archivo reemplaza al de la app vieja en los celulares que la tenían instalada: borra sus copias, se desinstala y recarga.
   Solo toca las cajas de Swole: las otras páginas de laburodigital.github.io comparten este almacenamiento. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (/^swole-(v\d+|img-\d+)$/.test(k)) await caches.delete(k);
    await self.clients.claim();
    const abiertas = await self.clients.matchAll({ type: 'window' });
    await self.registration.unregister();
    for (const c of abiertas) c.navigate(c.url).catch(() => {});
  })());
});
