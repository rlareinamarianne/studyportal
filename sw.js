const CACHE_NAME = 'study-platform-v20';
const CORE_ASSETS = [
  "./",
  "./index.html",
  "./404.html",
  "./chinese.html",
  "./chi_dictation.html",
  "./eng_dictation.html",
  "./eng.html",
  "./gs.html",
  "./math.html",
  "./putonghua.html",
  "./manifest.json",
  "./icon-192.png",
  "./icon-512.png",
  "./css/kid-touch.css",
  "./js/local-logger.js",
  "./js/state-migrator.js",
  "./js/grading-utils.js",
  "./js/content-governance.js",
  "./js/learning-engine.js",
  "./js/kid-ux.js",
  "./data/chi.js",
  "./data/chi_ex.js",
  "./data/chi_legacy.js",
  "./data/chi_gen.js",
  "./data/chi_p2.js",
  "./data/chi_qa.js",
  "./data/chi_tests_full.js",
  "./data/chi_z1_e1_full.js",
  "./data/chi_vocab_p1.js",
  "./data/chi_vocab_p2.js",
  "./data/chi_dictation.js",
  "./data/eng.js",
  "./data/eng_dictation.js",
  "./data/eng_ex.js",
  "./data/eng_gen.js",
  "./data/eng_legacy.js",
  "./data/gs.js",
  "./data/gs_assets.js",
  "./data/gs_ex.js",
  "./data/gs_gen.js",
  "./data/gs_legacy.js",
  "./data/math.js",
  "./data/math_ex_hk.js",
  "./data/math_ex_pep.js",
  "./data/math_gen.js",
  "./data/math_hk_p5a.js",
  "./data/math_p5b.js",
  "./data/math_p6a.js",
  "./data/math_p6b.js",
  "./data/math_presets.js",
  "./data/pth_oral.js",
  "./data/pth_written.js"
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.allSettled(CORE_ASSETS.map((url) => cache.add(url)))
    )
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  // 普通話本機音檔採按需快取（避免初次安裝預載 3.8MB；range 請求交由瀏覽器原生串流）
  if (url.pathname.includes('/audio/') && /\.mp3$/i.test(url.pathname)) {
    if (event.request.headers.get('range')) return;
    event.respondWith(
      caches.open(CACHE_NAME).then((cache) =>
        cache.match(event.request).then((cached) => {
          if (cached) return cached;
          return fetch(event.request).then((response) => {
            if (response && response.status === 200) {
              cache.put(event.request, response.clone());
            }
            return response;
          });
        })
      )
    );
    return;
  }

  // 靜態資源與題庫資料採 Stale-While-Revalidate（秒開＋背景靜默更新）
  if (
    url.pathname.includes('/data/') ||
    url.pathname.includes('/js/') ||
    url.pathname.includes('/css/') ||
    /\.(png|ico|json)$/.test(url.pathname)
  ) {
    event.respondWith(
      caches.open(CACHE_NAME).then((cache) =>
        cache.match(event.request).then((cached) => {
          const networkPromise = fetch(event.request)
            .then((response) => {
              if (response && response.status === 200) {
                cache.put(event.request, response.clone());
              }
              return response;
            })
            .catch(() => cached);
          return cached || networkPromise;
        })
      )
    );
    return;
  }

  // HTML 頁面採 2.5 秒逾時 Network-First，並提供安全離線兜底
  event.respondWith(
    Promise.race([
      fetch(event.request).then((response) => {
        if (response && response.status === 200) {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return response;
      }),
      new Promise((_, reject) => setTimeout(() => reject(new Error('network-timeout')), 2500))
    ]).catch(() =>
      caches.match(event.request).then((hit) => hit || caches.match('./index.html'))
    )
  );
});
