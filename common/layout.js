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
})();
