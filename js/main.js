(function () {
  const S = window.SITE;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (t) => String(t ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const media = (src, label, cls = "") =>
    src ? `<img src="${esc(src)}" alt="${esc(label)}" loading="lazy" class="${cls}">`
        : `<div class="ph ${cls}">${esc(label)}</div>`;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hasGsap = !!window.gsap && !reduce;
  const fmt = (v, d = 0) => (d ? v.toFixed(d) : Math.round(v).toLocaleString("en-US"));

  /* ---------- 绑定基础信息 ---------- */
  $$("[data-bind]").forEach((el) => {
    const v = S[el.dataset.bind];
    if (el.tagName === "IMG") el.src = v; else el.textContent = v;
  });
  $$("[data-bind-href=mailto]").forEach((a) => (a.href = "mailto:" + S.email));

  /* ---------- 01 About Me（一页式简历） ---------- */
  const A = S.about, hl = (t) => esc(t).replace(/(\d[\d.,]*\s?万\+|\d[\d.]*%)/g, '<span class="hl">$1</span>');
  $("#pfClaim").innerHTML = `${esc(A.claim[0])}<br>${esc(A.claim[1])}`;
  $("#pfZh").textContent = A.zh;
  $("#pfBio").innerHTML = A.bio.map((t) => `<p>${hl(t)}</p>`).join("");
  $("#pfExp").innerHTML = A.experience.map((e) => `<li><div class="r1"><b>${esc(e.title)}</b><span class="tm mono">${esc(e.time)}</span></div>
      <div class="og">${esc(e.org)}</div><div class="ln">${esc(e.line)}</div></li>`).join("");
  $("#pfEdu").innerHTML = A.education.map((e) => `<li><span class="tm mono">${esc(e.time)}</span><b>${esc(e.school)}</b><span>${esc(e.degree)}</span></li>`).join("");
  $("#pfHl").innerHTML = A.highlights.map((h) => `<li><b>${esc(h.big)}</b><span>${esc(h.text)}</span></li>`).join("");
  const lis = (a) => a.map((x) => `<li>${esc(x)}</li>`).join("");
  $("#pfFocus").innerHTML = A.focus.map((x) => `<span>${esc(x)}</span>`).join("");
  $("#pfSkills").innerHTML = lis(A.skills); $("#pfTools").innerHTML = lis(A.tools);

  /* ---------- 03 / 04 项目区块 ---------- */
  /* ---------- 04 插画：入口吊牌 → 介绍 → 作品，全程点击，不滚动 ---------- */
  const AR = S.art, P = AR.parrots, isTouch = !matchMedia("(hover:hover)").matches;
  const pillImg = (e) => e.thumb ? `<span class="pill-img"><img src="${esc(e.thumb)}" alt="" loading="lazy"></span>`
    : `<span class="pill-img pill-ph"><i class="mono">${e.no}</i><em>整理中</em></span>`;
  $("#artPills").innerHTML = AR.entries.map((e) => `
    <button class="pill" data-go="${e.id}" aria-label="${esc(e.no + " " + e.title)}">
      ${pillImg(e)}<span class="pill-no mono">${e.no}</span><b>${esc(e.title)}</b><span class="pill-k">${esc(e.kind)}</span>
    </button>`).join("");

  const galleries = {}; // 每个板块自己的作品序列，给大图浏览用
  const accHTML = (id, series) => { const g = (galleries[id] = []); return series.map((s, si) => `
    <div class="acc-it${si === 0 ? " on" : ""}${s.wide ? " wide" : ""}" data-si="${si}" tabindex="0" role="button" aria-expanded="${si === 0}" aria-label="${esc(s.en + " " + s.zh)}">
      <img class="acc-bg" src="${esc(s.images[0].src)}" alt="" loading="lazy">
      <div class="acc-lab"><span class="mono">${String(si + 1).padStart(2, "0")}</span><b>${esc(s.en)}</b><span class="zh">${esc(s.zh)}</span></div>
      <div class="acc-open">
        <div class="acc-imgs">${s.images.map((im) => { g.push(im); return `
          <button class="acc-img" data-set="${id}" data-gi="${g.length - 1}" aria-label="放大查看 ${esc(im.cap)}"><img src="${esc(im.src)}" alt="${esc(im.cap)}" loading="lazy"></button>`; }).join("")}</div>
        <div class="acc-cap"><span class="mono">${String(si + 1).padStart(2, "0")} / ${String(series.length).padStart(2, "0")}</span>
          <b>${esc(s.en)} · ${esc(s.zh)}</b><span>${esc(s.desc)}</span></div>
      </div>
    </div>`).join(""); };

  const introHTML = (e, d) => {
    const facts = (d.facts || []).map((f) => (typeof f === "string" ? { big: "", text: f } : f));
    const factsHTML = facts.length
      ? `<ul class="ad-facts${facts[0].big ? "" : " plain"}">${facts.map((f) => `<li>${f.big ? `<b>${esc(f.big)}</b>` : ""}<span>${esc(f.text)}</span></li>`).join("")}</ul>`
      : "";
    const title = d.title2 ? `${esc(d.title2[0])}<br><em>${esc(d.title2[1])}</em>` : esc(d.title);
    const n = (d.series || []).reduce((a, s) => a + s.images.length, 0);
    const cta = e.ready ? `<button class="ad-cta" data-works>看作品 · ${n} 张 <span>→</span></button>`
      : `<span class="ad-cta off">作品整理中</span>`;
    return `<div class="ad-intro">
      <div class="ad-pill">${pillImg(e)}</div>
      <div class="ad-tx">
        <div class="eyebrow">( ${esc(e.no)} · ${esc(e.kind)}${d.year ? " · " + esc(d.year) : ""} )</div>
        <h3>${title}</h3>
        <div class="ad-en">${esc(d.en || e.en)}</div>
        <p class="ln">${esc(d.line)}</p>
        ${factsHTML}
        ${cta}
      </div></div>`;
  };
  const worksHTML = (e, d) => `<div class="ad-works" hidden>
        <div class="aw-head"><button class="aw-back" data-intro>← 介绍</button>
          <b>${esc(e.title)}</b><span class="eyebrow">${isTouch ? "点一条展开 · 点图放大" : "光标移上去展开 · 点图放大"}</span></div>
        <div class="acc">${accHTML(e.id, d.series)}</div></div>`;
  $("#artDetail").innerHTML = AR.entries.map((e) => {
    const d = e.id === "parrots" ? { ...P, title2: P.title } : AR[e.id];
    return `
    <div class="ad-one" data-id="${e.id}" hidden>
      ${introHTML(e, d)}
      ${e.ready && d.series ? worksHTML(e, d) : ""}
    </div>`; }).join("");
  const gallery = galleries.parrots;

  // 视图切换：入口 / 某个板块的介绍 / 作品
  const artEntries = $("#artEntries"), artDetail = $("#artDetail"), artBack = $("#artBack");
  const fadeIn = (el) => { if (hasGsap) gsap.fromTo(el, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.5, ease: "expo.out", clearProps: "transform" }); };
  const artShow = (id, works) => {
    if (!id) {
      artDetail.hidden = true; artEntries.hidden = false; artBack.hidden = true; fadeIn(artEntries);
      if (hasGsap) gsap.fromTo(".pill", { y: -40, rotation: () => gsap.utils.random(-6, 6), opacity: 0 },
        { y: 0, rotation: 0, opacity: 1, duration: 0.9, ease: "elastic.out(1,0.6)", stagger: 0.07 });
      return;
    }
    artEntries.hidden = true; artDetail.hidden = false; artBack.hidden = false;
    $$(".ad-one", artDetail).forEach((x) => (x.hidden = x.dataset.id !== id));
    const one = $(`.ad-one[data-id="${id}"]`, artDetail), w = $(".ad-works", one), intro = $(".ad-intro", one);
    if (w) w.hidden = !works;
    intro.hidden = !!works;
    fadeIn(works ? w : intro);
  };
  $$(".pill").forEach((b) => b.addEventListener("click", () => artShow(b.dataset.go)));
  artBack.addEventListener("click", () => artShow(null));
  $$("[data-works]").forEach((b) => b.addEventListener("click", () => artShow(b.closest(".ad-one").dataset.id, true)));
  $$("[data-intro]").forEach((b) => b.addEventListener("click", () => artShow(b.closest(".ad-one").dataset.id)));
  const artReset = () => { artDetail.hidden = true; artEntries.hidden = false; artBack.hidden = true; };

  // 手风琴：桌面光标移上去展开，触屏点一下展开
  const accItems = $$(".acc-it");
  const openAcc = (el) => {
    if (el.classList.contains("on")) return;
    accItems.forEach((x) => { const on = x === el; x.classList.toggle("on", on); x.setAttribute("aria-expanded", on); });
  };
  accItems.forEach((el) => {
    if (!isTouch) el.addEventListener("mouseenter", () => openAcc(el));
    el.addEventListener("click", (e) => { if (!el.classList.contains("on")) { e.preventDefault(); e.stopPropagation(); openAcc(el); } });
    el.addEventListener("keydown", (e) => { if ((e.key === "Enter" || e.key === " ") && e.target === el) { e.preventDefault(); openAcc(el); } });
  });

  /* ---------- 章节翻页（COMI 与 Brand Cases 共用）：底部导航 + ← → 键，一页一屏 ---------- */
  const makeChapters = (root, labels, onGo) => {
    const chs = $$(".cm-ch", root), n = chs.length, chipsEl = $(".cm-chips", root);
    chipsEl.innerHTML = labels.map((c, i) => `<button data-go="${i}"${i === 0 ? ' class="on"' : ""}><span class="mono">0${i + 1}</span>${esc(c)}</button>`).join("");
    const chips = $$("button", chipsEl), prev = $(".cm-arr:not(.next)", root), next = $(".cm-arr.next", root), cnt = $(".cm-count", root);
    let cur = 0;
    const go = (i, instant) => {
      i = Math.max(0, Math.min(n - 1, i));
      const from = cur; cur = i;
      chs.forEach((el, k) => { el.classList.toggle("on", k === i); el.hidden = k !== i; });
      chips.forEach((b, k) => b.classList.toggle("on", k === i));
      cnt.textContent = `${String(i + 1).padStart(2, "0")} / ${String(n).padStart(2, "0")}`;
      prev.disabled = i === 0;
      next.disabled = i === n - 1; next.textContent = i === n - 1 ? "完" : `${labels[i + 1]} →`;
      const el = chs[i]; el.scrollTop = 0;
      if (hasGsap && !instant && from !== i) {
        const dir = i > from ? 1 : -1;
        gsap.fromTo(el, { opacity: 0, x: 40 * dir }, { opacity: 1, x: 0, duration: 0.55, ease: "expo.out", clearProps: "transform" });
        gsap.fromTo(el.querySelectorAll(".cm-card,.cm-flow li,.cm-phone,.cm-sig li,.cm-state,.cm-evi,.vc-a,.vc-emo figure,.vc-series figure,.vc-stk figure,.vc-flow li,.vc-acct,.vc-steps li,.br-work .cm-card,.br-flow li,.br-pages figure,.br-chats figure,.br-diy figure,.br-hand,.br-post,.br-tuts figure,.br-slot,.br-sum"), { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.6, ease: "expo.out", stagger: 0.04, delay: 0.08, clearProps: "transform" });
      }
      if (onGo) onGo(i, el, instant);
    };
    chips.forEach((b) => b.addEventListener("click", () => go(+b.dataset.go)));
    prev.addEventListener("click", () => go(cur - 1));
    next.addEventListener("click", () => go(cur + 1));
    addEventListener("keydown", (e) => {
      if (root.hidden || $(".cm-stage", root).closest("[hidden]") || $("#theater").classList.contains("on") || $("#lb").classList.contains("on")) return;
      if (e.key === "ArrowRight") { e.preventDefault(); go(cur + 1); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); go(cur - 1); }
    });
    go(0, true);
    return { go };
  };

  /* ---------- 02 COMI：八个章节，底部导航点过去，不滚动 ---------- */
  const C = S.comi;
  const badge = { done: ["已实现", "b-done"], designed: ["已设计", "b-des"], explore: ["探索中", "b-exp"] };
  const bdg = (s) => `<span class="cm-b ${badge[s][1]}">${badge[s][0]}</span>`;
  const cmHead = (no, k, h, s) => `<div class="cm-head"><div class="eyebrow">( ${no} · ${esc(k)} )${s ? " " + bdg(s) : ""}</div><h3>${h}</h3></div>`;
  const U = C.ui, PET = C.pet, W = C.why, M = C.memory, T = C.test;
  const chapterHTML = [
    // 01 样子
    `<section class="cm-ch cm-ui" data-ch="1">
      <div class="cm-ui-tx">
        ${cmHead("01", "产品界面", `COMI 的<em>样子</em>`)}
        <p class="cm-lead">${esc(U.line)}</p>
        <div class="cm-theme" role="group" aria-label="切换主题"><button class="on" data-theme="light">☀ 浅色</button><button data-theme="dark">☾ 深色</button></div>
      </div>
      <div class="cm-phones">${U.screens.map((s) => `<figure class="cm-phone"><div class="scr"><img src="media/comi/ui-${s.k}-light.webp" data-k="${s.k}" alt="COMI ${esc(s.cap)}" loading="lazy"></div><figcaption>${esc(s.cap)}</figcaption></figure>`).join("")}</div>
    </section>`,
    // 02 桌宠
    `<section class="cm-ch cm-pet" data-ch="2">
      ${cmHead("02", "桌面陪伴", `不用 loading，<br>用<em>身体语言</em>。`, "explore")}
      <div class="cm-states">${PET.states.map((s) => `<figure class="cm-state">
        <img src="media/comi/pet-${s.gif}.gif" alt="COMI ${esc(s.now)}" loading="lazy">
        <figcaption><b>${esc(s.k)}</b><span><s>${esc(s.old)}</s> → ${esc(s.now)}</span></figcaption></figure>`).join("")}</div>
      <div class="cm-idle"><span class="eyebrow">随机动作轮换</span>${PET.idle.map((g) => `<img src="media/comi/pet-${g}.gif" alt="" loading="lazy">`).join("")}<span class="cm-src">基于开源项目 Clawd on desk 的形态探索</span></div>
    </section>`,
    // 03 问题
    `<section class="cm-ch cm-why" data-ch="3">
      ${cmHead("03", "为什么做 COMI", `AI 会完成任务，<br>如何才能<em>持续理解</em>一个人？`)}
      <div class="cm-cards three">${W.cards.map((c, i) => `<div class="cm-card"><span class="mono">0${i + 1}</span><b>${esc(c.k)}</b><p>${esc(c.t)}</p></div>`).join("")}</div>
      <p class="cm-quote">${esc(W.principle)}</p>
    </section>`,
    // 04 能力
    `<section class="cm-ch cm-feat" data-ch="4">
      ${cmHead("04", "核心功能", `三项已实现，<br><em>一个在路上。</em>`)}
      <div class="cm-cards four">${C.features.map((f, i) => `<div class="cm-card${f.s === "explore" ? " ghost" : ""}">
        <div class="cm-row"><span class="mono">0${i + 1}</span>${bdg(f.s)}</div><b>${esc(f.t)}</b><p>${esc(f.d)}</p></div>`).join("")}</div>
    </section>`,
    // 05 记忆
    `<section class="cm-ch cm-mem" data-ch="5">
      ${cmHead("05", "记忆如何形成", `不只保存对话，<br>而是判断<em>什么值得记住。</em>`, "done")}
      <ol class="cm-flow">${M.steps.map((s, i) => `<li${i >= 4 ? ' class="hot"' : ""}><span class="mono">0${i + 1}</span>${esc(s)}</li>`).join("")}</ol>
      <div class="cm-cards three">${M.actions.map((a) => `<div class="cm-card act"><b>${esc(a.k)}</b><p>${esc(a.t)}</p></div>`).join("")}</div>
    </section>`,
    // 06 测试
    `<section class="cm-ch cm-test" data-ch="6">
      <div class="cm-test-top">
        ${cmHead("06", "用户测试 · N=4", `用户要的不是更多功能，<br>而是<em>可以延续的关系。</em>`)}
        <ul class="cm-sig">${T.signals.map((s) => `<li><b class="mono">${esc(s.big)}</b><span>${esc(s.t)}</span></li>`).join("")}</ul>
      </div>
      <div class="cm-who">${T.who.map((w) => `<span>${esc(w)}</span>`).join("")}</div>
      <div class="cm-ev">${T.evidence.map((e, i) => `<figure class="cm-evi">
        <button class="cm-shot" data-ev="${i}" aria-label="放大查看原始对话"><img src="media/comi/ev-${e.img}.webp" alt="用户测试原始对话：${esc(e.k)}" loading="lazy"></button>
        <figcaption><b>${esc(e.k)}</b><p>${esc(e.t)}</p></figcaption></figure>`).join("")}</div>
    </section>`,
    // 07 决策
    `<section class="cm-ch cm-dec" data-ch="7">
      ${cmHead("07", "产品决策日志", `三个决策，<br><em>都是减法。</em>`)}
      <div class="cm-cards three">${C.decisions.map((d, i) => `<div class="cm-card">
        <div class="cm-row"><span class="mono">决策 0${i + 1}</span></div><b><em class="cm-verb">${esc(d.k)}</em>${esc(d.t)}</b>
        <div class="cm-ft"><span><i>原来</i>${esc(d.from)}</span><span><i>现在</i>${esc(d.to)}</span></div></div>`).join("")}</div>
      <p class="cm-quote">${esc(C.principle)}</p>
      <div class="cm-end"><div class="cm-stack"><span class="eyebrow">一个人 × 一套 AI 工具链</span>${C.stack.map((t) => `<i>${esc(t)}</i>`).join("")}</div>
        <a class="cm-more" href="${esc(C.site)}" target="_blank" rel="noopener">完整产品作品集 ↗</a></div>
    </section>`,
  ].join("");
  $("#cmStage").insertAdjacentHTML("beforeend", chapterHTML);
  const cmCh = makeChapters($("#m-comi"), C.chapters, (i) => { const mini = $("#mini"); if (i === 0 && !$("#m-comi").hidden) mini.play().catch(() => {}); else mini.pause(); });
  // 浅色 / 深色界面切换
  $$(".cm-theme button").forEach((b) => b.addEventListener("click", () => {
    const t = b.dataset.theme;
    $$(".cm-theme button").forEach((x) => x.classList.toggle("on", x === b));
    $(".cm-ui").classList.toggle("dark", t === "dark");
    $$(".cm-phone img").forEach((im) => (im.src = `media/comi/ui-${im.dataset.k}-${t}.webp`));
  }));

  /* ---------- 05 名片：翻面 · 复制邮箱 · 存进通讯录 ---------- */
  const bcCard = $("#bcCard");
  bcCard.addEventListener("click", () => bcCard.classList.toggle("flipped"));
  // 鼠标悬停时名片轻微倾斜（只在有鼠标的设备）
  if (matchMedia("(hover:hover) and (pointer:fine)").matches) {
    const stage = $(".bc-stage");
    stage.addEventListener("pointermove", (e) => {
      const r = bcCard.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      bcCard.style.setProperty("--rx", (-y * 8).toFixed(2) + "deg");
      bcCard.style.setProperty("--ry", (x * 10).toFixed(2) + "deg");
    });
    stage.addEventListener("pointerleave", () => { bcCard.style.setProperty("--rx", "0deg"); bcCard.style.setProperty("--ry", "0deg"); });
  }
  const bcCopyTx = $("#bcCopyTx");
  $("#bcCopy").addEventListener("click", async () => {
    let ok = false;
    try { await navigator.clipboard.writeText(S.email); ok = true; } catch (e) {
      const t = document.createElement("textarea"); t.value = S.email; t.setAttribute("readonly", "");
      t.style.cssText = "position:fixed;opacity:0"; document.body.appendChild(t); t.select();
      try { ok = document.execCommand("copy"); } catch (e2) {} t.remove();
    }
    bcCopyTx.textContent = ok ? "已复制 ✓" : S.email;
    setTimeout(() => (bcCopyTx.textContent = "复制邮箱"), 2200);
  });
  // WeChat 二维码：鼠标悬停 / 键盘聚焦显示（CSS），触屏点一下开关
  const wx = $("#bcWx"), wxBtn = wx.querySelector("button");
  wxBtn.addEventListener("click", (e) => { e.stopPropagation(); const o = wx.classList.toggle("open"); wxBtn.setAttribute("aria-expanded", o); });
  document.addEventListener("click", (e) => { if (!wx.contains(e.target)) { wx.classList.remove("open"); wxBtn.setAttribute("aria-expanded", "false"); } });
  // vCard：只放邮箱和网站，不放手机号
  $("#bcSave").addEventListener("click", () => {
    const v = ["BEGIN:VCARD", "VERSION:3.0", "N:Liu;Leona;;;", `FN:${S.name}（${S.nameZh}）`, `TITLE:${S.role}`,
      `EMAIL;TYPE=INTERNET:${S.email}`, "URL:https://www.leona-liu.com", `ADR;TYPE=WORK:;;;${S.city};;;China`,
      "NOTE:品牌视觉 · 内容 · AI 产品", "END:VCARD"].join("\r\n");
    const url = URL.createObjectURL(new Blob([v], { type: "text/vcard;charset=utf-8" }));
    const a = document.createElement("a"); a.href = url; a.download = "Leona-Liu.vcf";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
    $(".bc-stage").classList.add("taken");
  });
  // 打开浮窗时：名片从信封里抽出来
  const contactIn = () => {
    bcCard.classList.remove("flipped"); $(".bc-stage").classList.remove("taken"); wx.classList.remove("open");
    if (!hasGsap) return;
    gsap.fromTo(bcCard, { y: 120, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: "expo.out", delay: 0.15, clearProps: "transform,opacity" });
    gsap.fromTo(".bc-env", { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: "expo.out", clearProps: "transform,opacity" });
  };

  /* ---------- 03 Brand Cases · Vita Coco：六个章节 ---------- */
  const V = S.vitacoco, VO = V.overview, VS = V.system, VH = V.hit, VC = V.collab;
  const ci = (n) => `media/coco/${n}.webp`;
  const zoomBtn = (set, i, img, alt, cls = "") => `<button class="vc-zoom ${cls}" data-zset="${set}" data-zi="${i}" aria-label="放大查看：${esc(alt)}"><img src="${ci(img)}" alt="${esc(alt)}" loading="lazy"></button>`;
  const vcSets = {
    emo: V.ip.emo.map((e) => ({ src: ci(e.img), cap: `小椰子 · ${e.cap}` })),
    sys: [...VS.series.map((s) => ({ src: ci(s.img), cap: `职场人格测试 · ${s.k}` })), ...VS.stickers.map((s) => ({ src: ci(s.img), cap: `表情包 · ${s.k}` }))],
    prof: V.accounts.map((a) => ({ src: ci(a.prof), cap: `${a.name} · 小红书主页（截图时数据）` })),
    vid: [{ src: ci(VH.img), cap: "小号爆款笔记 · 同事请假 × 电脑密码" }, ...V.accounts[1].videos.map((v) => ({ src: ci(v), cap: "小号笔记 · 小椰子出镜" }))],
    cr: VC.cases.map((c) => ({ src: ci(c.img), cap: `创作者视角 · ${c.k}` })),
  };
  $("#vcStage").innerHTML = [
    // 01 概览
    `<section class="cm-ch vc-ov" data-ch="0">
      <div class="vc-ov-tx">
        <div class="eyebrow">( 01 · ${esc(VO.org)} )</div>
        <h3 class="vc-h">以内容运营为核心，<br>串联账号、IP、<em>数据</em><br>与品牌协作。</h3>
        <span class="vc-role">${esc(VO.role)}</span>
        <div class="vc-prac">${VO.practice.map((p, i) => `<div class="cm-card"><span class="mono">0${i + 1}</span><b>${esc(p.k)}</b><p>${esc(p.t)}</p></div>`).join("")}</div>
      </div>
      <figure class="vc-hero"><img src="${ci("hero")}" alt="Vita Coco 品牌 IP 小椰子" loading="lazy"><figcaption class="mono">小椰子 · Brand IP</figcaption></figure>
      <ol class="vc-flow">${VO.flow.map((f, i) => `<li><span class="mono">0${i + 1}</span><b>${esc(f.k)}</b><i>${esc(f.t)}</i></li>`).join("")}</ol>
    </section>`,
    // 02 小椰子
    `<section class="cm-ch vc-ip" data-ch="1">
      <div class="vc-ip-tx">
        ${cmHead("02", "品牌 IP", `让品牌有一张<br><em>会被记住的脸。</em>`)}
        <p class="vc-lead">${esc(V.ip.line)}</p>
      </div>
      <div class="vc-emo">${V.ip.emo.map((e, i) => `<figure>${zoomBtn("emo", i, e.img, e.cap)}<figcaption>${esc(e.cap)}</figcaption></figure>`).join("")}</div>
    </section>`,
    // 03 内容系统
    `<section class="cm-ch vc-sys" data-ch="2">
      ${cmHead("03", "IP 延展", `从一次创意，<br>到<em>可复用的内容资产。</em>`)}
      <div class="vc-sys-row">
        <div class="vc-col"><div class="vc-k"><b>01</b> 系列化内容 · 职场人格测试</div>
          <div class="vc-series">${VS.series.map((s, i) => `<figure>${zoomBtn("sys", i, s.img, s.k)}<figcaption>${esc(s.k)}</figcaption></figure>`).join("")}</div></div>
        <div class="vc-col"><div class="vc-k"><b>02</b> 情绪表达资产 · 表情包</div>
          <div class="vc-stk">${VS.stickers.map((s, i) => `<figure>${zoomBtn("sys", VS.series.length + i, s.img, s.k)}<figcaption>${esc(s.k)}</figcaption></figure>`).join("")}</div></div>
      </div>
    </section>`,
    // 04 爆款
    `<section class="cm-ch vc-hit" data-ch="3">
      <div class="vc-phone">${zoomBtn("vid", 0, VH.img, "小号爆款笔记截图")}</div>
      <div class="vc-hit-mid">
        ${cmHead("04", "小号内容突破", `从<em>打工人场景</em>切入。`)}
        <div class="vc-big">${VH.big.map((b) => `<div><b class="mono" data-vc="${b.v}">0</b><span>${esc(b.u + b.l)}</span></div>`).join("")}</div>
        <ul class="vc-small">${VH.small.map((s) => `<li><b class="mono">${esc(s.v)}</b><span>${esc(s.l)}</span></li>`).join("")}</ul>
        <p class="vc-src">${esc(VH.src)}</p>
      </div>
      <ol class="vc-steps"><li class="vc-k">我的贡献</li>${VH.steps.map((s, i) => `<li><span class="mono">0${i + 1}</span><b>${esc(s.k)}</b><p>${esc(s.t)}</p></li>`).join("")}</ol>
    </section>`,
    // 05 双账号
    `<section class="cm-ch vc-acc" data-ch="4">
      ${cmHead("05", "账号矩阵", `官方号承接品牌表达，<br>小号<em>验证内容方向。</em>`)}
      <div class="vc-accs">${V.accounts.map((a, ai) => `<div class="vc-acct${a.videos ? " sub" : ""}">
        <div class="vc-acct-tx"><span class="eyebrow">${esc(a.k)}</span>
          <figure class="vc-prof p${ai}">${zoomBtn("prof", ai, a.prof, a.name + " 小红书主页 · " + a.fans + " 粉丝 · " + a.likes + " 获赞与收藏")}</figure>
          <span class="vc-ar">${esc(a.role)}</span>
          <ul>${a.pts.map((p) => `<li>${esc(p)}</li>`).join("")}</ul></div>
        ${a.videos ? `<div class="vc-thumbs">${a.videos.map((v, i) => zoomBtn("vid", i + 1, v, "小号笔记截图")).join("")}</div>` : ""}
      </div>`).join("")}</div>
      <div class="vc-growth"><span class="vc-k">接手后小号整体表现 · 环比</span>${V.growth.map((g) => `<div><span>${esc(g.k)}</span><b class="mono">${esc(g.v)}</b><i class="mono">${esc(g.d)}</i></div>`).join("")}</div>
    </section>`,
    // 06 品牌协作
    `<section class="cm-ch vc-col3" data-ch="5">
      ${cmHead("06", "品牌协作", `从品牌需求，<br>走到<em>用户内容。</em>`)}
      <div class="vc-3">
        <div class="cm-card"><div class="vc-k"><b>01</b> 品牌方视角 · KOC / PR</div><p>${esc(VC.koc)}</p>
          <ol class="vc-chain">${VC.chain.map((c) => `<li>${esc(c)}</li>`).join("")}</ol></div>
        <div class="cm-card vc-cr"><div class="vc-k"><b>02</b> 创作者视角</div><p>${esc(VC.creator)}</p>
          <div class="vc-crs">${VC.cases.map((c, i) => `<figure>${zoomBtn("cr", i, c.img, c.k)}<figcaption><b>${esc(c.k)}</b><span>${esc(c.nums)}</span></figcaption></figure>`).join("")}</div></div>
        <div class="cm-card"><div class="vc-k"><b>03</b> 线下内容采集</div><p>${esc(VC.offline)}</p>
          <div class="vc-co mono">BUNDABERG<br>× VITA COCO</div></div>
      </div>
    </section>`,
  ].join("");
  // 数字滚动（爆款章节）
  const vcCount = () => $$("[data-vc]").forEach((el) => {
    const t = +el.dataset.vc;
    if (!hasGsap) { el.textContent = t.toFixed(2); return; }
    const o = { v: 0 }; gsap.to(o, { v: t, duration: 1.5, ease: "expo.out", delay: 0.2, onUpdate: () => (el.textContent = o.v.toFixed(2)) });
  });
  const vcCh = makeChapters($("#vcView"), V.chapters, (i) => { if (i === 3) vcCount(); });

  /* ---------- 03 Brand Cases · 圣培露（主导执行）/ 巴黎水（参与策划） ---------- */
  const bi = (n) => `media/brands/${n}.webp`;
  const brZoom = (set, i, img, alt) => `<button class="vc-zoom" data-zset="${set}" data-zi="${i}" aria-label="放大查看：${esc(alt)}"><img src="${bi(img)}" alt="${esc(alt)}" loading="lazy"></button>`;
  const SP = S.spellegrino, PR = S.perrier;
  vcSets.brief = SP.brief.pages.map((p) => ({ src: bi(p.img), cap: `圣培露 Brief · ${p.k}（独立撰写）` }));
  vcSets.chat = SP.chats.map((c) => ({ src: bi(c.img), cap: `达人沟通 · ${c.k}（已打码）` }));
  vcSets.diy = [{ src: bi("pr-lamp"), cap: "活动创意示意 · 圣诞系列（团队素材）" },
    ...PR.diy.map((d) => ({ src: bi(d.img), cap: `DIY 样品展示 · ${d.k}（团队素材）` })),
    { src: bi("pr-hand"), cap: "DIY 样品展示 · 瓶身花环实物（团队素材）" }];
  vcSets.launch = [{ src: bi(PR.launch.post.img), cap: `${PR.launch.post.k}（品牌官方发布）` },
    ...PR.launch.tuts.map((t) => ({ src: bi(t.img), cap: `官方教程 · ${t.k}` }))];
  const leadTag = (c) => (c.lead === "lead" ? `<span class="br-lead">主导执行</span>` : `<span class="br-lead part">参与策划</span>`);
  const brOverview = (c, brand, fig) => `<section class="cm-ch br-ov" data-ch="0">
      <div class="br-ov-tx">
        <div class="eyebrow">( 01 · ${esc(brand)} ) ${leadTag(c)}</div>
        <h3 class="vc-h">${c.title}</h3>
        <p class="br-sub">${esc(c.sub)}</p>
        <div class="br-tags">${c.tags.map((t) => `<span>${esc(t)}</span>`).join("")}</div>
        <p class="cm-lead">${esc(c.overview)}</p>
      </div>
      ${fig}
    </section>`;
  const workCards = (c) => `<div class="br-work n${c.work.length}">${c.work.map((w, i) => `<div class="cm-card"><span class="mono">0${i + 1}</span><b>${esc(w.k)}</b><p>${esc(w.t)}</p></div>`).join("")}</div>`;
  const brSum = (c) => `<blockquote class="br-sum"><span class="mono">项目小结</span><p>${esc(c.summary)}</p></blockquote>`;
  const brSlot = (k, t) => `<div class="br-slot"><span class="mono">素材位</span><b>${esc(k)}</b><i>${esc(t)}</i></div>`;

  $("#spStage").innerHTML = [
    brOverview(SP, "S.Pellegrino × Sam's Club",
      `<figure class="br-fig">${brZoom("brief", 0, "sp-brief-1", "圣培露 Brief 封面")}<figcaption class="mono">Brief 封面 · 独立撰写与制作</figcaption></figure>`),
    `<section class="cm-ch br-wk" data-ch="1">
      ${cmHead("02", "我的工作 · 主导执行", `从达人接洽，<br>到<em>内容上线。</em>`)}
      <ol class="br-flow">${SP.flow.map((f, i) => `<li><span class="mono">0${i + 1}</span>${esc(f)}</li>`).join("")}</ol>
      ${workCards(SP)}
      ${brSum(SP)}
    </section>`,
    `<section class="cm-ch br-bf" data-ch="2">
      ${cmHead("03", "内容简报 · 独立撰写", `把品牌需求，<br>写成<em>能开拍</em>的要求。`)}
      <p class="cm-lead">${esc(SP.brief.line)}</p>
      <div class="br-pages">${SP.brief.pages.map((p, i) => `<figure>${brZoom("brief", i, p.img, "圣培露 Brief · " + p.k)}<figcaption><b>${esc(p.k)}</b><span>${esc(p.t)}</span></figcaption></figure>`).join("")}</div>
    </section>`,
    `<section class="cm-ch br-ct" data-ch="3">
      <div class="br-ct-tx">
        ${cmHead("04", "沟通与审核", `每一个问题，<br>都<em>有回应。</em>`)}
        <p class="cm-lead">从发 Brief、解释合作方式，到审核达人交来的初稿、约定发布时间，沟通全程由我对接。</p>
        <p class="br-note mono">${esc(SP.chatNote)}</p>
        ${brSlot("已发布笔记", "待补充实际发布的达人笔记截图")}
      </div>
      <div class="br-chats">${SP.chats.map((c, i) => `<figure>${brZoom("chat", i, c.img, "达人沟通 · " + c.k)}<figcaption><b>${esc(c.k)}</b><span>${esc(c.t)}</span></figcaption></figure>`).join("")}</div>
    </section>`,
  ].join("");

  $("#prStage").innerHTML = [
    brOverview(PR, "Perrier · Christmas",
      `<figure class="br-fig dark">${brZoom("diy", 0, "pr-lamp", "巴黎水圣诞系列 · 活动创意示意")}<figcaption class="mono">活动创意示意 · 团队素材</figcaption></figure>`),
    `<section class="cm-ch br-idea" data-ch="1">
      <div class="br-idea-tx">
        ${cmHead("02", "创意思路", `瓶身，<br>就是<em>画布。</em>`)}
        <p class="cm-lead">${esc(PR.idea)}</p>
        <p class="br-note mono">图片为团队活动创意示意与 DIY 样品展示</p>
      </div>
      <div class="br-diy">${PR.diy.map((d, i) => `<figure>${brZoom("diy", i + 1, d.img, "DIY 样品展示 · " + d.k)}<figcaption>${esc(d.k)}</figcaption></figure>`).join("")}</div>
      <figure class="br-hand">${brZoom("diy", PR.diy.length + 1, "pr-hand", "DIY 样品展示 · 瓶身花环实物")}<figcaption>瓶身花环 · 实物</figcaption></figure>
    </section>`,
    `<section class="cm-ch br-lc" data-ch="2">
      <div class="br-lc-tx">
        ${cmHead("03", "活动落地 · 官方发布", `从一个创意，<br>到<em>官方教程。</em>`)}
        <p class="cm-lead">${esc(PR.launch.line)}</p>
        <figure class="br-post">${brZoom("launch", 0, PR.launch.post.img, PR.launch.post.k)}<figcaption class="mono">${esc(PR.launch.note)}</figcaption></figure>
      </div>
      <div class="br-tuts">${PR.launch.tuts.map((t, i) => `<figure>${brZoom("launch", i + 1, t.img, "官方教程 · " + t.k)}<figcaption><b>${esc(t.k)}</b><span>${esc(t.t)}</span></figcaption></figure>`).join("")}</div>
    </section>`,
    `<section class="cm-ch br-wk" data-ch="3">
      ${cmHead("04", "我的工作 · 参与策划", `把一个想法，<br>变成<em>能寄出去</em>的素材。`)}
      <div class="br-wk2">${workCards(PR)}${brSlot("达人发布内容", "待补充实际发布的达人笔记")}</div>
      ${brSum(PR)}
    </section>`,
  ].join("");
  const spCh = makeChapters($("#spView"), SP.chapters);
  const prCh = makeChapters($("#prView"), PR.chapters);

  /* ---------- 03 入口：三张品牌卡叠放，点最前面那张 → 往下滑、叠回最后 ---------- */
  const bsCards = $("#bsCards"), bsBack = $("#bsBack"), bsView = $("#bsView"), vcView = $("#vcView");
  bsCards.innerHTML = S.brands.map((b, i) => `
    <div class="bs-card t-${b.tone}" data-i="${i}" role="button" tabindex="-1" aria-label="${esc(b.name + " " + b.zh)}，点击换下一张">
      <span class="bs-ring" aria-hidden="true"></span>
      <div class="bs-cat mono">${b.no} / ${esc(b.cat)}</div>
      <div class="bs-name">${esc(b.name)}</div>
      <div class="bs-zh">${esc(b.zh)}</div>
      <p class="bs-line">${esc(b.line)}</p>
      <dl class="bs-rows">${b.rows.map((r) => `<div><dt class="mono">${esc(r[0])}</dt><dd>${esc(r[1])}</dd></div>`).join("")}</dl>
      ${b.case ? `<button class="bs-cta" data-case="${b.case}">查看案例 <span>→</span></button>` : `<span class="bs-cta off">案例整理中</span>`}
    </div>`).join("");
  const bsEls = $$(".bs-card", bsCards);
  const pose = (slot) => [{ yPercent: 0, scale: 1, rotation: -1.5, zIndex: 3 }, { yPercent: -13, scale: 0.94, rotation: 2, zIndex: 2 }, { yPercent: -25, scale: 0.88, rotation: -3, zIndex: 1 }][slot];
  let bsOrder = [0, 1, 2], bsBusy = false;
  const bsMark = () => bsOrder.forEach((ci, slot) => {
    const el = bsEls[ci]; el.classList.toggle("front", slot === 0);
    el.tabIndex = slot === 0 ? 0 : -1; el.setAttribute("aria-hidden", slot === 0 ? "false" : "true");
    const cta = $("button.bs-cta", el); if (cta) cta.tabIndex = slot === 0 ? 0 : -1;
  });
  const bsPlace = (instant) => {
    bsOrder.forEach((ci, slot) => {
      const p = pose(slot), el = bsEls[ci];
      if (hasGsap && !instant) gsap.to(el, { ...p, duration: 0.55, ease: "expo.out" });
      else if (hasGsap) gsap.set(el, p);
      else { el.style.zIndex = p.zIndex; el.style.transform = `translateY(${p.yPercent}%) scale(${p.scale}) rotate(${p.rotation}deg)`; }
    });
    bsMark();
  };
  // 最前面那张往下滑出，再叠回最后；其余两张往前补位
  const bsCycle = () => {
    if (bsBusy) return;
    const f = bsEls[bsOrder[0]];
    bsOrder.push(bsOrder.shift());
    if (!hasGsap) { bsPlace(true); return; }
    bsBusy = true;
    gsap.timeline({ onComplete: () => { bsBusy = false; bsMark(); } })
      .to(f, { yPercent: 62, rotation: -7, duration: 0.34, ease: "power2.in" })
      .set(f, { zIndex: 0 })
      .add(() => bsOrder.forEach((ci, slot) => { if (slot < 2) gsap.to(bsEls[ci], { ...pose(slot), duration: 0.55, ease: "expo.out" }); }), 0.1)
      .to(f, { ...pose(2), zIndex: 0, duration: 0.6, ease: "expo.out" })
      .set(f, { zIndex: 1 });
  };
  bsEls.forEach((el) => {
    el.addEventListener("click", (e) => {
      if (e.target.closest("button.bs-cta")) return;
      if (bsOrder[0] === +el.dataset.i) bsCycle();
      else { // 点露出的后面那张：转到它在最前
        const steps = bsOrder.indexOf(+el.dataset.i);
        bsCycle(); if (steps === 2) setTimeout(bsCycle, 1000);
      }
    });
    el.addEventListener("keydown", (e) => { if ((e.key === "Enter" || e.key === " ") && e.target === el) { e.preventDefault(); bsCycle(); } });
  });
  // 案例视图：哪张卡的「查看案例」→ 打开对应的章节页
  const caseViews = { vitacoco: [vcView, vcCh], spellegrino: [$("#spView"), spCh], perrier: [$("#prView"), prCh] };
  const bsShow = (key, instant) => {
    bsView.hidden = !!key; bsBack.hidden = !key;
    Object.entries(caseViews).forEach(([k, v]) => (v[0].hidden = k !== key));
    const shown = key ? caseViews[key][0] : bsView;
    if (hasGsap && !instant) gsap.fromTo(shown, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.5, ease: "expo.out", clearProps: "transform,opacity" });
    if (key) caseViews[key][1].go(0, true);
  };
  $$("button.bs-cta", bsCards).forEach((b) => b.addEventListener("click", (e) => { e.stopPropagation(); bsShow(b.dataset.case); }));
  bsBack.addEventListener("click", () => bsShow(null));
  // 两项案例之外的日常工作：放在卡片旁的补充说明里
  $(".bs-tx").insertAdjacentHTML("beforeend", `<div class="bs-sup"><b>${esc(S.brandSupport.t)}</b><p>${esc(S.brandSupport.d)}</p></div>`);
  const bsReset = () => { bsOrder = [0, 1, 2]; bsBusy = false; bsShow(null, true); bsPlace(true); };
  bsReset();

  // 大图浏览
  const lb = $("#lb"), lbImg = $("#lbImg");
  let li = 0, lbFrom = null, lbSet = gallery;
  const showLb = (i) => {
    li = (i + lbSet.length) % lbSet.length;
    const g = lbSet[li];
    lbImg.src = g.src; lbImg.alt = g.cap;
    $("#lbCap").textContent = g.cap;
    $("#lbNo").textContent = `${String(li + 1).padStart(2, "0")} / ${lbSet.length}`;
    if (hasGsap) gsap.fromTo(lbImg, { opacity: 0, scale: 0.97 }, { opacity: 1, scale: 1, duration: 0.4, ease: "expo.out" });
  };
  const openLb = (i, from, set = gallery) => {
    lbSet = set; lbFrom = from; lb.classList.add("on"); lb.setAttribute("aria-hidden", "false"); showLb(i);
    if (hasGsap) gsap.fromTo(".lb-bg", { opacity: 0 }, { opacity: 1, duration: 0.3 });
    setTimeout(() => $(".lb-close").focus({ preventScroll: true }), 30);
  };
  const closeLb = () => {
    if (!lb.classList.contains("on")) return;
    lb.classList.remove("on"); lb.setAttribute("aria-hidden", "true");
    if (lbFrom) lbFrom.focus({ preventScroll: true });
  };
  $$(".acc-img").forEach((b) => b.addEventListener("click", (e) => {
    if (!b.closest(".acc-it").classList.contains("on")) return;
    e.stopPropagation(); openLb(+b.dataset.gi, b, galleries[b.dataset.set]);
  }));
  const evSet = C.test.evidence.map((e) => ({ src: `media/comi/ev-${e.img}.webp`, cap: `用户测试原始对话 · ${e.k}` }));
  $$(".vc-zoom").forEach((b) => b.addEventListener("click", () => openLb(+b.dataset.zi, b, vcSets[b.dataset.zset])));
  $$(".cm-shot").forEach((b) => b.addEventListener("click", () => openLb(+b.dataset.ev, b, evSet)));
  $("#lbPrev").addEventListener("click", () => showLb(li - 1));
  $("#lbNext").addEventListener("click", () => showLb(li + 1));
  $$("[data-lb-close]").forEach((b) => b.addEventListener("click", closeLb));
  // 捕获阶段处理，避免 Esc 同时把底下的浮窗也关掉
  addEventListener("keydown", (e) => {
    if (!lb.classList.contains("on")) return;
    if (e.key === "Escape") { e.stopImmediatePropagation(); closeLb(); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); showLb(li - 1); }
    else if (e.key === "ArrowRight") { e.preventDefault(); showLb(li + 1); }
  }, true);
  let tx = null;
  lb.addEventListener("touchstart", (e) => { tx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", (e) => {
    if (tx === null) return; const dx = e.changedTouches[0].clientX - tx; tx = null;
    if (Math.abs(dx) > 50) showLb(li + (dx < 0 ? 1 : -1));
  });

  /* ---------- 洞洞板目录 ---------- */
  const L = S.legend;
  const kinds = { key: "Key Tag", frame: "Clear Frame", id: "ID Card", oval: "Oval Tag", mail: "Airmail" };
  $("#legend").innerHTML = `
    <div><div class="t">${esc(L.title)}</div><div class="sub">${esc(L.sub)}</div></div>
    <div><h4>Board Legend</h4><ul>${S.board.map((b) => `<li><span><b>${b.no}</b>${kinds[b.kind]}</span><span>${esc(b.title)}</span></li>`).join("")}</ul></div>
    <div><h4>Object Interface</h4><ul><li><span>→ Hover</span><span>晃一晃</span></li><li><span>→ Click</span><span>打开浮窗</span></li></ul></div>
    <div class="claim">${L.claim.join("<br>")}</div>
    <div class="lg-qr"><h4>${esc(L.connect)}</h4><div>${L.qr.map((q, i) => `<button type="button" data-qr="${i}" aria-label="放大${esc(q.k)}二维码"><img src="${esc(q.src)}" alt="${esc(q.k)}二维码" width="100" height="100"><span>${esc(q.k)}</span></button>`).join("")}</div></div>`;
  /* ---------- 二维码卡片：从小码的位置飞出来，翻面放大；关闭时原路翻回去 ---------- */
  const qc = $("#qc"), qcCard = $("#qcCard"), qrBtns = $$("[data-qr]");
  let qi = 0, qOpen = false, qBusy = false;
  L.qr.forEach((q) => { const im = new Image(); im.src = q.src; });
  const qcFill = (i) => {
    qi = i;
    const q = L.qr[i], o = L.qr[(i + 1) % L.qr.length];
    $("#qcName").textContent = q.k; $("#qcCap").textContent = q.cap;
    $("#qcImg").src = q.src; $("#qcImg").alt = q.k + "二维码";
    $("#qcNo").textContent = `0${i + 1} / 0${L.qr.length}`;
    $("#qcTurn").textContent = `↻ 翻到${o.k}`;
    qrBtns.forEach((b, k) => b.classList.toggle("out", k === i));   // 小码被"拿走"，原位留空
  };
  // 卡片缩回小码那么大时，相对屏幕中心的位移和比例
  const qcFrom = () => {
    const r = $("img", qrBtns[qi]).getBoundingClientRect();
    return { x: r.left + r.width / 2 - document.documentElement.clientWidth / 2, y: r.top + r.height / 2 - innerHeight / 2, scale: r.width / qcCard.offsetWidth };
  };
  const openQc = (i) => {
    if (qOpen) return;
    qOpen = true; qcFill(i);
    qc.classList.add("on"); qc.setAttribute("aria-hidden", "false");
    if (lenis) lenis.stop();
    $("#qcTurn").focus({ preventScroll: true });
    if (!hasGsap) return;
    qBusy = true;
    gsap.killTweensOf([qcCard, ".qc-bg", ".qc-close"]);
    gsap.fromTo(".qc-bg", { opacity: 0 }, { opacity: 1, duration: 0.6 });
    gsap.fromTo(".qc-close", { opacity: 0 }, { opacity: 1, duration: 0.3, delay: 0.7 });
    gsap.timeline({ onComplete: () => { qBusy = false; } })
      .fromTo(qcCard, { ...qcFrom(), rotationY: -180, rotationZ: -8, transformPerspective: 1400 }, { x: 0, y: 0, scale: 1.04, rotationY: 0, rotationZ: 0, duration: 0.95, ease: "power3.inOut" })
      .to(qcCard, { scale: 1, duration: 0.3, ease: "power2.out" });
  };
  const closeQc = () => {
    if (!qOpen || qBusy) return;
    const done = () => {
      qc.classList.remove("on"); qc.setAttribute("aria-hidden", "true");
      qrBtns.forEach((b) => b.classList.remove("out"));
      if (lenis) lenis.start();
      qOpen = qBusy = false;
      qrBtns[qi].focus({ preventScroll: true });
    };
    if (!hasGsap) return done();
    qBusy = true;
    gsap.to(".qc-close", { opacity: 0, duration: 0.2 });
    gsap.to(".qc-bg", { opacity: 0, duration: 0.5, delay: 0.2 });
    gsap.to(qcCard, { ...qcFrom(), rotationY: -180, rotationZ: -8, duration: 0.7, ease: "power3.inOut", onComplete: done });
  };
  // 微信 ⇄ 小红书：转到侧面看不见的一瞬间换内容
  const turnQc = () => {
    if (!qOpen || qBusy) return;
    const n = (qi + 1) % L.qr.length;
    if (!hasGsap) return qcFill(n);
    qBusy = true;
    gsap.timeline({ onComplete: () => { qBusy = false; } })
      .to(qcCard, { rotationY: 90, scale: 0.94, duration: 0.28, ease: "power2.in" })
      .add(() => qcFill(n))
      .set(qcCard, { rotationY: -90 })
      .to(qcCard, { rotationY: 0, scale: 1, duration: 0.5, ease: "back.out(1.5)" });
  };
  qrBtns.forEach((b) => b.addEventListener("click", () => openQc(+b.dataset.qr)));
  $("#qcTurn").addEventListener("click", turnQc);
  $$("[data-qc-close]").forEach((b) => b.addEventListener("click", closeQc));
  ["wheel", "touchmove"].forEach((t) => qc.addEventListener(t, (e) => e.preventDefault(), { passive: false }));
  addEventListener("keydown", (e) => {
    if (!qOpen) return;
    if (e.key === "Escape") closeQc();
    else if (e.key === "ArrowLeft" || e.key === "ArrowRight") { e.preventDefault(); turnQc(); }
    else if (e.key === "Tab") { e.preventDefault(); (document.activeElement === $("#qcTurn") ? $(".qc-close") : $("#qcTurn")).focus(); }
  });
  // 钥匙圈分两个：大圈挂在钩子上、直接穿着钥匙；细长的小圈一头扣大圈、一头扣吊牌。坐标原点在吊牌上沿正中。
  // 每个圈先整圈画在后面，再把左半边画到前面，前后遮挡就像真的穿过去
  const KR = 'viewBox="-90 -95 180 160" aria-hidden="true"';
  const ringBack = `<svg class="kr kr-b" ${KR}><defs>
    <linearGradient id="kg" gradientUnits="userSpaceOnUse" x1="-38" y1="-78" x2="2" y2="-38"><stop offset="0" stop-color="#f4f6fa"/><stop offset=".4" stop-color="#a4adc0"/><stop offset=".6" stop-color="#eef1f6"/><stop offset="1" stop-color="#98a1b5"/></linearGradient>
    <linearGradient id="ko" gradientUnits="userSpaceOnUse" x1="-10" y1="0" x2="10" y2="0"><stop offset="0" stop-color="#f1f3f8"/><stop offset=".5" stop-color="#a4adc0"/><stop offset="1" stop-color="#dfe4ee"/></linearGradient>
    <linearGradient id="kh" x1="0" x2="1"><stop offset="0" stop-color="#9aa2b4"/><stop offset=".5" stop-color="#e6e9f0"/><stop offset="1" stop-color="#9aa2b4"/></linearGradient>
    <linearGradient id="kk" gradientUnits="userSpaceOnUse" x1="-18" y1="-10" x2="18" y2="30"><stop offset="0" stop-color="#f6f7fa"/><stop offset=".5" stop-color="#c3cad7"/><stop offset="1" stop-color="#a2abbd"/></linearGradient></defs>
    <g transform="translate(-3.2 -15) rotate(-6.5)"><ellipse rx="10" ry="33.5" fill="none" stroke="url(#ko)" stroke-width="3.2"/></g>
    <circle cx="-18" cy="-58" r="20" fill="none" stroke="url(#kg)" stroke-width="4"/>
    <rect x="-22" y="-92" width="8" height="17" rx="2.500" fill="url(#kh)"/></svg>`;
  const ringFront = `<svg class="kr kr-f" ${KR}>
    <g transform="translate(-3.2 -15) rotate(-6.5)"><path d="M0-33.500A10 33.500 0 0 0 0 33.500A10 33.500 0 0 0 6 26.800" fill="none" stroke="url(#ko)" stroke-width="3.2"/></g>
    <g transform="translate(-26.5 -39.9)"><g class="kr-key">
      <path fill="url(#kk)" stroke="#8b94a8" stroke-width=".6" fill-rule="evenodd" d="M-9-10H9Q16-10 17-3L18 14Q18 22 11 26L6 29V84L1 91L-4 86L-6 82L-2.500 78L-6 73L-3 69L-6.500 63L-3 59L-6 54L-3.500 50L-6 46V29L-11 26Q-18 22-18 14L-17-3Q-16-10-9-10ZM0-5.500a5.500 5.500 0 1 0 0 11a5.500 5.500 0 1 0 0-11Z"/>
      <path d="M2 31V80" stroke="#8791a6" stroke-width="1.6" stroke-linecap="round" opacity=".6"/><path d="M3.600 31V80" stroke="#fff" stroke-width=".8" stroke-linecap="round" opacity=".7"/>
      <text x="0" y="17.500" text-anchor="middle" font-size="6" font-weight="600" letter-spacing=".8" fill="#8791a6">LEONA</text></g></g>
    <path d="M-21.500-38.300A20 20 0 0 1-37.300-52.800" fill="none" stroke="url(#kg)" stroke-width="4"/></svg>`;
  const head = (b) => `<div class="no">${b.no}</div><div class="tt">${esc(b.title)}</div><div class="zh">${esc(b.zh)}</div>`;
  const obj = {
    key: (b) => `<div class="kr-box">${ringBack}${ringFront}</div><div class="obj">${head(b)}<div class="go">→</div></div>`,
    frame: (b) => `<div class="ring"></div><div class="clip2"></div><div class="obj"><div class="inner">${head(b)}
        ${b.mascot ? `<div class="cover mc" aria-hidden="true"><span class="mc-comma">,</span><span class="mc-bub">Hi，我是 COMI</span><img src="${esc(b.mascot)}" alt=""><span class="mc-shadow"></span><span class="mc-tag mono">COMMA + I</span></div>` : b.img ? `<img class="cover" src="${esc(b.img)}" alt="" loading="lazy">` : ""}
        <ul>${(b.list || []).map((x, i) => `<li><b>0${i + 1}</b>${esc(x)}</li>`).join("")}</ul></div></div>`,
    id: (b) => `<div class="ring"></div><div class="strap"></div><div class="obj"><div class="inner"><div class="mini">L</div>
        <div>${head(b)}</div><span class="id-go">→</span><ul>${b.brands.map(([n, zh, c]) => `<li><i style="background:${c}"></i><span>${esc(n)}</span><em>${esc(zh)}</em></li>`).join("")}</ul></div></div>`,
    oval: (b) => `<div class="ring"></div><div class="obj">${head(b)}<div class="chips">${(b.chips || []).map((c) => `<span>${esc(c)}</span>`).join("")}</div><div class="go" style="margin-top:10px">→</div></div>`,
    mail: (b) => `<div class="ring"></div><div class="obj"><div class="inner"><div class="stamp">✦</div>${head(b)}<div class="ln">${esc(S.email)}</div></div></div>`,
  };
  $("#pegs").innerHTML = S.board.map((b) => `<a class="pend k-${b.kind}" href="${b.href}" aria-label="${esc(b.no + " " + b.title + " " + b.zh)}">${obj[b.kind](b)}</a>`).join("");
  const touch = !matchMedia("(hover:hover)").matches;
  if (touch) $("#boardHint").textContent = "点一下挂件 · 打开浮窗";
  const swing = (el) => { el.classList.remove("swing"); void el.offsetWidth; el.classList.add("swing"); };

  /* ---------- 浮窗 ---------- */
  const modals = { about: "#m-about", comi: "#m-comi", brand: "#m-brand", art: "#m-art", contact: "#m-contact" };
  let current = null, lastPend = null, lenis = null, pushed = false;

  function openModal(key, fromEl) {
    const m = $(modals[key]); if (!m || current === m) return;
    if (current) closeModal(true);
    current = m; m.hidden = false;
    document.documentElement.classList.add("modal-open");
    if (lenis) lenis.stop();
    const panel = $(".m-panel", m), body = $(".m-body", m);
    body.scrollTop = 0;
    if (hasGsap) {
      // 从被点的挂件位置"展开"
      if (fromEl) {
        const r = fromEl.getBoundingClientRect(), pr = panel.getBoundingClientRect();
        panel.style.transformOrigin = `${r.left + r.width / 2 - pr.left}px ${r.top + r.height / 2 - pr.top}px`;
      }
      gsap.fromTo($(".m-scrim", m), { opacity: 0 }, { opacity: 1, duration: 0.4 });
      gsap.fromTo(panel, { scale: 0.35, opacity: 0, rotation: -4 }, { scale: 1, opacity: 1, rotation: 0, duration: 0.7, ease: "expo.out" });
    }
    if (key === "art") artReset();
    if (key === "contact") contactIn();
    if (key === "comi") cmCh.go(0, true);
    if (key === "brand") bsReset();
    setTimeout(() => $(".m-close", m).focus({ preventScroll: true }), 50);
  }
  function closeModal(instant) {
    const m = current; if (!m) return;
    current = null; closeLb();
    $("#mini").pause();
    const done = () => {
      m.hidden = true;
      document.documentElement.classList.remove("modal-open");
      if (lenis) lenis.start();
      if (lastPend) lastPend.focus({ preventScroll: true });
    };
    if (hasGsap && !instant) {
      gsap.to($(".m-scrim", m), { opacity: 0, duration: 0.3 });
      gsap.to($(".m-panel", m), { scale: 0.6, opacity: 0, duration: 0.35, ease: "expo.in", onComplete: done });
    } else done();
  }
  // 用网址 #about 这类锚点记录打开的浮窗：手机返回键可以直接关闭
  const keyFromHash = () => { const k = location.hash.slice(1); return modals[k] ? k : null; };
  addEventListener("hashchange", () => { const k = keyFromHash(); if (k) openModal(k, lastPend); else closeModal(); });
  $$(".pend").forEach((el) => {
    el.addEventListener("mouseenter", () => swing(el));
    el.addEventListener("animationend", () => el.classList.remove("swing"));
    el.addEventListener("click", (e) => {
      e.preventDefault(); lastPend = el; swing(el);
      const k = el.getAttribute("href").slice(1);
      setTimeout(() => { if (location.hash !== "#" + k) { pushed = true; location.hash = k; } else openModal(k, el); }, touch ? 320 : 120);
    });
  });
  const dismiss = () => {
    if (keyFromHash() && pushed) { pushed = false; history.back(); }       // 由点击打开：后退一步即可关闭
    else { history.replaceState(null, "", location.pathname + location.search); closeModal(); } // 直接带锚点进入：清掉锚点，不离开网站
  };
  $$("[data-close]").forEach((b) => b.addEventListener("click", dismiss));
  addEventListener("keydown", (e) => { if (e.key === "Escape" && current && !th.classList.contains("on")) dismiss(); });

  /* ---------- 小电脑 → 全屏放映 ---------- */
  // 小屏幕预览用 0.5MB 静音小样（comi-film-preview.mp4）；全屏放映点开才加载，手机和平板用 720p 轻量版
  const small = matchMedia("(max-width: 1366px) and (pointer: coarse)").matches;
  if (small) $("#big").src = "media/comi-film-720.mp4";
  const mini = $("#mini"), big = $("#big"), th = $("#theater"), box = $("#thBox"), screenEl = $("#screen");
  const rectOf = (el) => { const r = el.getBoundingClientRect(); return { left: r.left, top: r.top, width: r.width, height: r.height }; };
  const fullRect = () => {
    const vw = innerWidth, vh = innerHeight, w = Math.min(vw, vh * 16 / 9), h = w * 9 / 16;
    return { left: (vw - w) / 2, top: (vh - h) / 2, width: w, height: h };
  };
  function openTheater() {
    const from = rectOf(screenEl);
    th.classList.add("on"); th.setAttribute("aria-hidden", "false");
    mini.pause(); // 同时只放一个视频：避免两路解码、两路下载抢带宽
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
  }
  function closeTheater() {
    big.pause();
    const done = () => {
      th.classList.remove("on"); th.setAttribute("aria-hidden", "true");
      if (!$("#m-comi").hidden && !mini.closest("[hidden]")) mini.play().catch(() => {});
    };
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

  /* ---------- 大数字计数（打开 03 浮窗时） ---------- */

  /* ---------- 离线缓存（需在 https 或 localhost 下生效） ---------- */
  if ("serviceWorker" in navigator && location.protocol !== "file:") navigator.serviceWorker.register("sw.js").catch(() => {});

  // 直接带锚点打开网址时（例如 leona-liu.com/#about），自动弹出对应浮窗
  if (keyFromHash()) setTimeout(() => openModal(keyFromHash()), 400);

  /* ---------- 动效 ---------- */
  if (!hasGsap) return;
  gsap.registerPlugin(ScrollTrigger);

  // 桌面端平滑滚动；触屏保留原生惯性
  if (window.Lenis && matchMedia("(hover:hover) and (pointer:fine)").matches) {
    lenis = new Lenis({ lerp: 0.1 });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    $$('a[href="#top"]').forEach((a) => a.addEventListener("click", (e) => { e.preventDefault(); lenis.scrollTo(0); }));
  }

  gsap.from(".hero .giant", { yPercent: 40, opacity: 0, duration: 1.4, ease: "expo.out", delay: 0.15 });

  // 挂件逐个"挂上"洞洞板
  gsap.from(".pend", { y: -70, rotation: () => gsap.utils.random(-14, 14), opacity: 0, duration: 1.3, ease: "elastic.out(1,0.45)",
    stagger: 0.09, scrollTrigger: { trigger: ".pegs", start: "top 78%" } });
  gsap.from(".legend", { x: -30, opacity: 0, duration: 1, ease: "expo.out", scrollTrigger: { trigger: ".pegs", start: "top 78%" } });

  // 离开首屏后页眉加底色，避免压字
  const hdr = $(".hdr");
  ScrollTrigger.create({ trigger: ".hero", start: "bottom 60px", onEnter: () => hdr.classList.add("scrolled"), onLeaveBack: () => hdr.classList.remove("scrolled") });
})();
