const V = 'heirloom-d29e7b23d5', G = 'heirloom-';
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(['./', 'manifest.json', 'icon180.png', 'icon512.png'].map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith(G) && x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim())));
// Opens from the copy on the device, so it works with no connection. A new version is used the next time you open it.
self.addEventListener('fetch', e => { if (e.request.method === 'GET') e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request))); });
