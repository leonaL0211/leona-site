/* 离线缓存：首次在线打开后，整站（含视频）存进设备，断网也能演示。
   改了内容后把 VERSION 加 1，设备会自动更新缓存。 */
const VERSION = "leona-v48";
const FILES = [
  "./", "index.html", "manifest.webmanifest",
  "css/base.css", "css/site.css",
  "js/content.js", "js/lanyard.js", "js/main.js",
  "vendor/gsap.min.js", "vendor/ScrollTrigger.min.js", "vendor/lenis.min.js",
  "css/fonts.css", "fonts/instrument-sans-latin-wght-normal.woff2", "fonts/instrument-sans-latin-ext-wght-normal.woff2", "fonts/instrument-sans-latin-wght-italic.woff2",
  /*NOTO*/"fonts/noto/noto-sans-sc-22-wght-normal.woff2", "fonts/noto/noto-sans-sc-28-wght-normal.woff2", "fonts/noto/noto-sans-sc-63-wght-normal.woff2", "fonts/noto/noto-sans-sc-74-wght-normal.woff2", "fonts/noto/noto-sans-sc-87-wght-normal.woff2", "fonts/noto/noto-sans-sc-88-wght-normal.woff2", "fonts/noto/noto-sans-sc-90-wght-normal.woff2", "fonts/noto/noto-sans-sc-99-wght-normal.woff2", "fonts/noto/noto-sans-sc-101-wght-normal.woff2", "fonts/noto/noto-sans-sc-102-wght-normal.woff2", "fonts/noto/noto-sans-sc-103-wght-normal.woff2", "fonts/noto/noto-sans-sc-104-wght-normal.woff2", "fonts/noto/noto-sans-sc-105-wght-normal.woff2", "fonts/noto/noto-sans-sc-106-wght-normal.woff2", "fonts/noto/noto-sans-sc-107-wght-normal.woff2", "fonts/noto/noto-sans-sc-108-wght-normal.woff2", "fonts/noto/noto-sans-sc-109-wght-normal.woff2", "fonts/noto/noto-sans-sc-110-wght-normal.woff2", "fonts/noto/noto-sans-sc-111-wght-normal.woff2", "fonts/noto/noto-sans-sc-112-wght-normal.woff2", "fonts/noto/noto-sans-sc-113-wght-normal.woff2", "fonts/noto/noto-sans-sc-114-wght-normal.woff2", "fonts/noto/noto-sans-sc-115-wght-normal.woff2", "fonts/noto/noto-sans-sc-116-wght-normal.woff2", "fonts/noto/noto-sans-sc-117-wght-normal.woff2", "fonts/noto/noto-sans-sc-118-wght-normal.woff2", "fonts/noto/noto-sans-sc-119-wght-normal.woff2", "fonts/noto/noto-sans-sc-latin-wght-normal.woff2"/*END*/,
  "media/portrait-hd.webp", "media/about-photo.jpg", "media/comi-film-poster.jpg", "media/comi-layers.jpg",
  "media/icon-192.png", "media/icon-512.png",
  /*PARROTS*/"media/parrots/id-lvdou.webp", "media/parrots/id-tangyuan.webp", "media/parrots/id-moli.webp", "media/parrots/home-1.webp", "media/parrots/home-2.webp", "media/parrots/home-3.webp", "media/parrots/room-bath.webp", "media/parrots/room-kitchen.webp", "media/parrots/room-bed.webp", "media/parrots/poem-1.webp", "media/parrots/poem-2.webp", "media/parrots/poem-3.webp", "media/parrots/night-1.webp", "media/parrots/night-2.webp", "media/parrots/night-3.webp", "media/parrots/parfum-1.webp", "media/parrots/parfum-2.webp", "media/parrots/parfum-3.webp", "media/parrots/cover-night.webp", "media/comi/mascot.webp", "media/coco/hero.webp", "media/wechat-qr.webp", "media/xhs-qr.webp", "media/comi/ui-welcome-light.webp", "media/comi/ui-welcome-dark.webp", "media/comi/ui-menu-light.webp", "media/comi/ui-menu-dark.webp", "media/comi/ui-aboutme-light.webp", "media/comi/ui-aboutme-dark.webp",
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
  // 视频一律直连网络，不经过缓存：iOS Safari 对 Service Worker 返回的视频分段兼容性差，会导致无法播放
  if (req.destination === "video" || req.destination === "audio" || /\.(mp4|mov|webm)(\?|$)/.test(req.url) || req.headers.get("range")) return;
  e.respondWith(caches.match(req, { ignoreSearch: true }).then((hit) => hit || fetch(req).then((res) => {
    if (res.ok && new URL(req.url).origin === location.origin) { const cp = res.clone(); caches.open(VERSION).then((c) => c.put(req, cp)); }
    return res;
  }).catch(() => caches.match("index.html"))));
});
