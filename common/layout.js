/* Loads the common header, footer and festival theme into every page. */
(function () {
  const CSS = [
    'https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=Poppins:wght@400;500;600;700&display=swap',
    'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css'
  ];
  const sheet = href => Object.assign(document.createElement('link'), { rel: 'stylesheet', href });
  CSS.forEach(u => document.head.appendChild(sheet(u)));

  /* Shadow DOM keeps page CSS and header/footer CSS from breaking each other. */
  function include(tag, file, ready) {
    customElements.define(tag, class extends HTMLElement {
      async connectedCallback() {
        const root = this.attachShadow({ mode: 'open' });
        try {
          const res = await fetch(file);
          if (!res.ok) throw new Error(res.status);
          root.innerHTML = await res.text();
          root.prepend(sheet(CSS[1]));
          ready(root);
        } catch (e) { console.error('Could not load ' + file, e); }
      }
    });
  }

  include('site-header', '/common/header.html', root => {
    const fmt = o => new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', ...o });
    (function tick() {
      const now = new Date();
      root.getElementById('date').textContent = fmt({ weekday: 'long', day: '2-digit', month: 'long', year: 'numeric' }).format(now);
      root.getElementById('time').textContent = fmt({ hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true }).format(now).toUpperCase() + ' IST';
      setTimeout(tick, 1000);
    })();

    const menu = root.querySelector('.menu');
    root.querySelector('.burger').onclick = e => e.currentTarget.setAttribute('aria-expanded', menu.classList.toggle('open'));
    const drops = [...root.querySelectorAll('.drop')];
    const closeAll = except => drops.forEach(d => { if (d !== except) { d.classList.remove('open'); d.firstElementChild.setAttribute('aria-expanded', false); } });
    drops.forEach(d => d.firstElementChild.onclick = () => { closeAll(d); d.firstElementChild.setAttribute('aria-expanded', d.classList.toggle('open')); });
    document.addEventListener('click', e => { if (!e.composedPath().some(n => drops.includes(n))) closeAll(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeAll(); });

    const here = location.pathname.replace(/index\.html$/, '');
    root.querySelectorAll('.menu a').forEach(a => { if (a.getAttribute('href') === here) a.setAttribute('aria-current', 'page'); });
    /* remove the space reserved while the header was loading */
root.host.style.minHeight = 'auto';

/* menu animations */
const style = document.createElement('style');
style.textContent = `
  .menu a, .drop > :first-child {
    background-image: linear-gradient(#D4A64A, #D4A64A);
    background-repeat: no-repeat;
    background-position: left bottom;
    background-size: 0 3px;
    transition: background-size .3s ease;
  }
  .menu a:hover, .menu a:focus-visible, .menu a[aria-current="page"],
  .drop > :first-child:hover, .drop.open > :first-child {
    background-size: 100% 3px;
  }
  .menu.open, .drop.open > :last-child { animation: menuIn .3s ease; }
  @keyframes menuIn { from { opacity: 0; translate: 0 -10px; } }
  @media (prefers-reduced-motion: reduce) {
    * { animation: none !important; transition: none !important; }
  }
`;
root.appendChild(style);
  });

  include('site-footer', '/common/footer.html', async root => {
    const total = root.getElementById('totalCount'), today = root.getElementById('todayCount');
    if (!total) return;
    const URL_ = 'https://script.google.com/macros/s/AKfycbz69S3MGDIYNPr8MLjQGQX841h4kpSNLFv_5WCvNPb7GOcMa_gZm_kVQxgcAd1uweuMpA/exec';
    try {
      const { ip } = await (await fetch('https://api.ipify.org?format=json')).json();
      const data = JSON.parse(await (await fetch(URL_ + '?ip=' + ip)).text());
      total.textContent = data.total.toLocaleString();
      today.textContent = data.today;
    } catch (e) { total.textContent = '--'; console.error('Visitor counter', e); }
    total.classList.remove('shimmer');
  });

  const theme = document.createElement('script');
  theme.src = '/common/theme.js';
  document.head.appendChild(theme);

  const up = document.createElement('button');
up.textContent = '↑';
up.setAttribute('aria-label', 'Return to top');
up.style.cssText = 'position:fixed;right:20px;bottom:20px;width:44px;height:44px;border:0;border-radius:50%;background:#0b3d2e;color:#fff;font-size:20px;cursor:pointer;z-index:9999;display:none;box-shadow:0 4px 12px rgba(0,0,0,.3)';
up.onclick = () => window.scrollTo({ top: 0, behavior: 'smooth' });
document.body.appendChild(up);
window.addEventListener('scroll', () => up.style.display = window.scrollY > 300 ? 'block' : 'none');
})();
