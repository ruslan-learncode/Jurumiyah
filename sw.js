/* Service worker Modul Al-Ajrumiyyah: aplikasi tetap bisa dibuka tanpa internet.
   Halaman utama diambil dari jaringan lebih dulu (agar pembaruan langsung terlihat),
   lalu memakai salinan tersimpan saat offline. Ganti VERSION untuk membersihkan cache lama. */
const VERSION = 'ajrumiyyah-v2';
const PRECACHE = [
  '/',
  '/favicon.svg',
  '/manifest.webmanifest',
  '/icons/icon-192.png',
  '/icons/icon-512.png',
  '/js/data-materi.js',
  '/js/data-latihan.js',
  '/js/data-ustadz.js',
  '/js/app.js'
];
const CDN_HOSTS = ['fonts.googleapis.com', 'fonts.gstatic.com', 'cdn.jsdelivr.net'];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(VERSION).then(cache => cache.addAll(PRECACHE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(key => key !== VERSION).map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return; // chatbot (POST) tidak pernah disimpan
  const url = new URL(request.url);

  if (request.mode === 'navigate'){
    event.respondWith(
      fetch(request)
        .then(response => {
          if (response.ok){
            const copy = response.clone();
            caches.open(VERSION).then(cache => cache.put('/', copy));
          }
          return response;
        })
        .catch(() => caches.match('/'))
    );
    return;
  }

  const sameOrigin = url.origin === self.location.origin;
  if ((sameOrigin && !url.pathname.startsWith('/api/')) || CDN_HOSTS.includes(url.hostname)){
    // Simpan-lalu-perbarui: tampil cepat dari cache, diperbarui di belakang layar.
    event.respondWith(
      caches.open(VERSION).then(cache =>
        cache.match(request).then(cached => {
          const network = fetch(request)
            .then(response => {
              if (response.ok || response.type === 'opaque') cache.put(request, response.clone());
              return response;
            })
            // Saat offline, pakai salinan berkas yang sama walau penanda versinya (?v=) berbeda.
            .catch(() => cached || cache.match(request, { ignoreSearch:true }));
          return cached || network;
        })
      )
    );
  }
});
