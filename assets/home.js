const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const text = s => esc(String(s ?? '').replace(/\\n/g, '\n'));
const safe = u => /^https?:\/\//i.test((u || '').trim()) ? esc(u.trim()) : '';
const img = (u, w = 800) => { u = (u || '').split('|')[0].trim(); const m = u.includes('google') && u.match(/[-\w]{25,}/); return m ? `https://drive.google.com/thumbnail?id=${m[0]}&sz=w${w}` : safe(u); };
const date = d => { const p = (d || '').trim().split(/[-/]/); return p.length === 3 ? new Date(p[2], p[1] - 1, p[0]) : null; };
const today = new Date(); today.setHours(0, 0, 0, 0);
const active = (from, to) => (!date(from) || date(from) <= today) && (!date(to) || date(to) >= today);
const newest = f => (a, b) => (date(f(b)) || 0) - (date(f(a)) || 0);
const link = (u, label) => safe(u) ? `<a href="${safe(u)}" target="_blank" rel="noopener">${label}</a>` : '';
const pic = (u, alt) => img(u) ? `<img class="pic" loading="lazy" src="${img(u)}" alt="${esc(alt)}">` : '';

async function load(url, header = true) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(res.status);
  const out = Papa.parse(await res.text(), { header, skipEmptyLines: 'greedy' }).data;
  return header ? out : out.slice(1).map(r => r.map(c => c.trim()));
}
/* Each section loads on its own, so one broken sheet does not stop the others. */
async function section(id, fn, emptyMsg) {
  const el = $(id);
  el.innerHTML = '<div class="empty">Loading…</div>';
  try { el.innerHTML = (await fn()) || `<div class="empty">${emptyMsg}</div>`; }
  catch (e) { console.error(id, e); el.innerHTML = '<div class="empty">Could not load. Please try again later.</div>'; }
}
function autoSlide(el, ms) {
  let pause = false;
  ['mouseenter', 'touchstart', 'focusin'].forEach(n => el.addEventListener(n, () => pause = true, { passive: true }));
  el.addEventListener('mouseleave', () => pause = false);
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) setInterval(() => {
    if (pause) return;
    const end = el.scrollLeft + el.clientWidth >= el.scrollWidth - 5;
    el.scrollTo({ left: end ? 0 : el.scrollLeft + el.clientWidth, behavior: 'smooth' });
  }, ms);
}

document.querySelectorAll('[data-link]').forEach(a => a.href = LINKS[a.dataset.link]);
$('yr').textContent = today.getFullYear();
document.querySelector('.burger').onclick = e => e.currentTarget.setAttribute('aria-expanded', $('menu').classList.toggle('open'));

section('banner', async () => {
  const rows = (await load(CSV.banner, false)).filter(r => r[2] && active(r[4], r[5]));
  return rows.length && `<div class="slides">${rows.map(r => `<a href="${safe(r[3]) || '#banner'}"><img src="${img(r[2], 1920)}" alt="${esc(r[1])}"></a>`).join('')}</div>`;
}, 'No current banner.').then(() => { const s = $('banner').querySelector('.slides'); if (s) autoSlide(s, 6000); });

section('videos', async () => {
  const v = (await load(CSV.videos, false)).map(r => ({ title: r[1], desc: r[2], id: ((r[3] || '').match(/(?:youtu\.be\/|v=|embed\/|shorts\/|live\/)([\w-]{11})/) || [])[1] })).filter(x => x.id);
  return v.length && `<div class="slides">${v.map(x => `<div><iframe loading="lazy" src="https://www.youtube.com/embed/${x.id}?rel=0" title="${esc(x.title)}" allowfullscreen></iframe><div class="item"><h3>${esc(x.title)}</h3><p>${text(x.desc)}</p></div></div>`).join('')}</div>${v.length > 1 ? '<div class="item">Swipe or scroll sideways for more videos →</div>' : ''}`;
}, 'No videos yet.');

/* Columns: from, to, title, description, link/label ... */
const notices = (url, map) => async () => (await load(url, false)).map(map)
  .filter(n => n.from && n.title && date(n.from) && active(n.from, n.to))
  .sort((a, b) => (b.imp - a.imp) || newest(n => n.from)(a, b))
  .map(n => `<div class="item ${n.imp ? 'hl' : ''}"><span class="tag">${esc(n.from)}</span>${n.tag ? `<span class="tag">${esc(n.tag)}</span>` : ''}<h3>${text(n.title)}</h3><p>${text(n.desc)}</p>${link(n.url, 'View attachment')}</div>`).join('');
