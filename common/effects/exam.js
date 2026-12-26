/* Exam week theme: books, pencil and a good-luck message. Dates are controlled by theme.js.
   Load as exam.js?type=cia1, cia2, practical or semester. */
(function () {
  if (document.getElementById('exam-theme')) return;

  const exams = {
    cia1: ['CIA 1', 'Continuous Internal Assessment 1'],
    cia2: ['CIA 2', 'Continuous Internal Assessment 2'],
    practical: ['PRACTICAL', 'Practical Exams'],
    semester: ['END SEM', 'End Semester Exams']
  };
  // Exam type comes from the script address, e.g. exam.js?type=cia1
  const src = document.currentScript && document.currentScript.src;
  const type = (src && new URL(src).searchParams.get('type')) || window.examType;
  const exam = exams[type] || ['EXAMS', 'Exam Week'];

  const style = document.createElement('style');
  style.textContent = `
    #exam-theme{position:fixed;right:8px;bottom:8px;width:180px;z-index:9999;pointer-events:none}
    #exam-theme svg{display:block;width:100%;height:auto;overflow:visible}
    #exam-theme svg *{pointer-events:auto;cursor:pointer}
    #exam-theme .bulb{animation:exam-glow 2s ease-in-out infinite}
    @keyframes exam-glow{50%{opacity:.4}}
    #exam-theme .close{position:absolute;top:0;right:0;width:28px;height:28px;padding:0;border:0;border-radius:50%;background:#c62828;color:#fff;font:700 18px/28px system-ui,sans-serif;cursor:pointer;pointer-events:auto;box-shadow:0 2px 6px rgba(0,0,0,.35)}
    #exam-theme .close:hover{background:#8e1b1b}
    #exam-theme .msg{position:absolute;right:0;bottom:calc(100% + 8px);width:max-content;max-width:min(300px,calc(100vw - 40px));padding:10px 14px;border:2px solid #ffd43b;border-radius:12px;background:#0d47a1;color:#fff;font:700 15px/1.4 system-ui,sans-serif;text-align:center;opacity:0;visibility:hidden;transform:translateY(8px);transition:.3s}
    #exam-theme .msg.show{opacity:1;visibility:visible;transform:none}
    @media (max-width:700px){#exam-theme{width:120px}#exam-theme .msg{font-size:13px}}
    @media (prefers-reduced-motion:reduce){#exam-theme .bulb{animation:none}}
  `;
  document.head.appendChild(style);

  // One book: position, width and colour
  function book(x, y, w, colour) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="24" rx="4" fill="' + colour + '"/>' +
           '<rect x="' + (x + 12) + '" y="' + (y + 5) + '" width="' + (w - 12) + '" height="14" fill="#fff8e1"/>';
  }

  const root = document.createElement('div');
  root.id = 'exam-theme';
  root.innerHTML =
    '<svg viewBox="0 0 180 190" aria-hidden="true">' +
      // idea bulb
      '<g class="bulb"><circle cx="66" cy="36" r="20" fill="#ffd43b"/>' +
      '<rect x="58" y="54" width="16" height="12" rx="3" fill="#90a4ae"/>' +
      '<path d="M66 8 V0 M34 36 H26 M98 36 H106 M43 13 L37 7 M89 13 L95 7" stroke="#ffb300" stroke-width="4" stroke-linecap="round"/></g>' +
      // pencil
      '<g transform="rotate(16 140 130)">' +
        '<rect x="132" y="62" width="18" height="100" fill="#ffb300"/>' +
        '<rect x="132" y="50" width="18" height="14" rx="4" fill="#ef9a9a"/>' +
        '<path d="M132 162 L141 184 L150 162Z" fill="#ffe0b2"/><path d="M137 174 L141 184 L145 174Z" fill="#37474f"/>' +
      '</g>' +
      // stack of books
      book(24, 108, 100, '#e53935') + book(14, 134, 114, '#2e7d32') +
      // exam name plate
      '<rect x="6" y="160" width="132" height="30" rx="7" fill="#0d47a1"/>' +
      '<text x="72" y="181" text-anchor="middle" font-family="system-ui,sans-serif" font-size="18" font-weight="800" fill="#fff">' + exam[0] + '</text>' +
    '</svg>' +
    '<div class="msg" role="status"></div>' +
    '<button type="button" class="close" aria-label="Close exam decoration" title="Close">&times;</button>';
  document.body.appendChild(root);

  // Clicking the picture shows the message for 4 seconds
  const msg = root.querySelector('.msg');
  let timer;
  function greet() {
    msg.textContent = 'All the best for your ' + exam[1] + '!';
    msg.classList.add('show');
    clearTimeout(timer);
    timer = setTimeout(function () { msg.classList.remove('show'); }, 4000);
  }
  root.querySelector('svg').addEventListener('click', greet);
  root.querySelector('.close').addEventListener('click', function () {
    clearTimeout(timer);
    root.remove(); // it comes back on the next refresh
  });
  setTimeout(greet, 600); // message on every page load
})();
