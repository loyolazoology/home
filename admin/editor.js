/**
 * Shared admin editor. A module page needs the #editor markup (see admin/spotlight/index.html)
 * and calls AZBTEditor.start({ module: 'spotlight', noun: 'spotlight' }).
 * The fields come from the server (MODULES in Code.gs) with adminList.
 * Field types: text, textarea, date, number, email, url, category, files.
 * Options: year (false hides the academic year), titleKey, searchKeys, summary(item),
 * dates (false hides the "Shown on home page" column).
 * Optional student picker: start({..., students: { csv, names: 'students_names', depts: 'dept_numbers' }})
 * replaces those two fields. The CSV needs the columns Name, Class, DeptNo.
 */
window.AZBTEditor = (function () {
  var NEW = '__new__', MAX = 10 * 1024 * 1024;
  var TYPES = /\.(jpe?g|png|webp|pdf|docx|xlsx|pptx)$/i;

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  }
  function icon(name) { var i = el('i', 'fa-solid ' + name); i.setAttribute('aria-hidden', 'true'); return i; }
  function button(cls, iconName, text, type) {
    var b = el('button', cls);
    b.type = type || 'button';
    b.append(icon(iconName), ' ' + text);
    return b;
  }
  function show(iso) { return iso ? iso.split('-').reverse().join('-') : '?'; }
  /* The academic year starts in June. */
  function academicStart(iso) {
    var d = iso ? new Date(iso + 'T00:00') : new Date();
    return d.getMonth() >= 5 ? d.getFullYear() : d.getFullYear() - 1;
  }
  function driveThumb(url) {
    var m = url.match(/drive\.google\.com\/.*?([-\w]{25,})/);
    return m ? 'https://drive.google.com/thumbnail?id=' + m[1] + '&sz=w200' : (/\.(jpe?g|png|webp)(\?|$)/i.test(url) ? url : '');
  }
  function read(file) {
    return new Promise(function (resolve, reject) {
      var r = new FileReader();
      r.onload = function () { resolve({ name: file.name, data: r.result.split(',')[1] }); };
      r.onerror = function () { reject(new Error('Could not read ' + file.name)); };
      r.readAsDataURL(file);
    });
  }

  function csvRows(text) {
    var rows = [[]], cell = '', quoted = false;
    for (var i = 0; i < text.length; i++) {
      var c = text[i];
      if (quoted) {
        if (c === '"' && text[i + 1] === '"') { cell += '"'; i++; }
        else if (c === '"') quoted = false;
        else cell += c;
      } else if (c === '"') quoted = true;
      else if (c === ',') { rows[rows.length - 1].push(cell.trim()); cell = ''; }
      else if (c === '\n') { rows[rows.length - 1].push(cell.trim()); cell = ''; rows.push([]); }
      else if (c !== '\r') cell += c;
    }
    rows[rows.length - 1].push(cell.trim());
    return rows.filter(function (r) { return r.some(Boolean); });
  }

  /* Search the student list, pick students; each keeps its department number. */
  function studentPicker(url, say) {
    var all = [], chosen = [], matches = [], active = 0;
    var root = el('div', 'ed-students');
    var label = el('label', 'adm-label', 'Students and department numbers');
    var cls = el('select', 'adm-input'), box = el('input', 'adm-input');
    var list = el('ul', 'ed-suggest'), chips = el('div', 'ed-chips'), status = el('p', 'ed-hint', 'Loading student list...');
    label.htmlFor = box.id = 'f_student';
    cls.setAttribute('aria-label', 'Class');
    cls.add(new Option('All classes', ''));
    box.placeholder = 'Type a name or department number';
    box.autocomplete = 'off';
    box.setAttribute('role', 'combobox');
    box.setAttribute('aria-expanded', 'false');
    box.setAttribute('aria-controls', list.id = 'f_suggest');
    list.setAttribute('role', 'listbox');
    list.hidden = true;

    var manual = el('details', 'ed-manual'), mName = el('input', 'adm-input'), mDept = el('input', 'adm-input');
    mName.placeholder = 'Student name';
    mDept.placeholder = 'Department number';
    mName.setAttribute('aria-label', 'Student name');
    mDept.setAttribute('aria-label', 'Department number');
    var mAdd = button('adm-btn', 'fa-user-plus', 'Add');
    var row = el('div', 'ed-two');
    row.append(mName, mDept);
    manual.append(el('summary', '', 'Not in the list? Add by hand'), row, mAdd);
    root.append(label, cls, box, list, status, chips, manual);

    function clean(v) { return v.replace(/,/g, ' ').trim(); }
    function has(s) {
      return chosen.some(function (c) {
        return s.dept ? c.dept === s.dept : c.name.toLowerCase() === s.name.toLowerCase();
      });
    }
    function add(s) {
      if (!has(s)) chosen.push({ name: s.name, dept: s.dept });
      draw();
    }
    function draw() {
      chips.textContent = '';
      chosen.forEach(function (s, i) {
        var chip = el('span', 'ed-chip');
        var x = el('button');
        x.type = 'button';
        x.setAttribute('aria-label', 'Remove ' + s.name);
        x.appendChild(icon('fa-xmark'));
        x.addEventListener('click', function () { chosen.splice(i, 1); draw(); });
        chip.append(el('strong', '', s.name), el('em', '', s.dept || 'No number'), x);
        chips.appendChild(chip);
      });
    }
    function close() {
      list.hidden = true;
      box.setAttribute('aria-expanded', 'false');
      box.removeAttribute('aria-activedescendant');
    }
    function suggest() {
      var q = box.value.trim().toLowerCase();
      if (!q && !cls.value) return close();
      matches = all.filter(function (s) {
        return (!cls.value || s.cls === cls.value) && (s.name + ' ' + s.dept).toLowerCase().indexOf(q) >= 0 && !has(s);
      }).slice(0, q ? 30 : 100);
      active = 0;
      list.textContent = '';
      matches.forEach(function (s, i) {
        var li = el('li');
        li.id = 'f_opt' + i;
        li.setAttribute('role', 'option');
        li.append(el('strong', '', s.name), el('span', '', s.dept + ' | ' + s.cls));
        li.addEventListener('mousedown', function (e) { e.preventDefault(); pick(i); });
        list.appendChild(li);
      });
      if (!matches.length) list.appendChild(el('li', 'ed-none', 'No match. Use "Add by hand" below.'));
      list.hidden = false;
      box.setAttribute('aria-expanded', 'true');
      mark();
    }
    function mark() {
      matches.forEach(function (s, i) {
        var li = list.children[i];
        li.setAttribute('aria-selected', i === active ? 'true' : 'false');
        if (i === active) { li.scrollIntoView({ block: 'nearest' }); box.setAttribute('aria-activedescendant', li.id); }
      });
    }
    function pick(i) {
      if (!matches[i]) return;
      add(matches[i]);
      box.value = '';
      suggest();
      box.focus();
    }
    box.addEventListener('input', suggest);
    box.addEventListener('focus', suggest);
    box.addEventListener('blur', close);
    cls.addEventListener('change', function () { box.focus(); suggest(); });
    box.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { e.preventDefault(); if (!list.hidden) pick(active); }
      else if (e.key === 'Escape') close();
      else if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && matches.length) {
        e.preventDefault();
        if (list.hidden) return suggest();
        active = (active + (e.key === 'ArrowDown' ? 1 : -1) + matches.length) % matches.length;
        mark();
      }
    });
    function addByHand() {
      if (!clean(mName.value)) return mName.focus();
      add({ name: clean(mName.value), dept: clean(mDept.value) });
      mName.value = mDept.value = '';
    }
    mAdd.addEventListener('click', addByHand);
    [mName, mDept].forEach(function (input) {
      input.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); addByHand(); } });
    });

    fetch(url).then(function (r) {
      if (!r.ok) throw new Error();
      return r.text();
    }).then(function (text) {
      var rows = csvRows(text);
      var head = (rows.shift() || []).map(function (h) { return h.toLowerCase(); });
      var n = head.indexOf('name'), c = head.indexOf('class'), d = head.indexOf('deptno');
      if (n < 0 || d < 0) throw new Error();
      all = rows.map(function (r) { return { name: clean(r[n] || ''), cls: (c < 0 ? '' : r[c]) || '', dept: clean(r[d] || '') }; })
        .filter(function (s) { return s.name; });
      Array.from(new Set(all.map(function (s) { return s.cls; }))).filter(Boolean)
        .forEach(function (v) { cls.add(new Option(v, v)); });
      status.textContent = all.length + ' students in the list. Use the up and down arrows and Enter to select.';
    }).catch(function () {
      status.textContent = 'Could not load the student list. Add students by hand, or reload the page.';
    });

    return {
      node: root,
      clear: function () { chosen = []; box.value = ''; cls.value = ''; mName.value = mDept.value = ''; manual.open = false; close(); draw(); },
      set: function (names, depts) {
        var n = String(names || '').split(',').map(clean).filter(Boolean);
        var d = String(depts || '').trim() ? String(depts).split(',').map(function (v) { v = v.trim(); return v === '-' ? '' : v; }) : [];
        chosen = n.map(function (name, i) { return { name: name, dept: d[i] || '' }; });
        draw();
        if (d.length && d.length !== n.length) {
          say('This entry has ' + n.length + ' name(s) and ' + d.length + ' number(s): ' + d.join(', ') + '. Check each student before saving.');
        }
      },
      count: function () { return chosen.length; },
      names: function () { return chosen.map(function (s) { return s.name; }).join(', '); },
      depts: function () {
        if (!chosen.some(function (s) { return s.dept; })) return '';
        return chosen.map(function (s) { return s.dept || '-'; }).join(', ');
      }
    };
  }

  function start(options) {
    var A = window.AZBTAdmin, MODULE = options.module, noun = options.noun || 'entry';
    var useYear = options.year !== false, useDates = options.dates !== false, titleKey = options.titleKey || 'title';
    var searchKeys = options.searchKeys || ['title', 'type', 'students_names', 'dept_numbers'];
    var $ = function (id) { return document.getElementById(id); };
    var form = $('form'), fields = [], inputs = {}, items = [];
    var editing = '', yearTouched = false, busy = false;
    var kept = [], added = [], previews = [];   // existing links, new files, their object URLs
    var picker = null, pick = options.students;
    var yearSelect, orderInput, linkBox, fileInput, previewBox, title, filesKey;

    var say = function (t) { $('msg').textContent = t || ''; };
    function fail(e) {
      if (e.code === 'auth') { location.href = '/admin/'; return; }
      say(e.message);
    }

    function labelled(labelText, control, id) {
      var wrap = el('div'), label = el('label', 'adm-label', labelText);
      control.id = id;
      label.htmlFor = id;
      wrap.append(label, control);
      return wrap;
    }

    function build() {
      form.textContent = '';
      title = el('strong', '', 'Add ' + noun);
      form.appendChild(title);

      yearSelect = el('select', 'adm-input');
      for (var y = academicStart('') + 1; y >= 2025; y--) yearSelect.add(new Option(y + '-' + (y + 1), y));
      yearSelect.addEventListener('change', function () { yearTouched = true; });
      if (useYear) form.appendChild(labelled('Academic year (used for the ID and folder)', yearSelect, 'f_year'));

      var dates = el('div', 'ed-two');
      fields.forEach(function (f) {
        var id = 'f_' + f.key, control;
        var text = f.label + (f.required || f.type === 'files' ? '' : ' (optional)');
        if (f.type === 'files') { filesKey = f.key; buildFiles(text, f.accept); return; }
        if (pick && f.key === pick.depts) return;
        if (pick && f.key === pick.names) {
          picker = studentPicker(pick.csv, say);
          form.appendChild(picker.node);
          return;
        }
        if (f.type === 'category') control = el('select', 'adm-input');
        else if (f.type === 'textarea') { control = el('textarea', 'adm-input'); control.rows = f.key === 'description' ? 4 : 2; }
        else { control = el('input', 'adm-input'); control.type = ['date', 'number', 'email'].indexOf(f.type) >= 0 ? f.type : 'text'; }
        control.required = !!f.required;
        inputs[f.key] = control;
        var wrap = labelled(text, control, id);
        if (f.type === 'date') {
          dates.appendChild(wrap);
          if (!dates.parentNode) form.appendChild(dates);
        } else form.appendChild(wrap);
        if (f.type === 'category') {
          control.fieldLabel = f.label.toLowerCase();
          var newWrap = el('div'), other = el('input', 'adm-input');
          newWrap.appendChild(labelled('New ' + f.label.toLowerCase(), other, id + '_new'));
          newWrap.hidden = true;
          form.appendChild(newWrap);
          control.addEventListener('change', function () {
            newWrap.hidden = control.value !== NEW;
            other.required = control.value === NEW;
          });
          control.newInput = other;
          control.newWrap = newWrap;
        }
      });

      if (inputs.from_date) {
        inputs.from_date.addEventListener('change', function () {
          if (inputs.to_date) inputs.to_date.min = this.value;
          if (!editing && !yearTouched && this.value) yearSelect.value = academicStart(this.value);
        });
      }

      orderInput = el('input', 'adm-input');
      orderInput.type = 'number';
      orderInput.min = 0;
      orderInput.max = 9999;
      orderInput.step = 1;
      form.appendChild(labelled('Display order (optional: 1 shows first, blank means newest first)', orderInput, 'f_order'));

      var actions = el('div', 'ed-actions');
      var publish = button('adm-btn', 'fa-paper-plane', 'Publish', 'submit');
      publish.value = 'Published';
      var draft = button('adm-btn adm-alt', 'fa-floppy-disk', 'Save as draft', 'submit');
      draft.value = 'Draft';
      var clear = button('adm-btn adm-alt', 'fa-xmark', 'Clear');
      clear.addEventListener('click', reset);
      actions.append(publish, draft, clear);
      form.appendChild(actions);
    }

    function buildFiles(text, accept) {
      var allowed = accept || '.jpg,.jpeg,.png,.webp,.pdf,.docx,.xlsx,.pptx';
      var okName = function (name) { return TYPES.test(name) && allowed.split(',').indexOf('.' + name.split('.').pop().toLowerCase()) >= 0; };
      fileInput = el('input', 'adm-input');
      fileInput.type = 'file';
      fileInput.multiple = true;
      fileInput.accept = allowed;
      fileInput.addEventListener('change', function () {
        var picked = Array.from(fileInput.files);
        var wrong = picked.filter(function (f) { return !okName(f.name); });
        added = added.concat(picked.filter(function (f) { return okName(f.name); }))
          .sort(function (a, b) { return a.name.localeCompare(b.name, undefined, { numeric: true }); });
        fileInput.value = '';
        say(wrong.length ? 'File type not allowed: ' + wrong.map(function (f) { return f.name; }).join(', ') : '');
        drawFiles();
      });
      form.appendChild(labelled(text, fileInput, 'f_files'));
      form.appendChild(el('p', 'ed-hint', 'Up to 10 MB in total. The first one is the cover picture.'));
      previewBox = el('div', 'ed-previews');
      form.appendChild(previewBox);
      linkBox = el('textarea', 'adm-input');
      linkBox.rows = 2;
      linkBox.placeholder = 'https://...';
      form.appendChild(labelled('Add links (optional, one per line)', linkBox, 'f_links'));
    }

    function tile(src, name, href, onRemove) {
      var box = el('div', 'ed-file');
      var fallback = function () { return icon('fa-file ed-file-icon'); };
      if (src) {
        var img = el('img');
        img.alt = name;
        img.addEventListener('error', function () { img.replaceWith(fallback()); });
        img.src = src;
        box.appendChild(img);
      } else box.appendChild(fallback());
      if (href) {
        var a = el('a', '', name);
        a.href = href;
        a.target = '_blank';
        a.rel = 'noopener';
        box.appendChild(a);
      } else box.appendChild(el('span', '', name));
      var remove = button('ed-remove', 'fa-trash', 'Remove');
      remove.addEventListener('click', onRemove);
      box.appendChild(remove);
      return box;
    }

    function drawFiles() {
      if (!previewBox) return;
      previews.forEach(function (u) { URL.revokeObjectURL(u); });
      previews = [];
      previewBox.textContent = '';
      kept.forEach(function (link, i) {
        var safe = /^https?:\/\//i.test(link);
        previewBox.appendChild(tile(safe ? driveThumb(link) : '', 'Saved file ' + (i + 1), safe ? link : '', function () {
          kept.splice(i, 1);
          drawFiles();
        }));
      });
      added.forEach(function (file, i) {
        var url = '';
        if (/^image\//.test(file.type)) { url = URL.createObjectURL(file); previews.push(url); }
        previewBox.appendChild(tile(url, file.name, '', function () { added.splice(i, 1); drawFiles(); }));
      });
    }

    function fillCategories(list) {
      fields.filter(function (f) { return f.type === 'category'; }).forEach(function (f) {
        var select = inputs[f.key], keep = select.value;
        var values = Array.isArray(list) ? list : list[f.key] || [];
        select.textContent = '';
        select.add(new Option(f.required ? 'Choose ' + select.fieldLabel : 'None', ''));
        values.forEach(function (c) { select.add(new Option(c, c)); });
        select.add(new Option('+ Add new ' + select.fieldLabel, NEW));
        select.value = values.indexOf(keep) >= 0 ? keep : '';
        select.newWrap.hidden = true;
        select.newInput.required = false;
      });
    }

    function reset() {
      form.reset();
      editing = '';
      yearTouched = false;
      kept = [];
      added = [];
      drawFiles();
      if (picker) picker.clear();
      yearSelect.disabled = false;
      yearSelect.value = academicStart('');
      if (inputs.to_date) inputs.to_date.min = '';
      title.textContent = 'Add ' + noun;
      fields.forEach(function (f) {
        if (f.type !== 'category') return;
        inputs[f.key].newWrap.hidden = true;
        inputs[f.key].newInput.required = false;
      });
    }

    function edit(item) {
      say('');
      reset();
      editing = item.id;
      title.textContent = 'Edit ' + (item.uno || 'entry') + ' (' + item.status + ')';
      Object.keys(inputs).forEach(function (k) { inputs[k].value = item[k] || ''; });
      if (inputs.to_date) inputs.to_date.min = item.from_date || '';
      var m = item.uno.match(/^[A-Z]+(\d\d)\d\d\//);
      if (m) {
        var y = 2000 + Number(m[1]);
        if (!Array.from(yearSelect.options).some(function (o) { return Number(o.value) === y; })) yearSelect.add(new Option(y + '-' + (y + 1), y));
        yearSelect.value = y;
        yearSelect.disabled = true;
      } else if (item.from_date) yearSelect.value = academicStart(item.from_date);
      orderInput.value = item.order;
      kept = (item[filesKey] || []).slice();
      drawFiles();
      if (picker) picker.set(item[pick.names], item[pick.depts]);
      form.scrollIntoView({ behavior: 'smooth' });
    }

    async function remove(item) {
      if (busy || !confirm('Delete "' + (item[titleKey] || item.uno) + '"? Its uploaded files go to Drive trash.')) return;
      busy = true;
      say('Deleting...');
      try {
        await A.api('remove', [item.id], MODULE);
        if (editing === item.id) reset();
        await load();
        say('Deleted.');
      } catch (e) { fail(e); }
      finally { busy = false; }
    }

    function render() {
      var q = $('search').value.toLowerCase(), list = $('list');
      list.textContent = '';
      var found = items.filter(function (i) {
        return [i.uno, i.status].concat(searchKeys.map(function (k) { return i[k]; })).join(' ').toLowerCase().indexOf(q) >= 0;
      });
      if (!found.length) { list.appendChild(el('p', 'ed-meta', 'No entries found.')); return; }
      var table = el('table', 'ed-table'), head = table.createTHead().insertRow(), body = table.createTBody();
      ['ID', titleKey === 'name' ? 'Name' : 'Title'].concat(useDates ? ['Shown on home page'] : [], ['Status', 'Actions']).forEach(function (h) { head.appendChild(el('th', '', h)); });
      found.forEach(function (i) {
        var row = body.insertRow();
        row.insertCell().textContent = i.uno || 'No ID';
        var main = row.insertCell();
        var count = (i[filesKey] || []).length + ' attachment(s)';
        main.appendChild(el('strong', '', i[titleKey] || '(Empty: press Edit to fill it)'));
        if (options.summary) main.appendChild(el('div', 'ed-meta', [options.summary(i), count].filter(Boolean).join(' | ')));
        else main.append(el('div', 'ed-meta', (i.type || 'No category') + ' | ' + count), el('div', 'ed-meta', i.students_names));
        if (useDates) row.insertCell().textContent = show(i.from_date) + ' to ' + show(i.to_date);
        row.insertCell().appendChild(el('span', 'ed-status ' + (i.status === 'Published' ? 'ed-live' : ''), i.status));
        var actions = el('div', 'ed-actions');
        var b1 = button('adm-btn', 'fa-pen', 'Edit'), b2 = button('adm-btn', 'fa-trash', 'Delete');
        b1.addEventListener('click', function () { edit(i); });
        b2.addEventListener('click', function () { remove(i); });
        actions.append(b1, b2);
        row.insertCell().appendChild(actions);
      });
      var wrap = el('div', 'table-wrap');
      wrap.appendChild(table);
      list.appendChild(wrap);
    }

    async function load() {
      var data = await A.api('adminList', [], MODULE);
      if (!fields.length) {
        fields = data.fields;
        build();
        reset();
      }
      items = data.items;
      fillCategories(data.categories);
      render();
    }

    form.addEventListener('submit', async function (ev) {
      ev.preventDefault();
      if (busy) return;
      if (added.reduce(function (n, f) { return n + f.size; }, 0) > MAX) return say('Files together must be under 10 MB.');
      if (picker && !picker.count()) return say('Select at least one student.');
      var status = ev.submitter && ev.submitter.value === 'Published' ? 'Published' : 'Draft';
      var buttons = form.querySelectorAll('[type=submit]');
      var item = { id: editing, year: yearSelect.value, order: orderInput.value, status: status };
      fields.forEach(function (f) {
        if (f.type === 'files') item[f.key] = kept.concat(linkBox.value.split('\n'));
        else if (picker && f.key === pick.names) item[f.key] = picker.names();
        else if (picker && f.key === pick.depts) item[f.key] = picker.depts();
        else if (f.type === 'category' && inputs[f.key].value === NEW) item[f.key] = inputs[f.key].newInput.value;
        else item[f.key] = inputs[f.key].value;
      });
      busy = true;
      buttons.forEach(function (b) { b.disabled = true; });
      say(added.length ? 'Uploading and saving...' : 'Saving...');
      try {
        var saved = await A.api('save', [item, await Promise.all(added.map(read))], MODULE);
        reset();
        await load();
        say(status === 'Published' ? 'Published as ' + saved.uno + '.' : 'Draft saved as ' + saved.uno + '. It is not visible to the public.');
      } catch (e) { fail(e); }
      finally {
        busy = false;
        buttons.forEach(function (b) { b.disabled = false; });
      }
    });
    $('search').addEventListener('input', render);
    $('logout').addEventListener('click', A.logout);

    A.requireLogin().then(load).then(function () { say(''); }).catch(fail);
  }

  return { start: start };
})();
