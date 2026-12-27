const CACHE_NAME = 'study-platform-v7';
const CORE_ASSETS = [
  "./",
  "./index.html",
  "./chinese.html",
  "./chi_dictation.html",
  "./eng_dictation.html",
  "./eng.html",
  "./gs.html",
  "./math.html",
  "./manifest.json",
  "./icon-192.png",
  "./icon-512.png",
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
  "./data/math_gen.js"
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

  event.respondWith(
    fetch(event.request)
      .then((response) => {
        if (response && response.status === 200) {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return response;
      })
      .catch(() => caches.match(event.request))
  );
});
