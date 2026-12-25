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
