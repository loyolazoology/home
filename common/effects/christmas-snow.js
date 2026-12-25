/* Simple Christmas snow. Dates are controlled by theme.js. */
(function () {
  if (document.getElementById('snow')) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const box = document.createElement('div');
  box.id = 'snow';
  box.setAttribute('aria-hidden', 'true');
  box.style.cssText = 'position:fixed;inset:0;overflow:hidden;pointer-events:none;z-index:9998';

  const style = document.createElement('style');
  style.textContent = '#snow span{position:absolute;top:-30px;color:#9fcbee;animation:snowfall linear infinite}@keyframes snowfall{to{transform:translateY(110vh) rotate(360deg)}}';
  document.head.appendChild(style);

  const count = innerWidth < 700 ? 15 : 30;
  for (let i = 0; i < count; i++) {
    const s = document.createElement('span');
    s.textContent = i % 10 === 0 ? '🎁' : '❄';
    s.style.left = Math.random() * 100 + '%';
    s.style.fontSize = 10 + Math.random() * 12 + 'px';
    s.style.animationDuration = 8 + Math.random() * 8 + 's';
    s.style.animationDelay = -Math.random() * 16 + 's';
    box.appendChild(s);
  }
  document.body.appendChild(box);
})();
