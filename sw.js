/* Service worker minimal agar Tech Adventure bisa dipasang sebagai aplikasi. Tidak menyimpan cache, jadi pembaruan game selalu langsung terbaca. */
self.addEventListener('install',function(){self.skipWaiting();});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim());});
self.addEventListener('fetch',function(){});
