/* Elephant decoration: bottom-right corner, click for a greeting. */
(function () {
  if (document.getElementById('elephant-theme')) return;

  const GREETING = 'வணக்கம்!'; // change the message here

  const style = document.createElement('style');
  style.textContent = `
    #elephant-theme{position:fixed;right:8px;bottom:8px;width:190px;z-index:9998;pointer-events:none}
    #elephant-theme svg{display:block;width:100%;height:auto;overflow:visible}
    #elephant-theme svg *{pointer-events:auto;cursor:pointer}
    #elephant-theme .ear{animation:flap 2.4s ease-in-out infinite;transform-box:fill-box}
    #elephant-theme .left{transform-origin:100% 40%}
    #elephant-theme .right{transform-origin:0 40%}
    @keyframes flap{50%{transform:scaleX(.88)}}
    #elephant-theme .trunk{animation:swing 3s ease-in-out infinite;transform-origin:100px 90px}
    @keyframes swing{0%,100%{transform:rotate(-4deg)}50%{transform:rotate(4deg)}}
    #elephant-theme button{position:absolute;top:0;right:0;width:28px;height:28px;padding:0;border:0;border-radius:50%;background:#c62828;color:#fff;font:700 18px/28px system-ui,sans-serif;cursor:pointer;pointer-events:auto}
    #elephant-theme .msg{position:absolute;right:0;bottom:calc(100% + 8px);padding:8px 14px;border:2px solid #ffd43b;border-radius:12px;background:#2e7d32;color:#fff;font:700 16px/1.4 system-ui,sans-serif;white-space:nowrap;opacity:0;visibility:hidden;transition:.3s}
    #elephant-theme .msg.show{opacity:1;visibility:visible}
    @media (max-width:700px){
      #elephant-theme{width:90px;right:4px;bottom:4px}
      #elephant-theme button{width:22px;height:22px;font:700 14px/22px system-ui,sans-serif}
      #elephant-theme .msg{font-size:12px;padding:5px 9px}
    }
    @media (prefers-reduced-motion:reduce){#elephant-theme *{animation:none!important}}
  `;
  document.head.appendChild(style);

  const skin = 'fill="url(#eleSkin)" stroke="#56677a" stroke-width="2"';
  const gold = 'fill="#f6c343" stroke="#a8740a" stroke-width="1.5"';
  // a row of round beads or flowers from a list of "x y" points
  function dots(points, r, colours) {
    return points.split(',').map(function (p, i) {
      const d = p.trim().split(' ');
      return '<circle cx="' + d[0] + '" cy="' + d[1] + '" r="' + r + '" fill="' + colours[i % colours.length] + '"/>';
    }).join('');
  }
  const flowers = ['#ff8f00', '#ffd54f', '#ec407a'];
  const svg =
    '<svg viewBox="0 0 200 200" aria-hidden="true">' +
      '<defs><radialGradient id="eleSkin" cx="45%" cy="35%" r="70%"><stop offset="0" stop-color="#c3ced9"/><stop offset="1" stop-color="#8595a8"/></radialGradient></defs>' +
      // legs and body
      '<rect x="58" y="140" width="30" height="52" rx="12" ' + skin + '/>' +
      '<rect x="112" y="140" width="30" height="52" rx="12" ' + skin + '/>' +
      '<ellipse cx="100" cy="135" rx="55" ry="40" ' + skin + '/>' +
      // anklets
      '<rect x="57" y="172" width="32" height="7" rx="3" ' + gold + '/><rect x="111" y="172" width="32" height="7" rx="3" ' + gold + '/>' +
      // ears
      '<g class="ear left"><ellipse cx="42" cy="75" rx="36" ry="44" ' + skin + '/><ellipse cx="44" cy="76" rx="22" ry="30" fill="#e8b4bc"/></g>' +
      '<g class="ear right"><ellipse cx="158" cy="75" rx="36" ry="44" ' + skin + '/><ellipse cx="156" cy="76" rx="22" ry="30" fill="#e8b4bc"/></g>' +
      // ear rings
      dots('22 108,178 108', 7, ['#f6c343']) +
      // head and eyes
      '<ellipse cx="100" cy="76" rx="48" ry="52" ' + skin + '/>' +
      '<circle cx="80" cy="70" r="6" fill="#263238"/><circle cx="120" cy="70" r="6" fill="#263238"/>' +
      '<circle cx="82" cy="68" r="2" fill="#fff"/><circle cx="122" cy="68" r="2" fill="#fff"/>' +
      // rosy cheeks and lashes
      '<g fill="#ec8fa0" opacity=".55"><ellipse cx="68" cy="86" rx="9" ry="6"/><ellipse cx="132" cy="86" rx="9" ry="6"/></g>' +
      '<path d="M70 63 Q80 56 90 63 M110 63 Q120 56 130 63" fill="none" stroke="#263238" stroke-width="2.5" stroke-linecap="round"/>' +
      // golden forehead ornament with a red cloth border
      '<path d="M70 32 Q100 18 130 32 Q122 54 100 82 Q78 54 70 32Z" fill="#c62828"/>' +
      '<path d="M77 34 Q100 24 123 34 Q115 52 100 73 Q85 52 77 34Z" ' + gold + '/>' +
      dots('86 37,95 33,105 33,114 37,93 47,107 47,100 58', 3.5, ['#fff3c4', '#2e7d32']) +
      // flower garland and bell
      dots('55 118,62 131,72 141,128 141,138 131,145 118', 7, flowers) +
      dots('76 152,66 158,134 152,142 160', 5, flowers) +
      '<path d="M140 166 Q140 154 148 154 Q156 154 156 166Z" ' + gold + '/><circle cx="148" cy="168" r="3" fill="#a8740a"/>' +
      // tusks and trunk
      '<path d="M80 100 Q66 122 52 114 Q68 112 72 94Z M120 100 Q134 122 148 114 Q132 112 128 94Z" fill="#fff8e1" stroke="#bcaa84" stroke-width="1.5"/>' +
      '<g class="trunk"><path d="M84 86 Q88 130 90 148 Q94 174 122 166 Q134 160 128 150 Q120 144 118 154 Q108 160 108 144 Q108 120 116 86Z" ' + skin + '/>' +
        '<path d="M91 112 q9 4 18 0 M92 126 q8 4 16 0 M93 140 q7 4 15 0" fill="none" stroke="#5f6f80" stroke-width="2" stroke-linecap="round"/></g>' +
    '</svg>';

  const root = document.createElement('div');
  root.id = 'elephant-theme';
  root.innerHTML = svg + '<div class="msg" role="status"></div><button type="button" aria-label="Close elephant decoration">&times;</button>';
  document.body.appendChild(root);

  const msg = root.querySelector('.msg');
  let timer;
  function greet() {
    msg.textContent = GREETING;
    msg.classList.add('show');
    clearTimeout(timer);
    timer = setTimeout(function () { msg.classList.remove('show'); }, 4000);
  }
  root.querySelector('svg').addEventListener('click', greet);
  root.querySelector('button').addEventListener('click', function () {
    clearTimeout(timer);
    root.remove(); // it comes back on the next refresh
  });
  setTimeout(greet, 600);
})();
