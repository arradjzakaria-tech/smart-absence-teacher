// صفحة الاختيار فقط؛ لكل تطبيق عامله الخاص في مجلده. يحفظ الصفحة ليفتح دون إنترنت، ويحدّثه حين تتوفر الشبكة
const C = 'sa-home-22.5', F = ['./', 'icon.svg', 'logo.png'];
self.addEventListener('install', (e) => e.waitUntil(caches.open(C).then((c) => c.addAll(F)).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x.startsWith('sa-home-') && x !== C).map((x) => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin || /^(teacher|admin|branch|files)\//.test(e.request.url.slice(self.registration.scope.length))) return;
  e.respondWith(caches.open(C).then(async (c) => {
    const k = e.request.mode === 'navigate' ? './' : e.request, old = await c.match(k);
    const net = fetch(e.request).then((r) => { if (r.ok) c.put(k, r.clone()); return r; });
    if (old) { e.waitUntil(net.catch(() => {})); return old; } return net;
  }));
});
