/* Greeting card in the corner. Text and picture come from theme.js. */
(function () {
  const t = window.WISH || {};
  const key = 'wish-closed-' + t.name;
  try { if (sessionStorage.getItem(key)) return; } catch (e) {}

  /* Original drawing: sun, sugarcane and an overflowing pot. */
  const art = `<svg viewBox="0 0 120 100" width="120" height="100" aria-hidden="true">
    <circle cx="60" cy="34" r="24" fill="#FFC93C"/>
    <g stroke="#4E8B3A" stroke-width="6" stroke-linecap="round"><path d="M16 92V28M104 92V28"/></g>
    <g stroke="#6FAE4F" stroke-width="3" fill="none" stroke-linecap="round"><path d="M16 30q-12-14-14-4M16 30q4-22 16-14M104 30q12-14 14-4M104 30q-4-22-16-14"/></g>
    <path d="M36 56h48q10 30-12 36H48q-22-6-12-36z" fill="#A9502C"/>
    <rect x="34" y="50" width="52" height="8" rx="4" fill="#7C3418"/>
    <path d="M39 50q2-12 12-8q5-12 16-4q12-4 14 12z" fill="#FFF8E8"/>
    <path d="M36 68q24 9 48 0" stroke="#FFD96A" stroke-width="3" fill="none"/>
  </svg>`;

  const box = document.createElement('div');
  box.setAttribute('role', 'status');
  box.style.cssText = 'position:fixed;right:16px;bottom:16px;z-index:99999;background:#fff;border-top:5px solid #D4A64A;border-radius:14px;box-shadow:0 14px 40px rgba(5,24,56,.3);padding:18px 20px 14px;max-width:230px;text-align:center;font-family:Poppins,sans-serif;color:#23365D';
  const close = document.createElement('button');
  close.type = 'button';
  close.setAttribute('aria-label', 'Close greeting');
  close.innerHTML = '<i class="fa-solid fa-xmark"></i>';
  close.style.cssText = 'position:absolute;right:8px;top:6px;border:0;background:none;cursor:pointer;color:#6C232E;font-size:16px';
  close.onclick = () => { box.remove(); try { sessionStorage.setItem(key, '1'); } catch (e) {} };

  let picture;
  if (t.image) { picture = document.createElement('img'); picture.src = t.image; picture.alt = ''; picture.style.maxWidth = '100%'; }
  else { picture = document.createElement('div'); picture.innerHTML = art; }
  const h = document.createElement('div'); h.textContent = t.title || ''; h.style.cssText = 'font:700 19px "Playfair Display",serif;color:#6C232E';
  const p = document.createElement('div'); p.textContent = t.text || ''; p.style.fontSize = '12px';
  box.append(close, picture, h, p);
  document.body.appendChild(box);
})();
