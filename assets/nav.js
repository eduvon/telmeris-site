/* Telmeris — mobile hamburger menu */
(function () {
  var header = document.querySelector('.site-header');
  if (!header) return;
  var btn = header.querySelector('.nav-toggle');
  var nav = header.querySelector('.nav-links');
  if (!btn || !nav) return;
  var mq = window.matchMedia('(max-width: 760px)');
  header.classList.add('nav-js');

  function isOpen() { return btn.getAttribute('aria-expanded') === 'true'; }
  function setOpen(open) {
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    header.classList.toggle('nav-open', open);
  }
  function close(refocus) {
    if (!isOpen()) return;
    setOpen(false);
    if (refocus) btn.focus();
  }

  btn.addEventListener('click', function () { setOpen(!isOpen()); });
  nav.addEventListener('click', function (e) {
    if (e.target.closest && e.target.closest('a')) close(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' || e.key === 'Esc') close(true);
  });
  document.addEventListener('click', function (e) {
    if (isOpen() && !header.contains(e.target)) close(false);
  });
  header.addEventListener('focusout', function (e) {
    if (isOpen() && e.relatedTarget && !header.contains(e.relatedTarget)) close(false);
  });
  function onChange() { if (!mq.matches) close(false); }
  if (mq.addEventListener) mq.addEventListener('change', onChange);
  else if (mq.addListener) mq.addListener(onChange);
})();
