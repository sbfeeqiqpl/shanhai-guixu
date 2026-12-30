/* 山海归墟 PWA 离线缓存（自动生成，勿手改） */
const CACHE = 'shanhai-1798533497';
const PRECACHE = ["app_online.tar.gz", "cdn/0.9.3/cpython312/main.data", "cdn/0.9.3/cpython312/main.js", "cdn/0.9.3/cpython312/main.wasm", "cdn/0.9.3/cpythonrc.py", "cdn/0.9.3/empty.html", "cdn/0.9.3/empty.ogg", "cdn/0.9.3/pythons.js", "cdn/empty.html", "cdn/lib/dlfcn.js", "cdn/lib/index.html", "cdn/pythons.js", "cdn/vt.js", "cdn/vt/xterm-addon-image.js", "cdn/vt/xterm.css", "cdn/vt/xterm.js", "cdn/vtx.js", "favicon.png", "icon-180.png", "icon-192.png", "icon-512.png", "index.html"];

self.addEventListener('install', (e) => {
  e.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    // 逐个写入，避免个别文件拖死整个 install
    for (const url of PRECACHE) {
      try { await cache.add(new Request(url, { cache: 'reload' })); }
      catch (err) { console.warn('precache miss', url, err); }
    }
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const hit = await cache.match(e.request, { ignoreSearch: true });
    if (hit) return hit;
    try {
      const res = await fetch(e.request);
      if (res && res.ok && new URL(e.request.url).origin === location.origin) {
        cache.put(e.request, res.clone());
      }
      return res;
    } catch (err) {
      // 离线兜底：任何导航都回首页
      if (e.request.mode === 'navigate') {
        const index = await cache.match('index.html');
        if (index) return index;
      }
      throw err;
    }
  })());
});
