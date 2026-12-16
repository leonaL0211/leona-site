/* 工牌挂绳：Verlet 绳 + DOM 卡片（CSS 3D）
   - 拖拽卡片甩动，松手后带惯性回摆
   - 双击 / 双指快速轻点两下 翻面
   - 首屏离开视口时暂停计算 */
(function () {
  const hero = document.querySelector(".hero");
  const canvas = document.getElementById("strap");
  const badge = document.getElementById("badge");
  if (!hero || !canvas || !badge) return;
  const ctx = canvas.getContext("2d");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const N = 18;
  let pts = [], seg = 20, W = 0, H = 0, dpr = 1, anchorX = 0;
  let dragging = false, grab = { x: 0, y: 0 }, pointer = { x: 0, y: 0 };
  let angle = 0, angVel = 0, tiltY = 0, running = true, lastT = 0;
  const invMass = (i) => (i === 0 ? 0 : i === N - 1 ? 0.35 : 1);

  function layout(first) {
    const r = hero.getBoundingClientRect();
    W = r.width; H = r.height; dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = W * dpr; canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    anchorX = W < 820 ? W * 0.5 : W * 0.62;
    const ropeLen = Math.max(140, H * (W < 820 ? 0.34 : 0.30));
    seg = ropeLen / (N - 1);
    if (first || !pts.length) {
      pts = [];
      for (let i = 0; i < N; i++) {
        // 初始：从画面上方掉下来（入场动画）
        const y = reduce ? i * seg : i * seg - ropeLen - 260;
        const x = anchorX + (reduce ? 0 : (i / N) * 120);
        pts.push({ x, y, px: x, py: y });
      }
    }
    pts[0].x = pts[0].px = anchorX; pts[0].y = pts[0].py = -10;
  }

  function step(dt) {
    const g = 2400; // px/s²
    const damp = 0.988;
    for (let i = 1; i < N; i++) {
      const p = pts[i];
      const vx = (p.x - p.px) * damp, vy = (p.y - p.py) * damp;
      p.px = p.x; p.py = p.y;
      p.x += vx; p.y += vy + g * dt * dt;
    }
    if (dragging) {
      const last = pts[N - 1];
      last.x = pointer.x - grab.x; last.y = pointer.y - grab.y;
    }
    for (let k = 0; k < 14; k++) {
      pts[0].x = anchorX; pts[0].y = -10;
      for (let i = 0; i < N - 1; i++) {
        const a = pts[i], b = pts[i + 1];
        let wa = invMass(i), wb = invMass(i + 1);
        if (dragging && i + 1 === N - 1) wb = 0;
        const dx = b.x - a.x, dy = b.y - a.y;
        const d = Math.hypot(dx, dy) || 0.0001;
        const diff = (d - seg) / d;
        const s = wa + wb; if (!s) continue;
        a.x += dx * diff * (wa / s); a.y += dy * diff * (wa / s);
        b.x -= dx * diff * (wb / s); b.y -= dy * diff * (wb / s);
      }
    }
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    // 挂绳：橙色织带 + 暗边
    ctx.lineCap = "round"; ctx.lineJoin = "round";
    const path = () => {
      ctx.beginPath(); ctx.moveTo(pts[0].x, pts[0].y);
      for (let i = 1; i < N - 1; i++) {
        const mx = (pts[i].x + pts[i + 1].x) / 2, my = (pts[i].y + pts[i + 1].y) / 2;
        ctx.quadraticCurveTo(pts[i].x, pts[i].y, mx, my);
      }
      ctx.lineTo(pts[N - 1].x, pts[N - 1].y);
    };
    const w = W < 820 ? 12 : 16;
    path(); ctx.strokeStyle = "#E86BB0"; ctx.lineWidth = w + 2; ctx.stroke();
    path(); ctx.strokeStyle = "#FD91CC"; ctx.lineWidth = w; ctx.stroke();
    path(); ctx.strokeStyle = "rgba(255,255,255,.55)"; ctx.lineWidth = 1.2; ctx.setLineDash([6, 7]); ctx.stroke(); ctx.setLineDash([]);

    // 卡片：挂在最后一个点，角度跟随绳子末端
    const a = pts[N - 1], b = pts[N - 3];
    const target = Math.atan2(-(a.x - b.x), a.y - b.y); // 绳子末端方向 → 卡片旋转角
    // 卡片有自己的转动惯量：弹簧追随绳子方向
    angVel += (target - angle) * 0.18; angVel *= 0.82; angle += angVel;
    const vx = a.x - a.px;
    tiltY += (Math.max(-28, Math.min(28, vx * 1.6)) - tiltY) * 0.15;
    const bw = badge.offsetWidth;
    badge.style.transform =
      `translate3d(${a.x - bw / 2}px, ${a.y + 6}px, 0) rotate(${angle}rad) rotateY(${tiltY}deg)`;
  }

  function loop(t) {
    if (!running) { lastT = 0; return; }
    const dt = Math.min(0.033, lastT ? (t - lastT) / 1000 : 0.016);
    lastT = t;
    step(dt); draw();
    requestAnimationFrame(loop);
  }

  // 交互
  const local = (e) => { const r = hero.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
  let tapTime = 0, tapPos = null, moved = 0;
  badge.addEventListener("pointerdown", (e) => {
    const p = local(e); pointer = p;
    const last = pts[N - 1];
    grab = { x: p.x - last.x, y: p.y - last.y };
    dragging = true; moved = 0; badge.classList.add("drag");
    badge.setPointerCapture(e.pointerId);
  });
  badge.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    const p = local(e); moved += Math.abs(p.x - pointer.x) + Math.abs(p.y - pointer.y); pointer = p;
  });
  const end = (e) => {
    if (!dragging) return;
    dragging = false; badge.classList.remove("drag");
    // 松手时限制速度，避免甩飞出屏幕
    for (const q of pts) { const vx = q.x - q.px, vy = q.y - q.py, v = Math.hypot(vx, vy), m = 28;
      if (v > m) { q.px = q.x - vx * m / v; q.py = q.y - vy * m / v; } }
    // 双击翻面（鼠标与触屏统一处理）
    if (moved < 8) {
      const now = performance.now();
      if (now - tapTime < 320) { badge.classList.toggle("flipped"); tapTime = 0; }
      else tapTime = now;
    }
  };
  badge.addEventListener("pointerup", end);
  badge.addEventListener("pointercancel", end);

  // 首屏不可见时暂停
  new IntersectionObserver(([en]) => {
    const was = running; running = en.isIntersecting;
    if (running && !was) requestAnimationFrame(loop);
  }).observe(hero);

  let rt; addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(() => layout(false), 120); });
  layout(true);
  requestAnimationFrame(loop);

  // 给自动化截图/调试用：快进 n 帧
  window.__lanyardSettle = (n = 240) => { for (let i = 0; i < n; i++) step(1 / 60); draw(); };
})();
