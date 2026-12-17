/* 面试演示模式
   键盘：← → / 空格 / PageUp PageDown 翻页，1–9 跳页，N 讲稿，F 全屏
   触屏（iPad）：左右滑动翻页；点屏幕左侧 25% 上一页、右侧 25% 下一页 */
(function () {
  const S = window.SITE;
  const esc = (t) => String(t ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const media = (src, label) => (src ? `<img src="${esc(src)}" alt="${esc(label)}">` : `<div class="ph">${esc(label)}</div>`);
  const pts = (a) => (a && a.length ? `<ul class="pts">${a.map((x) => `<li class="on-in d2">${esc(x)}</li>`).join("")}</ul>` : "");
  const head = (s) => `<div class="k"><div class="eyebrow on-in">${esc(s.kicker || "")}</div></div>`;

  const R = {
    cover: () => `<section class="slide s-cover">
        <div class="k eyebrow on-in">Portfolio · ${esc(S.role)}</div>
        <div class="giant on-in d1">Leona <em>Liu</em></div>
        <div class="meta on-in d2"><span>${esc(S.nameZh)} · ${esc(S.city)}</span><span><b>${esc(S.presentFor || "")}</b></span></div>
      </section>`,
    statement: (s) => `<section class="slide">${head(s)}
        <h2 class="on-in d1">${esc(s.title)}</h2><p class="b on-in d2">${esc(s.body)}</p></section>`,
    story: (s) => `<section class="slide dark">${head(s)}
        <div class="cols"><div><h2 class="on-in d1">${esc(s.title)}</h2>${pts(s.points)}</div>
        <div class="media on-in d3">${media(s.image, "自己电脑的照片（可选）")}</div></div></section>`,
    video: (s) => `<section class="slide s-video" data-video>
        <video src="${esc(s.src)}" poster="${esc(s.poster || "")}" muted playsinline loop preload="auto"></video>
        <div class="ov"><div class="eyebrow" style="color:var(--pink)">${esc(s.kicker)}</div><h2>${esc(s.title)}</h2></div>
        <button class="snd">声音 OFF</button></section>`,
    case: (s) => `<section class="slide">${head(s)}
        <div class="cols"><div><h2 class="on-in d1">${esc(s.title)}</h2>${pts(s.points)}</div>
        <div class="media on-in d3">${media(s.image, s.kicker + " · 主图")}</div></div></section>`,
    stats: (s) => `<section class="slide dark" data-stats>${head(s)}
        <h2 class="on-in d1">${esc(s.title)}</h2>
        <div class="sg">${S.stats.map((x, i) => `<div class="on-in d2"><div class="v mono"><span data-v="${x.value}" data-d="${x.decimals || 0}">0</span><small>${esc(x.suffix)}</small></div><div class="lb">${esc(x.label)}</div></div>`).join("")}</div></section>`,
    grid: (s) => `<section class="slide">${head(s)}
        <h2 class="on-in d1">${esc(s.title)}</h2>
        <div class="ig on-in d2">${(s.images || []).map((m, i) => media(m, "作品图 " + (i + 1))).join("")}</div></section>`,
    proposal: (s) => `<section class="slide s-proposal">${head(s)}
        <div class="cols"><div><h2 class="on-in d1">${esc(s.title)}</h2><div class="sub on-in d2">${esc(s.subtitle || "")}</div>
        <span class="tag on-in d2">个人概念提案 · 非官方</span></div>
        <div class="media on-in d3">${media(s.image, "主 KV")}</div></div></section>`,
    end: (s) => `<section class="slide dark s-end">
        <div class="k eyebrow">Thank you</div><h2 class="on-in">${esc(s.title)}</h2>
        <div class="mail on-in d1"><span>${esc(S.email)}</span><span>Leona Liu · ${esc(S.nameZh)}</span></div></section>`,
  };

  // 触屏设备（iPad / 手机）换成 720p 轻量版视频
  if (matchMedia("(pointer: coarse)").matches) S.slides.forEach((s) => { if (s.src) s.src = s.src.replace("comi-film.mp4", "comi-film-720.mp4"); });
  const deck = document.getElementById("deck");
  // hidden: true 的页面暂不显示（保留结构，改回 false 即恢复）
  const SL = S.slides.filter((s) => !s.hidden);
  deck.innerHTML = SL.map((s) => (R[s.type] || R.statement)(s)).join("");
  const slides = [...deck.children];
  const num = document.getElementById("num"), prog = document.getElementById("prog");
  const notes = document.getElementById("notes"), notesText = document.getElementById("notesText");
  let cur = -1;

  function go(i) {
    i = Math.max(0, Math.min(slides.length - 1, i));
    if (i === cur) return;
    if (cur >= 0) { slides[cur].classList.remove("on"); const v = slides[cur].querySelector("video"); if (v) v.pause(); }
    cur = i;
    const el = slides[i]; el.classList.add("on");
    document.body.classList.toggle("on-dark", el.classList.contains("dark") || el.classList.contains("s-video"));
    num.textContent = String(i + 1).padStart(2, "0") + " / " + String(slides.length).padStart(2, "0");
    prog.style.width = ((i + 1) / slides.length) * 100 + "%";
    notesText.textContent = SL[i].notes || "（这一页没有讲稿）";
    const v = el.querySelector("video"); if (v) { v.currentTime = 0; v.play().then(() => el.classList.add("playing")).catch(() => {}); }
    if (el.hasAttribute("data-stats")) countUp(el);
    history.replaceState(null, "", "#" + (i + 1));
    poke();
  }
  function countUp(el) {
    el.querySelectorAll("[data-v]").forEach((n) => {
      const to = +n.dataset.v, d = +n.dataset.d, t0 = performance.now(), dur = 1600;
      const f = (t) => { const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 4);
        n.textContent = d ? (to * e).toFixed(d) : Math.round(to * e).toLocaleString("en-US"); if (k < 1) requestAnimationFrame(f); };
      requestAnimationFrame(f);
    });
  }

  // 声音按钮
  deck.addEventListener("click", (e) => {
    const b = e.target.closest(".snd"); if (!b) return;
    e.stopPropagation();
    const v = b.parentElement.querySelector("video"); v.muted = !v.muted; b.textContent = v.muted ? "声音 OFF" : "声音 ON"; v.play().catch(() => {});
  });

  // 键盘
  addEventListener("keydown", (e) => {
    if (["ArrowRight", "ArrowDown", "PageDown", " "].includes(e.key)) { e.preventDefault(); go(cur + 1); }
    else if (["ArrowLeft", "ArrowUp", "PageUp"].includes(e.key)) { e.preventDefault(); go(cur - 1); }
    else if (e.key === "Home") go(0);
    else if (e.key === "End") go(slides.length - 1);
    else if (/^[1-9]$/.test(e.key)) go(+e.key - 1);
    else if (e.key.toLowerCase() === "n") toggleNotes();
    else if (e.key.toLowerCase() === "f") full();
  });

  // 触屏：滑动 + 边缘点击
  let sx = 0, sy = 0, st = 0;
  addEventListener("touchstart", (e) => { const t = e.touches[0]; sx = t.clientX; sy = t.clientY; st = Date.now(); }, { passive: true });
  addEventListener("touchend", (e) => {
    const t = e.changedTouches[0], dx = t.clientX - sx, dy = t.clientY - sy;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.3) go(cur + (dx < 0 ? 1 : -1));
  }, { passive: true });
  deck.addEventListener("click", (e) => {
    if (e.target.closest("button,a")) return;
    const x = e.clientX / innerWidth;
    if (x > 0.75) go(cur + 1); else if (x < 0.25) go(cur - 1);
    else poke();
  });

  function toggleNotes() { notes.classList.toggle("on"); }
  function full() {
    const d = document.documentElement;
    if (document.fullscreenElement || document.webkitFullscreenElement) (document.exitFullscreen || document.webkitExitFullscreen).call(document);
    else (d.requestFullscreen || d.webkitRequestFullscreen || (() => {})).call(d);
  }
  document.getElementById("bNotes").onclick = toggleNotes;
  document.getElementById("bFull").onclick = full;

  // 控制条 3 秒无操作自动隐藏
  const ui = document.getElementById("ui"); let ht;
  function poke() { ui.classList.remove("hide"); clearTimeout(ht); ht = setTimeout(() => ui.classList.add("hide"), 3000); }
  addEventListener("mousemove", poke);

  if ("serviceWorker" in navigator && location.protocol !== "file:") navigator.serviceWorker.register("sw.js").catch(() => {});
  addEventListener("hashchange", () => go((parseInt(location.hash.slice(1)) || 1) - 1));
  go((parseInt(location.hash.slice(1)) || 1) - 1);
})();
