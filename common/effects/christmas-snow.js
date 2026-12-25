/* Christmas theme: replaces common/theme.js */
(function () {
  // ===== CHANGE THESE (India time) =====
  const START = new Date('2026-12-20T00:00:00+05:30');
  const END = new Date('2027-01-01T23:59:00+05:30');
  const GREETING = 'Merry Christmas from AZ-BT, Loyola College';
  // =====================================

  const now = Date.now();
  if (now < START || now >= END) return;
  if (document.getElementById('xmas-canvas')) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const canvas = document.createElement('canvas');
  canvas.id = 'xmas-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  canvas.style.cssText = 'position:fixed;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:9998';
  document.body.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  const events = new AbortController();
  const listen = (type, fn) => addEventListener(type, fn, { passive: true, signal: events.signal });

  let w, h, small, pile;
  function resize() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    small = w < 700;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    pile = new Array(Math.ceil(w / 8) + 1).fill(0);
  }
  resize();
  listen('resize', resize);

  const rand = (a, b) => a + Math.random() * (b - a);
  const makeFlake = anywhere => ({
    x: rand(0, w), y: anywhere ? rand(0, h) : -12,
    r: rand(1.5, 6), phase: rand(0, 6.3), spin: rand(-0.02, 0.02), a: 0
  });
  const flakes = Array.from({ length: small ? 55 : 110 }, () => makeFlake(true));
  let gifts = [], sparks = [], sleigh = null, nextSleigh = 2000, nextGift = 0;

  // tap or click anywhere: burst of stars
  listen('pointerdown', e => {
    for (let i = 0; i < 14; i++) {
      const angle = i / 14 * Math.PI * 2, speed = rand(1.5, 3.5);
      sparks.push({ x: e.clientX, y: e.clientY, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, life: 1,
                    color: ['#D4A64A', '#e53935', '#2e9e5b', '#ffffff'][i % 4] });
    }
  });

  function emoji(char, x, y, size) {
    ctx.font = size + 'px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#000';
    ctx.fillText(char, x, y);
  }

  // six-arm crystal for big flakes, soft dot for small ones
  function drawFlake(f) {
    ctx.save();
    ctx.translate(f.x, f.y);
    ctx.rotate(f.a);
    ctx.strokeStyle = ctx.fillStyle = '#a9d4f5';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    if (f.r > 3.5) {
      for (let i = 0; i < 6; i++) {
        ctx.rotate(Math.PI / 3);
        ctx.moveTo(0, 0); ctx.lineTo(0, f.r * 1.6);
        ctx.moveTo(0, f.r); ctx.lineTo(f.r * 0.45, f.r * 1.4);
        ctx.moveTo(0, f.r); ctx.lineTo(-f.r * 0.45, f.r * 1.4);
      }
      ctx.stroke();
    } else {
      ctx.arc(0, 0, f.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawLights(t) {
    const gap = 50, colors = ['#e53935', '#D4A64A', '#2e9e5b', '#1e88e5'];
    ctx.strokeStyle = '#1f4d32';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    for (let x = 0; x < w; x += gap) ctx.quadraticCurveTo(x + gap / 2, 18, x + gap, 0);
    ctx.stroke();
    for (let i = 0, x = gap / 2; x < w; x += gap, i++) {
      ctx.fillStyle = ctx.shadowColor = colors[i % 4];
      ctx.shadowBlur = (Math.floor(t / 500) + i) % 2 ? 14 : 2;
      ctx.beginPath();
      ctx.ellipse(x, 14, 4, 6, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.shadowBlur = 0;
  }

  // greeting card that fades away
  const card = document.createElement('div');
  card.textContent = '🎄 ' + GREETING + ' 🎄';
  card.style.cssText = 'position:fixed;left:50%;bottom:80px;transform:translateX(-50%);width:max-content;max-width:90%;background:#6C232E;color:#fff;border:2px solid #D4A64A;border-radius:30px;padding:10px 22px;font:600 14px Poppins,sans-serif;text-align:center;z-index:9998;pointer-events:none;transition:opacity 1s';
  document.body.appendChild(card);
  setTimeout(() => card.style.opacity = '0', 6000);
  setTimeout(() => card.remove(), 7500);

  function stop() {
    events.abort();
    canvas.remove();
    card.remove();
  }

  let last = performance.now();
  function frame(t) {
    if (Date.now() >= END) return stop();
    const dt = Math.min((t - last) / 16.7, 3);
    last = t;
    ctx.clearRect(0, 0, w, h);

    // snow that settles at the bottom, then slowly melts
    flakes.forEach((f, i) => {
      f.y += (0.35 + f.r * 0.18) * dt;
      f.x += Math.sin(t / 900 + f.phase) * 0.5 * dt;
      f.a += f.spin * dt;
      const col = Math.max(0, Math.min(pile.length - 1, Math.round(f.x / 8)));
      if (f.y >= h - pile[col]) {
        if (pile[col] < 22) pile[col] += f.r * 0.5;
        flakes[i] = makeFlake(false);
      } else drawFlake(f);
    });
    for (let i = 1; i < pile.length - 1; i++) {
      pile[i] = Math.max(0, (pile[i - 1] + pile[i] * 2 + pile[i + 1]) / 4 - 0.003 * dt);
    }
    ctx.fillStyle = 'rgba(214,234,250,.95)';
    ctx.beginPath();
    ctx.moveTo(0, h);
    pile.forEach((p, i) => ctx.lineTo(i * 8, h - p));
    ctx.lineTo(w, h);
    ctx.fill();

    emoji('🎄', small ? 24 : 42, h - (small ? 28 : 46), small ? 40 : 72);

    // Santa flies across every so often and drops gifts
    nextSleigh -= dt * 16.7;
    if (!sleigh && nextSleigh <= 0) sleigh = { x: w + 40, y: rand(70, h * 0.3) };
    if (sleigh) {
      const size = small ? 26 : 38;
      sleigh.x -= (small ? 2 : 3) * dt;
      const y = sleigh.y + Math.sin(t / 250) * 8;
      ['🦌', '🦌', '🛷', '🎅'].forEach((c, i) => emoji(c, sleigh.x + i * size * 1.05, y - (i === 3 ? size * 0.35 : 0), size));
      nextGift -= dt * 16.7;
      if (nextGift <= 0 && sleigh.x > 0 && sleigh.x < w) {
        gifts.push({ x: sleigh.x + size * 2, y, vy: 0 });
        nextGift = 700;
      }
      if (sleigh.x < -size * 5) { sleigh = null; nextSleigh = 18000; }
    }
    gifts = gifts.filter(g => g.y < h + 20);
    gifts.forEach(g => {
      g.vy += 0.05 * dt;
      g.y += g.vy * dt;
      emoji('🎁', g.x, g.y, small ? 18 : 24);
    });

    sparks = sparks.filter(s => s.life > 0);
    sparks.forEach(s => {
      s.x += s.vx * dt; s.y += s.vy * dt; s.vy += 0.06 * dt; s.life -= 0.02 * dt;
      ctx.globalAlpha = Math.max(0, s.life);
      ctx.fillStyle = s.color;
      ctx.font = '16px sans-serif';
      ctx.fillText('★', s.x, s.y);
    });
    ctx.globalAlpha = 1;

    drawLights(t);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
