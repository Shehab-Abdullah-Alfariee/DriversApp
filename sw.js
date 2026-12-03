const CACHE_NAME = 'dar-emdad-app-v22';
const ASSETS_TO_CACHE = [
    './',
    './index.html',
    './manifest.json',
    './dar-alshai.jpg'
];

self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => {
            return cache.addAll(ASSETS_TO_CACHE);
        })
    );
    self.skipWaiting();
});

self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys().then((cacheNames) => {
            return Promise.all(
                cacheNames.map((cache) => {
                    if (cache !== CACHE_NAME) {
                        return caches.delete(cache);
                    }
                })
            );
        }).then(() => self.clients.claim())
    );
});

self.addEventListener('fetch', (event) => {
    if (event.request.method !== 'GET') return;

    const url = new URL(event.request.url);
    if (url.origin !== location.origin) return;

    event.respondWith(
        fetch(event.request)
            .then((networkResponse) => {
                if (networkResponse && networkResponse.status === 200 && networkResponse.type === 'basic') {
                    const responseToCache = networkResponse.clone();
                    caches.open(CACHE_NAME).then((cache) => {
                        cache.put(event.request, responseToCache);
                    });
                }
                return networkResponse;
            })
            .catch(() => caches.match(event.request))
    );
});
```[cite: 12]

#### 2. جزء التحديث التلقائي والإشعار العربي/الإنجليزي في `index.html` و`DriverApp.html`
أضف هذا التنسيق وهذا الجزء في قسم المرفقات داخل `index.html` و`DriverApp.html`:

```css
    .update-banner-en {
      display: block;
      margin-top: 4px;
      direction: ltr;
      text-align: left;
      font-size: 12px;
      font-weight: bold;
      color: var(--success-text);
    }