const yes = v => (v || '').toUpperCase() === 'YES';
section('announcements', notices(CSV.announcements, r => ({ from: r[0], to: r[1], title: r[2], desc: r[3], url: r[4], imp: yes(r[5]), tag: r[6] })), 'No new announcements.');
section('achievements', notices(CSV.achievements, r => ({ from: r[0], to: r[1], title: r[2], desc: r[3], tag: r[4], url: r[5], imp: yes(r[6]) })), 'No recent achievements.');

section('resource', async () => {
  const [all, years] = await Promise.all([load(CSV.resources), load(CSV.resourceYears)]);
  const y = years.filter(r => date(r['Start Date']) && date(r['Start Date']) <= today).sort(newest(r => r['Start Date']))[0];
  if (!y) return '';
  const week = Math.max(1, Math.ceil((today - date(y['Start Date'])) / 604800000));
  const mine = all.filter(r => (r['Resource ID'] || '').includes('R' + y['Year Code']));
  const r = mine.find(x => x['Resource ID'] === `R${y['Year Code']}/${String(week).padStart(3, '0')}`) || mine[mine.length - 1];
  return r && `${pic(r['Image URL'], r.Title)}<div class="item"><span class="tag">${esc(r.Category)}</span><h3>${esc(r.Title)}</h3><p>${text(r.Description)}</p>${link(r.Link, 'Open resource')}</div>`;
}, 'New resource coming soon.');

section('events', async () => (await load(CSV.events))
  .filter(e => date(e.End_date || e.Date) >= today && date(e.Date))
  .sort((a, b) => date(a.Date) - date(b.Date))
  .map(e => `${pic(e.Invitation_Link, e.Event_Name)}<div class="item"><span class="tag">${esc(e.Date)}</span>${e.Start_Time ? `<span class="tag">${esc(e.Start_Time)}</span>` : ''}<h3>${esc(e.Event_Name)}</h3><p>${text(e.Description)}</p><p><b>Venue:</b> ${esc(e.Venue || 'To be announced')}</p></div>`).join(''), 'No upcoming events.');

section('exams', async () => {
  const kinds = ['First CIA', 'Second CIA', 'Practical Exam', 'Semester Exam'];
  const sheets = await Promise.all(CSV.exams.map(u => load(u, false)));
  const rows = sheets.flatMap((s, i) => s.map(r => ({ cls: r[2], when: date(r[3]), day: r[3], code: r[4], sub: r[5], kind: kinds[i] })))
    .filter(r => r.cls && r.when >= today).sort((a, b) => a.when - b.when);
  const next = {};
  rows.forEach(r => { next[r.cls] ??= []; if (!next[r.cls].length || +next[r.cls][0].when === +r.when) next[r.cls].push(r); });
  return Object.entries(next).map(([cls, l]) => `<div class="item"><span class="tag">${esc(cls)}</span><span class="tag">${l[0].kind}</span><h3>${esc(l[0].day)}</h3>${l.map(x => `<p>${esc(x.sub)} (${esc(x.code)})</p>`).join('')}</div>`).join('');
}, 'No upcoming exams.');

section('zalc', async () => {
  const [info, members] = await Promise.all([load(CSV.zalcInfo), load(CSV.zalcMembers)]);
  const y = today.getFullYear();
  const cur = info.find(r => r['Academic Year'] === `${y}-${y + 1}`) || info[info.length - 1];
  $('zalcName').textContent = [cur['ZALC Name'], cur['Academic Year']].filter(Boolean).join(' · ');
  return members.filter(m => m.Name && m['Academic Year'] === cur['Academic Year'])
    .map(m => `<div class="person">${img(m['Photo URL'], 300) ? `<img loading="lazy" src="${img(m['Photo URL'], 300)}" alt="">` : ''}<b>${esc(m.Name)}</b><p>${esc(m.Position)}</p><small>${esc(m.Class)}</small></div>`).join('');
}, 'Members will be updated soon.');

const slides = (id, build, ms, msg) => section(id, async () => { const c = await build(); return c.length && `<div class="slides">${c.join('')}</div>`; }, msg)
  .then(() => { const s = $(id).querySelector('.slides'); if (s) autoSlide(s, ms); });

