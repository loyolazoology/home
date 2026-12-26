/* Wish card. Today's wishes come from a Google Sheet (see Code.gs). */
(function () {
    const SHEET_URL = 'https://script.google.com/macros/s/AKfycbzOMq0ChkDXPsvkJbmZJFebrqLUjIIgPaDG-rKLvYx_csyJRoUAbVk0tHSUukNCKXd7Lg/exec';


  const pot = `<svg viewBox="0 0 200 160" width="180" aria-hidden="true">
    <circle cx="100" cy="62" r="55" fill="#FFE08A"/>
    <path d="M45 135C55 85 45 45 20 20M155 135C145 85 155 45 180 20" stroke="#4C8C3A" stroke-width="7" fill="none" stroke-linecap="round"/>
    <path d="M62 72C35 90 45 140 100 140S165 90 138 72Z" fill="#B5562B"/>
    <rect x="58" y="62" width="84" height="12" rx="6" fill="#8E3F1E"/>
    <path d="M62 64C55 45 75 40 82 50C85 30 112 30 116 48C128 38 148 48 138 64Z" fill="#FFFDF5" stroke="#E8D9B0"/>
    <path d="M60 100L72 90L86 102L100 90L114 102L128 90L140 100" stroke="#FFD166" stroke-width="4" fill="none"/>
    <path d="M70 152L82 140M130 152L118 140" stroke="#6b4a2b" stroke-width="7" stroke-linecap="round"/>
  </svg>`;

  // Default drawings, chosen from the wish title when Image is empty
  const draw = body => `<svg viewBox="0 0 200 160" width="180" aria-hidden="true">
    <circle cx="100" cy="80" r="70" fill="#FFE08A"/>${body}</svg>`;
  const cake = draw(`
    <rect x="50" y="90" width="100" height="50" rx="8" fill="#E91E63"/>
    <path d="M50 98q12 18 25 0t25 0t25 0t25 0v-8H50Z" fill="#FFFDF5"/>
    <path d="M75 90V62M100 90V56M125 90V62" stroke="#1E88E5" stroke-width="7"/>
    <g fill="#FF7043"><circle cx="75" cy="54" r="6"/><circle cx="100" cy="47" r="6"/><circle cx="125" cy="54" r="6"/></g>`);
  const balloons = draw(`
    <path d="M65 85Q70 125 100 150M100 70V150M135 85Q130 125 100 150" stroke="#777" stroke-width="2" fill="none"/>
    <ellipse cx="65" cy="62" rx="22" ry="27" fill="#E53935"/>
    <ellipse cx="135" cy="62" rx="22" ry="27" fill="#1E88E5"/>
    <ellipse cx="100" cy="47" rx="23" ry="28" fill="#43A047"/>`);

  function picture(title) {
    if (/pongal|பொங்கல்/i.test(title)) return pot;
    if (/birthday/i.test(title)) return cake;
    return balloons;
  }

  // Shows one card, then calls next() when it closes
  function show(wish, next) {
    if (document.getElementById('wish-card')) return;

    const back = document.createElement('div');
    back.id = 'wish-card';
    back.style.cssText = 'position:fixed;inset:0;display:flex;align-items:center;justify-content:center;padding:20px;background:rgba(5,24,56,.55);z-index:10000';
    back.innerHTML = `
      <div role="dialog" aria-modal="true" style="position:relative;width:100%;max-width:340px;background:#FFF9EC;border:3px solid #D4A64A;border-radius:18px;padding:28px 22px;text-align:center;box-shadow:0 20px 50px rgba(0,0,0,.3)">
        <button aria-label="Close" style="position:absolute;top:8px;right:12px;border:0;background:none;font-size:26px;cursor:pointer;color:#6C232E">&times;</button>
        <div class="art"></div>
        <h2 style="margin:12px 0 6px;color:#6C232E;font-family:'Playfair Display',serif"></h2>
        <p style="margin:0;color:#444;font-family:Poppins,sans-serif;font-size:.9rem"></p>
      </div>`;

    const art = back.querySelector('.art');
    if (wish.image) {
      const img = new Image();
      img.src = wish.image;
      img.alt = '';
      img.style.cssText = 'max-width:100%;max-height:220px;margin:0 auto;display:block';
      art.appendChild(img);
    } else {
      art.innerHTML = picture(String(wish.title || ''));
    }
    back.querySelector('h2').textContent = wish.title || 'Greetings';
    back.querySelector('p').textContent = wish.text || '';

    let timer;
    const onKey = e => { if (e.key === 'Escape') close(); };
    function close() {
      clearTimeout(timer);
      removeEventListener('keydown', onKey);
      back.remove();
      if (next) next();
    }
    back.querySelector('button').onclick = close;
    back.onclick = e => { if (e.target === back) close(); };
    addEventListener('keydown', onKey);
    document.body.appendChild(back);
    timer = setTimeout(close, 8000);
  }

  function showAll(list) {
    if (list.length) show(list[0], () => showAll(list.slice(1)));
  }

  fetch(SHEET_URL)
    .then(r => r.json())
    .then(showAll)
    .catch(e => console.warn('Wish card: could not read the sheet', e));
})();
