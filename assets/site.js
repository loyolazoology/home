/* Shared header: clock, crest, name and menu. Edit MENU to change the menu. */
const CREST = 'https://loyolazoology.github.io/home/loyola_college_crest.svg';
const WIX = 'https://loyolazoology.wixsite.com/az-bt/';
const PAGES = {
  college: ['About Loyola College', 'about/loyola-college.html'],
  department: ['About the Department', 'about/department.html'],
  zalc: ['About ZALC', 'about/zalc.html'],
  media: ['Media and Digital Innovation Team', 'about/az-bt.html'],
  achievements: ['Achievements', 'widgets/achievement/portal.html'],
  alumni: ['Alumni', WIX + 'alumni'],
  announcements: ['Announcements', 'widgets/announcement/portal.html'],
  events: ['Events', 'widgets/events/portal.html'],
  resources: ['Resources', 'widgets/resource/portal.html'],
  spotlight: ['Student Spotlight', WIX + 'student-spotlight'],
  members: ['ZALC Members', 'widgets/zalc/portal.html'],
  studentTT: ['Student Timetable', 'widgets/student-timetable/index.html'],
  examTT: ['Exam Timetable', 'widgets/exam-timetable/index.html'],
  staffTT: ['Staff Timetable', 'widgets/staff-timetable/index.html'],
  examPrint: ['Exam Timetable Print', 'widgets/exam-timetable/index.html'],
  attendance: ['Physical Attendance Request', '']
};
const MENU = [
  ['Home', 'fa-house', 'index.html'],
  ['About Us', 'fa-circle-info', [['college', 'fa-building-columns'], ['department', 'fa-microscope'], ['zalc', 'fa-people-group'], ['media', 'fa-photo-film']]],
  ['Portal', 'fa-table-cells-large', [['achievements', 'fa-trophy'], ['alumni', 'fa-user-graduate'], ['announcements', 'fa-bullhorn'], ['events', 'fa-calendar-check'], ['resources', 'fa-book-open'], ['spotlight', 'fa-star'], ['members', 'fa-id-badge']]],
  ['Time Table', 'fa-calendar-days', [['studentTT', 'fa-user-graduate'], ['examTT', 'fa-file-pen'], ['staffTT', 'fa-chalkboard-user']]],
  ['Service', 'fa-screwdriver-wrench', [['examPrint', 'fa-print'], ['attendance', 'fa-clipboard-user']]],
  ['Contact', 'fa-envelope', '#contact']
];
const icon = n => `<i class="fa-solid ${n}" aria-hidden="true"></i>`;
const href = k => PAGES[k][1].startsWith('http') ? PAGES[k][1] : 'page.html?p=' + k;

document.getElementById('header').innerHTML = `
<div class="topbar"><span>${icon('fa-calendar-day')} <span id="date"></span></span><span>${icon('fa-clock')} <span id="time"></span></span></div>
<div class="masthead">
  <img src="${CREST}" alt="Loyola College crest">
  <div><b>PG &amp; Research Department of Advanced Zoology and Biotechnology</b><span>Loyola College (Autonomous), Chennai - 34</span></div>
  <button class="burger" aria-label="Menu" aria-expanded="false">${icon('fa-bars')}</button>
</div>
<nav class="menu"><ul>${MENU.map(([label, ic, target]) => Array.isArray(target)
  ? `<li class="drop"><button aria-expanded="false">${icon(ic)} ${label} ${icon('fa-chevron-down')}</button><ul>${target.map(([k, i]) => `<li><a href="${href(k)}">${icon(i)} ${PAGES[k][0]}</a></li>`).join('')}</ul></li>`
  : `<li><a href="${target}">${icon(ic)} ${label}</a></li>`).join('')}</ul></nav>`;

const fmt = (o) => new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', ...o });
(function tick() {
  const now = new Date();
  document.getElementById('date').textContent = fmt({ weekday: 'long', day: '2-digit', month: 'long', year: 'numeric' }).format(now);
  document.getElementById('time').textContent = fmt({ hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true }).format(now).toUpperCase() + ' IST';
  setTimeout(tick, 1000);
})();

document.querySelector('.burger').onclick = e => e.currentTarget.setAttribute('aria-expanded', document.querySelector('.menu').classList.toggle('open'));
const drops = [...document.querySelectorAll('.drop')];
const closeAll = except => drops.forEach(d => { if (d !== except) { d.classList.remove('open'); d.firstElementChild.setAttribute('aria-expanded', false); } });
drops.forEach(d => d.firstElementChild.onclick = () => { closeAll(d); d.firstElementChild.setAttribute('aria-expanded', d.classList.toggle('open')); });
document.addEventListener('click', e => { if (!e.target.closest('.drop')) closeAll(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeAll(); });

/* Frames with class "auto" take the height of their content. */
document.querySelectorAll('iframe.auto').forEach(f => {
  const fit = () => {
    try {
      const doc = f.contentDocument;
      if (!doc || !doc.body) return;
      if (!doc.getElementById('fit')) {
        doc.head.insertAdjacentHTML('beforeend', '<style id="fit">html,body{height:auto!important;min-height:0!important}</style>');
        new ResizeObserver(() => f.style.height = doc.body.scrollHeight + 4 + 'px').observe(doc.body);
      }
    } catch (e) { /* different origin (e.g. opened from disk): keep the CSS height */ }
  };
  f.addEventListener('load', fit);
  if (f.contentDocument && f.contentDocument.readyState === 'complete' && f.contentDocument.URL !== 'about:blank') fit();
});

/* Scroll animation */
const seen = new IntersectionObserver(list => list.forEach(x => { if (x.isIntersecting) { x.target.classList.add('in'); seen.unobserve(x.target); } }), { threshold: 0.08 });
document.querySelectorAll('.reveal').forEach(el => seen.observe(el));
