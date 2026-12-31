/* Shows PDF links in a popup. Phones open a new tab, as many cannot show a PDF inside a page. */
document.addEventListener('click', function (e) {
  const a = e.target.closest('.page-content a[href$=".pdf"]');
  if (!a || window.innerWidth < 900 || e.ctrlKey || e.metaKey || e.shiftKey) return;
  e.preventDefault();
  const d = document.createElement('dialog');
  d.style.cssText = 'width:90vw;height:90vh;max-width:1000px;margin:auto;padding:0;border:0;border-top:4px solid #D4A64A;border-radius:12px';
  d.innerHTML = '<div style="display:flex;justify-content:space-between;align-items:center;height:48px;padding:0 14px;background:#051838">' +
    '<a target="_blank" rel="noopener" style="color:#F0D48A">Open in new tab</a>' +
    '<button type="button" style="padding:6px 14px;cursor:pointer">Close</button></div>' +
    '<iframe title="PDF viewer" style="width:100%;height:calc(100% - 48px);border:0"></iframe>';
  d.querySelector('a').href = d.querySelector('iframe').src = a.href;
  d.querySelector('button').onclick = function () { d.close(); };
  d.addEventListener('close', function () { d.remove(); });
  document.body.appendChild(d);
  d.showModal();
});
