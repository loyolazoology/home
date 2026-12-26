/* Holy Week theme. Load as holyweek.js?type=maundy, goodfriday, holysaturday or easter. */
(function () {
  if (document.getElementById('holyweek-theme')) return;

  const src = document.currentScript && document.currentScript.src;
  const type = (src && new URL(src).searchParams.get('type')) || 'easter';

  const cross = (x, y, colour) =>
    '<path d="M' + (x - 7) + ' ' + y + 'h14v28h24v14h-24v66h-14v-66h-24v-14h24z" fill="' + colour + '"/>';
  const hill = colour => '<path d="M5 190 Q90 120 175 190Z" fill="' + colour + '"/>';
  const candle =
    '<rect x="128" y="140" width="14" height="48" rx="3" fill="#fff8e1" stroke="#d7ccc8"/>' +
    '<path class="flame" d="M135 118 Q147 134 135 140 Q123 134 135 118Z" fill="#ffb300"/>';

  const days = {
    maundy: {
      colour: '#4a148c',
      text: 'Maundy Thursday<br>Love one another',
      art:
        // chalice and bread
        '<path d="M45 70h60q0 48-30 52q-30-4-30-52z" fill="#ffca28" stroke="#ff8f00" stroke-width="3"/>' +
        '<path d="M70 120h10v44h-10z M48 176q27-20 54 0v8h-54z" fill="#ffb300"/>' +
        '<ellipse cx="132" cy="170" rx="38" ry="18" fill="#c68642"/>' +
        '<path d="M112 162l10 12M128 158l10 14M144 160l8 12" stroke="#f3d7a6" stroke-width="4" stroke-linecap="round"/>'
    },
    goodfriday: {
      colour: '#212121',
      text: 'Good Friday<br>He gave His life for us',
      art: hill('#5d4037') + cross(65, 82, '#6d4c41') + cross(125, 94, '#6d4c41') + cross(90, 40, '#3e2723') +
        '<path d="M70 72 Q90 96 110 72" fill="none" stroke="#6a1b9a" stroke-width="6"/>'
    },
    holysaturday: {
      colour: '#283593',
      text: 'Holy Saturday<br>Waiting in hope',
      art:
        // closed tomb and candle
        '<path d="M8 190 Q10 70 90 70 Q170 70 172 190Z" fill="#78909c"/>' +
        '<circle cx="76" cy="150" r="38" fill="#546e7a" stroke="#37474f" stroke-width="4"/>' +
        candle
    },
    easter: {
      colour: '#2e7d32',
      text: 'He is risen!<br>Happy Easter',
      art:
        // sunrise, empty tomb, cross and lilies
        '<circle class="glow" cx="90" cy="90" r="72" fill="#ffe082"/>' +
        cross(90, 20, '#8d6e63') +
        '<path d="M22 190 Q26 100 90 100 Q154 100 158 190Z" fill="#90a4ae"/>' +
        '<path d="M58 190 Q58 132 90 132 Q122 132 122 190Z" fill="#fff8e1"/>' +
        '<circle cx="142" cy="166" r="26" fill="#607d8b"/>' +
        [24, 46].map(x =>
          '<path d="M' + x + ' 190V158" stroke="#43a047" stroke-width="4"/>' +
          '<path d="M' + (x - 15) + ' 142 Q' + (x - 4) + ' 146 ' + x + ' 136 Q' + (x + 4) + ' 146 ' + (x + 15) + ' 142 Q' + (x + 10) + ' 162 ' + x + ' 162 Q' + (x - 10) + ' 162 ' + (x - 15) + ' 142Z" fill="#fff" stroke="#c5cae9"/>' +
          '<circle cx="' + x + '" cy="149" r="3" fill="#ffb300"/>'
        ).join('')
    }
  };
  const day = days[type] || days.easter;

  const style = document.createElement('style');
  style.textContent = `
    #holyweek-theme{position:fixed;right:8px;bottom:8px;width:180px;z-index:9999;pointer-events:none}
    #holyweek-theme svg{display:block;width:100%;height:auto;overflow:visible}
    #holyweek-theme svg *{pointer-events:auto;cursor:pointer}
    #holyweek-theme .flame,#holyweek-theme .glow{animation:hw-glow 2.5s ease-in-out infinite}
    @keyframes hw-glow{50%{opacity:.55}}
    #holyweek-theme .close{position:absolute;top:0;right:0;width:28px;height:28px;padding:0;border:0;border-radius:50%;background:#555;color:#fff;font:700 18px/28px system-ui,sans-serif;cursor:pointer;pointer-events:auto}
    #holyweek-theme .msg{position:absolute;right:0;bottom:calc(100% + 8px);padding:10px 14px;border:2px solid #ffd43b;border-radius:12px;color:#fff;font:700 16px/1.4 system-ui,sans-serif;text-align:center;white-space:nowrap;opacity:0;visibility:hidden;transition:.6s}
    #holyweek-theme .msg.show{opacity:1;visibility:visible}
    @media (max-width:700px){#holyweek-theme{width:120px}#holyweek-theme .msg{font-size:13px}}
    @media (prefers-reduced-motion:reduce){#holyweek-theme .flame,#holyweek-theme .glow{animation:none}}
  `;
  document.head.appendChild(style);

  const root = document.createElement('div');
  root.id = 'holyweek-theme';
  root.innerHTML =
    '<svg viewBox="0 0 180 200" aria-hidden="true">' + day.art + '</svg>' +
    '<div class="msg" role="status" style="background:' + day.colour + '"></div>' +
    '<button type="button" class="close" aria-label="Close decoration" title="Close">&times;</button>';
  document.body.appendChild(root);

  const msg = root.querySelector('.msg');
  let timer;
  function greet() {
    msg.innerHTML = day.text;
    msg.classList.add('show');
    clearTimeout(timer);
    timer = setTimeout(() => msg.classList.remove('show'), 5000);
  }
  root.querySelector('svg').addEventListener('click', greet);
  root.querySelector('.close').addEventListener('click', () => {
    clearTimeout(timer);
    root.remove(); // it comes back on the next refresh
  });
  setTimeout(greet, 600);
})();
