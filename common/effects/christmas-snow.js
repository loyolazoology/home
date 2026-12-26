/* Christmas snow + glowing tree. Dates are controlled by theme.js. */
(function () {
  if (document.getElementById('snow') || document.getElementById('xmas-tree')) return;

  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Load Font Awesome 6 if the page does not already have it
  if (!document.querySelector('link[href*="font-awesome/6"], link[href*="fontawesome-free@6"]')) {
    const fa = document.createElement('link');
    fa.rel = 'stylesheet';
    fa.href = 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css';
    document.head.appendChild(fa);
  }

  const style = document.createElement('style');
  style.textContent = `
    #snow{position:fixed;inset:0;overflow:hidden;pointer-events:none;z-index:9998}
    #snow i{position:absolute;top:-30px;color:#9fcbee;animation:snowfall linear infinite}
    #snow i.fa-gift{color:#d6343f}
    @keyframes snowfall{to{transform:translateY(110vh) rotate(360deg)}}

    #xmas-tree{position:fixed;right:12px;bottom:8px;width:150px;z-index:9999;pointer-events:none}
    #xmas-tree svg{display:block;width:100%;height:auto;overflow:visible}
    #xmas-tree .light{animation:twinkle 1.6s ease-in-out infinite;filter:drop-shadow(0 0 3px currentColor) drop-shadow(0 0 6px currentColor);fill:currentColor}
    @keyframes twinkle{50%{opacity:.25}}
    #xmas-tree .star{position:absolute;top:-4px;left:50%;transform:translateX(-50%);font-size:26px;color:#ffd43b;text-shadow:0 0 8px #ffd43b,0 0 18px #ffb300;animation:starglow 2s ease-in-out infinite}
    @keyframes starglow{50%{text-shadow:0 0 3px #ffd43b}}
    #xmas-tree .gift{position:absolute;bottom:0;font-size:24px}
    #xmas-tree .close{position:absolute;top:0;right:0;width:28px;height:28px;padding:0;border:0;border-radius:50%;background:#c62828;color:#fff;font-size:15px;line-height:28px;cursor:pointer;pointer-events:auto;box-shadow:0 2px 6px rgba(0,0,0,.35)}
    #xmas-tree .close:hover{background:#8e1b1b}
    @media (max-width:700px){#xmas-tree{width:100px}#xmas-tree .star{font-size:18px}#xmas-tree .gift{font-size:17px}}
    @media (prefers-reduced-motion:reduce){#xmas-tree .light,#xmas-tree .star{animation:none}}
  `;
  document.head.appendChild(style);

  /* ---------- Falling snow (skipped for reduced motion) ---------- */
  if (!calm) {
    const box = document.createElement('div');
    box.id = 'snow';
    box.setAttribute('aria-hidden', 'true');

    const count = innerWidth < 700 ? 15 : 30;
    for (let i = 0; i < count; i++) {
      const s = document.createElement('i');
      s.className = 'fa-solid ' + (i % 10 === 0 ? 'fa-gift' : 'fa-snowflake');
      s.style.left = Math.random() * 100 + '%';
      s.style.fontSize = 10 + Math.random() * 12 + 'px';
      s.style.animationDuration = 8 + Math.random() * 8 + 's';
      s.style.animationDelay = -Math.random() * 16 + 's';
      box.appendChild(s);
    }
    document.body.appendChild(box);
  }

  /* ---------- Christmas tree ---------- */
  // Stay hidden if the visitor already closed it in this session
  try { if (sessionStorage.getItem('xmasTreeClosed')) return; } catch (e) {}

  // [x, y, colour]
  const lights = [
    [68, 52, '#ff5252'], [86, 62, '#ffd740'],
    [56, 82, '#40c4ff'], [77, 88, '#ff5252'], [98, 96, '#69f0ae'],
    [45, 116, '#ffd740'], [69, 122, '#e040fb'], [92, 126, '#40c4ff'], [112, 134, '#ff5252'],
    [33, 152, '#69f0ae'], [58, 157, '#ff5252'], [84, 161, '#ffd740'], [108, 164, '#e040fb'], [125, 168, '#40c4ff']
  ];
  const bulbs = lights.map(function (l, i) {
    return '<circle class="light" cx="' + l[0] + '" cy="' + l[1] + '" r="4" style="color:' + l[2] +
           ';animation-delay:-' + (i % 4) * 0.4 + 's"/>';
  }).join('');

  const tree = document.createElement('div');
  tree.id = 'xmas-tree';
  tree.innerHTML =
    '<svg viewBox="0 0 150 200" aria-hidden="true">' +
      '<rect x="65" y="170" width="20" height="26" rx="2" fill="#6d4c41"/>' +
      '<path d="M75 76 L142 176 Q75 190 8 176 Z" fill="#1b5e20"/>' +
      '<path d="M75 46 L128 138 Q75 150 22 138 Z" fill="#2e7d32"/>' +
      '<path d="M75 18 L112 98 Q75 110 38 98 Z" fill="#388e3c"/>' +
      '<path d="M45 101 Q75 92 108 82 M32 141 Q75 134 122 116" fill="none" stroke="#ffca28" stroke-width="2" opacity=".7"/>' +
      bulbs +
    '</svg>' +
    '<i class="fa-solid fa-star star" aria-hidden="true"></i>' +
    '<i class="fa-solid fa-gift gift" aria-hidden="true" style="left:8px;color:#d32f2f"></i>' +
    '<i class="fa-solid fa-gift gift" aria-hidden="true" style="right:10px;color:#1976d2"></i>' +
    '<button type="button" class="close" aria-label="Close Christmas tree" title="Close">' +
      '<i class="fa-solid fa-xmark" aria-hidden="true"></i>' +
    '</button>';

  tree.querySelector('.close').addEventListener('click', function () {
    tree.remove();
    try { sessionStorage.setItem('xmasTreeClosed', '1'); } catch (e) {}
  });
  document.body.appendChild(tree);
})();
