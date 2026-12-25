(function () {
  if (document.getElementById("winter-canvas")) return;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const canvas = document.createElement("canvas");
  canvas.id = "winter-canvas";
  Object.assign(canvas.style, {
    position: "fixed",
    inset: "0",
    width: "100vw",
    height: "100vh",
    pointerEvents: "none",
    zIndex: "99999",
  });
  document.body.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  let w = 0;
  let h = 0;

  function resize() {
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener("resize", resize);

  const pointer = { x: -9999, y: -9999 };
  window.addEventListener(
    "mousemove",
    (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
    },
    { passive: true }
  );
  window.addEventListener("mouseleave", () => {
    pointer.x = -9999;
    pointer.y = -9999;
  });

  // 3 depth layers: 0 = far dust, 1 = mid snow, 2 = soft close bokeh
  const count = Math.min(130, Math.max(65, Math.floor((w * h) / 11000)));
  const flakes = Array.from({ length: count }, () => makeFlake(true));

  function makeFlake(randomY) {
    const roll = Math.random();
    const layer = roll < 0.5 ? 0 : roll < 0.85 ? 1 : 2;
    const radius =
      layer === 0
        ? 0.9 + Math.random() * 1.1
        : layer === 1
        ? 2.0 + Math.random() * 1.8
        : 4.2 + Math.random() * 3.6;

    return {
      layer,
      x: Math.random() * w,
      y: randomY ? Math.random() * h : -radius * 3,
      r: radius,
      speedY:
        layer === 0
          ? 0.25 + Math.random() * 0.3
          : layer === 1
          ? 0.65 + Math.random() * 0.55
          : 1.2 + Math.random() * 0.75,
      swayAmp: 0.25 + layer * 0.28 + Math.random() * 0.25,
      swayFreq: 0.004 + Math.random() * 0.006,
      phase: Math.random() * Math.PI * 2,
      alpha:
        layer === 0
          ? 0.28 + Math.random() * 0.25
          : layer === 1
          ? 0.5 + Math.random() * 0.3
          : 0.35 + Math.random() * 0.25,
      vx: 0,
    };
  }

  // Soft pre-rendered radial glow sprite (smooth & fast at 60fps)
  const spriteSize = 64;
  const sprite = document.createElement("canvas");
  sprite.width = spriteSize;
  sprite.height = spriteSize;
  const sctx = sprite.getContext("2d");
  const grad = sctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, "rgba(255, 255, 255, 1)");
  grad.addColorStop(0.35, "rgba(235, 245, 255, 0.78)");
  grad.addColorStop(0.7, "rgba(210, 232, 255, 0.2)");
  grad.addColorStop(1, "rgba(210, 232, 255, 0)");
  sctx.fillStyle = grad;
  sctx.fillRect(0, 0, spriteSize, spriteSize);

  // Subtle warm fairy lights along the very top edge
  const bulbColors = ["#ffd98a", "#ff8a80", "#9be7b5", "#fff3cc"];
  function drawTopLights(t) {
    const gap = 58;
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(0, 2);
    for (let x = 0; x <= w + gap; x += gap) {
      ctx.quadraticCurveTo(x + gap / 2, 16, x + gap, 2);
    }
    ctx.strokeStyle = "rgba(40, 50, 45, 0.38)";
    ctx.lineWidth = 1.2;
    ctx.stroke();

    let idx = 0;
    for (let x = gap / 2; x < w; x += gap) {
      const twinkle = 0.62 + 0.38 * Math.sin(t * 0.0022 + idx * 1.7);
      const color = bulbColors[idx % bulbColors.length];
      const glow = ctx.createRadialGradient(x, 10, 0, x, 10, 14);
      glow.addColorStop(0, color);
      glow.addColorStop(1, "rgba(255, 220, 150, 0)");
      ctx.globalAlpha = twinkle * 0.55;
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(x, 10, 14, 0, Math.PI * 2);
      ctx.fill();

      ctx.globalAlpha = twinkle;
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(x, 10, 2.4, 0, Math.PI * 2);
      ctx.fill();
      idx++;
    }
    ctx.restore();
  }

  function frame(t) {
    ctx.clearRect(0, 0, w, h);
    const wind = Math.sin(t * 0.00025) * 0.35;

    for (let i = 0; i < flakes.length; i++) {
      const f = flakes[i];
      const sway = Math.sin(t * f.swayFreq + f.phase) * f.swayAmp;

      // Gentle breeze push when cursor passes near a flake
      const dx = f.x - pointer.x;
      const dy = f.y - pointer.y;
      const dist = Math.hypot(dx, dy);
      if (dist < 110 && dist > 0.1) {
        const push = (1 - dist / 110) * 0.35;
        f.vx += (dx / dist) * push;
      }
      f.vx *= 0.94;

      f.x += sway + wind + f.vx;
      f.y += f.speedY;

      if (f.y > h + f.r * 3) {
        flakes[i] = makeFlake(false);
        continue;
      }
      if (f.x > w + f.r * 3) f.x = -f.r * 3;
      if (f.x < -f.r * 3) f.x = w + f.r * 3;

      ctx.globalAlpha = f.alpha;
      const drawSize = f.r * 4.2;
      ctx.drawImage(sprite, f.x - drawSize / 2, f.y - drawSize / 2, drawSize, drawSize);
    }

    ctx.globalAlpha = 1;
    drawTopLights(t);
    requestAnimationFrame(frame);
  }

  requestAnimationFrame(frame);
})();
