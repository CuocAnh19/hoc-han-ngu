// Lưu app vào bộ nhớ máy để dùng offline. Đổi VERSION mỗi khi cập nhật app.
const VERSION = "hhn-v3";
const SHELL = [
  "./", "./index.html", "./data.js", "./data/dict.js", "./data/radicals.js", "./data/examples.js",
  "./lib/hanzi-writer.min.js", "./manifest.json", "./icons/icon-180.png", "./icons/icon-192.png",
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

// Nét chữ: lấy từ bộ nhớ nếu có, không thì tải rồi lưu lại.
// Phần còn lại: ưu tiên bản mới trên mạng, mất mạng thì dùng bản đã lưu.
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return;
  if (url.pathname.includes("/strokes/")) {
    e.respondWith(caches.open(VERSION).then(async c => {
      const hit = await c.match(e.request);
      if (hit) return hit;
      const res = await fetch(e.request);
      if (res.ok) c.put(e.request, res.clone());
      return res;
    }));
    return;
  }
  e.respondWith(fetch(e.request).then(res => {
    if (res.ok) caches.open(VERSION).then(c => c.put(e.request, res.clone()));
    return res;
  }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
