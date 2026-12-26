/* New Year theme: fireworks, confetti, balloons and 2027. Dates are controlled by theme.js. */
(function () {
  if (document.getElementById('newyear-theme')) return;

  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const colours = ['#ff5252', '#ffb300', '#40c4ff', '#00c853', '#e040fb'];

  const style = document.createElement('style');
  style.textContent = `
    #newyear-theme{position:fixed;inset:0;overflow:hidden;pointer-events:none;z-index:9998}

    #newyear-theme .confetti{position:absolute;top:-20px;width:8px;height:12px;border-radius:2px;animation:ny-fall linear infinite}
    @keyframes ny-fall{to{transform:translateY(110vh) rotateX(720deg) rotate(360deg)}}

    #newyear-theme .spark{position:absolute;width:6px;height:6px;border-radius:50%;box-shadow:0 0 8px currentColor;background:currentColor;animation:ny-burst 1.2s ease-out forwards}
    @keyframes ny-burst{to{transform:translate(var(--x),var(--y)) scale(.3);opacity:0}}

    #newyear-corner{position:absolute;right:8px;bottom:8px;width:190px}
    #newyear-corner>svg{display:block;width:100%;height:auto;overflow:visible}
    #newyear-corner>svg *{pointer-events:auto;cursor:pointer}
    #newyear-corner .balloon{animation:ny-float 3s ease-in-out infinite}
    @keyframes ny-float{50%{transform:translateY(-8px)}}

    #newyear-theme .close{position:absolute;top:0;right:0;width:28px;height:28px;padding:0;border:0;border-radius:50%;background:#c62828;color:#fff;font:700 18px/28px system-ui,sans-serif;cursor:pointer;pointer-events:auto;box-shadow:0 2px 6px rgba(0,0,0,.35)}
    #newyear-theme .close:hover{background:#8e1b1b}
    #newyear-theme .msg{position:absolute;right:0;bottom:calc(100% + 8px);padding:10px 14px;border:2px solid #ffd43b;border-radius:12px;background:#1a237e;color:#fff;font:700 16px/1.3 system-ui,sans-serif;white-space:nowrap;box-shadow:0 0 14px #ffb300;opacity:0;visibility:hidden;transform:translateY(8px);transition:.3s}
    #newyear-theme .msg.show{opacity:1;visibility:visible;transform:none}

    @media (max-width:700px){#newyear-corner{width:125px}#newyear-theme .msg{font-size:13px}}
    @media (prefers-reduced-motion:reduce){#newyear-corner .balloon{animation:none}}
  `;
  document.head.appendChild(style);

  // One balloon: centre (x, y), colour, animation delay
  function balloon(x, y, colour, delay) {
    return '<g class="balloon" style="animation-delay:-' + delay + 's">' +
      '<path d="M' + x + ' ' + (y + 34) + ' Q' + (x - 12) + ' ' + (y + 70) + ' 90 160" fill="none" stroke="#9e9e9e" stroke-width="1.5"/>' +
      '<ellipse cx="' + x + '" cy="' + y + '" rx="26" ry="32" fill="' + colour + '"/>' +
      '<path d="M' + x + ' ' + (y + 30) + ' l-5 8 h10z" fill="' + colour + '"/>' +
      '<ellipse cx="' + (x - 9) + '" cy="' + (y - 12) + '" rx="6" ry="10" fill="#fff" opacity=".4"/>' +
    '</g>';
  }

  const root = document.createElement('div');
  root.id = 'newyear-theme';
  root.innerHTML =
    '<div id="newyear-corner">' +
      '<svg viewBox="0 0 180 200" aria-hidden="true">' +
        balloon(48, 58, '#e53935', 0) + balloon(132, 62, '#1e88e5', 1) + balloon(90, 38, '#ffb300', 2) +
        '<rect x="22" y="142" width="136" height="50" rx="14" fill="#1a237e" stroke="#ffd43b" stroke-width="4"/>' +
        '<text x="90" y="180" text-anchor="middle" font-family="system-ui,sans-serif" font-size="36" font-weight="800" fill="#ffd43b">2027</text>' +
      '</svg>' +
      '<div class="msg" role="status"></div>' +
      '<button type="button" class="close" aria-label="Close New Year decoration" title="Close">&times;</button>' +
    '</div>';
  document.body.appendChild(root);

  /* ---------- Confetti and fireworks (skipped for reduced motion) ---------- */
  let fireworkTimer;
  function firework(x, y) {
    const colour = colours[Math.floor(Math.random() * colours.length)];
    const radius = innerWidth < 700 ? 60 : 100;
    for (let i = 0; i < 24; i++) {
      const s = document.createElement('i');
      const angle = i / 24 * Math.PI * 2;
      const r = i % 2 ? radius : radius * 0.6;
      s.className = 'spark';
      s.style.left = x + 'px';
      s.style.top = y + 'px';
      s.style.color = colour;
      s.style.setProperty('--x', Math.cos(angle) * r + 'px');
      s.style.setProperty('--y', Math.sin(angle) * r + 'px');
      s.addEventListener('animationend', function () { s.remove(); });
      root.appendChild(s);
    }
  }
  function randomFirework() {
    if (!document.hidden) firework(innerWidth * (0.1 + Math.random() * 0.8), innerHeight * (0.1 + Math.random() * 0.4));
  }

  if (!calm) {
    const count = innerWidth < 700 ? 18 : 35;
    for (let i = 0; i < count; i++) {
      const c = document.createElement('i');
      c.className = 'confetti';
      c.style.left = Math.random() * 100 + '%';
      c.style.background = colours[i % colours.length];
      c.style.animationDuration = 7 + Math.random() * 7 + 's';
      c.style.animationDelay = -Math.random() * 14 + 's';
      root.appendChild(c);
    }
    fireworkTimer = setInterval(randomFirework, 1500);
    randomFirework();
  }

  /* ---------- Greeting ---------- */
  // Clicking the balloons or 2027 shows the greeting and a firework
  const corner = root.querySelector('#newyear-corner');
  const msg = root.querySelector('.msg');
  let timer;
  function greet() {
    msg.textContent = 'Happy New Year 2027';
    msg.classList.add('show');
    clearTimeout(timer);
    timer = setTimeout(function () { msg.classList.remove('show'); }, 4000);
  }
  corner.querySelector('svg').addEventListener('click', function () {
    greet();
    if (!calm) randomFirework();
  });

  root.querySelector('.close').addEventListener('click', function () {
    clearInterval(fireworkTimer);
    clearTimeout(timer);
    root.remove(); // it comes back on the next refresh
  });
  setTimeout(greet, 600); // greeting on every page load
})();
