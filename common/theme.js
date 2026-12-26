/* FESTIVAL SWITCH. Edit only this list; it applies to every page.
   from / to are MM-DD and repeat every year.
   FORCE: '' = by date, 'off' = no effects, or a name such as 'pongal'.
   To preview one page: add ?theme=pongal to its address. */
(function () {
  const FORCE = '';
  const THEMES = [
     /*{ name: 'christmas', from: '12-15', to: '01-05', script: '/common/effects/christmas-snow.js' },*/
      { name: 'newyear', from: '12-15', to: '01-07', script: '/common/effects/newyear.js' },
     { name: 'pongal', from: '01-13', to: '01-07', script: '/common/effects/pongal.js' },
     { name: 'pongal', from: '01-13', to: '01-17', script: '/common/effects/wish-card.js',
      title: 'Happy Pongal', text: 'Wishing you a joyful harvest festival.',
      image: '' /* optional: '/common/images/pongal.png' replaces the drawing */ } 
  ];
  const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata', month: '2-digit', day: '2-digit' }).format(new Date()).slice(-5);
  const inRange = t => t.from <= t.to ? today >= t.from && today <= t.to : today >= t.from || today <= t.to;
  const pick = new URLSearchParams(location.search).get('theme') || FORCE;
  if (pick === 'off') return;
  THEMES.filter(t => pick ? t.name === pick : inRange(t)).forEach(t => {
    window.WISH = t;
    const s = document.createElement('script');
    s.src = t.script;
    document.body.appendChild(s);
  });
})();
