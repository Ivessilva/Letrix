/* Letrix: funciona sem internet depois da primeira visita.
   Páginas: busca na rede primeiro e usa a cópia guardada só sem internet, para nunca prender uma versão velha.
   Arquivos do próprio site, fontes e bibliotecas: usa a cópia guardada e atualiza em segundo plano.
   Contas (Supabase) nunca passam pelo cache. */
const CACHE = 'letrix-v1';
const CORE = ['./', 'index.html', 'privacidade.html', 'termos.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.hostname.endsWith('supabase.co')) return;
  const cacheable = url.origin === location.origin || /(^|\.)(gstatic|googleapis)\.com$|jsdelivr\.net$/.test(url.hostname);
  if (!cacheable) return;

  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).then(res => {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(req, copy));
      return res;
    }).catch(() => caches.match(req).then(r => r || caches.match('./'))));
    return;
  }

  e.respondWith(caches.match(req).then(hit => {
    const net = fetch(req).then(res => {
      if (res && (res.ok || res.type === 'opaque')) {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(req, copy));
      }
      return res;
    }).catch(() => hit);
    return hit || net;
  }));
});
