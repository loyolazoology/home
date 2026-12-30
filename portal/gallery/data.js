/* Shared by the home gallery and the gallery portal. */
window.AZBTGallery = (function () {
  const CSV = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vTO6d_PwCcPO0y-zUWyyu08wowivwNVjzvI0vt4pqwqfdgKu3izBfjjIxdwK4NRsse1-TC9jaGY2D7c/pub?gid=0&single=true&output=csv';
  function rows(text) {
    const out = [[]]; let cell = '', q = false;
    for (let i = 0; i < text.length; i++) {
      const c = text[i];
      if (q) { if (c === '"' && text[i + 1] === '"') { cell += '"'; i++; } else if (c === '"') q = false; else cell += c; }
      else if (c === '"') q = true;
      else if (c === ',') { out[out.length - 1].push(cell.trim()); cell = ''; }
      else if (c === '\n') { out[out.length - 1].push(cell.trim()); cell = ''; out.push([]); }
      else if (c !== '\r') cell += c;
    }
    out[out.length - 1].push(cell.trim());
    return out;
  }
  /* Past and today's events that have photos, newest first */
  async function load() {
    const res = await fetch(CSV);
    if (!res.ok) throw new Error('Sheet not reachable');
    const all = rows(await res.text()), head = all.shift().map(h => h.toLowerCase());
    return all.map(r => {
      const get = k => r[head.indexOf(k)] || '';
      const [d, m, y] = get('date').split('-').map(Number);
      return { id: get('event_id'), name: get('event_name') || 'Department Event', date: get('date'),
        time: new Date(y, m - 1, d).getTime(), year: y ? (m < 6 ? y - 1 : y) : 0,
        photos: get('images').split('|').map(s => s.trim()).filter(s => /^https?:\/\//i.test(s)) };
    }).filter(e => e.photos.length && e.time <= Date.now()).sort((a, b) => b.time - a.time || b.id.localeCompare(a.id));
  }
  function src(link, width) {
    const m = /(drive|docs)\.google\.com/.test(link) && link.match(/[-\w]{25,}/);
    return m ? 'https://drive.google.com/thumbnail?id=' + m[0] + '&sz=w' + width : link;
  }
  /* Discourages copying. No website can block screenshots. */
  function guard(el) {
    ['contextmenu', 'dragstart'].forEach(t => el.addEventListener(t, e => e.preventDefault()));
  }
  return { load, src, guard };
})();
