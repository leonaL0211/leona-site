/* 离线缓存：首次在线打开后，整站（含视频）存进设备，断网也能演示。
   改了内容后把 VERSION 加 1，设备会自动更新缓存。 */
const VERSION = "leona-v7";
const FILES = [
  "./", "index.html", "present.html", "manifest.webmanifest",
  "css/base.css", "css/site.css", "css/present.css",
  "js/content.js", "js/lanyard.js", "js/main.js", "js/present.js",
  "vendor/gsap.min.js", "vendor/ScrollTrigger.min.js", "vendor/lenis.min.js",
  "css/fonts.css", "fonts/instrument-sans-latin-wght-normal.woff2", "fonts/instrument-sans-latin-ext-wght-normal.woff2", "fonts/instrument-sans-latin-wght-italic.woff2",
  /*NOTO*/"fonts/noto/noto-sans-sc-22-wght-normal.woff2", "fonts/noto/noto-sans-sc-63-wght-normal.woff2", "fonts/noto/noto-sans-sc-87-wght-normal.woff2", "fonts/noto/noto-sans-sc-90-wght-normal.woff2", "fonts/noto/noto-sans-sc-101-wght-normal.woff2", "fonts/noto/noto-sans-sc-102-wght-normal.woff2", "fonts/noto/noto-sans-sc-103-wght-normal.woff2", "fonts/noto/noto-sans-sc-104-wght-normal.woff2", "fonts/noto/noto-sans-sc-105-wght-normal.woff2", "fonts/noto/noto-sans-sc-106-wght-normal.woff2", "fonts/noto/noto-sans-sc-107-wght-normal.woff2", "fonts/noto/noto-sans-sc-108-wght-normal.woff2", "fonts/noto/noto-sans-sc-109-wght-normal.woff2", "fonts/noto/noto-sans-sc-110-wght-normal.woff2", "fonts/noto/noto-sans-sc-111-wght-normal.woff2", "fonts/noto/noto-sans-sc-112-wght-normal.woff2", "fonts/noto/noto-sans-sc-113-wght-normal.woff2", "fonts/noto/noto-sans-sc-114-wght-normal.woff2", "fonts/noto/noto-sans-sc-115-wght-normal.woff2", "fonts/noto/noto-sans-sc-116-wght-normal.woff2", "fonts/noto/noto-sans-sc-117-wght-normal.woff2", "fonts/noto/noto-sans-sc-118-wght-normal.woff2", "fonts/noto/noto-sans-sc-119-wght-normal.woff2", "fonts/noto/noto-sans-sc-latin-wght-normal.woff2"/*END*/,
  "media/portrait.jpg", "media/comi-film.mp4", "media/comi-film-poster.jpg", "media/comi-layers.jpg",
  "media/icon-192.png", "media/icon-512.png",
];
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== VERSION).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  // 视频需要支持 Range 请求（Safari 必需），从缓存切片返回
  if (req.headers.get("range")) { e.respondWith(rangeResponse(req)); return; }
  e.respondWith(caches.match(req, { ignoreSearch: true }).then((hit) => hit || fetch(req).then((res) => {
    if (res.ok && new URL(req.url).origin === location.origin) { const cp = res.clone(); caches.open(VERSION).then((c) => c.put(req, cp)); }
    return res;
  }).catch(() => caches.match("index.html"))));
});
async function rangeResponse(req) {
  const hit = await caches.match(req.url, { ignoreSearch: true });
  if (!hit) return fetch(req);
  const buf = await hit.arrayBuffer();
  const m = /bytes=(\d*)-(\d*)/.exec(req.headers.get("range"));
  const start = m && m[1] ? +m[1] : 0, end = m && m[2] ? +m[2] : buf.byteLength - 1;
  return new Response(buf.slice(start, end + 1), { status: 206, headers: {
    "Content-Type": hit.headers.get("Content-Type") || "video/mp4",
    "Content-Range": `bytes ${start}-${end}/${buf.byteLength}`, "Content-Length": String(end - start + 1), "Accept-Ranges": "bytes" } });
}
