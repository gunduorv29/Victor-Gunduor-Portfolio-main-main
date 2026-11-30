
(function () {
  'use strict';

  var root = document.documentElement;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  var mobileNav = window.matchMedia('(max-width: 899px)');
  root.classList.add('js');
  if (!reduceMotion.matches) root.classList.add('anim');

  /* Theme ---------------------------------------------------------------- */
  var themeBtn = document.getElementById('theme-toggle');
  var themeMeta = document.querySelector('meta[name="theme-color"]');

  function setThemeState() {
    var dark = root.classList.contains('dark');
    if (themeBtn) themeBtn.setAttribute('aria-pressed', dark ? 'true' : 'false');
    if (themeMeta) themeMeta.setAttribute('content', dark ? '#0e0e0d' : '#ffffff');
  }

  function applyTheme(dark, persist) {
    var run = function () {
      root.classList.toggle('dark', dark);
      if (persist) {
        try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch (e) {}
      }
      setThemeState();
    };
    if (document.startViewTransition && !reduceMotion.matches) {
      try { document.startViewTransition(run); return; } catch (e) {}
    }
    run();
  }

  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      applyTheme(!root.classList.contains('dark'), true);
    });
  }
  setThemeState();

  /* Header height + mobile navigation ------------------------------------ */
  var header = document.querySelector('.site-header');
  var menuBtn = document.getElementById('menu-btn');
  var nav = document.getElementById('nav-links');
  var backdrop = document.getElementById('nav-backdrop');
  var pageMain = document.getElementById('main');
  var pageFooter = document.querySelector('.site-footer');
  var toTopButton = document.getElementById('to-top');

  function syncHeaderHeight() {
    if (!header) return;
    var height = Math.round(header.getBoundingClientRect().height);
    if (height > 0) root.style.setProperty('--header-h', height + 'px');
  }
  syncHeaderHeight();
  if ('ResizeObserver' in window && header) new ResizeObserver(syncHeaderHeight).observe(header);
  window.addEventListener('resize', syncHeaderHeight);
  window.addEventListener('load', syncHeaderHeight);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(syncHeaderHeight).catch(function () {});
  }

  function menuIsOpen() { return !!nav && nav.getAttribute('data-open') === 'true'; }

  function setMenu(open, focusTarget) {
    if (!nav || !menuBtn) return;
    if (!mobileNav.matches) open = false;
    nav.setAttribute('data-open', open ? 'true' : 'false');
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    document.body.classList.toggle('nav-open', open);
    if (backdrop) backdrop.setAttribute('aria-hidden', open ? 'false' : 'true');

    [pageMain, pageFooter, toTopButton].forEach(function (element) {
      if (element) element.inert = open;
    });
    if (open) {
      window.setTimeout(function () {
        void nav.offsetHeight;
        var first = nav.querySelector('a[href^="#"]');
        if (first && focusTarget !== false) {
          first.focus({ preventScroll: true });
          if (document.activeElement !== first) menuBtn.focus({ preventScroll: true });
        }
      }, 100);
    } else if (focusTarget) {
      menuBtn.focus();
    }
  }

  function trapMenuFocus(event) {
    if (!header) return;
    var items = Array.prototype.slice.call(header.querySelectorAll('a[href], button:not([disabled])'));
    if (!items.length) return;
    var first = items[0];
    var last = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  if (menuBtn && nav) {
    menuBtn.addEventListener('click', function () { setMenu(!menuIsOpen()); });

    if (backdrop) {
      backdrop.addEventListener('click', function () { setMenu(false, true); });
    }

    nav.addEventListener('click', function (event) {
      var link = event.target.closest('a[href^="#"]');
      if (!link) return;
      if (mobileNav.matches) setMenu(false);
      var target = document.getElementById(link.getAttribute('href').slice(1));
      if (target) {
        target.setAttribute('tabindex', '-1');
        target.focus({ preventScroll: true });
      }
    });

    document.addEventListener('keydown', function (event) {
      if (!menuIsOpen()) return;
      if (event.key === 'Escape') {
        event.preventDefault();
        setMenu(false, true);
      } else if (event.key === 'Tab') {
        trapMenuFocus(event);
      }
    });

    var closeOnDesktop = function (event) { if (!event.matches) setMenu(false); };
    if (mobileNav.addEventListener) mobileNav.addEventListener('change', closeOnDesktop);
    else if (mobileNav.addListener) mobileNav.addListener(closeOnDesktop);
  }
})();



