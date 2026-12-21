/* Service worker minimal agar aplikasi bisa dipasang (PWA). Tidak menyimpan cache:
   semua data tetap diambil langsung dari Apps Script supaya selalu terbaru. */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function () { /* biarkan browser menangani */ });
