// Lưu app vào máy để mở được cả khi không có mạng.
// Mỗi lần thêm bài mới: thêm tên tệp vào FILES và tăng số phiên bản ở CACHE (v2 -> v3...).
var CACHE = "bong-ls6-v2";
var FILES = ["./", "./index.html", "./engine.js", "./manifest.webmanifest", "./icon-180.png", "./icon-192.png", "./icon-512.png",
  "./bai/danh-sach.js", "./bai/bai-08.js", "./bai/bai-09.js", "./bai/bai-10.js"];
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
