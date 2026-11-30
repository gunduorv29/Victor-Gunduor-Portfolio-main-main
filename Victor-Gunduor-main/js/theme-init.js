
(function () {
  var r = document.documentElement;
  r.classList.remove('no-js');
  r.classList.add('js');
  try {
    var t = localStorage.getItem('theme');
    if (t === 'dark') r.classList.add('dark');
  } catch (e) {}
  try {
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) r.classList.add('anim');
  } catch (e) {}
  var themeMeta = document.querySelector('meta[name="theme-color"]');
  if (themeMeta) themeMeta.setAttribute('content', r.classList.contains('dark') ? '#0e0e0d' : '#ffffff');
})();