(function () {
  'use strict';

  var root = document.documentElement;
  var sections = Array.prototype.slice.call(document.querySelectorAll('main > section[id]'));
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('#nav-links a[href^="#"]'));
  var railItems = Array.prototype.slice.call(document.querySelectorAll('.rail-item'));
  var timeline = document.querySelector('.journey-timeline');
  var toTop = document.getElementById('to-top');
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  var activeId = null;
  var ticking = false;

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
  }

  function setActive(id) {
    if (!id || id === activeId) return;
    activeId = id;

    navLinks.forEach(function (link) {
      if (link.getAttribute('href') === '#' + id) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });

    var activeIndex = -1;
    for (var i = 0; i < sections.length; i += 1) {
      if (sections[i].id === id) { activeIndex = i; break; }
    }

    railItems.forEach(function (item, index) {
      item.classList.toggle('is-active', index === activeIndex);
      item.classList.toggle('is-passed', index < activeIndex);
    });
  }

  function syncScroll() {
    var scrollTop = window.pageYOffset || document.documentElement.scrollTop || 0;
    var maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    var progress = maxScroll > 0 ? clamp(scrollTop / maxScroll, 0, 1) : 0;

    root.style.setProperty('--scroll', progress.toFixed(4));
    root.style.setProperty('--route-progress', (progress * 100).toFixed(2));

    var marker = window.innerHeight * 0.38;
    var current = sections.length ? sections[0].id : '';

    for (var i = 0; i < sections.length; i += 1) {
      if (sections[i].getBoundingClientRect().top <= marker) current = sections[i].id;
      else break;
    }

    if (maxScroll > 0 && scrollTop >= maxScroll - 2 && sections.length) {
      current = sections[sections.length - 1].id;
    }

    setActive(current);

    if (toTop) toTop.classList.toggle('is-visible', scrollTop > window.innerHeight * 0.75);

    if (timeline) {
      var rect = timeline.getBoundingClientRect();
      var reach = window.innerHeight * 0.8;
      var fill = clamp((reach - rect.top) / Math.max(rect.height, 1), 0, 1) * 100;
      timeline.style.setProperty('--timeline-progress', fill.toFixed(2) + '%');
    }

    ticking = false;
  }

  function requestSync() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(syncScroll);
  }

  window.addEventListener('scroll', requestSync, { passive: true });
  window.addEventListener('resize', requestSync);
  window.addEventListener('load', requestSync);

  if (toTop) {
    toTop.addEventListener('click', function () {
      try { window.scrollTo({ top: 0, behavior: reduceMotion.matches ? 'auto' : 'smooth' }); }
      catch (e) { window.scrollTo(0, 0); }
      var brand = document.querySelector('.brand');
      if (brand) brand.focus({ preventScroll: true });
    });
  }

  syncScroll();
})();



(function () {
  'use strict';

  var root = document.documentElement;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');

  /* Scroll reveal -------------------------------------------------------- */
  var revealSelector = [
    'main section .title',
    'main section .lead',
    '#top figure',
    '#top .hero-note',
    '#about .about-copy > p',
    '#about .journey-timeline > li',
    '.work-article',
    '.mini-card',
    '.flow-steps > li',
    '#ghonsi-proof .wrap > div',
    '#ghonsi-proof .bullets > li',
    '.approach-card',
    '#writing .record-grid > div',
    '#skills .record-grid > div',
    '#contact .contact-links > li',
    '#contact-form',
    '.site-footer .wrap > *'
  ].join(',');

  var targets = Array.prototype.slice.call(document.querySelectorAll(revealSelector));

  if (targets.length) {
    var groups = new Map();

    targets.forEach(function (element) {
      element.classList.add('reveal');
      var parent = element.parentElement;
      if (!parent) return;
      if (!groups.has(parent)) groups.set(parent, []);
      groups.get(parent).push(element);
    });

    groups.forEach(function (list) {
      if (list.length < 2) return;
      list.forEach(function (element, index) {
        element.style.setProperty('--reveal-delay', Math.min(index * 70, 420) + 'ms');
      });
    });

    if (reduceMotion.matches || !('IntersectionObserver' in window)) {
      targets.forEach(function (element) { element.classList.add('is-inview'); });
    } else {
      root.classList.add('reveal-ready');
      var revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-inview');
          revealObserver.unobserve(entry.target);
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

      targets.forEach(function (element) { revealObserver.observe(element); });
    }
  }

  /* Portrait tilt --------------------------------------------------------- */
  var tilt = document.querySelector('[data-tilt]');
  if (tilt && finePointer.matches && !reduceMotion.matches) {
    var frame = null;

    tilt.addEventListener('pointermove', function (event) {
      if (frame) return;
      frame = window.requestAnimationFrame(function () {
        var rect = tilt.getBoundingClientRect();
        var x = (event.clientX - rect.left) / Math.max(rect.width, 1);
        var y = (event.clientY - rect.top) / Math.max(rect.height, 1);
        tilt.style.setProperty('--tilt-x', ((y - 0.5) * -9).toFixed(2) + 'deg');
        tilt.style.setProperty('--tilt-y', ((x - 0.5) * 11).toFixed(2) + 'deg');
        tilt.style.setProperty('--mx', (x * 100).toFixed(1) + '%');
        tilt.style.setProperty('--my', (y * 100).toFixed(1) + '%');
        frame = null;
      });
    });

    tilt.addEventListener('pointerleave', function () {
      tilt.style.setProperty('--tilt-x', '0deg');
      tilt.style.setProperty('--tilt-y', '0deg');
      tilt.style.setProperty('--mx', '50%');
      tilt.style.setProperty('--my', '50%');
    });
  }
})();



(function () {
  'use strict';

  var copyBtn = document.getElementById('copy-email');
  var copyStatus = document.getElementById('copy-status');
  var copyTimer = null;

  function fallbackCopy(text) {
    var area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    document.body.removeChild(area);
    return ok;
  }

  function showCopied() {
    if (!copyBtn || !copyStatus) return;
    copyBtn.setAttribute('data-copied', 'true');
    copyStatus.textContent = 'Email address copied.';
    window.clearTimeout(copyTimer);
    copyTimer = window.setTimeout(function () {
      copyBtn.removeAttribute('data-copied');
      copyStatus.textContent = '';
    }, 2200);
  }

  function showCopyFailed() {
    if (!copyStatus) return;
    if (copyBtn) copyBtn.removeAttribute('data-copied');
    copyStatus.textContent = 'Copy is unavailable. You can use the email link.';
    window.clearTimeout(copyTimer);
    copyTimer = window.setTimeout(function () {
      copyStatus.textContent = '';
    }, 3200);
  }

  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      var text = copyBtn.getAttribute('data-copy') || '';
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(showCopied).catch(function () {
          if (fallbackCopy(text)) showCopied();
          else showCopyFailed();
        });
      } else if (fallbackCopy(text)) {
        showCopied();
      } else {
        showCopyFailed();
      }
    });
  }
})();
