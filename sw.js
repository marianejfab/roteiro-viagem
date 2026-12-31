// Service worker do SLOWJET.
// Guarda a "casca" do app para ele abrir rápido e até sem internet.
// Mapas, passeios e rotas continuam vindo da internet (não são guardados).
const CACHE = 'meu-roteiro-v14';
const SHELL = [
  './',
  './index.html',
  './manifest.webmanifest',
  './logo.png',
  './vendor/supabase.js',
  './icons/icon-192.png',
  './icons/icon-512.png',
  'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css',
  'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // A página em si: tenta a internet primeiro (para pegar a versão nova), senão usa a guardada.
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req).then(r => { if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put('./index.html', copy)); } return r; })
        .catch(() => caches.match('./index.html'))
    );
    return;
  }
  // Arquivos da casca (ícones, Leaflet): usa o guardado, senão busca.
  if (url.origin === location.origin || url.hostname === 'cdnjs.cloudflare.com') {
    e.respondWith(caches.match(req).then(hit => hit || fetch(req)));
  }
  // Todo o resto (mapas, passeios, rotas, metrô) vai direto para a internet.
});
