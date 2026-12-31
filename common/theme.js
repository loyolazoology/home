/* FESTIVAL SWITCH. Edit only this list; it applies to every page.
   from / to are MM-DD and repeat every year.
   FORCE: '' = by date, 'off' = no effects, or a name such as 'cia1'.
   To preview one page: add ?theme=cia1 to its address. */
(function () {
  const FORCE = '';
  const THEMES = [
    // Festivals
    { name: 'christmas', from: '12-15', to: '12-30', script: '/common/effects/christmas-snow.js' },
    { name: 'newyear', from: '12-31', to: '01-02', script: '/common/effects/newyear.js' },
    { name: 'pongal', from: '01-13', to: '01-17', script: '/common/effects/pongal.js' },
    {name: 'holyweek', from: '03-25', to:'03-28', script: '/common/effects/holyweek.js'},
    {name:'elephant', from: '10-08', to: '20-08', script: '/common/effects/elephant.js'},

    // Exams (sample dates, change to your college timetable)
    { name: 'cia1',      from: '01-20', to: '01-28', script: '/common/effects/exam.js?type=cia1' },
    { name: 'cia2',      from: '03-16', to: '03-23', script: '/common/effects/exam.js?type=cia2' },
    { name: 'practical', from: '03-29', to: '04-02', script: '/common/effects/exam.js?type=practical' },
    { name: 'semester',  from: '04-06', to: '04-23', script: '/common/effects/exam.js?type=semester' }
  ];

  // Wish card: checks the Google Sheet every day, on top of any theme
  const WISH_CARD = '/common/effects/wish-card.js';

  const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata', month: '2-digit', day: '2-digit' }).format(new Date()).slice(-5);
  const inRange = t => t.from <= t.to ? today >= t.from && today <= t.to : today >= t.from || today <= t.to;
  const pick = new URLSearchParams(location.search).get('theme') || FORCE;
  if (pick === 'off') return;

  function load(src) {
    const s = document.createElement('script');
    s.src = src;
    document.body.appendChild(s);
  }
  THEMES.filter(t => pick ? t.name === pick : inRange(t)).forEach(t => load(t.script));
  load(WISH_CARD);
})();