slides('spotlight', async () => (await load(CSV.spotlight))
  .map(r => Object.fromEntries(Object.entries(r).map(([k, v]) => [k.trim().toLowerCase(), v])))
  .filter(r => date(r.from_date) && date(r.to_date) && active(r.from_date, r.to_date))
  .sort(newest(r => r.from_date))
  .map(r => `<div>${pic(r.images_links || r.image_links, r.title)}<div class="item"><span class="tag">${esc(r.type || 'Award')}</span><h3>${esc(r.title)}</h3><b>${esc(r.students_names || r.student_names)}</b><p>${text(r.description)}</p></div></div>`), 9000, 'No current spotlight.');

slides('alumni', async () => (await load(CSV.alumni))
  .filter(a => a.Name).sort((a, b) => (parseInt(b.Year) || 0) - (parseInt(a.Year) || 0)).slice(0, 10)
  .map(a => `<div>${pic(a.Image_URL, a.Name)}<div class="item"><span class="tag">Class of ${esc(a.Year)}</span><h3>${esc(a.Name)}</h3><b>${esc([a.Current_Position, a.Organization].filter(Boolean).join(', '))}</b><p>${text(a.Description)}</p>${link(a.LinkedIn, 'LinkedIn')}</div></div>`), 8000, 'Profiles will be updated soon.');

section('gallery', async () => (await load(CSV.gallery))
  .filter(e => date(e.Date) && date(e.Date) <= today).sort(newest(e => e.Date))
  .flatMap(e => (e.Images || '').split('|').filter(Boolean).map(u => `<figure class="box">${pic(u, e.Event_Name)}<figcaption class="item"><b>${esc(e.Event_Name)}</b><br><small>${esc(e.Date)}</small></figcaption></figure>`))
  .slice(0, 20).join(''), 'No photos yet.').then(() => autoSlide($('gallery'), 5000));

let days = [], month = new Date(today.getFullYear(), today.getMonth(), 1);
function drawMonth() {
  $('month').textContent = month.toLocaleString('en-IN', { month: 'long', year: 'numeric' });
  const list = days.filter(d => d.when && d.when.getMonth() === month.getMonth() && d.when.getFullYear() === month.getFullYear());
  $('calendar').innerHTML = list.map(d => `<div class="day ${d.working === 'No' ? 'hol' : ''} ${+d.when === +today ? 'now' : ''}"><b>${d.when.getDate()} ${d.when.toLocaleString('en-IN', { weekday: 'short' })}</b><span>${esc([d.event, d.reason].filter(Boolean).join(' · ') || (d.working === 'No' ? 'Holiday' : ''))}</span><b title="Day order">${esc(d.order)}</b></div>`).join('') || '<div class="empty">No calendar data for this month.</div>';
}
const move = n => { month = new Date(month.getFullYear(), month.getMonth() + n, 1); drawMonth(); };
$('prevM').onclick = () => move(-1);
$('nextM').onclick = () => move(1);
load(CSV.calendar, false).then(rows => { days = rows.map(c => ({ when: date(c[0]), working: c[2], order: c[3], event: c[5], reason: c[6] })); drawMonth(); })
  .catch(() => $('calendar').innerHTML = '<div class="empty">Could not load the calendar.</div>');

load(CSV.strength, false).then(rows => {
  const show = r => {
    const n = Array.from({ length: 7 }, (_, i) => +r[i + 1] || 0);
    const items = ['1st UG', '2nd UG', '3rd UG', '1st PG', '2nd PG', 'PhD Scholars', 'Faculty'].map((l, i) => [l, n[i]]);
    items.push(['Total UG + PG', n.slice(0, 5).reduce((a, b) => a + b, 0)]);
    $('strength').innerHTML = items.map(([l, v]) => `<div><b>${v}</b>${l}</div>`).join('');
  };
  $('year').innerHTML = rows.map((r, i) => `<option value="${i}">${esc(r[0])}</option>`).join('');
  $('year').value = rows.length - 1;
  $('year').onchange = () => show(rows[$('year').value]);
  show(rows[rows.length - 1]);
}).catch(() => $('strength').innerHTML = '<div>Could not load.</div>');

fetch('https://api.ipify.org?format=json').then(r => r.json())
  .then(({ ip }) => fetch(`${VISITOR_URL}?ip=${encodeURIComponent(ip)}`)).then(r => r.json())
  .then(d => { $('total').textContent = d.total; $('today').textContent = d.today; }).catch(() => {});
