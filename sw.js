// مطلوب عشان Chrome يسمح بتثبيت الأبلكيشن
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
