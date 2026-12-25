// يحفظ التطبيق على الهاتف ليفتح دون إنترنت، ويحدّثه حين تتوفر الشبكة
const C = 'sa-teacher-21.11', F = ['./', 'manifest.webmanifest', 'icon.svg', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', (e) => e.waitUntil(caches.open(C).then((c) => c.addAll(F)).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x.startsWith('sa-teacher-') && x !== C).map((x) => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin || e.request.url.startsWith(self.registration.scope + 'branch/')) return;
  e.respondWith(caches.open(C).then(async (c) => {
    const k = e.request.mode === 'navigate' ? './' : e.request, old = await c.match(k);
    const net = fetch(e.request).then((r) => { if (r.ok) c.put(k, r.clone()); return r; });
    if (old) { e.waitUntil(net.catch(() => {})); return old; } return net;
  }));
});
