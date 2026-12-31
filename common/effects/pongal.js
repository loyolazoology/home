/* Pongal theme: pot + sugarcane, cow, paddy field and sun. Dates are controlled by theme.js. */
(function () {
  if (document.getElementById('pongal-theme')) return;

  const style = document.createElement('style');
  style.textContent = `
    #pongal-theme{position:fixed;inset:0;overflow:hidden;pointer-events:none;z-index:9998}
    #pongal-theme svg{display:block;overflow:visible}

    #pongal-paddy{position:absolute;left:0;bottom:0;width:100%;height:80px}
    #pongal-paddy .clump{animation:sway 3.5s ease-in-out infinite;transform-box:fill-box;transform-origin:50% 100%}
    @keyframes sway{0%,100%{transform:rotate(-3deg)}50%{transform:rotate(3deg)}}

    #pongal-sun{position:absolute;left:12px;top:12px;width:100px;pointer-events:auto;cursor:pointer;animation:rise 2s ease-out both}
    #pongal-sun svg{width:100%;height:auto;filter:drop-shadow(0 0 12px #ffb300)}
    #pongal-sun .rays{animation:spin 30s linear infinite;transform-origin:60px 60px}
    @keyframes spin{to{transform:rotate(360deg)}}
    @keyframes rise{from{opacity:0;transform:translateY(-60px)}}

    #pongal-corner{position:absolute;right:8px;bottom:12px;width:210px}
    #pongal-corner>svg{width:100%;height:auto}
    #pongal-corner>svg *{pointer-events:auto;cursor:pointer}
    #pongal-corner .flame{animation:flicker .5s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:50% 100%}
    @keyframes flicker{to{transform:scaleY(1.3)}}
    #pongal-corner .steam{animation:steam 2.5s ease-out infinite;opacity:0}
    @keyframes steam{20%{opacity:.8}100%{opacity:0;transform:translateY(-28px)}}

    #pongal-cow{position:absolute;left:8px;bottom:12px;width:170px}
    #pongal-cow svg{width:100%;height:auto}
    #pongal-cow svg *{pointer-events:auto;cursor:pointer}
    #pongal-cow .tail{animation:wag 1.8s ease-in-out infinite;transform-origin:36px 58px}
    @keyframes wag{50%{transform:rotate(14deg)}}
    #pongal-cow .head{animation:nod 3s ease-in-out infinite;transform-origin:130px 62px}
    @keyframes nod{50%{transform:rotate(5deg)}}

    #pongal-theme .close{position:absolute;top:0;right:0;width:28px;height:28px;padding:0;border:0;border-radius:50%;background:#c62828;color:#fff;font:700 18px/28px system-ui,sans-serif;cursor:pointer;pointer-events:auto;box-shadow:0 2px 6px rgba(0,0,0,.35)}
    #pongal-theme .close:hover{background:#8e1b1b}
    #pongal-theme .msg{position:absolute;right:0;bottom:calc(100% + 8px);padding:10px 14px;border:2px solid #ffd43b;border-radius:12px;background:#2e7d32;color:#fff;font:700 16px/1.4 system-ui,sans-serif;text-align:center;white-space:nowrap;box-shadow:0 0 14px #ffb300;opacity:0;visibility:hidden;transform:translateY(8px);transition:.3s}
    #pongal-theme .msg.show{opacity:1;visibility:visible;transform:none}

    /* Phones: everything much smaller */
    @media (max-width:700px){
      #pongal-corner{width:96px;right:4px;bottom:8px}
      #pongal-cow{width:84px;left:4px;bottom:8px}
      #pongal-sun{width:44px;left:6px;top:6px}
      #pongal-paddy{height:36px}
      #pongal-theme .msg{font-size:12px;padding:6px 9px}
      #pongal-theme .close{width:22px;height:22px;font:700 14px/22px system-ui,sans-serif}
    }
    @media (prefers-reduced-motion:reduce){#pongal-theme *,#pongal-sun{animation:none!important}}
  `;
  document.head.appendChild(style);

  /* ---------- Sun ---------- */
  let rays = '';
  for (let i = 0; i < 12; i++) {
    rays += '<path d="M54 24 L60 2 L66 24 Z" fill="#ffb300" transform="rotate(' + i * 30 + ' 60 60)"/>';
  }
  const sun =
    '<svg viewBox="0 0 120 120" aria-hidden="true">' +
      '<g class="rays">' + rays + '</g>' +
      '<circle cx="60" cy="60" r="33" fill="#ffd43b" stroke="#ff8f00" stroke-width="3"/>' +
      '<circle cx="49" cy="54" r="3.5" fill="#5d4037"/><circle cx="71" cy="54" r="3.5" fill="#5d4037"/>' +
      '<path d="M46 68 Q60 82 74 68" fill="none" stroke="#5d4037" stroke-width="3" stroke-linecap="round"/>' +
    '</svg>';

  /* ---------- Sugarcane ---------- */
  // One cane from (x, 196) upwards, tilted by angle
  function cane(x, angle) {
    let s = '<g transform="rotate(' + angle + ' ' + x + ' 196)">' +
            '<rect x="' + (x - 5) + '" y="44" width="10" height="152" rx="3" fill="#6a1b4d"/>';
    for (let y = 66; y < 190; y += 24) {
      s += '<rect x="' + (x - 6) + '" y="' + y + '" width="12" height="3" rx="1" fill="#d7ccc8"/>';
    }
    ['-34 4', '34 4', '-22 -26', '24 -24', '2 -40'].forEach(function (p, i) {
      const d = p.split(' ').map(Number);
      s += '<path d="M' + x + ' 48 Q' + (x + d[0] / 2) + ' ' + (20 + d[1] / 2) + ' ' + (x + d[0]) + ' ' + (38 + d[1]) +
           ' Q' + (x + d[0] / 4) + ' ' + (30 + d[1] / 3) + ' ' + x + ' 48Z" fill="' + (i % 2 ? '#43a047' : '#66bb6a') + '"/>';
    });
    return s + '</g>';
  }

  /* ---------- Pongal pot ---------- */
  const corner =
    '<svg viewBox="0 0 180 200" aria-hidden="true">' +
      cane(128, 6) + cane(148, 13) +
      // steam
      '<g fill="none" stroke="#cfd8dc" stroke-width="4" stroke-linecap="round">' +
        '<path class="steam" d="M62 66 q-8 -9 0 -18 t0 -18"/>' +
        '<path class="steam" style="animation-delay:-.8s" d="M82 60 q8 -9 0 -18 t0 -18"/>' +
        '<path class="steam" style="animation-delay:-1.6s" d="M102 66 q-8 -9 0 -18 t0 -18"/>' +
      '</g>' +
      // stove bricks, wood and fire
      '<rect x="28" y="170" width="24" height="26" rx="3" fill="#a1452f"/>' +
      '<rect x="112" y="170" width="24" height="26" rx="3" fill="#a1452f"/>' +
      '<path d="M52 194 L112 182 M52 182 L112 194" stroke="#6d4c41" stroke-width="7" stroke-linecap="round"/>' +
      '<path class="flame" d="M60 190 Q56 172 68 164 Q68 176 76 178 Q74 160 86 152 Q86 170 96 174 Q102 170 100 162 Q112 178 102 190Z" fill="#ff7043"/>' +
      '<path class="flame" style="animation-delay:-.25s" d="M70 190 Q68 178 76 172 Q80 182 84 170 Q96 180 92 190Z" fill="#ffd740"/>' +
      // pot
      '<path d="M54 88 Q20 108 28 138 Q38 172 82 172 Q126 172 136 138 Q144 108 110 88Z" fill="#bf5b2c"/>' +
      '<rect x="50" y="78" width="64" height="14" rx="6" fill="#8d3b1b"/>' +
      // overflowing pongal
      '<path d="M54 80 Q52 66 66 70 Q70 56 84 64 Q98 56 102 70 Q114 68 110 80 Q114 98 106 100 Q100 102 102 88 Q94 84 90 90 Q88 112 80 110 Q74 108 76 90 Q68 84 64 92 Q56 100 56 90Z" fill="#fff8e1"/>' +
      // decoration
      '<path d="M30 122 Q82 140 134 122" fill="none" stroke="#fff" stroke-width="3"/>' +
      '<path d="M32 146 Q82 164 132 146" fill="none" stroke="#fff" stroke-width="3"/>' +
      '<g fill="#ffd740"><circle cx="46" cy="138" r="4"/><circle cx="64" cy="144" r="4"/><circle cx="82" cy="146" r="4"/><circle cx="100" cy="144" r="4"/><circle cx="118" cy="138" r="4"/></g>' +
      // turmeric plant tied around the neck
      '<path d="M52 94 Q82 102 112 94" fill="none" stroke="#fbc02d" stroke-width="4"/>' +
      '<path d="M54 95 Q34 92 30 112 Q48 112 54 95Z M110 95 Q130 92 134 112 Q116 112 110 95Z" fill="#388e3c"/>' +
    '</svg>';

  /* ---------- Cow (decorated for Mattu Pongal) ---------- */
  let legs = '';
  [44, 60, 96, 112].forEach(function (x) {
    legs += '<rect x="' + x + '" y="88" width="10" height="34" rx="4" fill="#f5efe6" stroke="#8d6e63" stroke-width="2"/>' +
            '<rect x="' + x + '" y="115" width="10" height="8" rx="2" fill="#4e342e"/>';
  });
  const cow =
    '<svg viewBox="0 0 180 126" aria-hidden="true">' +
      '<g class="tail"><path d="M36 58 Q14 66 18 100" fill="none" stroke="#8d6e63" stroke-width="4" stroke-linecap="round"/>' +
        '<ellipse cx="18" cy="104" rx="5" ry="9" fill="#4e342e"/></g>' +
      legs +
      // hump, body and patches
      '<ellipse cx="104" cy="52" rx="17" ry="14" fill="#f5efe6" stroke="#8d6e63" stroke-width="2"/>' +
      '<rect x="32" y="50" width="98" height="48" rx="23" fill="#f5efe6" stroke="#8d6e63" stroke-width="2"/>' +
      '<path d="M52 56 q18 -4 16 12 q-4 12 -18 6 q-8 -10 2 -18Z M86 80 q14 -6 16 8 q-8 10 -18 6Z" fill="#bf8f6b"/>' +
      // head: small curved horns, soft ears, big eyes
      '<g class="head">' +
        '<path d="M132 38 Q123 33 124 22 Q132 26 139 33Z M152 38 Q161 33 160 22 Q152 26 145 33Z" fill="#d7b98e" stroke="#8d6e63" stroke-width="1.5" stroke-linejoin="round"/>' +
        '<path d="M126 45 Q112 38 105 48 Q114 58 127 53Z M158 45 Q172 38 179 48 Q170 58 157 53Z" fill="#bf8f6b" stroke="#8d6e63" stroke-width="1.5"/>' +
        '<path d="M142 31 C160 31 165 46 160 62 C158 80 152 85 142 85 C132 85 126 80 124 62 C119 46 124 31 142 31Z" fill="#f5efe6" stroke="#8d6e63" stroke-width="2"/>' +
        '<ellipse cx="142" cy="73" rx="16" ry="11" fill="#f3c1b6"/>' +
        '<ellipse cx="136" cy="72" rx="2" ry="3" fill="#8d5a50"/><ellipse cx="148" cy="72" rx="2" ry="3" fill="#8d5a50"/>' +
        '<ellipse cx="133" cy="54" rx="3.5" ry="4.5" fill="#3e2723"/><ellipse cx="151" cy="54" rx="3.5" ry="4.5" fill="#3e2723"/>' +
        '<circle cx="134" cy="52" r="1.3" fill="#fff"/><circle cx="152" cy="52" r="1.3" fill="#fff"/>' +
        // neck rope and brass bell
        '<path d="M128 83 Q142 94 156 83" fill="none" stroke="#c62828" stroke-width="4" stroke-linecap="round"/>' +
        '<path d="M136 101 Q136 89 142 89 Q148 89 148 101Z" fill="#f9a825" stroke="#a66b00" stroke-width="1.5"/>' +
        '<circle cx="142" cy="102" r="2.5" fill="#a66b00"/>' +
      '</g>' +
    '</svg>';

  const root = document.createElement('div');
  root.id = 'pongal-theme';
  root.innerHTML =
    '<div id="pongal-paddy" aria-hidden="true"></div>' +
    '<div id="pongal-sun">' + sun + '</div>' +
    '<div id="pongal-cow">' + cow + '</div>' +
    '<div id="pongal-corner">' + corner +
      '<div class="msg" role="status"></div>' +
      '<button type="button" class="close" aria-label="Close Pongal decoration" title="Close">&times;</button>' +
    '</div>';
  document.body.appendChild(root);

  /* ---------- Paddy field, redrawn to fit the screen width ---------- */
  const paddy = root.querySelector('#pongal-paddy');
  function drawPaddy() {
    // widen the drawing on short strips so the plants keep their shape on phones
    const w = innerWidth * 80 / (paddy.clientHeight || 80);
    let clumps = '';
    for (let x = 0, n = 0; x <= w + 26; x += 26, n++) {
      const h = 46 + (n * 17) % 28;
      let c = '';
      [-18, -9, 0, 9, 18].forEach(function (dx, i) {
        const top = 80 - h + Math.abs(dx) * 0.8;
        c += '<path d="M' + x + ' 80 Q' + (x + dx * 0.3) + ' ' + (top + 8) + ' ' + (x + dx) + ' ' + top +
             '" fill="none" stroke="' + (i % 2 ? '#7cb342' : '#558b2f') + '" stroke-width="3" stroke-linecap="round"/>';
        // golden grains on the drooping tips
        if (i % 2) {
          for (let g = 0; g < 4; g++) {
            c += '<ellipse cx="' + (x + dx + (dx < 0 ? -g : g) * 2.5) + '" cy="' + (top + g * 4) + '" rx="2" ry="3.5" fill="#f9c22e"/>';
          }
        }
      });
      clumps += '<g class="clump" style="animation-delay:-' + (n % 7) * 0.5 + 's">' + c + '</g>';
    }
    paddy.innerHTML = '<svg width="100%" height="100%" viewBox="0 0 ' + w + ' 80" preserveAspectRatio="none">' + clumps + '</svg>';
  }
  drawPaddy();
  let resizeTimer;
  function onResize() {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(drawPaddy, 200);
  }
  addEventListener('resize', onResize);

  /* ---------- Greeting ---------- */
  // Clicking the pot, sugarcane, cow or sun shows the greeting for 4 seconds
  const msg = root.querySelector('.msg');
  let timer;
  function greet() {
    msg.innerHTML = 'Happy Pongal 2027<br>பொங்கலோ பொங்கல்!';
    msg.classList.add('show');
    clearTimeout(timer);
    timer = setTimeout(function () { msg.classList.remove('show'); }, 4000);
  }
  root.addEventListener('click', function (e) {
    if (e.target.closest('#pongal-corner>svg, #pongal-cow svg, #pongal-sun')) greet();
  });

  root.querySelector('.close').addEventListener('click', function () {
    removeEventListener('resize', onResize);
    clearTimeout(timer);
    root.remove(); // it comes back on the next refresh
  });
  setTimeout(greet, 600); // greeting on every page load
})();
