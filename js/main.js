(function () {
  const S = window.SITE;
  const $ = (s, r = document) => r.querySelector(s);
  const esc = (t) => String(t ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const showConcept = /concept/.test(location.search + location.hash); // 概念提案默认不公开展示
  const media = (src, label, cls = "") =>
    src ? `<img src="${esc(src)}" alt="${esc(label)}" loading="lazy" class="${cls}">`
        : `<div class="ph ${cls}">${esc(label)}</div>`;

  /* ---------- 绑定基础信息 ---------- */
  document.querySelectorAll("[data-bind]").forEach((el) => {
    const k = el.dataset.bind, v = S[k];
    if (el.tagName === "IMG") el.src = v; else el.textContent = v;
  });
  document.querySelectorAll("[data-bind-href=mailto]").forEach((a) => (a.href = "mailto:" + S.email));
  const mail = $("#mail"); mail.textContent = S.email; mail.href = "mailto:" + S.email;

  /* ---------- 关于我 ---------- */
  const A = S.about, hl = (t) => esc(t).replace(/(\d[\d.,]*\s?万\+|\d[\d.]*%)/g, '<span class="hl">$1</span>');
  $("#pfClaim").innerHTML = `${esc(A.claim[0])}<br><em>${esc(A.claim[1])}</em>`;
  $("#pfZh").textContent = A.zh;
  $("#pfBio").innerHTML = A.bio.map((t) => `<p>${hl(t)}</p>`).join("");
  $("#pfExp").innerHTML = A.experience.map((e) => `<li class="rv"><span class="tm mono">${esc(e.time)}</span>
      <div class="ti">${esc(e.title)}</div><div class="og">${esc(e.org)}</div><div class="ln">${esc(e.line)}</div>
      <div class="tg">${e.tags.map(esc).join(" · ")}</div></li>`).join("");
  $("#pfEdu").innerHTML = A.education.map((e) => `<li><span class="tm mono">${esc(e.time)}</span><b>${esc(e.school)}</b><span>${esc(e.degree)}</span></li>`).join("");
  $("#pfHl").innerHTML = A.highlights.map((h) => `<li><b>${esc(h.big)}</b><span>${esc(h.text)}</span></li>`).join("");
  const chips = (a) => a.map((x) => `<span>${esc(x)}</span>`).join("");
  $("#pfFocus").innerHTML = chips(A.focus); $("#pfSkills").innerHTML = chips(A.skills); $("#pfTools").innerHTML = chips(A.tools);

  /* ---------- 洞洞板目录 ---------- */
  const list = S.projects.filter((p) => !p.concept || showConcept);
  const L = S.legend;
  const kinds = { key: "Key Tag", frame: "Clear Frame", id: "ID Card", oval: "Oval Tag", note: "Note Tag", mail: "Airmail" };
  const pend = S.board.filter((b) => !b.concept || showConcept);
  $("#legend").innerHTML = `
    <div><div class="t">${esc(L.title)}</div><div class="sub">${esc(L.sub)}</div></div>
    <div><h4>Board Legend</h4><ul>${pend.map((b) => `<li><span><b>${b.no}</b>${kinds[b.kind]}</span><span>${esc(b.title)}</span></li>`).join("")}</ul></div>
    <div><h4>Object Interface</h4><ul><li><span>→ Hover</span><span>晃一晃</span></li><li><span>→ Click</span><span>打开板块</span></li></ul></div>
    <div class="claim">${L.claim.join("<br>")}</div>`;
  const keySvg = `<svg class="key" viewBox="0 0 40 110" aria-hidden="true"><defs><linearGradient id="kg" x1="0" x2="1"><stop offset="0" stop-color="#9aa2b4"/><stop offset=".5" stop-color="#eef1f6"/><stop offset="1" stop-color="#9aa2b4"/></linearGradient></defs><circle cx="20" cy="18" r="15" fill="url(#kg)"/><circle cx="20" cy="14" r="5" fill="#06225F"/><path d="M15 32h10v60l-5 8-5-8z" fill="url(#kg)"/><path d="M25 62h7v6h-7zM25 74h5v6h-5z" fill="url(#kg)"/></svg>`;
  const head = (b) => `<div class="no">${b.no}</div><div class="tt">${esc(b.title)}</div><div class="zh">${esc(b.zh)}</div>`;
  const obj = {
    key: (b) => `<div class="ring"></div>${keySvg}<div class="obj">${head(b)}<div class="go">→</div></div>`,
    frame: (b) => `<div class="ring"></div><div class="clip2"></div><div class="obj"><div class="inner">${head(b)}
        ${b.img ? `<img class="cover" src="${esc(b.img)}" alt="" loading="lazy">` : ""}
        <ul>${(b.list || []).map((x, i) => `<li><b>0${i + 1}</b>${esc(x)}</li>`).join("")}</ul></div></div>`,
    id: (b) => `<div class="ring"></div><div class="strap"></div><div class="obj"><div class="inner"><div class="mini">L</div>
        <div>${head(b)}</div><div class="row2"><span>${esc(b.sub || "")}</span><span>→</span></div></div></div>`,
    oval: (b) => `<div class="ring"></div><div class="obj">${head(b)}<div class="chips">${(b.chips || []).map((c) => `<span>${esc(c)}</span>`).join("")}</div><div class="go" style="margin-top:10px">→</div></div>`,
    note: (b) => `<div class="ring"></div><div class="obj">${head(b)}<div>个人概念提案<br>非官方</div><div class="bc"></div></div>`,
    mail: (b) => `<div class="ring"></div><div class="obj"><div class="inner"><div class="stamp">✦</div>${head(b)}<div class="ln">${esc(S.email)}</div></div></div>`,
  };
  $("#pegs").innerHTML = pend.map((b) => `<a class="pend k-${b.kind}" href="${b.href}" aria-label="${esc(b.no + " " + b.title + " " + b.zh)}">${obj[b.kind](b)}</a>`).join("");
  if (!matchMedia("(hover:hover)").matches) $("#boardHint").textContent = "点一下 · 晃一晃再打开";
  const swing = (el) => { el.classList.remove("swing"); void el.offsetWidth; el.classList.add("swing"); };
  document.querySelectorAll(".pend").forEach((el) => {
    el.addEventListener("mouseenter", () => swing(el));
    el.addEventListener("animationend", () => el.classList.remove("swing"));
    // 触屏：先晃一下再跳转
    el.addEventListener("click", (e) => {
      if (matchMedia("(hover:hover)").matches) return;
      e.preventDefault(); swing(el);
      setTimeout(() => { const t = $(el.getAttribute("href")); if (t) t.scrollIntoView({ behavior: "smooth" }); }, 380);
    });
  });

  /* ---------- 项目区块（COMI 用滚动影片，其余用通用版式） ---------- */
  $("#cases").innerHTML = list.filter((p) => p.id !== "comi").map((p) => `
    <section class="case" id="${p.id}">
      <div class="top">
        <div class="eyebrow">( ${p.no} )</div>
        <div>
          <h3 class="rv">${esc(p.title)}</h3>
          <p class="ln rv">${esc(p.line)}</p>
          <div class="tags rv">${p.tags.map((t) => `<span>${esc(t)}</span>`).join("")}</div>
          ${p.concept ? '<span class="concept">个人概念提案 · 非华硕官方</span>' : ""}
        </div>
      </div>
      <div class="media rv">
        ${media(p.cover, p.title + " · 主图")}
        <div style="display:grid;gap:16px">${media(null, "细节图 1")}${media(null, "细节图 2")}</div>
      </div>
    </section>`).join("");

  /* ---------- 大数字 ---------- */
  $("#stats").innerHTML = S.stats.map((s, i) => `
    <div class="stat rv"><div class="v mono"><span data-i="${i}">0</span><small>${esc(s.suffix)}</small></div>
    <div class="lb">${esc(s.label)}</div><div class="nt">${esc(s.note)}</div></div>`).join("");

  /* ---------- 小电脑 → 全屏放映 ---------- */
  // 手机和平板用 720p 轻量版视频（约为原来的三分之一大小），加载更快
  const small = matchMedia("(max-width: 1366px) and (pointer: coarse)").matches;
  if (small) ["#mini", "#big"].forEach((id) => { const v = $(id); v.src = "media/comi-film-720.mp4"; v.load(); });
  const mini = $("#mini"), big = $("#big"), th = $("#theater"), box = $("#thBox"), screenEl = $("#screen");
  const rectOf = (el) => { const r = el.getBoundingClientRect(); return { left: r.left, top: r.top, width: r.width, height: r.height }; };
  const fullRect = () => {
    const vw = innerWidth, vh = innerHeight, w = Math.min(vw, vh * 16 / 9), h = w * 9 / 16;
    return { left: (vw - w) / 2, top: (vh - h) / 2, width: w, height: h };
  };
  function openTheater() {
    const from = rectOf(screenEl);
    th.classList.add("on"); th.setAttribute("aria-hidden", "false");
    // 必须在点击的同一时刻调用 play()，iOS 才允许带声音播放
    big.muted = false;
    if (big.readyState === 0) big.load();
    const p = big.play();
    if (p) p.catch(() => { big.muted = true; big.play().catch(() => {}); });
    if (window.gsap) {
      gsap.set(box, { ...from, borderRadius: 10 });
      gsap.to(box, { ...fullRect(), borderRadius: 0, duration: 0.85, ease: "expo.inOut" });
      gsap.to(".th-bg", { opacity: 1, duration: 0.6 });
      gsap.to(".th-close", { opacity: 1, duration: 0.4, delay: 0.6 });
    } else Object.assign(box.style, Object.fromEntries(Object.entries(fullRect()).map(([k, v]) => [k, v + "px"])));
    document.documentElement.style.overflow = "hidden";
  }
  function closeTheater() {
    big.pause();
    const done = () => { th.classList.remove("on"); th.setAttribute("aria-hidden", "true"); document.documentElement.style.overflow = ""; };
    if (window.gsap) {
      gsap.to(".th-close", { opacity: 0, duration: 0.2 });
      gsap.to(".th-bg", { opacity: 0, duration: 0.6, delay: 0.2 });
      gsap.to(box, { ...rectOf(screenEl), borderRadius: 10, duration: 0.75, ease: "expo.inOut", onComplete: done });
    } else done();
  }
  screenEl.addEventListener("click", openTheater);
  $("#playBtn").addEventListener("click", openTheater);
  $("#thClose").addEventListener("click", closeTheater);
  $(".th-bg").addEventListener("click", closeTheater);
  addEventListener("keydown", (e) => { if (e.key === "Escape" && th.classList.contains("on")) closeTheater(); });
  addEventListener("resize", () => { if (th.classList.contains("on") && window.gsap) gsap.set(box, fullRect()); });
  // 小屏幕进入视口时静音循环预览
  new IntersectionObserver(([en]) => (en.isIntersecting ? mini.play().catch(() => {}) : mini.pause()), { threshold: 0.3 }).observe(screenEl);

  /* ---------- 离线缓存（需在 https 或 localhost 下生效） ---------- */
  if ("serviceWorker" in navigator && location.protocol !== "file:") navigator.serviceWorker.register("sw.js").catch(() => {});

  /* ---------- 动效 ---------- */
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!window.gsap || reduce) {
    document.querySelectorAll(".rv").forEach((e) => { e.style.opacity = 1; e.style.transform = "none"; });
    S.stats.forEach((s, i) => ($(`[data-i="${i}"]`).textContent = fmt(s.value, s.decimals)));
    return;
  }
  gsap.registerPlugin(ScrollTrigger);

  // 桌面端平滑滚动；触屏保留原生惯性
  if (window.Lenis && matchMedia("(hover:hover) and (pointer:fine)").matches) {
    const lenis = new Lenis({ lerp: 0.1 });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    document.querySelectorAll('a[href^="#"]').forEach((a) =>
      a.addEventListener("click", (e) => { const t = $(a.getAttribute("href")); if (t) { e.preventDefault(); lenis.scrollTo(t); } }));
  }

  // 大字名入场
  gsap.from(".hero .giant", { yPercent: 40, opacity: 0, duration: 1.4, ease: "expo.out", delay: 0.15 });

  // 段落逐词浮现
  gsap.from([".pf-claim", ".pf-zh", ".pf-bio"], { opacity: 0, y: 40, duration: 1.1, stagger: 0.1, ease: "expo.out", scrollTrigger: { trigger: ".profile", start: "top 75%" } });

  // 通用浮现
  gsap.utils.toArray(".rv").forEach((el) =>
    gsap.to(el, { opacity: 1, y: 0, duration: 1, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 88%" } }));
  // 挂件逐个"挂上"洞洞板
  gsap.from(".pend", { y: -70, rotation: () => gsap.utils.random(-14, 14), opacity: 0, duration: 1.3, ease: "elastic.out(1,0.45)",
    stagger: 0.09, scrollTrigger: { trigger: ".pegs", start: "top 78%" } });
  gsap.from(".legend", { x: -30, opacity: 0, duration: 1, ease: "expo.out", scrollTrigger: { trigger: ".pegs", start: "top 78%" } });

  const hdr = $(".hdr");
  // 离开首屏后页眉加底色，避免压字
  ScrollTrigger.create({ trigger: ".hero", start: "bottom 60px", onEnter: () => hdr.classList.add("scrolled"), onLeaveBack: () => hdr.classList.remove("scrolled") });
  // 页眉在深蓝区块上变白
  [".stats"].forEach((sel) => ScrollTrigger.create({ trigger: sel, start: "top 40px", end: "bottom 40px",
    onToggle: (st) => hdr.classList.toggle("on-dark", st.isActive) }));

  // 小电脑入场：显示器和机箱依次落位
  gsap.from(".monitor", { y: 60, opacity: 0, duration: 1.2, ease: "expo.out", scrollTrigger: { trigger: ".rig", start: "top 80%" } });
  gsap.from(".tower", { y: 80, opacity: 0, duration: 1.2, delay: 0.12, ease: "expo.out", scrollTrigger: { trigger: ".rig", start: "top 80%" } });

  // 大数字滚动计数
  S.stats.forEach((s, i) => {
    const el = $(`[data-i="${i}"]`), o = { v: 0 };
    gsap.to(o, { v: s.value, duration: 1.8, ease: "expo.out",
      scrollTrigger: { trigger: el, start: "top 85%" },
      onUpdate: () => (el.textContent = fmt(o.v, s.decimals)) });
  });

  function fmt(v, d = 0) { return d ? v.toFixed(d) : Math.round(v).toLocaleString("en-US"); }
  window.fmt = fmt;

})();
