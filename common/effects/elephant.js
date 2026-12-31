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

  const skin = 'fill="#9aa7b5" stroke="#5f6f80" stroke-width="2"';
  const svg =
    '<svg viewBox="0 0 200 200" aria-hidden="true">' +
      // legs and body
      '<rect x="58" y="140" width="30" height="52" rx="12" ' + skin + '/>' +
      '<rect x="112" y="140" width="30" height="52" rx="12" ' + skin + '/>' +
      '<ellipse cx="100" cy="135" rx="55" ry="40" ' + skin + '/>' +
      // ears
      '<g class="ear left"><ellipse cx="42" cy="75" rx="36" ry="44" ' + skin + '/><ellipse cx="44" cy="76" rx="22" ry="30" fill="#e8b4bc"/></g>' +
      '<g class="ear right"><ellipse cx="158" cy="75" rx="36" ry="44" ' + skin + '/><ellipse cx="156" cy="76" rx="22" ry="30" fill="#e8b4bc"/></g>' +
      // head and eyes
      '<ellipse cx="100" cy="76" rx="48" ry="52" ' + skin + '/>' +
      '<circle cx="80" cy="70" r="6" fill="#263238"/><circle cx="120" cy="70" r="6" fill="#263238"/>' +
      '<circle cx="82" cy="68" r="2" fill="#fff"/><circle cx="122" cy="68" r="2" fill="#fff"/>' +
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
