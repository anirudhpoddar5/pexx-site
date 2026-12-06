/* PEXX header: Collections dropdown (hover, focus, click) and mobile drawer. */
(function () {
  var h = document.querySelector('.lx-head'); if (!h) return;
  var b = h.querySelector('.lx-burger'), n = h.querySelector('.lx-nav'),
      dd = h.querySelector('.lx-dd'), db = h.querySelector('.lx-dd-btn'), t, root = document.documentElement;
  var wide = window.matchMedia('(min-width:1101px)'), hov = window.matchMedia('(hover:hover)');
  function dropdown(o) { dd.classList.toggle('open', o); db.setAttribute('aria-expanded', String(o)); }
  function menu(o) {
    b.setAttribute('aria-expanded', String(o)); b.setAttribute('aria-label', o ? 'Close menu' : 'Open menu');
    n.classList.toggle('open', o); root.classList.toggle('lx-lock', o); if (!o) dropdown(false);
  }
  b.addEventListener('click', function () { menu(b.getAttribute('aria-expanded') !== 'true'); });
  db.addEventListener('click', function () { dropdown(wide.matches && hov.matches ? true : !dd.classList.contains('open')); });
  dd.addEventListener('mouseenter', function () { if (wide.matches && hov.matches) { clearTimeout(t); dropdown(true); } });
  dd.addEventListener('mouseleave', function () { if (wide.matches && hov.matches) { t = setTimeout(function () { dropdown(false); }, 150); } });
  dd.addEventListener('focusout', function (e) { if (!dd.contains(e.relatedTarget)) dropdown(false); });
  document.addEventListener('click', function (e) { if (!dd.contains(e.target)) dropdown(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { var was = dd.classList.contains('open'); dropdown(false); if (n.classList.contains('open')) { menu(false); b.focus(); } else if (was) db.focus(); }
  });
  n.addEventListener('click', function (e) { if (e.target.closest('a')) menu(false); });
  wide.addEventListener('change', function () { menu(false); });
})();
