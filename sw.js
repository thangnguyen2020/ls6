// Lưu app vào máy để mở được cả khi không có mạng.
// Mỗi lần thêm bài mới: thêm tên tệp vào FILES và tăng số phiên bản ở CACHE (v4 -> v5...).
var CACHE = "bong-ls6-v5";
var FILES = ["./", "./index.html", "./engine.js", "./manifest.webmanifest", "./icon-180.png", "./icon-192.png", "./icon-512.png",
  "./bai/danh-sach.js", 
  "./bai/bai-07.js", "./bai/bai-08.js", "./bai/bai-09.js", "./bai/bai-10.js", "./bai/bai-11.js", "./bai/bai-12.js", "./bai/bai-13.js", "./bai/bai-14.js", "./bai/bai-15.js", "./bai/bai-16.js", "./bai/bai-17.js", "./bai/bai-18.js", "./bai/bai-19.js", "./bai/bai-20.js", "./bai/on-tap-hk1.js"];
self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(FILES); }));
  self.skipWaiting();
});
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }));
  self.clients.claim();
});
self.addEventListener("fetch", function (e) {
  if (e.request.method !== "GET") return;
  e.respondWith(
    fetch(e.request).then(function (r) {
      if (r.ok && new URL(e.request.url).origin === location.origin) {
        var copy = r.clone();
        caches.open(CACHE).then(function (c) { c.put(e.request, copy); });
      }
      return r;
    }).catch(function () { return caches.match(e.request, { ignoreSearch: true }); })
  );
});
