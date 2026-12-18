(function () {
  var root = document.documentElement;

  // theme toggle
  var toggle = document.querySelector('.theme-toggle');
  function isDark() {
    var t = root.getAttribute('data-theme');
    if (t) return t === 'dark';
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  }
  toggle.addEventListener('click', function () {
    var next = isDark() ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('gs-theme', next); } catch (e) {}
  });

  // scroll progress + nav border + active section
  var bar = document.querySelector('.progress');
  var nav = document.querySelector('.nav');
  var links = Array.prototype.slice.call(document.querySelectorAll('.nav-links a[href^="#"]'));
  var sections = links.map(function (a) { return document.querySelector(a.getAttribute('href')); });
  function onScroll() {
    var h = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.transform = 'scaleX(' + (h > 0 ? window.scrollY / h : 0) + ')';
    nav.classList.toggle('scrolled', window.scrollY > 8);
    var current = 0;
    sections.forEach(function (s, i) { if (s && s.getBoundingClientRect().top < 140) current = i; });
    links.forEach(function (a, i) { a.classList.toggle('active', i === current); });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // contour lines light up around the pointer
  var topo = document.querySelector('.topo');
  if (topo && window.matchMedia && window.matchMedia('(hover: hover)').matches) {
    var raf = 0, px = 0, py = 0;
    document.addEventListener('pointermove', function (e) {
      px = e.pageX; py = e.pageY;
      if (raf) return;
      raf = requestAnimationFrame(function () {
        topo.style.setProperty('--mx', px + 'px');
        topo.style.setProperty('--my', py + 'px');
        raf = 0;
      });
    });
  }

  // reveal on scroll
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  // expand / collapse (earlier news, other publications)
  document.querySelectorAll('.show-more').forEach(function (btn) {
    var target = document.querySelector(btn.getAttribute('data-target'));
    var label = btn.querySelector('span');
    btn.addEventListener('click', function () {
      var open = btn.getAttribute('aria-expanded') !== 'true';
      if (target.hasAttribute('hidden') || target.classList.contains('others')) target.hidden = !open;
      else target.classList.toggle('expanded', open);
      btn.setAttribute('aria-expanded', open);
      label.textContent = btn.getAttribute(open ? 'data-open' : 'data-closed');
    });
  });
})();
